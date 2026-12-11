import rawProgress from '@/data/generated/progress.json'
import rawExams from '@/data/generated/exams.json'
export { ALL_FLASHCARDS } from '@/data/flashcards'
import type {
  ExamsGeneratedData,
  ProgressGeneratedData,
} from '@/types/content'

export const PROGRESS_DATA = rawProgress as ProgressGeneratedData
export const EXAMS_DATA = rawExams as ExamsGeneratedData
