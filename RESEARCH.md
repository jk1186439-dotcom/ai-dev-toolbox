# AI Dev Toolbox V2 — 参考项目研究

> 调研日期：2026-12-28（Asia/Shanghai）
> 方法：`browser.search` 检索各仓库 GitHub 页面 / README / LICENSE 摘要及第三方核查页。许可证与用途以检索到的仓库信息为准；未逐行核对每个 LICENSE 全文，正式复制代码/素材前仍应打开原仓库 LICENSE 复核。查不到或来源不一致处标注「不确定」，不虚构。
> V2 前提：静态单页站，GitHub Pages 无构建（no build step），原生 HTML/CSS/JS。原则：**借鉴方法，不盲装依赖**；搜索同义词+模糊、拖拽排序、动效均用原生 JS + CSS / Web Animations API（WAAPI）实现。

## 结论速览

| 项目 | 许可证（检索结果） | 静态单页适配 | V2 决定 |
|---|---|---|---|
| motiondivision/motion | MIT（Motion+ 为付费层） | JS 版可 CDN，但偏 React 生态 | 借鉴动效方法，不引入 |
| DavidHDev/react-bits | MIT + Commons Clause（不可转售组件本身） | 否（React/Next 组件目录） | 只借鉴视觉灵感，不复制代码 |
| magicuidesign/magicui | MIT（Pro 付费） | 否（React+TS+Tailwind+Motion） | 借鉴效果类型，原生重写 |
| shadcn-ui/ui | MIT | 否（React+Tailwind，copy-in 模式） | 借鉴设计系统/无障碍/命令面板思路 |
| lucide-icons/lucide | ISC（Feather 衍生图标为 MIT） | 是（内联 SVG 最适合） | 可少量内联 SVG，保留许可证声明；不装包 |
| krisk/Fuse | Apache-2.0 | 是（零依赖、浏览器可用） | 借鉴加权模糊评分，原生实现；不引入 |
| lucaong/minisearch | MIT | 是（零依赖、内存索引） | 借鉴前缀/模糊/字段加权/排序，原生实现；不引入 |
| SortableJS/Sortable | MIT | 是（无框架、触摸支持） | 借鉴拖拽交互细节，原生 Pointer/HTML5 DnD 实现；不引入 |
| obra/superpowers | MIT | 不适用（Agent 技能/方法论，非运行时库） | 借鉴开发流程（先规格、计划、TDD、审查） |
| nextlevelbuilder/ui-ux-pro-max-skill | MIT（另有 Premium） | 不适用（Agent 设计技能/数据库） | 借鉴「先定设计系统再写码」检查清单 |
| f/awesome-chatgpt-prompts | 现更名 f/prompts.chat；双许可证：代码 MIT、提示词内容 CC0-1.0（见下） | 内容可静态化 | 借鉴提示词分类/收藏/搜索信息架构；引用内容须注明 CC0 来源 |
| microsoft/playwright | Apache-2.0（.NET 绑定为 MIT，检索来源如此称；核心为 Apache-2.0） | 不进生产页（开发期测试工具） | 仅作本地/CI 测试借鉴，不打进站点 |

---

## 1. motiondivision/motion

- 链接：https://github.com/motiondivision/motion
- **许可证**：MIT。检索结果中 README 明示「Motion is MIT licensed」；另有 Motion+ 付费层（一次性 Personal / 按席位 Business，含 Cursor、Ticker 等高级 API 与示例），付费内容不在 MIT 范围内，不可当作免费素材使用。
- **用途**：现代动画库，原 Framer Motion，现提供 React（`motion/react`）、原生 JavaScript、Vue 版本；覆盖手势、布局动画、滚动联动等。
- **设计/交互借鉴点**：
  - 动效要有物理感与目的性：入场用短距离位移+淡入、状态切换用布局过渡（FLIP 思路），而非全站乱飘。
  - `prefers-reduced-motion` 降级、只动画 `transform`/`opacity` 以保性能。
  - 交互反馈即时：hover/press 的微缩放、拖拽时的弹性回位。
- **静态单页适配**：其 JS 版理论上可经 CDN/ESM 引入、无需构建；但完整能力与文档重心在 React，引入会增加体积与版本维护面，V2 所需动效（入场、筛选过渡、拖拽占位、抽屉/弹窗）原生可达。
- **采用决定**：**借鉴方法，不引入依赖。** 用 CSS transition/keyframes + WAAPI（`element.animate`）实现：列表筛选 FLIP、卡片入场 stagger、弹窗缩放淡入；统一时长/缓动 token（如 160–240ms、ease-out），并尊重 reduced-motion。

