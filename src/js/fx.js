/*
 * 2D 特效层：爱心、飘字、颗粒、毛絮、星光
 * 粒子放在固定定位的 #fx 里，用 Web Animations 驱动，播完自动移除
 */
(function () {
  'use strict';
  var CWY = window.CWY = window.CWY || {};
  var layer = document.getElementById('fx');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function rnd(a, b) { return a + Math.random() * (b - a); }

  function center(el, dy) {
    var r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height * (dy == null ? 0.4 : dy) };
  }

  function spawn(html, cls, x, y, frames, opts) {
    var el = document.createElement('div');
    el.className = 'p ' + cls;
    el.innerHTML = html;
    el.style.left = x + 'px'; el.style.top = y + 'px';
    layer.appendChild(el);
    if (!el.animate) { setTimeout(function () { el.remove(); }, 900); return el; }
    var a = el.animate(frames, opts);
    a.onfinish = function () { el.remove(); };
    return el;
  }

  var fx = {
    at: center,

    hearts: function (pt, n) {
      n = reduce ? 1 : (n || 6);
      for (var i = 0; i < n; i++) {
        var dx = rnd(-46, 46), dy = rnd(-90, -150), s = rnd(0.7, 1.25);
        spawn('<img src="assets/heart.svg" alt="">', 'heart', pt.x, pt.y, [
          { transform: 'translate(-50%,-50%) scale(.2)', opacity: 0 },
          { transform: 'translate(calc(-50% + ' + dx * 0.4 + 'px), calc(-50% + ' + dy * 0.35 + 'px)) scale(' + s + ')', opacity: 1, offset: 0.3 },
          { transform: 'translate(calc(-50% + ' + dx + 'px), calc(-50% + ' + dy + 'px)) scale(' + s * 0.8 + ')', opacity: 0 }
        ], { duration: rnd(1000, 1500), delay: i * 70, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'backwards' });
      }
    },

    floatText: function (pt, text, color) {
      var el = spawn('', 'ftext', pt.x, pt.y, [
        { transform: 'translate(-50%,-30%) scale(.6)', opacity: 0 },
        { transform: 'translate(-50%,-90%) scale(1.08)', opacity: 1, offset: 0.25 },
        { transform: 'translate(-50%,-260%) scale(1)', opacity: 0 }
      ], { duration: 1500, easing: 'cubic-bezier(.2,.7,.3,1)' });
      el.textContent = text;
      if (color) el.style.color = color;
    },

    burst: function (pt, kind, n) {
      n = reduce ? Math.min(n || 10, 3) : (n || 10);
      for (var i = 0; i < n; i++) {
        var ang = rnd(-Math.PI * 0.95, -Math.PI * 0.05), sp = rnd(30, 80);
        var dx = Math.cos(ang) * sp, dy = Math.sin(ang) * sp;
        spawn('', kind, pt.x + rnd(-8, 8), pt.y + rnd(-4, 4), [
          { transform: 'translate(-50%,-50%) rotate(0deg)', opacity: 1 },
          { transform: 'translate(calc(-50% + ' + dx + 'px), calc(-50% + ' + dy + 'px)) rotate(' + rnd(-180, 180) + 'deg)', opacity: 1, offset: 0.45 },
          { transform: 'translate(calc(-50% + ' + dx * 1.3 + 'px), calc(-50% + ' + (dy + 70) + 'px)) rotate(' + rnd(-360, 360) + 'deg)', opacity: 0 }
        ], { duration: rnd(700, 1100), delay: i * 18, easing: 'cubic-bezier(.3,.6,.5,1)', fill: 'backwards' });
      }
    },

    // 梳毛飘落的细毛
    fur: function (pt) {
      var dx = rnd(-30, 30);
      spawn('', 'furp', pt.x, pt.y, [
        { transform: 'translate(-50%,-50%) rotate(0deg)', opacity: 0.95 },
        { transform: 'translate(calc(-50% + ' + dx + 'px), calc(-50% + ' + rnd(40, 80) + 'px)) rotate(' + rnd(-200, 200) + 'deg)', opacity: 0 }
      ], { duration: rnd(1200, 1800), easing: 'ease-in' });
    },

    sparkle: function (pt, n) {
      n = reduce ? 2 : (n || 8);
      for (var i = 0; i < n; i++) {
        var dx = rnd(-60, 60), dy = rnd(-60, 30);
        spawn('✦', 'spark', pt.x + dx, pt.y + dy, [
          { transform: 'translate(-50%,-50%) scale(0)', opacity: 0 },
          { transform: 'translate(-50%,-50%) scale(1.2)', opacity: 1, offset: 0.4 },
          { transform: 'translate(-50%,-70%) scale(0)', opacity: 0 }
        ], { duration: rnd(600, 1000), delay: i * 60, fill: 'backwards' });
      }
    },

    // 元素弹一下
    bounce: function (el) {
      if (!el) return;
      if (el.classList.contains('hot')) {
        el.classList.remove('ping'); void el.offsetWidth; el.classList.add('ping');
        clearTimeout(el._ping); el._ping = setTimeout(function () { el.classList.remove('ping'); }, 650);
        return;
      }
      if (!el.animate || reduce) return;
      el.animate([{ scale: '1' }, { scale: '1.12 .9' }, { scale: '.95 1.06' }, { scale: '1' }],
        { duration: 420, easing: 'ease-out' });
    }
  };

  CWY.fx = fx;
})();
