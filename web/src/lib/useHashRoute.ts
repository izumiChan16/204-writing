import { useEffect, useState } from 'react'

export type TabKey = 'study' | 'recite' | 'drill' | 'exams' | 'dashboard'

export interface ParsedRoute {
  tab: TabKey
  param?: string
  query: Record<string, string>
}

const VALID_TABS = new Set<TabKey>(['study', 'recite', 'drill', 'exams', 'dashboard'])

function parseHash(rawHash: string): ParsedRoute {
  const cleaned = rawHash.replace(/^#\/?/, '')
  const [pathPart, queryPart] = cleaned.split('?')
  const segments = (pathPart || 'study').split('/').filter(Boolean)
  const rawTab = segments[0] as TabKey
  const tab: TabKey = VALID_TABS.has(rawTab) ? rawTab : 'study'
  const param = segments[1] ? decodeURIComponent(segments[1]) : undefined

  const query: Record<string, string> = {}
  if (queryPart) {
    const sp = new URLSearchParams(queryPart)
    sp.forEach((v, k) => {
      query[k] = v
    })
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

  const navigate = (tab: TabKey, param?: string, query?: Record<string, string>) => {
    window.location.hash = buildHashUrl(tab, param, query)
  }

  return { route, navigate }
}
