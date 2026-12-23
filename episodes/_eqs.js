/* CMI Equity Series — shared scene library (Module 3, videos 02–08). Cues are [BM subtitle, EN narration] pairs. */
(function () {
  const br = typeof window !== 'undefined', L = br ? window.L : require('./_lib.js'), Q = br ? window.EQ : require('./_eq.js');
  const C = { bull: '#26a69a', bear: '#ef5350', liq: '#22d3ee', poi: '#8b7cf6', amber: '#e8b44c', blue: '#5b8def', green: '#34d399', text: '#f1f5fb', sub: '#9aa8be', dim: '#7f8da6', risk: '#f59e0b' };
  const Z = { C, HYP: 'HYPOTHETICAL ILLUSTRATION' };
  const cv = q => Array.isArray(q) ? { t: q[0], en: q[1] } : q, cs = a => a.map(cv);
  const at = (S, a, df) => a === undefined ? S.at(df || 0) : Array.isArray(a) ? S.at(a[0], a[1] || 0) : S.at(a);
  Z.am = t => `<span style="color:#e8b44c">${t}</span>`;
  Z.gr = t => `<span style="color:#26a69a">${t}</span>`; Z.rd = t => `<span style="color:#ef5350">${t}</span>`;
  const big = (S, o, y) => o && S.el(`<div style="font:800 ${o.fs || 38}px/1.25 Inter;letter-spacing:-.4px;text-align:center;width:1800px">${o.t}</div>`, { x: 60, y: o.y || y }, { at: at(S, o.a) });
  const foot = (S, o, y) => o && S.el(`<div class="body" style="color:#9aa8be;font-size:25px">${o.t}</div>`, { x: 60, y: o.y || y, w: 1800 }, { at: at(S, o.a) });
  const bar = (S, x, y, w, col, t) => S.el('', { x, y, w, h: 3, style: `background:${col};border-radius:2px` }, { at: t, dy: 0 });

  /* one declarative chart */
  Z.draw = (S, o) => {
    const k = o.k, r = Q.range(k, o.pad || .05), ch = S.chart(Object.assign({ x: 60, y: 160, w: 1800, h: 560, dec: 2, step: .1, slots: k.length + 7 }, r,
      o, { candles: k, title: o.title === undefined ? `DAILY · ${Z.HYP}` : o.title, at: at(S, o.a, 0) - .3, volAt: o.volA ? at(S, o.volA) : undefined }));
    let rv = o.reveal || [['end', 0, .4, .1]];
    rv.forEach(q => ch.reveal(q[0] === 'end' ? k.length - 1 : q[0], S.at(q[1], q[2] || 0), q[3] || .1));
    (o.ann || []).forEach(z => { const a = Object.assign({}, z, { at: at(S, z.a) }); if (z.u) a.until = at(S, z.u); const ty = z.k; delete a.k; delete a.a; delete a.u;
      if (ty === 'sw') { const e = Q.ext(k, z.x[0], z.x[1], z.x[2]); return ch.marker(Object.assign({ i: e.i, p: e.p, pos: z.x[2] ? 'above' : 'below', c: C.text, fs: 20 }, a)); }
      if (ty === 'trade') a.tags = false;
      ch[{ chl: 'candleHL', q: 'question' }[ty] || ty](a); });
    if (o.top) bar(S, ch.o.x, ch.o.y, ch.o.w, o.top, at(S, o.a, 0) - .3);
    return ch;
  };
  /* labelled rows panel: rows = [[LABEL, text, a, color]] */
  Z.rows = (S, o, x, y, w, h) => {
    const p = S.el('', { x, y, w, h, cls: 'panel' }, { at: at(S, o.a, 0) - .3 }); let y0 = 26;
    if (o.kicker) { S.el(`<div class="kicker" style="font-size:16px">${o.kicker}</div>`, { x: 28, y: y0, parent: p }); y0 += 32; }
    if (o.title) { S.el(`<div class="h3" style="font-size:${o.tfs || 28}px">${o.title}</div>`, { x: 28, y: y0, w: w - 56, parent: p }); y0 += 54; } else if (o.kicker) y0 += 10;
    const st = o.step || (h - y0 - 10) / o.rows.length;
    o.rows.forEach((r, i) => S.el(o.kv ? `<div style="display:flex;justify-content:space-between;width:${w - 56}px;border-bottom:1px solid rgba(148,170,210,.08);padding-bottom:8px"><span style="font:500 21px Inter;color:#9aa8be">${r[0]}</span><span style="font:500 21px JBM;color:${r[3] || C.text}">${r[1]}</span></div>`
      : `<div style="font:500 14px JBM;letter-spacing:1.8px;color:${r[3] || C.amber}">${r[0]}</div><div style="font:400 ${o.fs || 22}px/1.3 Inter;color:#e3e9f2;margin-top:4px">${r[1]}</div>`, { x: 28, y: y0 + i * st, w: w - 56, parent: p }, { at: at(S, r[2]), dy: 0, dx: -10 }));
    return p;
  };
  const wrap = (o, build) => ({ label: o.label || o.kicker, lead: o.lead, hold: o.hold || 0, cues: cs(o.cues), build });
  const head = (S, o) => o.title && S.heading(o.kicker || '', o.title, S.at(0, -.3));

  /* chart (full width or with side panel) */
  Z.chart = o => wrap(o, S => {
    head(S, o); const h = o.h || 560, wide = !(o.side || o.panel);
    Z.draw(S, Object.assign({ w: wide ? 1800 : 1240, h }, o.chart));
    if (o.panel) Z.rows(S, o.panel, 1330, 160, 530, h);
    if (o.side) L.side(S, Object.assign({}, o.side, { items: o.side.items.map(i => Array.isArray(i) ? { t: i[0], k: [].concat(i[1])[0], d: [].concat(i[1])[1], c: i[2] || C.text } : i) }), 1330, 160, 530, h);
    foot(S, o.foot, 160 + h + 20); big(S, o.big, 160 + h + 24); (o.tags || []).forEach(q => S.el(`<span class="tag" style="color:${q.c};border-color:${q.c}">${q.t}</span>`, { x: q.x, y: q.y || 160 + h + 18 }, { at: at(S, q.a) }));
  });
  /* 2–4 charts in a grid */
  Z.multi = o => wrap(o, S => {
    head(S, o); const n = o.charts.length, cols = o.cols || (n === 4 ? 2 : n), rows = Math.ceil(n / cols), gap = 26, w = (1800 - gap * (cols - 1)) / cols, h = o.h || (rows > 1 ? 295 : 500), y0 = rows > 1 ? 145 : 160;
    o.charts.forEach((q, i) => { const x = 60 + (i % cols) * (w + gap), y = y0 + Math.floor(i / cols) * (h + 18 + (o.capH || 0)); Z.draw(S, Object.assign({ x, y, w, h }, q));
      if (q.cap) S.el(`<div style="font:600 ${o.cfs || 23}px/1.3 Inter;color:${q.top || C.text}">${q.cap}</div>`, { x: x + 8, y: y + h + 12, w: w - 16 }, { at: at(S, q.capA || q.a) }); });
    foot(S, o.foot, 742); big(S, o.big, 748);
  });
  Z.title = o => L.title(Object.assign({ kicker: `VIDEO 0${o.n} · MODULE 3 · READING CHART & MARKET`, schem: { panel: false, pts: o.pts || [[0, .1], [.22, .42], [.34, .28], [.6, .7], [.72, .55], [1, .95]], k: 0, d: .6 } }, o, { cues: cs(o.cues) }));
  Z.cards = o => L.cards(Object.assign({ tfs: 27, bfs: 22, h: 245 }, o, { cues: cs(o.cues), cards: o.cards.map(q => Array.isArray(q) ? { t: q[0], b: q[1], k: [].concat(q[2])[0], d: [].concat(q[2])[1], c: q[3], n: q[4] } : q) }));
  Z.flow = o => L.flow(Object.assign({ per: 4, bh: 140, y0: 200, rg: 90 }, o, { cues: cs(o.cues), steps: o.steps.map(q => ({ t: q[0], s: q[1], k: [].concat(q[2])[0], d: [].concat(q[2])[1], c: q[3], fs: 25 })) }));
  Z.table = o => wrap(o, S => { head(S, o); S.table(60, 160, 1800, o.cols, o.rows, o.at.map(a => at(S, a)), { colw: o.colw, fs: o.fs || 25, at: S.at(0) }); foot(S, o.foot, 720); big(S, o.big, 740); });
  Z.kc = o => L.kc({ title: 'Try to answer before the reveal', intro: cv(['Semakan pengetahuan. Hentikan video seketika dan cuba jawab dahulu.', 'Knowledge check. Pause the video, and try to answer first.']), qs: o.map(q => ({ q: q[0], a: q[1], qs: cv(q[2]), as: cv(q[3]) })) });
  Z.summary = o => ({ label: 'SUMMARY', hold: .6, cues: cs([['Mari kita rumuskan.', 'Let us summarise.']].concat(o.pts.map(p => p[1]))), build(S) {
    S.heading('KEY POINTS', 'What to remember', S.at(0, -.3)); const n = Math.ceil(o.pts.length / 2);
    S.bullets(o.pts.slice(0, n).map(p => ({ t: p[0] })), 90, 180, 850, o.pts.slice(0, n).map((_, i) => S.at(i + 1)), { check: true, size: 29 });
    S.bullets(o.pts.slice(n).map(p => ({ t: p[0] })), 970, 180, 880, o.pts.slice(n).map((_, i) => S.at(i + 1 + n)), { check: true, size: 29 });
    big(S, { t: o.big, a: [o.pts.length, 2], fs: 40 }, 590); } });
  Z.VIDS = ['Technical Analysis Overview', 'Reading Candlesticks', 'The 4 Rules of Technical Analysis', 'Trends & Market Phases', 'The Setup We Look For: Uptrend (HH, HL)', 'Continuation Patterns', 'Reversal Patterns: Double Top & Double Bottom', 'Support & Resistance'];
  Z.next = (n, cues) => ({ label: n < 8 ? 'UP NEXT' : 'MODULE COMPLETE', hold: .8, cues: cs(cues), build(S) {
    S.heading('EQUITY SERIES · MODULE 3', 'Reading Chart & Market — eight videos', S.at(0, -.3)); const l = cues.length - 1;
    Z.VIDS.forEach((t, i) => { const cur = i === n - 1; const d = S.el(`<span class="mono" style="font-size:19px;color:${cur ? '#e8b44c' : i < n ? '#34d399' : '#5f6e86'};margin-right:24px">${i < n - 1 ? '✓&nbsp;' : '0' + (i + 1)}</span><span style="font:${cur ? 700 : 500} 25px Inter;color:${cur ? '#f1f5fb' : '#c7d0de'}">${t}</span>`, { x: 90, y: 150 + i * 76, w: 960, h: 64, cls: 'panel', style: 'display:flex;align-items:center;padding:0 24px' }, { at: S.at(0, .1 + i * .12), dy: 0, dx: -12 });
      if (cur) d.style.borderColor = C.amber; if (i === n) S.hl(d, S.at(l, .6), null, 'rgba(91,141,239,.9)'); });
    S.el('<span class="tag" style="color:#e8b44c;border-color:#e8b44c">YOU ARE HERE</span>', { x: 1080, y: 166 + (n - 1) * 76 }, { at: S.at(0, 1.2) });
    if (n < 8) S.el('<span class="tag" style="color:#5b8def;border-color:#5b8def">UP NEXT</span>', { x: 1080, y: 166 + n * 76 }, { at: S.at(l, .8) }); } });
  Z.refs = (items, title) => L.refs({ title, kicker: 'REFERENCES', say: cv(['Rujukan untuk video ini dipaparkan di skrin.', 'The references for this video are shown on screen.']), items });
  Z.R = { murphy: s => ['John J. Murphy — Technical Analysis of the Financial Markets (1999)', s], nison: s => ['Steve Nison — Japanese Candlestick Charting Techniques', s], grimes: s => ['Adam Grimes — The Art and Science of Technical Analysis (Wiley, 2012)', s], rhea: s => ['Robert Rhea — The Dow Theory (1932)', s], edwards: s => ['Edwards & Magee — Technical Analysis of Stock Trends', s], wyckoff: s => ['Richard D. Wyckoff — market-cycle framework', s] };
  Z.end = n => ({ label: 'DISCLAIMER', hold: 2.6, cues: cs([['Video ini untuk tujuan pendidikan sahaja. Ia bukan nasihat pelaburan atau cadangan untuk membeli atau menjual mana-mana sekuriti.', 'This video is for educational purposes only. It is not investment advice, or a recommendation to buy or sell any security.'], ['Capital Market Institute. Understanding Markets. Building Knowledge.', 'Capital Market Institute. Understanding Markets. Building Knowledge.']]), build(S) {
    S.el(`<div style="text-align:center"><svg width="52" height="46" viewBox="0 0 52 46"><path d="M26 3 L49 43 H3 Z" fill="none" stroke="#e8b44c" stroke-width="3.4" stroke-linejoin="round"/><path d="M26 17v13M26 35v3" stroke="#e8b44c" stroke-width="3.6"/></svg><div class="kicker" style="margin-top:14px">DISCLAIMER</div><div style="font:700 34px Inter;margin-top:22px">Educational Content Only.</div><div class="body" style="margin-top:16px;font-size:24px">This content is intended for general educational purposes and does not constitute investment advice or a recommendation to buy or sell any securities.</div><div class="mono" style="margin-top:22px;font-size:17px;color:#7f8da6">All prices and charts in this video are hypothetical illustrations, not real market data.</div></div>`, { x: 380, y: 75, w: 1160, h: 430, cls: 'panel', style: 'border-color:#e8b44c55;display:flex;align-items:center;padding:36px 70px' }, { at: S.at(0, -.3) });
    S.el('<div style="text-align:center;width:1920px;font:800 32px Inter;letter-spacing:3px">CAPITAL MARKET INSTITUTE</div><div class="mono" style="text-align:center;width:1920px;color:#5b8def;font-size:19px;letter-spacing:3.4px;margin-top:14px">UNDERSTANDING MARKETS. BUILDING KNOWLEDGE.</div>', { x: 0, y: 600 }, { at: S.at(1) });
    S.el(`<div class="small" style="text-align:center;width:1920px;font-size:24px">${n < 8 ? `Up next: Video 0${n + 1} — ${Z.VIDS[n]}` : 'Module 3 — Reading Chart & Market · Complete'}</div>`, { x: 0, y: 716 }, { at: S.at(1, 1) }); } });

  /* ---- large candles: items {x (0..1), o,h,l,c in 0..100, a, w, cap}; notes {x, p, t, c, a, side} ---- */
  Z.candles = o => wrap(o, S => {
    head(S, o); const X0 = 60, W = o.panel ? 1240 : 1800, H = o.h || 560; S.el('', { x: X0, y: 160, w: W, h: H, cls: 'panel' }, { at: S.at(0, -.3) });
    if (o.ptitle) S.el(`<div class="ptitle">${o.ptitle}</div>`, { x: X0 + 24, y: 180 }, { at: S.at(0) });
    const s = S.svg(X0, 160, W, H), Y = p => 64 + (100 - p) / 100 * (H - 130), bw = o.bw || 90;
    S.anim(t => { let g = '';
      o.items.forEach(q => { const p = CMI.ease((t - at(S, q.a)) / .8); if (p <= 0) return; const x = q.x * W, col = q.col || (q.c >= q.o ? C.bull : C.bear), w = q.w || bw, m = (q.o + q.c) / 2, f = v => Y(m + (v - m) * p);
        g += `<g opacity="${p}"><line x1="${x}" x2="${x}" y1="${f(q.h)}" y2="${f(q.l)}" stroke="${col}" stroke-width="5"/><rect x="${x - w / 2}" y="${f(Math.max(q.o, q.c))}" width="${w}" height="${Math.max(4, Math.abs(f(q.o) - f(q.c)))}" fill="${col}" rx="3"/>${q.cap ? `<text x="${x}" y="${H - 20}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="${o.cfs || 22}" fill="${q.capc || col}">${q.cap}</text>` : ''}</g>`; });
      (o.notes || []).forEach(n => { const p = CMI.ease((t - at(S, n.a)) / .5); if (p <= 0) return; const x = n.x * W, d = n.side === 'left' ? -1 : 1, off = n.off || 56, x1 = x + d * (n.from === undefined ? 8 : n.from), x2 = x + d * off;
        if (n.p2 !== undefined) g += `<path d="M${x2 - d * 14},${Y(n.p)} H${x2} V${Y(n.p2)} H${x2 - d * 14}" fill="none" stroke="${n.c}" stroke-width="2.4" opacity="${p}"/><text x="${x2 + d * 14}" y="${(Y(n.p) + Y(n.p2)) / 2 + 8}" text-anchor="${d > 0 ? 'start' : 'end'}" font-family="Inter" font-weight="700" font-size="${n.fs || 23}" fill="${n.c}" opacity="${p}">${n.t}</text>`;
        else if (n.nl) g += `<text x="${x}" y="${Y(n.p) + 8}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="${n.fs || 23}" fill="${n.c}" opacity="${p}">${n.t}</text>`;
        else g += `<line x1="${x1}" x2="${x1 + (x2 - x1) * p}" y1="${Y(n.p)}" y2="${Y(n.p)}" stroke="${n.c}" stroke-width="2.2" stroke-dasharray="6 5"/><text x="${x2 + d * 12}" y="${Y(n.p) + 8}" text-anchor="${d > 0 ? 'start' : 'end'}" font-family="Inter" font-weight="700" font-size="${n.fs || 23}" fill="${n.c}" opacity="${p}">${n.t}</text>`; });
      s.innerHTML = g; });
    if (o.panel) Z.rows(S, o.panel, 1330, 160, 530, H); foot(S, o.foot, 180 + H); big(S, o.big, 184 + H);
  });
  /* ---- the life of one candle: legs = [[fraction of period, price]] ; marks = [{f, t, a}] ---- */
  Z.pathOf = (legs, seed, n = 160, nz = .006) => { const R = Q.rng(seed), o = []; for (let i = 0; i <= n; i++) { const f = i / n; let j = 1; while (j < legs.length - 1 && legs[j][0] < f) j++; const [a, b] = [legs[j - 1], legs[j]], u = Math.min(1, Math.max(0, (f - a[0]) / (b[0] - a[0]))), on = legs.some(q => Math.abs(q[0] - f) < .5 / n + 1e-9); let v = a[1] + (b[1] - a[1]) * u + (on ? 0 : (R() - .5) * 2 * nz); const mx = Math.max(...legs.map(q => q[1])), mn = Math.min(...legs.map(q => q[1])); o.push(Math.min(mx, Math.max(mn, v))); } legs.forEach(q => o[Math.round(q[0] * n)] = q[1]); return o; };
  Z.life = o => wrap(o, S => {
    head(S, o); const P = Z.pathOf(o.legs, o.seed || 3), mn = Math.min(...P) - .02, mx = Math.max(...P) + .02, H = 560, Y = p => 80 + (mx - p) / (mx - mn) * (H - 140);
    S.el('', { x: 60, y: 160, w: 1130, h: H, cls: 'panel' }, { at: S.at(0, -.3) }); S.el(`<div class="ptitle">${o.ptitle || 'INSIDE ONE TRADING DAY'} · ${Z.HYP}</div>`, { x: 84, y: 180 }, { at: S.at(0, -.2) });
    S.el('', { x: 1216, y: 160, w: 644, h: H, cls: 'panel' }, { at: S.at(0, -.1) }); S.el('<div class="ptitle">THE DAILY CANDLE FORMING</div>', { x: 1240, y: 180 }, { at: S.at(0) });
    const s = S.svg(60, 160, 1800, H), T = o.time.map(q => [q[0], at(S, q[1])]);
    S.anim(t => { let f = 0; for (let i = 1; i < T.length; i++) { if (t >= T[i][1]) f = T[i][0]; else { const u = (t - T[i - 1][1]) / (T[i][1] - T[i - 1][1]); if (u > 0) f = T[i - 1][0] + (T[i][0] - T[i - 1][0]) * Math.min(1, u); break; } }
      if (t < T[0][1]) { s.innerHTML = ''; return; } const n = Math.max(0, Math.round(f * (P.length - 1))), d = P.slice(0, n + 1), cur = d[n], hi = Math.max(...d), lo = Math.min(...d), op = P[0], col = cur >= op ? C.bull : C.bear, X = i => 40 + i / (P.length - 1) * 1010, cx = 1450;
      let g = `<line x1="40" x2="1050" y1="${Y(op)}" y2="${Y(op)}" stroke="#5f6e86" stroke-dasharray="4 6"/><text x="44" y="${Y(op) + (P[12] > op ? 24 : -12)}" font-family="JBM" font-size="15" fill="#7f8da6">OPEN</text><path d="${d.map((v, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ',' + Y(v).toFixed(1)).join(' ')}" fill="none" stroke="#c7d0de" stroke-width="2.6"/><circle cx="${X(n)}" cy="${Y(cur)}" r="7" fill="${col}"/><line x1="${X(n)}" x2="${cx - 60}" y1="${Y(cur)}" y2="${Y(cur)}" stroke="${col}" stroke-opacity=".35" stroke-dasharray="5 6"/>`;
      g += `<line x1="${cx}" x2="${cx}" y1="${Y(hi)}" y2="${Y(lo)}" stroke="${col}" stroke-width="5"/><rect x="${cx - 48}" y="${Y(Math.max(op, cur))}" width="96" height="${Math.max(4, Math.abs(Y(op) - Y(cur)))}" fill="${col}" rx="3"/>`;
      (o.marks || []).forEach(m => { const p = CMI.ease((t - at(S, m.a)) / .5); if (p <= 0) return; const y = Y(m.p); g += `<g opacity="${p}"><line x1="${cx + 8}" x2="${cx + 90}" y1="${y}" y2="${y}" stroke="${m.c || '#c7d0de'}" stroke-width="2" stroke-dasharray="5 5"/><text x="${cx + 100}" y="${y + 7 + (m.dy || 0)}" font-family="Inter" font-weight="700" font-size="21" fill="${m.c || '#f1f5fb'}">${m.t}</text></g>`; });
      s.innerHTML = g; });
    foot(S, o.foot, 742); big(S, o.big, 748);
  });
  /* ---- candlestick pattern lesson: chart + A–F rows. cues: anatomy, context, interpretation, confirmation, invalidation, mistake ---- */
  Z.pattern = o => { const n0 = o.ctx.length, n1 = n0 + o.pat.length, k = o.ctx.concat(o.pat, o.aft), hi = Math.max(...o.pat.map(x => x[1])), lo = Math.min(...o.pat.map(x => x[2])), up = o.dir > 0, cf = o.conf === undefined ? (up ? hi : lo) : o.conf, iv = o.inv === undefined ? (up ? lo : hi) : o.inv;
    const sc = Z.chart({ label: `${o.no} · ${o.name.toUpperCase()}`, kicker: `CANDLE PATTERN ${o.no}`, title: o.name, cues: o.cues, h: 600, foot: undefined,
      chart: { k, slots: k.length + 7, step: .05, yMin: Math.min(...k.map(x => x[2])) - .05, yMax: Math.max(...k.map(x => x[1])) + .05, reveal: [[n0 - 1, 0, -.2, .07], [n1 - 1, 0, 1.2, .5], ['end', 3, 1.2, .45]],
        ann: [{ k: 'chl', i1: n0, i2: n1 - 1, p1: lo - .008, p2: hi + .008, c: C.amber, t: o.name.toUpperCase(), below: !!o.below, a: [0, 2.4] }, { k: 'arrow', i1: 1, p1: o.ctx[1][up ? 1 : 2] + (up ? .05 : -.05), i2: n0 - 2, p2: o.ctx[n0 - 2][up ? 1 : 2] + (up ? .05 : -.05), c: C.dim, dash: true, a: [1, .3] },
          { k: 'hline', p: cf, from: n1 - 1, c: up ? C.bull : C.bear, label: up ? 'CONFIRMATION: CLOSE ABOVE' : 'CONFIRMATION: CLOSE BELOW', ly: up ? -22 : 22, a: 3 }, { k: 'hline', p: iv, from: n1 - 1, c: C.amber, label: 'INVALIDATION', ly: up ? 22 : -22, a: 4 }] },
      panel: { rows: ['ANATOMY', 'CONTEXT', 'INTERPRETATION', 'CONFIRMATION', 'INVALIDATION', 'COMMON MISTAKE'].map((l, i) => [l, o.rows[i], i, [C.text, C.blue, C.poi, up ? C.bull : C.bear, C.amber, C.risk][i]]), fs: 21 } });
    sc.chk = [[`${o.name}: confirmed by a close beyond the level`, o.aft.some(x => up ? x[3] > cf : x[3] < cf)], [`${o.name}: not invalidated afterwards`, o.aft.every(x => up ? x[2] >= iv - 1e-9 : x[1] <= iv + 1e-9)], [`${o.name}: context trend`, up ? o.ctx[n0 - 1][3] < o.ctx[0][0] - .1 : o.ctx[n0 - 1][3] > o.ctx[0][0] + .1], [`${o.name}: valid OHLC`, k.every(c => c[1] >= Math.max(c[0], c[3]) && c[2] <= Math.min(c[0], c[3]))]];
    return sc; };
  /* ---- chart-pattern lesson. rows = [[LABEL, text, a, color]] ---- */
  Z.lesson = o => Z.chart(Object.assign({ h: 610 }, o, { panel: Object.assign({ fs: 20 }, o.panel) }));
  /* entry / SL / target boxes with price labels. li = index where labels end */
  Z.tr = (i, e, s, t, a, li, o = {}) => { const up = t > e; return [Object.assign({ k: 'trade', i, entry: e, sl: s, tp: t, a, to: li }, o), ...[['TARGET ', t, C.bull, up ? -18 : 18], ['ENTRY ', e, C.text, 0], ['SL ', s, C.bear, up ? 18 : -18]].map(([l, p, c, dy], j) => ({ k: 'label', i: li, p, t: l + p.toFixed(2), c, dy, anchor: 'end', a: [[].concat(a)[0], ([].concat(a)[1] || 0) + .4 + j * .15], u: o.u }))]; };
  Z.rr = (e, s, t) => Math.abs(t - e) / Math.abs(e - s);
  Z.plan = (S0, rows) => ({ kicker: 'TRADE PLAN · RM PER SHARE', kv: true, step: 52, rows });

  Z.episode = (n, title, scenes, checks) => { scenes[0].lead = 3.3; const E = { id: `m3v0${n}`, theme: 'eq', intro: 3.05, badge: 'M3', hl1: 'MODULE 3 · READING CHART & MARKET', hl2: 'CAPITAL MARKET INSTITUTE · EQUITY SERIES', video: `VIDEO 0${n}`, title, scenes, checks: () => (checks ? checks() : []).concat(scenes.flatMap(s => s.chk || [])) }; if (br) window.EPISODE = E; return E; };
  if (br) window.EQS = Z; else module.exports = Z;
})();
