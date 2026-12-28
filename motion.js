/* AI Dev Toolbox V2 — 动效专区 motion.js
 * 用法：宿主渲染 demoHTML 后调用 window.MotionInit[id](containerEl)。
 * containerEl 可为演示容器或 .md-stage 本身；不传则自动在 document 中查找。
 * 动画以原生 CSS transition/keyframes + Web Animations API (element.animate) 实现。
 */
(function () {
  'use strict';
  var REDUCED = typeof window !== 'undefined' && window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function dur(ms) { return REDUCED ? 1 : ms; }
  function resolve(root, id) {
    if (root && root.querySelector) {
      if (root.classList && root.classList.contains('md-stage')) return root;
      return root.querySelector('[data-md="' + id + '"]') || root;
    }
    return document.querySelector('[data-md="' + id + '"]');
  }
  function q(root, sel) { return root ? root.querySelector(sel) : null; }
  function qa(root, sel) { return root ? Array.prototype.slice.call(root.querySelectorAll(sel)) : []; }
  function once(stage) {
    if (!stage || stage.dataset.mdBound === '1') return false;
    stage.dataset.mdBound = '1'; return true;
  }
  function burst(stage, anchor, glyphs, colors) {
    if (!stage || !anchor || REDUCED) return;
    var sr = stage.getBoundingClientRect(), ar = anchor.getBoundingClientRect();
    var cx = ar.left - sr.left + ar.width / 2, cy = ar.top - sr.top + ar.height / 2;
    for (var i = 0; i < 14; i++) {
      var p = document.createElement('span');
      var useGlyph = glyphs && i % 3 === 0;
      p.className = 'md-particle';
      p.textContent = useGlyph ? glyphs[i % glyphs.length] : '';
      var size = useGlyph ? 14 : 6 + Math.random() * 6;
      p.style.cssText = 'left:' + cx + 'px;top:' + cy + 'px;width:' + size + 'px;height:' + size +
        'px;font-size:' + size + 'px;line-height:1;color:' + colors[i % colors.length] +
        (useGlyph ? ';background:transparent' : ';background:' + colors[i % colors.length]);
      stage.appendChild(p);
      var ang = (Math.PI * 2 * i) / 14 + Math.random() * .5, dist = 46 + Math.random() * 52;
      p.animate([
        { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
        { transform: 'translate(calc(-50% + ' + Math.cos(ang) * dist + 'px),calc(-50% + ' +
          (Math.sin(ang) * dist - 18) + 'px)) scale(.3) rotate(' + (Math.random() * 160 - 80) + 'deg)', opacity: 0 }
      ], { duration: dur(620 + Math.random() * 260), easing: 'cubic-bezier(.22,1,.36,1)' })
        .onfinish = (function (el) { return function () { el.remove(); }; })(p);
    }
  }
  function pop(el, scale) {
    if (!el) return;
    el.animate([
      { transform: 'scale(1)' }, { transform: 'scale(' + (scale || 1.28) + ')' }, { transform: 'scale(1)' }
    ], { duration: dur(380), easing: 'cubic-bezier(.34,1.56,.64,1)' });
  }
  function chipGroup(stage, sel, onPick) {
    qa(stage, sel).forEach(function (chip) {
      chip.addEventListener('click', function () {
        qa(stage, sel).forEach(function (c) { c.classList.remove('is-on'); });
        chip.classList.add('is-on');
        if (onPick) onPick(chip.dataset.val, chip);
      });
    });
  }

  window.MOTION_DEMOS = [
    {
      id: 'button-press', name: '按钮按压', desc: '按下即缩、松开回弹，并带水波纹，手指立刻得到确认。',
      before: '点击后毫无变化，用户不确定是否点中，容易重复点击。',
      after: '按压缩放 0.93 + 阴影收拢 + 波纹扩散，松开弹性复位。',
      params: '时长 120–160ms · 缩放 0.90–0.95 · 缓动 cubic-bezier(.22,1,.36,1) · 波纹 550ms',
      scope: '主 CTA、提交、支付、工具栏按钮等一切可点元素',
      impl: 'CSS :active 做 transform:scale 与阴影过渡（只动 transform/opacity 不触发重排）；JS 在 pointerdown 按落点生成波纹 span，WAAPI 扩散后移除。',
      prompt: '为 {app} 的所有主按钮加按压反馈：按下 120ms 内缩放至 0.93 并收拢阴影，松开弹性回弹；点击处生成水波纹扩散消失。只用 transform/opacity，尊重 prefers-reduced-motion。',
      demoHTML: '<div class="md-stage" data-md="button-press"><div class="md-col">' +
        '<button type="button" class="md-btn md-press-btn" style="font-size:16px;padding:15px 38px">立即开始</button>' +
        '<div class="md-press-shadow"></div>' +
        '<div class="md-row"><button type="button" class="md-chip is-on" data-val="0.95">轻按</button>' +
        '<button type="button" class="md-chip" data-val="0.93">标准</button>' +
        '<button type="button" class="md-chip" data-val="0.88">强按</button></div>' +
        '<p class="md-hint">按住按钮感受缩放与阴影 · 已点击 <span class="md-count" data-role="count">0</span> 次</p>' +
        '</div></div>'
    },
    {
      id: 'elastic-rebound', name: '弹性回弹', desc: '拖拽松手后带过冲地弹回，像真实的橡皮筋与果冻。',
      before: '元素匀速滑回原位，机械生硬，没有物理感。',
      after: '下落加速、触地压扁、回弹过冲 2–3 次后静止。',
      params: '时长 700–900ms · 缓动 cubic-bezier(.34,1.56,.64,1) 或弹簧物理 · 过冲约 8%',
      scope: '下拉刷新、拖拽释放、开关、弹窗入场、图标选中',
      impl: 'Pointer Events 跟手拖拽；释放后用 WAAPI 多关键帧模拟重力下落 + squash 压扁 + 递减回弹。正式项目可用弹簧积分（stiffness/damping）逐帧求解。',
      prompt: '为 {app} 的可拖拽元素加弹性回弹：跟手拖动，松手后以弹簧物理（stiffness 170、damping 14）回位，触界时压扁再过冲回弹 2 次后静止，支持中断再次抓取。',
      demoHTML: '<div class="md-stage" data-md="elastic-rebound"><div class="md-elastic-track">' +
        '<div class="md-elastic-ball" data-role="ball" title="拖我"></div><div class="md-elastic-floor"></div></div>' +
        '<div class="md-row" style="margin-top:14px"><button type="button" class="md-btn md-btn--sm" data-role="drop">弹一下</button>' +
        '<button type="button" class="md-chip is-on" data-val="soft">软弹簧</button>' +
        '<button type="button" class="md-chip" data-val="hard">硬弹簧</button></div>' +
        '<p class="md-hint">直接拖拽小球到任意位置松手，看它弹回地面</p></div>'
    },
    {
      id: 'favorite', name: '收藏动画', desc: '星标旋转点亮并迸发星粒，收藏状态一目了然。',
      before: '图标瞬间变色，用户要盯着看才知道收藏成功没。',
      after: '星标旋转放大点亮、星粒四散、计数同步 +1。',
      params: '时长 350–450ms · 旋转 72° · 缓动 cubic-bezier(.34,1.56,.64,1) · 粒子 14 颗',
      scope: '收藏、书签、关注、加入清单',
      impl: '切换 .is-on 类驱动 CSS transform/color 过渡；JS 用 WAAPI 生成粒子向外飞散淡出；计数与状态同步更新并可再次点击取消。',
      prompt: '为 {app} 的收藏按钮加动画：点击时星标旋转 72° 放大点亮为金色，迸发 12–16 颗星粒后淡出，收藏数同步增减；再次点击恢复灰色，状态需持久化。',
      demoHTML: '<div class="md-stage" data-md="favorite"><div class="md-col">' +
        '<button type="button" class="md-iconbtn md-fav-btn" data-role="fav" aria-pressed="false" aria-label="收藏"><span class="md-star">★</span></button>' +
        '<div><span data-role="label">点击收藏</span> · <span class="md-count" data-role="count">1,284</span> 人已收藏</div>' +
        '<p class="md-hint">再点一次可取消收藏</p></div></div>'
    },
    {
      id: 'like', name: '点赞反馈', desc: '爱心跳动变红、粒子爆发，点赞的爽感拉满。',
      before: '数字默默 +1，毫无情绪反馈，用户不愿再点。',
      after: '爱心弹性跳动、红心粒子爆发、底色泛红、计数滚动。',
      params: '时长 300–420ms · 放大 1.3 倍回落 · 粒子 14 颗 · 缓动 spring',
      scope: '点赞、喜欢、双击点赞、动态/评论互动',
      impl: '与收藏同理：类切换 + WAAPI 粒子；双击场景可在落点生成大爱心缩放淡出。注意防连点抖动与计数最终一致性。',
      prompt: '为 {app} 的点赞按钮加反馈：点击爱心弹性放大 1.3 倍后回落并变红，爆发红心粒子，计数 +1；取消时恢复灰色。双击内容区在落点弹出大爱心。',
      demoHTML: '<div class="md-stage" data-md="like"><div class="md-col">' +
        '<button type="button" class="md-iconbtn md-like-btn" data-role="like" aria-pressed="false" aria-label="点赞"><span class="md-heart">♥</span></button>' +
        '<div><span data-role="label">为这条动态点赞</span> · <span class="md-count" data-role="count">8,642</span></div>' +
        '<p class="md-hint">连点试试，粒子与计数实时联动</p></div></div>'
    },
    {
      id: 'page-transition', name: '页面转场', desc: '页面之间有方向地滑入滑出，用户始终知道自己在哪。',
      before: '页面硬切闪烁，前进后退方向感全无，像迷路。',
      after: '前进左滑、后退右滑，淡入/缩放可选，层级关系清晰。',
      params: '时长 300–380ms · 位移 100%→0 或 24px 淡入 · 缓动 cubic-bezier(.22,1,.36,1)',
      scope: 'SPA 路由切换、向导流程、Tab 内容、详情进出',
      impl: '新旧页绝对定位叠放，WAAPI 同时动画 translateX/opacity/scale，结束后旧页 visibility:hidden；方向由路由栈深度决定。',
      prompt: '为 {app} 加页面转场：前进时新页从右滑入、旧页左移淡出，后退方向相反，时长 340ms；支持滑动/淡入/缩放三种模式，转场中锁定重复导航。',
      demoHTML: '<div class="md-stage" data-md="page-transition"><div class="md-phone"><div class="md-phone-bar"></div>' +
        '<div class="md-pages">' +
        '<section class="md-page is-active"><h4>🏠 首页</h4><div class="md-page-art"></div><p>今日推荐与动态都在这里，向右进入发现页。</p></section>' +
        '<section class="md-page"><h4>🧭 发现</h4><div class="md-page-art md-page-art--b"></div><p>探索新内容、新朋友与热门话题。</p></section>' +
        '<section class="md-page"><h4>👤 我的</h4><div class="md-page-art md-page-art--c"></div><p>个人资料、收藏与设置入口。</p></section>' +
        '</div></div>' +
        '<div class="md-row" style="margin-top:14px"><button type="button" class="md-btn md-btn--ghost md-btn--sm" data-role="prev">← 上一页</button>' +
        '<button type="button" class="md-chip is-on" data-val="slide">滑动</button>' +
        '<button type="button" class="md-chip" data-val="fade">淡入</button>' +
        '<button type="button" class="md-chip" data-val="zoom">缩放</button>' +
        '<button type="button" class="md-btn md-btn--sm" data-role="next">下一页 →</button></div></div>'
    },
    {
      id: 'shared-element', name: '共享元素转场', desc: '卡片封面无缝长大成详情头图，视线不断线。',
      before: '点卡片后详情页突然出现，要重新找刚才看的是哪张图。',
      after: '封面从原位放大飞到详情位置，内容随后淡入。',
      params: '时长 420–520ms · FLIP 技术 · 缓动 cubic-bezier(.22,1,.36,1) · 圆角同步过渡',
      scope: '列表→详情、相册→大图、商品卡→商品页',
      impl: 'FLIP：记录封面 First 位置，打开详情测 Last 位置，克隆元素用 transform 从 First 动画到 Last（Invert+Play），到位后显示真实头图并移除克隆。',
      prompt: '为 {app} 的列表到详情加共享元素转场：用 FLIP 技术让卡片封面从原位置放大移动到详情头图位置（480ms），标题与正文随后淡入，返回时逆向动画。',
      demoHTML: '<div class="md-stage" data-md="shared-element" style="min-height:330px"><div class="md-shared-grid">' +
        '<button type="button" class="md-shared-card" data-title="海岛日落" data-sub="三亚 · 3 天 2 晚" data-grad="linear-gradient(135deg,#f59e0b,#f43f5e)"><div class="md-shared-thumb" style="background:linear-gradient(135deg,#f59e0b,#f43f5e)"></div><b>海岛日落</b><span>三亚 · 3 天 2 晚</span></button>' +
        '<button type="button" class="md-shared-card" data-title="雪山徒步" data-sub="川西 · 5 天 4 晚" data-grad="linear-gradient(135deg,#06b6d4,#4f46e5)"><div class="md-shared-thumb" style="background:linear-gradient(135deg,#06b6d4,#4f46e5)"></div><b>雪山徒步</b><span>川西 · 5 天 4 晚</span></button>' +
        '<button type="button" class="md-shared-card" data-title="古镇夜游" data-sub="乌镇 · 2 天 1 晚" data-grad="linear-gradient(135deg,#6366f1,#a855f7)"><div class="md-shared-thumb" style="background:linear-gradient(135deg,#6366f1,#a855f7)"></div><b>古镇夜游</b><span>乌镇 · 2 天 1 晚</span></button>' +
        '<button type="button" class="md-shared-card" data-title="草原星空" data-sub="呼伦贝尔 · 4 天" data-grad="linear-gradient(135deg,#14b8a6,#06b6d4)"><div class="md-shared-thumb" style="background:linear-gradient(135deg,#14b8a6,#06b6d4)"></div><b>草原星空</b><span>呼伦贝尔 · 4 天</span></button>' +
        '</div><div class="md-shared-detail" data-role="detail"><div class="md-shared-hero" data-role="hero"></div>' +
        '<h4 data-role="dtitle" style="margin:14px 0 4px"></h4><p data-role="dsub" style="color:var(--md-muted);font-size:13px;margin:0 0 14px"></p>' +
        '<button type="button" class="md-btn md-btn--sm" data-role="close">← 返回列表</button></div>' +
        '<p class="md-hint">点击任意卡片，封面会飞到详情头图位置</p></div>'
    },
    {
      id: 'scroll-linked', name: '滚动联动', desc: '进度条、视差头图、条目入场都跟滚动位置实时绑定。',
      before: '长页面滚动无参照，不知道读到哪、还剩多少。',
      after: '顶部进度条生长、头图视差缩放、条目逐个浮现。',
      params: '进度实时映射 scrollTop · 条目入场 500ms 上移 18px 淡入 · 视差系数 0.35',
      scope: '长文阅读、商品详情、活动页、信息流',
      impl: 'scroll 事件（rAF 节流）计算进度比驱动进度条与头图 transform；条目用位置判断或 IntersectionObserver 加 .is-in 入场。',
      prompt: '为 {app} 的长页面加滚动联动：顶部阅读进度条随滚动生长，头图以 0.35 系数视差缩放淡出，列表条目进入视口时上移淡入；用 rAF 节流保证 60fps。',
      demoHTML: '<div class="md-stage" data-md="scroll-linked"><div class="md-scrollbox" data-role="box">' +
        '<div class="md-progress"><i data-role="bar"></i></div>' +
        '<div class="md-parallax" data-role="hero">🌊 滚动联动演示</div>' +
        '<div class="md-scroll-item"><b>第一章 · 出发</b><span>向下滚动，观察进度条与头图变化。</span></div>' +
        '<div class="md-scroll-item"><b>第二章 · 沿途</b><span>条目进入视口时逐个浮现，不再硬生生出现。</span></div>' +
        '<div class="md-scroll-item"><b>第三章 · 抵达</b><span>进度条告诉你还剩多少，心里有底。</span></div>' +
        '<div class="md-scroll-item"><b>第四章 · 回望</b><span>滚回顶部，头图恢复原样，动画可逆。</span></div>' +
        '<div class="md-scroll-item"><b>终章 · 完成</b><span>进度 100%，阅读闭环达成。</span></div>' +
        '</div><div class="md-row" style="margin-top:12px"><button type="button" class="md-btn md-btn--ghost md-btn--sm" data-role="top">回顶部</button>' +
        '<span class="md-count" data-role="pct">0%</span>' +
        '<button type="button" class="md-btn md-btn--sm" data-role="bottom">滚到底</button></div></div>'
    },
    {
      id: 'sticky-category', name: '分类吸顶', desc: '分类栏吸顶跟随，滚动到哪高亮到哪，点击直达。',
      before: '长菜单滚下去就找不到分类，来回翻找。',
      after: '分类胶囊吸顶、当前分类自动高亮、点击平滑定位。',
      params: '吸顶 top:0 · 定位滚动 450ms 平滑 · 高亮过渡 220ms',
      scope: '外卖菜单、商品分类、设置分组、通讯录索引',
      impl: 'position:sticky 实现吸顶（零 JS 成本）；scroll 事件做 scroll-spy 判断当前分区高亮胶囊；点击用 scrollTo({behavior:smooth}) 并扣除吸顶高度。',
      prompt: '为 {app} 的长列表加分类吸顶：分类栏 position:sticky 吸顶，滚动时自动高亮当前分类（scroll-spy），点击分类平滑滚动定位并扣除吸顶栏高度。',
      demoHTML: '<div class="md-stage" data-md="sticky-category"><div class="md-scrollbox" data-role="box">' +
        '<div class="md-sticky-head">' +
        '<button type="button" class="md-chip is-on" data-val="0">🍜 主食</button>' +
        '<button type="button" class="md-chip" data-val="1">🥗 小吃</button>' +
        '<button type="button" class="md-chip" data-val="2">🧋 饮品</button>' +
        '<button type="button" class="md-chip" data-val="3">🍰 甜品</button></div>' +
        '<h5 class="md-cat-title" data-cat="0">🍜 主食</h5>' +
        '<div class="md-cat-row">招牌牛肉面<span>¥28</span></div><div class="md-cat-row">扬州炒饭<span>¥22</span></div>' +
        '<div class="md-cat-row">手工水饺<span>¥24</span></div><div class="md-cat-row">葱油拌面<span>¥16</span></div>' +
        '<h5 class="md-cat-title" data-cat="1">🥗 小吃</h5>' +
        '<div class="md-cat-row">凉拌黄瓜<span>¥12</span></div><div class="md-cat-row">炸鸡翅<span>¥26</span></div>' +
        '<div class="md-cat-row">卤味拼盘<span>¥32</span></div><div class="md-cat-row">小酥肉<span>¥24</span></div>' +
        '<h5 class="md-cat-title" data-cat="2">🧋 饮品</h5>' +
        '<div class="md-cat-row">珍珠奶茶<span>¥15</span></div><div class="md-cat-row">柠檬气泡水<span>¥13</span></div>' +
        '<div class="md-cat-row">冰美式<span>¥18</span></div><div class="md-cat-row">鲜榨橙汁<span>¥20</span></div>' +
        '<h5 class="md-cat-title" data-cat="3">🍰 甜品</h5>' +
        '<div class="md-cat-row">提拉米苏<span>¥30</span></div><div class="md-cat-row">芒果布丁<span>¥18</span></div>' +
        '<div class="md-cat-row">抹茶千层<span>¥32</span></div><div class="md-cat-row">双皮奶<span>¥16</span></div>' +
        '</div><p class="md-hint">在框内滚动或点击分类，观察吸顶与高亮联动</p></div>'
    },
    {
      id: 'bottom-nav', name: '底部导航', desc: '选中胶囊滑动跟随、图标弹跳，切换有迹可循。',
      before: '图标瞬间变色，视线跟不上切换到了哪。',
      after: '高亮胶囊弹性滑到新位置，图标上跳放大，内容淡入。',
      params: '胶囊滑动 420ms spring · 图标上移 3px 放大 1.14 · 内容淡入 320ms',
      scope: 'App 主导航、小程序 tabBar、移动端站点',
      impl: '胶囊绝对定位，JS 测目标 tab 的 offsetLeft/width 后 transition transform/width；面板用 opacity/translateY 交叉淡入。',
      prompt: '为 {app} 的底部导航加动效：选中高亮胶囊以弹簧曲线滑动到目标 tab，图标上跳放大，页面内容上移淡入；消息 tab 带未读角标，点击后清除。',
      demoHTML: '<div class="md-stage" data-md="bottom-nav"><div class="md-phone"><div class="md-phone-bar"></div>' +
        '<div class="md-tab-body">' +
        '<section class="md-tab-panel is-active"><h4>🏠 首页</h4><p>推荐内容流，切换底部 tab 试试胶囊滑动。</p><div class="md-page-art"></div></section>' +
        '<section class="md-tab-panel"><h4>🧭 发现</h4><p>热门话题与附近的人都在这里。</p><div class="md-page-art md-page-art--b"></div></section>' +
        '<section class="md-tab-panel"><h4>💬 消息</h4><p>3 条未读消息，点击后角标消失。</p><div class="md-page-art md-page-art--c"></div></section>' +
        '<section class="md-tab-panel"><h4>👤 我的</h4><p>资料、订单与设置。</p><div class="md-page-art"></div></section>' +
        '</div><nav class="md-bottomnav" data-role="nav"><span class="md-tab-pill" data-role="pill"></span>' +
        '<button type="button" class="md-tab is-on"><span class="md-tab-ico">🏠</span>首页</button>' +
        '<button type="button" class="md-tab"><span class="md-tab-ico">🧭</span>发现</button>' +
        '<button type="button" class="md-tab"><span class="md-tab-ico">💬</span>消息<span class="md-badge" data-role="badge">3</span></button>' +
        '<button type="button" class="md-tab"><span class="md-tab-ico">👤</span>我的</button>' +
        '</nav></div><p class="md-hint">点击底部四个 tab</p></div>'
    },
    {
      id: 'modal', name: '弹窗动画', desc: '遮罩淡入、弹窗弹性弹出，出现与消失都不突兀。',
      before: '弹窗啪地出现又啪地消失，像被吓一跳。',
      after: '遮罩渐暗模糊，弹窗由小到大弹性落位，三种入场可选。',
      params: '时长 300–360ms · 起始 scale .82 + 下移 18px · 缓动 spring · 遮罩 280ms',
      scope: '确认框、提示、登录、活动弹窗',
      impl: '遮罩 opacity 过渡 + backdrop-filter 模糊；弹窗 transform/opacity 过渡或 WAAPI 切换入场风格；点遮罩/Esc/按钮关闭并恢复焦点。',
      prompt: '为 {app} 的弹窗加动画：遮罩 280ms 淡入并背景模糊，弹窗以弹簧曲线从 scale .82 弹出；支持点击遮罩、Esc、关闭按钮三种关闭方式，关闭时逆向动画。',
      demoHTML: '<div class="md-stage" data-md="modal" style="min-height:340px"><div class="md-col" style="padding-top:36px">' +
        '<button type="button" class="md-btn" data-role="open">打开弹窗</button>' +
        '<div class="md-row"><button type="button" class="md-chip is-on" data-val="pop">弹性弹出</button>' +
        '<button type="button" class="md-chip" data-val="slide">上滑入场</button>' +
        '<button type="button" class="md-chip" data-val="fade">淡入</button></div>' +
        '<p class="md-hint" data-role="status">选择入场方式后打开弹窗</p></div>' +
        '<div class="md-overlay" data-role="overlay"><div class="md-modal" role="dialog" aria-modal="true">' +
        '<div class="md-modal-ico">🎉</div><h4>操作成功</h4><p>你的设置已保存，弹窗出现与消失都带动画，不再生硬闪现。</p>' +
        '<div class="md-row"><button type="button" class="md-btn md-btn--ghost md-btn--sm" data-role="cancel">取消</button>' +
        '<button type="button" class="md-btn md-btn--sm" data-role="ok">知道了</button></div></div></div></div>'
    },
    {
      id: 'bottom-sheet', name: '底部抽屉', desc: '从底部升起、可拖拽关闭，移动端最顺手的面板。',
      before: '全屏新页面打断上下文，返回还要重新定位。',
      after: '抽屉升起保留背景上下文，拖把手下拉即可关闭。',
      params: '升起 420ms · 拖拽跟手 1:1 · 下拉超 90px 松手关闭，否则弹回',
      scope: '分享面板、筛选、规格选择、更多操作',
      impl: 'translateY(105%)→0 过渡升起；Pointer Events 拖拽改 CSS 变量 --md-sheet-y 跟手，松手按位移阈值决定关闭或弹回。',
      prompt: '为 {app} 加底部抽屉：点击从底部升起（420ms），遮罩淡入；可拖拽把手跟手下拉，超过 90px 松手关闭、否则弹回；点击遮罩或选项也可关闭。',
      demoHTML: '<div class="md-stage" data-md="bottom-sheet" style="min-height:360px"><div class="md-col" style="padding-top:40px">' +
        '<button type="button" class="md-btn" data-role="open">打开分享面板</button>' +
        '<p class="md-hint" data-role="status">抽屉升起后试着拖拽把手下拉关闭</p></div>' +
        '<div class="md-overlay md-sheet-wrap" data-role="overlay"><div class="md-sheet" data-role="sheet">' +
        '<div class="md-sheet-handle" data-role="handle"></div><h4>分享到</h4><p>选择分享方式，或下拉关闭面板。</p>' +
        '<button type="button" class="md-sheet-opt" data-val="微信好友"><span>💬 微信好友</span><span>›</span></button>' +
        '<button type="button" class="md-sheet-opt" data-val="朋友圈"><span>🌐 朋友圈</span><span>›</span></button>' +
        '<button type="button" class="md-sheet-opt" data-val="复制链接"><span>🔗 复制链接</span><span>›</span></button>' +
        '<button type="button" class="md-sheet-opt" data-val="保存图片"><span>🖼 保存图片</span><span>›</span></button>' +
        '</div></div></div>'
    },
    {
      id: 'number-roll', name: '数字滚动', desc: '金额、计数滚动到位，变化过程看得见、更可信。',
      before: '数字瞬间跳变，涨了多少全靠脑补。',
      after: '数字以 easeOut 曲线滚动到目标值，千分位实时格式化。',
      params: '时长 800–1000ms · 缓动 easeOutExpo · tabular-nums 防抖动',
      scope: '余额、收益、点赞数、统计大屏、倒计时',
      impl: 'rAF 逐帧插值 current→target，easeOutExpo 先快后慢；每帧用 toLocaleString 格式化；新目标到来时从当前值继续滚不跳变。',
      prompt: '为 {app} 的金额/计数加数字滚动：数值变化时用 rAF + easeOutExpo 在 900ms 内从旧值滚到新值，千分位格式化，等宽数字防抖动，连续变化不跳变。',
      demoHTML: '<div class="md-stage" data-md="number-roll"><div class="md-col">' +
        '<span class="md-num-label">💰 累计收益（元）</span>' +
        '<div class="md-big-num" data-role="num">¥0</div>' +
        '<div class="md-row"><button type="button" class="md-btn md-btn--sm" data-role="random">刷新数据</button>' +
        '<button type="button" class="md-btn md-btn--ghost md-btn--sm" data-role="plus">+ ¥1,000</button>' +
        '<button type="button" class="md-btn md-btn--ghost md-btn--sm" data-role="reset">归零</button></div>' +
        '<p class="md-hint">观察数字先快后慢地滚到目标值</p></div></div>'
    },
    {
      id: 'skeleton', name: '骨架屏', desc: '加载时先给版式轮廓，等待不再面对白屏。',
      before: '白屏 + 转圈，不知道要等什么、等多久。',
      after: '灰块勾勒版式并流光扫过，内容到达后淡入替换。',
      params: '流光 1.25s 线性循环 · 内容淡入 450ms 上移 10px · 骨架与真实版式同尺寸',
      scope: '信息流、详情页、卡片列表、图片加载',
      impl: '骨架块用 linear-gradient 背景位移动画做 shimmer；数据到达后切换 .is-loaded 隐藏骨架、真实内容 fade-up 入场，避免布局跳动（CLS）。',
      prompt: '为 {app} 的列表/详情加骨架屏：加载时显示与真实版式同尺寸的灰块并流光扫过，数据到达后内容淡入替换，杜绝白屏与布局跳动。',
      demoHTML: '<div class="md-stage" data-md="skeleton"><div class="md-skel-card" data-role="card">' +
        '<div class="md-skel-wrap"><div class="md-row" style="justify-content:flex-start">' +
        '<div class="md-skel md-skel-avatar"></div><div style="flex:1"><div class="md-skel md-skel-line" style="width:42%"></div>' +
        '<div class="md-skel md-skel-line" style="width:26%"></div></div></div>' +
        '<div class="md-skel md-skel-line" style="width:96%;margin-top:16px"></div>' +
        '<div class="md-skel md-skel-line" style="width:88%"></div><div class="md-skel md-skel-line" style="width:60%"></div>' +
        '<div class="md-skel" style="height:110px;margin-top:14px"></div></div>' +
        '<div class="md-real"><div class="md-row" style="justify-content:flex-start">' +
        '<div style="width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,#6366f1,#06b6d4);display:flex;align-items:center;justify-content:center;font-size:24px">🦉</div>' +
        '<div style="text-align:left"><b>小诺的旅行日记</b><div style="font-size:12px;color:var(--md-muted)">刚刚 · 三亚</div></div></div>' +
        '<p style="text-align:left;font-size:14px;line-height:1.8;margin:14px 0">海边的日落把整片天染成了橘子汽水色，骨架屏消失后内容平滑淡入，版式没有跳动。</p>' +
        '<div style="height:110px;border-radius:12px;background:linear-gradient(135deg,#f59e0b,#f43f5e)"></div></div></div>' +
        '<div class="md-row" style="margin-top:14px"><button type="button" class="md-btn md-btn--sm" data-role="reload">重新加载</button></div></div>'
    },
    {
      id: 'image-preview', name: '图片预览', desc: '点图放大预览，可缩放、拖拽平移、双击切换。',
      before: '图片太小看不清，跳新页面又回不来。',
      after: '原地放大预览，按钮/双击缩放，放大后可拖拽看细节。',
      params: '打开 300ms 缩放淡入 · 缩放范围 1–2.5 倍 · 平移跟手 1:1',
      scope: '商品图、相册、头像、票据凭证查看',
      impl: '遮罩 + 大图 scale/translate transform 组合；Pointer Events 实现拖拽平移，双击在 1 倍与 2 倍间切换，关闭时复位。',
      prompt: '为 {app} 加图片预览：点击缩略图放大打开预览层，支持双击/按钮缩放（1–2.5 倍）、放大后拖拽平移、点击遮罩或关闭按钮退出并复位。',
      demoHTML: '<div class="md-stage" data-md="image-preview" style="min-height:330px"><div class="md-gallery">' +
        '<button type="button" class="md-thumb" data-title="🌅 海岛日落" data-grad="linear-gradient(135deg,#f59e0b,#f43f5e)" style="background:linear-gradient(135deg,#f59e0b,#f43f5e)">🌅 日落</button>' +
        '<button type="button" class="md-thumb" data-title="🏔 雪山之巅" data-grad="linear-gradient(135deg,#06b6d4,#4f46e5)" style="background:linear-gradient(135deg,#06b6d4,#4f46e5)">🏔 雪山</button>' +
        '<button type="button" class="md-thumb" data-title="🌌 草原星空" data-grad="linear-gradient(135deg,#312e81,#06b6d4)" style="background:linear-gradient(135deg,#312e81,#06b6d4)">🌌 星空</button>' +
        '</div><p class="md-hint">点击任意图片放大预览</p>' +
        '<div class="md-overlay md-preview" data-role="overlay">' +
        '<div class="md-preview-img" data-role="img"><div class="md-preview-inner" data-role="inner"></div></div>' +
        '<div class="md-row"><button type="button" class="md-btn md-btn--ghost md-btn--sm" data-role="zoomout">－ 缩小</button>' +
        '<span class="md-count" data-role="zoomlabel" style="color:#fff">100%</span>' +
        '<button type="button" class="md-btn md-btn--ghost md-btn--sm" data-role="zoomin">＋ 放大</button>' +
        '<button type="button" class="md-btn md-btn--sm" data-role="close">关闭</button></div>' +
        '<p class="md-hint" style="color:#c7d2fe">放大后可拖拽平移 · 双击快速缩放</p></div></div>'
    },
    {
      id: 'loading', name: '加载动画', desc: '转圈、跳点、进度条三件套，等待也有进度感。',
      before: '点了没反应，不知道是卡死还是在加载。',
      after: '按钮进入加载态防重复点，进度条实时推进到完成。',
      params: '转圈 0.8s 线性 · 跳点错峰 0.14s · 进度推进 180ms/步 ease',
      scope: '提交、上传、支付处理、页面初始化',
      impl: 'CSS keyframes 做 spinner/dots；JS 定时推进进度条宽度并更新百分比；按钮 disabled + 内嵌小转圈防重复提交。',
      prompt: '为 {app} 加加载动画：提交后按钮进入加载态（转圈+禁用防重复点），区域加载用跳点，文件/数据加载用带百分比的进度条，完成后切换为成功状态。',
      demoHTML: '<div class="md-stage" data-md="loading"><div class="md-col">' +
        '<div class="md-row"><button type="button" class="md-chip is-on" data-val="spinner">转圈</button>' +
        '<button type="button" class="md-chip" data-val="dots">跳点</button>' +
        '<button type="button" class="md-chip" data-val="bar">进度条</button></div>' +
        '<div class="md-load-view">' +
        '<div data-view="spinner" class="md-spinner"></div>' +
        '<div data-view="dots" class="md-dots" style="display:none"><i></i><i></i><i></i></div>' +
        '<div data-view="bar" style="display:none;width:100%"><div class="md-loadbar" style="margin:0 auto"><i data-role="barfill"></i></div></div>' +
        '</div><div class="md-count" data-role="pct">准备就绪</div>' +
        '<button type="button" class="md-btn" data-role="start">开始加载</button></div></div>'
    },
    {
      id: 'card-drag', name: '卡片拖拽', desc: '卡片跟手拖动，靠近目标区高亮，松手吸附落位。',
      before: '只能点按钮一步步操作，拖放类任务无从下手。',
      after: '卡片跟手移动带倾斜，目标区感应高亮，命中吸附、未命中弹回。',
      params: '跟手 1:1 · 拖动倾斜 ±6° · 吸附/弹回 380ms spring',
      scope: '看板拖卡、文件拖放、拼图、加入购物车',
      impl: 'Pointer Events + setPointerCapture 跟手 transform；每帧检测卡片中心与目标区重叠切换 .is-hot；松手 WAAPI 吸附到目标或弹回原位。',
      prompt: '为 {app} 加卡片拖拽：Pointer Events 跟手拖动（带轻微倾斜与阴影），靠近目标区时高亮提示，松手命中则吸附落位、未命中弹性弹回，触屏与鼠标都支持。',
      demoHTML: '<div class="md-stage" data-md="card-drag"><div class="md-drag-area" data-role="area">' +
        '<div class="md-dropzone" data-role="zone">🎯 拖到这里<br>完成归档</div>' +
        '<div class="md-drag-card" data-role="card"><b>📄 需求文档</b><span>拖动我到右上角</span></div></div>' +
        '<div class="md-row" style="margin-top:12px"><span data-role="status">把卡片拖进虚线框</span>' +
        '<button type="button" class="md-btn md-btn--ghost md-btn--sm" data-role="reset">重置</button></div></div>'
    },
    {
      id: 'list-reorder', name: '列表重排', desc: '拖把手排序，其他条目 FLIP 平滑让位。',
      before: '排序靠上下箭头点十几次，或条目瞬间跳位眼花。',
      after: '拖动条目实时换位，其余条目平滑滑动让开，名次同步。',
      params: '让位 260ms cubic-bezier(.22,1,.36,1) · FLIP 技术 · 松手落位 200ms',
      scope: '播放列表、待办排序、相册顺序、菜单编辑',
      impl: '拖拽中按位移算目标下标，DOM 换位前后记录各条目位置（FLIP）并用 WAAPI 动画差值；同时提供 ↑↓ 按钮做无障碍替代。',
      prompt: '为 {app} 的列表加拖拽重排：拖把手实时换位，其余条目用 FLIP 平滑让位，松手落位并更新序号；同时提供上下移动按钮兼容键盘与无障碍。',
      demoHTML: '<div class="md-stage" data-md="list-reorder"><div class="md-list" data-role="list">' +
        '<div class="md-list-item"><span class="md-drag-handle" title="拖动排序">⠿</span><span class="md-rank">1</span><div class="md-list-main"><b>🎵 晴天</b><span>周杰伦 · 4:29</span></div><button type="button" class="md-move-btn" data-dir="-1">↑</button><button type="button" class="md-move-btn" data-dir="1">↓</button></div>' +
        '<div class="md-list-item"><span class="md-drag-handle" title="拖动排序">⠿</span><span class="md-rank">2</span><div class="md-list-main"><b>🎵 夜曲</b><span>周杰伦 · 3:46</span></div><button type="button" class="md-move-btn" data-dir="-1">↑</button><button type="button" class="md-move-btn" data-dir="1">↓</button></div>' +
        '<div class="md-list-item"><span class="md-drag-handle" title="拖动排序">⠿</span><span class="md-rank">3</span><div class="md-list-main"><b>🎵 稻香</b><span>周杰伦 · 3:43</span></div><button type="button" class="md-move-btn" data-dir="-1">↑</button><button type="button" class="md-move-btn" data-dir="1">↓</button></div>' +
        '<div class="md-list-item"><span class="md-drag-handle" title="拖动排序">⠿</span><span class="md-rank">4</span><div class="md-list-main"><b>🎵 青花瓷</b><span>周杰伦 · 3:59</span></div><button type="button" class="md-move-btn" data-dir="-1">↑</button><button type="button" class="md-move-btn" data-dir="1">↓</button></div>' +
        '</div><p class="md-hint">拖动左侧 ⠿ 把手排序，或点 ↑ ↓</p></div>'
    },
    {
      id: 'input-feedback', name: '输入框反馈', desc: '浮动标签、聚焦光晕、错误抖动、成功打勾一气呵成。',
      before: '填错了提交才报错，还不知道错在哪一格。',
      after: '聚焦标签上浮，邮箱即时校验，错误抖动红框，正确绿勾。',
      params: '标签上浮 220ms · 抖动 420ms · 聚焦光晕 4px · 强度条 350ms',
      scope: '登录注册、表单、搜索框、支付信息',
      impl: 'focus/input/blur 事件切换 .is-focus/.has-value/.is-error/.is-ok 类驱动 CSS；错误时加 .md-shake 关键帧抖动；密码按长度与字符种类算强度。',
      prompt: '为 {app} 的表单加输入反馈：浮动标签、聚焦光晕、失焦即时校验，错误时红框+抖动+错误文案，正确时绿框打勾；密码框带强度条实时变化。',
      demoHTML: '<div class="md-stage" data-md="input-feedback"><div class="md-col">' +
        '<div class="md-field" data-role="email-field"><input type="email" data-role="email" autocomplete="off"><label>邮箱地址</label>' +
        '<span class="md-field-ico">✓</span><div class="md-field-msg" data-role="email-msg">请输入常用邮箱</div></div>' +
        '<div class="md-field" data-role="pwd-field"><input type="password" data-role="pwd" autocomplete="off"><label>设置密码</label>' +
        '<span class="md-field-ico">✓</span><div class="md-strength"><i data-role="strength"></i></div>' +
        '<div class="md-field-msg" data-role="pwd-msg">至少 8 位，含字母与数字更安全</div></div>' +
        '<button type="button" class="md-btn" data-role="submit">注册账号</button>' +
        '<p class="md-hint" data-role="status">故意输错邮箱点注册，试试抖动反馈</p></div></div>'
    },
    {
      id: 'gesture-follow', name: '手势跟随', desc: '卡片随指针 3D 倾斜、光泽流动，眼睛跟着你转。',
      before: '页面纹丝不动，鼠标划过毫无生气。',
      after: '卡片 3D 倾斜跟随、径向高光追随落点、瞳孔同步转动。',
      params: '倾斜 ±12° · 透视 800px · 离开 500ms 弹性复位 · 高光实时映射',
      scope: '会员卡、活动 Banner、作品展示、趣味互动区',
      impl: 'pointermove 把落点归一化为 -1..1，映射 rotateX/rotateY 与 CSS 变量 --md-mx/--md-my 驱动高光；瞳孔 translate 同步；离开 WAAPI 弹回复位。',
      prompt: '为 {app} 的卡片加手势跟随：指针移动时卡片 3D 倾斜（±12°）且高光追随落点，离开时弹性复位；触屏滑动同样生效，节流到 rAF 保证流畅。',
      demoHTML: '<div class="md-stage" data-md="gesture-follow"><div class="md-tilt-wrap">' +
        '<div class="md-tilt" data-role="tilt"><h4>✨ Pro 会员卡</h4><p>把鼠标或手指在卡片上移动<br>卡片倾斜、高光与下方眼睛都会跟随你</p></div></div>' +
        '<div class="md-eyes"><div class="md-eye"><div class="md-pupil" data-role="pupil"></div></div>' +
        '<div class="md-eye"><div class="md-pupil" data-role="pupil"></div></div></div>' +
        '<p class="md-hint">在卡片区域内移动指针试试</p></div>'
    },
    {
      id: 'success-feedback', name: '成功状态反馈', desc: '提交→加载→对勾描边+彩带，把成功感做满。',
      before: '提交后页面没变化，用户反复点甚至重复下单。',
      after: '按钮转圈防重复，随后圆环与对勾描边画出，彩带庆祝。',
      params: '加载约 900ms · 圆环描边 650ms · 对勾 420ms 延迟 450ms · 标题淡入',
      scope: '支付成功、提交完成、保存、绑定成功',
      impl: 'SVG stroke-dasharray/dashoffset 关键帧描边画圆与对勾；JS 状态机 idle→loading→done，done 时 WAAPI 彩带粒子爆发。',
      prompt: '为 {app} 加成功状态反馈：提交后按钮转圈禁用，完成后 SVG 圆环与对勾描边动画画出、标题上移淡入、彩带粒子庆祝，并给出下一步操作按钮。',
      demoHTML: '<div class="md-stage md-success-stage" data-md="success-feedback"><div class="md-col">' +
        '<svg class="md-success-ring" viewBox="0 0 104 104" aria-hidden="true">' +
        '<circle class="md-ring-bg" cx="52" cy="52" r="45"></circle>' +
        '<circle class="md-ring-fg" cx="52" cy="52" r="45"></circle>' +
        '<path class="md-check" d="M34 54 L47 67 L72 40"></path></svg>' +
        '<div class="md-success-title" data-role="title">🎉 支付成功</div>' +
        '<div class="md-row"><button type="button" class="md-btn" data-role="submit">确认支付 ¥99</button>' +
        '<button type="button" class="md-btn md-btn--ghost" data-role="reset" style="display:none">再来一次</button></div>' +
        '<p class="md-hint" data-role="status">点击支付，完整走一遍成功流程</p></div></div>'
    }
  ];

  window.MotionInit = {
    'button-press': function (root) {
      var stage = resolve(root, 'button-press'); if (!once(stage)) return;
      var btn = q(stage, '.md-press-btn'), count = q(stage, '[data-role="count"]'), n = 0, scale = .95;
      chipGroup(stage, '.md-chip', function (v) { scale = parseFloat(v); });
      btn.addEventListener('pointerdown', function (e) {
        var r = btn.getBoundingClientRect(), rip = document.createElement('span');
        rip.className = 'md-ripple';
        var d = Math.max(r.width, r.height) * 2.2;
        rip.style.cssText = 'width:' + d + 'px;height:' + d + 'px;left:' + (e.clientX - r.left) + 'px;top:' + (e.clientY - r.top) + 'px';
        btn.appendChild(rip); setTimeout(function () { rip.remove(); }, 600);
        btn.animate([{ transform: 'scale(1)' }, { transform: 'scale(' + scale + ') translateY(2px)' }],
          { duration: dur(120), easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' });
      });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) {
        btn.addEventListener(ev, function () {
          btn.animate([{ transform: 'scale(' + scale + ')' }, { transform: 'scale(1.03)' }, { transform: 'scale(1)' }],
            { duration: dur(300), easing: 'cubic-bezier(.34,1.56,.64,1)' });
        });
      });
      btn.addEventListener('click', function () { count.textContent = ++n; });
    },

    'elastic-rebound': function (root) {
      var stage = resolve(root, 'elastic-rebound'); if (!once(stage)) return;
      var ball = q(stage, '[data-role="ball"]'), track = q(stage, '.md-elastic-track'), hard = false;
      chipGroup(stage, '.md-chip', function (v) { hard = v === 'hard'; });
      function floorY() { return track.clientHeight - 22 - 4 - ball.offsetHeight - 18; }
      function bounce(fromY, fromX) {
        var fy = floorY(), amp = hard ? .38 : .55;
        ball.animate([
          { transform: 'translate(' + fromX + 'px,' + fromY + 'px) scale(1,1)' },
          { transform: 'translate(0,' + fy + 'px) scale(1.18,.78)', offset: .38 },
          { transform: 'translate(0,' + (fy - fy * amp) + 'px) scale(.94,1.08)', offset: .58 },
          { transform: 'translate(0,' + fy + 'px) scale(1.1,.86)', offset: .74 },
          { transform: 'translate(0,' + (fy - fy * amp * .45) + 'px) scale(1,1)', offset: .86 },
          { transform: 'translate(0,' + fy + 'px) scale(1,1)' }
        ], { duration: dur(hard ? 620 : 920), easing: 'cubic-bezier(.34,1.3,.64,1)', fill: 'forwards' });
      }
      q(stage, '[data-role="drop"]').addEventListener('click', function () { bounce(0, 0); });
      var drag = null;
      ball.addEventListener('pointerdown', function (e) {
        ball.setPointerCapture(e.pointerId);
        ball.getAnimations().forEach(function (a) { a.cancel(); });
        drag = { x: e.clientX, y: e.clientY, dx: 0, dy: floorY() };
        ball.style.transform = 'translate(0,' + floorY() + 'px) scale(1.08,.92)';
      });
      ball.addEventListener('pointermove', function (e) {
        if (!drag) return;
        drag.dx = Math.max(-track.clientWidth / 2 + 40, Math.min(track.clientWidth / 2 - 40, e.clientX - drag.x));
        drag.dy = Math.max(0, Math.min(floorY(), floorY() + e.clientY - drag.y));
        ball.style.transform = 'translate(' + drag.dx + 'px,' + drag.dy + 'px) scale(1.05,.95)';
      });
      function release() { if (!drag) return; var d = drag; drag = null; ball.style.transform = ''; bounce(d.dy, d.dx); }
      ball.addEventListener('pointerup', release);
      ball.addEventListener('pointercancel', release);
      requestAnimationFrame(function () { bounce(0, 0); });
    },

    'favorite': function (root) {
      var stage = resolve(root, 'favorite'); if (!once(stage)) return;
      var btn = q(stage, '[data-role="fav"]'), count = q(stage, '[data-role="count"]'),
        label = q(stage, '[data-role="label"]'), on = false, n = 1284;
      btn.addEventListener('click', function () {
        on = !on; btn.classList.toggle('is-on', on); btn.setAttribute('aria-pressed', on);
        n += on ? 1 : -1; count.textContent = n.toLocaleString('zh-CN');
        label.textContent = on ? '已收藏' : '点击收藏';
        pop(q(btn, '.md-star'), 1.45);
        if (on) burst(stage, btn, ['★'], ['#f59e0b', '#fbbf24', '#6366f1', '#06b6d4']);
      });
    },

    'like': function (root) {
      var stage = resolve(root, 'like'); if (!once(stage)) return;
      var btn = q(stage, '[data-role="like"]'), count = q(stage, '[data-role="count"]'),
        label = q(stage, '[data-role="label"]'), on = false, n = 8642;
      btn.addEventListener('click', function () {
        on = !on; btn.classList.toggle('is-on', on); btn.setAttribute('aria-pressed', on);
        n += on ? 1 : -1; count.textContent = n.toLocaleString('zh-CN');
        label.textContent = on ? '已点赞，谢谢支持' : '为这条动态点赞';
        pop(q(btn, '.md-heart'), 1.5);
        if (on) burst(stage, btn, ['♥'], ['#f43f5e', '#fb7185', '#f59e0b', '#6366f1']);
      });
    },

    'page-transition': function (root) {
      var stage = resolve(root, 'page-transition'); if (!once(stage)) return;
      var pages = qa(stage, '.md-page'), idx = 0, mode = 'slide', busy = false;
      chipGroup(stage, '.md-chip', function (v) { mode = v; });
      function go(next) {
        if (busy || next === idx || next < 0 || next >= pages.length) return;
        busy = true;
        var dir = next > idx ? 1 : -1, cur = pages[idx], nxt = pages[next];
        nxt.classList.add('is-active');
        var inK, outK;
        if (mode === 'fade') {
          inK = [{ opacity: 0 }, { opacity: 1 }]; outK = [{ opacity: 1 }, { opacity: 0 }];
        } else if (mode === 'zoom') {
          inK = [{ opacity: 0, transform: 'scale(.88)' }, { opacity: 1, transform: 'scale(1)' }];
          outK = [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(1.08)' }];
        } else {
          inK = [{ transform: 'translateX(' + dir * 100 + '%)' }, { transform: 'translateX(0)' }];
          outK = [{ transform: 'translateX(0)' }, { transform: 'translateX(' + dir * -32 + '%)', opacity: .35 }];
        }
        var opt = { duration: dur(360), easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' };
        cur.animate(outK, opt); nxt.animate(inK, opt).onfinish = function () {
          cur.classList.remove('is-active'); cur.getAnimations().forEach(function (a) { a.cancel(); });
          nxt.getAnimations().forEach(function (a) { a.cancel(); });
          idx = next; busy = false;
        };
      }
      q(stage, '[data-role="next"]').addEventListener('click', function () { go(idx + 1 >= pages.length ? 0 : idx + 1); });
      q(stage, '[data-role="prev"]').addEventListener('click', function () { go(idx - 1 < 0 ? pages.length - 1 : idx - 1); });
    },

    'shared-element': function (root) {
      var stage = resolve(root, 'shared-element'); if (!once(stage)) return;
      var detail = q(stage, '[data-role="detail"]'), hero = q(stage, '[data-role="hero"]');
      qa(stage, '.md-shared-card').forEach(function (card) {
        card.addEventListener('click', function () {
          var thumb = q(card, '.md-shared-thumb');
          q(stage, '[data-role="dtitle"]').textContent = card.dataset.title;
          q(stage, '[data-role="dsub"]').textContent = card.dataset.sub + ' · 封面由卡片位置飞入，视线不断线。';
          hero.style.background = card.dataset.grad;
          var sr = stage.getBoundingClientRect(), fr = thumb.getBoundingClientRect();
          detail.classList.add('is-open'); detail.style.opacity = '0';
          var lr = hero.getBoundingClientRect();
          var clone = document.createElement('div');
          clone.className = 'md-shared-clone'; clone.style.background = card.dataset.grad;
          clone.style.cssText += ';left:' + (fr.left - sr.left) + 'px;top:' + (fr.top - sr.top) +
            'px;width:' + fr.width + 'px;height:' + fr.height + 'px;transform-origin:0 0';
          stage.appendChild(clone);
          clone.animate([
            { transform: 'translate(0,0) scale(1,1)', borderRadius: '12px' },
            { transform: 'translate(' + (lr.left - fr.left) + 'px,' + (lr.top - fr.top) + 'px) scale(' +
              (lr.width / fr.width) + ',' + (lr.height / fr.height) + ')', borderRadius: '14px' }
          ], { duration: dur(480), easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' })
            .onfinish = function () {
              detail.style.transition = 'opacity .25s'; detail.style.opacity = '1';
              clone.remove();
              pop(q(stage, '[data-role="dtitle"]'), 1.04);
            };
        });
      });
      q(stage, '[data-role="close"]').addEventListener('click', function () {
        detail.animate([{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.94) translateY(14px)' }],
          { duration: dur(300), easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' })
          .onfinish = function () {
            detail.classList.remove('is-open'); detail.style.opacity = '';
            detail.getAnimations().forEach(function (a) { a.cancel(); });
          };
      });
    },

    'scroll-linked': function (root) {
      var stage = resolve(root, 'scroll-linked'); if (!once(stage)) return;
      var box = q(stage, '[data-role="box"]'), bar = q(stage, '[data-role="bar"]'),
        hero = q(stage, '[data-role="hero"]'), pct = q(stage, '[data-role="pct"]'),
        items = qa(stage, '.md-scroll-item'), ticking = false;
      function update() {
        ticking = false;
        var max = box.scrollHeight - box.clientHeight;
        var p = max > 0 ? box.scrollTop / max : 0;
        bar.style.width = (p * 100) + '%';
        pct.textContent = Math.round(p * 100) + '%';
        var k = Math.min(1, box.scrollTop / 170);
        hero.style.transform = 'translateY(' + box.scrollTop * .35 + 'px) scale(' + (1 - k * .12) + ')';
        hero.style.opacity = 1 - k * .45;
        var br = box.getBoundingClientRect();
        items.forEach(function (it) {
          if (it.getBoundingClientRect().top < br.bottom - 36) it.classList.add('is-in');
        });
      }
      box.addEventListener('scroll', function () {
        if (!ticking) { ticking = true; requestAnimationFrame(update); }
      }, { passive: true });
      q(stage, '[data-role="top"]').addEventListener('click', function () { box.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' }); });
      q(stage, '[data-role="bottom"]').addEventListener('click', function () { box.scrollTo({ top: box.scrollHeight, behavior: REDUCED ? 'auto' : 'smooth' }); });
      update();
    },

    'sticky-category': function (root) {
      var stage = resolve(root, 'sticky-category'); if (!once(stage)) return;
      var box = q(stage, '[data-role="box"]'), chips = qa(stage, '.md-sticky-head .md-chip'),
        titles = qa(stage, '.md-cat-title');
      function activate(i) {
        chips.forEach(function (c, j) { c.classList.toggle('is-on', i === j); });
      }
      chips.forEach(function (chip, i) {
        chip.addEventListener('click', function () {
          activate(i);
          box.scrollTo({ top: titles[i].offsetTop - 53, behavior: REDUCED ? 'auto' : 'smooth' });
        });
      });
      box.addEventListener('scroll', function () {
        var cur = 0;
        titles.forEach(function (t, i) { if (box.scrollTop >= t.offsetTop - 90) cur = i; });
        activate(cur);
      }, { passive: true });
    },

    'bottom-nav': function (root) {
      var stage = resolve(root, 'bottom-nav'); if (!once(stage)) return;
      var tabs = qa(stage, '.md-tab'), panels = qa(stage, '.md-tab-panel'),
        pill = q(stage, '[data-role="pill"]'), badge = q(stage, '[data-role="badge"]');
      function movePill(i) {
        var t = tabs[i]; if (!t) return;
        pill.style.width = t.offsetWidth + 'px';
        pill.style.transform = 'translateX(' + t.offsetLeft + 'px)';
      }
      tabs.forEach(function (tab, i) {
        tab.addEventListener('click', function () {
          tabs.forEach(function (t, j) { t.classList.toggle('is-on', i === j); });
          panels.forEach(function (p, j) { p.classList.toggle('is-active', i === j); });
          movePill(i); pop(q(tab, '.md-tab-ico'), 1.3);
          if (i === 2 && badge) badge.style.display = 'none';
        });
      });
      requestAnimationFrame(function () { movePill(0); });
      window.addEventListener('resize', function () {
        var i = tabs.findIndex(function (t) { return t.classList.contains('is-on'); });
        movePill(Math.max(0, i));
      });
    },

    'modal': function (root) {
      var stage = resolve(root, 'modal'); if (!once(stage)) return;
      var overlay = q(stage, '[data-role="overlay"]'), modal = q(stage, '.md-modal'),
        status = q(stage, '[data-role="status"]'), mode = 'pop';
      chipGroup(stage, '.md-chip', function (v) { mode = v; });
      function open() {
        overlay.classList.add('is-open');
        var k = mode === 'slide'
          ? [{ transform: 'translateY(70px)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }]
          : mode === 'fade'
            ? [{ opacity: 0 }, { opacity: 1 }]
            : [{ transform: 'scale(.7) translateY(24px)', opacity: 0 },
               { transform: 'scale(1.04)', opacity: 1, offset: .65 },
               { transform: 'scale(1)', opacity: 1 }];
        modal.animate(k, { duration: dur(380), easing: 'cubic-bezier(.34,1.4,.64,1)' });
        pop(q(modal, '.md-modal-ico'), 1.35);
      }
      function close(msg) {
        modal.animate([{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(.88) translateY(14px)', opacity: 0 }],
          { duration: dur(240), easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' })
          .onfinish = function () {
            overlay.classList.remove('is-open');
            modal.getAnimations().forEach(function (a) { a.cancel(); });
          };
        if (msg) status.textContent = msg;
      }
      q(stage, '[data-role="open"]').addEventListener('click', open);
      q(stage, '[data-role="ok"]').addEventListener('click', function () { close('✅ 已点击「知道了」，弹窗逆向收起'); });
      q(stage, '[data-role="cancel"]').addEventListener('click', function () { close('已取消，可换一种入场方式再打开'); });
      overlay.addEventListener('click', function (e) { if (e.target === overlay) close('已点击遮罩关闭'); });
      stage.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && overlay.classList.contains('is-open')) close('已按 Esc 关闭');
      });
    },

    'bottom-sheet': function (root) {
      var stage = resolve(root, 'bottom-sheet'); if (!once(stage)) return;
      var overlay = q(stage, '[data-role="overlay"]'), sheet = q(stage, '[data-role="sheet"]'),
        status = q(stage, '[data-role="status"]');
      function open() { sheet.style.setProperty('--md-sheet-y', '0px'); overlay.classList.add('is-open'); }
      function close(msg) {
        sheet.style.setProperty('--md-sheet-y', '105%');
        setTimeout(function () { overlay.classList.remove('is-open'); }, REDUCED ? 0 : 300);
        if (msg) status.textContent = msg;
      }
      q(stage, '[data-role="open"]').addEventListener('click', open);
      overlay.addEventListener('click', function (e) { if (e.target === overlay) close('已点击遮罩关闭抽屉'); });
      qa(stage, '.md-sheet-opt').forEach(function (opt) {
        opt.addEventListener('click', function () { close('✅ 已选择「' + opt.dataset.val + '」'); });
      });
      var drag = null;
      sheet.addEventListener('pointerdown', function (e) {
        if (e.target.closest('.md-sheet-opt')) return;
        drag = { y: e.clientY, dy: 0 };
        sheet.classList.add('is-dragging');
        sheet.setPointerCapture(e.pointerId);
      });
      sheet.addEventListener('pointermove', function (e) {
        if (!drag) return;
        drag.dy = Math.max(0, e.clientY - drag.y);
        sheet.style.setProperty('--md-sheet-y', drag.dy + 'px');
      });
      function release() {
        if (!drag) return;
        var dy = drag.dy; drag = null; sheet.classList.remove('is-dragging');
        if (dy > 90) close('👋 下拉超过 90px，抽屉已关闭');
        else sheet.style.setProperty('--md-sheet-y', '0px');
      }
      sheet.addEventListener('pointerup', release);
      sheet.addEventListener('pointercancel', release);
    },

    'number-roll': function (root) {
      var stage = resolve(root, 'number-roll'); if (!once(stage)) return;
      var el = q(stage, '[data-role="num"]'), cur = 0, raf = null;
      function rollTo(target) {
        if (raf) cancelAnimationFrame(raf);
        var from = cur, start = null, span = dur(950);
        function frame(ts) {
          if (!start) start = ts;
          var p = Math.min(1, (ts - start) / span);
          var eased = 1 - Math.pow(2, -10 * p);
          cur = Math.round(from + (target - from) * (p === 1 ? 1 : eased));
          el.textContent = '¥' + cur.toLocaleString('zh-CN');
          if (p < 1) raf = requestAnimationFrame(frame);
        }
        raf = requestAnimationFrame(frame);
      }
      q(stage, '[data-role="random"]').addEventListener('click', function () {
        rollTo(Math.floor(20000 + Math.random() * 280000));
      });
      q(stage, '[data-role="plus"]').addEventListener('click', function () { rollTo(cur + 1000); });
      q(stage, '[data-role="reset"]').addEventListener('click', function () { rollTo(0); });
      rollTo(128540);
    },

    'skeleton': function (root) {
      var stage = resolve(root, 'skeleton'); if (!once(stage)) return;
      var card = q(stage, '[data-role="card"]'), timer = null;
      function load() {
        card.classList.remove('is-loaded');
        clearTimeout(timer);
        timer = setTimeout(function () { card.classList.add('is-loaded'); }, REDUCED ? 60 : 1500);
      }
      q(stage, '[data-role="reload"]').addEventListener('click', load);
      load();
    },

    'image-preview': function (root) {
      var stage = resolve(root, 'image-preview'); if (!once(stage)) return;
      var overlay = q(stage, '[data-role="overlay"]'), img = q(stage, '[data-role="img"]'),
        inner = q(stage, '[data-role="inner"]'), label = q(stage, '[data-role="zoomlabel"]');
      var scale = 1, tx = 0, ty = 0;
      function apply() {
        inner.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + scale + ')';
        label.textContent = Math.round(scale * 100) + '%';
      }
      function setScale(s) { scale = Math.max(1, Math.min(2.5, s)); if (scale === 1) { tx = ty = 0; } apply(); }
      qa(stage, '.md-thumb').forEach(function (thumb) {
        thumb.addEventListener('click', function () {
          img.style.background = thumb.dataset.grad;
          inner.textContent = thumb.dataset.title;
          scale = 1; tx = ty = 0; apply();
          overlay.classList.add('is-open');
          img.animate([{ transform: 'scale(.82)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }],
            { duration: dur(320), easing: 'cubic-bezier(.22,1,.36,1)' });
        });
      });
      q(stage, '[data-role="zoomin"]').addEventListener('click', function () { setScale(scale + .5); });
      q(stage, '[data-role="zoomout"]').addEventListener('click', function () { setScale(scale - .5); });
      q(stage, '[data-role="close"]').addEventListener('click', function () { overlay.classList.remove('is-open'); });
      overlay.addEventListener('click', function (e) { if (e.target === overlay) overlay.classList.remove('is-open'); });
      img.addEventListener('dblclick', function () { setScale(scale > 1 ? 1 : 2); });
      var drag = null;
      img.addEventListener('pointerdown', function (e) {
        drag = { x: e.clientX, y: e.clientY, tx: tx, ty: ty };
        img.setPointerCapture(e.pointerId);
      });
      img.addEventListener('pointermove', function (e) {
        if (!drag || scale === 1) return;
        tx = drag.tx + e.clientX - drag.x; ty = drag.ty + e.clientY - drag.y; apply();
      });
      img.addEventListener('pointerup', function () { drag = null; });
      img.addEventListener('pointercancel', function () { drag = null; });
    },

    'loading': function (root) {
      var stage = resolve(root, 'loading'); if (!once(stage)) return;
      var pct = q(stage, '[data-role="pct"]'), fill = q(stage, '[data-role="barfill"]'),
        btn = q(stage, '[data-role="start"]'), timer = null;
      chipGroup(stage, '.md-chip', function (v) {
        qa(stage, '[data-view]').forEach(function (el) {
          el.style.display = el.dataset.view === v ? '' : 'none';
        });
      });
      btn.addEventListener('click', function () {
        if (timer) return;
        var p = 0, old = btn.textContent;
        btn.disabled = true;
        btn.innerHTML = '<span class="md-mini-spin"></span>加载中…';
        fill.style.width = '0%';
        timer = setInterval(function () {
          p = Math.min(100, p + 4 + Math.random() * 11);
          fill.style.width = p + '%';
          pct.textContent = '加载中 ' + Math.floor(p) + '%';
          if (p >= 100) {
            clearInterval(timer); timer = null;
            pct.textContent = '✅ 加载完成 100%';
            btn.disabled = false; btn.textContent = old;
            pop(pct, 1.18);
          }
        }, REDUCED ? 16 : 170);
      });
    },

    'card-drag': function (root) {
      var stage = resolve(root, 'card-drag'); if (!once(stage)) return;
      var area = q(stage, '[data-role="area"]'), card = q(stage, '[data-role="card"]'),
        zone = q(stage, '[data-role="zone"]'), status = q(stage, '[data-role="status"]');
      var drag = null, pos = { x: 0, y: 0 }, done = false;
      function overlap() {
        var cr = card.getBoundingClientRect(), zr = zone.getBoundingClientRect();
        var cx = cr.left + cr.width / 2, cy = cr.top + cr.height / 2;
        return cx > zr.left && cx < zr.right && cy > zr.top && cy < zr.bottom;
      }
      card.addEventListener('pointerdown', function (e) {
        if (done) return;
        card.setPointerCapture(e.pointerId);
        card.getAnimations().forEach(function (a) { a.cancel(); });
        drag = { x: e.clientX, y: e.clientY, ox: pos.x, oy: pos.y };
      });
      card.addEventListener('pointermove', function (e) {
        if (!drag) return;
        var maxX = area.clientWidth - card.offsetWidth - 16, maxY = area.clientHeight - card.offsetHeight - 70;
        pos.x = Math.max(-8, Math.min(maxX, drag.ox + e.clientX - drag.x));
        pos.y = Math.max(-62, Math.min(maxY, drag.oy + e.clientY - drag.y));
        var tilt = Math.max(-6, Math.min(6, (e.clientX - drag.x) * .06));
        card.style.transform = 'translate(' + pos.x + 'px,' + pos.y + 'px) rotate(' + tilt + 'deg) scale(1.05)';
        zone.classList.toggle('is-hot', overlap());
      });
      function release() {
        if (!drag) return; drag = null;
        zone.classList.remove('is-hot');
        if (overlap()) {
          var ar = area.getBoundingClientRect(), zr = zone.getBoundingClientRect();
          var tx = zr.left - ar.left - 16 + (zr.width - card.offsetWidth) / 2;
          var ty = zr.top - ar.top - 70 + (zr.height - card.offsetHeight) / 2;
          card.animate([
            { transform: card.style.transform },
            { transform: 'translate(' + tx + 'px,' + ty + 'px) rotate(0) scale(.96)' }
          ], { duration: dur(360), easing: 'cubic-bezier(.34,1.4,.64,1)', fill: 'forwards' });
          pos = { x: tx, y: ty }; done = true;
          zone.classList.add('is-done'); zone.innerHTML = '✅ 已归档';
          status.textContent = '✅ 吸附落位成功';
          burst(stage, zone, ['★'], ['#10b981', '#06b6d4', '#6366f1']);
        } else {
          card.animate([
            { transform: card.style.transform },
            { transform: 'translate(0,0) rotate(0) scale(1)' }
          ], { duration: dur(420), easing: 'cubic-bezier(.34,1.56,.64,1)', fill: 'forwards' })
            .onfinish = function () { card.style.transform = ''; };
          pos = { x: 0, y: 0 };
          status.textContent = '未命中目标区，已弹性弹回';
        }
      }
      card.addEventListener('pointerup', release);
      card.addEventListener('pointercancel', release);
      q(stage, '[data-role="reset"]').addEventListener('click', function () {
        done = false; pos = { x: 0, y: 0 };
        card.getAnimations().forEach(function (a) { a.cancel(); });
        card.style.transform = '';
        zone.classList.remove('is-done'); zone.innerHTML = '🎯 拖到这里<br>完成归档';
        status.textContent = '把卡片拖进虚线框';
      });
    },

    'list-reorder': function (root) {
      var stage = resolve(root, 'list-reorder'); if (!once(stage)) return;
      var list = q(stage, '[data-role="list"]');
      function items() { return qa(list, '.md-list-item'); }
      function renumber() {
        items().forEach(function (it, i) { q(it, '.md-rank').textContent = i + 1; });
      }
      function flip(mutate, except) {
        var before = new Map();
        items().forEach(function (it) { before.set(it, it.getBoundingClientRect().top); });
        mutate(); renumber();
        items().forEach(function (it) {
          if (it === except) return;
          var dy = before.get(it) - it.getBoundingClientRect().top;
          if (dy) it.animate([{ transform: 'translateY(' + dy + 'px)' }, { transform: 'translateY(0)' }],
            { duration: dur(260), easing: 'cubic-bezier(.22,1,.36,1)' });
        });
      }
      qa(stage, '.md-move-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var item = btn.closest('.md-list-item'), arr = items(), i = arr.indexOf(item);
          var j = i + parseInt(btn.dataset.dir, 10);
          if (j < 0 || j >= arr.length) { pop(item, 1.03); return; }
          flip(function () {
            if (j > i) list.insertBefore(item, arr[j].nextSibling);
            else list.insertBefore(item, arr[j]);
          });
        });
      });
      qa(stage, '.md-drag-handle').forEach(function (handle) {
        handle.addEventListener('pointerdown', function (e) {
          var item = handle.closest('.md-list-item');
          var startY = e.clientY, startIndex = items().indexOf(item);
          var step = item.offsetHeight + 9, curIndex = startIndex;
          item.classList.add('is-dragging');
          handle.setPointerCapture(e.pointerId);
          function move(ev) {
            var dy = ev.clientY - startY;
            var target = Math.max(0, Math.min(items().length - 1, startIndex + Math.round(dy / step)));
            if (target !== curIndex) {
              flip(function () {
                var arr = items();
                if (target > curIndex) list.insertBefore(item, arr[target].nextSibling);
                else list.insertBefore(item, arr[target]);
              }, item);
              curIndex = target;
            }
            var visual = dy - (curIndex - startIndex) * step;
            item.style.transform = 'translateY(' + visual + 'px) scale(1.03)';
          }
          function up() {
            handle.removeEventListener('pointermove', move);
            handle.removeEventListener('pointerup', up);
            handle.removeEventListener('pointercancel', up);
            item.classList.remove('is-dragging');
            item.animate([{ transform: item.style.transform || 'translateY(0)' }, { transform: 'translateY(0) scale(1)' }],
              { duration: dur(200), easing: 'cubic-bezier(.22,1,.36,1)' })
              .onfinish = function () { item.style.transform = ''; };
            renumber();
          }
          handle.addEventListener('pointermove', move);
          handle.addEventListener('pointerup', up);
          handle.addEventListener('pointercancel', up);
        });
      });
    },

    'input-feedback': function (root) {
      var stage = resolve(root, 'input-feedback'); if (!once(stage)) return;
      var emailField = q(stage, '[data-role="email-field"]'), email = q(stage, '[data-role="email"]'),
        emailMsg = q(stage, '[data-role="email-msg"]'),
        pwdField = q(stage, '[data-role="pwd-field"]'), pwd = q(stage, '[data-role="pwd"]'),
        pwdMsg = q(stage, '[data-role="pwd-msg"]'), strength = q(stage, '[data-role="strength"]'),
        status = q(stage, '[data-role="status"]');
      function bindField(field, input) {
        input.addEventListener('focus', function () { field.classList.add('is-focus'); });
        input.addEventListener('blur', function () { field.classList.remove('is-focus'); });
        input.addEventListener('input', function () {
          field.classList.toggle('has-value', !!input.value);
        });
      }
      bindField(emailField, email); bindField(pwdField, pwd);
      function checkEmail(show) {
        var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
        emailField.classList.toggle('is-ok', ok);
        emailField.classList.toggle('is-error', !ok && (show || !!email.value));
        emailMsg.textContent = ok ? '✓ 邮箱格式正确' : '请输入正确的邮箱，如 name@example.com';
        return ok;
      }
      function checkPwd(show) {
        var v = pwd.value, score = 0;
        if (v.length >= 8) score++;
        if (/[a-zA-Z]/.test(v) && /\d/.test(v)) score++;
        if (/[^a-zA-Z0-9]/.test(v) && v.length >= 10) score++;
        var conf = [
          ['8%', '#f43f5e', '太弱：至少 8 位'],
          ['38%', '#f59e0b', '较弱：加上数字更安全'],
          ['72%', '#06b6d4', '良好：再加符号更强'],
          ['100%', '#10b981', '✓ 强度优秀']
        ][v ? score : 0];
        strength.style.width = v ? conf[0] : '0';
        strength.style.background = conf[1];
        pwdMsg.textContent = v ? conf[2] : '至少 8 位，含字母与数字更安全';
        var ok = score >= 2;
        pwdField.classList.toggle('is-ok', ok);
        pwdField.classList.toggle('is-error', !ok && show);
        return ok;
      }
      email.addEventListener('input', function () { checkEmail(false); });
      email.addEventListener('blur', function () { if (email.value) checkEmail(true); });
      pwd.addEventListener('input', function () { checkPwd(false); });
      function shake(field) {
        field.classList.remove('md-shake'); void field.offsetWidth; field.classList.add('md-shake');
      }
      q(stage, '[data-role="submit"]').addEventListener('click', function () {
        var eOk = checkEmail(true), pOk = checkPwd(true);
        if (!eOk) shake(emailField);
        if (!pOk) shake(pwdField);
        if (eOk && pOk) {
          status.textContent = '✅ 校验通过，可以注册了';
          burst(stage, q(stage, '[data-role="submit"]'), ['★'], ['#10b981', '#06b6d4', '#6366f1']);
        } else {
          status.textContent = '⚠️ 有字段未通过校验，已抖动提示';
          (eOk ? pwd : email).focus();
        }
      });
    },

    'gesture-follow': function (root) {
      var stage = resolve(root, 'gesture-follow'); if (!once(stage)) return;
      var tilt = q(stage, '[data-role="tilt"]'), pupils = qa(stage, '[data-role="pupil"]'), raf = null;
      function onMove(e) {
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = null;
          var r = tilt.getBoundingClientRect();
          var nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
          var ny = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
          tilt.style.transform = 'rotateY(' + nx * 12 + 'deg) rotateX(' + (-ny * 12) + 'deg)';
          tilt.style.setProperty('--md-mx', ((nx + 1) / 2 * 100) + '%');
          tilt.style.setProperty('--md-my', ((ny + 1) / 2 * 100) + '%');
          pupils.forEach(function (p) {
            p.style.transform = 'translate(' + nx * 9 + 'px,' + ny * 9 + 'px)';
          });
        });
      }
      tilt.addEventListener('pointermove', onMove);
      tilt.addEventListener('pointerleave', function () {
        tilt.animate([{ transform: tilt.style.transform || 'rotateX(0) rotateY(0)' },
          { transform: 'rotateY(-4deg) rotateX(3deg)', offset: .55 },
          { transform: 'rotateX(0) rotateY(0)' }],
          { duration: dur(520), easing: 'cubic-bezier(.34,1.4,.64,1)' })
          .onfinish = function () { tilt.style.transform = ''; };
        pupils.forEach(function (p) { p.style.transform = ''; });
      });
      tilt.addEventListener('click', function () { pop(tilt, 1.04); });
    },

    'success-feedback': function (root) {
      var stage = resolve(root, 'success-feedback'); if (!once(stage)) return;
      var btn = q(stage, '[data-role="submit"]'), reset = q(stage, '[data-role="reset"]'),
        status = q(stage, '[data-role="status"]'), ring = q(stage, '.md-success-ring');
      btn.addEventListener('click', function () {
        btn.disabled = true;
        btn.innerHTML = '<span class="md-mini-spin"></span>支付处理中…';
        status.textContent = '正在与银行确认，请勿重复点击…';
        setTimeout(function () {
          stage.classList.add('is-done');
          btn.style.display = 'none'; reset.style.display = '';
          status.textContent = '订单号已生成，可在「我的订单」查看';
          burst(stage, ring, ['★', '♥'], ['#10b981', '#06b6d4', '#6366f1', '#f59e0b']);
        }, REDUCED ? 80 : 950);
      });
      reset.addEventListener('click', function () {
        stage.classList.remove('is-done');
        void stage.offsetWidth;
        btn.disabled = false; btn.textContent = '确认支付 ¥99';
        btn.style.display = ''; reset.style.display = 'none';
        status.textContent = '点击支付，完整走一遍成功流程';
      });
    }
  };
})();
