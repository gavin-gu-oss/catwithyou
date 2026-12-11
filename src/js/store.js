/*
 * 养成数据与本地存档
 * - 所有数值都随真实时间流逝（离线回来会补算，最多 48 小时）
 * - 存在 localStorage，读写都做 try/catch（小工具容器里存储可能不可用）
 */
(function () {
  'use strict';
  var CWY = window.CWY = window.CWY || {};
  var KEY = 'cwy.save.v1';
  var HOUR = 3600 * 1000;

  // 每小时自然下降
  var DECAY = { hunger: 5, thirst: 6, clean: 2.5, mood: 3 };
  // 每个动作每天最多给几次亲密度，防刷
  var DAILY_CAP = { pet: 6, toy: 4, box: 3, water: 3, food: 3, freeze: 3, brush: 2, grass: 2, letter: 3 };

  // 等级解锁（第二阶段先做文案 + 小帽；铃铛/家具后续接素材）
  var UNLOCKS = {
    2: { title: '新的悄悄话', text: '芝麻开始给你写悄悄话了，留意墙上的「新来信」。', img: 'assets/letter.webp' },
    3: { title: '会主动撒娇', text: '摸摸芝麻时，它会踩奶，还会翻身露出肚皮。', img: 'assets/cat-belly.webp' },
    4: { title: '项圈换款', text: '点地上的项圈，可以给芝麻换红色皮项圈或蓝色小花领巾。', img: 'assets/collar-2.webp' },
    5: { title: '芝麻的秘密基地', text: '纸箱成了芝麻最爱的地方，轻点纸箱看看它藏了什么。', img: 'assets/box-cat-2.webp' }
  };

  var WHISPERS = [
    { lv: 1, text: '今天窗外有只鸟，我盯了它一下午。你回来的时候，我假装没在等你。' },
    { lv: 2, text: '你梳毛的时候手好轻，我差点睡着。明天也要梳哦。' },
    { lv: 2, text: '那盆猫草是我的！你只能看，不能吃。' },
    { lv: 3, text: '其实我记得你第一天来的样子，你蹲下来，比我还紧张。' },
    { lv: 4, text: '下雨天最适合一起发呆。你在，我就不怕打雷。' },
    { lv: 5, text: '纸箱里藏了一个秘密，等你亲密度再高一点就告诉你。' }
  ];

  function today(t) {
    var d = new Date(t || Date.now());
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }

  function fresh() {
    var now = Date.now();
    return {
      v: 1,
      name: '芝麻',
      adoptedAt: now,
      lastTick: now,
      weight: 1.2,
      needs: { hunger: 62, thirst: 48, clean: 55, mood: 70 },
      bond: { lv: 1, xp: 0 },
      bowl: { food: 0.25, type: 'kibble' },
      water: 0.3,
      grass: { stage: 1, progress: 0, wateredOn: '' },
      fur: 0,           // 毛球克数
      hat: false,
      worn: false,
      collar: 0,        // 项圈款式（Lv.4 解锁换款）
      treasureOn: '',   // Lv.5 纸箱宝贝当天看过没有
      caps: { day: today(), used: {} },
      checkinOn: '',
      streak: 0,
      whispersRead: 0,
      muted: false,
      stats: { feeds: 0, brushes: 0, pets: 0, grassCuts: 0 },
      photos: {},        // 解锁的成长抓拍 id -> 时间
      replies: {}        // 悄悄话回话 序号 -> 选项
    };
  }

  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }

  var store = {
    s: null,
    UNLOCKS: UNLOCKS,
    WHISPERS: WHISPERS,
    today: today,

    load: function () {
      var raw = null;
      try { raw = window.localStorage.getItem(KEY); } catch (e) { /* 存储不可用：本次会话内存运行 */ }
      var s = null;
      if (raw) { try { s = JSON.parse(raw); } catch (e) { s = null; } }
      var base = fresh();
      if (!s || s.v !== 1) s = base;
      // 补齐新字段（老存档向前兼容）
      for (var k in base) if (!(k in s)) s[k] = base[k];
      this.s = s;
      var away = Date.now() - s.lastTick;
      this.tick(Math.min(away, 48 * HOUR) / HOUR);
      s.lastTick = Date.now();
      return away;
    },

    save: function () {
      this.s.lastTick = Date.now();
      try { window.localStorage.setItem(KEY, JSON.stringify(this.s)); } catch (e) { /* ignore */ }
    },

    reset: function () {
      try { window.localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
      this.s = fresh();
    },

    day: function () { return Math.floor((Date.now() - this.s.adoptedAt) / (24 * HOUR)) + 1; },
    xpNeed: function (lv) { return 30 + (lv - 1) * 20; },

    // 时间流逝：h 为小时数
    tick: function (h) {
      if (h <= 0) return;
      var s = this.s, n = s.needs;
      // 猫会自己吃盆里的粮、喝饮水机里的水
      if (s.bowl.food > 0 && n.hunger < 96) {
        var eat = Math.min(h * 25, 100 - n.hunger, s.bowl.food * 60);
        n.hunger += eat; s.bowl.food = Math.max(0, s.bowl.food - eat / 60);
        s.weight = Math.min(5.5, s.weight + eat * 0.0004);
      }
      if (s.water > 0 && n.thirst < 96) {
        var drink = Math.min(h * 30, 100 - n.thirst, s.water * 70);
        n.thirst += drink; s.water = Math.max(0, s.water - drink / 70);
      }
      s.water = Math.max(0, s.water - h * 0.02);
      n.hunger -= DECAY.hunger * h;
      n.thirst -= DECAY.thirst * h;
      n.clean -= DECAY.clean * h;
      // 其他需求越低，心情掉得越快
      var low = (n.hunger < 30) + (n.thirst < 30) + (n.clean < 30);
      n.mood -= DECAY.mood * (1 + low * 0.6) * h;
      for (var k in n) n[k] = clamp(n[k], 0, 100);
    },

    need: function (k, d) {
      var n = this.s.needs;
      var before = n[k];
      n[k] = clamp(n[k] + d, 0, 100);
      return n[k] - before;
    },

    // 动作当天还能不能拿亲密度
    capLeft: function (key) {
      var c = this.s.caps;
      if (c.day !== today()) { c.day = today(); c.used = {}; }
      return (DAILY_CAP[key] || 99) - (c.used[key] || 0);
    },
    useCap: function (key) { this.s.caps.used[key] = (this.s.caps.used[key] || 0) + 1; },

    // 加亲密度；返回升到的新等级列表
    addXP: function (n) {
      var b = this.s.bond, ups = [];
      b.xp += n;
      while (b.xp >= this.xpNeed(b.lv)) { b.xp -= this.xpNeed(b.lv); b.lv += 1; ups.push(b.lv); }
      return ups;
    },

    unreadWhisper: function () {
      var lv = this.s.bond.lv, list = WHISPERS.filter(function (w) { return w.lv <= lv; });
      return this.s.whispersRead < list.length ? list[this.s.whispersRead] : null;
    }
  };

  CWY.store = store;
})();
