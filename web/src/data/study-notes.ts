export type StudyNoteCategory =
  | '核心动词与句式'
  | '词性与名词压缩'
  | '词义边界与积累'
  | '考场操作与自检'

export interface StudyNoteItem {
  id: string
  category: StudyNoteCategory
  title: string
  dayTag: string
  summary: string
  points: Array<{ label?: string; content: string }>
  examples?: string[]
}

export const STUDY_NOTE_CATEGORIES: StudyNoteCategory[] = [
  '核心动词与句式',
  '词性与名词压缩',
  '词义边界与积累',
  '考场操作与自检',
]

export const STUDY_NOTES: StudyNoteItem[] = [
  {
    id: 'note-remain',
    category: '核心动词与句式',
    title: 'remain 大作文全套用法（永不用被动）',
    dayTag: 'Day 10',
    summary: '比 is still / keep 更书面自然，大作文首段、中段、表格和尾段都高频复用。',
    points: [
      {
        label: '结构 1｜remain + 形容词（保持某种状态）',
        content:
          '中段插件 A：`remain relatively scarce`；趋势持平：`remained relatively stable at around 20%`；表格态度：`remain uncertain`；问题未解：`remains challenging / concerning`。',
      },
      {
        label: '结构 2｜remain + 名词短语（仍然是……）',
        content:
          '动态/静态主流：`remained the main path`、`remains the top choice`、`remains a key factor`。',
      },
      {
        label: '两条避坑铁律',
        content:
          '① 绝对没有被动语态（没有 is remained / was remained，直接主动写 `remained`）；② 先看年份定过去式，无过去年份看主语单复数（`such awareness remains` vs `such facilities remain`）。',
      },
    ],
    examples: [
      'Getting a job `remained the main path`, though its share declined from 68.1% in 2013 to 60.7% in 2018.',
      'Yet such community facilities and organized programs `remain relatively scarce` in many neighborhoods.',
    ],
  },
  {
    id: 'note-share-of',
    category: '核心动词与句式',
    title: '为什么 the share pursuing ... 不加 of？',
    dayTag: 'Day 10',
    summary: '关键看后面接的是“人/纯名词”还是“直接挂动作 -ing”，绝不写 the share of pursuing。',
    points: [
      {
        label: '写法 1｜加 of + 人 + doing（最直观不晕）',
        content: '`the share of graduates pursuing further education`（of graduates 表归属，pursuing 作后置定语修饰人）。',
      },
      {
        label: '写法 2｜加 of + 纯名词',
        content: '`the share of further education`、`the share of New Year gifts`、`the proportion of entrepreneurship`。',
      },
      {
        label: '写法 3｜省掉人直接挂 doing（不加 of）',
        content:
          '前文刚提过人群时可省掉 of graduates，直接用 `the share pursuing further education`、`the proportion starting their own businesses`。',
      },
    ],
    examples: [
      'Meanwhile, `the share pursuing further education` rose steadily from 26.3% to 34.0%, while `the proportion starting their own businesses` doubled from 1.3% to 2.6%.',
    ],
  },
  {
    id: 'note-treat-as',
    category: '核心动词与句式',
    title: 'treat A as B rather than C 与常见动词铁搭',
    dayTag: 'Day 7–10',
    summary: '中段插件 B 的两个核心动词句型，盯紧宾语词性与前后单复数对称。',
    points: [
      {
        label: 'treat A as B rather than C',
        content:
          '① `A` 必须是名词或动名词 `-ing`，绝不能放动词原形（写 `treat pursuing ... and starting ...`，不能写 treat pursue）；② `A / B / C` 单复数与成分必须平行（两件事配复数 `as practical career paths rather than risky choices`）。',
      },
      {
        label: 'prompt vs foster / consider',
        content:
          '“促使某人做某事”用 `prompt sb. to do` / `motivate sb. to do`（`foster` 只接抽象名词，不接 sb. to do）；`consider` 后面只接 `doing` 不接 to do，中段直接省掉 consider 写 `prompt ambitious students to start their own businesses` 更稳。',
      },
      {
        label: 'wish vs hope（小作文祝福）',
        content:
          '`wish + 人 + 名词`（`I wish you a wonderful college life`）；后面要带动词从句必须用 `hope`（`I hope you have a great time`）。',
      },
    ],
  },
  {
    id: 'note-stand-out-value',
    category: '核心动词与句式',
    title: 'stand out for 主语归位 & value 三用法',
    dayTag: 'Day 9',
    summary: '遇上“收获/好处”类图表时防止主语逻辑错位，同时用熟词 value 撑起学术感。',
    points: [
      {
        label: 'stand out for 主语归位',
        content:
          '`A stands out for B` 要求 `A` 是拥有特质 `B` 的事物/活动本身（如 `practical labor courses`、`outdoor activities`），不能拿结果收获作主语；句 2 优先套 `stand(s) out for its/their [形容词] nature`，把“收获”留给句 3 `This enables ... to ...` 展开。',
      },
      {
        label: 'value 三种高复用写法',
        content:
          '① 尾段名词：`reflects the practical / educational / cultural value of ...`；② 中段动词：`increasingly value quality and personal experience`；③ 形容词：`valuable benefits / experience`。',
      },
    ],
  },
  {
    id: 'note-time-place-preps',
    category: '核心动词与句式',
    title: '小作文时间与地点介词 4 铁律（永久不混）',
    dayTag: 'Day 11',
    summary: '全考研小作文活动时间/地点只考这 4 个介词规则，外加 along with 不加动词和句尾 a.m. 不打双句号。',
    points: [
      {
        label: '时间介词 4 铁律',
        content:
          '① 具体几点钟用 `at`（`at 9:00 a.m.`、`at 7:00 a.m.`）；② 凡带 `to` 的区间必配 `from ... to ...`（`from 2:00 p.m. to 4:00 p.m.`、`from July 10 to 12`，绝不用 `on ... to`）；③ 具体某一天用 `on`（`on June 25`，前面有 `this / next / last` 时不加 `on`）；④ 截止时间 `before` + 先钟点后日期（`before 7:00 p.m. on June 25`）。',
      },
      {
        label: '地点介词 3 选 1',
        content:
          '室内大空间用 `in`（`in the school lecture hall`，无编号小写）；露天操场平地用 `on`（`on the school playground`）；线上直接 `online via Zoom`（不加 `in / at`）。',
      },
      {
        label: 'along with 不加动词 & a.m. 标点',
        content:
          '`It will feature [A], along with [B].` 中 `along with` 是介词短语，直接挂名词短语绝不加动词（`feature` 后也不加介词）；句尾已有 `a.m.` / `p.m.` 的点时不再多打第二个句号。',
      },
    ],
    examples: [
      'The meeting will be held `online via Zoom` `from 2:00 p.m. to 4:00 p.m.` this Sunday. It will feature group discussions on campus life, along with a brief question-and-answer session.',
      'The charity sale will be held `on the school playground` `at 9:00 a.m.` this Saturday. It will feature second-hand books and handicrafts, along with homemade snacks.',
    ],
  },
  {
    id: 'note-verb-preps-day11',
    category: '核心动词与句式',
    title: 'prevent / visit / assist / arrange 等高频动词介词边界',
    dayTag: 'Day 11',
    summary: '大小作文高频动词的及物/不及物边界与逗号防双谓语规律，考场绝不靠语感硬猜。',
    points: [
      {
        label: 'prevent + 名词 vs prevent sb. from doing',
        content:
          '直接“预防/阻止某事物”（如疾病、事故）是及物动词，绝不加 `from`：`prevent common diseases`；只有“阻止某人做某事”才加 `from`（`prevents me from traveling`）。',
      },
      {
        label: 'visit / show around / arrange / assist / apply',
        content:
          '`visit China`（及物动词直接接地点无 `to`）；带你参观铁搭 `show you around famous landmarks`；`arrange an interesting role for you`（介词用 `for`）；`assist with relevant activities`（协助活动必加 `with`）；运用知识用 `apply classroom knowledge`（`exert` 只搭压力/影响）。',
      },
      {
        label: '统一锁死 strengthen [对象] bonds & 逗号防双谓语',
        content:
          '“增进亲情/亲子/社交联系”一套通杀：`strengthen family bonds` / `strengthen parent-child bonds`（不用 `keep in touch`）；4B 习惯句逗号绝不连两个谓语，写 `I keep a regular schedule, usually going to bed around 11:00 p.m. and getting up at 7:00 a.m.`。',
      },
    ],
    examples: [
      'This enables ordinary residents to access scientific health knowledge and `prevent common diseases` more effectively in daily life.',
      'Knowing your strong interest in Chinese history and food, I would love for you to `visit China` whenever it is convenient for you. I would be delighted to `show you around` famous landmarks and share authentic local dishes with you.',
    ],
  },
  {
    id: 'note-block3-no-fragment',
    category: '核心动词与句式',
    title: '小作文积木 3 防缺谓语铁律 + “编大白话细节”策略',
    dayTag: 'Day 11',
    summary: '彻底杜绝动名词直接接 , which 导致残句，同时用最熟的大白话细节化解小作文话题千变万化的焦虑。',
    points: [
      {
        label: ', which 前必须是完整句子',
        content:
          '绝不能写 `reading ..., which helps` 或 `renting ..., which gives`（缺主句谓语！）。给个人建议统一锁死 **`First, you can [原形], which helps you ...`** + **`Second, you can [原形], which gives you a great chance to ...`**；给机构提建议用 **`First, I suggest [doing], which helps ...`**；写推荐理由用 **`First, it [动词], which helps you ...`**。',
      },
      {
        label: '高频搭配 4 个硬锚点',
        content:
          '① `suggest / recommend` 后接动词必用 `-ing`；② “了解”全考研唯一锁死 **`learn about`**（`acknowledge` 是承认/致谢）；③ 用某种语言用 **`in simple language`**（不用 `by`）；④ 执行计划铁搭 **`carry out our plan`**（`conduct` 只搭调研 `survey`），`dividing`（划分）莫拼成 `diving`（潜水）。',
      },
      {
        label: '破解“内容千变万化”：只编自己 100% 会拼的细节',
        content:
          '小作文第 2 段的亮点/建议内容是你自己编的，阅卷看的是**要点齐、格式语气对、零语法硬伤**，绝不因为生词加分。不会写 `audio guide / calligraphy / power outlets` 完全没关系，考场直接换成 100% 会拼的大白话（`search online in advance / wear comfortable shoes / paper-cutting / more quiet seats`）就能稳拿 8–8.5 分！',
      },
    ],
    examples: [
      'First, `you can read widely` in both Chinese and English, `which helps you` notice natural expressions rather than translating word for word.',
      'First, `I suggest extending` opening hours on weekends, which helps students study more efficiently.',
    ],
  },
  {
    id: 'note-plugin-a-and-tail-day12',
    category: '核心动词与句式',
    title: '插件 A / 尾段②③ / 积木 5 四大必守语法钉',
    dayTag: 'Day 12',
    summary: '大作文专项 40/40 收官与小作文第 2 组收官挖出的最后 4 颗高危语法钉，一次焊死。',
    points: [
      {
        label: '1. rely heavily on 绝不漏 on + 去掉 using 防三单',
        content:
          '`rely` 是不及物动词，插件 A 整体焊死 **`rely/relies heavily on`**；主语尽量直接用复数名词（`digital services ... rely heavily on`），比动名词开头（`using ... relies`）更省心、永不踩动名词三单坑。',
      },
      {
        label: '2. people 永远配 are + 先行词与 cater 复数对齐',
        content:
          '`people` 天生是复数，绝不写 people is，永远用 **`people are likely to`**；尾段②定语从句 **`that cater to different needs`** 谓语是复数 `cater`，前面先行词必须用复数（`more flexible work arrangements / fair promotion opportunities / more quality public services / more accessible sports facilities`）。',
      },
      {
        label: '3. suggest dividing vs plan to divide + changes in',
        content:
          '积木 5A 搭配精准区分：**`I suggest dividing ... into ...`**（建议搭档）vs **`I plan to divide ... into ...`**（自己计划）；表“某方面的变化”固定配介词 **`in`**（`changes in Chinese paper-cutting`，与大作文 `tracks changes in` 同源，不用 `about`）。',
      },
      {
        label: '4. 形容词后必接名词不接动词 + 限定词后必复数',
        content:
          '`strict supervision`（非 supervise）、`sufficient financial investment / support`（非 invest）；自检专门扫一遍 `both / many / all / several` 后面的名词词尾（`both sides`、`in many companies and classrooms`、`all our results`）。',
      },
    ],
    examples: [
      'Beyond that, digital services such as smart healthcare and online public services `rely heavily on` simple design and patient guidance. Yet such guidance `remains relatively scarce` among older adults.',
      'Overall, this pattern is understandable in modern life, yet it is essential for consumers to strike a balance between enjoying holidays and spending wisely. With proper planning, `people are likely to` gain lasting benefits and enjoy a more meaningful life in the years ahead.',
    ],
  },
  {
    id: 'note-day12-intro-rules',
    category: '核心动词与句式',
    title: '大作文首段 4 条硬规律 + 2027 十大预测主题词',
    dayTag: 'Day 12 晚',
    summary: '把头名词介词、无生命所有格、Chinese vs in China、aged 主语防坑和 10 大 2027 预测主题词收成一张考前速查卡。',
    points: [
      {
        label: '1. 首段头名词介词 2 组秒分（别惯性全写 of）',
        content:
          '配 `of`：`purposes of`、`ways of`、`the number of`、`the rate / level of`；配 `for / toward / behind`：`reasons for`、`needs for`、`channels for`、`attitudes toward`、`factors behind`（“了解”固定 `learn about`）。',
      },
      {
        label: '2. 无生命不用 \'s & Chinese vs in China',
        content:
          '有生命可用 `\'s`（`employees\' attitudes`），无生命一律用 `the [名词] of` 或名词作定语（`the sales volume of new energy vehicles in China` / `China\'s new energy vehicle sales`）；“中国品牌”用 `Chinese car brands`，“在中国的销量/情况”用 `in China`；可数人数用 `the number of + 复数`（`volume` 留给销量/快递体量）。',
      },
      {
        label: '3. the main + 复数、share 单复数 & aged 前必带人',
        content:
          '多项选项必写 `the main + 复数`（`purposes / factors / ways / reasons / needs / channels`）；饼图 1 项占 1 份用单数 `the largest share`，多选柱 3 项用复数 `lower shares`；表格 `aged ...` 是修饰语绝不能裸当主语，前面必加 `Employees / Workers / Those`（`>50 岁` 直接 `employees over 50`）；“反对率”用名词 `opposition rate`（非 `opposite`）。',
      },
      {
        label: '4. 2027 十大预测主题词唯一锁死版',
        content:
          '① `using AI learning tools`（辅助写作 `assisting with writing`，`foreign` 无 `h`）；② `the digital reading rate of Chinese adults`；③ `the sales volume of new energy vehicles in China`；④ `the main factors behind buying domestic brands`；⑤ `the main ways of relieving daily stress`；⑥ `the main reasons for choosing green travel`；⑦ `the number of online vocational education users in China`；⑧ `employees\' attitudes toward remote work across three age groups`；⑨ `the main needs for community elderly care services`；⑩ `the main channels for learning about traditional culture`。',
      },
    ],
    examples: [
      'The bar chart tracks changes in `the sales volume of new energy vehicles in China` between 2020 and 2025. The total volume `rose sharply` from 1.4 million in 2020 to 6.9 million in 2022, and reached 12.8 million in 2025.',
      'The table compares `employees\' attitudes toward remote work` `across three age groups` in a company. `Employees aged 35 and under` stand out with the highest support rate at 62.0% and the lowest `opposition rate` at only 14.0%.',
    ],
  },
  {
    id: 'note-noun-vs-al',
    category: '词性与名词压缩',
    title: '3 秒秒分「实体名词直接叠」vs「10 大抽象领域用 -al」',
    dayTag: 'Day 9–12',
    summary: '抛掉不好区分的中文“……性的”，直接按「具体实体 vs 抽象大领域」一秒判定。',
    points: [
      {
        label: '具体实体/机构/物品 → 直接用名词作定语（省 of 和 \'s）',
        content:
          '能摸到、有明确边界的具体实体直接放前面修饰（一律用单数）：`university policies`、`community elderly care services`、`classroom knowledge`、`product choices`、`job market demands`、`campus activities`、`development opportunities`。',
      },
      {
        label: '10 大抽象领域 + 泛称名词 → 一律用 -al 形容词',
        content:
          '后面接 `resources / services / value / support / skills / protection / changes` 时认准这 10 组通杀全考研：`educational resources`、`medical services`、`cultural value`、`financial support`、`vocational courses`、`professional skills`、`practical experience`、`social support`、`environmental protection`、`technological changes`。',
      },
    ],
    examples: [
      'This enables new urban residents to access `quality educational and medical resources` more effectively in cities.',
      'This question is closely linked to students\' daily lives and allows both sides to share clear views on travel convenience and `environmental protection`.',
    ],
  },
  {
    id: 'note-uncountable',
    category: '词性与名词压缩',
    title: '考研名词「加不加 -s」3 秒秒判卡（能加“三个”吗？）',
    dayTag: 'Day 6–12',
    summary: '彻底治好“不知道名词加不加 -s”的内耗！考场问自己一句话：“它前面能加「三个」吗？”',
    points: [
      {
        label: '① 不能说“三个……” → 铁打不加 -s（绝对不可数，配 remains / is）',
        content:
          '多为 `-tion / -ment / -ance / -ness` 抽象概念词，这 18 个覆盖 90% 考点：`support`、`guidance`、`supervision`、`communication`、`care`、`training`、`education`、`development`、`investment`、`funding`、`awareness`、`knowledge`、`information`、`advice`、`time`、`work`、`stress / pressure`、`convenience / access / company / transportation`。',
      },
      {
        label: '② 能说“三个……” → 泛指铁打必加 -s（同时干掉单数裸奔！）',
        content:
          '能数“三个设施 / 三个机会 / 三个措施 / 三个城市 / 三个假日”的，泛指一律直接加 `-s` 最安全：`measures`、`choices / options`、`opportunities`、`resources`、`activities`、`skills`、`needs`、`gains`、`benefits`、`issues`、`jams`、`holidays`、`venues`、`facilities`、`classrooms`、`communities`、`cities`、`brands`。',
      },
      {
        label: '③ 只需分清 2 个高频双面词（不内耗）',
        content:
          '`service`：指抽象服务质量不加 `s`（`reliable service remains`），指一项项具体服务项目加 `s`（`public / medical / digital services remain`），只要与动词单复数一致都满分；`experience`：工作/实践经验不加 `s`（`hands-on experience`），一段段具体体验加 `s`（`travel / dining experiences`）。',
      },
    ],
  },
  {
    id: 'note-ed-ing-articles',
    category: '词性与名词压缩',
    title: '-ed/-ing 区分、own 所有格与高频冠词红线',
    dayTag: 'Day 8–10',
    summary: '专治闭卷一稿里最容易悄悄扣分的冠词、所有格与分词形容词错位。',
    points: [
      {
        label: '-ed 修饰人 vs -ing 修饰物',
        content:
          '人感到放松/精神焕发：`feel relaxed / refreshed`；活动/事物本身令人放松/烦人：`relaxing nature`、`annoying issues`。',
      },
      {
        label: 'own 前必带所有格',
        content:
          '英文绝不能裸写 own business，必须写 `their own businesses` / `their own companies` / `one\'s own ...`。',
      },
      {
        label: '抽象词加形容词表“一种……”必加 a/an',
        content:
          '`a comfortable environment`、`a better innovation environment`、`an enjoyable experience`、`a healthy lifestyle`、`a competitive job market`；注意按发音判 `a/an`：`a unique feature`、`a university`。',
      },
      {
        label: "China's vs Chinese & 禁加 's",
        content:
          "人/文化/复数用 `Chinese`（`Chinese residents / enterprises`）；单数行业/经济优先用 `China's`（自带限定词不裸奔，如 `China's express industry`）；`the old / the elderly` 等「the + 形容词」绝不可加 's，改用 `older adults'`。",
      },
    ],
  },
  {
    id: 'note-rich-words',
    category: '词义边界与积累',
    title: '“丰富的”按对象分 3 词（别再乱用 various）',
    dayTag: 'Day 10',
    summary: 'various 只能接复数名词表“各种各样的”；中文“丰富的”按后面名词分为三类。',
    points: [
      {
        label: '抽象价值 / 内涵 / 经验 → rich',
        content: '`rich cultural value`、`rich hands-on experience`。',
      },
      {
        label: '具体选择 / 产品种类（复数）→ diverse / wide range of',
        content: '`diverse product choices`、`a wide range of product choices`（前面有 its 时直接 `its ... and wide range of ...`）。',
      },
      {
        label: '资金 / 政策 / 资源支持 → strong / ample',
        content: '`strong financial support`、`ample financial support`、`strong policy support`。',
      },
    ],
  },
  {
    id: 'note-group-shorthand',
    category: '词义边界与积累',
    title: '人群地点怎么省介词？+ 高频意译块积累',
    dayTag: 'Day 10',
    summary: '解决“某高校学生 / 某市居民 / 某社区老人 / 贴近居民的便利”的地道对应。',
    points: [
      {
        label: '人群地点简写对照',
        content:
          '某高校学生：`among university students`；某市居民：`among urban residents`（省 in a city，与 `rural residents` 成对；写 `among residents in a city` 也 100% 正确）；某社区老人：`among older adults in a community`（无单字前置，老实加地点）。',
      },
      {
        label: '贴近居民的便利（意译块）',
        content:
          '主语已出现 `Community elderly care services` 时，后面用 `convenient local access`（local = 家门口/本地的，access = 触达渠道）避免重复 residents；想显性提居民，留到句 3 写 `This enables local residents to ...`。',
      },
      {
        label: '亲近自然的体验',
        content:
          '介词 `of` 后绝不能直接接形容词 close；首选名词短块 `close contact with nature`（或 `close connection with nature`），也可补动名词 `experience of getting close to nature`。',
      },
    ],
  },
  {
    id: 'note-word-boundaries',
    category: '词义边界与积累',
    title: '10 组真实踩过的词义边界对照',
    dayTag: 'Day 1–10',
    summary: '平时没写过作文导致的提取偏差，按“你脑中的词 → 精准地道词”成对记最有效。',
    points: [
      {
        label: 'economic / economical vs cost-effectiveness',
        content: '`economic` 指国民经济；`economical` 指省钱；“高性价比”直接用 `high cost-effectiveness`，“环保特质”用 `eco-friendly nature`。',
      },
      {
        label: 'commute vs transportation & costs vs expenses',
        content: '`commute` 仅指日常上下班通勤，节日/通用交通用 `transportation`；`costs` 偏成本，个人/家庭节日花销用 `holiday spending / expenses`；聚会吃饭用 `dining gatherings`（非 dining party）；节日期间用 `during the Spring Festival`（实词大写）。',
      },
      {
        label: 'careful vs attentive / thoughtful',
        content: '`careful` 是小心谨慎怕出错；“贴心周到的照料”用 `attentive daily care` 或 `thoughtful daily care`。',
      },
      {
        label: 'major vs professional & intern vs internship',
        content: '`major` 作形容词指“主要的”，专业技能用 `professional skills`；`intern` 是实习生（人），实习经历是 `internships`（不重复加 experience）；兼职是 `part-time jobs`（别手滑拼成 past-time）。',
      },
      {
        label: '“养”的 4 个边界 & 散步',
        content: '喂养动物 `feed`、抚养 `raise`、养花 `gardening / tending flowers`、培养习惯 `cultivate habits`；散步用 `walking / taking a stroll`（`hang out` 是和朋友闲逛）。',
      },
    ],
  },
  {
    id: 'note-word-boundaries-2',
    category: '词义边界与积累',
    title: '高危词义边界第二弹 + 形容词顺序铁律',
    dayTag: 'Day 11',
    summary: '大作文第 2 组与小作文第 1 组一次性挖出的高危中式直译对照，全部锁死唯一主力表达。',
    points: [
      {
        label: 'ordinary / common vs normal',
        content:
          '`normal` 意为“正常的（反义词是异常）”；“普通居民”用 `ordinary residents`，“常见疾病/问题”用 `common diseases / problems`。',
      },
      {
        label: 'buy necessities vs meet needs & 价格/节假日介词',
        content:
          '`necessities` 是实物只能 `buy daily necessities`，“满足需求”用 `meet their daily needs`；价格介词永远用 `at`（`at reasonable prices`）；节假日期间用 `during holidays`；泛指城市用复数 `in cities`。',
      },
      {
        label: 'outdoor vs outdoors & situations vs scene',
        content:
          '`outdoor` 是形容词放名词前（`outdoor activities`），放句尾作副词“在户外”必加 `-s` 写 `outdoors`；`scene` 指眼睛看到的画面一幕，“真实生活场景”锁死 `in real-life situations`。',
      },
      {
        label: 'efficiently vs effectively & 词块/语序精准对照',
        content:
          '省时高效用 `efficiently`，达成效果用 `effectively`；自制食品用 `homemade snacks`（`self-made` 指白手起家）；将近 500 年用 `nearly 500 years of royal history`（`near` 表空间附近）；形容词顺序固定 `[特征/朝代] + Chinese + 名词`（`traditional Chinese / classic Chinese / ancient Chinese`）；竞争力直接用 `competitiveness`；排练用 `practice with you`。',
      },
    ],
  },
  {
    id: 'note-plugin-b-boundaries',
    category: '词义边界与积累',
    title: '插件 B 高频词性与搭配边界（Day 11 晚间沉淀）',
    dayTag: 'Day 11',
    summary: '打通 increasingly、affordable、confidence、growing、assistants、green travel 与名词作定语单数铁律。',
    points: [
      {
        label: '“愈发”锁死 increasingly & “看重”用熟词 value',
        content:
          '普通动词前绝不能直接加 `more`（不能写 `more treat`），必须用 **`increasingly`**（`increase` 去 `e` 加 `-ingly`）；动词“看重”直接用 **`value ... more`**。',
      },
      {
        label: '易混词性 5 组秒分',
        content:
          '① `affordable`（形容词“价格亲民的”）vs `cost-effectiveness`（名词）；② `confidence`（名词“自信”）vs `convince`（动词“说服”）；③ `assistants`（`-ant` 可数“助手”）vs `assistance`（`-ance` 不可数“援助”）；④ `pure`（形容词修饰名词）vs `merely`（副词）；⑤ `valuable growth opportunities`（形容词 `valuable`，不用名词 `treasure` 或 `growing chances`）。',
      },
      {
        label: '名词作定语单数 & 动词/出行边界',
        content:
          '名词放前面修饰另一名词一律用单数（`strong policy support`、`grammar mistakes`）；“日益增强的意识”锁死 **`growing health awareness`**（`enhance` 是及物动词）；参加具体活动用 **`take part in`**（`join` 只加组织/团队）；个人“绿色出行”锁死 **`green travel`**（`traffic` 指马路车流）；“……的一部分”必加 `of`（`an indispensable part of daily life`）。',
      },
    ],
    examples: [
      'Beyond that, faster mobile networks and `affordable smartphones` prompt ordinary residents to read and access news online more frequently.',
      'Consequently, urban residents `increasingly treat` `green travel` as a responsible lifestyle rather than an inconvenient choice.',
    ],
  },
  {
    id: 'note-day12-boundaries-and-retreat',
    category: '词义边界与积累',
    title: 'Day 12 易混词排雷 + 中文动词秒切降维法',
    dayTag: 'Day 12',
    summary: '一次清掉 venues/revenue、spare/space、long-term/longer 等易混词，并把“借助/过上/中小城市/冷门细节”全部降维成 100% 会拼的熟词。',
    points: [
      {
        label: '5 组高危易混词秒分',
        content:
          '① 场地 `suitable venues`（或熟词 `places`）vs `revenue`（财政收入）；② 空闲时间 `enough free time / spare time` vs `space`（太空）；③ 长期的 `long-term development` vs `longer`（更长的）；④ 老年人 `older adults` vs `elder`（辈分长者）；⑤ 智能医疗 `smart healthcare`（`medic` 是军医）、简洁设计 `simple design`（`concise` 只修饰文字）。',
      },
      {
        label: '体育/身心/中小城市地道搭配',
        content:
          '团队运动 `team sports`；体育设施作定语带 `-s` 写 **`sports facilities`**；身心健康锁死 **`physical and mental well-being`**（不造 body-mental）；“中小城市”零负担地道平替 **`smaller cities`**；“共同福祉”用 `shared well-being`。',
      },
      {
        label: '中文卡壳词 1 秒降维（考场提速神技）',
        content:
          '① 中文“借助某工具”≠ borrow/cooperate，直接降维 **`using AI tools`**（或 `making use of`）；② 中文“过上……生活”直接降维 **`enjoy / have a more meaningful life`**；③ 小作文大纲/举例遇到不会拼的冷门词（如汉字 `Chinese characters`、中秋 `the Mid-Autumn Festival`），当场果断秒切 100% 会拼的熟词（`Chinese paper-cutting` / `the Dragon Boat Festival`），不卡壳、零扣分！',
      },
    ],
  },
  {
    id: 'note-spelling-anchors',
    category: '考场操作与自检',
    title: '高危拼写防手滑记忆锚（闭卷不再丢冤枉分）',
    dayTag: 'Day 11',
    summary: '把易错长词绑定到最熟悉的单词或口诀上，彻底消除关掉拼写提示后的焦虑。',
    points: [
      {
        label: 'consumers（消费者）',
        content: '前缀是 `con-`（同 `connect / convenient / continue`），不是 `com-`：`con-sum-ers`。',
      },
      {
        label: 'necessities / necessary（必需品 / 必要的）',
        content: '口诀「1 件衬衫 1 个领子 (`c`) + 2 个袖子 (`ss`)」：`ne-ce-ssi-ties`。',
      },
      {
        label: 'relieve（缓解压力）',
        content: '和 `believe` 长得一模一样，把 `b` 换成 `r`：`believe → relieve`（永远先 `i` 后 `e`）。',
      },
      {
        label: 'donate / assist / handicrafts',
        content: '`donate`（`do-nate`，`a` 非 `o`）；`assist`（双 `s`）；`handicrafts` 合写无空格；活动亮点遇到不会拼的生词（如 `calligraphy`），考场直接换 100% 会拼的熟词（如 `paper-cutting`、`traditional painting`）。',
      },
      {
        label: 'inconvenient / exercise / broaden / library / dividing / foreign',
        content: '`in-` + `convenient` = `inconvenient`（否定前缀 `in-`，非 `un-`）；`exercise`（`ex-er-cise`）；`broaden`（`broad + en`）；`library`（`li-bra-ry`）；`dividing`（划分）莫拼成 `diving`（潜水）；`foreign` 拆记 `for + eign`（没有 `h`）。',
      },
    ],
  },
  {
    id: 'note-symmetry-and-retreat',
    category: '考场操作与自检',
    title: '句 2 左右对称压缩法 & 动态图零生词退档法',
    dayTag: 'Day 9–10',
    summary: '考场遇到卡壳结构不要硬憋长介词短语或生僻词，立刻降维保正确率。',
    points: [
      {
        label: '解决句 2 介词套娃与 and 不对称',
        content:
          '句 2 `stand(s) out for` 后尽量把 `and` 两边都压成 2–3 词「形容词 + 名词」块（如 `convenient local access and attentive daily care`、`flexible schedules and practical skill training`）；遇到带动作的中文（如激发好奇心、提升竞争力），优先留到句 3 `This enables ... to ...` 用动词展开，或用 `in + doing`（`value in sparking curiosity`）。',
      },
      {
        label: '动态图无拐点/下降退档法',
        content:
          '只有起止两年、无明显缓升拐点时，砍掉 edging up ... doubling，严禁臆造中间年份，直接用熟词 `rising sharply / jumping / climbing from X to Y`；遇下降直接把 rose 换 `declined / dropped`。',
      },
    ],
  },
  {
    id: 'note-day13-plugin-b-and-close',
    category: '核心动词与句式',
    title: '插件 B 内外分工法则 & close 形容词防加 -ing',
    dayTag: 'Day 13',
    summary: '首次零模板闭卷整篇（2016 饼图）提炼出的 4 条高频实战规则，专防中尾段重复与冠词/平行滑坡。',
    points: [
      {
        label: '插件 B 内外分工（彻底避免理由 1 和理由 2 说重）',
        content:
          '理由 1（句 2–3）解释**事物本身为什么好**（内在吸引力，如 `high accessibility and close contact with nature`）；理由 2（句 4–5）解释**外部条件为什么推着人去做**（如 `rising family disposable income and convenient public transportation`）。',
      },
      {
        label: 'close contact with nature 为什么不写 closing？',
        content:
          '这里的 `close` 是**形容词**“亲密的/近距离的”（读 `/kləʊs/`，和 `close friend` 同词），修饰名词 `contact`，整块是纯名词短语，不含动词，绝不能加 `-ing`（`closing` 变成动词“正在关闭”）。',
      },
      {
        label: 'A and B 动名词并列主语 + and 平行铁律',
        content:
          '① 单个动名词主语配三单，但 `making friends and developing independence` **两个动名词并列是复数**，谓语必用原形 `represent`；② 共用不定式 `to` 时前后同原形（`to enjoy ... and relieve`），`its` 后同为名词短语。',
      },
      {
        label: 'heavy coursework vs curriculum & 尾段冠词',
        content:
          '`curriculum` 指学校一整套“课程总纲”，学生繁重学业锁死不可数 `heavy coursework`（或 `academic study`）；抽象名词 `life` 加形容词表泛指用 `a` 不用 `the`；尾段收尾锁死 `in the years ahead` 绝不漏 `the`。',
      },
    ],
    examples: [
      'First and foremost, traveling stands out for `its high accessibility and close contact with nature`.',
      'Beyond that, `rising family disposable income and convenient public transportation` prompt students to travel.',
      '...strike a balance between `heavy coursework` and personal relaxation ... `in the years ahead`.',
    ],
  },
  {
    id: 'note-day13-followed-by-and-number-of',
    category: '核心动词与句式',
    title: '彻底终结柱图/饼图串模（followed by vs while）& the number of 排雷',
    dayTag: 'Day 13 晚',
    summary: '把“为什么 followed by 后不能接 ranks second”“by a 奇怪吗”“the number of 不能当大量”4 个最容易现场卡壳的底层逻辑一次讲透。',
    points: [
      {
        label: '1. 为什么可以用 ranks first，却不能在 followed by 后加 ranks second？',
        content:
          '没有连词时，一句话只能有 **1 个主角动词**。多选柱图前半句已有 `ranks first`，后面 **`followed by`** 是介词小挂件（本身就表示“紧随其后的是”），只能接 **`名词短语 + at 数据`**，绝不再接 `ranks second`；只有单选饼图前面用了连词 **`while`** 搭桥时，后面才接谓语 **`ranks second at Y%`**。',
      },
      {
        label: '2. 柱图 By contrast vs 饼图 Meanwhile（10 秒防串模）',
        content:
          '多选柱图（总数 > 100%）前两项高、后三项明显偏低，是高低断层反差 → 句 3 锁死 **`By contrast, ... receive noticeably lower shares`**；单选饼图（总数 = 100%）按块切蛋糕依次报完 → 句 3 锁死 **`Meanwhile, ... represents Z%, whereas other ... make up ...`**。',
      },
      {
        label: '3. followed by a quiet environment 里的 by a 完全自然！',
        content:
          '`by` 只是普通介词（如同 `written by a student`），后面接首次提及的泛指单数名词本来就必须加 **`a`**（`followed by a quiet and comfortable environment at 69.2%`），不要用特指 `the`。',
      },
      {
        label: '4. the number of（数字）vs a wide range of（大量）& 斜杠图例选一半',
        content:
          '`the number of` 意为“……的数量”（是个数字，不能被获取）；表达“大量免费资源”用 **`a wide range of free resources`** 或直接写 **`free reading resources`**（配 `access`，不写 `read resources`）。遇到斜杠并列图例（如“离家近 / 交通便利”），考场只译最利落的一半（`Convenient transportation`），不用硬译两遍（且“离家近”静态状态用 `being close to home`，不用动态 `get close to`）。',
      },
    ],
    examples: [
      'Convenient transportation `ranks first`, cited by 78.4% of respondents, `followed by a quiet and comfortable environment at 69.2%`. `By contrast`, accessing free reading resources, making friends, and attending cultural lectures `receive noticeably lower shares`, at 45.6%, 24.5%, and 18.1% respectively.',
      'This enables residents to `access free reading resources` and enjoy a quiet reading atmosphere effortlessly in daily life.',
    ],
  },
  {
    id: 'note-day14-axis1-and-grammar-nails',
    category: '核心动词与句式',
    title: '插件 B 轴①秒解「非负担非奢侈」生活题 & Day 14 高频语法钉',
    dayTag: 'Day 14',
    summary: '打通逛菜市场等日常微切口卡壳点，并锁死 2017 双折线与 #P1–P2 预测热身挖出的 5 颗高危语法钉。',
    points: [
      {
        label: '1. rather than 后面不是找“坏词”，日常新风尚秒套轴①',
        content:
          '遇到菜市场、外出吃饭、买文创、Citywalk 等既不沾“额外负担”也不沾“奢侈品”的生活微切口，直接翻出插件 B **升级轴①**：**`as a way to enjoy life rather than a basic need`**（从“基本日常需求”升级为“享受生活的方式”）。',
      },
      {
        label: '2. 比较级 healthier / 复合形容词 fast-paced / stronger',
        content:
          '辅音 + `y` 结尾双音节形容词改 `y` 为 `i` 加 `-er`：**`healthier`**（禁写 `more healthy`）；“快节奏社会”用连字符复合形容词 **`fast-paced society`**；“文化自信增强”用抽屉原词 **`stronger cultural confidence`**（禁写 `enhancing`）。',
      },
      {
        label: '3. physical 不叠 body + strike a balance 只放正向项',
        content:
          '`physical` 本身即“身体的”，绝不叠写 `physical body`——中段用 **`improve their physical health`**，尾段用 **`physical and mental well-being`**，正好顺手避重；`strike a balance between A and B` 两边只放正向事项（如 `academic study and physical and mental well-being`，不放负面词 `stress`）。',
      },
      {
        label: '4. 句 2 主语归位 + 复数不裸奔 + gain 与 enjoy 分工',
        content:
          '`the number of + 复数` 核心主语是单数且表数量，句 2 直接归位事物本身（`public museums stand out for their ...`）；并列谓语必加 `and`（`rose ..., and reached ...`）；泛指可数名词必用复数（`local food markets`、`from universities`），复数主语配 `are`（`students are likely to`）；`gain` 只搭 `benefits`，生活必补 `enjoy` + `in the years ahead`。',
      },
    ],
    examples: [
      'Consequently, young residents increasingly treat visiting `local food markets` `as a way to enjoy life rather than a basic need`.',
      'With continued support `from universities`, `students are likely to` gain lasting benefits and `enjoy a healthier and more meaningful campus life in the years ahead`.',
    ],
  },
  {
    id: 'note-day14-part-a-faq',
    category: '考场操作与自检',
    title: '小作文极简 1-4-2 按考频策略 + 3 个高频实战答疑',
    dayTag: 'Day 14',
    summary: '小作文彻底收束为按考频单类焊死（先攻 🥇 邀请活动 7 句模板与 🥈 建议/计划 First...Second...），外加 3 条一秒扫盲答疑。',
    points: [
      {
        label: '1. visit 动词零介词 vs stay in / visit to',
        content:
          '`visit` 作动词直接接国家/城市，既不加 `in` 也不加 `to`：**`when I visited the US`**（`American` 是形容词不能当国家名）；名词 `stay` 才配 `in`（`during my stay in the US`），名词 `visit` 才配 `to`（`during my visit to the US`）。',
      },
      {
        label: '2. 地理拟人特例可用 \'s（city\'s / China\'s 合法）',
        content:
          '英文里国家、城市、时间、机构属拟人地理特例，用 **`Which city\'s scenery impressed you the most`** 和 **`China\'s`** 完全合法自然；只有纯物品/抽象概念（如新能源汽车销量）才禁 `\'s`。',
      },
      {
        label: '3. 长定语秒砍名词短语 + 遇到生僻活动名 3 句保命',
        content:
          '小作文夸亮点绝不硬憋复杂定语从句，直接砍成极简名词短语（如 `our dinner at that local restaurant`），“宾至如归”锁死 **`feel at home`**（不加 `like`）；`curious about` 后用陈述语序且零缩写（`how your family felt`）；遇不熟的活动名（如 `charity sale`），永远编 3 件大白话：**时间地点 + 交流/展示环节 + 欢迎参与**。',
      },
    ],
  },
  {
    id: 'note-day14-evening-part-a',
    category: '词义边界与积累',
    title: '小作文实战高频 6 钉：on campus / sell vs sale / every day vs everyday',
    dayTag: 'Day 14 晚',
    summary: '2021 + 2013 + 2016 三篇闭卷实战连刷直接挖出的 6 颗高复用基础钉，考前看一遍零失误。',
    points: [
      {
        label: '1. 校园地点与志愿者铁搭',
        content:
          '“在校园里”固定用 **`on campus`**（或 `on our campus`，不用 `in`）；“当志愿者参与组织活动”锁死 **`join us as a volunteer to help organize the event / sale`**（`apply` 只配 `apply for + 职位` 或 `apply to be + 身份`，不说 `apply as`，也不把动词硬名词化成 `the meeting organization`）。',
      },
      {
        label: '2. 3 组高频词性秒分',
        content:
          '① **`sell`（动词卖）vs `sale`（名词义卖/销售）**：`apply for a stall to sell your items`；② **`every day`（分开写，句尾状语“每天”）vs `everyday`（合写，名词前形容词“日常的”）**：`translate a short paragraph every day`；③ **`poor areas` / `children in need`**（`poverty` 是名词不能直接修饰 `areas`，优先直接借用题干词块 `in need`）。',
      },
      {
        label: '3. 译文用词 + life 冠词 + 删改扫残词',
        content:
          '个人翻译练习用 **`your translations`** 或不可数 `your translation work`（`works` 专指文学/艺术名作）；`life` 前加形容词 `busy` 不可裸奔，须写 **`in your busy life`**（或无修饰 `in daily life`）；临场改句极易留下 `, then ,` 残词或 `welcome` 拆字成 `well come`，交卷前 30 秒逐词点读必扫清。',
      },
    ],
    examples: [
      'You are also `welcome` to `apply for a stall to sell your items` or `join us as a volunteer to help organize the sale`, which will make this event truly meaningful.',
      'First, you can translate a short paragraph `every day` and compare it with a good reference, which helps you maintain your translation skills `in your busy life`.',
    ],
  },
  {
    id: 'note-day15-four-prep-to-and-clauses',
    category: '核心动词与句式',
    title: '全考研仅 4 个介词 to 秒判法 + 禁 as...so / as..., which 与逗号粘连',
    dayTag: 'Day 15',
    summary: '终结“介词 to vs 不定式 to”焦虑，同时锁死 12/14 实战暴露的 4 条高危句法红线。',
    points: [
      {
        label: '1. 全考研只记 4 个介词 to（其余全接动词原形）',
        content:
          '① **`look forward to`**（`to your reply and meeting you`）；② **`adapt to`**（`adapt to local life`）；③ **`cater to`**（`cater to different needs`）；④ **`reply to`**（`reply to this email`）。1 秒秒判法：把 `to` 后面换成 `it` 能说通（`look forward to it`）就是介词 `to`（后接名词/`-ing`），说不通（不能说 `want to it`）就是不定式 `to`（后接原形）。',
      },
      {
        label: '2. as 与 because 的边界，以及两条禁叠铁律',
        content:
          '小作文交代背景/顺带说明理由放心直接用 **`as`**（仅 `mainly because / not ... but because` 必须用 `because`）。但牢记两条铁律：① **`as / because` 绝对不与 `so` 同句叠用**（二选一）；② **用 `, which` 衔接时句首绝对不加 `as`**，否则双从句导致全句无主句！',
      },
      {
        label: '3. 逗号粘连 + 并列别省 am / will + 宾语从句偷懒大招',
        content:
          '两个完整独立句（含祈使句）绝不能只用逗号直连，必用句号或加 `and`（`...any questions, and I would be happy...` / `Please let me know... . Thank you...`）；`I am honored to accept and am writing to...` 勿省第二个 `am`；询问“我该怎么……”直接用 **`what / how + to do`**（`Could you tell me what to prepare and how to adapt to local life faster?`）零陈述语序别扭感。',
      },
      {
        label: '4. 道歉与投诉 4 条铁打搭配',
        content:
          '① 致歉 6 词铁块：**`I deeply regret any inconvenience caused.`**（不加 `if`）；② 改期到新时间：**`reschedule our meeting to + 新时间`**；③ 投诉索赔 5 词铁块：**`I would appreciate it if`**（绝不加 `be`）；④ 修饰人用 **`who`**（`As a customer who recently bought ... from your online store`），绝不用 `when`。',
      },
    ],
    examples: [
      'Could you tell me `what to prepare in advance` and `how to adapt to local life faster`? Looking forward `to your reply and meeting you soon`.',
      'Unfortunately, my brother\'s wedding conflicts with my schedule, `which prevents me from visiting you`. `I deeply regret any inconvenience caused.`',
    ],
  },
  {
    id: 'note-day15-vocab-boundaries',
    category: '词义边界与积累',
    title: '不可数 -work/advice + routine vs repetitive + 高质感进阶表达',
    dayTag: 'Day 15',
    summary: '整理 12/14 实战中亲手打通的词义边界、高质感进阶词块与 4 处高频基础雷区。',
    points: [
      {
        label: '1. -work 家族与 advice 绝对不可数',
        content:
          '**`work / housework / homework / coursework / teamwork`** 与 **`advice`** 全都绝对不可数，永远不加 `-s`、不加 `a`；表达可数“各项工作任务/家务/建议条数”改用复数 **`tasks` / `chores` / `suggestions`**（`works` 专指文学艺术名作）。',
      },
      {
        label: '2. 高质感表达精准边界（顺直觉用好词）',
        content:
          '① “把人从枯燥重复任务中解放出来并释放生产力”：**`free themselves from repetitive tasks and unleash their productivity`**（`routine tasks` 中性指常规日常工作，`repetitive tasks` 带机械枯燥色彩）；② “XX 意识/需求”拿不准能不能直拼时，万能改 **`growing awareness of ...`** 或 **`growing demand for ...`**（`demand / needs` 介词铁打 **`for`**，不用 `of`）；③ 教授托付锁死 **`for entrusting me with giving a talk`**；二次举例换 **`including`** 避开 `such as` 重复。',
      },
      {
        label: '3. 4 个 1 秒救回的易混词坑',
        content:
          '① **`late`**（副词“晚”：`get up late`）vs **`lately`**（副词“最近”）；② **`adapt to / fit into local life`**（裸 `fit` 指尺寸合身）；③ **`Based on`**（基于/考虑到）vs `Depending on`（取决于）；④ **`the latest robots`**（最高级前铁打配 `the` 禁 `a`）与 **`an extra / expensive / electronic`**（元音音素开头铁打用 `an`）。',
      },
    ],
    examples: [
      'This enables office workers to `unleash their productivity` and `free themselves from repetitive tasks`.',
      'Thank you for `entrusting me with giving a talk` on Chinese culture; I will focus on traditional handicrafts, `including` paper-cutting and tea art.',
    ],
  },
]

