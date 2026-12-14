/* CMI Equity Series — Module 1 scene library (extends _lib.js templates).
 * Cues: { t: Malay subtitle (on screen), en: English narration (spoken) }.
 * Layout and theme follow the reference video EQ06 (Modul 2 · Asas Membaca Carta).
 */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('./_lib.js');
  const E = {};
  const K = (S, it, def = 0) => S.at(it.k !== undefined ? it.k : def, it.d || 0);
  const C0 = { navy: '#0b1f4a', elec: '#2f80ff', amber: '#e8b44c', bull: '#26a69a', bear: '#ef5350', green: '#34d399', text: '#f1f5fb', sub: '#9aa8be', dim: '#5f6e86', blue: '#5b8def', liq: '#22d3ee', poi: '#8b7cf6' };
  E.C = C0;
  E.META = { badge: 'M1', hl1: 'MODULE 1 · INTRODUCTION TO THE STOCK MARKET & EQUITY', hl2: 'CAPITAL MARKET INSTITUTE · EQUITY SERIES', grid: true, fx: true };
  E.SERIES = [
    ['01', 'Stocks in Everyday Life'],
    ['02', 'Why You Should Understand Stock'],
    ['03', 'How Profits Are Made'],
    ['04', 'Shariah Ruling & Screening Criteria']
  ];
  const head = (S, o) => S.heading(o.kicker || '', o.title || '', S.at(0, -.3));
  const note = (S, o, y) => { if (o.note) S.el(`<div class="body" style="color:#9aa8be;font-size:${o.note.fs || 26}px">${o.note.t}</div>`, { x: 60, y: o.note.y || y, w: 1800 }, { at: K(S, o.note, o.cues.length - 1) }); };

  /* ---------------------------------------------------------------- line icons (24×24, stroke) */
  const ICONS = {
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18h2"/>',
    bank: '<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>',
    bolt: '<path d="M13 2.5 5 13.5h6l-1 8 8-11h-6z"/>',
    signal: '<path d="M4 20v-3M9 20v-7M14 20v-11M19 20V4"/>',
    cart: '<path d="M3 4h2.5l2 11h10.5l2-8H6.5"/><circle cx="9.5" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/>',
    coffee: '<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 3.5v2.5M12 3.5v2.5"/>',
    candles: '<path d="M6 3.5v17M12 6v14M18 3.5v13"/><rect x="4" y="7" width="4" height="8" rx="1"/><rect x="10" y="9" width="4" height="6" rx="1"/><rect x="16" y="6" width="4" height="6" rx="1"/>',
    trend: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    down: '<path d="M3 7l6 6 4-4 8 8"/><path d="M15 17h6v-6"/>',
    shield: '<path d="M12 3 4.5 6v6c0 4.5 3.2 7.8 7.5 9 4.3-1.2 7.5-4.5 7.5-9V6z"/><path d="m9 12 2 2 4-4"/>',
    coins: '<ellipse cx="9" cy="7" rx="6" ry="2.8"/><path d="M3 7v4.5c0 1.5 2.7 2.8 6 2.8s6-1.3 6-2.8V7"/><path d="M9 17.2c.6 1.5 3 2.6 6 2.6 3.3 0 6-1.3 6-2.8v-4.5c0-1.4-2.4-2.6-5.5-2.8"/>',
    building: '<rect x="4" y="3" width="11" height="18" rx="1"/><path d="M15 9h5v12h-5"/><path d="M7.5 7h4M7.5 11h4M7.5 15h4"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-3.5 3.2-5.5 6.5-5.5s6 2 6.5 5.5"/><path d="M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c2 .8 3.2 2.6 3.5 5.2"/>',
    scale: '<path d="M12 3v18M5 21h14M6 7h12"/><path d="m6 7-3 6a3 3 0 0 0 6 0zM18 7l-3 6a3 3 0 0 0 6 0z"/>',
    factory: '<path d="M3 21V11l6 3.5V11l6 3.5V5h5v16z"/><path d="M7 18h2M12 18h2"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/>',
    piggy: '<path d="M5 11a7 6 0 0 1 13-1.5h1.5l-.5 3 1.5 1-1.5 1.5H17l-1 3h-2.5l-.5-1.5h-3l-.5 1.5H7l-1-3.5A6 6 0 0 1 5 11z"/><path d="M10 7.5h3"/>',
    percent: '<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    handshake: '<path d="m3 11 4-4 4 2 3-2 7 4"/><path d="m7 7-4 6 5 5 2-1 2 2 2-1 2 1 4-5"/>',
    leaf: '<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19 13 11"/>',
    ban: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
    book: '<path d="M4 4.5h6a2 2 0 0 1 2 2V20a2 2 0 0 0-2-2H4z"/><path d="M20 4.5h-6a2 2 0 0 0-2 2V20a2 2 0 0 1 2-2h6z"/>',
    wallet: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 9.5h18M16 14.5h2"/><path d="M6 6 15 3l1.5 3"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 13h18"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
    doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    swap: '<path d="M4 8h14l-3.5-3.5M20 16H6l3.5 3.5"/>',
    home: '<path d="M3 11 12 4l9 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5h4v5"/>'
  };
  E.icon = (name, color = '#fff', size = 26) => ICONS[name] ? `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>` : '';
  L.icon = E.icon;

  /* ---------------------------------------------------------------- deterministic candles following a path
   * pts: [[x 0..1, value], ...]; returns n candles [o,h,l,c] whose closes pass through every point. */
  E.candlesFrom = (pts, n, opt = {}) => {
    let seed = opt.seed || 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const vAt = x => { for (let i = 1; i < pts.length; i++) if (x <= pts[i][0] + 1e-9) { const a = pts[i - 1], b = pts[i], f = (x - a[0]) / ((b[0] - a[0]) || 1); return a[1] + (b[1] - a[1]) * f; } return pts[pts.length - 1][1]; };
    const span = Math.max(...pts.map(p => p[1])) - Math.min(...pts.map(p => p[1])) || 1, amp = span * (opt.noise || .045);
    const out = []; let prev = vAt(0) - amp * .6;
    for (let i = 0; i < n; i++) {
      const x = i / (n - 1), knot = pts.some(p => Math.abs(p[0] - x) < .5 / (n - 1));
      const c = vAt(x) + (knot ? 0 : (rnd() - .5) * 2 * amp), o = prev;
      const h = Math.max(o, c) + rnd() * amp * .9, l = Math.min(o, c) - rnd() * amp * .9;
      out.push([o, h, l, c]); prev = c + (rnd() - .5) * amp * .25;
    }
    return out;
  };
  /* draws candles into an SVG string: X(i)->px, Y(v)->px, revealed progressively by p (0..1) */
  E.candleSVG = (cs, X, Y, bw, p, opt = {}) => {
    let g = ''; const shown = p * cs.length;
    cs.forEach((c, i) => {
      const a = Math.max(0, Math.min(1, shown - i)); if (a <= 0) return;
      const [o, h, l, cl] = c, up = cl >= o, col = up ? (opt.up || '#26a69a') : (opt.down || '#ef5350'), x = X(i);
      const mid = (o + cl) / 2, sc = .35 + .65 * a;
      const yo = Y(mid + (o - mid) * sc), yc = Y(mid + (cl - mid) * sc), yh = Y(mid + (h - mid) * sc), yl = Y(mid + (l - mid) * sc);
      g += `<g opacity="${a * (opt.op || 1)}"><line x1="${x}" x2="${x}" y1="${yh}" y2="${yl}" stroke="${col}" stroke-width="${opt.wick || 2}"/><rect x="${x - bw / 2}" y="${Math.min(yo, yc)}" width="${bw}" height="${Math.max(2, Math.abs(yc - yo))}" fill="${col}" rx="1.5"/></g>`;
    });
    return g;
  };

  /* ---------------------------------------------------------------- title */
  E.title = o => ({
    label: o.label || 'INTRODUCTION', hold: .6, cues: o.cues, build(S, C) {
      S.el(`<div class="kicker">${o.kicker}</div>`, { x: 118, y: 96 }, { at: S.at(0, -.2) });
      S.el(`<div class="h1" style="font-size:${o.tfs || 80}px">${o.title}</div>`, { x: 114, y: 138, w: 1150 }, { at: S.at(0) });
      S.el(`<div class="lead" style="font-size:31px">${o.sub}</div>`, { x: 118, y: o.subY || 248, w: 1100 }, { at: S.at(0, .3) });
      S.el('<div class="rule" style="width:110px"></div>', { x: 118, y: (o.subY || 248) + 56 }, { at: S.at(0, .5), dy: 0, dx: -20 });
      S.el('<div class="ptitle">LEARNING OBJECTIVES</div>', { x: 118, y: (o.subY || 248) + 96 }, { at: S.at(o.objK || 1) });
      S.bullets(o.obj.map(x => x.t), 118, (o.subY || 248) + 134, 1050, o.obj.map(x => K(S, x)), { check: true, size: 26 });
      // decorative rising line
      // decorative candlestick chart (rising)
      { const bx = 1300, by = 160, bw = 520, bh = 540, pad = 34, iw = bw - 2 * pad, ih = bh - 2 * pad, n = 22;
        S.el('', { x: bx, y: by, w: bw, h: bh, cls: 'panel' }, { at: S.at(0, .3) });
        const cs = E.candlesFrom([[0, .12], [.16, .3], [.3, .22], [.46, .48], [.6, .4], [.78, .7], [.9, .62], [1, .9]], n, { seed: o.seed || 5, noise: .07 });
        const svg = S.svg(bx, by, bw, bh), t0 = S.at(0, .6), X = i => pad + (i + .5) * iw / n, Y = v => pad + (1 - v) * ih;
        S.anim(t => { let g = ''; for (let k = 1; k < 5; k++) g += `<line x1="${pad}" x2="${bw - pad}" y1="${pad + k * ih / 5}" y2="${pad + k * ih / 5}" stroke="rgba(148,170,210,.06)"/>`;
          svg.innerHTML = g + E.candleSVG(cs, X, Y, iw / n * .58, Math.max(0, Math.min(1, (t - t0) / 2.8))); }); }
    }
  });

  /* ---------------------------------------------------------------- donut (ownership) */
  E.donut = o => ({
    label: o.label, cues: o.cues, hold: o.hold || 0, build(S, C) {
      head(S, o);
      const cx = o.cx || 420, cy = o.cy || 450, R = o.R || 230, r = o.r || 140;
      const p = S.el('', { x: 60, y: 170, w: o.pw || 760, h: 580, cls: 'panel' }, { at: S.at(0, .1) });
      if (o.ptitle) S.el(`<div class="ptitle">${o.ptitle}</div>`, { x: 26, y: 20, parent: p });
      const svg = S.svg(0, 0, 1920, 820); svg.parentNode.style.pointerEvents = 'none';
      const tot = o.segs.reduce((a, s) => a + s.v, 0);
      const arc = (a0, a1, rr) => [Math.cos(a0) * rr, Math.sin(a0) * rr, Math.cos(a1) * rr, Math.sin(a1) * rr];
      const centerEl = S.el('', { x: cx - 140, y: cy - 60, w: 280, h: 120, style: 'text-align:center;display:flex;flex-direction:column;justify-content:center' });
      S.anim(t => {
        let a = -Math.PI / 2, out = `<circle cx="${cx}" cy="${cy}" r="${(R + r) / 2}" fill="none" stroke="#16233c" stroke-width="${R - r}"/>`;
        o.segs.forEach(s => {
          const at = K(S, s), pr = L_ease((t - at) / .9); const span = 2 * Math.PI * s.v / tot;
          if (pr > 0) {
            const a1 = a + span * pr, large = (a1 - a) > Math.PI ? 1 : 0;
            const [x0, y0, x1, y1] = arc(a, a1, R), [x2, y2, x3, y3] = arc(a1, a, r);
            const hl = s.hk !== undefined && t >= S.at(s.hk, s.hd || 0) ? 1 : 0;
            out += `<path d="M${cx + x0},${cy + y0} A${R},${R} 0 ${large} 1 ${cx + x1},${cy + y1} L${cx + x2},${cy + y2} A${r},${r} 0 ${large} 0 ${cx + x3},${cy + y3} Z" fill="${s.c}" fill-opacity="${hl ? 1 : .85}" stroke="#0e192d" stroke-width="3"/>`;
            if (s.lbl && pr > .95) { const am = a + span / 2, lx = cx + Math.cos(am) * (R + r) / 2, ly = cy + Math.sin(am) * (R + r) / 2; out += `<text x="${lx}" y="${ly + 8}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="${s.lfs || 24}" fill="#06101f">${s.lbl}</text>`; }
          }
          a += span;
        });
        svg.innerHTML = out;
        const cc = (o.center || []).filter(c => t >= K(S, c)).pop();
        const html = cc ? `<div style="font:800 46px Inter;color:${cc.c || '#fff'}">${cc.t}</div><div class="mono" style="font-size:16px;color:#9aa8be;letter-spacing:1.5px;margin-top:4px">${cc.s || ''}</div>` : '';
        if (centerEl.__h !== html) { centerEl.innerHTML = html; centerEl.__h = html; }
      });
      // legend / side panel
      if (o.legend) o.legend.forEach((l, i) => S.el(`<div style="display:flex;gap:14px;align-items:center"><span style="width:18px;height:18px;border-radius:4px;background:${l.c}"></span><span style="font:500 24px Inter;color:#dfe6f0">${l.t}</span></div>`, { x: 860, y: 190 + i * 52, w: 1000 }, { at: K(S, l), dy: 0, dx: -10 }));
      if (o.lines) {
        const y0 = o.legend ? 190 + o.legend.length * 52 + 30 : 170;
        const pp = S.el('', { x: 860, y: y0, w: 1000, h: o.ch || (580 - (y0 - 170)), cls: 'panel' }, { at: K(S, o.lines[0]) - .2 });
        if (o.ctitle) S.el(`<div class="ptitle">${o.ctitle}</div>`, { x: 28, y: 20, parent: pp });
        o.lines.forEach((l, i) => S.el(`<div class="calc" style="font-size:${o.fs || 27}px;white-space:pre">${l.t}</div>`, { x: 30, y: (o.ctitle ? 62 : 26) + i * (o.lh || 54), parent: pp }, { at: K(S, l), dy: 0, dx: -10 }));
      }
      note(S, o, 770);
    }
  });
  function L_ease(x) { x = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - x, 3); }

  /* ---------------------------------------------------------------- vertical bars */
  E.bars = o => ({
    label: o.label, cues: o.cues, hold: o.hold || 0, build(S, C) {
      head(S, o);
      const x = 60, y = 170, w = o.side ? 1100 : 1800, h = o.h || 560;
      const p = S.el('', { x, y, w, h, cls: 'panel' }, { at: S.at(0, .1) });
      if (o.ptitle) S.el(`<div class="ptitle">${o.ptitle}</div>`, { x: 26, y: 20, parent: p });
      const pl = 70, pr = 40, pt = 90, pb = 80, iw = w - pl - pr, ih = h - pt - pb, n = o.bars.length, slot = iw / n, bw = Math.min(o.bw || 150, slot * .6);
      const svg = S.svg(x, y, w, h);
      const Y = v => pt + ih * (1 - v / o.max);
      S.anim(t => {
        let g = `<line x1="${pl}" x2="${pl + iw}" y1="${pt + ih}" y2="${pt + ih}" stroke="rgba(148,170,210,.25)"/>`;
        o.bars.forEach((b, i) => {
          const pr2 = L_ease((t - K(S, b)) / .8); if (pr2 <= 0) return;
          const bx = pl + slot * i + (slot - bw) / 2, v = b.v * pr2, top = Y(v);
          (b.stack ? b.stack : [{ v: b.v, c: b.c }]).reduce((acc, s) => { const sv = s.v * pr2, y1 = Y(acc + sv), y2 = Y(acc); g += `<rect x="${bx}" y="${y1}" width="${bw}" height="${y2 - y1}" fill="${s.c}" fill-opacity=".9" rx="3"/>`; return acc + sv; }, 0);
          g += `<text x="${bx + bw / 2}" y="${b.lblIn ? top + 34 : top - 14}" text-anchor="middle" font-family="JBM" font-weight="700" font-size="${o.vfs || 24}" fill="${b.vc || '#f1f5fb'}" opacity="${pr2}">${S.fx && window.CMI ? CMI.countStr(b.lbl || '', pr2) : (b.lbl || '')}</text>`;
          g += `<text x="${bx + bw / 2}" y="${pt + ih + 36}" text-anchor="middle" font-family="Inter" font-weight="600" font-size="${o.tfs || 21}" fill="#9aa8be" opacity="${pr2}">${b.t}</text>`;
          if (b.t2) g += `<text x="${bx + bw / 2}" y="${pt + ih + 62}" text-anchor="middle" font-family="JBM" font-size="16" fill="#5f6e86" opacity="${pr2}">${b.t2}</text>`;
        });
        (o.refs || []).forEach(r => { const rp = L_ease((t - K(S, r)) / .5); if (rp <= 0) return; const ry = Y(r.v); g += `<line x1="${pl}" x2="${pl + iw * rp}" y1="${ry}" y2="${ry}" stroke="${r.c}" stroke-width="2" stroke-dasharray="8 6"/><text x="${pl + 8}" y="${ry - 10}" font-family="JBM" font-size="17" fill="${r.c}" opacity="${rp}">${r.t}</text>`; });
        svg.innerHTML = g;
      });
      if (o.side) L.side(S, o.side, 1190, 170, 670, h);
      note(S, o, y + h + 22);
    }
  });

  /* ---------------------------------------------------------------- horizontal ratio bars vs threshold */
  E.ratios = o => ({
    label: o.label, cues: o.cues, hold: o.hold || 0, build(S, C) {
      head(S, o);
      const x = 60, y = 170, w = o.side ? 1100 : 1800, rowH = o.rowH || 130, h = o.h || (90 + o.rows.length * rowH);
      const p = S.el('', { x, y, w, h, cls: 'panel' }, { at: S.at(0, .1) });
      if (o.ptitle) S.el(`<div class="ptitle">${o.ptitle}</div>`, { x: 26, y: 20, parent: p });
      const bl = 30, bw = w - 60;
      const svg = S.svg(x, y, w, h);
      o.rows.forEach((r, i) => S.el(`<div style="font:600 24px Inter;color:#e3e9f2">${r.t}</div>${r.s ? `<div class="mono" style="font-size:16px;color:#5f6e86;margin-top:4px">${r.s}</div>` : ''}`, { x: bl, y: 64 + i * rowH, w: bw - 220, parent: p }, { at: K(S, r) - .2 }));
      S.anim(t => {
        let g = '';
        o.rows.forEach((r, i) => {
          const sc = bw / (r.max || o.max), by = 64 + i * rowH + (r.s ? 62 : 44), bh = 26, a0 = K(S, r), pr2 = L_ease((t - a0) / 1);
          if (t < a0 - .2) return;
          g += `<rect x="${bl}" y="${by}" width="${bw}" height="${bh}" rx="4" fill="#16233c"/>`;
          const pass = r.v < r.lim, col = r.c || (pass ? C0.green : C0.bear);
          g += `<rect x="${bl}" y="${by}" width="${r.v * sc * pr2}" height="${bh}" rx="4" fill="${col}" fill-opacity=".85"/>`;
          const lx = bl + r.lim * sc;
          g += `<line x1="${lx}" x2="${lx}" y1="${by - 12}" y2="${by + bh + 12}" stroke="${C0.amber}" stroke-width="2.5"/><text x="${lx}" y="${by - 18}" text-anchor="middle" font-family="JBM" font-weight="700" font-size="16" fill="${C0.amber}">${r.limT || ('< ' + r.lim + '%')}</text>`;
          if (pr2 > .9) {
            g += `<text x="${bl + r.v * sc + 12}" y="${by + 21}" font-family="JBM" font-weight="700" font-size="21" fill="${col}">${r.vT || (r.v + '%')}</text>`;
            if (r.verdict !== false && t >= K(S, r) + 1) g += `<text x="${bl + bw}" y="${by + bh + 30}" text-anchor="end" font-family="JBM" font-weight="700" font-size="18" fill="${col}">${r.verdict || (pass ? '✓ BELOW BENCHMARK' : '✕ EXCEEDS BENCHMARK')}</text>`;
          }
        });
        svg.innerHTML = g;
      });
      if (o.side) L.side(S, o.side, 1190, 170, 670, o.sideH || h);
      note(S, o, y + h + 22);
    }
  });

  /* ---------------------------------------------------------------- price path (line with axis) */
  E.price = o => ({
    label: o.label, cues: o.cues, hold: o.hold || 0, build(S, C) {
      head(S, o);
      const x = 60, y = 170, w = o.side ? 1100 : 1800, h = o.h || 560;
      const p = S.el('', { x, y, w, h, cls: 'panel' }, { at: S.at(0, .1) });
      if (o.ptitle) S.el(`<div class="ptitle">${o.ptitle}</div>`, { x: 26, y: 20, parent: p });
      const pl = 40, pr = 110, pt = 80, pb = 50, iw = w - pl - pr, ih = h - pt - pb;
      const X = f => pl + f * iw, Y = v => pt + ih * (o.max - v) / (o.max - o.min);
      const svg = S.svg(x, y, w, h);
      const nC = o.n || 46, cs = E.candlesFrom(o.pts, nC, { seed: o.seed || 11, noise: o.noise || .05 }), CX = i => X(i / (nC - 1)), cbw = iw / nC * .6;
      S.anim(t => {
        let g = '';
        for (let v = o.min; v <= o.max + 1e-9; v += o.step) { g += `<line x1="${pl}" x2="${pl + iw}" y1="${Y(v)}" y2="${Y(v)}" stroke="rgba(148,170,210,.06)"/><text x="${pl + iw + 16}" y="${Y(v) + 6}" font-family="JBM" font-size="16" fill="#4a5872">${v.toFixed(2)}</text>`; }
        (o.zones || []).forEach(z => { const zp = L_ease((t - K(S, z)) / .5); if (zp <= 0) return; g += `<rect x="${X(z.x1)}" y="${Y(z.v2)}" width="${(X(z.x2) - X(z.x1)) * zp}" height="${Y(z.v1) - Y(z.v2)}" fill="${z.c}" fill-opacity=".13" stroke="${z.c}" stroke-opacity=".6" stroke-dasharray="6 5"/>` + (z.t ? `<text x="${X(z.x1) + 10}" y="${Y(z.v2) + 24}" font-family="JBM" font-weight="700" font-size="17" fill="${z.c}" opacity="${zp}">${z.t}</text>` : ''); });
        const pr2 = Math.max(0, Math.min(1, (t - K(S, o.draw || {})) / (o.dur || 3)));
        g += E.candleSVG(cs, CX, Y, cbw, pr2);
        (o.hl || []).forEach(l => { const lp = L_ease((t - K(S, l)) / .5); if (lp <= 0) return; g += `<line x1="${X(l.x1 || 0)}" x2="${X(l.x1 || 0) + (X(l.x2 === undefined ? 1 : l.x2) - X(l.x1 || 0)) * lp}" y1="${Y(l.v)}" y2="${Y(l.v)}" stroke="${l.c}" stroke-width="1.8" stroke-dasharray="8 6"/>`; });
        (o.marks || []).forEach(m => {
          const mp = L_ease((t - K(S, m)) / .45); if (mp <= 0) return; const mx = X(m.x), my = Y(m.v), up = m.pos !== 'below';
          g += `<g opacity="${mp}"><circle cx="${mx}" cy="${my}" r="9" fill="#0e192d" stroke="${m.c}" stroke-width="3"/>`;
          const tw = m.t.length * 11.5 + 24, ty = up ? my - 52 : my + 22;
          g += `<rect x="${mx - tw / 2}" y="${ty}" width="${tw}" height="32" rx="5" fill="#0b1424" stroke="${m.c}" stroke-width="1.4"/><text x="${mx}" y="${ty + 22}" text-anchor="middle" font-family="JBM" font-weight="700" font-size="18" fill="${m.c}">${m.t}</text></g>`;
        });
        svg.innerHTML = g;
      });
      if (o.side) L.side(S, o.side, 1190, 170, 670, h);
      note(S, o, y + h + 22);
    }
  });

  /* ---------------------------------------------------------------- two-column compare */
  E.compare = o => ({
    label: o.label, cues: o.cues, hold: o.hold || 0, build(S, C) {
      head(S, o);
      const gap = 40, w = (1800 - gap) / 2, h = o.h || 540;
      [o.left, o.right].forEach((c, i) => {
        const p = S.el('', { x: 60 + i * (w + gap), y: 170, w, h, cls: 'panel' }, { at: K(S, c) - .2 });
        p.style.borderTop = `3px solid ${c.c}`;
        S.el(`<div class="kicker" style="font-size:17px;color:${c.c}">${c.kicker}</div><div class="h3" style="margin-top:12px">${c.title}</div>`, { x: 30, y: 26, w: w - 60, parent: p });
        S.bullets(c.items.map(x => ({ t: x.t, c: c.c, x: x.x })), 30, 130, w - 60, c.items.map(x => K(S, x)), { size: o.size || 25, parent: p, check: c.check });
      });
      note(S, o, 170 + h + 24);
    }
  });

  /* ---------------------------------------------------------------- generic trading-platform illustration */
  E.platform = o => ({
    label: o.label, cues: o.cues, hold: o.hold || 0, build(S, C) {
      head(S, o);
      const frame = S.el('', { x: 60, y: 160, w: 1800, h: 600, cls: 'panel', style: 'overflow:hidden' }, { at: S.at(0, .1) });
      S.el(`<div style="display:flex;justify-content:space-between;align-items:center;height:44px;padding:0 20px;border-bottom:1px solid rgba(148,170,210,.12);background:#0b1526"><span style="display:flex;gap:9px"><i style="width:12px;height:12px;border-radius:50%;background:#33415a;display:inline-block"></i><i style="width:12px;height:12px;border-radius:50%;background:#33415a;display:inline-block"></i><i style="width:12px;height:12px;border-radius:50%;background:#33415a;display:inline-block"></i></span><span class="mono" style="font-size:15px;color:#5f6e86;letter-spacing:2px">${o.chrome || 'ILLUSTRATION · GENERIC TRADING PLATFORM · NOT AN ACTUAL SCREEN'}</span><span></span></div>`, { x: 0, y: 0, w: 1800, parent: frame });
      // watchlist
      const wl = S.el(`<div class="ptitle" style="margin-bottom:14px">WATCHLIST</div>` + o.watch.map(r => `<div style="display:flex;justify-content:space-between;padding:12px 4px;border-bottom:1px solid rgba(148,170,210,.07);font:500 21px Inter"><span>${r[0]}</span><span class="mono" style="color:#dfe6f0">${r[1]}</span><span class="mono" style="color:${r[2][0] === '-' ? C0.bear : C0.bull}">${r[2]}</span></div>`).join(''),
        { x: 20, y: 64, w: 470, h: 515, parent: frame, style: 'padding:16px' });
      // chart
      const cv = S.el(`<div class="ptitle">${o.chartTitle || 'STOCK A · DAILY · ILLUSTRATION'}</div>`, { x: 510, y: 64, w: 860, h: 515, parent: frame, style: 'padding:16px;border-left:1px solid rgba(148,170,210,.08);border-right:1px solid rgba(148,170,210,.08)' });
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('width', 860); svg.setAttribute('height', 470); svg.style.position = 'absolute'; svg.style.left = 0; svg.style.top = 40; cv.appendChild(svg);
      const cs = o.candles, lo = Math.min(...cs.map(c => c[2])), hi = Math.max(...cs.map(c => c[1])), cw = 780 / cs.length, Y = v => 30 + 400 * (hi - v) / (hi - lo);
      S.anim(t => {
        const n = Math.floor(Math.max(0, Math.min(1, (t - K(S, o.chartK || { k: 0, d: .5 })) / 2.5)) * cs.length);
        let g = ''; for (let i = 0; i < n; i++) { const [op, h2, l2, cl] = cs[i], x = 30 + i * cw + cw / 2, col = cl >= op ? C0.bull : C0.bear; g += `<line x1="${x}" x2="${x}" y1="${Y(h2)}" y2="${Y(l2)}" stroke="${col}" stroke-width="1.6"/><rect x="${x - cw * .3}" y="${Y(Math.max(op, cl))}" width="${cw * .6}" height="${Math.max(2, Math.abs(Y(op) - Y(cl)))}" fill="${col}"/>`; }
        svg.innerHTML = g;
      });
      // quote panel
      S.el(`<div class="ptitle" style="margin-bottom:14px">${o.quoteTitle || 'PRICE INFORMATION'}</div>` + o.quote.map(r => `<div style="display:flex;justify-content:space-between;padding:11px 4px;border-bottom:1px solid rgba(148,170,210,.07)"><span style="font:500 19px Inter;color:#9aa8be">${r[0]}</span><span class="mono" style="font-size:20px;color:#f1f5fb">${r[1]}</span></div>`).join(''),
        { x: 1390, y: 64, w: 390, h: 515, parent: frame, style: 'padding:16px' });
      // callouts
      const zones = { watch: [80, 224, 470, 515], chart: [570, 224, 860, 515], quote: [1450, 224, 390, 515] };
      (o.callouts || []).forEach(c => {
        const z = zones[c.z], d = S.el(`<span class="tag" style="color:${C0.amber};border-color:${C0.amber};background:#0b1424;font-size:18px">${c.t}</span>`, { x: z[0] + 10, y: z[1] - 22 }, { at: K(S, c), until: c.until !== undefined ? S.at(c.until) : undefined });
        const box = S.el('', { x: z[0], y: z[1], w: z[2], h: z[3], style: `border:2px solid ${C0.amber};border-radius:10px;pointer-events:none` }, { at: K(S, c), dy: 0, until: c.until !== undefined ? S.at(c.until) : undefined });
      });
      note(S, o, 772);
    }
  });

  /* ---------------------------------------------------------------- series map */
  E.series = o => ({
    label: o.label || 'MODULE 1 SERIES', hold: .4, cues: o.cues, build(S, C) {
      S.heading('EQUITY SERIES · MODULE 1', o.title || 'Four videos · one foundation', S.at(0, -.3));
      E.SERIES.forEach((v, i) => {
        const cur = v[0] === o.cur;
        const d = S.el(`<span class="mono" style="color:${cur ? C0.amber : '#5f6e86'};font-size:20px;width:44px">${v[0]}</span><span style="font:${cur ? 700 : 500} 27px Inter;color:${cur ? '#fff' : '#c7d0de'}">${v[1]}</span>`,
          { x: 60, y: 180 + i * 92, w: 1100, h: 74, cls: 'panel', style: `display:flex;align-items:center;gap:18px;padding:0 26px;${cur ? 'border-color:' + C0.amber : ''}` }, { at: S.at(0, .2 + i * .25), dy: 0, dx: -12 });
        if (cur) S.el(`<span class="tag" style="color:${C0.amber};border-color:${C0.amber}">YOU ARE HERE</span>`, { x: 1180, y: 200 + i * 92 }, { at: S.at(0, 1.4) });
      });
    }
  });

  /* ---------------------------------------------------------------- closing: disclaimer + brand + next */
  E.outro = o => ({
    label: 'DISCLAIMER', hold: 2.4, cues: o.cues, build(S, C) {
      S.el(`<div style="text-align:center"><div style="font-size:46px;color:${C0.amber}">⚠</div><div class="kicker" style="margin-top:8px">DISCLAIMER</div>
        <div style="font:700 34px Inter;margin-top:16px">Educational Content Only.</div>
        <div class="body" style="margin-top:12px;font-size:21px;line-height:1.45;color:#dfe6f0">This content is prepared strictly for educational and informational purposes. It does not constitute investment advice, a recommendation to buy or sell any financial instrument, or a guarantee of investment returns. Investors should conduct their own research and understand the risks involved before making investment decisions.</div>
        ${o.shariah ? '<div class="body" style="margin-top:10px;font-size:19px;color:#e8b44c">This module explains the Malaysian SAC screening framework for education only and is not a substitute for an individual Shariah ruling (fatwa).</div>' : ''}
        <div class="mono" style="margin-top:12px;font-size:15px;color:#5f6e86">All examples, prices &amp; fictional companies in this video are illustrations, not actual market data or recommendations.</div></div>`,
        { x: 360, y: 30, w: 1200, h: o.shariah ? 470 : 430, cls: 'panel', style: `border-color:${C0.amber}66;display:flex;align-items:center;padding:24px 56px` }, { at: S.at(0, -.3) });
      const yb = o.shariah ? 540 : 505;
      S.el(`<div style="text-align:center;width:1920px"><div style="font:800 38px Inter;letter-spacing:6px">CAPITAL MARKET INSTITUTE</div><div class="mono" style="font-size:19px;letter-spacing:6px;color:${C0.blue};margin-top:10px">UNDERSTANDING MARKETS. BUILDING KNOWLEDGE.</div>${o.next ? `<div style="font:400 25px Inter;color:#9aa8be;margin-top:22px">${o.next}</div>` : ''}</div>`, { x: 0, y: yb }, { at: S.at(o.brandK || 0, o.brandD || .8) });
    }
  });

  if (typeof module !== 'undefined') module.exports = E; else window.E = E;
})();
