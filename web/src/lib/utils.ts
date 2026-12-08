import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getTodayKey(date = new Date()): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function countEnglishWords(text: string): number {
  const trimmed = text.trim()
  if (!trimmed) return 0
  const tokens = trimmed.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*%?/g)
  return tokens ? tokens.length : 0
}

export function daysUntil(targetDateStr: string, now = new Date()): number {
  const target = new Date(`${targetDateStr}T00:00:00`)
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const diffMs = target.getTime() - today.getTime()
  return Math.max(0, Math.ceil(diffMs / (24 * 60 * 60 * 1000)))
}
