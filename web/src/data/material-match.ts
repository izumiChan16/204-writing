import { HANDBOOK_CARDS } from '@/data/handbook-cards'
import type { AngleSlotKey, FlashcardAngleId } from '@/types/content'

export type MatchPool = 'exam' | 'everyday'
export type MatchChartKind = 'multi-bar' | 'pie' | 'trend' | 'table'
export type MatchPluginChoice = 'A' | 'B'
export type MatchConclusionChoice = '1' | '2' | '3'
export type MatchDrawerId = FlashcardAngleId | 'B-C-01'

export type DrawerPhraseId =
  | 'B-A-01-0' | 'B-A-01-1' | 'B-A-01-2' | 'B-A-01-3' | 'B-A-01-4' | 'B-A-01-5' | 'B-A-01-6' | 'B-A-01-7'
  | 'B-A-02-0' | 'B-A-02-1' | 'B-A-02-2' | 'B-A-02-3' | 'B-A-02-4' | 'B-A-02-5' | 'B-A-02-6' | 'B-A-02-7'
  | 'B-A-03-0' | 'B-A-03-1' | 'B-A-03-2' | 'B-A-03-3' | 'B-A-03-4' | 'B-A-03-5' | 'B-A-03-6' | 'B-A-03-7'
  | 'B-A-04-0' | 'B-A-04-1' | 'B-A-04-2' | 'B-A-04-3' | 'B-A-04-4' | 'B-A-04-5' | 'B-A-04-6' | 'B-A-04-7'
  | 'B-A-05-0' | 'B-A-05-1' | 'B-A-05-2' | 'B-A-05-3' | 'B-A-05-4' | 'B-A-05-5' | 'B-A-05-6' | 'B-A-05-7'
  | 'B-C-B-01' | 'B-C-B-02' | 'B-C-B-03' | 'B-C-B-04' | 'B-C-B-05'
  | 'B-C-G-01' | 'B-C-G-02' | 'B-C-G-03' | 'B-C-G-04'

export interface DrawerPhraseEntry {
  id: DrawerPhraseId
  drawerId: MatchDrawerId
  badgeLabel: string // '视角1'..'视角5' | '尾段'
  angleIndex: number // 1..5 for body perspectives, 6 for conclusion drawer
  slot: AngleSlotKey
  zhCue: string
  enPhrase: string
  tip?: string
}

export interface DrawerGroupMeta {
  id: MatchDrawerId
  index: number
  kind: 'body' | 'conclusion'
  shortLabel: string
  mobileLabel: string
  title: string
  summary: string
  topics: string[]
  phrases: DrawerPhraseEntry[]
}

export interface MatchDataBar {
  label: string
  value: number
  display: string
  emphasis?: 'top' | 'low' | 'neutral'
}

export interface MatchTrendRow {
  label: string
  steps: string
  delta: string
  direction: 'up' | 'down' | 'flat'
}

export interface MatchTableData {
  headers: string[]
  rows: Array<{
    group: string
    values: Array<{ text: string; tone?: 'high' | 'low' | 'neutral' }>
  }>
}

export interface PhraseAdaptation {
  phraseId: DrawerPhraseId
  usedAs: string
  noteZh: string
}

export interface MaterialMatchQuestion {
  id: string
  pool: MatchPool
  year?: number
  code: string
  title: string
  chartKind: MatchChartKind
  chartLabel: string
  promptBrief: string
  bars?: MatchDataBar[]
  trends?: MatchTrendRow[]
  table?: MatchTableData
  recommendedAngles: FlashcardAngleId[]
  corePhrases: DrawerPhraseId[]
  acceptablePhrases: DrawerPhraseId[]
  recommendedPlugin: MatchPluginChoice
  acceptablePlugins?: MatchPluginChoice[]
  recommendedConclusion: MatchConclusionChoice
  acceptableConclusions?: MatchConclusionChoice[]
  strategyZh: string
  offTrackHintZh: string
  bodyParagraph: string
  conclusionParagraph: string
  adaptations: PhraseAdaptation[]
}

export const PLUGIN_OPTIONS: Array<{
  id: MatchPluginChoice
  label: string
  shortLabel: string
  cue: string
}> = [
  {
    id: 'A',
    label: '插件 A · 对比受限',
    shortLabel: '插件 A',
    cue: 'rely heavily on ... Yet remain(s) scarce',
  },
  {
    id: 'B',
    label: '插件 B · 双正向驱动',
    shortLabel: '插件 B',
    cue: 'prompt(s) ... treat A as X rather than Y',
  },
]

export const CONCLUSION_OPTIONS: Array<{
  id: MatchConclusionChoice
  label: string
  shortLabel: string
  cue: string
}> = [
  {
    id: '1',
    label: '① 正向展望',
    shortLabel: '① 正向',
    cue: 'encouraging → bring lasting benefits',
  },
  {
    id: '2',
    label: '② 机构改善',
    shortLabel: '② 机构',
    cue: 'strike a balance → To support ... could provide',
  },
  {
    id: '3',
    label: '③ 个人平衡',
    shortLabel: '③ 个人',
    cue: 'essential for ... to strike a balance → gain lasting benefits',
  },
]

export const BODY_SPINE_CUES = [
  { step: '句1', verb: 'stems from', note: '总起双因' },
  { step: '句2', verb: 'stand(s) out for', note: '事物特质' },
  { step: '句3', verb: 'enables ... to', note: '具体赋能' },
  { step: '句4', verb: 'rely heavily on / prompt(s)', note: 'A受限 · B驱动' },
  { step: '句5', verb: 'remain(s) scarce / treat ... as', note: 'A稀缺 · B定位' },
  { step: '句6', verb: 'largely shape', note: '回扣主题' },
] as const

const ANGLE_META: Record<FlashcardAngleId, { index: number; shortLabel: string; mobileLabel: string }> = {
  'B-A-01': { index: 1, shortLabel: '数字便利', mobileLabel: '数字' },
  'B-A-02': { index: 2, shortLabel: '消费文旅', mobileLabel: '文旅' },
  'B-A-03': { index: 3, shortLabel: '健康减压', mobileLabel: '健康' },
  'B-A-04': { index: 4, shortLabel: '成长职场', mobileLabel: '成长' },
  'B-A-05': { index: 5, shortLabel: '公服政策', mobileLabel: '公服' },
}

const ANGLE_IDS: FlashcardAngleId[] = ['B-A-01', 'B-A-02', 'B-A-03', 'B-A-04', 'B-A-05']

const BODY_DRAWER_GROUPS: DrawerGroupMeta[] = ANGLE_IDS.map((angleId) => {
  const card = HANDBOOK_CARDS.find((c) => c.id === angleId)
  const meta = ANGLE_META[angleId]
  const rows = (card?.angleRows ?? []).slice(0, 7) // 0..6 = 纯中段 7 张卡（句2×2、句3×2、插件B×2、插件A×1）
  return {
    id: angleId,
    index: meta.index,
    kind: 'body',
    shortLabel: meta.shortLabel,
    mobileLabel: meta.mobileLabel,
    title: card?.title ?? `视角 ${meta.index}`,
    summary: card?.summary ?? '',
    topics: card?.topics ?? [],
    phrases: rows.map((row, idx) => ({
      id: `${angleId}-${idx}` as DrawerPhraseId,
      drawerId: angleId,
      badgeLabel: `视角${meta.index}`,
      angleIndex: meta.index,
      slot: row.slot,
      zhCue: row.zhCue,
      enPhrase: row.enPhrase,
      tip: row.tip,
    })),
  }
})

function handbookRowPhrase(angleId: FlashcardAngleId, rowIndex: number): DrawerPhraseEntry {
  const card = HANDBOOK_CARDS.find((c) => c.id === angleId)
  const row = card?.angleRows?.[rowIndex]
  return {
    id: `${angleId}-${rowIndex}` as DrawerPhraseId,
    drawerId: 'B-C-01',
    badgeLabel: '尾段',
    angleIndex: 6,
    slot: row?.slot ?? '尾段②·举措',
    zhCue: row?.zhCue ?? '',
    enPhrase: row?.enPhrase ?? '',
    tip: row?.tip,
  }
}

const CONCLUSION_PHRASES: DrawerPhraseEntry[] = [
  // 槽 1：尾段·平衡（strike a balance between ___）— 覆盖尾段②与尾段③全部高频平衡对
  handbookRowPhrase('B-A-01', 7),
  handbookRowPhrase('B-A-02', 7),
  {
    id: 'B-C-B-01',
    drawerId: 'B-C-01',
    badgeLabel: '尾段',
    angleIndex: 6,
    slot: '尾段·平衡',
    zhCue: '被动休息与积极运动',
    enPhrase: 'passive rest and active exercise',
    tip: '老人休闲 / 锻炼 / 下班放松',
  },
  {
    id: 'B-C-B-02',
    drawerId: 'B-C-01',
    badgeLabel: '尾段',
    angleIndex: 6,
    slot: '尾段·平衡',
    zhCue: '放松休闲与个人成长',
    enPhrase: 'relaxation and personal growth',
    tip: '旅游目的 / 休闲娱乐',
  },
  {
    id: 'B-C-B-03',
    drawerId: 'B-C-01',
    badgeLabel: '尾段',
    angleIndex: 6,
    slot: '尾段·平衡',
    zhCue: '学业学习与实践技能',
    enPhrase: 'academic study and practical skills',
    tip: '毕业去向 / 兼职 / 课外兴趣',
  },
  {
    id: 'B-C-B-04',
    drawerId: 'B-C-01',
    badgeLabel: '尾段',
    angleIndex: 6,
    slot: '尾段·平衡',
    zhCue: '工作压力与个人福祉',
    enPhrase: 'work stress and personal well-being',
    tip: '职场满意度 / 夜校 / 混合办公',
  },
  {
    id: 'B-C-B-05',
    drawerId: 'B-C-01',
    badgeLabel: '尾段',
    angleIndex: 6,
    slot: '尾段·平衡',
    zhCue: '城市与农村发展',
    enPhrase: 'urban and rural development',
    tip: '城镇化 / 城乡公共服务',
  },

  // 槽 2：尾段②·支持目标（To support [人群]'s ___）— 4 选 1 全覆盖
  {
    id: 'B-C-G-01',
    drawerId: 'B-C-01',
    badgeLabel: '尾段',
    angleIndex: 6,
    slot: '尾段②·目标',
    zhCue: '身心健康',
    enPhrase: 'physical and mental well-being',
    tip: '健康 / 锻炼 / 老人 / 减压类',
  },
  {
    id: 'B-C-G-02',
    drawerId: 'B-C-01',
    badgeLabel: '尾段',
    angleIndex: 6,
    slot: '尾段②·目标',
    zhCue: '长期发展',
    enPhrase: 'long-term development',
    tip: '职场 / 企业 / 个人成长类',
  },
  {
    id: 'B-C-G-03',
    drawerId: 'B-C-01',
    badgeLabel: '尾段',
    angleIndex: 6,
    slot: '尾段②·目标',
    zhCue: '日益增长的期待',
    enPhrase: 'growing expectations',
    tip: '消费餐饮 / 便民服务 / 适老类',
  },
  {
    id: 'B-C-G-04',
    drawerId: 'B-C-01',
    badgeLabel: '尾段',
    angleIndex: 6,
    slot: '尾段②·目标',
    zhCue: '共同福祉',
    enPhrase: 'shared well-being',
    tip: '城乡发展 / 公共服务均衡类',
  },

  // 槽 3：尾段②·机构举措（could provide ___ that cater to different needs）
  handbookRowPhrase('B-A-03', 7),
  handbookRowPhrase('B-A-04', 7),
  handbookRowPhrase('B-A-05', 7),
]

// 视角 1/2 的插件 A 词条（简洁设计与耐心指导、专业服务与严格监管）同样可直接作为尾段②机构举措，
// 在「6 尾段」选项卡中以同一 ID 联动展示（点击任一处同步选中，不重复计数）
export const CONCLUSION_LINKED_MEASURE_IDS: DrawerPhraseId[] = ['B-A-01-6', 'B-A-02-6']

const CONCLUSION_DRAWER_GROUP: DrawerGroupMeta = {
  id: 'B-C-01',
  index: 6,
  kind: 'conclusion',
  shortLabel: '尾段词库',
  mobileLabel: '尾段',
  title: '尾段专用词库：平衡两端 · 支持目标 · 机构举措',
  summary: '尾段①直接复用中段正向词条；尾段②依次挑「平衡两端 + 支持目标 + 机构举措」；尾段③挑「平衡两端」。',
  topics: ['strike a balance', 'To support', 'could provide'],
  phrases: CONCLUSION_PHRASES,
}

export const DRAWER_GROUPS: DrawerGroupMeta[] = [...BODY_DRAWER_GROUPS, CONCLUSION_DRAWER_GROUP]

export const DRAWER_PHRASE_MAP: Record<DrawerPhraseId, DrawerPhraseEntry> = Object.fromEntries(
  DRAWER_GROUPS.flatMap((group) => group.phrases.map((phrase) => [phrase.id, phrase])),
) as Record<DrawerPhraseId, DrawerPhraseEntry>

