/* AI Dev Toolbox — 动效专区 1000 种：20 精品(motion.js) + 980 参数化变体
 * 20 效果族 × 49 变体：时长(7) × 缓动(7) 全组合保证参数互不相同，
 * 再叠加方向/幅度/颜色/形状差异。每种可点击触发真实 WAAPI 动画。 */
(function () {
  'use strict';
  var REDUCED = typeof window !== 'undefined' && window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var DUR = [120, 180, 240, 320, 420, 560, 720];
  var DURW = ['瞬时', '疾风', '轻快', '顺滑', '舒展', '悠扬', '绵长'];
  var EASE = [
    ['cubic-bezier(.22,1,.36,1)', '出场减速'],
    ['cubic-bezier(.34,1.56,.64,1)', '弹性过冲'],
    ['cubic-bezier(.68,-.55,.27,1.55)', '回弹蓄力'],
    ['cubic-bezier(.65,0,.35,1)', '对称匀速'],
    ['cubic-bezier(.16,1,.3,1)', '强力刹车'],
    ['cubic-bezier(.5,0,.75,0)', '加速离场'],
    ['linear', '线性恒速']
  ];
  var DIR = [['up', '上行', 0, -1], ['down', '下沉', 0, 1], ['left', '左滑', -1, 0],
             ['right', '右移', 1, 0], ['diag', '斜掠', 1, -1], ['center', '原地', 0, 0], ['spin', '旋动', 0, 0]];
  var AMP = [8, 14, 20, 28, 36, 46, 58];
  var AMPW = ['微澜', '轻拂', '灵动', '跃动', '澎湃', '奔涌', '狂澜'];
  var COLOR = [['#4f46e5', '靛蓝'], ['#06b6d4', '青蓝'], ['#14b8a6', '青绿'], ['#f43f5e', '玫红'],
               ['#f59e0b', '琥珀'], ['#8b5cf6', '紫罗兰'], ['#10b981', '翡翠']];
  var SHAPE = [['999px', '胶囊'], ['16px', '圆角'], ['6px', '方正'], ['50%', '圆形'],
               ['24px 6px', '叶形'], ['6px 24px', '反叶'], ['40px', '大圆角']];

  /* 20 效果族：key, 族名, 元素文案, 场景, 实现要点 */
  var FAM = [
    ['button', '按钮按压', '点我', '主按钮/提交/支付', 'transform:scale+阴影收拢，只动合成层属性'],
    ['card', '卡片浮起', '卡片', '列表卡/商品卡/入口卡', 'translateY+shadow 分层过渡，hover 与触摸共用'],
    ['favorite', '收藏动画', '♥', '收藏/关注/书签', '缩放过冲+粒子迸发，状态色同步切换'],
    ['like', '点赞反馈', '赞', '点赞/好评/投票', '图标弹跳+计数滚动，防重复点击'],
    ['page', '页面转场', '新页面', '路由切换/Tab 切换', '新页滑入旧页淡出，方向与导航层级一致'],
    ['shared', '共享元素', '图', '列表→详情图片', 'FLIP 测首末位置反转播放，无跳变'],
    ['drawer', '底部抽屉', '抽屉', '筛选/规格/分享面板', 'translateY 跟手拖拽，松手吸附开合'],
    ['modal', '弹窗动画', '弹窗', '确认框/提示/表单', '缩放+淡入，遮罩同步，焦点锁定'],
    ['skeleton', '骨架屏', '', '列表/详情加载占位', '灰块呼吸扫光，布局与真实内容一致'],
    ['number', '数字滚动', '0', '金额/计数/统计', 'requestAnimationFrame 插值，千分位格式化'],
    ['drag', '卡片拖拽', '拖我', '排序/滑动删除', 'pointer 事件跟手，松手弹性归位'],
    ['list', '列表重排', '条目', '排序/筛选后重排', 'FLIP 记录旧位平滑移到新位'],
    ['input', '输入反馈', '输入框', '表单聚焦/校验错误', '边框色过渡，错误抖动+提示滑入'],
    ['gesture', '手势跟随', '跟随', '横滑卡片/返回手势', '位移与手指 1:1，带阻尼与惯性'],
    ['loading', '加载动画', '', '请求等待/上传进度', '进度条缓动填充，超 300ms 才显示防闪烁'],
    ['success', '成功反馈', '✓', '提交成功/支付完成', '对勾描边绘制+圆环扩散，1.2s 内收尾'],
    ['scroll', '滚动联动', '进度', '阅读进度/视差头图', 'scroll 监听 rAF 节流，只改 transform'],
    ['sticky', '分类吸顶', '分类栏', '分类导航/表头', '吸顶瞬间加阴影缩高，过渡不跳动'],
    ['tabbar', '底部导航', '导航', 'App 底栏切换', '指示器滑移+图标弹跳，选中态明确'],
    ['elastic', '弹性回弹', '●', '下拉刷新/橡皮筋边界', '过冲缓动模拟弹簧，幅度随拉力衰减']
  ];

  function stageHTML(f, v) {
    var c = v.color, r = v.radius;
    var el = '';
    switch (f[0]) {
      case 'button': el = '<button class="mv-el mv-btn" style="background:' + c + ';border-radius:' + r + '">' + f[2] + '</button>'; break;
      case 'card': el = '<div class="mv-el mv-card" style="border-radius:' + r + '"><b style="color:' + c + '">标题</b><span>内容摘要两行</span></div>'; break;
      case 'favorite': el = '<button class="mv-el mv-icon" style="color:' + c + ';border-radius:' + r + '">♥</button>'; break;
      case 'like': el = '<button class="mv-el mv-pill" style="background:' + c + ';border-radius:' + r + '">👍 <b class="mv-num">128</b></button>'; break;
      case 'page': el = '<div class="mv-phone"><div class="mv-page mv-page-a">旧页</div><div class="mv-page mv-page-b mv-el" style="background:' + c + '">新页</div></div>'; break;
      case 'shared': el = '<div class="mv-shared-wrap"><div class="mv-el mv-thumb" style="background:' + c + ';border-radius:' + r + '">图</div></div>'; break;
      case 'drawer': el = '<div class="mv-phone"><div class="mv-el mv-drawer" style="border-radius:' + r + ' ' + r + ' 0 0"><i style="background:' + c + '"></i>筛选面板</div></div>'; break;
      case 'modal': el = '<div class="mv-phone"><div class="mv-el mv-modal" style="border-radius:' + r + '"><b>确认操作？</b><span style="color:' + c + '">确定 / 取消</span></div></div>'; break;
      case 'skeleton': el = '<div class="mv-el mv-skel" style="border-radius:' + r + '"><i></i><i></i><i class="short"></i></div>'; break;
      case 'number': el = '<div class="mv-el mv-bignum" style="color:' + c + '">0</div>'; break;
      case 'drag': el = '<div class="mv-el mv-drag" style="background:' + c + ';border-radius:' + r + '">拖我 ↔</div>'; break;
      case 'list': el = '<div class="mv-list"><div class="mv-el mv-row" style="border-color:' + c + '">条目 A</div><div class="mv-row">条目 B</div><div class="mv-row">条目 C</div></div>'; break;
      case 'input': el = '<input class="mv-el mv-input" style="border-radius:' + r + '" placeholder="点我输入…" value="">'; break;
      case 'gesture': el = '<div class="mv-el mv-gesture" style="background:' + c + ';border-radius:' + r + '">左右拖动</div>'; break;
      case 'loading': el = '<div class="mv-loadwrap"><div class="mv-el mv-loadbar" style="background:' + c + ';border-radius:' + r + '"></div></div>'; break;
      case 'success': el = '<div class="mv-el mv-success" style="border-color:' + c + ';color:' + c + ';border-radius:' + r + '">✓</div>'; break;
      case 'scroll': el = '<div class="mv-scrollbox"><div class="mv-el mv-progress" style="background:' + c + '"></div><p>滚动内容<br>第二行<br>第三行<br>第四行</p></div>'; break;
      case 'sticky': el = '<div class="mv-phone"><div class="mv-el mv-sticky" style="background:' + c + '">分类栏</div><p class="mv-sticky-body">商品列表内容…</p></div>'; break;
      case 'tabbar': el = '<div class="mv-tabbar"><span>⌂</span><span>▦</span><span>✦</span><span>☆</span><i class="mv-el mv-tabind" style="background:' + c + '"></i></div>'; break;
      case 'elastic': el = '<div class="mv-el mv-ball" style="background:' + c + ';border-radius:' + r + '"></div>'; break;
    }
    return '<div class="mv-stage" data-mv="' + v.id + '">' + el +
      '<button class="mv-trigger" type="button">▶ 触发演示</button></div>';
  }

  function kf(famKey, v) {
    var dx = v.dir[2] * v.amp, dy = v.dir[3] * v.amp;
    var T = function (x, y, s, rot) {
      return 'translate(' + x + 'px,' + y + 'px) scale(' + (s || 1) + ') rotate(' + (rot || 0) + 'deg)';
    };
    switch (famKey) {
      case 'button': return [{ transform: T(0, 0, 1) }, { transform: T(dx * .2, dy * .2 + 3, .9) }, { transform: T(0, 0, 1.04) }, { transform: T(0, 0, 1) }];
      case 'card': return [{ transform: T(0, 0, 1) }, { transform: T(dx, dy - 6, 1.03), boxShadow: '0 18px 36px rgba(15,23,42,.22)' }, { transform: T(0, 0, 1) }];
      case 'favorite': return [{ transform: T(0, 0, 1) }, { transform: T(dx * .4, dy * .4, 1.45, v.dir[0] === 'spin' ? 20 : -8) }, { transform: T(0, 0, .92) }, { transform: T(0, 0, 1) }];
      case 'like': return [{ transform: T(0, 0, 1) }, { transform: T(dx * .5, dy * .5 - 8, 1.18, -6) }, { transform: T(0, 0, 1) }];
      case 'page': return [{ transform: T(dx * 3 || 90, dy * 3, 1), opacity: .4 }, { transform: T(0, 0, 1), opacity: 1 }];
      case 'shared': return [{ transform: T(0, 0, 1) }, { transform: T(dx * 2, dy * 2 - 10, 1.9) }, { transform: T(0, 0, 1) }];
      case 'drawer': return [{ transform: T(0, 70, 1) }, { transform: T(dx * .3, -6, 1) }, { transform: T(0, 0, 1) }];
      case 'modal': return [{ transform: T(dx, dy + 16, .8), opacity: 0 }, { transform: T(0, 0, 1.03), opacity: 1 }, { transform: T(0, 0, 1), opacity: 1 }];
      case 'skeleton': return [{ opacity: .45, transform: T(0, 0, 1) }, { opacity: 1, transform: T(dx * .3, 0, 1.01) }, { opacity: .45, transform: T(0, 0, 1) }];
      case 'drag': return [{ transform: T(0, 0, 1) }, { transform: T(dx * 2.2 || 60, dy, 1.05, 3) }, { transform: T(0, 0, 1) }];
      case 'list': return [{ transform: T(0, 0, 1) }, { transform: T(dx, 44, 1.02) }, { transform: T(0, 0, 1) }];
      case 'input': return [{ transform: T(0, 0, 1) }, { transform: T(-v.amp * .35, 0, 1) }, { transform: T(v.amp * .35, 0, 1) }, { transform: T(-v.amp * .18, 0, 1) }, { transform: T(0, 0, 1) }];
      case 'gesture': return [{ transform: T(0, 0, 1) }, { transform: T(dx * 2.4 || 64, dy, 1, (dx || 1) * .12) }, { transform: T(0, 0, 1) }];
      case 'success': return [{ transform: T(0, 0, .4), opacity: 0 }, { transform: T(dx * .3, dy * .3, 1.25), opacity: 1 }, { transform: T(0, 0, 1), opacity: 1 }];
      case 'sticky': return [{ transform: T(0, -34, 1), opacity: .6 }, { transform: T(dx * .2, 0, 1), opacity: 1 }];
      case 'tabbar': return [{ transform: T(0, 0, 1) }, { transform: T(v.amp * 2.4, 0, 1.15) }, { transform: T(0, 0, 1) }];
      case 'elastic': return [{ transform: T(0, 0, 1) }, { transform: T(dx * 1.6, dy * 1.6 + 34, 1.12, v.dir[0] === 'spin' ? 180 : 0) },
        { transform: T(dx * .6, -14, .94) }, { transform: T(0, 4, 1.04) }, { transform: T(0, 0, 1) }];
      default: return [{ transform: T(0, 0, 1) }, { transform: T(dx, dy, 1.1) }, { transform: T(0, 0, 1) }];
    }
  }

  function play(stage, famKey, v) {
    var el = stage.querySelector('.mv-el');
    if (!el) return;
    var durMs = REDUCED ? 1 : v.dur;
    if (famKey === 'number') {
      var target = 1000 + v.amp * 137, t0 = null;
      var step = function (t) {
        if (!t0) t0 = t;
        var p = Math.min(1, (t - t0) / durMs);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString();
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step); return;
    }
    if (famKey === 'loading') {
      el.style.transition = 'none'; el.style.width = '4%';
      requestAnimationFrame(function () {
        el.style.transition = 'width ' + durMs + 'ms ' + v.ease;
        el.style.width = '100%';
      }); return;
    }
    if (famKey === 'scroll') {
      el.style.transition = 'none'; el.style.width = '0%';
      requestAnimationFrame(function () {
        el.style.transition = 'width ' + durMs + 'ms ' + v.ease;
        el.style.width = (40 + v.amp) + '%';
      }); return;
    }
    if (el.animate) {
      el.animate(kf(famKey, v), { duration: durMs, easing: v.ease, iterations: famKey === 'skeleton' ? 3 : 1 });
    }
    if (famKey === 'like') {
      var num = stage.querySelector('.mv-num');
      if (num) num.textContent = String(parseInt(num.textContent, 10) + 1);
    }
    if (famKey === 'favorite') el.classList.toggle('mv-on');
  }

  var variants = [];
  FAM.forEach(function (f, fi) {
    for (var i = 0; i < 49; i++) {
      var dur = DUR[i % 7], ease = EASE[Math.floor(i / 7) % 7];
      var dir = DIR[(i + fi) % 7], amp = AMP[(i * 3 + fi) % 7];
      var color = COLOR[(i * 5 + fi * 2) % 7], shape = SHAPE[(i * 2 + fi) % 7];
      var no = fi * 49 + i + 1;
      var v = {
        id: 'mv-' + f[0] + '-' + (i + 1),
        family: f[1], famKey: f[0], premium: false,
        name: f[1] + '·' + DURW[i % 7] + ease[1] + dir[1] + ' #' + String(no).padStart(3, '0'),
        desc: f[1] + '变体：' + dur + 'ms ' + ease[1] + '，' + dir[1] + '方向幅度 ' + amp + 'px，' + color[1] + shape[1] + '形。点击触发真实演示。',
        before: '无动效或生硬跳变，用户感知不到状态变化。',
        after: dur + 'ms ' + ease[1] + '过渡，' + dir[1] + amp + 'px 位移，反馈清晰不拖沓。',
        params: '时长 ' + dur + 'ms · 缓动 ' + ease[0] + '（' + ease[1] + '）· 方向 ' + dir[1] +
          ' · 幅度 ' + amp + 'px · 颜色 ' + color[0] + ' · 形状 ' + shape[1] + ' ' + shape[0],
        scope: f[3],
        impl: f[4] + '；本变体参数 ' + dur + 'ms / ' + ease[0] + ' / ' + amp + 'px。',
        prompt: '为 {app} 实现「' + f[1] + '」动效（' + DURW[i % 7] + ease[1] + dir[1] + '版）：时长 ' + dur +
          'ms，缓动 ' + ease[0] + '，方向' + dir[1] + '幅度 ' + amp + 'px，主色 ' + color[0] + '，圆角 ' + shape[0] +
          '。只用 transform/opacity，支持 prefers-reduced-motion 降级，不改变原有功能与布局，完成后实际触发验证并说明参数。',
        dur: dur, ease: ease[0], dir: dir, amp: amp, color: color[0], radius: shape[0]
      };
      v.demoHTML = stageHTML(f, v);
      variants.push(v);
    }
  });

  window.MOTION_VARIANTS = variants;
  window.MOTION_FAMILIES = FAM.map(function (f) { return f[1]; });
  window.MotionVariantInit = function (stage, v) {
    if (!stage || stage.dataset.mvBound === '1') return;
    stage.dataset.mvBound = '1';
    var trigger = stage.querySelector('.mv-trigger');
    if (trigger) trigger.addEventListener('click', function () { play(stage, v.famKey, v); });
    var el = stage.querySelector('.mv-el');
    if (el && v.famKey !== 'input') el.addEventListener('click', function () { play(stage, v.famKey, v); });
    if ((v.famKey === 'drag' || v.famKey === 'gesture') && el) {
      var sx = null;
      el.addEventListener('pointerdown', function (e) { sx = e.clientX; el.setPointerCapture && e.pointerId !== undefined && el.setPointerCapture(e.pointerId); });
      el.addEventListener('pointermove', function (e) {
        if (sx === null) return;
        el.style.transform = 'translateX(' + (e.clientX - sx) * .85 + 'px) rotate(' + (e.clientX - sx) * .04 + 'deg)';
      });
      var end = function () { sx = null; el.style.transform = ''; play(stage, v.famKey, v); };
      el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
    }
  };
})();
