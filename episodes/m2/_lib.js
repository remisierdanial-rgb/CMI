/* CMI Equity Series · Module 2 — Company Analysis (Fundamentals): shared scene library.
 * Visual language matched to reference video EQ06 (Modul 2 · Equity Series).
 * Cues are written as [BM subtitle, English narration] pairs; the English text is spoken (TTS),
 * the Bahasa Melayu text is shown on screen as subtitles.
 * Scene factories return { label, cues, hold, build(S, C) }. Timing: k = cue index, d = delay (s).
 */
(function () {
  const L = {};
  const N = cs => cs.map(c => Array.isArray(c) ? { t: c[0], en: c[1] } : c);
  const K = (S, it, def = 0) => S.at(it && it.k !== undefined ? it.k : def, (it && it.d) || 0);
  const col = { text: '#f1f5fb', sub: '#9aa8be', dim: '#5f6e86', amber: '#e8b44c', bull: '#26a69a', bear: '#ef5350', blue: '#5b8def', elec: '#2f80ff', green: '#34d399', cyan: '#22d3ee', violet: '#8b7cf6', pink: '#f472b6', orange: '#f59e0b' };
  L.col = col;
  L.N = N;
  L.K = K;

  /* ------------------------------------------------------------------ helpers */
  const H = {};
  H.head = (S, kicker, title, at, x = 60, w = 1780) => { S.heading(kicker, title, at, x, 40, w); };
  H.panel = (S, x, y, w, h, title, at, o = {}) => {
    const p = S.el('', { x, y, w, h, cls: 'panel', style: o.style || '' }, { at, dy: 10 });
    if (title) S.el(`<div class="ptitle">${title}</div>`, { x: 26, y: 20, parent: p });
    if (o.titleR) S.el(`<div class="ptitleR" style="color:${o.titleRc || '#f1f5fb'}">${o.titleR}</div>`, { r: 26, y: 17, parent: p });
    return p;
  };
  /* animated bar chart. items: {l, v, c, k, d, txt}; vertical (default) or horizontal */
  H.bars = (S, o) => {
    const p = H.panel(S, o.x, o.y, o.w, o.h, o.title, o.at, { titleR: o.titleR });
    const max = o.max || Math.max(...o.items.map(i => Math.abs(i.v))) * 1.15, n = o.items.length;
    const top = o.title ? 70 : 30, bot = 70, ih = o.h - top - bot, gap = o.gap || 28;
    if (o.horizontal) {
      const lw = o.lw || 260, iw = o.w - lw - 150, bh = Math.min(54, (o.h - top - 30 - gap * (n - 1)) / n);
      o.items.forEach((it, i) => {
        const y = top + i * (bh + gap), at = K(S, it), c = it.c || col.elec;
        S.el(`<div style="font:500 22px/1.2 Inter;color:#d6deea;text-align:right;width:${lw - 24}px">${it.l}</div>`, { x: 10, y: y + bh / 2 - 14, parent: p }, { at, dy: 0 });
        const b = S.el('', { x: lw, y, w: 0, h: bh, parent: p, style: `background:${c};border-radius:4px;opacity:.9` });
        const v = S.el(`<span style="font:600 22px JBM;color:${c}">${it.txt || it.v}</span>`, { x: lw, y: y + bh / 2 - 14, parent: p });
        const W = iw * Math.abs(it.v) / max;
        S.anim(t => { const q = CMI.ease((t - at) / .9); b.style.width = (W * q) + 'px'; v.style.left = (lw + W * q + 14) + 'px'; v.style.opacity = q; });
      });
    } else {
      const bw = Math.min(o.bw || 120, (o.w - 80 - gap * (n - 1)) / n), tot = n * bw + (n - 1) * gap, x0 = (o.w - tot) / 2, base = top + ih;
      S.el('', { x: 30, y: base, w: o.w - 60, h: 1, parent: p, style: 'background:rgba(148,170,210,.25)' });
      o.items.forEach((it, i) => {
        const x = x0 + i * (bw + gap), at = K(S, it), c = it.c || col.elec, Hh = ih * Math.abs(it.v) / max;
        const b = S.el('', { x, y: base, w: bw, h: 0, parent: p, style: `background:${c};border-radius:4px 4px 0 0;opacity:.9` });
        const v = S.el(`<div style="font:600 22px JBM;color:${c};text-align:center;width:${bw + 40}px">${it.txt || it.v}</div>`, { x: x - 20, y: base - 34, parent: p });
        S.el(`<div style="font:500 19px/1.2 Inter;color:#c7d0de;text-align:center;width:${bw + 40}px">${it.l}</div>`, { x: x - 20, y: base + 14, parent: p }, { at, dy: 0 });
        S.anim(t => { const q = CMI.ease((t - at) / .9); b.style.height = (Hh * q) + 'px'; b.style.top = (base - Hh * q) + 'px'; v.style.top = (base - Hh * q - 34) + 'px'; v.style.opacity = q; });
      });
    }
    return p;
  };
  /* financial statement table: rows {l, v, v2, k, d, tot, c, ind, hl} */
  H.fs = (S, o) => {
    const p = H.panel(S, o.x, o.y, o.w, o.h, o.title, o.at, { titleR: o.titleR, titleRc: o.titleRc });
    const fs = o.fs || 25, rh = o.rh || 54, y0 = o.title ? 66 : 24;
    if (o.cols) S.el(`<div style="display:flex;font:500 16px JBM;letter-spacing:1.4px;color:#5f6e86;text-transform:uppercase"><span style="flex:1"></span>${o.cols.map(c => `<span style="width:${o.cw || 190}px;text-align:right">${c}</span>`).join('')}</div>`, { x: 26, y: y0 - 6, w: o.w - 52, parent: p }, { at: o.at + .2, dy: 0 });
    const yy = y0 + (o.cols ? 30 : 0);
    o.rows.forEach((r, i) => {
      const c = r.c || (r.tot ? col.text : '#d6deea'), vals = [r.v].concat(r.v2 !== undefined ? [r.v2] : []);
      const d = S.el(`<div style="display:flex;align-items:center;height:${rh}px;${r.tot ? 'border-top:1px solid rgba(148,170,210,.28);' : 'border-top:1px solid rgba(148,170,210,.06);'}padding-left:${(r.ind || 0) * 28}px">
        <span style="flex:1;font:${r.tot ? 700 : 400} ${fs}px Inter;color:${c}">${r.l}</span>${vals.map(v => `<span style="width:${o.cw || 190}px;text-align:right;font:${r.tot ? 700 : 500} ${fs}px JBM;color:${c}">${v}</span>`).join('')}</div>`,
        { x: 26, y: yy + i * rh, w: o.w - 52, parent: p }, { at: K(S, r), dy: 0, dx: -10 });
      if (r.hl) S.hl(d, K(S, r.hl), r.hl.until !== undefined ? S.at(r.hl.until) : null, r.hl.c || 'rgba(232,180,76,.55)');
      r.el = d;
    });
    return p;
  };
  /* calculation / formula panel: lines {t, k, d, fs, c} (HTML allowed; .em = amber) */
  H.calc = (S, o) => {
    const p = H.panel(S, o.x, o.y, o.w, o.h, o.title, o.at);
    o.lines.forEach((l, i) => S.el(`<div class="calc" style="font-size:${l.fs || o.fs || 28}px;white-space:pre;${l.c ? 'color:' + l.c : ''}">${l.t}</div>`, { x: 30, y: (o.title ? 66 : 30) + i * (o.lh || 56), parent: p }, { at: K(S, l), dy: 0, dx: -10 }));
    return p;
  };
  /* formula banner: big centred formula */
  H.formula = (S, o) => S.el(`<div style="font:700 ${o.fs || 40}px/1.25 Inter;color:#f1f5fb;text-align:center">${o.t}</div>${o.s ? `<div style="font:400 22px JBM;color:#9aa8be;margin-top:12px;text-align:center">${o.s}</div>` : ''}`,
    { x: o.x, y: o.y, w: o.w, cls: 'panel', style: `padding:26px 30px;border-color:${o.c || 'rgba(232,180,76,.45)'}` }, { at: o.at });
  /* browser-style interface illustration (not a screenshot) */
  H.ui = (S, o) => {
    const box = S.el(`<div class="bar"><i></i><i></i><i></i><div class="url">${o.url}</div></div>${o.tabs ? `<div class="tabs">${o.tabs.map((t, i) => `<span class="tab" data-i="${i}">${t}</span>`).join('')}</div>` : ''}`, { x: o.x, y: o.y, w: o.w, h: o.h, cls: 'ui' }, { at: o.at, dy: 10 });
    if (o.tabs && o.on) {
      const tabs = box.querySelectorAll('.tab');
      S.anim(t => { let cur = -1; o.on.forEach(z => { if (t >= K(S, z)) cur = z.i; }); tabs.forEach((el, i) => el.classList.toggle('on', i === cur)); });
    }
    S.el(`<span style="font:500 14px JBM;letter-spacing:1.4px;color:#5f6e86">${o.note || 'INTERFACE ILLUSTRATION · NOT AN ACTUAL SCREENSHOT'}</span>`, { x: o.x, y: o.y + o.h + 10 }, { at: o.at + .3, dy: 0 });
    const body = S.el('', { x: 0, y: o.tabs ? 108 : 46, w: o.w, h: o.h - (o.tabs ? 108 : 46), parent: box });
    return body;
  };
  H.tag = (S, html, x, y, at, c = col.amber, o = {}) => S.el(`<span class="tag" style="color:${c};border-color:${c};background:rgba(4,11,23,.6);${o.fs ? 'font-size:' + o.fs + 'px' : ''}">${html}</span>`, { x, y }, { at, dy: 0, until: o.until });
  /* simple line chart (normalised points) */
  H.line = (S, o) => S.schematic(o.x, o.y, o.w, o.h, { at: o.at, dur: o.dur || 2.4, color: o.color || col.bull, title: o.title, pts: o.pts, sw: o.sw, zones: o.zones || [], lines: o.lines || [], labels: o.labels || [], panel: o.panel });
  /* label + bar splitting a whole into parts: parts {l, v, c} (v as share 0..1) */
  H.split = (S, o) => {
    const p = H.panel(S, o.x, o.y, o.w, o.h, o.title, o.at);
    const bw = o.w - 60; let acc = 0;
    o.parts.forEach(pt => {
      const x = 30 + acc * bw, w = pt.v * bw, at = K(S, pt); acc += pt.v;
      const b = S.el('', { x, y: o.title ? 74 : 30, w: 0, h: 64, parent: p, style: `background:${pt.c};opacity:.88` });
      S.anim(t => { b.style.width = (w * CMI.ease((t - at) / .8)) + 'px'; });
      S.el(`<div style="font:600 21px Inter;color:${pt.c}">${pt.l}</div>${pt.s ? `<div style="font:400 18px JBM;color:#9aa8be;margin-top:4px">${pt.s}</div>` : ''}`, { x: x + 4, y: (o.title ? 74 : 30) + 80, w: Math.max(w, 200), parent: p }, { at: at + .4, dy: 0 });
    });
    return p;
  };
  /* multi-series plot in a panel: series {pts:[[x,y]..] normalised, c, dash, sw, k, d, dur, label}; tags {x,y,t,c,k,d} */
  H.plot = (S, o) => {
    const p = H.panel(S, o.x, o.y, o.w, o.h, o.title, o.at, { titleR: o.titleR, style: o.bare ? 'background:none;border:none;box-shadow:none' : '' });
    const pad = o.pad || 50, top = o.title ? 70 : 30, iw = o.w - 2 * pad, ih = o.h - top - 40;
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('width', o.w); s.setAttribute('height', o.h); s.style.position = 'absolute'; s.style.left = 0; s.style.top = 0; s.style.overflow = 'visible'; p.appendChild(s);
    const P = pt => [pad + pt[0] * iw, top + (1 - pt[1]) * ih];
    /* candlestick series: sr.candles = number of candles following the normalised path sr.pts (illustrative, seeded) */
    const ohlc = sr => {
      if (sr._c) return sr._c;
      let z = sr.seed || 7; const rnd = () => { z = (z * 1103515245 + 12345) % 2147483648; return z / 2147483648; };
      const at = x => { const p = sr.pts; for (let i = 1; i < p.length; i++) if (x <= p[i][0]) { const f = (x - p[i - 1][0]) / (p[i][0] - p[i - 1][0] || 1); return p[i - 1][1] + (p[i][1] - p[i - 1][1]) * f; } return p[p.length - 1][1]; };
      const n = sr.candles, vol = sr.vol || .03, out = []; let prev = at(0);
      for (let i = 0; i < n; i++) {
        const cl = at((i + 1) / n) + (rnd() - .5) * vol * 2, op = prev + (rnd() - .5) * vol * .6;
        const hi = Math.max(op, cl) + rnd() * vol * 1.2, lo = Math.min(op, cl) - rnd() * vol * 1.2; out.push([op, hi, lo, cl]); prev = cl;
      }
      return (sr._c = out);
    };
    const candles = (sr, t) => {
      const cs = ohlc(sr), n = cs.length, q = CMI.ease((t - K(S, sr)) / (sr.dur || 2.2)); if (q <= 0) return '';
      const cw = iw / n, bw = Math.max(3, cw * .62), shown = q * n; let g = '';
      cs.forEach(([op, hi, lo, cl], i) => {
        const p = Math.min(1, Math.max(0, shown - i)); if (p <= 0) return;
        const x = pad + (i + .5) * cw, Y = v => top + (1 - v) * ih, up = cl >= op, c = up ? (sr.up || '#26a69a') : (sr.down || '#ef5350');
        g += `<g opacity="${p}"><line x1="${x}" x2="${x}" y1="${Y(hi)}" y2="${Y(lo)}" stroke="${c}" stroke-width="1.6"/><rect x="${x - bw / 2}" y="${Math.min(Y(op), Y(cl))}" width="${bw}" height="${Math.max(2, Math.abs(Y(cl) - Y(op)))}" fill="${c}" rx="1"/></g>`;
      });
      if (sr.label && q > .95) { const l = cs[n - 1]; g += `<text x="${pad + iw}" y="${top + (1 - l[1]) * ih + (sr.ly || -16)}" text-anchor="end" font-family="JBM" font-weight="500" font-size="17" fill="${sr.lc || '#9aa8be'}">${sr.label}</text>`; }
      return g;
    };
    S.anim(t => {
      let g = '';
      (o.bands || []).forEach(b => { const q = CMI.ease((t - K(S, b)) / .5); if (q <= 0) return; const [x1, y1] = P([b.x1, b.y2]), [x2, y2] = P([b.x2, b.y1]); g += `<rect x="${x1}" y="${y1}" width="${(x2 - x1) * q}" height="${y2 - y1}" fill="${b.c}" fill-opacity=".12" stroke="${b.c}" stroke-opacity=".6" stroke-dasharray="6 5"/>`; });
      (o.series || []).forEach(sr => {
        if (sr.candles) { g += candles(sr, t); return; }
        const q = CMI.easeIO ? CMI.easeIO((t - K(S, sr)) / (sr.dur || 2.2)) : CMI.ease((t - K(S, sr)) / (sr.dur || 2.2)); if (q <= 0) return;
        const pts = sr.pts.map(P); let L2 = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L2 += l; }
        let rem = q * L2, d = `M${pts[0][0]},${pts[0][1]}`, last = pts[0];
        for (let i = 1; i < pts.length; i++) { if (rem >= seg[i - 1]) { d += ` L${pts[i][0]},${pts[i][1]}`; rem -= seg[i - 1]; last = pts[i]; } else { const f = rem / seg[i - 1]; last = [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f]; d += ` L${last[0]},${last[1]}`; break; } }
        g += `<path d="${d}" fill="none" stroke="${sr.c}" stroke-width="${sr.sw || 3}" stroke-dasharray="${sr.dash ? '9 7' : ''}" stroke-linejoin="round" stroke-linecap="round"/>`;
        if (sr.label && q > .95) g += `<text x="${pts[pts.length - 1][0]}" y="${pts[pts.length - 1][1] + (sr.ly || -16)}" text-anchor="end" font-family="JBM" font-weight="500" font-size="17" fill="${sr.c}">${sr.label}</text>`;
      });
      (o.tags || []).forEach(tg => { const q = CMI.ease((t - K(S, tg)) / .4); if (q <= 0) return; const [x, y] = P([tg.x, tg.y]); g += `<g opacity="${q}">${tg.dot ? `<circle cx="${x}" cy="${y}" r="6" fill="${tg.c}"/>` : ''}<text x="${x + (tg.dx || 0)}" y="${y + (tg.dy || -16)}" text-anchor="${tg.a || 'middle'}" font-family="Inter" font-weight="700" font-size="${tg.fs || 20}" fill="${tg.c}">${tg.t}</text></g>`; });
      s.innerHTML = g;
    });
    return p;
  };
  /* waterfall: items {l, v (signed, or total value when tot), tot, k, d} */
  H.waterfall = (S, o) => {
    const p = H.panel(S, o.x, o.y, o.w, o.h, o.title, o.at);
    const top = 80, bot = 80, ih = o.h - top - bot, n = o.items.length, gap = o.gap || 22, bw = (o.w - 80 - gap * (n - 1)) / n, max = o.max, min = o.min || 0;
    const Y = v => top + ih * (max - v) / (max - min);
    let run = 0;
    o.items.forEach((it, i) => {
      const x = 40 + i * (bw + gap), at = K(S, it);
      let a, b, cc;
      if (it.tot) { a = 0; b = it.v; run = it.v; cc = it.c || col.elec; if (it.v < 0) it.neg = 1; } else { a = run; b = run + it.v; run = b; cc = it.v < 0 ? col.bear : col.bull; }
      const y1 = Y(Math.max(a, b)), y2 = Y(Math.min(a, b));
      const bar = S.el('', { x, y: y1, w: bw, h: 0, parent: p, style: `background:${cc};opacity:.88;border-radius:3px` });
      S.anim(t => { const q = CMI.ease((t - at) / .7); bar.style.height = ((y2 - y1) * q) + 'px'; if (it.v < 0) bar.style.top = y1 + 'px'; else bar.style.top = (y2 - (y2 - y1) * q) + 'px'; });
      S.el(`<div style="font:600 20px JBM;color:${cc};text-align:center;width:${bw + 30}px">${it.txt || (it.tot ? it.v : (it.v > 0 ? '+' : '−') + Math.abs(it.v))}</div>`, { x: x - 15, y: (it.tot && it.v < 0) ? y2 + 8 : y1 - 32, parent: p }, { at: at + .5, dy: 0 });
      S.el(`<div style="font:500 17px/1.2 Inter;color:#c7d0de;text-align:center;width:${bw + 20}px">${it.l}</div>`, { x: x - 10, y: top + ih + 14, parent: p }, { at, dy: 0 });
    });
    S.el('', { x: 30, y: Y(0), w: o.w - 60, h: 1, parent: p, style: 'background:rgba(148,170,210,.25)' });
    return p;
  };
  L.H = H;

  /* ------------------------------------------------------------------ scenes */
  L.scene = o => ({ label: o.label, hold: o.hold || 0, cues: N(o.cues), build(S, C) { o.build(S, C, H, o); } });

  L.title = o => L.scene({
    label: 'INTRODUCTION', hold: .4, cues: o.cues, build(S, C) {
      S.el(`<div class="kicker" style="font-size:20px;letter-spacing:5px">${o.kicker}</div>`, { x: 104, y: 120 }, { at: S.at(0, -.2) });
      S.el(`<div class="h1" style="font-size:${o.tfs || 74}px">${o.title}</div>`, { x: 100, y: 158, w: 1300 }, { at: S.at(0) });
      const sy = o.subY || (o.title.includes('<br>') ? 340 : 290);
      S.el(`<div class="lead">${o.sub}</div>`, { x: 104, y: sy, w: 1400 }, { at: S.at(0, .3) });
      S.el('<div class="rule" style="width:320px"></div>', { x: 104, y: sy + 62 }, { at: S.at(0, .5), dy: 0, dx: -20 });
      S.el('<div class="ptitle" style="letter-spacing:4px">LEARNING OBJECTIVES</div>', { x: 104, y: sy + 106 }, { at: S.at(o.objK || 1, -.2) });
      S.bullets(o.obj.map(x => x.t), 104, sy + 146, 1050, o.obj.map(x => K(S, x)), { check: true, size: 27 });
      if (o.art) o.art(S, C, H);
    }
  });

  L.bullets = o => L.scene({
    label: o.label, hold: o.hold, cues: o.cues, build(S, C) {
      H.head(S, o.kicker, o.title, S.at(0, -.3));
      const w = o.side ? 1060 : 1780;
      S.bullets(o.items.map(i => ({ t: i.t, c: i.c, x: i.x })), 60, o.y || 175, w, o.items.map(i => K(S, i)), { check: o.check, size: o.size || 29 });
      if (o.side) o.side(S, C, H);
      if (o.note) S.el(`<div class="body" style="color:#9aa8be">${o.note.t}</div>`, { x: 60, y: o.note.y || 700, w: 1780 }, { at: K(S, o.note) });
    }
  });

  L.cards = o => L.scene({
    label: o.label, hold: o.hold, cues: o.cues, build(S, C) {
      H.head(S, o.kicker, o.title, S.at(0, -.3));
      const cols = o.cols || 3, gap = 24, w = (1800 - gap * (cols - 1)) / cols, h = o.h || 230, y0 = o.y0 || 170;
      o.cards.forEach((c, i) => {
        const cc = i % cols, row = Math.floor(i / cols), color = c.c || (o.bad ? col.bear : col.amber);
        const top = `<div style="display:flex;justify-content:space-between;align-items:center"><span class="num" style="color:${color}">${c.n !== undefined ? c.n : String(i + 1).padStart(2, '0')}</span>${c.tag ? `<span style="font:500 15px JBM;letter-spacing:1.2px;color:${color}">${c.tag}</span>` : o.bad ? '<span style="color:#ef5350;font:700 26px Inter">✕</span>' : ''}</div>`;
        const d = S.el(`${top}<div class="ct" style="font-size:${o.tfs || 26}px">${c.t}</div>${c.b ? `<div class="cb" style="font-size:${o.bfs || 21}px">${c.b}</div>` : ''}`, { x: 60 + cc * (w + gap), y: y0 + row * (h + gap), w, h, cls: 'card', style: 'padding:22px' }, { at: K(S, c) });
        d.style.borderTop = `3px solid ${color}`;
        if (c.hl) S.hl(d, K(S, c.hl), c.hl.until !== undefined ? S.at(c.hl.until) : null);
      });
      if (o.note) S.el(`<div class="body" style="color:#9aa8be">${o.note.t}</div>`, { x: 60, y: o.note.y || (y0 + Math.ceil(o.cards.length / cols) * (h + gap) + 6), w: 1780 }, { at: K(S, o.note) });
      if (o.extra) o.extra(S, C, H);
    }
  });

  L.table = o => L.scene({
    label: o.label, hold: o.hold, cues: o.cues, build(S, C) {
      H.head(S, o.kicker, o.title, S.at(0, -.3));
      S.table(60, o.y || 170, o.w || 1800, o.cols, o.rows, o.rowK.map(k => typeof k === 'number' ? S.at(k) : S.at(k[0], k[1])), { colw: o.colw, colColor: o.colColor, fs: o.fs || 24, at: S.at(0, .3) });
      if (o.note) S.el(`<div class="body" style="color:#9aa8be;font-size:${o.note.fs || 26}px">${o.note.t}</div>`, { x: 60, y: o.note.y || 700, w: 1780 }, { at: K(S, o.note) });
      if (o.extra) o.extra(S, C, H);
    }
  });

  L.statement = o => L.scene({
    label: o.label, hold: o.hold, cues: o.cues, build(S, C) {
      S.el(`<div class="kicker">${o.kicker}</div>`, { x: 60, y: o.y || 150 }, { at: S.at(0, -.3) });
      S.el(`<div class="statement" style="font-size:${o.fs || 60}px">${o.text}</div>`, { x: 60, y: (o.y || 150) + 50, w: 1720 }, { at: S.at(0) });
      (o.subs || []).forEach((s, i) => S.el(`<div class="body" style="font-size:30px;color:#9aa8be">${s.t}</div>`, { x: 60, y: (o.y || 150) + (o.subY || 300) + i * 62, w: 1750 }, { at: K(S, s) }));
    }
  });

  /* two/three column comparison: cols {h, c, tag, items:[{t,k,d}]} */
  L.compare = o => L.scene({
    label: o.label, hold: o.hold, cues: o.cues, build(S, C) {
      H.head(S, o.kicker, o.title, S.at(0, -.3));
      const n = o.cols.length, gap = 30, w = (1800 - gap * (n - 1)) / n, h = o.h || 520;
      o.cols.forEach((c, i) => {
        const p = S.el(`<div style="display:flex;justify-content:space-between;align-items:center"><span class="h3" style="color:${c.c || '#f1f5fb'};font-size:${o.hfs || 30}px">${c.h}</span>${c.tag ? `<span class="tag" style="color:${c.c};border-color:${c.c}">${c.tag}</span>` : ''}</div>`, { x: 60 + i * (w + gap), y: o.y || 170, w, h, cls: 'card', style: `padding:28px;border-top:3px solid ${c.c || col.amber}` }, { at: K(S, c) });
        S.bullets(c.items.map(x => ({ t: x.t, c: x.c || c.c })), 28, 86, w - 56, c.items.map(x => K(S, x)), { size: o.size || 25, parent: p, check: o.check });
      });
      if (o.note) S.el(`<div class="body" style="color:#9aa8be">${o.note.t}</div>`, { x: 60, y: o.note.y || ((o.y || 170) + h + 24), w: 1780 }, { at: K(S, o.note) });
    }
  });

  /* common mistakes: items {t (mistake), f (fix), k, d} */
  L.mistakes = o => L.scene({
    label: o.label || 'COMMON MISTAKES', hold: o.hold, cues: o.cues, build(S, C) {
      H.head(S, o.kicker || 'COMMON MISTAKES', o.title, S.at(0, -.3));
      const n = o.items.length, cols = o.cols || (n > 3 ? 2 : 1), per = Math.ceil(n / cols), gap = 22, w = (1800 - gap * (cols - 1)) / cols, h = o.h || Math.min(150, (620 - (per - 1) * 18) / per);
      o.items.forEach((it, i) => {
        const cc = Math.floor(i / per), r = i % per;
        S.el(`<div style="display:flex;gap:18px"><span style="color:#ef5350;font:700 28px Inter;flex:none">✕</span><div><div style="font:600 ${o.tfs || 26}px/1.3 Inter;color:#f1f5fb">${it.t}</div><div style="font:400 ${o.ffs || 22}px/1.35 Inter;color:#9fe3c8;margin-top:10px"><span style="color:#34d399;font-weight:700">✓ </span>${it.f}</div></div></div>`,
          { x: 60 + cc * (w + gap), y: 170 + r * (h + 18), w, h, cls: 'panel', style: 'padding:22px 26px' }, { at: K(S, it), dy: 0, dx: -12 });
      });
    }
  });

  L.summary = o => L.scene({
    label: 'SUMMARY', hold: .6, cues: o.cues, build(S, C) {
      H.head(S, 'KEY TAKEAWAYS', o.title, S.at(0, -.3));
      const half = Math.ceil(o.points.length / 2);
      S.bullets(o.points.slice(0, half).map(p => p.t), 90, 190, 840, o.points.slice(0, half).map(p => K(S, p)), { check: true, size: o.size || 28 });
      S.bullets(o.points.slice(half).map(p => p.t), 970, 190, 860, o.points.slice(half).map(p => K(S, p)), { check: true, size: o.size || 28 });
      if (o.big) S.el(`<div style="font:700 34px Inter;color:#9aa8be;text-align:center">${o.big.t}</div>`, { x: 60, y: o.big.y || 560, w: 1800 }, { at: K(S, o.big) });
    }
  });

  L.refs = o => L.scene({
    label: 'REFERENCES', hold: 2.2, cues: o.cues || [['Rujukan untuk video ini dipaparkan di skrin. Sentiasa semak sumber rasmi untuk maklumat terkini.', 'The references for this video are shown on screen. Always check official sources for the latest information.']], build(S, C) {
      H.head(S, 'REFERENCES', 'Sources for this video', S.at(0, -.3));
      const rh = o.items.length > 6 ? 62 : 70;
      o.items.forEach((r, i) => S.el(`<div style="display:flex;justify-content:space-between;align-items:center;width:100%;gap:20px"><span style="display:flex;gap:20px;align-items:baseline"><span class="mono" style="color:#e8b44c;font-size:17px">${String(i + 1).padStart(2, '0')}</span><span style="font:600 ${o.fs || 20}px Inter">${r[0]}</span></span><span style="font:400 15px JBM;color:#5f6e86;flex:none">${r[1]}</span></div>`,
        { x: 60, y: 160 + i * (rh + 10), w: 1800, h: rh, cls: 'panel', style: 'display:flex;align-items:center;padding:0 24px' }, { at: S.at(0, .3 + i * .3) }));
    }
  });

  L.disclaimer = o => L.scene({
    label: 'DISCLAIMER', hold: 2.6, cues: o.cues || [['Capital Market Institute. Understanding Markets. Building Knowledge.', 'Capital Market Institute. Understanding Markets. Building Knowledge.']], build(S, C) {
      S.el(`<div style="text-align:center;width:100%"><svg width="56" height="50" viewBox="0 0 56 50"><path d="M28 3 L53 47 L3 47 Z" fill="none" stroke="#e8b44c" stroke-width="3.5" stroke-linejoin="round"/><line x1="28" y1="19" x2="28" y2="33" stroke="#e8b44c" stroke-width="3.5" stroke-linecap="round"/><circle cx="28" cy="40" r="2.4" fill="#e8b44c"/></svg>
        <div class="kicker" style="margin-top:20px;letter-spacing:4px">DISCLAIMER</div>
        <div style="font:700 34px Inter;color:#f1f5fb;margin-top:22px">Educational Content Only.</div>
        <div style="font:400 24px/1.45 Inter;color:#d6deea;margin-top:14px">This content is intended for general educational purposes and does not constitute investment advice or a recommendation to buy or sell any securities.</div>
        <div style="font:400 16px JBM;color:#7d8ba3;margin-top:18px">${o.note || 'All companies and figures in this video are illustrative examples unless otherwise stated.'}</div></div>`,
        { x: 440, y: 70, w: 1040, h: 450, cls: 'panel', style: 'border-color:rgba(232,180,76,.45);display:flex;align-items:center;padding:30px 70px' }, { at: S.at(0, -.6) });
      S.el(`<div style="text-align:center;width:1920px"><div style="font:800 34px Inter;letter-spacing:5px;color:#f1f5fb">CAPITAL MARKET INSTITUTE</div><div style="font:500 18px JBM;letter-spacing:5px;color:#5b8def;margin-top:12px">UNDERSTANDING MARKETS. BUILDING KNOWLEDGE.</div>${o.next ? `<div style="font:400 26px Inter;color:#9aa8be;margin-top:40px">${o.next}</div>` : ''}</div>`, { x: 0, y: 600 }, { at: S.at(0, .2) });
    }
  });

  L.EP = o => Object.assign({ theme: 'eq', badge: 'M2', intro: { logo: 'assets/cmi_logo.png', dur: 3.0, fade: .6 }, hl1: 'MODULE 2 · COMPANY ANALYSIS (FUNDAMENTALS)', hl2: 'CAPITAL MARKET INSTITUTE · EQUITY SERIES' }, o);

  /* ----------------------------------------------------- standard references */
  L.REF = {
    bursaMR: ['Bursa Malaysia — Main Market Listing Requirements (Chapters 9 & 14)', 'bursamalaysia.com/regulation/listing_requirements/main_market'],
    bursaAnn: ['Bursa Malaysia — Company Announcements', 'bursamalaysia.com/market_information/announcements/company_announcement'],
    bursaSector: ['Bursa Malaysia — Sector classification of listed issuers', 'bursamalaysia.com'],
    bursaLearn: ['Bursa Malaysia — Bursa Academy / investor education', 'bursamalaysia.com'],
    ca2016: ['Companies Act 2016 (Act 777) — ss. 8, 136–139, 219', 'agc.gov.my · ssm.com.my'],
    cmsa: ['Capital Markets and Services Act 2007 (Act 671) — Part V Div. 2, insider trading (s. 188)', 'sc.com.my'],
    sc: ['Securities Commission Malaysia — InvestSmart® investor education', 'sc.com.my · investsmartsc.my'],
    bnm: ['Bank Negara Malaysia — Monetary Policy Statements (OPR)', 'bnm.gov.my'],
    mfrs: ['MASB — MFRS 101 (presentation; replaced by MFRS 18 from 1 Jan 2027), MFRS 107 (cash flows), MFRS 133 (EPS)', 'masb.org.my'],
    tv: ['TradingView Help Center — financial data, Stock Screener, data coverage', 'tradingview.com/support'],
    i3: ['i3investor — KLSE stock pages', 'klse.i3investor.com'],
    poems: ['Phillip Capital Sdn Bhd — POEMS MY', 'phillip.com.my'],
    graham: ['Benjamin Graham — The Intelligent Investor (rev. ed., HarperBusiness, 2003)', 'ISBN 978-0-06-055566-5'],
    cfa: ['CFA Institute — Equity valuation & financial reporting readings', 'cfainstitute.org']
  };

  if (typeof module !== 'undefined') module.exports = L; else window.L = L;
})();