// =========================================================================
// 严守「除去纯模板骨架，其他全是可选语料」铁律：
// 段 2（视角 1–5）与段 3（6 尾段：平衡两端 / 支持目标 / 机构举措）每一个非题干填空槽
// 均 100% 可从选项卡直接点选并原样嵌入，杜绝“没地方选却凭空冒出来”的孤儿词块！
// =========================================================================
export const MATERIAL_MATCH_QUESTIONS: MaterialMatchQuestion[] = [
  // =========================================================================
  // 池 1：2010–2026 考研英语（二）17 年真题全覆盖（与同源范文库 100% 对齐）
  // =========================================================================
  {
    id: 'exam-2026',
    pool: 'exam',
    year: 2026,
    code: '2026 真题',
    title: '公众对儿童户外活动看法的调查',
    chartKind: 'multi-bar',
    chartLabel: '多选柱状图 · 之和 179.5%',
    promptBrief: '公众最认可「满足好奇心」与「促进观察力」（并列约 54.5%），「强身健体」与「亲子互动」占比相对偏低。',
    bars: [
      { label: '满足好奇心', value: 54.6, display: '54.6%', emphasis: 'top' },
      { label: '促进观察力', value: 54.5, display: '54.5%', emphasis: 'top' },
      { label: '强身健体', value: 37.2, display: '37.2%', emphasis: 'neutral' },
      { label: '亲子互动', value: 33.2, display: '33.2%', emphasis: 'low' },
    ],
    recommendedAngles: ['B-A-03', 'B-A-01'],
    corePhrases: ['B-A-03-1', 'B-A-01-2', 'B-A-03-3', 'B-A-03-6'],
    acceptablePhrases: ['B-A-02-0', 'B-A-03-0', 'B-A-03-2', 'B-A-03-4', 'B-A-03-7', 'B-A-04-2'],
    recommendedPlugin: 'A',
    acceptablePlugins: ['B'],
    recommendedConclusion: '1',
    acceptableConclusions: ['2'],
    strategyZh: '句 2 原样直上视角 3 的「亲近自然与激发好奇」，句 3 借「获取知识」+ 图例「观察力」，插件 A 直接用「场地与空闲时间」解释亲子互动偏低，尾段①点明教育意义。',
    offTrackHintZh: '本题聚焦儿童户外探索与亲子陪伴受限，不要跳去商业消费、职场晋升或网购快递词条。',
    bodyParagraph:
      "This notable pattern primarily stems from two key factors. First and foremost, outdoor activities stand out for their close contact with nature and value in sparking curiosity. This enables children to access knowledge and build observation skills effortlessly outdoors. Beyond that, other benefits such as strengthening parent-child bonds rely heavily on suitable venues and enough free time. Yet such venues and free time remain relatively scarce in busy urban lives. Taken together, these factors largely shape public views on children's outdoor activities.",
    conclusionParagraph:
      'Overall, this positive pattern is encouraging and reflects the educational significance of outdoor activities. With continued support from families and schools, outdoor activities are likely to bring lasting benefits in the years ahead.',
    adaptations: [
      {
        phraseId: 'B-A-03-1',
        usedAs: 'close contact with nature and value in sparking curiosity',
        noteZh: '原样直用：句 2 完整原词落位，精准扣合「好奇心」榜首',
      },
      {
        phraseId: 'B-A-01-2',
        usedAs: 'access knowledge',
        noteZh: '原样取前半：与图表词 build observation skills 并列完成句 3',
      },
      {
        phraseId: 'B-A-03-3',
        usedAs: 'strengthening parent-child bonds',
        noteZh: '原样取后半：转为动名词接在 such as 后，承接垫底的亲子项',
      },
      {
        phraseId: 'B-A-03-6',
        usedAs: 'suitable venues and enough free time',
        noteZh: '原样直用：一字不改直接落地插件 A 受限条件',
      },
      {
        phraseId: 'B-A-02-0',
        usedAs: 'educational significance',
        noteZh: '原样取后半：尾段①直接点明户外活动的教育意义',
      },
    ],
  },
  {
    id: 'exam-2025',
    pool: 'exam',
    year: 2025,
    code: '2025 真题',
    title: '某社区老年人主要日常休闲活动',
    chartKind: 'multi-bar',
    chartLabel: '多选柱状图 · 之和 244.0%',
    promptBrief: '看电视（90.8%）和散步（68.3%）占绝对主流，养花、阅读、下棋等进阶休闲明显偏低。',
    bars: [
      { label: '看电视', value: 90.8, display: '90.8%', emphasis: 'top' },
      { label: '散步', value: 68.3, display: '68.3%', emphasis: 'top' },
      { label: '养花', value: 34.7, display: '34.7%', emphasis: 'low' },
      { label: '阅读', value: 31.8, display: '31.8%', emphasis: 'low' },
      { label: '下棋', value: 18.4, display: '18.4%', emphasis: 'low' },
    ],
    recommendedAngles: ['B-A-03', 'B-A-05'],
    corePhrases: ['B-A-03-0', 'B-A-03-2', 'B-A-03-6', 'B-C-B-01', 'B-C-G-01', 'B-A-03-7'],
    acceptablePhrases: ['B-A-01-1', 'B-A-03-3', 'B-A-05-0', 'B-A-05-4'],
    recommendedPlugin: 'A',
    recommendedConclusion: '2',
    strategyZh: '中段锁定视角 3（低门槛放松 → 缓解压力+增强体质 → 合适场地与有组织活动受限）；尾段切去「6 尾段」配齐三件套：平衡「被动休息与积极运动」+ 目标「身心健康」+ 举措「公共设施与有组织活动」。',
    offTrackHintZh: '老年人日常休闲分化重在「低门槛放松」对比「场地与组织稀缺」，尾段选「身心健康」和设施活动，避免选职场就业或商业消费词条。',
    bodyParagraph:
      "This notable preference primarily stems from two key factors. First and foremost, watching TV and walking stand out for their low entry barrier and relaxing nature. This enables older adults to relieve daily stress and improve their physical health effortlessly in their daily routines. Beyond that, more active choices such as gardening, reading, and playing chess rely heavily on suitable venues and organized activities. Yet such public facilities remain relatively scarce in many neighborhoods. Taken together, these factors largely shape older adults' choices of leisure activities.",
    conclusionParagraph:
      "Overall, this pattern is understandable in modern life, yet it is essential to strike a balance between passive rest and active exercise. To support older adults' physical and mental well-being, communities and local governments could provide more accessible public facilities and organized activities that cater to different needs.",
    adaptations: [
      {
        phraseId: 'B-A-03-0',
        usedAs: 'low entry barrier and relaxing nature',
        noteZh: '原样直用：完美解释看电视和散步为何高居前二',
      },
      {
        phraseId: 'B-A-03-2',
        usedAs: 'relieve daily stress',
        noteZh: '原样取后半：与 improve their physical health 并列完成句 3',
      },
      {
        phraseId: 'B-A-03-3',
        usedAs: 'improve their physical health',
        noteZh: '原样取前半：紧扣图表第 2 项散步的健康益处',
      },
      {
        phraseId: 'B-A-03-6',
        usedAs: 'suitable venues',
        noteZh: '原样取前半：老人不缺时间，缺的是合适场地',
      },
      {
        phraseId: 'B-A-05-4',
        usedAs: 'public facilities',
        noteZh: '原样取后半：中段回指与尾段举措同步复用',
      },
      {
        phraseId: 'B-C-B-01',
        usedAs: 'passive rest and active exercise',
        noteZh: '原样直用：尾段②核心平衡两端，一字不改',
      },
      {
        phraseId: 'B-C-G-01',
        usedAs: 'physical and mental well-being',
        noteZh: '原样直用：尾段② To support 支持目标',
      },
      {
        phraseId: 'B-A-03-7',
        usedAs: 'organized activities',
        noteZh: '原样取后半：中段插件 A 与尾段②双处复用',
      },
    ],
  },
  {
    id: 'exam-2024',
    pool: 'exam',
    year: 2024,
    code: '2024 真题',
    title: '某高校劳动实践课学生主要收获',
    chartKind: 'multi-bar',
    chartLabel: '多选横柱图 · 之和 263.1%',
    promptBrief: '原图乱序，降序后可见「学相关知识」（91.3%）和「动手能力」（84.8%）极高，「增强合作」仅 32.6%。',
    bars: [
      { label: '学相关知识', value: 91.3, display: '91.3%', emphasis: 'top' },
      { label: '动手能力', value: 84.8, display: '84.8%', emphasis: 'top' },
      { label: '心情舒畅', value: 54.4, display: '54.4%', emphasis: 'neutral' },
      { label: '增强合作', value: 32.6, display: '32.6%', emphasis: 'low' },
    ],
    recommendedAngles: ['B-A-04', 'B-A-05'],
    corePhrases: ['B-A-04-0', 'B-A-04-1', 'B-A-04-2', 'B-A-04-6'],
    acceptablePhrases: ['B-A-04-3', 'B-A-04-5', 'B-A-05-1', 'B-A-02-0', 'B-A-03-7'],
    recommendedPlugin: 'A',
    acceptablePlugins: ['B'],
    recommendedConclusion: '1',
    strategyZh: '全程锁定视角 4 原词拼装：句 2 取「实践价值 + 实用技能培训」，句 3 取「运用课堂知识 + 提升实践技能」，插件 A 直接取「有效沟通」+ 视角 5「专业指导」解释团队合作垫底，尾段①直接复用实践价值与教育意义。',
    offTrackHintZh: '本题主轴是高校劳动课的实践收获与协作指导不足，集中在视角 4（可搭视角 5 专业指导），不必选消费或医疗词条。',
    bodyParagraph:
      "This notable pattern primarily stems from two key factors. First and foremost, practical labor courses stand out for their high practical value and practical skill training. This enables students to apply classroom knowledge and improve their practical skills more effectively in real-life situations. Beyond that, other gains such as enhancing teamwork skills rely heavily on effective communication and professional guidance. Yet such support remains relatively scarce in many classrooms. Taken together, these factors largely shape students' main gains from practical labor courses.",
    conclusionParagraph:
      'Overall, this positive pattern is encouraging and reflects the high practical value and educational significance of labor courses. With continued support from universities and education departments, practical labor courses are likely to bring lasting benefits in the years ahead.',
    adaptations: [
      {
        phraseId: 'B-A-04-0',
        usedAs: 'high practical value',
        noteZh: '原样取前半：句 2 与尾段①两处直接复用',
      },
      {
        phraseId: 'B-A-04-1',
        usedAs: 'practical skill training',
        noteZh: '原样取后半：直接紧扣图表前两项知识与动手能力',
      },
      {
        phraseId: 'B-A-04-2',
        usedAs: 'apply classroom knowledge',
        noteZh: '原样取前半：句 3 核心动作，直接对应「学相关知识 91.3%」',
      },
      {
        phraseId: 'B-A-04-3',
        usedAs: 'improve their practical skills',
        noteZh: '微调 1 词：将 professional 换为 practical，紧扣劳动课动手能力',
      },
      {
        phraseId: 'B-A-04-6',
        usedAs: 'effective communication',
        noteZh: '原样取后半：直接落地插件 A，解释团队合作（32.6%）为何垫底',
      },
      {
        phraseId: 'B-A-05-1',
        usedAs: 'professional guidance',
        noteZh: '原样取后半：与有效沟通配对，顺畅承接下一句 such support',
      },
      {
        phraseId: 'B-A-02-0',
        usedAs: 'educational significance',
        noteZh: '原样取后半：尾段①同步点明劳动课程的教育意义',
      },
    ],
  },
  {
    id: 'exam-2023',
    pool: 'exam',
    year: 2023,
    code: '2023 真题',
    title: '2012–2021 年我国居民健康素养水平',
    chartKind: 'trend',
    chartLabel: '十年单折线动态图 · 单位 %',
    promptBrief: '15–69 岁居民健康素养 10 年稳步翻升近三倍，2016 年后明显提速。',
    trends: [
      { label: '居民健康素养（前段）', steps: '8.80% (2012) → 11.58% (2016)', delta: '稳步上升 ↑', direction: 'up' },
      { label: '居民健康素养（后段）', steps: '11.58% (2016) → 25.40% (2021)', delta: '总体近三倍 ↑', direction: 'up' },
    ],
    recommendedAngles: ['B-A-05', 'B-A-03'],
    corePhrases: ['B-A-05-3', 'B-A-03-4', 'B-A-03-5', 'B-A-05-4'],
    acceptablePhrases: ['B-A-01-0', 'B-A-01-1', 'B-A-01-2', 'B-A-05-0', 'B-A-05-2'],
    recommendedPlugin: 'B',
    recommendedConclusion: '1',
    strategyZh: '十年持续走高属于纯正向趋势：句 2 借视角 1 高便利高效率写科普渠道，句 3 原样上视角 5「获取健康知识与防常见病」，插件 B 原样叠加「健康意识增强 + 政策支持」与「日常必需对比负担」，尾段①直接复用展望。',
    offTrackHintZh: '十年大幅攀升用插件 B 双正向驱动 + 尾段①，不需要选场地或指导稀缺类词条。',
    bodyParagraph:
      "This notable trend primarily stems from two key factors. First and foremost, public health campaigns and digital media stand out for their high accessibility and high efficiency. This enables ordinary residents to access scientific health knowledge and prevent common diseases more effectively in daily life. Beyond that, growing health awareness and strong policy support prompt citizens to pay more attention to daily health. Consequently, Chinese residents increasingly treat health management as an indispensable part of daily life rather than a burden. Taken together, these factors largely shape the steady rise in residents' health literacy.",
    conclusionParagraph:
      'Overall, this upward trend is encouraging and reflects growing health awareness and strong policy support. With continued support from local governments and medical institutions, public health education is likely to bring lasting benefits in the years ahead.',
    adaptations: [
      {
        phraseId: 'B-A-01-1',
        usedAs: 'high accessibility',
        noteZh: '原样取前半：搭配 high efficiency 说明数字科普传播快、覆盖广',
      },
      {
        phraseId: 'B-A-01-0',
        usedAs: 'high efficiency',
        noteZh: '原样取前半：与高便利并列完成科普传播句 2',
      },
      {
        phraseId: 'B-A-05-3',
        usedAs: 'access scientific health knowledge and prevent common diseases',
        noteZh: '原样直用：一整句原词落地句 3，零改动',
      },
      {
        phraseId: 'B-A-03-4',
        usedAs: 'growing health awareness',
        noteZh: '原样直用：插件 B 第 4 句核心动力，尾段同步回扣',
      },
      {
        phraseId: 'B-A-05-4',
        usedAs: 'strong policy support',
        noteZh: '原样取前半：与健康意识组成个人+政策双引擎',
      },
      {
        phraseId: 'B-A-03-5',
        usedAs: 'an indispensable part of daily life rather than a burden',
        noteZh: '原样直用：一整条原词直接完成插件 B 第 5 句',
      },
    ],
  },
  {
    id: 'exam-2022',
    pool: 'exam',
    year: 2022,
    code: '2022 真题',
    title: '2018–2020 年我国快递业务量变化',
    chartKind: 'trend',
    chartLabel: '动态双柱图 · 单位十亿件 (billion)',
    promptBrief: '全国总量三年稳步增至 830 亿件，农村快递在 2020 年一年翻倍至 300 亿件。',
    trends: [
      { label: '全国总业务量', steps: '51B (2018) → 64B (2019) → 83B (2020)', delta: '+63% 稳升 ↑', direction: 'up' },
      { label: '农村业务量', steps: '12B (2018) → 15B (2019) → 30B (2020)', delta: '2020 翻倍 ↑', direction: 'up' },
    ],
    recommendedAngles: ['B-A-01', 'B-A-02'],
    corePhrases: ['B-A-01-1', 'B-A-02-3', 'B-A-02-4', 'B-A-01-4'],
    acceptablePhrases: ['B-A-02-5', 'B-A-03-5', 'B-A-05-4', 'B-A-05-7'],
    recommendedPlugin: 'B',
    recommendedConclusion: '1',
    strategyZh: '网购与农村快递爆发：句 2 原样上视角 1「便利与多样商品」，句 3 用视角 2「满足日常需求」，插件 B 拼「收入增长 + 更快移动网络」与「日常必需对比昂贵奢侈品」，尾段①直接复用正向肯定。',
    offTrackHintZh: '全国和农村双双高速增长，锁定视角 1（数字便利）+ 视角 2（收入消费）走插件 B，无需写稀缺短板。',
    bodyParagraph:
      "This notable trend primarily stems from two key factors. First and foremost, online shopping stands out for its high accessibility and diverse product choices. This enables both urban and rural consumers to meet their daily needs effortlessly anytime and anywhere. Beyond that, rising disposable income and faster mobile networks prompt rural residents to shop online more frequently. Consequently, both urban and rural residents increasingly treat express delivery as an indispensable part of daily life rather than an expensive luxury. Taken together, these factors largely shape Chinese residents' lifestyle.",
    conclusionParagraph:
      "Overall, this upward trend is encouraging and reflects high accessibility and rising disposable income. With continued support from local governments and express enterprises, China's express industry is likely to bring lasting benefits in the years ahead.",
    adaptations: [
      {
        phraseId: 'B-A-01-1',
        usedAs: 'high accessibility and diverse product choices',
        noteZh: '原样直用：一字不改完成网购快递句 2 特质',
      },
      {
        phraseId: 'B-A-02-3',
        usedAs: 'meet their daily needs',
        noteZh: '原样取前半：精准落地城乡居民随时随地网购日用品',
      },
      {
        phraseId: 'B-A-02-4',
        usedAs: 'rising disposable income',
        noteZh: '原样取前半：消费增长题最稳动力词',
      },
      {
        phraseId: 'B-A-01-4',
        usedAs: 'faster mobile networks',
        noteZh: '原样取前半：解释农村网购为何能迅速爆发',
      },
      {
        phraseId: 'B-A-03-5',
        usedAs: 'an indispensable part of daily life',
        noteZh: '原样取前半：搭配 B-A-02-5 后半 rather than an expensive luxury 完成句 5',
      },
      {
        phraseId: 'B-A-02-5',
        usedAs: 'rather than an expensive luxury',
        noteZh: '原样取后半：与「日常必需」组成快递定位升级轴',
      },
    ],
  },
  {
    id: 'exam-2021',
    pool: 'exam',
    year: 2021,
    code: '2021 真题',
    title: '某市居民体育锻炼方式调查',
    chartKind: 'multi-bar',
    chartLabel: '多选柱状图 · 之和 141.7%',
    promptBrief: '独自锻炼（54.3%）与和朋友一起（47.7%）占主流，与家人锻炼（23.9%）和团体活动（15.8%）明显偏低。',
    bars: [
      { label: '独自锻炼', value: 54.3, display: '54.3%', emphasis: 'top' },
      { label: '和朋友一起', value: 47.7, display: '47.7%', emphasis: 'top' },
      { label: '和家人一起', value: 23.9, display: '23.9%', emphasis: 'low' },
      { label: '团体活动', value: 15.8, display: '15.8%', emphasis: 'low' },
    ],
    recommendedAngles: ['B-A-03', 'B-A-04'],
    corePhrases: ['B-A-03-0', 'B-A-03-2', 'B-A-03-6', 'B-C-G-01', 'B-A-03-7'],
    acceptablePhrases: ['B-A-01-1', 'B-A-03-3', 'B-A-03-4', 'B-A-04-1', 'B-A-05-4', 'B-C-B-01'],
    recommendedPlugin: 'A',
    recommendedConclusion: '2',
    strategyZh: '中段视角 3 通杀（低门槛+灵活时间 → 增强体质与减压 → 场地与空闲时间受限）；尾段切去「6 尾段」选目标「身心健康」+ 举措「便利体育设施与有组织活动」，平衡两端紧扣图表的独自锻炼与有组织活动。',
    offTrackHintZh: '看到「独自锻炼高、团体活动低」的显著落差，锁定视角 3 走插件 A + 尾段②（身心健康 + 体育设施与有组织活动）。',
    bodyParagraph:
      "This notable preference primarily stems from two key factors. First and foremost, exercising alone and working out with friends stand out for their low entry barrier and flexible schedules. This enables busy residents to improve their physical health and relieve daily stress effortlessly in their daily routines. Beyond that, other options such as family workouts and group activities rely heavily on suitable venues and enough free time. Yet such public facilities remain relatively scarce in many communities. Taken together, these factors largely shape urban residents' exercise habits.",
    conclusionParagraph:
      "Overall, this pattern is understandable in modern life, yet it is essential to strike a balance between individual workouts and organized activities. To support residents' physical and mental well-being, communities and local governments could provide more accessible sports facilities and organized activities that cater to different needs.",
    adaptations: [
      {
        phraseId: 'B-A-03-0',
        usedAs: 'low entry barrier',
        noteZh: '原样取前半：与 B-A-04-1 前半 flexible schedules 拼成句 2',
      },
      {
        phraseId: 'B-A-04-1',
        usedAs: 'flexible schedules',
        noteZh: '原样取前半：解释独自/约友锻炼时间灵活的优势',
      },
      {
        phraseId: 'B-A-03-3',
        usedAs: 'improve their physical health',
        noteZh: '原样取前半：紧扣体育锻炼的核心正向价值',
      },
      {
        phraseId: 'B-A-03-2',
        usedAs: 'relieve daily stress',
        noteZh: '原样取后半：与增强体质并列完成句 3',
      },
      {
        phraseId: 'B-A-03-6',
        usedAs: 'suitable venues and enough free time',
        noteZh: '原样直用：一字不改解释为何家庭和团体锻炼偏低',
      },
      {
        phraseId: 'B-A-05-4',
        usedAs: 'public facilities',
        noteZh: '原样取后半：句 5 回指社区公共设施稀缺',
      },
      {
        phraseId: 'B-C-G-01',
        usedAs: 'physical and mental well-being',
        noteZh: '原样直用：尾段② To support 支持目标',
      },
      {
        phraseId: 'B-A-03-7',
        usedAs: 'more accessible sports facilities and organized activities',
        noteZh: '原样直用：尾段②一字不改落地，前句同步借 organized activities',
      },
    ],
  },
  {
    id: 'exam-2020',
    pool: 'exam',
    year: 2020,
    code: '2020 真题',
    title: '某高校学生手机阅读目的调查',
    chartKind: 'pie',
    chartLabel: '单选饼图 · 合计 100%',
    promptBrief: '学习知识（59.5%）过半居首，消磨时间（21.3%）居次，获取信息占 17.0%——学习与信息合计 76.5%！',
    bars: [
      { label: '学习知识', value: 59.5, display: '59.5%', emphasis: 'top' },
      { label: '消磨时间', value: 21.3, display: '21.3%', emphasis: 'neutral' },
      { label: '获取信息', value: 17.0, display: '17.0%', emphasis: 'neutral' },
      { label: '其他', value: 2.2, display: '2.2%', emphasis: 'low' },
    ],
    recommendedAngles: ['B-A-01', 'B-A-04'],
    corePhrases: ['B-A-01-1', 'B-A-01-2', 'B-A-04-4', 'B-A-01-5'],
    acceptablePhrases: ['B-A-01-0', 'B-A-01-4', 'B-A-01-7', 'B-A-02-0', 'B-A-03-0', 'B-A-04-3'],
    recommendedPlugin: 'B',
    recommendedConclusion: '1',
    acceptableConclusions: ['3'],
    strategyZh: '学习与查讯超七成半，必须正向肯定移动学习！视角 1 原词几乎全包：高便利低门槛 → 获取知识与可靠信息 → 就业竞争 + 快网速驱动 → 学习助手对比娱乐工具，尾段①点明教育意义。',
    offTrackHintZh: '切忌惯性批判「大学生沉迷手机」！学习知识占 59.5%，必须站在正向学习工具的角度选视角 1 + 视角 4。',
    bodyParagraph:
      "This notable preference primarily stems from two key factors. First and foremost, smartphone reading stands out for its high accessibility and low entry barrier. This enables university students to access knowledge and search for reliable information effortlessly in their spare time. Beyond that, a competitive job market and faster mobile networks prompt students to focus on practical learning. Consequently, they increasingly treat smartphones as efficient learning assistants rather than pure entertainment tools. Taken together, these factors largely shape students' purposes of smartphone reading.",
    conclusionParagraph:
      'Overall, this positive pattern is encouraging and reflects the educational significance of digital reading. With continued support from universities and digital platforms, smartphone reading is likely to bring lasting benefits in the years ahead.',
    adaptations: [
      {
        phraseId: 'B-A-01-1',
        usedAs: 'high accessibility',
        noteZh: '原样取前半：搭配 B-A-03-0 前半 low entry barrier 完成句 2',
      },
      {
        phraseId: 'B-A-03-0',
        usedAs: 'low entry barrier',
        noteZh: '原样取前半：与高便利并列，突出手机阅读零门槛',
      },
      {
        phraseId: 'B-A-01-2',
        usedAs: 'access knowledge and search for reliable information',
        noteZh: '原样直用：直接命中饼图第 1 项「学习知识」和第 3 项「获取信息」',
      },
      {
        phraseId: 'B-A-04-4',
        usedAs: 'a competitive job market',
        noteZh: '原样取前半：与 B-A-01-4 前半 faster mobile networks 组成双推力',
      },
      {
        phraseId: 'B-A-01-4',
        usedAs: 'faster mobile networks',
        noteZh: '原样取前半：交代移动阅读得以普及的硬件基础',
      },
      {
        phraseId: 'B-A-01-5',
        usedAs: 'efficient learning assistants rather than pure entertainment tools',
        noteZh: '原样直用：一整条原词直接压轴插件 B 第 5 句',
      },
      {
        phraseId: 'B-A-02-0',
        usedAs: 'educational significance',
        noteZh: '原样取后半：尾段①直接点明移动阅读的教育意义',
      },
    ],
  },
  {
    id: 'exam-2019',
    pool: 'exam',
    year: 2019,
    code: '2019 真题',
    title: '某高校 2013 与 2018 年本科毕业生去向',
    chartKind: 'trend',
    chartLabel: '动态对比双柱图 · 单位 %',
    promptBrief: '直接就业仍为主流但缓降，升学明显攀升至 34.0%，自主创业基数小但五年翻倍。',
    trends: [
      { label: '直接就业', steps: '68.1% (2013) → 60.7% (2018)', delta: '缓降 ↓', direction: 'down' },
      { label: '国内/外升学', steps: '26.3% (2013) → 34.0% (2018)', delta: '+7.7% 攀升 ↑', direction: 'up' },
      { label: '自主创业', steps: '1.3% (2013) → 2.6% (2018)', delta: '五年翻倍 ↑', direction: 'up' },
    ],
    recommendedAngles: ['B-A-04', 'B-A-05'],
    corePhrases: ['B-A-04-0', 'B-A-04-3', 'B-A-05-1', 'B-A-04-5', 'B-C-B-03'],
    acceptablePhrases: ['B-A-04-4', 'B-A-05-4', 'B-A-04-6'],
    recommendedPlugin: 'B',
    recommendedConclusion: '3',
    strategyZh: '中段视角 4+5 严丝合缝（实践与职业优势 → 提升技能增强竞争力 → 资金支持与专业指导 → 宝贵成长机会对比额外负担）；尾段③切去「6 尾段」原样直选「学业学习与实践技能」。',
    offTrackHintZh: '毕业生升学与创业双增，锁定视角 4（成长就业）+ 视角 5（创业扶持）+ 尾段「学业学习与实践技能」，不要扯健康或餐饮消费。',
    bodyParagraph:
      "This notable trend primarily stems from two key factors. First and foremost, pursuing further education stands out for its high practical value and career advantages. This enables young graduates to improve their professional skills and boost their competitiveness more effectively in the job market. Beyond that, strong financial support and professional guidance prompt ambitious graduates to start their own businesses. Consequently, they increasingly treat further study and entrepreneurship as valuable growth opportunities rather than extra burdens. Taken together, these factors largely shape university graduates' post-graduation choices.",
    conclusionParagraph:
      'Overall, this trend is understandable in modern life, yet it is essential for graduates to strike a balance between academic study and practical skills. With continued support from universities and society, graduates are likely to gain lasting benefits and achieve better development in the years ahead.',
    adaptations: [
      {
        phraseId: 'B-A-04-0',
        usedAs: 'high practical value and career advantages',
        noteZh: '原样直用：一字不改完成升学优势句 2',
      },
      {
        phraseId: 'B-A-04-3',
        usedAs: 'improve their professional skills and boost their competitiveness',
        noteZh: '原样直用：一整条原词落地句 3',
      },
      {
        phraseId: 'B-A-05-1',
        usedAs: 'strong financial support and professional guidance',
        noteZh: '原样直用：高校创业扶持的专属原词，直解释创业翻倍',
      },
      {
        phraseId: 'B-A-04-5',
        usedAs: 'valuable growth opportunities rather than extra burdens',
        noteZh: '原样直用：复数 further study and entrepreneurship 完美匹配复数定位',
      },
      {
        phraseId: 'B-C-B-03',
        usedAs: 'academic study and practical skills',
        noteZh: '原样直用：尾段③核心平衡两端',
      },
    ],
  },
  {
    id: 'exam-2018',
    pool: 'exam',
    year: 2018,
    code: '2018 真题',
    title: '2017 年消费者选择餐厅时的关注因素',
    chartKind: 'pie',
    chartLabel: '单选饼图 · 合计 100%（过去年份）',
    promptBrief: '特色（36.3%）、服务（26.8%）、环境（23.8%）合计 86.9%，而价格仅占 8.4%。',
    bars: [
      { label: '特色', value: 36.3, display: '36.3%', emphasis: 'top' },
      { label: '服务', value: 26.8, display: '26.8%', emphasis: 'top' },
      { label: '环境', value: 23.8, display: '23.8%', emphasis: 'top' },
      { label: '价格', value: 8.4, display: '8.4%', emphasis: 'low' },
      { label: '其他', value: 4.7, display: '4.7%', emphasis: 'low' },
    ],
    recommendedAngles: ['B-A-02', 'B-A-03'],
    corePhrases: ['B-A-02-2', 'B-A-02-4', 'B-A-02-5', 'B-C-G-03', 'B-A-02-6'],
    acceptablePhrases: ['B-A-02-1', 'B-A-02-7', 'B-A-03-0', 'B-A-03-2'],
    recommendedPlugin: 'B',
    acceptablePlugins: ['A'],
    recommendedConclusion: '2',
    acceptableConclusions: ['3'],
    strategyZh: '中段视角 2 消费升级王牌（放松与专业服务 → 享受美食与增进亲情 → 收入增长 → 享受生活对比奢侈品）；尾段②切去「6 尾段」选目标「日益增长的期待」+ 举措「专业服务与严格监管」，平衡两端借「享受美食与理性消费」。',
    offTrackHintZh: '价格只占 8.4%，重点是看重体验的消费升级（视角 2）与尾段「日益增长的期待」，不要选就业或身心健康目标词。',
    bodyParagraph:
      "This notable preference primarily stems from two key factors. First and foremost, unique restaurants stand out for their relaxing nature and professional service. This enables consumers to enjoy quality food and strengthen family bonds effortlessly in their busy daily lives. Beyond that, rising disposable income prompts consumers to value quality and personal experience more. Consequently, they increasingly treat dining out as a way to enjoy life rather than an expensive luxury. Taken together, these factors largely shape consumers' restaurant choices.",
    conclusionParagraph:
      "Overall, this pattern is understandable in modern life, yet it is essential to strike a balance between professional service and spending wisely. To support consumers' growing expectations, restaurants and local regulators could provide professional service and strict supervision that cater to different needs.",
    adaptations: [
      {
        phraseId: 'B-A-03-0',
        usedAs: 'relaxing nature',
        noteZh: '原样取后半：搭配 B-A-02-6 前半 professional service 对应环境与服务',
      },
      {
        phraseId: 'B-A-02-2',
        usedAs: 'enjoy quality food and strengthen family bonds',
        noteZh: '原样直用：一整条原词完成句 3，尾段同步借 enjoying quality food',
      },
      {
        phraseId: 'B-A-02-4',
        usedAs: 'rising disposable income',
        noteZh: '原样取前半：单数主语配 prompts，解释为何不在意价格',
      },
      {
        phraseId: 'B-A-02-5',
        usedAs: 'a way to enjoy life rather than an expensive luxury',
        noteZh: '原样直用：消费升级最稳的句 5 定位',
      },
      {
        phraseId: 'B-A-02-7',
        usedAs: 'spending wisely',
        noteZh: '原样取后半：尾段②与 enjoying quality food 组成理性餐饮平衡',
      },
      {
        phraseId: 'B-C-G-03',
        usedAs: 'growing expectations',
        noteZh: '原样直用：尾段② To support 支持目标（消费者日益增长的期待）',
      },
      {
        phraseId: 'B-A-02-6',
        usedAs: 'professional service and strict supervision',
        noteZh: '原样直用：尾段②直接呼吁餐饮服务与监管升级',
      },
    ],
  },
  {
    id: 'exam-2017',
    pool: 'exam',
    year: 2017,
    code: '2017 真题',
    title: '2013–2015 年我国博物馆数量与参观人次',
    chartKind: 'trend',
    chartLabel: '双折线动态图 · 家 / 百万人次',
    promptBrief: '博物馆数量稳增至 4,692 家，年参观人次从 6.378 亿大幅跃升至 7.811 亿。',
    trends: [
      { label: '博物馆数量', steps: '4,165 (2013) → 4,510 (2014) → 4,692 (2015)', delta: '+12.7% 稳升 ↑', direction: 'up' },
      { label: '年参观人次', steps: '637.8M (2013) → 717.7M (2014) → 781.1M (2015)', delta: '+22.5% 跃升 ↑', direction: 'up' },
    ],
    recommendedAngles: ['B-A-02', 'B-A-05'],
    corePhrases: ['B-A-02-0', 'B-A-01-2', 'B-A-02-4', 'B-A-02-5'],
    acceptablePhrases: ['B-A-02-2', 'B-A-03-0', 'B-A-05-4', 'B-A-05-6'],
    recommendedPlugin: 'B',
    recommendedConclusion: '1',
    strategyZh: '文旅热单抽屉（视角 2）几乎通吃：句 2 原样直上「文化价值与教育意义」，句 3 拼「获取知识 + 增进亲情」，插件 B 原样用「收入增长与文化自信」+「享受生活对比昂贵奢侈品」，尾段①直接复用文化教育意义。',
    offTrackHintZh: '馆数与人次双双强劲攀升，属于文旅消费与文化自信双利好，走插件 B + 尾段①最贴切。',
    bodyParagraph:
      'This notable trend primarily stems from two key factors. First and foremost, visiting museums stands out for its rich cultural value and educational significance. This enables citizens of all ages to access knowledge and strengthen family bonds effortlessly in their spare time. Beyond that, rising disposable income and stronger cultural confidence prompt more families to take part in cultural activities. Consequently, Chinese residents increasingly treat museum visits as a way to enjoy life rather than an expensive luxury. Taken together, these factors largely shape the steady growth in museum visits.',
    conclusionParagraph:
      'Overall, this upward trend is encouraging and reflects the rich cultural value and educational significance of public museums. With continued support from local governments and cultural institutions, museums are likely to bring lasting benefits in the years ahead.',
    adaptations: [
      {
        phraseId: 'B-A-02-0',
        usedAs: 'rich cultural value and educational significance',
        noteZh: '原样直用：句 2 与尾段①两处一字不改复用',
      },
      {
        phraseId: 'B-A-01-2',
        usedAs: 'access knowledge',
        noteZh: '原样取前半：与 B-A-02-2 后半 strengthen family bonds 拼成句 3',
      },
      {
        phraseId: 'B-A-02-2',
        usedAs: 'strengthen family bonds',
        noteZh: '原样取后半：贴合全家周末一起逛博物馆的亲子场景',
      },
      {
        phraseId: 'B-A-02-4',
        usedAs: 'rising disposable income and stronger cultural confidence',
        noteZh: '原样直用：文旅热最契合的收入+文化自信双动力',
      },
      {
        phraseId: 'B-A-02-5',
        usedAs: 'a way to enjoy life rather than an expensive luxury',
        noteZh: '原样直用：一字不改落地句 5',
      },
    ],
  },
  {
    id: 'exam-2016',
    pool: 'exam',
    year: 2016,
    code: '2016 真题',
    title: '某高校学生旅游目的调查',
    chartKind: 'pie',
    chartLabel: '单选饼图 · 合计 100%',
    promptBrief: '欣赏风景（37%）与缓解压力（33%）合计占七成；广交朋友（9%）与培养独立（6%）占比很小。',
    bars: [
      { label: '欣赏风景', value: 37, display: '37%', emphasis: 'top' },
      { label: '缓解压力', value: 33, display: '33%', emphasis: 'top' },
      { label: '其他', value: 15, display: '15%', emphasis: 'neutral' },
      { label: '广交朋友', value: 9, display: '9%', emphasis: 'low' },
      { label: '培养独立', value: 6, display: '6%', emphasis: 'low' },
    ],
    recommendedAngles: ['B-A-03', 'B-A-04'],
    corePhrases: ['B-A-03-0', 'B-A-03-2', 'B-A-03-6', 'B-A-04-6', 'B-C-B-02'],
    acceptablePhrases: ['B-A-02-5', 'B-A-02-7', 'B-A-04-5'],
    recommendedPlugin: 'A',
    acceptablePlugins: ['B'],
    recommendedConclusion: '3',
    strategyZh: '中段视角 3 原样包办句 2「低门槛与放松特质」和句 3「欣赏美景与缓解压力」，插件 A 取「空闲时间 + 有效沟通」解释交友独立偏低；尾段③切去「6 尾段」原样直选「放松休闲与个人成长」。',
    offTrackHintZh: '旅游目的明显偏重「赏景+减压」，锁定视角 3；尾段选③个人规划（放松休闲与个人成长），不必呼吁政府建公共设施。',
    bodyParagraph:
      "This notable preference primarily stems from two key factors. First and foremost, enjoying scenery and relieving pressure stand out for their low entry barrier and relaxing nature. This enables university students to enjoy beautiful scenery and relieve daily stress effortlessly after busy study. Beyond that, other purposes such as making friends and developing independence rely heavily on enough free time and effective communication. Yet such opportunities remain relatively scarce during short student trips. Taken together, these factors largely shape university students' travel purposes.",
    conclusionParagraph:
      'Overall, this pattern is understandable in modern life, yet it is essential for students to strike a balance between relaxation and personal growth. With proper planning, students are likely to gain lasting benefits and enjoy a more meaningful life in the years ahead.',
    adaptations: [
      {
        phraseId: 'B-A-03-0',
        usedAs: 'low entry barrier and relaxing nature',
        noteZh: '原样直用：最贴合赏景减压的句 2 特质',
      },
      {
        phraseId: 'B-A-03-2',
        usedAs: 'enjoy beautiful scenery and relieve daily stress',
        noteZh: '原样直用：直接命中饼图前两项（37% + 33%）',
      },
      {
        phraseId: 'B-A-03-6',
        usedAs: 'enough free time',
        noteZh: '原样取后半：解释短暂学生假期难以深度交友独立',
      },
      {
        phraseId: 'B-A-04-6',
        usedAs: 'effective communication',
        noteZh: '原样取后半：直接解释广交朋友（9%）所需的社交前提',
      },
      {
        phraseId: 'B-C-B-02',
        usedAs: 'relaxation and personal growth',
        noteZh: '原样直用：尾段③核心平衡两端，精准呼应减压与成长',
      },
    ],
  },
  {
    id: 'exam-2015',
    pool: 'exam',
    year: 2015,
    code: '2015 真题',
    title: '某市居民春节假期花销比例',
    chartKind: 'pie',
    chartLabel: '单选饼图 · 合计 100%',
    promptBrief: '新年礼物占 40% 居首，聚会吃饭、交通出行、其他支出各占 20% 持平。',
    bars: [
      { label: '新年礼物', value: 40, display: '40%', emphasis: 'top' },
      { label: '聚会吃饭', value: 20, display: '20%', emphasis: 'neutral' },
      { label: '交通出行', value: 20, display: '20%', emphasis: 'neutral' },
      { label: '其他支出', value: 20, display: '20%', emphasis: 'neutral' },
    ],
    recommendedAngles: ['B-A-02'],
    corePhrases: ['B-A-02-2', 'B-A-02-4', 'B-A-02-5', 'B-A-02-7'],
    acceptablePhrases: ['B-A-02-0', 'B-A-02-3'],
    recommendedPlugin: 'B',
    recommendedConclusion: '3',
    strategyZh: '中段视角 2 全程原词（文化价值 → 享受美食与增进亲情 → 收入增长与文化自信 → 享受生活对比昂贵奢侈品）；尾段③切去「6 尾段」原样直选「享受假期与理性消费」。',
    offTrackHintZh: '春节花销纯粹属于传统节日人情消费与收入提升，集中在视角 2 + 尾段「享受假期与理性消费」，无需跨去职场或医疗抽屉。',
    bodyParagraph:
      "This notable preference primarily stems from two key factors. First and foremost, exchanging New Year gifts stands out for its rich cultural value. This enables urban residents to enjoy quality food and strengthen family bonds effortlessly during holidays. Beyond that, rising disposable income and stronger cultural confidence prompt families to spend more freely on gifts, meals, and travel. Consequently, people increasingly treat holiday spending as a way to enjoy life rather than an expensive luxury. Taken together, these factors largely shape residents' Spring Festival spending habits.",
    conclusionParagraph:
      'Overall, this pattern is understandable in modern life, yet it is essential for residents to strike a balance between enjoying holidays and spending wisely. With proper planning, families are likely to gain lasting benefits and enjoy a more meaningful life in the years ahead.',
    adaptations: [
      {
        phraseId: 'B-A-02-0',
        usedAs: 'rich cultural value',
        noteZh: '原样取前半：点明春节送礼的传统文化内涵',
      },
      {
        phraseId: 'B-A-02-2',
        usedAs: 'enjoy quality food and strengthen family bonds',
        noteZh: '原样直用：聚会吃饭与维系亲情一箭双雕',
      },
      {
        phraseId: 'B-A-02-4',
        usedAs: 'rising disposable income and stronger cultural confidence',
        noteZh: '原样直用：解释家庭节假日消费更从容',
      },
      {
        phraseId: 'B-A-02-5',
        usedAs: 'a way to enjoy life rather than an expensive luxury',
        noteZh: '原样直用：一字不改完成插件 B 第 5 句',
      },
      {
        phraseId: 'B-A-02-7',
        usedAs: 'enjoying holidays and spending wisely',
        noteZh: '原样直用：尾段③两端并列动名词零改动',
      },
    ],
  },
  {
    id: 'exam-2014',
    pool: 'exam',
    year: 2014,
    code: '2014 真题',
    title: '1990–2010 年中国城镇与乡村人口变化',
    chartKind: 'trend',
    chartLabel: '动态双柱图 · 单位百万 (million)',
    promptBrief: '城镇人口二十年翻倍多（300M → 666M），乡村人口缓降至 674M，城乡几乎持平。',
    trends: [
      { label: '城镇人口', steps: '300M (1990) → 458M (2000) → 666M (2010)', delta: '二十年翻倍多 ↑', direction: 'up' },
      { label: '乡村人口', steps: '834M (1990) → 807M (2000) → 674M (2010)', delta: '持续缓降 ↓', direction: 'down' },
    ],
    recommendedAngles: ['B-A-05', 'B-A-04'],
    corePhrases: ['B-A-05-2', 'B-A-05-6', 'B-C-B-05', 'B-C-G-04', 'B-A-05-7'],
    acceptablePhrases: ['B-A-04-6', 'B-A-05-0', 'B-A-05-4', 'B-A-04-0', 'B-A-02-4'],
    recommendedPlugin: 'A',
    acceptablePlugins: ['B'],
    recommendedConclusion: '2',
    strategyZh: '中段视角 5 原词上阵（城市发展机会与就近便利 → 获取优质教育医疗资源 → 农村缺资金投入与专业人才）；尾段②切去「6 尾段」配齐三件套：平衡「城市与农村发展」+ 目标「共同福祉」+ 举措「农村优质公共服务」。',
    offTrackHintZh: '城乡人口变迁核心是教育医疗公共资源落差与城乡均衡发展，直接抓视角 5 与尾段城乡三件套，不要套个人休闲词条。',
    bodyParagraph:
      "This notable trend primarily stems from two key factors. First and foremost, urban areas stand out for their clear development opportunities and convenient access. This enables new urban residents to access quality educational and medical resources more effectively in cities. Beyond that, quality educational and medical services in rural areas rely heavily on sufficient financial investment and qualified professionals. Yet such resources remain relatively scarce in many rural areas. Taken together, these factors largely shape China's urban and rural population shift.",
    conclusionParagraph:
      "Overall, this trend is understandable in modern life, yet it is essential to strike a balance between urban and rural development. To support both urban and rural residents' shared well-being, local governments could provide more quality public services in rural areas that cater to different needs.",
    adaptations: [
      {
        phraseId: 'B-A-04-6',
        usedAs: 'clear development opportunities',
        noteZh: '原样取前半：搭配 B-A-05-0 前半 convenient access 写城市吸引力',
      },
      {
        phraseId: 'B-A-05-0',
        usedAs: 'convenient access',
        noteZh: '原样取前半：说明城市生活与配套服务的就近便利',
      },
      {
        phraseId: 'B-A-05-2',
        usedAs: 'access quality educational and medical resources',
        noteZh: '原样直用：一字不改完成城镇化核心句 3',
      },
      {
        phraseId: 'B-A-05-6',
        usedAs: 'sufficient financial investment and qualified professionals',
        noteZh: '原样直用：一整条原词落地插件 A，精准解释农村短板',
      },
      {
        phraseId: 'B-C-B-05',
        usedAs: 'urban and rural development',
        noteZh: '原样直用：尾段②城乡平衡两端',
      },
      {
        phraseId: 'B-C-G-04',
        usedAs: 'shared well-being',
        noteZh: '原样直用：尾段② To support 城乡共同福祉',
      },
      {
        phraseId: 'B-A-05-7',
        usedAs: 'more quality public services in rural areas',
        noteZh: '原样直用：尾段②一字不改直接呼吁补齐农村公共服务',
      },
    ],
  },
  {
    id: 'exam-2013',
    pool: 'exam',
    year: 2013,
    code: '2013 真题',
    title: '某高校各年级学生兼职比例',
    chartKind: 'multi-bar',
    chartLabel: '各年级独立柱状图 · 单位 %',
    promptBrief: '各年级兼职率普遍高达 67% 以上，大四骤升至 88.24% 居首。',
    bars: [
      { label: '大四', value: 88.24, display: '88.24%', emphasis: 'top' },
      { label: '大三', value: 71.93, display: '71.93%', emphasis: 'neutral' },
      { label: '大二', value: 71.13, display: '71.13%', emphasis: 'neutral' },
      { label: '大一', value: 67.77, display: '67.77%', emphasis: 'neutral' },
    ],
    recommendedAngles: ['B-A-04'],
    corePhrases: ['B-A-04-0', 'B-A-04-3', 'B-A-04-4', 'B-A-04-5', 'B-C-B-03'],
    acceptablePhrases: ['B-A-04-1', 'B-A-04-2'],
    recommendedPlugin: 'B',
    recommendedConclusion: '3',
    strategyZh: '中段纯视角 4 四连原词零改动通关（实践价值与职业优势 → 提升技能增强竞争力 → 就业竞争与技术变化 → 宝贵成长机会对比额外负担）；尾段③切去「6 尾段」原样直选「学业学习与实践技能」。',
    offTrackHintZh: '大一到大四普遍兼职且大四飙升，全部中段直接从视角 4 原样提取，尾段选「学业学习与实践技能」，无需借用健康或文旅抽屉。',
    bodyParagraph:
      "This notable pattern primarily stems from two key factors. First and foremost, part-time jobs stand out for their high practical value and career advantages. This enables college students to improve their professional skills and boost their competitiveness more effectively in the job market. Beyond that, a competitive job market and rapid technological changes prompt senior students to prepare for future careers earlier. Consequently, college students increasingly treat part-time jobs as valuable growth opportunities rather than extra burdens. Taken together, these factors largely shape college students' participation in part-time jobs.",
    conclusionParagraph:
      'Overall, this pattern is understandable in modern life, yet it is essential for students to strike a balance between academic study and practical skills. With proper planning, students are likely to gain lasting benefits and achieve better development in the years ahead.',
    adaptations: [
      {
        phraseId: 'B-A-04-0',
        usedAs: 'high practical value and career advantages',
        noteZh: '原样直用：一字不改落地句 2',
      },
      {
        phraseId: 'B-A-04-3',
        usedAs: 'improve their professional skills and boost their competitiveness',
        noteZh: '原样直用：一整条原词落地句 3',
      },
      {
        phraseId: 'B-A-04-4',
        usedAs: 'a competitive job market and rapid technological changes',
        noteZh: '原样直用：解释大四兼职率高达 88.24% 的外部推力',
      },
      {
        phraseId: 'B-A-04-5',
        usedAs: 'valuable growth opportunities rather than extra burdens',
        noteZh: '原样直用：一字不改落地句 5（复数 jobs 对应复数定位）',
      },
      {
        phraseId: 'B-C-B-03',
        usedAs: 'academic study and practical skills',
        noteZh: '原样直用：尾段③学业与实践平衡两端',
      },
    ],
  },
  {
    id: 'exam-2012',
    pool: 'exam',
    year: 2012,
    code: '2012 真题',
    title: '某公司不同年龄段员工工作满意度调查',
    chartKind: 'table',
    chartLabel: '二维交叉表格 · 三年龄段对比',
    promptBrief: '50 岁以上满意度最高（40.0%）；41–50 岁组出现极端反差（0.0% 满意、64.0% 不满意）；40 岁以下半数不确定。',
    table: {
      headers: ['年龄段', '满意', '不清楚', '不满意'],
      rows: [
        { group: '≤ 40 岁', values: [{ text: '16.7%' }, { text: '50.0%' }, { text: '33.3%' }] },
        {
          group: '41–50 岁',
          values: [{ text: '0.0%', tone: 'low' }, { text: '36.0%' }, { text: '64.0%', tone: 'low' }],
        },
        {
          group: '> 50 岁',
          values: [{ text: '40.0%', tone: 'high' }, { text: '50.0%' }, { text: '10.0%', tone: 'high' }],
        },
      ],
    },
    recommendedAngles: ['B-A-04', 'B-A-03'],
    corePhrases: ['B-A-04-1', 'B-A-03-2', 'B-A-04-6', 'B-C-B-04', 'B-C-G-02', 'B-A-04-7'],
    acceptablePhrases: ['B-A-03-0', 'B-A-04-4', 'B-A-05-1', 'B-C-G-01'],
    recommendedPlugin: 'A',
    recommendedConclusion: '2',
    strategyZh: '中段抓极端反差（50+ 岁灵活轻松减压 vs 41–50 岁缺发展机会与有效沟通）；尾段②切去「6 尾段」配齐职场三件套：平衡「工作压力与个人福祉」+ 目标「长期发展」+ 举措「灵活工作与公平晋升」。',
    offTrackHintZh: '41–50 岁高达 64% 不满意是典型职场痛点，必须选视角 4 插件 A + 尾段②职场三件套，不可用①正向展望！',
    bodyParagraph:
      'This notable pattern primarily stems from two key factors. First and foremost, senior roles held by employees over 50 stand out for their flexible schedules and relaxing nature. This enables older employees to relieve daily stress and feel satisfied with their daily work effortlessly. Beyond that, job satisfaction among workers aged 41 to 50 relies heavily on clear development opportunities and effective communication. Yet such support remains relatively scarce in many companies. Taken together, these factors largely shape employee job satisfaction across age groups.',
    conclusionParagraph:
      "Overall, this pattern is understandable in modern life, yet it is essential to strike a balance between work stress and personal well-being. To support employees' long-term development, companies could provide more flexible work arrangements and fair promotion opportunities that cater to different needs.",
    adaptations: [
      {
        phraseId: 'B-A-04-1',
        usedAs: 'flexible schedules',
        noteZh: '原样取前半：搭配 B-A-03-0 后半 relaxing nature 解释 50+ 岁满意度高',
      },
      {
        phraseId: 'B-A-03-0',
        usedAs: 'relaxing nature',
        noteZh: '原样取后半：呼应资深岗位节奏相对从容',
      },
      {
        phraseId: 'B-A-03-2',
        usedAs: 'relieve daily stress',
        noteZh: '原样取后半：顺畅承接句 3 轻松满意状态',
      },
      {
        phraseId: 'B-A-04-6',
        usedAs: 'clear development opportunities and effective communication',
        noteZh: '原样直用：一字不改直击 41–50 岁组职场瓶颈',
      },
      {
        phraseId: 'B-C-B-04',
        usedAs: 'work stress and personal well-being',
        noteZh: '原样直用：尾段②职场平衡两端',
      },
      {
        phraseId: 'B-C-G-02',
        usedAs: 'long-term development',
        noteZh: '原样直用：尾段② To support 员工长期发展',
      },
      {
        phraseId: 'B-A-04-7',
        usedAs: 'more flexible work arrangements and fair promotion opportunities',
        noteZh: '原样直用：尾段②企业改善举措原词落地',
      },
    ],
  },
  {
    id: 'exam-2011',
    pool: 'exam',
    year: 2011,
    code: '2011 真题',
    title: '2008 与 2009 年国内部分汽车品牌市场份额',
    chartKind: 'trend',
    chartLabel: '动态多柱图 · 单位 %（部分品牌）',
    promptBrief: '国产品牌逆势升至约 32% 反超日系成为第一，日系从约 35% 降至 26%，美系基本持平。',
    trends: [
      { label: '国产品牌', steps: '26% (2008) → 32% (2009)', delta: '反超居首 ↑', direction: 'up' },
      { label: '日系品牌', steps: '35% (2008) → 26% (2009)', delta: '明显回落 ↓', direction: 'down' },
      { label: '美系品牌', steps: '12% (2008) → 13% (2009)', delta: '基本持平 →', direction: 'flat' },
    ],
    recommendedAngles: ['B-A-02', 'B-A-01'],
    corePhrases: ['B-A-02-1', 'B-A-02-3', 'B-A-02-4', 'B-A-02-5'],
    acceptablePhrases: ['B-A-01-1', 'B-A-02-6', 'B-A-05-4'],
    recommendedPlugin: 'B',
    recommendedConclusion: '1',
    strategyZh: '国货汽车反超外资，视角 2 四连原词通杀：性价比 + 多样选择 → 满足需求与支持国货 → 收入增长与文化自信 → 享受生活对比昂贵奢侈品，尾段①直接复用正向肯定。',
    offTrackHintZh: '核心亮点是国产品牌市占率跃升反超，选视角 2（性价比、支持国货、收入与文化自信）最贴切。',
    bodyParagraph:
      'This notable trend primarily stems from two key factors. First and foremost, domestic car brands stand out for their high cost-effectiveness and diverse product choices. This enables ordinary families to meet their daily needs and support domestic brands more effectively at reasonable prices. Beyond that, rising disposable income and stronger cultural confidence prompt Chinese drivers to value quality and domestic brands more. Consequently, consumers increasingly treat owning a domestic car as a way to enjoy life rather than an expensive luxury. Taken together, these factors largely shape the changing car market in China.',
    conclusionParagraph:
      "Overall, this upward trend is encouraging and reflects high cost-effectiveness and stronger cultural confidence. With continued support from local governments and automakers, China's car industry is likely to bring lasting benefits in the years ahead.",
    adaptations: [
      {
        phraseId: 'B-A-02-1',
        usedAs: 'high cost-effectiveness',
        noteZh: '原样取前半：搭配 B-A-01-1 后半 diverse product choices 完成句 2',
      },
      {
        phraseId: 'B-A-01-1',
        usedAs: 'diverse product choices',
        noteZh: '原样取后半：呼应国产品牌车型丰富可选',
      },
      {
        phraseId: 'B-A-02-3',
        usedAs: 'meet their daily needs and support domestic brands',
        noteZh: '原样直用：一整条原词配 at reasonable prices 精准命中主题',
      },
      {
        phraseId: 'B-A-02-4',
        usedAs: 'rising disposable income and stronger cultural confidence',
        noteZh: '原样直用：消费升级与支持国货的双引擎',
      },
      {
        phraseId: 'B-A-02-5',
        usedAs: 'a way to enjoy life rather than an expensive luxury',
        noteZh: '原样直用：注意前面用单数 owning a domestic car 保持单复数一致',
      },
    ],
  },
  {
    id: 'exam-2010',
    pool: 'exam',
    year: 2010,
    code: '2010 真题',
    title: '2000–2008 年发展中国家与发达国家手机用户数',
    chartKind: 'trend',
    chartLabel: '动态双柱图 · 单位十亿 (billion)',
    promptBrief: '发达国家缓慢升至 10 亿；发展中国家从 4 亿飙升十倍至 40 亿并在中期反超。',
    trends: [
      { label: '发展中国家', steps: '0.4B (2000) → 1.5B (2004) → 4.0B (2008)', delta: '飙升反超 ↑', direction: 'up' },
      { label: '发达国家', steps: '0.6B (2000) → 0.8B (2004) → 1.0B (2008)', delta: '温和增长 ↑', direction: 'up' },
    ],
    recommendedAngles: ['B-A-01', 'B-A-02'],
    corePhrases: ['B-A-01-1', 'B-A-01-3', 'B-A-01-4', 'B-A-03-5'],
    acceptablePhrases: ['B-A-01-2', 'B-A-02-4', 'B-A-02-5'],
    recommendedPlugin: 'B',
    recommendedConclusion: '1',
    strategyZh: '数字通信普及开山题：视角 1 原词主导（高便利与多样选择 → 保持联系 + 获取知识 → 更快移动网络叠加视角 2 收入增长），句 5 拼「日常必需对比昂贵奢侈品」，尾段①直接复用展望。',
    offTrackHintZh: '手机用户在发展中国家暴涨十倍，主攻视角 1（便利、联系、网络）+ 视角 2（收入），适合插件 B + 尾段①。',
    bodyParagraph:
      'This notable trend primarily stems from two key factors. First and foremost, mobile phones stand out for their high accessibility and diverse product choices. This enables ordinary residents to stay connected and access knowledge effortlessly anytime and anywhere. Beyond that, rising disposable income and faster mobile networks prompt residents in developing countries to adopt mobile services faster. Consequently, people increasingly treat using mobile phones as an indispensable part of daily life rather than an expensive luxury. Taken together, these factors largely shape the global spread of mobile phones.',
    conclusionParagraph:
      'Overall, this upward trend is encouraging and reflects high accessibility and rising disposable income. With continued support from governments and telecom enterprises, mobile technology is likely to bring lasting benefits in the years ahead.',
    adaptations: [
      {
        phraseId: 'B-A-01-1',
        usedAs: 'high accessibility and diverse product choices',
        noteZh: '原样直用：交代手机普及且各价位机型齐全',
      },
      {
        phraseId: 'B-A-01-3',
        usedAs: 'stay connected',
        noteZh: '原样取前半：与 B-A-01-2 前半 access knowledge 并列完成句 3',
      },
      {
        phraseId: 'B-A-01-2',
        usedAs: 'access knowledge',
        noteZh: '原样取前半：交代手机随时随地查讯学习的价值',
      },
      {
        phraseId: 'B-A-02-4',
        usedAs: 'rising disposable income',
        noteZh: '原样取前半：与更快网络共同推动发展中国家普及',
      },
      {
        phraseId: 'B-A-01-4',
        usedAs: 'faster mobile networks',
        noteZh: '原样取前半：与 B-A-02-4 前半 rising disposable income 构成双动力',
      },
      {
        phraseId: 'B-A-03-5',
        usedAs: 'an indispensable part of daily life',
        noteZh: '原样取前半：搭配 B-A-02-5 后半 rather than an expensive luxury 完成句 5',
      },
      {
        phraseId: 'B-A-02-5',
        usedAs: 'rather than an expensive luxury',
        noteZh: '原样取后半：完成手机从奢侈品到日用品的定位升级',
      },
    ],
  },

  // =========================================================================
  // 池 2：10 道「真题同款日常微切口」陌生题（100% 检验中尾段全槽位组装力）
  // =========================================================================
  {
    id: 'daily-01',
    pool: 'everyday',
    code: '日常微切口 #01',
    title: '某市年轻人周末逛公园的主要原因',
    chartKind: 'multi-bar',
    chartLabel: '多选柱状图 · 之和 217.2%',
    promptBrief: '「放松减压」（76.4%）与「亲近自然」（68.2%）遥遥领先，轻度运动与朋友聚会分列三四。',
    bars: [
      { label: '放松减压', value: 76.4, display: '76.4%', emphasis: 'top' },
      { label: '亲近自然', value: 68.2, display: '68.2%', emphasis: 'top' },
      { label: '轻度运动', value: 43.5, display: '43.5%', emphasis: 'neutral' },
      { label: '朋友聚会', value: 29.1, display: '29.1%', emphasis: 'low' },
    ],
    recommendedAngles: ['B-A-03', 'B-A-05'],
    corePhrases: ['B-A-03-0', 'B-A-03-2', 'B-A-03-4', 'B-A-05-4'],
    acceptablePhrases: ['B-A-03-1', 'B-A-03-5', 'B-A-03-3', 'B-A-02-5'],
    recommendedPlugin: 'B',
    acceptablePlugins: ['A'],
    recommendedConclusion: '1',
    strategyZh: '典型「公园 20 分钟效应」民生微切口：视角 3 直接提供全套「低门槛放松 + 赏景减压 + 健康意识」，借视角 5「维护良好的公共设施」托举公园绿地建设，走插件 B + 尾段①直接复用收尾。',
    offTrackHintZh: '年轻人在免费城市公园里减压亲近自然，主打「健康减压 + 城市绿地公共设施」，无需生套网购或职场词条。',
    bodyParagraph:
      "This notable preference primarily stems from two key factors. First and foremost, visiting city parks stands out for its low entry barrier and relaxing nature. This enables young people to enjoy beautiful scenery and relieve daily stress effortlessly after busy study or work. Beyond that, growing health awareness and well-maintained public facilities prompt young residents to spend more weekends outdoors. Consequently, they increasingly treat visiting parks as an indispensable part of daily life rather than an expensive luxury. Taken together, these factors largely shape young people's weekend leisure choices.",
    conclusionParagraph:
      'Overall, this positive pattern is encouraging and reflects growing health awareness and well-maintained public facilities. With continued support from local governments and urban planners, public parks are likely to bring lasting benefits in the years ahead.',
    adaptations: [
      {
        phraseId: 'B-A-03-0',
        usedAs: 'low entry barrier and relaxing nature',
        noteZh: '原样直用：免费开放公园的绝配特质',
      },
      {
        phraseId: 'B-A-03-2',
        usedAs: 'enjoy beautiful scenery and relieve daily stress',
        noteZh: '原样直用：一字不改直接落地句 3',
      },
      {
        phraseId: 'B-A-03-4',
        usedAs: 'growing health awareness',
        noteZh: '原样直用：叠加公园绿地设施构成双驱动',
      },
      {
        phraseId: 'B-A-05-4',
        usedAs: 'well-maintained public facilities',
        noteZh: '原样取后半：精准呼应城市公园环境改善',
      },
      {
        phraseId: 'B-A-03-5',
        usedAs: 'an indispensable part of daily life',
        noteZh: '原样取前半：搭配 B-A-02-5 后半 rather than an expensive luxury 完成句 5',
      },
      {
        phraseId: 'B-A-02-5',
        usedAs: 'rather than an expensive luxury',
        noteZh: '原样取后半：交代逛公园零门槛成为日常而非高消费活动',
      },
    ],
  },
  {
    id: 'daily-02',
    pool: 'everyday',
    code: '日常微切口 #02',
    title: '某高校学生参加校园志愿服务的主要收获',
    chartKind: 'multi-bar',
    chartLabel: '多选柱状图 · 之和 235.1%',
    promptBrief: '「积累实践经验」（78.6%）和「提升沟通协作」（71.2%）居前二，结交新朋友与获得成就感紧随其后。',
    bars: [
      { label: '积累实践经验', value: 78.6, display: '78.6%', emphasis: 'top' },
      { label: '提升沟通协作', value: 71.2, display: '71.2%', emphasis: 'top' },
      { label: '结交新朋友', value: 46.8, display: '46.8%', emphasis: 'neutral' },
      { label: '获得成就感', value: 38.5, display: '38.5%', emphasis: 'neutral' },
    ],
    recommendedAngles: ['B-A-04'],
    corePhrases: ['B-A-04-0', 'B-A-04-2', 'B-A-04-4', 'B-A-04-5'],
    acceptablePhrases: ['B-A-04-3', 'B-A-05-4', 'B-A-04-1'],
    recommendedPlugin: 'B',
    recommendedConclusion: '1',
    strategyZh: '与 2024 劳动课高度同源但四项收获都较积极——直接从「视角 4」一把抓齐 4 个槽位：实践价值 → 运用知识与培养协作 → 就业竞争叠加政策支持 → 视志愿活动为宝贵成长机会而非额外负担，尾段①直接复用肯定。',
    offTrackHintZh: '四项全是积极校园实践收获且无极端失衡，套视角 4 + 插件 B + 尾段①，不用硬凑稀缺或批判角度。',
    bodyParagraph:
      "This notable pattern primarily stems from two key factors. First and foremost, campus volunteer programs stand out for their high practical value and career advantages. This enables university students to apply classroom knowledge and develop teamwork skills more effectively in real-life situations. Beyond that, a competitive job market and strong policy support prompt students to seek meaningful social practice. Consequently, they increasingly treat volunteer activities as valuable growth opportunities rather than extra burdens. Taken together, these factors largely shape university students' main gains from volunteering.",
    conclusionParagraph:
      'Overall, this positive pattern is encouraging and reflects the high practical value of campus volunteering. With continued support from universities and student organizations, volunteer programs are likely to bring lasting benefits in the years ahead.',
    adaptations: [
      {
        phraseId: 'B-A-04-0',
        usedAs: 'high practical value and career advantages',
        noteZh: '原样直用：把兼职实习句 2 直接平移到志愿服务',
      },
      {
        phraseId: 'B-A-04-2',
        usedAs: 'apply classroom knowledge and develop teamwork skills',
        noteZh: '原样直用：精准命中「实践经验 + 沟通协作」前两名',
      },
      {
        phraseId: 'B-A-04-4',
        usedAs: 'a competitive job market',
        noteZh: '原样取前半：与 B-A-05-4 前半 strong policy support 组成外部推力',
      },
      {
        phraseId: 'B-A-05-4',
        usedAs: 'strong policy support',
        noteZh: '原样取前半：呼应高校志愿学分与组织支持',
      },
      {
        phraseId: 'B-A-04-5',
        usedAs: 'valuable growth opportunities rather than extra burdens',
        noteZh: '原样直用：注意主语用复数 volunteer activities 保持单复数一致',
      },
    ],
  },
  {
    id: 'daily-03',
    pool: 'everyday',
    code: '日常微切口 #03',
    title: '某社区居民选择社区食堂的主要因素',
    chartKind: 'pie',
    chartLabel: '单选饼图 · 合计 100%',
    promptBrief: '「省时方便」（38.4%）和「价格实惠」（31.2%）占近七成，「干净卫生」占 19.6%，「菜品多样」仅 10.8%。',
    bars: [
      { label: '省时方便', value: 38.4, display: '38.4%', emphasis: 'top' },
      { label: '价格实惠', value: 31.2, display: '31.2%', emphasis: 'top' },
      { label: '干净卫生', value: 19.6, display: '19.6%', emphasis: 'neutral' },
      { label: '菜品多样', value: 10.8, display: '10.8%', emphasis: 'low' },
    ],
    recommendedAngles: ['B-A-05', 'B-A-02'],
    corePhrases: ['B-A-05-0', 'B-A-02-1', 'B-A-02-2', 'B-A-02-6', 'B-C-G-03'],
    acceptablePhrases: ['B-A-02-3', 'B-A-01-1', 'B-A-05-6', 'B-A-02-7'],
    recommendedPlugin: 'A',
    recommendedConclusion: '2',
    strategyZh: '中段跨抽屉混搭（就近便利 + 性价比 → 享受美食满足日常 → 专业服务与严格监管受限）；尾段②切去「6 尾段」选目标「日益增长的期待」+ 联动举措「专业服务与严格监管」，平衡两端复用「就近便利与严格监管」。',
    offTrackHintZh: '社区食堂主打「省时+实惠」且菜品品控偏弱，适合插件 A + 尾段②（目标选「日益增长的期待」+ 专业服务与严格监管）。',
    bodyParagraph:
      "This notable preference primarily stems from two key factors. First and foremost, community canteens stand out for their convenient access and high cost-effectiveness. This enables local residents to enjoy quality food and meet their daily needs effortlessly at reasonable prices. Beyond that, other expectations such as diverse menus and strict food safety rely heavily on professional service and strict supervision. Yet such reliable service remains relatively scarce in many older neighborhoods. Taken together, these factors largely shape residents' choices of community canteens.",
    conclusionParagraph:
      "Overall, this pattern is understandable in modern life, yet it is essential to strike a balance between convenient access and strict supervision. To support residents' growing expectations, communities and local regulators could provide professional service and strict supervision that cater to different needs.",
    adaptations: [
      {
        phraseId: 'B-A-05-0',
        usedAs: 'convenient access',
        noteZh: '原样取前半：抽屉 5 社区服务无缝嫁接社区食堂，尾段平衡同步复用',
      },
      {
        phraseId: 'B-A-02-1',
        usedAs: 'high cost-effectiveness',
        noteZh: '原样取前半：与 convenient access 组成句 2 特质',
      },
      {
        phraseId: 'B-A-02-2',
        usedAs: 'enjoy quality food',
        noteZh: '原样取前半：与 B-A-02-3 前半 meet their daily needs 拼成句 3',
      },
      {
        phraseId: 'B-A-02-3',
        usedAs: 'meet their daily needs',
        noteZh: '原样取前半：配 at reasonable prices 紧扣便民实惠',
      },
      {
        phraseId: 'B-C-G-03',
        usedAs: 'growing expectations',
        noteZh: '原样直用：尾段② To support 居民日益增长的期待',
      },
      {
        phraseId: 'B-A-02-6',
        usedAs: 'professional service and strict supervision',
        noteZh: '原样直用：插件 A 与尾段②双处复用，前句同步借 strict supervision',
      },
    ],
  },
  {
    id: 'daily-04',
    pool: 'everyday',
    code: '日常微切口 #04',
    title: '某市上班族下班后主要放松方式',
    chartKind: 'multi-bar',
    chartLabel: '多选柱状图 · 之和 218.3%',
    promptBrief: '刷短视频/追剧（82.5%）与居家休息（64.0%）断层领先，户外运动（31.4%）、阅读学习（22.8%）和线下社交（17.6%）偏低。',
    bars: [
      { label: '刷短视频/追剧', value: 82.5, display: '82.5%', emphasis: 'top' },
      { label: '居家休息', value: 64.0, display: '64.0%', emphasis: 'top' },
      { label: '户外运动', value: 31.4, display: '31.4%', emphasis: 'low' },
      { label: '阅读学习', value: 22.8, display: '22.8%', emphasis: 'low' },
      { label: '线下社交', value: 17.6, display: '17.6%', emphasis: 'low' },
    ],
    recommendedAngles: ['B-A-03', 'B-A-01'],
    corePhrases: ['B-A-03-0', 'B-A-03-2', 'B-A-03-6', 'B-C-B-01', 'B-C-G-01', 'B-A-03-7'],
    acceptablePhrases: ['B-A-01-1', 'B-A-04-7', 'B-A-03-3', 'B-C-B-04'],
    recommendedPlugin: 'A',
    recommendedConclusion: '2',
    acceptableConclusions: ['3'],
    strategyZh: '2025 老人休闲的「职场青年翻版」！中段全用视角 3（低门槛放松 → 缓解压力 → 场地与空闲时间受限）；尾段②切去「6 尾段」配齐三件套：平衡「被动休息与积极运动」+ 目标「身心健康」+ 举措「便利体育设施与有组织活动」。',
    offTrackHintZh: '被动刷屏远高于主动运动社交，用插件 A 拆解「场地与时间稀缺」，再接尾段②健康三件套。',
    bodyParagraph:
      "This notable preference primarily stems from two key factors. First and foremost, watching short videos and resting at home stand out for their low entry barrier and relaxing nature. This enables busy office workers to relieve daily stress effortlessly after long working hours. Beyond that, more active choices such as outdoor sports and offline gatherings rely heavily on suitable venues and enough free time. Yet such sports facilities and organized activities remain relatively scarce in many urban communities. Taken together, these factors largely shape office workers' after-work relaxation habits.",
    conclusionParagraph:
      "Overall, this pattern is understandable in modern life, yet it is essential to strike a balance between passive rest and active exercise. To support office workers' physical and mental well-being, communities and companies could provide more accessible sports facilities and organized activities that cater to different needs.",
    adaptations: [
      {
        phraseId: 'B-A-03-0',
        usedAs: 'low entry barrier and relaxing nature',
        noteZh: '原样直用：精准解释刷视频与居家休息的零门槛',
      },
      {
        phraseId: 'B-A-03-2',
        usedAs: 'relieve daily stress',
        noteZh: '原样取后半：上班族下班减压的核心动词',
      },
      {
        phraseId: 'B-A-03-6',
        usedAs: 'suitable venues and enough free time',
        noteZh: '原样直用：一字未动完美打通插件 A',
      },
      {
        phraseId: 'B-C-B-01',
        usedAs: 'passive rest and active exercise',
        noteZh: '原样直用：尾段②平衡被动躺平与积极锻炼',
      },
      {
        phraseId: 'B-C-G-01',
        usedAs: 'physical and mental well-being',
        noteZh: '原样直用：尾段② To support 上班族身心健康',
      },
      {
        phraseId: 'B-A-03-7',
        usedAs: 'more accessible sports facilities and organized activities',
        noteZh: '原样直用：中段与尾段②同时借力，零记忆负担',
      },
    ],
  },
  {
    id: 'daily-05',
    pool: 'everyday',
    code: '日常微切口 #05',
    title: '某市居民使用二手闲置平台的主要原因',
    chartKind: 'pie',
    chartLabel: '单选饼图 · 合计 100%',
    promptBrief: '「性价比高/省钱」（44.5%）排第一，「环保减浪费」（25.8%）居次，闲置变现占 18.7%，淘特色好物占 11.0%。',
    bars: [
      { label: '性价比高/省钱', value: 44.5, display: '44.5%', emphasis: 'top' },
      { label: '环保减浪费', value: 25.8, display: '25.8%', emphasis: 'top' },
      { label: '闲置变现', value: 18.7, display: '18.7%', emphasis: 'neutral' },
      { label: '淘特色好物', value: 11.0, display: '11.0%', emphasis: 'low' },
    ],
    recommendedAngles: ['B-A-02', 'B-A-05', 'B-A-01'],
    corePhrases: ['B-A-02-1', 'B-A-02-3', 'B-A-01-4', 'B-A-05-5'],
    acceptablePhrases: ['B-A-01-1', 'B-A-02-6', 'B-A-05-4'],
    recommendedPlugin: 'B',
    recommendedConclusion: '1',
    acceptableConclusions: ['2'],
    strategyZh: '「性价比 + 环保」恰好命中抽屉 2 原本给新能源汽车准备的原词！叠加抽屉 1「更快移动网络」和抽屉 5 给绿色出行准备的「负责任的生活方式而非不便选择」，尾段①直接复用收尾。',
    offTrackHintZh: '记住「词块按逻辑借，不按话题名死锁」——新能源的「性价比与环保」和绿色出行的「负责生活方式」放二手平台天生一对！',
    bodyParagraph:
      "This notable preference primarily stems from two key factors. First and foremost, secondhand platforms stand out for their high cost-effectiveness and eco-friendly nature. This enables urban residents to meet their daily needs effortlessly at reasonable prices while reducing waste. Beyond that, faster mobile networks and strong policy support prompt more citizens to buy and sell idle items. Consequently, urban residents increasingly treat secondhand shopping as a responsible lifestyle rather than an inconvenient choice. Taken together, these factors largely shape urban residents' reasons for using secondhand platforms.",
    conclusionParagraph:
      'Overall, this positive pattern is encouraging and reflects high cost-effectiveness and a responsible lifestyle. With continued support from digital platforms and local regulators, secondhand trading is likely to bring lasting benefits in the years ahead.',
    adaptations: [
      {
        phraseId: 'B-A-02-1',
        usedAs: 'high cost-effectiveness and eco-friendly nature',
        noteZh: '原样跨题直用：把新能源原词直接搬给二手平台，命中前两名',
      },
      {
        phraseId: 'B-A-02-3',
        usedAs: 'meet their daily needs',
        noteZh: '原样取前半：搭配 at reasonable prices 稳妥零错',
      },
      {
        phraseId: 'B-A-01-4',
        usedAs: 'faster mobile networks',
        noteZh: '原样取前半：与 B-A-05-4 前半 strong policy support 组成双推力',
      },
      {
        phraseId: 'B-A-05-4',
        usedAs: 'strong policy support',
        noteZh: '原样取前半：呼应绿色循环消费倡导',
      },
      {
        phraseId: 'B-A-05-5',
        usedAs: 'a responsible lifestyle rather than an inconvenient choice',
        noteZh: '原样跨题直用：把绿色出行插件 B 原封不动搬进二手环保消费',
      },
    ],
  },
  {
    id: 'daily-06',
    pool: 'everyday',
    code: '日常微切口 #06',
    title: '2019–2025 年不同年龄段使用线上政务与智能医疗比例',
    chartKind: 'trend',
    chartLabel: '动态对比双折线 · 单位 %',
    promptBrief: '中青年使用率从 42% 跃升至 86%，60 岁以上群体虽从 11% 升至 29%，但代际数字鸿沟依然显著。',
    trends: [
      { label: '中青年群体（18–59 岁）', steps: '42% (2019) → 65% (2022) → 86% (2025)', delta: '翻倍普及 ↑', direction: 'up' },
      { label: '老年群体（60 岁以上）', steps: '11% (2019) → 19% (2022) → 29% (2025)', delta: '仍明显偏低 ↑', direction: 'up' },
    ],
    recommendedAngles: ['B-A-01', 'B-A-05'],
    corePhrases: ['B-A-01-1', 'B-A-01-3', 'B-A-01-6', 'B-A-05-0', 'B-C-G-03'],
    acceptablePhrases: ['B-A-01-0', 'B-A-05-2', 'B-A-05-6', 'B-C-G-04'],
    recommendedPlugin: 'A',
    recommendedConclusion: '2',
    strategyZh: '中段视角 1（高便利高效率 + 省通勤 → 简洁设计与耐心指导受限）；尾段②切去「6 尾段」选目标「日益增长的期待」+ 联动举措「简洁设计与耐心指导」，平衡两端直接拼「高效率与贴心日常照料」。',
    offTrackHintZh: '看到「中青年高、老年人低」的代际落差，立刻触发插件 A（简洁设计与耐心指导）+ 尾段②（期待目标与适老指导）。',
    bodyParagraph:
      "This notable trend primarily stems from two key factors. First and foremost, online public services and smart healthcare stand out for their high accessibility and high efficiency. This enables young and middle-aged residents to save commuting time and handle daily matters effortlessly anytime and anywhere. Beyond that, older adults' use of digital services relies heavily on simple design and patient guidance. Yet such guidance remains relatively scarce in many local communities. Taken together, these factors largely shape the age gap in using digital public services.",
    conclusionParagraph:
      "Overall, this trend is understandable in modern life, yet it is essential to strike a balance between high efficiency and attentive daily care. To support older adults' growing expectations, local governments and communities could provide simple design and patient guidance that cater to different needs.",
    adaptations: [
      {
        phraseId: 'B-A-01-1',
        usedAs: 'high accessibility',
        noteZh: '原样取前半：与 B-A-01-0 前半 high efficiency 组合，解释中青年迅速拥抱线上服务',
      },
      {
        phraseId: 'B-A-01-0',
        usedAs: 'high efficiency',
        noteZh: '原样取前半：中段与尾段②平衡两端复用',
      },
      {
        phraseId: 'B-A-01-3',
        usedAs: 'save commuting time',
        noteZh: '原样取后半：线上办事挂号不用跑腿排队，正好用省通勤时间',
      },
      {
        phraseId: 'B-A-05-0',
        usedAs: 'attentive daily care',
        noteZh: '原样取后半：尾段②与高效率组成平衡两端',
      },
      {
        phraseId: 'B-C-G-03',
        usedAs: 'growing expectations',
        noteZh: '原样直用：尾段② To support 老年人日益增长的期待',
      },
      {
        phraseId: 'B-A-01-6',
        usedAs: 'simple design and patient guidance',
        noteZh: '原样直用：数字鸿沟题专属原词，插件 A 与尾段②双处复用',
      },
    ],
  },
  {
    id: 'daily-07',
    pool: 'everyday',
    code: '日常微切口 #07',
    title: '某高校学生课后自主学习辅助方式调查',
    chartKind: 'multi-bar',
    chartLabel: '多选柱状图 · 之和 221.9%',
    promptBrief: '用 AI/在线工具查资料答疑（74.2%）与看网课视频（66.8%）领跑，传统教材笔记占 51.5%，线下讨论仅 29.4%。',
    bars: [
      { label: 'AI 与在线答疑', value: 74.2, display: '74.2%', emphasis: 'top' },
      { label: '网课视频复习', value: 66.8, display: '66.8%', emphasis: 'top' },
      { label: '纸质教材笔记', value: 51.5, display: '51.5%', emphasis: 'neutral' },
      { label: '线下同学讨论', value: 29.4, display: '29.4%', emphasis: 'low' },
    ],
    recommendedAngles: ['B-A-01', 'B-A-04'],
    corePhrases: ['B-A-01-0', 'B-A-01-2', 'B-A-01-5', 'B-A-01-7'],
    acceptablePhrases: ['B-A-01-4', 'B-A-04-1', 'B-A-04-4'],
    recommendedPlugin: 'B',
    acceptablePlugins: ['A'],
    recommendedConclusion: '3',
    acceptableConclusions: ['1'],
    strategyZh: '中段视角 1 AI 三连零改动（高效个性化支持 → 获取知识与可靠信息 → 视 AI 为学习助手而非纯娱乐工具）；尾段③切去「6 尾段」原样直选「用 AI 与保持独立思考」。',
    offTrackHintZh: '校园学习辅助主打「高效+个性化+独立思考平衡」，中段看视角 1、尾段选「用 AI 与保持独立思考」，不用硬扯消费或公共设施。',
    bodyParagraph:
      "This notable preference primarily stems from two key factors. First and foremost, AI learning tools and online courses stand out for their high efficiency and personalized support. This enables university students to access knowledge and search for reliable information effortlessly in their spare time. Beyond that, faster mobile networks and a competitive job market prompt students to rely on digital study aids more frequently. Consequently, students increasingly treat AI tools as efficient learning assistants rather than pure entertainment tools. Taken together, these factors largely shape university students' after-class study habits.",
    conclusionParagraph:
      'Overall, this pattern is understandable in modern life, yet it is essential for university students to strike a balance between using AI tools and maintaining independent thinking. With continued guidance from universities, students are likely to gain lasting benefits and achieve better development in the years ahead.',
    adaptations: [
      {
        phraseId: 'B-A-01-0',
        usedAs: 'high efficiency and personalized support',
        noteZh: '原样直用：AI 与网课最精准的句 2 特质',
      },
      {
        phraseId: 'B-A-01-2',
        usedAs: 'access knowledge and search for reliable information',
        noteZh: '原样直用：一字不改完成句 3 赋能',
      },
      {
        phraseId: 'B-A-01-4',
        usedAs: 'faster mobile networks',
        noteZh: '原样取前半：说明随时随地调用 AI 与网课的网络前提',
      },
      {
        phraseId: 'B-A-04-4',
        usedAs: 'a competitive job market',
        noteZh: '原样取前半：驱动大学生课后主动查资料提效',
      },
      {
        phraseId: 'B-A-01-5',
        usedAs: 'efficient learning assistants rather than pure entertainment tools',
        noteZh: '原样直用：插件 B 第 5 句黄金定位',
      },
      {
        phraseId: 'B-A-01-7',
        usedAs: 'using AI tools and maintaining independent thinking',
        noteZh: '原样直用：尾段③两端并列动名词零失误',
      },
    ],
  },
  {
    id: 'daily-08',
    pool: 'everyday',
    code: '日常微切口 #08',
    title: '某市年轻上班族报名业余夜校与技能课的主要目的',
    chartKind: 'multi-bar',
    chartLabel: '多选柱状图 · 之和 189.1%',
    promptBrief: '「提升职业竞争力」（68.4%）与「培养兴趣减压」（57.9%）位居前二，拓展社交圈与计划转行分列三四。',
    bars: [
      { label: '提升职业竞争力', value: 68.4, display: '68.4%', emphasis: 'top' },
      { label: '培养兴趣减压', value: 57.9, display: '57.9%', emphasis: 'top' },
      { label: '拓展社交圈', value: 34.2, display: '34.2%', emphasis: 'neutral' },
      { label: '计划转行副业', value: 28.6, display: '28.6%', emphasis: 'low' },
    ],
    recommendedAngles: ['B-A-04', 'B-A-03'],
    corePhrases: ['B-A-04-1', 'B-A-04-3', 'B-A-04-4', 'B-A-04-5', 'B-C-B-04'],
    acceptablePhrases: ['B-A-03-2', 'B-A-04-0', 'B-A-05-4', 'B-C-B-03'],
    recommendedPlugin: 'B',
    recommendedConclusion: '3',
    strategyZh: '中段视角 4 四连原词（灵活安排与技能培训 → 提升专业技能增强竞争力 → 就业竞争与科技变化 → 宝贵成长机会对比额外负担）；尾段③切去「6 尾段」选「工作压力与个人福祉」原词平衡日常工作与夜校自我提升。',
    offTrackHintZh: '夜校核心是「灵活学习 + 职场竞争力 + 减压成长」，中段调视角 4，尾段选职场平衡对，无需套消费或农村服务。',
    bodyParagraph:
      "This notable preference primarily stems from two key factors. First and foremost, evening skill courses stand out for their flexible schedules and practical skill training. This enables young workers to improve their professional skills and boost their competitiveness more effectively after work. Beyond that, a competitive job market and rapid technological changes prompt young employees to keep learning new skills. Consequently, they increasingly treat after-work courses as valuable growth opportunities rather than extra burdens. Taken together, these factors largely shape young workers' motivations for taking evening courses.",
    conclusionParagraph:
      'Overall, this pattern is understandable in modern life, yet it is essential for young workers to strike a balance between work stress and personal well-being. With proper planning, young employees are likely to gain lasting benefits and achieve better development in the years ahead.',
    adaptations: [
      {
        phraseId: 'B-A-04-1',
        usedAs: 'flexible schedules and practical skill training',
        noteZh: '原样直用：把在线职业课的句 2 无缝平移给青年夜校',
      },
      {
        phraseId: 'B-A-04-3',
        usedAs: 'improve their professional skills and boost their competitiveness',
        noteZh: '原样直用：精准对应第 1 项「提升职业竞争力」',
      },
      {
        phraseId: 'B-A-04-4',
        usedAs: 'a competitive job market and rapid technological changes',
        noteZh: '原样直用：职场终身学习最稳的双动力',
      },
      {
        phraseId: 'B-A-04-5',
        usedAs: 'valuable growth opportunities rather than extra burdens',
        noteZh: '原样直用：复数 courses 对应复数 opportunities / burdens',
      },
      {
        phraseId: 'B-C-B-04',
        usedAs: 'work stress and personal well-being',
        noteZh: '原样直用：尾段③提醒上班族在工作压力与身心福祉间保持平衡',
      },
    ],
  },
  {
    id: 'daily-09',
    pool: 'everyday',
    code: '日常微切口 #09',
    title: '某市家长为孩子选择课外兴趣活动的主要考量',
    chartKind: 'pie',
    chartLabel: '单选饼图 · 合计 100%',
    promptBrief: '「孩子个人兴趣」（36.5%）和「综合素质/动手能力」（31.8%）合计近七成，学业辅助占 21.2%，价格与距离仅 10.5%。',
    bars: [
      { label: '孩子个人兴趣', value: 36.5, display: '36.5%', emphasis: 'top' },
      { label: '综合素质/动手', value: 31.8, display: '31.8%', emphasis: 'top' },
      { label: '学业升学辅助', value: 21.2, display: '21.2%', emphasis: 'neutral' },
      { label: '价格与距离', value: 10.5, display: '10.5%', emphasis: 'low' },
    ],
    recommendedAngles: ['B-A-03', 'B-A-04', 'B-A-02'],
    corePhrases: ['B-A-03-1', 'B-A-03-3', 'B-A-02-4', 'B-A-04-5', 'B-C-B-03'],
    acceptablePhrases: ['B-A-03-4', 'B-A-04-0', 'B-A-04-2', 'B-C-B-02'],
    recommendedPlugin: 'B',
    recommendedConclusion: '3',
    strategyZh: '中段借视角 3（亲近自然激发好奇 + 增强体质与亲子联系）配视角 2（收入增长）与视角 4（宝贵成长机会）；尾段③切去「6 尾段」原样直选「学业学习与实践技能」，精准平衡升学与综合素质。',
    offTrackHintZh: '家长看重兴趣与综合能力远超价格和刷题，把视角 3/2/4 串联中段，尾段选「学业学习与实践技能」。',
    bodyParagraph:
      "This notable preference primarily stems from two key factors. First and foremost, hands-on and nature-based activities stand out for their close contact with nature and value in sparking curiosity. This enables children to improve their physical health and strengthen parent-child bonds effortlessly outside the classroom. Beyond that, rising disposable income and growing health awareness prompt parents to focus more on all-round growth. Consequently, families increasingly treat extracurricular activities as valuable growth opportunities rather than extra burdens. Taken together, these factors largely shape parents' choices of extracurricular activities.",
    conclusionParagraph:
      'Overall, this pattern is understandable in modern life, yet it is essential for parents to strike a balance between academic study and practical skills. With proper planning, children are likely to gain lasting benefits and achieve better development in the years ahead.',
    adaptations: [
      {
        phraseId: 'B-A-03-1',
        usedAs: 'close contact with nature and value in sparking curiosity',
        noteZh: '原样直用：完美呼应第 1 项「孩子个人兴趣」',
      },
      {
        phraseId: 'B-A-03-3',
        usedAs: 'improve their physical health and strengthen parent-child bonds',
        noteZh: '原样直用：家庭亲子与素质成长一箭双雕',
      },
      {
        phraseId: 'B-A-02-4',
        usedAs: 'rising disposable income',
        noteZh: '原样取前半：与 B-A-03-4 growing health awareness 构成双推力',
      },
      {
        phraseId: 'B-A-03-4',
        usedAs: 'growing health awareness',
        noteZh: '原样直用：推动家长更重视孩子全面身心发展',
      },
      {
        phraseId: 'B-A-04-5',
        usedAs: 'valuable growth opportunities rather than extra burdens',
        noteZh: '原样直用：把课外兴趣定位成成长机会而非额外负担',
      },
      {
        phraseId: 'B-C-B-03',
        usedAs: 'academic study and practical skills',
        noteZh: '原样直用：尾段③平衡学业辅导与综合实践能力',
      },
    ],
  },
  {
    id: 'daily-10',
    pool: 'everyday',
    code: '日常微切口 #10',
    title: '某企业不同工龄员工对混合办公的态度调查',
    chartKind: 'table',
    chartLabel: '二维交叉表格 · 三工龄段对比',
    promptBrief: '工龄 4–10 年员工高度支持（74%）；工龄超 10 年群体反对率最高（40%）；入职 3 年内新人中立观望偏高（35%）。',
    table: {
      headers: ['工作年限', '支持', '中立', '反对'],
      rows: [
        { group: '≤ 3 年', values: [{ text: '45%' }, { text: '35%' }, { text: '20%' }] },
        {
          group: '4–10 年',
          values: [{ text: '74%', tone: 'high' }, { text: '18%' }, { text: '8%', tone: 'high' }],
        },
        {
          group: '> 10 年',
          values: [{ text: '32%' }, { text: '28%' }, { text: '40%', tone: 'low' }],
        },
      ],
    },
    recommendedAngles: ['B-A-01', 'B-A-04'],
    corePhrases: ['B-A-04-1', 'B-A-01-3', 'B-A-04-6', 'B-C-B-04', 'B-C-G-02', 'B-A-04-7'],
    acceptablePhrases: ['B-A-01-0', 'B-A-04-4'],
    recommendedPlugin: 'A',
    recommendedConclusion: '2',
    strategyZh: '2012 交叉表格的现代职场版！中段视角 1+4（灵活高效 → 保持联系省通勤 → 发展机会与有效沟通受限）；尾段②切去「6 尾段」配齐职场三件套：平衡「工作压力与个人福祉」+ 目标「长期发展」+ 举措「灵活工作与公平晋升」。',
    offTrackHintZh: '不同工龄意见分化且老员工反对率达 40%，必须走插件 A + 尾段②职场三件套。',
    bodyParagraph:
      "This notable pattern primarily stems from two key factors. First and foremost, hybrid work stands out for its flexible schedules and high efficiency. This enables mid-career employees to stay connected and save commuting time effortlessly in their busy daily lives. Beyond that, effective cross-team collaboration and fair career evaluation rely heavily on clear development opportunities and effective communication. Yet such support remains relatively scarce in many traditional companies. Taken together, these factors largely shape employees' attitudes toward hybrid work across tenure groups.",
    conclusionParagraph:
      "Overall, this pattern is understandable in modern life, yet it is essential to strike a balance between work stress and personal well-being. To support employees' long-term development, companies could provide more flexible work arrangements and fair promotion opportunities that cater to different needs.",
    adaptations: [
      {
        phraseId: 'B-A-04-1',
        usedAs: 'flexible schedules',
        noteZh: '原样取前半：搭配 B-A-01-0 前半 high efficiency 交代混合办公核心卖点',
      },
      {
        phraseId: 'B-A-01-0',
        usedAs: 'high efficiency',
        noteZh: '原样取前半：交代中青年员工青睐混合办公的效率优势',
      },
      {
        phraseId: 'B-A-01-3',
        usedAs: 'stay connected and save commuting time',
        noteZh: '原样直用：远程/混合办公的专属句 3 赋能',
      },
      {
        phraseId: 'B-A-04-6',
        usedAs: 'clear development opportunities and effective communication',
        noteZh: '原样直用：解释跨团队协作与考评顾虑为何受限',
      },
      {
        phraseId: 'B-C-B-04',
        usedAs: 'work stress and personal well-being',
        noteZh: '原样直用：尾段②平衡工作负荷与员工福祉',
      },
      {
        phraseId: 'B-C-G-02',
        usedAs: 'long-term development',
        noteZh: '原样直用：尾段② To support 员工长期发展',
      },
      {
        phraseId: 'B-A-04-7',
        usedAs: 'more flexible work arrangements and fair promotion opportunities',
        noteZh: '原样直用：尾段②企业制度改善的现成高分收尾',
      },
    ],
  },
]
