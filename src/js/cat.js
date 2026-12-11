/*
 * 芝麻的动作：用第二批和第四批 WebP 帧做逐帧动画，并能在小屋里走到食盆 / 饮水机 / 猫草旁边
 *
 * 所有猫帧是同一缩放比（以 cat-sleep 860×540 = 地板上 108 个单位宽为准），底边中点 = 落地点，
 * 所以换动作时只改宽度 --w 和图片，位置不跳。帧路径全部写全，打包检查才能核对文件是否存在。
 */
(function () {
  'use strict';
  var CWY = window.CWY = window.CWY || {};
  var $ = function (id) { return document.getElementById(id); };

  var K = 108 / 860;          // 图片像素 → 地板单位
  var HAT_W = 26;             // 小帽宽度（地板单位），换动作时大小不变

  // hat: 小帽落点（占画布宽 / 高的百分比），面朝左时的头顶位置；可以按帧覆盖
  var SETS = {
    sleep: { w: 860, h: 540, fps: 1.2, loop: true, hat: [24, 33],
      frames: ['assets/cat-sleep-1.webp', 'assets/cat-sleep-2.webp', 'assets/cat-sleep-3.webp', 'assets/cat-sleep-2.webp'] },
    blink: { w: 802, h: 592, fps: 9, loop: false, hat: [23, 22],
      frames: ['assets/cat-blink-1.webp', 'assets/cat-blink-2.webp', 'assets/cat-blink-3.webp', 'assets/cat-blink-2.webp', 'assets/cat-blink-1.webp'] },
    awake: { w: 802, h: 592, fps: 1, loop: true, hat: [23, 22], frames: ['assets/cat-blink-1.webp'] },
    sit: { w: 508, h: 628, fps: 1, loop: true, hat: [38, 15], frames: ['assets/cat-sit.webp'] },
    eat: { w: 786, h: 470, fps: 5, loop: true, hat: [22, 36],
      frames: ['assets/cat-eat-1.webp', 'assets/cat-eat-2.webp', 'assets/cat-eat-3.webp', 'assets/cat-eat-4.webp'] },
    knead: { w: 702, h: 600, fps: 5, loop: true, hat: [22, 14],
      frames: ['assets/cat-knead-1.webp', 'assets/cat-knead-2.webp', 'assets/cat-knead-3.webp', 'assets/cat-knead-4.webp'] },
    stretch: { w: 694, h: 766, fps: 3, loop: false, hat: [[33, 31], [25, 50], [24, 55], [33, 31]],
      frames: ['assets/cat-stretch-1.webp', 'assets/cat-stretch-2.webp', 'assets/cat-stretch-3.webp', 'assets/cat-stretch-4.webp'] },
    walk: { w: 644, h: 590, fps: 8, loop: true, faceRight: true, hat: [70, 28],
      frames: ['assets/cat-walk-1.webp', 'assets/cat-walk-2.webp', 'assets/cat-walk-3.webp', 'assets/cat-walk-4.webp'] },
    // 第四批：玩耍、蹭蹭、翻肚皮、打哈欠、喝水、嚼猫草、舔毛
    play: { w: 512, h: 634, fps: 3, loop: true, hat: [[42, 16], [42, 16], [56, 16], [42, 16]],
      frames: ['assets/cat-play-1.webp', 'assets/cat-play-2.webp', 'assets/cat-play-3.webp', 'assets/cat-play-2.webp'] },
    rub: { w: 790, h: 600, fps: 2.5, loop: true, hat: [22, 19],
      frames: ['assets/cat-rub-1.webp', 'assets/cat-rub-2.webp'] },
    belly: { w: 784, h: 502, fps: 1, loop: true, hat: [17, 30], frames: ['assets/cat-belly.webp'] },
    yawn: { w: 792, h: 586, fps: 1, loop: true, hat: [24, 20], frames: ['assets/cat-yawn.webp'] },
    drink: { w: 772, h: 480, fps: 3, loop: true, hat: [20, 34],
      frames: ['assets/cat-drink-1.webp', 'assets/cat-drink-2.webp'] },
    chew: { w: 504, h: 634, fps: 3, loop: true, hat: [40, 14],
      frames: ['assets/cat-chew-1.webp', 'assets/cat-chew-2.webp'] },
    groom: { w: 506, h: 636, fps: 2, loop: true, hat: [[40, 14], [37, 15]],
      frames: ['assets/cat-groom-1.webp', 'assets/cat-groom-2.webp'] }
  };
  // 在哪儿吃喝用哪个动作
  var VISIT_ANIM = { fountain: 'drink', grass: 'chew', bowl: 'eat' };

  // 地板坐标（落地点）。BED 和 index.html 里 #sp-cat 的初始位置一致
  var SPOTS = {
    bed: { x: 117, y: 113, lift: 16 },
    bowl: { x: 102, y: 181, lift: 0 },      // 食盆右后方，低头时脑袋正好在盆上
    fountain: { x: 74, y: 156, lift: 0 },   // 饮水机水盘右前方，挡在猫窝前面
    grass: { x: 225, y: 131, lift: 0 }      // 猫草右边
  };
  var WALK_SPEED = 55; // 地板单位 / 秒

  var sp = $('sp-cat'), img = $('img-cat'), hat = $('hat');
  var reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  // 预加载，换帧时不闪
  var cache = [];
  Object.keys(SETS).forEach(function (k) {
    SETS[k].frames.forEach(function (src) { var i = new Image(); i.src = src; cache.push(i); });
  });

  var st = { set: null, frame: 0, acc: 0, flip: false, pos: SPOTS.bed, onEnd: null, seq: null, seqKind: '', seqTimer: 0 };

  function hatAt(set, f) {
    var h = set.hat;
    return typeof h[0] === 'number' ? h : h[Math.min(f, h.length - 1)];
  }

  function draw() {
    var set = SETS[st.set], src = set.frames[st.frame];
    if (img.getAttribute('src') !== src) img.setAttribute('src', src);
    var a = hatAt(set, st.frame);
    var flipped = st.flip !== !!set.faceRight; // 帽子跟着头走：画面镜像时 x 也镜像
    hat.style.left = (flipped ? 100 - a[0] : a[0]) + '%';
    hat.style.top = a[1] + '%';
  }

  function setAnim(name, onEnd) {
    var set = SETS[name];
    st.set = name; st.frame = 0; st.acc = 0; st.onEnd = onEnd || null;
    sp.style.setProperty('--w', (set.w * K).toFixed(1));
    hat.style.width = (HAT_W / (set.w * K) * 100).toFixed(1) + '%';
    img.style.scale = st.flip ? '-1 1' : '';
    sp.classList.toggle('sleeping', name === 'sleep');
    sp.classList.toggle('awake', name !== 'sleep');
    draw();
  }

  function moveTo(spot, ms) {
    st.pos = spot;
    sp.style.transitionDuration = ms ? ms + 'ms' : '0ms';
    sp.style.setProperty('--x', spot.x);
    sp.style.setProperty('--y', spot.y);
    sp.style.setProperty('--lift', spot.lift);
  }

  // 屏幕上的左右：等距视角下 (x - y) 越小越靠左
  function facesLeftTowards(from, to) { return (to.x - to.y) < (from.x - from.y); }

  // ---------- 动作序列 ----------
  // 每一步：{ anim, ms }（循环动作放 ms 毫秒）或 { anim }（非循环，放完一遍）或 { walk: spot }
  function run(steps, done, kind) {
    stop();
    unhide();
    var token = st.seq = {};
    st.seqKind = kind || '';
    var i = 0;
    function next() {
      if (st.seq !== token) return;
      if (i >= steps.length) { st.seq = null; if (done) done(); return; }
      var s = steps[i++];
      if (s.walk) {
        var to = SPOTS[s.walk], from = st.pos;
        var dist = Math.hypot(to.x - from.x, to.y - from.y);
        if (dist < 1) { next(); return; }
        var ms = reduced ? 0 : Math.round(dist / WALK_SPEED * 1000);
        // walk 帧面朝右；往左走就镜像
        st.flip = facesLeftTowards(from, to);
        setAnim('walk');
        moveTo(to, ms);
        st.seqTimer = setTimeout(next, ms);
        return;
      }
      if (s.face) st.flip = s.face === 'right';
      setAnim(s.anim, SETS[s.anim].loop ? null : next);
      if (SETS[s.anim].loop) st.seqTimer = setTimeout(next, s.ms || 1200);
    }
    next();
  }

  function stop() {
    st.seq = null;
    clearTimeout(st.seqTimer);
  }

  function atBed() { return st.pos === SPOTS.bed; }

  function sleep() {
    stop();
    st.flip = false;
    if (!atBed()) moveTo(SPOTS.bed, 0);
    setAnim('sleep');
  }

  // 在猫窝里醒一会儿：anim 循环 ms 毫秒，然后眨眨眼睡回去
  function react(ms, anim) {
    if (st.seq && !atBed()) {
      // 在饮水机 / 食盆前等着的时候被摸：原地回应，再走回窝里
      if (st.seqKind === 'wait') run([{ anim: anim || 'awake', face: 'left', ms: ms || 2600 }, { walk: 'bed' }], sleep);
      return; // 正在外面吃喝，不打断
    }
    if (!atBed()) moveTo(SPOTS.bed, 0);
    st.flip = false;
    run([{ anim: anim || 'awake', ms: ms || 2600 }, { anim: 'yawn', ms: 900 }], sleep);
  }

  // 起身 → 走过去 → 吃/喝 → 走回来 → 坐一下 → 睡
  function visit(spot, ms) {
    if (!SPOTS[spot]) return;
    var away = !atBed();
    if (!away) st.flip = false;
    run((away ? [] : [{ anim: 'stretch' }]).concat([
      { walk: spot },
      { anim: VISIT_ANIM[spot] || 'eat', face: 'left', ms: ms || 3600 },
      { walk: 'bed' },
      // 吃完饭回窝里舔舔爪子，喝水 / 嚼草后坐一下，然后打个哈欠睡觉
      spot === 'bowl' ? { anim: 'groom', face: 'left', ms: 2000 } : { anim: 'sit', face: 'left', ms: 900 },
      { anim: 'yawn', ms: 900 }
    ]), sleep);
  }

  // 缺水缺粮时：起身 → 走到饮水机 / 食盆前 → 坐着等一会儿 → 走回窝里睡
  function wait(spot, ms) {
    if (!SPOTS[spot] || st.seq) return false;
    st.flip = false;
    run([
      { anim: 'stretch' },
      { walk: spot },
      { anim: 'sit', face: 'left', ms: ms || 5000 },
      { anim: 'blink' },
      { walk: 'bed' }
    ], sleep, 'wait');
    return true;
  }

  // 一直保持某个动作（梳毛时用），并且确保在猫窝里
  function hold(anim) {
    stop();
    unhide();
    st.flip = false;
    moveTo(SPOTS.bed, 0);
    setAnim(anim);
  }

  // ---------- 帧循环 ----------
  var last = 0;
  function tick(t) {
    var dt = last ? Math.min(t - last, 250) : 16;
    last = t;
    var set = SETS[st.set];
    if (set && set.frames.length > 1) {
      st.acc += dt;
      var step = 1000 / set.fps;
      while (st.acc >= step) {
        st.acc -= step;
        if (st.frame < set.frames.length - 1) st.frame++;
        else if (set.loop) st.frame = 0;
        else if (st.onEnd) { var cb = st.onEnd; st.onEnd = null; cb(); return requestAnimationFrame(tick); }
        draw();
      }
    }
    requestAnimationFrame(tick);
  }

  // 睡觉时偶尔睁眼看一下，或者坐起来舔舔毛
  setInterval(function () {
    if (document.hidden || st.seq || st.set !== 'sleep' || hidden || Math.random() > 0.35) return;
    if (Math.random() < 0.4) run([{ anim: 'groom', ms: 2600 }, { anim: 'yawn', ms: 900 }], sleep);
    else run([{ anim: 'blink' }, { anim: 'awake', ms: 1400 }, { anim: 'blink' }], sleep);
  }, 20000);

  // 钻进纸箱：小屋里的芝麻先藏起来 ms 毫秒（纸箱换成有猫的图由 game.js 负责）
  var hidden = false, hideTimer = 0;
  function hide(ms) {
    if (st.seq) return false;
    hidden = true;
    sp.classList.add('away');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(function () { hidden = false; sp.classList.remove('away'); }, ms || 2600);
    return true;
  }
  function unhide() {
    if (!hidden) return;
    hidden = false; clearTimeout(hideTimer); sp.classList.remove('away');
  }

  moveTo(SPOTS.bed, 0);
  setAnim('sleep');
  requestAnimationFrame(tick);

  CWY.cat = {
    react: react, visit: visit, wait: wait, hold: hold, sleep: sleep, hide: hide,
    get busy() { return !!st.seq; },
    get hidden() { return hidden; },
    get waiting() { return st.seqKind === 'wait' && !!st.seq; },
    get state() { return { anim: st.set, frame: st.frame, flip: st.flip, x: st.pos.x, y: st.pos.y }; },
    SETS: SETS, SPOTS: SPOTS
  };
})();
