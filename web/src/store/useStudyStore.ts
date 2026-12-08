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

interface PersistedStudyData {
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
  draftNotes: Record<string, string>
  dailyActivity: Record<string, DailyActivityEntry>
  lastRoute: string
}

interface StudyStore extends PersistedStudyData {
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
  restoreFlashcardState: (cardId: string, prevState: FsrsCardState | undefined) => void

  recordJudgeAnswer: (drillId: string, isCorrect: boolean) => void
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
  draftNotes: {},
  dailyActivity: {},
  lastRoute: '#/study',
}

export const useStudyStore = create<StudyStore>()(
  persist(
    (set, get) => ({
      ...INITIAL_DATA,

      setTheme: (theme) => set({ theme }),

      stepFontScale: (dir) => {
        const cur = get().fontScale
        const idx = FONT_STEPS.indexOf(cur)
        const nextIdx = Math.max(0, Math.min(FONT_STEPS.length - 1, (idx === -1 ? 2 : idx) + dir))
        set({ fontScale: FONT_STEPS[nextIdx] })
      },

      setFontScale: (fontScale) => set({ fontScale }),
      setExamDate: (examDate) => set({ examDate }),
      setDailyNewLimit: (dailyNewLimit) => set({ dailyNewLimit }),
      setAutoAdvance: (autoAdvance) => set({ autoAdvance }),
      setLastRoute: (lastRoute) => set({ lastRoute }),

      markHandbookViewed: (id) =>
        set((state) => {
          if (state.viewedHandbookIds.includes(id)) return state
          return { viewedHandbookIds: [...state.viewedHandbookIds, id] }
        }),

      toggleStar: (id) =>
        set((state) => {
          const exists = state.starredIds.includes(id)
          return {
            starredIds: exists
              ? state.starredIds.filter((x) => x !== id)
              : [...state.starredIds, id],
          }
        }),

      setErrorMastered: (id, mastered) =>
        set((state) => {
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
        set({
          fsrsCards: { ...state.fsrsCards, [cardId]: nextState },
          dailyActivity: {
            ...state.dailyActivity,
            [today]: { ...prevDay, reviews: prevDay.reviews + 1 },
          },
        })
        return prev
      },

      restoreFlashcardState: (cardId, prevState) =>
        set((state) => {
          const copy = { ...state.fsrsCards }
          if (prevState) {
            copy[cardId] = prevState
          } else {
            delete copy[cardId]
          }
          return { fsrsCards: copy }
        }),

      recordJudgeAnswer: (drillId, isCorrect) =>
        set((state) => {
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

      saveDraftNote: (key, content) =>
        set((state) => ({
          draftNotes: { ...state.draftNotes, [key]: content },
        })),

      exportBackupJson: () => {
        const s = get()
        const payload = {
          version: 1,
          exportedAt: new Date().toISOString(),
          data: {
            theme: s.theme,
            fontScale: s.fontScale,
            examDate: s.examDate,
            dailyNewLimit: s.dailyNewLimit,
            autoAdvance: s.autoAdvance,
            fsrsCards: s.fsrsCards,
            viewedHandbookIds: s.viewedHandbookIds,
            starredIds: s.starredIds,
            masteredErrorIds: s.masteredErrorIds,
            judgeResults: s.judgeResults,
            draftNotes: s.draftNotes,
            dailyActivity: s.dailyActivity,
            lastRoute: s.lastRoute,
          },
        }
        return JSON.stringify(payload, null, 2)
      },

      importBackupJson: (raw) => {
        try {
          const parsed = JSON.parse(raw)
          const data = parsed?.data ?? parsed
          if (!data || typeof data !== 'object') {
            return { ok: false, error: '备份 JSON 结构无效' }
          }
          set((state) => ({
            ...state,
            theme: data.theme ?? state.theme,
            fontScale: data.fontScale ?? state.fontScale,
            examDate: data.examDate ?? state.examDate,
            dailyNewLimit: data.dailyNewLimit ?? state.dailyNewLimit,
            autoAdvance: typeof data.autoAdvance === 'boolean' ? data.autoAdvance : state.autoAdvance,
            fsrsCards: data.fsrsCards ?? state.fsrsCards,
            viewedHandbookIds: Array.isArray(data.viewedHandbookIds) ? data.viewedHandbookIds : state.viewedHandbookIds,
            starredIds: Array.isArray(data.starredIds) ? data.starredIds : state.starredIds,
            masteredErrorIds: Array.isArray(data.masteredErrorIds) ? data.masteredErrorIds : state.masteredErrorIds,
            judgeResults: data.judgeResults ?? state.judgeResults,
            draftNotes: data.draftNotes ?? state.draftNotes,
            dailyActivity: data.dailyActivity ?? state.dailyActivity,
          }))
          return { ok: true }
        } catch {
          return { ok: false, error: '无法解析 JSON 文件，请确认是本站导出的备份文件' }
        }
      },

      resetAllProgress: () =>
        set((state) => ({
          ...INITIAL_DATA,
          theme: state.theme,
          fontScale: state.fontScale,
          examDate: state.examDate,
        })),
    }),
    {
      name: 'kaoyan-writing-studio-v1',
    }
  )
)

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