## 2. DavidHDev/react-bits

- 链接：https://github.com/DavidHDev/react-bits
- **许可证**：**MIT + Commons Clause**。README 明示「MIT + Commons Clause, free for personal and commercial use」；Commons Clause 限制：可用于个人/商业产品，但**不得出售、转授权或再分发组件本身**（含打包、移植版）。GitHub 许可证识别为 Other/NOASSERTION，正因附加条款。部分效果改编自 Paper Shaders（Apache-2.0）、Shaders.com（MIT）——若真复制还需追溯上游。不确定：每个组件各自的第三方依赖（GSAP/Motion/Three.js 等）需逐个核对，本次未逐个查。
- **用途**：220+ 动画/交互 React 组件目录（文字动画、动画、组件、微交互、背景），每组件提供 JS/TS × CSS/Tailwind 四种变体，copy-in 分发（shadcn registry/jsrepo），另有付费 Pro。
- **设计/交互借鉴点**：
  - 文字入场（逐字/模糊揭示）、磁吸/聚光 hover、边框流光、背景网格/渐变——适合做「第一眼记忆点」，但工具站应克制：只在 Hero/空状态/强调卡用一处。
  - 每组件带 live demo + 参数控件的呈现方式，启发 V2 工具卡片「预览即说明」。
- **静态单页适配**：否。React/Next 组件，部分依赖 GSAP/Three.js 等，无构建静态页无法直接用；移植代码还受 Commons Clause 再分发限制约束（V2 若开源分发需特别谨慎）。
- **采用决定**：**只借鉴视觉灵感，不复制代码、不引入依赖。** 需要的聚光 hover、渐变边框、文字揭示用原生 CSS（radial-gradient 跟随指针变量、background-clip、WAAPI 分字动画）重写，并控制性能与眩晕风险。

## 3. magicuidesign/magicui

- 链接：https://github.com/magicuidesign/magicui
- **许可证**：MIT（「Licensed under the MIT license」）；Magic UI Pro 为付费模板/区块，不在 MIT 范围。
- **用途**：面向 Design Engineer 的动画组件/效果库，React + TypeScript + Tailwind CSS + Motion，经 shadcn registry copy-in（如 `npx shadcn@latest add @magicui/marquee`）；典型件：Marquee、Bento Grid、Animated Beam、Globe、Number Ticker、Border Beam、Dock、文字闪光等，多用于落地页。
- **设计/交互借鉴点**：
  - Bento 网格组织功能入口、数字滚动（Number Ticker）呈现统计、Border Beam/闪光按钮做主 CTA 强调、Dock 式快捷栏。
  - 「复制进项目即归你所有」的组件所有权模式。
- **静态单页适配**：否（需 React/Tailwind/Motion 工具链）。效果本身多数可用 CSS 复刻：Marquee（keyframes 平移）、Number Ticker（WAAPI/ rAF 计数）、Border Beam（conic-gradient 旋转遮罩）、Bento（CSS Grid）。
- **采用决定**：**借鉴效果类型，原生重写，不引入。** V2 仅取与工具站相称者：统计数字滚动、Bento 式分类入口、主按钮微光；不用 Globe/Beam 等重装饰，避免喧宾夺主与性能损耗。

## 4. shadcn-ui/ui

- 链接：https://github.com/shadcn-ui/ui
- **许可证**：MIT。
- **用途**：可组合、无障碍、带合理默认值的组件集；不是 npm 组件包，而是 CLI 把源码 copy-in 到项目（`components/ui/`），基于 Tailwind + 无头原语（Radix/Base UI/React Aria 等多种 base），自建设计系统。
- **设计/交互借鉴点**（V2 最值得学的一家）：
  - 设计 token 化：颜色/圆角/间距用 CSS 变量，暗色模式靠变量切换；组件变体（default/outline/ghost/destructive）与尺寸分级清晰。
  - 无障碍默认：焦点环、键盘导航、ARIA、弹窗焦点陷阱与 Esc 关闭。
  - Command（⌘K 命令面板）模式：搜索+键盘上下选+回车执行，与工具箱定位天然契合。
  - 中性克制的视觉语言：细边框、低饱和、信息密度优先。
- **静态单页适配**：组件代码本身不适配（React+Tailwind）；但其 token 体系、变体命名、无障碍规范可 1:1 映射到原生 CSS。
- **采用决定**：**借鉴设计系统方法，不引入。** V2 用 CSS 变量建 token（`--bg/--surface/--border/--text/--muted/--accent/--radius` 等）、统一按钮/输入/卡片/徽章变体、实现 ⌘K 搜索面板与完整键盘/焦点管理。

