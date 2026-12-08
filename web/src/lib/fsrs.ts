export type FsrsRating = 'again' | 'hard' | 'good'

export interface FsrsCardState {
  stability: number // days
  difficulty: number // 1..10
  reps: number
  lapses: number
  dueAt: number // epoch ms
  lastReviewAt: number // epoch ms
}

const MINUTE_MS = 60 * 1000
const DAY_MS = 24 * 60 * 60 * 1000

export function initialFsrsState(now = Date.now()): FsrsCardState {
  return {
    stability: 0.4,
    difficulty: 5.0,
    reps: 0,
    lapses: 0,
    dueAt: now,
    lastReviewAt: 0,
  }
}

export function previewIntervals(
  prev: FsrsCardState | undefined,
  examDateStr: string,
  now = Date.now()
): Record<FsrsRating, { label: string; nextState: FsrsCardState }> {
  return {
    again: scheduleFsrs(prev, 'again', examDateStr, now),
    hard: scheduleFsrs(prev, 'hard', examDateStr, now),
    good: scheduleFsrs(prev, 'good', examDateStr, now),
  }
}

export function scheduleFsrs(
  prev: FsrsCardState | undefined,
  rating: FsrsRating,
  examDateStr: string,
  now = Date.now()
): { label: string; nextState: FsrsCardState } {
  const s = prev ?? initialFsrsState(now)
  const examMs = new Date(`${examDateStr}T08:30:00`).getTime()
  const daysLeftToExam = Number.isFinite(examMs)
    ? Math.max(1, Math.floor((examMs - now) / DAY_MS))
    : 14

  let nextStability = s.stability
  let nextDifficulty = s.difficulty
  let nextReps = s.reps + 1
  let nextLapses = s.lapses
  let intervalMs = 10 * MINUTE_MS
  let label = '10 分钟后'

  if (rating === 'again') {
    nextLapses += 1
    nextReps = 0
    nextDifficulty = Math.min(10, s.difficulty + 0.8)
    nextStability = Math.max(0.25, s.stability * 0.45)
    intervalMs = 10 * MINUTE_MS
    label = '10 分钟后'
  } else if (rating === 'hard') {
    nextDifficulty = Math.min(10, s.difficulty + 0.2)
    if (s.reps === 0) {
      nextStability = 0.8
      intervalMs = Math.min(12 * 60 * MINUTE_MS, daysLeftToExam * DAY_MS)
      label = '12 小时后'
    } else {
      nextStability = Math.max(1, s.stability * 1.35)
      const days = clampDays(Math.round(nextStability), daysLeftToExam)
      intervalMs = days * DAY_MS
      label = `${days} 天后`
    }
  } else {
    // good
    nextDifficulty = Math.max(1, s.difficulty - 0.25)
    if (s.reps === 0) {
      nextStability = 1.5
      const days = clampDays(1, daysLeftToExam)
      intervalMs = days * DAY_MS
      label = `${days} 天后`
    } else if (s.reps === 1) {
      nextStability = 3.2
      const days = clampDays(3, daysLeftToExam)
      intervalMs = days * DAY_MS
      label = `${days} 天后`
    } else {
      const bonus = 1 + (11 - nextDifficulty) * 0.14
      nextStability = Math.min(30, s.stability * bonus)
      const days = clampDays(Math.round(nextStability), daysLeftToExam)
      intervalMs = days * DAY_MS
      label = `${days} 天后`
    }
  }

  return {
    label,
    nextState: {
      stability: Number(nextStability.toFixed(2)),
      difficulty: Number(nextDifficulty.toFixed(2)),
      reps: nextReps,
      lapses: nextLapses,
      dueAt: now + intervalMs,
      lastReviewAt: now,
    },
  }
}

function clampDays(rawDays: number, daysLeftToExam: number): number {
  const maxCap = Math.max(1, Math.min(10, Math.ceil(daysLeftToExam * 0.6)))
  return Math.max(1, Math.min(rawDays, maxCap))
}

export function isCardDue(state: FsrsCardState | undefined, now = Date.now()): boolean {
  if (!state) return false
  return state.dueAt <= now
}

export function isCardLearned(state: FsrsCardState | undefined): boolean {
  return Boolean(state && state.lastReviewAt > 0)
}
