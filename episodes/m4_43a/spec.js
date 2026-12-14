/* CMI Equity Series · Module 4 — VIDEO 4.3A: Weekly Candles & the 52-Week High (brief §7 A–D) */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('../_lib.js');
  const E = typeof window !== 'undefined' ? window.E : require('../_eq.js');
  const Q = E.Q, C = { bull: '#26a69a', bear: '#ef5350', amber: '#e8b44c', blue: '#5b8def', liq: '#22d3ee', poi: '#8b7cf6', green: '#34d399', elec: '#2f80ff', text: '#f1f5fb', dim: '#5f6e86' };

  /* daily → weekly aggregation (fictional) */
  const dW = [[1.50, 1.54, 1.49, 1.53], [1.53, 1.57, 1.52, 1.56], [1.56, 1.58, 1.51, 1.52], [1.52, 1.60, 1.51, 1.59], [1.59, 1.62, 1.57, 1.58]];
  const wk = [dW[0][0], Math.max(...dW.map(c => c[1])), Math.min(...dW.map(c => c[2])), dW[4][3]];
  E.chk(wk.join() === '1.5,1.62,1.49,1.58', 'weekly aggregation');

  /* 52-week high example: weekly chart (fictional), high = RM1.85 */
  const H52 = 1.85, CUR = 1.80, DIST = (H52 - CUR) / H52 * 100;
  E.chk(DIST.toFixed(2) === '2.70', 'distance calc');
  const yC = E.path([[0, 1.50], [8, 1.85], [14, 1.62], [22, 1.74], [28, 1.58], [40, 1.78], [44, 1.72], [51, 1.80]], 101, .012);
  const yK = E.ohlc(yC, { seed: 102, wick: .01, over: { 8: { h: H52 } } }).map((c, i) => i === 8 ? c : [c[0], Math.min(c[1], H52 - .02), c[2], Math.min(c[3], H52 - .02)].map(E.r2)).map(c => [c[0], Math.max(c[0], c[1], c[3]), Math.min(c[0], c[2], c[3]), c[3]]);
  E.chk(E.hi(yK) === H52 && yK[51][3] === CUR, '52w high & current');
  const yV = E.vols(52, 900000, 103, { 46: 1.2, 47: 1.3, 48: 1.4, 49: 1.5, 50: 1.6, 51: 1.8 }, .3);

  /* candle-at-resistance scenarios (weekly, fictional). base: 12 weeks rising into R = 1.85 */
  const R = 1.85;
  const base = (seed) => E.ohlc(E.path([[0, 1.48], [5, 1.70], [7, 1.64], [11, 1.80]], seed, .01), { seed: seed + 1, wick: .01 }).map(c => c.map(x => Math.min(x, R - .01))).map(c => [c[0], Math.max(c[0], c[1], c[3]), Math.min(c[0], c[2], c[3]), c[3]]);
  const sc = (seed, last, vlast, vbase = 1) => { const k = base(seed); k.push(last.map(E.r2)); const v = E.vols(12, 800000 * vbase, seed + 2, {}, .25); v.push(vlast); return { cand: k, vol: v }; };
  const S1 = sc(111, [1.80, 1.93, 1.79, 1.92], 2100000), S2 = sc(121, [1.80, 1.91, 1.78, 1.81], 1500000), S3 = sc(131, [1.80, 1.84, 1.79, 1.82], 700000);
  const S4 = sc(141, [1.80, 1.95, 1.80, 1.94], 2300000), S5 = sc(151, [1.80, 1.92, 1.79, 1.91], 2400000), S6 = sc(161, [1.80, 1.90, 1.79, 1.88], 600000);
  /* false breakout: breaks above then closes back below */
  const fK = base(171); fK.push([1.80, 1.86, 1.79, 1.84]); fK.push([1.84, 1.92, 1.83, 1.90]); fK.push([1.90, 1.91, 1.76, 1.78]); fK.push([1.78, 1.80, 1.70, 1.72]);
  const fV = E.vols(12, 800000, 173, {}, .25).concat([1000000, 1300000, 1900000, 1600000]);

  const resLine = (ch, C, A, k, d) => ch.hline({ p: R, c: C.amber, label: '52W HIGH 1.85', at: A(k, d), side: 'left', from: 0 });
  const EPISODE = E.ep({
    id: 'm4_43a', video: 'VIDEO 4.3A', title: 'Weekly Candles & the 52-Week High',
    scenes: [
      L.title({
        kicker: 'VIDEO 4.3A · MODULE 4 · PRO STYLE & STRATEGY', title: 'Weekly Candles &<br>the 52-Week High', sub: 'Candle anatomy · price discovery · research evidence', subY: 360,
        cues: Q([['Selamat datang ke Video 4.3A. Dalam video ini, kita belajar membaca candle mingguan.', 'Welcome to Video 4.3A. In this video, we learn to read weekly candles.'],
          ['Kemudian kita kaji salah satu paras paling penting di carta: paras tertinggi 52 minggu.', 'Then we study one of the most important levels on a chart: the 52-week high.'],
          ['Kita lihat bagaimana candle mingguan berkelakuan di paras itu, termasuk false breakout.', 'We look at how weekly candles behave at that level, including false breakouts.'],
          ['Akhir sekali, kita bincangkan kajian akademik George dan Hwang tentang paras tertinggi 52 minggu dan momentum.', 'Finally, we discuss the academic study by George and Hwang on the 52-week high and momentum.']]),
        obj: [{ t: 'Read weekly OHLC, body & wicks', k: 1 }, { t: '52-week high: definition & distance', k: 1, d: 1.5 }, { t: 'Weekly candles at the high', k: 2 }, { t: 'False breakouts', k: 2, d: 1.5 }, { t: 'George & Hwang (2004) — what it shows', k: 3 }]
      }),
      E.anatomy({
        label: 'CANDLE ANATOMY', kicker: 'WEEKLY CANDLE', title: 'One candle = one week of trading', xs: [80, 600],
        cues: Q([['Satu candle mingguan meringkaskan semua dagangan dalam satu minggu.', 'A weekly candle summarises all trading in one week.'],
          ['Open ialah harga pertama minggu itu. Close ialah harga terakhir minggu itu.', 'The open is the first price of the week. The close is the last price of the week.'],
          ['High ialah harga tertinggi yang didagangkan sepanjang minggu, dan Low ialah harga terendah.', 'The high is the highest price traded during the week, and the low is the lowest.'],
          ['Jika close lebih tinggi daripada open, candle itu bullish. Jika close lebih rendah daripada open, candle itu bearish.', 'If the close is above the open, the candle is bullish. If the close is below the open, the candle is bearish.']]),
        candles: [{ v: [1.50, 1.66, 1.46, 1.62], max: 1.70, min: 1.42, k: [0, .5], cap: 'BULLISH · close > open', tags: [{ p: 1.66, t: 'HIGH 1.66', k: [2, 0] }, { p: 1.62, t: 'CLOSE 1.62', k: [1, 1.5] }, { p: 1.50, t: 'OPEN 1.50', k: [1, 0] }, { p: 1.46, t: 'LOW 1.46', k: [2, 1] }] },
          { v: [1.62, 1.66, 1.46, 1.50], max: 1.70, min: 1.42, k: [3, 1.5], cap: 'BEARISH · close < open', tags: [{ p: 1.66, t: 'HIGH 1.66', k: [3, 2] }, { p: 1.62, t: 'OPEN 1.62', k: [3, 2.3] }, { p: 1.50, t: 'CLOSE 1.50', k: [3, 2.6] }, { p: 1.46, t: 'LOW 1.46', k: [3, 2.9] }] }],
        side: { kicker: 'OHLC', title: 'Four prices per candle', items: [{ t: 'Open · first trade of the week', c: C.text, k: 1 }, { t: 'Close · last trade of the week', c: C.amber, k: 1, d: 1.5 }, { t: 'High · highest traded price', c: C.bull, k: 2 }, { t: 'Low · lowest traded price', c: C.bear, k: 2, d: 1 }] }
      }),
      L.table({
        label: 'BODY & WICKS', kicker: 'WHAT EACH PART REVEALS', title: 'Reading the body and the wicks', fs: 22,
        cues: Q([['Setiap bahagian candle memberitahu sesuatu tentang tingkah laku harga sepanjang minggu.', 'Each part of the candle tells you something about price behaviour during the week.'],
          ['Body ialah jarak antara open dan close. Body yang besar menunjukkan satu pihak menguasai minggu itu dengan jelas.', 'The body is the distance between the open and the close. A large body shows one side clearly controlled the week.'],
          ['Upper wick ialah jarak dari bahagian atas body ke high. Wick atas yang panjang bermaksud harga pernah lebih tinggi, tetapi ditolak turun sebelum penutupan.', 'The upper wick is the distance from the top of the body to the high. A long upper wick means price traded higher, but was pushed back down before the close.'],
          ['Lower wick ialah jarak dari bahagian bawah body ke low. Wick bawah yang panjang bermaksud harga pernah jatuh, tetapi pembeli menolaknya naik semula.', 'The lower wick is the distance from the bottom of the body to the low. A long lower wick means price fell, but buyers pushed it back up.'],
          ['Ingat: satu candle hanya satu bukti. Maknanya bergantung pada lokasi dan trend.', 'Remember: one candle is only one piece of evidence. Its meaning depends on location and trend.']]),
        cols: ['Part', 'Definition', 'What it reveals'], colw: ['18%', '36%', '46%'], colColor: ['#e8b44c', null, null],
        rows: [['Body', '|Close − Open|', 'Who controlled the week, and how strongly'], ['Upper wick', 'High − top of body', 'Rejection of higher prices (supply)'], ['Lower wick', 'Bottom of body − Low', 'Rejection of lower prices (demand)'], ['Close location', 'Where the close sits in the range', 'Close near the high = buyers in control at the end']],
        rowK: [1, 2, 3, [3, 3]], note: { t: 'One candle = one piece of evidence. Context (trend + location) decides its meaning.', k: 4, y: 560 }
      }),
      E.multi({
        label: 'DAILY TO WEEKLY', kicker: 'HOW A WEEKLY CANDLE IS BUILT', title: 'Five daily candles → one weekly candle', h: 470,
        cues: Q([['Bagaimana candle mingguan dibina? Lihat lima candle harian fiksyen ini, Isnin hingga Jumaat.', 'How is a weekly candle built? Look at these five fictional daily candles, Monday to Friday.'],
          [`Open mingguan ialah open hari Isnin, ${E.RM(wk[0])}. Close mingguan ialah close hari Jumaat, ${E.RM(wk[3])}.`, `The weekly open is Monday\'s open, ${E.RM(wk[0])}. The weekly close is Friday\'s close, ${E.RM(wk[3])}.`],
          [`High mingguan ialah high tertinggi dalam lima hari, ${E.RM(wk[1])}. Low mingguan ialah low terendah, ${E.RM(wk[2])}.`, `The weekly high is the highest high of the five days, ${E.RM(wk[1])}. The weekly low is the lowest low, ${E.RM(wk[2])}.`],
          ['Candle mingguan menapis bunyi harian. Sebab itu trader menggunakannya untuk melihat trend utama dan paras penting.', 'The weekly candle filters out daily noise. That is why traders use it to see the major trend and important levels.']]),
        panels: [{ cand: dW, title: 'DAILY · MON–FRI', k: 0, d: .5, rate: .5, slots: 7, ann: (ch, S, C, A) => { ch.marker({ i: 0, p: dW[0][0], c: C.text, t: 'OPEN', pos: 'below', at: A(1, .3), fs: 16 }); ch.marker({ i: 4, p: dW[4][3], c: C.amber, t: 'CLOSE', pos: 'below', at: A(1, 2.5), fs: 16 }); ch.marker({ i: 4, p: wk[1], c: C.bull, t: 'HIGH', at: A(2, .3), fs: 16 }); ch.marker({ i: 0, p: wk[2], c: C.bear, at: A(2, 2.5), fs: 16 }); } },
          { cand: [wk], title: 'WEEKLY · ONE CANDLE', k: 2, d: 3.5, rate: .5, slots: 3, extra: [1.48, 1.63], tag: 'O 1.50 · H 1.62 · L 1.49 · C 1.58', tagc: C.bull, tk: 2, td: 4 }]
      }),
      L.bullets({
        label: 'THE 52-WEEK HIGH', kicker: 'THE 52-WEEK HIGH', title: 'Why traders watch the annual high',
        cues: Q([['Paras tertinggi 52 minggu ialah harga tertinggi yang didagangkan dalam tempoh 52 minggu terakhir, kira-kira satu tahun.', 'The 52-week high is the highest price traded over the last 52 weeks, roughly one year.'],
          ['Kenapa ia penting? Pertama, ia sering bertindak sebagai rintangan. Ramai pelabur menggunakannya sebagai titik rujukan psikologi.', 'Why does it matter? First, it often acts as resistance. Many investors use it as a psychological reference point.'],
          ['Kedua, saham yang menghampiri paras tertinggi biasanya menunjukkan momentum dan relative strength berbanding pasaran.', 'Second, stocks approaching their highs usually show momentum and relative strength against the market.'],
          ['Ketiga, di atas paras tertinggi, tiada pemegang saham yang membeli dalam setahun terakhir sedang rugi. Kurang bekalan daripada mereka yang mahu keluar pada harga pulang modal. Ini dipanggil price discovery.', 'Third, above the high, nobody who bought in the past year is sitting on a loss. There is less supply from holders waiting to exit at breakeven. This is called price discovery.'],
          ['Tetapi breakout di paras tertinggi boleh gagal. Kita lihat contoh false breakout sebentar lagi.', 'But a breakout at the high can fail. We will look at a false breakout example shortly.']]),
        items: [{ t: 'Highest traded price over 52 weeks (≈ 1 year)', c: C.amber, k: 0 }, { t: 'A widely watched reference point → often resistance', c: C.bear, k: 1 }, { t: 'Near the high = momentum & relative strength', c: C.elec, k: 2 }, { t: 'Above it: price discovery, no losing holders from the past year', c: C.bull, k: 3 }, { t: 'Breakouts can fail — false breakouts happen', x: 1, c: C.bear, k: 4 }]
      }),
      E.chart({
        label: '52-WEEK HIGH · DISTANCE', kicker: 'DISTANCE TO THE 52-WEEK HIGH', title: `How close is price to the high?`, cand: yK, vol: yV, volH: 100,
        ptitle: 'STOCK STU · WEEKLY · FICTIONAL ILLUSTRATION', rev: [[51, 0, .2, .04]],
        side: { kicker: 'CALCULATION', title: 'Distance (%)', calc: [{ t: '(High − Price) ÷ High × 100', k: 1 }, { t: `= (${E.f2(H52)} − ${E.f2(CUR)}) ÷ ${E.f2(H52)} × 100`, k: 2 }, { t: `= ${E.f2(H52 - CUR)} ÷ ${E.f2(H52)} × 100`, k: 2, d: 2 }, { t: `= <span class="em">${DIST.toFixed(2)}%</span>`, k: 2, d: 4 }], fs: 20, cy: 170, lh: 48,
          note: { t: 'Within ~5% = "near the high". The threshold is a strategy choice, not a rule.', k: 3, y: 150 } },
        cues: Q([[`Contoh fiksyen: paras tertinggi 52 minggu ialah ${E.RM(H52)}, dan harga semasa ialah ${E.RM(CUR)}.`, `A fictional example: the 52-week high is ${E.RM(H52)}, and the current price is ${E.RM(CUR)}.`],
          ['Formula jarak: paras tertinggi tolak harga semasa, dibahagi paras tertinggi, darab 100.', 'The distance formula: the high minus the current price, divided by the high, times 100.'],
          [`1.85 tolak 1.80 ialah 0.05. 0.05 dibahagi 1.85, darab 100, sama dengan ${DIST.toFixed(2)} peratus.`, `1.85 minus 1.80 is 0.05. 0.05 divided by 1.85, times 100, equals ${DIST.toFixed(2)} percent.`],
          [`Harga hanya ${DIST.toFixed(2)} peratus di bawah paras tertinggi, jadi saham ini dekat dengan rintangan utama. Ini calon untuk dipantau, bukan isyarat beli.`, `Price is only ${DIST.toFixed(2)} percent below the high, so this stock is close to major resistance. It is a candidate to monitor, not a buy signal.`]]),
        ann: (ch, S, C, A) => { ch.hline({ p: H52, c: C.amber, label: `52-WEEK HIGH ${E.f2(H52)}`, at: A(0, .5), from: 8 }); ch.marker({ i: 8, p: H52, c: C.amber, at: A(0, .3) }); ch.measure({ i: 51, p1: CUR, p2: H52, c: C.amber, t: `${DIST.toFixed(2)}%`, at: A(2, 3.5), dx: 24, tx: 14, anchor: 'start' }); }
      }),
      E.multi({
        label: 'AT THE HIGH · PART 1', kicker: 'WEEKLY CANDLES AT THE 52-WEEK HIGH', title: 'Same level, different messages (1/2)', h: 470,
        cues: Q([['Sekarang kita lihat bagaimana candle mingguan di paras tertinggi 52 minggu memberi mesej yang berbeza. Semua contoh fiksyen.', 'Now let us see how weekly candles at the 52-week high send different messages. All examples are fictional.'],
          ['Satu: candle bullish yang kuat, body besar, menembusi paras tertinggi dan ditutup berhampiran high minggu itu. Pembeli menguasai sehingga akhir minggu.', 'One: a strong bullish candle, with a large body, breaking above the high and closing near the top of the week. Buyers stayed in control until the end of the week.'],
          ['Dua: wick atas yang panjang. Harga menembusi paras tertinggi, tetapi ditolak turun dan ditutup hampir di paras asal. Ada bekalan yang kuat di atas.', 'Two: a long upper wick. Price traded above the high, but was pushed down and closed near where it started. There is strong supply above.'],
          ['Tiga: body kecil di bawah rintangan. Ini menunjukkan keraguan: pembeli dan penjual seimbang. Kita perlu tunggu minggu seterusnya.', 'Three: a small body below resistance. This shows indecision: buyers and sellers are balanced. We need to wait for the next week.']]),
        panels: [{ ...S1, title: 'STRONG BULLISH CANDLE', k: 1, tag: 'CONVICTION', tagc: C.bull, ann: (ch, S, C, A) => { resLine(ch, C, A, 1, 0); ch.candleHL({ i1: 12, i2: 12, p1: 1.78, p2: 1.95, c: C.bull, at: A(1, 1.5) }); } },
          { ...S2, title: 'LONG UPPER WICK', k: 2, tag: 'REJECTION · SUPPLY ABOVE', tagc: C.bear, ann: (ch, S, C, A) => { resLine(ch, C, A, 2, 0); ch.candleHL({ i1: 12, i2: 12, p1: 1.77, p2: 1.93, c: C.bear, at: A(2, 1.5) }); } },
          { ...S3, title: 'SMALL BODY AT RESISTANCE', k: 3, tag: 'INDECISION · WAIT', tagc: C.amber, ann: (ch, S, C, A) => { resLine(ch, C, A, 3, 0); ch.candleHL({ i1: 12, i2: 12, p1: 1.78, p2: 1.86, c: C.amber, at: A(3, 1.5) }); } }]
      }),
      E.multi({
        label: 'AT THE HIGH · PART 2', kicker: 'WEEKLY CANDLES AT THE 52-WEEK HIGH', title: 'Same level, different messages (2/2)', h: 470,
        cues: Q([['Tiga lagi situasi, kali ini dengan fokus pada penutupan dan volume.', 'Three more situations, this time focusing on the close and on volume.'],
          ['Empat: penutupan berhampiran high mingguan. Jika harga ditutup di bahagian atas julat minggu itu, pembeli tidak melepaskan kawalan.', 'Four: a close near the weekly high. If price closes in the top part of the week\'s range, buyers did not give up control.'],
          ['Lima: breakout dengan volume yang meningkat jelas berbanding minggu-minggu sebelumnya. Ini menunjukkan penyertaan yang luas dalam pergerakan itu.', 'Five: a breakout with volume clearly higher than the previous weeks. This shows broad participation in the move.'],
          ['Enam: breakout dengan volume yang lemah, lebih rendah daripada purata. Harga naik, tetapi tidak ramai yang menyertai. Breakout jenis ini lebih mudah gagal.', 'Six: a breakout on weak volume, below average. Price rose, but few participated. This kind of breakout is more prone to fail.'],
          ['Ini kecenderungan, bukan peraturan. Breakout dengan volume tinggi juga boleh gagal, dan breakout dengan volume rendah kadang-kadang berjaya.', 'These are tendencies, not rules. High-volume breakouts can also fail, and low-volume breakouts sometimes succeed.']]),
        panels: [{ ...S4, title: 'CLOSE NEAR WEEKLY HIGH', k: 1, tag: 'BUYERS IN CONTROL', tagc: C.bull, ann: (ch, S, C, A) => { resLine(ch, C, A, 1, 0); ch.marker({ i: 12, p: 1.94, c: C.bull, at: A(1, 1.5) }); } },
          { ...S5, title: 'BREAKOUT · RISING VOLUME', k: 2, tag: 'BROAD PARTICIPATION', tagc: C.elec, ann: (ch, S, C, A) => { resLine(ch, C, A, 2, 0); } },
          { ...S6, title: 'BREAKOUT · WEAK VOLUME', k: 3, tag: 'LOW PARTICIPATION · CAUTION', tagc: C.amber, ann: (ch, S, C, A) => { resLine(ch, C, A, 3, 0); } }]
      }),
      E.chart({
        label: 'FALSE BREAKOUT', kicker: 'FALSE BREAKOUT', title: 'When the breakout fails', cand: fK, vol: fV, volH: 100, slots: fK.length + 3, extra: [1.95],
        ptitle: 'STOCK VWX · WEEKLY · FICTIONAL ILLUSTRATION', rev: [[11, 0, .2, .05], [13, 1, 0, .8], [15, 2, 0, .8]],
        side: { kicker: 'FAILED BREAKOUT', title: 'Signs and response', items: [{ t: 'Break above the high', c: C.bull, k: 1 }, { t: 'Close back below the level', c: C.bear, k: 2 }, { t: 'Heavy volume on the reversal', c: C.bear, k: 2, d: 2 }, { t: 'Plan: exit at the stop — no hoping', c: C.amber, k: 3 }] },
        cues: Q([['Ini contoh fiksyen false breakout pada carta mingguan.', 'This is a fictional example of a false breakout on a weekly chart.'],
          ['Harga menembusi paras tertinggi 52 minggu, dan minggu berikutnya ditutup lebih tinggi lagi. Nampak seperti breakout yang berjaya.', 'Price breaks above the 52-week high, and the following week closes even higher. It looks like a successful breakout.'],
          ['Tetapi minggu seterusnya, harga jatuh dengan kuat dan ditutup semula di bawah paras tertinggi, dengan volume yang tinggi. Pembeli breakout kini terperangkap.', 'But the next week, price falls hard and closes back below the high, on heavy volume. The breakout buyers are now trapped.'],
          ['Inilah sebabnya setiap dagangan breakout mesti ada stop-loss yang ditentukan lebih awal. Kita tidak tahu breakout mana yang akan gagal.', 'This is why every breakout trade must have a stop-loss defined in advance. We do not know which breakouts will fail.']]),
        ann: (ch, S, C, A) => { ch.hline({ p: R, c: C.amber, label: '52W HIGH 1.85', at: A(0, .5), side: 'left', from: 0 }); ch.label({ i: 13, p: 1.95, t: 'BREAKOUT?', c: C.bull, at: A(1, 2) }); ch.label({ i: 14, p: 1.72, t: 'CLOSE BACK BELOW', c: C.bear, at: A(2, 1.5) }); }
      }),
      L.statement({
        label: 'CONTEXT OVER APPEARANCE', kicker: 'PROFESSIONAL PRINCIPLE', text: 'Context first.<br><span style="color:#e8b44c">Candle second.</span>', fs: 64,
        cues: Q([['Prinsip penting: tafsiran candle mesti mengambil kira konteks, bukan rupa candle semata-mata.', 'An important principle: candle interpretation must consider context, not appearance alone.'],
          ['Wick atas yang panjang dalam uptrend kuat, jauh daripada rintangan, mungkin hanya pengambilan untung biasa.', 'A long upper wick in a strong uptrend, far from resistance, may just be routine profit-taking.'],
          ['Wick atas yang sama di paras tertinggi 52 minggu, dengan volume tinggi, mempunyai maksud yang jauh lebih penting.', 'The same upper wick at the 52-week high, on heavy volume, means something far more important.']]),
        subs: [{ t: 'Ask: Where is it? (location) · What came before? (trend) · How much volume? (participation)', k: 1, d: 1 }]
      }),
      L.cards({
        label: 'ACADEMIC RESEARCH', kicker: 'RESEARCH · GEORGE & HWANG (2004)', title: 'The 52-Week High and Momentum Investing', cols: 3, h: 330, tfs: 24, bfs: 20,
        cues: Q([['Paras tertinggi 52 minggu juga dikaji secara akademik. Satu kajian terkenal ialah The 52-Week High and Momentum Investing, oleh Thomas J. George dan Chuan-Yang Hwang.', 'The 52-week high has also been studied academically. A well-known study is The 52-Week High and Momentum Investing, by Thomas J. George and Chuan-Yang Hwang.'],
          ['Ia diterbitkan dalam The Journal of Finance, jilid 59, isu 5, tahun 2004, halaman 2145 hingga 2176.', 'It was published in The Journal of Finance, volume 59, issue 5, in 2004, pages 2145 to 2176.'],
          ['Penemuan utamanya: kedekatan harga saham dengan paras tertinggi 52 minggunya mempunyai kuasa penjelasan yang bermakna terhadap keuntungan strategi momentum.', 'Its central finding: how close a stock\'s price is to its 52-week high has meaningful explanatory power for the profits of momentum strategies.'],
          ['Penulis mencadangkan penjelasan tingkah laku: pelabur menggunakan paras tertinggi 52 minggu sebagai titik rujukan, dan bertindak balas secara perlahan terhadap maklumat baik apabila harga hampir dengan paras itu.', 'The authors propose a behavioural explanation: investors use the 52-week high as a reference point, and react slowly to good news when price is near that level.'],
          ['Kajian ini berdasarkan data pasaran saham Amerika Syarikat dan purata portfolio. Ia bukan bukti bahawa setiap saham yang menghampiri paras tertinggi akan naik.', 'This study is based on US stock market data and portfolio averages. It is not proof that every stock approaching its high will rise.']]),
        cards: [{ n: 'CITATION', t: 'George & Hwang (2004)', b: 'The Journal of Finance, 59(5), 2145–2176 · doi:10.1111/j.1540-6261.2004.00695.x', c: C.blue, k: 0, d: 1 }, { n: 'CENTRAL FINDING', t: 'Nearness to the 52-week high helps explain momentum profits', b: 'Proximity to the annual high has meaningful explanatory power in momentum investing.', c: C.green, k: 2 }, { n: 'PROPOSED EXPLANATION', t: 'Anchoring to a reference point', b: 'Investors anchor on the 52-week high and under-react to good news near it.', c: C.amber, k: 3 }],
        note: { t: '⚠ Portfolio-level evidence from US data — <b style="color:#fff">not</b> a guarantee for any single stock, market or period.', k: 4, d: 1 }
      }),
      L.bullets({
        label: 'PROFESSIONAL INSIGHT', kicker: 'PROFESSIONAL INSIGHT', title: 'Using the 52-week high responsibly', check: true,
        cues: Q([['Bagaimana trader profesional menggunakan maklumat ini?', 'How do professional traders use this information?'],
          ['Paras tertinggi 52 minggu ialah alat untuk memilih calon, bukan isyarat masuk. Pengesahan masih diperlukan.', 'The 52-week high is a tool for selecting candidates, not an entry signal. Confirmation is still required.'],
          ['Gunakan carta mingguan untuk menilai kualiti breakout: body, penutupan dan volume.', 'Use the weekly chart to judge breakout quality: the body, the close and the volume.'],
          ['Tentukan stop-loss dan invalidation sebelum masuk, kerana false breakout adalah sebahagian biasa daripada pasaran.', 'Define the stop-loss and invalidation before entering, because false breakouts are a normal part of the market.'],
          ['Bezakan pemerhatian sejarah, seperti hasil kajian, daripada jangkaan masa depan bagi satu saham.', 'Separate historical observations, such as research results, from future expectations for any single stock.']]),
        items: [{ t: 'Candidate selector — not an entry signal', k: 1 }, { t: 'Judge quality on the weekly: body · close · volume', k: 2 }, { t: 'Stop & invalidation defined before entry', k: 3 }, { t: 'History ≠ promise for one stock', k: 4 }]
      }),
      L.summary({
        title: 'Weekly candles & the 52-week high', size: 27,
        points: [{ t: 'Weekly OHLC: Monday open · Friday close · week high & low', s: { t: 'Candle mingguan: open Isnin, close Jumaat, serta high dan low minggu itu.', en: 'The weekly candle: Monday\'s open, Friday\'s close, and the week\'s high and low.' } },
          { t: 'Body = control · wicks = rejection · close location = who finished stronger', s: { t: 'Body menunjukkan kawalan, wick menunjukkan penolakan, dan lokasi penutupan menunjukkan siapa yang lebih kuat di akhir minggu.', en: 'The body shows control, wicks show rejection, and the close location shows who finished stronger.' } },
          { t: 'Distance = (high − price) ÷ high × 100', s: { t: 'Jarak ialah tinggi tolak harga, dibahagi tinggi, darab 100.', en: 'Distance is the high minus price, divided by the high, times 100.' } },
          { t: 'Breakouts can fail — volume & close quality matter', s: { t: 'Breakout boleh gagal. Volume dan kualiti penutupan penting.', en: 'Breakouts can fail. Volume and the quality of the close matter.' } },
          { t: 'George & Hwang (2004): evidence, not a guarantee', s: { t: 'Kajian George dan Hwang ialah bukti statistik, bukan jaminan.', en: 'The George and Hwang study is statistical evidence, not a guarantee.' } }]
      }),
      L.kc({
        qs: [{ q: '52-week high RM3.20 · price RM3.04. Distance?', a: '(3.20 − 3.04) ÷ 3.20 × 100 = 5.00%.', qs: { t: 'Soalan satu. Paras tertinggi 52 minggu RM3.20, harga RM3.04. Berapakah jaraknya?', en: 'Question one. The 52-week high is RM3.20, and price is RM3.04. What is the distance?' }, as: { t: 'Jawapan: 3.20 tolak 3.04, iaitu 0.16, dibahagi 3.20, darab 100, sama dengan 5 peratus.', en: 'Answer: 3.20 minus 3.04, which is 0.16, divided by 3.20, times 100, equals 5 percent.' } },
          { q: 'Weekly candle breaks the high but closes at the low with a long upper wick. Meaning?', a: 'Rejection — supply above the high. Not a confirmed breakout.', qs: { t: 'Soalan dua. Candle mingguan menembusi paras tertinggi tetapi ditutup di bawah dengan wick atas yang panjang. Apa maksudnya?', en: 'Question two. A weekly candle breaks the high but closes low with a long upper wick. What does it mean?' }, as: { t: 'Ia penolakan, ada bekalan di atas paras tertinggi. Ini bukan breakout yang disahkan.', en: 'It is rejection, with supply above the high. This is not a confirmed breakout.' } },
          { q: 'Does George & Hwang prove a stock near its high will rise?', a: 'No. It is portfolio-level statistical evidence from historical data.', qs: { t: 'Soalan tiga. Adakah kajian George dan Hwang membuktikan saham yang dekat dengan paras tertinggi akan naik?', en: 'Question three. Does the George and Hwang study prove that a stock near its high will rise?' }, as: { t: 'Tidak. Ia bukti statistik pada peringkat portfolio, daripada data sejarah.', en: 'No. It is portfolio-level statistical evidence, from historical data.' } }]
      }),
      E.map({ cur: '4.3A', next: '4.3B', say: ['Seterusnya, dalam Video 4.3B, kita kaji saham yang berehat di sokongan dan cara mengenal pasti pullback yang sihat.', 'Next, in Video 4.3B, we study stocks resting at support and how to identify a healthy pullback.'] }),
      L.refs({ items: [E.REF.gh, E.REF.oneil, E.REF.weinstein, E.REF.minervini, E.REF.elder] }),
      E.disclaimer({}),
      E.closing({ next: 'Next: Video 4.3B — Resting at Support & Pullback Analysis' })
    ]
  });
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
