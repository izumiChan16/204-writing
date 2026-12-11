import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {
  applySyncedData,
  getPersistedSnapshot,
  normalizeStudyData,
  useStudyStore,
  type PersistedStudyData,
} from '@/store/useStudyStore'

export type SyncStatus = 'disabled' | 'idle' | 'syncing' | 'synced' | 'offline' | 'error'

interface SyncSettings {
  enabled: boolean
  endpoint: string
  token: string
  lastRevision: number
  lastSyncedAt: number | null
  pendingChanges: boolean
  pendingReset: boolean
}

interface CloudSyncStore extends SyncSettings {
  status: SyncStatus
  errorMessage: string | null
  configureAndSync: (config: Pick<SyncSettings, 'endpoint' | 'token'>) => Promise<void>
  syncNow: () => Promise<void>
  disableCloudSync: () => void
}

interface RemoteData {
  revision: number
  updatedAt: number | null
  data: PersistedStudyData | null
}

const DEFAULT_SETTINGS: SyncSettings = {
  enabled: false,
  endpoint: '/api/sync',
  token: '',
  lastRevision: 0,
  lastSyncedAt: null,
  pendingChanges: false,
  pendingReset: false,
}

const OFFLINE_MESSAGE = '无法连接云端同步服务，当前已保存在本地，联网后自动重试'
const INVALID_RESPONSE = '云端同步服务返回了无效响应，请检查同步地址'

class SyncError extends Error {
  constructor(message: string, readonly status: 'offline' | 'error' = 'error') {
    super(message)
  }
}

export const useCloudSyncStore = create<CloudSyncStore>()(
  persist<CloudSyncStore, [], [], SyncSettings>(() => ({
    ...DEFAULT_SETTINGS,
    status: 'disabled',
    errorMessage: null,
    configureAndSync,
    syncNow: () => runSync('pull'),
    disableCloudSync,
  }), {
    name: 'kaoyan-writing-cloud-sync-v1',
    partialize: ({ enabled, endpoint, token, lastRevision, lastSyncedAt, pendingChanges, pendingReset }) => ({
      enabled, endpoint, token, lastRevision, lastSyncedAt, pendingChanges, pendingReset,
    }),
    merge: (persisted, current) => {
      const settings = { ...DEFAULT_SETTINGS, ...(persisted as Partial<SyncSettings>) }
      return { ...current, ...settings, status: settings.enabled ? 'idle' : 'disabled' }
    },
  }),
)

export function hasAnyProgress(data: PersistedStudyData): boolean {
  return [
    data.fsrsCards, data.masteredErrorIds, data.starredIds, data.judgeResults,
    data.viewedHandbookIds, data.draftNotes, data.dailyActivity, data.matchProgress,
  ].some((field) => Object.keys(field).length > 0)
}

function mergeRecords<T>(local: Record<string, T>, remote: Record<string, T>, merge: (a: T, b: T) => T) {
  const entries = Object.entries(local).map(([id, value]): [string, T] => [
    id, Object.hasOwn(remote, id) ? merge(value, remote[id]) : value,
  ])
  return { ...remote, ...Object.fromEntries<T>(entries) }
}

