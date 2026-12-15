/* CMI · Module 5 — BEFORE YOU HIT "BUY" · VIDEO 01: Invalidation
 * Narration: English (cue.en, spoken). Subtitles: Bahasa Malaysia (cue.t, on screen).
 * On-screen text: English. Every price and chart is a HYPOTHETICAL educational
 * illustration (not historical or live data); the engine validates all OHLC.
 */
(function () {
  const L = typeof module !== 'undefined' ? require('../_lib.js') : window.L;
  const f2 = x => Number(x).toFixed(2);
  const patch = (cs, i, v) => { cs[i] = v; return cs; };

  /* ---------------------------------------------------------------- data */
  // Hook: entry 100 (close of idx 8), HL 93 (idx 5), Trader A stop 92
  const HOOK = L.gen(88, [[4, 96], [2, 93], [3, 101, { ci: .5 }], [3, 96], [2, 98.5], [9, 76]], { seed: 5 });
  patch(HOOK, 8, [99.01, 101, 97.86, 100]); patch(HOOK, 9, [100, 100.2, 98.13, 98.58]);
  const HOOK_A = HOOK.findIndex((c, i) => i > 8 && c[2] <= 92);
  const HOOK_LAST = HOOK[HOOK.length - 1][3], HOOK_B = (100 - HOOK_LAST) / 100 * 100;

  // Structure: uptrend / downtrend
  const UP = L.gen(50, [[4, 56], [3, 53], [4, 60], [3, 57], [4, 64], [3, 61], [3, 66]], { seed: 2 });
  const DN = L.gen(66, [[4, 60], [3, 63], [4, 56], [3, 59], [4, 52], [3, 55], [3, 50]], { seed: 6 });
  // BOS / CHoCH: protected HL 112 (idx 20), LH 116.5 (idx 23), CHoCH close idx 26
  const BOS = L.gen(100, [[4, 108], [3, 104], [4, 113], [3, 108.5], [4, 118], [3, 112], [3, 116.5], [4, 109]], { seed: 3 });

  // Wick vs close (protected HL 50.00 at idx 1)
  const BASEW = [[52.0, 52.6, 51.2, 51.4], [51.4, 51.6, 50.0, 50.6], [50.6, 52.4, 50.4, 52.1], [52.1, 53.6, 51.9, 53.3], [53.3, 54.2, 52.8, 53.0], [53.0, 53.2, 51.7, 51.9], [51.9, 52.1, 50.9, 51.1]];
  const SWEEP = BASEW.concat([[51.1, 51.4, 48.8, 50.7], [50.7, 52.3, 50.5, 52.0], [52.0, 53.5, 51.8, 53.2], [53.2, 54.9, 53.0, 54.6], [54.6, 55.6, 54.2, 55.3]]);
  const FAIL = BASEW.concat([[51.1, 51.3, 49.2, 49.4], [49.4, 49.6, 48.3, 48.6], [48.6, 50.0, 48.4, 49.8], [49.8, 49.9, 48.2, 48.4], [48.4, 48.6, 46.9, 47.1], [47.1, 47.5, 46.2, 46.5]]);

  // NVDA resistance -> support (resistance 138.50, retest low 138.70)
  const NVSR = L.gen(128, [[4, 138.5], [3, 133], [3, 138.4], [3, 134.2], [3, 143], [3, 138.7], [5, 148]], { seed: 9 });
  patch(NVSR, 13, [134.62, 138.3, 134.62, 137.59]);
  // AVGO failed breakout (resistance 300)
  const AVFB = L.gen(286, [[4, 300], [4, 291], [4, 299.6], [3, 293], [3, 307.5], [3, 295.5], [2, 300.2], [4, 286]], { seed: 4 });

  // Gap scenario: entry 140 (idx 4 close), stop 133, earnings gap open 128 (idx 9)
  const GAP = [[134.8, 136.2, 134.4, 135.9], [135.9, 137.6, 135.5, 137.2], [137.2, 138.4, 136.6, 137.0], [137.0, 139.4, 136.8, 139.2], [139.2, 140.6, 138.9, 140.0],
    [140.0, 141.3, 139.4, 140.9], [140.9, 141.2, 139.1, 139.5], [139.5, 139.9, 137.6, 137.9], [137.9, 138.6, 136.4, 136.8], [128.0, 129.9, 126.4, 127.6], [127.6, 128.9, 126.1, 126.8]];

  // NVDA case study: supply ~152.5–155, low 121.5, SH 131, HL 126, HH 138.5, protected HL 134, entry close 140 (idx 33)
  const NV = L.gen(152, [[4, 155], [11, 121.5], [5, 131], [3, 126], [5, 138.5], [3, 134], [3, 141, { ci: .2 }]]);
  patch(NV, 33, [138.87, 141, 137.8, 140]);
  const NVP = NV.piv; // 3:155 14:121.5 19:131 22:126 27:138.5 30:134 33:141
  const PLAN = { entry: 140, inv: 134, sl: 133, tp: 154 };
  PLAN.risk = PLAN.entry - PLAN.sl; PLAN.reward = PLAN.tp - PLAN.entry; PLAN.rr = PLAN.reward / PLAN.risk;
  if (PLAN.risk !== 7 || PLAN.reward !== 14 || PLAN.rr !== 2) throw new Error('NVDA plan arithmetic');

  /* ---------------------------------------------------------------- helpers */
  const head = (S, k, t, d = -.3) => S.heading(k, t, S.at(0, d));
  const panelTxt = (S, p, html, x, y, at, w) => S.el(html, { x, y, w, parent: p }, { at, dy: 0, dx: -10 });
  function sideCard(S, x, y, w, h, kicker, title, at, color) {
    const p = S.el('', { x, y, w, h, cls: 'panel' }, { at, dy: 10 });
    S.el(`<div class="kicker" style="font-size:17px;${color ? 'color:' + color : ''}">${kicker}</div>`, { x: 28, y: 26, parent: p });
    if (title) S.el(`<div class="h3" style="font-size:29px;line-height:1.2">${title}</div>`, { x: 28, y: 58, w: w - 56, parent: p });
    return p;
  }
  function nvChart(S, C, stage, titleR) {
    const pre = S.start - 2, A = (k, d = 0) => S.at(k, d), T = (st, k, d = 0) => stage > st ? pre : A(k, d);
    const ch = S.chart({ name: 'm5v01-nvda', x: 36, y: 21, w: 1250, h: 760, candles: NV, yMin: 116, yMax: 160, step: 5, slots: 48, title: 'NVDA · DAILY · HYPOTHETICAL PRICES — NOT HISTORICAL', titleR, at: stage === 1 ? A(0, -.3) : pre });
    ch.reveal(14, stage > 1 ? pre - 3 : A(1, .2), stage > 1 ? 0 : .1);
    ch.zone({ p1: 152.5, p2: 155, from: 0, to: 'end', c: C.bear, label: 'PRIOR SUPPLY · 152.50–155.00', lx: 'right', at: T(1, 1, 1.4), fo: .10 });
    ch.marker({ i: 14, p: 121.5, c: C.sub, t: 'LOW 121.50', pos: 'below', at: T(1, 1, 1.8) });
    ch.reveal(22, stage > 1 ? pre - 3 : A(2, .1), stage > 1 ? 0 : .22);
    ch.marker({ i: 19, p: 131, c: C.bull, t: 'SH 131', at: T(1, 2, 1.2) });
    ch.marker({ i: 22, p: 126, c: C.bull, t: 'HL 126', pos: 'below', at: T(1, 2, 2.6) });
    ch.reveal(30, stage > 1 ? pre - 3 : A(3, .1), stage > 1 ? 0 : .22);
    ch.hline({ p: 131, from: 19, to: 26, c: C.amber, at: T(1, 3, .4), w: 1.4 });
    ch.label({ i: 23, p: 131, t: 'BOS ↑', c: C.amber, dy: -22, at: T(1, 3, .8) });
    ch.marker({ i: 27, p: 138.5, c: C.bull, t: 'HH 138.50', at: T(1, 3, 1.4) });
    ch.marker({ i: 30, p: 134, c: C.bull, t: 'HL 134', pos: 'below', at: T(1, 3, 2.4) });
    ch.reveal(33, stage > 1 ? pre - 3 : A(4, .1), stage > 1 ? 0 : .35);
    ch.hline({ p: 138.5, from: 27, to: 35, c: C.amber, at: T(1, 4, .6), w: 1.4 });
    ch.label({ i: 31, p: 138.5, t: 'BOS ↑', c: C.amber, dy: -22, at: T(1, 4, 1.2) });
    ch.candleHL({ i1: 33, i2: 33, p1: 137.5, p2: 141.4, c: C.text, at: T(1, 4, 1.8) });
    if (stage === 1) ch.label({ i: 39, p: 145, t: 'CLOSE 140.00 = ENTRY CONFIRMATION', c: C.text, at: A(4, 1.8) });
    ch.label({ i: 29, p: 130.6, t: 'PROTECTED HL', c: C.green, anchor: 'end', at: T(1, 5, .4) });
    if (stage === 1) return ch;
    ch.hline({ p: PLAN.inv, from: 30, c: C.amber, label: 'INVALIDATION · BELOW 134.00', at: T(2, 1, .3), ly: -14 });
    ch.hline({ p: PLAN.sl, from: 30, c: C.bear, label: 'STOP LOSS 133.00', at: T(2, 2, .3), solid: true, ly: 16 });
    ch.hline({ p: PLAN.tp, from: 33, c: C.bull, label: 'TAKE PROFIT 154.00', at: T(2, 3, .3), solid: true, ly: 18 });
    ch.hline({ p: PLAN.entry, from: 33, c: C.text, label: 'ENTRY 140.00', at: T(2, 4, .1), solid: true, ly: -16 });
    ch.trade({ i: 34, ...PLAN, tags: false, at: T(2, 4, .6), dur: .8, to: 44 });
    ch.measure({ i: 36, dx: 0, p1: PLAN.entry, p2: PLAN.sl, c: C.bear, t: '−7.00', at: T(2, 4, 1.4), tx: 14, anchor: 'start' });
    ch.measure({ i: 36, dx: 0, p1: PLAN.entry, p2: PLAN.tp, c: C.bull, t: '+14.00', at: T(2, 4, 3.2), tx: 14, anchor: 'start' });
    if (stage === 2) return ch;
    ch.arrow({ i1: 34, p1: 140, i2: 38, p2: 145.5, c: C.bull, dash: true, at: A(1, .6), dur: .8 });
    ch.arrow({ i1: 38, p1: 145.5, i2: 40, p2: 142.5, c: C.bull, dash: true, at: A(1, 1.2), dur: .6 });
    ch.arrow({ i1: 40, p1: 142.5, i2: 44, p2: 153.6, c: C.bull, dash: true, at: A(1, 1.7), dur: .8 });
    ch.label({ i: 42, p: 146.6, t: 'A · HIGHER LOWS HOLD', c: C.bull, at: A(1, 2.4) });
    ch.arrow({ i1: 34, p1: 140, i2: 37, p2: 137, c: C.bear, dash: true, at: A(2, .3), dur: .7 });
    ch.arrow({ i1: 37, p1: 137, i2: 40, p2: 131, c: C.bear, dash: true, at: A(2, .9), dur: .8 });
    ch.label({ i: 41, p: 129.2, t: 'B · CLOSE < 134 → EXIT', c: C.bear, at: A(2, 1.7) });
    return ch;
  }

  /* ---------------------------------------------------------------- episode */
  const EPISODE = {
    id: 'm5v01', video: 'VIDEO 01', title: 'Invalidation', short: 'Invalidation',
    badge: 'M5', hl1: 'MODULE 5 · BEFORE YOU HIT “BUY”', hl2: 'CAPITAL MARKET INSTITUTE · EQUITY SERIES',
    scenes: [
      /* 1 HOOK ------------------------------------------------------------ */
      {
        label: 'HOOK', hold: .6,
        cues: [
          { t: 'Dua trader membeli saham yang sama pada harga yang sama.', en: 'Two traders buy the same stock, at the same price.' },
          { t: 'Trader pertama tahu dengan tepat di mana idea trading itu salah. Trader kedua tidak tahu.', en: 'The first trader knows exactly where the trade idea is wrong. The second does not.' },
          { t: 'Apabila harga bergerak menentang mereka, trader pertama keluar dengan kerugian kecil yang dirancang.', en: 'When price moves against them, the first trader exits with a small, planned loss.' },
          { t: 'Trader kedua menunggu dan berharap, dan kerugiannya terus membesar.', en: 'The second trader waits and hopes, and the loss keeps growing.' },
          { t: 'Perbezaannya bukan pada entry. Perbezaannya ialah invalidation.', en: 'The difference is not the entry. The difference is invalidation.' }
        ],
        build(S, C) {
          const ch = S.chart({ name: 'm5v01-hook', x: 36, y: 21, w: 1250, h: 760, candles: HOOK, yMin: 70, yMax: 106, step: 5, slots: 30, title: 'STOCK X · DAILY · HYPOTHETICAL', at: S.at(0, -.3) });
          ch.reveal(8, S.at(0, .1), .12);
          ch.hline({ p: 100, from: 8, c: C.text, label: 'BOTH BUY · 100.00', at: S.at(0, 1.4), solid: true, ly: -16 });
          ch.marker({ i: 5, p: 93, c: C.green, t: 'HL 93', pos: 'below', at: S.at(1, .3) });
          ch.hline({ p: 92, from: 5, c: C.bear, label: 'TRADER A · EXIT 92.00', at: S.at(1, 1.2), ly: 16 });
          ch.reveal(HOOK_A, S.at(2, .1), .3);
          ch.marker({ i: HOOK_A, p: 92, c: C.bear, t: 'A EXITS', pos: 'below', at: S.at(2, 2.2) });
          ch.reveal(HOOK.length - 1, S.at(3, .1), .32);
          ch.label({ i: HOOK.length - 1, p: HOOK_LAST - 3, t: `B STILL HOLDING · −${HOOK_B.toFixed(1)}%`, c: C.bear, anchor: 'end', at: S.at(3, 2.6) });
          const a = sideCard(S, 1310, 21, 574, 360, 'TRADER A', 'Exit planned before entry', S.at(1, .2), C.green);
          panelTxt(S, a, `<div class="calc" style="font-size:24px;line-height:1.7">Invalidation  below HL 93<br>Exit order    92.00<br>Result        <span style="color:#ef5350">−8.0%</span> · planned</div>`, 28, 150, S.at(2, 1.8));
          const b = sideCard(S, 1310, 405, 574, 376, 'TRADER B', 'No exit plan', S.at(1, .5), C.bear);
          panelTxt(S, b, `<div class="calc" style="font-size:24px;line-height:1.7">Invalidation  none<br>Exit order    none<br>Result        <span style="color:#ef5350">−${HOOK_B.toFixed(1)}%</span> · and open</div>`, 28, 150, S.at(3, 2.4));
          panelTxt(S, b, `<div class="body" style="font-size:22px;color:#e8b44c">Same entry. Different plan.</div>`, 28, 300, S.at(4, .2));
        }
      },
      /* 2 INTRODUCTION ---------------------------------------------------- */
      L.title({
        kicker: 'VIDEO 01 · MODULE 5 · BEFORE YOU HIT “BUY”', title: 'Invalidation', tfs: 96,
        sub: 'The point where you admit you are wrong', subY: 290,
        cues: [
          { t: 'Selamat datang ke Modul 5: Before You Hit Buy. Ini Video 1: Invalidation, titik di mana anda mengakui anda salah.', en: 'Welcome to Module 5: Before You Hit Buy. This is Video 1: Invalidation, the point where you admit you are wrong.' },
          { t: 'Pertama, kita takrifkan invalidation, dan bezakannya daripada Stop Loss dan Take Profit.', en: 'First, we define invalidation, and separate it from your Stop Loss and your Take Profit.' },
          { t: 'Kedua, kita gunakan market structure untuk menentukan invalidation: higher high, higher low, break of structure dan change of character.', en: 'Second, we use market structure to locate invalidation: higher highs, higher lows, break of structure, and change of character.' },
          { t: 'Ketiga, kegagalan support dan resistance, serta volatiliti menggunakan Average True Range.', en: 'Third, support and resistance failures, and volatility, using the Average True Range.' },
          { t: 'Keempat, bagaimana pesanan Stop Loss sebenarnya dilaksanakan.', en: 'Fourth, how Stop Loss orders are actually executed.' },
          { t: 'Dan akhir sekali, satu kajian kes NVDA hipotetikal yang lengkap.', en: 'And finally, a complete, hypothetical NVDA case study.' }
        ],
        obj: [
          { t: 'Invalidation vs Stop Loss vs Take Profit', k: 1 },
          { t: 'Market structure · HH · HL · LH · LL · BOS · CHoCH', k: 2 },
          { t: 'Support & resistance failure · ATR volatility', k: 3 },
          { t: 'Stop Loss execution · gaps · slippage', k: 4 },
          { t: 'Practical NVDA case study (hypothetical)', k: 5 }
        ],
        schem: { k: 0, d: .6, dur: 3, pts: [[0, .15], [.2, .45], [.32, .3], [.55, .7], [.66, .52], [.82, .85], [.94, .2]], color: '#26a69a', panel: false, labels: [{ i: 4, t: 'HL', c: '#26a69a', pos: 'below' }, { i: 6, t: 'INVALID', c: '#ef5350', pos: 'below', k: 1, d: 1 }] }
      }),
      /* 3 DEFINITION ------------------------------------------------------ */
      {
        label: 'UNDERSTANDING INVALIDATION', hold: .4,
        cues: [
          { t: 'Setiap trade bermula dengan thesis: sebab mengapa anda menjangka harga bergerak ke arah tertentu.', en: 'Every trade begins with a thesis: a reason why you expect price to move in a certain direction.' },
          { t: 'Contohnya: saham berada dalam uptrend, dan selagi ia kekal di atas higher low terakhir, pembeli masih menguasai pasaran.', en: 'For example: the stock is in an uptrend, and as long as it holds above its last higher low, buyers remain in control.' },
          { t: 'Thesis ialah hipotesis, bukan fakta. Jadi, ia mesti mempunyai syarat yang membuktikan ia salah.', en: 'A thesis is a hypothesis, not a fact. So it must include a condition that would prove it wrong.' },
          { t: 'Syarat itulah invalidation: paras harga atau tingkah laku pasaran di mana sebab asal anda membuat trade tidak lagi wujud.', en: 'That condition is invalidation: the price level, or market behaviour, at which your original reason for the trade no longer exists.' },
          { t: 'Apabila invalidation berlaku, tindak balas profesional bukan berdebat dengan pasaran. Ia ialah keluar dan menilai semula.', en: 'When invalidation occurs, the professional response is not to argue with the market. It is to exit, and reassess.' }
        ],
        build(S, C) {
          head(S, 'UNDERSTANDING INVALIDATION', 'Every trade idea is a hypothesis');
          S.flow([
            { id: 'a', x: 60, y: 170, w: 405, h: 150, t: 'THESIS', s: 'Why should price rise?', c: C.blue, at: S.at(0, .3) },
            { id: 'b', x: 525, y: 170, w: 405, h: 150, t: 'CONDITION', s: 'What must stay true?', c: C.green, at: S.at(1, .2) },
            { id: 'c', x: 990, y: 170, w: 405, h: 150, t: 'INVALIDATION', s: 'What proves it wrong?', c: C.amber, at: S.at(3, .2) },
            { id: 'd', x: 1455, y: 170, w: 405, h: 150, t: 'ACTION', s: 'Exit · then reassess', c: C.bear, at: S.at(4, .2) }
          ], [{ f: 'a', to: 'b', at: S.at(1) }, { f: 'b', to: 'c', at: S.at(3) }, { f: 'c', to: 'd', at: S.at(4) }]);
          S.el(`<div class="kicker" style="font-size:16px">EXAMPLE THESIS</div><div class="body" style="margin-top:12px;font-size:26px">“Uptrend intact — <b style="color:#26a69a">buyers in control while price holds above the last higher low</b>.”</div>`, { x: 60, y: 370, w: 870, h: 190, cls: 'card' }, { at: S.at(1, .6) });
          const d = S.el(`<div class="kicker" style="font-size:16px">DEFINITION</div><div class="body" style="margin-top:12px;font-size:26px"><b style="color:#e8b44c">Invalidation</b> = the price level or market condition at which your original trading thesis is no longer valid.</div>`, { x: 990, y: 370, w: 870, h: 190, cls: 'card' }, { at: S.at(3, .4) });
          d.style.borderTop = '3px solid #e8b44c';
          S.el(`<div class="small" style="font-size:24px">A thesis without invalidation cannot be wrong — so it cannot be managed.</div>`, { x: 60, y: 610, w: 1800 }, { at: S.at(2, .8) });
        }
      },
      /* 4 THREE LEVELS ---------------------------------------------------- */
      L.cards({
        label: 'THREE DIFFERENT LEVELS', kicker: 'DO NOT CONFUSE', title: 'Invalidation · Stop Loss · Take Profit', h: 330,
        cues: [
          { t: 'Tiga paras ini sering dikelirukan: invalidation, Stop Loss dan Take Profit.', en: 'Three levels are often confused: invalidation, Stop Loss, and Take Profit.' },
          { t: 'Invalidation bersifat analitikal. Ia ialah paras pada carta di mana thesis anda terbukti salah.', en: 'Invalidation is analytical. It is the level on the chart where your thesis is proven wrong.' },
          { t: 'Stop Loss ialah alat pelaksanaan. Ia ialah pesanan untuk keluar daripada posisi, biasanya diletakkan sedikit melepasi paras invalidation, dengan buffer.', en: 'A Stop Loss is an execution tool. It is the order that exits your position, usually placed slightly beyond the invalidation level, with a buffer.' },
          { t: 'Take Profit ialah sasaran anda: di mana anda merancang untuk merealisasikan keuntungan, berdasarkan struktur seperti resistance, bukan harapan.', en: 'Take Profit is your objective: where you plan to realise gains, based on structure such as resistance, not on hope.' },
          { t: 'Ringkasnya: invalidation ialah keputusan; Stop Loss ialah arahan kepada broker anda.', en: 'In short: invalidation is a decision. A Stop Loss is an instruction to your broker.' }
        ],
        cards: [
          { n: 'ANALYSIS', t: 'Invalidation', b: 'Where the thesis is proven wrong. A level on the chart, defined by structure — e.g. the protected higher low.', c: '#e8b44c', k: 1 },
          { n: 'EXECUTION', t: 'Stop Loss', b: 'The order that exits the position. Placed beyond invalidation with a buffer. Fill price is not guaranteed.', c: '#ef5350', k: 2 },
          { n: 'OBJECTIVE', t: 'Take Profit', b: 'Where you plan to realise gains. Based on structure — resistance, prior supply, swing highs — not on hope.', c: '#26a69a', k: 3 }
        ],
        note: { t: 'Invalidation is a <b style="color:#e8b44c">decision</b>. A Stop Loss is an <b style="color:#ef5350">instruction to your broker</b>.', k: 4, y: 560 }
      }),
      /* 5 BEFORE ENTRY ---------------------------------------------------- */
      {
        label: 'DECIDE BEFORE ENTRY', hold: .4,
        cues: [
          { t: 'Mengapa invalidation mesti ditentukan sebelum entry?', en: 'Why must invalidation be decided before entry?' },
          { t: 'Kerana sebelum entry, anda objektif. Selepas entry, anda memiliki posisi itu, dan pertimbangan anda dipengaruhi oleh untung dan rugi.', en: 'Because before you enter, you are objective. After you enter, you own the position, and your judgement is influenced by profit and loss.' },
          { t: 'Invalidation juga menentukan risk per share: jarak antara entry dan Stop Loss.', en: 'Invalidation also defines your risk per share: the distance between entry and the Stop Loss.' },
          { t: 'Risk per share menentukan position size anda, dan juga Risk-to-Reward Ratio anda.', en: 'Risk per share determines your position size, and it determines your Risk-to-Reward Ratio.' },
          { t: 'Tanpa titik invalidation, anda tidak dapat mengira semua ini. Anda bukan trading mengikut pelan; anda hanya memegang pendapat.', en: 'Without an invalidation point, you cannot calculate any of these. You are not trading a plan. You are holding an opinion.' }
        ],
        build(S, C) {
          head(S, 'BEFORE YOU HIT “BUY”', 'Invalidation comes first — everything else depends on it');
          const steps = [['THESIS', 'Reason for the trade', C.blue, 0], ['INVALIDATION', 'Where it is wrong', C.amber, 2], ['RISK / SHARE', 'Entry − Stop Loss', C.bear, 2], ['POSITION SIZE', 'Video 05', C.poi, 3], ['RISK : REWARD', 'Video 02', C.green, 3], ['ENTRY', 'Only now', C.text, 4]];
          const nodes = steps.map((s, i) => ({ id: 'n' + i, x: 60 + i * 302, y: 200, w: 262, h: 140, t: s[0], s: s[1], c: s[2], at: S.at(s[3], .3 + (i === 3 || i === 5 ? .9 : i === 2 ? 1.2 : 0)), fs: 21 }));
          S.flow(nodes, nodes.slice(1).map((n, i) => ({ f: 'n' + i, to: n.id, at: n.at - .25 })));
          S.bullets([
            { t: '<b>Before entry</b> — objective, no position, no emotion', c: C.green, k: 1 },
            { t: '<b>After entry</b> — ownership bias, hope and fear influence decisions', c: C.bear, k: 1 },
            { t: 'Invalidation → risk per share → size → RRR: <b style="color:#e8b44c">one chain</b>', c: C.amber, k: 3 }
          ].map(x => x), 60, 410, 1780, [S.at(1, .4), S.at(1, 2.6), S.at(3, 1.2)], { size: 28 });
          S.el(`<div class="tag" style="color:#ef5350;border-color:#ef535088;font-size:20px">NO INVALIDATION = NO PLAN = AN OPINION</div>`, { x: 60, y: 640 }, { at: S.at(4, 1) });
        }
      },
      /* 6 COST OF DENIAL -------------------------------------------------- */
      {
        label: 'THE COST OF DENIAL', hold: .5,
        cues: [
          { t: 'Enggan menerima bahawa thesis sudah salah ialah antara kesilapan paling mahal dalam trading.', en: 'Refusing to accept that a thesis is wrong is one of the most expensive mistakes in trading.' },
          { t: 'Kerugian dan pemulihan tidak simetri. Keuntungan yang diperlukan bersamaan kerugian dibahagi dengan satu tolak kerugian.', en: 'Losses and recoveries are not symmetrical. The gain required equals the loss, divided by one minus the loss.' },
          { t: 'Kerugian sepuluh peratus memerlukan kira-kira sebelas peratus untuk pulih. Kerugian tiga puluh peratus memerlukan hampir empat puluh tiga peratus.', en: 'A ten percent loss needs about eleven percent to recover. A thirty percent loss needs almost forty-three percent.' },
          { t: 'Dan kerugian lima puluh peratus memerlukan keuntungan seratus peratus hanya untuk kembali ke modal asal.', en: 'And a fifty percent loss needs a one hundred percent gain, just to get back to where you started.' },
          { t: 'Kerugian kecil pada invalidation ialah kos menjalankan perniagaan. Kerugian besar akibat penafian boleh mengambil masa yang sangat lama untuk dipulihkan.', en: 'A small loss at invalidation is a cost of doing business. A large loss from denial can take a very long time to repair.' }
        ],
        build(S, C) {
          head(S, 'WHY DENIAL IS EXPENSIVE', 'Losses and recoveries are not symmetrical');
          const p = S.el('', { x: 60, y: 170, w: 760, h: 300, cls: 'panel' }, { at: S.at(1, -.2) });
          S.el('<div class="ptitle">RECOVERY FORMULA</div>', { x: 30, y: 22, parent: p });
          panelTxt(S, p, `<div class="calc" style="font-size:30px">Required gain = <span class="em">L ÷ (1 − L)</span></div>`, 30, 80, S.at(1, .6));
          panelTxt(S, p, `<div class="calc" style="font-size:24px;line-height:1.8;color:#9aa8be">Example: L = 30%<br>0.30 ÷ 0.70 = 0.4286 → <span style="color:#e8b44c">42.9%</span></div>`, 30, 150, S.at(2, 2.4));
          const rows = [[5, 5.26], [10, 11.11], [20, 25], [30, 42.86], [50, 100], [70, 233.33]];
          rows.forEach(([l, g]) => { const chk = l / 100 / (1 - l / 100) * 100; if (Math.abs(chk - g) > .01) throw new Error('recovery ' + l); });
          const maxG = 240, x0 = 880, bw = 980;
          S.el('<div class="ptitle">LOSS → GAIN NEEDED TO BREAK EVEN</div>', { x: x0, y: 170 }, { at: S.at(2, -.2) });
          rows.forEach(([l, g], i) => {
            const at = S.at(i < 2 ? 2 : i < 4 ? (i === 3 ? 2 : 2) : 3, i < 4 ? .3 + i * .5 : (i - 4) * .7 + .3), y = 215 + i * 74;
            S.el(`<div style="font:700 24px JBM;color:#ef5350;width:110px">−${l}%</div>`, { x: x0, y: y + 10 }, { at });
            const bar = S.el('', { x: x0 + 120, y: y + 8, w: Math.max(8, g / maxG * (bw - 300)), h: 34, style: `background:${g >= 100 ? '#ef5350' : '#e8b44c'};border-radius:4px;opacity:.85;transform-origin:left` }, null);
            S.anim(t => { const q = S.at ? Math.max(0, Math.min(1, (t - at) / .6)) : 1; bar.style.transform = `scaleX(${1 - Math.pow(1 - q, 3)})`; });
            S.el(`<div style="font:700 24px JBM;color:#f1f5fb">+${g.toFixed(1)}%</div>`, { x: x0 + 130 + Math.max(8, g / maxG * (bw - 300)), y: y + 10 }, { at: at + .4 });
          });
          S.el(`<div class="body" style="font-size:26px">Small loss at invalidation = <b style="color:#26a69a">cost of business</b>.<br>Large loss from denial = <b style="color:#ef5350">a long road back</b>.</div>`, { x: 60, y: 510, w: 760 }, { at: S.at(4, .3) });
        }
      },
      /* 7 MARKET STRUCTURE ------------------------------------------------ */
      {
        label: 'MARKET STRUCTURE', hold: .4,
        cues: [
          { t: 'Cara paling biasa untuk menentukan invalidation ialah market structure.', en: 'The most common way to locate invalidation is market structure.' },
          { t: 'Dalam uptrend, harga membentuk higher high dan higher low. Setiap pullback berakhir di atas swing low sebelumnya.', en: 'In an uptrend, price makes higher highs and higher lows. Each pullback ends above the previous swing low.' },
          { t: 'Dalam downtrend, harga membentuk lower high dan lower low. Setiap lantunan gagal di bawah swing high sebelumnya.', en: 'In a downtrend, price makes lower highs and lower lows. Each rally fails below the previous swing high.' },
          { t: 'Thesis bullish bergantung pada higher low yang bertahan. Thesis bearish bergantung pada lower high yang bertahan.', en: 'A bullish thesis depends on the higher lows holding. A bearish thesis depends on the lower highs holding.' }
        ],
        build(S, C) {
          head(S, 'MARKET STRUCTURE', 'Higher highs & higher lows · lower highs & lower lows');
          const u = S.chart({ name: 'm5v01-up', x: 60, y: 150, w: 885, h: 560, candles: UP, yMin: 48, yMax: 68, step: 5, slots: 27, title: 'UPTREND · ILLUSTRATION', titleR: 'HH + HL', at: S.at(0, .2) });
          u.reveal(UP.length - 1, S.at(1, -.2), .09);
          [['SH', 0, C.sub], ['HL', 1], ['HH', 2], ['HL', 3], ['HH', 4], ['HL', 5]].forEach(([t, j, c], n) => { const pv = UP.piv[j]; u.marker({ i: pv.i, p: pv.p, t, c: c || C.bull, pos: t === 'HL' ? 'below' : 'above', at: S.at(1, 2 + n * .35) }); });
          u.hline({ p: 61, from: 20, c: C.green, label: 'LAST HL MUST HOLD', at: S.at(3, .4), ly: 18 });
          const d = S.chart({ name: 'm5v01-dn', x: 975, y: 150, w: 885, h: 560, candles: DN, yMin: 48, yMax: 68, step: 5, slots: 27, title: 'DOWNTREND · ILLUSTRATION', titleR: 'LH + LL', at: S.at(0, .4) });
          d.reveal(DN.length - 1, S.at(2, -.2), .09);
          [['SL', 0, C.sub], ['LH', 1], ['LL', 2], ['LH', 3], ['LL', 4], ['LH', 5]].forEach(([t, j, c], n) => { const pv = DN.piv[j]; d.marker({ i: pv.i, p: pv.p, t, c: c || C.bear, pos: t === 'LH' ? 'above' : 'below', at: S.at(2, 2 + n * .35) }); });
          d.hline({ p: 55, from: 20, c: C.bear, label: 'LAST LH MUST HOLD', at: S.at(3, 2.2), ly: -18 });
        }
      },
      /* 8 BOS & CHoCH ----------------------------------------------------- */
      {
        label: 'BOS · CHoCH · PROTECTED LOW', hold: .5,
        cues: [
          { t: 'Dua istilah menerangkan perkembangan struktur: Break of Structure dan Change of Character.', en: 'Two terms describe how structure develops: Break of Structure, and Change of Character.' },
          { t: 'Break of Structure, atau BOS, berlaku apabila harga memecahkan swing sebelumnya mengikut arah trend. Dalam uptrend, ia ialah pecahan di atas swing high terakhir.', en: 'A Break of Structure happens when price breaks the previous swing in the direction of the trend. In an uptrend, that is a break above the last swing high.' },
          { t: 'Higher low yang menghasilkan pecahan terkini dipanggil protected low. Ia ialah paras yang mesti dipertahankan oleh struktur bullish.', en: 'The higher low that produced the latest break is the protected low. It is the level the bullish structure must defend.' },
          { t: 'Di sini, harga gagal membuat high baharu, kemudian ditutup di bawah protected low. Pecahan pertama menentang trend ini ialah Change of Character, atau CHoCH.', en: 'Here, price fails to make a new high, then closes below the protected low. This first break against the trend is a Change of Character.' },
          { t: 'Bagi thesis bullish yang dibina atas struktur ini, penutupan di bawah protected low itulah invalidation.', en: 'For a bullish thesis built on this structure, the close below the protected low is the invalidation.' },
          { t: 'CHoCH tidak menjamin downtrend baharu. Ia bermaksud struktur bullish telah gagal, dan thesis long tidak lagi sah.', en: 'A change of character does not guarantee a new downtrend. It means the bullish structure has failed, and the long thesis no longer holds.' }
        ],
        build(S, C) {
          const ch = S.chart({ name: 'm5v01-bos', x: 36, y: 21, w: 1300, h: 760, candles: BOS, yMin: 98, yMax: 121, step: 5, slots: 34, title: 'STOCK · DAILY · ILLUSTRATION', titleR: 'STRUCTURE', at: S.at(0, -.3) });
          const P = BOS.piv;
          ch.reveal(17, S.at(0, .3), .12);
          ch.hline({ p: 108, from: 3, to: 11, c: C.amber, at: S.at(1, 1.5), w: 1.4 }); ch.label({ i: 8, p: 108, t: 'BOS ↑', c: C.amber, dy: -22, at: S.at(1, 2) });
          ch.hline({ p: 113, from: 10, to: 18, c: C.amber, at: S.at(1, 3), w: 1.4 }); ch.label({ i: 15, p: 113, t: 'BOS ↑', c: C.amber, dy: -22, at: S.at(1, 3.4) });
          ch.marker({ i: P[3].i, p: P[3].p, t: 'HL', c: C.bull, pos: 'below', at: S.at(1, 4) });
          ch.marker({ i: P[4].i, p: P[4].p, t: 'HH', c: C.bull, at: S.at(1, 4.3) });
          ch.reveal(20, S.at(2, .1), .3);
          ch.marker({ i: P[5].i, p: P[5].p, t: 'HL', c: C.bull, pos: 'below', at: S.at(2, 1.2) });
          ch.hline({ p: 112, from: 20, c: C.green, label: 'PROTECTED LOW · 112.00', at: S.at(2, 2), ly: 18 });
          ch.reveal(27, S.at(3, .1), .35);
          ch.marker({ i: P[6].i, p: P[6].p, t: 'LOWER HIGH', c: C.bear, at: S.at(3, 1.6) });
          ch.candleHL({ i1: 26, i2: 26, p1: 110, p2: 115.3, c: C.bear, t: 'CLOSE BELOW', below: true, at: S.at(3, 2.8) });
          ch.label({ i: 29, p: 112, t: 'CHoCH ↓', c: C.bear, dy: -24, at: S.at(3, 4) });
          const p = sideCard(S, 1360, 21, 524, 760, 'DEFINITIONS', 'Reading the structure', S.at(0, .2));
          S.bullets([
            { t: '<b style="color:#e8b44c">BOS</b> — break of the prior swing <i>with</i> the trend', c: C.amber },
            { t: '<b style="color:#34d399">Protected low</b> — the HL that produced the latest BOS', c: C.green },
            { t: '<b style="color:#ef5350">CHoCH</b> — first break <i>against</i> the trend', c: C.bear },
            { t: 'Bullish thesis <b>invalid</b> on a close below the protected low', c: C.text },
            { t: 'CHoCH ≠ guaranteed downtrend', c: C.sub }
          ], 28, 150, 470, [S.at(1, .4), S.at(2, .4), S.at(3, 3.6), S.at(4, .3), S.at(5, .3)], { size: 23, parent: p });
        }
      },
      /* 9 BEARISH MIRROR -------------------------------------------------- */
      L.schem({
        label: 'BULLISH vs BEARISH INVALIDATION', kicker: 'BOTH DIRECTIONS', title: 'Each thesis has its own protected level', h: 440,
        cues: [
          { t: 'Logik yang sama berfungsi secara terbalik bagi thesis bearish.', en: 'The same logic works in reverse for a bearish thesis.' },
          { t: 'Dalam uptrend, thesis bullish tidak lagi sah apabila harga ditutup dan bertahan di bawah protected higher low.', en: 'In an uptrend, the bullish thesis is invalid when price closes, and holds, below the protected higher low.' },
          { t: 'Dalam downtrend, protected high ialah lower high yang menghasilkan lower low terkini. Pecahan yang bertahan di atasnya membatalkan pandangan bearish.', en: 'In a downtrend, the protected high is the lower high that produced the latest lower low. A sustained break above it invalidates the bearish view.' },
          { t: 'Modul ini memfokuskan posisi long dalam ekuiti. Jadi, analisis bearish biasanya bermaksud mengelak long baharu atau keluar daripada posisi sedia ada.', en: 'This module focuses on long equity positions. So a bearish reading usually means avoiding new longs, or exiting existing ones.' }
        ],
        panels: [
          { k: 1, d: .2, dur: 2.6, title: 'BULLISH THESIS', color: '#26a69a', pts: [[0, .1], [.18, .45], [.3, .3], [.5, .72], [.62, .5], [.78, .82], [1, .22]], lines: [{ y: .5, x1: .62, x2: 1, c: '#34d399', label: 'PROTECTED HL', k: 1, d: 1.5 }], labels: [{ i: 2, t: 'HL', c: '#26a69a', pos: 'below' }, { i: 4, t: 'HL', c: '#26a69a', pos: 'below' }, { i: 6, t: 'INVALID ↓', c: '#ef5350', pos: 'below', k: 1, d: 2.8 }], cap: 'Long thesis invalid: close & hold <b style="color:#ef5350">below</b> the protected higher low.', capk: 1, capd: 3 },
          { k: 2, d: .2, dur: 2.6, title: 'BEARISH THESIS', color: '#ef5350', pts: [[0, .9], [.18, .55], [.3, .7], [.5, .28], [.62, .5], [.78, .18], [1, .78]], lines: [{ y: .5, x1: .62, x2: 1, c: '#ef5350', label: 'PROTECTED LH', k: 2, d: 1.5 }], labels: [{ i: 2, t: 'LH', c: '#ef5350' }, { i: 4, t: 'LH', c: '#ef5350' }, { i: 6, t: 'INVALID ↑', c: '#26a69a', k: 2, d: 2.8 }], cap: 'Bearish view invalid: close & hold <b style="color:#26a69a">above</b> the protected lower high.', capk: 2, capd: 3 }
        ],
        note: { t: 'Module focus: long equity positions — a bearish read = avoid new longs or exit existing ones.', k: 3, y: 690 }
      }),
      /* 10 WICK vs CLOSE -------------------------------------------------- */
      {
        label: 'WICK vs STRUCTURAL FAILURE', hold: .6,
        cues: [
          { t: 'Sekarang satu perincian penting. Adakah satu wick di bawah protected low sentiasa membatalkan trade? Tidak semestinya.', en: 'Now an important detail. Does a single wick below the protected low always invalidate the trade? Not necessarily.' },
          { t: 'Di sebelah kiri, harga seketika didagangkan di bawah lima puluh dolar, mencetuskan stop di bawah paras itu, tetapi candle ditutup semula di atasnya.', en: 'On the left, price briefly trades below fifty dollars, triggering stops resting under the level, but the candle closes back above it.' },
          { t: 'Ini mungkin liquidity sweep: pergerakan sementara menembusi paras yang jelas, diikuti pemulihan pantas. Struktur masih kekal.', en: 'This can be a liquidity sweep: a temporary move through an obvious level, followed by a quick reclaim. The structure is still intact.' },
          { t: 'Di sebelah kanan, harga ditutup di bawah paras itu, gagal menebusnya semula semasa retest, dan membentuk lower low. Itulah acceptance di bawah paras: kegagalan struktur yang sebenar.', en: 'On the right, price closes below the level, fails to reclaim it on the retest, and makes a lower low. That is acceptance below the level: a genuine structural failure.' },
          { t: 'Tetapi anda hanya boleh memanggilnya sweep selepas harga pulih. Dalam masa sebenar, satu wick boleh bertukar menjadi breakdown.', en: 'But you can only call it a sweep after the reclaim. In real time, a wick can turn into a breakdown.' },
          { t: 'Jadi, tetapkan peraturan anda lebih awal. Contohnya: invalidation ialah penutupan harian di bawah protected low.', en: 'So define your rule in advance. For example: invalidation is a daily close below the protected low.' },
          { t: 'Ingat: stop order broker bertindak balas kepada harga dagangan semasa sesi, bukan harga penutupan. Jika anda menggunakan peraturan penutupan, anda masih memerlukan stop perlindungan untuk pergerakan ekstrem.', en: 'Remember: a broker’s stop order reacts to traded prices during the session, not to closing prices. If you use a close-based rule, you still need a protective stop for extreme moves.' }
        ],
        build(S, C) {
          head(S, 'WICK ≠ AUTOMATIC INVALIDATION', 'Temporary liquidity sweep vs genuine structural failure');
          const a = S.chart({ name: 'm5v01-sweep', x: 60, y: 150, w: 885, h: 540, candles: SWEEP, yMin: 45, yMax: 57, step: 2, slots: 15, title: 'A · LIQUIDITY SWEEP · ILLUSTRATION', at: S.at(0, .3) });
          a.reveal(6, S.at(0, .6), .1);
          a.hline({ p: 50, from: 1, c: C.green, label: 'PROTECTED HL · 50.00', at: S.at(0, 1.4), ly: -16 });
          a.reveal(7, S.at(1, .4), .1);
          a.candleHL({ i1: 7, i2: 7, p1: 48.5, p2: 51.6, c: C.liq, t: 'WICK BELOW · CLOSE ABOVE', below: true, at: S.at(1, 1.6) });
          a.reveal(11, S.at(2, .3), .4);
          a.label({ i: 10, p: 56.4, t: 'RECLAIM · STRUCTURE INTACT', c: C.bull, anchor: 'end', at: S.at(2, 2.2) });
          const b = S.chart({ name: 'm5v01-fail', x: 975, y: 150, w: 885, h: 540, candles: FAIL, yMin: 45, yMax: 57, step: 2, slots: 15, title: 'B · STRUCTURAL FAILURE · ILLUSTRATION', at: S.at(0, .5) });
          b.reveal(6, S.at(0, .8), .1);
          b.hline({ p: 50, from: 1, c: C.green, label: 'PROTECTED HL · 50.00', at: S.at(0, 1.6), ly: -16 });
          b.reveal(7, S.at(3, .2), .1);
          b.candleHL({ i1: 7, i2: 8, p1: 48.1, p2: 51.5, c: C.bear, t: 'CLOSES BELOW', below: true, at: S.at(3, 1) });
          b.reveal(9, S.at(3, 2), .3);
          b.label({ i: 9, p: 51.2, t: 'FAILED RECLAIM', c: C.bear, at: S.at(3, 3) });
          b.reveal(12, S.at(3, 4), .3);
          b.label({ i: 11, p: 45.6, t: 'LOWER LOW · ACCEPTANCE BELOW', c: C.bear, anchor: 'end', at: S.at(3, 5.2) });
          S.el(`<span class="tag" style="color:#e8b44c;border-color:#e8b44c88;font-size:19px">RULE IN ADVANCE · e.g. DAILY CLOSE BELOW THE PROTECTED LOW</span>`, { x: 60, y: 715 }, { at: S.at(5, .3) });
          S.el(`<span class="tag" style="color:#ef5350;border-color:#ef535088;font-size:19px">BROKER STOPS TRIGGER INTRADAY → KEEP A PROTECTIVE STOP</span>`, { x: 1050, y: 715 }, { at: S.at(6, 1) });
        }
      },
      /* 11 S/R INVALIDATION ----------------------------------------------- */
      L.cards({
        label: 'SUPPORT & RESISTANCE INVALIDATION', kicker: 'SUPPORT & RESISTANCE', title: 'Six ways a level tells you the thesis has failed', cols: 3, h: 250,
        cues: [
          { t: 'Support dan resistance memberikan kerangka kedua untuk invalidation.', en: 'Support and resistance give us a second framework for invalidation.' },
          { t: 'Breakout failure berlaku apabila harga menembusi resistance, tetapi tidak dapat bertahan dan jatuh semula ke dalam julat.', en: 'A breakout failure occurs when price breaks above resistance, but cannot stay there, and falls back inside the range.' },
          { t: 'Support breakdown berlaku apabila harga ditutup dan bertahan di bawah support yang sebelum ini dipertahankan oleh pembeli.', en: 'A support breakdown occurs when price closes, and holds, below a support level that buyers previously defended.' },
          { t: 'Selepas pecahan yang sah, peranan sering bertukar: resistance lama boleh menjadi support, dan support lama boleh menjadi resistance.', en: 'After a valid break, roles often reverse: old resistance can act as support, and old support can act as resistance.' },
          { t: 'Failed retest ialah apabila harga kembali ke paras yang dipecahkan dan ditolak ke arah yang bertentangan dengan thesis anda.', en: 'A failed retest is when price returns to the broken level, and is rejected in the direction against your thesis.' },
          { t: 'Dan acceptance bermaksud harga kekal untuk satu tempoh, dengan beberapa penutupan, di sebelah lain paras itu. Satu sentuhan bukan acceptance.', en: 'And acceptance means price spends time, with closes, on the other side of the level. One touch is not acceptance.' }
        ],
        cards: [
          { n: '01', t: 'Breakout failure', b: 'Breaks above resistance, then closes back inside the range.', c: '#ef5350', k: 1 },
          { n: '02', t: 'Support breakdown', b: 'Closes and holds below support that buyers defended before.', c: '#ef5350', k: 2 },
          { n: '03', t: 'Resistance → support', b: 'After a valid breakout, old resistance can hold the pullback.', c: '#26a69a', k: 3 },
          { n: '04', t: 'Support → resistance', b: 'After a valid breakdown, old support can cap the rebound.', c: '#ef5350', k: 3 },
          { n: '05', t: 'Failed retest', b: 'Price returns to the broken level and is rejected against your thesis.', c: '#e8b44c', k: 4 },
          { n: '06', t: 'Acceptance', b: 'Time and closes on the other side of the level. One touch is not acceptance.', c: '#5b8def', k: 5 }
        ]
      }),
      /* 12 NVDA & AVGO S/R ------------------------------------------------ */
      {
        label: 'NVDA & AVGO · LEVEL EXAMPLES', hold: .6,
        cues: [
          { t: 'Mari kita aplikasikan pada dua contoh hipotetikal. Harga ini untuk tujuan pendidikan sahaja, bukan harga sejarah atau harga semasa.', en: 'Let us apply this to two hypothetical examples. These prices are for education only. They are not historical or live prices.' },
          { t: 'Pada NVDA, harga menembusi resistance pada 138.50, kemudian menurun untuk retest paras tersebut.', en: 'On NVDA, price breaks above resistance at 138.5, then pulls back to retest it.' },
          { t: 'Retest itu bertahan dan harga bergerak lebih tinggi. Resistance lama bertindak sebagai support. Thesis breakout kekal sah selagi harga kekal di atas low retest.', en: 'The retest holds, and price moves higher. Old resistance has acted as support. The breakout thesis stays valid while price holds above the retest low.' },
          { t: 'Pada AVGO, harga menembusi resistance pada 300, tetapi candle berikutnya ditutup semula di bawahnya.', en: 'On AVGO, price breaks above resistance at 300, but the following candles close back below it.' },
          { t: 'Harga kemudian retest 300 dari bawah dan ditolak. Breakout itu gagal, dan thesis long tidak lagi sah.', en: 'Price then retests 300 from below, and is rejected. The breakout has failed, and the long thesis is invalid.' },
          { t: 'Trader yang membeli breakout itu sepatutnya sudah tahu: penutupan semula di dalam julat ialah isyarat untuk keluar.', en: 'A trader who bought that breakout should already know: a close back inside the range was the exit signal.' }
        ],
        build(S, C) {
          head(S, 'APPLYING SUPPORT & RESISTANCE', 'Resistance → support (NVDA) vs failed breakout (AVGO)');
          const n = S.chart({ name: 'm5v01-nvsr', x: 60, y: 150, w: 885, h: 560, candles: NVSR, yMin: 126, yMax: 150, step: 5, slots: 28, title: 'NVDA · DAILY · HYPOTHETICAL', titleR: 'R → S', at: S.at(0, .3) });
          n.reveal(12, S.at(0, .8), .08);
          n.zone({ p1: 138.1, p2: 138.9, from: 2, to: 'end', c: C.amber, label: 'RESISTANCE 138.50', at: S.at(1, -.2) });
          n.reveal(15, S.at(1, 1.2), .3);
          n.label({ i: 14, p: 144.6, t: 'BREAKOUT', c: C.bull, at: S.at(1, 2.2) });
          n.reveal(18, S.at(1, 3.3), .3);
          n.marker({ i: 18, p: 138.7, t: 'RETEST HOLDS', c: C.green, pos: 'below', at: S.at(2, .3) });
          n.reveal(NVSR.length - 1, S.at(2, 1.2), .25);
          n.label({ i: 26, p: 131, t: 'OLD RESISTANCE = SUPPORT', c: C.green, anchor: 'end', at: S.at(2, 3) });
          const a = S.chart({ name: 'm5v01-avfb', x: 975, y: 150, w: 885, h: 560, candles: AVFB, yMin: 283, yMax: 311, step: 5, slots: 31, title: 'AVGO · DAILY · HYPOTHETICAL', titleR: 'FAILED BREAKOUT', at: S.at(3, -.3) });
          a.reveal(15, S.at(3, .1), .06);
          a.zone({ p1: 299.4, p2: 300.6, from: 2, to: 'end', c: C.amber, label: 'RESISTANCE 300.00', lpos: 'below', at: S.at(3, .8) });
          a.reveal(17, S.at(3, 1.6), .3);
          a.reveal(20, S.at(3, 2.6), .35);
          a.candleHL({ i1: 19, i2: 20, p1: 294.9, p2: 303.2, c: C.bear, t: 'BACK INSIDE RANGE', below: true, at: S.at(3, 3.6) });
          a.reveal(22, S.at(4, .2), .35);
          a.marker({ i: 22, p: 300.2, t: 'FAILED RETEST', c: C.bear, at: S.at(4, 1.2) });
          a.reveal(AVFB.length - 1, S.at(4, 2.2), .3);
          a.label({ i: 30, p: 284.4, t: 'LONG THESIS INVALID', c: C.bear, anchor: 'end', at: S.at(5, .3) });
        }
      },
      /* 13 ATR ------------------------------------------------------------ */
      {
        label: 'VOLATILITY · AVERAGE TRUE RANGE', hold: .5,
        cues: [
          { t: 'Struktur memberitahu di mana thesis gagal. Volatiliti memberitahu berapa banyak pergerakan biasa di sekitar paras itu.', en: 'Structure tells you where the thesis fails. Volatility tells you how much normal movement surrounds that level.' },
          { t: 'Ukuran volatiliti yang standard ialah Average True Range, atau ATR, yang diperkenalkan oleh J. Welles Wilder.', en: 'A standard volatility measure is the Average True Range, or A T R, introduced by J. Welles Wilder.' },
          { t: 'True Range ialah nilai terbesar antara tiga: high tolak low, high tolak harga tutup sebelumnya, dan low tolak harga tutup sebelumnya, sebagai jarak mutlak.', en: 'True Range is the largest of three values: high minus low, high minus the previous close, and low minus the previous close, each as an absolute distance.' },
          { t: 'Dengan mengambil kira harga tutup sebelumnya, gap turut diukur. Di sini, saham gap turun: julatnya hanya dua dolar, tetapi True Range ialah lima dolar.', en: 'Including the previous close means gaps are captured. Here, the stock gaps down. Its range is only two dollars, but its True Range is five.' },
          { t: 'ATR ialah purata True Range yang dilicinkan, lazimnya bagi empat belas tempoh.', en: 'A T R is a smoothed average of True Range, commonly over fourteen periods.' },
          { t: 'Paling penting, ATR mengukur saiz pergerakan, bukan arahnya. ATR yang meningkat bukan isyarat beli atau jual.', en: 'Crucially, A T R measures the size of movement, not its direction. A rising A T R is not a buy or sell signal.' }
        ],
        build(S, C) {
          head(S, 'VOLATILITY-BASED INVALIDATION', 'Average True Range (ATR) — how much does price normally move?');
          const p = S.el('', { x: 60, y: 170, w: 1040, h: 520, cls: 'panel' }, { at: S.at(1, .2) });
          S.el('<div class="ptitle">TRUE RANGE (TR) · WILDER, 1978</div>', { x: 30, y: 22, parent: p });
          const L1 = ['TR = the greatest of:', '  ① High − Low', '  ② |High − Previous Close|', '  ③ |Low − Previous Close|'];
          L1.forEach((l, i) => panelTxt(S, p, `<div class="calc" style="font-size:28px;white-space:pre">${l}</div>`, 30, 70 + i * 56, S.at(2, .2 + i * 1.1)));
          panelTxt(S, p, `<div class="calc" style="font-size:28px;white-space:pre">ATR(14) = <span class="em">smoothed average of TR</span>\n          over 14 periods</div>`, 30, 330, S.at(4, .2));
          panelTxt(S, p, `<div class="tag" style="color:#ef5350;border-color:#ef535088;font-size:19px">ATR = SIZE OF MOVEMENT · NOT DIRECTION</div>`, 30, 450, S.at(5, .6));
          const q = sideCard(S, 1130, 170, 730, 520, 'WORKED EXAMPLE · GAP DOWN', 'Range $2 — True Range $5', S.at(3, -.2), C.amber);
          const ex = [['Previous close', '100.00'], ['Today high', '97.00'], ['Today low', '95.00'], ['① High − Low', '2.00'], ['② |97 − 100|', '3.00'], ['③ |95 − 100|', '5.00']];
          ex.forEach(([k, v], i) => panelTxt(S, q, `<div class="calc" style="font-size:24px;display:flex;justify-content:space-between;width:640px"><span style="color:#9aa8be">${k}</span><span>${v}</span></div>`, 28, 150 + i * 48, S.at(3, .4 + i * .45)));
          panelTxt(S, q, `<div class="calc" style="font-size:28px">TR = max(2, 3, 5) = <span class="em">5.00</span></div>`, 28, 450, S.at(3, 3.4));
          const tr = Math.max(97 - 95, Math.abs(97 - 100), Math.abs(95 - 100)); if (tr !== 5) throw new Error('TR example');
        }
      },
      /* 14 ATR & STOPS ---------------------------------------------------- */
      {
        label: 'ATR & STOP PLACEMENT', hold: .5,
        cues: [
          { t: 'Bagaimana trader menggunakan ATR semasa merancang Stop Loss?', en: 'So how do traders use A T R when planning a Stop Loss?' },
          { t: 'Bandingkan dua saham hipotetikal, kedua-duanya berharga seratus dolar. Saham A mempunyai ATR 1.20; Saham B mempunyai ATR 6.00.', en: 'Compare two hypothetical stocks, both priced at one hundred dollars. Stock A has an A T R of 1.2. Stock B has an A T R of 6.' },
          { t: 'Stop dua dolar adalah kira-kira 1.7 ATR bagi Saham A, tetapi hanya satu pertiga ATR bagi Saham B. Pada Saham B, pergerakan harian biasa boleh mencetuskan stop itu.', en: 'A two-dollar stop is about 1.7 A T R on Stock A, but only one third of an A T R on Stock B. On Stock B, ordinary daily movement can hit that stop.' },
          { t: 'Sebab itulah saham volatiliti tinggi biasanya memerlukan stop yang lebih lebar, dan oleh itu bilangan saham yang lebih sedikit untuk risiko yang sama. Kita akan mengiranya dalam Video 5.', en: 'That is why high-volatility stocks usually need wider stops, and therefore fewer shares for the same risk. We will calculate this in Video 5.' },
          { t: 'Prosesnya: tentukan invalidation struktur dahulu, tambah buffer, kemudian semak jaraknya dalam unit ATR.', en: 'The process: locate the structural invalidation first, add a buffer, then check the distance in A T R terms.' },
          { t: 'Jika stop terlalu lebar untuk risiko anda, kurangkan saiz atau lepaskan trade itu. Jangan alihkan stop ke paras rawak hanya supaya trade itu muat.', en: 'If the stop is too wide for your risk, reduce the size, or skip the trade. Never move the stop to a random level just to make the trade fit.' }
        ],
        build(S, C) {
          head(S, 'ATR & STOP PLACEMENT', 'The same $2 stop means different things on different stocks');
          const r = [2 / 1.2, 2 / 6]; if (Math.abs(r[0] - 1.6667) > .001 || Math.abs(r[1] - .3333) > .001) throw new Error('ATR ratio');
          const card = (x, name, atr, ratio, verdict, col, k) => {
            const p = sideCard(S, x, 170, 560, 360, name + ' · HYPOTHETICAL', `Price 100.00 · ATR(14) ${atr}`, S.at(1, k), col);
            panelTxt(S, p, `<div class="calc" style="font-size:24px;line-height:1.75">Stop distance   2.00<br>2.00 ÷ ${atr}     = <span style="color:${col}">${ratio} ATR</span></div>`, 28, 150, S.at(2, k === .3 ? .3 : 2.8));
            panelTxt(S, p, `<div class="body" style="font-size:22px;color:${col}">${verdict}</div>`, 28, 270, S.at(2, k === .3 ? 1.6 : 4.4), 500);
          };
          card(60, 'STOCK A', '1.20', '≈1.67', 'Outside typical daily movement', C.green, .3);
          card(650, 'STOCK B', '6.00', '≈0.33', 'Inside normal noise → likely stopped out by random movement', C.bear, 1.6);
          S.el(`<div class="body" style="font-size:24px">Higher ATR → wider stop → <b style="color:#e8b44c">fewer shares</b> for the same risk (Video 05).</div>`, { x: 60, y: 565, w: 1150 }, { at: S.at(3, .4) });
          const st = [['1', 'Locate structural invalidation', C.amber], ['2', 'Add a buffer beyond it', C.blue], ['3', 'Check distance in ATR', C.green], ['4', 'Too wide? Reduce size or skip', C.bear]];
          const p = sideCard(S, 1240, 170, 620, 520, 'PROCESS', 'Structure first, ATR second', S.at(4, -.2));
          st.forEach((s, i) => panelTxt(S, p, `<div style="display:flex;gap:16px;align-items:center"><span style="flex:none;width:40px;height:40px;border-radius:50%;border:2px solid ${s[2]};color:${s[2]};font:700 18px JBM;display:flex;align-items:center;justify-content:center">${s[0]}</span><span style="font:500 24px Inter;color:#e3e9f2">${s[1]}</span></div>`, 28, 150 + i * 70, S.at(i < 3 ? 4 : 5, i < 3 ? .3 + i * 1.3 : .3)));
          panelTxt(S, p, `<div class="tag" style="color:#ef5350;border-color:#ef535088;font-size:17px">NEVER MOVE A STOP JUST TO FIT THE TRADE</div>`, 28, 440, S.at(5, 3));
        }
      },
      /* 15 ORDER TYPES ---------------------------------------------------- */
      L.table({
        label: 'STOP LOSS EXECUTION · ORDER TYPES', kicker: 'STOP LOSS EXECUTION', title: 'From invalidation to an order: how each order type behaves',
        cues: [
          { t: 'Invalidation ialah analisis anda. Untuk bertindak, anda menggunakan pesanan. Setiap jenis pesanan berkelakuan berbeza.', en: 'Invalidation is your analysis. To act on it, you use an order, and each order type behaves differently.' },
          { t: 'Market order dilaksanakan dengan segera pada harga terbaik yang ada, tetapi harganya tidak dijamin.', en: 'A market order executes promptly, at the best available price, but the price is not guaranteed.' },
          { t: 'Stop order, atau stop-loss, menjadi market order sebaik sahaja harga stop dicapai. Harga pelaksanaan boleh jauh daripada stop dalam pasaran pantas atau ketika gap.', en: 'A stop order, often called a stop-loss, becomes a market order once the stop price is reached. The fill can be well away from the stop in a fast market, or a gap.' },
          { t: 'Stop-limit order menjadi limit order sebaik sahaja dicetuskan. Ia mengawal harga, tetapi mungkin tidak dilaksanakan langsung, menyebabkan anda masih memegang posisi yang rugi.', en: 'A stop-limit order becomes a limit order once triggered. It controls the price, but it may not execute at all, leaving you in a losing position.' },
          { t: 'Trailing stop menaikkan harga stopnya apabila pasaran naik, mengikut jumlah atau peratusan tetap, tetapi tidak turun. Apabila dicetuskan, ia membawa risiko pelaksanaan yang sama seperti stop order.', en: 'A sell trailing stop raises its stop price as the market rises, by a fixed amount or percentage, but never lowers it. Once triggered, it carries the same execution risk as a stop order.' },
          { t: 'Jenis pesanan, sesi dagangan dan peraturan berbeza antara broker dan pasaran, jadi sentiasa sahkan cara platform anda mengendalikannya.', en: 'Order types, trading sessions and rules differ between brokers and markets, so always confirm how your own platform handles them.' }
        ],
        cols: ['Order type', 'How it works (sell side)', 'Key risk'], colw: ['20%', '45%', '35%'], fs: 23,
        rows: [
          ['Market', 'Executes promptly at the best available price', 'Price is not guaranteed'],
          ['Stop (stop-loss)', 'Becomes a market order once the stop price is reached', 'Fill can be far from the stop in fast markets or gaps'],
          ['Stop-limit', 'Becomes a limit order at your limit price once triggered', 'May not fill at all — the position stays open'],
          ['Trailing stop', 'Stop follows price up by a set $ or %; never moves down', 'Same execution risk as a stop once triggered']
        ],
        rowK: [1, 2, 3, 4], colColor: [null, null, '#ef5350'],
        tag: { t: 'SOURCE: INVESTOR.GOV (U.S. SEC) · ORDER TYPES · AVAILABILITY & SESSION RULES VARY BY BROKER', k: 5, y: 560 }
      }),
      /* 16 GAP & SLIPPAGE ------------------------------------------------- */
      {
        label: 'GAP RISK & SLIPPAGE', hold: .6,
        cues: [
          { t: 'Sekarang perkara yang paling disalah faham: harga Stop Loss bukan harga keluar yang dijamin.', en: 'Now the most misunderstood point: a Stop Loss price is not a guaranteed exit price.' },
          { t: 'Dalam senario hipotetikal ini, trader membeli pada 140 dengan stop order pada 133. Risiko yang dirancang: tujuh dolar sesaham.', en: 'In this hypothetical scenario, a trader buys at 140, with a stop order at 133. Planned risk: seven dollars per share.' },
          { t: 'Pada waktu malam, syarikat mengumumkan keputusan pendapatan, dan saham dibuka pada 128, jauh di bawah stop. Tiada dagangan berlaku pada 133.', en: 'Overnight, the company reports earnings, and the stock opens at 128, far below the stop. No shares traded at 133.' },
          { t: 'Stop dicetuskan dan menjadi market order, berkemungkinan dilaksanakan berhampiran harga pembukaan. Kerugian sebenar kira-kira dua belas dolar sesaham, sekitar 1.7 kali ganda pelan.', en: 'The stop triggers and becomes a market order, likely filled near the open. The actual loss is about twelve dollars per share: around 1.7 times the plan.' },
          { t: 'Dengan stop-limit pada 133 dan had 132.50, pesanan itu tidak akan dilaksanakan, kerana pasaran berada di bawah had. Posisi kekal terbuka.', en: 'With a stop-limit at 133 and a limit of 132.5, the order would not fill at all, because the market is below the limit. The position stays open.' },
          { t: 'Risiko gap dan slippage paling tinggi sekitar pengumuman pendapatan, berita besar dan pada saham kurang cair. Semak tarikh pengumuman pendapatan sebelum masuk.', en: 'Gap and slippage risk is highest around earnings, major news, and in less liquid stocks. Check the earnings date before you enter.' }
        ],
        build(S, C) {
          const ch = S.chart({ name: 'm5v01-gap', x: 36, y: 21, w: 1100, h: 760, candles: GAP, yMin: 122, yMax: 146, step: 5, slots: 16, title: 'NVDA · HYPOTHETICAL GAP SCENARIO', titleR: 'STOP ≠ FILL', at: S.at(0, -.3) });
          ch.reveal(4, S.at(1, -.2), .15);
          ch.hline({ p: 140, from: 4, c: C.text, label: 'ENTRY 140.00', at: S.at(1, .8), solid: true, ly: -16 });
          ch.hline({ p: 133, from: 4, c: C.bear, label: 'STOP 133.00', at: S.at(1, 1.6), solid: true, ly: -16 });
          ch.reveal(8, S.at(1, 3), .3);
          ch.label({ i: 8, p: 143.5, t: 'EARNINGS AFTER CLOSE', c: C.amber, at: S.at(2, .2) });
          ch.reveal(9, S.at(2, 1.6), .1);
          ch.candleHL({ i1: 9, i2: 9, p1: 125.9, p2: 130.4, c: C.bear, t: 'GAP OPEN ≈ 128.00', below: true, at: S.at(2, 2.4) });
          ch.measure({ i: 9, dx: -40, p1: 136.8, p2: 128, c: C.amber, t: 'GAP', at: S.at(2, 3.2), tx: -12 });
          ch.reveal(10, S.at(3, .2), .2);
          ch.label({ i: 12, p: 131, t: 'NO TRADES AT 133', c: C.bear, at: S.at(2, 4.2) });
          const p = sideCard(S, 1160, 21, 724, 760, 'PLANNED vs ACTUAL · PER SHARE', 'A stop is a trigger, not a price guarantee', S.at(1, .2), C.amber);
          const rows = [['Planned risk', '140.00 − 133.00', '7.00', 1, .6], ['Stop triggers →', 'market order at open', '', 3, .2], ['Actual (≈ open)', '140.00 − 128.00', '12.00', 3, 1.6], ['Versus plan', '12.00 ÷ 7.00', '≈1.71×', 3, 3]];
          rows.forEach((r, i) => panelTxt(S, p, `<div class="calc" style="font-size:22px;display:flex;justify-content:space-between;width:660px"><span style="color:#9aa8be">${r[0]}</span><span>${r[1]}</span><span style="color:${i === 0 ? '#f1f5fb' : '#ef5350'};width:110px;text-align:right">${r[2]}</span></div>`, 28, 160 + i * 52, S.at(r[3], r[4])));
          panelTxt(S, p, `<div class="kicker" style="font-size:16px;color:#5b8def">STOP-LIMIT · STOP 133.00 · LIMIT 132.50</div><div class="body" style="font-size:22px;margin-top:10px">Market opens at 128.00 — below the limit.<br><b style="color:#ef5350">Not filled. Position still open.</b></div>`, 28, 400, S.at(4, .4), 660);
          panelTxt(S, p, `<div class="tag" style="color:#e8b44c;border-color:#e8b44c88;font-size:17px">CHECK EARNINGS DATES · NEWS · LIQUIDITY</div>`, 28, 600, S.at(5, 1.5));
          if (Math.abs((140 - 128) / 7 - 1.714) > .001) throw new Error('gap ratio');
        }
      },
      /* 17 ANALYSIS vs ORDER ---------------------------------------------- */
      {
        label: 'INVALIDATION LEVEL vs BROKER ORDER', hold: .5,
        cues: [
          { t: 'Jadi, asingkan dua perkara ini.', en: 'So keep two things separate.' },
          { t: 'Invalidation teknikal ialah paras pada carta anda, ditentukan oleh struktur, seperti protected higher low pada 134.', en: 'The technical invalidation is a level on your chart, defined by structure, such as a protected higher low at 134.' },
          { t: 'Stop order pula ialah arahan kepada broker anda, diletakkan dengan buffer pada 133, dan dilaksanakan dalam keadaan pasaran sebenar: dalam waktu dagangan, dengan kemungkinan gap dan slippage.', en: 'The stop order is an instruction to your broker, placed with a buffer at 133, and executed under real market conditions: during trading hours, with possible gaps and slippage.' },
          { t: 'Pelan profesional menghubungkan kedua-duanya: di mana thesis gagal, berapa banyak buffer, jenis pesanan yang digunakan, dan apa berlaku jika pasaran gap.', en: 'A professional plan connects the two: where the thesis fails, how much buffer, which order type, and what happens if the market gaps.' }
        ],
        build(S, C) {
          head(S, 'TWO DIFFERENT THINGS', 'Technical invalidation vs the order placed with a broker');
          const a = sideCard(S, 60, 170, 880, 420, 'ON YOUR CHART', 'Technical invalidation', S.at(1, -.2), C.amber);
          S.bullets([{ t: 'Level: <b>protected HL 134.00</b>', c: C.amber }, { t: 'Defined by structure', c: C.amber }, { t: 'Can use a close-based rule', c: C.amber }, { t: 'Exists in your written plan', c: C.amber }], 28, 150, 820, [S.at(1, .5), S.at(1, 1.5), S.at(1, 2.5), S.at(1, 3.5)], { size: 26, parent: a });
          const b = sideCard(S, 980, 170, 880, 420, 'WITH YOUR BROKER', 'Stop order', S.at(2, -.2), C.bear);
          S.bullets([{ t: 'Stop price: <b>133.00</b> (buffer below 134)', c: C.bear }, { t: 'Triggers on traded prices, intraday', c: C.bear }, { t: 'Subject to session rules & order type', c: C.bear }, { t: 'Gaps and slippage can change the fill', c: C.bear }], 28, 150, 820, [S.at(2, .5), S.at(2, 2), S.at(2, 4), S.at(2, 6)], { size: 26, parent: b });
          const steps = ['Where the thesis fails', 'How much buffer', 'Which order type', 'What if it gaps'];
          steps.forEach((s, i) => S.el(`<span class="tag" style="color:#e8b44c;border-color:#e8b44c66;font-size:19px">${i + 1} · ${s.toUpperCase()}</span>`, { x: 60 + i * 455, y: 630 }, { at: S.at(3, .5 + i * 1.1) }));
        }
      },
      /* 18 NVDA CASE · STRUCTURE ------------------------------------------ */
      {
        label: 'NVDA CASE STUDY · STRUCTURE', hold: .6,
        cues: [
          { t: 'Sekarang mari kita gabungkan semuanya dalam kajian kes NVDA hipotetikal. Ini harga pendidikan, bukan harga sejarah atau harga semasa NVDA.', en: 'Now let us put everything together in a hypothetical NVDA case study. These are educational prices, not historical or live NVDA prices.' },
          { t: 'Selepas penurunan dari kawasan supply berhampiran 155, harga membentuk low pada 121.50 dan mula membina struktur bullish.', en: 'After a decline from a supply area near 155, price forms a low at 121.5, and begins to build bullish structure.' },
          { t: 'Harga naik ke swing high pada 131, kemudian pullback bertahan pada 126.', en: 'Price rallies to a swing high at 131, then the pullback holds at 126.' },
          { t: 'Harga menembusi 131, satu Break of Structure, membentuk higher high pada 138.50, dan menurun ke 134, satu lagi higher low.', en: 'Price breaks above 131, a Break of Structure, makes a higher high at 138.5, and pulls back to 134, another higher low.' },
          { t: 'Seterusnya, harga menembusi 138.50 dan ditutup pada 140. Penutupan itu ialah pengesahan entry kita.', en: 'Next, price breaks above 138.5, and closes at 140. That close is our entry confirmation.' },
          { t: 'Higher low pada 134 menghasilkan pecahan ini, jadi ia kini menjadi protected higher low.', en: 'The higher low at 134 produced this break, so it is now the protected higher low.' }
        ],
        build(S, C) {
          nvChart(S, C, 1, 'STEP 1–3');
          const p = sideCard(S, 1310, 21, 574, 760, 'NVDA · HYPOTHETICAL', 'Bullish structure checklist', S.at(0, .2), C.amber);
          S.bullets([
            { t: '① Bullish structure: HL 126 → HH 138.50', c: C.bull }, { t: '② BOS above 131 and 138.50', c: C.amber },
            { t: '③ Entry confirmation: daily close 140.00', c: C.text }, { t: '④ Protected higher low: 134.00', c: C.green }
          ], 28, 150, 520, [S.at(2, 2.6), S.at(3, 1), S.at(4, 1.8), S.at(5, .6)], { size: 24, parent: p });
          panelTxt(S, p, `<div class="small" style="font-size:19px">All prices are hypothetical educational values — not historical or live NVDA prices.</div>`, 28, 620, S.at(0, 1), 520);
        }
      },
      /* 19 NVDA CASE · PLAN ----------------------------------------------- */
      {
        label: 'NVDA CASE STUDY · TRADE PLAN', hold: .8,
        cues: [
          { t: 'Sekarang kita tetapkan pelan sebelum masuk.', en: 'Now we define the plan, before entering.' },
          { t: 'Invalidation: pecahan di bawah protected higher low pada 134. Jika berlaku, struktur bullish telah gagal.', en: 'Invalidation: a break below the protected higher low at 134. If that happens, the bullish structure has failed.' },
          { t: 'Stop Loss: 133, satu dolar di bawah invalidation, sebagai buffer terhadap pergerakan kecil di sekitar paras itu.', en: 'Stop Loss: 133, one dollar below invalidation, as a buffer against minor movement around the level.' },
          { t: 'Take Profit: 154, di dalam kawasan supply terdahulu antara 152.50 dan 155, di mana jualan bermula sebelum ini.', en: 'Take Profit: 154, inside the prior supply area between 152.5 and 155, where selling began before.' },
          { t: 'Risk per share ialah 140 tolak 133: tujuh dolar. Reward per share ialah 154 tolak 140: empat belas dolar.', en: 'Risk per share is 140 minus 133: seven dollars. Reward per share is 154 minus 140: fourteen dollars.' },
          { t: 'Tujuh berbanding empat belas memberikan Risk-to-Reward Ratio satu berbanding dua. Sasaran datang daripada struktur, bukan dipaksa untuk mencapai nisbah.', en: 'Seven to fourteen gives a Risk-to-Reward Ratio of one to two. The target comes from structure. It was not forced to reach the ratio.' },
          { t: 'Andaian: tiada kos dagangan, dan stop dilaksanakan pada 133. Seperti yang kita lihat, gap boleh menyebabkan kerugian sebenar lebih besar.', en: 'Assumptions: no trading costs, and the stop fills at 133. As we saw, a gap could make the real loss larger.' }
        ],
        build(S, C) {
          nvChart(S, C, 2, 'TRADE PLAN');
          const p = sideCard(S, 1310, 21, 574, 760, 'TRADE PLAN · HYPOTHETICAL', 'Decided before entry', S.at(0, .2), C.amber);
          const lines = [['Entry', '140.00', '#f1f5fb', 0, 1], ['Invalidation', '< 134.00', '#e8b44c', 1, .4], ['Stop Loss', '133.00', '#ef5350', 2, .4], ['Take Profit', '154.00', '#26a69a', 3, .4]];
          lines.forEach((l, i) => panelTxt(S, p, `<div class="calc" style="font-size:24px;display:flex;justify-content:space-between;width:500px"><span style="color:#9aa8be">${l[0]}</span><span style="color:${l[2]}">${l[1]}</span></div>`, 28, 140 + i * 46, S.at(l[3], l[4])));
          const calc = [['Risk / share', '140 − 133 = 7.00', '#ef5350', 4, .4], ['Reward / share', '154 − 140 = 14.00', '#26a69a', 4, 2.4], ['RRR', '7 : 14 = 1 : 2', '#e8b44c', 5, .3]];
          calc.forEach((l, i) => panelTxt(S, p, `<div class="calc" style="font-size:22px;color:#9aa8be">${l[0]}</div><div class="calc" style="font-size:27px;color:${l[2]}">${l[1]}</div>`, 28, 350 + i * 92, S.at(l[3], l[4])));
          panelTxt(S, p, `<div class="small" style="font-size:18px">Assumes no costs and a fill at 133.00. Gaps can increase the loss.</div>`, 28, 650, S.at(6, .3), 520);
        }
      },
      /* 20 NVDA CASE · SCENARIOS ------------------------------------------ */
      {
        label: 'NVDA CASE STUDY · SCENARIOS', hold: .8,
        cues: [
          { t: 'Selepas entry, hanya dua perkara penting: adakah thesis masih sah, dan adakah sasaran atau stop telah dicapai?', en: 'After entry, only two things matter: is the thesis still valid, and has the target or the stop been reached?' },
          { t: 'Dalam senario A, harga terus membentuk higher low, dan trade diuruskan ke arah 154.', en: 'In scenario A, price keeps making higher lows, and the trade is managed toward 154.' },
          { t: 'Dalam senario B, harga jatuh di bawah 134. Thesis tidak lagi sah. Stop pada 133 menutup posisi dengan kerugian yang dirancang.', en: 'In scenario B, price breaks below 134. The thesis is invalid. The stop at 133 exits the position with a planned loss.' },
          { t: 'Tiada hasil yang diketahui lebih awal. Yang diketahui ialah tindakan bagi setiap satu, dan itu telah ditentukan sebelum entry.', en: 'Neither outcome is known in advance. What is known is the action for each one, and that was decided before entry.' }
        ],
        build(S, C) {
          nvChart(S, C, 3, 'SCENARIOS');
          const p = sideCard(S, 1310, 21, 574, 760, 'IF / THEN · HYPOTHETICAL', 'Two paths, one plan', S.at(0, .2), C.amber);
          panelTxt(S, p, `<div class="kicker" style="font-size:16px;color:#26a69a">SCENARIO A · THESIS HOLDS</div><div class="body" style="font-size:23px;margin-top:8px">Higher lows continue → manage toward <b style="color:#26a69a">154.00</b> · potential +14.00 / share</div>`, 28, 150, S.at(1, .6), 520);
          panelTxt(S, p, `<div class="kicker" style="font-size:16px;color:#ef5350">SCENARIO B · THESIS FAILS</div><div class="body" style="font-size:23px;margin-top:8px">Break below <b style="color:#e8b44c">134.00</b> → stop <b style="color:#ef5350">133.00</b> exits · planned −7.00 / share (more if it gaps)</div>`, 28, 340, S.at(2, .6), 520);
          panelTxt(S, p, `<div class="tag" style="color:#e8b44c;border-color:#e8b44c88;font-size:17px">OUTCOME UNKNOWN · ACTION KNOWN</div>`, 28, 560, S.at(3, .6));
        }
      },
      /* 21 MISTAKES ------------------------------------------------------- */
      L.cards({
        label: 'COMMON MISTAKES', kicker: 'COMMON MISTAKES & MISCONCEPTIONS', title: 'What goes wrong with invalidation', cols: 3, h: 250, bad: true,
        cues: [
          { t: 'Berikut ialah kesilapan invalidation yang paling biasa.', en: 'Here are the most common invalidation mistakes.' },
          { t: 'Meletakkan stop secara rawak, seperti peratusan tetap atau nombor bulat yang tiada kaitan dengan struktur.', en: 'Placing stops randomly, such as a fixed percentage, or a round number that has nothing to do with structure.' },
          { t: 'Mengalihkan stop lebih jauh selepas entry, semata-mata untuk mengelak menerima kerugian.', en: 'Moving the stop further away after entry, simply to avoid taking the loss.' },
          { t: 'Meletakkan stop di dalam volatiliti biasa, sehingga pergerakan biasa menutup trade.', en: 'Setting the stop inside normal volatility, so ordinary movement closes the trade.' },
          { t: 'Menganggap setiap wick sebagai kegagalan struktur, atau mengabaikan penutupan sebenar di bawah paras.', en: 'Treating every wick as a structural failure, or ignoring a real close below the level.' },
          { t: 'Menganggap harga stop dijamin, dan melakukan averaging down selepas thesis sudah tidak sah.', en: 'Assuming the stop price is guaranteed, and averaging down after the thesis is already invalid.' }
        ],
        cards: [
          { t: 'Random stops', b: 'Fixed % or round numbers unrelated to structure.', k: 1 },
          { t: 'Moving the stop', b: 'Widening it after entry to avoid accepting the loss.', k: 2 },
          { t: 'Stop inside the noise', b: 'Too tight for the stock’s ATR — stopped out by normal movement.', k: 3 },
          { t: 'Wick vs close confusion', b: 'Every wick treated as failure — or a real close below ignored.', k: 4 },
          { t: '“My stop price is guaranteed”', b: 'Gaps, slippage and unfilled stop-limits are real.', k: 5 },
          { t: 'Averaging down', b: 'Adding to a position after its thesis is already invalid.', k: 5 }
        ]
      }),
      /* 22 KEY LESSON ----------------------------------------------------- */
      L.statement({
        label: 'KEY LESSON', kicker: 'KEY LESSON', fs: 66,
        text: 'Your trading thesis must always have a point where you <span style="color:#e8b44c">accept that you are wrong.</span>',
        cues: [
          { t: 'Pengajaran utama video ini:', en: 'The key lesson of this video:' },
          { t: 'Thesis trading anda mesti sentiasa mempunyai titik di mana anda menerima bahawa anda salah.', en: 'Your trading thesis must always have a point where you accept that you are wrong.' }
        ],
        subs: [{ t: 'Define it before entry · act on it without debate · review it after.', k: 1, d: 1.5 }]
      }),
      /* 23 SUMMARY -------------------------------------------------------- */
      L.summary({
        title: 'Invalidation — what to remember', size: 29,
        points: [
          { t: 'Invalidation = where the thesis is wrong · decided <b>before</b> entry', s: { t: 'Invalidation ialah di mana thesis anda salah, dan ia ditentukan sebelum entry.', en: 'Invalidation is where your thesis is wrong, and it is decided before entry.' } },
          { t: 'Stop Loss = the order that acts on it · placed beyond invalidation with a buffer', s: { t: 'Stop Loss ialah pesanan yang bertindak ke atasnya, diletakkan melepasi invalidation dengan buffer.', en: 'The Stop Loss is the order that acts on it, placed beyond invalidation with a buffer.' } },
          { t: 'Structure locates invalidation · a wick ≠ failure · watch closes & acceptance', s: { t: 'Struktur menentukan invalidation. Wick bukan semestinya kegagalan; perhatikan penutupan dan acceptance.', en: 'Structure locates invalidation. A wick is not automatically a failure. Watch for closes, and acceptance.' } },
          { t: 'ATR measures the size of normal movement — not direction', s: { t: 'ATR mengukur saiz pergerakan biasa, bukan arahnya.', en: 'A T R measures the size of normal movement, not its direction.' } },
          { t: 'Stop price ≠ guaranteed fill · gaps · slippage · stop-limits may not fill', s: { t: 'Dan harga stop bukan harga pelaksanaan yang dijamin: gap, slippage dan stop-limit order boleh mengubah hasilnya.', en: 'And a stop price is not a guaranteed fill: gaps, slippage and stop-limit orders can change the outcome.' } }
        ]
      }),
      /* 24 SERIES --------------------------------------------------------- */
      {
        label: 'MODULE 5 · SERIES', hold: .8,
        cues: [
          { t: 'Ini ialah video pertama daripada enam video dalam Modul 5.', en: 'This is the first of six videos in Module 5.' },
          { t: 'Seterusnya, dalam Video 2, kita gunakan paras invalidation untuk mengukur risiko, dan belajar mengapa Risk-to-Reward minimum satu berbanding dua penting.', en: 'Next, in Video 2, we use the invalidation level to measure risk, and learn why a minimum Risk-to-Reward of one to two matters.' }
        ],
        build(S, C) {
          S.heading('MODULE 5 · BEFORE YOU HIT “BUY”', 'Six videos · one decision process', S.at(0, -.3));
          const V = ['Invalidation — The Point Where You Admit You Are Wrong', 'Risk-to-Reward — Make Every Trade Worth the Risk', 'Price & Volume Action — Understanding Market Participation', 'Emotional Control — Master Your Trading Psychology', 'Position Sizing — Protect Your Capital', 'Practical Equity Workshop — Before You Hit Buy'];
          V.forEach((v, i) => {
            const d = S.el(`<div style="display:flex;gap:22px;align-items:center;height:100%"><span class="mono" style="color:${i === 0 ? '#e8b44c' : '#5f6e86'};font-size:20px">0${i + 1}</span><span style="font:${i === 0 ? 700 : 500} 25px Inter;color:${i < 2 ? '#f1f5fb' : '#9aa8be'}">${v}</span></div>`, { x: 60, y: 160 + i * 84, w: 1100, h: 68, cls: 'panel', style: 'padding:0 24px' }, { at: S.at(0, .3 + i * .25) });
            if (i === 0) { d.style.borderColor = '#e8b44c'; S.el('<span class="tag" style="color:#e8b44c;border-color:#e8b44c">YOU ARE HERE</span>', { x: 1190, y: 178 }, { at: S.at(0, 2) }); }
            if (i === 1) { S.hl(d, S.at(1, .3), null, 'rgba(91,141,239,.7)'); S.el('<span class="tag" style="color:#5b8def;border-color:#5b8def">UP NEXT</span>', { x: 1190, y: 262 }, { at: S.at(1, .5) }); }
          });
        }
      },
      /* 25 REFERENCES ----------------------------------------------------- */
      L.refs({
        say: { t: 'Rujukan untuk video ini dipaparkan di skrin. Sentiasa semak sumber rasmi untuk maklumat terkini.', en: 'The references for this video are shown on screen. Always check official sources for current information.' },
        items: [
          ['Investor.gov (U.S. SEC) — Types of Orders · Stop, Stop-Limit and Trailing Stop Orders', 'Order types · execution'],
          ['J. Welles Wilder Jr. — New Concepts in Technical Trading Systems (Trend Research, 1978)', 'True Range · ATR'],
          ['John J. Murphy — Technical Analysis of the Financial Markets (NYIF, 1999)', 'Trend · support & resistance'],
          ['Alexander Elder — The New Trading for a Living (Wiley, 2014)', 'Stops · risk discipline'],
          ['Mark Douglas — Trading in the Zone (Prentice Hall Press, 2000)', 'Accepting risk · probability'],
          ['Fidelity Learning Center — Support and Resistance · Average True Range', 'Education resources']
        ]
      }),
      /* 26 DISCLAIMER & CLOSE --------------------------------------------- */
      {
        label: 'DISCLAIMER', hold: 2.6,
        cues: [
          { t: 'Video ini untuk tujuan pendidikan sahaja. Ia bukan nasihat pelaburan atau cadangan untuk membeli atau menjual mana-mana sekuriti.', en: 'This video is for educational purposes only. It is not investment advice, or a recommendation to buy or sell any security.' },
          { t: 'Capital Market Institute. Understanding Markets. Building Knowledge.', en: 'Capital Market Institute. Understanding Markets. Building Knowledge.' }
        ],
        build(S, C) {
          S.el(`<div style="text-align:center"><div style="font-size:40px;color:#e8b44c">⚠</div><div class="kicker" style="margin-top:8px">DISCLAIMER</div>
            <div class="h3" style="margin-top:14px;font-size:32px">Educational Content Only.</div>
            <div class="body" style="margin-top:14px;font-size:22px;color:#d6deea">This content is intended for general educational purposes and does not constitute investment advice or a recommendation to buy or sell any securities. Equity investing and trading involve risk, including the potential loss of capital.</div>
            <div class="mono" style="margin-top:16px;font-size:16px;color:#5f6e86">All prices and charts in this video are hypothetical illustrations — not historical or live market data.</div></div>`,
            { x: 460, y: 60, w: 1000, h: 390, cls: 'panel', style: 'border-color:#e8b44c55;display:flex;align-items:center;padding:30px 56px' }, { at: S.at(0, -.3) });
          S.el(`<div style="text-align:center;width:1920px"><div style="font:800 34px Inter;letter-spacing:4px;color:#f1f5fb">CAPITAL MARKET INSTITUTE</div><div class="mono" style="margin-top:8px;font-size:16px;letter-spacing:5px;color:#5b8def">UNDERSTANDING MARKETS. BUILDING KNOWLEDGE.</div><div class="small" style="margin-top:22px;font-size:21px">Think First. Calculate Risk. Execute with Discipline.</div><div class="small" style="margin-top:10px;font-size:20px;color:#5f6e86">Next: Video 02 — Risk-to-Reward</div></div>`, { x: 0, y: 500 }, { at: S.at(1, -.4) });
        }
      }
    ]
  };
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
