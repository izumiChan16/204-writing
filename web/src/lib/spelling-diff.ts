export interface DiffToken {
  char: string
  status: 'match' | 'wrong' | 'missing' | 'extra'
}

export interface SpellingCheckResult {
  exact: boolean
  normalizedInput: string
  normalizedTarget: string
  tokens: DiffToken[]
  accuracy: number
}

export function checkSpelling(input: string, target: string): SpellingCheckResult {
  const normInput = input.trim().replace(/\s+/g, ' ')
  const normTarget = target.trim().replace(/\s+/g, ' ')

  const lowerIn = normInput.toLowerCase()
  const lowerTarget = normTarget.toLowerCase()

  if (lowerIn === lowerTarget) {
    return {
      exact: true,
      normalizedInput: normInput,
      normalizedTarget: normTarget,
      tokens: normTarget.split('').map((c) => ({ char: c, status: 'match' })),
      accuracy: 100,
    }
  }

  // Simple LCS-based character diff for short words/phrases
  const m = normTarget.length
  const n = normInput.length
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0))

  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (lowerTarget[i] === lowerIn[j]) {
        dp[i][j] = 1 + dp[i + 1][j + 1]
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1])
      }
    }
  }

  const tokens: DiffToken[] = []
  let i = 0
  let j = 0
  let matches = 0
  while (i < m && j < n) {
    if (lowerTarget[i] === lowerIn[j]) {
      tokens.push({ char: normTarget[i], status: 'match' })
      matches++
      i++
      j++
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      tokens.push({ char: normTarget[i], status: 'missing' })
      i++
    } else {
      tokens.push({ char: normInput[j], status: 'extra' })
      j++
    }
  }
  while (i < m) {
    tokens.push({ char: normTarget[i], status: 'missing' })
    i++
  }
  while (j < n) {
    tokens.push({ char: normInput[j], status: 'extra' })
    j++
  }

  const denom = Math.max(m, n, 1)
  return {
    exact: false,
    normalizedInput: normInput,
    normalizedTarget: normTarget,
    tokens,
    accuracy: Math.round((matches / denom) * 100),
  }
}

export function parseClozeSegments(template: string): Array<
  | { type: 'text'; value: string }
  | { type: 'blank'; index: number; answer: string }
> {
  const regex = /\{\{([^}]+)\}\}/g
  const parts: Array<{ type: 'text'; value: string } | { type: 'blank'; index: number; answer: string }> = []
  let lastIndex = 0
  let blankIndex = 0
  let match: RegExpExecArray | null = regex.exec(template)

  while (match !== null) {
    if (match.index > lastIndex) {
      parts.push({ type: 'text', value: template.slice(lastIndex, match.index) })
    }
    parts.push({ type: 'blank', index: blankIndex++, answer: match[1].trim() })
    lastIndex = match.index + match[0].length
    match = regex.exec(template)
  }

  if (lastIndex < template.length) {
    parts.push({ type: 'text', value: template.slice(lastIndex) })
  }

  return parts
}