export function mergeStudyData(
  local: PersistedStudyData,
  remote: PersistedStudyData,
  remoteUpdatedAt = remote.dataUpdatedAt,
): PersistedStudyData {
  const localIsNewer = local.dataUpdatedAt >= remote.dataUpdatedAt
  const earlier = localIsNewer ? remote : local
  const later = localIsNewer ? local : remote
  const union = (a: string[], b: string[]) => [...new Set([...a, ...b])]

  return {
    ...later,
    fsrsCards: mergeRecords(local.fsrsCards, remote.fsrsCards, (a, b) =>
      a.lastReviewAt > b.lastReviewAt || (a.lastReviewAt === b.lastReviewAt && a.reps >= b.reps) ? a : b),
    judgeResults: mergeRecords(local.judgeResults, remote.judgeResults, (a, b) =>
      a.lastAt > b.lastAt || (a.lastAt === b.lastAt && a.attempts >= b.attempts) ? a : b),
    matchProgress: mergeRecords(local.matchProgress, remote.matchProgress, (a, b) => ({
      ...(a.lastAt > b.lastAt || (a.lastAt === b.lastAt && a.attempts >= b.attempts) ? a : b),
      completed: a.completed || b.completed,
      attempts: Math.max(a.attempts, b.attempts),
      bestCoreHits: Math.max(a.bestCoreHits, b.bestCoreHits),
    })),
    dailyActivity: mergeRecords(local.dailyActivity, remote.dailyActivity, (a, b) => ({
      reviews: Math.max(a.reviews, b.reviews),
      drills: Math.max(a.drills, b.drills),
    })),
    viewedHandbookIds: union(remote.viewedHandbookIds, local.viewedHandbookIds),
    masteredErrorIds: union(remote.masteredErrorIds, local.masteredErrorIds),
    starredIds: union(remote.starredIds, local.starredIds),
    draftNotes: mergeRecords(later.draftNotes, earlier.draftNotes, (a, b) => a.trim() || !b.trim() ? a : b),
    dataUpdatedAt: Math.max(local.dataUpdatedAt, remote.dataUpdatedAt, remoteUpdatedAt, Date.now()),
    lastResetAt: Math.max(local.lastResetAt, remote.lastResetAt),
  }
}

let activeSync: { controller: AbortController; promise: Promise<void> } | undefined
let pushTimer: ReturnType<typeof setTimeout> | undefined

function cancelPushTimer() {
  clearTimeout(pushTimer)
  pushTimer = undefined
}

function stopSync() {
  cancelPushTimer()
  activeSync?.controller.abort()
  activeSync = undefined
}

async function configureAndSync({ endpoint, token }: Pick<SyncSettings, 'endpoint' | 'token'>) {
  endpoint = endpoint.trim() || DEFAULT_SETTINGS.endpoint
  token = token.trim()
  try {
    const url = new URL(endpoint, window.location.href)
    if (!['http:', 'https:'].includes(url.protocol) || url.hash || url.username || url.password) {
      throw new SyncError('请输入有效的同步地址，例如 /api/sync')
    }
    if (!token) throw new SyncError('请输入同步口令')
  } catch (error) {
    const message = error instanceof SyncError ? error.message : '请输入有效的同步地址，例如 /api/sync'
    useCloudSyncStore.setState({ errorMessage: message })
    return
  }

  stopSync()
  const current = useCloudSyncStore.getState()
  const target = new URL(endpoint, window.location.href)
  const currentTarget = new URL(current.endpoint, window.location.href)
  const previousSettings = target.href === currentTarget.href ? current : DEFAULT_SETTINGS
  useCloudSyncStore.setState({
    enabled: true,
    endpoint,
    token,
    lastRevision: previousSettings.lastRevision,
    lastSyncedAt: previousSettings.lastSyncedAt,
    pendingChanges: previousSettings.pendingChanges,
    pendingReset: previousSettings.pendingReset,
    errorMessage: null,
  })
  await runSync('pull')
}

function disableCloudSync() {
  stopSync()
  useCloudSyncStore.setState({ ...DEFAULT_SETTINGS, status: 'disabled', errorMessage: null })
}

async function request(
  settings: SyncSettings,
  signal: AbortSignal,
  write?: { baseRevision: number; force: boolean; data: PersistedStudyData; keepalive: boolean },
) {
  const headers: Record<string, string> = { 'X-Sync-Token': settings.token }
  const body = write && JSON.stringify({
    baseRevision: write.baseRevision,
    updatedAt: write.data.dataUpdatedAt || Date.now(),
    force: write.force,
    data: write.data,
  })
  if (write) headers['Content-Type'] = 'application/json'

  let response: Response
  try {
    response = await fetch(settings.endpoint, {
      method: write ? 'PUT' : 'GET',
      headers,
      body,
      signal,
      cache: 'no-store',
      credentials: 'omit',
      redirect: 'error',
      keepalive: write?.keepalive,
    })
  } catch {
    throw new SyncError(OFFLINE_MESSAGE, 'offline')
  }

  if (response.status === 401) throw new SyncError('同步口令错误，请检查 SYNC_TOKEN')
  if (response.status === 404 || response.status === 502 || response.status === 503 || response.status === 504) {
    throw new SyncError(OFFLINE_MESSAGE, 'offline')
  }
  if (response.status === 413) throw new SyncError('学习记录超过云端同步大小限制，已保存在本地')
  if (!response.ok && response.status !== 409) throw new SyncError('云端同步失败，请稍后重试')

  try {
    const result = await response.json()
    if (!result || !Number.isSafeInteger(result.revision) || result.revision < 0) {
      throw new SyncError(INVALID_RESPONSE)
    }
    return { result, conflict: response.status === 409 }
  } catch {
    throw new SyncError(INVALID_RESPONSE)
  }
}

