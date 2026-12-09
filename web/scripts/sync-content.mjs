import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const webRoot = path.resolve(__dirname, '..')
const repoRoot = path.resolve(webRoot, '..')
const outputDir = path.join(webRoot, 'src', 'data', 'generated')

fs.mkdirSync(outputDir, { recursive: true })

function readUtf8(relPath) {
  const full = path.join(repoRoot, relPath)
  return fs.readFileSync(full, 'utf8').replace(/\r\n/g, '\n')
}

function cleanInlineMd(str) {
  return String(str || '')
    .replace(/<br\s*\/?>/gi, ' / ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .trim()
}

function stripOuterBackticks(str) {
  const s = String(str || '').trim()
  if (s.startsWith('`') && s.endsWith('`') && s.length >= 2) {
    return s.slice(1, -1).trim()
  }
  return s
}

function splitMarkdownTableRow(line) {
  const trimmed = line.trim()
  if (!trimmed.startsWith('|')) return null
  const inner = trimmed.replace(/^\|/, '').replace(/\|$/, '')
  const cells = []
  let cur = ''
  let escaped = false
  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i]
    if (escaped) {
      cur += ch
      escaped = false
      continue
    }
    if (ch === '\\') {
      escaped = true
      continue
    }
    if (ch === '|') {
      cells.push(cur.trim())
      cur = ''
    } else {
      cur += ch
    }
  }
  cells.push(cur.trim())
  return cells
}

function isSeparatorRow(cells) {
  return cells.every((c) => /^:?-{2,}:?$/.test(c.replace(/\s+/g, '')))
}

function extractSection(text, startHeadingRegex, endHeadingRegex) {
  const lines = text.split('\n')
  let capturing = false
  const out = []
  for (const line of lines) {
    if (!capturing) {
      if (startHeadingRegex.test(line)) {
        capturing = true
      }
      continue
    }
    if (endHeadingRegex && endHeadingRegex.test(line)) {
      break
    }
    out.push(line)
  }
  return out
}

