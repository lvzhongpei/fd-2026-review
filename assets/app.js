/* ==========================================================================
   FD事T · 2026 年度数据回顾 — interactions
   ========================================================================== */
(function () {
  'use strict';

  const $  = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const fmt = n => Math.round(n).toLocaleString('en-US');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;

  /* ------------------------------------------------------------------
     DATA — from 年度数据_精简.xlsx (values kept as displayed in the sheet)
     ------------------------------------------------------------------ */
  // 出口 · 其余 12 个品类（按年度数量降序，与表格一致）
  const DECK = [
    { name: '冷冻蔬菜', val: 13725478, unit: '斤', orig: '6,862,739 千克', note: '土豆、白菜、西葫芦', fact: '够 12,535 个三口之家吃一年' },
    { name: '泡菜',     val: 7174628,  unit: '斤', orig: '3,587,314 千克', note: '', fact: '按 100 斤一缸，能腌 71,746 缸' },
    { name: '包装面',   val: 3310996,  unit: '袋', orig: '', note: '意大利面、乌冬面', fact: '一天一袋，能吃 9,071 年' },
    { name: '拉面',     val: 3200220,  unit: '袋', orig: '', note: '', fact: '一天一袋，能吃 8,768 年' },
    { name: '粉条',     val: 5823960,  unit: '斤', orig: '2,911,980 千克', note: '', fact: '按一顿二两，够 29,119,800 顿' },
    { name: '速冻点心', val: 2806726,  unit: '斤', orig: '1,403,363 千克', note: '土豆饼、薯饼、面饼', fact: '一斤装一袋，正好 2,806,726 袋' },
    { name: '鱼肉制品', val: 2396800,  unit: '斤', orig: '1,198,400 千克', note: '鱼豆腐、虾串', fact: '按一包 250 克，是 4,793,600 包' },
    { name: '鸡肉制品', val: 1279978,  unit: '斤', orig: '639,989 千克', note: '唐扬鸡块、唐扬串', fact: '按一袋 500 克，是 1,279,978 袋' },
    { name: '鱼排',     val: 1037240,  unit: '斤', orig: '518,620 千克', note: '鳕鱼排', fact: '按一片 100 克，是 5,186,200 片' },
    { name: '虾排',     val: 1035600,  unit: '斤', orig: '517,800 千克', note: '', fact: '按一片 100 克，是 5,178,000 片' },
    { name: '油',       val: 799600,   unit: '斤', orig: '399,800 千克', note: '出口用油，以千克计', fact: '每人每天 30 克，够 36,511 人吃一年' },
    { name: '冷冻水果', val: 282000,   unit: '斤', orig: '141,000 千克', note: '冷冻莓类', fact: '按一包 250 克，是 564,000 包' }
  ];
  const TONES = ['tomato', 'yolk', 'ink', 'cream'];

  // 全家福 · 29 个品类（出口 13 + 非出口 16）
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

  /* ------------------------------------------------------------------
     RENDER · deck cards
     ------------------------------------------------------------------ */
  const deck = $('#deck');
  const deckTrack = $('#deckTrack');
  const deckNow = $('#deckNow');

  if (deckTrack) {
    let html = '';
    DECK.forEach((d, i) => {
      const tone = TONES[i % TONES.length];
      const no = String(i + 1).padStart(2, '0');
      html +=
        '<article class="card card--' + tone + '">' +
          '<div class="card__top"><span class="card__no">' + no + '</span><span class="card__tag">出口</span></div>' +
          '<div class="card__body">' +
            '<h3 class="card__name">' + d.name + '</h3>' +
            '<div class="card__figure"><span class="num" data-count="' + d.val + '">' + fmt(d.val) + '</span><span class="card__unit">' + d.unit + '</span></div>' +
            (d.orig ? '<p class="card__orig">＝ ' + d.orig + '</p>' : '') +
          '</div>' +
          '<div class="card__foot">' +
            (d.note ? '<p class="card__note">' + d.note + '</p>' : '') +
            '<p class="card__fact">' + d.fact + '</p>' +
          '</div>' +
        '</article>';
    });
    deckTrack.innerHTML = html;
  }

  /* ------------------------------------------------------------------
     RENDER · ticker rows + marquee duplication
     ------------------------------------------------------------------ */
  function tickerGroup(items) {
    return items.map(it =>
      '<span class="tick"><span class="tick__name">' + it[0] + '</span>' +
      '<span class="tick__num">' + it[1] + '</span><span class="tick__u">' + it[2] + '</span>' +
      '<span class="tick__st">✦</span></span>'
    ).join('');
  }
  const tickA = $('#tickA'), tickB = $('#tickB');
  if (tickA) {
    tickA.innerHTML = tickerGroup(ALL.slice(0, 15));
    tickA.insertAdjacentHTML('beforeend', tickerGroup(ALL.slice(0, 15)));
  }
  if (tickB) {
    tickB.innerHTML = tickerGroup(ALL.slice(15));
    tickB.insertAdjacentHTML('beforeend', tickerGroup(ALL.slice(15)));
  }
  $$('.band__track').forEach(track => {
    const g = track.firstElementChild;
    if (!g) return;
    const c = g.cloneNode(true);
    c.setAttribute('aria-hidden', 'true');
    track.appendChild(c);
  });

  /* ------------------------------------------------------------------
     NOODLE LINES — flowing wavy strokes behind the noodles section
     ------------------------------------------------------------------ */
  (function buildNoodles() {
    const svg = $('#noodleLines');
    if (!svg) return;
    const W = 1440, H = 900, N = 10;
    let out = '';
    for (let i = 0; i < N; i++) {
      const yBase = 80 + i * 86;
      const amp = 24 + (i % 3) * 16;
      const wl = 380 + (i % 4) * 120;
      const ph = i * 1.37;
      let d = '';
      for (let x = -48; x <= W + 48; x += 24) {
        const y = yBase + Math.sin((x / wl) * Math.PI * 2 + ph) * amp + Math.sin((x / 170) * Math.PI * 2 + i) * 5;
        d += (x === -48 ? 'M' : 'L') + x + ',' + y.toFixed(1);
      }
      const len = 720 + ((i * 263) % 1100);
      const dur = 34 + (i % 5) * 9;
      const sw = 2.4 + (i % 3) * 1.1;
      const op = 0.12 + (i % 3) * 0.045;
      out += '<path d="' + d + '" pathLength="3000" stroke-width="' + sw + '" stroke-opacity="' + op +
             '" stroke-dasharray="' + len + ' ' + (3000 - len) + '" style="animation:noodleflow ' + dur + 's linear infinite"/>';
    }
    svg.innerHTML = out;
  })();

  /* ------------------------------------------------------------------
     REVEAL + COUNTERS
     ------------------------------------------------------------------ */
  function runCount(el) {
    if (el._counted) return;
    el._counted = true;
    const target = Number(el.getAttribute('data-count')) || 0;
    if (reduce) { el.textContent = fmt(target); return; }
    const dur = target >= 1000000 ? 1900 : target >= 10000 ? 1500 : 1100;
    const t0 = performance.now();
    function step(now) {
      const t = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - t, 4);
      el.textContent = fmt(target * e);
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = fmt(target);
    }
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    const ioReveal = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          ioReveal.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    $$('[data-io]').forEach(el => ioReveal.observe(el));

    const ioCount = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          runCount(en.target);
          ioCount.unobserve(en.target);
        }
      });
    }, { threshold: 0.4, rootMargin: '0px 0px -4% 0px' });
    $$('[data-count]').forEach(el => ioCount.observe(el));
  } else {
    $$('[data-io]').forEach(el => el.classList.add('in'));
    $$('[data-count]').forEach(runCount);
  }

  /* ------------------------------------------------------------------
     NUMBER FITTER — protects gigantic numerals on narrow / fallback fonts
     ------------------------------------------------------------------ */
  function fitNumbers() {
    $$('.num').forEach(el => {
      el.style.fontSize = '';
      const parent = el.parentElement;
      if (!parent) return;
      let avail = parent.clientWidth;
      if (el.closest('.fruit-ball')) avail = avail * 0.8;
      if (!avail) return;
      const w = el.getBoundingClientRect().width;
      if (w > avail + 0.5) {
        const fs = parseFloat(getComputedStyle(el).fontSize);
        if (fs) el.style.fontSize = (fs * (avail / w) * 0.985).toFixed(2) + 'px';
      }
    });
  }

  /* ------------------------------------------------------------------
     EGGS — canvas dot field (each dot ≈ 10,000 eggs, 2,017 dots)
     ------------------------------------------------------------------ */
  const eggs = (function () {
    const wrap = $('#eggs');
    const cv = $('#eggCanvas');
    if (!wrap || !cv) return null;
    const ctx = cv.getContext('2d');
    const TOTAL = 2017;
    let W = 0, H = 0, dots = [], lastU = -1, curU = 0;

    function build() {
      const r = cv.getBoundingClientRect();
      if (r.width < 10 || r.height < 10) return;
      W = r.width; H = r.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cols = Math.max(10, Math.round(Math.sqrt(TOTAL * W / H)));
      const rows = Math.ceil(TOTAL / cols);
      const cw = W / cols, ch = H / rows;
      const base = Math.max(1.15, Math.min(cw, ch) * 0.3);
      dots = new Array(TOTAL);
      for (let i = 0; i < TOTAL; i++) {
        const c = i % cols, rw = (i / cols) | 0;
        const jx = (Math.random() - 0.5) * cw * 0.14;
        const jy = (Math.random() - 0.5) * ch * 0.14;
        dots[i] = {
          x: (c + 0.5) * cw + jx,
          y: (rw + 0.5) * ch + jy,
          r: base * (0.72 + Math.random() * 0.5),
          t: (c / Math.max(1, cols - 1)) * 0.55 + (rw / Math.max(1, rows - 1)) * 0.45,
          yk: i % 13 === 4
        };
      }
      lastU = -1;
      draw(curU);
    }

    function draw(u) {
      if (!W) return;
      if (Math.abs(u - lastU) < 0.0008) return;
      lastU = u;
      ctx.clearRect(0, 0, W, H);
      const span = 0.2;
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const a = clamp((u * (1 + span) - d.t * span) / 0.14, 0, 1);
        if (a <= 0.001) continue;
        ctx.globalAlpha = a * (d.yk ? 0.96 : 0.92);
        ctx.fillStyle = d.yk ? '#F5B82E' : '#FFF9EC';
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r * a, 0, 6.2831853);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    return {
      build: build,
      set: function (u) { curU = u; draw(u); }
    };
  })();

  /* ------------------------------------------------------------------
     DECK — pinned horizontal scroll (desktop only)
     ------------------------------------------------------------------ */
  const mqDeck = window.matchMedia('(min-width: 1000px)');
  let deckOverflow = 0;
  let deckIdx = 0;

  function layoutDeck() {
    if (!deck || !deckTrack) return;
    const on = mqDeck.matches && !reduce && deckTrack.children.length > 0;
    deck.classList.toggle('deck--pinned', on);
    deck.style.height = '';
    deckTrack.style.transform = '';
    deckOverflow = 0;
    if (!on) return;
    const overflow = Math.ceil(deckTrack.scrollWidth - window.innerWidth);
    if (overflow <= 60) { deck.classList.remove('deck--pinned'); return; }
    deckOverflow = overflow;
    deck.style.height = (window.innerHeight + overflow) + 'px';
    updateDeck();
  }

  function updateDeck() {
    if (!deck || !deck.classList.contains('deck--pinned')) return;
    const r = deck.getBoundingClientRect();
    const total = deck.offsetHeight - window.innerHeight;
    if (total <= 0) return;
    const p = clamp(-r.top / total, 0, 1);
    deckTrack.style.transform = 'translate3d(' + (-p * deckOverflow).toFixed(2) + 'px,0,0)';
    const idx = Math.min(DECK.length, Math.floor(p * DECK.length) + 1);
    if (idx !== deckIdx && deckNow) {
      deckIdx = idx;
      deckNow.textContent = String(idx).padStart(2, '0');
    }
  }

  /* ------------------------------------------------------------------
     MAIN LOOP — scenes, deck, progress
     ------------------------------------------------------------------ */
  const progressEl = $('#progress');
  const scenes = [];
  const cover = $('.cover');
  if (cover) scenes.push({ el: cover, type: 'scene' });
  if (eggs) scenes.push({ el: $('#eggs'), type: 'eggs' });
  $$('.chapter__watermark').forEach(w => scenes.push({ el: w, type: 'scene' }));

  let rafId = 0;
  function tick() {
    rafId = 0;
    const vh = window.innerHeight;

    for (let i = 0; i < scenes.length; i++) {
      const s = scenes[i];
      const r = s.el.getBoundingClientRect();
      if (r.bottom < -vh * 0.2 || r.top > vh * 1.2) continue;
      const p = clamp((vh - r.top) / (vh + r.height), 0, 1);
      s.el.style.setProperty('--p', p.toFixed(4));
      if (s.type === 'eggs') eggs.set(clamp((p - 0.05) / 0.34, 0, 1));
    }

    updateDeck();

    const max = root.scrollHeight - vh;
    if (progressEl) progressEl.style.transform = 'scaleX(' + (max > 0 ? clamp(window.scrollY / max, 0, 1) : 0).toFixed(4) + ')';
  }

  function requestTick() {
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------
     RESIZE / INIT
     ------------------------------------------------------------------ */
  let resizeId = 0;
  function onResize() {
    if (resizeId) cancelAnimationFrame(resizeId);
    resizeId = requestAnimationFrame(() => {
      resizeId = 0;
      if (eggs) eggs.build();
      layoutDeck();
      fitNumbers();
      requestTick();
    });
  }

  function init() {
    if (eggs) eggs.build();
    layoutDeck();
    fitNumbers();
    requestTick();
    window.addEventListener('scroll', requestTick, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener('load', () => { if (eggs) eggs.build(); layoutDeck(); fitNumbers(); requestTick(); });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => { layoutDeck(); fitNumbers(); requestTick(); });
    }
    if (mqDeck.addEventListener) mqDeck.addEventListener('change', onResize);
    else if (mqDeck.addListener) mqDeck.addListener(onResize);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