function readRemote(result: { revision: number; updatedAt: number | null; data: Partial<PersistedStudyData> | null }): RemoteData {
  if (result.revision === 0 && result.data === null) {
    return { revision: 0, updatedAt: null, data: null }
  }
  if (!result.data || typeof result.data !== 'object' || Array.isArray(result.data) ||
      result.revision < 1 || !Number.isFinite(result.updatedAt)) {
    throw new SyncError(INVALID_RESPONSE)
  }
  return {
    revision: result.revision,
    updatedAt: result.updatedAt,
    data: normalizeStudyData({ ...result.data, dataUpdatedAt: result.data.dataUpdatedAt ?? result.updatedAt ?? 0 }),
  }
}

function markSynced(revision: number, pendingChanges = false, pendingReset = false) {
  useCloudSyncStore.setState({
    lastRevision: revision,
    lastSyncedAt: Date.now(),
    pendingChanges,
    pendingReset,
    status: pendingChanges ? 'idle' : 'synced',
    errorMessage: null,
  })
}

function reconcile(remote: RemoteData, lastRevision: number) {
  const local = getPersistedSnapshot()
  if (!remote.data) return false

  // An acknowledged reset takes precedence over a stale device's pre-reset snapshot.
  if ((lastRevision > 0 && remote.data.lastResetAt > local.lastResetAt) ||
      JSON.stringify(local) === JSON.stringify(remote.data)) {
    applySyncedData(remote.data)
    markSynced(remote.revision)
    return true
  }

  applySyncedData(mergeStudyData(local, remote.data, remote.updatedAt ?? 0))
  useCloudSyncStore.setState({ pendingChanges: true })
  return false
}

async function push(settings: SyncSettings, signal: AbortSignal, baseRevision: number, keepalive: boolean) {
  for (let attempt = 0; attempt < 2; attempt++) {
    const { localMutationCount, lastResetAt } = useStudyStore.getState()
    const { pendingReset } = useCloudSyncStore.getState()
    const { result, conflict } = await request(settings, signal, {
      baseRevision,
      force: pendingReset,
      data: getPersistedSnapshot(),
      keepalive,
    })
    signal.throwIfAborted()
    if (!conflict) {
      if (result.ok !== true || result.revision < 1) throw new SyncError(INVALID_RESPONSE)
      const current = useStudyStore.getState()
      const changesRemain = localMutationCount !== current.localMutationCount
      const resetRemains = pendingReset ? lastResetAt !== current.lastResetAt : useCloudSyncStore.getState().pendingReset
      markSynced(result.revision, changesRemain, resetRemains)
      return
    }
    if (attempt === 1) throw new SyncError('云端记录仍在更新，请稍后重试同步')
    const remote = readRemote(result)
    baseRevision = remote.revision
    if (!useCloudSyncStore.getState().pendingReset && reconcile(remote, settings.lastRevision)) return
  }
}

