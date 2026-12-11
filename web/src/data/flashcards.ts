import type { FlashcardItem, GrammarErrorItem } from '@/types/content'

export const CORE_FLASHCARDS: FlashcardItem[] = [
  // ===== Part B 首段骨架 =====
  {
    id: 'fc-bi-01',
    deck: 'partB-intro',
    title: '多选柱图 · 首段主句与第 1 名',
    promptZh: '柱状图展示了某社区老年人主要日常休闲活动调查结果；看电视排第 1，被 90.8% 的受访者选择。',
    template:
      'The bar chart {{illustrates}} the results of a survey on {{the main}} daily leisure activities among older adults in a community. Watching TV {{ranks first}}, {{chosen by}} 90.8% {{of respondents}}.',
    hint: '注意 the main 特指加 the，多选绝不用 account for，百分比接人加 of',
    sourceCardId: 'B-I-01',
  },
  {
    id: 'fc-bi-02',
    deck: 'partB-intro',
    title: '多选柱图 · 紧随其后与低占比对比',
    promptZh: '紧随其后的是散步占 68.3%；相比之下，养花、阅读和下棋占比明显更低，分别为 34.7%、31.8% 和 18.4%。',
    template:
      '..., {{followed by}} walking {{at}} 68.3%. {{By contrast}}, gardening, reading, and playing chess {{receive noticeably lower shares}}, at 34.7%, 31.8%, and 18.4% {{respectively}}.',
    hint: 'followed by 后只接名词短语 + at，不可再加谓语动词',
    sourceCardId: 'B-I-01',
  },
  {
    id: 'fc-bi-03',
    deck: 'partB-intro',
    title: '单选饼图 · 细分占比与超半数表达',
    promptZh: '饼图细分了大学生手机阅读的目的；获取知识占绝大多数（59.5%），而消磨时间排第 2（21.3%）。',
    template:
      'The pie chart {{breaks down}} the {{purposes}} of smartphone reading among university students. {{Acquiring knowledge}} {{constitutes the majority}} at 59.5%, {{while}} {{passing the time}} ranks second at 21.3%.',
    hint: 'purposes 用复数；大于 50% 才用 constitutes the majority',
    sourceCardId: 'B-I-02',
  },
  {
    id: 'fc-bi-04',
    deck: 'partB-intro',
    title: '单选饼图 · 不足半数第 1 名与「其他」兜底',
    promptZh: '特色占最大份额（36.3%）；与此同时，获取信息占 17.0%，而其他目的仅占总数的 2.2%。',
    template:
      'Unique features {{account for the largest share}} at 36.3%. {{Meanwhile}}, accessing information {{represents}} 17.0%, {{whereas}} {{other purposes}} {{make up merely}} 2.2% of the total.',
    hint: '饼图「其他」固定写 other + 复数主题词，配复数动词 make up；whereas 别漏 as',
    sourceCardId: 'B-I-02',
  },
  {
    id: 'fc-bi-05',
    deck: 'partB-intro',
    title: '动态趋势 · 总起句与区间介词',
    promptZh: '柱状图跟踪了 2018 至 2020 年中国快递业务量的变化，总业务量从 510 亿稳步上升到 640 亿，并在 2020 年达到 830 亿。',
    template:
      "The bar chart {{tracks changes in}} China's {{express delivery volume}} {{between}} 2018 {{and}} 2020. The total volume {{rose steadily from}} 51 billion {{in}} 2018 {{to}} 64 billion in 2019, and {{reached}} 83 billion in 2020.",
    hint: 'between...and 不混拼 to；volume 不与 the number of 叠用；过去年份切过去时',
    sourceCardId: 'B-I-03',
  },
  {
    id: 'fc-bi-06',
    deck: 'partB-intro',
    title: '动态趋势 · 更陡峭增速与农村翻倍',
    promptZh: '与此同时，农村地区的业务量经历了更急剧的上升，在 2019 年微升至 150 亿，随后在 2020 年翻倍至 300 亿。',
    template:
      '{{Meanwhile}}, the volume {{in rural areas}} {{experienced an even sharper rise}}, {{edging up}} from 12 billion to 15 billion in 2019 and then {{doubling to}} 30 billion in 2020.',
    hint: '泛指地区不加 the 用复数 in rural areas；experienced 别多敲字母 r',
    sourceCardId: 'B-I-03',
  },
  {
    id: 'fc-bi-07',
    deck: 'partB-intro',
    title: '十年折线 · 加速与近乎三倍',
    promptZh: '该比率从 2012 年的 8.80% 缓慢上升至 2016 年的 11.58%，而在随后五年攀升更快，总体近乎翻三倍，到 2021 年达到 25.40%。',
    template:
      'The {{rate}} {{rose gradually}} from 8.80% {{in}} 2012 to 11.58% in 2016, while it climbed much faster in the following five years, {{nearly tripling overall to reach}} 25.40% {{by}} 2021.',
    hint: 'rate 非 rare，gradually 双 l，by 2021 中间留空格',
    sourceCardId: 'B-I-03',
  },
  {
    id: 'fc-bi-08',
    deck: 'partB-intro',
    title: '二维表格 · 最大反差与年龄 5 件套',
    promptZh: '表格对比了一家公司不同年龄段员工的工作满意度；50 岁以上员工以 40.0% 最高满意度脱颖而出，而 40 岁及以下人群中半数仍不确定（50.0%）。',
    template:
      'The table {{compares}} employee job satisfaction {{across}} three age groups in a company. {{Employees over 50}} {{stand out with}} the highest satisfaction rate at 40.0%. {{In sharp contrast}}, {{workers aged 41 to 50}} report zero satisfaction, while half of {{those aged 40 and under}} remain uncertain at 50.0%.',
    hint: 'aged 作后置定语不加 who；年龄 5 件套：over 50 / under 40 / aged 40 and under / aged 50 and over / aged 41 to 50；employees 莫漏 y',
    sourceCardId: 'B-I-04',
  },

  // ===== Part B 中段锁定底座与尾段 =====
  {
    id: 'fc-bm-01',
    deck: 'partB-body',
    title: '中段底座 · 句 1（固定总起）',
    promptZh: '这一显著的偏好（或趋势）主要源于两个关键因素。',
    template:
      'This {{notable preference / trend}} {{primarily stems from}} two key factors.',
    hint: '静态偏好用 preference，动态增长换 1 词用 trend',
    sourceCardId: 'B-M-00',
  },
  {
    id: 'fc-bm-02',
    deck: 'partB-body',
    title: '中段底座 · 句 2–3（第一因：高便利低门槛 + 赋能动作）',
    promptZh: '首先，[A] 因其高便利性和低入门门槛而脱颖而出。这使得受众能够在日常生活中轻松（或更有效地）完成核心动作。',
    template:
      '{{First and foremost}}, [A] {{stand(s) out for}} its/their {{high accessibility and low entry barrier}}. This {{enables}} [人群] {{to}} [动作] {{effortlessly / more effectively}} in their daily routines.',
    hint: 'foremost 含 e；休闲便利题用 effortlessly，考研/就业/城镇化等努力类换 more effectively',
    sourceCardId: 'B-M-00',
  },
  {
    id: 'fc-bm-03',
    deck: 'partB-body',
    title: '中段底座 · 插件 A 句 4–5（对比受限型）',
    promptZh: '除此之外，诸如养花、阅读和下棋等更积极的选择高度依赖合适场地与陪伴；然而此类社区设施与有组织的活动在许多社区仍相对稀缺。',
    template:
      '{{Beyond that}}, more active choices {{such as}} gardening, reading, and playing chess {{rely heavily on}} suitable venues and {{company}}. {{Yet}} such {{community facilities}} and organized programs {{remain relatively scarce}} in many neighborhoods.',
    hint: 'such as 不加单边逗号；company 不可数；community facilities 不裸奔加 \'s',
    sourceCardId: 'B-M-00',
  },
  {
    id: 'fc-bm-04',
    deck: 'partB-body',
    title: '中段底座 · 插件 B 句 4–5（双正向驱动型）',
    promptZh: '除此之外，繁重学业与竞争激烈的就业市场促使学生专注于实用学习；因此他们愈发将手机视为高效学习工具而非纯粹娱乐设备。',
    template:
      '{{Beyond that}}, {{demanding coursework}} and {{a competitive job market}} {{prompt}} students {{to focus on}} practical learning. {{Consequently}}, they {{increasingly}} {{treat}} smartphones {{as}} efficient learning tools {{rather than}} pure entertainment devices.',
    hint: 'prompt sb. to do 绝不接 doing 或错用 foster；treat A as B 前后数一致',
    sourceCardId: 'B-M-00',
  },
  {
    id: 'fc-bm-05',
    deck: 'partB-body',
    title: '中段底座 · 句 6（固定收束）',
    promptZh: '综上所述，这些因素在很大程度上塑造了该群体的选择/生活方式。',
    template:
      '{{Taken together}}, these factors {{largely shape}} [人群]\'s [choices / lifestyle].',
    hint: 'together 无 n；the old 不可加 \'s，要用 older adults\'',
    sourceCardId: 'B-M-00',
  },
  {
    id: 'fc-bm-06',
    deck: 'partB-body',
    title: '尾段 · ① 正向趋势款（2022 标杆）',
    promptZh: '总体而言，这一上升趋势令人鼓舞并反映了数字便利性与更强劲的国内消费；在地方政府和快递企业的持续支持下，中国快递业有望在未来数年带来持久益处。',
    template:
      "Overall, this {{upward trend}} is {{encouraging}} and reflects {{digital convenience}} and {{stronger domestic consumption}}. {{With continued support from}} {{local governments}} and express enterprises, {{China's express industry}} is likely to {{bring lasting benefits in the years ahead}}.",
    hint: 'upward 非 upwrad；stronger 非 stranger；local governments 不漏 n；单数行业用 China\'s express industry 防裸奔',
    sourceCardId: 'B-C-01',
  },
  {
    id: 'fc-bm-07',
    deck: 'partB-body',
    title: '尾段 · ② 机构改善款（解绑 3 选 1 目标槽 · 2025/2018/2014/2012）',
    promptZh: '总体而言，这种模式在现代生活中可以理解，但必须在 A 与 B 之间取得平衡；为支持群体的身心健康/长远发展/日益增长的期待，责任方可提供满足不同需求的便利选择或更好服务。',
    template:
      "Overall, this pattern is {{understandable}} in modern life, yet it is essential to {{strike a balance between}} {{passive rest and active social engagement}}. To support older adults' {{physical and mental well-being}}, communities and {{local governments}} could provide more accessible options {{that cater to different needs}}.",
    hint: '非健康题把目标槽换 long-term development（2014）或 growing expectations（2018）+ better services；cater to 绝不漏 to',
    sourceCardId: 'B-C-01',
  },
  {
    id: 'fc-bm-10',
    deck: 'partB-body',
    title: '尾段 · ③ 个人平衡款（专治 2019 毕业去向 / 2013 兼职 / 2016 旅游 / 2015 春节）',
    promptZh: '总体而言，这一趋势在现代生活中可以理解，但毕业生必须在学术知识与实用技能之间取得平衡；在高校与社会的持续支持下，毕业生有望在未来数年获得持久益处并实现更好发展。',
    template:
      'Overall, this trend is {{understandable}} in modern life, yet {{it is essential for}} graduates to {{strike a balance between}} academic knowledge and practical skills. {{With continued support from}} universities and society, graduates {{are likely to gain lasting benefits}} and {{achieve better development}} in the years ahead.',
    hint: '主语是人（graduates/students）必须用 gain lasting benefits（事物才用 bring）；2013/2015/2016 可换 With proper planning',
    sourceCardId: 'B-C-01',
  },
  {
    id: 'fc-bm-08',
    deck: 'partB-body',
    title: '中段句 2 · 并列因果理顺与冠词分辨（2018 标杆）',
    promptZh: '首先，独特特色、优质服务和舒适环境因它们所营造的愉快就餐体验而脱颖而出。',
    template:
      'First and foremost, {{unique features}}, {{quality service}}, and {{a comfortable environment}} {{stand out for}} {{the enjoyable dining experience they create}}.',
    hint: '复数和不可数不加 a；形容词+抽象词（a comfortable environment）必加 a；stand out for 莫漏 out；用 the ... they create 理顺因果',
    sourceCardId: 'B-M-00',
  },
  {
    id: 'fc-bm-09',
    deck: 'partB-body',
    title: '中段万能光环 · [形容词] nature 与尾段 value（2024 标杆）',
    promptZh: '首先，劳动实践课因其实操本质脱颖而出，使学生轻松应用课堂知识、培养动手技能；总体而言，这反映了劳动课的实用价值。',
    template:
      'First and foremost, practical labor courses {{stand out for}} their {{hands-on nature}}. This enables students to {{apply}} {{classroom knowledge}} and {{build}} practical skills effortlessly. Overall, {{this positive pattern}} reflects the {{practical value}} of labor courses.',
    hint: '收获类题 stand out for 主语必为事物本身；[形容词]+nature 通杀（practical/convenient/relaxing/interactive/flexible nature）；2 词名词压缩省去定语从句',
    sourceCardId: 'B-M-00',
  },

  // ===== Part B 5 套母题高质感词块 =====
  {
    id: 'fc-ba-01',
    deck: 'partB-angles',
    title: '视角 2 · 消费升级与日常必需品（2022 标杆）',
    promptZh: '不断上涨的可支配收入和升级的农村快递服务促使农村居民更频繁网购；人们将快递视为不可或缺的日常服务而非稀罕选择。',
    template:
      '{{rising disposable income}} and {{upgraded rural express services}} prompt rural residents to shop online {{more frequently}}. They treat express delivery as {{an indispensable daily service}} rather than {{a rare luxury}}.',
    hint: '频度状语放句尾；necessities (1c 2s)；luxury 可数表示「稀罕物」',
    sourceCardId: 'B-A-02',
  },
  {
    id: 'fc-ba-02',
    deck: 'partB-angles',
    title: '视角 2 · 消费重体验（2018 餐厅因素）',
    promptZh: '不断提升的购买力带来了向品质与个人体验的明显转变，而非仅仅看重低价或性价比；餐饮竞争促使其吸引并留住顾客。',
    template:
      'Growing {{purchasing power}} leads to {{a shift toward quality and personal experience}} rather than focusing mainly on low cost, while businesses try hard to {{attract and retain customers}} and consumers {{value cost-effectiveness}}.',
    hint: '注意 customer 拼写（u 在前 o 在后）',
    sourceCardId: 'B-A-02',
  },
  {
    id: 'fc-ba-03',
    deck: 'partB-angles',
    title: '视角 3 · 健康减压与精力充沛',
    promptZh: '日益增强的健康意识促使人们缓解日常压力、保持精力充沛，促进身心健康。',
    template:
      '{{growing health awareness}} prompts people to {{relieve daily stress}} and {{stay energetic}}, supporting their {{physical and mental well-being}}.',
    hint: 'energetic 词根 energy；stress 别拼成 stree；well-being 带连字符',
    sourceCardId: 'B-A-03',
  },
  {
    id: 'fc-ba-04',
    deck: 'partB-angles',
    title: '视角 4 · 实践技能与全面发展',
    promptZh: '动手实践经历帮助学生在书本之外培养实用技能、激发好奇心与独立思考，促进全面发展。',
    template:
      '{{hands-on experience}} helps students build {{practical skills}} beyond textbooks, sparking their {{curiosity and independent thinking}} for {{all-round development}}.',
    hint: '适合 2013 兼职 / 2019 升学 / 2024 劳动 / 2026 儿童户外',
    sourceCardId: 'B-A-04',
  },
  {
    id: 'fc-ba-05',
    deck: 'partB-angles',
    title: '视角 5 · 公共服务与弥合差距',
    promptZh: '不断拓展的公共服务、更充分的社会支持与基础设施建设弥合了城乡差距，满足不同群体需求。',
    template:
      '{{expanded public services}} and {{greater social support}} {{bridge the gap}} between urban and rural areas and {{cater to different needs}}.',
    hint: '适合 2012 职场支持 / 2014 城镇化 / 2017 博物馆 / 2023 健康科普',
    sourceCardId: 'B-A-05',
  },

  {
    id: 'fc-ba-06',
    deck: 'partB-angles',
    title: '句 3 高频避坑 · 消费国货与增进联系（Day 11）',
    promptZh: '这使得消费者在节假日轻松享受美食并增进亲情联系；年轻消费者也能以合理价格更有效地满足日常需求并支持本土品牌。',
    template:
      'This enables {{consumers}} to enjoy quality food and {{strengthen family bonds}} effortlessly {{during holidays}}. Young consumers can {{meet their daily needs}} and support {{domestic brands}} more effectively {{at reasonable prices}}.',
    hint: 'consumers (con-)；during holidays 不裸奔；meet daily needs vs buy daily necessities；价格介词用 at',
    sourceCardId: 'B-A-02',
  },
  {
    id: 'fc-ba-07',
    deck: 'partB-angles',
    title: '句 3 高频避坑 · 真实场景 / 就业市场 / 预防疾病（Day 11）',
    promptZh: '学生能在真实场景中运用课堂知识，毕业生能在就业市场增强竞争力，普通居民也能在城市获取教育医疗资源并预防常见疾病。',
    template:
      'Students {{apply}} classroom knowledge {{in real-life situations}}, graduates {{boost their competitiveness}} {{in the job market}}, and {{ordinary residents}} access quality {{educational and medical resources}} {{in cities}} and {{prevent common diseases}}.',
    hint: 'in real-life situations；in the job market 不裸奔；ordinary/common 不用 normal；prevent + 名词绝不加 from',
    sourceCardId: 'B-A-05',
  },

  {
    id: 'fc-ba-08',
    deck: 'partB-angles',
    title: '插件 B 晚间避坑 · increasingly / affordable / confidence / green travel',
    promptZh: '价格亲民的手机、更强的文化自信和日益增强的健康意识促使人们看重国货并参加文化活动；人们也愈发将规律锻炼和绿色出行视为不可或缺的日常与负责任的生活方式。',
    template:
      '{{affordable smartphones}}, stronger cultural {{confidence}}, and {{growing health awareness}} prompt people to {{value}} domestic brands more and {{take part in}} cultural activities. People {{increasingly treat}} {{regular exercise}} as {{an indispensable part of daily life}} and {{green travel}} as a responsible lifestyle rather than an {{inconvenient}} choice.',
    hint: '愈发用 increasingly（非 more treat）；参加活动 take part in；绿色出行 green travel；inconvenient (in-)；treat 后不放动词原形',
    sourceCardId: 'B-A-05',
  },
  {
    id: 'fc-ba-09',
    deck: 'partB-angles',
    title: '插件 A & 尾段收官避坑 · rely on / venues / people are / long-term（Day 12）',
    promptZh: '智能医疗等数字服务高度依赖简洁设计与耐心指导；团队运动依赖合适场地与充足空闲时间；为支持员工长期发展与学生身心健康，各方提供满足需求的公服与体育设施，人们有望过上更有意义的生活。',
    template:
      'Digital services such as {{smart healthcare}} {{rely heavily on}} {{simple design}} and patient guidance. {{Team sports}} rely heavily on {{suitable venues}} and {{enough free time}}. To support employees\' {{long-term development}}, enterprises provide flexible {{work arrangements}} and {{sports facilities}} {{that cater to different needs}}. {{People are likely to}} {{enjoy a more meaningful life}}.',
    hint: 'rely heavily on 莫漏 on；venues 场地（非 revenue）；people 必配 are；先行词复数配 cater；long-term（非 longer）；sports facilities 带 s',
    sourceCardId: 'B-A-05',
  },

  // ===== Part A 小作文高迁移万能句 =====
  {
    id: 'fc-pa-01',
    deck: 'partA-core',
    title: '小作文 · 活动改编邀请与回复（2025）',
    promptZh: '我们正在筹备一部改编自中国古典名著的短剧；如果你感兴趣或有任何问题，只需回复这封邮件即可。',
    template:
      'We are preparing a short play {{adapted from}} a classic Chinese novel, and I {{would love for you to join}} our group. Just {{reply to this email}} if you are interested or have any questions.',
    hint: 'join 不加 in；reply 必须带 to；adapted from 改编自',
    sourceCardId: 'A-F-01',
  },
  {
    id: 'fc-pa-02',
    deck: 'partA-core',
    title: '小作文 · Notice 招募与规范时间（2015）',
    promptZh: '为了帮助学生提前适应大学生活，夏令营将包含相关活动；有意者请在 6 月 25 日晚 7 点前发送简历，落款学生会。',
    template:
      'To help students {{adapt to}} university life in advance, the camp will include {{related activities}}. Anyone interested can sign up by sending a brief introduction to volunteer@abc.com {{before 7:00 p.m. on June 25}}. Signature: {{The Student Union}}.',
    hint: 'adapt to 不漏 to；related（非 relative）；时间先钟点后日期；Notice 禁写个人名',
    sourceCardId: 'A-F-01',
  },
  {
    id: 'fc-pa-03',
    deck: 'partA-core',
    title: '小作文 · 二选一推荐开篇与万能结尾（2023）',
    promptZh: '老实说在 A 和 B 之间很难抉择，但我强烈推荐 A；第二点还能开阔眼界；希望我的建议能帮你做出好选择。',
    template:
      '{{To be honest}}, it is hard to {{choose}} between A and B, but I would {{strongly recommend}} A. It also gives you a great chance to {{broaden your horizons}}. I hope my {{advice}} helps you make a good choice.',
    hint: 'be 后接形容词 honest；to 后用原形 choose；recommend 不接 sb. to do；advice 不可数',
    sourceCardId: 'A-F-02',
  },
  {
    id: 'fc-pa-04',
    deck: 'partA-core',
    title: '小作文 · 祝贺与大学社团金句（2011）',
    promptZh: '培养兴趣爱好并加入社团会帮你交到更多朋友，这既丰富内心世界又提升幸福感；祝你拥有充实的大学生活。',
    template:
      'Cultivating some hobbies and {{joining some clubs}} will {{help you make more friends}}, which {{enriches your inner world}} and enhances your {{sense of well-being}}. {{I wish you a}} wonderful and fulfilling college life.',
    hint: '社团是 clubs；动名词并列平行；-ch 结尾三单加 -es (enriches)；wish + 人 + 名词',
    sourceCardId: 'A-F-02',
  },
  {
    id: 'fc-pa-05',
    deck: 'partA-core',
    title: '小作文 · 计划分步与征询（2024）',
    promptZh: '这能帮助我们高效执行计划；接着我们可以分头调研，最后将全部结果整理成简明报告；请告知我们是否需要调整。',
    template:
      '..., which helps us {{carry out our plan}} efficiently. Next, we can {{split up}} to investigate old houses. Finally, we can compile {{all our results}} into a concise report. Please let me know {{whether we should make any changes}}.',
    hint: '执行计划用 carry out；分头行动 split up；all 在 our 前且 results 加复数',
    sourceCardId: 'A-F-03',
  },
  {
    id: 'fc-pa-06',
    deck: 'partA-core',
    title: '小作文 · 社交回复宾语从句与比较（2026）',
    promptZh: '你们有没有尝过与美国食物非常不同的当地菜肴？我也很好奇你家人对这次中国之行的感受。',
    template:
      'Did you try any local dishes that are {{very different from}} American food? I am also curious about {{how your family felt}} about this trip to China.',
    hint: 'be different from（非 with）；宾语从句陈述语序（去 did）且句尾用句号',
    sourceCardId: 'A-F-04',
  },
  {
    id: 'fc-pa-07',
    deck: 'partA-core',
    title: '小作文 · 道歉改期正式句（2018）',
    promptZh: '遗憾的是此事与我的行程冲突；我深感抱歉这番突发变动可能给您带来不便；您是否介意把会面改到 7 月 15 日？',
    template:
      'Unfortunately, it {{conflicts with}} my travel schedule. I deeply {{regret any inconvenience}} this sudden change may cause. {{Would you mind rescheduling}} our meeting to July 15?',
    hint: 'regret 直接接名词短语不加 that；Would you mind + doing...? 单层到底配问号',
    sourceCardId: 'A-F-05',
  },
  {
    id: 'fc-pa-08',
    deck: 'partA-core',
    title: '小作文 · 投诉维权与锁死结尾（2012）',
    promptZh: '就我设备上的几处烦人故障提出投诉并寻求解决；我一开机它就发烫；如能尽快安排更换或全额退款，我将不胜感激。',
    template:
      'I am writing to complain about {{a few annoying issues}} with my device and {{seek a proper solution}}. It feels burning hot {{as soon as}} I turn it on. {{I would appreciate it if}} you could arrange a replacement or a {{full refund}} as soon as possible.',
    hint: 'a few 表「几个」；seek 不加 for；as soon as 一……就；结尾固定背熟',
    sourceCardId: 'A-F-05',
  },
  {
    id: 'fc-pa-09',
    deck: 'partA-core',
    title: '小作文 · 模板 1 高阶活动亮点万能句（2022）',
    promptZh: '美食节将以饺子月饼等传统中餐以及互动烹饪摊位为特色；也欢迎分享家乡菜肴，这将使活动成为热闹的多元文化派对；想申请摊位请回复邮件。',
    template:
      'It will {{feature}} traditional Chinese {{dishes}} such as dumplings and mooncakes, {{along with}} interactive cooking stalls. {{You are also welcome to}} share dishes from your hometown, {{which will make}} the event a lively multicultural party. Please {{reply to this email}} if you would like to {{apply for}} a stall.',
    hint: 'along with 接名词短语放句尾；不用 Welcome sb. to do；reply to 与 apply for 不漏介词；泛指用 food，具体菜用 dishes',
    sourceCardId: 'A-F-01',
  },
  {
    id: 'fc-pa-10',
    deck: 'partA-core',
    title: '小作文 · 积木 5B 教授选题与辩论安排（2019）',
    promptZh: '感谢您委托我组织辩论会，我写信提议具体辩题并简述安排供您审阅；至于安排，辩论会将于下周五下午两点在 201 报告厅举行；感谢您的指导。',
    template:
      'Thank you for {{entrusting me with}} organizing the upcoming debate. I am writing to {{propose a specific debate topic}} and outline the arrangements {{for your review}}. {{As for the arrangements}}, the debate {{will be held in}} {{Lecture Hall}} 201 at 2:00 p.m. next Friday. {{Thank you for your guidance}}.',
    hint: '提辩题用冒号+引号+简单疑问句绕开从句；报告厅 lecture hall；给教授不用 prompt attention，改用 guidance',
    sourceCardId: 'A-F-03',
  },
  {
    id: 'fc-pa-11',
    deck: 'partA-core',
    title: '小作文 · 积木 4 介绍古迹 / 个人生活习惯（2020 / 2014）',
    promptZh: '故宫以宏伟的木质宫殿闻名；此外它提供了解中国古代文化的生动窗口。日常生活中我偏好安静整洁的居住空间并乐意分担家务。',
    template:
      'The Forbidden City {{is well known for}} its grand wooden halls. {{In addition}}, it offers a vivid window into ancient Chinese culture. {{In my daily life}}, I prefer {{a quiet and tidy living space}} and am always happy to share household chores.',
    hint: '积木 4A 介绍地点/作品，后可直接拼积木 3（建议）；积木 4B 介绍生活习惯，后可直接拼积木 6B（求建议）',
    sourceCardId: 'A-F-06',
  },
  {
    id: 'fc-pa-12',
    deck: 'partA-core',
    title: '小作文 · 接受教授邀请 + 积木 5A 两段大纲（2017）',
    promptZh: '非常感谢您盛情邀请我作中国文化讲座，我荣幸接受并写信概述演讲大纲供您审阅；我计划将讲座分为两个清晰部分；敬请指导反馈是否需要调整。',
    template:
      'Thank you very much for your kind invitation to give a talk on Chinese culture. {{I am honored to accept}} and am writing to {{outline my presentation for your review}}. {{I plan to divide}} the talk into {{two clear parts}}. {{Thank you for your guidance}}. I would appreciate your feedback on whether this outline {{needs any adjustment}}.',
    hint: '2017 正式接受+汇报大纲直接复用积木 5A + 教授正式尾；单数 outline 配 needs',
    sourceCardId: 'A-F-03',
  },
  {
    id: 'fc-pa-13',
    deck: 'partA-core',
    title: '小作文 · 时间地点介词 4 铁律与义卖亮点（2021 / 2013）',
    promptZh: '会议将于本周日下午 2 点到 4 点通过 Zoom 在线举行；义卖将于周六上午 9 点在学校操场举行，提供二手书、手工艺品和自制小点心。',
    template:
      'The meeting will be held {{online via Zoom}} {{from 2:00 p.m. to 4:00 p.m.}} this Sunday. The charity sale will be held {{on the school playground}} {{at 9:00 a.m.}} this Saturday. It will {{feature}} second-hand books and {{handicrafts}}, {{along with}} {{homemade snacks}}.',
    hint: '凡带 to 必配 from...to；钟点用 at；操场用 on the school playground；feature 与 along with 均不多加介词或动词',
    sourceCardId: 'A-F-01',
  },
  {
    id: 'fc-pa-14',
    deck: 'partA-core',
    title: '小作文 · 邀访华、协助活动与生活作息防双谓语（2010 / 2014 / 2015）',
    promptZh: '我希望你方便时访问中国，我会很乐意带你参观地标；我们招募志愿者协助相关活动；我保持规律作息，通常晚 11 点睡早 7 点起。',
    template:
      'I would love for you to {{visit China}} whenever it is convenient for you. I would be delighted to {{show you around}} famous landmarks. Volunteers will {{assist with}} relevant activities. I keep a regular schedule, usually {{going to bed}} around 11:00 p.m. and {{getting up at 7:00 a.m.}}',
    hint: 'visit 无 to；show you around；assist with（双 s）；逗号不连双谓语改为 going...getting；句尾 a.m. 不打第二个句号',
    sourceCardId: 'A-F-06',
  },
  {
    id: 'fc-pa-15',
    deck: 'partA-core',
    title: '小作文 · 积木 3 防缺谓语锁死版 & 了解/划分（2016 / 2020 / 2024）',
    promptZh: '首先，你可以广泛阅读中英文并了解中国历史；其次，我建议延长周末开放时间并把调研分成三个清晰步骤，以高效执行计划。',
    template:
      'First, {{you can read widely}} in both Chinese and English, {{which helps you}} {{learn about}} Chinese history {{in simple language}}. Second, {{I suggest extending}} {{opening hours}} on weekends and {{dividing}} our survey into three clear steps, which helps us {{carry out our plan}} efficiently.',
    hint: ', which 前必须有完整主谓（you can / I suggest）；suggest 后用 -ing；了解用 learn about；划分 dividing 别拼成潜水 diving',
    sourceCardId: 'A-F-02',
  },
  {
    id: 'fc-pa-16',
    deck: 'partA-core',
    title: '小作文 · 积木 5A/5B 搭配与复数排雷（2017 / 2019 / 2024）',
    promptZh: '我计划把讲座分为两部分并介绍剪纸的变化；最后提出实用的保护措施；辩题让双方就出行便利与环境保护分享观点，感谢您的指导。',
    template:
      '{{I plan to divide}} the talk into two clear parts and introduce {{changes in}} Chinese paper-cutting. Finally, we can propose practical {{protection measures}}. This question allows {{both sides}} to share clear views on {{travel convenience}} and {{environmental protection}} and ease {{traffic jams}}. Thank you for {{your guidance}}.',
    hint: 'plan to divide vs suggest dividing；changes in（非 about）；environmental protection (-al)；measures / both sides / traffic jams 复数；your 莫漏 r',
    sourceCardId: 'A-F-03',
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

export function buildAllFlashcards(errorItems: GrammarErrorItem[]): FlashcardItem[] {
  const spellingCards: FlashcardItem[] = HIGH_RISK_SPELLING_WORDS.map((item, idx) => ({
    id: `fc-sp-${String(idx + 1).padStart(2, '0')}`,
    deck: 'spelling',
    title: `高频拼写排雷 #${idx + 1}`,
    promptZh: item.promptZh,
    template: `{{${item.word}}}`,
    hint: item.hint,
    isSpelling: true,
  }))

  // Also include a quick link marker if any uncleared spelling error exists in logs
  void errorItems

  return [...CORE_FLASHCARDS, ...spellingCards]
}

export const DECK_LABELS: Record<FlashcardItem['deck'], { title: string; subtitle: string }> = {
  'partB-intro': { title: 'Part B 四类首段骨架', subtitle: '柱图 / 饼图 / 动态 / 表格' },
  'partB-body': { title: 'Part B 中段底座与尾段', subtitle: '6 句短句底座 + 插件 A/B + 收尾' },
  'partB-angles': { title: 'Part B 五套通用词块', subtitle: '跨题复用高质感词块' },
  'partA-core': { title: 'Part A 固定头尾 + 8 块积木', subtitle: '头尾外壳 + 8 大功能积木 + Notice' },
  spelling: { title: '高危手滑拼写盲打', subtitle: '关掉拼写提示的真错词精选' },
}