export const EXAM_SELF_CHECK: StudyNoteItem = {
  id: 'note-self-check',
  category: '考场操作与自检',
  title: '交卷前 2 分钟 4 步自检',
  dayTag: 'Day 15 升级',
  summary: '逐项核对主谓与冠词、逗号粘连与连词、动词铁搭和倒序拼写。',
  points: [
    {
      label: '1. 主谓与冠词（高频第一救分口）',
      content:
        '扫复数主语配 `are`（`students/residents/workers are`）、元音开头配 `an`（`an extra/expensive/electronic`）、最高级配 `the`（`the latest`）、`the + 名词 + of` 与单数可数不裸奔。',
    },
    {
      label: '2. 逗号粘连与连词禁叠',
      content:
        '检查两完整句间是否漏了句号或 `and`；严禁 `as/because` 与 `so` 或 `, which` 同句撞车；过去年份数据句用过去时并逐个核对 `%`。',
    },
    {
      label: '3. 动词铁搭与 4 个介词 to',
      content:
        '查 `recommend + 名词`（不接 `sb. to do`）、`appreciate it if`（不加 `be`）、`from + doing`、`reschedule to`，以及 4 个介词 `to`（`look forward to / adapt to / cater to / reply to`）。',
    },
    {
      label: '4. 倒序查拼写与漏词',
      content:
        '从最后一个词往前逐词扫字母与小词（`likely` 勿漏 `-ly`、`volunteer` 勿漏 `t`、`worry` 勿拼 `warry`、`this email` 勿加 `-s`、`tell you / at 9:00 / are asleep`）。',
    },
  ],
}