## 5. lucide-icons/lucide

- 链接：https://github.com/lucide-icons/lucide
- **许可证**：ISC；其中源自 Feather 的图标为 MIT（Cole Bemis）。README 称「totally free for commercial use and personal use… licensed under the ISC License」。注意：品牌 Logo 不收录/已移除，不可指望用它拿 GitHub 等品牌图标（不确定：各版本移除清单未逐版核对）。
- **用途**：2000+ 开源 SVG 图标库，24px 网格、2px 描边、圆角端点，风格统一；提供各框架包与静态 SVG。
- **设计/交互借鉴点**：统一描边粗细/网格/圆角的图标系统；图标只作辅助识别，配文字标签，不单独承担语义。
- **静态单页适配**：**是，且内联 SVG 最佳**——零请求、可 `currentColor` 随主题变色、可控尺寸。装 npm 包或 CDN 全量引入反而浪费。
- **采用决定**：**可少量采用单个图标路径内联**（搜索、星标、拖拽手柄、复制、外部链接、分类图标等），在代码注释/页脚或 `LICENSES` 说明中保留 ISC（及 Feather 衍生 MIT）声明；**不引入整个图标包/CDN 脚本**。若某图标路径凭记忆手写而非复制，则只借鉴风格、不声称源自 Lucide，避免张冠李戴。

## 6. krisk/Fuse（Fuse.js）

- 链接：https://github.com/krisk/Fuse
- **许可证**：Apache-2.0。
- **用途**：轻量零依赖模糊搜索库（TypeScript，浏览器+Node），面向中小数据集客户端搜索；核心为 Bitap/Myers 位并行近似字符串匹配，容忍拼写错误与部分匹配；支持加权键（weighted keys）、多词 token search 与 BM25 风格 IDF 排序（新版特性，检索来源如此描述；具体版本可用性不确定，未逐版核对）。
- **设计/交互借鉴点**：
  - 字段加权：标题 > 标签/同义词 > 描述；阈值控制「宁缺毋滥 vs 容错」。
  - 匹配结果带分数排序、命中高亮；多词查询逐词匹配再聚合。
- **静态单页适配**：是（零依赖，可 CDN/单文件引入）。但 V2 数据量小（工具条目级），自研评分足够，且要叠加中文同义词/拼音/别名等业务规则，引入后仍需大量胶水。
- **采用决定**：**借鉴方法，不引入依赖。** 原生实现：归一化（小写、去空格/标点、全半角）→ 同义词表扩展（中英别名、缩写、常见错拼）→ 分级评分（精确 > 前缀 > 包含 > 子序列 > 编辑距离≤1/2 的模糊）→ 字段加权求和排序；命中词高亮。数据规模若未来涨到数千条且自研性能/质量不足，再评估引入 Fuse 并保留 Apache-2.0 声明。

## 7. lucaong/minisearch

- 链接：https://github.com/lucaong/minisearch
- **许可证**：MIT。
- **用途**：小巧的内存全文搜索引擎（浏览器+Node，零依赖），面向数据可装入内存的场景；支持精确/前缀/模糊匹配、字段 boosting、自动建议（auto-suggestion）、现代相关性排序（BM25/TF-IDF 风格，检索来源如此描述）、索引序列化 `loadJSON`。
- **设计/交互借鉴点**：
  - 「输入即搜」+ 前缀补全建议；字段 boosting 与相关性排序而非简单过滤。
  - 索引与数据分离、内存友好（移动浏览器）。
- **静态单页适配**：是。同样因数据量小、中文分词需自定（MiniSearch 默认分词对中文无空格文本不友好——此为基于其分词机制的推断，未实测，标注不确定），自研更贴合。
- **采用决定**：**借鉴方法，不引入依赖。** 借鉴：前缀优先、字段加权、建议词（热门/最近搜索+同义词提示）、结果计数与空状态引导。V2 搜索管线与 Fuse 条目合并设计（见文末方案），不重复造两套。

## 8. SortableJS/Sortable

- 链接：https://github.com/SortableJS/Sortable
- **许可证**：MIT。
- **用途**：可重排拖拽列表库，无 jQuery/框架依赖，基于原生 HTML5 Drag and Drop API；支持触摸、跨列表拖拽、移动动画、拖拽手柄（同时保留文本可选中）、智能自动滚动、多选拖拽（插件）等。检索显示其更新节奏放缓（最近推送/issue 量等为第三方来源说法，不确定，不作为决策主因）。
- **设计/交互借鉴点**：
  - 拖拽手柄与卡片点击区分离；拖拽中占位（ghost）样式、落点指示线、其他项平滑让位动画。
  - 触摸端长按/延迟启动拖拽以免与滚动冲突；边缘自动滚动。
  - 拖拽结果持久化（顺序存 localStorage）+ 「恢复默认顺序」出口。
