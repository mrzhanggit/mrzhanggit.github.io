/* ==========================================================================
   FUTURE · ISSUE NO.15 · Google 2026 年度 70 条效率与提示词年鉴
   100% lossless structured dataset from @NewsFromGoogle (2026-12-23)
   8 Chapters: 9 + 10 + 7 + 7 + 14 + 8 + 6 + 9 = 70 Tips
   ========================================================================== */
window.TIPS_CHAPTERS = [
  {
    id: "work",
    num: "01",
    color: "cobalt",
    title: "职场效率与办公自动化",
    shortTitle: "职场效率",
    en: "WORK & WORKSPACE",
    desc: "从润色简历、63 种语言实时会议同传，到 Google Sheets 3,000 单元格联网引用与原生 Markdown 协作。",
    art: "assets/art/ch01_work.jpg",
    artAlt: "Google 官方章节视觉：Work 职场效率"
  },
  {
    id: "assistant",
    num: "02",
    color: "cobalt",
    title: "随身助理与语音交互",
    shortTitle: "随身助理",
    en: "GEMINI LIVE & AGENT",
    desc: "把日常琐事交给 Gemini 笔记本、实时摄像头问答、Chrome 自动浏览与全新的 Agent 标签页。",
    art: "assets/art/ch02_productivity.jpg",
    artAlt: "Google 官方章节视觉：Everyday productivity 日常效率"
  },
  {
    id: "learn",
    num: "03",
    color: "emerald",
    title: "深度学习与语言训练",
    shortTitle: "深度学习",
    en: "STUDY & TRANSLATE",
    desc: "将课件 PDF 一键变身互动测验、3D 旋转演示、叙事演示文稿与定制口语发音教练。",
    art: "assets/art/ch03_learning.jpg",
    artAlt: "Google 官方章节视觉：Learning and research 学习与研究"
  },
  {
    id: "build",
    num: "04",
    color: "saffron",
    title: "开发者与创造工坊",
    shortTitle: "开发创造",
    en: "DEV & OPEN MODELS",
    desc: "覆盖 Antigravity 云端多代理与 /swarm、AI Studio 原生安卓开发、MCP+Skills 省 63% Token 以及开源 Gemma 4。",
    art: "assets/art/ch04_coding.jpg",
    artAlt: "Google 官方章节视觉：Coding and building 编程与创造"
  },
  {
    id: "life",
    num: "05",
    color: "terracotta",
    title: "居家生活、购物与健康",
    shortTitle: "居家健康",
    en: "DAILY LIFE & HOME",
    desc: "连接 Wallet/Drive/Photos 个性化智能，涵盖遗忘订阅清理、跨店比价、虚拟穿搭、冰箱清库存与健康教练。",
    art: "assets/art/ch05_home.jpg",
    artAlt: "Google 官方章节视觉：Home, style, and wellness 居家与健康"
  },
  {
    id: "travel",
    num: "06",
    color: "saffron",
    title: "旅行规划与实时导航",
    shortTitle: "旅行导航",
    en: "TRAVEL & ASK MAPS",
    desc: "用 AI Mode Canvas 排行程、Google Flights 捡漏特价票、Ask Maps 查 3 亿地点与智能眼镜耳边同传。",
    art: "assets/art/ch06_travel.jpg",
    artAlt: "Google 官方章节视觉：Travel 旅行"
  },
  {
    id: "media",
    num: "07",
    color: "terracotta",
    title: "影像魔法与视觉创作",
    shortTitle: "影像创作",
    en: "PHOTOS & NANO BANANA",
    desc: "Video Remix 风格重绘、卡点剪辑、对话修图、2026 年度回顾，以及 Nano Banana 3 精准局部改图。",
    art: "assets/art/ch07_photos.jpg",
    artAlt: "Google 官方章节视觉：Photos and image editing 影像与修图"
  },
  {
    id: "safety",
    num: "08",
    color: "emerald",
    title: "隐私安全与数字健康",
    shortTitle: "隐私安全",
    en: "SECURITY & WELLBEING",
    desc: "SynthID AI 水印检测、通行密钥与安全体检、拦截超 99% 违规广告、Pixel 11 通话代接与恢复联系人。",
    art: "assets/art/ch08_safety.jpg",
    artAlt: "Google 官方章节视觉：Online safety and family 在线安全与家庭"
  }
];

