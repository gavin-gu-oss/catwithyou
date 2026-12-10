/*
 * Cat With You · 3D 微缩小屋原型（MVP 第一阶段 v2）
 *
 * 输入：陀螺仪（deviceorientation）优先，单指/鼠标拖拽兜底
 * 处理：以“开始时的握持角度”为中性位 → 死区 → 软限幅 → LERP 阻尼
 * 输出：转动 CSS 3D 小屋（rotateX/rotateZ 两个 CSS 变量），物件为始终面向镜头的 billboard
 *
 * 遵守小红书小工具约束：无内联脚本、无网络请求、无 eval/Worker。
 */
(function () {
  'use strict';

  // ---------- 可调参数（调试面板可实时改） ----------
  var cfg = {
    maxAngle: 18,      // 有效倾角范围（度），超过即锁定在边缘
    turn: 14,          // 左右倾斜到边缘时小屋水平转动的角度（度）；俯仰取其 0.55 倍
    baseA: 60,         // 默认俯视角（rotateX）
    baseB: 45,         // 默认水平朝向（rotateZ），45° 为对称等距视角
    smoothing: 0.10,   // 每帧(60fps)向目标靠近的比例，越小越“稳”
    recenter: 0.0015,  // 手机静止时，中性位缓慢跟随当前握持角度（换姿势后画面自动回正）
    deadzone: 0.4,     // 死区（度），吃掉手抖
    invertX: false,
    invertY: false
  };

  // ---------- 状态 ----------
  var state = {
    mode: 'pending',          // pending | gyro | drag
    hasSensorData: false,
    raw: { x: 0, y: 0 },      // 已按屏幕方向换算的角度
    prevRaw: null,
    speed: 0,                 // 平滑后的角速度（度/秒），用来判断是否“拿稳了”
    rawEvt: { beta: 0, gamma: 0 },
    base: null,               // 中性位
    target: { x: 0, y: 0 },   // 归一化 [-1, 1]
    cur: { x: 0, y: 0 },
    dragging: false,
    dragStart: null,
    dragOrigin: { x: 0, y: 0 },
    forceDrag: false,
    lastT: 0,
    fps: 60,
    moved: false
  };

  var $ = function (id) { return document.getElementById(id); };
  var room = $('room'), rig = $('rig'), stage = $('stage');
  var mice = Array.prototype.slice.call(document.querySelectorAll('.mouse'));
  var swing = { a: 0, v: 0 };

  // ---------- 工具函数 ----------
  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
  function wrap180(a) { a = ((a + 180) % 360 + 360) % 360 - 180; return a; }
  function deadzone(d, dz) { var m = Math.abs(d) - dz; return m <= 0 ? 0 : (d < 0 ? -m : m); }
  // 软限幅：小角度近似线性，接近边缘时平滑收住，避免“撞墙”感
  var K = 1.5, TK = Math.tanh(K);
  function softClamp(n) { return clamp(Math.tanh(K * n) / TK, -1, 1); }
  // 与帧率无关的 LERP 系数
  function lerpFactor(perFrame, dt) { return 1 - Math.pow(1 - perFrame, dt * 60); }

  function screenAngle() {
    if (screen.orientation && typeof screen.orientation.angle === 'number') return screen.orientation.angle;
    if (typeof window.orientation === 'number') return window.orientation;
    return 0;
  }

  // 把设备坐标系的 beta/gamma 换算到当前屏幕方向下的 x/y 倾角
  function toScreenAxes(beta, gamma) {
    switch (((screenAngle() % 360) + 360) % 360) {
      case 90: return { x: beta, y: -gamma };
      case 270: return { x: -beta, y: gamma };
      case 180: return { x: -gamma, y: -beta };
      default: return { x: gamma, y: beta };
    }
  }

  // ---------- 提示 ----------
  var toastTimer = 0;
  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  // ---------- 陀螺仪 ----------
  var sensorTimer = 0;

  function onOrientation(e) {
    if (e.beta == null || e.gamma == null) return;
    state.hasSensorData = true;
    state.rawEvt.beta = e.beta;
    state.rawEvt.gamma = e.gamma;
    state.raw = toScreenAxes(e.beta, e.gamma);
    if (!state.base) state.base = { x: state.raw.x, y: state.raw.y };
    if (state.mode === 'pending') setMode('gyro');
  }

  // 先直接监听；一段时间内没有数据时：能申请权限就弹引导卡片（iOS 13+ 及新版 Chrome），否则降级拖拽
  function listenSensor(onNoData) {
    window.addEventListener('deviceorientation', onOrientation, { passive: true });
    clearTimeout(sensorTimer);
    sensorTimer = setTimeout(function () {
      if (state.hasSensorData) return;
      if (onNoData) { onNoData(); return; }
      fallbackNoSensor();
    }, 1000);
  }

  function fallbackNoSensor() {
    setMode('drag');
    toast(window.isSecureContext === false ? '非 HTTPS 环境读不到陀螺仪，已切换为手指拖动'
                                           : '没有检测到陀螺仪，已切换为手指拖动');
  }

  function needsIOSPermission() {
    return typeof window.DeviceOrientationEvent !== 'undefined' &&
           typeof window.DeviceOrientationEvent.requestPermission === 'function';
  }

  function requestIOSPermission() {
    // 必须在用户点击的同步调用栈里发起
    var p;
    try { p = window.DeviceOrientationEvent.requestPermission(); }
    catch (err) { p = Promise.reject(err); }
    return p.then(function (res) {
      if (res === 'granted') { listenSensor(); }
      else { setMode('drag'); toast('未获得方向权限，可以用手指拖动看小屋'); }
    }, function () {
      setMode('drag');
      toast('无法开启陀螺仪，已切换为手指拖动');
    });
  }

  function setMode(m) {
    if (state.forceDrag) m = 'drag';
    state.mode = m;
    $('hint-text').textContent = m === 'gyro' ? '芝麻正在打呼噜，试试轻点房间里的物品或晃动手机～'
                                              : '芝麻正在打呼噜，用手指拖一拖，转着看看小屋～';
  }

  function recalibrate() {
    state.base = state.hasSensorData ? { x: state.raw.x, y: state.raw.y } : null;
    state.target.x = state.target.y = 0;
  }

  // ---------- 拖拽兜底（在陀螺仪模式下也可临时接管） ----------
  // 移动超过 6px 才算拖动，这样轻点物品标签不会被当成拖拽
  var lastTap = 0, pointer = null;

  stage.addEventListener('pointerdown', function (e) {
    pointer = { id: e.pointerId, x: e.clientX, y: e.clientY };
    state.dragOrigin = { x: state.target.x, y: state.target.y };
    var onButton = e.target.closest && e.target.closest('button');
    if (!onButton) {
      var now = Date.now();
      if (now - lastTap < 300) { recalibrate(); toast('已重新校准中心'); }
      lastTap = now;
    }
  });
  stage.addEventListener('pointermove', function (e) {
    if (!pointer || e.pointerId !== pointer.id) return;
    var mx = e.clientX - pointer.x, my = e.clientY - pointer.y;
    if (!state.dragging) {
      if (Math.hypot(mx, my) < 6) return;
      state.dragging = true;
      if (stage.setPointerCapture) stage.setPointerCapture(e.pointerId);
    }
    var range = Math.min(window.innerWidth, window.innerHeight) * 0.45;
    // 手指往右拖 → 小屋跟着手指往右转
    state.target.x = clamp(state.dragOrigin.x + mx / range, -1, 1);
    state.target.y = clamp(state.dragOrigin.y - my / range, -1, 1);
    markMoved();
  });
  function endDrag() {
    pointer = null;
    if (!state.dragging) return;
    state.dragging = false;
    // 陀螺仪模式下松手：以当前姿态为新中心，避免画面跳回
    if (state.mode === 'gyro') recalibrate();
  }
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  function markMoved() {
    if (state.moved) return;
    state.moved = true;
    setTimeout(function () { document.querySelector('.tip').style.opacity = '0'; }, 2500);
  }

  // ---------- 主循环 ----------
  var hud = $('hud');
  var hudVisible = false;

  function frame(t) {
    var dt = state.lastT ? Math.min((t - state.lastT) / 1000, 0.1) : 1 / 60;
    state.lastT = t;
    state.fps += (1 / dt - state.fps) * 0.05;

    if (!state.dragging) {
      if (state.mode === 'gyro' && state.hasSensorData && state.base) {
        var dx = deadzone(wrap180(state.raw.x - state.base.x), cfg.deadzone);
        var dy = deadzone(wrap180(state.raw.y - state.base.y), cfg.deadzone);
        state.target.x = softClamp(dx / cfg.maxAngle);
        state.target.y = softClamp(dy / cfg.maxAngle);
        if (Math.abs(dx) > 2 || Math.abs(dy) > 2) markMoved();

        // 角速度：只有拿稳时才让中性位跟随，避免晃动过程中“越晃越偏”
        if (state.prevRaw) {
          var v = Math.hypot(wrap180(state.raw.x - state.prevRaw.x), wrap180(state.raw.y - state.prevRaw.y)) / dt;
          state.speed += (v - state.speed) * lerpFactor(0.1, dt);
        }
        state.prevRaw = { x: state.raw.x, y: state.raw.y };
        if (state.speed < 4) {
          var r = lerpFactor(cfg.recenter, dt);
          state.base.x += wrap180(state.raw.x - state.base.x) * r;
          state.base.y += wrap180(state.raw.y - state.base.y) * r;
        }
      } else if (state.mode !== 'gyro') {
        // 拖拽模式松手后缓慢回中
        var k = lerpFactor(0.04, dt);
        state.target.x -= state.target.x * k;
        state.target.y -= state.target.y * k;
      }
    }

    var f = lerpFactor(cfg.smoothing, dt);
    state.cur.x += (state.target.x - state.cur.x) * f;
    state.cur.y += (state.target.y - state.cur.y) * f;

    var nx = (cfg.invertX ? -1 : 1) * state.cur.x;
    var ny = (cfg.invertY ? -1 : 1) * state.cur.y;
    var B = cfg.baseB - nx * cfg.turn;
    var A = cfg.baseA + ny * cfg.turn * 0.55;
    room.style.setProperty('--A', A.toFixed(2) + 'deg');
    room.style.setProperty('--B', B.toFixed(2) + 'deg');

    // 猫抓柱上的吊坠老鼠：阻尼弹簧摆，跟随左右倾斜
    var goal = nx * 28;
    swing.v += ((goal - swing.a) * 30 - swing.v * 3.2) * dt;
    swing.a += swing.v * dt;
    for (var m = 0; m < mice.length; m++) {
      mice[m].style.setProperty('--swing', (swing.a * (m ? 0.8 : 1)).toFixed(1) + 'deg');
    }

    if (hudVisible) {
      hud.textContent =
        '模式   ' + ({ pending: '检测中', gyro: '陀螺仪', drag: '拖拽' }[state.mode]) +
        (state.dragging ? '（拖动中）' : '') + '\n' +
        'beta   ' + state.rawEvt.beta.toFixed(1) + '°  gamma ' + state.rawEvt.gamma.toFixed(1) + '°\n' +
        '偏移   x ' + state.cur.x.toFixed(2) + '  y ' + state.cur.y.toFixed(2) + '\n' +
        '小屋   rotX ' + A.toFixed(1) + '°  rotZ ' + B.toFixed(1) + '°\n' +
        '角速度 ' + state.speed.toFixed(1) + '°/s\n' +
        'FPS    ' + state.fps.toFixed(0) + '   屏幕角 ' + screenAngle() + '°' +
        (window.isSecureContext === false ? '\n⚠ 非 HTTPS，陀螺仪不可用' : '');
    }
    requestAnimationFrame(frame);
  }

  // 切后台回来时重新校准，防止画面卡在偏的位置
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) { state.lastT = 0; recalibrate(); }
  });

  // ---------- 调试面板 ----------
  function bindSlider(key, digits) {
    var input = $(key), out = $('o-' + key);
    input.value = cfg[key];
    out.textContent = Number(cfg[key]).toFixed(digits);
    input.addEventListener('input', function () {
      cfg[key] = parseFloat(input.value);
      out.textContent = cfg[key].toFixed(digits);
    });
  }
  bindSlider('maxAngle', 0);
  bindSlider('turn', 0);
  bindSlider('smoothing', 2);
  bindSlider("recenter", 4);

  $('btn-settings').addEventListener('click', function () {
    var d = $('debug');
    d.hidden = !d.hidden;
    hudVisible = !d.hidden;
  });
  $('btn-recenter').addEventListener('click', function () { recalibrate(); toast('已重新校准中心'); });
  $('btn-invert-x').addEventListener('click', function (e) {
    cfg.invertX = !cfg.invertX; e.currentTarget.classList.toggle('on', cfg.invertX);
  });
  $('btn-invert-y').addEventListener('click', function (e) {
    cfg.invertY = !cfg.invertY; e.currentTarget.classList.toggle('on', cfg.invertY);
  });
  $('btn-mode').addEventListener('click', function (e) {
    state.forceDrag = !state.forceDrag;
    e.currentTarget.classList.toggle('on', state.forceDrag);
    e.currentTarget.textContent = state.forceDrag ? '恢复陀螺仪' : '强制拖拽';
    state.target.x = state.target.y = 0;
    if (state.forceDrag) setMode('drag');
    else { setMode(state.hasSensorData ? 'gyro' : 'drag'); recalibrate(); }
  });

  // 减少动态效果的系统设置：降低转动幅度
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    cfg.turn = 7;
    $('turn').value = 7; $('o-turn').textContent = '7';
  }

  // 物品标签 / 新来信 / 导航：第一阶段只给反馈提示
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-msg]');
    if (b && !state.dragging) toast(b.getAttribute('data-msg'));
  });
  $('btn-sound').addEventListener('click', function () { toast('呼噜声、倒粮声在第二阶段加入'); });

  // 小屋按舞台大小缩放（设计基准：投影宽约 360px、高约 430px）
  function fit() {
    var r = stage.getBoundingClientRect();
    var s = Math.min(r.width / 330, r.height / 370);
    rig.style.setProperty('--s', Math.max(0.6, Math.min(s, 1.6)).toFixed(3));
  }
  window.addEventListener('resize', fit);
  fit();

  // ---------- 启动 ----------
  function showGate() {
    $('gate').hidden = false;
  }
  $('gate-allow').addEventListener('click', function () {
    $('gate').hidden = true;
    state.mode = 'pending';
    requestIOSPermission();
  });
  $('gate-skip').addEventListener('click', function () {
    $('gate').hidden = true;
    setMode('drag');
  });

  if (typeof window.DeviceOrientationEvent === 'undefined') {
    setMode('drag');
  } else {
    // 等待期间拖拽照常可用
    listenSensor(function () {
      if (needsIOSPermission()) { setMode('drag'); showGate(); }
      else fallbackNoSensor();
    });
  }

  requestAnimationFrame(frame);
})();
