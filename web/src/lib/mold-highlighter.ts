import type { HandbookSegment, SegmentRole } from '@/types/content'

interface MatchSpan {
  start: number
  end: number
  role: SegmentRole
}

const ROLE_PRIORITY: Record<SegmentRole, number> = {
  chunk: 4,
  verb: 3,
  connector: 2,
  data: 1,
  trap: 0,
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function buildPhraseRegex(phrase: string): RegExp {
  const escaped = escapeRegExp(phrase)
  const startsWord = /^[A-Za-z0-9]/.test(phrase)
  const endsWord = /[A-Za-z0-9]$/.test(phrase)
  const prefix = startsWord ? '\\b' : ''
  const suffix = endsWord ? '\\b' : ''
  return new RegExp(`${prefix}${escaped}${suffix}`, 'gi')
}

const PART_B_PHRASES: Record<'verb' | 'connector' | 'chunk', string[]> = {
  verb: [
    'The bar chart illustrates',
    'The bar chart tracks changes in',
    'The pie chart breaks down',
    'The line chart tracks changes in',
    'The table compares',
    'ranks first',
    'rank first',
    'ranks second',
    'ranked second',
    'chosen by',
    'cited by',
    'reported by',
    'accounts for the largest share',
    'account for the largest share',
    'accounted for the largest share',
    'constitutes the majority',
    'receive noticeably lower shares',
    'show slightly lower rates',
    'make up merely',
    'make up',
    'made up',
    'making up',
    'represents',
    'represent',
    'represented',
    'stands out with',
    'stand out with',
    'report zero satisfaction',
    'rose steadily from',
    'rose gradually from',
    'climbed much faster',
    'climbed sharply to',
    'experienced an even sharper rise',
    'jumping from',
    'declined gradually from',
    'declined from',
    'remained relatively stable',
    'edging up from',
    'overtaking',
    'doubling from',
    'doubling to',
    'nearly tripling overall to reach',
    'primarily stems from two key factors',
    'stand out for',
    'stands out for',
    'This enables',
    'rely heavily on',
    'relies heavily on',
    'remain relatively scarce',
    'remains relatively scarce',
    'prompt',
    'prompts',
    'treat',
    'largely shape',
    'is encouraging and reflects',
    'is understandable in modern life',
    'it is essential to',
    'it is essential for',
    'could provide',
  ],
  connector: [
    'followed closely by',
    'followed by',
    'By contrast,',
    'In sharp contrast,',
    'Meanwhile,',
    'First and foremost,',
    'Beyond that,',
    'Yet',
    'Consequently,',
    'Taken together,',
    'Overall,',
    'With continued support from',
    'With continued guidance from',
    'With proper planning,',
    'To support',
    'whereas',
    'rather than',
    'while',
    'such as',
  ],
  chunk: [
    'the results of a survey on the main',
    'high accessibility and low entry barrier',
    'high accessibility and digital convenience',
    'high accessibility and flexible nature',
    'high accessibility and wide reach',
    'high accessibility and affordable prices',
    'high accessibility',
    'digital convenience',
    'hands-on nature',
    'interactive and open nature',
    'interactive nature',
    'relaxing nature',
    'practical and hands-on nature',
    'flexible nature',
    'effortlessly',
    'more effectively',
    'anytime and anywhere',
    'in their daily routines',
    'in their daily study routines',
    'in their busy daily lives',
    'rising disposable income',
    'rising living standards',
    'stronger domestic consumption',
    'stronger purchasing power',
    'upgraded rural express services',
    'daily necessities',
    'quality and personal experience',
    'the enjoyable dining experience they create',
    'cost-effectiveness',
    'growing health awareness',
    'relieve daily stress',
    'stay energetic',
    'physical and mental well-being',
    'long-term development',
    'growing expectations',
    'passive rest and active social engagement',
    'suitable venues and company',
    'community facilities and organized programs',
    'demanding coursework',
    'a competitive job market',
    'classroom knowledge',
    'practical skills',
    'hands-on skills',
    'pursuing further education',
    'expanded public services',
    'efficient learning tools',
    'pure entertainment devices',
    'an indispensable daily service',
    'an indispensable daily necessity',
    'a rare choice',
    'a rare luxury',
    'a pleasant social experience',
    'a basic need',
    'practical career paths',
    'risky choices',
    'a practical first choice',
    'a low-end alternative',
    'other options',
    'other gains',
    'other benefits',
    'other purposes',
    'other factors',
    'cater to different needs',
    'more accessible options',
    'better services',
    'strike a balance between',
    'the practical value',
    'the educational value',
    'the cultural value',
    'positive social progress',
    'is likely to bring lasting benefits in the years ahead',
    'are likely to bring lasting benefits in the years ahead',
    'are likely to gain lasting benefits',
    'achieve better development',
    'enjoy a more meaningful life',
    'enjoy a more meaningful holiday',
    'in the years ahead',
    'increasingly',
  ],
}

const PART_B_DATA_PATTERNS: RegExp[] = [
  /\b\d+(?:\.\d+)?%/g,
  /\b\d+(?:,\d{3})*(?:\.\d+)?\s+(?:billion|million)\b(?:\s+(?:parcels|visits))?/gi,
  /\bbetween\s+\d{4}\s+and\s+\d{4}\b/gi,
  /\bfrom\s+\d{4}\s+to\s+\d{4}\b/gi,
  /\b(?:in|by)\s+\d{4}\b/gi,
  /\bof respondents\b/gi,
  /\bof the total\b/gi,
  /\brespectively\b/gi,
]

const PART_A_PHRASES: Record<'verb' | 'connector' | 'chunk', string[]> = {
  verb: [
    'I am writing on behalf of the Student Union to',
    'I am writing to',
    'am writing to',
    'I would love for you to',
    'I would love to',
    'I would be delighted to',
    'I would like to propose the topic:',
    'I would strongly recommend',
    'I am honored to accept',
    'I am truly sorry that',
    'will not be able to',
    'I deeply regret',
    'I especially loved',
    'I am also curious about',
    'I found two serious problems',
    'I would appreciate it if you could',
    'I would appreciate your feedback',
    'Would you mind rescheduling',
    'Could you tell me',
    'Please reply to this email',
    'Please let me know',
    'Thank you so much for',
    'Thank you very much for',
    'Thank you for entrusting me with',
    'Congratulations on',
    'Our university will hold',
    'We are now looking for',
    'will be held',
    'It will feature',
    'You are also welcome to',
    'is well known for',
    'is closely linked to',
    'I plan to divide',
    'I suggest dividing',
    'complain about a few annoying issues with',
    'seek a proper solution',
    'reply to this email',
    'apply for',
    'adapt to',
  ],
  connector: [
    'I hope this email finds you well.',
    'Thanks for your email.',
    'To be honest,',
    'Based on my experience,',
    'Knowing your strong interest in',
    'During the tour,',
    'In my daily life,',
    'In addition,',
    'First,',
    'Second,',
    'Next,',
    'Finally,',
    'As for the arrangements,',
    'Unfortunately,',
    'which helps you',
    'which helps us',
    'which helps students',
    'which gives you a great chance to',
    'which will make',
    'along with',
    'as soon as',
    'followed by a brief question-and-answer session',
    'I hope my advice helps you',
    'I hope my suggestions help you',
    'Once again, congratulations!',
    'Looking forward to your reply',
    'I look forward to your reply',
    'Thanks again for',
    'Thank you very much for your understanding',
    'Thank you for your guidance.',
    'Thank you for your prompt attention to this matter',
    'Feel free to write back',
  ],
  chunk: [
    'adapted from',
    'warmly invite you to',
    'warmly invite all of you to',
    'take part',
    'truly memorable',
    'truly meaningful',
    'It will be a great opportunity to',
    'broaden your horizons',
    'meet people with similar hobbies',
    'in person',
    'share two practical suggestions',
    'practical advice',
    'warm hospitality',
    'completely at home',
    'conflicts with my travel schedule',
    'prevents me from',
    'any inconvenience this sudden change may cause',
    'arrange a replacement or a full refund as soon as possible',
    'as soon as possible',
    'carry out our plan efficiently',
    'split up to investigate',
    'compile all our results into a concise report',
    'outline the arrangements for your review',
    'outline my presentation for your review',
    'need any adjustment',
    'needs any adjustment',
    'a quiet and tidy living space',
    'very different from',
    'catching up soon',
    'sense of well-being',
    'wonderful and fulfilling college life',
    'by sending a brief introduction to',
    'good communication skills',
  ],
}

const PART_A_DATA_PATTERNS: RegExp[] = [
  /\b\d{1,2}:\d{2}\s*(?:a\.m\.|p\.m\.)/gi,
  /\b(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2}(?:,\s*\d{4})?\b/g,
  /(?:^|\n)(?:Dear\s+[^,\n]+,|Yours,|Sincerely,|Notice|The Student Union|Li Ming|Zhang Wei)\b/g,
]

interface CompiledRule {
  regex: RegExp
  role: SegmentRole
  trimLeadingNewline?: boolean
}

function compileRules(
  phrases: Record<'verb' | 'connector' | 'chunk', string[]>,
  dataPatterns: RegExp[]
): CompiledRule[] {
  const rules: CompiledRule[] = []
  for (const role of ['chunk', 'verb', 'connector'] as const) {
    for (const phrase of phrases[role]) {
      rules.push({ regex: buildPhraseRegex(phrase), role })
    }
  }
  for (const pat of dataPatterns) {
    rules.push({
      regex: new RegExp(pat.source, pat.flags.includes('g') ? pat.flags : `${pat.flags}g`),
      role: 'data',
      trimLeadingNewline: pat.source.startsWith('(?:^|\\n)'),
    })
  }
  return rules
}

const PART_B_RULES = compileRules(PART_B_PHRASES, PART_B_DATA_PATTERNS)
const PART_A_RULES = compileRules(PART_A_PHRASES, PART_A_DATA_PATTERNS)

export function highlightModelParagraph(
  text: string,
  part: 'partA' | 'partB'
): HandbookSegment[] {
  if (!text) return []

  const rules = part === 'partB' ? PART_B_RULES : PART_A_RULES
  const spans: MatchSpan[] = []

  for (const rule of rules) {
    rule.regex.lastIndex = 0
    let match: RegExpExecArray | null = rule.regex.exec(text)
    while (match !== null) {
      let start = match.index
      let raw = match[0]
      if (rule.trimLeadingNewline && raw.startsWith('\n')) {
        start += 1
        raw = raw.slice(1)
      }
      const end = start + raw.length
      if (end > start) {
        spans.push({ start, end, role: rule.role })
      }
      if (match[0].length === 0) {
        rule.regex.lastIndex += 1
      }
      match = rule.regex.exec(text)
    }
  }

  if (spans.length === 0) {
    return [{ text }]
  }

  spans.sort((a, b) => {
    if (a.start !== b.start) return a.start - b.start
    const lenDiff = b.end - b.start - (a.end - a.start)
    if (lenDiff !== 0) return lenDiff
    return ROLE_PRIORITY[b.role] - ROLE_PRIORITY[a.role]
  })

  const segments: HandbookSegment[] = []
  let cursor = 0

  for (const span of spans) {
    if (span.start < cursor) continue
    if (span.start > cursor) {
      segments.push({ text: text.slice(cursor, span.start) })
    }
    segments.push({
      text: text.slice(span.start, span.end),
      role: span.role,
      maskable: true,
    })
    cursor = span.end
  }

  if (cursor < text.length) {
    segments.push({ text: text.slice(cursor) })
  }

  return segments
}
