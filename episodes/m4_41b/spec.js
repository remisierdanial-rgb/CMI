/* CMI Equity Series · Module 4 — VIDEO 4.1B: Building Three Professional Screeners (brief §5 E–F) */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('../_lib.js');
  const E = typeof window !== 'undefined' ? window.E : require('../_eq.js');
  const Q = E.Q, C = { bull: '#26a69a', bear: '#ef5350', amber: '#e8b44c', blue: '#5b8def', liq: '#22d3ee', poi: '#8b7cf6', green: '#34d399', elec: '#2f80ff', text: '#f1f5fb', dim: '#5f6e86' };
  const slice = (arr, n) => arr.slice(arr.length - n);

  /* momentum candidate: rising MA50, price above it (fictional) */
  const mAll = E.path([[0, 0.92], [30, 0.98], [55, 1.10], [70, 1.24], [78, 1.18], [86, 1.32], [91, 1.27], [96, 1.36]], 53, .022), mN = 66;
  const mC = slice(mAll, mN), mK = E.ohlc(mC, { seed: 52 }), mMA = slice(E.sma(mAll, 50), mN), mR = slice(E.rsi(mAll, 14), mN);
  E.chk(mC[mN - 1] > mMA[mN - 1] && mMA[mN - 1] > mMA[mN - 20], 'momentum: price above rising MA50');
  const mRsiLast = Math.round(mR[mN - 1]);
  E.chk(mRsiLast >= 50 && mRsiLast <= 75, 'momentum RSI range ' + mRsiLast);
  /* breakout candidate near 52-week high (fictional) */
  const bC = E.path([[0, 1.20], [12, 1.62], [20, 1.48], [32, 1.70], [40, 1.52], [52, 1.66], [58, 1.60], [64, 1.67]], 61, .01), bK0 = E.ohlc(bC, { seed: 62 });
  const yH = E.hi(bK0, 0, 60), bK = bK0.map((c, i) => i === 64 ? c : c), bV = E.vols(65, 300000, 63, { 61: 1.4, 62: 1.6, 63: 1.9, 64: 2.2 }, .3);
  const lastB = bK[64][3], distB = (yH - lastB) / yH * 100;
  E.chk(distB > 0 && distB < 5, 'breakout candidate within 5% of high: ' + distB);
  /* pullback candidate (fictional) */
  const pAll = E.path([[0, 1.00], [40, 1.30], [55, 1.62], [64, 1.48], [70, 1.50], [72, 1.47], [76, 1.53]], 71, .01), pN = 60;
  const pC = slice(pAll, pN), pK = E.ohlc(pC, { seed: 72 }), pMA = slice(E.sma(pAll, 50), pN), pR = slice(E.rsi(pAll, 14), pN), pV = E.vols(pN, 350000, 73, { 37: 1.6, 38: 1.5, 46: .6, 47: .55, 48: .5, 49: .55, 50: .5, 51: .55, 52: .5, 53: .6, 57: 1.4, 58: 1.5, 59: 1.7 }, .2);
  const pRsi = Math.round(pR[pN - 4]);
  E.chk(pRsi >= 40 && pRsi <= 60, 'pullback RSI ' + pRsi);
  const supLo = 1.44, supHi = 1.49;

  const chip = (t, k, d, c) => ({ t, k, d, c });
  const EPISODE = E.ep({
    id: 'm4_41b', video: 'VIDEO 4.1B', title: 'Building Three Professional Screeners',
    scenes: [
      L.title({
        kicker: 'VIDEO 4.1B · MODULE 4 · PRO STYLE & STRATEGY', title: 'Building Three<br>Professional Screeners', sub: 'Momentum · Breakout · Pullback · TradingView workflow', subY: 360,
        cues: Q([['Selamat datang ke Video 4.1B. Dalam video sebelum ini, kita belajar maksud setiap filter.', 'Welcome to Video 4.1B. In the previous video, we learned what each filter means.'],
          ['Sekarang kita gabungkan filter itu menjadi tiga screener profesional: Momentum, Breakout dan Pullback at Support.', 'Now we combine those filters into three professional screeners: Momentum, Breakout and Pullback at Support.'],
          ['Untuk setiap parameter, kita terangkan sebabnya, supaya anda boleh mengubahnya dengan faham, bukan meniru.', 'For every parameter, we explain the reason, so you can adjust it with understanding, not by copying.'],
          ['Akhir sekali, kita lalui aliran kerja membina dan menyimpan screener di TradingView.', 'Finally, we walk through the workflow of building and saving a screener in TradingView.']]),
        obj: [{ t: 'Screener 1 · Momentum stocks', k: 1 }, { t: 'Screener 2 · Breakout candidates', k: 1, d: 1.2 }, { t: 'Screener 3 · Pullback at support', k: 1, d: 2.4 }, { t: 'Automated filters vs manual analysis', k: 2 }, { t: 'TradingView screener workflow', k: 3 }]
      }),
      L.cards({
        label: 'THREE SCREENERS', kicker: 'ONE SCREENER PER SETUP', title: 'Each screener answers a different question', cols: 3, h: 300, tfs: 30, bfs: 22,
        cues: Q([['Setiap screener dibina untuk satu jenis setup, dan menjawab soalan yang berbeza.', 'Each screener is built for one type of setup, and answers a different question.'],
          ['Screener momentum bertanya: saham mana yang sedang bergerak kuat dengan sokongan volume?', 'The momentum screener asks: which stocks are moving strongly, with volume support?'],
          ['Screener breakout bertanya: saham mana yang menghampiri paras rintangan penting, seperti paras tertinggi 52 minggu?', 'The breakout screener asks: which stocks are approaching an important resistance, such as the 52-week high?'],
          ['Screener pullback bertanya: saham mana yang berada dalam uptrend tetapi sedang menarik balik ke arah sokongan?', 'The pullback screener asks: which stocks are in an uptrend but are pulling back towards support?']]),
        cards: [{ n: 'SCREENER 1', t: 'Momentum', b: 'Who is moving strongly — with volume support?', c: C.elec, k: 1 }, { n: 'SCREENER 2', t: 'Breakout candidate', b: 'Who is approaching major resistance, such as the 52-week high?', c: C.amber, k: 2 }, { n: 'SCREENER 3', t: 'Pullback at support', b: 'Who is in an uptrend but retracing towards support?', c: C.bull, k: 3 }],
        note: { t: 'All parameter values in this video are <b style="color:#e8b44c">educational starting points</b>, not universal rules.', k: 3, d: 2.5 }
      }),
      E.screener({
        label: 'SCREENER 1 · MOMENTUM', kicker: 'SCREENER 1 · MOMENTUM STOCK', title: 'Building the momentum screener', h: 640,
        cues: Q([['Screener pertama: Momentum Stock. Kita bina filter satu demi satu.', 'Screener one: Momentum Stock. We build the filters one at a time.'],
          ['Market: Malaysia. Ini menghadkan universe kepada saham tersenarai di Bursa Malaysia.', 'Market: Malaysia. This limits the universe to stocks listed on Bursa Malaysia.'],
          ['Price RM0.20 dan ke atas. Pada harga yang sangat rendah, satu tick harga ialah peratusan yang besar, jadi risiko dan slippage sukar dikawal.', 'Price RM0.20 and above. At very low prices, a single tick is a large percentage, so risk and slippage are hard to control.'],
          ['Average Volume 100,000 saham dan ke atas, sebagai syarat kecairan minimum.', 'Average Volume of 100,000 shares and above, as a minimum liquidity condition.'],
          ['Perhatian: 100,000 saham pada harga RM0.20 hanya bernilai RM20,000 sehari. Ramai trader juga menyemak nilai dagangan, bukan hanya bilangan saham.', 'Note: 100,000 shares at RM0.20 is only worth RM20,000 a day. Many traders also check traded value, not just the number of shares.'],
          ['Relative Volume di atas 1.2: aktiviti hari ini sekurang-kurangnya 20 peratus di atas kebiasaan, tanda perhatian pasaran.', 'Relative Volume above 1.2: today\'s activity is at least 20 percent above normal, a sign of market attention.'],
          ['Prestasi satu minggu dan satu bulan positif: harga sudah menunjukkan kekuatan dalam jangka pendek dan sederhana.', 'One-week and one-month performance positive: price is already showing strength in the short and medium term.'],
          ['RSI di antara 50 dan 70: momentum condong bullish, tetapi belum terlalu terlanjur. Ini pilihan parameter, bukan peraturan.', 'RSI between 50 and 70: momentum leans bullish, but is not yet stretched too far. This is a parameter choice, not a rule.'],
          ['Hasilnya ialah senarai calon fiksyen. Setiap satu masih perlu dianalisis pada carta.', 'The result is a list of fictional candidates. Each one still needs to be analysed on the chart.']]),
        filters: [chip('Market: Malaysia', 1), chip('Price ≥ RM0.20', 2), chip('Avg Volume ≥ 100,000', 3), chip('Relative Volume > 1.2', 5, 0, C.elec), chip('Perf % 1W > 0', 6), chip('Perf % 1M > 0', 6, .8), chip('RSI (14): 50 – 70', 7, 0, C.poi)],
        count: { t: 'FICTIONAL RESULTS · 6 MATCHES', k: 8 },
        cols: ['Ticker', 'Price', 'Avg Vol', 'RVOL', 'Perf 1W', 'Perf 1M', 'RSI'], colw: ['16%', '12%', '16%', '12%', '14%', '14%', '16%'],
        rows: [['ABC', 'RM1.52', '2.4M', '2.1', '+4.8%', '+11.2%', '63'], ['DEF', 'RM0.86', '5.1M', '1.6', '+3.1%', '+7.9%', '58'], ['GHI', 'RM3.40', '0.9M', '1.4', '+2.2%', '+9.4%', '66'], ['JKL', 'RM0.42', '8.7M', '3.2', '+9.7%', '+15.1%', '69'], ['MNO', 'RM2.15', '0.4M', '1.3', '+1.4%', '+4.6%', '55'], ['PQR', 'RM5.08', '1.2M', '1.2', '+0.9%', '+3.3%', '52']],
        rowK: 8, note: { t: 'Tickers and figures are fictional. A match is a candidate for analysis — not a buy signal.', k: 8, d: 2 }
      }),
      E.chart({
        label: 'MOMENTUM · WHAT A CANDIDATE LOOKS LIKE', kicker: 'SCREENER 1 · CHART CHECK', title: 'What a clean momentum candidate looks like', cand: mK, ma: [{ vals: mMA, c: C.amber, label: 'SMA 50', k: 1 }],
        ptitle: 'STOCK ABC · DAILY · FICTIONAL ILLUSTRATION', rev: [[mN - 1, 0, .1, .04]],
        side: { kicker: 'CHART CHECKLIST', title: 'Screener match → chart check', items: [{ t: 'Price above a rising SMA 50', c: C.amber, k: 1 }, { t: 'Higher highs & higher lows', c: C.bull, k: 2 }, { t: `RSI ≈ ${mRsiLast} · momentum zone`, c: C.poi, k: 3 }, { t: 'Distance from support = risk', c: C.bear, k: 4 }] },
        cues: Q([['Apabila screener menghasilkan calon, langkah seterusnya ialah semakan carta. Ini contoh fiksyen calon momentum yang bersih.', 'When the screener produces a candidate, the next step is a chart check. This is a fictional example of a clean momentum candidate.'],
          ['Harga berada di atas moving average 50 hari, dan moving average itu sendiri sedang meningkat.', 'Price is above the 50-day moving average, and the moving average itself is rising.'],
          ['Struktur harga membentuk higher high dan higher low, iaitu definisi uptrend.', 'Price structure forms higher highs and higher lows, which is the definition of an uptrend.'],
          [`RSI pada candle terakhir ialah sekitar ${mRsiLast}, dalam zon momentum yang kita cari.`, `RSI on the last candle is around ${mRsiLast}, inside the momentum zone we are looking for.`],
          ['Tetapi perhatikan jarak harga daripada sokongan terdekat. Lebih jauh harga, lebih besar risiko jika anda masuk sekarang.', 'But note how far price is from the nearest support. The further away it is, the larger the risk if you enter now.']]),
        ann: (ch, S, C, A) => { ch.zone({ p1: E.lo(mK, 40, 50) - .01, p2: E.lo(mK, 40, 50) + .03, from: 38, to: 'end', c: C.bull, label: 'NEAREST SUPPORT (MANUAL)', lpos: 'below', at: A(4, .3) }); }
      }),
      E.screener({
        label: 'SCREENER 2 · BREAKOUT', kicker: 'SCREENER 2 · BREAKOUT CANDIDATE', title: 'Building the breakout screener', h: 640,
        cues: Q([['Screener kedua: Breakout Candidate. Kita kekalkan filter asas kecairan, kemudian tambah syarat breakout.', 'Screener two: Breakout Candidate. We keep the basic liquidity filters, then add breakout conditions.'],
          ['Relative Volume di atas 1.2, kerana breakout yang sihat biasanya disertai penyertaan yang meningkat.', 'Relative Volume above 1.2, because a healthy breakout is usually accompanied by rising participation.'],
          ['Prestasi satu minggu dan satu bulan positif, supaya kita mencari saham yang sudah kuat, bukan saham yang lemah.', 'One-week and one-month performance positive, so we look for stocks that are already strong, not weak ones.'],
          ['RSI di antara 55 dan 75. Julat ini lebih tinggi daripada screener momentum, kerana saham yang menghampiri paras tertinggi biasanya mempunyai momentum yang lebih kuat.', 'RSI between 55 and 75. This range is higher than the momentum screener, because stocks near their highs usually carry stronger momentum.'],
          ['Akhir sekali, harga menghampiri paras tertinggi 52 minggu. Jika screener anda menyediakan filter berasaskan paras tertinggi 52 minggu, gunakannya. Jika tidak, tambah lajur 52-week high dan kira jaraknya.', 'Finally, price approaching the 52-week high. If your screener provides a filter based on the 52-week high, use it. If not, add the 52-week high column and calculate the distance.'],
          ['Jaraknya dikira begini: paras tertinggi 52 minggu tolak harga semasa, dibahagi paras tertinggi, darab 100. Contohnya, dalam lingkungan 5 peratus.', 'The distance is calculated like this: the 52-week high minus the current price, divided by the high, times 100. For example, within 5 percent.']]),
        filters: [chip('Market: Malaysia', 0), chip('Price ≥ RM0.20', 0, .3), chip('Avg Volume ≥ 100,000', 0, .6), chip('Relative Volume > 1.2', 1, 0, C.elec), chip('Perf % 1W > 0', 2), chip('Perf % 1M > 0', 2, .8), chip('RSI (14): 55 – 75', 3, 0, C.poi), chip('Price near 52-week high (≤ 5%)', 4, 0, C.amber)],
        count: { t: 'FICTIONAL RESULTS · 4 MATCHES', k: 5 },
        cols: ['Ticker', 'Price', '52W High', 'Distance', 'RVOL', 'RSI'], colw: ['18%', '16%', '18%', '16%', '16%', '16%'],
        rows: [['STU', 'RM1.80', 'RM1.85', '2.70%', '1.9', '68'], ['VWX', 'RM0.97', 'RM1.00', '3.00%', '2.4', '71'], ['YZA', 'RM4.12', 'RM4.20', '1.90%', '1.3', '64'], ['BCD', 'RM2.30', 'RM2.41', '4.56%', '1.5', '59']],
        rowK: 5, rowD: .5, note: { t: 'Distance (%) = (52-week high − current price) ÷ 52-week high × 100 · e.g. (1.85 − 1.80) ÷ 1.85 × 100 = 2.70%', k: 5, d: 2.5 }
      }),
      E.chart({
        label: 'BREAKOUT · CANDIDATE ON THE CHART', kicker: 'SCREENER 2 · CHART CHECK', title: 'A breakout candidate is still only a candidate', cand: bK, vol: bV, volH: 100, slots: 74,
        ptitle: 'STOCK STU · DAILY · FICTIONAL ILLUSTRATION', rev: [[64, 0, .1, .04]],
        side: { kicker: 'WHAT THE SCREENER CANNOT SEE', title: 'Manual checks', items: [{ t: `Resistance band ≈ ${E.RM(yH)}`, c: C.amber, k: 1 }, { t: `Distance ${distB.toFixed(2)}% below the high`, c: C.amber, k: 2 }, { t: 'Volume rising into resistance', c: C.elec, k: 3 }, { t: 'No breakout yet — wait for confirmation', c: C.bear, k: 4 }] },
        cues: Q([['Ini contoh fiksyen calon breakout di carta.', 'This is a fictional breakout candidate on the chart.'],
          [`Paras tertinggi dalam tempoh ini ialah ${E.RM(yH)}, dan harga telah diuji beberapa kali di sekitar kawasan ini. Ia bertindak sebagai rintangan.`, `The highest level in this period is ${E.RM(yH)}, and price has tested this area several times. It acts as resistance.`],
          [`Harga penutup terakhir ${E.RM(lastB)}, iaitu ${distB.toFixed(2)} peratus di bawah paras tertinggi.`, `The last close is ${E.RM(lastB)}, which is ${distB.toFixed(2)} percent below the high.`],
          ['Volume meningkat ketika harga menghampiri rintangan. Ini tanda perhatian, tetapi bukan jaminan.', 'Volume is rising as price approaches resistance. This is a sign of attention, but not a guarantee.'],
          ['Breakout belum berlaku. Screener hanya memberitahu saham ini berbaloi dipantau. Pengesahan dan pelan masuk dibincangkan dalam Video 4.3 dan 4.5.', 'The breakout has not happened yet. The screener only tells you this stock is worth monitoring. Confirmation and the entry plan are covered in Videos 4.3 and 4.5.']]),
        ann: (ch, S, C, A) => { ch.zone({ p1: yH - .04, p2: yH, from: 8, to: 'end', c: C.amber, label: `RESISTANCE · HIGH ${E.RM(yH)}`, at: A(1, .3) }); ch.measure({ i: 64, p1: lastB, p2: yH, c: C.amber, t: `${distB.toFixed(2)}%`, at: A(2, .3), dx: 22, tx: 14, anchor: 'start' }); ch.question({ i: 65, at: A(4, .2), t: 'BREAKOUT NOT CONFIRMED' }); }
      }),
      E.screener({
        label: 'SCREENER 3 · PULLBACK', kicker: 'SCREENER 3 · PULLBACK AT SUPPORT', title: 'Automated filters + manual criteria', h: 640,
        cues: Q([['Screener ketiga: Pullback at Support. Screener ini paling banyak memerlukan kerja manual.', 'Screener three: Pullback at Support. This screener needs the most manual work.'],
          ['Prestasi satu bulan positif: saham masih kuat dalam jangka sederhana.', 'One-month performance positive: the stock is still strong in the medium term.'],
          ['RSI di antara 40 dan 60: momentum telah menyejuk daripada paras tinggi, sesuai dengan fasa pullback.', 'RSI between 40 and 60: momentum has cooled from high levels, which suits a pullback phase.'],
          ['Trend utama bullish. Screener tidak boleh menilai trend secara langsung, tetapi kita boleh menggunakan proksi automatik, contohnya harga di atas moving average 200 hari.', 'Major trend bullish. A screener cannot judge trend directly, but we can use an automated proxy, for example price above the 200-day moving average.'],
          ['Tiga syarat seterusnya ialah manual: harga berhampiran sokongan, volume jualan yang berkurang, dan pengesahan pembalikan sebelum masuk.', 'The next three conditions are manual: price near support, falling selling volume, and reversal confirmation before entry.'],
          ['Penting: screener tidak tahu zon sokongan yang anda lukis sendiri. Ia juga tidak boleh menilai struktur pasaran seperti mata manusia.', 'Important: a screener does not know the support zones you draw yourself. Nor can it judge market structure the way a human eye can.']]),
        filters: [chip('Market: Malaysia', 0), chip('Avg Volume ≥ 100,000', 0, .4), chip('Perf % 1M > 0', 1), chip('RSI (14): 40 – 60', 2, 0, C.poi), chip('Price > SMA 200 (trend proxy)', 3, 1.5, C.elec), chip('MANUAL · price near support', 4, .5, C.amber), chip('MANUAL · selling volume falling', 4, 2, C.amber), chip('MANUAL · reversal confirmation', 4, 3.5, C.amber)],
        note: { t: 'Blue = automated filter · Amber = manual chart analysis. A screener cannot see zones you draw by hand.', k: 5 }
      }),
      L.table({
        label: 'AUTOMATED VS MANUAL', kicker: 'KNOW YOUR TOOL', title: 'What the screener can and cannot do', fs: 22,
        cues: Q([['Mari kita jelaskan pembahagian kerja antara screener dan anda.', 'Let us be clear about the division of work between the screener and you.'],
          ['Screener boleh menapis data yang boleh diukur: harga, volume, prestasi, RSI dan moving average.', 'A screener can filter measurable data: price, volume, performance, RSI and moving averages.'],
          ['Anda perlu menilai perkara yang memerlukan konteks: zon sokongan dan rintangan, kualiti struktur, dan corak candle.', 'You must judge things that need context: support and resistance zones, structure quality, and candle patterns.'],
          ['Anda juga perlu menyemak berita dan pengumuman korporat, serta menentukan pelan risiko sebelum masuk.', 'You also need to check news and corporate announcements, and define the risk plan before entry.']]),
        cols: ['Automated (screener)', 'Manual (you)'], colw: ['50%', '50%'], colColor: ['#5b8def', '#e8b44c'],
        rows: [['Price · volume · RVOL', 'Support & resistance zones you draw'], ['Performance 1W / 1M', 'Trend & structure quality'], ['RSI · moving-average conditions', 'Candle behaviour & confirmation'], ['Sorting & ranking', 'News, announcements & the risk plan']],
        rowK: [1, 1, [2, 0], 3]
      }),
      E.chart({
        label: 'PULLBACK · ON THE CHART', kicker: 'SCREENER 3 · CHART CHECK', title: 'Pullback candidate: the manual part', cand: pK, vol: pV, volH: 100, ma: [{ vals: pMA, c: C.amber, label: 'SMA 50', k: 1 }],
        ptitle: 'STOCK GHI · DAILY · FICTIONAL ILLUSTRATION', rev: [[pN - 4, 0, .1, .04], [pN - 1, 4, .2, .5]],
        side: { kicker: 'MANUAL CHECKS', title: 'Location · pressure · confirmation', items: [{ t: 'Major trend up · above SMA 50', c: C.amber, k: 1 }, { t: `Support zone ${E.RM(supLo)}–${E.RM(supHi)}`, c: C.bull, k: 2 }, { t: 'Selling volume shrinking', c: C.elec, k: 3 }, { t: 'Wait for reversal confirmation', c: C.bear, k: 4 }] },
        cues: Q([['Ini contoh fiksyen calon pullback.', 'This is a fictional pullback candidate.'],
          ['Trend utama masih naik, dan harga masih di atas moving average 50 hari.', 'The major trend is still up, and price is still above the 50-day moving average.'],
          [`Harga menarik balik ke zon sokongan sekitar ${E.RM(supLo)} hingga ${E.RM(supHi)}, iaitu kawasan rintangan lama yang telah ditembusi. Zon ini dilukis secara manual.`, `Price pulls back into a support zone around ${E.RM(supLo)} to ${E.RM(supHi)}, an old resistance area that was broken. This zone is drawn by hand.`],
          [`Volume semasa pullback semakin kecil, dan RSI sekitar ${pRsi}. Tekanan jualan nampak berkurang, tetapi itu sahaja belum cukup.`, `Volume during the pullback is shrinking, and RSI is around ${pRsi}. Selling pressure seems to be easing, but that alone is not enough.`],
          ['Kita tunggu pengesahan, contohnya candle bullish yang menembusi high kecil terdekat. Kita perincikan teknik ini dalam Video 4.3B.', 'We wait for confirmation, for example a bullish candle that breaks the nearest minor high. We cover this technique in detail in Video 4.3B.']]),
        ann: (ch, S, C, A) => { ch.zone({ p1: supLo, p2: supHi, from: 20, to: 'end', c: C.bull, label: 'SUPPORT ZONE (DRAWN MANUALLY)', lpos: 'below', at: A(2, .3) }); ch.marker({ i: pN - 1, p: pK[pN - 1][1], c: C.green, t: 'CONFIRMATION?', at: A(4, 2.4), fs: 18 }); }
      }),
      L.table({
        label: 'THREE SCREENERS · SIDE BY SIDE', kicker: 'COMPARISON', title: 'Three screeners at a glance', fs: 21,
        cues: Q([['Ringkasan tiga screener secara bersebelahan.', 'Here are the three screeners side by side.'],
          ['Momentum mencari kekuatan yang sedang berlaku. Breakout mencari saham di pinggir rintangan. Pullback mencari peluang masuk semula dalam uptrend.', 'Momentum looks for strength in progress. Breakout looks for stocks at the edge of resistance. Pullback looks for re-entry chances within an uptrend.'],
          ['Perhatikan julat RSI berbeza untuk setiap setup, kerana setiap setup berada pada fasa momentum yang berbeza.', 'Notice the RSI range differs for each setup, because each setup sits in a different phase of momentum.'],
          ['Risiko utama juga berbeza: momentum berisiko masuk terlalu lewat, breakout berisiko false breakout, dan pullback berisiko sokongan gagal.', 'The main risk also differs: momentum risks entering too late, breakout risks a false breakout, and pullback risks support failing.']]),
        cols: ['', 'Momentum', 'Breakout', 'Pullback'], colw: ['19%', '27%', '27%', '27%'], colColor: [null, '#2f80ff', '#e8b44c', '#26a69a'],
        rows: [['RVOL', '> 1.2', '> 1.2', 'Falling on pullback'], ['Performance', '1W & 1M positive', '1W & 1M positive', '1M positive'], ['RSI (14)', '50 – 70', '55 – 75', '40 – 60'], ['Location', 'Trending', 'Near 52-week high', 'Near support (manual)'], ['Main risk', 'Entering too late', 'False breakout', 'Support fails']],
        rowK: [[1, 0], [1, 1], [2, 0], [2, 2], [3, 0]]
      }),
      L.sop({
        label: 'TRADINGVIEW WORKFLOW', kicker: 'PRACTICAL · TRADINGVIEW', title: 'Building a screen in TradingView — the workflow', cols: 3, fs: 23, h: 120,
        cues: Q([['Sekarang aliran kerja praktikal di TradingView. Antara muka platform sentiasa dikemas kini, jadi rujuk Help Center TradingView untuk nama menu terkini.', 'Now the practical workflow in TradingView. The platform interface is updated often, so refer to the TradingView Help Center for current menu names.'],
          ['Satu: buka TradingView dan log masuk. Dua: buka Stock Screener daripada menu produk atau halaman screener.', 'One: open TradingView and sign in. Two: open the Stock Screener from the products menu or the screener page.'],
          ['Tiga: pilih pasaran Malaysia. Empat: tambah filter yang anda perlukan. Lima: tetapkan nilai setiap filter.', 'Three: select the Malaysia market. Four: add the filters you need. Five: set the value of each filter.'],
          ['Enam: susun lajur supaya data penting kelihatan, contohnya harga, volume, relative volume, prestasi dan RSI.', 'Six: arrange the columns so the important data is visible, for example price, volume, relative volume, performance and RSI.'],
          ['Tujuh: susun hasil dengan klik pada tajuk lajur. Lapan: simpan konfigurasi sebagai screen tersuai dengan nama yang jelas. Sembilan: semak senarai yang dihasilkan.', 'Seven: sort the results by clicking a column header. Eight: save the configuration as a custom screen with a clear name. Nine: review the generated list.']]),
        steps: [{ t: 'Open TradingView & sign in', k: 1 }, { t: 'Open the Stock Screener', k: 1, d: 2 }, { t: 'Select market: Malaysia', k: 2 }, { t: 'Add filters', k: 2, d: 2 }, { t: 'Set each filter value', k: 2, d: 4 }, { t: 'Organise columns', k: 3 }, { t: 'Sort by a column', k: 4 }, { t: 'Save as a custom screen', k: 4, d: 2.5, hl: true }, { t: 'Review the list', k: 4, d: 5 }],
        note: { t: 'Workflow per TradingView Help Center at time of production. Menu labels and layout may change — always follow the current Help Center.', k: 0, d: 2, y: 600 }
      }),
      L.flow({
        label: 'SCREEN ANATOMY', kicker: 'SCREENER LAYOUT · SCHEMATIC', title: 'The parts of a screener page', per: 3, bh: 120, y0: 200, rg: 70,
        cues: Q([['Ini gambaran skematik bahagian utama halaman screener. Ia bukan tangkapan skrin sebenar.', 'This is a schematic of the main parts of a screener page. It is not an actual screenshot.'],
          ['Di bahagian atas: pemilih pasaran, nama screen yang disimpan, dan barisan filter.', 'At the top: the market selector, the saved screen name, and the row of filters.'],
          ['Di bawahnya: set lajur, contohnya Overview, Performance atau Technicals, yang menentukan data apa yang dipaparkan.', 'Below that: column sets, for example Overview, Performance or Technicals, which decide what data is displayed.'],
          ['Kemudian jadual hasil. Klik tajuk lajur untuk menyusun, dan klik ticker untuk membuka carta.', 'Then the results table. Click a column header to sort, and click a ticker to open the chart.'],
          ['Gunakan nama screen yang menerangkan setup, contohnya CMI Momentum MY, supaya mudah digunakan semula setiap minggu.', 'Use a screen name that describes the setup, for example CMI Momentum MY, so it is easy to reuse every week.']]),
        steps: [{ t: 'Market selector', s: 'MALAYSIA', c: C.elec, k: 1 }, { t: 'Saved screen name', s: 'e.g. CMI MOMENTUM MY', c: C.amber, k: 1, d: 1.2 }, { t: 'Filter row', s: 'ADD · EDIT · REMOVE', c: C.elec, k: 1, d: 2.4 }, { t: 'Column sets', s: 'OVERVIEW · PERFORMANCE · TECHNICALS', c: C.poi, k: 2 }, { t: 'Results table', s: 'SORT BY HEADER', c: C.bull, k: 3 }, { t: 'Open chart', s: 'CLICK TICKER', c: C.green, k: 3, d: 2 }],
        note: { t: 'Schematic for orientation only — not a TradingView screenshot.', k: 0, d: 1, y: 610 }
      }),
      L.bullets({
        label: 'COMMON MISTAKES', kicker: 'COMMON MISTAKES', title: 'Five ways traders misuse screeners', check: true,
        cues: Q([['Lima kesilapan biasa apabila menggunakan screener.', 'Five common mistakes when using screeners.'],
          ['Satu: membeli terus daripada senarai screener tanpa melihat carta.', 'One: buying straight from the screener list without looking at the chart.'],
          ['Dua: memilih saham dengan peratus kenaikan tertinggi, yang selalunya paling jauh daripada sokongan.', 'Two: choosing the stock with the highest percentage gain, which is often the furthest from support.'],
          ['Tiga: menukar parameter setiap hari sehingga hasil kelihatan menarik. Ini menjadikan proses tidak konsisten.', 'Three: changing parameters every day until the results look exciting. This makes the process inconsistent.'],
          ['Empat: mengabaikan kecairan. Lima: menganggap screener faham zon sokongan dan berita. Ia tidak.', 'Four: ignoring liquidity. Five: assuming the screener understands support zones and news. It does not.']]),
        items: [{ t: 'Buying straight from the list', x: 1, k: 1 }, { t: 'Picking the biggest % gainer', x: 1, k: 2 }, { t: 'Changing parameters daily', x: 1, k: 3 }, { t: 'Ignoring liquidity', x: 1, k: 4 }, { t: 'Assuming the screener sees zones & news', x: 1, k: 4, d: 2 }]
      }),
      L.summary({
        title: 'Three screeners — what to remember', size: 27,
        points: [{ t: 'Momentum · Breakout · Pullback — one question each', s: { t: 'Tiga screener, setiap satu menjawab soalan yang berbeza.', en: 'Three screeners, each answering a different question.' } },
          { t: 'Every parameter has a reason — and can be tested', s: { t: 'Setiap parameter ada sebab, dan boleh diuji.', en: 'Every parameter has a reason, and can be tested.' } },
          { t: 'Distance to 52-week high = (high − price) ÷ high × 100', s: { t: 'Jarak ke paras tertinggi 52 minggu ialah tinggi tolak harga, dibahagi tinggi, darab 100.', en: 'Distance to the 52-week high is the high minus price, divided by the high, times 100.' } },
          { t: 'Support zones & confirmation are manual work', s: { t: 'Zon sokongan dan pengesahan ialah kerja manual.', en: 'Support zones and confirmation are manual work.' } },
          { t: 'Save named screens — run the same process weekly', s: { t: 'Simpan screen dengan nama yang jelas, dan jalankan proses yang sama setiap minggu.', en: 'Save screens with clear names, and run the same process every week.' } }]
      }),
      L.kc({
        qs: [{ q: '52-week high RM2.50 · price RM2.40. Distance?', a: '(2.50 − 2.40) ÷ 2.50 × 100 = 4.00% — within a 5% breakout filter.', qs: { t: 'Soalan satu. Paras tertinggi 52 minggu RM2.50, harga RM2.40. Berapakah jaraknya?', en: 'Question one. The 52-week high is RM2.50, and price is RM2.40. What is the distance?' }, as: { t: 'Jawapan: 2.50 tolak 2.40, dibahagi 2.50, darab 100, sama dengan 4 peratus.', en: 'Answer: 2.50 minus 2.40, divided by 2.50, times 100, equals 4 percent.' } },
          { q: 'Can a screener find the support zone you drew?', a: 'No. Drawn zones are manual analysis. Use automated proxies, then check the chart.', qs: { t: 'Soalan dua. Bolehkah screener mencari zon sokongan yang anda lukis?', en: 'Question two. Can a screener find the support zone you drew?' }, as: { t: 'Tidak. Zon yang dilukis ialah analisis manual. Gunakan proksi automatik, kemudian semak carta.', en: 'No. Drawn zones are manual analysis. Use automated proxies, then check the chart.' } },
          { q: 'Why is the pullback RSI range lower (40–60)?', a: 'Momentum cools during a retracement; a strong-trend stock often holds above 40.', qs: { t: 'Soalan tiga. Kenapa julat RSI screener pullback lebih rendah?', en: 'Question three. Why is the RSI range for the pullback screener lower?' }, as: { t: 'Kerana momentum menyejuk semasa retracement, dan saham dalam trend kuat selalunya bertahan di atas 40.', en: 'Because momentum cools during a retracement, and a stock in a strong trend often holds above 40.' } }]
      }),
      E.map({ cur: '4.1B', next: '4.2', say: ['Seterusnya, dalam Video 4.2, kita gunakan screener ini dalam rutin hujung minggu profesional.', 'Next, in Video 4.2, we put these screeners to work in a professional weekend routine.'] }),
      L.refs({ items: [E.REF.tvScreener, E.REF.tvFilters, E.REF.tvWalk, E.REF.minervini, E.REF.oneil], say: { t: 'Rujukan untuk video ini dipaparkan di skrin. Sentiasa semak dokumentasi rasmi platform untuk maklumat terkini.', en: 'The references for this video are shown on screen. Always check the official platform documentation for current information.' } }),
      E.disclaimer({}),
      E.closing({ next: 'Next: Video 4.2 — The Professional Weekend Routine' })
    ]
  });
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
