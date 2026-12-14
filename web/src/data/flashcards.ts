import { PART_A_DRILL_CARDS, PART_B_DRILL_CARDS, RECITE_GROUP_LABELS } from '@/data/drill-flashcards'
import type { FlashcardDeckId, FlashcardItem } from '@/types/content'

export { RECITE_GROUP_LABELS }

export const CORE_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc-bi-01',
    deck: 'templates',
    subGroup: 'b-intro',
    title: '多选柱图 · 首段主句与第 1 名',
    promptZh: '柱状图展示了某社区老年人主要日常休闲活动调查结果；看电视排第 1，被 90.8% 的受访者选择。',
    template:
      'The bar chart {{illustrates}} the results of a survey on {{the main}} daily leisure activities among older adults in a community. Watching TV {{ranks first}}, {{chosen by}} 90.8% {{of respondents}}.',
    hint: '注意 the main 特指加 the，多选绝不用 account for，百分比接人加 of',
    sourceCardId: 'B-I-01',
  },
  {
    id: 'fc-bi-02',
    deck: 'templates',
    subGroup: 'b-intro',
    title: '多选柱图 · 紧随其后与低占比对比',
    promptZh: '紧随其后的是散步占 68.3%；相比之下，养花、阅读和下棋占比明显更低，分别为 34.7%、31.8% 和 18.4%。',
    template:
      '..., {{followed by}} walking {{at}} 68.3%. {{By contrast}}, gardening, reading, and playing chess {{receive noticeably lower shares}}, at 34.7%, 31.8%, and 18.4% {{respectively}}.',
    hint: 'followed by 后只接名词短语 + at，不可再加谓语动词',
    sourceCardId: 'B-I-01',
  },
  {
    id: 'fc-bi-03',
    deck: 'templates',
    subGroup: 'b-intro',
    title: '单选饼图 · 细分占比与超半数表达',
    promptZh: '饼图细分了大学生手机阅读的目的；获取知识占绝大多数（59.5%），而消磨时间排第 2（21.3%）。',
    template:
      'The pie chart {{breaks down}} the {{purposes}} of smartphone reading among university students. {{Acquiring knowledge}} {{constitutes the majority}} at 59.5%, {{while}} {{passing the time}} ranks second at 21.3%.',
    hint: 'purposes 用复数；大于 50% 才用 constitutes the majority',
    sourceCardId: 'B-I-02',
  },
  {
    id: 'fc-bi-04',
    deck: 'templates',
    subGroup: 'b-intro',
    title: '单选饼图 · 不足半数第 1 名与「其他」兜底',
    promptZh: '特色占最大份额（36.3%）；与此同时，获取信息占 17.0%，而其他目的仅占总数的 2.2%。',
    template:
      'Unique features {{account for the largest share}} at 36.3%. {{Meanwhile}}, accessing information {{represents}} 17.0%, {{whereas}} {{other purposes}} {{make up merely}} 2.2% of the total.',
    hint: '饼图「其他」固定写 other + 复数主题词，配复数动词 make up；whereas 别漏 as',
    sourceCardId: 'B-I-02',
  },
  {
    id: 'fc-bi-05',
    deck: 'templates',
    subGroup: 'b-intro',
    title: '动态趋势 · 总起句与区间介词',
    promptZh: '柱状图跟踪了 2018 至 2020 年中国快递业务量的变化，总业务量从 510 亿稳步上升到 640 亿，并在 2020 年达到 830 亿。',
    template:
      "The bar chart {{tracks changes in}} China's {{express delivery volume}} {{between}} 2018 {{and}} 2020. The total volume {{rose steadily from}} 51 billion {{in}} 2018 {{to}} 64 billion in 2019, and {{reached}} 83 billion in 2020.",
    hint: 'between...and 不混拼 to；volume 不与 the number of 叠用；过去年份切过去时',
    sourceCardId: 'B-I-03',
  },
  {
    id: 'fc-bi-06',
    deck: 'templates',
    subGroup: 'b-intro',
    title: '动态趋势 · 更陡峭增速与农村翻倍',
    promptZh: '与此同时，农村地区的业务量经历了更急剧的上升，在 2019 年微升至 150 亿，随后在 2020 年翻倍至 300 亿。',
    template:
      '{{Meanwhile}}, the volume {{in rural areas}} {{experienced an even sharper rise}}, {{edging up}} from 12 billion to 15 billion in 2019 and then {{doubling to}} 30 billion in 2020.',
    hint: '泛指地区不加 the 用复数 in rural areas；experienced 别多敲字母 r',
    sourceCardId: 'B-I-03',
  },
  {
    id: 'fc-bi-07',
    deck: 'templates',
    subGroup: 'b-intro',
    title: '十年折线 · 加速与近乎三倍',
    promptZh: '该比率从 2012 年的 8.80% 缓慢上升至 2016 年的 11.58%，而在随后五年攀升更快，总体近乎翻三倍，到 2021 年达到 25.40%。',
    template:
      'The {{rate}} {{rose gradually}} from 8.80% {{in}} 2012 to 11.58% in 2016, while it climbed much faster in the following five years, {{nearly tripling overall to reach}} 25.40% {{by}} 2021.',
    hint: 'rate 非 rare，gradually 双 l，by 2021 中间留空格',
    sourceCardId: 'B-I-03',
  },
  {
    id: 'fc-bi-08',
    deck: 'templates',
    subGroup: 'b-intro',
    title: '二维表格 · 最大反差与年龄 5 件套',
    promptZh: '表格对比了一家公司不同年龄段员工的工作满意度；50 岁以上员工以 40.0% 最高满意度脱颖而出，而 40 岁及以下人群中半数仍不确定（50.0%）。',
    template:
      'The table {{compares}} employee job satisfaction {{across}} three age groups in a company. {{Employees over 50}} {{stand out with}} the highest satisfaction rate at 40.0%. {{In sharp contrast}}, {{workers aged 41 to 50}} report zero satisfaction, while half of {{those aged 40 and under}} remain uncertain at 50.0%.',
    hint: 'aged 作后置定语不加 who；年龄 5 件套：over 50 / under 40 / aged 40 and under / aged 50 and over / aged 41 to 50；employees 莫漏 y',
    sourceCardId: 'B-I-04',
  },
  {
    id: 'fc-bm-01',
    deck: 'templates',
    subGroup: 'b-body',
    title: '中段底座 · 句 1（固定总起）',
    promptZh: '这一显著的偏好（或趋势）主要源于两个关键因素。',
    template:
      'This {{notable preference / trend}} {{primarily stems from}} two key factors.',
    hint: '静态偏好用 preference，动态增长换 1 词用 trend',
    sourceCardId: 'B-M-00',
  },
  {
    id: 'fc-bm-02',
    deck: 'templates',
    subGroup: 'b-body',
    title: '中段底座 · 句 2–3（第一因：高便利低门槛 + 赋能动作）',
    promptZh: '首先，[A] 因其高便利性和低入门门槛而脱颖而出。这使得受众能够在日常生活中轻松（或更有效地）完成核心动作。',
    template:
      '{{First and foremost}}, [A] {{stand(s) out for}} its/their {{high accessibility and low entry barrier}}. This {{enables}} [人群] {{to}} [动作] {{effortlessly / more effectively}} in their daily routines.',
    hint: 'foremost 含 e；休闲便利题用 effortlessly，考研/就业/城镇化等努力类换 more effectively',
    sourceCardId: 'B-M-00',
  },
  {
    id: 'fc-bm-03',
    deck: 'templates',
    subGroup: 'b-body',
    title: '中段底座 · 插件 A 句 4–5（对比受限型）',
    promptZh: '除此之外，诸如养花、阅读和下棋等更积极的选择高度依赖合适场地与陪伴；然而此类社区设施与有组织的活动在许多社区仍相对稀缺。',
    template:
      '{{Beyond that}}, more active choices {{such as}} gardening, reading, and playing chess {{rely heavily on}} suitable venues and {{company}}. {{Yet}} such {{community facilities}} and organized programs {{remain relatively scarce}} in many neighborhoods.',
    hint: 'such as 不加单边逗号；company 不可数；community facilities 不裸奔加 \'s',
    sourceCardId: 'B-M-00',
  },
  {
    id: 'fc-bm-04',
    deck: 'templates',
    subGroup: 'b-body',
    title: '中段底座 · 插件 B 句 4–5（双正向驱动型）',
    promptZh: '除此之外，繁重学业与竞争激烈的就业市场促使学生专注于实用学习；因此他们愈发将手机视为高效学习工具而非纯粹娱乐设备。',
    template:
      '{{Beyond that}}, {{demanding coursework}} and {{a competitive job market}} {{prompt}} students {{to focus on}} practical learning. {{Consequently}}, they {{increasingly}} {{treat}} smartphones {{as}} efficient learning tools {{rather than}} pure entertainment devices.',
    hint: 'prompt sb. to do 绝不接 doing 或错用 foster；treat A as B 前后数一致',
    sourceCardId: 'B-M-00',
  },
  {
    id: 'fc-bm-05',
    deck: 'templates',
    subGroup: 'b-body',
    title: '中段底座 · 句 6（固定收束）',
    promptZh: '综上所述，这些因素在很大程度上塑造了该群体的选择/生活方式。',
    template:
      '{{Taken together}}, these factors {{largely shape}} [人群]\'s [choices / lifestyle].',
    hint: 'together 无 n；the old 不可加 \'s，要用 older adults\'',
    sourceCardId: 'B-M-00',
  },
  {
    id: 'fc-bm-06',
    deck: 'templates',
    subGroup: 'b-body',
    title: '尾段 · ① 正向趋势款（2022 标杆）',
    promptZh: '总体而言，这一上升趋势令人鼓舞并反映了数字便利性与更强劲的国内消费；在地方政府和快递企业的持续支持下，中国快递业有望在未来数年带来持久益处。',
    template:
      "Overall, this {{upward trend}} is {{encouraging}} and reflects {{digital convenience}} and {{stronger domestic consumption}}. {{With continued support from}} {{local governments}} and express enterprises, {{China's express industry}} is likely to {{bring lasting benefits in the years ahead}}.",
    hint: 'upward 非 upwrad；stronger 非 stranger；local governments 不漏 n；单数行业用 China\'s express industry 防裸奔',
    sourceCardId: 'B-C-01',
  },
  {
    id: 'fc-bm-07',
    deck: 'templates',
    subGroup: 'b-body',
    title: '尾段 · ② 机构改善款（解绑 3 选 1 目标槽 · 2025/2018/2014/2012）',
    promptZh: '总体而言，这种模式在现代生活中可以理解，但必须在 A 与 B 之间取得平衡；为支持群体的身心健康/长远发展/日益增长的期待，责任方可提供满足不同需求的便利选择或更好服务。',
    template:
      "Overall, this pattern is {{understandable}} in modern life, yet it is essential to {{strike a balance between}} {{passive rest and active social engagement}}. To support older adults' {{physical and mental well-being}}, communities and {{local governments}} could provide more accessible options {{that cater to different needs}}.",
    hint: '非健康题把目标槽换 long-term development（2014）或 growing expectations（2018）+ better services；cater to 绝不漏 to',
    sourceCardId: 'B-C-01',
  },
  {
    id: 'fc-bm-10',
    deck: 'templates',
    subGroup: 'b-body',
    title: '尾段 · ③ 个人平衡款（专治 2019 毕业去向 / 2013 兼职 / 2016 旅游 / 2015 春节）',
    promptZh: '总体而言，这一趋势在现代生活中可以理解，但毕业生必须在学术知识与实用技能之间取得平衡；在高校与社会的持续支持下，毕业生有望在未来数年获得持久益处并实现更好发展。',
    template:
      'Overall, this trend is {{understandable}} in modern life, yet {{it is essential for}} graduates to {{strike a balance between}} academic knowledge and practical skills. {{With continued support from}} universities and society, graduates {{are likely to gain lasting benefits}} and {{achieve better development}} in the years ahead.',
    hint: '主语是人（graduates/students）必须用 gain lasting benefits（事物才用 bring）；2013/2015/2016 可换 With proper planning',
    sourceCardId: 'B-C-01',
  },
  {
    id: 'fc-bm-08',
    deck: 'templates',
    subGroup: 'b-body',
    title: '中段句 2 · 并列因果理顺与冠词分辨（2018 标杆）',
    promptZh: '首先，独特特色、优质服务和舒适环境因它们所营造的愉快就餐体验而脱颖而出。',
    template:
      'First and foremost, {{unique features}}, {{quality service}}, and {{a comfortable environment}} {{stand out for}} {{the enjoyable dining experience they create}}.',
    hint: '复数和不可数不加 a；形容词+抽象词（a comfortable environment）必加 a；stand out for 莫漏 out；用 the ... they create 理顺因果',
    sourceCardId: 'B-M-00',
  },
  {
    id: 'fc-bm-09',
    deck: 'templates',
    subGroup: 'b-body',
    title: '中段万能光环 · [形容词] nature 与尾段 value（2024 标杆）',
    promptZh: '首先，劳动实践课因其实操本质脱颖而出，使学生轻松应用课堂知识、培养动手技能；总体而言，这反映了劳动课的实用价值。',
    template:
      'First and foremost, practical labor courses {{stand out for}} their {{hands-on nature}}. This enables students to {{apply}} {{classroom knowledge}} and {{build}} practical skills effortlessly. Overall, {{this positive pattern}} reflects the {{practical value}} of labor courses.',
    hint: '收获类题 stand out for 主语必为事物本身；[形容词]+nature 通杀（practical/convenient/relaxing/interactive/flexible nature）；2 词名词压缩省去定语从句',
    sourceCardId: 'B-M-00',
  },
  {
    id: 'fc-pa-01',
    deck: 'templates',
    subGroup: 'a-shell',
    title: '小作文 · 通用开头与邀约结尾（2025）',
    promptZh: '希望你一切都好。我们正在准备一部改编自中国古典名著的短剧，我写信介绍短剧并诚邀你参与。如果你愿意加入或有疑问，请在周五前回复邮件。',
    template:
      '{{I hope this email finds you well}}. We are preparing a short play {{adapted from}} a classic Chinese novel, and I {{am writing to introduce it and warmly invite you}} to take part. Please {{reply to this email}} before Friday if you would like to join us or have any questions.',
    hint: '写信目的用 am writing to；回复邮件用 reply to。',
    sourceCardId: 'A-F-01',
    sourceCardIds: ['A-F-01', 'A-T-01'],
  },
  {
    id: 'fc-pa-02',
    deck: 'templates',
    subGroup: 'a-shell',
    title: '小作文 · Notice 招募与规范时间（2015）',
    promptZh: '为了帮助学生提前适应大学生活，夏令营将包含简短讲座、校园参观和晚间篝火。任何有意向的人都可以在 6 月 25 日晚 7 点前发送简短自我介绍报名。落款为学生会。',
    template:
      'To help students {{adapt to}} university life in advance, the camp will include some small public lectures, campus tours, and an evening bonfire party. Anyone interested can {{sign up by sending}} a brief introduction to volunteer@abc.com {{before 7:00 p.m. on June 25}}.\n\n{{The Student Union}}',
    hint: '报名方式用 by doing，截止时间先钟点后日期，公告用学生会落款。',
    sourceCardId: 'A-F-05',
  },
  {
    id: 'fc-pa-03',
    deck: 'templates',
    subGroup: 'a-shell',
    title: '小作文 · 普适推荐开篇与扩容建议尾（2023/2020/2016）',
    promptZh: '基于你的兴趣，我写信强烈推荐机器人展并与你分享理由。希望我的建议能帮你做出好选择。有问题欢迎随时回信，我随时乐意分享更多细节。',
    template:
      '{{Based on your interests}}, I am writing to {{strongly recommend}} the robot show and share my reasons with you. I hope my {{advice helps you}} make a good choice. Please feel free to {{write back if you have any questions}}, and I would be happy to {{share more details anytime}}.',
    hint: 'recommend 直接接对象不接 sb. to do；advice 不可数配 helps；尾句两句间勿漏 and 防逗号粘连。',
    sourceCardId: 'A-F-02',
    sourceCardIds: ['A-F-02', 'A-T-01'],
  },
  {
    id: 'fc-pa-05',
    deck: 'templates',
    subGroup: 'a-shell',
    title: '小作文 · 调研计划与同伴征询（2024）',
    promptZh: '我建议把我们的调研分为三个清晰的步骤。最后可以把全部结果整理成简明报告，并提出实用的保护措施。请告诉我你对计划的看法，以及是否需要修改。期待你的回复。',
    template:
      'I {{suggest dividing}} our survey into three clear steps. Finally, we can {{compile all our results}} into a concise report and propose practical protection measures. Please let me know {{what you think of this plan}} and {{whether we should make any changes}}. Looking forward to your reply.',
    hint: 'suggest 后接 -ing，征询看法的两个从句用陈述语序。',
    sourceCardId: 'A-F-03',
  },
  {
    id: 'fc-pa-08',
    deck: 'templates',
    subGroup: 'a-shell',
    title: '小作文 · 投诉维权与锁死结尾（2012）',
    promptZh: '我最近在贵网店购买了电子词典，写信投诉设备上的几个问题并寻求妥善解决。如能尽快安排换货或全额退款，我将不胜感激。感谢您对此事的及时关注，期待回复。',
    template:
      'As a customer who recently purchased an electronic dictionary from your online store, I am writing to {{complain about}} a few annoying issues with my device and {{seek a proper solution}}. I {{would appreciate it if}} you could arrange a replacement or a full refund as soon as possible. Thank you for your {{prompt attention to this matter}}, and I look forward to your reply.',
    hint: 'complain 后用 about，郑重请求时保留 appreciate it if 中的 it。',
    sourceCardId: 'A-F-05',
  },
  {
    id: 'fc-pa-12',
    deck: 'templates',
    subGroup: 'a-shell',
    title: '小作文 · 接受教授邀请与正式结尾（2017）',
    promptZh: '感谢您邀请我向留学生作中国文化讲座。我荣幸接受，并写信概述演讲供您审阅。感谢您的指导，如您能就大纲是否需要调整给予反馈，我将不胜感激。',
    template:
      'Thank you very much for your kind invitation to give a talk on Chinese culture to the international students. I {{am honored to accept}} and am writing to {{outline my presentation for your review}}. Thank you for your guidance. I would appreciate {{your feedback on whether}} this outline {{needs any adjustment}}.',
    hint: '反馈用 feedback on，单数 outline 搭配 needs。',
    sourceCardId: 'A-F-03',
    sourceCardIds: ['A-F-03', 'A-T-01'],
  },
]