// 1. Parse logs/grammar-errors.md
function parseGrammarErrors(validationErrors) {
  const md = readUtf8('logs/grammar-errors.md')

  // 1a. Categories table
  const catLines = extractSection(md, /^##\s+一、/, /^##\s+二、/)
  const categories = []
  let headerSkipped = false
  for (const line of catLines) {
    const cells = splitMarkdownTableRow(line)
    if (!cells || cells.length < 3) continue
    if (isSeparatorRow(cells)) {
      headerSkipped = true
      continue
    }
    if (!headerSkipped) continue
    const tag = stripOuterBackticks(cells[0])
    categories.push({
      tag,
      label: tag.replace(/^\[|\]$/g, ''),
      commonPitfalls: cleanInlineMd(cells[1]),
      mnemonic: cleanInlineMd(cells[2]),
    })
  }

  // 1b. Detailed error log table
  const errLines = extractSection(md, /^##\s+三、/, /^##\s+四、/)
  const items = []
  for (const line of errLines) {
    const cells = splitMarkdownTableRow(line)
    if (!cells || isSeparatorRow(cells) || cells[0] === '日期 / 题目' || cells[0].includes('示例')) continue
    if (cells.length < 7) {
      validationErrors.push(`Section 三 row has ${cells.length} columns (expected 7): ${line.trim()}`)
      continue
    }

    const dateAndSource = cleanInlineMd(cells[0])
    const parts = dateAndSource.split('·').map((p) => p.trim())
    const dateLabel = parts[0] || ''
    const sourceTitle = parts.slice(1).join(' · ') || dateAndSource
    const tag = stripOuterBackticks(cells[1])
    const wrongSentence = cleanInlineMd(cells[2])
    const hint = cleanInlineMd(cells[3])
    const correctSentence = cleanInlineMd(cells[4])
    const rule = cleanInlineMd(cells[5])
    const clearedInDraft2 = cells[6].includes('✅')

    const idx = items.length + 1
    items.push({
      id: `err-${String(idx).padStart(3, '0')}`,
      dateLabel,
      sourceTitle,
      tag,
      wrongSentence,
      hint,
      correctSentence,
      rule,
      clearedInDraft2,
    })
  }

  const categoryStats = categories.map((cat) => {
    const matching = items.filter((it) => it.tag === cat.tag)
    return {
      tag: cat.tag,
      label: cat.label,
      total: matching.length,
      uncleared: matching.filter((it) => !it.clearedInDraft2).length,
    }
  })

  // 1c. Whitelist section
  const wlLines = extractSection(md, /^##\s+四、/, null)
  const whitelistDays = []
  let curDay = null
  let curSection = null

  for (const rawLine of wlLines) {
    const line = rawLine.trim()
    if (!line || line.startsWith('>')) continue
    const h3Match = line.match(/^###\s+(.+)$/)
    if (h3Match) {
      const fullTitle = cleanInlineMd(h3Match[1])
      const dayMatch = fullTitle.match(/^(Day\s*\d+)/i)
      curDay = {
        dayLabel: dayMatch ? dayMatch[1] : `Day ${whitelistDays.length + 1}`,
        title: fullTitle,
        sections: [],
      }
      whitelistDays.push(curDay)
      curSection = null
      continue
    }

    if (!curDay) continue

    const topBulletMatch = rawLine.match(/^-\s+\*\*([^*]+)\*\*[：:]?\s*(.*)$/)
    if (topBulletMatch) {
      const secTitle = topBulletMatch[1].trim()
      const inlineContent = topBulletMatch[2].trim()
      curSection = {
        title: secTitle,
        entries: [],
      }
      curDay.sections.push(curSection)
      if (inlineContent) {
        curSection.entries.push({
          id: `wl-${whitelistDays.length}-${curDay.sections.length}-0`,
          label: '',
          content: inlineContent,
        })
      }
      continue
    }

    const subBulletMatch = rawLine.match(/^\s*-\s+(.+)$/)
    if (subBulletMatch) {
      if (!curSection) {
        curSection = { title: '精选表达', entries: [] }
        curDay.sections.push(curSection)
      }
      const rawItem = subBulletMatch[1].trim()
      const labeled = rawItem.match(/^\*\*([^*]+)\*\*[：:]\s*(.+)$/)
      const idx = curSection.entries.length + 1
      if (labeled) {
        curSection.entries.push({
          id: `wl-${whitelistDays.length}-${curDay.sections.length}-${idx}`,
          label: labeled[1].trim(),
          content: labeled[2].trim(),
        })
      } else {
        curSection.entries.push({
          id: `wl-${whitelistDays.length}-${curDay.sections.length}-${idx}`,
          label: '',
          content: rawItem,
        })
      }
    }
  }

  return {
    syncedAt: new Date().toISOString(),
    categories,
    categoryStats,
    items,
    whitelistDays,
  }
}

// 2. Parse logs/progress.md
function parseProgress() {
  const md = readUtf8('logs/progress.md')
  const lines = md.split('\n')
  const days = []
  let headerSkipped = false

  for (const line of lines) {
    const cells = splitMarkdownTableRow(line)
    if (!cells || cells.length < 9) continue
    if (isSeparatorRow(cells)) {
      headerSkipped = true
      continue
    }
    if (!headerSkipped) continue
    const dayLabel = cleanInlineMd(cells[0])
    const dayMatch = dayLabel.match(/\d+/)
    const day = dayMatch ? Number(dayMatch[0]) : days.length + 1
    const draft2Cleared = cleanInlineMd(cells[6])
    const completed = draft2Cleared.includes('✅')
    days.push({
      day,
      dayLabel,
      date: cleanInlineMd(cells[1]),
      stage: cleanInlineMd(cells[2]),
      tasks: cleanInlineMd(cells[3]),
      draft1Done: cleanInlineMd(cells[4]),
      draft1Errors: cleanInlineMd(cells[5]),
      draft2Cleared,
      estimatedScore: cleanInlineMd(cells[7]),
      reviewNotes: cleanInlineMd(cells[8]),
      completed,
    })
  }

  const completedDays = days.filter((d) => d.completed).length
  const nextPending = days.find((d) => !d.completed)
  return {
    syncedAt: new Date().toISOString(),
    completedDays,
    currentDay: nextPending ? nextPending.day : days.length,
    totalDays: days.length,
    days,
  }
}

// 3. Parse docs/past-exams-index.md + sources/models/past-exam-models-2010-2026.md
function classifyPartBType(typeLabel) {
  if (typeLabel.includes('饼')) return 'pie'
  if (typeLabel.includes('表格')) return 'table'
  if (typeLabel.includes('动态') || typeLabel.includes('折线')) return 'trend'
  return 'multi-bar'
}

function classifyPartAFunction(year) {
  if ([2013, 2015, 2021, 2022, 2025].includes(year)) return '邀请与活动通知'
  if ([2011, 2016, 2017, 2020, 2023].includes(year)) return '建议、推荐与介绍'
  if ([2019, 2024].includes(year)) return '计划汇报与征询'
  if ([2010, 2014, 2026].includes(year)) return '社交感谢与回复'
  if (year === 2018) return '道歉与改期'
  return '投诉与求解决'
}

function parseExams() {
  const indexMd = readUtf8('docs/past-exams-index.md')
  const modelsMd = readUtf8('sources/models/past-exam-models-2010-2026.md')

  // 3a. Four major traps
  const trapLines = extractSection(indexMd, /^##\s+一、/, /^##\s+二、/)
  const examTraps = []
  let curTrap = null
  for (const rawLine of trapLines) {
    const line = rawLine.trim()
    const topMatch = line.match(/^\d+\.\s+\*\*([^*]+)\*\*[：:]?\s*$/)
    if (topMatch) {
      const heading = topMatch[1].trim()
      const yrMatch = heading.match(/^(.+?)[（(]([^）)]+)[）)]$/)
      curTrap = {
        id: `trap-${examTraps.length + 1}`,
        title: yrMatch ? yrMatch[1].trim() : heading,
        years: yrMatch ? yrMatch[2].trim() : '',
        detail: '',
      }
      examTraps.push(curTrap)
      continue
    }
    if (curTrap && line.startsWith('-')) {
      if (line === '---') break
      const piece = cleanInlineMd(line.replace(/^-\s*/, ''))
      if (piece) {
        curTrap.detail = curTrap.detail ? `${curTrap.detail}\n${piece}` : piece
      }
    }
  }

  // 3b. Part B index table
  const partBLines = extractSection(indexMd, /^###\s+2\.2\s+/, /^##\s+三、/)
  const partBMap = new Map()
  let pbHeaderSkipped = false
  for (const line of partBLines) {
    const cells = splitMarkdownTableRow(line)
    if (!cells || cells.length < 5) continue
    if (isSeparatorRow(cells)) {
      pbHeaderSkipped = true
      continue
    }
    if (!pbHeaderSkipped) continue
    const yearMatch = cells[0].match(/(\d{4})/)
    if (!yearMatch) continue
    const year = Number(yearMatch[1])
    const isKey = cells[0].includes('★')
    const chartTypeLabel = cleanInlineMd(cells[2])
    partBMap.set(year, {
      isKey,
      topicTitle: cleanInlineMd(cells[1]),
      chartTypeLabel,
      chartCategory: classifyPartBType(chartTypeLabel),
      recommendedAngles: cleanInlineMd(cells[3]),
      pitfallAndSchedule: cleanInlineMd(cells[4]),
    })
  }

  // 3c. Part A index table
  const partALines = extractSection(indexMd, /^###\s+3\.2\s+/, null)
  const partAMap = new Map()
  let paHeaderSkipped = false
  for (const line of partALines) {
    const cells = splitMarkdownTableRow(line)
    if (!cells || cells.length < 5) continue
    if (isSeparatorRow(cells)) {
      paHeaderSkipped = true
      continue
    }
    if (!paHeaderSkipped) continue
    const yearMatch = cells[0].match(/(\d{4})/)
    if (!yearMatch) continue
    const year = Number(yearMatch[1])
    const isKey = cells[0].includes('★')
    partAMap.set(year, {
      isKey,
      genreAndRecipient: cleanInlineMd(cells[1]),
      keyPoints: cleanInlineMd(cells[2]),
      toneAndSignature: cleanInlineMd(cells[3]),
      pitfallAndSchedule: cleanInlineMd(cells[4]),
      functionType: classifyPartAFunction(year),
    })
  }

  // 3d. Models per year from sources/models/past-exam-models-2010-2026.md
  const modelMap = new Map()
  const modelLines = modelsMd.split('\n')
  let curYear = null
  let curPart = null
  let curBlockLines = []
  let curMetaTitle = ''
  let curReuseTags = []

  function flushBlock() {
    if (!curYear || !curPart) return
    const entry = modelMap.get(curYear) || {}
    // Group quote lines into paragraphs separated by blank quote lines
    const paragraphs = []
    let buffer = []
    for (const ql of curBlockLines) {
      const stripped = ql.replace(/^>\s?/, '').replace(/\s+$/, '')
      if (stripped === '') {
        if (buffer.length > 0) {
          paragraphs.push(buffer.join('\n'))
          buffer = []
        }
      } else {
        buffer.push(stripped.replace(/\*([^*]+)\*/g, '$1'))
      }
    }
    if (buffer.length > 0) {
      paragraphs.push(buffer.join('\n'))
    }

    if (curPart === 'A') {
      const metaParts = curMetaTitle.split('·').map((s) => s.trim())
      const sigMatch = curMetaTitle.match(/署名\s*`?([^`）)]+)`?/)
      entry.partA = {
        metaTitle: curMetaTitle,
        toneLabel: metaParts[1] || '现代应用风',
        signature: sigMatch ? sigMatch[1].trim() : curYear === 2015 ? 'The Student Union' : curYear <= 2012 ? 'Zhang Wei' : 'Li Ming',
        paragraphs,
      }
    } else {
      entry.partB = {
        metaTitle: curMetaTitle,
        paragraphs,
        reuseTags: curReuseTags,
      }
    }
    modelMap.set(curYear, entry)
    curBlockLines = []
    curReuseTags = []
  }

  for (const rawLine of modelLines) {
    const yearHeading = rawLine.match(/^##\s+(\d{4})\s*年/)
    if (yearHeading) {
      flushBlock()
      curYear = Number(yearHeading[1])
      curPart = null
      continue
    }
    const partHeading = rawLine.match(/^###\s+Part\s+(A|B)[（(](.+)[）)]\s*$/)
    if (partHeading && curYear) {
      flushBlock()
      curPart = partHeading[1]
      curMetaTitle = cleanInlineMd(partHeading[2])
      continue
    }
    if (curPart && rawLine.trim().startsWith('>')) {
      curBlockLines.push(rawLine.trim())
      continue
    }
    const tagLine = rawLine.match(/^-\s+\*\*复用标签\*\*[：:]\s*(.+)$/)
    if (tagLine && curPart === 'B') {
      curReuseTags = tagLine[1]
        .split(/[｜/]/)
        .map((t) => cleanInlineMd(stripOuterBackticks(t)))
        .filter(Boolean)
    }
  }
  flushBlock()

  const years = Array.from(partBMap.keys()).sort((a, b) => b - a)
  const exams = years.map((year) => {
    const pb = partBMap.get(year)
    const pa = partAMap.get(year)
    const models = modelMap.get(year) || {}
    return {
      year,
      isKeyExam: Boolean(pb?.isKey || pa?.isKey),
      partA: {
        genreAndRecipient: pa?.genreAndRecipient || '',
        keyPoints: pa?.keyPoints || '',
        toneAndSignature: pa?.toneAndSignature || '',
        pitfallAndSchedule: pa?.pitfallAndSchedule || '',
        functionType: pa?.functionType || classifyPartAFunction(year),
        model: models.partA || {
          metaTitle: '',
          toneLabel: '',
          signature: 'Li Ming',
          paragraphs: [],
        },
      },
      partB: {
        topicTitle: pb?.topicTitle || '',
        chartTypeLabel: pb?.chartTypeLabel || '',
        chartCategory: pb?.chartCategory || 'multi-bar',
        recommendedAngles: pb?.recommendedAngles || '',
        pitfallAndSchedule: pb?.pitfallAndSchedule || '',
        model: models.partB || {
          metaTitle: '',
          paragraphs: [],
          reuseTags: [],
        },
      },
    }
  })

  return {
    syncedAt: new Date().toISOString(),
    examTraps,
    exams,
  }
}

const errorLogIssues = []
const errorsData = parseGrammarErrors(errorLogIssues)
const validTags = new Set(errorsData.categories.map((category) => category.tag))
const requiredErrorFields = ['wrongSentence', 'hint', 'correctSentence', 'rule']
for (const item of errorsData.items) {
  const rowLabel = `${item.id} (${item.dateLabel} · ${item.sourceTitle})`
  if (!validTags.has(item.tag)) {
    errorLogIssues.push(`${rowLabel}: invalid tag ${JSON.stringify(item.tag)}`)
  }
  for (const field of requiredErrorFields) {
    if (!item[field]) errorLogIssues.push(`${rowLabel}: empty ${field}`)
  }
}
if (errorLogIssues.length > 0) {
  console.error('Grammar error log integrity check failed (logs/grammar-errors.md):')
  for (const issue of errorLogIssues) console.error(`  - ${issue}`)
  process.exit(1)
}

const progressData = parseProgress()
const examsData = parseExams()

fs.writeFileSync(path.join(outputDir, 'errors.json'), JSON.stringify(errorsData, null, 2), 'utf8')
fs.writeFileSync(path.join(outputDir, 'progress.json'), JSON.stringify(progressData, null, 2), 'utf8')
fs.writeFileSync(path.join(outputDir, 'exams.json'), JSON.stringify(examsData, null, 2), 'utf8')

const missingModels = examsData.exams.filter(
  (e) => e.partA.model.paragraphs.length === 0 || e.partB.model.paragraphs.length === 0
)

console.log(
  `Synced: ${errorsData.items.length} errors, ${errorsData.whitelistDays.length} whitelist days, ${progressData.days.length} sprint days, ${examsData.exams.length} exams.`
)

if (examsData.exams.length !== 17 || missingModels.length > 0) {
  console.error('Sync integrity check failed:', {
    examCount: examsData.exams.length,
    missingYears: missingModels.map((m) => m.year),
  })
  process.exit(1)
}
