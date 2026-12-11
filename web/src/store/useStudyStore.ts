import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { scheduleFsrs, type FsrsCardState, type FsrsRating } from '@/lib/fsrs'
import { getTodayKey } from '@/lib/utils'

export type ThemeMode = 'system' | 'light' | 'dark'
export type FontScale = 85 | 95 | 100 | 115 | 130

export interface JudgeResultEntry {
  correct: boolean
  attempts: number
  lastAt: number
}

export interface DailyActivityEntry {
  reviews: number
  drills: number
}

export interface MatchProgressEntry {
  completed: boolean
  attempts: number
  bestCoreHits: number
  lastCoreHits: number
  totalCore: number
  lastAt: number
}

export interface PersistedStudyData {
  theme: ThemeMode
  fontScale: FontScale
  examDate: string
  dailyNewLimit: number
  autoAdvance: boolean
  fsrsCards: Record<string, FsrsCardState>
  viewedHandbookIds: string[]
  starredIds: string[]
  masteredErrorIds: string[]
  judgeResults: Record<string, JudgeResultEntry>
  matchProgress: Record<string, MatchProgressEntry>
  draftNotes: Record<string, string>
  dailyActivity: Record<string, DailyActivityEntry>
  lastRoute: string
  dataUpdatedAt: number
  lastResetAt: number
}

interface StudyStore extends PersistedStudyData {
  localMutationCount: number
  setTheme: (theme: ThemeMode) => void
  stepFontScale: (dir: 1 | -1) => void
  setFontScale: (scale: FontScale) => void
  setExamDate: (dateStr: string) => void
  setDailyNewLimit: (limit: number) => void
  setAutoAdvance: (val: boolean) => void
  setLastRoute: (route: string) => void

  markHandbookViewed: (id: string) => void
  toggleStar: (id: string) => void
  setErrorMastered: (id: string, mastered: boolean) => void

  rateFlashcard: (cardId: string, rating: FsrsRating) => FsrsCardState | undefined
  restoreFlashcardState: (cardId: string, prevState: FsrsCardState | undefined, reviewDay?: string) => void

  recordJudgeAnswer: (drillId: string, isCorrect: boolean) => void
  recordMatchAttempt: (questionId: string, coreHits: number, totalCore: number) => void
  saveDraftNote: (key: string, content: string) => void

  exportBackupJson: () => string
  importBackupJson: (raw: string) => { ok: boolean; error?: string }
  resetAllProgress: () => void
}

const FONT_STEPS: FontScale[] = [85, 95, 100, 115, 130]

const INITIAL_DATA: PersistedStudyData = {
  theme: 'system',
  fontScale: 100,
  examDate: '2026-12-19',
  dailyNewLimit: 15,
  autoAdvance: true,
  fsrsCards: {},
  viewedHandbookIds: [],
  starredIds: [],
  masteredErrorIds: [],
  judgeResults: {},
  matchProgress: {},
  draftNotes: {},
  dailyActivity: {},
  lastRoute: '#/study',
  dataUpdatedAt: 0,
  lastResetAt: 0,
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value)

export function normalizeStudyData(
  data: Partial<PersistedStudyData>,
  fallback = INITIAL_DATA,
): PersistedStudyData {
  return {
    theme: data.theme ?? fallback.theme,
    fontScale: data.fontScale ?? fallback.fontScale,
    examDate: data.examDate ?? fallback.examDate,
    dailyNewLimit: data.dailyNewLimit ?? fallback.dailyNewLimit,
    autoAdvance: typeof data.autoAdvance === 'boolean' ? data.autoAdvance : fallback.autoAdvance,
    fsrsCards: isRecord(data.fsrsCards) ? data.fsrsCards : fallback.fsrsCards,
    viewedHandbookIds: Array.isArray(data.viewedHandbookIds) ? data.viewedHandbookIds : fallback.viewedHandbookIds,
    starredIds: Array.isArray(data.starredIds) ? data.starredIds : fallback.starredIds,
    masteredErrorIds: Array.isArray(data.masteredErrorIds) ? data.masteredErrorIds : fallback.masteredErrorIds,
    judgeResults: isRecord(data.judgeResults) ? data.judgeResults : fallback.judgeResults,
    matchProgress: isRecord(data.matchProgress) ? data.matchProgress : fallback.matchProgress,
    draftNotes: isRecord(data.draftNotes) ? data.draftNotes : fallback.draftNotes,
    dailyActivity: isRecord(data.dailyActivity) ? data.dailyActivity : fallback.dailyActivity,
    lastRoute: data.lastRoute ?? fallback.lastRoute,
    dataUpdatedAt: data.dataUpdatedAt ?? fallback.dataUpdatedAt,
    lastResetAt: data.lastResetAt ?? fallback.lastResetAt,
  }
}

