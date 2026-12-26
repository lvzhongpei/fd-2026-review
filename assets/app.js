/* ==========================================================================
   FD事业T · 2026 年度数据回顾
   29 个品类各占一屏：几何数据装置 + 巨字 + 单位阵列 · 末尾珠峰汇总
   ========================================================================== */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var pad2 = function (n) { return (n < 10 ? '0' : '') + n; };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
     PALETTES (SVG fills)
     ------------------------------------------------------------------ */
  var PAL = {
    paper:  { sun: '#F5B82E', line: '#16130F', g: ['#16130F', '#E03B27', '#16130F', '#F5B82E', '#16130F'] },
    tomato: { sun: '#F5B82E', line: '#16130F', g: ['#FFF8EA', '#16130F', '#FFF8EA', '#F5B82E', '#16130F'] },
    yolk:   { sun: '#E03B27', line: '#16130F', g: ['#16130F', '#E03B27', '#16130F', '#16130F', '#E03B27'] },
    ink:    { sun: '#F5B82E', line: '#FFF8EA', g: ['#FFF8EA', '#F5B82E', '#E03B27', '#FFF8EA', '#F5B82E'] },
    leaf:   { sun: '#F5B82E', line: '#FFF8EA', g: ['#FFF8EA', '#F5B82E', '#FFF8EA', '#E03B27', '#FFF8EA'] },
    teal:   { sun: '#E03B27', line: '#FFF8EA', g: ['#FFF8EA', '#F5B82E', '#FFF8EA', '#E03B27', '#FFF8EA'] },
    night:  { sun: '#F5B82E', line: '#FFF8EA', g: ['#FFF8EA', '#F5B82E', '#E03B27', '#FFF8EA', '#F5B82E'] }
  };

  /* ------------------------------------------------------------------
     29 个品类 · 全部内容
     ------------------------------------------------------------------ */
  var DATA = [
    { name: '饼干', kicker: '出口 · 第 1 位', sub: '苏打饼干为主 · 全年 252,652,000 片', lab: '首尾相接 · 一片按 6 厘米', num: '15,159', unit: '公里', line: '＝ 苏州<span class="arrow">⇄</span>北京，往返<b>5.75</b>趟', foot: '苏京单程 1,318 公里 · 叠起来 1,010.6 公里 ≈ 3,349 座东方之门', tone: 'paper', vis: 'river', glyph: '片' },
    { name: '冷冻蔬菜', kicker: '出口', sub: '土豆、白菜、西葫芦 · 全年 6,862,739 千克', lab: '13,725,478 斤 · 折合吨', num: '6,863', unit: '吨', line: '≈ <b>45.8</b> 头蓝鲸那么重', foot: '每头蓝鲸按 150 吨计 · 够 12,535 个三口之家吃一年', tone: 'ink', vis: 'arcs', glyph: '头' },
    { name: '泡菜', kicker: '出口', sub: '全年 3,587,314 千克', lab: '3,587,314 千克 · 折合', num: '7,174,628', unit: '斤', line: '100 斤一缸，能腌 <b>71,746</b> 缸', foot: '每缸按 100 斤计 · 全年 3,587,314 千克', tone: 'tomato', vis: 'wallPersp', glyph: '缸' },
    { name: '包装面', kicker: '出口', sub: '意大利面、乌冬面 · 全年 3,310,996 袋', lab: '一天卖 100 袋 · 要连卖', num: '90.7', unit: '年', line: '够一家小面馆从 <b>1935</b> 年卖到今天，一天不歇', foot: '3,310,996 袋 ÷ 每天 100 袋 ≈ 90.7 年', tone: 'yolk', vis: 'hourglass', glyph: '袋' },
    { name: '拉面', kicker: '出口', sub: '全年 3,200,220 袋', lab: '一袋平铺约 0.036 平方米', num: '16.1', unit: '个足球场', line: '3,200,220 袋摊平，盖满 <b>16</b> 个标准足球场还多一角', foot: '足球场按 105×68 米（7,140 平方米）计', tone: 'tomato', vis: 'pitch', glyph: '袋' },
    { name: '粉条', kicker: '出口', sub: '全年 2,911,980 千克（5,823,960 斤）', lab: '一顿二两 · 全年共', num: '29,119,800', unit: '顿', line: '一天三顿，够 <b>26,594</b> 人吃上一整年', foot: '一顿按二两（100 克）计 · 全年 2,911,980 千克', tone: 'paper', vis: 'drips', glyph: '顿' },
    { name: '速冻点心类', kicker: '出口', sub: '土豆饼、薯饼、面饼 · 全年 1,403,363 千克', lab: '2,806,726 斤 · 50 克一块、8 厘米排开', num: '5,613', unit: '圈', line: '绕 400 米操场排开，得跑 <b>5,613</b> 圈才追得上', foot: '50 克/块、8 厘米/块估算 · 全年 1,403,363 千克', tone: 'leaf', vis: 'track', glyph: '块' },
    { name: '鱼肉制品', kicker: '出口', sub: '鱼豆腐、虾串 · 折合 2,396,800 斤', lab: '鱼豆腐、虾串 · 全年', num: '1,198,400', unit: '千克', line: '装满 <b>48</b> 辆 25 吨重卡才拉得走', foot: '每车按 25 吨计 · 全年 1,198,400 千克', tone: 'teal', vis: 'convoy', glyph: '车' },
    { name: '鸡肉制品', kicker: '出口', sub: '唐扬鸡块、唐扬串 · 折合 1,279,978 斤', lab: '唐扬鸡块、唐扬串 · 全年', num: '639,989', unit: '千克', line: '装满 <b>25</b> 个 40 尺冷链集装箱', foot: '每柜按 26 吨计 · 全年 639,989 千克', tone: 'yolk', vis: 'containers', glyph: '柜' },
    { name: '鱼排', kicker: '出口', sub: '鳕鱼排 · 全年 518,620 千克（1,037,240 斤）', lab: '5,186,200 片 · 一片按 1.5 厘米往上摞', num: '77.8', unit: '公里', line: '快够着 <b>100</b> 公里高的卡门线——太空的边缘', foot: '卡门线按 100 公里计 · 一片 100 克、厚 1.5 厘米', tone: 'ink', vis: 'tower', glyph: '片' },
    { name: '虾排', kicker: '出口', sub: '全年 517,800 千克（1,035,600 斤）', lab: '5,178,000 片 · 一片约 10×10 厘米', num: '123', unit: '个篮球场', line: '摊平能铺满 <b>123</b> 个标准篮球场', foot: '篮球场 28×15 米 · 一片 100 克、约 10×10 厘米', tone: 'paper', vis: 'courts', glyph: '片' },
    { name: '出口用油', kicker: '出口', sub: '出口用油 · 全年 399,800 千克（799,600 斤）', lab: '399,800 千克 · 按 0.92 千克/升折', num: '434,565', unit: '升', line: '灌进 <b>86,913</b> 个 5 升油桶，够 <b>435</b> 辆家用车烧一整年', foot: '5 升/桶、0.92 千克/升 · 家用车年耗油按 1,000 升估算', tone: 'yolk', vis: 'pyramid', glyph: '桶' },
    { name: '冷冻水果', kicker: '出口', sub: '冷冻莓类 · 全年 141,000 千克（282,000 斤）', lab: '2.5 克一颗 · 全苏州来吃', num: '56,400,000', unit: '颗', line: '＝ 全苏州 <b>1,296 万</b> 人，每人每天一颗，够连吃 <b>4.4</b> 天', foot: '2.5 克/颗估算 · 全年 141,000 千克 · 苏州常住人口约 1,296 万', tone: 'teal', vis: 'scatter', glyph: '颗' },
    { name: '食用油', kicker: '非出口 · 原料', sub: '全年 3,625,282 升 · 按升单独计', lab: '非出口食用油 · 全年', num: '3,625,282', unit: '升', line: '＝ <b>1.45</b> 个标准泳池，或 <b>18,126</b> 个浴缸', foot: '泳池 50×25×2 米 · 浴缸 200 升 · 全年按升计', tone: 'yolk', vis: 'waveRows', glyph: '升' },
    { name: '面粉', kicker: '非出口 · 原料', sub: '全年 1,872,885 千克（3,745,770 斤）', lab: '1,872,885 千克 · 二两一个全蒸', num: '18,728,850', unit: '个馒头', line: '排成方阵，<b>4,328</b> 行 × <b>4,328</b> 列，一眼望不到头', foot: '馒头按二两（100 克）一个 · 25 千克/袋 · 18,728,850 ≈ 4,328²', tone: 'paper', vis: 'mountainGlyphs', glyph: '个' },
    { name: '大米', kicker: '非出口 · 原料', sub: '全年 1,609,049 千克（3,218,098 斤）', lab: '一碗二两米 · 全年能盛', num: '16,090,490', unit: '碗', line: '每人每天半斤，够 <b>17,633</b> 人吃上一整年', foot: '一碗按二两米计 · 全年 3,218,098 斤', tone: 'leaf', vis: 'rings', glyph: '碗' },
    { name: '盐', kicker: '非出口 · 原料', sub: '全年 122,969 千克（245,938 斤）', lab: '一盘菜撒 5 克盐 · 全年共', num: '24,593,800', unit: '盘菜', line: '一盘撒 5 克，够炒 <b>2,459 万</b> 盘家常菜', foot: '全年 122,969 千克（245,938 斤）· 一盘菜按 5 克盐计', tone: 'tomato', vis: 'snowfall', glyph: '粒' },
    { name: '白糖', kicker: '非出口 · 原料', sub: '全年 113,866 千克（227,731 斤）', lab: '一勺 10 克 · 全年白糖共', num: '11,386,570', unit: '勺', line: '一勺一勺舀，能舀 <b>11,386,570</b> 勺', foot: '一勺按 10 克计 · 全年 227,731 斤', tone: 'paper', vis: 'forest', glyph: '勺' },
    { name: '酱油', kicker: '非出口 · 原料', sub: '全年 113,042 千克（226,084 斤）', lab: '1.2 千克/升 · 500 毫升一瓶', num: '188,403', unit: '瓶', line: '500 毫升一瓶，能装 <b>188,403</b> 瓶', foot: '酱油密度按 1.2 千克/升估算 · 全年 226,084 斤', tone: 'teal', vis: 'skyline', glyph: '瓶' },
    { name: '牛奶', kicker: '非出口 · 原料', sub: '全年 1,592,304 千克（3,184,608 斤）', lab: '250 克一盒 · 全年共', num: '6,369,216', unit: '盒', line: '＝ <b>159</b> 头奶牛，不眠不休挤上一整年', foot: '每头奶牛年产奶按 10 吨计 · 全年 1,592,304 千克', tone: 'leaf', vis: 'waveText', glyph: '盒' },
    { name: '鸡腿', kicker: '非出口 · 肉类', sub: '2,414,126 个 · 折合 1,207,063 只鸡腿', lab: '每列高铁 8 节 · 全年共', num: '16,768', unit: '节车厢', line: '节节相连 <b>419</b> 公里，比<span style="white-space:nowrap">苏州<span class="arrow">⇄</span>上海</span>往返 <b>2</b> 趟还长', foot: '2,096 列 × 8 节 = 16,768 节 · 每节按 25 米计 · 苏沪往返按 200 公里', tone: 'tomato', vis: 'trains', glyph: '只' },
    { name: '整鸡', kicker: '非出口 · 肉类', sub: '全年 21,223 只 · 原表单位即为「只」', lab: '一桌一只整鸡 · 10 人一桌', num: '212,230', unit: '人', line: '摆满 <b>21,223</b> 桌年夜饭，够 <b>21.2 万</b> 人同时开席', foot: '10 人一桌、每桌 1 只整鸡 · 全年 21,223 只', tone: 'paper', vis: 'roundtable', glyph: '只' },
    { name: '翅根', kicker: '非出口 · 肉类', sub: '全年 496,560 个', lab: '一个接一个 · 每个按 5 厘米排', num: '24.8', unit: '公里', line: '比半程马拉松（21.0975 公里）还长 <b>3.7</b> 公里', foot: '每个翅根按 5 厘米计 · 全年 496,560 个', tone: 'leaf', vis: 'pathRun', glyph: '根' },
    { name: '翅中', kicker: '非出口 · 肉类', sub: '全年 143,780 个 · 两两分给 71,890 人', lab: '143,780 个 · 每人 2 个', num: '71,890', unit: '人', line: '差不多坐满 <b>9</b> 成鸟巢（80,000 个座位）', foot: '鸟巢按 80,000 座计 · 每人 2 个翅中', tone: 'ink', vis: 'arena', glyph: '个' },
    { name: '鸡蛋', kicker: '非出口 · 肉类', sub: '全年 20,165,763 枚 · 60 克/枚', lab: '20,165,763 枚 · 一天一枚', num: '55,249', unit: '年', line: '从 <b>5 万多年</b>前的旧石器时代，一天一枚吃到现在', foot: '60 克/枚、1,209,946 千克 · 每 1.56 秒下线一枚', tone: 'yolk', vis: 'eggMatrix', glyph: '枚' },
    { name: '猪肉', kicker: '非出口 · 肉类', sub: '全年 763,480 千克 · 折合 7,635 头', lab: '763,480 千克 · 200 斤/头', num: '7,635', unit: '头猪', line: '763.5 吨，刚好压平 <b>127</b> 头大象', foot: '白条猪 200 斤/头 · 大象 6 吨/头 · 平均每天 21 头', tone: 'paper', vis: 'balance', glyph: '头' },
    { name: '牛肉', kicker: '非出口 · 肉类', sub: '全年 116,536 千克（233,072 斤）', lab: '116,536 千克 · 10 克一卷', num: '11,653,595', unit: '卷', line: '一桌 8 个人，每人要涮上 <b>1,456,699</b> 卷', foot: '肥牛卷按 10 克/卷计 · 全年 233,072 斤', tone: 'tomato', vis: 'grid9', glyph: '卷' },
    { name: '香蕉', kicker: '非出口 · 水果', sub: '全年 193,444 千克 · 折合 1,209,023 个', lab: '1,209,023 个 · 一根按 19 厘米', num: '229.7', unit: '公里', line: '绕金鸡湖（环湖约 14 公里）能绕 <b>16.4</b> 圈', foot: '金鸡湖环湖步道约 14 公里 · 全年 193,444 千克', tone: 'leaf', vis: 'lakeRings', glyph: '根' },
    { name: '苹果', kicker: '非出口 · 水果', sub: '全年 176,668 千克 · 折合 981,489 个', lab: '981,489 个 · 一个按 7.5 厘米往上摞', num: '73.6', unit: '公里', line: '摞起来，约 <b>116</b> 座上海中心大厦那么高', foot: '上海中心大厦 632 米 · 全年 176,668 千克', tone: 'ink', vis: 'ladderTower', glyph: '个' }
  ];

  /* ------------------------------------------------------------------
     SVG HELPERS
     ------------------------------------------------------------------ */
  function prng(seed) {
    var s = seed >>> 0;
    return function () {
      s += 0x6D2B79F5;
      var t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function T(x, y, fs, fill, ch, d, extra) {
    d = Math.round(d || 0);
    if (d > 1400) d = 1400;
    return '<text class="g" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="middle" dominant-baseline="central" font-size="' + fs.toFixed(1) + '" fill="' + fill + '" style="--d:' + d + 'ms"' + (extra ? ' ' + extra : '') + '>' + ch + '</text>';
  }

  /* ------------------------------------------------------------------
     29 VISUAL DEVICES
     ------------------------------------------------------------------ */
  var VIS = {

    /* 01 饼干 — perspective road of 片 */
    river: function (W, H, P, g, uid, top) {
      var out = '';
      var narrow = W < 620;
      var cx = W * 0.5;
      var horizon = Math.max(top, H * (narrow ? 0.36 : 0.34));
      var sunR = Math.min(W * (narrow ? 0.245 : 0.185), H * 0.19);
      var sunX = W * (narrow ? 0.755 : 0.8);
      var sunY = horizon - sunR * (narrow ? 0.55 : 0.42);
      out += '<circle class="fade" style="--d:120ms" cx="' + sunX.toFixed(1) + '" cy="' + sunY.toFixed(1) + '" r="' + sunR.toFixed(1) + '" fill="' + P.sun + '"/>';
      out += '<line class="fade" style="--d:260ms" x1="0" y1="' + horizon.toFixed(1) + '" x2="' + W + '" y2="' + horizon.toFixed(1) + '" stroke="' + P.line + '" stroke-opacity=".75" stroke-width="1.6"/>';
      var rows = narrow ? 12 : 13;
      for (var r = 0; r < rows; r++) {
        var t = (r + 1) / rows;
        var y = horizon + Math.pow(t, 1.58) * (H - horizon - H * 0.05);
        var fs = W * 0.026 + Math.pow(t, 1.72) * W * (narrow ? 0.158 : 0.152);
        if (y + fs * 0.52 > H - 4) y = H - 4 - fs * 0.52;
        var spread = W * 0.965 * Math.pow(t, 1.04);
        var n = Math.max(1, Math.round(spread / (fs * 0.99)));
        for (var i = 0; i < n; i++) {
          var x = n === 1 ? cx : cx - spread / 2 + (i + 0.5) * (spread / n);
          out += T(x, y, fs, P.g[(i + r * 2) % P.g.length], g, 90 + r * 55 + i * 14);
        }
      }
      return out;
    },

    /* 02 冷冻蔬菜 — 46 arcs (whales) */
    arcs: function (W, H, P, g, uid, top) {
      var cx = W * 0.5, cy = H * 0.97, out = '';
      var rMax = Math.max(W * 0.5, cy - top - 12);
      out += '<line class="fade" style="--d:200ms" x1="0" y1="' + cy + '" x2="' + W + '" y2="' + cy + '" stroke="' + P.line + '" stroke-opacity=".4" stroke-width="1.5"/>';
      for (var i = 0; i < 46; i++) {
        var t = i / 45;
        var r = W * 0.055 + Math.pow(t, 1.22) * rMax;
        var col = [P.g[0], P.g[1], P.g[2]][i % 3];
        var sw = (i % 7 === 0) ? 3.2 : 1.5 + t * 1.7;
        out += '<path class="fade" style="--d:' + Math.round(60 + i * 20) + 'ms" d="M ' + (cx - r).toFixed(1) + ' ' + cy + ' A ' + r.toFixed(1) + ' ' + r.toFixed(1) + ' 0 0 1 ' + (cx + r).toFixed(1) + ' ' + cy + '" fill="none" stroke="' + col + '" stroke-width="' + sw.toFixed(1) + '" opacity="' + (0.4 + 0.55 * t).toFixed(2) + '"/>';
      }
      return out;
    },

    /* 03 泡菜 — full-width perspective wall of 缸 */
    wallPersp: function (W, H, P, g, uid, top) {
      var out = '', start = Math.max(H * 0.13, top - 2), rows = 10, cx = W * 0.5;
      out += '<line class="fade" style="--d:200ms" x1="0" y1="' + start + '" x2="' + W + '" y2="' + start + '" stroke="' + P.line + '" stroke-opacity=".5" stroke-width="1.6"/>';
      for (var r = 0; r < rows; r++) {
        var t = (r + 1) / rows;
        var y = start + Math.pow(t, 1.42) * (H - start - 12);
        var fs = W * 0.026 + Math.pow(t, 1.55) * W * 0.132;
        if (y + fs * 0.52 > H - 4) y = H - 4 - fs * 0.52;
        var spread = W * 0.97;
        var n = Math.max(1, Math.round(spread / (fs * 0.95)));
        for (var i = 0; i < n; i++) {
          var x = cx + ((i + 0.5) / n - 0.5) * spread;
          out += T(x, y, fs, P.g[(i + r) % P.g.length], g, 100 + r * 55 + i * 10);
        }
      }
      return out;
    },

    /* 04 包装面 — glyph hourglass of 袋 */
    hourglass: function (W, H, P, g, uid, top) {
      var out = '', cx = W * 0.5;
      var yT = Math.max(top, H * 0.2), yB = H * 0.93, sp = yB - yT;
      out += '<line class="fade" style="--d:120ms" x1="' + (W * 0.13) + '" y1="' + yT + '" x2="' + (W * 0.87) + '" y2="' + yT + '" stroke="' + P.line + '" stroke-width="3.2" stroke-linecap="round"/>';
      out += '<line class="fade" style="--d:120ms" x1="' + (W * 0.13) + '" y1="' + yB + '" x2="' + (W * 0.87) + '" y2="' + yB + '" stroke="' + P.line + '" stroke-width="3.2" stroke-linecap="round"/>';
      var sc = Math.min(1, sp / (H * 0.86)), r, t, y, half, fs, n, step, sx, i;
      var rows = 5;
      for (r = 0; r < rows; r++) {
        t = r / (rows - 1); y = yT + sp * (0.055 + t * 0.37);
        half = W * 0.34 * (1 - t * 0.9); fs = W * (0.085 - t * 0.037) * sc;
        n = Math.max(1, Math.floor(2 * half / (fs * 0.98)));
        step = n > 1 ? (2 * half - fs) / (n - 1) : 0; sx = cx - (n - 1) * step / 2;
        for (i = 0; i < n; i++) out += T(sx + i * step, y, fs, [P.g[1], P.g[0]][(r + i) % 2], g, 110 + r * 55 + i * 14);
      }
      for (r = 0; r < rows; r++) {
        t = r / (rows - 1); y = yT + sp * (0.57 + t * 0.32);
        half = W * (0.05 + t * 0.295); fs = W * (0.038 + t * 0.05) * sc;
        n = Math.max(1, Math.floor(2 * half / (fs * 0.98)));
        step = n > 1 ? (2 * half - fs) / (n - 1) : 0; sx = cx - (n - 1) * step / 2;
        for (i = 0; i < n; i++) out += T(sx + i * step, y, fs, [P.g[0], P.g[1]][(r + i) % 2], g, 350 + r * 55 + i * 14);
      }
      return out;
    },

    /* 05 拉面 — football pitch filled with 袋 */
    pitch: function (W, H, P, g, uid, top) {
      var x = W * 0.085, y = Math.max(top, H * 0.34), w = W * 0.83, h = Math.max(H * 0.32, H * 0.95 - y), cx = x + w / 2, cy = y + h / 2;
      var out = '<g class="fade" style="--d:120ms" fill="none" stroke="' + P.line + '" stroke-width="2.2" opacity=".85">' +
        '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/>' +
        '<line x1="' + x + '" y1="' + cy + '" x2="' + (x + w) + '" y2="' + cy + '" stroke-opacity=".55"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + (h * 0.16) + '" stroke-opacity=".55"/>' +
        '<rect x="' + (cx - w * 0.14) + '" y="' + y + '" width="' + (w * 0.28) + '" height="' + (h * 0.13) + '" stroke-opacity=".5"/>' +
        '<rect x="' + (cx - w * 0.14) + '" y="' + (y + h * 0.87) + '" width="' + (w * 0.28) + '" height="' + (h * 0.13) + '" stroke-opacity=".5"/></g>';
      out += '<clipPath id="' + uid + '-p"><rect x="' + (x + 5) + '" y="' + (y + 5) + '" width="' + (w - 10) + '" height="' + (h - 10) + '"/></clipPath><g clip-path="url(#' + uid + '-p)">';
      var fs = W * 0.05, rows = 7, cols = Math.ceil(w / fs);
      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          var rx = x + (c + 0.5) * (w / cols) + (r % 2 ? fs * 0.3 : 0);
          var ry = y + (r + 0.5) * (h / rows);
          out += T(rx, ry, fs * 0.94, P.g[(c + r) % P.g.length], g, 170 + r * 70 + c * 12);
        }
      }
      return out + '</g>';
    },

    /* 06 粉条 — dripping columns of 顿 */
    drips: function (W, H, P, g, uid, top) {
      var out = '', cols = 12, c, r;
      var baseTop = Math.max(top, H * 0.38), rng = H * 0.95 - baseTop;
      for (c = 0; c < cols; c++) {
        var x = W * (0.065 + c * 0.078 + ((c * 37) % 10) * 0.006);
        var fs = W * (0.04 + ((c * 13) % 5) * 0.0045);
        var y0 = baseTop + ((c * 7) % 5) * rng * 0.055;
        var n = 6 + ((c * 5) % 5);
        var col = P.g[(c % 4 === 3) ? 3 : (c % 2 ? 1 : 0)];
        for (r = 0; r < n; r++) {
          var y = y0 + r * fs * 1.03;
          if (y > H * 0.95) break;
          out += T(x + Math.sin(r * 1.1 + c) * fs * 0.16, y, fs, col, g, 100 + c * 55 + r * 36);
        }
      }
      out += '<path class="fade" style="--d:460ms" d="M ' + (W * 0.03) + ' ' + (H * 0.87) + ' Q ' + (W * 0.5) + ' ' + (H * 1.05) + ' ' + (W * 0.97) + ' ' + (H * 0.87) + '" fill="none" stroke="' + P.line + '" stroke-width="2.4" opacity=".55"/>';
      return out;
    },

    /* 07 速冻点心 — concentric running track rings of 块 */
    track: function (W, H, P, g, uid, top) {
      var span = H * 0.95 - top, cx = W * 0.5, cy = top + span * 0.52;
      var RY = Math.min(H * 0.225, span * 0.44), out = '';
      out += '<circle class="fade" style="--d:100ms" cx="' + cx + '" cy="' + cy + '" r="' + (Math.min(W * 0.055, RY * 0.32)) + '" fill="' + P.g[1] + '"/>';
      var rings = [
        { rx: W * 0.445, k: 1, fs: W * 0.036, n: 38, c: P.g[1] },
        { rx: W * 0.36, k: 0.79, fs: W * 0.034, n: 30, c: P.g[0] },
        { rx: W * 0.275, k: 0.58, fs: W * 0.032, n: 22, c: P.g[3] }
      ];
      rings.forEach(function (rg, ri) {
        var ry = RY * rg.k;
        out += '<ellipse class="fade" style="--d:' + (ri * 120 + 60) + 'ms" cx="' + cx + '" cy="' + cy + '" rx="' + rg.rx + '" ry="' + ry + '" fill="none" stroke="' + P.line + '" stroke-opacity=".26" stroke-width="1.6"/>';
        for (var i = 0; i < rg.n; i++) {
          var a = (i / rg.n) * Math.PI * 2 + ri * 0.3;
          out += T(cx + rg.rx * Math.cos(a), cy + ry * Math.sin(a), rg.fs, rg.c, g, 130 + ri * 140 + i * 16);
        }
      });
      return out;
    },

    /* 08 鱼肉制品 — lanes of 车 */
    convoy: function (W, H, P, g, uid, top) {
      var out = '';
      var lanes = [
        { f: 0.0, fs: W * 0.05, n: 9 },
        { f: 0.25, fs: W * 0.061, n: 8 },
        { f: 0.5, fs: W * 0.074, n: 7 },
        { f: 0.75, fs: W * 0.089, n: 6 },
        { f: 1.0, fs: W * 0.1, n: 5 }
      ];
      var bottom = H * 0.95;
      var ys = lanes.map(function (ln) { return top + ln.fs * 0.55 + ln.f * (bottom - top - ln.fs * 1.1); });
      lanes.forEach(function (ln, li) {
        var y = ys[li];
        var step = (W * 0.92) / ln.n;
        for (var i = 0; i < ln.n; i++) {
          var x = W * 0.04 + step * (i + 0.5) + (li % 2 ? step * 0.34 : -step * 0.22);
          out += T(x, y + (i % 2 ? ln.fs * 0.05 : -ln.fs * 0.04), ln.fs, P.g[(i + li) % P.g.length], g, 100 + li * 120 + i * 30);
        }
        if (li < lanes.length - 1) {
          var ly = (ys[li] + ys[li + 1]) / 2;
          out += '<line class="fade" style="--d:' + (li * 100 + 60) + 'ms" x1="0" y1="' + ly + '" x2="' + W + '" y2="' + ly + '" stroke="' + P.line + '" stroke-opacity=".22" stroke-width="1.4" stroke-dasharray="10 12"/>';
        }
      });
      return out;
    },

    /* 09 鸡肉制品 — stacked container blocks of 柜 */
    containers: function (W, H, P, g, uid, top) {
      var stacks = [5, 7, 4, 6, 5, 3], out = '';
      var baseY = H * 0.94, avail = Math.max(120, baseY - top - 4);
      var bs = Math.min(W * 0.1, avail / 7.65), gap = Math.max(2, bs * 0.085);
      var totalW = stacks.length * bs + (stacks.length - 1) * gap;
      var x0 = (W - totalW) / 2;
      var tiles = [
        { bg: '#16130F', fg: '#FFF8EA' },
        { bg: '#E03B27', fg: '#FFF8EA' },
        { bg: '#FFF8EA', fg: '#16130F' }
      ];
      stacks.forEach(function (n, c) {
        var colX = x0 + c * (bs + gap);
        var tmp = [];
        for (var r = 0; r < n; r++) {
          var y = baseY - (r + 1) * (bs + gap) + gap;
          var tr = tiles[(c + r) % 3];
          var d = 120 + c * 70 + r * 45;
          tmp.push('<rect class="fade" style="--d:' + d + 'ms" x="' + colX.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + bs.toFixed(1) + '" height="' + bs.toFixed(1) + '" rx="' + (bs * 0.17).toFixed(1) + '" fill="' + tr.bg + '"/>');
          tmp.push(T(colX + bs / 2, y + bs * 0.52, bs * 0.56, tr.fg, g, d + 40));
        }
        out += tmp.join('');
      });
      out += '<line class="fade" style="--d:520ms" x1="' + (x0 - 10) + '" y1="' + (baseY + 3) + '" x2="' + (x0 + totalW + 10) + '" y2="' + (baseY + 3) + '" stroke="' + P.line + '" stroke-width="2.4" opacity=".7"/>';
      return out;
    },

    /* 10 鱼排 — needle tower of 片 into star space */
    tower: function (W, H, P, g, uid, top) {
      var out = '', rnd = prng(11), i;
      for (i = 0; i < 64; i++) {
        out += '<circle class="fade" style="--d:' + Math.round(rnd() * 480) + 'ms" cx="' + (rnd() * W).toFixed(1) + '" cy="' + (rnd() * H * 0.6).toFixed(1) + '" r="' + (0.7 + rnd() * 1.7).toFixed(1) + '" fill="' + (rnd() > 0.7 ? '#F5B82E' : '#FFF8EA') + '" opacity="' + (0.32 + rnd() * 0.5).toFixed(2) + '"/>';
      }
      var base = H * 0.93, span = base - top;
      out += '<circle class="fade" style="--d:140ms" cx="' + (W * 0.8) + '" cy="' + (top + W * 0.1) + '" r="' + (W * 0.115) + '" fill="' + P.sun + '"/>';
      var c1 = top + span * 0.17, c2 = top + span * 0.5;
      out += '<g class="fade" style="--d:360ms" fill="#FFF8EA"><ellipse cx="' + (W * 0.16) + '" cy="' + c1 + '" rx="' + (W * 0.17) + '" ry="' + (H * 0.026) + '"/><ellipse cx="' + (W * 0.3) + '" cy="' + (c1 + H * 0.014) + '" rx="' + (W * 0.11) + '" ry="' + (H * 0.02) + '"/><ellipse cx="' + (W * 0.86) + '" cy="' + c2 + '" rx="' + (W * 0.18) + '" ry="' + (H * 0.028) + '"/><ellipse cx="' + (W * 0.72) + '" cy="' + (c2 + H * 0.016) + '" rx="' + (W * 0.11) + '" ry="' + (H * 0.02) + '"/></g>';
      var cx = W * 0.5, N = 16;
      var fsList = [], sum = 0, f;
      for (i = 0; i < N; i++) { f = W * (0.058 + 0.19 * Math.pow(i / (N - 1), 1.5)); fsList.push(f); sum += f * 0.84; }
      var avail = Math.max(W * 0.4, base - top - 6), sc = sum > avail ? avail / sum : 1;
      var yy = base;
      for (i = 0; i < N; i++) {
        f = fsList[i] * sc;
        yy -= f * 0.84;
        var x = cx + Math.sin(i * 1.7) * W * 0.024;
        var col = P.g[(i % 4 === 3) ? 3 : (i % 3 === 2 ? 2 : (i % 2 ? 1 : 0))];
        out += T(x, yy + f * 0.5, f, col, g, 130 + (N - 1 - i) * 26);
      }
      return out;
    },

    /* 11 虾排 — grid of basketball courts filled with 片 */
    courts: function (W, H, P, g, uid, top) {
      var x0 = W * 0.06, y0 = Math.max(top, H * 0.35), gw = W * 0.88, gh = H * 0.95 - y0;
      var gapX = W * 0.04, gapY = H * 0.022;
      var cw = (gw - gapX) / 2, ch = (gh - gapY * 2) / 3;
      var clips = '', out = '', body = '';
      for (var r = 0; r < 3; r++) {
        for (var c = 0; c < 2; c++) {
          var x = x0 + c * (cw + gapX), y = y0 + r * (ch + gapY);
          var cid = uid + '-c' + r + c;
          clips += '<clipPath id="' + cid + '"><rect x="' + (x + 1) + '" y="' + (y + 1) + '" width="' + (cw - 2) + '" height="' + (ch - 2) + '"/></clipPath>';
          var midX = x + cw / 2, midY = y + ch / 2, d = 120 + (r * 2 + c) * 85;
          var sw = Math.max(1.4, cw * 0.012);
          out += '<g class="fade" style="--d:' + d + 'ms" fill="none" stroke="' + P.line + '" stroke-width="' + sw.toFixed(2) + '" opacity=".82">' +
            '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '"/>' +
            '<line x1="' + x + '" y1="' + midY + '" x2="' + (x + cw) + '" y2="' + midY + '" stroke-opacity=".55"/>' +
            '<circle cx="' + midX + '" cy="' + midY + '" r="' + (ch * 0.17) + '" stroke-opacity=".55"/>' +
            '<circle cx="' + (x + cw * 0.12) + '" cy="' + midY + '" r="' + (ch * 0.07) + '" fill="' + P.line + '" stroke="none" opacity=".55"/>' +
            '<circle cx="' + (x + cw * 0.88) + '" cy="' + midY + '" r="' + (ch * 0.07) + '" fill="' + P.line + '" stroke="none" opacity=".55"/></g>';
          var fs = Math.min(cw * 0.15, ch * 0.23);
          var cols = Math.max(3, Math.floor((cw - 4) / (fs * 1.06)));
          var rows = Math.max(2, Math.floor((ch - 4) / (fs * 1.06)));
          var inner = '';
          for (var rr = 0; rr < rows; rr++) {
            for (var cc = 0; cc < cols; cc++) {
              var gx = x + (cc + 0.5) * cw / cols, gy = y + (rr + 0.5) * ch / rows;
              inner += T(gx, gy, fs, P.g[(cc + rr + c + r * 2) % P.g.length], g, 150 + d * 0.45 + (rr * cols + cc) * 9);
            }
          }
          body += '<g clip-path="url(#' + cid + ')">' + inner + '</g>';
        }
      }
      return clips + out + body;
    },

    /* 12 出口用油 — stepped pyramid of 桶 */
    pyramid: function (W, H, P, g, uid, top) {
      var out = '', cx = W * 0.5, rows = 7, r, i;
      out += '<circle class="fade" style="--d:80ms" cx="' + cx + '" cy="' + (top + W * 0.125) + '" r="' + (W * 0.14) + '" fill="' + P.g[1] + '" opacity=".92"/>';
      var fsArr = [], sum = 0, f;
      for (r = 0; r < rows; r++) { f = W * (0.05 + r * 0.0115); fsArr.push(f); sum += f * 1.04; }
      var bottom = H * 0.975, avail = Math.max(W * 0.4, bottom - top - 6), sc = sum > avail ? avail / sum : 1;
      var y = bottom;
      for (r = rows - 1; r >= 0; r--) {
        f = fsArr[r] * sc;
        var yy = y - f * 0.52; y -= f * 1.04;
        var count = (rows - r) + 1;
        var stepX = Math.min(f * 1.03, W * 0.88 / count);
        var sx = cx - (count - 1) * stepX / 2;
        for (i = 0; i < count; i++) out += T(sx + i * stepX, yy, f, P.g[(i + r) % P.g.length], g, 120 + (rows - 1 - r) * 70 + i * 14);
      }
      out += '<line class="fade" style="--d:520ms" x1="' + (W * 0.07) + '" y1="' + (H * 0.985) + '" x2="' + (W * 0.93) + '" y2="' + (H * 0.985) + '" stroke="' + P.line + '" stroke-opacity=".5" stroke-width="1.6"/>';
      return out;
    },

    /* 13 冷冻水果 — scattered 颗 + berries */
    scatter: function (W, H, P, g, uid, top) {
      var rnd = prng(5), out = '', i;
      out += '<circle class="fade" style="--d:80ms" cx="' + (W * 0.77) + '" cy="' + (top + W * 0.11) + '" r="' + (W * 0.115) + '" fill="#F5B82E"/>';
      var cols = ['#FFF8EA', '#F5B82E', '#E03B27'];
      var y0 = Math.max(top, H * 0.26), rng = H * 0.95 - y0;
      for (i = 0; i < 78; i++) {
        var x = rnd() * W, y = y0 + rnd() * rng, kind = rnd(), d = 90 + Math.floor(rnd() * 520);
        if (kind < 0.52) {
          var r = (0.028 + rnd() * 0.052) * W;
          out += '<circle class="fade" style="--d:' + d + 'ms" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="' + cols[i % 3] + '" opacity="' + (0.65 + rnd() * 0.35).toFixed(2) + '"/>';
        } else {
          var fs = W * (0.03 + rnd() * 0.042);
          out += T(x, y, fs, cols[(i + 1) % 3], g, d);
        }
      }
      return out;
    },

    /* 14 食用油 — wave rows of 升 */
    waveRows: function (W, H, P, g, uid, top) {
      var out = '', fs = W * 0.06, rows = 9;
      var cols = Math.ceil(W / (fs * 0.98)) + 1;
      var span = H * 0.95 - top;
      for (var r = 0; r < rows; r++) {
        var base = top + fs * 0.55 + r * ((span - fs * 0.9) / (rows - 1));
        var col = (r % 3 === 2) ? P.g[1] : P.g[0];
        for (var c = 0; c < cols; c++) {
          var x = c * (W / (cols - 1));
          var ph = r * 0.9 + (x / W) * Math.PI * 4;
          var y = base + Math.sin(ph) * H * 0.013 + Math.cos(ph * 0.5) * H * 0.005;
          out += T(x, y, fs, col, g, 100 + r * 55 + c * 12);
        }
      }
      return out;
    },

    /* 15 面粉 — glyph mountain of 个 + steam */
    mountainGlyphs: function (W, H, P, g, uid, top) {
      var out = '', cx = W * 0.5, rows = 8, r, i;
      var bottom = H * 0.975, avail = bottom - top - 6;
      var fsArr = [], sum = 0, f;
      for (r = 0; r < rows; r++) { f = W * (0.048 + r * 0.0068); fsArr.push(f); sum += f * 1.03; }
      var sc = sum > avail ? avail / sum : 1;
      var apexY = bottom - sum * sc;
      out += '<circle class="fade" style="--d:80ms" cx="' + cx + '" cy="' + (Math.max(top + W * 0.12, apexY - W * 0.02)) + '" r="' + (W * 0.15) + '" fill="' + P.g[3] + '"/>';
      var y = bottom;
      for (r = rows - 1; r >= 0; r--) {
        f = fsArr[r] * sc;
        var yy = y - f * 0.52; y -= f * 1.03;
        var count = r + 1, step = f * 1.02, sx = cx - (count - 1) * step / 2;
        for (i = 0; i < count; i++) out += T(sx + i * step, yy, f, P.g[(i + r) % P.g.length], g, 150 + (rows - 1 - r) * 60 + i * 12);
      }
      out += '<g class="fade" style="--d:520ms" fill="none" stroke="' + P.line + '" stroke-width="1.6" opacity=".4"><path d="M ' + (cx - W * 0.12) + ' ' + (apexY - 6) + ' q ' + (W * 0.035) + ' -' + (H * 0.025) + ' 0 -' + (H * 0.05) + ' t 0 -' + (H * 0.04) + '"/><path d="M ' + (cx + W * 0.12) + ' ' + (apexY - 10) + ' q ' + (W * 0.035) + ' -' + (H * 0.025) + ' 0 -' + (H * 0.05) + ' t 0 -' + (H * 0.04) + '"/></g>';
      return out;
    },

    /* 16 大米 — concentric rings of 碗 */
    rings: function (W, H, P, g, uid, top) {
      var span = H * 0.95 - top, cx = W * 0.5, cy = top + span * 0.53;
      var maxR = Math.min(W * 0.41, span * 0.46), out = '';
      out += '<circle class="fade" style="--d:80ms" cx="' + cx + '" cy="' + cy + '" r="' + (maxR * 0.13) + '" fill="' + P.g[1] + '"/>';
      var Rs = [
        { k: 0.28, n: 8, c: P.g[1] },
        { k: 0.52, n: 16, c: P.g[0] },
        { k: 0.76, n: 24, c: P.g[0] },
        { k: 1.0, n: 31, c: P.g[3] }
      ];
      Rs.forEach(function (rg, ri) {
        var r = maxR * rg.k, fs = W * 0.042;
        out += '<circle class="fade" style="--d:' + (ri * 100 + 50) + 'ms" cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + P.line + '" stroke-opacity=".2" stroke-width="1.4"/>';
        for (var i = 0; i < rg.n; i++) {
          var a = (i / rg.n) * Math.PI * 2 + ri * 0.35;
          var col = (ri === 3) ? [P.g[0], P.g[1]][i % 2] : rg.c;
          out += T(cx + r * Math.cos(a), cy + r * Math.sin(a), fs, col, g, 120 + ri * 130 + i * 18);
        }
      });
      return out;
    },

    /* 17 盐 — falling columns of 粒 */
    snowfall: function (W, H, P, g, uid, top) {
      var rnd = prng(23), out = '', c, r, i;
      var cols = ['#FFF8EA', '#FFF8EA', '#F5B82E', '#FFF8EA'];
      var y0base = Math.max(top, H * 0.27), bottom = H * 0.96;
      for (c = 0; c < 11; c++) {
        var x = W * (0.06 + c * 0.088) + (rnd() - 0.5) * W * 0.03;
        var fs = W * (0.036 + rnd() * 0.028);
        var n = Math.ceil((bottom - y0base) / (fs * 1.05)) - 1;
        var yStart = y0base + rnd() * fs * 2;
        for (r = 0; r < n; r++) {
          var y = yStart + r * fs * 1.04;
          if (y > bottom) break;
          out += T(x + Math.sin(r * 1.3 + c) * fs * 0.24, y, fs, cols[c % 4], g, 100 + c * 45 + r * 32);
        }
      }
      for (i = 0; i < 34; i++) {
        out += '<circle class="fade" style="--d:' + Math.floor(rnd() * 560) + 'ms" cx="' + (rnd() * W).toFixed(1) + '" cy="' + (y0base + rnd() * (bottom - y0base)).toFixed(1) + '" r="' + (1 + rnd() * 2.2).toFixed(1) + '" fill="#FFF8EA" opacity="' + (0.4 + rnd() * 0.5).toFixed(2) + '"/>';
      }
      return out;
    },

    /* 18 白糖 — forest of spoon columns of 勺 */
    forest: function (W, H, P, g, uid, top) {
      var out = '', cols = 13, lane = W * 0.92 / cols, c, r;
      var base = H * 0.93;
      for (c = 0; c < cols; c++) {
        var x = W * 0.04 + lane * (c + 0.5) + Math.sin(c * 2.1) * lane * 0.16;
        var fs = W * (0.043 + ((c * 7) % 4) * 0.0042);
        var maxN = Math.max(4, Math.floor((base - top - 4) / (fs * 1.02)));
        var n = Math.min(maxN, 6 + ((c * 11) % 9));
        var col = [P.g[0], P.g[1], P.g[0], P.g[3]][c % 4];
        for (r = 0; r < n; r++) out += T(x, base - r * fs * 1.02, fs, col, g, 110 + c * 45 + r * 24);
      }
      out += '<line class="fade" style="--d:320ms" x1="' + (W * 0.03) + '" y1="' + (H * 0.945) + '" x2="' + (W * 0.97) + '" y2="' + (H * 0.945) + '" stroke="' + P.line + '" stroke-opacity=".5" stroke-width="1.6"/>';
      return out;
    },

    /* 19 酱油 — bottle glyph skyline of 瓶 */
    skyline: function (W, H, P, g, uid, top) {
      var out = '';
      out += '<circle class="fade" style="--d:80ms" cx="' + (W * 0.78) + '" cy="' + (top + W * 0.1) + '" r="' + (W * 0.105) + '" fill="#F5B82E"/>';
      var hs = [4, 7, 3, 8, 5, 9, 4, 6, 5], cols = hs.length;
      var lane = W * 0.88 / cols, fs = W * 0.066, c, r;
      var maxN = Math.max(2, Math.floor((H * 0.93 - top - 4) / (fs * 0.92)));
      for (c = 0; c < cols; c++) {
        var x = W * 0.06 + lane * (c + 0.5);
        var col = [P.g[1], P.g[0], P.g[0], P.g[1], P.g[0]][c % 5];
        var n = Math.min(hs[c], maxN);
        for (r = 0; r < n; r++) out += T(x, H * 0.925 - r * fs * 0.92, fs, col, g, 120 + c * 55 + r * 34);
      }
      out += '<line class="fade" style="--d:340ms" x1="' + (W * 0.02) + '" y1="' + (H * 0.95) + '" x2="' + (W * 0.98) + '" y2="' + (H * 0.95) + '" stroke="' + P.line + '" stroke-opacity=".45" stroke-width="1.6"/>';
      return out;
    },

    /* 20 牛奶 — flowing milk rivers of 盒 (textPath) */
    waveText: function (W, H, P, g, uid, top) {
      var defs = '', out = '';
      var y0 = Math.max(top, H * 0.36);
      var ys = [0, 1, 2, 3, 4].map(function (k) { return y0 + (H * 0.93 - y0) * [0.06, 0.25, 0.46, 0.68, 0.9][k]; });
      var cols = [P.g[0], P.g[1], P.g[0], P.g[0], P.g[1]];
      ys.forEach(function (by, k) {
        var amp = H * (0.02 + k * 0.004), d = 'M -20 ' + by.toFixed(1);
        for (var x = -20; x <= W + 20; x += 24) {
          var y = by + Math.sin((x / W) * Math.PI * 2 * (1.55 + k * 0.22) + k * 1.3) * amp;
          d += ' L ' + x + ' ' + y.toFixed(1);
        }
        defs += '<path id="' + uid + '-w' + k + '" d="' + d + '"/>';
        var fs = W * (0.058 + k * 0.004);
        out += '<text class="g" style="--d:' + Math.round(110 + k * 130) + 'ms;font-size:' + fs.toFixed(1) + 'px;fill:' + cols[k] + '" dominant-baseline="central"><textPath href="#' + uid + '-w' + k + '" startOffset="0">' + new Array(72).join('盒') + '</textPath></text>';
        out += '<use href="#' + uid + '-w' + k + '" fill="none" stroke="' + P.line + '" stroke-opacity=".16" stroke-width="1.2"/>';
      });
      return '<defs>' + defs + '</defs>' + out;
    },

    /* 21 鸡腿 — rows of train capsules of 只 */
    trains: function (W, H, P, g, uid, top) {
      var out = '', cx;
      var span = H * 0.95 - top;
      var rows = [
        { y: top + span * 0.13, off: -W * 0.045, fs: W * 0.046 },
        { y: top + span * 0.46, off: 0, fs: W * 0.056 },
        { y: top + span * 0.79, off: -W * 0.02, fs: W * 0.064 }
      ];
      rows.forEach(function (rw, k) {
        var ch = rw.fs * 1.78, w = W * 0.85, x0 = W * 0.095 + rw.off, d = 130 + k * 160;
        out += '<rect class="fade" style="--d:' + d + 'ms" x="' + x0.toFixed(1) + '" y="' + (rw.y - ch / 2).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + ch.toFixed(1) + '" rx="' + (ch / 2).toFixed(1) + '" fill="none" stroke="' + P.line + '" stroke-width="2.2" opacity=".85"/>';
        out += '<circle class="fade" style="--d:' + d + 'ms" cx="' + (x0 + w).toFixed(1) + '" cy="' + rw.y.toFixed(1) + '" r="' + (ch / 2).toFixed(1) + '" fill="' + P.g[1] + '" opacity=".92"/>';
        var n = Math.floor((w - ch * 1.25) / (rw.fs * 1.02));
        for (var i = 0; i < n; i++) {
          cx = x0 + ch * 0.68 + rw.fs * 0.55 + i * rw.fs * 1.02;
          out += T(cx, rw.y, rw.fs, P.g[0], g, 210 + k * 150 + i * 24);
        }
        out += '<line class="fade" style="--d:' + (d + 60) + 'ms" x1="0" y1="' + (rw.y + ch * 0.64).toFixed(1) + '" x2="' + W + '" y2="' + (rw.y + ch * 0.64).toFixed(1) + '" stroke="' + P.line + '" stroke-opacity=".35" stroke-width="1.6" stroke-dasharray="12 12"/>';
      });
      return out;
    },

    /* 22 整鸡 — banquet grid: 21,223 桌年夜饭，一桌一只鸡、10 人一席 */
    roundtable: function (W, H, P, g, uid, top) {
      var span = H * 0.95 - top, out = '', r, c, k;
      var cols = W < 480 ? 4 : 5;
      var rows = span < 240 ? 3 : 4;
      var cw = W * 0.9 / cols, ch = span / rows;
      var R = Math.min(cw, ch) * 0.44;
      var x0 = W * 0.05 + cw / 2, y0 = top + ch / 2;
      out += '<line class="fade" style="--d:80ms" x1="' + (W * 0.03).toFixed(1) + '" y1="' + (top - 6).toFixed(1) + '" x2="' + (W * 0.97).toFixed(1) + '" y2="' + (top - 6).toFixed(1) + '" stroke="' + P.line + '" stroke-opacity=".3" stroke-width="1.4"/>';
      for (r = 0; r < rows; r++) {
        for (c = 0; c < cols; c++) {
          var cx = x0 + c * cw, cy = y0 + r * ch;
          var d = 140 + (r * cols + c) * 26;
          var rr = R * (0.86 + r * 0.05);
          out += '<circle class="fade" style="--d:' + d + 'ms" cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + rr.toFixed(1) + '" fill="none" stroke="' + P.line + '" stroke-opacity=".5" stroke-width="1.6"/>';
          out += '<circle class="fade" style="--d:' + (d + 30) + 'ms" cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + (rr * 0.72).toFixed(1) + '" fill="none" stroke="' + P.line + '" stroke-opacity=".2" stroke-width="1.2"/>';
          out += '<text class="g" x="' + cx.toFixed(1) + '" y="' + cy.toFixed(1) + '" text-anchor="middle" dominant-baseline="central" font-size="' + (rr * 0.95).toFixed(1) + '" fill="' + P.g[1] + '" style="--d:' + (d + 60) + 'ms">鸡</text>';
          for (k = 0; k < 10; k++) {
            var a = (k / 10) * Math.PI * 2 - Math.PI / 2;
            out += T(cx + Math.cos(a) * rr * 1.12, cy + Math.sin(a) * rr * 1.12, Math.max(W * 0.018, rr * 0.3), [P.g[0], P.g[3], P.g[0], P.g[2]][k % 4], g, d + 70 + k * 12);
          }
        }
      }
      return out;
    },

    /* 23 翅根 — S-course ribbon of 根 */
    pathRun: function (W, H, P, g, uid, top) {
      var span = H * 0.95 - top;
      var P0 = [W * 0.07, top + span * 0.82], C1 = [W * 0.74, top + span * 0.94], C2 = [W * 0.06, top + span * 0.12], P1 = [W * 0.94, top + span * 0.02];
      var out = '<path class="fade" style="--d:100ms" d="M ' + P0.join(' ') + ' C ' + C1.join(' ') + ' ' + C2.join(' ') + ' ' + P1.join(' ') + '" fill="none" stroke="' + P.line + '" stroke-opacity=".3" stroke-width="2" stroke-dasharray="4 10"/>';
      out += '<circle class="fade" style="--d:150ms" cx="' + P0[0] + '" cy="' + P0[1] + '" r="' + (W * 0.03) + '" fill="' + P.g[1] + '"/><circle class="fade" style="--d:900ms" cx="' + P1[0] + '" cy="' + P1[1] + '" r="' + (W * 0.022) + '" fill="' + P.g[3] + '"/>';
      var N = 17;
      for (var i = 0; i < N; i++) {
        var t = i / (N - 1), u = 1 - t;
        var x = u * u * u * P0[0] + 3 * u * u * t * C1[0] + 3 * u * t * t * C2[0] + t * t * t * P1[0];
        var y = u * u * u * P0[1] + 3 * u * u * t * C1[1] + 3 * u * t * t * C2[1] + t * t * t * P1[1];
        var fs = W * (0.115 - t * 0.07);
        var col = [P.g[1], P.g[0], P.g[3], P.g[0], P.g[1]][i % 5];
        out += T(x, y, fs, col, g, 160 + i * 42);
      }
      return out;
    },

    /* 24 翅中 — arena rings of 个 */
    arena: function (W, H, P, g, uid, top) {
      var span = H * 0.95 - top, cx = W * 0.5, cy = top + span * 0.52;
      var outerRy = Math.min(H * 0.194, span * 0.44), out = '';
      out += '<circle class="fade" style="--d:80ms" cx="' + cx + '" cy="' + cy + '" r="' + (W * 0.07) + '" fill="' + P.g[1] + '"/>';
      var rings = [
        { rx: W * 0.14, k: 0.283, fs: W * 0.032, n: 20, c: '#F5B82E' },
        { rx: W * 0.24, k: 0.515, fs: W * 0.034, n: 28, c: '#FFF8EA' },
        { rx: W * 0.345, k: 0.763, fs: W * 0.036, n: 36, c: '#E03B27' },
        { rx: W * 0.45, k: 1, fs: W * 0.038, n: 42, c: '#FFF8EA' }
      ];
      rings.forEach(function (rg, ri) {
        var ry = outerRy * rg.k;
        out += '<ellipse class="fade" style="--d:' + (ri * 100 + 60) + 'ms" cx="' + cx + '" cy="' + cy + '" rx="' + rg.rx + '" ry="' + ry + '" fill="none" stroke="' + P.line + '" stroke-opacity=".2" stroke-width="1.4"/>';
        for (var i = 0; i < rg.n; i++) {
          var a = (i / rg.n) * Math.PI * 2 + ri * 0.4;
          out += T(cx + rg.rx * Math.cos(a), cy + ry * Math.sin(a), rg.fs, rg.c, g, 120 + ri * 120 + i * 18);
        }
      });
      return out;
    },

    /* 25 鸡蛋 — egg filled with 枚 matrix */
    eggMatrix: function (W, H, P, g, uid, top) {
      var span = H * 0.95 - top;
      var b = Math.min(H * 0.265, span * 0.47);
      var a = Math.min(W * 0.255, b * 0.86);
      var cx = W * 0.5, cy = top + span * 0.54, out = '', i;
      var pts = [];
      for (i = 0; i <= 72; i++) {
        var t = (i / 72) * Math.PI * 2, yy = Math.sin(t);
        var wf = 1 - 0.16 * ((yy + 1) / 2);
        pts.push((cx + Math.cos(t) * a * wf).toFixed(1) + ' ' + (cy - yy * b).toFixed(1));
      }
      out += '<path class="fade" style="--d:90ms" d="M ' + pts.join(' L ') + ' Z" fill="#FFF8EA" stroke="#16130F" stroke-width="2.6"/>';
      var fs = W * 0.05, cols = 10;
      var rows = Math.round(2 * b / fs);
      for (var r = 0; r < rows; r++) {
        var y = cy + b - (r + 0.5) * (2 * b / rows);
        var ny = (cy - y) / b;
        var hw = a * Math.sqrt(Math.max(0, 1 - ny * ny)) * (1 - 0.16 * ((ny + 1) / 2));
        for (var c = 0; c < cols; c++) {
          var x = cx - a + (c + 0.5) * (2 * a / cols);
          if (Math.abs(x - cx) <= hw - fs * 0.46) {
            var col = ((r * cols + c) % 11 === 5) ? '#E03B27' : '#16130F';
            out += T(x, y, fs * 0.92, col, g, 170 + r * 55 + c * 12);
          }
        }
      }
      return out;
    },

    /* 26 猪肉 — balance: 头 vs 象 */
    balance: function (W, H, P, g, uid, top) {
      var span = H * 0.95 - top, cx = W * 0.5;
      var beamY = top + span * 0.03, baseY = H * 0.92, py = top + span * 0.61, out = '';
      out += '<line class="fade" style="--d:100ms" x1="' + (cx - W * 0.2) + '" y1="' + baseY + '" x2="' + (cx + W * 0.2) + '" y2="' + baseY + '" stroke="' + P.line + '" stroke-width="3"/>';
      out += '<rect class="fade" style="--d:100ms" x="' + (cx - W * 0.011) + '" y="' + beamY + '" width="' + (W * 0.022) + '" height="' + (baseY - beamY) + '" fill="' + P.line + '"/>';
      out += '<circle class="fade" style="--d:160ms" cx="' + cx + '" cy="' + beamY + '" r="' + (W * 0.025) + '" fill="' + P.line + '"/><circle class="fade" style="--d:160ms" cx="' + cx + '" cy="' + beamY + '" r="' + (W * 0.009) + '" fill="' + P.g[1] + '"/>';
      out += '<line class="fade" style="--d:160ms" x1="' + (W * 0.09) + '" y1="' + beamY + '" x2="' + (W * 0.91) + '" y2="' + beamY + '" stroke="' + P.line + '" stroke-width="4" stroke-linecap="round"/>';
      var px1 = W * 0.26, px2 = W * 0.74, panW = W * 0.255;
      [px1, px2].forEach(function (px, k) {
        out += '<line class="fade" style="--d:' + (240 + k * 100) + 'ms" x1="' + (px - panW * 0.42) + '" y1="' + beamY + '" x2="' + (px - panW * 0.42) + '" y2="' + (py - panW * 0.12) + '" stroke="' + P.line + '" stroke-opacity=".55" stroke-width="1.3"/>';
        out += '<line class="fade" style="--d:' + (240 + k * 100) + 'ms" x1="' + (px + panW * 0.42) + '" y1="' + beamY + '" x2="' + (px + panW * 0.42) + '" y2="' + (py - panW * 0.12) + '" stroke="' + P.line + '" stroke-opacity=".55" stroke-width="1.3"/>';
        out += '<path class="fade" style="--d:' + (300 + k * 100) + 'ms" d="M ' + (px - panW / 2) + ' ' + (py - panW * 0.12) + ' A ' + (panW / 2) + ' ' + (panW * 0.18) + ' 0 0 0 ' + (px + panW / 2) + ' ' + (py - panW * 0.12) + ' Z" fill="' + P.line + '" opacity=".92"/>';
      });
      var fs = W * 0.058, rows = 4, step = fs * 1.02;
      for (var r = 0; r < rows; r++) {
        var yy = py - panW * 0.24 - r * step;
        for (var c = 0; c < 3; c++) {
          var ox = (c - 1) * step * 1.06;
          out += T(px1 + ox, yy, fs, P.g[1], g, 320 + r * 70 + c * 20);
          out += T(px2 + ox, yy, fs, P.g[0], g, 350 + r * 70 + c * 20);
        }
      }
      return out;
    },

    /* 27 牛肉 — nine-grid hotpot of 卷 */
    grid9: function (W, H, P, g, uid, top) {
      var x = W * 0.13, y = Math.max(top, H * 0.34), w = W * 0.74, h = Math.max(H * 0.3, H * 0.95 - y), out = '';
      out += '<rect class="fade" style="--d:120ms" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (W * 0.035) + '" fill="none" stroke="' + P.line + '" stroke-width="2.8"/>';
      for (var k = 1; k < 3; k++) {
        out += '<line class="fade" style="--d:' + (160 + k * 40) + 'ms" x1="' + (x + w * k / 3) + '" y1="' + y + '" x2="' + (x + w * k / 3) + '" y2="' + (y + h) + '" stroke="' + P.line + '" stroke-width="2.2"/>';
        out += '<line class="fade" style="--d:' + (160 + k * 40) + 'ms" x1="' + x + '" y1="' + (y + h * k / 3) + '" x2="' + (x + w) + '" y2="' + (y + h * k / 3) + '" stroke="' + P.line + '" stroke-width="2.2"/>';
      }
      var cw = w / 3, ch = h / 3, fs = Math.min(cw, ch) * 0.235;
      for (var r = 0; r < 3; r++) {
        for (var c = 0; c < 3; c++) {
          var idx = r * 3 + c, col = ['#FFF8EA', '#F5B82E'][idx % 2];
          for (var rr = 0; rr < 3; rr++) {
            for (var cc = 0; cc < 3; cc++) {
              out += T(x + cw * c + cw * (0.22 + cc * 0.28), y + ch * r + ch * (0.24 + rr * 0.26), fs, col, g, 180 + idx * 70 + (rr * 3 + cc) * 14);
            }
          }
        }
      }
      return out;
    },

    /* 28 香蕉 — lake rings of 根 */
    lakeRings: function (W, H, P, g, uid, top) {
      var span = H * 0.95 - top, cx = W * 0.5, cy = top + span * 0.5;
      var rx0 = W * 0.2, ry0 = Math.min(H * 0.085, span * 0.2), out = '';
      out += '<ellipse class="fade" style="--d:90ms" cx="' + cx + '" cy="' + cy + '" rx="' + rx0 + '" ry="' + ry0 + '" fill="' + P.g[1] + '"/>';
      out += '<g class="fade" style="--d:220ms" fill="none" stroke="' + P.line + '" stroke-width="1.8" opacity=".6"><path d="M ' + (cx - rx0 * 0.55) + ' ' + (cy - ry0 * 0.12) + ' q ' + (rx0 * 0.14) + ' -' + (ry0 * 0.35) + ' ' + (rx0 * 0.28) + ' 0 t ' + (rx0 * 0.28) + ' 0"/><path d="M ' + (cx - rx0 * 0.32) + ' ' + (cy + ry0 * 0.32) + ' q ' + (rx0 * 0.14) + ' -' + (ry0 * 0.32) + ' ' + (rx0 * 0.28) + ' 0 t ' + (rx0 * 0.28) + ' 0"/></g>';
      var ks = [1.35, 1.7, 2.05, 2.4], fs = W * 0.044;
      ks.forEach(function (k, ri) {
        var rx = rx0 * k, ry = ry0 * k;
        var per = Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry)));
        var n = Math.round(per / (fs * 1.04));
        var col = [P.g[1], P.g[0], P.g[0], P.g[3]][ri];
        out += '<ellipse class="fade" style="--d:' + (ri * 100 + 70) + 'ms" cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="' + P.line + '" stroke-opacity=".22" stroke-width="1.5"/>';
        for (var i = 0; i < n; i++) {
          var a = (i / n) * Math.PI * 2 + ri * 0.5;
          var c2 = (ri === 3) ? [P.g[0], P.g[1]][i % 2] : col;
          out += T(cx + rx * Math.cos(a), cy + ry * Math.sin(a), fs, c2, g, 140 + ri * 120 + i * 16);
        }
      });
      return out;
    },

    /* 29 苹果 — ladder tower of 个 into night sky */
    ladderTower: function (W, H, P, g, uid, top) {
      var out = '', rnd = prng(41), i, cx = W * 0.5;
      var base = H * 0.93, span = base - top;
      for (i = 0; i < 66; i++) {
        out += '<circle class="fade" style="--d:' + Math.round(rnd() * 500) + 'ms" cx="' + (rnd() * W).toFixed(1) + '" cy="' + (rnd() * H * 0.6).toFixed(1) + '" r="' + (0.7 + rnd() * 1.7).toFixed(1) + '" fill="' + (rnd() > 0.7 ? '#F5B82E' : '#FFF8EA') + '" opacity="' + (0.3 + rnd() * 0.5).toFixed(2) + '"/>';
      }
      out += '<circle class="fade" style="--d:140ms" cx="' + (W * 0.76) + '" cy="' + (top + W * 0.1) + '" r="' + (W * 0.115) + '" fill="' + P.sun + '"/>';
      var c1 = top + span * 0.55, c2 = top + span * 0.18;
      out += '<g class="fade" style="--d:360ms" fill="#FFF8EA"><ellipse cx="' + (W * 0.2) + '" cy="' + c1 + '" rx="' + (W * 0.17) + '" ry="' + (H * 0.025) + '"/><ellipse cx="' + (W * 0.34) + '" cy="' + (c1 + H * 0.014) + '" rx="' + (W * 0.11) + '" ry="' + (H * 0.02) + '"/><ellipse cx="' + (W * 0.82) + '" cy="' + c2 + '" rx="' + (W * 0.15) + '" ry="' + (H * 0.023) + '"/></g>';
      var rows = 10, fsArr = [], sum = 0, f;
      for (i = 0; i < rows; i++) { f = W * (0.082 - i * 0.0038); fsArr.push(f); sum += f * 0.98; }
      var avail = Math.max(W * 0.4, base - top - 4), sc = sum > avail ? avail / sum : 1, y = base;
      for (i = 0; i < rows; i++) {
        f = fsArr[i] * sc;
        y -= f * 0.98;
        var count = rows - i, step = Math.min(f * 1.03, W * 0.9 / count), sx = cx - (count - 1) * step / 2;
        var col = [P.g[0], P.g[0], P.g[1], P.g[2], P.g[0]][i % 5];
        for (var k = 0; k < count; k++) out += T(sx + k * step, y + f * 0.5, f, col, g, 150 + i * 60 + k * 22);
      }
      return out;
    }
  };

  /* ------------------------------------------------------------------
     RENDER 29 SCREENS
     ------------------------------------------------------------------ */
  var host = $('#screens');
  host.innerHTML = DATA.map(function (d, i) {
    var no = pad2(i + 1);
    return '<article class="screen cat" id="s' + no + '" data-tone="' + d.tone + '" data-vis="' + d.vis + '" aria-label="' + no + ' ' + d.name + '">' +
      '<section class="field">' +
        '<header class="top"><span class="brand">FD事业T</span><span class="top-meta">2026 年度数据回顾</span><span class="idx">' + no + ' / 29</span></header>' +
        '<div class="headline">' +
          '<p class="kicker">' + d.kicker + '</p>' +
          '<h1>' + d.name + '</h1>' +
          '<p class="sub">' + d.sub + '</p>' +
        '</div>' +
        '<svg class="vis" aria-hidden="true"></svg>' +
      '</section>' +
      '<section class="meta">' +
        '<div class="meta__brand"><span class="brand">FD事业T</span><span>2026 年度数据回顾</span></div>' +
        '<div class="meta__lab"><span>' + d.lab + '</span></div>' +
        '<div class="figure"><span class="num">' + d.num + '</span><span class="unit">' + d.unit + '</span></div>' +
        '<p class="analogy">' + d.line + '</p>' +
        '<p class="foot">' + d.foot + '</p>' +
      '</section>' +
    '</article>';
  }).join('');

  var screens = $$('.screen.cat');

  /* ------------------------------------------------------------------
     SUMMARY · wall + summit tower
     ------------------------------------------------------------------ */
  var WALL = [
    ['饼干', '114.2', '片'], ['冷冻蔬菜', '77.6', '斤'], ['泡菜', '4.86', '缸'],
    ['包装面', '18.7', '袋'], ['拉面', '18.1', '袋'], ['粉条', '26.3', '顿'],
    ['速冻点心类', '12.7', '块'], ['鱼肉制品', '32.5', '车'], ['鸡肉制品', '8.68', '柜'],
    ['鱼排', '8.79', '片'], ['虾排', '8.78', '片'], ['出口用油', '2.95', '桶'],
    ['冷冻水果', '3.82', '颗'], ['食用油', '24.6', '升'], ['面粉', '1.02', '个'],
    ['大米', '2.73', '碗'], ['盐', '1.67', '粒'], ['白糖', '1.54', '勺'],
    ['酱油', '5.96', '瓶'], ['牛奶', '46.8', '盒'], ['鸡腿', '40.9', '只'],
    ['整鸡', '0.91', '只'], ['翅根', '3.37', '根'], ['翅中', '0.89', '个'],
    ['鸡蛋', '95.7', '枚'], ['猪肉', '0.35', '头'], ['牛肉', '1.58', '卷'],
    ['香蕉', '26.0', '根'], ['苹果', '8.32', '个']
  ];
  var MAXW = 114.2;

  (function buildWall() {
    var grid = $('#wallGrid');
    if (!grid) return;
    grid.innerHTML = WALL.map(function (w, i) {
      var pct = (Math.sqrt(parseFloat(w[1]) / MAXW) * 100).toFixed(1);
      var topCls = parseFloat(w[1]) >= 70 ? ' class="top"' : '';
      return '<li' + topCls + ' style="--i:' + i + '"><span class="wall__no">' + pad2(i + 1) + '</span>' +
        '<span class="wall__name">' + w[0] + '</span>' +
        '<span class="wall__val"><span class="wall__num" data-raw="' + w[1] + '">' + w[1] + '</span><small>座</small></span>' +
        '<span class="wall__bar"><i style="--w:' + pct + '%;--i:' + i + '"></i></span></li>';
    }).join('');
  })();

  function SUMMIT(W, H, P) {
    var out = '', rnd = prng(77), i, k;
    for (i = 0; i < 110; i++) {
      out += '<circle class="fade" style="--d:' + Math.round(rnd() * 620) + 'ms" cx="' + (rnd() * W).toFixed(1) + '" cy="' + (rnd() * H * 0.68).toFixed(1) + '" r="' + (0.6 + rnd() * 1.8).toFixed(1) + '" fill="' + (rnd() > 0.75 ? '#F5B82E' : '#FFF8EA') + '" opacity="' + (0.25 + rnd() * 0.55).toFixed(2) + '"/>';
    }
    out += '<circle class="fade" style="--d:120ms" cx="' + (W * 0.5) + '" cy="' + (H * 0.57) + '" r="' + (W * 0.2) + '" fill="' + P.sun + '"/>';
    var ground = H * 0.9;
    out += '<line class="fade" style="--d:560ms" x1="0" y1="' + ground + '" x2="' + W + '" y2="' + ground + '" stroke="#FFF8EA" stroke-opacity=".32" stroke-width="1.4"/>';
    // tiny Everest at bottom-left
    var ex = W * 0.155, eh = Math.max(14, H * 0.035), ew = eh * 0.9;
    out += '<path class="fade" style="--d:720ms" d="M ' + (ex - ew) + ' ' + ground + ' L ' + ex + ' ' + (ground - eh) + ' L ' + (ex + ew) + ' ' + ground + ' Z" fill="#FFF8EA"/>';
    out += '<path class="fade" style="--d:720ms" d="M ' + (ex - ew * 0.42) + ' ' + (ground - eh * 0.58) + ' L ' + ex + ' ' + (ground - eh) + ' L ' + (ex + ew * 0.42) + ' ' + (ground - eh * 0.58) + ' L ' + (ex + ew * 0.15) + ' ' + (ground - eh * 0.66) + ' L ' + ex + ' ' + (ground - eh * 0.56) + ' L ' + (ex - ew * 0.15) + ' ' + (ground - eh * 0.66) + ' Z" fill="#E03B27"/>';
    // 29 glyph strata tower
    var n = 29, baseW = W * 0.31, topW = W * 0.045, towerH = H * 0.76, bandH = towerH / n;
    var cols = ['#FFF8EA', '#F5B82E', '#E03B27', '#2E6B45', '#FFF8EA', '#F5B82E'];
    for (i = 0; i < n; i++) {
      var t = i / (n - 1);
      var bw = baseW * (1 - t) + topW * t;
      var bx = W * 0.5 - bw / 2;
      var by = ground - (i + 1) * bandH;
      var fill = cols[i % cols.length];
      var d = 160 + i * 18;
      out += '<rect class="fade" style="--d:' + d + 'ms" x="' + bx.toFixed(1) + '" y="' + (by + 0.6).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(1, bandH - 1.2).toFixed(1) + '" fill="' + fill + '"/>';
      var fs = bandH * 0.84;
      var cnt = Math.max(1, Math.floor(bw / (fs * 1.02)));
      var fg = (fill === '#FFF8EA' || fill === '#F5B82E') ? '#16130F' : '#FFF8EA';
      for (k = 0; k < cnt; k++) {
        var gx = bx + (bw / cnt) * (k + 0.5);
        out += T(gx, by + bandH * 0.53, fs, fg, WALL[i][2], d + 50 + k * 6);
      }
    }
    // clouds crossing tower
    out += '<g class="fade" style="--d:760ms" fill="#FFF8EA"><ellipse cx="' + (W * 0.34) + '" cy="' + (H * 0.44) + '" rx="' + (W * 0.22) + '" ry="' + (H * 0.02) + '"/><ellipse cx="' + (W * 0.52) + '" cy="' + (H * 0.455) + '" rx="' + (W * 0.16) + '" ry="' + (H * 0.017) + '"/><ellipse cx="' + (W * 0.72) + '" cy="' + (H * 0.35) + '" rx="' + (W * 0.15) + '" ry="' + (H * 0.016) + '"/></g>';
    return out;
  }

  /* ------------------------------------------------------------------
     PAINT + FIT
     ------------------------------------------------------------------ */
  function fitFigure(scope) {
    if (!scope) return;
    var fig = $('.figure', scope), num = fig && $('.num', fig), unit = fig && $('.unit', fig);
    if (!fig || !num || !unit) return;
    num.style.fontSize = '';
    var avail = fig.clientWidth;
    if (!avail) return;
    // 量宽一律按最终值（滚动计数中当前文字更短，不能拿它当宽度依据）
    var raw = num.getAttribute('data-raw') || num.textContent;
    var live = num.textContent;
    var swapped = false;
    if (raw && live !== raw) { num.textContent = raw; swapped = true; }
    var gap = parseFloat(getComputedStyle(fig).columnGap) || 0;
    // offsetWidth 为取整后的布局宽度（不受放大动画 transform 影响），留 1.5px 余量防亚像素换行
    var unitExtra = gap + (parseFloat(getComputedStyle(unit).marginLeft) || 0) + unit.offsetWidth + 1.5;
    var fs = parseFloat(getComputedStyle(num).fontSize);
    for (var pass = 0; pass < 5; pass++) {
      var w = num.offsetWidth;
      if (!fs || !w) break;
      if (w + unitExtra <= avail) break;
      fs = fs * (Math.max(40, avail - unitExtra) / w) * 0.985;
      num.style.fontSize = fs.toFixed(2) + 'px';
    }
    if (swapped) num.textContent = live;
  }
  function fitTitle(scope) {
    if (!scope) return;
    var h = $('.headline > h1', scope);
    if (!h) return;
    h.style.fontSize = '';
    var avail = h.parentElement.clientWidth;
    var w = h.getBoundingClientRect().width;
    if (w > avail + 0.5) {
      var fs = parseFloat(getComputedStyle(h).fontSize);
      h.style.fontSize = (fs * (avail / w) * 0.99).toFixed(2) + 'px';
    }
  }
  // 封面兜底：桌面矮窗口或字体度量不同时，正文块会溢出 flex 居中区压到顶部品牌/底部演员表。
  // 直接量首尾子元素的真实间距（scrollHeight 对负向溢出不准），超出就整体等比缩到可用高度内。
  function fitCover() {
    var body = $('.cover__body');
    if (!body || body.children.length < 2) return;
    body.style.transform = '';
    // 只兜底桌面版式：手机竖屏与矮横屏各走独立版式，不参与缩放
    if (!(window.matchMedia && window.matchMedia('(min-width:900px)').matches)) return;
    var avail = body.clientHeight;
    var first = body.children[0].getBoundingClientRect();
    var last = body.children[body.children.length - 1].getBoundingClientRect();
    var need = last.bottom - first.top;
    if (!avail || !need) return;
    var s = Math.min(1, avail / need);
    if (s < 0.995) body.style.transform = 'scale(' + (s * 0.98).toFixed(4) + ')';
  }

  /* ------------------------------------------------------------------
     COUNT-UP · 巨数从 0 滚到目标值（与 CSS 放大动画同时进行）
     ------------------------------------------------------------------ */
  var REDUCED = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var COUNT_DELAY = 0.12, COUNT_DUR = 0.92;

  function parseCount(str) {
    var t = String(str).replace(/[,\s]/g, '');
    if (!/^\d+(\.\d+)?$/.test(t)) return null;
    var dot = t.indexOf('.');
    return { to: parseFloat(t), dec: dot < 0 ? 0 : t.length - dot - 1, raw: String(str).trim() };
  }
  function fmtCount(v, dec) {
    var s = dec > 0 ? v.toFixed(dec) : String(Math.round(v));
    var p = s.split('.');
    p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return p.join('.');
  }
  function countUp(el, delay, dur) {
    if (!el || REDUCED) return;
    var meta = parseCount(el.getAttribute('data-raw') || el.textContent);
    if (!meta) return;
    var token = (el.__cnt || 0) + 1;
    el.__cnt = token;
    var start = performance.now() + (delay || 0) * 1000;
    el.textContent = fmtCount(0, meta.dec);
    function step(now) {
      if (el.__cnt !== token) return;
      if (now < start) { requestAnimationFrame(step); return; }
      var t = Math.min(1, (now - start) / ((dur || 0.9) * 1000));
      if (t >= 1) { el.textContent = meta.raw; return; }
      var e = 1 - Math.pow(1 - t, 4);
      el.textContent = fmtCount(meta.to * e, meta.dec);
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function armCounts(scope) {
    var num = scope && $('.figure .num', scope);
    if (!num) return;
    if (!num.getAttribute('data-raw')) num.setAttribute('data-raw', num.textContent.trim());
    countUp(num, COUNT_DELAY, COUNT_DUR);
  }

  var paintedCat = [], paintedSum = false;

  function paintScreen(i) {
    var s = screens[i];
    if (!s) return false;
    var d = DATA[i];
    var field = $('.field', s);
    var W = field.clientWidth, H = field.clientHeight;
    if (W < 10 || H < 10) return false;
    var svg = $('.vis', s);
    var head = $('.headline', s);
    var safeY = head ? Math.max(120, head.getBoundingClientRect().bottom - field.getBoundingClientRect().top + 10) : H * 0.32;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    var fn = VIS[d.vis];
    if (fn) svg.innerHTML = fn(W, H, PAL[d.tone], d.glyph, 'v' + i, safeY);
    fitFigure(s);
    fitTitle(s);
    paintedCat[i] = true;
    return true;
  }
  function paintSum() {
    var sf = $('#sumField');
    if (!sf) return false;
    var sw = sf.clientWidth, sh = sf.clientHeight;
    if (sw < 10 || sh < 10) return false;
    var svg2 = $('#sumVis');
    svg2.setAttribute('viewBox', '0 0 ' + sw + ' ' + sh);
    svg2.innerHTML = SUMMIT(sw, sh, PAL.night);
    fitFigure($('.sumhero'));
    fitTitle($('.sumhero'));
    paintedSum = true;
    return true;
  }
  // 重排/字体就绪时只重画已经画过的屏（未进入过视口的屏保持空壳，等预热观察者）
  function paintAll() {
    screens.forEach(function (s, i) { if (paintedCat[i]) paintScreen(i); });
    if (paintedSum) paintSum();
    fitCover();
  }

  /* ------------------------------------------------------------------
     OBSERVERS + PROGRESS
     ------------------------------------------------------------------ */
  var hasIO = 'IntersectionObserver' in window;
  if (hasIO) {
    // 预热：进入视口前 80% 视口高度才生成该屏的 SVG 装置，首屏不再一次性创建 2,300 个字形节点
    var ioWarm = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        if (el.classList.contains('sumhero')) {
          if (paintedSum || paintSum()) ioWarm.unobserve(el);
          return;
        }
        var i = screens.indexOf(el);
        if (i >= 0 && (paintedCat[i] || paintScreen(i))) ioWarm.unobserve(el);
      });
    }, { rootMargin: '80% 0px 80% 0px' });
    screens.forEach(function (s) { ioWarm.observe(s); });
    $('.sumhero') && ioWarm.observe($('.sumhero'));

    var ioIn = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var t = en.target;
          // 兜底：若预热观察者尚未画这屏（极快的跳转），入场前当场补画并适配
          if (t.classList.contains('sumhero')) {
            if (!paintedSum) paintSum();
          } else {
            var ti = screens.indexOf(t);
            if (ti >= 0 && !paintedCat[ti]) paintScreen(ti);
          }
          t.classList.add('in');
          armCounts(t);
          ioIn.unobserve(t);
        }
      });
    }, { threshold: 0.22, rootMargin: '0px 0px -4% 0px' });
    screens.forEach(function (s) { ioIn.observe(s); });
    $('.sumhero') && ioIn.observe($('.sumhero'));

    /* 离屏回收：滚远后释放该屏装置的字形节点，控制常驻 DOM；回滚时由 ioWarm 重画。
       120% 视口外才回收（比预热的 80% 更远），避免刚回收又立刻重画。
       .in 不移除、ioIn 已 unobserve，回滚看到的是静止终值，不会重播数字滚动。 */
    var ioRecycle = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) return;
        var el = en.target, i, svg;
        if (el.classList.contains('sumhero')) {
          if (!paintedSum) return;
          svg = $('#sumVis');
          if (svg) svg.innerHTML = '';
          paintedSum = false;
          ioWarm.observe(el);
          return;
        }
        i = screens.indexOf(el);
        if (i < 0 || !paintedCat[i]) return;
        svg = $('.vis', el);
        if (svg) svg.innerHTML = '';
        paintedCat[i] = false;
        ioWarm.observe(el);
      });
    }, { rootMargin: '120% 0px 120% 0px' });
    screens.forEach(function (s) { ioRecycle.observe(s); });
    $('.sumhero') && ioRecycle.observe($('.sumhero'));

    var wallEl = $('#wall');
    if (wallEl) {
      var ioWall = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            wallEl.classList.add('in');
            $$('.wall__num', wallEl).forEach(function (el, i) {
              countUp(el, 0.08 + i * 0.024, 0.72);
            });
            ioWall.unobserve(wallEl);
          }
        });
      }, { threshold: 0.12 });
      ioWall.observe(wallEl);
    }
  } else {
    screens.forEach(function (s, i) { s.classList.add('in'); paintScreen(i); });
    $('.sumhero') && $('.sumhero').classList.add('in');
    if ($('.sumhero')) paintSum();
    $('#wall') && $('#wall').classList.add('in');
  }

  var progress = $('#progress'), rafP = 0;
  function onScroll() {
    if (rafP) return;
    rafP = requestAnimationFrame(function () {
      rafP = 0;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0).toFixed(4) + ')';
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  var rz = 0;
  window.addEventListener('resize', function () {
    cancelAnimationFrame(rz);
    rz = requestAnimationFrame(function () {
      paintAll();
      onScroll();
    });
  });

  function init() {
    $$('.figure .num').forEach(function (n) {
      if (!n.getAttribute('data-raw')) n.setAttribute('data-raw', n.textContent.trim());
    });
    if (!hasIO) paintAll();
    fitCover();
    countUp($('.cover__29'), 0.22, 0.92);
    onScroll();
    window.addEventListener('load', function () { paintAll(); onScroll(); });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { paintAll(); onScroll(); });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

})();
