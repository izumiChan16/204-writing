import rawErrors from '@/data/generated/errors.json'
import rawProgress from '@/data/generated/progress.json'
import rawExams from '@/data/generated/exams.json'
import { buildAllFlashcards } from '@/data/flashcards'
import type {
  ErrorsGeneratedData,
  ExamsGeneratedData,
  FlashcardItem,
  ProgressGeneratedData,
} from '@/types/content'

export const ERRORS_DATA = rawErrors as ErrorsGeneratedData
export const PROGRESS_DATA = rawProgress as ProgressGeneratedData
export const EXAMS_DATA = rawExams as ExamsGeneratedData
export const ALL_FLASHCARDS: FlashcardItem[] = buildAllFlashcards(ERRORS_DATA.items)
