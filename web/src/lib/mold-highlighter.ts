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
    'The bar chart compares',
    'The bar chart tracks changes in',
    'The pie chart breaks down',
    'The line chart tracks changes in',
    'The table compares',
    'ranks first',
    'chosen by',
    'cited by',
    'reported by',
    'accounts for the largest share',
    'account for the largest share',
    'constitutes the majority',
    'receive noticeably lower shares',
    'receives the lowest share',
    'make up much smaller shares',
    'make up only',
    'makes up only',
    'made up only',
    'making up',
    'represents',
    'represented',
    'stands out with',
    'stand out with',
    'report zero satisfaction',
    'rose steadily from',
    'rose noticeably from',
    'rose gradually from',
    'increased markedly from',
    'increasing slightly from',
    'climbed much faster',
    'climbed sharply to',
    'climbed slowly from',
    'surged dramatically from',
    'surges noticeably to',
    'declined gradually from',
    'declined from',
    'dropped from',
    'remained nearly stable',
    'remained nearly unchanged',
    'stays relatively high',
    'edging up from',
    'overtaking',
    'doubled from',
    'doubling to',
    'nearly tripling overall to reach',
    'Several factors explain',
    'Two primary reasons lie behind',
    'Two primary reasons explain',
    'Two main factors lie behind',
    'Two primary drivers lie behind',
    'is encouraging',
    'is understandable',
    'it is essential to',
    'it is essential for',
    'it is important to',
    'it is helpful for',
  ],
  connector: [
    'followed closely by',
    'followed almost evenly by',
    'followed by',
    'By contrast,',
    'In sharp contrast,',
    'Meanwhile,',
    'Over the same period,',
    'During this twenty-year period,',
    'First,',
    'Beyond physical exercise,',
    'Beyond academic growth,',
    'Beyond that,',
    'In addition,',
    'Overall,',
    'At the same time,',
    'With continued support',
    'With continued investment',
    'With continued upgrades',
    'With mindful time management,',
    'With proper time management,',
    'Whatever route they choose,',
    'As graduation approaches,',
    'In the senior year, however,',
    'whereas',
    'rather than',
    'while',
  ],
  chunk: [
    'high accessibility and digital convenience',
    'high accessibility and flexibility',
    'high accessibility',
    'digital convenience',
    'anytime and anywhere',
    'rising disposable income',
    'stronger rural purchasing power',
    'stronger purchasing power',
    "households' purchasing power",
    'purchasing power',
    'a clear shift toward quality and personal experience',
    'a shift toward quality and personal experience',
    'value cost-effectiveness',
    'attract and retain customers',
    'rising living standards',
    'higher living standards',
    'growing health awareness',
    'relieve daily stress',
    'relieve academic pressure',
    'relieve financial pressure',
    'relieving pressure',
    'physical and mental well-being',
    'overall well-being',
    "fit easily into seniors' daily routines",
    'fit exercise easily into their daily routines',
    'passive and relaxing activities',
    'more active options',
    'hands-on experience',
    'practical skills',
    'competitive job market',
    'pursue further education',
    'pursuing further education',
    'curiosity and independent thinking',
    'all-round development',
    'self-directed learning',
    'lifelong learning',
    'efficient learning tools',
    'pure entertainment devices',
    'expanded public services',
    'expanded public health campaigns',
    'social support',
    'bridge the gap',
    'bridged the gap',
    'cater to different needs',
    'cater to employees',
    'strike a balance between',
    'turn awareness into daily habits',
    'bring lasting benefits',
    'bring even greater benefits',
    'positive social progress',
    'meaningful social progress',
    'in the years ahead',
    'passive rest and active social engagement',
    'cultural enrichment',
    'heritage preservation',
    'cultural literacy',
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
    'I am writing to',
    'I am writing on behalf of',
    'I would love for you to',
    'I would like to invite you to',
    'I would like to sincerely invite you to',
    'I would like to propose',
    'I would like to share',
    'I would strongly recommend',
    'I am honored to accept',
    'I deeply regret',
    'I am truly grateful',
    'I am really excited',
    'I would appreciate it if you could',
    'I would appreciate your feedback',
    'Would it be convenient for you if we rescheduled',
    'Could you let me know if',
    'Could you give me some practical advice',
    'Please let me know',
    'Thank you so much for',
    'Thank you very much for',
    'Thanks for asking for my advice',
    'Congratulations on',
    'We are now recruiting',
    'will be held',
    'will host',
    'will take place',
    'is scheduled for',
    'I plan to divide',
    'I suggest dividing',
  ],
  connector: [
    'How have you been?',
    'Between the two options,',
    'First,',
    'Second,',
    'Next,',
    'Finally,',
    'As for the arrangements,',
    'Regarding your question about',
    'As you prepare for',
    'To make the talk',
    'To make your visit smoother,',
    'To return your kindness,',
    'Unfortunately,',
    'If you are interested,',
    'If you would like to',
    'If you decide to go,',
    'Looking forward to',
    'I look forward to your reply',
    'I look forward to your early reply',
    'Wishing you',
    'Thanks again for',
    'Thank you again for',
    'Thank you very much for your understanding',
    'Thank you for your guidance',
    'Thank you for your prompt attention to this matter',
    'Feel free to write back',
  ],
  chunk: [
    'adapted from',
    'take part in',
    'broaden your horizons',
    "broaden participants' horizons",
    'meet people with similar hobbies',
    'in person',
    'warm hospitality',
    'completely at home',
    'conflicts directly with my travel schedule',
    'prevents me from',
    'any inconvenience this sudden change may cause',
    'arrange a replacement or a full refund as soon as possible',
    'as soon as possible',
    'quality problem',
    'serious defects',
    'good communication skills',
    'build teamwork skills',
    'practical suggestions',
    'time-management habits',
    'get along smoothly',
    'exchange ideas',
    'book a ticket online in advance',
    'make a real difference',
    'by sending a brief introduction to',
    'paid off',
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
