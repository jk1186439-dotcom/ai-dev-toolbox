# AI开发工作台

原创单页应用（2026-12-28），不是工具导航站，而是开发时直接能用的工作台：生成清单、勾选进度、复制指令与模板。蓝白配色（主色 `#1677FF`），响应式适配手机，勾选进度保存在浏览器 localStorage。

## 功能模块

1. **深度思考**：输入任务 + 类型（开发 / 修 Bug / UI / 研究），生成分步思考清单（开发 10 步、修 Bug 10 步、UI 10 步、研究 7 步），可勾选，并生成可复制的 AI 指令。
2. **开发规范库**：规划 / TDD / 系统调试 / 代码审查 / 完成前验证五组规范，每组 5 条可勾选，带总进度条与 localStorage 保存。
3. **UI 设计**：6 种风格配色生成器（校园蓝白 / 科技深蓝 / 温暖橙 / 极简黑白 / 清新绿 / 梦幻紫），色块点击复制 HEX，按钮 / 卡片 / 输入框实时换色预览，可复制 CSS 变量，附规范速查表（字号、间距、圆角、触控 44px、对比度 4.5:1、响应式、动画、反模式）。
4. **文档查询**：选 Context7 / Microsoft Learn / DeepWiki + 库名 + 主题，生成可复制的查询步骤，附常用库速查表。
5. **微信小程序**：12 步工作流可勾选保存进度；官方 CLI 命令表（open / preview / auto-preview / upload / build-npm / cache / islogin）；常见错误表（semi-colon 三元与 CSS 变量、wx:key *this、底栏点不动、顶栏被 JS 覆盖 theme、横向滚动、组件 js 缺失）。
6. **浏览器自动化**：测试用例生成器（冒烟 / 流程 / 性能）可复制，附性能检查清单可勾选。
7. **记忆规范**：输入项目名生成 AGENTS / BUGS / CHANGELOG / TASKS 四份模板可逐份复制，附目录规范表。
8. **工具状态**：已接入验证 6 / 已安装未验证 2 / 融入规范 3 / 等待授权 3 / 需 API key 2 / Skills 3563，能力 pill 一览。

顶部支持导航切换与关键词搜索定位到模块。

## 使用

直接打开 `index.html`，或访问 GitHub Pages 在线版。无构建步骤、无外部依赖。

## 出处与许可

方法原创整理，未复制各项目代码；借鉴自 Superpowers、UI UX Pro Max、Sequential Thinking、Context7、Microsoft Learn、DeepWiki、Playwright、Chrome DevTools、Memory、Filesystem 及微信官方开发者工具 CLI 文档，各项目版权归其作者，许可证见各自仓库。

MIT