export const useStudyStore = create<StudyStore>()(
  persist(
    (set, get) => {
      function updateData(patch: Partial<PersistedStudyData> | ((state: StudyStore) => Partial<PersistedStudyData>)) {
        const state = get()
        const updates = typeof patch === 'function' ? patch(state) : patch
        const keys = Object.keys(updates) as (keyof PersistedStudyData)[]
        if (!keys.some((key) => !Object.is(state[key], updates[key]))) return
        set({ ...updates, dataUpdatedAt: Date.now(), localMutationCount: state.localMutationCount + 1 })
      }

      return {
        ...INITIAL_DATA,
        localMutationCount: 0,

        setTheme: (theme) => updateData({ theme }),

        stepFontScale: (dir) => {
          const cur = get().fontScale
          const idx = FONT_STEPS.indexOf(cur)
          const nextIdx = Math.max(0, Math.min(FONT_STEPS.length - 1, (idx === -1 ? 2 : idx) + dir))
          updateData({ fontScale: FONT_STEPS[nextIdx] })
        },

        setFontScale: (fontScale) => updateData({ fontScale }),
        setExamDate: (examDate) => updateData({ examDate }),
        setDailyNewLimit: (dailyNewLimit) => updateData({ dailyNewLimit }),
        setAutoAdvance: (autoAdvance) => updateData({ autoAdvance }),
        setLastRoute: (lastRoute) => updateData({ lastRoute }),

        markHandbookViewed: (id) =>
          updateData((state) => {
            if (state.viewedHandbookIds.includes(id)) return state
            return { viewedHandbookIds: [...state.viewedHandbookIds, id] }
          }),

        toggleStar: (id) =>
          updateData((state) => {
            const exists = state.starredIds.includes(id)
            return {
              starredIds: exists
                ? state.starredIds.filter((x) => x !== id)
                : [...state.starredIds, id],
            }
          }),

        setErrorMastered: (id, mastered) =>
          updateData((state) => {
            const exists = state.masteredErrorIds.includes(id)
            if (mastered && !exists) {
              return { masteredErrorIds: [...state.masteredErrorIds, id] }
            }
            if (!mastered && exists) {
              return { masteredErrorIds: state.masteredErrorIds.filter((x) => x !== id) }
            }
            return state
          }),

        rateFlashcard: (cardId, rating) => {
          const state = get()
          const prev = state.fsrsCards[cardId]
          const { nextState } = scheduleFsrs(prev, rating, state.examDate)
          const today = getTodayKey()
          const prevDay = state.dailyActivity[today] || { reviews: 0, drills: 0 }
          updateData({
            fsrsCards: { ...state.fsrsCards, [cardId]: nextState },
            dailyActivity: {
              ...state.dailyActivity,
              [today]: { ...prevDay, reviews: prevDay.reviews + 1 },
            },
          })
          return prev
        },

        restoreFlashcardState: (cardId, prevState, reviewDay) =>
          updateData((state) => {
            const copy = { ...state.fsrsCards }
            if (prevState) {
              copy[cardId] = prevState
            } else {
              delete copy[cardId]
            }
            const activity = reviewDay ? state.dailyActivity[reviewDay] : undefined
            if (!reviewDay || !activity?.reviews) return { fsrsCards: copy }
            return {
              fsrsCards: copy,
              dailyActivity: {
                ...state.dailyActivity,
                [reviewDay]: { ...activity, reviews: activity.reviews - 1 },
              },
            }
          }),

        recordJudgeAnswer: (drillId, isCorrect) =>
          updateData((state) => {
            const prev = state.judgeResults[drillId]
            const today = getTodayKey()
            const prevDay = state.dailyActivity[today] || { reviews: 0, drills: 0 }
            return {
              judgeResults: {
                ...state.judgeResults,
                [drillId]: {
                  correct: isCorrect,
                  attempts: (prev?.attempts ?? 0) + 1,
                  lastAt: Date.now(),
                },
              },
              dailyActivity: {
                ...state.dailyActivity,
                [today]: { ...prevDay, drills: prevDay.drills + 1 },
              },
            }
          }),

        recordMatchAttempt: (questionId, coreHits, totalCore) =>
          updateData((state) => {
            const prev = state.matchProgress[questionId]
            const today = getTodayKey()
            const prevDay = state.dailyActivity[today] ?? { reviews: 0, drills: 0 }
            return {
              matchProgress: {
                ...state.matchProgress,
                [questionId]: {
                  completed: true,
                  attempts: (prev?.attempts ?? 0) + 1,
                  bestCoreHits: Math.max(prev?.bestCoreHits ?? 0, coreHits),
                  lastCoreHits: coreHits,
                  totalCore,
                  lastAt: Date.now(),
                },
              },
              dailyActivity: {
                ...state.dailyActivity,
                [today]: { ...prevDay, drills: prevDay.drills + 1 },
              },
            }
          }),

        saveDraftNote: (key, content) =>
          updateData((state) => state.draftNotes[key] === content
            ? state
            : { draftNotes: { ...state.draftNotes, [key]: content } }),

        exportBackupJson: () => {
          const payload = {
            version: 1,
            exportedAt: new Date().toISOString(),
            data: normalizeStudyData(get()),
          }
          return JSON.stringify(payload, null, 2)
        },

        importBackupJson: (raw) => {
          try {
            const parsed = JSON.parse(raw)
            const data = parsed?.data ?? parsed
            if (!isRecord(data)) {
              return { ok: false, error: '备份 JSON 结构无效' }
            }
            const state = get()
            set({
              ...normalizeStudyData(data, state),
              lastRoute: state.lastRoute,
              lastResetAt: state.lastResetAt,
              dataUpdatedAt: Date.now(),
              localMutationCount: state.localMutationCount + 1,
            })
            return { ok: true }
          } catch {
            return { ok: false, error: '无法解析 JSON 文件，请确认是本站导出的备份文件' }
          }
        },

        resetAllProgress: () =>
          updateData((state) => ({
            ...INITIAL_DATA,
            theme: state.theme,
            fontScale: state.fontScale,
            examDate: state.examDate,
            lastResetAt: Math.max(Date.now(), state.lastResetAt + 1),
          })),
      }
    },
    {
      name: 'kaoyan-writing-studio-v1',
      partialize: (state) => normalizeStudyData(state),
    }
  )
)

export function getPersistedSnapshot(): PersistedStudyData {
  return normalizeStudyData(useStudyStore.getState())
}

export function applySyncedData(data: Partial<PersistedStudyData>): void {
  useStudyStore.setState(normalizeStudyData(data, useStudyStore.getState()))
}

export function computeStreak(dailyActivity: Record<string, DailyActivityEntry>): number {
  let streak = 0
  const cursor = new Date()
  for (let i = 0; i < 60; i++) {
    const key = getTodayKey(cursor)
    const entry = dailyActivity[key]
    const active = Boolean(entry && entry.reviews + entry.drills > 0)
    if (active) {
      streak += 1
    } else if (i > 0) {
      break
    }
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}
