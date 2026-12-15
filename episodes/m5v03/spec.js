/* CMI · Module 5 — BEFORE YOU HIT "BUY" · VIDEO 03: Price & Volume Action
 * Narration: English (cue.en, spoken). Subtitles: Bahasa Malaysia (cue.t). On-screen text: English.
 * All charts and volumes are HYPOTHETICAL (verified historical data was not used). Volumes in millions of shares.
 */
(function () {
  const L = typeof module !== 'undefined' ? require('../_lib.js') : window.L;
  const chk = (c, m) => { if (!c) throw new Error('m5v03 check failed: ' + m); };
  const { card, ptxt, kv } = L;
  chk(60 / 40 === 1.5 && 12 / 8 === 1.5 && 12 / 40 === .3, 'rvol');

  /* ---------------- data */
  const HOOK = L.gen(48, [[4, 52], [3, 49.5], [3, 51.9], [3, 49.8], [3, 54.5, { ci: .25 }]], { seed: 4 });
  HOOK[13] = [50.05, 52.6, 50.0, 52.4]; HOOK[14] = [52.4, 53.4, 52.1, 53.1]; HOOK[15] = [53.1, 54.5, 52.9, 54.1];
  const HV_A = L.vols(16, 20, { 13: 2.6, 14: 2.1, 15: 1.8 }, 5), HV_B = L.vols(16, 20, { 13: .55, 14: .5, 15: .45 }, 5);

  const UP = L.gen(40, [[4, 44], [2, 42.5], [4, 47], [2, 45.5], [4, 50]], { seed: 5 });
  const DN = L.gen(50, [[4, 46], [2, 47.5], [4, 43], [2, 44.5], [4, 40]], { seed: 7 });
  const rise = n => Object.fromEntries(Array.from({ length: n }, (_, i) => [i, .6 + i * .09]));
  const fall = n => Object.fromEntries(Array.from({ length: n }, (_, i) => [i, 1.9 - i * .09]));
  const V_UPUP = L.vols(16, 30, rise(16), 2), V_UPDN = L.vols(16, 30, fall(16), 2), V_DNUP = L.vols(16, 30, rise(16), 3), V_DNDN = L.vols(16, 30, fall(16), 3);

  const ABS = L.gen(60, [[6, 70], [2, 68.5], [3, 71.5]], { seed: 2 }).concat([[71.16, 72.0, 70.6, 71.3], [71.3, 72.1, 70.9, 71.2], [71.2, 71.9, 70.7, 71.0], [71.0, 71.2, 69.4, 69.6], [69.6, 69.9, 68.0, 68.3], [68.3, 68.9, 67.2, 67.5]]);
  const V_ABS = L.vols(17, 20, { 9: 1.3, 10: 1.3, 11: 3.0, 12: 2.8, 13: 2.6, 14: 1.8, 15: 1.6, 16: 1.3 }, 4);

  const NVSR = L.gen(128, [[4, 138.5], [3, 133], [3, 138.4], [3, 134.2], [3, 143], [3, 138.7], [5, 148]], { seed: 9 });
  NVSR[13] = [134.62, 138.3, 134.62, 137.59];
  const V_NV = L.vols(24, 40, { 14: 2.3, 15: 1.8, 16: .65, 17: .6, 18: .55, 19: 1.2, 20: 1.1, 21: 1.3, 22: 1.2, 23: 1.15 }, 6);
  const AVFB = L.gen(286, [[4, 300], [4, 291], [4, 299.6], [3, 293], [3, 307.5], [3, 295.5], [2, 300.2], [4, 286]], { seed: 4 });
  const V_AV = L.vols(27, 3, { 15: .8, 16: .75, 17: .7, 18: 1.5, 19: 1.7, 20: 1.8, 21: .9, 22: .8, 23: 1.4, 24: 1.3, 25: 1.6, 26: 1.5 }, 8);

  const DIV = L.gen(220, [[5, 250], [2, 240], [4, 262], [2, 254], [4, 268], [2, 261], [3, 272]], { seed: 6 });
  const V_DIV = L.vols(22, 100, { 2: 1.4, 3: 1.5, 4: 1.5, 8: 1.2, 9: 1.25, 10: 1.2, 14: .95, 15: .95, 16: .9, 19: .75, 20: .72, 21: .7 }, 9);
  const EARN = L.gen(230, [[5, 244], [3, 236], [3, 242], [2, 238.5]], { seed: 9 }).concat([[262.0, 268.5, 258.0, 265.5], [265.5, 270.2, 263.1, 268.9], [268.9, 269.8, 264.2, 265.1], [265.1, 267.4, 262.3, 266.6]]);
  const V_EARN = L.vols(17, 90, { 13: 3.4, 14: 2.0, 15: 1.4, 16: 1.2 }, 10);
  chk(Math.abs((262 - 238.99) / 238.99 - .0963) < .001, 'earnings gap %');
  const avg = a => a.reduce((s, x) => s + x, 0) / a.length;

  function vchart(S, o) { return S.chart(Object.assign({ vUnit: 'M SH', volH: o.volH || 120 }, o)); }

  const EPISODE = Object.assign({
    id: 'm5v03', video: 'VIDEO 03', title: 'Price & Volume Action', short: 'Price & Volume',
    scenes: [
      /* 1 HOOK */
      {
        label: 'HOOK', hold: .6,
        cues: [
          { t: 'Dua carta ini menunjukkan breakout harga yang sama, candle demi candle.', en: 'These two charts show the same price breakout, candle for candle.' },
          { t: 'Tetapi lihat volume di bawah. Di sebelah kiri, penyertaan melonjak semasa breakout. Di sebelah kanan, ia hampir tiada.', en: 'But look at the volume underneath. On the left, participation surges on the breakout. On the right, it almost disappears.' },
          { t: 'Harga menunjukkan ke mana pasaran bergerak. Volume membantu anda menilai berapa ramai yang menyertai pergerakan itu.', en: 'Price shows where the market moved. Volume helps you judge how much participation stood behind the move.' }
        ],
        build(S, C) {
          const mk = (x, v, title, at) => { const ch = vchart(S, { name: 'm5v03-hook' + x, x, y: 21, w: 910, h: 760, candles: HOOK, vol: v, vMax: 60, yMin: 47, yMax: 56, step: 2, slots: 19, title, at }); ch.reveal(15, S.at(0, .3), .12); ch.hline({ p: 52, from: 3, c: C.amber, label: 'RESISTANCE 52.00', at: S.at(0, 1.2), ly: -16 }); return ch; };
          const a = mk(36, HV_A, 'BREAKOUT A · HYPOTHETICAL', S.at(0, -.3)), b = mk(974, HV_B, 'BREAKOUT B · HYPOTHETICAL', S.at(0, -.1));
          a.vavg({ v: 20, label: 'AVG VOLUME', at: S.at(1, .2) }); b.vavg({ v: 20, label: 'AVG VOLUME', at: S.at(1, .2) });
          a.vhl({ i1: 13, i2: 15, c: C.green, t: 'VOLUME EXPANDS', anchor: 'end', at: S.at(1, 1.6) });
          b.vhl({ i1: 13, i2: 15, c: C.bear, t: 'VOLUME DRIES UP', anchor: 'end', at: S.at(1, 3.4) });
        }
      },
      /* 2 INTRO */
      L.title({
        kicker: 'VIDEO 03 · MODULE 5 · BEFORE YOU HIT “BUY”', title: 'Price & Volume Action', tfs: 80,
        sub: 'Understanding market participation', subY: 290,
        cues: [
          { t: 'Ini Video 3 dalam Modul 5: Price and Volume Action, memahami penyertaan pasaran.', en: 'This is Video 3 of Module 5: Price and Volume Action, understanding market participation.' },
          { t: 'Kita mulakan dengan ulang kaji price action, kemudian maksud sebenar volume.', en: 'We begin with a price action review, and then what volume really measures.' },
          { t: 'Seterusnya empat hubungan harga dan volume, serta konsep Effort versus Result daripada Volume Price Analysis.', en: 'Next, the four price and volume relationships, and the Effort versus Result idea from Volume Price Analysis.' },
          { t: 'Kemudian Relative Volume, pengesahan breakout, dan perbezaan data volume ekuiti.', en: 'Then Relative Volume, breakout confirmation, and how equity volume data differs.' },
          { t: 'Dan akhir sekali, contoh hipotetikal pada NVDA, AVGO dan TSLA.', en: 'And finally, hypothetical examples on NVDA, AVGO and TSLA.' }
        ],
        obj: [
          { t: 'Price action review · what volume measures', k: 1 },
          { t: 'Four price–volume relationships', k: 2 },
          { t: 'Effort vs result (VPA) · absorption', k: 2, d: 2 },
          { t: 'Relative Volume (RVOL) · breakout confirmation', k: 3 },
          { t: 'NVDA · AVGO · TSLA examples (hypothetical)', k: 4 }
        ],
        schem: { k: 0, d: .6, dur: 2.4, pts: [[0, .3], [.2, .45], [.35, .38], [.55, .6], [.7, .55], [1, .95]], color: '#26a69a', panel: false }
      }),
      /* 3 PRICE ACTION REVIEW */
      L.cards({
        label: 'UNDERSTANDING PRICE ACTION', kicker: 'PRICE ACTION REVIEW', title: 'What price alone can tell you', cols: 3, h: 250,
        cues: [
          { t: 'Pertama, ulang kaji ringkas price action.', en: 'First, a short review of price action.' },
          { t: 'Market structure dan arah trend dibaca melalui higher high, higher low, lower high dan lower low, serta BOS dan CHoCH, seperti dalam Video 1.', en: 'Market structure and trend direction are read through higher highs, higher lows, lower highs and lower lows, plus B O S and change of character, as in Video 1.' },
          { t: 'Support dan resistance menunjukkan di mana harga pernah bertindak balas. Breakout dan breakdown berlaku apabila harga keluar daripada paras itu.', en: 'Support and resistance show where price has reacted before. Breakouts and breakdowns happen when price leaves those levels.' },
          { t: 'Rejection bermaksud harga cuba melepasi paras tetapi ditolak. Continuation bermaksud harga terus bergerak mengikut arah trend.', en: 'Rejection means price tried to move through a level, and was pushed back. Continuation means price keeps moving with the trend.' },
          { t: 'Badan candle menunjukkan jarak antara open dan close. Wick yang panjang menunjukkan harga yang dicuba tetapi tidak diterima pada penutupan.', en: 'A candle body shows the distance from open to close. A long wick shows prices that were tested, but not accepted by the close.' },
          { t: 'Tetapi harga sahaja tidak menunjukkan berapa banyak dagangan berlaku. Untuk itu, kita perlukan volume.', en: 'But price alone does not show how much trading took place. For that, we need volume.' }
        ],
        cards: [
          { n: 'STRUCTURE', t: 'Trend & structure', b: 'HH · HL · LH · LL · BOS · CHoCH.', c: '#26a69a', k: 1 },
          { n: 'LEVELS', t: 'Support & resistance', b: 'Where price reacted before.', c: '#e8b44c', k: 2 },
          { n: 'EVENTS', t: 'Breakout & breakdown', b: 'Price leaves a level — with or without acceptance.', c: '#5b8def', k: 2, d: 3 },
          { n: 'BEHAVIOUR', t: 'Rejection vs continuation', b: 'Pushed back from a level — or moving on with the trend.', c: '#8b7cf6', k: 3 },
          { n: 'CANDLES', t: 'Body & wick', b: 'Body = open → close. Long wick = prices tested but not accepted.', c: '#22d3ee', k: 4 },
          { n: 'MISSING', t: 'How much trading?', b: 'Price does not show participation. Volume does.', c: '#ef5350', k: 5 }
        ]
      }),
      /* 4 WHAT VOLUME IS */
      {
        label: 'UNDERSTANDING VOLUME', hold: .6,
        cues: [
          { t: 'Volume ialah bilangan saham yang didagangkan dalam satu tempoh, contohnya satu hari.', en: 'Volume is the number of shares traded in a period, for example one day.' },
          { t: 'Setiap dagangan yang dilaksanakan mempunyai pembeli dan penjual. Jika seratus saham bertukar tangan, volume ialah seratus, bukan dua ratus.', en: 'Every executed trade has a buyer and a seller. If one hundred shares change hands, volume is one hundred, not two hundred.' },
          { t: 'Jadi volume bukan kiraan pembeli berbanding penjual. Volume tinggi bermaksud aktiviti dan penyertaan tinggi, dari kedua-dua belah pihak.', en: 'So volume is not a count of buyers versus sellers. High volume means high activity and participation, on both sides.' },
          { t: 'Untuk menilai volume, kita bandingkan dengan purata, contohnya average daily volume bagi dua puluh atau lima puluh hari.', en: 'To judge volume, we compare it with an average, for example the average daily volume over twenty or fifty days.' },
          { t: 'Volume digunakan sebagai pengesahan: adakah pergerakan harga disokong oleh penyertaan yang luar biasa, atau berlaku dalam keadaan sepi?', en: 'Volume is used as confirmation. Is a price move backed by unusual participation, or did it happen quietly?' }
        ],
        build(S, C) {
          S.heading('UNDERSTANDING TRADING VOLUME', 'Volume = shares traded · not buyers vs sellers', S.at(0, -.3));
          S.flow([
            { id: 'b', x: 60, y: 190, w: 360, h: 150, t: 'BUYER', s: 'buys 100 shares', c: C.bull, at: S.at(1, .2) },
            { id: 't', x: 560, y: 190, w: 360, h: 150, t: 'ONE TRADE', s: '100 shares change hands', c: C.amber, at: S.at(1, .8) },
            { id: 's', x: 1060, y: 190, w: 360, h: 150, t: 'SELLER', s: 'sells 100 shares', c: C.bear, at: S.at(1, .5) }
          ], [{ f: 'b', to: 't', at: S.at(1, 1) }, { f: 's', to: 't', at: S.at(1, 1.2) }]);
          S.el('<div style="font:800 46px Inter;color:#e8b44c">VOLUME = 100</div><div class="mono" style="font-size:17px;color:#9aa8be;margin-top:6px">NOT 200 · NOT “100 BUYERS”</div>', { x: 1480, y: 215 }, { at: S.at(1, 2.6) });
          S.bullets([
            { t: '<b>Not</b> a count of buyers versus sellers — every trade has both', c: C.bear },
            { t: 'High volume = high <b>activity & participation</b>', c: C.amber },
            { t: 'Compare with <b>average daily volume</b> (e.g. 20 or 50 days)', c: C.blue },
            { t: 'Use as <b>confirmation</b> of price — not as a signal on its own', c: C.green }
          ], 60, 400, 1780, [S.at(2, .3), S.at(2, 3), S.at(3, .4), S.at(4, .4)], { size: 28 });
        }
      },
      /* 5 PRICE UP */
      {
        label: 'PRICE UP · VOLUME UP / DOWN', hold: .6,
        cues: [
          { t: 'Sekarang empat hubungan harga dan volume. Pertama, apabila harga naik.', en: 'Now the four price and volume relationships. First, when price rises.' },
          { t: 'Harga naik dengan volume meningkat: penyertaan menyokong pergerakan. Ia lazimnya dibaca sebagai pengesahan, dan kemungkinan continuation.', en: 'Price up with rising volume: participation supports the move. It is usually read as confirmation, and possible continuation.' },
          { t: 'Perhatikan sama ada harga ditutup kukuh dan sama ada pullback berikutnya berlaku dengan volume yang lebih rendah.', en: 'Watch whether price closes strongly, and whether the following pullbacks come on lighter volume.' },
          { t: 'Harga naik dengan volume menurun: pergerakan berlaku dengan penyertaan yang semakin berkurang. Ini mungkin tanda momentum melemah, atau exhaustion.', en: 'Price up with falling volume: the move continues with less and less participation. This can signal weakening momentum, or exhaustion.' },
          { t: 'Tetapi ia tidak bermaksud harga mesti berbalik. Trend boleh terus naik dengan volume rendah untuk tempoh yang lama. Tunggu struktur berubah sebagai pengesahan.', en: 'But it does not mean price must reverse. Trends can keep rising on light volume for a long time. Wait for a change in structure as confirmation.' }
        ],
        build(S, C) {
          S.heading('FOUR RELATIONSHIPS · 1 & 2', 'When price rises', S.at(0, -.3));
          const a = vchart(S, { name: 'm5v03-uu', x: 60, y: 150, w: 885, h: 560, candles: UP, vol: V_UPUP, vMax: 62, yMin: 39, yMax: 51, step: 2, slots: 18, title: '1 · PRICE ↑ VOLUME ↑ · ILLUSTRATION', at: S.at(1, -.4) });
          a.reveal(15, S.at(1, .2), .12); a.label({ i: 8, p: 50.2, t: 'PARTICIPATION SUPPORTS THE MOVE', c: C.green, at: S.at(1, 3) });
          const b = vchart(S, { name: 'm5v03-ud', x: 975, y: 150, w: 885, h: 560, candles: UP, vol: V_UPDN, vMax: 62, yMin: 39, yMax: 51, step: 2, slots: 18, title: '2 · PRICE ↑ VOLUME ↓ · ILLUSTRATION', at: S.at(3, -.4) });
          b.reveal(15, S.at(3, .2), .12); b.label({ i: 8, p: 50.2, t: 'LESS PARTICIPATION · POSSIBLE EXHAUSTION', c: C.amber, at: S.at(3, 3) });
          S.el('<span class="tag" style="color:#26a69a;border-color:#26a69a88;font-size:17px">CONFIRM: STRONG CLOSES · LIGHT-VOLUME PULLBACKS</span>', { x: 60, y: 730 }, { at: S.at(2, .3) });
          S.el('<span class="tag" style="color:#e8b44c;border-color:#e8b44c88;font-size:17px">NOT A REVERSAL SIGNAL · WAIT FOR STRUCTURE</span>', { x: 975, y: 730 }, { at: S.at(4, .5) });
        }
      },
      /* 6 PRICE DOWN */
      {
        label: 'PRICE DOWN · VOLUME UP / DOWN', hold: .6,
        cues: [
          { t: 'Kedua, apabila harga turun.', en: 'Second, when price falls.' },
          { t: 'Harga turun dengan volume meningkat: tekanan jualan disertai penyertaan yang besar. Ia lazimnya mengesahkan kelemahan.', en: 'Price down with rising volume: selling pressure comes with heavy participation. It usually confirms weakness.' },
          { t: 'Namun, lonjakan volume yang sangat ekstrem selepas penurunan panjang kadangkala berlaku berhampiran capitulation. Ia hanya boleh disahkan oleh tingkah laku harga selepasnya.', en: 'However, an extreme volume spike after a long decline sometimes occurs near capitulation. That can only be confirmed by price behaviour afterwards.' },
          { t: 'Harga turun dengan volume menurun: penurunan berlaku dengan penyertaan yang sedikit. Dalam uptrend, ini sering dilihat sebagai pullback yang sihat.', en: 'Price down with falling volume: the decline happens with little participation. Inside an uptrend, this is often seen as a healthy pullback.' },
          { t: 'Ingat: tiada satu hubungan harga dan volume yang menjamin arah pasaran. Ia membantu anda menimbang bukti, bukan meramal dengan pasti.', en: 'Remember: no single price and volume relationship guarantees market direction. It helps you weigh evidence, not predict with certainty.' }
        ],
        build(S, C) {
          S.heading('FOUR RELATIONSHIPS · 3 & 4', 'When price falls', S.at(0, -.3));
          const a = vchart(S, { name: 'm5v03-du', x: 60, y: 150, w: 885, h: 560, candles: DN, vol: V_DNUP, vMax: 62, yMin: 39, yMax: 51, step: 2, slots: 18, title: '3 · PRICE ↓ VOLUME ↑ · ILLUSTRATION', at: S.at(1, -.4) });
          a.reveal(15, S.at(1, .2), .12); a.label({ i: 9, p: 50.2, t: 'HEAVY SELLING · CONFIRMS WEAKNESS', c: C.bear, at: S.at(1, 3) });
          const b = vchart(S, { name: 'm5v03-dd', x: 975, y: 150, w: 885, h: 560, candles: DN, vol: V_DNDN, vMax: 62, yMin: 39, yMax: 51, step: 2, slots: 18, title: '4 · PRICE ↓ VOLUME ↓ · ILLUSTRATION', at: S.at(3, -.4) });
          b.reveal(15, S.at(3, .2), .12); b.label({ i: 9, p: 50.2, t: 'LIGHT SELLING · OFTEN A PULLBACK IN UPTRENDS', c: C.blue, at: S.at(3, 3) });
          S.el('<span class="tag" style="color:#e8b44c;border-color:#e8b44c88;font-size:17px">EXTREME SPIKE AFTER LONG DECLINE · CONFIRM WITH PRICE</span>', { x: 60, y: 730 }, { at: S.at(2, .5) });
          S.el('<span class="tag" style="color:#ef5350;border-color:#ef535088;font-size:17px">NO RELATIONSHIP GUARANTEES DIRECTION</span>', { x: 975, y: 730 }, { at: S.at(4, .5) });
        }
      },
      /* 7 EFFORT vs RESULT */
      {
        label: 'EFFORT vs RESULT', hold: .6,
        cues: [
          { t: 'Volume Price Analysis, seperti yang diterangkan oleh Anna Coulling berdasarkan kerja Wyckoff, menggunakan idea Effort versus Result.', en: 'Volume Price Analysis, as explained by Anna Coulling building on Wyckoff’s work, uses the idea of Effort versus Result.' },
          { t: 'Volume ialah usaha. Julat dan arah harga ialah hasil. Kita bertanya: adakah hasil sepadan dengan usaha?', en: 'Volume is the effort. The price range and direction is the result. We ask: does the result match the effort?' },
          { t: 'Volume tinggi dengan pergerakan besar: usaha dan hasil sepadan. Pergerakan itu disokong.', en: 'High volume with a large move: effort and result agree. The move is supported.' },
          { t: 'Volume tinggi dengan pergerakan kecil: usaha besar, hasil kecil. Ini mungkin absorption, di mana satu pihak menyerap tekanan pihak yang lain.', en: 'High volume with a small move: big effort, small result. This may be absorption, where one side absorbs the other side’s pressure.' },
          { t: 'Volume rendah dengan pergerakan besar: hasil tanpa usaha. Ia mungkin menunjukkan liquidity yang nipis, dan pergerakan sebegini boleh menjadi kurang stabil.', en: 'Low volume with a large move: result without effort. It may reflect thin liquidity, and such moves can be less reliable.' },
          { t: 'Volume rendah dengan pergerakan kecil: minat yang rendah. Pasaran sedang menunggu.', en: 'Low volume with a small move: low interest. The market is waiting.' },
          { t: 'Setiap tafsiran ini ialah hipotesis. Ia perlu disahkan oleh tingkah laku harga seterusnya.', en: 'Each of these readings is a hypothesis. It needs confirmation from the price behaviour that follows.' }
        ],
        build(S, C) {
          S.heading('VOLUME PRICE ANALYSIS (VPA)', 'Effort (volume) vs result (price movement)', S.at(0, -.3));
          S.el('<div class="mono" style="font-size:18px;color:#9aa8be;transform:rotate(-90deg);transform-origin:left top;white-space:nowrap">← LOW    VOLUME (EFFORT)    HIGH →</div>', { x: 60, y: 730 }, { at: S.at(1, .2) });
          S.el('<div class="mono" style="font-size:18px;color:#9aa8be">← SMALL           PRICE MOVE (RESULT)           LARGE →</div>', { x: 620, y: 740 }, { at: S.at(1, .4) });
          const q = [
            [1, 0, 'HIGH EFFORT · LARGE RESULT', 'Effort and result agree', 'Move supported by participation.', '#26a69a', 2],
            [0, 0, 'HIGH EFFORT · SMALL RESULT', 'Possible absorption', 'Heavy trading, little progress — one side may be absorbing the other.', '#e8b44c', 3],
            [1, 1, 'LOW EFFORT · LARGE RESULT', 'Result without effort', 'May reflect thin liquidity — can be less reliable.', '#8b7cf6', 4],
            [0, 1, 'LOW EFFORT · SMALL RESULT', 'Low interest', 'The market is waiting.', '#5f6e86', 5]
          ];
          q.forEach(([cx, cy, k, t, b, c, kk]) => { const d = S.el(`<div class="kicker" style="font-size:15px;color:${c}">${k}</div><div class="ct" style="font-size:28px">${t}</div><div class="cb" style="font-size:21px">${b}</div>`, { x: 100 + cx * 870, y: 160 + cy * 280, w: 840, h: 255, cls: 'card' }, { at: S.at(kk, .2) }); d.style.borderTop = `3px solid ${c}`; });
        }
      },
      /* 8 ABSORPTION */
      {
        label: 'ABSORPTION · ACCUMULATION & DISTRIBUTION', hold: .6,
        cues: [
          { t: 'Lihat contoh absorption dalam carta hipotetikal ini.', en: 'Look at absorption in this hypothetical chart.' },
          { t: 'Harga naik ke kawasan 71 hingga 72. Volume melonjak hampir tiga kali ganda purata, tetapi candle menjadi sempit dan harga tidak bergerak lebih tinggi.', en: 'Price rallies into the 71 to 72 area. Volume jumps to almost three times average, but the candles become narrow, and price makes no further progress.' },
          { t: 'Usaha besar, hasil kecil. Satu tafsiran: jualan sedang menyerap belian berhampiran resistance. Ini mungkin distribution.', en: 'Big effort, small result. One reading: selling is absorbing the buying near resistance. This may be distribution.' },
          { t: 'Pengesahan datang kemudian, apabila harga jatuh di bawah julat itu dengan volume yang masih tinggi.', en: 'Confirmation comes later, when price breaks below that range, with volume still elevated.' },
          { t: 'Berhati-hati: volume tinggi tidak membuktikan pembelian atau jualan institusi. Kita tidak tahu siapa yang berdagang. Accumulation dan distribution ialah tafsiran, bukan fakta.', en: 'Be careful: high volume does not prove institutional buying or selling. We do not know who traded. Accumulation and distribution are interpretations, not facts.' }
        ],
        build(S, C) {
          const ch = vchart(S, { name: 'm5v03-abs', x: 36, y: 21, w: 1250, h: 760, candles: ABS, vol: V_ABS, vMax: 66, yMin: 59, yMax: 75, step: 2, slots: 22, title: 'STOCK · DAILY · HYPOTHETICAL', titleR: 'EFFORT ≠ RESULT', volH: 170, at: S.at(0, -.3) });
          ch.reveal(10, S.at(0, .3), .12);
          ch.vavg({ v: 20, label: 'AVG 20M', at: S.at(1, .2) });
          ch.reveal(13, S.at(1, 1), .5);
          ch.candleHL({ i1: 11, i2: 13, p1: 70.4, p2: 72.3, c: C.amber, t: 'NARROW RANGE · NO PROGRESS', at: S.at(1, 3) });
          ch.vhl({ i1: 11, i2: 13, c: C.amber, t: '≈ 3× AVERAGE VOLUME', anchor: 'end', at: S.at(1, 4) });
          ch.label({ i: 6, p: 73.6, t: 'POSSIBLE DISTRIBUTION?', c: C.amber, at: S.at(2, 2) });
          ch.reveal(16, S.at(3, .3), .4);
          ch.hline({ p: 70.6, from: 11, c: C.bear, label: 'RANGE LOW 70.60', at: S.at(3, .4), ly: 16 });
          ch.label({ i: 18, p: 66.5, t: 'CONFIRMATION: BREAK LOWER', c: C.bear, at: S.at(3, 2) });
          const p = card(S, 1310, 21, 574, 760, 'CAUTION', 'Interpretation, not proof', S.at(4, -.2), '#ef5350');
          S.bullets([{ t: 'Volume does not identify who traded', c: C.bear }, { t: 'High volume ≠ institutional buying or selling', c: C.bear }, { t: 'Accumulation / distribution are hypotheses', c: C.amber }, { t: 'Confirmation comes from later price action', c: C.green }], 28, 150, 520, [S.at(4, .5), S.at(4, 2.5), S.at(4, 5.5), S.at(4, 7.5)], { size: 24, parent: p });
        }
      },
      /* 9 RVOL */
      L.calc({
        label: 'RELATIVE VOLUME (RVOL)', kicker: 'RELATIVE VOLUME', title: 'RVOL = Current volume ÷ Average volume', h: 470, fs: 28,
        ptitle: 'WORKED EXAMPLE · HYPOTHETICAL',
        cues: [
          { t: 'Relative Volume, atau RVOL, membandingkan volume semasa dengan volume purata.', en: 'Relative Volume, or R VOL, compares current volume with average volume.' },
          { t: 'Contoh: volume hari ini enam puluh juta saham. Purata ialah empat puluh juta. RVOL bersamaan enam puluh dibahagi empat puluh: 1.5.', en: 'Example: today’s volume is sixty million shares. The average is forty million. R VOL equals sixty divided by forty: one point five.' },
          { t: 'RVOL melebihi satu bermaksud aktiviti melebihi biasa. RVOL melebihi dua bermaksud dua kali ganda aktiviti biasa.', en: 'R VOL above one means more activity than usual. R VOL above two means double the normal activity.' },
          { t: 'Ia berguna kerana ia menyeragamkan volume. Lima juta saham mungkin besar bagi satu saham, tetapi kecil bagi saham lain.', en: 'It is useful because it normalises volume. Five million shares may be huge for one stock, but small for another.' },
          { t: 'Ambang seperti 1.5 atau 2 hanyalah ilustrasi, bukan piawaian universal. Ia berbeza mengikut saham, strategi dan keadaan pasaran.', en: 'Thresholds like one point five or two are illustrative, not universal standards. They vary by stock, strategy and market conditions.' }
        ],
        lines: [
          { t: 'Current volume   60,000,000 shares', k: 1, d: .3 },
          { t: 'Average volume   40,000,000 shares', k: 1, d: 2.5 },
          { t: 'RVOL = 60M ÷ 40M = <span class="em">1.5</span>', k: 1, d: 5 },
          { t: 'RVOL > 1  →  <span style="color:#26a69a">above-normal activity</span>', k: 2, d: .3 },
          { t: 'RVOL > 2  →  <span style="color:#26a69a">about double normal activity</span>', k: 2, d: 2.5 },
          { t: '<span style="color:#9aa8be">Thresholds are illustrative — not standards</span>', k: 4, d: .3 }
        ],
        side: { kicker: 'WHY IT HELPS', title: 'Volume in context', k: 3, items: [{ t: 'Normalises volume across stocks', c: '#5b8def', k: 3, d: .4 }, { t: '5M shares: large for one stock, small for another', c: '#5b8def', k: 3, d: 2.5 }, { t: 'Best with price: where did the volume appear?', c: '#e8b44c', k: 4, d: 3 }], size: 24 }
      }),
      /* 10 RVOL LIMITS */
      {
        label: 'RVOL · LIMITATIONS', hold: .6,
        cues: [
          { t: 'RVOL mempunyai batasan yang penting.', en: 'R VOL has important limitations.' },
          { t: 'Pertama, bandingkan sesi yang setara. Volume tidak tersebar sekata sepanjang hari; ia biasanya tinggi pada pembukaan dan penutupan.', en: 'First, compare equivalent sessions. Volume is not spread evenly through the day. It is usually heavy at the open and the close.' },
          { t: 'Contoh: satu jam selepas pembukaan, saham telah berdagang dua belas juta saham. Berbanding purata harian empat puluh juta, RVOL kelihatan 0.3, iaitu rendah.', en: 'Example: one hour after the open, a stock has traded twelve million shares. Against the full-day average of forty million, R VOL looks like zero point three: low.' },
          { t: 'Tetapi jika purata jam pertama biasanya lapan juta, RVOL bagi tempoh setara ialah 1.5, iaitu tinggi.', en: 'But if the first hour normally trades eight million, R VOL for the equivalent period is one point five: high.' },
          { t: 'Kedua, volume pra-pasaran dan selepas waktu biasanya jauh lebih nipis, jadi jangan bandingkannya terus dengan sesi biasa.', en: 'Second, pre-market and after-hours volume is usually much thinner, so do not compare it directly with the regular session.' },
          { t: 'Ketiga, hari luar biasa seperti pengumuman pendapatan, rebalancing indeks atau hari separuh sesi boleh memesongkan purata.', en: 'Third, unusual days, such as earnings, index rebalancing, or half-day sessions, can distort the average.' }
        ],
        build(S, C) {
          S.heading('RVOL · LIMITATIONS', 'Compare like with like', S.at(0, -.3));
          const p = card(S, 60, 170, 1100, 540, 'TIME-OF-DAY EXAMPLE · HYPOTHETICAL · 1 HOUR AFTER THE OPEN', 'Same volume, opposite conclusions', S.at(2, -.3), '#e8b44c');
          ptxt(S, p, kv('Volume so far (first hour)', '12,000,000', null, 1040, 24), 28, 150, S.at(2, .8));
          ptxt(S, p, `<div class="kicker" style="font-size:15px;color:#ef5350;margin-bottom:8px">✕ WRONG COMPARISON</div>` + kv('vs full-day average 40M', '12 ÷ 40 = <b style="color:#ef5350">0.3</b>', null, 1040, 24), 28, 220, S.at(2, 4));
          ptxt(S, p, `<div class="kicker" style="font-size:15px;color:#26a69a;margin-bottom:8px">✓ EQUIVALENT PERIOD</div>` + kv('vs average first hour 8M', '12 ÷ 8 = <b style="color:#26a69a">1.5</b>', null, 1040, 24), 28, 330, S.at(3, .5));
          const svg = S.svg(90, 610, 1040, 90);
          S.anim(t => { const q = Math.max(0, Math.min(1, (t - S.at(1, .5)) / 1.5)); if (q <= 0) { svg.innerHTML = ''; return; } const h = [9, 6, 4.5, 3.6, 3.2, 3, 3, 3.2, 3.6, 4.2, 5.4, 8]; svg.innerHTML = h.map((v, i) => `<rect x="${i * 86}" y="${80 - v * 8 * q}" width="60" height="${v * 8 * q}" fill="#5b8def" opacity=".6"/>`).join('') + `<text x="0" y="98" font-family="JBM" font-size="14" fill="#5f6e86">OPEN</text><text x="1000" y="98" text-anchor="end" font-family="JBM" font-size="14" fill="#5f6e86">CLOSE · TYPICAL INTRADAY SHAPE (CONCEPTUAL)</text>`; });
          const s = card(S, 1190, 170, 670, 540, 'OTHER LIMITATIONS', 'Check before trusting RVOL', S.at(4, -.2), '#ef5350');
          S.bullets([{ t: 'Pre-market & after-hours volume is thin', c: C.bear }, { t: 'Earnings, index rebalancing and half-days distort averages', c: C.bear }, { t: 'Different data providers may count volume differently', c: C.amber }], 28, 150, 610, [S.at(4, .4), S.at(5, .4), S.at(5, 3.5)], { size: 24, parent: s });
        }
      },
      /* 11 BREAKOUT CONFIRMATION */
      {
        label: 'BREAKOUT VOLUME CONFIRMATION', hold: .6,
        cues: [
          { t: 'Sekarang contoh breakout yang terperinci, menggunakan NVDA hipotetikal.', en: 'Now a detailed breakout example, using a hypothetical NVDA chart.' },
          { t: 'Satu: resistance terbentuk pada 138.50 selepas dua ujian.', en: 'One: resistance forms at 138.5 after two tests.' },
          { t: 'Dua dan tiga: harga menembusi resistance, dan volume berkembang melebihi dua kali purata.', en: 'Two and three: price breaks above resistance, and volume expands to more than twice the average.' },
          { t: 'Empat: candle ditutup di atas resistance, bukan sekadar wick.', en: 'Four: the candle closes above resistance, not just a wick.' },
          { t: 'Lima: harga pullback untuk retest paras itu, dengan volume yang jauh lebih rendah. Penjual tidak menunjukkan penyertaan yang besar.', en: 'Five: price pulls back to retest the level, on much lighter volume. Sellers show little participation.' },
          { t: 'Enam: retest bertahan dan harga meneruskan kenaikan dengan volume yang kembali meningkat.', en: 'Six: the retest holds, and price continues higher as volume picks up again.' },
          { t: 'Retest berguna, tetapi tidak wajib. Banyak breakout yang kuat tidak pernah kembali ke paras asal.', en: 'A retest is useful, but not mandatory. Many strong breakouts never return to the level.' }
        ],
        build(S, C) {
          const ch = vchart(S, { name: 'm5v03-nv', x: 36, y: 21, w: 1250, h: 760, candles: NVSR, vol: V_NV, vMax: 100, yMin: 126, yMax: 150, step: 5, slots: 28, title: 'NVDA · DAILY · HYPOTHETICAL — NOT HISTORICAL', titleR: 'BREAKOUT', volH: 170, at: S.at(0, -.3) });
          ch.reveal(12, S.at(0, .3), .1);
          ch.vavg({ v: 40, label: 'AVG 40M', at: S.at(0, 1.5) });
          ch.zone({ p1: 138.1, p2: 138.9, from: 2, to: 'end', c: C.amber, label: '① RESISTANCE 138.50', at: S.at(1, .2) });
          ch.reveal(14, S.at(2, .2), .4);
          ch.vhl({ i1: 14, i2: 15, c: C.green, t: '③ VOLUME ≈ 2× AVG', anchor: 'end', at: S.at(2, 2.2) });
          ch.label({ i: 13, p: 144, t: '② BREAKOUT', c: C.bull, at: S.at(2, 1) });
          ch.reveal(15, S.at(3, .1), .3);
          ch.candleHL({ i1: 14, i2: 15, p1: 137.1, p2: 143.4, c: C.text, t: '④ CLOSES ABOVE', below: true, dx: 30, at: S.at(3, .5) });
          ch.reveal(18, S.at(4, .2), .35);
          ch.vhl({ i1: 16, i2: 18, c: C.blue, t: '⑤ LIGHT RETEST', dx: 8, dy: 32, at: S.at(4, 1.6) });
          ch.reveal(NVSR.length - 1, S.at(5, .2), .3);
          ch.label({ i: 21, p: 148.6, t: '⑥ CONTINUATION', c: C.bull, at: S.at(5, 1.5) });
          const p = card(S, 1310, 21, 574, 760, 'BREAKOUT CHECKLIST', 'What confirms it?', S.at(1, -.2), '#e8b44c');
          S.bullets([{ t: 'Clear resistance level', c: C.amber }, { t: 'Break + volume expansion', c: C.green }, { t: 'Close above — not only a wick', c: C.text }, { t: 'Retest on lighter volume', c: C.blue }, { t: 'Continuation with volume', c: C.green }, { t: 'Retest useful — not mandatory', c: C.sub }], 28, 150, 520, [S.at(1, .6), S.at(2, 2.6), S.at(3, 1), S.at(4, 2), S.at(5, 2), S.at(6, .4)], { size: 24, parent: p });
        }
      },
      /* 12 FAILED BREAKOUT */
      {
        label: 'FAILED BREAKOUT ALTERNATIVE', hold: .6,
        cues: [
          { t: 'Sekarang alternatifnya: breakout yang gagal, menggunakan AVGO hipotetikal.', en: 'Now the alternative: a failed breakout, using a hypothetical AVGO chart.' },
          { t: 'Harga menembusi 300, tetapi volume semasa breakout berada di bawah purata. Penyertaan tidak menyokong pergerakan itu.', en: 'Price breaks above 300, but breakout volume is below average. Participation does not support the move.' },
          { t: 'Harga kemudian kembali ke dalam julat, dan kali ini volume meningkat semasa penurunan.', en: 'Price then falls back inside the range, and this time volume rises on the decline.' },
          { t: 'Retest dari bawah gagal pada 300, dan harga jatuh dengan volume yang tinggi. Breakout telah gagal.', en: 'The retest from below fails at 300, and price drops on heavy volume. The breakout has failed.' },
          { t: 'Volume rendah semasa breakout tidak menjamin kegagalan, tetapi ia mengurangkan keyakinan. Itulah sebabnya invalidation dan Stop Loss mesti sentiasa dirancang.', en: 'Low breakout volume does not guarantee failure, but it lowers confidence. That is why invalidation and the Stop Loss must always be planned.' }
        ],
        build(S, C) {
          const ch = vchart(S, { name: 'm5v03-av', x: 36, y: 21, w: 1250, h: 760, candles: AVFB, vol: V_AV, vMax: 7, yMin: 283, yMax: 311, step: 5, slots: 31, title: 'AVGO · DAILY · HYPOTHETICAL — NOT HISTORICAL', titleR: 'FAILED BREAKOUT', volH: 170, at: S.at(0, -.3) });
          ch.reveal(15, S.at(0, .3), .08);
          ch.vavg({ v: 3, label: 'AVG 3M', at: S.at(0, 1.5) });
          ch.zone({ p1: 299.4, p2: 300.6, from: 2, to: 'end', c: C.amber, label: 'RESISTANCE 300.00', lx: 'right', at: S.at(0, 1.2) });
          ch.reveal(17, S.at(1, .2), .35);
          ch.vhl({ i1: 15, i2: 17, c: C.bear, t: 'BELOW-AVERAGE BREAKOUT VOLUME', anchor: 'end', at: S.at(1, 1.6) });
          ch.reveal(20, S.at(2, .2), .35);
          ch.vhl({ i1: 18, i2: 20, c: C.amber, t: 'VOLUME RISES ON DECLINE', dx: 8, dy: 32, at: S.at(2, 1.6) });
          ch.reveal(AVFB.length - 1, S.at(3, .2), .3);
          ch.marker({ i: 22, p: 300.2, t: 'FAILED RETEST', c: C.bear, at: S.at(3, 1) });
          const p = card(S, 1310, 21, 574, 760, 'READING IT', 'Lower confidence — not certainty', S.at(1, -.2), '#ef5350');
          S.bullets([{ t: 'Breakout on weak participation', c: C.bear }, { t: 'Back inside the range', c: C.bear }, { t: 'Selling volume increases', c: C.amber }, { t: 'Failed retest · thesis invalid', c: C.bear }, { t: 'Low volume ≠ guaranteed failure', c: C.sub }], 28, 150, 520, [S.at(1, 1), S.at(2, .6), S.at(2, 2.6), S.at(3, 2), S.at(4, .4)], { size: 24, parent: p });
        }
      },
      /* 13 EQUITY vs FUTURES */
      L.table({
        label: 'EQUITY VOLUME vs FUTURES', kicker: 'DATA MATTERS', title: 'Equity volume vs futures volume — know your data',
        cues: [
          { t: 'Satu perkara teknikal: data volume ekuiti berbeza daripada data futures.', en: 'One technical point: equity volume data differs from futures data.' },
          { t: 'Volume ekuiti ialah bilangan saham yang didagangkan. Bagi saham AS, consolidated volume menggabungkan dagangan di pelbagai bursa dan venue luar bursa.', en: 'Equity volume is the number of shares traded. For U S stocks, consolidated volume combines trades from multiple exchanges and off-exchange venues.' },
          { t: 'Sesi biasa bagi bursa utama AS ialah 9:30 pagi hingga 4 petang waktu New York. Dagangan extended-hours berlaku sebelum dan selepasnya, dengan liquidity yang lebih nipis.', en: 'The regular session on the main U S exchanges runs from nine thirty a m to four p m New York time. Extended-hours trading happens before and after, with thinner liquidity.' },
          { t: 'Pembekal data mungkin memaparkan angka berbeza, bergantung pada sama ada mereka memasukkan extended hours, atau hanya bursa utama.', en: 'Data providers may show different numbers, depending on whether they include extended hours, or only the primary exchange.' },
          { t: 'Futures pula mengira kontrak, dan mempunyai open interest, iaitu bilangan kontrak yang masih terbuka. Open interest bukan volume, dan saham tidak mempunyai open interest.', en: 'Futures count contracts, and they also have open interest: the number of contracts still open. Open interest is not volume, and stocks do not have open interest.' }
        ],
        cols: ['Item', 'Equities (e.g. U.S. stocks)', 'Futures'], colw: ['24%', '42%', '34%'], fs: 22,
        rows: [
          ['Unit', 'Shares traded', 'Contracts traded'],
          ['Venues', 'Consolidated: many exchanges + off-exchange venues', 'Usually one exchange per contract'],
          ['Sessions', 'Regular 9:30–16:00 ET · extended hours thinner', 'Contract-specific trading hours'],
          ['Data differences', 'Providers may include or exclude extended hours', 'Varies by provider'],
          ['Open interest', 'Not applicable', 'Open contracts — not the same as volume']
        ],
        rowK: [1, [1, 3], 2, 3, 4], colColor: [null, null, '#9aa8be'],
        tag: { t: 'ALWAYS CHECK WHAT YOUR CHARTING PLATFORM INCLUDES IN “VOLUME”', k: 3, d: 3, y: 620 }
      }),
      /* 14 TSLA CASES */
      {
        label: 'TSLA · DIVERGENCE & EARNINGS VOLUME', hold: .6,
        cues: [
          { t: 'Dua lagi corak, menggunakan TSLA hipotetikal. Data sejarah yang disahkan tidak digunakan; semua carta ialah ilustrasi.', en: 'Two more patterns, using hypothetical TSLA charts. Verified historical data was not used. All charts are illustrations.' },
          { t: 'Di sebelah kiri, price-volume divergence: harga membuat high baharu, tetapi setiap high berlaku dengan volume yang lebih rendah.', en: 'On the left, price-volume divergence: price makes new highs, but each high comes on lower volume.' },
          { t: 'Ini amaran bahawa penyertaan semakin lemah. Ia bukan isyarat jual. Struktur masih bullish sehingga higher low gagal.', en: 'This is a warning that participation is fading. It is not a sell signal. Structure stays bullish until a higher low fails.' },
          { t: 'Di sebelah kanan, volume berkembang selepas pengumuman pendapatan: harga gap naik kira-kira sepuluh peratus dengan volume lebih tiga kali purata.', en: 'On the right, volume expands after earnings. Price gaps up about ten percent, on more than three times average volume.' },
          { t: 'Volume yang tinggi selepas pendapatan menunjukkan pasaran sedang menilai semula saham itu. Tetapi gap juga boleh ditutup, jadi rancang invalidation seperti biasa.', en: 'Heavy volume after earnings shows the market is repricing the stock. But gaps can also fill, so plan invalidation as usual.' }
        ],
        build(S, C) {
          S.heading('CASE STUDIES · HYPOTHETICAL', 'TSLA: divergence and post-earnings volume', S.at(0, -.3));
          const a = vchart(S, { name: 'm5v03-div', x: 60, y: 150, w: 885, h: 600, candles: DIV, vol: V_DIV, vMax: 200, yMin: 216, yMax: 278, step: 10, slots: 25, title: 'TSLA · DAILY · HYPOTHETICAL', titleR: 'DIVERGENCE', at: S.at(1, -.4) });
          a.reveal(21, S.at(1, .2), .1);
          [4, 10, 16, 21].forEach((i, n) => a.marker({ i, p: DIV[i][1], t: n ? 'HH' : 'H', c: C.bull, at: S.at(1, 2 + n * .5) }));
          a.vhl({ i1: 2, i2: 4, c: C.amber, at: S.at(1, 4) }); a.vhl({ i1: 19, i2: 21, c: C.amber, t: 'LOWER VOLUME AT HIGHS', anchor: 'end', at: S.at(1, 4.5) });
          a.hline({ p: 261, from: 18, c: C.green, label: 'LAST HL 261', at: S.at(2, 2), ly: 16 });
          const b = vchart(S, { name: 'm5v03-earn', x: 975, y: 150, w: 885, h: 600, candles: EARN, vol: V_EARN, vMax: 330, yMin: 226, yMax: 276, step: 10, slots: 20, title: 'TSLA · DAILY · HYPOTHETICAL', titleR: 'EARNINGS', at: S.at(3, -.4) });
          b.reveal(12, S.at(3, .1), .06); b.vavg({ v: 90, label: 'AVG 90M', at: S.at(3, .6) });
          b.reveal(16, S.at(3, 1.5), .4);
          b.candleHL({ i1: 13, i2: 13, p1: 257.5, p2: 269, c: C.amber, t: 'GAP ≈ +9.6%', at: S.at(3, 2.2) });
          b.vhl({ i1: 13, i2: 14, c: C.green, t: '> 3× AVERAGE', at: S.at(3, 3) });
          b.hline({ p: 238.99, from: 12, c: C.bear, label: 'GAP FILL RISK · 238.99', at: S.at(4, 2.5), ly: 16 });
        }
      },
      /* 15 MISTAKES */
      L.cards({
        label: 'COMMON MISTAKES', kicker: 'COMMON MISTAKES & MISCONCEPTIONS', title: 'How volume gets misread', cols: 3, h: 250, bad: true,
        cues: [
          { t: 'Kesilapan biasa dalam membaca volume.', en: 'Common volume reading mistakes.' },
          { t: 'Menganggap volume sebagai kiraan pembeli berbanding penjual.', en: 'Treating volume as a count of buyers versus sellers.' },
          { t: 'Menganggap volume tinggi membuktikan pembelian institusi.', en: 'Assuming high volume proves institutional buying.' },
          { t: 'Menganggap harga naik dengan volume turun mesti berbalik.', en: 'Assuming that rising prices on falling volume must reverse.' },
          { t: 'Membandingkan volume separuh hari dengan purata sehari penuh, atau mencampurkan sesi extended dengan sesi biasa.', en: 'Comparing part-day volume with a full-day average, or mixing extended-hours with regular-session volume.' },
          { t: 'Mengelirukan volume dengan open interest, dan menggunakan volume tanpa konteks harga.', en: 'Confusing volume with open interest, and using volume without price context.' }
        ],
        cards: [
          { t: 'Buyers vs sellers', b: 'Every trade has both. Volume measures activity.', k: 1 },
          { t: '“Institutions are buying”', b: 'Volume does not reveal who traded.', k: 2 },
          { t: '“Must reverse”', b: 'Price up on falling volume can continue for a long time.', k: 3 },
          { t: 'Wrong RVOL comparison', b: 'Part-day vs full-day · extended vs regular session.', k: 4 },
          { t: 'Volume = open interest', b: 'Open interest is a futures concept, not stock volume.', k: 5 },
          { t: 'Volume without price', b: 'Location and structure give volume its meaning.', k: 5, d: 2.5 }
        ]
      }),
      L.statement({
        label: 'KEY LESSON', kicker: 'KEY LESSON', fs: 64,
        text: 'Price shows where the market moves. Volume helps you understand <span style="color:#e8b44c">the participation behind that movement.</span>',
        cues: [{ t: 'Pengajaran utama video ini:', en: 'The key lesson of this video:' }, { t: 'Harga menunjukkan ke mana pasaran bergerak. Volume membantu anda memahami penyertaan di sebalik pergerakan itu.', en: 'Price shows where the market moves. Volume helps you understand the participation behind that movement.' }],
        subs: [{ t: 'Read them together · compare with averages · confirm with what price does next.', k: 1, d: 1.5 }]
      }),
      L.summary({
        title: 'Price & Volume — what to remember', size: 29,
        points: [
          { t: 'Volume = shares traded · every trade has a buyer and a seller', s: { t: 'Volume ialah bilangan saham yang didagangkan. Setiap dagangan mempunyai pembeli dan penjual.', en: 'Volume is the number of shares traded. Every trade has a buyer and a seller.' } },
          { t: 'Four price–volume relationships suggest — they never guarantee', s: { t: 'Empat hubungan harga dan volume memberi petunjuk, tetapi tidak pernah menjamin.', en: 'The four price and volume relationships suggest. They never guarantee.' } },
          { t: 'Effort vs result: high volume + small move may signal absorption — confirm with price', s: { t: 'Effort versus result: volume tinggi dengan pergerakan kecil mungkin absorption. Sahkan dengan harga.', en: 'Effort versus result: high volume with a small move may signal absorption. Confirm with price.' } },
          { t: 'RVOL = current ÷ average · compare equivalent sessions', s: { t: 'RVOL ialah volume semasa dibahagi purata. Bandingkan sesi yang setara.', en: 'R VOL is current volume divided by average. Compare equivalent sessions.' } },
          { t: 'Breakouts: volume expansion + close above · retest useful, not mandatory', s: { t: 'Breakout: volume berkembang dan penutupan di atas paras. Retest berguna, tetapi tidak wajib.', en: 'Breakouts: volume expansion and a close above the level. A retest is useful, but not mandatory.' } }
        ]
      }),
      L.m5series(3, [
        { t: 'Ini ialah video ketiga daripada enam video dalam Modul 5.', en: 'This is the third of six videos in Module 5.' },
        { t: 'Seterusnya, dalam Video 4, kita beralih daripada carta kepada trader: bagaimana emosi mempengaruhi setiap keputusan sebelum anda menekan Buy.', en: 'Next, in Video 4, we move from the chart to the trader: how emotions influence every decision before you hit Buy.' }
      ]),
      L.m5refs([
        ['Anna Coulling — A Complete Guide to Volume Price Analysis (2013)', 'VPA · effort vs result'],
        ['John J. Murphy — Technical Analysis of the Financial Markets (NYIF, 1999)', 'Volume confirmation · trend'],
        ['Fidelity Learning Center — Technical Analysis · Volume · Support and Resistance', 'Education resources'],
        ['Investor.gov (U.S. SEC) — Extended-hours trading · Types of orders', 'Sessions · liquidity'],
        ['CME Group Education — Volume and open interest', 'Futures volume vs open interest'],
        ['NVIDIA · Broadcom · Tesla — Investor Relations (official filings)', 'Company context only']
      ]),
      L.m5close('Next: Video 04 — Emotional Control')
    ]
  }, L.M5);
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