const HIGH_RISK_SPELLING_WORDS: Array<{
  word: string
  promptZh: string
  hint: string
}> = [
  { word: 'purposes', promptZh: '饼图高频词「目的」（复数）', hint: 'p-u-r-p-o-s-e-s，注意 u 和 r 别敲反' },
  { word: 'restaurant', promptZh: '2018 真题高频词「餐厅」', hint: 'res-tau-rant（不是 restuarnt）' },
  { word: 'foremost', promptZh: '中段固定连接词「首先/最重要的」', hint: 'f-o-r-e-m-o-s-t，中间不要漏掉 e' },
  { word: 'energetic', promptZh: '精力充沛的（形容词）', hint: '词根 energy → e-n-e-r-g-e-t-i-c' },
  { word: 'experienced', promptZh: '经历了（过去式）', hint: 'ex-pe-ri-enced，不要多敲 r' },
  { word: 'gradually', promptZh: '折线图副词「逐渐地」', hint: 'g-r-a-d-u-a-l-l-y，中间 u-a-l 双 l' },
  { word: 'activities', promptZh: '高频名词「活动」（复数）', hint: 'ac-ti-vi-ties，注意中间 -ti-vi- 音节不漏字' },
  { word: 'necessities', promptZh: '生活必需品（daily ~）', hint: 'ne-ce-ssi-ties（1 个 c + 2 个 s）' },
  { word: 'scenery', promptZh: '风景/景色（不可数）', hint: 's-c-e-n-e-r-y，开头 sc 不可少 c' },
  { word: 'customer', promptZh: '顾客/消费者', hint: 'c-u-s-t-o-m-e-r（前面是 u 后面是 o）' },
  { word: 'whereas', promptZh: '对比连词「然而/反之」', hint: 'where + as 连写，别漏成 where' },
  { word: 'increasingly', promptZh: '副词「越来越/愈发」', hint: 'increase 去 e 加 -ingly → increasingly' },
  { word: 'enriches', promptZh: '使丰富（三单动词）', hint: '以 -ch 结尾变三单加 -es（enriches）' },
  { word: 'lifestyle', promptZh: '生活方式（合写）', hint: '合写为一词 lifestyle，不拆开' },
  { word: 'unfortunately', promptZh: '遗憾的是（道歉信高频）', hint: 'un-for-tu-nate-ly（单 n）' },
  { word: 'recommend', promptZh: '推荐（动词）', hint: 're-com-mend（1 个 c + 2 个 m）' },
  { word: 'survey', promptZh: '调查（高频名词）', hint: 's-u-r-v-e-y（别敲成 suevey）' },
  { word: 'separately', promptZh: '分别地/各自地', hint: 'sep-a-rate-ly（中间是 a 不是 e）' },
  { word: 'governments', promptZh: '地方政府（复数）', hint: '词根 govern + ments，莫漏不发音的 n' },
  { word: 'employees', promptZh: '员工/雇员（复数）', hint: 'employ + ee + s，莫漏 y' },
  { word: 'upward', promptZh: '向上的/上升的（~ trend）', hint: 'up + ward，别手滑倒置为 upwrad' },
  { word: 'stronger', promptZh: '更强劲的（~ domestic consumption）', hint: 'strong + er，别敲成 a 变成 stranger（陌生人）' },
  { word: 'socializing', promptZh: '社交（动名词）', hint: '动词 socialize 去 e 加 -ing（social 是形容词不能直接加 -ing）' },
  { word: 'multicultural', promptZh: '多元文化的（美食节高频词）', hint: 'multi + cultural 连写（a lively ~ party）' },
  { word: 'relevant', promptZh: '相关的（学习相关知识 ~ knowledge）', hint: 're-le-vant，中间是 e 不是 a' },
  { word: 'knowledge', promptZh: '知识（不可数名词）', hint: 'know + ledge，莫漏中间的 l' },
  { word: 'noticeably', promptZh: '明显地（多选柱图高频副词）', hint: 'noticeable 去 e 加 -ly（不是 noticeablely）' },
  { word: 'billion', promptZh: '十亿（动态图高频单位）', hint: 'bi-lli-on，双 l 莫敲成 biliion' },
  { word: 'practical', promptZh: '实用的/实践的（高频形容词）', hint: 'prac-ti-cal，莫手滑倒置为 parctical' },
  { word: 'reflects', promptZh: '反映（尾段高频三单动词）', hint: 're-flects，莫漏中间的 f' },
  { word: 'business', promptZh: '商业/企业（创业高频词）', hint: 'busy 变 y 为 i + ness（单 s + 尾 ss，别拼成 bussiness）' },
  { word: 'sharper', promptZh: '更急剧的（动态图高频比较级）', hint: 'sharp + er（别倒置成 shraper）' },
  { word: 'improve', promptZh: '提升/改善（中段句 3 高频动词）', hint: 'im-prove，莫漏 r（别敲成 impove）' },
  { word: 'ambitious', promptZh: '有抱负的（创业/升学高频形容词）', hint: 'am-bi-tious，莫漏 it（别敲成 ambious）' },
  { word: 'vocational', promptZh: '职业的（在线职业课程 ~ courses）', hint: 'vocation + al（形容词修饰课程）' },
  { word: 'guidance', promptZh: '指导（不可数名词）', hint: 'guide 去 e + ance（g-u-i-d-a-n-c-e）' },
  { word: 'part-time', promptZh: '兼职的（~ jobs）', hint: 'part（部分）+ time，别手滑拼成 past-time' },
  { word: 'consumers', promptZh: '消费者（复数高频词）', hint: '前缀 con- 不是 com-（con-sum-ers）' },
  { word: 'relieve', promptZh: '缓解（~ daily stress）', hint: '联想 believe 把 b 换 r → relieve（先 i 后 e）' },
  { word: 'outdoors', promptZh: '在户外（句尾副词）', hint: '作句尾副词必加 -s（outdoor 只能放名词前作形容词）' },
  { word: 'competitiveness', promptZh: '竞争力（名词）', hint: 'competitive + ness（不直译 competitive power）' },
  { word: 'donate', promptZh: '捐赠（义卖高频动词）', hint: 'do-nate（中间是 a 不是 o）' },
  { word: 'assist', promptZh: '协助（~ with relevant activities）', hint: 'as-sist（双 s，接活动必配 with）' },
  { word: 'exercise', promptZh: '锻炼（regular ~）', hint: 'ex-er-cise（前面 er，结尾 se，不是 excerice）' },
  { word: 'inconvenient', promptZh: '不便的（an ~ choice）', hint: 'in- + convenient（否定前缀 in-，同 inconvenience）' },
  { word: 'broaden', promptZh: '拓宽（~ your horizons）', hint: 'broad（宽广）+ en → broaden（莫漏 a）' },
  { word: 'library', promptZh: '图书馆', hint: 'li-bra-ry（第一音节是 i 不是 a）' },
  { word: 'dividing', promptZh: '划分（~ our survey into）', hint: 'divide 去 e 加 -ing → dividing（莫敲成 diving 潜水）' },
  { word: 'confidence', promptZh: '自信/信心（cultural ~）', hint: '名词 confidence（convince 是动词“说服”）' },
  { word: 'affordable', promptZh: '价格亲民的（~ smartphones）', hint: 'afford + able → affordable（形容词修饰名词）' },
  { word: 'venues', promptZh: '场地/场馆（suitable ~）', hint: 'v-e-n-u-e-s（莫与财政收入 revenue 混淆，考场可用 places 平替）' },
  { word: 'environmental', promptZh: '环境保护的（~ protection）', hint: 'environment + al → environmental（莫漏中间的 n）' },
  { word: 'supervision', promptZh: '监管/监督（strict ~）', hint: 'super + vision → supervision（名词，supervise 是动词）' },
]

const spellingCards: FlashcardItem[] = HIGH_RISK_SPELLING_WORDS.map((item, index) => ({
  id: `fc-sp-${String(index + 1).padStart(2, '0')}`,
  deck: 'spelling',
  title: '高危手滑词',
  promptZh: item.promptZh,
  template: `{{${item.word}}}`,
  hint: item.hint,
  isSpelling: true,
}))

export const SPECIALTY_FLASHCARDS = [...PART_B_DRILL_CARDS, ...PART_A_DRILL_CARDS]
export const ALL_FLASHCARDS = [...CORE_FLASHCARDS, ...SPECIALTY_FLASHCARDS, ...spellingCards]

export const DECK_LABELS: Record<FlashcardDeckId, string> = {
  'drills-partB': '大作文 40 题专项',
  'drills-partA': '小作文 30 题专项',
  templates: '核心模板骨架',
  spelling: '高危手滑词盲打',
}

export function getFlashcardsByHandbookCard(cards: FlashcardItem[], cardId: string): FlashcardItem[] {
  return cards.filter((card) => card.sourceCardId === cardId || card.sourceCardIds?.includes(cardId))
}
