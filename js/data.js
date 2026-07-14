/* ============================================================
   data.js — Application Data (global APP_DATA)
   Foundation phase: data only. Interactivity added later.
   ============================================================ */

const APP_DATA = {
  /* ---------- Global Image Library ---------- */
  images: {
    aiInterviewer: "image/aiInterviewer.png",
    jdParse: "image/jdParse.png",
    dialogue: "image/dialogue.png",
    scoring: "image/scoring.png",
    progress: "image/progress.png",
    microphone: "image/microphone.png",
    report: "image/report.png",
    trophy: "image/trophy.png",
    heroBg: "image/heroBg.png",
    historyClock: "image/historyClock.png",
    logo: "image/logo.png",
  },

  /* ---------- Job Templates ---------- */
  jobs: [
    {
      id: "frontend",
      title: "前端工程师",
      icon: "image/frontend.png",
      jd:
        "【前端工程师】\n" +
        "岗位职责：\n" +
        "1. 负责公司核心产品 Web 前端开发，与产品、设计、后端紧密协作交付高质量页面；\n" +
        "2. 参与前端架构设计与组件库建设，持续提升研发效率与页面性能；\n" +
        "3. 主导复杂业务模块的方案设计与落地，保障可维护性与可扩展性；\n" +
        "4. 关注线上用户体验，持续监控并优化首屏加载、交互流畅度与稳定性。\n" +
        "任职要求：\n" +
        "1. 精通 HTML / CSS / JavaScript，深入理解原型链、闭包、事件模型与异步编程；\n" +
        "2. 熟练使用 React 或 Vue 全家桶，理解其响应式原理与组件化思想；\n" +
        "3. 熟悉前端工程化、模块化，掌握 Webpack / Vite 等构建工具；\n" +
        "4. 具备性能优化、跨端开发与 TypeScript 实战经验者优先；\n" +
        "5. 良好的沟通协作能力与工程素养，能独立 Owner 一个业务方向。",
      keywords: [
        "JavaScript",
        "React",
        "Vue",
        "HTML/CSS",
        "前端工程化",
        "性能优化",
        "跨端开发",
        "TypeScript",
      ],
      questions: [
        {
          id: 1,
          text:
            "请做一个简单的自我介绍，重点说说你为什么选择前端方向？",
          dimension: "confidence",
        },
        {
          id: 2,
          text:
            "你在简历中提到了 React 项目经验，请用 STAR 法则详细描述一个你主导的前端项目，包括你遇到的最大技术挑战和解决方案。",
          dimension: "professional",
          followups: [
            {
              trigger: ["项目", "挑战", "困难"],
              text:
                "你刚才提到的挑战很有意思。如果现在让你重新做一次，你会采取什么不同的方案？为什么？",
            },
            {
              trigger: ["性能", "优化", "加载"],
              text:
                "你提到了性能相关的内容。请具体说说你是如何衡量优化效果的？用了哪些工具和指标？",
            },
          ],
        },
        {
          id: 3,
          text:
            "请解释一下浏览器从输入 URL 到页面渲染的完整过程，并说说在这个过程中前端可以做哪些优化？",
          dimension: "professional",
          followups: [
            {
              trigger: ["缓存", "渲染", "重绘"],
              text:
                "你提到了渲染相关的内容。请说说重绘和重排的区别？在日常开发中你是如何避免不必要的重排的？",
            },
          ],
        },
        {
          id: 4,
          text:
            "如果让你从零搭建一个前端工程化体系，你会如何设计？包括构建工具、代码规范、CI/CD 等方面。",
          dimension: "logic",
          followups: [
            {
              trigger: ["webpack", "vite", "构建"],
              text:
                "你提到了构建工具。请对比一下 Webpack 和 Vite 的核心差异，以及在什么场景下你会选择哪一个？",
            },
          ],
        },
        {
          id: 5,
          text:
            "在过去的工作中，你遇到过和团队成员（产品、设计、后端）意见不一致的情况吗？你是如何处理的？",
          dimension: "confidence",
          followups: [
            {
              trigger: ["沟通", "讨论", "妥协"],
              text:
                "听起来你在沟通方面有一些经验。请举一个具体的例子，说说你是如何说服他人接受你的技术方案的？",
            },
          ],
        },
      ],
    },
    {
      id: "pm",
      title: "产品经理",
      icon: "image/pm.png",
      jd:
        "【产品经理】\n" +
        "岗位职责：\n" +
        "1. 负责产品规划与设计，主导从需求发现到上线全流程；\n" +
        "2. 深入理解用户与业务，通过用户研究、数据分析持续挖掘增长机会；\n" +
        "3. 与研发、设计、运营协同推进项目落地，对最终结果负责；\n" +
        "4. 制定产品路线图与优先级，平衡短期收益与长期价值。\n" +
        "任职要求：\n" +
        "1. 本科及以上学历，3 年以上互联网产品经验；\n" +
        "2. 具备用户研究、需求分析能力，能输出高质量 PRD 与原型；\n" +
        "3. 熟悉产品生命周期管理，掌握 AB 测试与数据驱动方法；\n" +
        "4. 出色的跨团队协作与沟通能力，有商业 Sense。",
      keywords: [
        "用户研究",
        "需求分析",
        "产品规划",
        "数据分析",
        "原型设计",
        "项目管理",
        "AB测试",
        "商业Sense",
      ],
      questions: [
        {
          id: 1,
          text:
            "请做一个自我介绍，重点说说你的产品思维是如何培养的？",
          dimension: "confidence",
        },
        {
          id: 2,
          text:
            "请用 STAR 法则描述一个你主导的产品项目，从需求发现到上线全流程。你在其中扮演了什么角色？",
          dimension: "professional",
          followups: [
            {
              trigger: ["需求", "用户", "调研"],
              text:
                "你提到了需求相关的内容。请问你是如何区分真实需求和伪需求的？有没有遇到过需求被推翻的情况？",
            },
            {
              trigger: ["数据", "指标", "AB测试"],
              text:
                "你提到了数据。请具体说说你关注的北极星指标是什么？如何通过数据驱动产品迭代？",
            },
          ],
        },
        {
          id: 3,
          text:
            "如果让你设计一个面向老年人的社区团购产品，你会从哪些维度思考？请说说你的分析框架。",
          dimension: "logic",
          followups: [
            {
              trigger: ["场景", "用户", "痛点"],
              text:
                "你提到了用户痛点。请说说你会用什么方法去验证这些痛点是真实存在的？",
            },
          ],
        },
        {
          id: 4,
          text:
            "当研发说你的需求做不了，或者工期不够时，你通常如何处理？请举一个具体例子。",
          dimension: "confidence",
          followups: [
            {
              trigger: ["优先级", "妥协", "MVP"],
              text:
                "你提到了优先级。请问你是如何制定需求优先级的？有没有自己的一套方法论？",
            },
          ],
        },
        {
          id: 5,
          text:
            "请说说你最近关注的行业趋势，以及你认为未来一年产品经理这个角色会发生什么变化？",
          dimension: "professional",
          followups: [
            {
              trigger: ["AI", "人工智能", "大模型"],
              text:
                "你提到了 AI 相关趋势。你认为 AI 会如何改变产品经理的工作方式？产品经理需要具备哪些新能力？",
            },
          ],
        },
      ],
    },
    {
      id: "analyst",
      title: "数据分析师",
      icon: "image/analyst.png",
      jd:
        "【数据分析师】\n" +
        "岗位职责：\n" +
        "1. 负责业务数据分析与洞察，为决策提供数据支持；\n" +
        "2. 搭建并维护业务指标体系，设计并解读 AB 测试；\n" +
        "3. 输出分析报告与可视化看板，推动业务增长与效率提升；\n" +
        "4. 与业务、产品、研发协同，将分析结论转化为可落地的行动建议。\n" +
        "任职要求：\n" +
        "1. 统计学 / 数学 / 计算机相关专业，3 年以上数据分析经验；\n" +
        "2. 熟练 SQL / Python / R，具备扎实的统计学基础；\n" +
        "3. 具备业务 Sense 与数据可视化能力，熟练使用 Tableau / PowerBI；\n" +
        "4. 良好的沟通能力，能把复杂分析讲清楚。",
      keywords: [
        "SQL",
        "Python",
        "统计学",
        "数据可视化",
        "AB测试",
        "业务洞察",
        "数据建模",
        "Excel",
      ],
      questions: [
        {
          id: 1,
          text:
            "请做一个自我介绍，重点说说你为什么对数据分析感兴趣？",
          dimension: "confidence",
        },
        {
          id: 2,
          text:
            "请用 STAR 法则描述一个你通过数据分析解决业务问题的案例。你的分析思路是什么？",
          dimension: "professional",
          followups: [
            {
              trigger: ["指标", "数据", "分析"],
              text:
                "你提到了分析过程。请问你是如何确保数据质量的？有没有遇到过数据异常的情况，你是如何排查的？",
            },
            {
              trigger: ["结论", "建议", "业务"],
              text:
                "你提到了业务建议。请问业务方最终采纳了你的建议吗？如果没有，你觉得原因是什么？",
            },
          ],
        },
        {
          id: 3,
          text:
            "请解释一下 AB 测试的原理，并说说在什么情况下 AB 测试不适用？你会用什么替代方案？",
          dimension: "logic",
          followups: [
            {
              trigger: ["样本", "显著性", "统计"],
              text:
                "你提到了统计学相关概念。请问如何确定 AB 测试需要的最小样本量？如果样本量不够怎么办？",
            },
          ],
        },
        {
          id: 4,
          text:
            "给你一份电商用户行为数据，你会从哪些维度分析用户流失原因？请说说你的分析框架。",
          dimension: "logic",
          followups: [
            {
              trigger: ["漏斗", "留存", "路径"],
              text:
                "你提到了分析维度。请问你会用什么可视化方式向非技术的业务团队展示你的分析结果？",
            },
          ],
        },
        {
          id: 5,
          text:
            "你平时用过哪些数据分析工具和编程语言？请说说你的技术栈和你最擅长的工具。",
          dimension: "professional",
          followups: [
            {
              trigger: ["Python", "SQL", "工具"],
              text:
                "你提到了 Python/SQL。请说说你在实际工作中是如何处理大数据量查询性能问题的？",
            },
          ],
        },
      ],
    },
  ],

  /* ---------- Preset History Records ---------- */
  history: [
    {
      date: "2026-07-12",
      jobTitle: "前端工程师",
      totalScore: 6.8,
      dimensions: { logic: 7, professional: 6, confidence: 7, star: 7.2 },
      summary: "逻辑清晰但专业深度不足，STAR 法则运用待加强",
    },
    {
      date: "2026-07-13",
      jobTitle: "前端工程师",
      totalScore: 7.5,
      dimensions: { logic: 7.5, professional: 7, confidence: 8, star: 7.5 },
      summary: "相比上次有明显进步，自信度提升明显",
    },
    {
      date: "2026-07-14",
      jobTitle: "产品经理",
      totalScore: 8.2,
      dimensions: { logic: 8, professional: 8.5, confidence: 8, star: 8.3 },
      summary: "产品思维出色，案例分析深入",
    },
  ],

  /* ---------- Dimension Definitions ---------- */
  dimensions: [
    {
      key: "logic",
      name: "逻辑表达",
      color: "#0369A1",
      description: "回答的结构性、条理性与逻辑推演能力",
    },
    {
      key: "professional",
      name: "专业深度",
      color: "#0EA5E9",
      description: "专业知识储备与技术/业务深度",
    },
    {
      key: "confidence",
      name: "沟通自信",
      color: "#16A34A",
      description: "表达的自信度、语气的坚定程度与沟通感染力",
    },
    {
      key: "star",
      name: "STAR 结构",
      color: "#F59E0B",
      description: "情境-任务-行动-结果结构的完整性与具体性",
    },
  ],

  /* ---------- Scoring Suggestions per Dimension ---------- */
  suggestions: {
    logic: {
      high:
        "逻辑表达出色，回答条理清晰，能够分点论述并有效总结。",
      mid:
        "逻辑基本清晰，建议在回答时先亮明观点，再用「第一、第二、第三」结构化展开。",
      low:
        "逻辑表达需要加强，建议使用 STAR 法则或「总-分-总」结构组织回答。",
    },
    professional: {
      high:
        "专业深度优秀，能结合实际经验深入分析技术/业务细节。",
      mid:
        "专业基础扎实，建议在回答中加入更多具体的项目数据和量化成果。",
      low:
        "专业深度有待提升，建议针对岗位核心要求补充相关知识储备。",
    },
    confidence: {
      high:
        "沟通自信从容，表达坚定有力，能给面试官留下深刻印象。",
      mid:
        "表达较为自然，建议减少犹豫语气词，回答时保持眼神接触（模拟中体现为回答的果断程度）。",
      low:
        "沟通自信需要加强，建议多练习自我介绍和项目陈述，减少不确定语气。",
    },
    star: {
      high:
        "STAR 结构运用纯熟，情境、任务、行动、结果四要素完整且有量化数据。",
      mid:
        "基本具备 STAR 意识，建议在「行动」环节更具体，在「结果」环节加入量化指标。",
      low:
        "STAR 结构需要重点练习，建议每个项目回答都按情境-任务-行动-结果四步展开。",
    },
  },

  /* ---------- Excellent Answer Example ---------- */
  excellentAnswer:
    "【优秀回答示例 - 项目经验题】\n\n" +
    "「在我上一段实习中（情境），我负责公司电商首页的性能优化（任务）。" +
    "我通过 Lighthouse 分析发现主要瓶颈在于首屏加载时大量未优化的图片资源，" +
    "于是我引入了懒加载方案，并配合 WebP 格式转换和 CDN 边缘缓存，" +
    "将首屏加载从 4.2 秒降至 1.8 秒（行动）。" +
    "最终页面跳出率下降了 23%，用户平均停留时长增加了 1.5 分钟，" +
    "这个方案后来被推广到其他核心页面（结果）。」",

  /* ---------- Scenario Cards (Home page) ---------- */
  scenarios: [
    {
      title: "收到面试通知后",
      description: "上传 JD，当晚模拟 3 轮，第二天从容上阵",
      iconKey: "report",
    },
    {
      title: "每天睡前 15 分钟",
      description: "快速模拟一轮，保持面试状态",
      iconKey: "microphone",
    },
    {
      title: "模拟结束后",
      description: "查看 AI 评分报告，针对性改进",
      iconKey: "scoring",
    },
    {
      title: "求职焦虑时",
      description: "深夜练一轮，练完心里踏实",
      iconKey: "progress",
    },
  ],

  /* ---------- Capabilities (Home page) ---------- */
  capabilities: [
    {
      title: "JD 智能解析",
      description: "输入岗位 JD，AI 自动提取能力模型，生成定制化面试题库",
      iconKey: "jdParse",
    },
    {
      title: "对话式追问",
      description: "AI 面试官实时追问，模拟真实面试的连环压力测试",
      iconKey: "dialogue",
    },
    {
      title: "多维评分",
      description: "逻辑、专业、自信、STAR 四维度专业评分，精准定位薄弱环节",
      iconKey: "scoring",
    },
    {
      title: "进步追踪",
      description: "每次模拟都有记录，进步趋势可视化，薄弱维度一目了然",
      iconKey: "progress",
    },
  ],

  /* ---------- Comparison Data (Home page) ---------- */
  comparison: {
    traditional: [
      "真人模拟面试 500 元/次",
      "需要预约时间",
      "反馈主观不统一",
      "通用题库无法定制",
      "练完没有记录",
    ],
    ai: [
      "无限次免费模拟",
      "随时打开随时练",
      "AI 评分标准统一客观",
      "上传 JD 即生成定制题库",
      "每次模拟进步可视化",
    ],
  },
};

/* ---------- Make available globally ---------- */
if (typeof window !== "undefined") {
  window.APP_DATA = APP_DATA;
}