window.TIPS_DATA = [
  // ---------- CH 01: 职场效率与办公自动化 (01–09) ----------
  {
    n: 1, ch: "work", tag: "Gemini", featured: true,
    title: "把零散工作笔记打磨成高含金量简历",
    desc: "在 Gemini 应用中同时传入原始工作成就与目标岗位描述，让 AI 强化动作动词、量化成果并贴合 ATS 筛选。",
    prompt: "Act as a professional resume writer. Use my raw, unedited notes about my past work and turn it into four high-impact resume bullets for a _____ role. Start each bullet with a strong action verb. Keep the tone executive, clear, and ATS-friendly."
  },
  {
    n: 2, ch: "work", tag: "Workspace",
    title: "全程语音起草文档与检索收件箱",
    desc: "在 Gmail、Google Docs 与 Google Keep 中直接自然口述，双手不离当前事务也能快速生成草稿、提取邮件要点与记录灵感。",
    prompt: ""
  },
  {
    n: 3, ch: "work", tag: "Google Meet", featured: true,
    title: "会议中跨 63 种语言实时同声传译",
    desc: "由 Gemini 4 Live Translate 驱动，Google Meet 现已支持 63 种语言任意组合实时语音与字幕翻译。每位参会者可独立开启偏好语言，不打断他人。",
    prompt: ""
  },
  {
    n: 4, ch: "work", tag: "Google Sheets", featured: true,
    title: "一次填充最多 3,000 个单元格并附带可点击网页引用",
    desc: "在 Google Sheets 中使用 Fill with Gemini 与 =AI 函数，单次请求可批量填充、分类或联网调研最多 3,000 个单元格，每个单元格均附网页来源链接便于核验。",
    prompt: ""
  },
  {
    n: 5, ch: "work", tag: "Docs & Drive",
    title: "在 Google Docs 与 Drive 原生协同编辑 Markdown",
    desc: "无需反复转换格式，现已可在 Google Docs 和 Drive 中直接预览、编辑与多人评论 .md 文件，并保留完整版本历史与实时渲染预览。",
    prompt: ""
  },
  {
    n: 6, ch: "work", tag: "Chrome", featured: true,
    title: "把常用提示词保存为 Chrome 一键技能（Skills）",
    desc: "在桌面端 Chrome 中，可将 Gemini 对话里好用的提示词（或内置技能库模板）存为 Skill，日后只需输入 / 或点击 + 即可在任意网页复跑，例如测算菜谱蛋白质或跨标签比对参数。",
    prompt: ""
  },
  {
    n: 7, ch: "work", tag: "Gmail",
    title: "用大白话搜邮件并自动摘要超长往来",
    desc: "告别死记关键词，直接在个人 Gmail 搜索栏用自然语言提问即可获得 AI 概览，并支持一键总结冗长邮件串。",
    prompt: ""
  },
  {
    n: 8, ch: "work", tag: "Google Meet",
    title: "Quick notes 一页纪要与一键跟进待办",
    desc: "Meet「帮我记笔记」现默认生成精炼的一页式决策纪要（完整逐字稿保留在文档标签页）；会后页面可经 Workspace Studio 一键起草跟进邮件并同步至 Google Tasks。",
    prompt: ""
  },
  {
    n: 9, ch: "work", tag: "Google Vids",
    title: "Omni 1.2 Flash 升级 AI 视频时长与 1080p 超分",
    desc: "Google Vids 现支持更长、更精细的 AI 视频片段与 1080p 放大。即日起至 2027 年 1 月 31 日，所有 Google 账号每月免费额度提升 6 倍（从 4 个增至 25 个）。",
    prompt: ""
  },

  // ---------- CH 02: 随身助理与语音交互 (10–19) ----------
  {
    n: 10, ch: "assistant", tag: "Gemini App",
    title: "用 Gemini 笔记本集中管理项目、文件与长对话",
    desc: "在 Gemini 侧边栏点击「new notebook」，为课程、求职或旅行建立专属空间，移入历史对话、PDF 与笔记并配置专属指令，与联网搜索无缝联动。",
    prompt: ""
  },
  {
    n: 11, ch: "assistant", tag: "Gemini App",
    title: "一键迁入旧 AI 平台的聊天历史与偏好",
    desc: "前往 Gemini 导入设置，复制内置偏好提取提示词发给原 AI 助手，再上传导出的 ZIP 压缩包，即可无缝接续既有上下文。",
    prompt: ""
  },
  {
    n: 12, ch: "assistant", tag: "Gemini Live", featured: true,
    title: "打开摄像头或共享屏幕，实时求助所见万物",
    desc: "在 Gemini Live 中把镜头对准复杂说明书或闪烁报错码，或直接共享屏幕求解；它还能把扫描到的商品整理为心愿单，或在挂断后继续在后台生成 Google Doc/Sheet 并通知你验收。",
    prompt: ""
  },
  {
    n: 13, ch: "assistant", tag: "Gemini Live",
    title: "听取每日简报并全程语音清理收件箱",
    desc: "对着 Gemini Live 开口即可收听 Gmail 与日历当日要事摘要，还能免手操作检索、总结、标星、归档或删除邮件。",
    prompt: "What emails and events do I need to know about today?"
  },
  {
    n: 14, ch: "assistant", tag: "Pixel",
    title: "在 Pixel 桌面按一句话定制专属小组件",
    desc: "长按 Pixel 桌面 → Widgets → Create，用自然语言描述需求（如月度支出追踪、旅行倒计时或带每周里程碑提醒的 2027 目标面板），几步即可生成。",
    prompt: ""
  },
  {
    n: 15, ch: "assistant", tag: "Chrome",
    title: "用 auto browse 托管多步网页跑腿任务",
    desc: "把预订活动停车位、修改周期订单或整理度假行程等多步繁琐操作交给 Gemini in Chrome 的自动浏览功能；遇敏感步骤前会主动弹窗请你确认。",
    prompt: ""
  },
  {
    n: 16, ch: "assistant", tag: "Gemini Agent", featured: true,
    title: "启用全新的 Gemini「Agent」统一工作台",
    desc: "在 Gemini 左侧菜单选择 Agent 标签页，在同一条持续对话中串联快速提问、长期计划与后台代办：拉取截止日入日历、预拟 Gmail 回复、随时在 Activity 查看进度并语音或一键审批。",
    prompt: ""
  },
  {
    n: 17, ch: "assistant", tag: "Pixel",
    title: "用 Rambler 自动剔除语音输入里的口头禅",
    desc: "在 Pixel 10/11 及新款 motorola signature 27 上，Rambler 会在你自然口述短信或邮件时自动删掉“嗯/啊”等语气词，整理成简洁清晰的成品文本。",
    prompt: ""
  },
  {
    n: 18, ch: "assistant", tag: "Search Live",
    title: "用 Search Live 边拍边问、实时语音对话",
    desc: "在 Android 或 iOS 版 Google App 搜索栏下方点击 Live 图标即可语音交流并开启摄像头；屏幕同步浮现分步指南、周边门店与网页直达链接。",
    prompt: ""
  },
  {
    n: 19, ch: "assistant", tag: "AI Mode",
    title: "让搜索持续替你盯盘感兴趣的新动态",
    desc: "只需告诉 AI Mode 你在等什么（如抢手演出放票、周末新活动或商品降价），它就会跨网站、论坛与零售商持续巡检，有新消息立即在 Google App 推送提醒。",
    prompt: ""
  },

  // ---------- CH 03: 深度学习与语言训练 (20–26) ----------
  {
    n: 20, ch: "learn", tag: "Canvas",
    title: "在 Gemini Canvas 里一键做测验卡片与计算器",
    desc: "打开聊天旁的 Canvas 协作区，把课堂 PDF 转成抽认卡、把表格变成定价计算器或追踪表，或选中任意文案现场润色语气。",
    prompt: "Turn my lecture notes into a multiple-choice quiz."
  },
  {
    n: 21, ch: "learn", tag: "Notebook",
    title: "用手机版 Gemini Notebook 边走边录音记笔记",
    desc: "除了拍照上传手写笔记与讲义，现可直接在手机端录音捕捉课堂与灵感；录音将与所有参考资料同库存放，随时对话提问、引用与修订。",
    prompt: ""
  },
  {
    n: 22, ch: "learn", tag: "Notebook",
    title: "协同生成演示文稿与带旁白的视频概览",
    desc: "让 Gemini Notebook 把上传的多份资料直接提炼为幻灯片或配音视频概览，并在渲染前自由编辑大纲与视觉风格。",
    prompt: ""
  },
  {
    n: 23, ch: "learn", tag: "Gemini App",
    title: "用可旋转的互动 3D 模型理解抽象概念",
    desc: "想搞懂月相变化、分子旋转或物理仿真？直接在对话里让 Gemini 生成可交互、可拖拽旋转的 3D 模型演示。",
    prompt: ""
  },
  {
    n: 24, ch: "learn", tag: "Search",
    title: "在 Google 搜索中直接生成随堂刷题与解析",
    desc: "搜索可生成含逐题解析的交互式练习测验，甚至适配 SAT 等标化考试备考。",
    prompt: "Create a quiz with the most commonly tested vocab words to help me prep for the SAT."
  },
  {
    n: 25, ch: "learn", tag: "Circle to Search",
    title: "一次圈选画面中多个对象并合并提问",
    desc: "在 Android 屏幕上同时圈出多个目标，一次性发问它们的关联，例如辨识整缸鱼并询问它们如何共生。",
    prompt: "What are all these fish, and how do they coexist?"
  },
  {
    n: 26, ch: "learn", tag: "Translate",
    title: "定制化听说训练与实时发音纠错",
    desc: "在 Google 翻译 App 点击「practice」设定水平与目标即可开启定制课程；美国与印度的 Android 用户还可使用英/西/印地语 AI 发音实时反馈。",
    prompt: ""
  },

  // ---------- CH 04: 开发者与创造工坊 (27–33) ----------
  {
    n: 27, ch: "build", tag: "Antigravity", featured: true,
    title: "在 Google Antigravity 调度云端代理与 /swarm 并行开发",
    desc: "跨桌面端与 CLI 调用最新 Gemini 模型：Remote Agents 可在云端虚拟机独立跑重构与测试并提交 PR；任务庞大时使用 /swarm 在隔离工作区协调多代理并行编写避免冲突。",
    prompt: ""
  },
  {
    n: 28, ch: "build", tag: "Canvas",
    title: "拍一张手绘草图，用 Canvas 秒变可运行网页应用",
    desc: "在纸上画下习惯追踪器、预算表或小游戏草图，拍照上传 Gemini 并选中 Canvas，即可生成交互预览并实时调整配色与功能。",
    prompt: "Can you code this app?"
  },
  {
    n: 29, ch: "build", tag: "AI Studio",
    title: "在 Google AI Studio 构建 Web 与原生 Android 应用",
    desc: "内置 Firebase 数据库与鉴权，支持用 Kotlin 与 Jetpack Compose 开发原生安卓应用并在浏览器内嵌模拟器预览；符合条件的新开发者还可免费部署至 Google Cloud。",
    prompt: ""
  },
  {
    n: 30, ch: "build", tag: "Project Genie",
    title: "用文字或照片在 Project Genie 构建可漫游的互动世界",
    desc: "输入简短感官描述或上传照片，借助 Nano Banana 3 微调场景与角色，随后以第一或第三人称视角实时探索（如“珊瑚繁茂的海底世界，主角是一条金鱼”）。",
    prompt: "Create an underwater scene with lots of coral."
  },
  {
    n: 31, ch: "build", tag: "MCP & Skills", featured: true,
    title: "接入 Gemini Docs MCP 与 Agent Skills，大幅减少幻觉与耗费",
    desc: "让编程代理直连最新官方 API 文档与最佳实践指令。2026 年 4 月评测显示：二者结合相比裸提示词，通过率达 96.3%，每条正确答案平均节省 63% Token。",
    prompt: ""
  },
  {
    n: 32, ch: "build", tag: "Gemini API",
    title: "用文件切片（File Slicing）只读取与计费所需片段",
    desc: "向 Gemini API 传入 PDF、Office/OpenDocument 文档、音频或视频时，可精准指定所需页码、表格单元格、时间片段与内容层——上下文更聚焦，且仅对实际检视部分计费。",
    prompt: ""
  },
  {
    n: 33, ch: "build", tag: "Gemma 4", featured: true,
    title: "在本地硬件离线运行 Apache 2.0 开源模型 Gemma 4",
    desc: "支持离线写代码、复杂逻辑与智能体工作流：E2B/E4B 适配手机与树莓派，12B 可在 16GB 显存/统一内存笔记本运行，量化 26B MoE 与 31B 原生适配消费级显卡。可经 Hugging Face、Kaggle 或 Ollama 获取。",
    prompt: ""
  },

  // ---------- CH 05: 居家生活、购物与健康 (34–47) ----------
  {
    n: 34, ch: "life", tag: "Personal Intel",
    title: "连接 Wallet、Drive 与 Photos 开启个性化智能",
    desc: "主动授权后，Gemini 与 AI Mode 可结合个人财务、云盘文档与相册提供高度定制的回答，例如理清个人开销或汇总报税材料。",
    prompt: ""
  },
  {
    n: 35, ch: "life", tag: "Chrome",
    title: "不切窗口在 Chrome 侧边栏拆解长报告与退货条款",
    desc: "点击工具栏 Ask Gemini 图标展开侧边栏，一边浏览原网页一边总结长指南步骤、对比多标签商品或揪出退换货隐藏费用与截止日期。",
    prompt: ""
  },
  {
    n: 36, ch: "life", tag: "Gmail",
    title: "让 Gmail 侧边栏揪出你早已遗忘的自动续费订阅",
    desc: "一键扫描过去半年的周期性账单邮件，直接列出服务名称、月费金额与下次扣款日。",
    prompt: "Find all recurring subscription receipts in my Gmail from the last 6 months. List the service, the monthly cost and the next renewal date."
  },
  {
    n: 37, ch: "life", tag: "Google Lens",
    title: "逛中古店淘货时用 Google Lens 立刻查年代与行情",
    desc: "在 Google App 点开 Lens 拍摄二手衣物或物件，现场追问年代、设计师背景、常规参考价与穿搭思路。",
    prompt: "What decade is this sweater from? Can you tell me more about this designer?"
  },
  {
    n: 38, ch: "life", tag: "Gemini App",
    title: "严控预算，让 Gemini 脑暴走心且具体的礼物清单",
    desc: "给出收礼人画像、两三个爱好与明确预算上限，彻底避开千篇一律的通用推荐。",
    prompt: "Give me 5 creative gift ideas under $100 for an outdoorsy dad who has everything, and 5 thoughtful gift ideas under $100 for a mom who loves gardening and cozy weekends."
  },
  {
    n: 39, ch: "life", tag: "Shopping",
    title: "用 Universal Cart 跨店托管心愿单、优惠码与信用卡返现",
    desc: "把不同零售商的心仪商品收进同一个 Universal Cart，实时接收降价与补货提醒，结账前还可经 Google Wallet 挑选权益最优的支付卡。",
    prompt: ""
  },
  {
    n: 40, ch: "life", tag: "Shopping",
    title: "用 Price Insights 横向比价并开启实时降价推送",
    desc: "在 Google 点击任意商品查看当前售价处于低位、常规还是高位，随后勾选「Track price」即可主动接收降价通知，避免漏看邮件。",
    prompt: ""
  },
  {
    n: 41, ch: "life", tag: "Gemini Home",
    title: "开启连续对话，家里免反复喊“Hey Google”",
    desc: "在 Google Home 开启 Continued Conversation，Gemini 会记住上下文并过滤环境杂音，全家人都可在支持语种内连续追问。",
    prompt: "Hey Google, what's the news today? — Tell me more about the second story."
  },
  {
    n: 42, ch: "life", tag: "AI Mode",
    title: "拍一张客厅照片，让 AI Mode 给出软装与家具尺寸建议",
    desc: "上传房间照片并附上墙面宽度等关键尺寸，直接获取风格匹配的沙发、配色与布局调整方案。",
    prompt: "Based on my living room, what kind of couch would you recommend? The wall is 84 inches wide."
  },
  {
    n: 43, ch: "life", tag: "Gemini App",
    title: "上传自拍与商品截图，提前预览整套上身效果",
    desc: "下单前把你的照片与心仪单品截图发给 Gemini，直观试看整体穿搭，还能随口要求把上衣换成另一种颜色。",
    prompt: ""
  },
  {
    n: 44, ch: "life", tag: "Google Photos",
    title: "在 Google Photos 自动整理电子衣橱并虚拟试穿",
    desc: "Photos 可从过往照片自动归类上衣、下装与配饰建立数字衣橱；按场景拼出情绪板后，点击「Try it on」即可虚拟预演。",
    prompt: ""
  },
  {
    n: 45, ch: "life", tag: "Gemini App",
    title: "做饭救场：实时食材替代与冰箱剩菜 30 分钟改造",
    desc: "手忙脚乱缺高汤、鸡蛋或酪乳？直接询问替代方案，或报出冰箱剩菜让它 30 分钟内端出三道拿手菜。",
    prompt: "I have leftover [ingredient 1], [ingredient 2], and [ingredient 3] in the fridge. Give me 3 easy, crowd-pleasing recipes I can make with that combination in under 30 minutes."
  },
  {
    n: 46, ch: "life", tag: "Health Coach",
    title: "Google Health Coach 动态适配你的健身、睡眠与伤病计划",
    desc: "覆盖 Pixel Watch 与 Fitbit（及部分第三方设备），订阅 Google Health Premium 后可获健身、睡眠、营养与周期追踪主动洞察，并随时点击 Ask Coach 调整周计划。",
    prompt: ""
  },
  {
    n: 47, ch: "life", tag: "YouTube",
    title: "用 Ask YouTube 与 Ask Music 按情绪定制主页与播客周报",
    desc: "按当下心情打造专属 YouTube 推荐流，通过 Ask Music 发掘新歌，还能用 Podcast Lineup 获取精选每周播客摘要。",
    prompt: ""
  },

  // ---------- CH 06: 旅行规划与实时导航 (48–55) ----------
  {
    n: 48, ch: "travel", tag: "AI Mode",
    title: "把零碎想法倒进 Canvas，一键生成可调旅行路书",
    desc: "在 AI Mode 点 + 选择 Canvas，倾倒同行人数、预算、节奏与宠物友好等偏好，右侧即生成含航班、酒店与每日停靠点的草案并支持多轮精修。",
    prompt: ""
  },
  {
    n: 49, ch: "travel", tag: "Eyewear",
    title: "智能眼镜长按镜腿：70+ 语言耳边同传与语音导航",
    desc: "长按镜架触控板说出「start live translation」，即可借助 Google 翻译在耳边收听超 70 种语言的实时传译，也能语音设定目的地听取步行/骑行/驾车指引。",
    prompt: "Start live translation."
  },
  {
    n: 50, ch: "travel", tag: "Google Flights",
    title: "用 Flight Deals 模糊描述理想假期，搜刮特价直飞",
    desc: "时间或目的地灵活时，打开 Google Flights 左上角 Flight Deals 直接描述偏好，实时跨数百家航司与订票平台挖掘意想不到的好价机票。",
    prompt: "Week-long trip this winter to a city with great food, nonstop only."
  },
  {
    n: 51, ch: "travel", tag: "Ask Maps", featured: true,
    title: "基于 3 亿地点库的 Ask Maps，用口语搞定复杂出行问答",
    desc: "融合 Gemini 与 3 亿条鲜活地点信息，直接问出复合条件（如今晚仍亮灯的免费网球场），出发前同步送上 Know Before You Go 贴士、天气与停车信息。",
    prompt: "Is there a public tennis court with lights on that I can play at tonight?"
  },
  {
    n: 52, ch: "travel", tag: "Ask Maps",
    title: "几秒钟从数百个收藏图钉里筛出此刻有位的好店",
    desc: "不必再翻遍 Google Maps 收藏列表，直接让 Ask Maps 检索已收藏清单并核验实时空位。",
    prompt: "Which spots saved in my lists have availability for five people in the next 30 minutes?"
  },
  {
    n: 53, ch: "travel", tag: "Google Maps",
    title: "驾车、步行或骑行途中免手问答与沿途探索",
    desc: "导航时直接向 Gemini 询问沿途停靠点、所处街区、附近高分餐厅或分享预计抵达时间，无需停车打字。",
    prompt: "OK Google, what neighborhood am I in? What are top-rated restaurants nearby?"
  },
  {
    n: 54, ch: "travel", tag: "Gemini App",
    title: "设定日预算，让 Gemini 并排对比多种旅行风格",
    desc: "给出每日或总预算上限，一次输出露营自驾、独行疗愈与穷游背包三个版本，轻松权衡体验与花费。",
    prompt: "Create a 5-day camping and national park itinerary in the Southwest for around $350 a day — and give me variations for a solo wellness retreat and for budget backpacking."
  },
  {
    n: 55, ch: "travel", tag: "AI Mode",
    title: "在 AI Mode 中直接一句话盯紧机票价格变动",
    desc: "描述出发地、目的地与时间后直接委托监控，票价波动时将自动发送邮件提醒。",
    prompt: "Track these flight prices for me."
  },

  // ---------- CH 07: 影像魔法与视觉创作 (56–61) ----------
  {
    n: 56, ch: "media", tag: "Google Photos",
    title: "用 Video Remix 一键给日常短片换上油画或电影光影",
    desc: "在 Google Photos 的 Create 标签页打开 Video Remix（由 Gemini Omni 驱动），几秒实现电影级重打光、替换平淡背景，或叠加水彩、手绘草图与油画效果。",
    prompt: ""
  },
  {
    n: 57, ch: "media", tag: "Google Photos",
    title: "智能卡点视频剪辑器，自动踩准背景音乐节拍",
    desc: "同样位于 Create 标签页的「video maker」，选定素材与模板后描述想要的集锦氛围，即可自动按配乐鼓点完成剪辑卡点。",
    prompt: ""
  },
  {
    n: 58, ch: "media", tag: "Ask Photos",
    title: "像聊天一样开口修图，支持复杂多步调整",
    desc: "无论是随口说「修得更好看些」，还是指定「去掉镜片反光并把眼睛修成睁开」，Ask Photos 都能一步步帮你完成精修。",
    prompt: "Remove the reflections and open my eyes."
  },
  {
    n: 59, ch: "media", tag: "Google Photos",
    title: "开启 2026 年度回顾，解锁趣味主题与配乐",
    desc: "打开 Photos 顶部的 2026 Recap，Gemini 会自动编排精选故事、幽默主题（如“你不知不觉就达标的隐藏职业”）与专属配文，分享前可自由替换照片与配乐。",
    prompt: ""
  },
  {
    n: 60, ch: "media", tag: "Nano Banana",
    title: "结合个人相册与偏好，免上传直出专属生活感图像",
    desc: "连接 Personal Intelligence 与 Google 应用后，简短提示词即可直接调用你的喜好与相册素材创作个性化画面。",
    prompt: "Create a picture of my desert island essentials."
  },
  {
    n: 61, ch: "media", tag: "Nano Banana 3", featured: true,
    title: "Nano Banana 3 精准局部重绘、十六进制换色与透明贴纸",
    desc: "只选中画面里的某一个局部（如外套、招牌或产品）单独修改，其余像素纹丝不动；还支持用精确十六进制色号重新上色，或直出透明背景贴纸。",
    prompt: ""
  },

  // ---------- CH 08: 隐私安全与数字健康 (62–70) ----------
  {
    n: 62, ch: "safety", tag: "Family Link",
    title: "对话式调整家长控制：一句锁手机或奖励半小时",
    desc: "在 Ask Family Link 中直接聊天查看孩子设备使用习惯并实时下发规则，无需在层层设置菜单里翻找。",
    prompt: "Lock Alex's phone for dinner. / Adjust downtime to 8 p.m. / Grant 30 minutes of bonus screen time."
  },
  {
    n: 63, ch: "safety", tag: "SynthID", featured: true,
    title: "用 SynthID Detector 一键检测 AI 生成或篡改内容",
    desc: "上传任意图片、视频或音频片段，即可核验其中是否携带来自 Google 或合作 AI 工具嵌入的 SynthID 数字水印。",
    prompt: ""
  },
  {
    n: 64, ch: "safety", tag: "Ad Center",
    title: "点开广告三点菜单，查明金主身份与 AI 制作披露",
    desc: "在搜索、YouTube 或 Discover 广告旁点击三点图标即可核查广告主认证及是否使用生成式 AI 制作；还可随时前往 My Ad Center 限制敏感主题。",
    prompt: ""
  },
  {
    n: 65, ch: "safety", tag: "Security",
    title: "两分钟安全体检，清理第三方授权并切换通行密钥",
    desc: "定期运行 Google Security Checkup 查看已登录设备、移除闲置第三方应用授权，并启用 passkeys（通行密钥）彻底抵御钓鱼网站骗取密码。",
    prompt: ""
  },
  {
    n: 66, ch: "safety", tag: "Ad Safety",
    title: "识别新型诈骗广告，Gemini 已拦截超 99% 违规广告",
    desc: "去年 Gemini 协助 Google 在展示前即拦截了超 99% 的违规广告。遇到好得不真实的优惠务必核对网址，并通过三点菜单举报可疑广告。",
    prompt: ""
  },
  {
    n: 67, ch: "safety", tag: "Pixel 11",
    title: "Pixel 11 由 Gemini 对话式代接陌生来电",
    desc: "遇陌生号码呼入时轻点代接，Gemini 会用自然口语追问对方来意并在屏幕上实时滚动转写文本，由你从容决定接听还是挂断。",
    prompt: ""
  },
  {
    n: 68, ch: "safety", tag: "Lens / Circle",
    title: "用 Circle to Search 或 Lens 识别可疑诈骗短信",
    desc: "收到奇怪短信先别急着点链接：Android 长按导航栏用圈选即搜圈住短信，或 iOS/Android 截图后用 Google App 内 Lens 打开，立刻获取 AI 防诈研判与处置建议。",
    prompt: ""
  },
  {
    n: 69, ch: "safety", tag: "Android 17",
    title: "Android 17 系统设置内建 PIN 保护的家长控制",
    desc: "升级至 Android 17 后，无需额外应用即可在系统设置中用 PIN 锁保护每日屏幕时长、夜间休眠锁屏、Play 商店内容分级及指定应用限流或屏蔽。",
    prompt: ""
  },
  {
    n: 70, ch: "safety", tag: "Account",
    title: "指定最多 10 位信任联系人，防手机丢失锁死账号",
    desc: "通过 Recovery Contacts 添加最多 10 位亲友在你无法登录时协助验证身份——他们绝不会因此获得你账号或个人数据的访问权。",
    prompt: ""
  }
];
