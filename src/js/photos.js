/*
 * 第三阶段：照片墙（成长抓拍）、悄悄话信件与回话、分享明信片、存档码
 */
(function () {
  'use strict';
  var CWY = window.CWY;
  var store = CWY.store, audio = CWY.audio, fx = CWY.fx;
  var $ = function (id) { return document.getElementById(id); };
  function S() { return store.s; }
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }

  // ---------- 成长抓拍 ----------
  // layers: 在照片框里的位置（0~1，x 为中心，y 为底边），w 为宽度占比
  var PHOTOS = [
    { id: 'day1', title: '初到新家', caption: '躲在纸箱里偷偷看你', bg: ['#f6e7d3', '#e8cfb0'],
      when: function () { return true; },
      layers: [{ src: 'assets/box-cat-1.webp', x: 0.5, y: 0.92, w: 0.62 }] },
    { id: 'meal', title: '第一顿饭', caption: '吃得胡子上都是罐头', bg: ['#fde9e4', '#f4cfc4'], hint: '给芝麻换一次粮',
      when: function (s) { return s.stats.feeds >= 1; },
      layers: [{ src: 'assets/cat-eat-1.webp', x: 0.6, y: 0.84, w: 0.7 }, { src: 'assets/bowl-can.webp', x: 0.28, y: 0.94, w: 0.38 }] },
    { id: 'brush', title: '第一次梳毛', caption: '舒服到忘了自己是谁', bg: ['#efe6fb', '#dccdf2'], hint: '给芝麻梳一次毛',
      when: function (s) { return s.stats.brushes >= 1; },
      layers: [{ src: 'assets/cat-sleep-1.webp', x: 0.5, y: 0.8, w: 0.74 }, { src: 'assets/brush.webp', x: 0.62, y: 0.96, w: 0.5 }] },
    { id: 'grass', title: '猫草大丰收', caption: '咔嚓咔嚓，最爱这一口', bg: ['#e9f5df', '#cfe6bd'], hint: '把猫草养到茂盛再剪',
      when: function (s) { return s.stats.grassCuts >= 1; },
      layers: [{ src: 'assets/grass-2.webp', x: 0.22, y: 0.94, w: 0.26 }, { src: 'assets/cat-chew-1.webp', x: 0.62, y: 0.94, w: 0.46 }] },
    { id: 'rub', title: '第一次蹭你', caption: '把脑袋拱进你的手心', bg: ['#fde6ec', '#f6c9d4'], hint: '亲密度升到 Lv.2',
      when: function (s) { return s.bond.lv >= 2; },
      layers: [{ src: 'assets/cat-rub-1.webp', x: 0.5, y: 0.9, w: 0.74 }, { src: 'assets/heart.webp', x: 0.78, y: 0.32, w: 0.12 }, { src: 'assets/heart.webp', x: 0.86, y: 0.2, w: 0.08 }] },
    { id: 'pets', title: '摸头专家', caption: '只给你一个人摸', bg: ['#fff1d9', '#f7dcae'], hint: '累计摸摸芝麻 10 次',
      when: function (s) { return s.stats.pets >= 10; },
      layers: [{ src: 'assets/bed.webp', x: 0.5, y: 0.95, w: 0.9 }, { src: 'assets/cat-sleep-1.webp', x: 0.5, y: 0.84, w: 0.72 }] },
    { id: 'hat', title: '毛毡小帽', caption: '用自己的毛做的帽子', bg: ['#fde4ea', '#f3c3cf'], hint: '攒满 10g 毛球',
      when: function (s) { return s.hat; },
      layers: [{ src: 'assets/cat-blink-1.webp', x: 0.5, y: 0.88, w: 0.78, hat: [23, 22] }] },
    { id: 'streak3', title: '三天的约定', caption: '每天都在门口等你', bg: ['#e4f0f7', '#c7deec'], hint: '连续打卡 3 天',
      when: function (s) { return s.streak >= 3; },
      layers: [{ src: 'assets/collar.webp', x: 0.3, y: 0.94, w: 0.36 }, { src: 'assets/cat-sleep-1.webp', x: 0.6, y: 0.86, w: 0.66 }] }
  ];

  // ---------- 悄悄话回话 ----------
  var REPLIES = [
    [['我也想你了', '芝麻甩了甩尾巴，假装没听见，耳朵却竖起来了。'], ['那只鸟好看吗', '芝麻：「不好看，没有你好看。」']],
    [['明天一定梳', '芝麻满意地「咪」了一声。'], ['那你别动哦', '芝麻立刻躺平，露出肚皮。']],
    [['好好好你的', '芝麻抱着猫草盆睡着了。'], ['我就尝一口', '芝麻用爪子把盆往自己那边拨了拨。']],
    [['我当时超紧张', '芝麻蹭了蹭你的手：「现在不紧张了吧。」'], ['你也是', '芝麻：「我才没有！」（其实有）']],
    [['我陪着你', '芝麻钻进你怀里，呼噜声盖过了雨声。'], ['打雷不怕', '芝麻把脸埋进你袖子里，只露出尾巴。']],
    [['我会努力的', '纸箱里传出一声小小的「咪」。'], ['现在就想知道', '芝麻眯起眼睛：「再陪我几天。」']]
  ];

  // ---------- 存档码 ----------
  function b64(str) { return btoa(unescape(encodeURIComponent(str))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function unb64(str) { str = str.replace(/-/g, '+').replace(/_/g, '/'); while (str.length % 4) str += '='; return decodeURIComponent(escape(atob(str))); }
  function sum(str) { var h = 7; for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 1296; return ('0' + h.toString(36)).slice(-2).toUpperCase(); }

  function saveCode() {
    var s = S(), mask = 0;
    PHOTOS.forEach(function (p, i) { if (s.photos[p.id]) mask |= 1 << i; });
    var arr = [Math.floor(s.adoptedAt / 1000), Math.round(s.weight * 100), s.bond.lv, Math.floor(s.bond.xp),
      Math.round(s.fur * 10), s.hat ? 1 : 0, s.streak, s.whispersRead, mask, s.grass.stage,
      s.stats.feeds, s.stats.brushes, s.stats.pets, s.stats.grassCuts];
    var body = b64(JSON.stringify(arr));
    return 'CWY1-' + body + '-' + sum(body);
  }

  function restore(code) {
    var m = /^CWY1-([A-Za-z0-9_-]+)-([0-9A-Z]{2})$/.exec(code.trim());
    if (!m || sum(m[1]) !== m[2]) return false;
    var a;
    try { a = JSON.parse(unb64(m[1])); } catch (e) { return false; }
    if (!Array.isArray(a) || a.length < 14) return false;
    var s = S();
    s.adoptedAt = a[0] * 1000; s.weight = a[1] / 100; s.bond = { lv: a[2], xp: a[3] };
    s.fur = a[4] / 10; s.hat = !!a[5]; s.streak = a[6]; s.whispersRead = a[7];
    s.photos = {};
    PHOTOS.forEach(function (p, i) { if (a[8] & (1 << i)) s.photos[p.id] = Date.now(); });
    s.grass.stage = a[9];
    s.stats = { feeds: a[10], brushes: a[11], pets: a[12], grassCuts: a[13] };
    store.save();
    return true;
  }

  // ---------- 解锁检测 ----------
  function check(silent) {
    var s = S(), got = [];
    PHOTOS.forEach(function (p) {
      if (!s.photos[p.id] && p.when(s)) { s.photos[p.id] = Date.now(); got.push(p); }
    });
    if (got.length) {
      store.save();
      if (!silent) {
        CWY.toast('📷 新的成长抓拍：' + got[0].title + '（在照片墙）');
        audio.play('sparkle');
        $('tab-wall').classList.add('new');
      }
      if (!$('wall').hidden) renderWall();
    }
  }

  // ---------- 照片墙 ----------
  function photoHTML(p, big) {
    var inner = p.layers.map(function (l) {
      var style = 'left:' + (l.x * 100) + '%;bottom:' + ((1 - l.y) * 100) + '%;width:' + (l.w * 100) + '%';
      var hat = l.hat ? '<img class="ph-hat" src="assets/hat.webp" alt="" style="left:' + l.hat[0] + '%;top:' + l.hat[1] + '%">' : '';
      return '<span class="ph-layer" style="' + style + '"><img src="' + l.src + '" alt="">' + hat + '</span>';
    }).join('');
    return '<div class="ph-shot" style="background:linear-gradient(160deg,' + p.bg[0] + ',' + p.bg[1] + ')">' + inner + '</div>';
  }

  function fmtDate(t) { var d = new Date(t); return (d.getMonth() + 1) + '月' + d.getDate() + '日'; }

  function renderWall() {
    var s = S(), n = 0;
    $('photo-grid').innerHTML = PHOTOS.map(function (p, i) {
      var t = s.photos[p.id];
      if (t) n++;
      var rot = [-3, 2.5, -1.5, 3, -2.5, 1.5, -2, 2][i % 8];
      if (!t) {
        return '<div class="polaroid locked" style="--r:' + rot + 'deg"><div class="ph-shot"><span class="q">?</span></div>' +
          '<p class="ph-cap">' + esc(p.hint) + '</p></div>';
      }
      return '<button type="button" class="polaroid" data-photo="' + p.id + '" style="--r:' + rot + 'deg">' +
        '<i class="pin"></i>' + photoHTML(p) +
        '<p class="ph-cap"><b>' + esc(p.title) + '</b>' + fmtDate(t) + '</p></button>';
    }).join('');
    $('wall-sub').textContent = '已收集 ' + n + '/' + PHOTOS.length + ' 张成长抓拍 · 存档码在明信片上';

    var lv = s.bond.lv;
    var read = store.WHISPERS.filter(function (w) { return w.lv <= lv; }).slice(0, s.whispersRead);
    var html = read.map(function (w, i) {
      var replied = s.replies[i] != null;
      return '<button type="button" class="env" data-letter="' + i + '"><span class="seal">♥</span><span class="env-t">' +
        esc(w.text.slice(0, 18)) + '…</span><span class="env-s">' + (replied ? '已回信' : '待回信') + '</span></button>';
    }).join('');
    var next = store.unreadWhisper();
    if (next) html = '<button type="button" class="env unread" data-letter="next"><span class="seal">✉</span><span class="env-t">一封新的悄悄话</span><span class="env-s">点开看看</span></button>' + html;
    $('letter-list').innerHTML = html || '<p class="empty">还没有信件。亲密度升级后，芝麻会开始给你写信。</p>';
  }

  function openWall() {
    check(true);
    renderWall();
    $('wall').hidden = false;
    $('tab-wall').classList.remove('new');
    audio.play('tap');
  }

  // ---------- 读信与回话 ----------
  var curLetter = null;
  function openLetter(i) {
    var s = S(), list = store.WHISPERS.filter(function (w) { return w.lv <= s.bond.lv; });
    var w = list[i];
    if (!w) return;
    curLetter = i;
    $('reader-kicker').textContent = '芝麻的悄悄话 · 第 ' + (i + 1) + ' 封';
    $('reader-text').textContent = w.text;
    var opts = REPLIES[i] || REPLIES[0], chosen = s.replies[i];
    $('reply-opts').hidden = chosen != null;
    $('reply-done').hidden = chosen == null;
    if (chosen != null) $('reply-done').textContent = '你回：「' + opts[chosen][0] + '」 ' + opts[chosen][1];
    $('reply-opts').innerHTML = opts.map(function (o, k) {
      return '<button type="button" class="reply" data-reply="' + k + '">' + esc(o[0]) + '</button>';
    }).join('');
    $('reader').hidden = false;
    audio.play('sparkle');
  }

  function readNext() {
    var w = store.unreadWhisper();
    if (!w) return;
    var i = S().whispersRead;
    S().whispersRead++;
    store.save();
    CWY.game.render();
    openLetter(i);
  }

  function reply(k) {
    var s = S(), i = curLetter, opts = REPLIES[i] || REPLIES[0];
    s.replies[i] = k;
    $('reply-opts').hidden = true;
    $('reply-done').hidden = false;
    $('reply-done').textContent = '你回：「' + opts[k][0] + '」 ' + opts[k][1];
    store.need('mood', 6);
    CWY.game.catReact(2500);
    fx.hearts(fx.at($('reply-done'), 0.2), 4);
    CWY.game.reward($('reply-done'), 'letter', 3, false);
    if (!$('wall').hidden) renderWall();
  }

  // ---------- 明信片 ----------
  var imgCache = {};
  function loadImg(src) {
    if (imgCache[src]) return imgCache[src];
    imgCache[src] = new Promise(function (res) {
      var im = new Image();
      im.onload = function () { res(im); };
      im.onerror = function () { res(null); };
      im.src = src;
    });
    return imgCache[src];
  }

  function wrap(ctx, text, maxW) {
    var lines = [], line = '';
    for (var i = 0; i < text.length; i++) {
      var t = line + text[i];
      if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = text[i]; } else line = t;
    }
    if (line) lines.push(line);
    return lines;
  }

  function rrect(ctx, x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  function makePostcard(photo, quote) {
    var s = S(), W = 1080, H = 1440;
    var c = document.createElement('canvas'); c.width = W; c.height = H;
    var ctx = c.getContext('2d');
    var serif = '"Songti SC", "STSong", "Noto Serif SC", serif';
    var sans = '-apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
    var srcs = photo.layers.map(function (l) { return l.src; }).concat(['assets/hat.webp', 'assets/heart.webp']);
    return Promise.all(srcs.map(loadImg)).then(function () {
      // 底色 + 点点纹
      var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#fbf4ea'); g.addColorStop(1, '#f1e2cd');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(196,141,90,.10)';
      for (var y = 30; y < H; y += 46) for (var x = (y / 46 % 2) * 23 + 20; x < W; x += 46) { ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fill(); }
      // 邮票边框
      ctx.strokeStyle = 'rgba(196,141,90,.45)'; ctx.setLineDash([14, 10]); ctx.lineWidth = 4;
      rrect(ctx, 36, 36, W - 72, H - 72, 28); ctx.stroke(); ctx.setLineDash([]);

      // 拍立得
      ctx.save();
      ctx.translate(W / 2, 560); ctx.rotate(-0.035);
      ctx.shadowColor = 'rgba(107,70,38,.28)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18;
      ctx.fillStyle = '#fffdf8'; rrect(ctx, -380, -420, 760, 900, 10); ctx.fill();
      ctx.shadowColor = 'transparent';
      var px = -340, py = -380, pw = 680, ph = 680;
      var pg = ctx.createLinearGradient(px, py, px + pw * 0.4, py + ph);
      pg.addColorStop(0, photo.bg[0]); pg.addColorStop(1, photo.bg[1]);
      ctx.fillStyle = pg; ctx.fillRect(px, py, pw, ph);
      ctx.save(); ctx.beginPath(); ctx.rect(px, py, pw, ph); ctx.clip();
      return Promise.all(photo.layers.map(function (l) { return imgCache[l.src]; })).then(function (ims) {
        ims.forEach(function (im, k) {
          if (!im) return;
          var l = photo.layers[k], w = l.w * pw, h = w * (im.naturalHeight / im.naturalWidth || 0.7);
          var x = px + l.x * pw - w / 2, yb = py + l.y * ph;
          ctx.drawImage(im, x, yb - h, w, h);
        });
        var hatL = photo.layers.filter(function (l) { return l.hat; })[0];
        return imgCache['assets/hat.webp'].then(function (hat) {
          if (hatL && hat) {
            // 小帽落点 = 猫图里头顶的位置（占猫图宽 / 高的百分比），帽宽约为猫图宽的 26%
            var catIm = ims[photo.layers.indexOf(hatL)];
            var w = hatL.w * pw, catH = w * (catIm ? catIm.naturalHeight / catIm.naturalWidth : 0.74);
            var x = px + hatL.x * pw - w / 2, top = py + hatL.y * ph - catH;
            var hw = w * 0.26, hh = hw * (hat.naturalHeight / hat.naturalWidth || 1.08);
            ctx.save(); ctx.translate(x + w * hatL.hat[0] / 100, top + catH * hatL.hat[1] / 100); ctx.rotate(-0.2);
            ctx.drawImage(hat, -hw / 2, -hh * 0.8, hw, hh); ctx.restore();
          }
          ctx.restore();
          // 照片下的手写标题
          ctx.fillStyle = '#3d2b1f'; ctx.textAlign = 'center';
          ctx.font = '600 50px ' + serif; ctx.fillText(photo.title, 0, 370);
          ctx.font = '34px ' + serif; ctx.fillStyle = '#8a7260'; ctx.fillText(photo.caption, 0, 430);
          ctx.restore();

          // 胶带
          ctx.save(); ctx.translate(W / 2, 140); ctx.rotate(0.05);
          ctx.fillStyle = 'rgba(240,160,170,.55)'; ctx.fillRect(-110, -26, 220, 52); ctx.restore();

          // 悄悄话
          ctx.textAlign = 'left'; ctx.fillStyle = '#3d2b1f'; ctx.font = '38px ' + serif;
          var lines = wrap(ctx, '「' + quote + '」', W - 220).slice(0, 3);
          lines.forEach(function (ln, i) { ctx.fillText(ln, 110, 1130 + i * 56); });
          ctx.textAlign = 'right'; ctx.font = '32px ' + serif; ctx.fillStyle = '#8a7260';
          ctx.fillText('—— ' + s.name + ' · 第 ' + store.day() + ' 天 · 亲密度 Lv.' + s.bond.lv, W - 110, 1130 + lines.length * 56 + 14);

          // 底部：品牌 + 完整存档码（换机时照着输入即可恢复）
          ctx.textAlign = 'left'; ctx.font = '700 30px ' + sans; ctx.fillStyle = '#e0704e';
          ctx.fillText('Cat With You 咪伴', 96, H - 140);
          ctx.font = '24px ' + sans; ctx.fillStyle = '#a58a74';
          ctx.fillText('小红书小工具 · 掌中微缩猫咪小屋', 96, H - 104);
          var code = saveCode();
          ctx.textAlign = 'center'; ctx.font = '21px ui-monospace, Menlo, monospace'; ctx.fillStyle = '#a58a74';
          ctx.fillText('存档码 ' + code, W / 2, H - 60);
          return { url: c.toDataURL('image/png'), code: code };
        });
      });
    });
  }

  var lastCard = null;
  function showPostcard(photo, quote) {
    $('postcard-img').removeAttribute('src');
    $('postcard').hidden = false;
    $('pc-tip').textContent = '正在生成明信片…';
    makePostcard(photo, quote).then(function (r) {
      lastCard = { url: r.url, photo: photo, quote: quote };
      $('postcard-img').src = r.url;
      $('pc-code').textContent = r.code;
      $('pc-tip').textContent = '长按图片即可保存到相册';
      audio.play('sparkle');
    }, function () { $('pc-tip').textContent = '生成失败了，再试一次吧'; });
  }

  function share() {
    if (!lastCard) return;
    var api = window.xhs && window.xhs.miniTool;
    if (api && typeof api.postNote === 'function') {
      // 小工具分享笔记接口（参数以官方文档为准，待真机确认）
      try {
        var r = api.postNote({ title: '我家' + S().name + '的成长抓拍', content: lastCard.quote, images: [lastCard.url] });
        if (r && r.catch) r.catch(function () { CWY.toast('没能打开发笔记，先长按图片保存吧'); });
      } catch (e) { CWY.toast('没能打开发笔记，先长按图片保存吧'); }
    } else {
      CWY.toast('在小红书里打开才能直接发笔记；现在可以长按图片保存');
    }
  }

  function latestQuote() {
    var s = S(), list = store.WHISPERS.filter(function (w) { return w.lv <= s.bond.lv; }).slice(0, Math.max(1, s.whispersRead));
    return list[list.length - 1].text;
  }

  // ---------- 事件 ----------
  $('tab-wall').addEventListener('click', openWall);
  $('wall-close').addEventListener('click', function () { $('wall').hidden = true; });
  $('photo-grid').addEventListener('click', function (e) {
    var b = e.target.closest('[data-photo]');
    if (!b) return;
    var p = PHOTOS.filter(function (x) { return x.id === b.getAttribute('data-photo'); })[0];
    showPostcard(p, latestQuote());
  });
  $('letter-list').addEventListener('click', function (e) {
    var b = e.target.closest('[data-letter]');
    if (!b) return;
    var v = b.getAttribute('data-letter');
    if (v === 'next') { readNext(); renderWall(); } else openLetter(+v);
  });
  $('reply-opts').addEventListener('click', function (e) {
    var b = e.target.closest('[data-reply]');
    if (b) reply(+b.getAttribute('data-reply'));
  });
  $('reader-close').addEventListener('click', function (e) { e.stopPropagation(); $('reader').hidden = true; });
  $('reader-card').addEventListener('click', function (e) {
    e.stopPropagation();
    var s = S(), list = store.WHISPERS.filter(function (w) { return w.lv <= s.bond.lv; });
    var ids = Object.keys(s.photos), p = PHOTOS.filter(function (x) { return x.id === ids[ids.length - 1]; })[0] || PHOTOS[0];
    $('reader').hidden = true;
    showPostcard(p, list[curLetter].text);
  });
  $('pc-close').addEventListener('click', function (e) { e.stopPropagation(); $('postcard').hidden = true; });
  $('pc-share').addEventListener('click', function (e) { e.stopPropagation(); share(); });
  $('restore-btn').addEventListener('click', function () {
    var ok = restore($('restore-code').value);
    if (ok) { CWY.game.render(); renderWall(); CWY.toast('存档恢复成功，欢迎回来'); audio.play('levelup'); }
    else CWY.toast('存档码好像不对，检查一下有没有抄错');
  });
  $('tab-checkin').addEventListener('click', function () {
    var s = S();
    $('modal-kicker').textContent = '每日打卡';
    $('modal-title').textContent = '已连续陪伴 ' + s.streak + ' 天';
    $('modal-text').textContent = s.streak >= 7 ? '一整周都在，芝麻已经把你当成家人了。'
      : '再连续 ' + (7 - s.streak) + ' 天，芝麻会给你准备一个惊喜。';
    $('modal-img').src = 'assets/collar.webp';
    $('modal').hidden = false;
    audio.play('tap');
  });

  // 初始静默解锁（老存档）+ 定时检测新抓拍
  check(true);
  setInterval(function () { check(false); }, 1500);

  CWY.photos = { readNext: readNext, open: openWall, saveCode: saveCode, restore: restore, makePostcard: makePostcard, PHOTOS: PHOTOS };
})();
