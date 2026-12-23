/* CMI Equity Series helpers: hypothetical-candle generator (seeded, 1-sen ticks) and REAL indicator maths,
 * so every on-chart label / indicator is computed from the candles that are shown. */
(function () {
  const EQ = {}, r2 = x => Math.round(x * 100) / 100;
  EQ.rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  /* legs = [[nCandles, targetClose, noise?, wick?], ...] */
  EQ.build = (start, legs, o = {}) => {
    const R = EQ.rng(o.seed || 1), out = []; let prev = start;
    legs.forEach(([n, tgt, nz, wk]) => {
      const a = prev, noise = nz === undefined ? (o.noise || .012) : nz, wick = wk === undefined ? (o.wick || .014) : wk;
      for (let k = 1; k <= n; k++) {
        const c = r2(a + (tgt - a) * k / n + (k === n ? 0 : (R() - .5) * 2 * noise)), op = prev;
        out.push([op, r2(Math.max(op, c) + R() * wick), r2(Math.min(op, c) - R() * wick), c]); prev = c;
      }
    });
    return out;
  };
  EQ.sma = (c, n) => c.map((_, i) => i < n - 1 ? null : c.slice(i - n + 1, i + 1).reduce((s, x) => s + x[3], 0) / n);
  EQ.rsi = (c, n = 14) => { const out = Array(c.length).fill(null); let g = 0, l = 0;
    for (let i = 1; i < c.length; i++) { const d = c[i][3] - c[i - 1][3], u = Math.max(d, 0), w = Math.max(-d, 0);
      if (i <= n) { g += u / n; l += w / n; } else { g = (g * (n - 1) + u) / n; l = (l * (n - 1) + w) / n; }
      if (i >= n) out[i] = l === 0 ? 100 : 100 - 100 / (1 + g / l); }
    return out; };
  EQ.pts = a => a.map((v, i) => [i, v]).filter(x => x[1] !== null);
  EQ.ext = (c, a, b, hi) => { let best = a; for (let i = a; i <= b; i++) if (hi ? c[i][1] > c[best][1] : c[i][2] < c[best][2]) best = i; return { i: best, p: c[best][hi ? 1 : 2] }; };
  EQ.agg = (c, n) => { const o = []; for (let i = 0; i < c.length; i += n) { const s = c.slice(i, i + n); o.push([s[0][0], Math.max(...s.map(x => x[1])), Math.min(...s.map(x => x[2])), s[s.length - 1][3]]); } return o; };
  /* split one daily candle into n intraday candles that reproduce its OHLC exactly */
  EQ.split = (d, n, R) => { const [o, h, l, c] = d, up = c >= o, i1 = 1 + Math.floor(R() * 2), i2 = n - 2 - Math.floor(R() * 2), out = []; let p = o;
    for (let k = 0; k < n; k++) { let q; const A = up ? l : h, B = up ? h : l;
      if (k <= i1) q = o + (A - o) * .8 * (k + 1) / (i1 + 1); else if (k <= i2) q = A + (B - A) * (.1 + .8 * (k - i1) / (i2 - i1)); else q = c + (B - c) * .5 * (n - 1 - k) / (n - i2);
      q = k === n - 1 ? c : r2(Math.min(h, Math.max(l, q))); let hh = r2(Math.min(h, Math.max(p, q) + R() * .013)), ll = r2(Math.max(l, Math.min(p, q) - R() * .013));
      if (k === i1) up ? ll = l : hh = h; if (k === i2) up ? hh = h : ll = l; out.push([p, hh, ll, q]); p = q; }
    return out; };
  EQ.vol = (c, base, seed, boost = () => 1) => { const R = EQ.rng(seed); return c.map((x, i) => Math.round(base * (.6 + .6 * R() + Math.abs(x[3] - x[0]) * 6) * boost(i))); };
  EQ.range = (c, pad = .05) => ({ yMin: Math.min(...c.map(x => x[2])) - pad, yMax: Math.max(...c.map(x => x[1])) + pad });
  if (typeof module !== 'undefined') module.exports = EQ; else window.EQ = EQ;
})();