- **静态单页适配**：是（单文件即可）。但 V2 只需单列表（收藏/常用工具）排序，原生 Pointer Events 实现可同时覆盖鼠标+触摸、且能做 FLIP 让位动画与键盘排序（无障碍），可控性更好。
- **采用决定**：**借鉴交互细节，不引入依赖。** 原生实现：Pointer Events 拖拽（手柄触发、`touch-action:none` 仅限手柄）、占位元素+FLIP 让位、落点高亮、Esc 取消、键盘上/下移按钮或快捷键替代、顺序 localStorage 持久化与重置。若未来出现跨列看板级需求，再评估引入 SortableJS（MIT，保留声明）。

## 9. obra/superpowers

- 链接：https://github.com/obra/superpowers
- **许可证**：MIT。
- **用途**：面向编码 Agent 的技能框架 + 软件开发方法论（SKILL.md 插件集）：先头脑风暴/澄清需求→写规格→实现计划（小步任务）→TDD（红/绿）→子代理执行与代码审查→分支收尾；强调 YAGNI、DRY、完成前验证。
- **设计/交互借鉴点**：非 UI 项目，借鉴的是**开发流程**：动手前先定规格与验收、任务切小、每步可验证、审查与自测分开、「声称完成前先验证」。
- **静态单页适配**：不适用（不进运行时、不打进站点）。
- **采用决定**：**借鉴流程，不引入任何文件/依赖到站点。** V2 按此节奏：先 RESEARCH/规格 → 数据结构与搜索/拖拽/动效分模块实现 → 每模块自测（搜索用例、拖拽顺序持久化、键盘路径）→ 真机/浏览器验收后再发布。

## 10. nextlevelbuilder/ui-ux-pro-max-skill

- 链接：https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
- **许可证**：MIT（另有 Premium 付费版，含品牌/Logo/素材生成等，不在 MIT 范围）。
- **用途**：给编码 Agent 的设计智能技能：可检索的设计数据库（UI 风格、配色、字体搭配、UX 准则、图表类型、多技术栈规范）+ 搜索脚本，让 Agent 先产出设计系统（风格/配色/字体/避坑）再写界面。
- **设计/交互借鉴点**：
  - 「先定设计系统再写码」：产品类型→风格→配色→字体→间距/圆角→反模式清单，一次定版、全站一致。
  - UX 准则清单化：触控目标尺寸、对比度、焦点可见、加载/空/错误状态齐全。
- **静态单页适配**：不适用（Agent 技能，非运行时库；其数据库/脚本不进站点）。
- **采用决定**：**借鉴检查清单方法，不引入。** V2 开工前定版：中性底色+单强调色、系统字体栈（无外部字体请求，保 GitHub Pages 速度与国内可达）、4/8px 间距阶梯、卡片/按钮/输入统一圆角与边框、暗色模式变量、移动端触控≥40px、对比度与焦点环达标、空/错/加载状态齐全。不复制其数据库内容。

## 11. f/awesome-chatgpt-prompts（现 f/prompts.chat）

- 链接（检索到的现行 README）：https://raw.githubusercontent.com/f/awesome-chatgpt-prompts/main/README.md
- **许可证（注意变化）**：检索显示该项目已更名为 **prompts.chat**（f.k.a. Awesome ChatGPT Prompts），现为**双许可证**：源码与站方内容 MIT；提示词内容与数据（prompts.csv、PROMPTS.md、用户提交提示词）CC0 1.0 Universal（公共领域）。早期版本/众多 fork 标 CC0-1.0。**不确定**：旧名仓库与新名仓库的重定向/镜像关系未逐一核对；引用任何一条提示词前，以现行仓库 LICENSE 为准。
- **用途**：社区提示词库：发现、分享、收藏提示词（及 bots/teams），可自托管；本质是「角色/任务提示词」策展数据集 + 检索站。
- **设计/交互借鉴点**：
  - 提示词的信息架构：标题（角色/用途）+ 正文 + 分类/标签 + 一键复制 + 收藏；搜索按用途词而非原文。
  - 数据与呈现分离（CSV/Markdown 数据源），便于静态站直接消费。
