/* CMI Equity Series · Module 4 — VIDEO 4.3B: Resting at Support & Pullback Analysis (brief §7 E–H) */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('../_lib.js');
  const E = typeof window !== 'undefined' ? window.E : require('../_eq.js');
  const Q = E.Q, C = { bull: '#26a69a', bear: '#ef5350', amber: '#e8b44c', blue: '#5b8def', liq: '#22d3ee', poi: '#8b7cf6', green: '#34d399', elec: '#2f80ff', text: '#f1f5fb', dim: '#5f6e86' };
  const fix = k => k.map(c => [c[0], Math.max(...c), Math.min(...c), c[3]].map(E.r2));

  /* ---- healthy pullback (fictional): trend to 2.00, old resistance ~1.56 becomes support ---- */
  const tK = E.ohlc(E.path([[0, 1.20], [10, 1.55], [16, 1.44], [20, 1.555], [32, 2.00]], 201, .008), { seed: 202 });
  const pbK = [[2.00, 2.00, 1.93, 1.94], [1.94, 1.96, 1.86, 1.87], [1.87, 1.89, 1.79, 1.80], [1.80, 1.82, 1.73, 1.74], [1.74, 1.76, 1.68, 1.69], [1.69, 1.70, 1.64, 1.65], [1.65, 1.66, 1.61, 1.62], [1.62, 1.63, 1.56, 1.62], [1.62, 1.65, 1.60, 1.64], [1.64, 1.72, 1.63, 1.71]];
  const HK = fix(tK.slice(0, 33).map(c => c.map(x => Math.min(x, 2.00)))).concat(pbK); const n0 = 33, HAM = n0 + 7, CONF = n0 + 9, last = HK.length - 1;
  HK[n0][0] = HK[n0 - 1][3];
  const HV = E.vols(33, 600000, 203, { 20: 1.7, 21: 1.9, 22: 1.6 }, .25).concat([520000, 470000, 430000, 380000, 340000, 300000, 260000, 330000, 410000, 980000]);
  const sZ = [1.55, 1.60], minorHi = HK[n0 + 5][1], swingHi = E.hi(HK, 0, n0), swingLo = 1.20;
  const fib50 = E.r2(swingLo + (swingHi - swingLo) * .5);
  E.chk(HK[CONF][3] > minorHi && HK[HAM][2] >= sZ[0] && HK[HAM][2] <= sZ[1] && fib50 === 1.60, 'pullback geometry');
  const S2 = { entry: HK[CONF][3], sl: 1.54, tp: 2.00 }; S2.risk = E.r2(S2.entry - S2.sl); S2.rew = E.r2(S2.tp - S2.entry); S2.rr = (S2.rew / S2.risk).toFixed(2);

  /* continuation vs breakdown (fictional) */
  const contK = fix(HK.slice(20).concat(fix(E.ohlc(E.path([[0, 1.71], [6, 1.90], [8, 1.86], [12, 2.06]], 211, .008), { seed: 212, open: 1.71 }).slice(1))));
  const brkK = fix(HK.slice(20, n0 + 7).concat([[1.62, 1.63, 1.57, 1.58], [1.58, 1.59, 1.50, 1.51], [1.51, 1.53, 1.44, 1.45], [1.45, 1.49, 1.43, 1.48], [1.48, 1.50, 1.40, 1.41], [1.41, 1.43, 1.36, 1.37]]));
  const brkV = E.vols(brkK.length, 500000, 213, { 20: 1.3, 21: 2.4, 22: 2.1, 24: 1.8 }, .2);

  /* ---- setup 1: 52-week high breakout ---- */
  const b1 = fix(E.ohlc(E.path([[0, 1.30], [10, 1.85], [16, 1.62], [24, 1.83], [29, 1.66], [36, 1.80]], 221, .01), { seed: 222 }).map(c => c.map(x => Math.min(x, 1.85))));
  b1.push([1.80, 1.93, 1.79, 1.92]); const B1 = { lvl: 1.85, entry: 1.92, sl: 1.83 }; B1.risk = E.r2(B1.entry - B1.sl); B1.base = E.r2(1.85 - E.lo(b1, 16, 36)); B1.mm = E.r2(1.85 + B1.base); B1.rr = ((B1.mm - B1.entry) / B1.risk).toFixed(2);
  const b1V = E.vols(b1.length, 700000, 223, { 36: 2.6 }, .25);
  E.chk(E.hi(b1, 0, 35) === 1.85, 'setup1 high');
  /* ---- setup 3: consolidation before breakout (flag) ---- */
  const c3 = fix(E.ohlc(E.path([[0, 1.05], [14, 1.45], [16, 1.42], [19, 1.46], [22, 1.41], [25, 1.455], [28, 1.43]], 231, .006), { seed: 232 }));
  const rH = E.hi(c3, 14, 28), rL = E.lo(c3, 14, 28); c3.push([1.43, rH + .04, 1.43, rH + .03].map(E.r2));
  const C3 = { entry: c3[c3.length - 1][3], sl: E.r2(rL - .01) }; C3.risk = E.r2(C3.entry - C3.sl); C3.tp = E.r2(C3.entry + 2 * C3.risk);
  const c3V = E.vols(c3.length, 600000, 233, { 15: .7, 16: .6, 17: .55, 18: .55, 19: .5, 20: .5, 21: .45, 22: .5, 23: .45, 24: .4, 25: .45, 26: .4, 27: .4, 28: .4, 29: 2.2 }, .2);

  /* ---- multi-timeframe: weekly / daily (pullback above) / 1H confirmation ---- */
  const mwK = E.ohlc(E.path([[0, 0.90], [14, 1.30], [18, 1.20], [30, 1.82], [34, 1.68], [40, 2.00], [44, 1.64]], 241, .015), { seed: 242, wick: .015 });
  const m1K = fix([[1.60, 1.61, 1.57, 1.58], [1.58, 1.59, 1.56, 1.57], [1.57, 1.585, 1.56, 1.575], [1.575, 1.60, 1.57, 1.595], [1.595, 1.60, 1.58, 1.585], [1.585, 1.62, 1.58, 1.615], [1.615, 1.635, 1.605, 1.63], [1.63, 1.64, 1.615, 1.62], [1.62, 1.66, 1.62, 1.655], [1.655, 1.68, 1.645, 1.675], [1.675, 1.70, 1.665, 1.695], [1.695, 1.715, 1.685, 1.71]].map(c => c.map(x => Math.round(x * 1000) / 1000)));

  const setupSide = (kicker, title, items) => ({ kicker, title, items, size: 20 });
  const EPISODE = E.ep({
    id: 'm4_43b', video: 'VIDEO 4.3B', title: 'Resting at Support & Pullback Analysis',
    scenes: [
      L.title({
        kicker: 'VIDEO 4.3B · MODULE 4 · PRO STYLE & STRATEGY', title: 'Resting at Support<br>& Pullback Analysis', sub: 'Support zones · healthy pullbacks · three setups', subY: 360,
        cues: Q([['Selamat datang ke Video 4.3B. Dalam Video 4.3A, kita fokus pada saham di paras tertinggi. Sekarang kita lihat sisi yang lain: saham yang berehat di sokongan.', 'Welcome to Video 4.3B. In Video 4.3A, we focused on stocks at their highs. Now we look at the other side: stocks resting at support.'],
          ['Kita belajar apa itu sokongan, kenapa harga bertindak balas di situ, dan kenapa sokongan ialah zon, bukan garisan tepat.', 'We learn what support is, why price reacts there, and why support is a zone, not an exact line.'],
          ['Kemudian kita bezakan pullback yang sihat daripada permulaan pembalikan trend.', 'Then we separate a healthy pullback from the start of a trend reversal.'],
          ['Akhirnya, kita bina tiga setup profesional dan satu analisis pelbagai timeframe yang lengkap.', 'Finally, we build three professional setups and one complete multi-timeframe analysis.']]),
        obj: [{ t: 'Support: supply, demand & zones', k: 1 }, { t: 'Healthy pullback vs reversal', k: 2 }, { t: 'Setup 1 · 52-week high breakout', k: 3 }, { t: 'Setup 2 · pullback at support', k: 3, d: 1 }, { t: 'Setup 3 · consolidation before breakout', k: 3, d: 2 }]
      }),
      L.bullets({
        label: 'WHAT IS SUPPORT', kicker: 'SUPPORT', title: 'Where demand has absorbed supply before',
        cues: Q([['Sokongan ialah kawasan harga di mana penurunan sebelum ini terhenti, kerana permintaan cukup kuat untuk menyerap bekalan.', 'Support is a price area where previous declines stopped, because demand was strong enough to absorb supply.'],
          ['Dalam bahasa mudah: pada paras itu, pembeli lebih bersedia membeli daripada penjual bersedia menjual pada harga lebih rendah.', 'In simple terms: at that level, buyers were more willing to buy than sellers were willing to sell any lower.'],
          ['Kenapa harga boleh bertindak balas di sokongan? Pembeli yang terlepas peluang sebelum ini mungkin menunggu di situ, dan pemegang saham sedia ada mungkin menambah.', 'Why might price react at support? Buyers who missed out earlier may be waiting there, and existing holders may add to their positions.'],
          ['Satu bentuk yang biasa ialah role reversal: rintangan lama yang telah ditembusi kemudian bertindak sebagai sokongan.', 'One common form is role reversal: old resistance that has been broken later acts as support.'],
          ['Tetapi sokongan bukan dinding. Jika bekalan lebih kuat daripada permintaan, sokongan akan pecah.', 'But support is not a wall. If supply is stronger than demand, support will break.']]),
        items: [{ t: 'Demand ≥ supply → declines stopped here before', c: C.bull, k: 0 }, { t: 'Buyers waiting · holders adding', c: C.bull, k: 2 }, { t: 'Role reversal: old resistance → new support', c: C.amber, k: 3 }, { t: 'Support can break — it is not a wall', x: 1, c: C.bear, k: 4 }],
        schem: { pts: [[0, .2], [.18, .62], [.28, .45], [.42, .63], [.6, .95], [.78, .62], [.88, .7], [1, .9]], color: C.bull, title: 'ROLE REVERSAL · SCHEMATIC', k: 3, lines: [{ y: .62, x1: 0, x2: 1, c: C.amber, label: 'RESISTANCE → SUPPORT', k: 3, d: .5 }] }
      }),
      E.chart({
        label: 'ZONES, NOT LINES', kicker: 'SUPPORT ZONES', title: 'Support is a zone, not an exact price', cand: HK.slice(0, HAM + 1), vol: HV.slice(0, HAM + 1), volH: 90, slots: HAM + 6,
        ptitle: 'STOCK GHI · DAILY · FICTIONAL ILLUSTRATION', rev: [[HAM, 0, .1, .04]],
        side: { kicker: 'WHY A ZONE', title: 'Orders are spread across prices', items: [{ t: 'Old resistance ≈ RM1.55–1.57', c: C.amber, k: 1 }, { t: 'Wicks probe through the exact line', c: C.bear, k: 2 }, { t: `Zone ${E.RM(sZ[0])}–${E.RM(sZ[1])} holds`, c: C.bull, k: 3 }, { t: `50% retracement ≈ ${E.RM(fib50)}`, c: C.poi, k: 4 }] },
        cues: Q([['Satu kesilapan biasa ialah melukis sokongan sebagai satu garisan harga yang tepat.', 'A common mistake is drawing support as one exact price line.'],
          ['Dalam contoh fiksyen ini, rintangan lama sekitar RM1.55 hingga RM1.57 telah ditembusi, dan kini menjadi kawasan sokongan.', 'In this fictional example, old resistance around RM1.55 to RM1.57 was broken, and is now a support area.'],
          ['Jika anda melukis satu garisan tepat, wick candle selalu menembusinya sedikit, dan anda mungkin tersalah anggap sokongan telah pecah.', 'If you draw one exact line, candle wicks often poke through it slightly, and you might wrongly decide support has broken.'],
          [`Lebih realistik untuk menggunakan zon, contohnya ${E.RM(sZ[0])} hingga ${E.RM(sZ[1])}. Pesanan beli dan jual tersebar pada beberapa harga, bukan pada satu sen sahaja.`, `It is more realistic to use a zone, for example ${E.RM(sZ[0])} to ${E.RM(sZ[1])}. Buy and sell orders are spread across several prices, not a single sen.`],
          [`Zon ini juga hampir dengan retracement 50 peratus bagi kenaikan dari RM1.20 ke RM2.00, iaitu ${E.RM(fib50)}. Pertembungan beberapa sebab menjadikan zon lebih bermakna, tetapi bukan jaminan.`, `This zone is also near the 50 percent retracement of the rise from RM1.20 to RM2.00, which is ${E.RM(fib50)}. Several reasons overlapping make a zone more meaningful, but not guaranteed.`]]),
        ann: (ch, S, C, A) => {
          ch.hline({ p: 1.57, c: C.dim, label: 'EXACT LINE 1.57?', at: A(2, 0), until: A(3, 0), side: 'left', from: 0 });
          ch.zone({ p1: sZ[0], p2: sZ[1], from: 8, to: 'end', c: C.bull, label: `SUPPORT ZONE ${E.f2(sZ[0])}–${E.f2(sZ[1])}`, lpos: 'below', at: A(3, .3) });
          ch.hline({ p: fib50, c: C.poi, label: `50% · ${E.f2(fib50)}`, at: A(4, 1), from: 20, w: 1.3 });
          ch.marker({ i: 10, p: E.hi(HK, 8, 12), c: C.amber, t: 'OLD RESISTANCE', at: A(1, .5), fs: 16 });
        }
      }),
      E.multi({
        label: 'CONTINUATION OR BREAKDOWN', kicker: 'TWO POSSIBLE OUTCOMES', title: 'At support, both outcomes are possible', h: 470,
        cues: Q([['Apabila harga berehat di sokongan, terdapat dua kemungkinan utama.', 'When price rests at support, there are two main possibilities.'],
          ['Kemungkinan pertama: permintaan kembali, harga melantun dari zon, dan uptrend bersambung. Ini continuation.', 'The first possibility: demand returns, price bounces from the zone, and the uptrend continues. This is continuation.'],
          ['Kemungkinan kedua: bekalan terus menguasai. Harga ditutup di bawah zon dengan volume yang meningkat, dan sokongan pecah. Ini breakdown.', 'The second possibility: supply stays in control. Price closes below the zone on rising volume, and support breaks. This is a breakdown.'],
          ['Kita tidak tahu hasilnya terlebih dahulu. Sebab itu kita tunggu pengesahan sebelum masuk, dan sentiasa ada pelan jika sokongan gagal.', 'We do not know the outcome in advance. That is why we wait for confirmation before entering, and always have a plan if support fails.']]),
        panels: [{ cand: contK, title: 'CONTINUATION · FICTIONAL', k: 1, tag: 'BOUNCE → TREND RESUMES', tagc: C.bull, ann: (ch, S, C, A) => ch.zone({ p1: sZ[0], p2: sZ[1], from: 0, to: 'end', c: C.bull, at: A(1, 0) }) },
          { cand: brkK, vol: brkV, title: 'BREAKDOWN · FICTIONAL', k: 2, tag: 'CLOSE BELOW ZONE · VOLUME ↑', tagc: C.bear, ann: (ch, S, C, A) => ch.zone({ p1: sZ[0], p2: sZ[1], from: 0, to: 'end', c: C.bear, at: A(2, 0) }) }]
      }),
      L.sop({
        label: 'HEALTHY PULLBACK · CHECKLIST', kicker: 'HEALTHY PULLBACK', title: 'Seven signs to look for', cols: 2, fs: 23, h: 84,
        cues: Q([['Bagaimana kita mengenal pasti pullback yang sihat? Berikut tujuh tanda yang kita cari.', 'How do we identify a healthy pullback? Here are seven signs we look for.'],
          ['Satu, trend utama masih bullish. Dua, harga menarik balik ke arah zon sokongan.', 'One, the major trend is still bullish. Two, price retraces towards a support zone.'],
          ['Tiga, tekanan jualan berkurang, sering kelihatan pada volume yang semakin kecil. Empat, body candle semakin kecil.', 'Three, selling pressure decreases, often seen as shrinking volume. Four, candle bodies get smaller.'],
          ['Lima, harga menunjukkan penolakan di zon, contohnya wick bawah yang panjang.', 'Five, price shows rejection at the zone, for example a long lower wick.'],
          ['Enam, ada pengesahan pembalikan bullish. Tujuh, harga menembusi rintangan kecil terdekat, iaitu high kecil semasa pullback.', 'Six, there is bullish reversal confirmation. Seven, price breaks the nearest minor resistance, the small high formed during the pullback.']]),
        steps: [{ t: 'Major trend remains bullish', k: 1 }, { t: 'Price retraces towards support', k: 1, d: 2 }, { t: 'Selling pressure decreases (volume ↓)', k: 2 }, { t: 'Candle bodies become smaller', k: 2, d: 3 }, { t: 'Rejection at the zone (lower wick)', k: 3 }, { t: 'Bullish reversal confirmation', k: 4 }, { t: 'Break of minor resistance', k: 4, d: 3, hl: true }]
      }),
      E.chart({
        label: 'HEALTHY PULLBACK · DEMONSTRATION', kicker: 'HEALTHY PULLBACK · STEP BY STEP', title: 'Reading the pullback candle by candle', cand: HK, vol: HV, volH: 100, slots: HK.length + 6,
        ptitle: 'STOCK GHI · DAILY · FICTIONAL ILLUSTRATION', rev: [[n0 - 1, 0, .1, .03], [HAM, 1, 0, .45], [last, 4, 0, .8]],
        side: { kicker: 'WHAT WE SEE', title: 'Evidence, not certainty', items: [{ t: `Trend: RM1.20 → ${E.RM(swingHi)}`, c: C.bull, k: 0, d: 1 }, { t: 'Volume shrinks on the pullback', c: C.elec, k: 2 }, { t: 'Bodies shrink into the zone', c: C.amber, k: 2, d: 2.5 }, { t: 'Lower-wick rejection in the zone', c: C.bull, k: 3 }, { t: `Close above minor high ${E.RM(minorHi)}`, c: C.green, k: 4, d: 1.5 }, { t: 'Volume ≠ confirmation on its own', c: C.bear, k: 5 }] },
        cues: Q([[`Mari kita baca satu pullback fiksyen. Trend utama naik dari RM1.20 ke ${E.RM(swingHi)}.`, `Let us read one fictional pullback. The major trend rises from RM1.20 to ${E.RM(swingHi)}.`],
          ['Kemudian harga menarik balik selama beberapa hari ke arah zon sokongan.', 'Then price pulls back for several days towards the support zone.'],
          ['Perhatikan volume semakin kecil semasa pullback, dan body candle juga semakin kecil apabila harga menghampiri zon. Penjual semakin kurang agresif.', 'Notice volume shrinks during the pullback, and candle bodies also shrink as price nears the zone. Sellers are becoming less aggressive.'],
          [`Candle ini menguji zon hingga ${E.RM(HK[HAM][2])}, tetapi ditutup semula di ${E.RM(HK[HAM][3])}, dengan wick bawah yang panjang. Ini penolakan harga rendah.`, `This candle tests the zone down to ${E.RM(HK[HAM][2])}, but closes back at ${E.RM(HK[HAM][3])}, with a long lower wick. This is rejection of lower prices.`],
          [`Dua hari kemudian, candle bullish ditutup pada ${E.RM(HK[CONF][3])}, di atas high kecil ${E.RM(minorHi)}, dengan volume yang meningkat. Inilah pengesahan yang kita tunggu.`, `Two days later, a bullish candle closes at ${E.RM(HK[CONF][3])}, above the minor high of ${E.RM(minorHi)}, on rising volume. This is the confirmation we were waiting for.`],
          ['Ingat, volume yang berkurang sahaja tidak mengesahkan pembalikan. Pengesahan datang daripada tindakan harga.', 'Remember, decreasing volume alone does not confirm a reversal. Confirmation comes from price action.']]),
        ann: (ch, S, C, A) => {
          ch.zone({ p1: sZ[0], p2: sZ[1], from: 8, to: 'end', c: C.bull, label: 'SUPPORT ZONE', lpos: 'below', at: A(1, .5) });
          ch.candleHL({ i1: n0, i2: HAM - 1, p1: 1.61, p2: 2.01, c: C.amber, t: 'BODIES SHRINK', at: A(2, 2.5) });
          ch.marker({ i: HAM, p: HK[HAM][2], c: C.bull, t: 'REJECTION', pos: 'below', at: A(3, 1), fs: 17 });
          ch.hline({ p: minorHi, from: n0 + 5, to: last + 2, c: C.amber, label: `MINOR HIGH ${E.f2(minorHi)}`, at: A(4, .3) });
          ch.marker({ i: CONF, p: HK[CONF][3], c: C.green, t: 'CONFIRMATION', at: A(4, 1.8), fs: 17 });
        }
      }),
      L.table({
        label: 'PULLBACK VS REVERSAL', kicker: 'CRITICAL DISTINCTION', title: 'Healthy pullback or the start of a reversal?', fs: 22,
        cues: Q([['Bagaimana membezakan pullback yang sihat daripada permulaan pembalikan trend?', 'How do we tell a healthy pullback from the start of a trend reversal?'],
          ['Dalam pullback yang sihat, struktur higher low dikekalkan, dan harga bertahan di zon sokongan.', 'In a healthy pullback, the higher-low structure is kept, and price holds the support zone.'],
          ['Dalam pembalikan, harga ditutup di bawah higher low terakhir dan zon sokongan, sering dengan candle bearish yang besar dan volume yang meningkat.', 'In a reversal, price closes below the last higher low and the support zone, often with large bearish candles and rising volume.'],
          ['Pantulan selepas itu biasanya lemah dan membentuk lower high. Pada ketika ini, idea pullback telah dibatalkan.', 'The bounce after that is usually weak and forms a lower high. At this point, the pullback idea is invalidated.']]),
        cols: ['Evidence', 'Healthy pullback', 'Possible reversal'], colw: ['24%', '38%', '38%'], colColor: ['#e8b44c', '#26a69a', '#ef5350'],
        rows: [['Structure', 'Higher low holds', 'Close below the last higher low'], ['Support zone', 'Holds on a closing basis', 'Closes below the zone'], ['Selling candles', 'Shrinking bodies', 'Large bearish bodies'], ['Volume on declines', 'Decreasing', 'Increasing'], ['Next bounce', 'Breaks minor resistance', 'Fails → lower high']],
        rowK: [[1, 0], [1, 1.5], [2, 0], [2, 2], [3, 0]]
      }),
      E.chart({
        label: 'SETUP 1 · 52-WEEK HIGH BREAKOUT', kicker: 'SETUP 1 · 52-WEEK HIGH BREAKOUT', title: 'Breakout with acceptance above the high', cand: b1, vol: b1V, volH: 90, extra: [B1.mm], slots: b1.length + 6,
        ptitle: 'STOCK STU · DAILY · FICTIONAL ILLUSTRATION', rev: [[35, 0, .1, .04], [36, 2, 0, .3]],
        side: setupSide('SETUP 1', 'Breakout plan', [{ t: 'Condition: uptrend · base below the high', c: C.bull, k: 1 }, { t: `Entry: close above ${E.RM(B1.lvl)} (${E.RM(B1.entry)})`, c: C.amber, k: 2 }, { t: 'Confirm: strong close · volume ↑', c: C.elec, k: 2, d: 2 }, { t: `Stop: ${E.RM(B1.sl)} · back below the level`, c: C.bear, k: 3 }, { t: `Target: measured move ${E.RM(B1.mm)} · ${B1.rr}R`, c: C.green, k: 4 }, { t: 'Invalid: close back inside the base', c: C.bear, k: 5 }]),
        cues: Q([['Setup pertama: breakout di paras tertinggi 52 minggu. Ini contoh fiksyen pada carta harian.', 'Setup one: a breakout at the 52-week high. This is a fictional example on a daily chart.'],
          [`Keadaan pasaran: saham dalam uptrend dan membina asas di bawah paras tertinggi ${E.RM(B1.lvl)} selama beberapa minggu.`, `Market condition: the stock is in an uptrend and builds a base below the ${E.RM(B1.lvl)} high for several weeks.`],
          [`Logik entry: kita masuk hanya selepas harga ditutup di atas ${E.RM(B1.lvl)}. Di sini candle breakout ditutup di ${E.RM(B1.entry)}, berhampiran high hari itu, dengan volume yang tinggi. Itu pengesahannya.`, `Entry logic: we enter only after price closes above ${E.RM(B1.lvl)}. Here the breakout candle closes at ${E.RM(B1.entry)}, near the day\'s high, on heavy volume. That is the confirmation.`],
          [`Stop-loss di ${E.RM(B1.sl)}, di bawah paras breakout. Risiko sesaham ${E.RM(B1.risk)}.`, `Stop-loss at ${E.RM(B1.sl)}, below the breakout level. Risk per share is ${E.RM(B1.risk)}.`],
          [`Sasaran: measured move, iaitu ketinggian asas ${E.RM(B1.base)} ditambah pada paras breakout, memberi ${E.RM(B1.mm)}. Ini kira-kira ${B1.rr} kali risiko.`, `Target: a measured move, the base height of ${E.RM(B1.base)} added to the breakout level, giving ${E.RM(B1.mm)}. That is about ${B1.rr} times the risk.`],
          ['Invalidation: harga ditutup semula di dalam asas. Kesilapan biasa: membeli sebelum penutupan mengesahkan breakout, atau mengejar harga jauh di atas paras breakout.', 'Invalidation: price closes back inside the base. Common mistakes: buying before the close confirms the breakout, or chasing price far above the breakout level.']]),
        ann: (ch, S, C, A) => { ch.hline({ p: B1.lvl, c: C.amber, label: `52W HIGH ${E.f2(B1.lvl)}`, at: A(1, .5), side: 'left', from: 0 }); ch.zone({ p1: E.lo(b1, 16, 35), p2: B1.lvl, from: 10, to: 35, c: C.amber, label: 'BASE', at: A(1, 1.5), fo: .06 }); ch.hline({ p: B1.entry, from: 34, c: C.text, label: `ENTRY ${E.f2(B1.entry)}`, at: A(2, 2), solid: true }); ch.hline({ p: B1.sl, from: 34, c: C.bear, label: `STOP ${E.f2(B1.sl)}`, at: A(3, .3), solid: true, ly: 14 }); ch.hline({ p: B1.mm, from: 34, c: C.bull, label: `TARGET ${E.f2(B1.mm)}`, at: A(4, .5), solid: true }); ch.measure({ i: 37, p1: B1.lvl, p2: B1.mm, c: C.bull, at: A(4, 1.5), dx: 10 }); }
      }),
      E.chart({
        label: 'SETUP 2 · PULLBACK AT SUPPORT', kicker: 'SETUP 2 · PULLBACK AT SUPPORT', title: 'Buy confirmation at support — not the falling knife', cand: HK, vol: HV, volH: 90, slots: HK.length + 6, extra: [S2.tp],
        ptitle: 'STOCK GHI · DAILY · FICTIONAL ILLUSTRATION', rev: [[last, 0, .1, .03]],
        side: setupSide('SETUP 2', 'Pullback plan', [{ t: 'Condition: uptrend · retrace into support', c: C.bull, k: 1 }, { t: `Entry: confirmation close ${E.RM(S2.entry)}`, c: C.amber, k: 2 }, { t: `Stop: ${E.RM(S2.sl)} · below the zone`, c: C.bear, k: 3 }, { t: `Target: prior high ${E.RM(S2.tp)} · ${S2.rr}R`, c: C.green, k: 4 }, { t: 'Invalid: close below the zone', c: C.bear, k: 5 }]),
        cues: Q([['Setup kedua: pullback at support, menggunakan contoh yang sama.', 'Setup two: pullback at support, using the same example.'],
          ['Keadaan: uptrend yang jelas, dan harga menarik balik ke zon sokongan dengan tekanan jualan yang semakin lemah.', 'Condition: a clear uptrend, and price retraces into the support zone with weakening selling pressure.'],
          [`Logik entry: kita tidak membeli semasa harga masih jatuh. Kita masuk selepas pengesahan, iaitu penutupan di ${E.RM(S2.entry)} di atas high kecil.`, `Entry logic: we do not buy while price is still falling. We enter after confirmation, the close at ${E.RM(S2.entry)} above the minor high.`],
          [`Stop-loss di ${E.RM(S2.sl)}, di bawah zon sokongan dan low penolakan. Risiko sesaham ${E.RM(S2.risk)}.`, `Stop-loss at ${E.RM(S2.sl)}, below the support zone and the rejection low. Risk per share is ${E.RM(S2.risk)}.`],
          [`Sasaran ialah high sebelumnya di ${E.RM(S2.tp)}. Ganjaran ${E.RM(S2.rew)}, kira-kira ${S2.rr} kali risiko. Jika nisbah ini di bawah minimum peribadi anda, setup boleh dilepaskan.`, `The target is the prior high at ${E.RM(S2.tp)}. The reward is ${E.RM(S2.rew)}, about ${S2.rr} times the risk. If that ratio is below your personal minimum, the setup can be skipped.`],
          ['Invalidation: penutupan di bawah zon. Kesilapan biasa: membeli candle yang sedang jatuh tanpa pengesahan, dan meletakkan stop terlalu rapat di dalam zon.', 'Invalidation: a close below the zone. Common mistakes: buying a falling candle without confirmation, and placing the stop too tight, inside the zone.']]),
        ann: (ch, S, C, A) => { ch.zone({ p1: sZ[0], p2: sZ[1], from: 8, to: 'end', c: C.bull, label: 'SUPPORT ZONE', lpos: 'below', at: A(1, .3) }); ch.hline({ p: S2.entry, from: CONF - 1, c: C.text, label: `ENTRY ${E.f2(S2.entry)}`, at: A(2, 1), solid: true }); ch.hline({ p: S2.sl, from: CONF - 1, c: C.bear, label: `STOP ${E.f2(S2.sl)}`, at: A(3, .3), solid: true }); ch.hline({ p: S2.tp, from: 30, c: C.bull, label: `TARGET ${E.f2(S2.tp)}`, at: A(4, .3), solid: true }); }
      }),
      E.chart({
        label: 'SETUP 3 · CONSOLIDATION BEFORE BREAKOUT', kicker: 'SETUP 3 · CONSOLIDATION BEFORE BREAKOUT', title: 'A tight range after a strong move', cand: c3, vol: c3V, volH: 90, slots: c3.length + 6, extra: [C3.tp],
        ptitle: 'STOCK JKL · DAILY · FICTIONAL ILLUSTRATION', rev: [[28, 0, .1, .05], [29, 2, 0, .3]],
        side: setupSide('SETUP 3', 'Consolidation plan', [{ t: 'Condition: strong rise → tight range', c: C.bull, k: 1 }, { t: 'Volume dries up inside the range', c: C.elec, k: 1, d: 2.5 }, { t: `Entry: close above ${E.RM(rH)} (${E.RM(C3.entry)})`, c: C.amber, k: 2 }, { t: `Stop: ${E.RM(C3.sl)} · below the range`, c: C.bear, k: 3 }, { t: `Target: 2R = ${E.RM(C3.tp)}`, c: C.green, k: 4 }, { t: 'Invalid: close back inside the range', c: C.bear, k: 5 }]),
        cues: Q([['Setup ketiga: konsolidasi sebelum breakout.', 'Setup three: consolidation before a breakout.'],
          [`Keadaan: selepas kenaikan yang kuat, harga bergerak mendatar dalam julat yang sempit, antara ${E.RM(rL)} dan ${E.RM(rH)}, dan volume semakin kering. Pasaran sedang berehat, bukan menjual dengan kuat.`, `Condition: after a strong rise, price moves sideways in a tight range, between ${E.RM(rL)} and ${E.RM(rH)}, and volume dries up. The market is resting, not selling hard.`],
          [`Logik entry: masuk apabila harga ditutup di atas julat, di sini ${E.RM(C3.entry)}, dengan volume yang meningkat sebagai pengesahan.`, `Entry logic: enter when price closes above the range, here at ${E.RM(C3.entry)}, with rising volume as confirmation.`],
          [`Stop-loss di ${E.RM(C3.sl)}, di bawah julat. Julat yang sempit menjadikan risiko lebih kecil: ${E.RM(C3.risk)} sesaham.`, `Stop-loss at ${E.RM(C3.sl)}, below the range. A tight range keeps the risk small: ${E.RM(C3.risk)} per share.`],
          [`Sasaran pertama pada 2 kali risiko, iaitu ${E.RM(C3.tp)}. Sesetengah trader menggunakan measured move berdasarkan kenaikan sebelum konsolidasi.`, `The first target is at two times the risk, ${E.RM(C3.tp)}. Some traders use a measured move based on the rise before the consolidation.`],
          ['Invalidation: penutupan semula di dalam julat atau di bawahnya. Kesilapan biasa: masuk di tengah julat, dan menganggap setiap julat akan pecah ke atas.', 'Invalidation: a close back inside or below the range. Common mistakes: entering in the middle of the range, and assuming every range will break upwards.']]),
        ann: (ch, S, C, A) => { ch.zone({ p1: rL, p2: rH, from: 14, to: 28, c: C.amber, label: 'TIGHT RANGE', at: A(1, .5) }); ch.hline({ p: C3.entry, from: 27, c: C.text, label: `ENTRY ${E.f2(C3.entry)}`, at: A(2, 1), solid: true }); ch.hline({ p: C3.sl, from: 27, c: C.bear, label: `STOP ${E.f2(C3.sl)}`, at: A(3, .3), solid: true }); ch.hline({ p: C3.tp, from: 27, c: C.bull, label: `TARGET 2R ${E.f2(C3.tp)}`, at: A(4, .3), solid: true }); }
      }),
      L.table({
        label: 'COMMON MISTAKES · THREE SETUPS', kicker: 'COMMON MISTAKES', title: 'What goes wrong with each setup', fs: 21,
        cues: Q([['Ringkasan kesilapan biasa bagi ketiga-tiga setup.', 'A summary of common mistakes for all three setups.'],
          ['Untuk breakout: masuk sebelum penutupan, mengejar harga, dan mengabaikan volume yang lemah.', 'For breakouts: entering before the close, chasing price, and ignoring weak volume.'],
          ['Untuk pullback: menangkap pisau jatuh tanpa pengesahan, dan menganggap sokongan tidak akan pecah.', 'For pullbacks: catching a falling knife without confirmation, and assuming support cannot break.'],
          ['Untuk konsolidasi: masuk di tengah julat, dan tiada pelan apabila julat pecah ke bawah. Dalam ketiga-tiga setup, kesilapan terbesar ialah tiada stop-loss.', 'For consolidations: entering mid-range, and having no plan if the range breaks down. In all three setups, the biggest mistake is having no stop-loss.']]),
        cols: ['Setup', 'Mistake 1', 'Mistake 2', 'Mistake 3'], colw: ['20%', '27%', '27%', '26%'], colColor: ['#e8b44c', null, null, null],
        rows: [['52W breakout', 'Entering before the close', 'Chasing far above the level', 'Ignoring weak volume'], ['Pullback', 'Catching a falling knife', 'Stop inside the zone', 'Assuming support holds'], ['Consolidation', 'Entering mid-range', 'No plan for a breakdown', 'Assuming every range breaks up']],
        rowK: [1, 2, 3], note: { t: 'Across all setups: <b style="color:#ef5350">no stop-loss</b> is the most expensive mistake.', k: 3, d: 3, y: 470 }
      }),
      E.multi({
        label: 'MULTI-TIMEFRAME · FULL ANALYSIS', kicker: 'MULTI-TIMEFRAME ANALYSIS', title: 'One fictional stock, analysed top-down', h: 470,
        cues: Q([['Akhir sekali, analisis pelbagai timeframe yang lengkap untuk satu saham fiksyen, GHI.', 'Finally, a complete multi-timeframe analysis of one fictional stock, GHI.'],
          ['Mingguan: trend utama naik dengan higher high dan higher low. Pullback semasa masih di atas higher low mingguan terakhir.', 'Weekly: the major trend is up, with higher highs and higher lows. The current pullback is still above the last weekly higher low.'],
          ['Harian: inilah setupnya. Harga berehat di zon sokongan RM1.55 hingga RM1.60, dengan tanda pullback yang sihat.', 'Daily: this is the setup. Price is resting at the RM1.55 to RM1.60 support zone, with signs of a healthy pullback.'],
          ['1 jam: untuk memperhalusi masa masuk. Harga membentuk higher low kecil dan menembusi high kecil sebelum penutupan harian mengesahkan.', 'One hour: to refine the entry timing. Price forms a small higher low and breaks a minor high, before the daily close confirms.'],
          ['Ketiga-tiga timeframe selari: konteks mingguan bullish, setup harian jelas, dan masa masuk diperhalusi. Ini tidak menjamin hasil, tetapi meningkatkan kualiti keputusan.', 'All three timeframes align: a bullish weekly context, a clear daily setup, and refined entry timing. This does not guarantee the outcome, but it raises the quality of the decision.']]),
        panels: [{ cand: mwK, title: 'WEEKLY · MAJOR TREND', k: 1, tag: 'UPTREND · HL INTACT', tagc: C.bull, td: 2 },
          { cand: HK.slice(14), title: 'DAILY · SETUP', k: 2, tag: 'RESTING AT SUPPORT', tagc: C.amber, td: 2, ann: (ch, S, C, A) => ch.zone({ p1: sZ[0], p2: sZ[1], from: 0, to: 'end', c: C.bull, at: A(2, 1) }) },
          { cand: m1K, title: '1H · ENTRY REFINEMENT', k: 3, dec: 2, tag: 'HL → MINOR HIGH BREAK', tagc: C.elec, td: 2, slots: 14 }]
      }),
      L.summary({
        title: 'Support & pullbacks — what to remember', size: 27,
        points: [{ t: 'Support = demand absorbing supply · it can break', s: { t: 'Sokongan ialah permintaan yang menyerap bekalan, dan ia boleh pecah.', en: 'Support is demand absorbing supply, and it can break.' } },
          { t: 'Draw zones, not exact lines', s: { t: 'Lukis zon, bukan garisan tepat.', en: 'Draw zones, not exact lines.' } },
          { t: 'Healthy pullback: HL holds · bodies & volume shrink · rejection · minor-high break', s: { t: 'Pullback sihat: higher low bertahan, body dan volume mengecil, ada penolakan, dan high kecil ditembusi.', en: 'A healthy pullback: the higher low holds, bodies and volume shrink, there is rejection, and a minor high breaks.' } },
          { t: 'Every setup: condition · entry · confirmation · stop · target · invalidation', s: { t: 'Setiap setup perlukan keadaan, entry, pengesahan, stop, sasaran dan invalidation.', en: 'Every setup needs a condition, entry, confirmation, stop, target and invalidation.' } },
          { t: 'Weekly = context · Daily = setup · 1H = timing', s: { t: 'Mingguan untuk konteks, harian untuk setup, 1 jam untuk masa masuk.', en: 'Weekly for context, daily for the setup, one hour for timing.' } }]
      }),
      L.kc({
        qs: [{ q: 'Price wicks 1 sen below your support line, then closes inside the zone. Broken?', a: 'Not on a closing basis. Treat support as a zone and judge closes.', qs: { t: 'Soalan satu. Harga ber-wick satu sen di bawah garisan sokongan, kemudian ditutup di dalam zon. Adakah sokongan pecah?', en: 'Question one. Price wicks one sen below your support line, then closes inside the zone. Has support broken?' }, as: { t: 'Tidak berdasarkan penutupan. Anggap sokongan sebagai zon, dan nilai berdasarkan harga penutup.', en: 'Not on a closing basis. Treat support as a zone, and judge it on closing prices.' } },
          { q: 'Volume is falling on a pullback. Enough to buy?', a: 'No. Falling volume is context; confirmation must come from price action.', qs: { t: 'Soalan dua. Volume menurun semasa pullback. Cukupkah untuk membeli?', en: 'Question two. Volume is falling during a pullback. Is that enough to buy?' }, as: { t: 'Tidak. Volume yang menurun ialah konteks. Pengesahan mesti datang daripada tindakan harga.', en: 'No. Falling volume is context. Confirmation must come from price action.' } },
          { q: 'Range RM1.40–1.46 · entry RM1.49 · stop RM1.39. 2R target?', a: 'Risk RM0.10 → 2R = RM0.20 → target RM1.69.', qs: { t: 'Soalan tiga. Julat RM1.40 hingga RM1.46, entry RM1.49, stop RM1.39. Berapakah sasaran 2R?', en: 'Question three. The range is RM1.40 to RM1.46, entry RM1.49, stop RM1.39. What is the 2R target?' }, as: { t: 'Risiko RM0.10, jadi 2R ialah RM0.20, dan sasaran ialah RM1.69.', en: 'Risk is RM0.10, so 2R is RM0.20, and the target is RM1.69.' } }]
      }),
      E.map({ cur: '4.3B', next: '4.4', say: ['Seterusnya, dalam Video 4.4, kita susun calon-calon ini ke dalam watchlist profesional.', 'Next, in Video 4.4, we organise these candidates into a professional watchlist.'] }),
      L.refs({ items: [E.REF.weinstein, E.REF.minervini, E.REF.oneil, E.REF.elder, E.REF.wilder] }),
      E.disclaimer({}),
      E.closing({ next: 'Next: Video 4.4 — Building a Professional Stock Watchlist' })
    ]
  });
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