async function pull(settings: SyncSettings, signal: AbortSignal) {
  const { result, conflict } = await request(settings, signal)
  signal.throwIfAborted()
  if (conflict || result.ok !== true || typeof result.exists !== 'boolean' || result.exists !== (result.revision > 0)) {
    throw new SyncError(INVALID_RESPONSE)
  }

  const remote = readRemote(result)
  if (!remote.data) return push(settings, signal, 0, false)

  const local = getPersistedSnapshot()
  const { lastRevision, pendingChanges, pendingReset } = useCloudSyncStore.getState()
  if (pendingReset) {
    if (local.lastResetAt !== remote.data.lastResetAt) return push(settings, signal, remote.revision, false)
    // The prior reset reached the service even if the browser closed before its reply.
    useCloudSyncStore.setState({ pendingReset: false })
  }

  if ((!pendingChanges && !hasAnyProgress(local)) ||
      (!pendingChanges && remote.revision !== lastRevision && lastRevision > 0 &&
        local.dataUpdatedAt <= (remote.updatedAt ?? 0))) {
    applySyncedData(remote.data)
    markSynced(remote.revision)
    return
  }

  if (remote.revision === lastRevision) {
    if (pendingChanges || local.dataUpdatedAt > (remote.updatedAt ?? 0)) {
      return push(settings, signal, remote.revision, false)
    }
    markSynced(remote.revision)
    return
  }

  if (!reconcile(remote, lastRevision)) await push(settings, signal, remote.revision, false)
}

function runSync(mode: 'pull' | 'push', keepalive = false): Promise<void> {
  if (activeSync) return activeSync.promise
  const settings = useCloudSyncStore.getState()
  if (!settings.enabled || !settings.token) return Promise.resolve()

  cancelPushTimer()
  const controller = new AbortController()
  const { signal } = controller
  useCloudSyncStore.setState({ status: 'syncing', errorMessage: null })
  const promise = (mode === 'pull'
    ? pull(settings, signal)
    : push(settings, signal, settings.lastRevision, keepalive))
    .catch((error: unknown) => {
      if (signal.aborted) return
      useCloudSyncStore.setState({
        status: error instanceof SyncError ? error.status : 'error',
        errorMessage: error instanceof SyncError ? error.message : '云端同步失败，请稍后重试',
      })
    })
    .finally(() => {
      if (activeSync?.controller === controller) activeSync = undefined
    })
  activeSync = { controller, promise }
  return promise
}

export function startCloudSyncLifecycle(): () => void {
  let disposed = false
  const unsubscribe = useStudyStore.subscribe((state, previous) => {
    const settings = useCloudSyncStore.getState()
    if (!settings.enabled || state.localMutationCount === previous.localMutationCount) return
    useCloudSyncStore.setState({
      pendingChanges: true,
      pendingReset: settings.pendingReset || state.lastResetAt !== previous.lastResetAt,
    })

    cancelPushTimer()
    pushTimer = setTimeout(async () => {
      pushTimer = undefined
      await activeSync?.promise
      if (!disposed && !pushTimer && useCloudSyncStore.getState().pendingChanges) void runSync('push')
    }, 1500)
  })

  const onVisible = () => {
    const { pendingChanges, status, lastSyncedAt } = useCloudSyncStore.getState()
    if (document.visibilityState === 'visible' &&
        (pendingChanges || status === 'offline' || Date.now() - (lastSyncedAt ?? 0) > 15_000)) {
      void runSync('pull')
    }
  }
  const onOnline = () => { void runSync('pull') }
  const flushPending = () => {
    const { enabled, token, pendingChanges } = useCloudSyncStore.getState()
    if (!enabled || !token || !pendingChanges) return
    const sync = activeSync
    if (!sync) void runSync('push', true)
    else void sync.promise.then(() => {
      if (!sync.controller.signal.aborted && useCloudSyncStore.getState().pendingChanges) {
        void runSync('push', true)
      }
    })
  }

  document.addEventListener('visibilitychange', onVisible)
  window.addEventListener('online', onOnline)
  window.addEventListener('pagehide', flushPending)
  window.addEventListener('beforeunload', flushPending)
  void runSync('pull')

  return () => {
    disposed = true
    unsubscribe()
    document.removeEventListener('visibilitychange', onVisible)
    window.removeEventListener('online', onOnline)
    window.removeEventListener('pagehide', flushPending)
    window.removeEventListener('beforeunload', flushPending)
    stopSync()
  }
}
