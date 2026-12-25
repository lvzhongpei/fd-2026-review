/* ==========================================================================
   FD事业T · 2026 年度数据回顾 —— 换一把尺子，量一遍 2026
   ========================================================================== */
(function () {
  'use strict';

  const $  = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  const fmt = n => Math.round(n).toLocaleString('en-US');

  /* ------------------------------------------------------------------
     29 个品类全家福（用于尾声滚动字幕）
     ------------------------------------------------------------------ */
  const ALL = [
    ['饼干', '252,652,000', '片'], ['冷冻蔬菜', '13,725,478', '斤'], ['泡菜', '7,174,628', '斤'],
    ['包装面', '3,310,996', '袋'], ['拉面', '3,200,220', '袋'], ['粉条', '5,823,960', '斤'],
    ['速冻点心类', '2,806,726', '斤'], ['鱼肉制品', '2,396,800', '斤'], ['鸡肉制品', '1,279,978', '斤'],
    ['鱼排', '1,037,240', '斤'], ['虾排', '1,035,600', '斤'], ['油', '799,600', '斤'], ['冷冻水果', '282,000', '斤'],
    ['食用油', '3,625,282', '升'], ['面粉', '3,745,770', '斤'], ['大米', '3,218,098', '斤'], ['盐', '245,938', '斤'],
    ['白糖', '227,731', '斤'], ['酱油', '226,084', '斤'], ['牛奶', '3,184,608', '斤'], ['鸡腿', '1,207,063', '只'],
    ['整鸡', '21,223', '只'], ['翅根', '496,560', '个'], ['翅中', '143,780', '个'], ['鸡蛋', '20,165,763', '枚'],
    ['猪肉', '7,635', '头'], ['牛肉', '233,072', '斤'], ['香蕉', '1,209,023', '个'], ['苹果', '981,489', '个']
  ];

  function tickerGroup(items) {
    return items.map(it =>
      '<span class="tick"><span class="tick__name">' + it[0] + '</span>' +
      '<span class="tick__num">' + it[1] + '</span><span class="tick__u">' + it[2] + '</span>' +
      '<span class="tick__st">✦</span></span>'
    ).join('');
  }
  (function buildTickers() {
    const tickA = $('#tickA'), tickB = $('#tickB');
    if (tickA) {
      tickA.innerHTML = tickerGroup(ALL.slice(0, 15));
      tickA.insertAdjacentHTML('beforeend', tickerGroup(ALL.slice(0, 15)));
    }
    if (tickB) {
      tickB.innerHTML = tickerGroup(ALL.slice(15));
      tickB.insertAdjacentHTML('beforeend', tickerGroup(ALL.slice(15)));
    }
  })();

  /* ------------------------------------------------------------------
     小票条形码（纯装饰）
     ------------------------------------------------------------------ */
  (function buildBarcode() {
    const svg = $('#barcode');
    if (!svg) return;
    let x = 2, out = '', i = 0;
    while (x < 238) {
      const w = 1 + ((i * 5) % 3);
      out += '<rect x="' + x + '" y="0" width="' + w + '" height="40" fill="#16130F"/>';
      x += w + 1 + (i % 3);
      i++;
    }
    svg.innerHTML = out;
  })();

  /* ------------------------------------------------------------------
     NUMBER COUNTERS
     ------------------------------------------------------------------ */
  function runCount(el) {
    if (el._counted) return;
    el._counted = true;
    const target = Number(el.getAttribute('data-count')) || 0;
    const dec = Number(el.getAttribute('data-dec')) || 0;
    const out = v => dec
      ? v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec })
      : Math.round(v).toLocaleString('en-US');
    if (reduce) { el.textContent = out(target); return; }
    const dur = target >= 1000000 ? 1900 : target >= 10000 ? 1500 : 1200;
    const t0 = performance.now();
    function step(now) {
      const t = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - t, 4);
      el.textContent = out(target * e);
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = out(target);
    }
    requestAnimationFrame(step);
  }

  /* ------------------------------------------------------------------
     REVEAL + COUNTERS
     ------------------------------------------------------------------ */
  if ('IntersectionObserver' in window) {
    const ioReveal = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          ioReveal.unobserve(en.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
    $$('[data-io]').forEach(el => ioReveal.observe(el));

    const ioCount = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          runCount(en.target);
          ioCount.unobserve(en.target);
        }
      });
    }, { threshold: 0.35, rootMargin: '0px 0px -4% 0px' });
    $$('[data-count]:not([data-late])').forEach(el => ioCount.observe(el));
  } else {
    $$('[data-io]').forEach(el => el.classList.add('in'));
    $$('[data-count]').forEach(runCount);
  }

  /* ------------------------------------------------------------------
     NUMBER FITTER — 防止窄屏或回退字体导致巨型数字溢出
     ------------------------------------------------------------------ */
  function fitNumbers() {
    $$('.num').forEach(el => {
      el.style.fontSize = '';
      const parent = el.parentElement;
      if (!parent) return;
      const avail = parent.clientWidth;
      if (!avail) return;
      // 若数字后面紧跟单位（直接兄弟节点），把单位一起算进宽度，避免单位被挤到下一行
      let unit = null;
      for (let i = 0; i < parent.children.length; i++) {
        const ch = parent.children[i];
        if (ch !== el && (ch.classList.contains('unit') || ch.classList.contains('punch__unit'))) { unit = ch; break; }
      }
      let fs = parseFloat(getComputedStyle(el).fontSize);
      const gap = parseFloat(getComputedStyle(parent).columnGap) || 0;
      const unitExtra = unit
        ? gap + (parseFloat(getComputedStyle(unit).marginLeft) || 0) + unit.getBoundingClientRect().width
        : 0;
      for (let pass = 0; pass < 5; pass++) {
        const availNow = parent.clientWidth;
        const nr = el.getBoundingClientRect();
        const groupW = nr.width + unitExtra;
        if (!fs || !nr.width || groupW <= availNow + 0.5) break;
        fs = fs * (Math.max(40, availNow - unitExtra) / nr.width) * 0.985;
        el.style.fontSize = fs.toFixed(2) + 'px';
      }
    });
  }

  /* ------------------------------------------------------------------
     尺二 · 节拍 — 停留即增长
     ------------------------------------------------------------------ */
  const beat = (function () {
    const sec = $('#beat');
    if (!sec) return null;
    const secsEl = $('#beatSecs');
    const rows = $$('.beat__row', sec).map(row => {
      if (row.dataset.kind === 'live') {
        return { kind: 'live', rate: parseFloat(row.dataset.rate), el: $('.beat__live', row), last: -1 };
      }
      return {
        kind: 'pulse',
        period: parseFloat(row.dataset.period),
        wait: $('.beat__wait b', row),
        meter: $('.beat__meter i', row),
        lastW: -1
      };
    });

    if (reduce) {
      if (secsEl) secsEl.textContent = '1';
      rows.forEach(r => {
        if (r.kind === 'live') r.el.textContent = fmt(1 * r.rate);
        else if (r.wait) r.wait.textContent = r.period.toFixed(1);
      });
      return { start() {}, stop() {} };
    }

    let acc = 0, resumeAt = 0, running = false, raf = 0, lastSecs = -1;

    function frame(now) {
      if (!running) return;
      raf = requestAnimationFrame(frame);
      const t = acc + (now - resumeAt) / 1000;
      const s = Math.floor(t);
      if (s !== lastSecs) {
        lastSecs = s;
        if (secsEl) secsEl.textContent = s;
      }
      for (let i = 0; i < rows.length; i++) {
        const r = rows[i];
        if (r.kind === 'live') {
          const v = Math.floor(t * r.rate);
          if (v !== r.last) {
            r.last = v;
            r.el.textContent = fmt(v);
          }
        } else {
          const cyc = t % r.period;
          const w = Math.round((r.period - cyc) * 10) / 10;
          if (w !== r.lastW) {
            r.lastW = w;
            if (r.wait) r.wait.textContent = w.toFixed(1);
          }
          if (r.meter) r.meter.style.width = ((cyc / r.period) * 100).toFixed(1) + '%';
        }
      }
    }

    function start() {
      if (running) return;
      running = true;
      resumeAt = performance.now();
      raf = requestAnimationFrame(frame);
    }
    function stop() {
      if (!running) return;
      acc += (performance.now() - resumeAt) / 1000;
      running = false;
      cancelAnimationFrame(raf);
    }

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(en => { if (en.isIntersecting) start(); else stop(); });
      }, { threshold: 0.22 });
      io.observe(sec);
    } else {
      start();
    }
    return { start, stop };
  })();

  /* ------------------------------------------------------------------
     PINS — 高度 / 液位 / 时间
     ------------------------------------------------------------------ */
  const heightPin = $('#height');
  const hsCards = heightPin ? $$('.hs', heightPin) : [];
  const hsIndex = $$('#heightIndex li');
  let hsLast = -1;

  function updateHeight(p) {
    if (!hsCards.length) return;
    const idx = Math.min(hsCards.length - 1, Math.floor(p * hsCards.length * 0.9995));
    if (idx === hsLast) return;
    hsLast = idx;
    hsCards.forEach((c, i) => c.classList.toggle('is-on', i === idx));
    hsIndex.forEach((li, i) => li.classList.toggle('on', i === idx));
    const late = $('[data-late]', hsCards[idx]);
    if (late) runCount(late);
  }

  const timeSec = $('#time');
  const timeYearsEl = $('#timeYears');
  const timeNote = $('#timeNote');
  const timeMarks = timeSec ? $$('.time__marks li', timeSec) : [];
  const YEAR_TOTAL = 55249;
  let lastYears = -1;

  function updateTime(p) {
    if (!timeSec) return;
    const years = p > 0.994 ? 0 : Math.round(YEAR_TOTAL * (1 - p));
    if (years !== lastYears) {
      lastYears = years;
      if (timeYearsEl) timeYearsEl.textContent = years.toLocaleString('en-US');
      if (timeNote) {
        timeNote.textContent = years === 0
          ? '到今天，刚好吃完最后一枚。'
          : (years < 7000
            ? '只剩不到 7,000 年了——那时河姆渡人刚开始种水稻。'
            : (years < 30000
              ? '已经吃过山顶洞人那一段，还没轮到河姆渡。'
              : '起点是 5 万多年前的旧石器时代，离山顶洞人还差着 2 万多年。'));
      }
    }
    for (let i = 0; i < timeMarks.length; i++) {
      const y = parseFloat(timeMarks[i].style.getPropertyValue('--y')) / 100;
      timeMarks[i].classList.toggle('on', p >= y - 0.004);
    }
  }

  /* ------------------------------------------------------------------
     SCROLL LOOP — pins / cover parallax / progress
     ------------------------------------------------------------------ */
  const progressEl = $('#progress');
  const cover = $('.cover');
  const pins = $$('[data-pin]').map(el => ({ el: el, type: el.dataset.pin }));
  let rafId = 0;

  function tick() {
    rafId = 0;
    const vh = window.innerHeight;

    if (cover) {
      const r = cover.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh) {
        const p = clamp((vh - r.top) / (vh + r.height), 0, 1);
        cover.style.setProperty('--p', p.toFixed(4));
      }
    }

    for (let i = 0; i < pins.length; i++) {
      const pin = pins[i];
      const r = pin.el.getBoundingClientRect();
      if (r.bottom < -vh * 0.4 || r.top > vh * 1.4) continue;
      const total = pin.el.offsetHeight - vh;
      const p = total > 0 ? clamp(-r.top / total, 0, 1) : 0;
      pin.el.style.setProperty('--p', p.toFixed(4));
      if (pin.type === 'height') updateHeight(p);
      else if (pin.type === 'time') updateTime(p);
    }

    const max = root.scrollHeight - vh;
    if (progressEl) {
      progressEl.style.transform = 'scaleX(' + (max > 0 ? clamp(window.scrollY / max, 0, 1) : 0).toFixed(4) + ')';
    }
  }

  function requestTick() {
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------
     INIT
     ------------------------------------------------------------------ */
  let resizeId = 0;
  function onResize() {
    if (resizeId) cancelAnimationFrame(resizeId);
    resizeId = requestAnimationFrame(() => {
      resizeId = 0;
      fitNumbers();
      requestTick();
    });
  }

  function init() {
    fitNumbers();
    requestTick();
    window.addEventListener('scroll', requestTick, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener('load', () => { fitNumbers(); requestTick(); });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => { fitNumbers(); requestTick(); });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
