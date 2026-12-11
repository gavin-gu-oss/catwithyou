/*
 * 养成玩法：把数据、场景物件、特效、音效串起来
 * 场景即交互：所有操作都点房间里的实体物品；需要照料的物品才亮微光标签
 */
(function () {
  'use strict';
  var CWY = window.CWY;
  var store = CWY.store, fx = CWY.fx, audio = CWY.audio;
  var $ = function (id) { return document.getElementById(id); };
  var S;

  // ---------- 小工具 ----------
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function toast(m) { CWY.toast(m); }
  function ignoreClick() { return CWY.lastDragEnd && Date.now() - CWY.lastDragEnd < 80; }

  // ---------- 渲染 ----------
  var NEED_COLORS = { hunger: '#f2a65a', thirst: '#6fb6e0', clean: '#c9a3e6', mood: '#f06b7f' };

  function render() {
    var n = S.needs;
    $('meta').textContent = S.name + ' · 第 ' + store.day() + ' 天 · ' + S.weight.toFixed(2) + 'kg';
    $('lv').textContent = '亲密度 Lv.' + S.bond.lv;
    var need = store.xpNeed(S.bond.lv);
    $('xp').textContent = Math.floor(S.bond.xp) + '/' + need;
    $('bond-fill').style.right = (100 - Math.min(100, S.bond.xp / need * 100)) + '%';

    Array.prototype.forEach.call(document.querySelectorAll('.need'), function (el) {
      var k = el.getAttribute('data-need'), v = n[k];
      el.style.setProperty('--v', v.toFixed(1));
      el.style.setProperty('--c', NEED_COLORS[k]);
      el.classList.toggle('low', v < 30);
    });

    // 场景状态
    var bowlImg = S.bowl.food <= 0.02 ? 'assets/bowl-empty-v2.webp'
      : S.bowl.type === 'can' ? 'assets/bowl-can.webp'
      : S.bowl.type === 'freeze' ? 'assets/bowl-freeze.webp' : 'assets/bowl-kibble.webp';
    if ($('img-bowl').getAttribute('src') !== bowlImg) $('img-bowl').setAttribute('src', bowlImg);
    var fountainImg = S.water < 0.15 ? 'assets/fountain-empty.webp' : 'assets/fountain.webp';
    if ($('img-fountain').getAttribute('src') !== fountainImg) $('img-fountain').setAttribute('src', fountainImg);
    // 猫草：土盆 → 发芽 → 茂盛；剪过之后回到第 0 阶段时显示剪短的草茬
    var grassImg = S.grass.stage === 2 ? 'assets/grass-2.webp'
      : S.grass.stage === 1 ? 'assets/grass-1.webp'
      : S.grass.cut ? 'assets/grass-3.webp' : 'assets/grass-0.webp';
    if ($('img-grass').getAttribute('src') !== grassImg) $('img-grass').setAttribute('src', grassImg);
    // 梳下来的毛攒在托盘上：少时小毛球，过半换大毛球
    var fur = Math.min(1, S.fur / 10), furImg = fur >= 0.5 ? 'assets/furball-l.webp' : 'assets/furball-m.webp';
    if ($('fur').getAttribute('src') !== furImg) $('fur').setAttribute('src', furImg);
    $('fur').style.setProperty('--fur', fur.toFixed(3));
    $('fur').hidden = S.fur < 0.1;
    $('hat').hidden = !S.worn;
    var collarImg = COLLARS[S.collar] ? COLLARS[S.collar].img : COLLARS[0].img;
    if ($('img-collar').getAttribute('src') !== collarImg) $('img-collar').setAttribute('src', collarImg);
    // 晚上 7 点到早上 6 点：窗外换成夜景，屋里暗一点
    var night = isNight();
    if (document.body.classList.contains('night') !== night) document.body.classList.toggle('night', night);

    // 需要照料时才亮标签
    var wateredToday = S.grass.wateredOn === store.today();
    show('lbl-water', n.thirst < 60 || S.water < 0.25);
    show('lbl-food', n.hunger < 60 || S.bowl.food < 0.05);
    show('lbl-brush', n.clean < 60);
    var grassAct = S.grass.stage === 2 ? '剪猫草' : (wateredToday ? '' : '浇浇水');
    show('lbl-grass', !!grassAct);
    if (grassAct) $('lbl-grass-text').textContent = grassAct;
    document.querySelector('.letter').hidden = !store.unreadWhisper();
  }
  function show(id, on) { $(id).classList.toggle('off', !on); }
  function isNight(d) { var h = (d || new Date()).getHours(); return h >= 19 || h < 6; }

  // 项圈款式：亲密度 Lv.4 解锁换款
  var COLLARS = [
    { img: 'assets/collar.webp', name: '米色编织项圈' },
    { img: 'assets/collar-2.webp', name: '红色皮项圈' },
    { img: 'assets/collar-3.webp', name: '蓝色小花领巾' }
  ];

  // ---------- 奖励 ----------
  function reward(el, key, xp, text) {
    var pt = fx.at(el, 0.3);
    if (store.capLeft(key) > 0) {
      store.useCap(key);
      var ups = store.addXP(xp);
      fx.floatText(pt, '+' + xp + ' ♥');
      pulseBond(xp);
      if (ups.length) setTimeout(function () { levelUp(ups[ups.length - 1]); }, 700);
    } else if (text !== false) {
      fx.floatText({ x: pt.x, y: pt.y }, '今天已经很满足啦', '#a58a74');
    }
    if (text) say(text);
    store.save(); render();
  }

  function pulseBond(xp) {
    var p = $('bond-plus');
    p.textContent = '+' + xp;
    p.classList.remove('show'); void p.offsetWidth; p.classList.add('show');
  }

  function levelUp(lv) {
    var u = store.UNLOCKS[lv] || { title: '更亲近了', text: '芝麻看你的眼神，又软了一点。', img: 'assets/heart.webp' };
    $('modal-kicker').textContent = '亲密度升级';
    $('modal-title').textContent = 'Lv.' + lv + ' · ' + u.title;
    $('modal-text').textContent = u.text;
    $('modal-img').src = u.img;
    $('modal').hidden = false;
    audio.play('levelup'); CWY.buzz([20, 40, 20]);
    fx.sparkle({ x: innerWidth / 2, y: innerHeight * 0.42 }, 14);
  }

  // 猫咪醒来 / 反应（逐帧动画在 cat.js）
  function catReact(ms, anim) { CWY.cat.react(ms, anim); }

  // 轻语条
  var sayTimer = 0;
  function say(text, hold) {
    var el = $('hint-text');
    el.textContent = text;
    $('hint').classList.remove('flash'); void el.offsetWidth; $('hint').classList.add('flash');
    clearTimeout(sayTimer);
    sayTimer = setTimeout(idleLine, hold || 7000);
  }
  function idleLine() {
    var n = S.needs, mode = CWY.tilt.mode;
    var line =
      n.thirst < 30 ? '芝麻舔了舔空空的饮水机，看了你一眼……' :
      n.hunger < 30 ? '芝麻蹲在食盆旁边，肚子咕噜了一声。' :
      n.clean < 30 ? '芝麻的毛有点打结了，想让你梳一梳。' :
      n.mood < 40 ? '芝麻有点无聊，拨了拨猫抓柱上的小老鼠。' :
      mode === 'gyro' ? '芝麻正在打呼噜，试试轻点房间里的物品或晃动手机～'
                      : '芝麻正在打呼噜，拖一拖转着看看，或者轻点物品～';
    $('hint-text').textContent = line;
  }
  CWY.onModeChange = function () { if (S) idleLine(); };

  // ---------- 各个动作 ----------
  var ACTIONS = {
    water: function (el) {
      if (S.water > 0.9 && S.needs.thirst > 90) { say('饮水机是满的，芝麻现在不渴～'); fx.bounce($('sp-fountain')); return; }
      S.water = 1;
      store.need('thirst', 35);
      audio.play('water'); CWY.buzz(10);
      fx.bounce($('sp-fountain'));
      fx.burst(fx.at($('sp-fountain'), 0.3), 'drop', 10);
      CWY.cat.visit('fountain', 3000);
      reward($('sp-fountain'), 'water', 4, pick(['清水添满啦，芝麻凑过来喝了好几口。', '咕嘟咕嘟，水流声让芝麻竖起了耳朵。']));
    },

    food: function () {
      $('sheet').hidden = false;
      audio.play('tap');
    },

    pet: function () {
      // Lv.3 以后会踩奶、翻肚皮；之前眯着眼蹭蹭你
      var anim = S.bond.lv >= 3 ? pick(['knead', 'rub', 'belly']) : 'rub';
      catReact(3200, anim);
      store.need('mood', 8);
      S.stats.pets++;
      audio.startPurr(); setTimeout(audio.stopPurr, 1800);
      CWY.buzz([8, 30, 8]);
      fx.hearts(fx.at($('sp-cat'), 0.25), 5);
      var lines = anim === 'belly' ? ['芝麻翻了个身，露出软软的肚皮。', '芝麻四脚朝天，等你再摸摸肚子。']
        : anim === 'knead' ? ['芝麻把脑袋拱进你的手心，呼噜声更大了。', '芝麻踩起了奶，小爪子一张一合。']
        : ['芝麻眯起眼睛，轻轻蹭了蹭你。', '芝麻舒服得眯成一条缝，又打了个哈欠。'];
      reward($('sp-cat'), 'pet', 3, pick(lines));
    },

    brush: function () { startBrush(); },

    grass: function () {
      var g = S.grass, el = $('sp-grass');
      if (g.stage === 2) {
        g.stage = 0; g.progress = 0; g.wateredOn = ''; g.cut = true;
        S.stats.grassCuts++;
        store.need('mood', 25); store.need('clean', 5);
        audio.play('snip'); CWY.buzz(15);
        fx.burst(fx.at(el, 0.3), 'leaf', 12);
        CWY.cat.visit('grass', 3200);
        fx.hearts(fx.at($('sp-cat'), 0.25), 4);
        reward(el, 'grass', 10, '剪下一小把猫草，芝麻嚼得咔嚓咔嚓响。猫草会重新长出来的。');
        return;
      }
      if (g.wateredOn === store.today()) { say('今天已经浇过水啦，明天再来看看它长高没有。'); fx.bounce(el); return; }
      g.wateredOn = store.today();
      g.progress += 1;
      if (g.progress >= 2) { g.stage = Math.min(2, g.stage + 1); g.progress = 0; if (g.stage > 0) g.cut = false; }
      audio.play('water'); fx.burst(fx.at(el, 0.4), 'drop', 6); fx.bounce(el);
      var msg = g.stage === 2 ? '猫草长得茂盛啦！可以剪一把给芝麻了。'
              : g.stage === 1 ? '浇好水了，嫩芽冒出来了一点点。'
              : '浇好水了，土里好像有动静。';
      reward(el, 'grass', 3, msg);
    },

    toy: function () {
      var t = CWY.tilt;
      t.target.x = Math.max(-1, Math.min(1, t.target.x + (Math.random() < 0.5 ? -0.35 : 0.35)));
      store.need('mood', 6);
      audio.play('pop');
      catReact(2400, 'play');
      reward($('post'), 'toy', 2, pick(['小老鼠晃起来了！芝麻的眼睛跟着左右转。', '芝麻伸爪拍了一下，没拍着，假装不在意。']));
    },

    box: function () {
      var el = $('sp-box'), lv5 = S.bond.lv >= 5;
      fx.bounce(el);
      audio.play('meow');
      store.need('mood', 4);
      // 芝麻不忙的时候，从窝里消失，钻进纸箱探出头来
      if (CWY.cat.hide(2800)) {
        $('img-box').setAttribute('src', lv5 ? 'assets/box-cat-2.webp' : 'assets/box-cat-1.webp');
        clearTimeout(boxTimer);
        boxTimer = setTimeout(function () { $('img-box').setAttribute('src', 'assets/box.webp'); }, 2800);
      }
      var lines = lv5
        ? ['纸箱里藏着芝麻的宝贝：一颗毛球、一根羽毛，还有你掉的发圈。']
        : ['纸箱的洞里探出一对耳朵，又缩回去了。', '纸箱里传来窸窸窣窣的声音……'];
      reward(el, 'box', 2, pick(lines));
      // Lv.5：每天第一次点纸箱，芝麻给你看它的宝贝
      if (lv5 && S.treasureOn !== store.today()) {
        S.treasureOn = store.today(); store.save();
        setTimeout(function () {
          $('modal-kicker').textContent = '秘密基地';
          $('modal-title').textContent = '芝麻的宝贝';
          $('modal-text').textContent = '一颗自己的毛球、一根羽毛，还有你掉的发圈。它全都藏在这里。';
          $('modal-img').src = 'assets/box-treasure.webp';
          $('modal').hidden = false;
          audio.play('sparkle');
        }, 1200);
      }
    },

    collar: function () {
      fx.bounce($('sp-collar'));
      audio.play('tap');
      if (S.hat || S.bond.lv >= 4) { openWardrobe(); return; }
      say('项圈铭牌上刻着「Zhima」。梳毛攒满 10g 毛球能做毛毡小帽，亲密度 Lv.4 可以换项圈。');
    },

    letter: function () {
      if (CWY.photos) CWY.photos.readNext();
    },

    // 右墙软木板 = 照片墙
    wall: function () {
      audio.play('tap');
      if (CWY.photos) CWY.photos.open();
    },

    // 左墙窗户：随时段的一句氛围话
    window: function (el) {
      audio.play('sparkle');
      fx.sparkle(fx.at(el, 0.5), 6);
      var h = new Date().getHours();
      say(h < 6 || h >= 19 ? '窗外亮起了路灯，芝麻在你身边很安心。'
        : h < 11 ? '早晨的阳光斜斜照进来，芝麻眯起了眼睛。'
        : h < 16 ? '午后的光暖洋洋的，适合一起打个盹。'
        : '傍晚的风吹动了窗帘，芝麻的胡子动了动。');
    }
  };

  // ---------- 换粮选单 ----------
  var FOODS = {
    kibble: { hunger: 25, thirst: 0, mood: 2, line: '哗啦啦倒满一盆猫粮，芝麻立刻醒了。' },
    can: { hunger: 20, thirst: 10, mood: 6, line: '开了一罐主食罐头，香味飘满了小屋。' },
    freeze: { hunger: 6, thirst: 0, mood: 20, line: '冻干！芝麻的眼睛一下子亮了。', cap: 'freeze' }
  };
  function feed(type) {
    var f = FOODS[type];
    if (f.cap && store.capLeft(f.cap) <= 0) { toast('冻干今天吃够啦，明天再奖励它'); return; }
    if (f.cap) store.useCap(f.cap);
    $('sheet').hidden = true;
    S.bowl = { food: 1, type: type };
    store.need('hunger', f.hunger); store.need('thirst', f.thirst); store.need('mood', f.mood);
    S.stats.feeds++;
    audio.play('pour'); CWY.buzz([6, 20, 6, 20, 6]);
    var el = $('sp-bowl');
    fx.burst(fx.at(el, 0.1), type === 'freeze' ? 'cube' : 'kibble', 14);
    fx.bounce(el);
    CWY.cat.visit('bowl', 4000);
    setTimeout(function () { fx.hearts(fx.at($('sp-cat'), 0.25), 3); }, 2500);
    reward(el, 'food', type === 'freeze' ? 6 : 4, f.line);
  }

  var boxTimer = 0;

  // ---------- 项圈和小帽 ----------
  function openWardrobe() {
    var lvOk = S.bond.lv >= 4;
    $('wardrobe-list').innerHTML = COLLARS.map(function (c, i) {
      var locked = i > 0 && !lvOk, on = (S.collar || 0) === i;
      return '<button type="button" class="food' + (on ? ' on' : '') + '" data-collar="' + i + '"' + (locked ? ' disabled' : '') + '>' +
        '<img src="' + c.img + '" alt=""><b>' + c.name + '</b><small>' + (locked ? 'Lv.4 解锁' : on ? '戴着呢' : '换上') + '</small></button>';
    }).join('');
    var hb = $('wardrobe-hat');
    hb.hidden = !S.hat;
    hb.textContent = S.worn ? '摘下毛毡小帽' : '戴上毛毡小帽';
    $('wardrobe').hidden = false;
  }
  function pickCollar(i) {
    if (i > 0 && S.bond.lv < 4) return;
    $('wardrobe').hidden = true;
    if ((S.collar || 0) === i) return;
    S.collar = i; store.save(); render();
    fx.bounce($('sp-collar')); fx.sparkle(fx.at($('sp-collar'), 0.3), 6);
    audio.play('pop');
    say('给芝麻换上了' + COLLARS[i].name + '，铃铛叮叮响。');
  }
  function toggleHat() {
    $('wardrobe').hidden = true;
    S.worn = !S.worn; store.save(); render();
    say(S.worn ? '给芝麻戴上了毛毡小帽，它歪着头看你。' : '小帽先收起来啦。');
    if (S.worn) fx.sparkle(fx.at($('sp-cat'), 0.2), 6);
  }

  // ---------- 梳毛模式 ----------
  var brushing = null;
  function startBrush() {
    if (brushing) return;
    if (S.needs.clean > 95) { say('芝麻的毛已经顺顺的了，晚点再梳吧。'); return; }
    brushing = { prog: 0, last: null, dist: 0, purring: false };
    CWY.cat.hold('awake'); // 梳毛时芝麻待在猫窝里
    CWY.lockDrag = true;
    document.body.classList.add('brushing');
    $('brush-bar').hidden = false;
    $('brush-prog').style.width = '0%';
    say('拿起木梳啦，在芝麻背上来回轻划。', 60000);
    audio.play('tap');
  }
  function endBrush(done) {
    if (!brushing) return;
    var got = brushing.prog;
    brushing = null;
    CWY.lockDrag = false;
    document.body.classList.remove('brushing');
    $('brush-bar').hidden = true;
    $('brush-cursor').style.opacity = 0;
    audio.stopPurr();
    catReact(1200, 'awake');
    if (got < 0.15) { idleLine(); return; }
    S.stats.brushes++;
    var hatBefore = S.hat;
    if (S.fur >= 10 && !S.hat) S.hat = true;
    fx.hearts(fx.at($('sp-cat'), 0.25), done ? 7 : 4);
    reward($('sp-cat'), 'brush', done ? 10 : 5, done ? '梳完啦！芝麻的毛蓬松又发亮，满足地伸了个懒腰。' : '梳了一会儿，芝麻舒服得直哼哼。');
    if (S.hat && !hatBefore) setTimeout(function () {
      $('modal-kicker').textContent = '毛球攒满啦';
      $('modal-title').textContent = '解锁 · 毛毡小帽';
      $('modal-text').textContent = '用芝麻自己的毛做了一顶粉色小帽。点项圈可以给它戴上。';
      $('modal-img').src = 'assets/hat.webp';
      $('modal').hidden = false;
      audio.play('levelup');
    }, 900);
  }
  function onBrushMove(e) {
    if (!brushing) return;
    var cur = $('brush-cursor');
    cur.style.opacity = 1;
    cur.style.transform = 'translate(' + (e.clientX - 30) + 'px,' + (e.clientY - 40) + 'px) rotate(-25deg)';
    var r = $('img-cat').getBoundingClientRect();
    var inside = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
    var p = { x: e.clientX, y: e.clientY };
    if (inside && brushing.last && (e.pointerType === 'touch' || e.buttons)) {
      var d = Math.hypot(p.x - brushing.last.x, p.y - brushing.last.y);
      brushing.dist += d;
      brushing.prog = Math.min(1, brushing.prog + d / 900);
      if (!brushing.purring) { audio.startPurr(); brushing.purring = true; CWY.cat.hold('knead'); }
      if (brushing.dist > 55) {
        brushing.dist = 0;
        fx.fur(p);
        store.need('clean', 2.2);
        S.fur = Math.min(10, S.fur + 0.12);
        CWY.buzz(6);
        render();
      }
      $('brush-prog').style.width = (brushing.prog * 100).toFixed(0) + '%';
      if (brushing.prog >= 1 || S.needs.clean >= 100) endBrush(true);
    }
    brushing && (brushing.last = inside ? p : null);
  }

  // ---------- 事件 ----------
  document.addEventListener('click', function (e) {
    audio.unlock();
    var t = e.target.closest && e.target.closest('[data-act]');
    if (t && !brushing && !ignoreClick()) {
      var act = t.getAttribute('data-act');
      if (ACTIONS[act]) ACTIONS[act](t);
      return;
    }
    var m = e.target.closest && e.target.closest('[data-msg]');
    if (m) toast(m.getAttribute('data-msg'));
  });
  document.addEventListener('pointermove', onBrushMove, { passive: true });
  document.addEventListener('pointerdown', function (e) { if (brushing) { brushing.last = null; onBrushMove(e); } });
  $('brush-done').addEventListener('click', function (e) { e.stopPropagation(); endBrush(brushing && brushing.prog >= 1); });
  Array.prototype.forEach.call(document.querySelectorAll('.food'), function (b) {
    b.addEventListener('click', function (e) { e.stopPropagation(); feed(b.getAttribute('data-food')); });
  });
  $('wardrobe-list').addEventListener('click', function (e) {
    e.stopPropagation();
    var b = e.target.closest && e.target.closest('[data-collar]');
    if (b && !b.disabled) pickCollar(+b.getAttribute('data-collar'));
  });
  $('wardrobe-hat').addEventListener('click', function (e) { e.stopPropagation(); toggleHat(); });
  $('wardrobe-close').addEventListener('click', function (e) { e.stopPropagation(); $('wardrobe').hidden = true; });
  $('wardrobe').addEventListener('click', function (e) { if (e.target === $('wardrobe')) $('wardrobe').hidden = true; });
  $('sheet-close').addEventListener('click', function (e) { e.stopPropagation(); $('sheet').hidden = true; });
  $('sheet').addEventListener('click', function (e) { if (e.target === $('sheet')) $('sheet').hidden = true; });
  $('modal-ok').addEventListener('click', function (e) { e.stopPropagation(); $('modal').hidden = true; });
  $('btn-sound').addEventListener('click', function (e) {
    e.stopPropagation();
    S.muted = !S.muted; store.save();
    $('btn-sound').classList.toggle('muted', S.muted);
    toast(S.muted ? '已静音' : '音效已打开');
    if (!S.muted) { audio.unlock(); audio.play('tap'); }
  });

  // 调试：快进时间、重置存档
  $('btn-ff').addEventListener('click', function () {
    store.tick(6);
    // 猫草：模拟过了一天
    S.grass.wateredOn = '';
    store.save(); render(); idleLine();
    toast('时间快进了 6 小时');
  });
  $('btn-reset').addEventListener('click', function () { store.reset(); S = store.s; render(); idleLine(); toast('存档已重置'); });

  // 给照片墙等模块用
  CWY.game = { reward: reward, render: render, say: say, catReact: catReact, levelUp: levelUp, isNight: isNight, COLLARS: COLLARS };

  // ---------- 启动 ----------
  var away = store.load();
  S = store.s;
  $('btn-sound').classList.toggle('muted', S.muted);

  // 每日打卡（第一次打开当天自动打卡）
  if (S.checkinOn !== store.today()) {
    var y = new Date(); y.setDate(y.getDate() - 1);
    S.streak = S.checkinOn === store.today(y) ? S.streak + 1 : 1;
    S.checkinOn = store.today();
    var ups = store.addXP(5);
    setTimeout(function () {
      toast('今日打卡 · 连续 ' + S.streak + ' 天 · ♥+5');
      pulseBond(5);
      if (ups.length) levelUp(ups[ups.length - 1]);
    }, 900);
  }
  render();
  idleLine();
  if (away > 3 * 3600 * 1000) setTimeout(function () {
    say('你离开了 ' + Math.round(away / 3600000) + ' 小时，芝麻在门口等了一会儿。');
  }, 2600);

  // 缺水 / 缺粮时，芝麻会自己走到饮水机或食盆前坐着等一会儿（最多每 45 秒一次）
  var lastNeed = Date.now();
  function needCheck(force) {
    if (!force && (Date.now() - lastNeed < 45000 || document.hidden)) return false;
    if (brushing || CWY.cat.busy) return false;
    var n = S.needs, spot = null, line = '';
    if (S.water < 0.15 && n.thirst < 40) { spot = 'fountain'; line = '芝麻跑到饮水机前坐着，水好像喝光了。'; }
    else if (S.bowl.food <= 0.02 && n.hunger < 40) { spot = 'bowl'; line = '芝麻蹲在空食盆旁边，回头看了你一眼。'; }
    if (!spot) return false;
    lastNeed = Date.now();
    if (!CWY.cat.wait(spot, 5000)) return false;
    say(line);
    return true;
  }
  CWY.game.needCheck = needCheck;

  // 时间流逝：每秒结算一次，每 5 秒存档
  var last = Date.now(), saveAcc = 0;
  setInterval(function () {
    var now = Date.now(), dt = now - last; last = now;
    store.tick(Math.min(dt, 48 * 3600000) / 3600000);
    saveAcc += dt;
    if (saveAcc > 5000) { saveAcc = 0; store.save(); }
    render();
    needCheck();
  }, 1000);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { store.save(); audio.stopPurr(); }
    else render();
  });
})();
