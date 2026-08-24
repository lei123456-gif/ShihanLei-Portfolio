export const projects = [
  {
    slug: "startrace",
    title: "StarTrace",
    subtitle: "演唱会追星记录微信小程序",
    description:
      "把分散的演出信息、城市足迹与现场回忆，沉淀成可回顾、可分享的个人音乐旅程。",
    status: "Live product",
    facts: ["2026.08.14 上线", "已备案", "100+ 累计用户", "独立完成"],
    technologies: ["Vue", "UniApp", "CloudBase", "微信小程序"],
  },
  {
    slug: "robotic-hand-dataset",
    title: "Functional Degradation Robotic Hand Dataset",
    subtitle: "功能退化灵巧手抓取数据集",
    description:
      "在导师指导下开展 Isaac Gym 仿真实践，独立完成整体框架、代码实现与当前阶段的数据集构建。",
    status: "Research in progress",
    facts: ["始于 2026.05", "Isaac Gym", "已跑通数据集构建流程", "持续研究中"],
    technologies: ["DexGraspNet", "Isaac Gym", "Simulation", "Dataset Pipeline"],
  },
] as const;

export const timeline = [
  { date: "2025.09", title: "进入安徽大学", text: "开始人工智能专业本科学习。" },
  { date: "2025", title: "探索产品与代码", text: "将 AI 学习、软件开发和产品设计放进同一条成长路径。" },
  { date: "2025–26", title: "构建 StarTrace", text: "从需求、设计、开发到上线，独立完成真实产品闭环。" },
  { date: "2026.05", title: "走进机器人仿真", text: "开始功能退化灵巧手抓取数据集科研实践。" },
] as const;

export const skills = {
  Programming: ["Python", "JavaScript", "TypeScript"],
  Frontend: ["Vue", "UniApp", "微信小程序"],
  AI: ["Machine Learning", "数据分析", "Isaac Gym"],
  Making: ["产品设计", "UI/UX", "视频剪辑"],
} as const;
