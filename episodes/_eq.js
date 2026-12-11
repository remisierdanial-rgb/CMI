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
  E.META = { badge: 'M1', hl1: 'MODUL 1 · PENGENALAN PASARAN SAHAM & EKUITI', hl2: 'CAPITAL MARKET INSTITUTE · EQUITY SERIES', grid: true };
  E.INSTRUCTOR = 'Remisier Danial';
  E.CRED = 'CMT · MSTA · CFTE';
  E.SERIES = [
    ['01', 'Stocks in Everyday Life'],
    ['02', 'Why You Should Understand Stock'],
    ['03', 'How Profits Are Made'],
    ['04', 'Shariah Ruling & Screening Criteria']
  ];
  const head = (S, o) => S.heading(o.kicker || '', o.title || '', S.at(0, -.3));
  const note = (S, o, y) => { if (o.note) S.el(`<div class="body" style="color:#9aa8be;font-size:${o.note.fs || 26}px">${o.note.t}</div>`, { x: 60, y: o.note.y || y, w: 1800 }, { at: K(S, o.note, o.cues.length - 1) }); };

  /* ---------------------------------------------------------------- title */
  E.title = o => ({
    label: o.label || 'PENGENALAN', hold: .6, cues: o.cues, build(S, C) {
      S.el(`<div class="kicker">${o.kicker}</div>`, { x: 118, y: 96 }, { at: S.at(0, -.2) });
      S.el(`<div class="h1" style="font-size:${o.tfs || 80}px">${o.title}</div>`, { x: 114, y: 138, w: 1150 }, { at: S.at(0) });
      S.el(`<div class="lead" style="font-size:31px">${o.sub}</div>`, { x: 118, y: o.subY || 248, w: 1100 }, { at: S.at(0, .3) });
      S.el('<div class="rule" style="width:110px"></div>', { x: 118, y: (o.subY || 248) + 56 }, { at: S.at(0, .5), dy: 0, dx: -20 });
      S.el('<div class="ptitle">OBJEKTIF PEMBELAJARAN · LEARNING OBJECTIVES</div>', { x: 118, y: (o.subY || 248) + 96 }, { at: S.at(o.objK || 1) });
      S.bullets(o.obj.map(x => x.t), 118, (o.subY || 248) + 134, 1050, o.obj.map(x => K(S, x)), { check: true, size: 26 });
      // instructor credit
      const cr = S.el(`<div class="ptitle" style="font-size:15px">INSTRUCTOR · PENGAJAR</div><div style="font:700 30px Inter;margin-top:10px">${E.INSTRUCTOR}</div><div class="mono" style="font-size:18px;color:${C0.amber};letter-spacing:2px;margin-top:6px">${E.CRED}</div>`,
        { x: 1300, y: 560, w: 520, h: 150, cls: 'panel', style: 'padding:24px 28px;border-left:3px solid ' + C0.elec }, { at: S.at(0, 1.2) });
      // decorative rising line
      L.drawSchem(S, C, Object.assign({ x: 1300, y: 120, w: 520, h: 400, panel: false, k: 0, d: .6, dur: 2.6, color: C0.elec, pts: [[0, .1], [.16, .3], [.3, .22], [.46, .48], [.6, .4], [.78, .7], [.9, .62], [1, .9]] }, o.schem || {}));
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
          g += `<text x="${bx + bw / 2}" y="${top - 14}" text-anchor="middle" font-family="JBM" font-weight="700" font-size="${o.vfs || 24}" fill="${b.vc || '#f1f5fb'}" opacity="${pr2}">${b.lbl || ''}</text>`;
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
            if (r.verdict !== false && t >= K(S, r) + 1) g += `<text x="${bl + bw}" y="${by + bh + 30}" text-anchor="end" font-family="JBM" font-weight="700" font-size="18" fill="${col}">${r.verdict || (pass ? '✓ BAWAH PENANDA ARAS' : '✕ MELEBIHI PENANDA ARAS')}</text>`;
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
      const pts = o.pts.map(q => [X(q[0]), Y(q[1])]);
      const segs = []; let Ltot = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(l); Ltot += l; }
      S.anim(t => {
        let g = '';
        for (let v = o.min; v <= o.max + 1e-9; v += o.step) { g += `<line x1="${pl}" x2="${pl + iw}" y1="${Y(v)}" y2="${Y(v)}" stroke="rgba(148,170,210,.06)"/><text x="${pl + iw + 16}" y="${Y(v) + 6}" font-family="JBM" font-size="16" fill="#4a5872">${v.toFixed(2)}</text>`; }
        (o.zones || []).forEach(z => { const zp = L_ease((t - K(S, z)) / .5); if (zp <= 0) return; g += `<rect x="${X(z.x1)}" y="${Y(z.v2)}" width="${(X(z.x2) - X(z.x1)) * zp}" height="${Y(z.v1) - Y(z.v2)}" fill="${z.c}" fill-opacity=".13" stroke="${z.c}" stroke-opacity=".6" stroke-dasharray="6 5"/>` + (z.t ? `<text x="${X(z.x1) + 10}" y="${Y(z.v2) + 24}" font-family="JBM" font-weight="700" font-size="17" fill="${z.c}" opacity="${zp}">${z.t}</text>` : ''); });
        const pr2 = Math.max(0, Math.min(1, (t - K(S, o.draw || {})) / (o.dur || 3))); let rem = pr2 * Ltot, d = `M${pts[0][0]},${pts[0][1]}`;
        for (let i = 1; i < pts.length; i++) { if (rem >= segs[i - 1]) { d += ` L${pts[i][0]},${pts[i][1]}`; rem -= segs[i - 1]; } else { const f = rem / segs[i - 1]; d += ` L${pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f},${pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f}`; break; } }
        g += `<path d="${d}" fill="none" stroke="${o.color || C0.elec}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`;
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
      S.el(`<div style="display:flex;justify-content:space-between;align-items:center;height:44px;padding:0 20px;border-bottom:1px solid rgba(148,170,210,.12);background:#0b1526"><span style="display:flex;gap:9px"><i style="width:12px;height:12px;border-radius:50%;background:#33415a;display:inline-block"></i><i style="width:12px;height:12px;border-radius:50%;background:#33415a;display:inline-block"></i><i style="width:12px;height:12px;border-radius:50%;background:#33415a;display:inline-block"></i></span><span class="mono" style="font-size:15px;color:#5f6e86;letter-spacing:2px">${o.chrome || 'ILUSTRASI · PLATFORM DAGANGAN UMUM · BUKAN PAPARAN SEBENAR'}</span><span></span></div>`, { x: 0, y: 0, w: 1800, parent: frame });
      // watchlist
      const wl = S.el(`<div class="ptitle" style="margin-bottom:14px">WATCHLIST</div>` + o.watch.map(r => `<div style="display:flex;justify-content:space-between;padding:12px 4px;border-bottom:1px solid rgba(148,170,210,.07);font:500 21px Inter"><span>${r[0]}</span><span class="mono" style="color:#dfe6f0">${r[1]}</span><span class="mono" style="color:${r[2][0] === '-' ? C0.bear : C0.bull}">${r[2]}</span></div>`).join(''),
        { x: 20, y: 64, w: 470, h: 515, parent: frame, style: 'padding:16px' });
      // chart
      const cv = S.el(`<div class="ptitle">${o.chartTitle || 'SAHAM A · HARIAN · ILUSTRASI'}</div>`, { x: 510, y: 64, w: 860, h: 515, parent: frame, style: 'padding:16px;border-left:1px solid rgba(148,170,210,.08);border-right:1px solid rgba(148,170,210,.08)' });
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('width', 860); svg.setAttribute('height', 470); svg.style.position = 'absolute'; svg.style.left = 0; svg.style.top = 40; cv.appendChild(svg);
      const cs = o.candles, lo = Math.min(...cs.map(c => c[2])), hi = Math.max(...cs.map(c => c[1])), cw = 780 / cs.length, Y = v => 30 + 400 * (hi - v) / (hi - lo);
      S.anim(t => {
        const n = Math.floor(Math.max(0, Math.min(1, (t - K(S, o.chartK || { k: 0, d: .5 })) / 2.5)) * cs.length);
        let g = ''; for (let i = 0; i < n; i++) { const [op, h2, l2, cl] = cs[i], x = 30 + i * cw + cw / 2, col = cl >= op ? C0.bull : C0.bear; g += `<line x1="${x}" x2="${x}" y1="${Y(h2)}" y2="${Y(l2)}" stroke="${col}" stroke-width="1.6"/><rect x="${x - cw * .3}" y="${Y(Math.max(op, cl))}" width="${cw * .6}" height="${Math.max(2, Math.abs(Y(op) - Y(cl)))}" fill="${col}"/>`; }
        svg.innerHTML = g;
      });
      // quote panel
      S.el(`<div class="ptitle" style="margin-bottom:14px">${o.quoteTitle || 'MAKLUMAT HARGA'}</div>` + o.quote.map(r => `<div style="display:flex;justify-content:space-between;padding:11px 4px;border-bottom:1px solid rgba(148,170,210,.07)"><span style="font:500 19px Inter;color:#9aa8be">${r[0]}</span><span class="mono" style="font-size:20px;color:#f1f5fb">${r[1]}</span></div>`).join(''),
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
    label: o.label || 'SIRI MODUL 1', hold: .4, cues: o.cues, build(S, C) {
      S.heading('SIRI EKUITI · MODUL 1', o.title || 'Empat video · satu asas', S.at(0, -.3));
      E.SERIES.forEach((v, i) => {
        const cur = v[0] === o.cur;
        const d = S.el(`<span class="mono" style="color:${cur ? C0.amber : '#5f6e86'};font-size:20px;width:44px">${v[0]}</span><span style="font:${cur ? 700 : 500} 27px Inter;color:${cur ? '#fff' : '#c7d0de'}">${v[1]}</span>`,
          { x: 60, y: 180 + i * 92, w: 1100, h: 74, cls: 'panel', style: `display:flex;align-items:center;gap:18px;padding:0 26px;${cur ? 'border-color:' + C0.amber : ''}` }, { at: S.at(0, .2 + i * .25), dy: 0, dx: -12 });
        if (cur) S.el(`<span class="tag" style="color:${C0.amber};border-color:${C0.amber}">ANDA DI SINI</span>`, { x: 1180, y: 200 + i * 92 }, { at: S.at(0, 1.4) });
      });
    }
  });

  /* ---------------------------------------------------------------- closing: disclaimer + brand + next */
  E.outro = o => ({
    label: 'PENAFIAN', hold: 2.4, cues: o.cues, build(S, C) {
      S.el(`<div style="text-align:center"><div style="font-size:46px;color:${C0.amber}">⚠</div><div class="kicker" style="margin-top:8px">PENAFIAN · DISCLAIMER</div>
        <div style="font:700 34px Inter;margin-top:16px">Educational Content Only.</div>
        <div class="body" style="margin-top:12px;font-size:21px;line-height:1.45;color:#dfe6f0">This content is prepared strictly for educational and informational purposes. It does not constitute investment advice, a recommendation to buy or sell any financial instrument, or a guarantee of investment returns. Investors should conduct their own research and understand the risks involved before making investment decisions.</div>
        ${o.shariah ? '<div class="body" style="margin-top:10px;font-size:19px;color:#e8b44c">This module explains the Malaysian SAC screening framework for education only and is not a substitute for an individual Shariah ruling (fatwa).</div>' : ''}
        <div class="mono" style="margin-top:12px;font-size:15px;color:#5f6e86">Semua contoh, harga &amp; syarikat fiksyen dalam video ini ialah ilustrasi, bukan data pasaran sebenar atau cadangan.</div></div>`,
        { x: 360, y: 30, w: 1200, h: o.shariah ? 470 : 430, cls: 'panel', style: `border-color:${C0.amber}66;display:flex;align-items:center;padding:24px 56px` }, { at: S.at(0, -.3) });
      const yb = o.shariah ? 540 : 505;
      S.el(`<div style="text-align:center;width:1920px"><div style="font:800 38px Inter;letter-spacing:6px">CAPITAL MARKET INSTITUTE</div><div class="mono" style="font-size:19px;letter-spacing:6px;color:${C0.blue};margin-top:10px">UNDERSTANDING MARKETS. BUILDING KNOWLEDGE.</div><div style="font:500 22px Inter;color:#c7d0de;margin-top:20px">${E.INSTRUCTOR} · <span class="mono" style="color:${C0.amber}">${E.CRED}</span></div>${o.next ? `<div style="font:400 25px Inter;color:#9aa8be;margin-top:14px">${o.next}</div>` : ''}</div>`, { x: 0, y: yb }, { at: S.at(o.brandK || 0, o.brandD || .8) });
    }
  });

  if (typeof module !== 'undefined') module.exports = E; else window.E = E;
})();
