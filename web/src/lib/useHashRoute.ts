import { useEffect, useState } from 'react'

export type TabKey = 'study' | 'match' | 'recite' | 'exams' | 'dashboard'
export type Navigate = (tab: TabKey, param?: string, query?: Record<string, string>) => void

export interface ParsedRoute {
  tab: TabKey
  param?: string
  query: Record<string, string>
}

const VALID_TABS = new Set<TabKey>(['study', 'match', 'recite', 'exams', 'dashboard'])

export function parseHash(rawHash: string): ParsedRoute {
  const cleaned = rawHash.replace(/^#\/?/, '')
  const [pathPart, queryPart] = cleaned.split('?')
  const segments = (pathPart || 'study').split('/').filter(Boolean)
  const rawTab = segments[0] as TabKey
  if (!VALID_TABS.has(rawTab)) return { tab: 'study', query: {} }
  const tab = rawTab
  let param = segments[1]
  try {
    if (param) param = decodeURIComponent(param)
  } catch {
    param = ''
  }

  const query: Record<string, string> = {}
  if (queryPart) {
    const sp = new URLSearchParams(queryPart)
    sp.forEach((v, k) => {
      query[k] = v
    })
  }

  if (tab === 'study' && query.sub && query.sub !== 'notes') {
    // Retain the old quick-reference bookmark and send the retired study sections to Part B.
    return { tab, query: query.sub === 'emergency' ? { sub: 'notes' } : { part: 'partB' } }
  }

  return { tab, param, query }
}

export function buildHashUrl(tab: TabKey, param?: string, query?: Record<string, string>): string {
  let base = `#/${tab}`
  if (param) {
    base += `/${encodeURIComponent(param)}`
  }
  if (query && Object.keys(query).length > 0) {
    const sp = new URLSearchParams(query)
    base += `?${sp.toString()}`
  }
  return base
}

export function useHashRoute() {
  const [route, setRoute] = useState<ParsedRoute>(() =>
    typeof window !== 'undefined' ? parseHash(window.location.hash) : { tab: 'study', query: {} }
  )

  useEffect(() => {
    if (!window.location.hash) {
      window.location.hash = '#/study'
    }
    const onHashChange = () => {
      setRoute(parseHash(window.location.hash))
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigate: Navigate = (tab, param, query) => {
    window.location.hash = buildHashUrl(tab, param, query)
  }

  return { route, navigate }
}
