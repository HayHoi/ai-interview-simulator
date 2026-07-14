# 沉浸式 AI 面试模拟器

> 上传岗位 JD，AI 面试官实时追问，四维度专业评分 — 让你人生中最重要的那场对话，值得提前练习一万次。

**[在线体验](https://hayhoi.github.io/ai-interview-simulator/)** | **[GitHub 仓库](https://github.com/HayHoi/ai-interview-simulator)**

一个面向编码大赛的沉浸式 AI 面试模拟器 Web Demo（单页应用 SPA）。完整实现了五大视图的交互闭环：落地首页 → 岗位设置与 JD 解析 → 对话式模拟面试 → 多维评分报告 → 历史记录与进步追踪。

## 核心功能

1. **JD 智能解析** — 输入目标岗位 JD，AI 自动提取能力关键词，生成定制化面试题库。
2. **对话式追问** — AI 面试官基于回答实时追问，模拟真实面试的连环压力测试。
3. **多维评分** — 逻辑表达 / 专业深度 / 沟通自信 / STAR 结构四维度专业评分，雷达图可视化。
4. **进步追踪** — 每次模拟自动记录，四维度评分趋势图，薄弱环节一目了然。
5. **历史回溯** — 完整历史记录卡片，支持展开查看小结与分项得分。

## 如何运行

无需构建、无需依赖。直接用浏览器打开 `index.html` 即可：

```bash
# 方式一：直接双击 index.html

# 方式二：本地起一个静态服务器（推荐，避免字体/图片跨域限制）
python3 -m http.server 8080
# 然后访问 http://localhost:8080
```

路由采用 hash 方式：`#home` / `#setup` / `#interview` / `#report` / `#history`。

## 技术栈

- **HTML5** — 语义化结构（`header` / `nav` / `main` / `section` / `article` / `footer`）
- **CSS3** — CSS 自定义属性（Design Tokens）、Grid/Flex 布局、响应式断点
- **Vanilla JS** — 零框架、零依赖（仅 `js/data.js` 提供全局 `window.APP_DATA`）

> 图标与配图全部通过图片生成 API 动态生成，**未使用任何 emoji 字符**。加载失败时自动降级为蓝色渐变占位符。

## 设计系统

**风格定位**：Trust & Authority（信任与权威）— 严肃、专业、高端商务质感，无任何 playful 元素，无 AI 紫/粉渐变。

| Token | 值 | 用途 |
| --- | --- | --- |
| `--color-primary` | `#0369A1` | 主色（深蓝） |
| `--color-secondary` | `#0EA5E9` | 辅助色（天蓝） |
| `--color-accent` | `#16A34A` | CTA / 成功（绿） |
| `--color-background` | `#F0F9FF` | 页面背景 |
| `--color-foreground` | `#0C4A6E` | 主文字 |
| `--color-border` | `#BAE6FD` | 边框 |
| `--color-destructive` | `#DC2626` | 危险操作 |

- **字体**：Inter（Google Fonts，300/400/500/600/700）
- **间距**：8px 节奏（4 / 8 / 16 / 24 / 32 / 48 / 64px）
- **圆角**：`--radius-sm` 6px / `--radius-md` 12px / `--radius-lg` 20px / `--radius-full` 9999px
- **阴影**：柔和蓝调（`--shadow-sm` / `--shadow-md` / `--shadow-lg`）
- **过渡**：150ms / 250ms / 400ms，所有交互元素均有 hover 态
- **无障碍**：`focus-visible` 键盘焦点环、`prefers-reduced-motion` 动效降级、文本对比度 ≥ 4.5:1

## 项目结构

```
ai-interview-simulator/
├── index.html          # SPA 入口：5 个视图 + 导航 + 页脚
├── css/
│   ├── tokens.css      # 设计令牌（颜色/字号/间距/圆角/阴影/过渡/层级）
│   ├── base.css        # 重置、排版、滚动条、focus、reduced-motion、工具类
│   ├── components.css  # 按钮、卡片、标签、徽章、聊天气泡、导航、输入、动画
│   └── pages.css       # 各页面布局 + 响应式断点（1024 / 768 / 480）
├── js/
│   ├── data.js         # 全局 APP_DATA：3 个岗位模板、3 条历史、4 维度、评分建议
│   ├── app.js          # SPA 路由、导航激活、Setup 页面逻辑（模板选择/JD解析/题库预览）
│   ├── interview.js    # 对话引擎：打字机效果、关键词匹配追问、30分钟计时器、气泡组件
│   └── report.js       # 评分算法（四维加权）、Canvas 雷达图、趋势折线图、可折叠维度卡
└── README.md
```

## 视图说明

| 视图 | Hash | 说明 |
| --- | --- | --- |
| 落地首页 | `#home` | Hero、四大核心能力、传统 vs AI 对比、使用场景、CTA |
| 岗位设置 | `#setup` | 模板选择、JD 输入、AI 解析（关键词 + 题库预览） |
| 模拟面试 | `#interview` | 双栏布局：AI 面试官侧栏 + 对话流 + 输入区 |
| 评分报告 | `#report` | 综合分、雷达图、四维度折叠卡、亮点/不足、优秀回答示例 |
| 历史记录 | `#history` | 趋势图、可展开历史记录卡片 |

## 交互流程

1. **落地首页**（`#home`）— 浏览产品介绍、四大核心能力、价值对比与使用场景，点击「开始模拟面试」进入岗位设置。
2. **岗位设置**（`#setup`）— 选择预设模板（前端工程师/产品经理/数据分析师）或手动输入 JD，点击「生成面试题库」后 AI 解析能力关键词并预览题库。
3. **模拟面试**（`#interview`）— AI 面试官发起首题（打字机逐字效果），用户输入回答后 AI 根据关键词匹配发起追问，30 分钟倒计时，完成 3+ 题后自动结束。
4. **评分报告**（`#report`）— 四维雷达图（逻辑/专业/自信/STAR）、综合评分、可折叠维度详情（点评 + 改进建议）、亮点与不足、优秀回答示例。
5. **历史记录**（`#history`）— 3 条预置历史记录卡片（可展开详情）+ 四维趋势折线图。

## 技术架构

- **全局数据**：`window.APP_DATA`（jobs / history / dimensions / suggestions / excellentAnswer / images）
- **视图切换**：在 `section.view` 上增删 `.view-active` 类即可显示/隐藏，hash 路由驱动
- **模块通信**：
  - `window.currentJob` — app.js 设置，interview.js 读取
  - `window.interviewAnswers` — interview.js 设置，report.js 读取
  - `window.initInterview()` / `window.cleanupInterview()` — interview.js 暴露，app.js 调用
  - `window.renderReport()` / `window.renderHistoryList()` — report.js 暴露，app.js 调用
