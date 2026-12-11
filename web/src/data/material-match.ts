import { HANDBOOK_CARDS } from '@/data/handbook-cards'
import type { AngleSlotKey, FlashcardAngleId } from '@/types/content'

export type MatchPool = 'exam' | 'everyday'
export type MatchChartKind = 'multi-bar' | 'pie' | 'trend' | 'table'
export type MatchPluginChoice = 'A' | 'B'
export type MatchConclusionChoice = '1' | '2' | '3'

export type DrawerPhraseId =
  | 'B-A-01-0' | 'B-A-01-1' | 'B-A-01-2' | 'B-A-01-3' | 'B-A-01-4' | 'B-A-01-5' | 'B-A-01-6' | 'B-A-01-7'
  | 'B-A-02-0' | 'B-A-02-1' | 'B-A-02-2' | 'B-A-02-3' | 'B-A-02-4' | 'B-A-02-5' | 'B-A-02-6' | 'B-A-02-7'
  | 'B-A-03-0' | 'B-A-03-1' | 'B-A-03-2' | 'B-A-03-3' | 'B-A-03-4' | 'B-A-03-5' | 'B-A-03-6' | 'B-A-03-7'
  | 'B-A-04-0' | 'B-A-04-1' | 'B-A-04-2' | 'B-A-04-3' | 'B-A-04-4' | 'B-A-04-5' | 'B-A-04-6' | 'B-A-04-7'
  | 'B-A-05-0' | 'B-A-05-1' | 'B-A-05-2' | 'B-A-05-3' | 'B-A-05-4' | 'B-A-05-5' | 'B-A-05-6' | 'B-A-05-7'

export interface DrawerPhraseEntry {
  id: DrawerPhraseId
  angleId: FlashcardAngleId
  angleIndex: number // 1..5
  angleShortLabel: string
  slot: AngleSlotKey
  zhCue: string
  enPhrase: string
  tip?: string
}

