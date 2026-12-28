window.PROMPTS_B=[
  {
    "id": "B001",
    "title": "微信小程序分包与预下载",
    "cat": "平台专项开发",
    "sub": "微信小程序",
    "platform": [
      "微信小程序"
    ],
    "stage": "开发",
    "stack": [
      "WXML",
      "WXSS",
      "JavaScript"
    ],
    "problem": "主包体积超限，首次打开慢",
    "why": "所有页面与资源都塞进主包，低频页面拖慢冷启动",
    "before": "全部页面注册在主包 pages",
    "after": "高频页留主包，低频页拆分包并配 preloadRule",
    "tags": [
      "分包",
      "体积"
    ],
    "keywords": [
      "subPackage",
      "preloadRule",
      "主包"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：按访问频率拆分包并配置预下载，tabBar页保留在主包。禁止：把tabBar页移入分包或在主包直接引用分包资源。测试：冷启动与分包页首次进入分别计时并看包体积报告。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "校园二手小程序把订单详情、帮助中心拆为分包"
  },
  {
    "id": "B002",
    "title": "微信小程序 setData 性能治理",
    "cat": "平台专项开发",
    "sub": "微信小程序",
    "platform": [
      "微信小程序"
    ],
    "stage": "开发",
    "stack": [
      "WXML",
      "JavaScript"
    ],
    "problem": "列表滑动卡顿、输入延迟",
    "why": "频繁 setData 大对象触发整页重渲染",
    "before": "this.setData({list:整表}) 每帧调用",
    "after": "只更新变化字段路径，合并批量更新",
    "tags": [
      "setData",
      "渲染"
    ],
    "keywords": [
      "setData",
      "字段路径",
      "diff"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：定位高频setData，改为字段路径更新并合并同一帧内的多次调用。禁止：在滚动或输入事件里无节流地整表setData。测试：真机滚动长列表与连续输入，观察帧率与延迟。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "聊天页只更新 messages[len-1].content"
  },
  {
    "id": "B003",
    "title": "微信小程序登录态与静默续期",
    "cat": "平台专项开发",
    "sub": "微信小程序",
    "platform": [
      "微信小程序"
    ],
    "stage": "联调",
    "stack": [
      "JavaScript",
      "微信开放接口"
    ],
    "problem": "登录过期后接口集体401",
    "why": "token过期无统一处理，各页面各自报错",
    "before": "每页各自判断401并弹提示",
    "after": "统一请求层拦截401，静默重登录后重放一次请求",
    "tags": [
      "登录",
      "token"
    ],
    "keywords": [
      "wx.login",
      "401",
      "续期"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：在统一请求层处理过期：静默重登录、重放原请求且只重试一次。禁止：无限重试或让多个并发请求重复触发登录。测试：手动改过期token后并发发5个请求验证只登录一次。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "打开订单页时token已过期，自动续期后正常加载"
  },
  {
    "id": "B004",
    "title": "微信小程序自定义导航与安全区",
    "cat": "平台专项开发",
    "sub": "微信小程序",
    "platform": [
      "微信小程序"
    ],
    "stage": "开发",
    "stack": [
      "WXML",
      "WXSS"
    ],
    "problem": "刘海屏标题被遮挡、胶囊重叠",
    "why": "写死导航高度，未适配状态栏与胶囊位置",
    "before": "导航高度写死 64px",
    "after": "用 getWindowInfo 与胶囊矩形动态计算留白",
    "tags": [
      "导航栏",
      "适配"
    ],
    "keywords": [
      "navigationStyle",
      "胶囊",
      "安全区"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：按状态栏高度与胶囊位置计算导航布局，不同机型保持对齐。禁止：用固定像素猜刘海高度或遮挡胶囊按钮。测试：在刘海屏、安卓、折叠屏模拟器逐一截图核对。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "商品页自定义导航标题与胶囊垂直居中"
  },
  {
    "id": "B005",
    "title": "React 状态提升与组件拆分",
    "cat": "平台专项开发",
    "sub": "React",
    "platform": [
      "Web"
    ],
    "stage": "开发",
    "stack": [
      "React",
      "TypeScript"
    ],
    "problem": "组件层层透传 props，改一处动全身",
    "why": "状态放得太低或太高，职责混杂",
    "before": "顶层组件包揽全部状态与渲染",
    "after": "按数据归属拆分，共享状态提升到最近公共父级",
    "tags": [
      "组件",
      "状态"
    ],
    "keywords": [
      "props",
      "状态提升",
      "拆分"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：先画数据流向，再把状态放到真正需要的最近层级并拆纯展示组件。禁止：为省事把所有状态塞进全局store。测试：拆分后逐项回归原交互，确认无多余重渲染。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "筛选栏与列表共享筛选条件，提升到列表页容器"
  },
  {
    "id": "B006",
    "title": "React useEffect 依赖与竞态",
    "cat": "平台专项开发",
    "sub": "React",
    "platform": [
      "Web"
    ],
    "stage": "开发",
    "stack": [
      "React",
      "TypeScript"
    ],
    "problem": "快速切换时旧请求覆盖新数据",
    "why": "effect无清理，异步结果不校验时效",
    "before": "请求回来直接 setState",
    "after": "用 AbortController 或序号校验丢弃过期结果",
    "tags": [
      "useEffect",
      "竞态"
    ],
    "keywords": [
      "useEffect",
      "AbortController",
      "依赖数组"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：审查每个effect的依赖与清理，异步写入前校验请求是否仍有效。禁止：靠关闭exhaustive-deps警告掩盖漏依赖。测试：快速连续切换关键词，确认只显示最后一次结果。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "搜索框连打三词，只展示最后一词结果"
  },
  {
    "id": "B007",
    "title": "React 列表虚拟化与 memo",
    "cat": "平台专项开发",
    "sub": "React",
    "platform": [
      "Web"
    ],
    "stage": "开发",
    "stack": [
      "React",
      "TypeScript"
    ],
    "problem": "长列表滚动掉帧",
    "why": "全量渲染数千节点且子组件无谓重渲染",
    "before": "map渲染全部行",
    "after": "虚拟滚动+React.memo+稳定key与回调",
    "tags": [
      "虚拟列表",
      "memo"
    ],
    "keywords": [
      "virtual list",
      "memo",
      "key"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：对长列表做虚拟化，行组件memo化并稳定props引用。禁止：用index作key或每次渲染新建对象props。测试：滚动到列表中段与末尾测帧率并核对行状态不串。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "万行日志列表只渲染可视区约30行"
  },
  {
    "id": "B008",
    "title": "React 表单校验与受控组件",
    "cat": "平台专项开发",
    "sub": "React",
    "platform": [
      "Web"
    ],
    "stage": "开发",
    "stack": [
      "React",
      "TypeScript"
    ],
    "problem": "表单校验时机混乱、提交才报错",
    "why": "受控与非受控混用，校验逻辑散落",
    "before": "提交时手写一串if校验",
    "after": "字段级校验规则集中定义，失焦与提交分时机",
    "tags": [
      "表单",
      "校验"
    ],
    "keywords": [
      "受控组件",
      "校验",
      "字段错误"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：统一受控状态与字段规则，错误就近展示且提交时聚焦首错。禁止：只在提交时弹toast不指出具体字段。测试：逐字段输入非法值、清空、提交，核对提示与聚焦。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "注册表单手机号失焦即校验格式"
  },
  {
    "id": "B009",
    "title": "Vue 响应式失效排查",
    "cat": "平台专项开发",
    "sub": "Vue",
    "platform": [
      "Web"
    ],
    "stage": "开发",
    "stack": [
      "Vue 3",
      "TypeScript"
    ],
    "problem": "改了数据页面不更新",
    "why": "解构reactive丢响应性或直接替换引用不当",
    "before": "const {count}=reactive对象后改count",
    "after": "用ref/toRefs并保持引用稳定",
    "tags": [
      "响应式",
      "ref"
    ],
    "keywords": [
      "reactive",
      "ref",
      "toRefs"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：定位失效点，区分ref、reactive与解构问题并给出最小修复。禁止：用强制刷新key掩盖响应式失效。测试：修改每个失效字段确认视图即时更新。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "购物车数量用ref，增减后总价同步刷新"
  },
  {
    "id": "B010",
    "title": "Vue 组件通信选型",
    "cat": "平台专项开发",
    "sub": "Vue",
    "platform": [
      "Web"
    ],
    "stage": "开发",
    "stack": [
      "Vue 3",
      "Pinia"
    ],
    "problem": "跨层通信靠事件总线乱飞",
    "why": "未按距离选通信方式",
    "before": "全局eventBus传一切",
    "after": "父子props/emit、跨层provide、全局Pinia",
    "tags": [
      "通信",
      "Pinia"
    ],
    "keywords": [
      "props",
      "emit",
      "provide",
      "Pinia"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：按组件距离选通信方式并写清数据所有权与变更入口。禁止：子组件直接修改props或多处写同一状态。测试：逐条通信链路改值验证单向数据流。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "主题色用provide，登录态用Pinia"
  },
  {
    "id": "B011",
    "title": "Vue 路由守卫与权限菜单",
    "cat": "平台专项开发",
    "sub": "Vue",
    "platform": [
      "Web"
    ],
    "stage": "开发",
    "stack": [
      "Vue 3",
      "Vue Router"
    ],
    "problem": "无权限用户能直达后台页",
    "why": "只隐藏菜单未拦路由",
    "before": "菜单按权限隐藏，路由无守卫",
    "after": "路由meta标权限，守卫统一拦截并跳403",
    "tags": [
      "路由",
      "权限"
    ],
    "keywords": [
      "beforeEach",
      "meta",
      "403"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：给路由标注所需权限，守卫校验登录态与角色后再放行。禁止：只靠前端隐藏当作安全控制且不提示后端校验。测试：用低权限账号直贴URL访问应被拦截。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "普通用户访问 /admin 跳转无权限页"
  },
  {
    "id": "B012",
    "title": "Vue 大表单性能与分步保存",
    "cat": "平台专项开发",
    "sub": "Vue",
    "platform": [
      "Web"
    ],
    "stage": "开发",
    "stack": [
      "Vue 3",
      "TypeScript"
    ],
    "problem": "百字段表单输入卡顿、刷新全丢",
    "why": "整表深监听加全量校验",
    "before": "watch整表deep校验每键",
    "after": "字段级校验、草稿本地保存、分步提交",
    "tags": [
      "表单",
      "草稿"
    ],
    "keywords": [
      "分步表单",
      "草稿",
      "校验"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：拆分步表单，字段级校验，草稿自动保存并可恢复。禁止：每次按键深拷贝整表或全量校验。测试：输入中刷新页面应恢复草稿且输入不卡。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "入驻申请分三步，中途退出可续填"
  },
  {
    "id": "B013",
    "title": "Flutter 布局溢出修复",
    "cat": "平台专项开发",
    "sub": "Flutter",
    "platform": [
      "iOS",
      "Android"
    ],
    "stage": "开发",
    "stack": [
      "Flutter",
      "Dart"
    ],
    "problem": "黄黑条溢出、内容被截断",
    "why": "Row/Column子项无约束，屏幕尺寸差异未考虑",
    "before": "固定宽度Row塞满内容",
    "after": "Expanded/Flexible分配空间，长文本省略或换行",
    "tags": [
      "布局",
      "溢出"
    ],
    "keywords": [
      "Expanded",
      "overflow",
      "约束"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：先看溢出方向与约束链，用弹性布局替代写死尺寸。禁止：靠缩小字号或裁剪掩盖溢出。测试：小屏与大字体模式下逐页检查无溢出条。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "商品卡标题过长时省略，价格不被挤出"
  },
  {
    "id": "B014",
    "title": "Flutter 状态管理分层",
    "cat": "平台专项开发",
    "sub": "Flutter",
    "platform": [
      "iOS",
      "Android"
    ],
    "stage": "开发",
    "stack": [
      "Flutter",
      "Dart",
      "Riverpod"
    ],
    "problem": "setState满天飞，页面间状态不一致",
    "why": "UI状态与业务状态未分层",
    "before": "各页面各自setState存同一数据",
    "after": "业务状态进Provider，局部状态留组件内",
    "tags": [
      "状态管理"
    ],
    "keywords": [
      "Riverpod",
      "Provider",
      "setState"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：区分局部与共享状态，共享数据单一数据源并明确刷新时机。禁止：把输入框焦点等局部状态也塞进全局。测试：两页面改同一数据后返回核对一致性。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "收藏状态在列表与详情页保持一致"
  },
  {
    "id": "B015",
    "title": "Flutter 原生权限与生命周期",
    "cat": "平台专项开发",
    "sub": "Flutter",
    "platform": [
      "iOS",
      "Android"
    ],
    "stage": "联调",
    "stack": [
      "Flutter",
      "Dart"
    ],
    "problem": "切后台回来相机黑屏、权限被拒无引导",
    "why": "未处理生命周期与权限拒绝分支",
    "before": "申请权限后直接打开相机",
    "after": "监听生命周期恢复，拒绝时给设置引导",
    "tags": [
      "权限",
      "生命周期"
    ],
    "keywords": [
      "WidgetsBindingObserver",
      "permission"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：处理权限申请、拒绝、永久拒绝与前后台切换的完整分支。禁止：权限被拒后反复弹窗骚扰用户。测试：拒绝权限、切后台再回前台各测一遍。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "扫码页拒绝相机权限后显示去设置按钮"
  },
  {
    "id": "B016",
    "title": "React Native 桥接与列表卡顿",
    "cat": "平台专项开发",
    "sub": "React Native",
    "platform": [
      "iOS",
      "Android"
    ],
    "stage": "开发",
    "stack": [
      "React Native",
      "TypeScript"
    ],
    "problem": "FlatList滑动掉帧、图片闪烁",
    "why": "行组件重渲染且图片无尺寸缓存",
    "before": "renderItem内新建函数与样式",
    "after": "memo行组件、固定行高、图片预尺寸",
    "tags": [
      "FlatList",
      "性能"
    ],
    "keywords": [
      "FlatList",
      "getItemLayout",
      "memo"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：优化行渲染与图片加载，必要时getItemLayout跳过测量。禁止：在JS线程做重计算阻塞动画。测试：真机快速滑动千行列表看帧率与空白闪现。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "信息流图片固定宽高比不再跳动"
  },
  {
    "id": "B017",
    "title": "React Native 导航与深链",
    "cat": "平台专项开发",
    "sub": "React Native",
    "platform": [
      "iOS",
      "Android"
    ],
    "stage": "开发",
    "stack": [
      "React Native",
      "React Navigation"
    ],
    "problem": "推送点开落到错误页面",
    "why": "深链参数未校验、导航栈状态混乱",
    "before": "收到推送直接navigate任意页面",
    "after": "统一链接解析、参数校验、未登录先存目标页",
    "tags": [
      "深链",
      "导航"
    ],
    "keywords": [
      "deep link",
      "React Navigation",
      "推送"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：建立深链路由表，校验参数与登录态后再导航。禁止：信任外部链接参数直接拼接口请求。测试：冷启动、热启动、未登录三种状态点推送验证。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "点订单推送直达对应订单详情"
  },
  {
    "id": "B018",
    "title": "React Native 原生模块封装",
    "cat": "平台专项开发",
    "sub": "React Native",
    "platform": [
      "iOS",
      "Android"
    ],
    "stage": "联调",
    "stack": [
      "React Native",
      "Kotlin",
      "Swift"
    ],
    "problem": "原生能力调用在双端行为不一致",
    "why": "JS层散落平台判断，原生接口无统一契约",
    "before": "各页面if Platform.OS分支",
    "after": "统一TS接口封装，双端实现同契约同错误码",
    "tags": [
      "原生模块",
      "桥接"
    ],
    "keywords": [
      "TurboModule",
      "Platform",
      "契约"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：先定TS接口与错误码，再对齐双端原生实现与回退方案。禁止：在业务代码里散写平台分支与原生调用。测试：双端真机各跑成功、拒绝、异常三条路径。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "蓝牙扫描双端返回相同结构与错误码"
  },
  {
    "id": "B019",
    "title": "uni-app 条件编译治理",
    "cat": "平台专项开发",
    "sub": "uni-app",
    "platform": [
      "微信小程序",
      "H5",
      "App"
    ],
    "stage": "开发",
    "stack": [
      "uni-app",
      "Vue"
    ],
    "problem": "多端代码互相污染、某端编译报错",
    "why": "平台差异代码未用条件编译隔离",
    "before": "一套代码硬扛所有端API",
    "after": "差异部分条件编译，公共逻辑抽离",
    "tags": [
      "条件编译",
      "多端"
    ],
    "keywords": [
      "#ifdef",
      "条件编译",
      "多端"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：梳理平台差异API，用条件编译隔离并抽公共层。禁止：把某端专有API写进公共代码无条件执行。测试：逐端编译运行核心流程各一遍。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "支付在小程序走wx、H5走跳转，条件编译分开"
  },
  {
    "id": "B020",
    "title": "uni-app 小程序与H5样式差异",
    "cat": "平台专项开发",
    "sub": "uni-app",
    "platform": [
      "微信小程序",
      "H5"
    ],
    "stage": "开发",
    "stack": [
      "uni-app",
      "Vue",
      "SCSS"
    ],
    "problem": "同一页面H5正常小程序错位",
    "why": "rpx与px混用、标签选择器支持差异",
    "before": "全局用px写死尺寸",
    "after": "尺寸用rpx/百分比，避免小程序不支持的选择器",
    "tags": [
      "样式",
      "适配"
    ],
    "keywords": [
      "rpx",
      "选择器",
      "多端样式"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：对照两端渲染差异，统一尺寸单位与选择器写法。禁止：为单端写大量覆盖样式互相打架。测试：两端同机型宽度截图逐项比对。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "卡片间距改rpx后两端一致"
  },
  {
    "id": "B021",
    "title": "uni-app 原生插件与云打包",
    "cat": "平台专项开发",
    "sub": "uni-app",
    "platform": [
      "App"
    ],
    "stage": "上线",
    "stack": [
      "uni-app",
      "Vue"
    ],
    "problem": "云打包后插件失效",
    "why": "插件版本与基座不匹配，权限未声明",
    "before": "本地调试正常就直接打包",
    "after": "核对插件兼容版本、权限声明与自定义基座",
    "tags": [
      "打包",
      "插件"
    ],
    "keywords": [
      "云打包",
      "自定义基座",
      "权限"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：打包前核对插件版本、权限与基座，留可回退的旧包。禁止：未真机验证就覆盖线上包。测试：自定义基座真机跑插件核心功能。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "地图插件打包后真机定位正常"
  },
  {
    "id": "B022",
    "title": "iOS SwiftUI 状态与数据流",
    "cat": "平台专项开发",
    "sub": "iOS",
    "platform": [
      "iOS"
    ],
    "stage": "开发",
    "stack": [
      "Swift",
      "SwiftUI"
    ],
    "problem": "视图不刷新或刷新过度",
    "why": "@State/@ObservedObject/@StateObject误用",
    "before": "子视图用ObservedObject持有模型",
    "after": "按所有权选属性包装器，模型单一来源",
    "tags": [
      "SwiftUI",
      "状态"
    ],
    "keywords": [
      "@StateObject",
      "@ObservedObject",
      "数据流"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：按对象所有权选包装器，理清父子数据流向。禁止：在body里创建模型对象导致反复重建。测试：改模型字段确认相关视图且仅相关视图刷新。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "购物车模型由父视图StateObject持有"
  },
  {
    "id": "B023",
    "title": "iOS 后台任务与推送处理",
    "cat": "平台专项开发",
    "sub": "iOS",
    "platform": [
      "iOS"
    ],
    "stage": "联调",
    "stack": [
      "Swift",
      "UIKit"
    ],
    "problem": "推送到达不跳转、后台被杀丢数据",
    "why": "未处理冷启动推送与后台时限",
    "before": "只在前台回调处理推送",
    "after": "区分冷/热启动，关键数据落盘再处理",
    "tags": [
      "推送",
      "后台"
    ],
    "keywords": [
      "APNs",
      "后台任务",
      "冷启动"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：覆盖冷启动、后台、前台三种推送路径并持久化待处理动作。禁止：在后台做长耗时网络请求赌系统不杀。测试：杀进程后点推送、后台点推送各测一次。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "杀进程点消息推送仍能进对应会话"
  },
  {
    "id": "B024",
    "title": "iOS 审核合规自查",
    "cat": "平台专项开发",
    "sub": "iOS",
    "platform": [
      "iOS"
    ],
    "stage": "上线",
    "stack": [
      "Swift",
      "App Store"
    ],
    "problem": "提审被拒：权限说明或登录问题",
    "why": "隐私说明缺失、审核账号不可用",
    "before": "提审前未自查清单",
    "after": "逐项核对权限文案、隐私标签、审核账号",
    "tags": [
      "审核",
      "合规"
    ],
    "keywords": [
      "App Review",
      "隐私标签",
      "权限说明"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：按审核指南自查权限用途、账号、支付与隐私标签并留证据。禁止：用隐藏开关绕过审核或提供假账号。测试：用审核账号完整走通核心流程。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "相机权限文案写明具体用途后过审"
  },
  {
    "id": "B025",
    "title": "Android 协程与生命周期",
    "cat": "平台专项开发",
    "sub": "Android",
    "platform": [
      "Android"
    ],
    "stage": "开发",
    "stack": [
      "Kotlin",
      "Jetpack Compose"
    ],
    "problem": "页面销毁后回调崩溃、内存泄漏",
    "why": "协程作用域与生命周期脱节",
    "before": "GlobalScope启动请求",
    "after": "viewModelScope/lifecycleScope并取消任务",
    "tags": [
      "协程",
      "生命周期"
    ],
    "keywords": [
      "CoroutineScope",
      "viewModelScope",
      "泄漏"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：把异步任务绑到合适作用域，销毁时自动取消。禁止：用GlobalScope跑页面级任务。测试：快速进出页面并旋转屏幕查崩溃与泄漏。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "详情页退出后请求自动取消"
  },
  {
    "id": "B026",
    "title": "Android 权限与分区存储适配",
    "cat": "平台专项开发",
    "sub": "Android",
    "platform": [
      "Android"
    ],
    "stage": "开发",
    "stack": [
      "Kotlin",
      "Android SDK"
    ],
    "problem": "高版本系统选图失败",
    "why": "沿用旧存储权限与文件路径访问",
    "before": "申请WRITE_EXTERNAL_STORAGE读相册",
    "after": "用Photo Picker与MediaStore适配分区存储",
    "tags": [
      "权限",
      "存储"
    ],
    "keywords": [
      "Photo Picker",
      "MediaStore",
      "分区存储"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：按系统版本走现代选图与媒体访问路径，拒绝有回退。禁止：索要与功能无关的广泛存储权限。测试：Android 10/13/14真机或模拟器各测选图。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "新系统免权限选图成功"
  },
  {
    "id": "B027",
    "title": "Android 后台限制与保活边界",
    "cat": "平台专项开发",
    "sub": "Android",
    "platform": [
      "Android"
    ],
    "stage": "联调",
    "stack": [
      "Kotlin",
      "WorkManager"
    ],
    "problem": "定时任务在后台不执行",
    "why": "不了解后台执行限制，靠常驻服务硬扛",
    "before": "前台服务常驻保活",
    "after": "可延迟任务用WorkManager，紧急用合规前台服务",
    "tags": [
      "后台",
      "WorkManager"
    ],
    "keywords": [
      "WorkManager",
      "前台服务",
      "Doze"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：按任务时效选WorkManager或合规前台服务并说明限制。禁止：用灰色保活手段对抗系统限制。测试：息屏待机后检查任务是否按预期执行。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "每日同步改WorkManager后息屏也能完成"
  },
  {
    "id": "B028",
    "title": "HTML 语义化与无障碍",
    "cat": "平台专项开发",
    "sub": "HTML",
    "platform": [
      "Web"
    ],
    "stage": "开发",
    "stack": [
      "HTML",
      "CSS"
    ],
    "problem": "读屏用户无法操作、SEO差",
    "why": "全站div堆砌无语义与焦点管理",
    "before": "div模拟按钮无键盘支持",
    "after": "语义标签+aria+可见焦点+键盘可达",
    "tags": [
      "无障碍",
      "语义"
    ],
    "keywords": [
      "aria",
      "语义化",
      "键盘"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：用语义标签重构结构，补焦点顺序与必要的aria标注。禁止：给每个元素乱加aria掩盖结构问题。测试：只用键盘走通核心流程并开读屏抽查。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "弹窗打开后焦点进入、Esc可关闭"
  },
  {
    "id": "B029",
    "title": "HTML 表单原生校验与渐进增强",
    "cat": "平台专项开发",
    "sub": "HTML",
    "platform": [
      "Web"
    ],
    "stage": "开发",
    "stack": [
      "HTML",
      "JavaScript"
    ],
    "problem": "JS失效时表单完全不能用",
    "why": "校验全靠JS，input类型乱用",
    "before": "type=text收邮箱手机号",
    "after": "用对input类型与原生约束，JS增强体验",
    "tags": [
      "表单",
      "渐进增强"
    ],
    "keywords": [
      "input type",
      "required",
      "pattern"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：先用原生类型与约束保证可用，再用JS增强提示。禁止：禁用原生校验又不做等价JS校验。测试：关JS提交表单仍有基本校验与反馈。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "邮箱框type=email自带格式校验"
  },
  {
    "id": "B030",
    "title": "HTML 响应式图片与加载策略",
    "cat": "平台专项开发",
    "sub": "HTML",
    "platform": [
      "Web"
    ],
    "stage": "开发",
    "stack": [
      "HTML",
      "CSS"
    ],
    "problem": "移动端加载桌面大图浪费流量",
    "why": "一张大图通吃所有屏幕",
    "before": "img固定大图无srcset",
    "after": "srcset/sizes按屏宽选图，首屏图优先加载",
    "tags": [
      "图片",
      "响应式"
    ],
    "keywords": [
      "srcset",
      "sizes",
      "fetchpriority"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：为关键图片配多尺寸与加载优先级，非首屏懒加载。禁止：所有图片都懒加载导致首屏空白。测试：弱网下看首屏图与流量占用。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "横幅图手机加载小图、桌面加载大图"
  },
  {
    "id": "B031",
    "title": "编译错误定位：先看第一条",
    "cat": "错误修复与性能优化",
    "sub": "编译错误",
    "platform": [
      "通用"
    ],
    "stage": "开发",
    "stack": [
      "通用"
    ],
    "problem": "报错几十条不知从哪修",
    "why": "连锁错误掩盖源头",
    "before": "从最后一条开始乱改",
    "after": "只修第一条真实错误后重新编译",
    "tags": [
      "编译",
      "排查"
    ],
    "keywords": [
      "首个错误",
      "连锁报错"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：复现编译，锁定第一条错误的文件行号与原因，修完再编译。禁止：注释掉报错代码或关严格模式蒙混。测试：每次只改一处并重编译确认错误数下降。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "改错一个类型后连锁消失二十条报错"
  },
  {
    "id": "B032",
    "title": "依赖版本冲突排查",
    "cat": "错误修复与性能优化",
    "sub": "编译错误",
    "platform": [
      "通用"
    ],
    "stage": "开发",
    "stack": [
      "npm",
      "Gradle",
      "CocoaPods"
    ],
    "problem": "装包后编译失败、版本互斥",
    "why": "传递依赖版本被顶高或锁文件漂移",
    "before": "删锁文件重装碰运气",
    "after": "看依赖树定位冲突方，锁定兼容版本",
    "tags": [
      "依赖",
      "版本"
    ],
    "keywords": [
      "依赖树",
      "lockfile",
      "peer dependency"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：打印依赖树找冲突来源，选兼容版本并提交锁文件。禁止：无脑升级全部依赖到最新。测试：干净环境按锁文件安装并编译通过。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "两个库要求不同大版本时用overrides对齐"
  },
  {
    "id": "B033",
    "title": "类型错误系统修复",
    "cat": "错误修复与性能优化",
    "sub": "编译错误",
    "platform": [
      "Web",
      "App"
    ],
    "stage": "开发",
    "stack": [
      "TypeScript",
      "Kotlin",
      "Swift"
    ],
    "problem": "类型报错遍地，any泛滥",
    "why": "数据结构未建模，接口返回无类型",
    "before": "全加any/as any绕过",
    "after": "为接口与状态建类型，边界处校验后收窄",
    "tags": [
      "类型",
      "TypeScript"
    ],
    "keywords": [
      "any",
      "类型收窄",
      "接口建模"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：从数据源头建类型，逐个消灭any并在边界做运行时校验。禁止：用any或强制断言把错误推到运行时。测试：类型检查零报错且故意传错数据被拦下。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "订单接口建模后字段拼错编译即报"
  },
  {
    "id": "B034",
    "title": "白屏排查：控制台与资源404",
    "cat": "错误修复与性能优化",
    "sub": "白屏",
    "platform": [
      "Web",
      "微信小程序"
    ],
    "stage": "联调",
    "stack": [
      "JavaScript"
    ],
    "problem": "打开页面一片空白",
    "why": "JS运行时错误或静态资源404中断渲染",
    "before": "刷新重试、清缓存碰运气",
    "after": "看控制台首错与网络请求，定位中断点",
    "tags": [
      "白屏",
      "404"
    ],
    "keywords": [
      "console",
      "404",
      "运行时错误"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：按控制台首错、资源状态、入口脚本顺序逐项排查白屏。禁止：加全局try-catch吞掉错误继续白屏。测试：修复后冷打开与弱网各验证一次。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "入口JS文件名哈希变更导致404，更新引用后恢复"
  },
  {
    "id": "B035",
    "title": "白屏兜底与错误边界",
    "cat": "错误修复与性能优化",
    "sub": "白屏",
    "platform": [
      "Web",
      "App"
    ],
    "stage": "开发",
    "stack": [
      "React",
      "Vue"
    ],
    "problem": "局部组件崩溃拖垮整页",
    "why": "无错误边界，异常冒泡到根",
    "before": "整页try-catch显示空白",
    "after": "模块级错误边界+重试+上报",
    "tags": [
      "错误边界",
      "兜底"
    ],
    "keywords": [
      "Error Boundary",
      "降级",
      "重试"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：给独立模块加错误边界，崩溃只降级该模块并可重试。禁止：错误边界里再抛错或无限重试。测试：故意让子组件抛错确认其余区域可用。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "推荐模块崩溃时主页其余内容正常"
  },
  {
    "id": "B036",
    "title": "首屏加载慢优化",
    "cat": "错误修复与性能优化",
    "sub": "卡顿",
    "platform": [
      "Web",
      "微信小程序"
    ],
    "stage": "开发",
    "stack": [
      "JavaScript",
      "CSS"
    ],
    "problem": "首屏白屏数秒",
    "why": "入口包过大、接口串行、图片未压缩",
    "before": "所有资源同步加载",
    "after": "代码分割、接口并行、关键资源优先",
    "tags": [
      "首屏",
      "性能"
    ],
    "keywords": [
      "代码分割",
      "并行请求",
      "LCP"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：测首屏各阶段耗时，按体积、请求、渲染顺序逐项优化。禁止：未测量就盲目加缓存或换框架。测试：优化前后同网络条件对比首屏时间。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "路由懒加载后首屏从3秒降到1.2秒"
  },
  {
    "id": "B037",
    "title": "长列表卡顿治理",
    "cat": "错误修复与性能优化",
    "sub": "卡顿",
    "platform": [
      "Web",
      "App",
      "微信小程序"
    ],
    "stage": "开发",
    "stack": [
      "JavaScript",
      "Kotlin",
      "Swift"
    ],
    "problem": "滑动掉帧、点击无响应",
    "why": "主线程重计算与全量渲染",
    "before": "滚动时同步算复杂布局",
    "after": "虚拟化、节流、重活移出主线程",
    "tags": [
      "列表",
      "帧率"
    ],
    "keywords": [
      "虚拟列表",
      "节流",
      "主线程"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：定位掉帧帧的耗时函数，虚拟化渲染并拆分重计算。禁止：靠降低数据量掩盖性能问题。测试：真机快速滑动测帧率与点击响应。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "千行列表虚拟化后滑动流畅"
  },
  {
    "id": "B038",
    "title": "输入卡顿与防抖节流",
    "cat": "错误修复与性能优化",
    "sub": "卡顿",
    "platform": [
      "Web",
      "App"
    ],
    "stage": "开发",
    "stack": [
      "JavaScript"
    ],
    "problem": "打字延迟、搜索请求风暴",
    "why": "每键触发请求与全页渲染",
    "before": "onChange直接请求接口",
    "after": "本地即时响应+防抖请求+取消旧请求",
    "tags": [
      "防抖",
      "输入"
    ],
    "keywords": [
      "debounce",
      "throttle",
      "取消请求"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：区分即时反馈与远程请求，防抖并取消过期请求。禁止：防抖时间过长让用户以为没反应。测试：快速连打观察请求数与回显延迟。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "搜索框停打300ms才发一次请求"
  },
  {
    "id": "B039",
    "title": "内存泄漏定位",
    "cat": "错误修复与性能优化",
    "sub": "内存",
    "platform": [
      "Web",
      "App"
    ],
    "stage": "开发",
    "stack": [
      "JavaScript",
      "Kotlin",
      "Swift"
    ],
    "problem": "用久了越来越卡直至崩溃",
    "why": "监听器、定时器、闭包引用未释放",
    "before": "重启应用当修复",
    "after": "堆快照对比找只增不减的对象",
    "tags": [
      "泄漏",
      "堆快照"
    ],
    "keywords": [
      "memory leak",
      "heap snapshot",
      "监听器"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：做进入退出循环后拍堆快照对比，定位未释放引用链。禁止：只加内存上限或定期重启掩盖泄漏。测试：重复进出页面十次内存回落到基线。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "页面销毁未移除滚动监听导致泄漏"
  },
  {
    "id": "B040",
    "title": "图片内存与解码优化",
    "cat": "错误修复与性能优化",
    "sub": "内存",
    "platform": [
      "App",
      "Web"
    ],
    "stage": "开发",
    "stack": [
      "Kotlin",
      "Swift",
      "JavaScript"
    ],
    "problem": "看图页OOM崩溃",
    "why": "原图全尺寸解码进内存",
    "before": "直接加载4000px原图到小图位",
    "after": "按显示尺寸采样解码并设缓存上限",
    "tags": [
      "图片",
      "OOM"
    ],
    "keywords": [
      "采样解码",
      "图片缓存",
      "OOM"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：按目标尺寸解码图片，缓存设上限并及时回收。禁止：把图片质量压到不可接受来躲OOM。测试：低内存机型连续浏览百图不崩。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "相册缩略图采样后内存降八成"
  },
  {
    "id": "B041",
    "title": "包体积瘦身",
    "cat": "错误修复与性能优化",
    "sub": "包体积",
    "platform": [
      "Web",
      "App",
      "微信小程序"
    ],
    "stage": "上线",
    "stack": [
      "Webpack",
      "Vite",
      "Gradle"
    ],
    "problem": "包过大下载慢、超平台上限",
    "why": "无用依赖、重复库、未压缩资源",
    "before": "手动删文件试错",
    "after": "体积分析找大头，按需引入与压缩",
    "tags": [
      "体积",
      "分析"
    ],
    "keywords": [
      "bundle analyzer",
      "tree shaking",
      "按需引入"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：用体积分析工具找Top占用，逐项按需引入、去重、压缩。禁止：删掉功能凑体积或关压缩混淆。测试：瘦身后全功能回归并对比体积报告。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "只引入图标子集后包小了2MB"
  },
  {
    "id": "B042",
    "title": "接口慢：分段计时定位",
    "cat": "错误修复与性能优化",
    "sub": "接口慢",
    "platform": [
      "通用"
    ],
    "stage": "联调",
    "stack": [
      "HTTP",
      "后端接口"
    ],
    "problem": "页面等接口数秒不知慢在哪",
    "why": "未分段计时，盲目优化前端",
    "before": "前端加loading当解决",
    "after": "分DNS、连接、服务端处理、传输计时",
    "tags": [
      "接口",
      "计时"
    ],
    "keywords": [
      "TTFB",
      "分段计时",
      "慢查询"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：给请求分段打点，区分网络、服务端、数据量问题再优化。禁止：未定位就加缓存掩盖慢查询。测试：优化前后同参数对比各段耗时。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "发现慢在未加索引的查询而非网络"
  },
  {
    "id": "B043",
    "title": "接口分页与增量加载",
    "cat": "错误修复与性能优化",
    "sub": "接口慢",
    "platform": [
      "通用"
    ],
    "stage": "开发",
    "stack": [
      "HTTP",
      "SQL"
    ],
    "problem": "一次拉全量数据超时",
    "why": "列表接口无分页返回数万条",
    "before": "前端拿到全量再分页展示",
    "after": "服务端游标分页+前端增量加载",
    "tags": [
      "分页",
      "游标"
    ],
    "keywords": [
      "cursor",
      "分页",
      "增量"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：改服务端分页并定游标规则，前端滚动增量加载与去重。禁止：用offset深分页拖慢数据库。测试：翻到末页与中途新增数据时不重不漏。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "动态流游标分页滑动加载"
  },
  {
    "id": "B044",
    "title": "重复请求与缓存策略",
    "cat": "错误修复与性能优化",
    "sub": "接口慢",
    "platform": [
      "Web",
      "App"
    ],
    "stage": "开发",
    "stack": [
      "HTTP",
      "JavaScript"
    ],
    "problem": "同接口被反复请求",
    "why": "多组件各自请求同一数据",
    "before": "每组件挂载都发请求",
    "after": "请求去重+分级缓存+失效策略",
    "tags": [
      "缓存",
      "去重"
    ],
    "keywords": [
      "请求去重",
      "缓存失效",
      "SWR"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：梳理重复请求来源，合并并发并为数据定新鲜度策略。禁止：缓存永不过期导致数据陈旧。测试：并发打开多组件只发一次请求且数据可刷新。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "用户信息五分钟内复用缓存"
  },
  {
    "id": "B045",
    "title": "兼容：浏览器与系统版本矩阵",
    "cat": "错误修复与性能优化",
    "sub": "兼容",
    "platform": [
      "Web",
      "App"
    ],
    "stage": "测试",
    "stack": [
      "CSS",
      "JavaScript"
    ],
    "problem": "新系统正常、旧设备错乱",
    "why": "未定支持矩阵，API用前不查兼容",
    "before": "只在自己设备上测",
    "after": "定最低版本矩阵，API用前查支持表加回退",
    "tags": [
      "兼容",
      "矩阵"
    ],
    "keywords": [
      "can i use",
      "回退",
      "polyfill"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：先定支持矩阵，逐个新API核对支持情况并准备回退。禁止：为极少数旧版本牺牲全部新特性且不评估。测试：矩阵内每档设备跑核心流程。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "旧安卓WebView不支持某API时走回退实现"
  },
  {
    "id": "B046",
    "title": "CSS兼容与前缀治理",
    "cat": "错误修复与性能优化",
    "sub": "兼容",
    "platform": [
      "Web"
    ],
    "stage": "开发",
    "stack": [
      "CSS",
      "PostCSS"
    ],
    "problem": "某浏览器布局错位",
    "why": "新特性无回退、前缀手写遗漏",
    "before": "手写一堆浏览器前缀",
    "after": "构建工具自动前缀+@supports渐进增强",
    "tags": [
      "CSS",
      "兼容"
    ],
    "keywords": [
      "autoprefixer",
      "@supports",
      "回退"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：用构建工具处理前缀，新特性用supports包裹并给回退样式。禁止：针对单个浏览器写hack样式散落各处。测试：目标浏览器逐个截图比对关键页。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "grid布局在旧浏览器回退flex"
  },
  {
    "id": "B047",
    "title": "时区与日期计算错误",
    "cat": "错误修复与性能优化",
    "sub": "兼容",
    "platform": [
      "通用"
    ],
    "stage": "开发",
    "stack": [
      "JavaScript",
      "Kotlin",
      "Swift"
    ],
    "problem": "跨时区日期差一天",
    "why": "本地时间与UTC混用、字符串拼日期",
    "before": "手拼年月日字符串比较",
    "after": "存UTC时间戳，展示时按时区格式化",
    "tags": [
      "时区",
      "日期"
    ],
    "keywords": [
      "UTC",
      "时区",
      "时间戳"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：统一存储为时间戳，明确每个展示点的时区并测跨日边界。禁止：加减8小时硬编码修正。测试：改设备时区后核对订单时间与到期日。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "出国后会员到期日仍正确"
  },
  {
    "id": "B048",
    "title": "弱网与断网体验修复",
    "cat": "错误修复与性能优化",
    "sub": "兼容",
    "platform": [
      "App",
      "Web",
      "微信小程序"
    ],
    "stage": "开发",
    "stack": [
      "HTTP"
    ],
    "problem": "地铁里操作失败无提示、重复提交",
    "why": "无超时重试与离线队列设计",
    "before": "请求失败弹未知错误",
    "after": "超时、有限重试、离线暂存、幂等提交",
    "tags": [
      "弱网",
      "离线"
    ],
    "keywords": [
      "超时",
      "重试",
      "幂等"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：设计超时与重试上限，写操作带幂等键，断网给明确状态。禁止：无限重试或失败后静默丢数据。测试：飞行模式与弱网模拟下走提交流程。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "断网发帖暂存，恢复网络自动发送"
  },
  {
    "id": "B049",
    "title": "崩溃日志定位与复现",
    "cat": "错误修复与性能优化",
    "sub": "错误修复",
    "platform": [
      "App",
      "Web"
    ],
    "stage": "维护",
    "stack": [
      "Sentry",
      "日志"
    ],
    "problem": "线上崩溃只知报错不知场景",
    "why": "日志无上下文、无版本与用户路径",
    "before": "靠用户描述猜",
    "after": "崩溃带版本、页面、关键参数并建复现步骤",
    "tags": [
      "崩溃",
      "日志"
    ],
    "keywords": [
      "堆栈",
      "复现",
      "上下文"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：从堆栈与上下文还原触发路径，先复现再修复并补防回归。禁止：修完不验证就发版或只改表面判空。测试：按复现步骤验证修复且同类入口都安全。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "空指针崩溃定位到未登录点收藏"
  },
  {
    "id": "B050",
    "title": "偶现问题排查法",
    "cat": "错误修复与性能优化",
    "sub": "错误修复",
    "platform": [
      "通用"
    ],
    "stage": "维护",
    "stack": [
      "日志",
      "监控"
    ],
    "problem": "问题偶发无法稳定复现",
    "why": "缺埋点与环境信息",
    "before": "反复手动试碰运气",
    "after": "加关键埋点、收集环境、缩小变量范围",
    "tags": [
      "偶现",
      "埋点"
    ],
    "keywords": [
      "复现率",
      "埋点",
      "变量控制"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：先量化发生率与环境分布，埋点后等数据再收敛假设。禁止：无证据大改代码赌运气。测试：埋点数据能区分触发条件。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "发现偶现只发生在低内存机型"
  },
  {
    "id": "B051",
    "title": "动画掉帧优化",
    "cat": "错误修复与性能优化",
    "sub": "卡顿",
    "platform": [
      "Web",
      "App"
    ],
    "stage": "开发",
    "stack": [
      "CSS",
      "JavaScript"
    ],
    "problem": "动画一卡一卡",
    "why": "动画改布局属性触发重排",
    "before": "动画改width/top",
    "after": "只动transform/opacity并用合成层",
    "tags": [
      "动画",
      "重排"
    ],
    "keywords": [
      "transform",
      "合成层",
      "重排"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：把动画属性换成合成友好属性，减少布局与绘制。禁止：用定时器逐帧改样式。测试：录制性能面板看帧耗时达标。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "抽屉动画改transform后顺滑"
  },
  {
    "id": "B052",
    "title": "启动速度优化",
    "cat": "错误修复与性能优化",
    "sub": "卡顿",
    "platform": [
      "App",
      "微信小程序"
    ],
    "stage": "开发",
    "stack": [
      "Kotlin",
      "Swift",
      "JavaScript"
    ],
    "problem": "冷启动等很久",
    "why": "启动期同步初始化太多模块",
    "before": "Application里初始化全部SDK",
    "after": "必需先行、其余延迟或懒初始化",
    "tags": [
      "启动",
      "冷启动"
    ],
    "keywords": [
      "冷启动",
      "懒初始化",
      "启动耗时"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：测启动各阶段耗时，拆分必需与可延迟初始化。禁止：把初始化挪到首屏后造成首屏卡顿。测试：冷启动多次计时取中位数对比。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "第三方SDK延迟初始化后启动快1秒"
  },
  {
    "id": "B053",
    "title": "数据库查询慢优化",
    "cat": "错误修复与性能优化",
    "sub": "接口慢",
    "platform": [
      "后端"
    ],
    "stage": "开发",
    "stack": [
      "SQL",
      "索引"
    ],
    "problem": "列表接口越来越慢",
    "why": "全表扫描、N+1查询",
    "before": "加缓存掩盖慢SQL",
    "after": "看执行计划加索引、合并查询",
    "tags": [
      "SQL",
      "索引"
    ],
    "keywords": [
      "执行计划",
      "N+1",
      "索引"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：用执行计划定位扫描与N+1，加索引或改查询结构。禁止：无脑加索引拖慢写入。测试：优化前后同数据量对比查询耗时。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "订单列表加复合索引后快十倍"
  },
  {
    "id": "B054",
    "title": "文件上传失败与断点续传",
    "cat": "错误修复与性能优化",
    "sub": "错误修复",
    "platform": [
      "Web",
      "App"
    ],
    "stage": "开发",
    "stack": [
      "HTTP",
      "JavaScript"
    ],
    "problem": "大文件上传常失败重来",
    "why": "整文件单请求无分片无校验",
    "before": "失败后从头重传",
    "after": "分片上传、校验、断点续传、进度反馈",
    "tags": [
      "上传",
      "分片"
    ],
    "keywords": [
      "分片",
      "断点续传",
      "校验"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：实现分片与已传分片查询，失败只补缺片并校验完整性。禁止：失败自动无限重传整文件。测试：中途断网恢复后从断点继续。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "200MB视频断网后续传完成"
  },
  {
    "id": "B055",
    "title": "支付回调与订单状态不一致",
    "cat": "错误修复与性能优化",
    "sub": "错误修复",
    "platform": [
      "后端",
      "App"
    ],
    "stage": "联调",
    "stack": [
      "HTTP",
      "支付接口"
    ],
    "problem": "付了钱订单显示未支付",
    "why": "只靠前端跳转结果，未处理异步回调",
    "before": "前端跳成功页就改订单状态",
    "after": "以服务端回调为准，查单兜底，状态机防重",
    "tags": [
      "支付",
      "回调"
    ],
    "keywords": [
      "异步回调",
      "查单",
      "幂等"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：以回调加主动查单双通道确认，状态变更做幂等。禁止：信任前端传来的支付成功标志。测试：模拟回调丢失与重复回调各测一次。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "回调延迟时查单兜底更新状态"
  },
  {
    "id": "B056",
    "title": "并发冲突与数据覆盖",
    "cat": "错误修复与性能优化",
    "sub": "错误修复",
    "platform": [
      "通用"
    ],
    "stage": "开发",
    "stack": [
      "数据库",
      "HTTP"
    ],
    "problem": "两人同时编辑互相覆盖",
    "why": "无版本控制的后写覆盖",
    "before": "直接更新整行数据",
    "after": "乐观锁版本号，冲突时提示合并",
    "tags": [
      "并发",
      "乐观锁"
    ],
    "keywords": [
      "版本号",
      "冲突",
      "乐观锁"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：给可编辑数据加版本号，提交校验版本并处理冲突提示。禁止：加全局锁串行化所有请求。测试：两窗口同时改同一条记录验证冲突提示。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "文档被他人改后保存提示刷新"
  },
  {
    "id": "B057",
    "title": "编码与乱码修复",
    "cat": "错误修复与性能优化",
    "sub": "兼容",
    "platform": [
      "通用"
    ],
    "stage": "开发",
    "stack": [
      "UTF-8",
      "HTTP"
    ],
    "problem": "中文显示乱码或问号",
    "why": "各环节编码不一致",
    "before": "逐个页面转码碰运气",
    "after": "全链路UTF-8并定位首个乱码环节",
    "tags": [
      "乱码",
      "编码"
    ],
    "keywords": [
      "UTF-8",
      "charset",
      "Content-Type"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：沿存储、传输、展示链路逐段查编码，统一UTF-8。禁止：用转码工具把乱码再转一层。测试：含生僻字与emoji的数据全链路往返验证。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "导出CSV中文乱码改为带BOM的UTF-8"
  },
  {
    "id": "B058",
    "title": "权限被拒后的降级体验",
    "cat": "错误修复与性能优化",
    "sub": "错误修复",
    "platform": [
      "App",
      "微信小程序"
    ],
    "stage": "开发",
    "stack": [
      "Kotlin",
      "Swift",
      "JavaScript"
    ],
    "problem": "拒权限后功能直接死掉",
    "why": "只设计授权成功路径",
    "before": "被拒后弹框循环申请",
    "after": "说明用途、给手动替代、引导设置",
    "tags": [
      "权限",
      "降级"
    ],
    "keywords": [
      "权限拒绝",
      "替代方案",
      "设置引导"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：为每个权限设计拒绝分支与无权限替代路径。禁止：被拒后反复弹窗或功能空白。测试：拒绝每个权限后仍能完成核心任务。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "拒定位后可手动选城市"
  },
  {
    "id": "B059",
    "title": "性能预算与回归门禁",
    "cat": "错误修复与性能优化",
    "sub": "性能优化",
    "platform": [
      "Web",
      "App"
    ],
    "stage": "维护",
    "stack": [
      "CI",
      "性能监控"
    ],
    "problem": "优化完又慢慢变卡",
    "why": "无预算无监控，劣化无人发现",
    "before": "靠用户投诉才优化",
    "after": "定体积与耗时预算，CI超标拦截",
    "tags": [
      "预算",
      "门禁"
    ],
    "keywords": [
      "性能预算",
      "CI",
      "回归"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：给包体积与关键耗时定预算并接入CI与线上监控告警。禁止：预算定得脱离实际导致全员绕过。测试：故意加体积验证CI能拦截。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "入口包超预算时合并被拦"
  },
  {
    "id": "B060",
    "title": "日志降噪与问题分级",
    "cat": "错误修复与性能优化",
    "sub": "错误修复",
    "platform": [
      "通用"
    ],
    "stage": "维护",
    "stack": [
      "日志",
      "监控"
    ],
    "problem": "日志刷屏真问题被淹没",
    "why": "级别乱用、无采样无聚合",
    "before": "所有日志打error",
    "after": "分级、聚合、采样，告警只报可行动项",
    "tags": [
      "日志",
      "告警"
    ],
    "keywords": [
      "日志分级",
      "采样",
      "聚合"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：梳理日志级别与告警规则，同类错误聚合计数。禁止：直接关日志躲清净。测试：模拟高频错误确认只告警一次。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "网络抖动日志聚合为一条趋势"
  },
  {
    "id": "B061",
    "title": "先复述需求再动手",
    "cat": "AI工作能力增强",
    "sub": "深度思考",
    "platform": [
      "通用"
    ],
    "stage": "需求",
    "stack": [
      "通用"
    ],
    "problem": "AI误解需求做偏方向",
    "why": "拿到一句话就开工，未确认边界",
    "before": "直接生成整页代码",
    "after": "先复述目标、边界、验收再实施",
    "tags": [
      "需求",
      "复述"
    ],
    "keywords": [
      "复述",
      "边界",
      "验收"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：先复述目标与不做事项，列假设与验收标准，确认后实施。禁止：把猜测当事实直接写进代码。测试：复述与原需求逐条对照无遗漏。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "做收藏功能前先确认是否含分组"
  },
  {
    "id": "B062",
    "title": "拆解复杂任务为可验证步骤",
    "cat": "AI工作能力增强",
    "sub": "规划",
    "platform": [
      "通用"
    ],
    "stage": "需求",
    "stack": [
      "通用"
    ],
    "problem": "大任务一团乱、做一半推翻",
    "why": "未拆分依赖与验证点",
    "before": "一口气写完再整体调试",
    "after": "拆小步，每步有产出与验证方式",
    "tags": [
      "拆解",
      "规划"
    ],
    "keywords": [
      "任务拆分",
      "依赖",
      "里程碑"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：把任务拆成有序小步，标注依赖、风险与每步验证方法。禁止：拆得过碎或步骤无验收标准。测试：每步完成后按其验证方式打勾。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "支付接入拆为下单、回调、查单、退款四步"
  },
  {
    "id": "B063",
    "title": "动手前先查现有代码",
    "cat": "AI工作能力增强",
    "sub": "防马虎",
    "platform": [
      "通用"
    ],
    "stage": "开发",
    "stack": [
      "通用"
    ],
    "problem": "重复造轮子、与现有风格冲突",
    "why": "不看项目就新写一套",
    "before": "新写工具函数不查已有",
    "after": "先搜索同类实现与约定再决定复用或新增",
    "tags": [
      "复用",
      "规范"
    ],
    "keywords": [
      "代码搜索",
      "现有实现",
      "约定"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：先检索项目内同类功能、工具与命名约定，优先复用。禁止：复制粘贴改名当新实现。测试：新增代码与现有风格对照检查。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "已有格式化金额函数直接复用"
  },
  {
    "id": "B064",
    "title": "查官方文档而非凭记忆",
    "cat": "AI工作能力增强",
    "sub": "查文档",
    "platform": [
      "通用"
    ],
    "stage": "开发",
    "stack": [
      "官方文档"
    ],
    "problem": "用已废弃API或参数记错",
    "why": "凭训练记忆写接口",
    "before": "凭印象写SDK参数",
    "after": "查当前版本官方文档并标注出处",
    "tags": [
      "文档",
      "版本"
    ],
    "keywords": [
      "官方文档",
      "API版本",
      "废弃"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：涉及API先查对应版本官方文档，核对参数与废弃说明。禁止：引用博客二手说法当权威。测试：所用参数与文档逐一核对。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "支付SDK参数以官方最新文档为准"
  },
  {
    "id": "B065",
    "title": "多方案对比再选型",
    "cat": "AI工作能力增强",
    "sub": "深度思考",
    "platform": [
      "通用"
    ],
    "stage": "设计",
    "stack": [
      "通用"
    ],
    "problem": "选型拍脑袋后期返工",
    "why": "只想一个方案就定",
    "before": "直接用最熟的库",
    "after": "列2-3方案比成本、风险、扩展性",
    "tags": [
      "选型",
      "对比"
    ],
    "keywords": [
      "方案对比",
      "权衡",
      "成本"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：列候选方案并按成本、风险、维护、扩展打分后推荐。禁止：为凑数列明显不可行方案。测试：推荐理由能对应到具体约束。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "状态管理三方案对比后选轻量方案"
  },
  {
    "id": "B066",
    "title": "找反例与边界条件",
    "cat": "AI工作能力增强",
    "sub": "深度思考",
    "platform": [
      "通用"
    ],
    "stage": "设计",
    "stack": [
      "通用"
    ],
    "problem": "正常路径好、异常全崩",
    "why": "只想顺利情况",
    "before": "只测正常输入",
    "after": "系统列空、极值、并发、失败等边界",
    "tags": [
      "边界",
      "反例"
    ],
    "keywords": [
      "边界条件",
      "异常",
      "极值"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：为功能列边界清单：空、极值、重复、并发、失败、权限。禁止：只列边界不给处理方式。测试：每个边界都有处理与测试用例。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "下单考虑库存为0与重复点击"
  },
  {
    "id": "B067",
    "title": "审查自己的改动",
    "cat": "AI工作能力增强",
    "sub": "审查",
    "platform": [
      "通用"
    ],
    "stage": "开发",
    "stack": [
      "Git"
    ],
    "problem": "改完引入回归不自知",
    "why": "写完不看diff就提交",
    "before": "提交前不看变更",
    "after": "逐文件看diff，查误改与遗漏",
    "tags": [
      "自查",
      "diff"
    ],
    "keywords": [
      "diff审查",
      "回归",
      "误改"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：提交前逐行审查diff，核对每处改动都有目的。禁止：只看新增不看删除与配置变更。测试：diff中无调试代码与无关文件。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "发现误改了配置文件及时还原"
  },
  {
    "id": "B068",
    "title": "代码审查清单",
    "cat": "AI工作能力增强",
    "sub": "审查",
    "platform": [
      "通用"
    ],
    "stage": "开发",
    "stack": [
      "通用"
    ],
    "problem": "审查靠感觉漏问题",
    "why": "无清单凭经验扫",
    "before": "快速浏览说没问题",
    "after": "按正确性、安全、性能、可读逐项查",
    "tags": [
      "Code Review",
      "清单"
    ],
    "keywords": [
      "审查清单",
      "安全",
      "性能"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：按清单审查：逻辑、安全、性能、错误处理、测试覆盖。禁止：只挑格式问题不看逻辑。测试：每项清单给出结论或问题定位。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "审查发现未校验的用户输入"
  },
  {
    "id": "B069",
    "title": "根因分析五问法",
    "cat": "AI工作能力增强",
    "sub": "深度思考",
    "platform": [
      "通用"
    ],
    "stage": "维护",
    "stack": [
      "通用"
    ],
    "problem": "治标不治本问题反复",
    "why": "停在表面症状就修",
    "before": "报错就加判空了事",
    "after": "连问五层为什么找到系统性根因",
    "tags": [
      "根因",
      "五问"
    ],
    "keywords": [
      "5 Whys",
      "根因",
      "复发"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：对问题连问为什么直到可行动的系统原因，并防复发。禁止：问到归咎个人就停。测试：修复后同类问题不再复现。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "崩溃根因是接口契约无校验而非单个判空"
  },
  {
    "id": "B070",
    "title": "假设驱动调试",
    "cat": "AI工作能力增强",
    "sub": "防马虎",
    "platform": [
      "通用"
    ],
    "stage": "开发",
    "stack": [
      "调试"
    ],
    "problem": "调试靠乱改碰运气",
    "why": "无假设无证据乱试",
    "before": "改一处试一次无记录",
    "after": "列假设、设计验证、逐个排除",
    "tags": [
      "调试",
      "假设"
    ],
    "keywords": [
      "假设",
      "验证",
      "排除法"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：列可能原因按概率排序，逐个用日志或实验验证排除。禁止：同时改多处无法归因。测试：每个假设有验证结果记录。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "白屏假设逐个排除后锁定资源404"
  },
  {
    "id": "B071",
    "title": "上下文整理与交接摘要",
    "cat": "AI工作能力增强",
    "sub": "上下文",
    "platform": [
      "通用"
    ],
    "stage": "维护",
    "stack": [
      "文档"
    ],
    "problem": "长对话后AI忘记前文决定",
    "why": "关键决定散落对话未沉淀",
    "before": "每次重讲项目背景",
    "after": "沉淀目标、决定、现状、待办为摘要",
    "tags": [
      "上下文",
      "摘要"
    ],
    "keywords": [
      "交接",
      "摘要",
      "决定记录"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：把目标、已定决定、当前状态、待办整理成结构化摘要。禁止：摘要只堆过程不写结论。测试：新会话只看摘要能接续工作。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "项目摘要含技术栈与未决问题"
  },
  {
    "id": "B072",
    "title": "项目记忆文件维护",
    "cat": "AI工作能力增强",
    "sub": "记忆",
    "platform": [
      "通用"
    ],
    "stage": "维护",
    "stack": [
      "Markdown"
    ],
    "problem": "同样的坑反复踩",
    "why": "经验不记录、规则不沉淀",
    "before": "口头约定下次忘",
    "after": "维护项目说明、坑点、约定文件",
    "tags": [
      "记忆",
      "文档"
    ],
    "keywords": [
      "项目记忆",
      "约定",
      "坑点"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：把约定、坑点、命令沉淀到项目记忆文件并保持更新。禁止：把临时状态与长期规则混在一起。测试：新任务先读记忆文件再动手。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "记录构建命令与已知的兼容坑"
  },
  {
    "id": "B073",
    "title": "长任务进度与断点续作",
    "cat": "AI工作能力增强",
    "sub": "规划",
    "platform": [
      "通用"
    ],
    "stage": "开发",
    "stack": [
      "通用"
    ],
    "problem": "长任务中断后不知做到哪",
    "why": "无进度记录",
    "before": "靠记忆续作",
    "after": "任务清单打勾+阶段小结+下一步",
    "tags": [
      "进度",
      "断点"
    ],
    "keywords": [
      "任务清单",
      "阶段小结",
      "续作"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：维护任务清单与阶段小结，中断后按记录续作不重做。禁止：清单与实际进度脱节。测试：中断恢复后能指出下一步具体动作。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "重构进行到第三步有记录可续"
  },
  {
    "id": "B074",
    "title": "提问前先自查信息",
    "cat": "AI工作能力增强",
    "sub": "防马虎",
    "platform": [
      "通用"
    ],
    "stage": "需求",
    "stack": [
      "通用"
    ],
    "problem": "频繁问可自查的问题",
    "why": "未查代码文档就提问",
    "before": "问接口字段而不查定义",
    "after": "先查代码、文档、日志再带结论提问",
    "tags": [
      "自查",
      "提问"
    ],
    "keywords": [
      "先查后问",
      "证据"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：提问前先查现有资料，带着已查结果与具体疑点提问。禁止：把开放问题抛回给用户。测试：问题附带已排除的可能性。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "查完类型定义只问业务含义"
  },
  {
    "id": "B075",
    "title": "估算工作量与风险",
    "cat": "AI工作能力增强",
    "sub": "规划",
    "platform": [
      "通用"
    ],
    "stage": "需求",
    "stack": [
      "通用"
    ],
    "problem": "承诺时间总跳票",
    "why": "只估顺利情况",
    "before": "拍脑袋报一天",
    "after": "拆任务估区间并标风险与依赖",
    "tags": [
      "估算",
      "风险"
    ],
    "keywords": [
      "工时估算",
      "区间",
      "依赖"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：拆分后逐项估区间，标外部依赖与不确定项再汇总。禁止：给单点承诺不留缓冲。测试：实际耗时落在估算区间内。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "含联调等待的估算分开标注"
  },
  {
    "id": "B076",
    "title": "识别需求中的隐藏约束",
    "cat": "AI工作能力增强",
    "sub": "深度思考",
    "platform": [
      "通用"
    ],
    "stage": "需求",
    "stack": [
      "通用"
    ],
    "problem": "做完才发现合规或成本问题",
    "why": "只听表面功能不问约束",
    "before": "直接做支付功能",
    "after": "追问预算、合规、平台、数据约束",
    "tags": [
      "约束",
      "需求"
    ],
    "keywords": [
      "隐藏约束",
      "合规",
      "预算"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：从成本、合规、平台规则、数据四方面追问约束。禁止：假设无约束直接选最贵方案。测试：约束清单经确认后才定方案。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "先确认小程序支付类目资质"
  },
  {
    "id": "B077",
    "title": "输出结构化结论",
    "cat": "AI工作能力增强",
    "sub": "上下文",
    "platform": [
      "通用"
    ],
    "stage": "维护",
    "stack": [
      "Markdown"
    ],
    "problem": "回答一大段找不到重点",
    "why": "无结构堆文字",
    "before": "长段落混结论与过程",
    "after": "结论先行、要点列表、附下一步",
    "tags": [
      "表达",
      "结构"
    ],
    "keywords": [
      "结论先行",
      "要点",
      "下一步"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：先给结论再给依据与下一步，重要数字单独标出。禁止：用结构掩盖内容空洞。测试：读者十秒内能找到结论与待办。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "排查报告首行写根因与影响范围"
  },
  {
    "id": "B078",
    "title": "不确定时明确标注",
    "cat": "AI工作能力增强",
    "sub": "防马虎",
    "platform": [
      "通用"
    ],
    "stage": "开发",
    "stack": [
      "通用"
    ],
    "problem": "AI把猜测说成事实误导决策",
    "why": "不区分已知与推测",
    "before": "断言某API支持某功能",
    "after": "标注已验证、推测、待确认三类",
    "tags": [
      "诚实",
      "标注"
    ],
    "keywords": [
      "不确定",
      "已验证",
      "推测"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：区分已验证事实与推测，推测给出验证方法。禁止：用模糊措辞掩盖不确定。测试：每个关键结论可追溯到验证方式。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "标注该参数需查文档确认"
  },
  {
    "id": "B079",
    "title": "最小改动原则",
    "cat": "AI工作能力增强",
    "sub": "防马虎",
    "platform": [
      "通用"
    ],
    "stage": "开发",
    "stack": [
      "Git"
    ],
    "problem": "修小bug顺手大重构引新bug",
    "why": "改动范围失控",
    "before": "修一处顺带重写模块",
    "after": "只改与问题直接相关的最小范围",
    "tags": [
      "最小改动",
      "范围"
    ],
    "keywords": [
      "最小改动",
      "回归风险"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：限定改动范围，无关优化另开任务并说明。禁止：以最小改动为由留明显隐患不报。测试：diff范围与问题一一对应。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "修空指针只改判空与调用方"
  },
  {
    "id": "B080",
    "title": "先写失败复现再修复",
    "cat": "AI工作能力增强",
    "sub": "审查",
    "platform": [
      "通用"
    ],
    "stage": "开发",
    "stack": [
      "测试"
    ],
    "problem": "修没修好全靠感觉",
    "why": "无复现步骤",
    "before": "改完说应该好了",
    "after": "先稳定复现，修复后同步骤验证",
    "tags": [
      "复现",
      "验证"
    ],
    "keywords": [
      "复现步骤",
      "回归"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：先写可重复的复现步骤，修复后原样验证并补自动化测试。禁止：复现依赖偶然环境不记录条件。测试：复现步骤他人可照做。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "录下触发路径修复后逐项核对"
  },
  {
    "id": "B081",
    "title": "数据先行：先看日志与指标",
    "cat": "AI工作能力增强",
    "sub": "深度思考",
    "platform": [
      "通用"
    ],
    "stage": "维护",
    "stack": [
      "日志",
      "监控"
    ],
    "problem": "凭感觉优化错方向",
    "why": "无数据拍脑袋",
    "before": "感觉慢就换框架",
    "after": "先看耗时分布与错误率再定优化点",
    "tags": [
      "数据",
      "指标"
    ],
    "keywords": [
      "日志",
      "指标",
      "分布"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：先收集耗时与错误数据，按影响排序再动手。禁止：只看平均数忽略长尾。测试：优化点有数据支撑排序。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "发现慢在长尾请求而非平均"
  },
  {
    "id": "B082",
    "title": "反向检查：这会弄坏什么",
    "cat": "AI工作能力增强",
    "sub": "审查",
    "platform": [
      "通用"
    ],
    "stage": "开发",
    "stack": [
      "通用"
    ],
    "problem": "改动破坏未想到的功能",
    "why": "只想目标功能",
    "before": "改公共函数不查调用方",
    "after": "列受影响调用方与数据并逐项回归",
    "tags": [
      "影响分析",
      "回归"
    ],
    "keywords": [
      "调用方",
      "影响范围",
      "回归"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：改公共逻辑前列全部调用方与受影响数据，逐项回归。禁止：只测改动点本身。测试：受影响清单每项有验证结果。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "改金额格式化后核对所有展示处"
  },
  {
    "id": "B083",
    "title": "命名与可读性自查",
    "cat": "AI工作能力增强",
    "sub": "审查",
    "platform": [
      "通用"
    ],
    "stage": "开发",
    "stack": [
      "通用"
    ],
    "problem": "代码过月看不懂",
    "why": "命名随意、函数过长",
    "before": "变量名a、b、temp满天飞",
    "after": "见名知意、函数单一职责、注释写为什么",
    "tags": [
      "可读性",
      "命名"
    ],
    "keywords": [
      "命名",
      "单一职责",
      "注释"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：审查命名与函数长度，注释解释原因而非复述代码。禁止：为可读性过度抽象。测试：陌生人能快速说清函数职责。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "把handleData改名为submitOrder"
  },
  {
    "id": "B084",
    "title": "安全意识清单",
    "cat": "AI工作能力增强",
    "sub": "审查",
    "platform": [
      "通用"
    ],
    "stage": "开发",
    "stack": [
      "安全"
    ],
    "problem": "注入、越权等漏洞上线",
    "why": "不做安全检查",
    "before": "拼接SQL、前端判权限",
    "after": "按注入、越权、敏感信息逐项查",
    "tags": [
      "安全",
      "清单"
    ],
    "keywords": [
      "注入",
      "越权",
      "敏感信息"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：按输入校验、权限、敏感数据、依赖漏洞逐项审查。禁止：只查前端不查接口权限。测试：每项有结论，问题有修复与复测。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "发现接口未校验数据归属"
  },
  {
    "id": "B085",
    "title": "性能意识前置",
    "cat": "AI工作能力增强",
    "sub": "深度思考",
    "platform": [
      "通用"
    ],
    "stage": "设计",
    "stack": [
      "通用"
    ],
    "problem": "做完才发现架构撑不住量级",
    "why": "设计时不问数据量与并发",
    "before": "列表默认全量加载",
    "after": "设计时明确量级、分页、缓存策略",
    "tags": [
      "性能",
      "设计"
    ],
    "keywords": [
      "数据量",
      "并发",
      "分页"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：设计阶段确认数据量级与访问模式，预留分页与缓存。禁止：过早优化无量级依据。测试：设计文档写明量级假设。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "先问日活与数据量再定方案"
  },
  {
    "id": "B086",
    "title": "文档与代码同步",
    "cat": "AI工作能力增强",
    "sub": "记忆",
    "platform": [
      "通用"
    ],
    "stage": "维护",
    "stack": [
      "Markdown"
    ],
    "problem": "文档过期误导新人",
    "why": "改代码不改文档",
    "before": "接口变了文档没变",
    "after": "改动时同步更新相关文档与示例",
    "tags": [
      "文档",
      "同步"
    ],
    "keywords": [
      "文档同步",
      "示例",
      "变更"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：代码变更时检索相关文档一并更新并核对示例可运行。禁止：只改版本号不改内容。测试：文档示例照做能跑通。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "接口加字段同步更新文档"
  },
  {
    "id": "B087",
    "title": "决策记录 ADR",
    "cat": "AI工作能力增强",
    "sub": "规划",
    "platform": [
      "通用"
    ],
    "stage": "设计",
    "stack": [
      "Markdown"
    ],
    "problem": "过段时间不知为何这样选",
    "why": "重大决定无记录",
    "before": "选型理由只在聊天里",
    "after": "记录背景、选项、决定、后果",
    "tags": [
      "ADR",
      "决策"
    ],
    "keywords": [
      "决策记录",
      "背景",
      "后果"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：为重大技术决定写ADR：背景、候选、决定与代价。禁止：只记结论不记被否方案。测试：新人读ADR能理解取舍。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "记录为何选单体而非微服务"
  },
  {
    "id": "B088",
    "title": "复盘与经验沉淀",
    "cat": "AI工作能力增强",
    "sub": "记忆",
    "platform": [
      "通用"
    ],
    "stage": "维护",
    "stack": [
      "Markdown"
    ],
    "problem": "同类事故重复发生",
    "why": "事后不复盘",
    "before": "修完就忘",
    "after": "复盘时间线、根因、改进项并跟踪",
    "tags": [
      "复盘",
      "改进"
    ],
    "keywords": [
      "复盘",
      "时间线",
      "改进项"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：事故后写复盘：时间线、根因、改进项与负责人期限。禁止：复盘变追责不落改进。测试：改进项逐项完成并验证。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "支付事故后补查单兜底"
  },
  {
    "id": "B089",
    "title": "拒绝错误前提并纠正",
    "cat": "AI工作能力增强",
    "sub": "深度思考",
    "platform": [
      "通用"
    ],
    "stage": "需求",
    "stack": [
      "通用"
    ],
    "problem": "顺着错误前提越做越错",
    "why": "不质疑前提假设",
    "before": "按错误接口文档开发",
    "after": "指出前提问题并给证据与替代路径",
    "tags": [
      "纠错",
      "前提"
    ],
    "keywords": [
      "错误前提",
      "证据",
      "替代"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：发现前提有误时先摆证据，再给可行替代并确认。禁止：只否定不给替代方案。测试：纠正后方向经确认再实施。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "指出该API已下线并给新接口"
  },
  {
    "id": "B090",
    "title": "把模糊目标变可测指标",
    "cat": "AI工作能力增强",
    "sub": "规划",
    "platform": [
      "通用"
    ],
    "stage": "需求",
    "stack": [
      "通用"
    ],
    "problem": "做得好不好无标准",
    "why": "目标只有体验好、要快",
    "before": "凭感觉验收",
    "after": "转成耗时、成功率等可测指标",
    "tags": [
      "指标",
      "验收"
    ],
    "keywords": [
      "可测指标",
      "成功率",
      "耗时"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：把模糊目标拆成可测量指标并定目标值与测法。禁止：指标与真实体验无关。测试：验收时能按指标判定达标。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "快定义为首屏1.5秒内"
  },
  {
    "id": "B091",
    "title": "TDD红绿重构小步循环",
    "cat": "测试上线与长期维护",
    "sub": "TDD",
    "platform": [
      "通用"
    ],
    "stage": "测试",
    "stack": [
      "单元测试"
    ],
    "problem": "先写代码后补测试总补不上",
    "why": "测试被当事后任务",
    "before": "功能写完再想测试",
    "after": "先写失败测试、最小实现、再重构",
    "tags": [
      "TDD",
      "单元测试"
    ],
    "keywords": [
      "红绿重构",
      "失败测试"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：按红绿重构小步推进，每步只加一个行为测试。禁止：一次写大量测试再写实现。测试：每个行为有对应测试且全绿。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "金额计算先写边界测试再实现"
  },
  {
    "id": "B092",
    "title": "单元测试覆盖核心逻辑",
    "cat": "测试上线与长期维护",
    "sub": "TDD",
    "platform": [
      "通用"
    ],
    "stage": "测试",
    "stack": [
      "Jest",
      "JUnit",
      "XCTest"
    ],
    "problem": "改逻辑怕改坏",
    "why": "核心计算无测试保护",
    "before": "只测页面能打开",
    "after": "纯逻辑函数全覆盖边界与异常",
    "tags": [
      "单元测试",
      "覆盖"
    ],
    "keywords": [
      "纯函数",
      "边界",
      "异常"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：为核心纯逻辑补正常、边界、异常三类用例。禁止：为覆盖率测无意义代码。测试：故意改错逻辑时测试能变红。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "折扣计算覆盖满减临界值"
  },
  {
    "id": "B093",
    "title": "接口契约测试",
    "cat": "测试上线与长期维护",
    "sub": "测试",
    "platform": [
      "通用"
    ],
    "stage": "联调",
    "stack": [
      "HTTP",
      "契约测试"
    ],
    "problem": "前后端字段对不上上线才发现",
    "why": "契约靠口头约定",
    "before": "联调时才发现字段改名",
    "after": "契约用例锁定字段与类型，变更先改契约",
    "tags": [
      "契约",
      "接口"
    ],
    "keywords": [
      "contract test",
      "字段",
      "类型"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：把接口字段、类型、错误码写成契约测试并在CI运行。禁止：契约与真实接口脱节不更新。测试：改字段名时契约测试先报警。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "订单接口契约锁定状态枚举"
  },
  {
    "id": "B094",
    "title": "E2E核心路径自动化",
    "cat": "测试上线与长期维护",
    "sub": "E2E",
    "platform": [
      "Web",
      "App"
    ],
    "stage": "测试",
    "stack": [
      "Playwright",
      "Cypress"
    ],
    "problem": "发版前手动点全流程易漏",
    "why": "核心路径无自动化",
    "before": "每次发版人工回归",
    "after": "登录下单支付等核心路径E2E覆盖",
    "tags": [
      "E2E",
      "核心路径"
    ],
    "keywords": [
      "Playwright",
      "端到端",
      "冒烟"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：挑最核心用户路径写E2E，数据隔离且可重复运行。禁止：E2E写满细节导致又慢又脆。测试：CI中E2E稳定通过且失败有截图。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "下单全流程E2E每日跑"
  },
  {
    "id": "B095",
    "title": "测试数据工厂与隔离",
    "cat": "测试上线与长期维护",
    "sub": "测试",
    "platform": [
      "通用"
    ],
    "stage": "测试",
    "stack": [
      "测试数据"
    ],
    "problem": "测试互相污染结果飘忽",
    "why": "共用脏数据无清理",
    "before": "测试依赖线上数据",
    "after": "工厂造数、独立账号、跑后清理",
    "tags": [
      "造数",
      "隔离"
    ],
    "keywords": [
      "测试数据",
      "工厂",
      "清理"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：用工厂生成独立测试数据，明确清理与隔离策略。禁止：测试间共享可变状态。测试：并行跑测试结果稳定。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "每条E2E用独立新账号"
  },
  {
    "id": "B096",
    "title": "回归测试清单维护",
    "cat": "测试上线与长期维护",
    "sub": "回归",
    "platform": [
      "通用"
    ],
    "stage": "测试",
    "stack": [
      "测试清单"
    ],
    "problem": "修A坏B反复出现",
    "why": "回归靠记忆",
    "before": "发版前随便点几下",
    "after": "维护核心功能清单，缺陷补用例",
    "tags": [
      "回归",
      "清单"
    ],
    "keywords": [
      "回归清单",
      "缺陷用例"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：维护分级回归清单，每修一个缺陷补一条防回归用例。禁止：清单只增不删臃肿无人跑。测试：发版按清单执行并记录结果。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "支付缺陷修复后加入回归清单"
  },
  {
    "id": "B097",
    "title": "冒烟测试与发版门禁",
    "cat": "测试上线与长期维护",
    "sub": "发布",
    "platform": [
      "通用"
    ],
    "stage": "上线",
    "stack": [
      "CI"
    ],
    "problem": "带病发版核心功能不可用",
    "why": "无发版前自动检查",
    "before": "手动打包直接发",
    "after": "构建、单测、冒烟全过才可发",
    "tags": [
      "门禁",
      "冒烟"
    ],
    "keywords": [
      "CI",
      "冒烟测试",
      "发版"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：把构建、测试、冒烟设为发版门禁，失败禁止发布。禁止：为赶时间绕过门禁无记录。测试：故意引入失败验证门禁拦截。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "冒烟不过时发布按钮被锁"
  },
  {
    "id": "B098",
    "title": "灰度发布与回滚预案",
    "cat": "测试上线与长期维护",
    "sub": "发布",
    "platform": [
      "Web",
      "App",
      "微信小程序"
    ],
    "stage": "上线",
    "stack": [
      "发布系统"
    ],
    "problem": "全量发布出问题影响所有人",
    "why": "无灰度无回滚",
    "before": "直接全量上线",
    "after": "小比例灰度观察指标，备一键回滚",
    "tags": [
      "灰度",
      "回滚"
    ],
    "keywords": [
      "灰度发布",
      "回滚",
      "指标"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：定灰度比例与观察指标，回滚步骤预先演练。禁止：灰度无观察指标形同虚设。测试：灰度期指标正常才扩大比例。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "先放5%用户观察崩溃率"
  },
  {
    "id": "B099",
    "title": "版本管理与变更日志",
    "cat": "测试上线与长期维护",
    "sub": "发布",
    "platform": [
      "通用"
    ],
    "stage": "上线",
    "stack": [
      "Git",
      "SemVer"
    ],
    "problem": "不知每版改了什么",
    "why": "版本号乱、日志缺失",
    "before": "版本随便加一",
    "after": "语义化版本+面向用户的变更日志",
    "tags": [
      "版本",
      "日志"
    ],
    "keywords": [
      "SemVer",
      "CHANGELOG"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：按语义化版本发版，日志写用户可感知变化与修复。禁止：日志只写优化若干。测试：任意版本能查到对应变更。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "1.2.0日志列新功能与修复"
  },
  {
    "id": "B100",
    "title": "线上监控与告警阈值",
    "cat": "测试上线与长期维护",
    "sub": "监控",
    "platform": [
      "通用"
    ],
    "stage": "维护",
    "stack": [
      "监控",
      "告警"
    ],
    "problem": "线上故障靠用户投诉才知",
    "why": "无监控或告警太吵被忽略",
    "before": "只看服务器存活",
    "after": "核心指标监控+分级告警+值班响应",
    "tags": [
      "监控",
      "告警"
    ],
    "keywords": [
      "错误率",
      "延迟",
      "告警阈值"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：监控错误率、延迟、核心转化并设分级告警与响应流程。禁止：告警无负责人等于没有。测试：模拟故障验证告警能触达。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "错误率超阈值五分钟内告警"
  },
  {
    "id": "B101",
    "title": "日志规范与问题追踪ID",
    "cat": "测试上线与长期维护",
    "sub": "监控",
    "platform": [
      "通用"
    ],
    "stage": "维护",
    "stack": [
      "日志"
    ],
    "problem": "跨服务问题查不到链路",
    "why": "日志无统一ID与格式",
    "before": "各服务日志格式不一",
    "after": "全链路traceId+结构化日志",
    "tags": [
      "traceId",
      "结构化日志"
    ],
    "keywords": [
      "链路追踪",
      "结构化",
      "日志规范"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：请求全程带traceId，日志结构化含关键字段且脱敏。禁止：日志打印密码等敏感信息。测试：凭一个ID串起全链路日志。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "用订单号查到完整调用链"
  },
  {
    "id": "B102",
    "title": "数据备份与恢复演练",
    "cat": "测试上线与长期维护",
    "sub": "备份",
    "platform": [
      "后端"
    ],
    "stage": "维护",
    "stack": [
      "数据库",
      "备份"
    ],
    "problem": "数据丢了才发现备份不可用",
    "why": "只备份从未恢复验证",
    "before": "定时备份无人检查",
    "after": "定期备份+异地存+恢复演练计时",
    "tags": [
      "备份",
      "恢复"
    ],
    "keywords": [
      "恢复演练",
      "异地备份",
      "RTO"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：定备份频率与保留期，定期在隔离环境演练恢复并计时。禁止：备份与生产同机同盘。测试：演练能恢复到指定时间点。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "季度恢复演练验证订单数据完整"
  },
  {
    "id": "B103",
    "title": "数据库迁移安全流程",
    "cat": "测试上线与长期维护",
    "sub": "维护",
    "platform": [
      "后端"
    ],
    "stage": "上线",
    "stack": [
      "数据库",
      "迁移"
    ],
    "problem": "改表导致线上锁表或丢数据",
    "why": "直接在生产执行变更",
    "before": "高峰期加字段锁表",
    "after": "迁移脚本评审、先备份、低峰执行、可回滚",
    "tags": [
      "迁移",
      "回滚"
    ],
    "keywords": [
      "DDL",
      "锁表",
      "回滚脚本"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：迁移脚本先在仿真环境验证，备回滚并选低峰执行。禁止：无回滚脚本就上生产。测试：迁移后核对数据量与关键查询。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "加索引在线执行不锁表"
  },
  {
    "id": "B104",
    "title": "配置与密钥管理",
    "cat": "测试上线与长期维护",
    "sub": "维护",
    "platform": [
      "通用"
    ],
    "stage": "上线",
    "stack": [
      "环境变量",
      "密钥管理"
    ],
    "problem": "密钥写进代码仓库泄露",
    "why": "图方便硬编码密钥",
    "before": "API密钥提交到Git",
    "after": "密钥进环境变量或密钥服务，仓库只留示例",
    "tags": [
      "密钥",
      "配置"
    ],
    "keywords": [
      "环境变量",
      "密钥轮换",
      ".env"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：梳理全部密钥移出代码，配置分环境并支持轮换。禁止：把生产密钥发到聊天或文档。测试：仓库扫描无密钥且旧密钥已轮换。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "支付密钥迁入密钥管理服务"
  },
  {
    "id": "B105",
    "title": "依赖升级节奏与安全补丁",
    "cat": "测试上线与长期维护",
    "sub": "维护",
    "platform": [
      "通用"
    ],
    "stage": "维护",
    "stack": [
      "依赖管理"
    ],
    "problem": "依赖老旧漏洞无人管",
    "why": "长期不升级一次升崩",
    "before": "三年不升依赖",
    "after": "定期小步升级+漏洞扫描+回归",
    "tags": [
      "依赖",
      "补丁"
    ],
    "keywords": [
      "漏洞扫描",
      "小步升级"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：建依赖升级节奏，安全补丁优先，小步升级配回归。禁止：一次升级全部大版本。测试：升级后全量测试通过。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "每月处理高危漏洞依赖"
  },
  {
    "id": "B106",
    "title": "技术债清单与偿还计划",
    "cat": "测试上线与长期维护",
    "sub": "技术债",
    "platform": [
      "通用"
    ],
    "stage": "维护",
    "stack": [
      "重构"
    ],
    "problem": "债越积越多改不动",
    "why": "债无清单无优先级",
    "before": "靠感觉说代码烂",
    "after": "登记债项、影响、成本，排期偿还",
    "tags": [
      "技术债",
      "重构"
    ],
    "keywords": [
      "技术债清单",
      "优先级",
      "偿还"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：把技术债登记为可评估条目，按影响与成本排偿还顺序。禁止：只登记不排期永远不还。测试：每迭代有债项被关闭。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "重复代码合并列入下迭代"
  },
  {
    "id": "B107",
    "title": "重构安全网",
    "cat": "测试上线与长期维护",
    "sub": "技术债",
    "platform": [
      "通用"
    ],
    "stage": "开发",
    "stack": [
      "测试",
      "重构"
    ],
    "problem": "重构改坏行为不自知",
    "why": "无测试就大重构",
    "before": "直接重写模块",
    "after": "先补行为测试再小步重构",
    "tags": [
      "重构",
      "安全网"
    ],
    "keywords": [
      "行为测试",
      "小步重构"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：重构前用测试锁定现有行为，小步提交随时可回退。禁止：重构同时改行为混在一起。测试：每步测试全绿且行为不变。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "订单模块先补测试再拆分"
  },
  {
    "id": "B108",
    "title": "文档体系：上手与运维手册",
    "cat": "测试上线与长期维护",
    "sub": "文档",
    "platform": [
      "通用"
    ],
    "stage": "维护",
    "stack": [
      "Markdown"
    ],
    "problem": "新人上手靠口口相传",
    "why": "无文档或文档过期",
    "before": "只留代码无说明",
    "after": "快速上手、架构、运维排障三类文档",
    "tags": [
      "文档",
      "手册"
    ],
    "keywords": [
      "上手指南",
      "运维手册",
      "排障"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：建上手、架构、排障文档并随变更更新，命令可复制验证。禁止：文档写愿景不写操作步骤。测试：新人照文档能跑起项目。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "排障手册含常见故障处理"
  },
  {
    "id": "B109",
    "title": "API文档自动生成与示例",
    "cat": "测试上线与长期维护",
    "sub": "文档",
    "platform": [
      "后端"
    ],
    "stage": "维护",
    "stack": [
      "OpenAPI"
    ],
    "problem": "接口文档与实现不一致",
    "why": "手写文档易过期",
    "before": "文档字段与代码对不上",
    "after": "代码注解生成文档，示例可调通",
    "tags": [
      "OpenAPI",
      "接口文档"
    ],
    "keywords": [
      "自动生成",
      "示例",
      "注解"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：用OpenAPI从代码生成文档，示例请求真实可执行。禁止：文档示例用假数据调不通。测试：按文档示例调用接口成功。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "新接口上线即有可试调文档"
  },
  {
    "id": "B110",
    "title": "可观测性：指标日志链路",
    "cat": "测试上线与长期维护",
    "sub": "监控",
    "platform": [
      "后端"
    ],
    "stage": "维护",
    "stack": [
      "指标",
      "链路追踪"
    ],
    "problem": "故障定位靠猜",
    "why": "只有日志无指标链路",
    "before": "出问题翻日志大海捞针",
    "after": "指标看趋势、链路定位、日志查细节",
    "tags": [
      "可观测",
      "指标"
    ],
    "keywords": [
      "metrics",
      "tracing",
      "logging"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：补齐指标、链路、日志三件套并关联同一请求ID。禁止：埋点过多拖慢性能不评估。测试：一次故障能用三件套定位到服务。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "慢请求链路显示卡在缓存层"
  },
  {
    "id": "B111",
    "title": "容量评估与压测",
    "cat": "测试上线与长期维护",
    "sub": "测试",
    "platform": [
      "后端"
    ],
    "stage": "上线",
    "stack": [
      "压测",
      "性能"
    ],
    "problem": "活动流量冲垮服务",
    "why": "未评估容量就上线",
    "before": "凭感觉买服务器",
    "after": "按峰值压测找瓶颈并留余量",
    "tags": [
      "压测",
      "容量"
    ],
    "keywords": [
      "QPS",
      "瓶颈",
      "余量"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：估算峰值流量，压测核心接口找瓶颈并定扩容阈值。禁止：压测环境与生产差太多结论失真。测试：压测报告给出安全水位。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "大促前压测下单接口达目标QPS"
  },
  {
    "id": "B112",
    "title": "灾备与故障预案",
    "cat": "测试上线与长期维护",
    "sub": "维护",
    "platform": [
      "后端"
    ],
    "stage": "维护",
    "stack": [
      "灾备"
    ],
    "problem": "单点故障全站停摆",
    "why": "无预案临场慌乱",
    "before": "服务器挂了才想办法",
    "after": "列故障场景、切换步骤、联系人并演练",
    "tags": [
      "灾备",
      "预案"
    ],
    "keywords": [
      "故障预案",
      "切换",
      "演练"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：为关键单点写故障预案并定期演练切换与恢复。禁止：预案写完从不演练。测试：演练中能在目标时间恢复服务。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "数据库主备切换演练完成"
  },
  {
    "id": "B113",
    "title": "用户反馈闭环",
    "cat": "测试上线与长期维护",
    "sub": "维护",
    "platform": [
      "通用"
    ],
    "stage": "维护",
    "stack": [
      "工单",
      "反馈"
    ],
    "problem": "反馈石沉大海问题重复报",
    "why": "反馈无分类无回访",
    "before": "客服记录散落聊天",
    "after": "反馈分类、关联缺陷、修复后回访",
    "tags": [
      "反馈",
      "闭环"
    ],
    "keywords": [
      "工单",
      "分类",
      "回访"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：反馈统一入口分类，关联版本与缺陷，修复后通知用户。禁止：只收集不处理不回复。测试：抽查反馈都有处理状态。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "闪退反馈修复后回访确认"
  },
  {
    "id": "B114",
    "title": "数据埋点规范与校验",
    "cat": "测试上线与长期维护",
    "sub": "监控",
    "platform": [
      "通用"
    ],
    "stage": "开发",
    "stack": [
      "埋点",
      "数据分析"
    ],
    "problem": "埋点口径不一数据不可信",
    "why": "事件命名与参数随意",
    "before": "各页面自创事件名",
    "after": "事件字典、参数规范、上线前校验",
    "tags": [
      "埋点",
      "口径"
    ],
    "keywords": [
      "事件字典",
      "参数规范",
      "校验"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：建事件字典统一命名参数，发版前校验埋点触发与上报。禁止：埋点含用户隐私敏感字段。测试：核心漏斗数据与后台对得上。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "下单漏斗三步埋点口径统一"
  },
  {
    "id": "B115",
    "title": "隐私合规与数据删除",
    "cat": "测试上线与长期维护",
    "sub": "维护",
    "platform": [
      "通用"
    ],
    "stage": "上线",
    "stack": [
      "合规",
      "隐私"
    ],
    "problem": "注销后数据仍保留被投诉",
    "why": "未设计数据删除与导出",
    "before": "注销只改状态不删数据",
    "after": "梳理数据清单，支持导出与彻底删除",
    "tags": [
      "隐私",
      "合规"
    ],
    "keywords": [
      "数据删除",
      "导出",
      "注销"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：盘点个人数据存储位置，实现导出、删除与保留期策略。禁止：删除只删主表漏关联数据。测试：注销后各存储查不到个人数据。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "注销后头像、订单个人信息清除"
  },
  {
    "id": "B116",
    "title": "无障碍与兼容回归",
    "cat": "测试上线与长期维护",
    "sub": "回归",
    "platform": [
      "Web",
      "App"
    ],
    "stage": "测试",
    "stack": [
      "无障碍",
      "兼容"
    ],
    "problem": "改版后旧设备与读屏不可用",
    "why": "回归只测新设备",
    "before": "只在旗舰机验证",
    "after": "设备矩阵+键盘读屏纳入回归清单",
    "tags": [
      "无障碍",
      "兼容"
    ],
    "keywords": [
      "设备矩阵",
      "读屏",
      "键盘"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：把目标设备矩阵与无障碍检查纳入每版回归。禁止：清单过长导致无人执行。测试：矩阵设备核心流程全过。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "旧安卓与读屏走通下单"
  },
  {
    "id": "B117",
    "title": "发布检查清单",
    "cat": "测试上线与长期维护",
    "sub": "发布",
    "platform": [
      "通用"
    ],
    "stage": "上线",
    "stack": [
      "清单"
    ],
    "problem": "发版漏配域名或证书",
    "why": "靠记忆发版",
    "before": "发完发现接口指测试环境",
    "after": "环境、配置、证书、回滚逐项打勾",
    "tags": [
      "发版",
      "清单"
    ],
    "keywords": [
      "检查清单",
      "环境配置",
      "证书"
    ],
    "body": "围绕{app}的{feature}工作，用户是{user}，使用{tech}，运行于{platform}。要求：建发版清单覆盖配置、数据、监控、回滚并双人核对。禁止：清单照抄不更新与实际脱节。测试：按清单发版无遗漏项。验收：核心路径通过，异常有明确提示，改动范围可控。",
    "example": "清单拦下测试域名配置"
  },
  {
    "id": "B118",
    "title": "长期维护节奏与巡检",
    "cat": "测试上线与长期维护",
    "sub": "维护",
    "platform": [
      "通用"
    ],
    "stage": "维护",
    "stack": [
      "巡检"
    ],
    "problem": "系统年久失修隐患累积",
    "why": "无巡检等出事",
    "before": "证书过期才发现",
    "after": "月度巡检证书、备份、依赖、容量",
    "tags": [
      "巡检",
      "维护节奏"
    ],
    "keywords": [
      "月度巡检",
      "证书",
      "容量"
    ],
    "body": "请完成{app}中{feature}，服务对象{user}，基于{tech}，适配{platform}。要求：定巡检周期与项目，异常转工单跟踪关闭。禁止：巡检只打勾不处理异常。测试：巡检报告异常都有跟进。验收：与预期一致，旧功能不回归，并列出验证证据。",
    "example": "提前发现证书三十天后过期"
  },
  {
    "id": "B119",
    "title": "知识传承与结对审查",
    "cat": "测试上线与长期维护",
    "sub": "文档",
    "platform": [
      "通用"
    ],
    "stage": "维护",
    "stack": [
      "Code Review",
      "结对"
    ],
    "problem": "关键模块只有一人懂",
    "why": "知识单点无传承",
    "before": "核心逻辑无注释无审查",
    "after": "结对审查+模块说明+轮换负责",
    "tags": [
      "传承",
      "结对"
    ],
    "keywords": [
      "知识单点",
      "轮换",
      "模块说明"
    ],
    "body": "针对{app}的{feature}，站在{user}角度，用{tech}在{platform}落地。要求：核心模块结对审查并写模块说明，轮换负责人。禁止：只写文档无人验证能接手。测试：第二人能独立改该模块并上线。验收：问题消失或功能达标，且不引入新的兼容问题。",
    "example": "支付模块双人都能维护"
  },
  {
    "id": "B120",
    "title": "下线旧功能与数据清理",
    "cat": "测试上线与长期维护",
    "sub": "技术债",
    "platform": [
      "通用"
    ],
    "stage": "维护",
    "stack": [
      "重构",
      "数据清理"
    ],
    "problem": "旧功能无人用却拖累维护",
    "why": "不敢删怕出事",
    "before": "旧接口一直保留",
    "after": "查调用数据，公告期后下线并清数据",
    "tags": [
      "下线",
      "清理"
    ],
    "keywords": [
      "调用统计",
      "公告期",
      "数据清理"
    ],
    "body": "为{app}处理{feature}，面向{user}，技术栈{tech}，目标平台{platform}。要求：先统计旧功能调用，设公告期，逐步下线并清理数据代码。禁止：直接删除未查调用方。测试：下线后无报错且代码体积下降。验收：结果可复现、无新增报错，并说明改动文件与风险点。",
    "example": "旧版导出接口下线清理完成"
  }
];