- **静态单页适配**：内容层适配（CC0 提示词可静态收录）；其站点代码（MIT）为完整应用，不适合整站搬运。
- **采用决定**：**借鉴信息架构；如收录提示词条目，只取 CC0 内容并注明来源，不复制站点代码。** V2 若设提示词区：每条含用途标题、适用场景标签、同义词（供搜索）、一键复制、收藏；自撰条目优先，引用条目标注「来源 prompts.chat（CC0）」。不整库镜像，避免内容臃肿与质量失控。

## 12. microsoft/playwright

- 链接：https://github.com/microsoft/playwright （检索结果未直接返回该 URL 的条目，以上为仓库规范地址；许可证结论来自多个检索来源一致描述：核心 Apache-2.0）
- **许可证**：Apache-2.0（检索来源称 .NET 绑定为 MIT，核心/Python/Java 为 Apache-2.0；V2 只关心核心）。
- **用途**：微软的 Web 测试与自动化框架，单 API 驱动 Chromium/Firefox/WebKit；含 Playwright Test 运行器、自动等待（actionability checks）、隔离 BrowserContext、Trace Viewer、截图/录像、移动模拟、Codegen 等。
- **设计/交互借鉴点**：非 UI 借鉴；借鉴**验收方法**：真实浏览器跑关键路径（搜索、筛选、拖拽、复制、键盘、移动视口）、截图留证、控制台报错清零、多视口（320–430px 及桌面）回归。
- **静态单页适配**：不进生产页；仅开发期本地/CI 使用，GitHub Pages 产物不含它。
- **采用决定**：**仅作测试工具借鉴，不打进站点、不作为运行时依赖。** V2 验收清单按其思路执行（可用现有浏览器工具等价完成）；若后续建 CI，再引入 Playwright 做冒烟回归并保留 Apache-2.0 声明。

---

## V2 原生实现方案（汇总）

1. **搜索（借鉴 Fuse + MiniSearch）**
   - 数据：每条工具含 `name / aliases（中英别名、缩写）/ synonyms（同义词、场景词）/ tags / desc / category`。
   - 管线：归一化 → 同义词扩展 → 分级评分（精确 100 / 前缀 80 / 包含 60 / 子序列 40 / 编辑距离模糊 20–30，按字段权重：名称×3、别名/同义词×2.5、标签×2、描述×1）→ 多词 AND 聚合 → 分数排序（同分按收藏/常用优先）。
   - 体验：输入即搜（防抖 ~80ms）、⌘K 聚焦、命中高亮、结果计数、无结果时给同义词/热门词建议、Esc 清空；中文按字/词组包含匹配，不依赖分词库。
2. **拖拽排序（借鉴 SortableJS）**
   - Pointer Events + 手柄触发；占位+FLIP 让位（WAAPI）；落点指示；Esc 取消；键盘替代操作；顺序 localStorage 持久化 + 重置默认；触摸防滚动冲突。
3. **动效（借鉴 Motion / React Bits / Magic UI，克制版）**
   - CSS 变量统一时长/缓动；入场 stagger、筛选 FLIP、弹窗/抽屉过渡、数字滚动、主按钮微光、卡片聚光 hover（指针变量驱动）；全部只动 transform/opacity；`prefers-reduced-motion` 全量降级。
4. **设计系统（借鉴 shadcn/ui + ui-ux-pro-max 清单）**
   - Token 化变量、暗色模式、组件变体、焦点环/ARIA/键盘路径、空/错/加载状态、移动触控尺寸与对比度达标；系统字体、零外部请求（图标内联 SVG，Lucide 风格/少量 ISC 图标并声明）。
5. **内容与流程（借鉴 prompts.chat + Superpowers）**
   - 提示词/工具条目结构化数据、分类+标签+复制+收藏；引用 CC0 内容注明来源。
   - 先规格后实现、小步验证、浏览器实测截图验收后再发布（Playwright 思路）。

## 不确定项清单

- React Bits 各组件的第三方依赖与上游改编来源未逐个核对（决定不复制代码，故不阻塞）。
- Fuse 新版 token search/BM25 排序的版本可用性未逐版核对（决定原生实现，故不阻塞）。
- MiniSearch 默认分词对中文的实际效果未实测（推断不友好；决定原生实现，故不阻塞）。
- Lucide 各版本品牌图标移除清单未逐版核对（V2 不用品牌图标，故不阻塞）。
- f/awesome-chatgpt-prompts 与 f/prompts.chat 的重定向关系未逐一核对；引用内容前以现行仓库 LICENSE 复核。
- Playwright 许可证结论来自多来源一致描述，未打开其 LICENSE 全文逐行核对（仅作测试借鉴，故不阻塞）。
- 各项目 star 数/活跃度等易变数据未收录，避免过期误导。
