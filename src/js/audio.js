/*
 * 合成音效（WebAudio 现场合成，不占包体、不需要网络）
 * 第一次用户点击后才创建 AudioContext（iOS 要求）
 */
(function () {
  'use strict';
  var CWY = window.CWY = window.CWY || {};
  var ctx = null, master = null, purrNode = null, noiseBuf = null;

  function ensure() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return ctx; }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { ctx = new AC(); } catch (e) { return null; }
    master = ctx.createGain(); master.gain.value = 0.55; master.connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    var d = noiseBuf.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return ctx;
  }

  function muted() { return CWY.store && CWY.store.s && CWY.store.s.muted; }

  function tone(freq, t0, dur, type, vol, freqEnd) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, t0);
    if (freqEnd) o.frequency.exponentialRampToValueAtTime(freqEnd, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol || 0.2, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(master);
    o.start(t0); o.stop(t0 + dur + 0.02);
  }

  function noise(t0, dur, vol, freq, q) {
    var src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    src.buffer = noiseBuf;
    f.type = 'bandpass'; f.frequency.value = freq || 2000; f.Q.value = q || 1;
    g.gain.setValueAtTime(vol || 0.2, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f); f.connect(g); g.connect(master);
    src.start(t0, Math.random()); src.stop(t0 + dur + 0.02);
  }

  var sfx = {
    tap: function (t) { tone(880, t, 0.08, 'sine', 0.12, 660); },
    pop: function (t) { tone(520, t, 0.12, 'triangle', 0.18, 900); },
    // 倒粮：一串颗粒声
    pour: function (t) {
      for (var i = 0; i < 26; i++) noise(t + i * 0.035 + Math.random() * 0.02, 0.05, 0.25, 2500 + Math.random() * 2500, 6);
    },
    // 加水：几个上滑的气泡
    water: function (t) {
      for (var i = 0; i < 7; i++) tone(300 + Math.random() * 200, t + i * 0.07, 0.12, 'sine', 0.12, 900 + Math.random() * 500);
      noise(t, 0.6, 0.06, 900, 0.7);
    },
    snip: function (t) { noise(t, 0.05, 0.4, 5000, 4); noise(t + 0.12, 0.05, 0.4, 5200, 4); },
    sparkle: function (t) { [1318, 1568, 2093].forEach(function (f, i) { tone(f, t + i * 0.06, 0.25, 'sine', 0.08); }); },
    levelup: function (t) {
      [523, 659, 784, 1047, 1319].forEach(function (f, i) { tone(f, t + i * 0.09, 0.45, 'triangle', 0.14); });
      tone(1568, t + 0.5, 0.8, 'sine', 0.08);
    },
    meow: function (t) { tone(620, t, 0.35, 'sawtooth', 0.05, 820); tone(820, t + 0.18, 0.3, 'sine', 0.06, 560); }
  };

  CWY.audio = {
    unlock: function () { ensure(); },
    play: function (name) {
      if (muted() || !ensure() || !sfx[name]) return;
      sfx[name](ctx.currentTime + 0.01);
    },
    // 呼噜声：低频调制噪声，持续直到 stopPurr
    startPurr: function () {
      if (muted() || !ensure() || purrNode) return;
      var src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(),
          lfo = ctx.createOscillator(), lg = ctx.createGain();
      src.buffer = noiseBuf; src.loop = true;
      f.type = 'lowpass'; f.frequency.value = 180;
      g.gain.value = 0.0001;
      lfo.frequency.value = 24; lg.gain.value = 0.25;
      lfo.connect(lg); lg.connect(g.gain);
      src.connect(f); f.connect(g); g.connect(master);
      g.gain.setTargetAtTime(0.28, ctx.currentTime, 0.2);
      src.start(); lfo.start();
      purrNode = { src: src, g: g, lfo: lfo };
    },
    stopPurr: function () {
      if (!purrNode) return;
      var p = purrNode; purrNode = null;
      p.g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.15);
      setTimeout(function () { try { p.src.stop(); p.lfo.stop(); } catch (e) { /* ignore */ } }, 600);
    }
  };

  // 轻震动（Android 支持；iOS WebView 无效，静默忽略）
  CWY.buzz = function (ms) {
    if (muted()) return;
    try { if (navigator.vibrate) navigator.vibrate(ms || 12); } catch (e) { /* ignore */ }
  };
})();
