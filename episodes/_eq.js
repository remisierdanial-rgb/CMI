/* CMI Equity Series — Module 4 (Pro Style & Strategy) scene library.
 * Builds on _lib.js (L). Cues are { t: Malay subtitle, en: English narration }.
 * All price data is generated deterministically from key points and is FICTIONAL.
 * Every number quoted in narration is computed from the same data, so chart and words agree.
 */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('./_lib.js');
  const E = {};
  const r2 = x => Math.round(x * 100) / 100;
  const f2 = x => r2(x).toFixed(2);
  const RM = x => 'RM' + f2(x);
  const fmtN = x => Math.round(x).toLocaleString('en-US');
  E.r2 = r2; E.f2 = f2; E.RM = RM; E.fmtN = fmtN;
  E.Q = arr => arr.map(p => Array.isArray(p) ? { t: p[0], en: p[1] } : p);
  E.chk = (c, msg) => { if (!c) throw new Error('data check failed: ' + msg); };

  /* header identity (matches reference: badge + module line + institute line) */
  E.ep = o => Object.assign({ intro: 2.7, badge: 'M4', hl1: 'MODUL 4 · PRO STYLE & STRATEGY', hl2: 'CAPITAL MARKET INSTITUTE · EQUITY SERIES' }, o);

  /* ----------------------------------------------------------- data generation */
  function rng(seed) { let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
  /* closes through key points [[i, price], ...] with seeded noise */
  E.path = (keys, seed = 7, noise = .006) => {
    const R = rng(seed), n = keys[keys.length - 1][0] + 1, out = [];
    for (let k = 0; k < keys.length - 1; k++) {
      const [i0, p0] = keys[k], [i1, p1] = keys[k + 1];
      for (let i = i0; i < i1; i++) { const f = (i - i0) / (i1 - i0), base = p0 + (p1 - p0) * f; out[i] = i === i0 ? p0 : base * (1 + (R() - .5) * 2 * noise); }
    }
    out[n - 1] = keys[keys.length - 1][1];
    return out.map(r2);
  };
  /* OHLC from closes: open = previous close (optional gaps), wicks seeded */
  E.ohlc = (closes, o = {}) => {
    const R = rng(o.seed || 11), wick = o.wick || .006, start = o.open || closes[0] * (1 - .004);
    return closes.map((c, i) => {
      let op = i === 0 ? start : closes[i - 1]; if (o.gaps && o.gaps[i] !== undefined) op = o.gaps[i];
      op = r2(op);
      const ov = o.over && o.over[i] || {};
      const hi = ov.h !== undefined ? ov.h : r2(Math.max(op, c) * (1 + R() * wick) + .005);
      const lo = ov.l !== undefined ? ov.l : r2(Math.min(op, c) * (1 - R() * wick) - .005);
      return [op, Math.max(hi, op, c), Math.min(lo, op, c), c];
    });
  };
  E.vols = (n, base, seed = 5, spikes = {}, jitter = .35) => {
    const R = rng(seed); const v = [];
    for (let i = 0; i < n; i++) v.push(Math.round(base * (1 + (R() - .5) * 2 * jitter) * (spikes[i] || 1) / 1000) * 1000);
    return v;
  };
  E.sma = (closes, n) => closes.map((_, i) => i < n - 1 ? null : r2(closes.slice(i - n + 1, i + 1).reduce((a, b) => a + b, 0) / n));
  /* Wilder RSI (J. Welles Wilder Jr., 1978): smoothed average gain / loss */
  E.rsi = (closes, n = 14) => {
    const out = closes.map(() => null); let g = 0, l = 0;
    for (let i = 1; i <= n && i < closes.length; i++) { const d = closes[i] - closes[i - 1]; if (d > 0) g += d; else l -= d; }
    g /= n; l /= n; if (closes.length > n) out[n] = l === 0 ? 100 : 100 - 100 / (1 + g / l);
    for (let i = n + 1; i < closes.length; i++) { const d = closes[i] - closes[i - 1]; g = (g * (n - 1) + Math.max(d, 0)) / n; l = (l * (n - 1) + Math.max(-d, 0)) / n; out[i] = l === 0 ? 100 : 100 - 100 / (1 + g / l); }
    return out;
  };
  const niceStep = r => { const raw = r / 5, p = Math.pow(10, Math.floor(Math.log10(raw))); for (const k of [1, 2, 2.5, 5, 10]) if (k * p >= raw) return k * p; return 10 * p; };
  E.range = (cand, extra = [], padF = .08) => {
    let lo = Math.min(...cand.map(c => c[2]), ...extra), hi = Math.max(...cand.map(c => c[1]), ...extra), pad = (hi - lo) * padF;
    lo -= pad; hi += pad; const step = niceStep(hi - lo); return { yMin: lo, yMax: hi, step };
  };
  E.hi = (cand, a = 0, b = cand.length - 1) => Math.max(...cand.slice(a, b + 1).map(c => c[1]));
  E.lo = (cand, a = 0, b = cand.length - 1) => Math.min(...cand.slice(a, b + 1).map(c => c[2]));
  E.argHi = (cand, a = 0, b = cand.length - 1) => { let k = a; for (let i = a; i <= b; i++) if (cand[i][1] > cand[k][1]) k = i; return k; };
  E.argLo = (cand, a = 0, b = cand.length - 1) => { let k = a; for (let i = a; i <= b; i++) if (cand[i][2] < cand[k][2]) k = i; return k; };

  /* --------------------------------------------------------------- scenes */
  /* chart scene: heading + candlestick panel (+ optional side panel).
     o.rev = [[uptoIndex, cueK, delay, rate], ...]; o.ann(ch, S, C, A) adds annotations */
  E.chart = o => ({
    label: o.label, cues: o.cues, hold: o.hold || .4, build(S, C) {
      const A = (k, d = 0) => S.at(k, d);
      if (o.title) S.heading(o.kicker || '', o.title, A(0, -.3));
      const side = !!o.side, y = o.title ? 150 : 21, h = o.h || (o.title ? 640 : 770), w = o.w || (side ? 1260 : 1800);
      const rg = E.range(o.cand, o.extra || [], o.padF);
      const ch = S.chart({ name: o.label, x: 60, y, w, h, candles: o.cand, yMin: o.yMin ?? rg.yMin, yMax: o.yMax ?? rg.yMax, step: o.step || rg.step, dec: o.dec ?? 2, slots: o.slots || o.cand.length + 4,
        title: o.ptitle || 'STOCK ABC · DAILY · FICTIONAL ILLUSTRATION', titleR: o.titleR, at: A(0, -.2), vol: o.vol, volH: o.vol ? (o.volH || 110) : 0, volLines: (o.volLines || []).map(v => Object.assign({}, v, { at: A(v.k || 0, v.d || 0) })),
        ma: (o.ma || []).map(m => Object.assign({}, m, { at: A(m.k || 0, m.d || 0) })), dim: o.dim });
      (o.rev || [[o.cand.length - 1, 0, .3, .05]]).forEach(r => ch.reveal(r[0], A(r[1], r[2] || 0), r[3] === undefined ? .06 : r[3]));
      if (o.ann) o.ann(ch, S, C, A);
      if (side) {
        const sd = o.side, p = S.el('', { x: 60 + w + 24, y, w: 1800 - w - 24, h, cls: 'panel' }, { at: A(0, -.1), dy: 10 });
        if (sd.kicker) S.el(`<div class="kicker" style="font-size:16px;${sd.kc ? 'color:' + sd.kc : ''}">${sd.kicker}</div>`, { x: 26, y: 26, parent: p });
        if (sd.title) S.el(`<div class="h3" style="font-size:26px;line-height:1.2">${sd.title}</div>`, { x: 26, y: 56, w: 1800 - w - 76, parent: p });
        if (sd.title) S.el('<div class="rule" style="width:80px"></div>', { x: 26, y: sd.ty || 132, parent: p });
        if (sd.items) S.bullets(sd.items.map(i => ({ t: i.t, c: i.c })), 26, sd.title ? (sd.ty || 132) + 28 : 70, 1800 - w - 76, sd.items.map(i => A(i.k || 0, i.d || 0)), { size: sd.size || 22, parent: p, check: sd.check });
        if (sd.calc) sd.calc.forEach((l, i) => S.el(`<div class="calc" style="font-size:${sd.fs || 21}px;white-space:pre">${l.t}</div>`, { x: 26, y: (sd.cy || 160) + i * (sd.lh || 44), parent: p }, { at: A(l.k || 0, l.d || 0), dy: 0, dx: -10 }));
        if (sd.note) S.el(`<div class="small" style="font-size:18px;color:${sd.note.c || '#9aa8be'}">${sd.note.t}</div>`, { x: 26, y: h - (sd.note.y || 110), w: 1800 - w - 76, parent: p }, { at: A(sd.note.k || 0, sd.note.d || 0) });
      }
      if (o.foot) S.el(`<div class="small" style="font-size:20px;color:${o.foot.c || '#9aa8be'}">${o.foot.t}</div>`, { x: 60, y: y + h + 10, w: 1800 }, { at: A(o.foot.k || 0, o.foot.d || 0) });
    }
  });

  /* several small charts side by side (each: {cand, vol, title, tag, tagc, k, d, ann}) */
  E.multi = o => ({
    label: o.label, cues: o.cues, hold: o.hold || .4, build(S, C) {
      const A = (k, d = 0) => S.at(k, d);
      S.heading(o.kicker || '', o.title, A(0, -.3));
      const n = o.panels.length, gap = 24, w = (1800 - gap * (n - 1)) / n, h = o.h || 520;
      o.panels.forEach((p, i) => {
        const x = 60 + i * (w + gap), rg = E.range(p.cand, p.extra || []);
        const ch = S.chart({ name: o.label + i, x, y: 150, w, h, candles: p.cand, yMin: rg.yMin, yMax: rg.yMax, step: p.step || rg.step, dec: p.dec ?? 2, slots: p.slots || p.cand.length + 2, title: p.title, at: A(p.k || 0, (p.d || 0) - .3), vol: p.vol, volH: p.vol ? (p.volH || 90) : 0, ma: (p.ma || []).map(m => Object.assign({}, m, { at: A(m.k ?? p.k ?? 0, m.d || 0) })) });
        ch.pr = 84; ch.pw = w - ch.pl - ch.pr; ch.cw = ch.pw / ch.slots;
        ch.reveal(p.cand.length - 1, A(p.k || 0, p.d || 0), p.rate || .05);
        if (p.ann) p.ann(ch, S, C, A);
        if (p.tag) S.el(`<span class="tag" style="color:${p.tagc || C.amber};border-color:${p.tagc || C.amber}">${p.tag}</span>`, { x, y: 150 + h + 16 }, { at: A(p.tk ?? p.k ?? 0, p.td ?? 1.5) });
        if (p.cap) S.el(`<div class="small" style="font-size:21px;color:#d6deea">${p.cap}</div>`, { x, y: 150 + h + 62, w }, { at: A(p.tk ?? p.k ?? 0, (p.td ?? 1.5) + .3) });
      });
    }
  });

  /* RSI pane drawn as a schematic (values 0..100) under optional caption */
  E.rsiPanel = (S, C, vals, o) => {
    const v = vals.map((x, i) => [i, x]).filter(p => p[1] != null), n = vals.length - 1;
    const pts = v.map(([i, x]) => [i / n, x / 100]);
    return L.drawSchem(S, C, { x: o.x, y: o.y, w: o.w, h: o.h, k: o.k || 0, d: o.d || 0, dur: o.dur || 2, color: o.color || C.poi, title: o.title || 'RSI (14) · WILDER', pts, sw: 2.4, pad: 30,
      zones: o.zones || [], lines: o.lines || [{ y: .7, x1: 0, x2: 1, c: C.bear, label: '70', k: o.k || 0, d: .2 }, { y: .5, x1: 0, x2: 1, c: '#5f6e86', label: '50', k: o.k || 0, d: .2 }, { y: .3, x1: 0, x2: 1, c: C.bull, label: '30', k: o.k || 0, d: .2 }], labels: o.labels || [] });
  };

  /* oscillator pane aligned with a chart's candles (values 0..100), revealed with the candles */
  E.oscUnder = (S, C, ch, vals, o) => {
    const x0 = ch.o.x, w = ch.o.w, h = o.h || 200, y0 = o.y;
    const box = S.el('', { x: x0, y: y0, w, h, cls: 'panel' }, { at: o.at - .2, dy: 10 });
    S.el(`<div class="ptitle">${o.title || 'RSI (14) · WILDER'}</div>`, { x: 24, y: 14, parent: box });
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('width', w); s.setAttribute('height', h); s.style.position = 'absolute'; s.style.left = 0; s.style.top = 0; box.appendChild(s);
    const pt = 44, pb = 14, Y = v => pt + (100 - v) / 100 * (h - pt - pb), ax = ch.pl + ch.pw + 8;
    const lv = o.levels || [[70, C.bear], [50, '#5f6e86'], [30, C.bull]];
    S.anim(t => {
      let g = '';
      lv.forEach(([v, c]) => { g += `<line x1="${ch.pl}" x2="${ax}" y1="${Y(v)}" y2="${Y(v)}" stroke="${c}" stroke-dasharray="6 6" stroke-width="1.3" opacity=".8"/><text x="${ax + 14}" y="${Y(v) + 6}" font-family="JBM" font-size="15" fill="${c}">${v}</text>`; });
      (o.bands || []).forEach(b => { const p = ease2((t - b.at) / .5); if (p > 0) g += `<rect x="${ch.pl}" y="${Y(b.v2)}" width="${ch.pw * p}" height="${Y(b.v1) - Y(b.v2)}" fill="${b.c}" fill-opacity=".12"/>`; });
      let d = ''; vals.forEach((v, i) => { if (v == null || ch.cT[i] === undefined || t < ch.cT[i]) return; d += (d ? ' L' : 'M') + `${ch.X(i)},${Y(v)}`; });
      if (d) g += `<path d="${d}" fill="none" stroke="${o.c || C.poi}" stroke-width="2.4"/>`;
      (o.marks || []).forEach(m => { const p = ease2((t - m.at) / .4); if (p > 0) g += `<g opacity="${p}"><circle cx="${ch.X(m.i)}" cy="${Y(vals[m.i])}" r="7" fill="none" stroke="${m.c || C.amber}" stroke-width="2.2"/>${m.t ? `<text x="${ch.X(m.i) + (m.dx || 0)}" y="${Y(vals[m.i]) + (m.below ? 30 : -14)}" text-anchor="middle" font-family="JBM" font-weight="700" font-size="16" fill="${m.c || C.amber}">${esc2(m.t)}</text>` : ''}</g>`; });
      (o.segs || []).forEach(m => { const p = ease2((t - m.at) / .5); if (p > 0) g += `<line x1="${ch.X(m.i1)}" y1="${Y(vals[m.i1])}" x2="${ch.X(m.i1) + (ch.X(m.i2) - ch.X(m.i1)) * p}" y2="${Y(vals[m.i1]) + (Y(vals[m.i2]) - Y(vals[m.i1])) * p}" stroke="${m.c}" stroke-width="2.6"/>`; });
      s.innerHTML = g;
    });
    return box;
  };
  const esc2 = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

  /* screener mock: filter chips + results table (schematic, not a screenshot) */
  E.screener = o => ({
    label: o.label, cues: o.cues, hold: o.hold || .4, build(S, C) {
      const A = (k, d = 0) => S.at(k, d);
      S.heading(o.kicker || 'STOCK SCREENER', o.title, A(0, -.3));
      const p = S.el('', { x: 60, y: 150, w: 1800, h: o.h || 640, cls: 'panel' }, { at: A(0, -.1) });
      S.el(`<div class="ptitle">${o.ptitle || 'SCREENER · SCHEMATIC ILLUSTRATION · NOT A PLATFORM SCREENSHOT'}</div>`, { x: 26, y: 20, parent: p });
      let x = 26, yy = 60;
      o.filters.forEach(f => {
        const w = f.t.length * 11.5 + 40; if (x + w > 1770) { x = 26; yy += 52; }
        const d = S.el(`<span style="font:500 19px JBM;color:${f.c || '#dfe6f0'}">${f.t}</span>`, { x, y: yy, h: 40, parent: p, style: `border:1.4px solid ${(f.c || C.elec)}88;background:#0b1730;border-radius:20px;padding:8px 18px;white-space:nowrap` }, { at: A(f.k || 0, f.d || 0), dy: 0, scale: .1 });
        if (f.hl) S.hl(d, A(f.hl[0], f.hl[1] || 0), f.hl[2] !== undefined ? A(f.hl[2], f.hl[3] || 0) : null);
        x += w + 14;
      });
      if (o.count) S.el(`<div class="mono" style="font-size:19px;color:#9aa8be">${o.count.t}</div>`, { r: 30, y: 26, parent: p }, { at: A(o.count.k || 0, o.count.d || 0) });
      if (o.cols) {
        const ty = yy + 66;
        const tb = S.el(`<table class="t"><colgroup>${(o.colw || []).map(c => `<col style="width:${c}">`).join('')}</colgroup><thead><tr>${o.cols.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${o.rows.map(r => `<tr>${r.map((c, j) => `<td class="${j === 0 ? 'k' : ''}" style="font-size:${o.fs || 21}px;padding:11px 18px">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`, { x: 26, y: ty, w: 1748, parent: p }, { at: A(o.rowK || 0, (o.rowD || 0) - .3) });
        tb.querySelectorAll('tbody tr').forEach((tr, i) => {
          S.show(tr, { at: A(o.rowK || 0, (o.rowD || 0) + i * .18), dy: 0, dx: -10 });
          const st = (o.rowStyle || [])[i]; if (st) S.anim(t => { const q = t >= A(st.k, st.d || 0); tr.style.opacity = q && st.dim ? .3 : tr.style.opacity; if (q && st.hl) tr.classList.add('hl'); });
        });
      }
      if (o.note) S.el(`<div class="small" style="font-size:20px;color:${o.note.c || '#e8b44c'}">${o.note.t}</div>`, { x: 26, y: (o.h || 640) - 46, w: 1748, parent: p }, { at: A(o.note.k || 0, o.note.d || 0) });
    }
  });

  /* trading-plan / watchlist record card (key-value grid) */
  E.record = o => ({
    label: o.label, cues: o.cues, hold: o.hold || .5, build(S, C) {
      const A = (k, d = 0) => S.at(k, d);
      S.heading(o.kicker || '', o.title, A(0, -.3));
      const cols = o.ncol || 2, w = o.side ? 1100 : 1800, cw = (w - 40) / cols;
      const p = S.el('', { x: 60, y: 150, w, h: o.h || 620, cls: 'panel' }, { at: A(0, -.1) });
      if (o.ptitle) S.el(`<div class="ptitle">${o.ptitle}</div>`, { x: 26, y: 20, parent: p });
      const per = Math.ceil(o.rows.length / cols);
      o.rows.forEach((r, i) => {
        const c = Math.floor(i / per), rr = i % per;
        const d = S.el(`<div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:1px solid rgba(148,170,210,.08);padding:0 6px 10px"><span style="font:500 18px JBM;letter-spacing:1.2px;color:#5f6e86;text-transform:uppercase">${r[0]}</span><span style="font:600 ${o.fs || 27}px Inter;color:${r[2] || '#f1f5fb'}">${r[1]}</span></div>`, { x: 26 + c * cw, y: 66 + rr * (o.lh || 58), w: cw - 30, parent: p }, { at: A(r[3] || 0, r[4] || 0), dy: 0, dx: -10 });
        if (r[5]) S.hl(d, A(r[3] || 0, (r[4] || 0) + .4), A(r[5][0], r[5][1] || 0));
      });
      if (o.side) L.side(S, o.side, 1190, 150, 670, o.h || 620);
      if (o.note) S.el(`<div class="small" style="font-size:21px;color:${o.note.c || '#9aa8be'}">${o.note.t}</div>`, { x: 60, y: 150 + (o.h || 620) + 14, w: 1800 }, { at: A(o.note.k || 0, o.note.d || 0) });
    }
  });

  /* anatomy of a single candle (weekly) */
  E.anatomy = o => ({
    label: o.label, cues: o.cues, hold: o.hold || .4, build(S, C) {
      const A = (k, d = 0) => S.at(k, d);
      S.heading(o.kicker || '', o.title, A(0, -.3));
      const draw = (x0, cd, ks, col) => {
        const [op, hi, lo, cl] = cd.v, up = cl >= op, c = up ? C.bull : C.bear, sc = 560 / (cd.max - cd.min), Y = p => 170 + (cd.max - p) * sc;
        const svg = S.svg(x0, 0, 520, 800);
        S.anim(t => {
          const p = ease2((t - A(ks[0], ks[1] || 0)) / 1.2), lab = k => ease2((t - A(k[0], k[1] || 0)) / .5);
          const yb = Y(op), yc = Y(op + (cl - op) * p), yh = Y(Math.max(op, cl) + (hi - Math.max(op, cl)) * p), yl = Y(Math.min(op, cl) - (Math.min(op, cl) - lo) * p);
          let g = `<line x1="200" x2="200" y1="${yh}" y2="${yl}" stroke="${c}" stroke-width="5"/><rect x="140" y="${Math.min(yb, yc)}" width="120" height="${Math.max(3, Math.abs(yc - yb))}" fill="${c}" rx="3"/>`;
          const tag = (y, txt, k, side = 1) => { const q = lab(k); if (q <= 0) return ''; return `<g opacity="${q}"><line x1="${side > 0 ? 270 : 130}" x2="${side > 0 ? 300 : 100}" y1="${y}" y2="${y}" stroke="#9aa8be" stroke-width="1.5"/><text x="${side > 0 ? 310 : 90}" y="${y + 7}" text-anchor="${side > 0 ? 'start' : 'end'}" font-family="JBM" font-size="20" fill="#dfe6f0">${txt}</text></g>`; };
          (cd.tags || []).forEach(tg => { g += tag(Y(tg.p), tg.t, tg.k, tg.side || 1); });
          svg.innerHTML = g;
        });
        if (cd.cap) S.el(`<div class="h3" style="font-size:26px;color:${c};text-align:center;width:400px">${cd.cap}</div>`, { x: x0, y: 760 - 10 }, { at: A(ks[0], (ks[1] || 0) + .4) });
      };
      o.candles.forEach((cd, i) => draw(o.xs ? o.xs[i] : 100 + i * 560, cd, cd.k));
      if (o.side) L.side(S, o.side, 1190, 150, 670, 620);
    }
  });
  const ease2 = x => { x = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - x, 3); };

  /* series map with YOU ARE HERE (matches reference closing) */
  E.SERIES = [['4.1A', 'Stock Screener Fundamentals & Filters'], ['4.1B', 'Building Three Professional Screeners'], ['4.2', 'The Professional Weekend Routine'],
    ['4.3A', 'Weekly Candles & the 52-Week High'], ['4.3B', 'Resting at Support & Pullback Analysis'], ['4.4', 'Building a Professional Stock Watchlist'],
    ['4.5A', 'Pre-Market Preparation & Market-Open Observation'], ['4.5B', 'Breakout, Pullback & ORB Execution'], ['4.5C', 'Risk Management, Execution & Post-Market Review']];
  E.map = o => ({
    label: 'SERIES MAP', hold: 1, cues: E.Q([o.say]), build(S, C) {
      S.heading('EQUITY SERIES · MODULE 4', 'Nine videos · one repeatable workflow', S.at(0, -.3));
      S.el('<div class="kicker" style="font-size:15px">SCREEN → REVIEW → ANALYSE → WATCHLIST → EXECUTE → REVIEW</div>', { x: 60, y: 128 }, { at: S.at(0, -.1) });
      E.SERIES.forEach((v, i) => {
        const me = v[0] === o.cur, nx = v[0] === o.next;
        const d = S.el(`<span class="mono" style="color:${me ? '#e8b44c' : '#5f6e86'};font-size:18px;width:70px;display:inline-block">${v[0]}</span><span style="font:${me ? 700 : 500} 23px Inter;color:${me ? '#fff' : '#c7d0de'}">${v[1]}</span>`, { x: 60, y: 172 + i * 64, w: 1000, h: 54, cls: 'panel', style: `display:flex;align-items:center;padding:0 22px;${me ? 'border-color:#e8b44c' : nx ? 'border-color:#5b8def' : ''}` }, { at: S.at(0, .2 + i * .12), dy: 0, dx: -12 });
        if (me) S.el('<span class="tag" style="color:#e8b44c;border-color:#e8b44c">YOU ARE HERE</span>', { x: 1080, y: 172 + i * 64 + 10 }, { at: S.at(0, 1.6) });
        if (nx) S.el('<span class="tag" style="color:#5b8def;border-color:#5b8def">NEXT</span>', { x: 1080, y: 172 + i * 64 + 10 }, { at: S.at(0, 1.9) });
      });
    }
  });

  E.disclaimer = o => ({
    label: 'DISCLAIMER', hold: 1, cues: E.Q([['Video ini untuk tujuan pendidikan sahaja. Ia bukan nasihat pelaburan atau cadangan untuk membeli atau menjual mana-mana sekuriti.', 'This video is for educational purposes only. It is not investment advice or a recommendation to buy or sell any security.']]),
    build(S, C) {
      S.el(`<div style="text-align:center;width:100%"><div style="font-size:46px;color:#e8b44c">⚠</div><div class="kicker" style="margin-top:8px">PENAFIAN · DISCLAIMER</div>
        <div class="h3" style="margin-top:18px">Educational Content Only.</div>
        <div class="body" style="margin-top:14px;font-size:24px;color:#e3e9f2">This content is intended for general educational purposes and does not constitute investment advice or a recommendation to buy or sell any securities. Trading involves risk, including the loss of capital.</div>
        <div class="small" style="margin-top:14px;font-size:20px">Kandungan pendidikan sahaja — bukan nasihat pelaburan atau cadangan untuk membeli atau menjual mana-mana sekuriti.</div>
        <div class="mono" style="margin-top:16px;font-size:15px;color:#5f6e86">All prices, tickers & figures in this video are fictional examples, not real market data.</div></div>`,
        { x: 410, y: 110, w: 1100, h: 520, cls: 'panel', style: 'display:flex;align-items:center;padding:40px 60px' }, { at: S.at(0, -.3) });
    }
  });
  E.closing = o => ({
    label: 'CLOSING', hold: 2.2, cues: E.Q([['Capital Market Institute. Understanding Markets. Building Knowledge.', 'Capital Market Institute. Understanding Markets. Building Knowledge.']]),
    build(S, C) {
      S.el('<div style="text-align:center;width:1920px"><div style="font:800 46px Inter;letter-spacing:6px">CAPITAL MARKET INSTITUTE</div><div class="kicker" style="margin-top:14px;color:#5b8def">UNDERSTANDING MARKETS. BUILDING KNOWLEDGE.</div></div>', { x: 0, y: 250 }, { at: S.at(0, -.2) });
      S.el('<div class="rule" style="width:160px"></div>', { x: 880, y: 380 }, { at: S.at(0, .3), dy: 0 });
      if (o.next) S.el(`<div class="small" style="text-align:center;width:1920px;font-size:24px">${o.next}</div>`, { x: 0, y: 420 }, { at: S.at(0, .8) });
    }
  });

  /* references used across Module 4 (no page numbers unless verified) */
  E.REF = {
    tvScreener: ['TradingView Help Center — "TradingView Stock Screener: trade smarter, not harder"', 'Screener'],
    tvFilters: ['TradingView Help Center — "How to use filters in Screener"', 'Filters'],
    tvWalk: ['TradingView Help Center — "TradingView Screeners walkthrough"', 'Workflow'],
    tvWatch: ['TradingView Help Center — "How to scan watchlist or flagged list"', 'Watchlist'],
    tvHelp: ['TradingView Help Center — tradingview.com/support (alerts, watchlists, chart tools)', 'Platform'],
    gh: ['George, T. J. & Hwang, C.-Y. (2004). The 52-Week High and Momentum Investing. The Journal of Finance, 59(5), 2145–2176', 'doi:10.1111/j.1540-6261.2004.00695.x'],
    wilder: ['Wilder, J. W., Jr. (1978). New Concepts in Technical Trading Systems', 'RSI · ATR'],
    weinstein: ['Weinstein, S. — Secrets for Profiting in Bull and Bear Markets', 'Stage analysis · weekly'],
    minervini: ['Minervini, M. — Trade Like a Stock Market Wizard', 'SEPA · risk'],
    oneil: ["O'Neil, W. J. — How to Make Money in Stocks", 'CAN SLIM · new highs'],
    elder: ['Elder, A. — The New Trading for a Living', 'Psychology · money mgmt'],
    bursa: ['Bursa Malaysia — bursamalaysia.com (market information & company announcements)', 'Official source'],
    pcsb: ['Phillip Capital Sdn Bhd — phillip.com.my (official POEMS & account information)', 'Official source']
  };

  if (typeof module !== 'undefined') module.exports = E; else window.E = E;
})();