export interface DrawerGroupMeta {
  id: FlashcardAngleId
  index: number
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
    cue: 'strike a balance → could provide ... that cater to',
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

export const DRAWER_GROUPS: DrawerGroupMeta[] = (
  ['B-A-01', 'B-A-02', 'B-A-03', 'B-A-04', 'B-A-05'] as FlashcardAngleId[]
).map((angleId) => {
  const card = HANDBOOK_CARDS.find((c) => c.id === angleId)
  const meta = ANGLE_META[angleId]
  const rows = card?.angleRows ?? []
  return {
    id: angleId,
    index: meta.index,
    shortLabel: meta.shortLabel,
    mobileLabel: meta.mobileLabel,
    title: card?.title ?? `视角 ${meta.index}`,
    summary: card?.summary ?? '',
    topics: card?.topics ?? [],
    phrases: rows.map((row, idx) => ({
      id: `${angleId}-${idx}` as DrawerPhraseId,
      angleId,
      angleIndex: meta.index,
      angleShortLabel: meta.shortLabel,
      slot: row.slot,
      zhCue: row.zhCue,
      enPhrase: row.enPhrase,
      tip: row.tip,
    })),
  }
})

export const DRAWER_PHRASE_MAP: Record<DrawerPhraseId, DrawerPhraseEntry> = Object.fromEntries(
  DRAWER_GROUPS.flatMap((group) => group.phrases.map((phrase) => [phrase.id, phrase])),
) as Record<DrawerPhraseId, DrawerPhraseEntry>

export const MATERIAL_MATCH_QUESTIONS: MaterialMatchQuestion[] = [
  // =========================================================================
  // 池 1：2010–2026 考研英语（二）17 年真题全覆盖（100% 与同源范文库对齐）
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
    recommendedAngles: ['B-A-03', 'B-A-04'],
    corePhrases: ['B-A-03-1', 'B-A-03-3', 'B-A-03-6'],
    acceptablePhrases: ['B-A-03-0', 'B-A-03-4', 'B-A-04-2', 'B-A-05-4'],
    recommendedPlugin: 'A',
    acceptablePlugins: ['B'],
    recommendedConclusion: '1',
    acceptableConclusions: ['2'],
    strategyZh: '认知收益高居前二，亲子互动偏低——直接借「视角 3 健康与自然」写户外活动的开放探索特质，再用插件 A 点出亲子互动受限于家长空闲时间，最后用①正向展望收尾。',
    offTrackHintZh: '本题整体肯定儿童户外活动的成长价值，不必套商业消费、职场竞争或批判性词条。',
    bodyParagraph:
      "This notable pattern primarily stems from two key factors. First and foremost, outdoor activities stand out for their interactive and open nature. This enables children to explore real-world details and build observation skills effortlessly outside the classroom. Beyond that, other benefits such as enhancing parent-child interaction rely heavily on parents' free time and active involvement. Yet such quality family time remains relatively scarce in busy urban lives. Taken together, these factors largely shape public views on children's outdoor activities.",
    conclusionParagraph:
      'Overall, this positive pattern is encouraging and reflects the educational value of outdoor activities. With continued support from families and schools, outdoor activities are likely to bring lasting benefits in the years ahead.',
    adaptations: [
      {
        phraseId: 'B-A-03-1',
        usedAs: 'interactive and open nature',
        noteZh: '微调：呼应「好奇心+观察力」，套句 2 的 [形容词] nature 质感壳',
      },
      {
        phraseId: 'B-A-03-3',
        usedAs: 'enhancing parent-child interaction',
        noteZh: '微调：借 parent-child 词块承接图表低占比项，也可在句 3 用 improve physical health',
      },
      {
        phraseId: 'B-A-03-6',
        usedAs: "parents' free time and active involvement",
        noteZh: '微调：将 enough free time 具体化为家长的空闲时间与陪伴投入',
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
    recommendedAngles: ['B-A-03', 'B-A-01', 'B-A-05'],
    corePhrases: ['B-A-01-1', 'B-A-03-0', 'B-A-03-6', 'B-A-03-7'],
    acceptablePhrases: ['B-A-03-2', 'B-A-05-0', 'B-A-05-4'],
    recommendedPlugin: 'A',
    recommendedConclusion: '2',
    strategyZh: '典型的「高占比轻松项 vs 低占比进阶项」分化题：前两句借视角 1+3 的高便利/低门槛解释看电视和散步，插件 A 写后三项受限于场地与社区组织，尾段②呼吁社区提供更多选择。',
    offTrackHintZh: '这是老年人休闲方式分化题，不是增长趋势题——重点选「低门槛」与「场地设施稀缺」，避免套消费升级或职场竞争词条。',
    bodyParagraph:
      "This notable preference primarily stems from two key factors. First and foremost, watching TV and walking stand out for their high accessibility and low entry barrier. This enables older adults to relax and stay energetic effortlessly in their daily routines. Beyond that, more active choices such as gardening, reading, and playing chess rely heavily on suitable venues and company. Yet such community facilities and organized programs remain relatively scarce in many neighborhoods. Taken together, these factors largely shape older adults' choices of leisure activities.",
    conclusionParagraph:
      "Overall, this pattern is understandable in modern life, yet it is essential to strike a balance between passive rest and active social engagement. To support older adults' physical and mental well-being, communities and local governments could provide more accessible options that cater to different needs.",
    adaptations: [
      {
        phraseId: 'B-A-01-1',
        usedAs: 'high accessibility',
        noteZh: '原样借前半截：抽屉 1 与抽屉 3 混搭出黄金特质词块',
      },
      {
        phraseId: 'B-A-03-0',
        usedAs: 'low entry barrier',
        noteZh: '原样直用：低门槛完美解释看电视与散步为何居首',
      },
      {
        phraseId: 'B-A-03-6',
        usedAs: 'suitable venues and company',
        noteZh: '微调 1 词：将 free time 换为 company（伴儿），贴合老人下棋/养花场景',
      },
      {
        phraseId: 'B-A-03-7',
        usedAs: 'community facilities and organized programs',
        noteZh: '微调：将 sports facilities 换为 community facilities，覆盖阅读/下棋/养花',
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
    recommendedAngles: ['B-A-04'],
    corePhrases: ['B-A-04-0', 'B-A-04-2', 'B-A-04-6'],
    acceptablePhrases: ['B-A-04-1', 'B-A-04-5', 'B-A-03-0'],
    recommendedPlugin: 'A',
    acceptablePlugins: ['B'],
    recommendedConclusion: '1',
    strategyZh: '校园实践收获类全锁定「视角 4 个人成长与实践」：句 2 写课程本身的实践特质，句 3 用 apply classroom knowledge 展开收获，插件 A 点出团队合作偏低源于协作意识稀缺，尾段①肯定课程价值。',
    offTrackHintZh: '收获类题句 2 主语必须是「课程本身」而非某项收获，且主体基调是积极肯定实践课程。',
    bodyParagraph:
      "This notable pattern primarily stems from two key factors. First and foremost, practical labor courses stand out for their hands-on nature and high student participation. This enables students to apply classroom knowledge and build hands-on skills effortlessly in an immersive learning environment. Beyond that, other gains such as enhancing teamwork skills rely heavily on students' willingness to collaborate with others. Yet such proactive awareness remains relatively scarce among many students. Taken together, these factors largely shape students' main gains from practical labor courses.",
    conclusionParagraph:
      'Overall, this positive pattern is encouraging and reflects the practical value of labor courses. With continued support from universities and education departments, practical labor courses are likely to bring lasting benefits in the years ahead.',
    adaptations: [
      {
        phraseId: 'B-A-04-0',
        usedAs: 'practical value',
        noteZh: '原样直用：中段写 hands-on nature，尾段直接复用 practical value',
      },
      {
        phraseId: 'B-A-04-2',
        usedAs: 'apply classroom knowledge and build hands-on skills',
        noteZh: '微调：保留 apply classroom knowledge，将后半截换为图表第 2 项动手能力',
      },
      {
        phraseId: 'B-A-04-6',
        usedAs: "students' willingness to collaborate with others",
        noteZh: '微调：对应「有效沟通/协作」受限逻辑，解释合作项垫底的原因',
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
    recommendedAngles: ['B-A-03', 'B-A-05'],
    corePhrases: ['B-A-05-3', 'B-A-03-4', 'B-A-03-5', 'B-A-05-4'],
    acceptablePhrases: ['B-A-01-1', 'B-A-01-2', 'B-A-05-2'],
    recommendedPlugin: 'B',
    recommendedConclusion: '1',
    strategyZh: '典型的单线十年向好趋势：视角 5（公共科普与传播便利）+ 视角 3（健康意识增强）联手驱动，套插件 B 写居民把健康管理当成日常必需而非不得已才做，尾段①正向展望。',
    offTrackHintZh: '十年持续大幅上升属于纯正向动态趋势，优先选插件 B（双正向驱动）与尾段①，不选场地稀缺等受限类词条。',
    bodyParagraph:
      "This notable trend primarily stems from two key factors. First and foremost, public health campaigns and digital media stand out for their high accessibility and wide reach. This enables ordinary residents to acquire reliable health knowledge effortlessly in their daily routines. Beyond that, rising living standards and growing health awareness prompt citizens to take an active role in disease prevention. Consequently, Chinese residents increasingly treat health management as an essential daily habit rather than a last resort. Taken together, these factors largely shape the steady rise in residents' health literacy.",
    conclusionParagraph:
      'Overall, this upward trend is encouraging and reflects positive social progress and stronger public health services. With continued support from local governments and medical institutions, public health education is likely to bring lasting benefits in the years ahead.',
    adaptations: [
      {
        phraseId: 'B-A-05-3',
        usedAs: 'acquire reliable health knowledge',
        noteZh: '微调：与 access scientific health knowledge / disease prevention 同源复用',
      },
      {
        phraseId: 'B-A-03-4',
        usedAs: 'growing health awareness',
        noteZh: '原样直用：插件 B 第 4 句最稳核心动力',
      },
      {
        phraseId: 'B-A-03-5',
        usedAs: 'an essential daily habit rather than a last resort',
        noteZh: '微调：沿用「日常必需 vs 消极被动」升级轴',
      },
      {
        phraseId: 'B-A-05-4',
        usedAs: 'stronger public health services',
        noteZh: '微调：将公共设施/政策支持落到尾段的公共卫生服务上',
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
    recommendedAngles: ['B-A-01', 'B-A-02', 'B-A-05'],
    corePhrases: ['B-A-01-1', 'B-A-02-3', 'B-A-02-4', 'B-A-05-7'],
    acceptablePhrases: ['B-A-01-4', 'B-A-03-5', 'B-A-05-4'],
    recommendedPlugin: 'B',
    recommendedConclusion: '1',
    strategyZh: '双线齐涨且农村爆发：视角 1（网购便利）解释城市+农村基础盘，视角 2（收入增长）+ 视角 5（农村物流服务升级）驱动插件 B，收尾①肯定数字便利与内需。',
    offTrackHintZh: '总盘与农村双双高速增长，适合插件 B 写双正向驱动，不需要写场地或服务稀缺。',
    bodyParagraph:
      "This notable trend primarily stems from two key factors. First and foremost, online shopping stands out for its high accessibility and digital convenience. This enables most consumers to buy daily necessities effortlessly anytime and anywhere. Beyond that, rising disposable income and upgraded rural express services prompt rural residents to shop online more frequently. Consequently, both urban and rural residents increasingly treat express delivery as an indispensable daily service rather than a rare choice. Taken together, these factors largely shape Chinese residents' lifestyle.",
    conclusionParagraph:
      "Overall, this upward trend is encouraging and reflects digital convenience and stronger domestic consumption. With continued support from local governments and express enterprises, China's express industry is likely to bring lasting benefits in the years ahead.",
    adaptations: [
      {
        phraseId: 'B-A-01-1',
        usedAs: 'high accessibility and digital convenience',
        noteZh: '微调：保留 high accessibility，后半换 digital convenience 紧扣网购',
      },
      {
        phraseId: 'B-A-02-3',
        usedAs: 'buy daily necessities',
        noteZh: '微调：与 meet their daily needs 同源，更贴合网购快递场景',
      },
      {
        phraseId: 'B-A-02-4',
        usedAs: 'rising disposable income',
        noteZh: '原样直用：消费增长类最万能的前半截动力',
      },
      {
        phraseId: 'B-A-05-7',
        usedAs: 'upgraded rural express services',
        noteZh: '微调：将农村优质公共服务具体化为升级后的农村快递服务',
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
    recommendedAngles: ['B-A-03', 'B-A-01'],
    corePhrases: ['B-A-01-1', 'B-A-03-2', 'B-A-03-6', 'B-A-03-7'],
    acceptablePhrases: ['B-A-03-0', 'B-A-03-4', 'B-A-05-4'],
    recommendedPlugin: 'A',
    recommendedConclusion: '2',
    strategyZh: '与 2025 老人休闲同属「个人轻松项高 vs 团体活动低」结构：用高便利+灵活解释独自/约友锻炼并缓解压力，插件 A 点出团体锻炼受限于共同时间与社区组织，尾段②呼吁提供更多运动设施。',
    offTrackHintZh: '看到「个人锻炼高、团体活动低」的显著落差，优先锁定插件 A（场地与组织稀缺）+ 尾段②（社区改善）。',
    bodyParagraph:
      "This notable preference primarily stems from two key factors. First and foremost, exercising alone and working out with friends stand out for their high accessibility and flexible nature. This enables busy residents to relieve daily stress and stay energetic effortlessly in their daily routines. Beyond that, other options such as family workouts and group activities rely heavily on shared schedules and organized community programs. Yet such accessible fitness facilities and group programs remain relatively scarce in many neighborhoods. Taken together, these factors largely shape urban residents' exercise habits.",
    conclusionParagraph:
      "Overall, this pattern is understandable in modern life, yet it is essential to strike a balance between individual workouts and group exercise. To support residents' physical and mental well-being, communities and local governments could provide more accessible options that cater to different needs.",
    adaptations: [
      {
        phraseId: 'B-A-01-1',
        usedAs: 'high accessibility',
        noteZh: '原样直用：与 flexible nature 组合，解释独自锻炼随地可练',
      },
      {
        phraseId: 'B-A-03-2',
        usedAs: 'relieve daily stress',
        noteZh: '原样借后半截：接 stay energetic 契合上班族健身减压',
      },
      {
        phraseId: 'B-A-03-6',
        usedAs: 'shared schedules and organized community programs',
        noteZh: '微调：将 enough free time 换为 shared schedules（共同空闲时间）',
      },
      {
        phraseId: 'B-A-03-7',
        usedAs: 'accessible fitness facilities and group programs',
        noteZh: '微调：将 sports facilities 换为 fitness facilities，精准呼应社区健身',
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
    acceptablePhrases: ['B-A-01-0', 'B-A-03-0', 'B-A-04-3', 'B-A-01-7'],
    recommendedPlugin: 'B',
    recommendedConclusion: '1',
    acceptableConclusions: ['3'],
    strategyZh: '反惯性高分审题：学习知识 + 获取信息超七成半，必须肯定数字移动学习！抽屉 1（便利低门槛 + 获取知识）叠加抽屉 4（学业与就业竞争），插件 B 亮出经典句「学习工具而非纯娱乐设备」。',
    offTrackHintZh: '切忌惯性批判「大学生沉迷手机」！学习知识已占 59.5%，必须站在正向移动学习的角度选词。',
    bodyParagraph:
      "This notable preference primarily stems from two key factors. First and foremost, smartphone reading stands out for its high accessibility and low entry barrier. This enables students to access knowledge and information effortlessly in their daily study routines. Beyond that, demanding coursework and a competitive job market prompt students to focus on practical learning. Consequently, they increasingly treat smartphones as efficient learning tools rather than pure entertainment devices. Taken together, these factors largely shape students' purposes of smartphone reading.",
    conclusionParagraph:
      'Overall, this positive pattern is encouraging and reflects the educational value of digital reading. With continued support from universities and digital platforms, smartphone reading is likely to bring lasting benefits in the years ahead.',
    adaptations: [
      {
        phraseId: 'B-A-01-1',
        usedAs: 'high accessibility',
        noteZh: '原样借前半截：配 low entry barrier 交代随手可读',
      },
      {
        phraseId: 'B-A-01-2',
        usedAs: 'access knowledge and information',
        noteZh: '精简直用：直接呼应饼图第 1 项和第 3 项',
      },
      {
        phraseId: 'B-A-04-4',
        usedAs: 'a competitive job market',
        noteZh: '原样借前半截：配 demanding coursework 组成校园学习动力',
      },
      {
        phraseId: 'B-A-01-5',
        usedAs: 'efficient learning tools rather than pure entertainment devices',
        noteZh: '微调 1 词：将 assistants 换为 tools，无缝适配手机设备',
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
    corePhrases: ['B-A-04-0', 'B-A-04-3', 'B-A-04-4', 'B-A-05-4'],
    acceptablePhrases: ['B-A-05-1', 'B-A-04-5', 'B-A-04-6'],
    recommendedPlugin: 'B',
    recommendedConclusion: '3',
    strategyZh: '聚焦两项上升变化（升学 + 创业）：视角 4 解释升学带来的职业优势与就业市场竞争，视角 5（高校支持政策）解释创业翻倍；由于涉及个人职业抉择，尾段③写毕业生平衡学术知识与实践技能。',
    offTrackHintZh: '高校毕业生去向是典型的「成长就业 + 创业政策」双抽屉题，不必扯消费升级或身心健康。',
    bodyParagraph:
      "This notable trend primarily stems from two key factors. First and foremost, pursuing further education stands out for its clear academic and career advantages. This enables graduates to build stronger qualifications more effectively in a competitive job market. Beyond that, supportive university policies and a better innovation environment prompt ambitious graduates to start their own businesses. Consequently, they increasingly treat further study and entrepreneurship as practical career paths rather than risky choices. Taken together, these factors largely shape university graduates' post-graduation choices.",
    conclusionParagraph:
      'Overall, this trend is understandable in modern life, yet it is essential for graduates to strike a balance between academic knowledge and practical skills. With continued support from universities and society, graduates are likely to gain lasting benefits and achieve better development in the years ahead.',
    adaptations: [
      {
        phraseId: 'B-A-04-0',
        usedAs: 'clear academic and career advantages',
        noteZh: '微调：保留 career advantages，补上 academic 贴合考研升学',
      },
      {
        phraseId: 'B-A-04-4',
        usedAs: 'a competitive job market',
        noteZh: '原样直用：放在句 3 情境状语 in a competitive job market',
      },
      {
        phraseId: 'B-A-05-4',
        usedAs: 'supportive university policies and a better innovation environment',
        noteZh: '微调：借政策支持主干，具体落到高校创业政策与创新环境',
      },
      {
        phraseId: 'B-A-04-3',
        usedAs: 'build stronger qualifications',
        noteZh: '微调：呼应提升竞争力逻辑，也可用 boost their competitiveness 原样直写',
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
    recommendedAngles: ['B-A-02'],
    corePhrases: ['B-A-02-2', 'B-A-02-4', 'B-A-02-5', 'B-A-02-6'],
    acceptablePhrases: ['B-A-03-0', 'B-A-03-2'],
    recommendedPlugin: 'B',
    acceptablePlugins: ['A'],
    recommendedConclusion: '2',
    acceptableConclusions: ['3'],
    strategyZh: '教科书级「消费升级」单抽屉通杀题（视角 2）：食客看重特色/服务/环境胜过价格，直接调用「可支配收入上涨 → 把外出就餐视为享受体验而非基本充饥」，尾段②提醒商家与监管方平衡体验与价格。',
    offTrackHintZh: '价格只占 8.4%，重点不是「便宜省钱」而是「消费升级看重体验」——锁定视角 2，不要选省钱或职场类词条。',
    bodyParagraph:
      "This notable preference primarily stems from two key factors. First and foremost, unique features, quality service, and a comfortable environment stand out for the enjoyable dining experience they create. This enables most consumers to relax and spend time with family effortlessly in their busy daily lives. Beyond that, rising disposable income prompts consumers to prioritize quality and personal experience. Consequently, they increasingly treat dining out as a pleasant social experience rather than a basic need. Taken together, these factors largely shape consumers' restaurant choices.",
    conclusionParagraph:
      "Overall, this pattern is understandable in modern life, yet it is essential to strike a balance between unique dining experiences and reasonable prices. To support consumers' growing expectations, restaurants and local regulators could provide better services that cater to different needs.",
    adaptations: [
      {
        phraseId: 'B-A-02-2',
        usedAs: 'relax and spend time with family',
        noteZh: '微调：与 enjoy quality food and strengthen family bonds 高度同源',
      },
      {
        phraseId: 'B-A-02-4',
        usedAs: 'rising disposable income',
        noteZh: '原样直用：消费升级最核心的单数动力（注意配 prompts）',
      },
      {
        phraseId: 'B-A-02-5',
        usedAs: 'a pleasant social experience rather than a basic need',
        noteZh: '微调：沿用「品质体验 vs 基本生存」经典升级轴',
      },
      {
        phraseId: 'B-A-02-6',
        usedAs: 'better services',
        noteZh: '微调：尾段对应餐饮商家与监管方提升服务与品控',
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
    corePhrases: ['B-A-02-0', 'B-A-02-4', 'B-A-02-5', 'B-A-05-4'],
    acceptablePhrases: ['B-A-01-2', 'B-A-03-0', 'B-A-05-6'],
    recommendedPlugin: 'B',
    recommendedConclusion: '1',
    strategyZh: '文旅热 + 公共文化投入双驱动：视角 2（文化价值 + 收入与文化自信）配视角 5（公共文化设施与免费开放政策），插件 B 写民众把逛博物馆当成热门周末活动而非罕见出行，尾段①正向展望。',
    offTrackHintZh: '馆数与人次双双强劲攀升，属于文旅消费升级与公共服务双利好，选插件 B 与尾段①最贴切。',
    bodyParagraph:
      'This notable trend primarily stems from two key factors. First and foremost, modern museums stand out for their free admission and interactive nature. This enables citizens of all ages to acquire cultural knowledge and enjoy history effortlessly in their spare time. Beyond that, rising disposable income and expanded public services prompt more families to seek cultural enrichment. Consequently, Chinese residents increasingly treat museum visits as a popular weekend activity rather than a rare outing. Taken together, these factors largely shape the steady growth in museum visits.',
    conclusionParagraph:
      'Overall, this upward trend is encouraging and reflects the cultural value of public museums. With continued support from local governments and cultural institutions, museums are likely to bring lasting benefits in the years ahead.',
    adaptations: [
      {
        phraseId: 'B-A-02-0',
        usedAs: 'cultural value',
        noteZh: '原样直用：尾段直指文化价值，中段句 2 也可直接用 rich cultural value',
      },
      {
        phraseId: 'B-A-02-4',
        usedAs: 'rising disposable income',
        noteZh: '原样直用：搭配 expanded public services 构成双驱动',
      },
      {
        phraseId: 'B-A-05-4',
        usedAs: 'expanded public services',
        noteZh: '微调：将政策支持与公共设施浓缩为扩展后的公共服务',
      },
      {
        phraseId: 'B-A-02-5',
        usedAs: 'a popular weekend activity rather than a rare outing',
        noteZh: '微调：沿用「享受生活 vs 稀罕出行」消费升级轴',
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
    recommendedAngles: ['B-A-03', 'B-A-02'],
    corePhrases: ['B-A-03-0', 'B-A-03-2', 'B-A-02-7'],
    acceptablePhrases: ['B-A-02-5', 'B-A-03-6', 'B-A-04-5'],
    recommendedPlugin: 'A',
    acceptablePlugins: ['B'],
    recommendedConclusion: '3',
    strategyZh: '赏景与减压占七成，交友和独立仅占 15%：视角 3 完美包办句 2（低门槛与放松特质）和句 3（缓解学业压力），插件 A 点出交友与独立依赖路线规划与社交投入，尾段③写学生平衡放松与个人成长。',
    offTrackHintZh: '旅游目的明显偏重「看风景+减压」而非交友成长，优先调用视角 3 放松减压，尾段选③个人平衡而非呼吁政府修景点。',
    bodyParagraph:
      "This notable preference primarily stems from two key factors. First and foremost, enjoying scenery and relieving pressure stand out for their relaxing nature and low entry barrier. This enables busy students to ease academic stress and stay energetic effortlessly during short holidays. Beyond that, other purposes such as making friends and developing independence rely heavily on careful route planning and active social engagement. Yet such experience and opportunities remain relatively scarce during brief student trips. Taken together, these factors largely shape university students' travel purposes.",
    conclusionParagraph:
      'Overall, this pattern is understandable in modern life, yet it is essential for students to strike a balance between relaxation and personal growth. With proper planning, students are likely to gain lasting benefits and enjoy a more meaningful life in the years ahead.',
    adaptations: [
      {
        phraseId: 'B-A-03-0',
        usedAs: 'relaxing nature and low entry barrier',
        noteZh: '原样直用（倒序呼应）：最契合赏景减压的特质句',
      },
      {
        phraseId: 'B-A-03-2',
        usedAs: 'ease academic stress',
        noteZh: '微调 1 词：也可原样写 enjoy beautiful scenery and relieve daily stress',
      },
      {
        phraseId: 'B-A-02-7',
        usedAs: 'With proper planning',
        noteZh: '尾段③个人平衡核心状语，与合理规划假期同源',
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
    corePhrases: ['B-A-02-0', 'B-A-02-2', 'B-A-02-4', 'B-A-02-7'],
    acceptablePhrases: ['B-A-02-5', 'B-A-02-3'],
    recommendedPlugin: 'B',
    recommendedConclusion: '3',
    strategyZh: '传统节日消费完全落在「视角 2 收入与文化消费」：送礼聚餐承载文化情感与亲情联系，加上可支配收入提升促使家庭更大方消费；尾段③提醒居民在传统礼节与理性花销间保持平衡。',
    offTrackHintZh: '春节花销属于人情文化与消费升级共同作用，收尾选③个人理性消费，不要套政府建公共设施或校园就业词条。',
    bodyParagraph:
      "This notable preference primarily stems from two key factors. First and foremost, exchanging New Year gifts stands out for its cultural and emotional value. This enables urban residents to express care and strengthen family bonds effortlessly during the holiday season. Beyond that, rising disposable income and stronger purchasing power prompt families to spend more freely on gifts, meals, and travel. Consequently, people increasingly treat holiday spending as a warm way to celebrate reunions rather than a heavy financial burden. Taken together, these factors largely shape residents' Spring Festival spending habits.",
    conclusionParagraph:
      'Overall, this pattern is understandable in modern life, yet it is essential for residents to strike a balance between festive traditions and rational spending. With proper planning, families are likely to gain lasting benefits and enjoy a more meaningful holiday in the years ahead.',
    adaptations: [
      {
        phraseId: 'B-A-02-0',
        usedAs: 'cultural and emotional value',
        noteZh: '微调：将 educational significance 换为 emotional value，贴合送礼人情味',
      },
      {
        phraseId: 'B-A-02-2',
        usedAs: 'strengthen family bonds',
        noteZh: '原样借后半截：春节送礼聚餐的灵魂动词短语',
      },
      {
        phraseId: 'B-A-02-4',
        usedAs: 'rising disposable income',
        noteZh: '原样直用：解释家庭节假日消费更从容',
      },
      {
        phraseId: 'B-A-02-7',
        usedAs: 'festive traditions and rational spending',
        noteZh: '微调：与 enjoying holidays and spending wisely 逻辑完全等价',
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
    corePhrases: ['B-A-05-2', 'B-A-05-4', 'B-A-05-7'],
    acceptablePhrases: ['B-A-04-0', 'B-A-04-4', 'B-A-05-6', 'B-A-02-4'],
    recommendedPlugin: 'B',
    acceptablePlugins: ['A'],
    recommendedConclusion: '2',
    strategyZh: '城镇化宏观变迁主抓「视角 5 公共服务」：城市就业收入优势 + 优质教育医疗等公共服务吸引农村家庭进城；尾段②呼吁政府平衡城乡发展，向农村提供更多优质公共服务。',
    offTrackHintZh: '城镇化不是个人休闲或网购习惯题，必须调用「就业机会 + 教育医疗公共服务 + 城乡均衡发展」。',
    bodyParagraph:
      "This notable trend primarily stems from two key factors. First and foremost, urban areas stand out for their abundant job opportunities and higher incomes. This enables millions of rural residents to improve their living standards more effectively. Beyond that, expanded public services in healthcare and education prompt younger families to settle in cities. Consequently, people increasingly treat urban living as a practical path to better development rather than a distant dream. Taken together, these factors largely shape China's urban and rural population shift.",
    conclusionParagraph:
      "Overall, this trend is understandable in modern life, yet it is essential to strike a balance between urban expansion and rural development. To support residents' long-term development, local governments could provide better services and infrastructure that cater to different needs.",
    adaptations: [
      {
        phraseId: 'B-A-05-2',
        usedAs: 'expanded public services in healthcare and education',
        noteZh: '微调：把抽屉 5 的优质教育医疗资源接入插件 B 动力句',
      },
      {
        phraseId: 'B-A-05-4',
        usedAs: 'better services and infrastructure',
        noteZh: '微调：呼应公共设施与服务配套，支撑尾段②政府作为',
      },
      {
        phraseId: 'B-A-05-7',
        usedAs: 'urban expansion and rural development',
        noteZh: '微调：尾段直接对应「城乡平衡 + 农村优质公共服务」',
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
    corePhrases: ['B-A-04-0', 'B-A-04-3', 'B-A-04-4', 'B-A-04-5'],
    acceptablePhrases: ['B-A-04-1', 'B-A-04-2'],
    recommendedPlugin: 'B',
    recommendedConclusion: '3',
    strategyZh: '纯「视角 4 成长与就业」单抽屉王牌题：实践价值 + 职场技能 + 竞争激烈的就业市场促使大四生提前准备，插件 B 写把兼职当成职业准备而非单纯挣零花钱，尾段③写平衡学业与兼职。',
    offTrackHintZh: '大一到大四普遍兼职且大四飙升，核心驱动是「实战经验 + 就业竞争」，不适用健康或公共设施抽屉。',
    bodyParagraph:
      "This notable pattern primarily stems from two key factors. First and foremost, taking part-time jobs stands out for its practical and hands-on nature. This enables students to build workplace skills and gain financial independence more effectively outside the classroom. Beyond that, a competitive job market prompts senior students to prepare for future careers earlier. Consequently, college students increasingly treat part-time work as an essential career preparation rather than a simple way to earn pocket money. Taken together, these factors largely shape college students' participation in part-time jobs.",
    conclusionParagraph:
      'Overall, this pattern is understandable in modern life, yet it is essential for students to strike a balance between academic studies and part-time work. With proper planning, students are likely to gain lasting benefits and achieve better development in the years ahead.',
    adaptations: [
      {
        phraseId: 'B-A-04-0',
        usedAs: 'practical and hands-on nature',
        noteZh: '微调：对应 high practical value，紧扣兼职实战属性',
      },
      {
        phraseId: 'B-A-04-3',
        usedAs: 'build workplace skills',
        noteZh: '微调：与 improve their professional skills 同源互换',
      },
      {
        phraseId: 'B-A-04-4',
        usedAs: 'a competitive job market',
        noteZh: '原样直用：解释为何大四兼职率飙至 88.24%',
      },
      {
        phraseId: 'B-A-04-5',
        usedAs: 'an essential career preparation rather than a simple way to earn pocket money',
        noteZh: '微调：沿用「成长机会 vs 浅层/额外目的」升级轴',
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
    recommendedAngles: ['B-A-04', 'B-A-05'],
    corePhrases: ['B-A-04-6', 'B-A-04-7'],
    acceptablePhrases: ['B-A-04-4', 'B-A-03-2', 'B-A-05-1'],
    recommendedPlugin: 'A',
    recommendedConclusion: '2',
    strategyZh: '唯一真题二维交叉表，抓最大反差（50+ 稳定满意 vs 41–50 中年高压不满）：借视角 4 的「发展机会与职场支持稀缺」走插件 A，尾段②呼吁企业提供更灵活工作安排与公平支持。',
    offTrackHintZh: '41–50 岁高达 64% 不满意属于明确职场痛点，必须选插件 A（支持与发展机会稀缺）+ 尾段②（企业改善），不可用①正向展望！',
    bodyParagraph:
      'This notable pattern primarily stems from two key factors. First and foremost, employees over 50 stand out for their stable careers and realistic goals. This enables them to feel more satisfied with their daily work. Beyond that, workers aged 41 to 50 rely heavily on clear career growth and adequate workplace support to balance heavy family and job pressure. Yet such support and advancement opportunities remain relatively scarce in many companies. Taken together, these factors largely shape employee job satisfaction across age groups.',
    conclusionParagraph:
      "Overall, this pattern is understandable in modern life, yet it is essential to strike a balance between workplace demands and personal well-being. To support employees' physical and mental well-being, companies could provide better services and support programs that cater to different needs.",
    adaptations: [
      {
        phraseId: 'B-A-04-6',
        usedAs: 'clear career growth and adequate workplace support',
        noteZh: '微调：对应 clear development opportunities，精准解释中年职场瓶颈',
      },
      {
        phraseId: 'B-A-04-7',
        usedAs: 'better services and support programs',
        noteZh: '微调：尾段②也可用 more flexible work arrangements and fair promotion opportunities 直接替换',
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
    recommendedAngles: ['B-A-02'],
    corePhrases: ['B-A-02-1', 'B-A-02-3', 'B-A-02-4'],
    acceptablePhrases: ['B-A-02-5', 'B-A-05-4'],
    recommendedPlugin: 'B',
    recommendedConclusion: '1',
    strategyZh: '国货崛起典型题，直接锁定「视角 2 性价比与国货消费」：性价比高、价格亲民满足普通家庭需求，叠加收入增长与更好售后服务，插件 B 写消费者将国产车视为务实首选而非低端替代，尾段①正向展望。',
    offTrackHintZh: '核心亮点是「国产汽车反超外资品牌」，选性价比、支持国货与收入增长，避免偏去教育或健康抽屉。',
    bodyParagraph:
      'This notable trend primarily stems from two key factors. First and foremost, domestic car brands stand out for their improving quality and cost-effectiveness. This enables ordinary families to access reliable cars effortlessly at affordable prices. Beyond that, rising disposable income and better local after-sales services prompt Chinese drivers to trust domestic automakers. Consequently, consumers increasingly treat domestic cars as a practical first choice rather than a low-end alternative. Taken together, these factors largely shape the changing car market in China.',
    conclusionParagraph:
      "Overall, this upward trend is encouraging and reflects the rising strength of domestic manufacturing. With continued support from local governments and automakers, China's car industry is likely to bring lasting benefits in the years ahead.",
    adaptations: [
      {
        phraseId: 'B-A-02-1',
        usedAs: 'improving quality and cost-effectiveness',
        noteZh: '微调：原样借 cost-effectiveness，前面补 improving quality 契合传统燃油/国产车',
      },
      {
        phraseId: 'B-A-02-3',
        usedAs: 'at affordable prices',
        noteZh: '微调：对应「以合理价格满足日常需求并支持国货」',
      },
      {
        phraseId: 'B-A-02-4',
        usedAs: 'rising disposable income',
        noteZh: '原样直用：收入提升是家庭购车的核心底座',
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
    corePhrases: ['B-A-01-1', 'B-A-01-2', 'B-A-01-4', 'B-A-02-5'],
    acceptablePhrases: ['B-A-01-3', 'B-A-02-4', 'B-A-03-5'],
    recommendedPlugin: 'B',
    recommendedConclusion: '1',
    strategyZh: '数字通信普及开山真题：视角 1（高便利 + 移动网络与平价手机 + 获取信息）配合经济增长，插件 B 经典定位「日常必需品而非稀罕奢侈品」，尾段①肯定科技与经济增长。',
    offTrackHintZh: '全球手机用户尤其是发展中国家暴涨，重在「普及便利 + 网络基建 + 经济增长」，适合插件 B 与尾段①。',
    bodyParagraph:
      'This notable trend primarily stems from two key factors. First and foremost, mobile phones stand out for their high accessibility and affordable prices. This enables ordinary residents to communicate and access information effortlessly anytime and anywhere. Beyond that, rapid economic growth and expanded communication networks prompt residents in developing countries to adopt mobile services faster. Consequently, people increasingly treat mobile phones as an indispensable daily necessity rather than a rare luxury. Taken together, these factors largely shape the global spread of mobile phones.',
    conclusionParagraph:
      'Overall, this upward trend is encouraging and reflects digital convenience and rapid economic growth. With continued support from governments and telecom enterprises, mobile technology is likely to bring lasting benefits in the years ahead.',
    adaptations: [
      {
        phraseId: 'B-A-01-1',
        usedAs: 'high accessibility',
        noteZh: '原样直用：配 affordable prices 交代手机走入寻常百姓家',
      },
      {
        phraseId: 'B-A-01-2',
        usedAs: 'communicate and access information',
        noteZh: '微调：借 access information，契合早期手机通信与查讯需求',
      },
      {
        phraseId: 'B-A-01-4',
        usedAs: 'expanded communication networks',
        noteZh: '微调：与 faster mobile networks 同源，配经济增长驱动发展中国家普及',
      },
      {
        phraseId: 'B-A-02-5',
        usedAs: 'an indispensable daily necessity rather than a rare luxury',
        noteZh: '微调：借 rather than a rare luxury，与「稀罕物 → 日常必需品」轴完全合拍',
      },
    ],
  },

  // =========================================================================
  // 池 2：10 道「真题同款日常微切口」陌生题（专门测试现场借词拼装能力）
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
    acceptablePhrases: ['B-A-03-1', 'B-A-03-5', 'B-A-03-3'],
    recommendedPlugin: 'B',
    acceptablePlugins: ['A'],
    recommendedConclusion: '1',
    strategyZh: '典型「公园 20 分钟效应」民生微切口：视角 3 直接提供全套「低门槛放松 + 赏景减压 + 健康意识」，借视角 5「维护良好的公共设施」托举公园绿地建设，走插件 B + 尾段①一气呵成。',
    offTrackHintZh: '年轻人在免费城市公园里减压亲近自然，主打「健康减压 + 城市绿地公共设施」，无需生套网购或消费升级。',
    bodyParagraph:
      "This notable preference primarily stems from two key factors. First and foremost, visiting city parks stands out for its low entry barrier and relaxing nature. This enables young people to enjoy beautiful scenery and relieve daily stress effortlessly after busy study or work. Beyond that, growing health awareness and well-maintained public facilities prompt young residents to spend more weekends outdoors. Consequently, they increasingly treat visiting parks as an indispensable part of daily life rather than an occasional outing. Taken together, these factors largely shape young people's weekend leisure choices.",
    conclusionParagraph:
      "Overall, this positive pattern is encouraging and reflects young people's growing attention to healthy lifestyles. With continued support from local governments and urban planners, public parks are likely to bring lasting benefits in the years ahead.",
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
        noteZh: '原样借后半截：精准呼应城市公园环境改善',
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
    acceptablePhrases: ['B-A-04-3', 'B-A-05-4'],
    recommendedPlugin: 'B',
    recommendedConclusion: '1',
    strategyZh: '与 2024 劳动课高度同源但四项收获都较积极——直接从「视角 4」一把抓齐 4 个槽位：实践价值 → 运用知识与培养协作 → 就业竞争驱动 → 视志愿活动为宝贵成长机会而非额外负担，尾段①肯定。',
    offTrackHintZh: '四项全是积极校园实践收获且无极端失衡，套视角 4 + 插件 B + 尾段①，不用硬凑稀缺或批判角度。',
    bodyParagraph:
      "This notable pattern primarily stems from two key factors. First and foremost, campus volunteer programs stand out for their high practical value and career advantages. This enables university students to apply classroom knowledge and develop teamwork skills more effectively in real-life situations. Beyond that, a competitive job market and strong university support prompt students to seek meaningful social practice. Consequently, they increasingly treat volunteer activities as valuable growth opportunities rather than extra burdens. Taken together, these factors largely shape university students' main gains from volunteering.",
    conclusionParagraph:
      'Overall, this positive pattern is encouraging and reflects the practical and social value of campus volunteering. With continued support from universities and student organizations, volunteer programs are likely to bring lasting benefits in the years ahead.',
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
        noteZh: '原样借前半截：配高校支持组成外部推力',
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
    corePhrases: ['B-A-05-0', 'B-A-02-1', 'B-A-02-2', 'B-A-02-6'],
    acceptablePhrases: ['B-A-02-3', 'B-A-01-1', 'B-A-05-6'],
    recommendedPlugin: 'A',
    recommendedConclusion: '2',
    strategyZh: '接地气的民生便民调查，跨抽屉混搭威力最大：视角 5 的「就近便利」+ 视角 2 的「性价比」和「享受美食满足日常」，插件 A 用视角 2 的「专业服务与严格监管」解释菜品与品控短板，尾段②建言社区与监管方。',
    offTrackHintZh: '社区食堂与高档餐厅相反：主打「省时+实惠」而非炫耀体验，且「菜品多样」明显偏低，适合插件 A + 尾段②。',
    bodyParagraph:
      "This notable preference primarily stems from two key factors. First and foremost, community canteens stand out for their convenient access and high cost-effectiveness. This enables local residents to enjoy quality food and meet their daily needs effortlessly at reasonable prices. Beyond that, other expectations such as diverse menus and strict food safety rely heavily on professional service and strict supervision. Yet such reliable service remains relatively scarce in many older neighborhoods. Taken together, these factors largely shape residents' choices of community canteens.",
    conclusionParagraph:
      "Overall, this pattern is understandable in modern life, yet it is essential to strike a balance between affordable convenience and reliable food quality. To support residents' growing expectations, communities and local regulators could provide better services that cater to different needs.",
    adaptations: [
      {
        phraseId: 'B-A-05-0',
        usedAs: 'convenient access',
        noteZh: '原样借前半截：抽屉 5 社区服务无缝嫁接社区食堂',
      },
      {
        phraseId: 'B-A-02-1',
        usedAs: 'high cost-effectiveness',
        noteZh: '原样借前半截：与 convenient access 组成高分特质句',
      },
      {
        phraseId: 'B-A-02-2',
        usedAs: 'enjoy quality food and meet their daily needs',
        noteZh: '半句拼装：把 B-A-02-2 前半和 B-A-02-3 前半丝滑拼成一句',
      },
      {
        phraseId: 'B-A-02-6',
        usedAs: 'professional service and strict supervision',
        noteZh: '原样直用：食品安全与运营监管的现成王牌插件 A',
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
    corePhrases: ['B-A-03-0', 'B-A-03-2', 'B-A-03-6', 'B-A-03-7'],
    acceptablePhrases: ['B-A-01-1', 'B-A-04-7'],
    recommendedPlugin: 'A',
    recommendedConclusion: '2',
    acceptableConclusions: ['3'],
    strategyZh: '2025 老人休闲的「职场青年翻版」！几乎整套借用视角 3：低门槛放松解释刷手机躺平，插件 A 写户外运动和社交依赖合适场地与空闲时间，尾段②呼吁社区和企业提供便利体育设施与有组织活动。',
    offTrackHintZh: '被动刷屏远高于主动运动社交，不是纯积极趋势——用插件 A 拆解「场地与时间稀缺」再接②机构改善或③个人平衡。',
    bodyParagraph:
      "This notable preference primarily stems from two key factors. First and foremost, watching short videos and resting at home stand out for their low entry barrier and relaxing nature. This enables busy office workers to relieve daily stress effortlessly after long working hours. Beyond that, more active choices such as outdoor sports and offline gatherings rely heavily on suitable venues and enough free time. Yet such accessible sports facilities and organized activities remain relatively scarce in many urban communities. Taken together, these factors largely shape office workers' after-work relaxation habits.",
    conclusionParagraph:
      "Overall, this pattern is understandable in modern life, yet it is essential to strike a balance between passive screen time and active physical exercise. To support office workers' physical and mental well-being, communities and companies could provide more accessible sports facilities and organized activities that cater to different needs.",
    adaptations: [
      {
        phraseId: 'B-A-03-0',
        usedAs: 'low entry barrier and relaxing nature',
        noteZh: '原样直用：精准解释刷视频与居家休息的零门槛',
      },
      {
        phraseId: 'B-A-03-2',
        usedAs: 'relieve daily stress',
        noteZh: '原样借后半截：上班族下班减压的核心动词',
      },
      {
        phraseId: 'B-A-03-6',
        usedAs: 'suitable venues and enough free time',
        noteZh: '原样直用：一字未动完美打通插件 A',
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
    corePhrases: ['B-A-02-1', 'B-A-02-3', 'B-A-05-5'],
    acceptablePhrases: ['B-A-01-1', 'B-A-01-4', 'B-A-02-6'],
    recommendedPlugin: 'B',
    recommendedConclusion: '1',
    acceptableConclusions: ['2'],
    strategyZh: '「性价比 + 环保」恰好命中抽屉 2 原本给新能源汽车准备的词条！再加上抽屉 5 给绿色出行准备的「负责任的生活方式而非不便选择」，跨题借词直接秒杀陌生题。',
    offTrackHintZh: '记住「词块按逻辑借，不按话题名死锁」——新能源的「性价比与环保」和绿色出行的「负责生活方式」放二手平台简直天生一对！',
    bodyParagraph:
      "This notable preference primarily stems from two key factors. First and foremost, secondhand platforms stand out for their high cost-effectiveness and eco-friendly nature. This enables urban residents to meet their daily needs effortlessly at reasonable prices while reducing waste. Beyond that, convenient online networks and growing environmental awareness prompt more citizens to buy and sell idle items. Consequently, urban residents increasingly treat secondhand shopping as a responsible lifestyle rather than an inconvenient choice. Taken together, these factors largely shape urban residents' reasons for using secondhand platforms.",
    conclusionParagraph:
      'Overall, this positive pattern is encouraging and reflects green consumption and practical digital convenience. With continued support from digital platforms and local regulators, secondhand trading is likely to bring lasting benefits in the years ahead.',
    adaptations: [
      {
        phraseId: 'B-A-02-1',
        usedAs: 'high cost-effectiveness and eco-friendly nature',
        noteZh: '原样跨题直用：把新能源词块直接借给二手平台，精准命中前两名',
      },
      {
        phraseId: 'B-A-02-3',
        usedAs: 'meet their daily needs',
        noteZh: '原样借前半截：搭配 at reasonable prices 稳妥零错',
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
    corePhrases: ['B-A-01-1', 'B-A-01-3', 'B-A-01-6', 'B-A-05-0'],
    acceptablePhrases: ['B-A-01-0', 'B-A-05-2', 'B-A-05-6'],
    recommendedPlugin: 'A',
    recommendedConclusion: '2',
    strategyZh: '双线都在涨但老年组明显落后，切忌只顾着夸科技！前两句借视角 1 解释线上服务的便利与省通勤，插件 A 直接亮出抽屉 1 专治数字鸿沟的「简洁设计与耐心指导」，尾段②呼吁政府与社区完善适老服务。',
    offTrackHintZh: '看到「中青年高、老年人低」的代际落差，立刻触发插件 A（简洁设计与耐心指导稀缺）+ 尾段②（适老改善）。',
    bodyParagraph:
      'This notable trend primarily stems from two key factors. First and foremost, online public services and smart healthcare stand out for their high accessibility and digital convenience. This enables young and middle-aged residents to save commuting time and handle daily matters effortlessly anytime and anywhere. Beyond that, older adults\' use of digital services relies heavily on simple design and patient guidance. Yet such guidance remains relatively scarce in many local communities. Taken together, these factors largely shape the age gap in using digital public services.',
    conclusionParagraph:
      "Overall, this trend is understandable in modern life, yet it is essential to strike a balance between digital efficiency and inclusive public care. To support older adults' growing expectations, local governments and communities could provide more accessible services and patient guidance programs that cater to different needs.",
    adaptations: [
      {
        phraseId: 'B-A-01-1',
        usedAs: 'high accessibility and digital convenience',
        noteZh: '微调：前半原样借用，解释中青年迅速拥抱线上政务与挂号',
      },
      {
        phraseId: 'B-A-01-3',
        usedAs: 'save commuting time',
        noteZh: '原样借后半截：办事不用跑腿排队，正好用 save commuting time',
      },
      {
        phraseId: 'B-A-01-6',
        usedAs: 'simple design and patient guidance',
        noteZh: '原样直用：数字鸿沟题的专属杀手锏（guidance 不可数配 remains）',
      },
      {
        phraseId: 'B-A-05-0',
        usedAs: 'accessible services and patient guidance programs',
        noteZh: '微调：将社区就近照料思路融入尾段②机构举措',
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
    strategyZh: '「视角 1 AI 学习全套四连」实战检阅：高效个性化支持 → 获取知识与可靠信息 → 视 AI 为学习助手而非纯娱乐工具；尾段③直接上你练熟的「借助 AI 工具与保持独立思考之间取得平衡」。',
    offTrackHintZh: '校园学习辅助主打「高效+个性化+独立思考平衡」，抽屉 1 几乎 4 槽全包，不用硬扯消费或公共设施。',
    bodyParagraph:
      "This notable preference primarily stems from two key factors. First and foremost, AI learning tools and online courses stand out for their high efficiency and personalized support. This enables university students to access knowledge and search for reliable information effortlessly in their spare time. Beyond that, faster mobile networks and demanding coursework prompt students to rely on digital study aids more frequently. Consequently, students increasingly treat AI tools as efficient learning assistants rather than pure entertainment tools. Taken together, these factors largely shape university students' after-class study habits.",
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
    corePhrases: ['B-A-04-1', 'B-A-04-3', 'B-A-04-4', 'B-A-04-5'],
    acceptablePhrases: ['B-A-03-2', 'B-A-04-0', 'B-A-05-4'],
    recommendedPlugin: 'B',
    recommendedConclusion: '3',
    acceptableConclusions: ['1'],
    strategyZh: '青年夜校/业余技能课直接命中「视角 4 终身学习全套四连」：灵活安排与技能培训 → 提升专业技能增强竞争力 → 就业竞争与科技变化驱动 → 视为宝贵成长机会而非额外负担，尾段③提醒平衡日常工作与自我提升。',
    offTrackHintZh: '夜校核心是「灵活学习 + 职场竞争力 + 减压成长」，直接调用抽屉 4（可辅以抽屉 3 减压），无需套消费或农村服务。',
    bodyParagraph:
      "This notable preference primarily stems from two key factors. First and foremost, evening skill courses stand out for their flexible schedules and practical skill training. This enables young workers to improve their professional skills and boost their competitiveness more effectively after work. Beyond that, a competitive job market and rapid technological changes prompt young employees to keep learning new skills. Consequently, they increasingly treat after-work courses as valuable growth opportunities rather than extra burdens. Taken together, these factors largely shape young workers' motivations for taking evening courses.",
    conclusionParagraph:
      'Overall, this pattern is understandable in modern life, yet it is essential for young workers to strike a balance between daily work demands and personal skill growth. With proper planning, young employees are likely to gain lasting benefits and achieve better development in the years ahead.',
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
    corePhrases: ['B-A-03-1', 'B-A-03-3', 'B-A-02-4', 'B-A-04-5'],
    acceptablePhrases: ['B-A-03-4', 'B-A-04-0', 'B-A-04-2'],
    recommendedPlugin: 'B',
    recommendedConclusion: '3',
    acceptableConclusions: ['1'],
    strategyZh: '类似 2018 选餐厅的「家长教育消费升级」：价格只占 10.5%，兴趣与综合能力占近七成！借抽屉 3（亲近自然激发好奇 + 增强体质与亲子联系）配抽屉 2（收入增长）和抽屉 4（宝贵成长机会），尾段③写平衡学业与兴趣。',
    offTrackHintZh: '家长看重兴趣与综合能力远超价格和刷题，属于家庭教育观念升级，把抽屉 3、2、4 串联起来最自然。',
    bodyParagraph:
      "This notable preference primarily stems from two key factors. First and foremost, hands-on and nature-based activities stand out for their close contact with nature and value in sparking curiosity. This enables children to improve their physical health and strengthen parent-child bonds effortlessly outside the classroom. Beyond that, rising disposable income and growing health awareness prompt parents to focus more on all-round growth. Consequently, families increasingly treat extracurricular activities as valuable growth opportunities rather than extra burdens. Taken together, these factors largely shape parents' choices of extracurricular activities.",
    conclusionParagraph:
      "Overall, this pattern is understandable in modern life, yet it is essential for parents to strike a balance between academic study and children's personal interests. With proper planning, children are likely to gain lasting benefits and achieve better development in the years ahead.",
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
        noteZh: '原样借前半截：解释为何价格因素仅占 10.5%',
      },
      {
        phraseId: 'B-A-04-5',
        usedAs: 'valuable growth opportunities rather than extra burdens',
        noteZh: '原样直用：把课外兴趣定位成成长机会而非额外负担',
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
    corePhrases: ['B-A-04-1', 'B-A-01-3', 'B-A-04-6', 'B-A-04-7'],
    acceptablePhrases: ['B-A-01-0', 'B-A-04-4'],
    recommendedPlugin: 'A',
    recommendedConclusion: '2',
    strategyZh: '2012 交叉表格的现代职场版！视角 1（保持联系与省通勤）解释中坚员工为何大力支持，视角 4（发展机会与有效沟通稀缺）走插件 A 解释资深/新人顾虑，尾段②直接套「更灵活的工作安排与公平晋升机会」。',
    offTrackHintZh: '不同工龄意见分化且老员工反对率达 40%，必须走插件 A（沟通与晋升机制稀缺）+ 尾段②（企业制度完善）。',
    bodyParagraph:
      "This notable pattern primarily stems from two key factors. First and foremost, hybrid work stands out for its flexible schedules and high efficiency. This enables mid-career employees to stay connected and save commuting time effortlessly in their busy daily lives. Beyond that, effective cross-team collaboration and fair career evaluation rely heavily on clear development opportunities and effective communication. Yet such support remains relatively scarce in many traditional companies. Taken together, these factors largely shape employees' attitudes toward hybrid work across tenure groups.",
    conclusionParagraph:
      "Overall, this pattern is understandable in modern life, yet it is essential to strike a balance between work flexibility and team efficiency. To support employees' long-term development, companies could provide more flexible work arrangements and fair promotion opportunities that cater to different needs.",
    adaptations: [
      {
        phraseId: 'B-A-04-1',
        usedAs: 'flexible schedules',
        noteZh: '原样借前半截：配 high efficiency 交代混合办公核心卖点',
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
        phraseId: 'B-A-04-7',
        usedAs: 'more flexible work arrangements and fair promotion opportunities',
        noteZh: '原样直用：尾段②企业制度改善的现成高分收尾',
      },
    ],
  },
]
