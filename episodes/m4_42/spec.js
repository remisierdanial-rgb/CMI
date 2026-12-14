/* CMI Equity Series · Module 4 — VIDEO 4.2: The Professional Weekend Routine (brief §6) */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('../_lib.js');
  const E = typeof window !== 'undefined' ? window.E : require('../_eq.js');
  const Q = E.Q, C = { bull: '#26a69a', bear: '#ef5350', amber: '#e8b44c', blue: '#5b8def', liq: '#22d3ee', poi: '#8b7cf6', green: '#34d399', elec: '#2f80ff', text: '#f1f5fb', dim: '#5f6e86' };

  /* illustrative index (NOT actual FBM KLCI data) — points with 0 decimals */
  const iC = E.path([[0, 1480], [10, 1520], [16, 1495], [28, 1570], [34, 1548], [46, 1610], [52, 1592]], 81, .004).map(Math.round), iK = E.ohlc(iC, { seed: 82, wick: .004 }).map(c => c.map(Math.round));
  const iSup = 1545, iRes = 1615;
  /* multi-timeframe (fictional stock ABC) */
  const wC = E.path([[0, 0.95], [12, 1.10], [16, 1.04], [28, 1.38], [32, 1.30], [40, 1.56]], 91, .012), wK = E.ohlc(wC, { seed: 92, wick: .015 });
  const dC = E.path([[0, 1.40], [10, 1.58], [16, 1.50], [22, 1.59], [28, 1.51], [36, 1.58], [40, 1.56]], 93, .006), dK = E.ohlc(dC, { seed: 94 });
  const hC = E.path([[0, 1.53], [8, 1.51], [16, 1.555], [22, 1.545], [30, 1.575], [36, 1.565]], 95, .003), hK = E.ohlc(hC, { seed: 96, wick: .003 });
  /* weekly plan — fictional stock ABC (breakout) */
  const P = { cur: dC[dC.length - 1], sup: 1.48, res: 1.60, entry: 1.62, sl: 1.54 };
  P.risk = E.r2(P.entry - P.sl); P.t1 = E.r2(P.entry + 2 * P.risk); P.t2 = E.r2(P.entry + 3 * P.risk);
  E.chk(E.lo(dK, 36, 40) > P.sl && E.hi(dK, 0, 40) <= P.res + .005 && E.lo(dK, 10, 40) > P.sup && P.risk === 0.08 && P.t1 === 1.78 && P.t2 === 1.86, 'plan math');
  /* breadth (fictional) */
  const adv = 620, dec = 380, ad = (adv / dec).toFixed(2);

  const EPISODE = E.ep({
    id: 'm4_42', video: 'VIDEO 4.2', title: 'The Professional Weekend Routine',
    scenes: [
      L.title({
        kicker: 'VIDEO 4.2 · MODULE 4 · PRO STYLE & STRATEGY', title: 'The Professional<br>Weekend Routine', sub: 'Prepare on the weekend · execute on weekdays', subY: 360,
        cues: Q([['Selamat datang ke Video 4.2. Kita bina rutin persediaan hujung minggu yang boleh diulang setiap minggu.', 'Welcome to Video 4.2. We build a weekend preparation routine you can repeat every week.'],
          ['Prinsipnya mudah: sediakan pada hujung minggu, laksanakan pada hari dagangan.', 'The principle is simple: prepare on the weekend, execute on trading days.'],
          ['Kita lalui analisis top-down, semakan hasil screener, analisis carta pelbagai timeframe, dan kategori calon.', 'We go through top-down analysis, reviewing screener results, multi-timeframe chart analysis, and candidate categories.'],
          ['Akhirnya, kita sediakan pelan dagangan mingguan yang lengkap untuk setiap saham pilihan.', 'Finally, we prepare a complete weekly trading plan for every selected stock.']]),
        obj: [{ t: 'Why weekend preparation matters', k: 1 }, { t: 'Top-down: market → sector → stock', k: 2 }, { t: 'Review screeners & multi-timeframe charts', k: 2, d: 2 }, { t: 'Categorise candidates', k: 2, d: 3.5 }, { t: 'Write the weekly trading plan', k: 3 }]
      }),
      L.statement({
        label: 'CORE PRINCIPLE', kicker: 'CORE PRINCIPLE', text: 'Prepare on the weekend.<br><span style="color:#e8b44c">Execute on weekdays.</span>',
        cues: Q([['Ketika pasaran dibuka, harga bergerak pantas dan emosi mudah mengambil alih.', 'When the market is open, prices move fast and emotions take over easily.'],
          ['Pada hujung minggu, pasaran tutup. Tiada harga yang bergerak, jadi anda boleh berfikir dengan tenang dan objektif.', 'On the weekend, the market is closed. No prices are moving, so you can think calmly and objectively.'],
          ['Keputusan penting dibuat sebelum pasaran dibuka. Pada hari dagangan, tugas anda ialah melaksanakan pelan, bukan mencipta pelan baru.', 'Important decisions are made before the market opens. On trading days, your job is to execute the plan, not invent a new one.']]),
        subs: [{ t: 'Weekend = analysis without price pressure', k: 1 }, { t: 'Weekdays = execution of a written plan', k: 2 }]
      }),
      L.cards({
        label: 'WHY WEEKEND REVIEW MATTERS', kicker: 'WHY IT MATTERS', title: 'Five benefits of a structured weekend review', cols: 3, h: 210, tfs: 26, bfs: 20,
        cues: Q([['Kenapa semakan hujung minggu penting? Lima sebab.', 'Why does a weekend review matter? Five reasons.'],
          ['Satu, persediaan pasaran: anda tahu keadaan pasaran sebelum loceng pembukaan. Dua, mengelakkan keputusan emosi kerana pelan sudah ditulis.', 'One, market preparation: you know the market condition before the opening bell. Two, avoiding emotional decisions, because the plan is already written.'],
          ['Tiga, mengurangkan imbasan carta yang tidak perlu semasa waktu dagangan. Empat, peluang dikenal pasti lebih awal, termasuk paras masuk dan keluar.', 'Three, less unnecessary chart scanning during trading hours. Four, opportunities are identified early, including entry and exit levels.'],
          ['Lima, ia membina rutin dagangan mingguan yang berstruktur, yang boleh dinilai dan diperbaiki.', 'Five, it builds a structured weekly trading routine, which can be measured and improved.']]),
        cards: [{ t: 'Market preparation', b: 'Know the condition before the opening bell', k: 1 }, { t: 'Fewer emotional decisions', b: 'The plan is written before price moves', k: 1, d: 2.5 }, { t: 'Less random scanning', b: 'A short list replaces hundreds of charts', k: 2 }, { t: 'Opportunities found early', b: 'Entry, stop and targets prepared in advance', k: 2, d: 3 }, { t: 'A routine you can improve', b: 'Same steps each week → measurable process', k: 3 }]
      }),
      L.flow({
        label: 'TOP-DOWN ANALYSIS', kicker: 'TOP-DOWN ANALYSIS', title: 'Market → Sector → Stock', per: 3, bh: 150, y0: 220,
        cues: Q([['Rutin bermula dengan analisis top-down: daripada gambaran besar kepada butiran.', 'The routine starts with top-down analysis: from the big picture down to the details.'],
          ['Pasaran dahulu: adakah keadaan keseluruhan menyokong posisi beli?', 'Market first: does the overall condition support buying?'],
          ['Kemudian sektor: kumpulan industri mana yang lebih kuat daripada pasaran?', 'Then sector: which industry groups are stronger than the market?'],
          ['Akhirnya saham: saham mana yang lebih kuat daripada sektornya dan pasaran?', 'Finally the stock: which stocks are stronger than both their sector and the market?'],
          ['Kebanyakan saham cenderung bergerak bersama pasaran dan sektornya. Berdagang mengikut arah keseluruhan biasanya lebih mudah daripada melawannya.', 'Most stocks tend to move with the market and their sector. Trading with the overall direction is usually easier than fighting it.']]),
        steps: [{ t: 'Market', s: 'INDEX · BREADTH · SENTIMENT', c: C.elec, k: 1 }, { t: 'Sector', s: 'RELATIVE STRENGTH vs MARKET', c: C.poi, k: 2 }, { t: 'Stock', s: 'STRONGER THAN SECTOR & MARKET', c: C.amber, k: 3 }],
        note: { t: 'Each level filters the next: a strong stock in a strong sector, in a supportive market.', k: 4, y: 430 }
      }),
      E.chart({
        label: 'MARKET ANALYSIS · THE INDEX', kicker: 'STEP 1 · MARKET', title: 'Read the benchmark index first', cand: iK, dec: 0, extra: [iSup - 20, iRes + 15],
        ptitle: 'BENCHMARK INDEX · WEEKLY · ILLUSTRATIVE (NOT ACTUAL FBM KLCI DATA)', rev: [[iK.length - 1, 0, .3, .05]],
        side: { kicker: 'MARKET CHECKLIST', title: 'FBM KLCI & the broad market', items: [{ t: 'Trend: HH/HL or LH/LL?', c: C.bull, k: 1 }, { t: 'Major support & resistance', c: C.amber, k: 2 }, { t: 'Breadth: advancers vs decliners', c: C.elec, k: 3 }, { t: 'Global sentiment & major events', c: C.poi, k: 4 }] },
        cues: Q([['Langkah pertama: pasaran. Di Bursa Malaysia, penanda aras utama ialah indeks FBM KLCI. Carta ini ilustrasi sahaja, bukan data FBM KLCI sebenar.', 'Step one: the market. On Bursa Malaysia, the main benchmark is the FBM KLCI index. This chart is an illustration only, not actual FBM KLCI data.'],
          ['Tentukan trend keseluruhan. Dalam ilustrasi ini, indeks membentuk higher high dan higher low pada carta mingguan.', 'Determine the overall trend. In this illustration, the index forms higher highs and higher lows on the weekly chart.'],
          [`Tandakan sokongan dan rintangan utama. Di sini, sokongan sekitar ${iSup} mata dan rintangan sekitar ${iRes} mata.`, `Mark the major support and resistance. Here, support is around ${iSup} points and resistance around ${iRes} points.`],
          ['Kemudian semak market breadth, iaitu berapa banyak saham yang naik berbanding yang turun.', 'Then check market breadth, meaning how many stocks are rising compared with how many are falling.'],
          ['Akhir sekali, sentimen global: pasaran utama dunia, kadar faedah, mata wang dan harga komoditi. Kita perincikan ini dalam Video 4.5A.', 'Finally, global sentiment: major world markets, interest rates, currencies and commodity prices. We cover this in detail in Video 4.5A.']]),
        ann: (ch, S, C, A) => { ch.zone({ p1: iSup - 12, p2: iSup + 8, from: 10, to: 'end', c: C.bull, label: `SUPPORT ≈ ${iSup}`, lpos: 'below', at: A(2, .2) }); ch.zone({ p1: iRes - 8, p2: iRes + 10, from: 20, to: 'end', c: C.bear, label: `RESISTANCE ≈ ${iRes}`, at: A(2, 1) }); ch.marker({ i: E.argLo(iK, 12, 20), p: E.lo(iK, 12, 20), c: C.bull, t: 'HL', pos: 'below', at: A(1, .8) }); ch.marker({ i: E.argLo(iK, 30, 38), p: E.lo(iK, 30, 38), c: C.bull, t: 'HL', pos: 'below', at: A(1, 1.4) }); }
      }),
      L.calc({
        label: 'MARKET BREADTH', kicker: 'STEP 1 · MARKET BREADTH', title: 'Is the whole market participating?', h: 450, fs: 29,
        cues: Q([['Market breadth mengukur penyertaan: adakah kenaikan indeks disokong oleh kebanyakan saham, atau hanya beberapa saham besar?', 'Market breadth measures participation: is the index rise supported by most stocks, or only a few large ones?'],
          [`Contoh fiksyen: dalam seminggu, ${adv} saham naik dan ${dec} saham turun.`, `A fictional example: over a week, ${adv} stocks advance and ${dec} stocks decline.`],
          [`Nisbah advance decline ialah ${adv} dibahagi ${dec}, iaitu ${ad}. Lebih banyak saham naik daripada turun, jadi penyertaan luas.`, `The advance-decline ratio is ${adv} divided by ${dec}, which is ${ad}. More stocks are rising than falling, so participation is broad.`],
          ['Jika indeks naik tetapi lebih banyak saham turun, kenaikan itu sempit dan bergantung pada beberapa saham berwajaran besar. Ini tanda untuk lebih berhati-hati.', 'If the index rises but more stocks are falling, the rally is narrow and depends on a few heavyweight stocks. That is a sign to be more cautious.']]),
        ptitle: 'FICTIONAL EXAMPLE · ONE WEEK', lines: [{ t: `Advancing stocks  = ${adv}`, k: 1 }, { t: `Declining stocks  = ${dec}`, k: 1, d: 1.2 }, { t: `A/D ratio = ${adv} ÷ ${dec} = <span class="em">${ad}</span>`, k: 2 }, { t: '<span style="color:#9aa8be">&gt; 1 → more advancers (broad)</span>', k: 2, d: 3 }, { t: '<span style="color:#9aa8be">&lt; 1 → more decliners (narrow / weak)</span>', k: 2, d: 4 }],
        side: { kicker: 'DIVERGENCE WARNING', title: 'Index up, breadth down', items: [{ t: 'Rally carried by a few heavyweights', c: C.bear, k: 3 }, { t: 'Fewer stocks confirm the move', c: C.bear, k: 3, d: 2 }, { t: 'Be selective · reduce exposure', c: C.amber, k: 3, d: 4 }] }
      }),
      L.table({
        label: 'SECTOR ANALYSIS', kicker: 'STEP 2 · SECTOR', title: 'Which sectors are leading?', fs: 22,
        cues: Q([['Langkah kedua: sektor. Bursa Malaysia menerbitkan indeks bagi setiap sektor, jadi prestasi sektor boleh dibandingkan.', 'Step two: sectors. Bursa Malaysia publishes indices for each sector, so sector performance can be compared.'],
          ['Bandingkan prestasi setiap sektor dengan pasaran bagi tempoh yang sama, contohnya satu bulan. Angka dalam jadual ini adalah fiksyen.', 'Compare each sector\'s performance with the market over the same period, for example one month. The figures in this table are fictional.'],
          ['Relative strength sektor ialah prestasi sektor tolak prestasi pasaran. Positif bermaksud sektor itu mengatasi pasaran.', 'Sector relative strength is the sector\'s performance minus the market\'s performance. Positive means the sector is outperforming the market.'],
          ['Dalam contoh ini, teknologi dan pembinaan memimpin, manakala perladangan dan telekomunikasi ketinggalan.', 'In this example, technology and construction are leading, while plantation and telecommunications are lagging.'],
          ['Calon terbaik biasanya datang daripada sektor yang memimpin. Kepimpinan sektor boleh bertukar, jadi semak semula setiap minggu.', 'The best candidates usually come from leading sectors. Sector leadership can rotate, so recheck it every week.']]),
        cols: ['Sector', '1M performance', 'Market (index)', 'Relative strength', 'Reading'], colw: ['22%', '18%', '18%', '20%', '22%'], colColor: [null, null, '#5f6e86', '#e8b44c', null],
        rows: [['Technology', '+6.4%', '+1.5%', '+4.9', '<span style="color:#26a69a">Leading</span>'], ['Construction', '+4.1%', '+1.5%', '+2.6', '<span style="color:#26a69a">Leading</span>'], ['Banking', '+2.0%', '+1.5%', '+0.5', 'In line'], ['Healthcare', '+1.2%', '+1.5%', '−0.3', 'In line'], ['Consumer', '+0.6%', '+1.5%', '−0.9', 'Lagging'], ['Plantation', '−1.8%', '+1.5%', '−3.3', '<span style="color:#ef5350">Lagging</span>'], ['Telecommunications', '−2.2%', '+1.5%', '−3.7', '<span style="color:#ef5350">Lagging</span>']],
        rowK: [[1, 1], [1, 1.4], [1, 1.8], [1, 2.2], [1, 2.6], [1, 3], [1, 3.4]], note: { t: 'FICTIONAL FIGURES · Relative strength = sector % − market % (percentage points)', k: 2, d: 2, y: 740 }
      }),
      L.calc({
        label: 'STOCK RELATIVE STRENGTH', kicker: 'STEP 3 · STOCK', title: 'Stronger than its sector — and the market', h: 460, fs: 29,
        cues: Q([['Langkah ketiga: saham. Kita cari saham yang lebih kuat daripada sektornya dan pasaran.', 'Step three: the stock. We look for stocks that are stronger than their sector and the market.'],
          ['Contoh fiksyen: dalam sebulan, pasaran naik 1.5 peratus, sektor teknologi naik 6.4 peratus, dan saham ABC naik 12 peratus.', 'A fictional example: over one month, the market rises 1.5 percent, the technology sector rises 6.4 percent, and stock ABC rises 12 percent.'],
          ['ABC mengatasi pasaran sebanyak 10.5 mata peratusan, dan mengatasi sektornya sebanyak 5.6 mata peratusan.', 'ABC outperforms the market by 10.5 percentage points, and outperforms its sector by 5.6 percentage points.'],
          ['Inilah idea relative strength yang ditekankan oleh William O\'Neil dan Mark Minervini: pemimpin pasaran biasanya menunjukkan kekuatan lebih awal.', 'This is the relative strength idea emphasised by William O\'Neil and Mark Minervini: market leaders usually show strength early.'],
          ['Tetapi kekuatan relatif ialah pemerhatian sejarah. Ia tidak menjamin saham itu terus mengatasi pasaran.', 'But relative strength is a historical observation. It does not guarantee the stock will keep outperforming.']]),
        ptitle: 'FICTIONAL EXAMPLE · ONE MONTH', lines: [{ t: 'Market (index)   +1.5%', k: 1 }, { t: 'Sector (tech)    +6.4%', k: 1, d: 1.5 }, { t: 'Stock ABC       <span class="em">+12.0%</span>', k: 1, d: 3 }, { t: 'vs market = 12.0 − 1.5 = <span style="color:#26a69a">+10.5 pts</span>', k: 2 }, { t: 'vs sector = 12.0 − 6.4 = <span style="color:#26a69a">+5.6 pts</span>', k: 2, d: 2.5 }],
        side: { kicker: 'RELATIVE STRENGTH', title: 'Leader, not laggard', items: [{ t: 'Outperforms sector & market', c: C.green, k: 2, d: 4 }, { t: "O'Neil & Minervini: leaders show strength early", c: C.amber, k: 3 }, { t: 'Historical — not a guarantee', c: C.bear, k: 4 }] }
      }),
      L.sop({
        label: 'REVIEW SCREENER RESULTS', kicker: 'REVIEW SCREENER RESULTS', title: 'From screener output to a shortlist', cols: 2, fs: 24, h: 96,
        cues: Q([['Seterusnya, semak hasil screener yang telah disimpan dalam Video 4.1B.', 'Next, review the saved screener results from Video 4.1B.'],
          ['Buka setiap screen yang disimpan dan lihat senarai hasilnya. Buang calon yang tidak sesuai, contohnya saham yang ada pengumuman korporat besar yang belum anda faham.', 'Open each saved screen and look at its results. Remove unsuitable candidates, for example stocks with a major corporate announcement you do not yet understand.'],
          ['Bandingkan kecairan dan aktiviti dagangan. Utamakan saham dengan volume yang konsisten, bukan satu lonjakan sahaja.', 'Compare liquidity and trading activity. Prefer stocks with consistent volume, not a single spike.'],
          ['Kenal pasti saham dengan struktur harga yang kuat dan kemas, kemudian senarai pendekkan calon terbaik.', 'Identify stocks with a strong, clean price structure, then shortlist the best candidates.'],
          ['Jangan pilih saham hanya berdasarkan peratus kenaikan. Kenaikan terbesar selalunya paling jauh daripada sokongan, jadi stop-loss menjadi lebih luas dan risiko lebih besar.', 'Do not choose stocks on percentage gain alone. The biggest gainers are often furthest from support, so the stop-loss becomes wider and the risk larger.']]),
        steps: [{ t: 'Open saved screeners', k: 1 }, { t: 'Review the filtered results', k: 1, d: 1.5 }, { t: 'Remove unsuitable candidates', k: 1, d: 3 }, { t: 'Compare liquidity & activity', k: 2 }, { t: 'Identify strong, clean structure', k: 3 }, { t: 'Shortlist the best few', k: 3, d: 2, hl: true }],
        note: { t: '⚠ Biggest % gain ≠ best candidate — far from support means a wider stop and more risk.', k: 4, y: 520 }
      }),
      E.multi({
        label: 'MULTI-TIMEFRAME ANALYSIS', kicker: 'INDIVIDUAL CHART ANALYSIS', title: 'One stock, three timeframes', h: 470,
        cues: Q([['Untuk setiap calon, lakukan analisis pelbagai timeframe.', 'For each candidate, carry out multi-timeframe analysis.'],
          ['Carta mingguan memberi konteks: trend utama, struktur jangka panjang, dan sokongan serta rintangan utama. Di sini, ABC dalam uptrend.', 'The weekly chart gives context: the major trend, long-term structure, and major support and resistance. Here, ABC is in an uptrend.'],
          ['Carta harian menunjukkan struktur setup: konsolidasi, breakout atau pullback. Di sini, harga berkonsolidasi di bawah rintangan sekitar RM1.60.', 'The daily chart shows the setup structure: consolidation, breakout or pullback. Here, price is consolidating below resistance around RM1.60.'],
          ['Carta 4 jam atau 1 jam membantu memperhalusi masa masuk dan melihat pengesahan jangka pendek.', 'The 4-hour or 1-hour chart helps refine the entry timing and see short-term confirmation.'],
          ['Peraturannya: timeframe tinggi memberi konteks, timeframe rendah membantu pelaksanaan. Jangan biarkan carta kecil membatalkan gambaran besar.', 'The rule: higher timeframes give context, lower timeframes help execution. Do not let a small chart override the big picture.']]),
        panels: [{ cand: wK, title: 'WEEKLY · MAJOR TREND', k: 1, tag: 'CONTEXT · UPTREND', tagc: C.bull, td: 2 },
          { cand: dK, title: 'DAILY · SETUP', k: 2, tag: 'CONSOLIDATION BELOW RM1.60', tagc: C.amber, td: 2, ann: (ch, S, C, A) => ch.zone({ p1: 1.585, p2: 1.605, from: 6, to: 'end', c: C.bear, at: A(2, 1.5) }) },
          { cand: hK, title: '1H · ENTRY REFINEMENT', k: 3, tag: 'TIMING · CONFIRMATION', tagc: C.elec, td: 2, dec: 3 }]
      }),
      L.cards({
        label: 'CATEGORISE CANDIDATES', kicker: 'CATEGORISE', title: 'Four categories for every candidate', cols: 2, h: 230, tfs: 30, bfs: 22,
        cues: Q([['Selepas analisis carta, masukkan setiap calon ke dalam satu daripada empat kategori.', 'After chart analysis, place every candidate into one of four categories.'],
          ['Breakout candidate: harga berkonsolidasi di bawah rintangan yang jelas. Pullback candidate: uptrend yang sedang menarik balik ke sokongan.', 'Breakout candidate: price consolidating below clear resistance. Pullback candidate: an uptrend retracing towards support.'],
          ['Momentum candidate: saham yang sedang bergerak kuat dengan struktur yang masih sihat.', 'Momentum candidate: a stock moving strongly with a structure that is still healthy.'],
          ['Avoid atau Monitor: saham yang menarik tetapi belum ada setup yang jelas, atau risikonya terlalu besar sekarang.', 'Avoid or Monitor: a stock that is interesting but has no clear setup yet, or where the risk is too large right now.'],
          ['Tidak setiap saham layak didagangkan segera. Menunggu juga satu keputusan profesional.', 'Not every stock deserves an immediate trade. Waiting is also a professional decision.']]),
        cards: [{ n: '01', t: 'Breakout candidate', b: 'Tight consolidation below clear resistance', c: C.amber, k: 1 }, { n: '02', t: 'Pullback candidate', b: 'Uptrend retracing towards support', c: C.bull, k: 1, d: 3 }, { n: '03', t: 'Momentum candidate', b: 'Strong move · healthy structure', c: C.elec, k: 2 }, { n: '04', t: 'Avoid / Monitor', b: 'No clear setup yet · or risk too large', c: C.bear, k: 3 }],
        note: { t: 'Not every stock deserves an immediate trade.', k: 4 }
      }),
      E.chart({
        label: 'WEEKLY PLAN · CHART', kicker: 'WEEKLY TRADING PLAN', title: 'Stock ABC — mapping the levels', cand: dK, extra: [P.t1, 1.46], rev: [[dK.length - 1, 0, .1, .03]],
        ptitle: 'STOCK ABC · DAILY · FICTIONAL ILLUSTRATION',
        side: { kicker: 'PLAN · BREAKOUT', title: 'Levels before the week opens', calc: [{ t: `Current  ${E.RM(P.cur)}`, k: 0, d: 1 }, { t: `Support  <span style="color:#26a69a">${E.RM(P.sup)}</span>`, k: 1 }, { t: `Resist.  <span style="color:#ef5350">${E.RM(P.res)}</span>`, k: 1, d: 1.5 }, { t: `Entry    <span class="em">${E.RM(P.entry)}</span>`, k: 2 }, { t: `Stop     <span style="color:#ef5350">${E.RM(P.sl)}</span>`, k: 3 }, { t: `Target 1 <span style="color:#26a69a">${E.RM(P.t1)}</span>`, k: 4 }, { t: `Target 2 <span style="color:#26a69a">${E.RM(P.t2)}</span>`, k: 4, d: 1.5 }], cy: 160, lh: 50 },
        cues: Q([['Sekarang kita tulis pelan dagangan mingguan untuk satu saham fiksyen, ABC, dalam kategori breakout.', 'Now we write the weekly trading plan for one fictional stock, ABC, in the breakout category.'],
          [`Harga semasa ${E.RM(P.cur)}. Sokongan di ${E.RM(P.sup)}, dan rintangan di ${E.RM(P.res)}.`, `The current price is ${E.RM(P.cur)}. Support is at ${E.RM(P.sup)}, and resistance at ${E.RM(P.res)}.`],
          [`Potensi entry di ${E.RM(P.entry)}, hanya jika harga menembusi dan diterima di atas rintangan ${E.RM(P.res)}.`, `The potential entry is ${E.RM(P.entry)}, only if price breaks out and is accepted above the ${E.RM(P.res)} resistance.`],
          [`Stop-loss di ${E.RM(P.sl)}, kembali di dalam julat, di bawah low kecil terkini. Risiko sesaham ialah ${E.RM(P.risk)}.`, `The stop-loss is at ${E.RM(P.sl)}, back inside the range, below the latest minor low. Risk per share is ${E.RM(P.risk)}.`],
          [`Sasaran pertama ${E.RM(P.t1)}, iaitu 2 kali risiko. Sasaran kedua ${E.RM(P.t2)}, iaitu 3 kali risiko.`, `Target one is ${E.RM(P.t1)}, two times the risk. Target two is ${E.RM(P.t2)}, three times the risk.`]]),
        ann: (ch, S, C, A) => {
          ch.hline({ p: P.sup, c: C.bull, label: `SUPPORT ${E.f2(P.sup)}`, at: A(1, .3), side: 'left', from: 0 });
          ch.hline({ p: P.res, c: C.bear, label: `RESISTANCE ${E.f2(P.res)}`, at: A(1, 1), side: 'left', from: 0 });
          ch.hline({ p: P.entry, c: C.text, label: `ENTRY ${E.f2(P.entry)} (if accepted above)`, at: A(2, .3), solid: true, from: 30 });
          ch.hline({ p: P.sl, c: C.bear, label: `STOP ${E.f2(P.sl)}`, at: A(3, .3), solid: true, from: 30 });
          ch.hline({ p: P.t1, c: C.bull, label: `T1 ${E.f2(P.t1)} · 2R`, at: A(4, .2), solid: true, from: 30 });
          ch.hline({ p: P.t2, c: C.bull, label: `T2 ${E.f2(P.t2)} · 3R`, at: A(4, 1.5), from: 30 });
        }
      }),
      E.record({
        label: 'WEEKLY PLAN · RECORD', kicker: 'WEEKLY TRADING PLAN', title: 'The complete plan record — Stock ABC', ptitle: 'FICTIONAL EDUCATIONAL EXAMPLE', ncol: 2, h: 560, lh: 64,
        cues: Q([['Inilah rekod pelan yang lengkap. Setiap medan mempunyai tujuan.', 'Here is the complete plan record. Every field has a purpose.'],
          [`Invalidation level ialah syarat yang membatalkan idea dagangan: contohnya, harga ditutup di bawah ${E.RM(P.sup)} sebelum breakout berlaku.`, `The invalidation level is the condition that cancels the trade idea: for example, price closing below ${E.RM(P.sup)} before the breakout happens.`],
          [`Nisbah risk-to-reward: risiko ${E.RM(P.risk)}, ganjaran ke sasaran pertama ${E.RM(P.t1 - P.entry)}. Ini 1 berbanding 2. Ke sasaran kedua, 1 berbanding 3.`, `The risk-to-reward ratio: risk ${E.RM(P.risk)}, reward to target one ${E.RM(P.t1 - P.entry)}. That is 1 to 2. To target two, 1 to 3.`],
          ['Pelan ditulis sebelum minggu bermula. Jika syarat entry tidak dipenuhi, tiada dagangan. Itu juga pelan yang berjaya dilaksanakan.', 'The plan is written before the week begins. If the entry condition is not met, there is no trade. That is also a plan executed successfully.']]),
        rows: [['Counter', 'ABC (fictional)', null, 0], ['Current price', E.RM(P.cur), null, 0, .3], ['Support', E.RM(P.sup), '#26a69a', 0, .6], ['Resistance', E.RM(P.res), '#ef5350', 0, .9], ['Potential entry', E.RM(P.entry) + ' · on acceptance', '#e8b44c', 0, 1.2],
          ['Stop loss', E.RM(P.sl), '#ef5350', 0, 1.5], ['Target 1', E.RM(P.t1), '#26a69a', 0, 1.8], ['Target 2', E.RM(P.t2), '#26a69a', 0, 2.1], ['Invalidation', `Close < ${E.RM(P.sup)} pre-breakout`, '#ef5350', 1, 0, [2, 0]], ['Risk-to-reward', '1 : 2 (T1) · 1 : 3 (T2)', '#e8b44c', 2, 0, [3, 0]]],
        note: { t: `RR: risk ${E.RM(P.entry)} − ${E.RM(P.sl)} = ${E.RM(P.risk)} · T1 reward ${E.RM(P.t1 - P.entry)} = 2R · T2 reward ${E.RM(P.t2 - P.entry)} = 3R`, k: 2, d: 2 }
      }),
      L.table({
        label: 'THE 2-HOUR WORKFLOW', kicker: 'WEEKEND ROUTINE · DEMONSTRATION', title: 'A practical 2-hour weekend workflow', fs: 22,
        cues: Q([['Berikut contoh aliran kerja hujung minggu selama dua jam. Masa ini ialah panduan; sesuaikan dengan bilangan calon anda.', 'Here is an example two-hour weekend workflow. The timings are a guide; adjust them to the number of candidates you have.'],
          ['Lima belas minit untuk gambaran pasaran, dan lima belas minit untuk analisis sektor.', 'Fifteen minutes for the market overview, and fifteen minutes for sector analysis.'],
          ['Dua puluh minit untuk menyemak hasil screener, dan empat puluh minit untuk analisis carta individu, bahagian yang paling penting.', 'Twenty minutes to review screener results, and forty minutes for individual chart analysis, the most important part.'],
          ['Lima belas minit untuk menyediakan watchlist, dan lima belas minit terakhir untuk menulis pelan dagangan. Jumlahnya 120 minit.', 'Fifteen minutes to prepare the watchlist, and the final fifteen minutes to write the trading plans. The total is 120 minutes.']]),
        cols: ['Block', 'Task', 'Output', 'Time'], colw: ['10%', '32%', '42%', '16%'], colColor: ['#e8b44c', null, '#9aa8be', '#e8b44c'],
        rows: [['1', 'Market overview', 'Trend · breadth · key levels', '15 min'], ['2', 'Sector analysis', 'Leading & lagging sectors', '15 min'], ['3', 'Screener review', 'Raw shortlist', '20 min'], ['4', 'Individual chart analysis', 'Weekly · daily · 4H/1H notes', '40 min'], ['5', 'Watchlist preparation', 'Four categories', '15 min'], ['6', 'Trading plan', 'Entry · stop · targets · RR', '15 min']],
        rowK: [[1, 0], [1, 2], [2, 0], [2, 2.5], [3, 0], [3, 2.5]], note: { t: 'Total = 15 + 15 + 20 + 40 + 15 + 15 = <b style="color:#e8b44c">120 minutes</b>', k: 3, d: 4, y: 700 }
      }),
      L.bullets({
        label: 'PROFESSIONAL INSIGHT', kicker: 'PROFESSIONAL INSIGHT', title: 'Making the routine work', check: true,
        cues: Q([['Beberapa panduan supaya rutin ini berkesan.', 'A few guidelines to make this routine work.'],
          ['Tulis semuanya. Pelan yang hanya ada dalam kepala mudah berubah apabila harga bergerak.', 'Write everything down. A plan that lives only in your head changes easily once price moves.'],
          ['Hadkan bilangan saham. Lima hingga sepuluh calon yang dianalisis dengan baik lebih berguna daripada lima puluh yang dilihat sepintas lalu.', 'Limit the number of stocks. Five to ten well-analysed candidates are more useful than fifty glanced at.'],
          ['Jika pasaran lemah dan breadth negatif, kurangkan bilangan dagangan atau saiz posisi. Pelan juga boleh berkata: minggu ini kita lebih defensif.', 'If the market is weak and breadth is negative, reduce the number of trades or the position size. A plan can also say: this week we are more defensive.'],
          ['Elakkan tip rawak. Jika satu saham tidak melalui proses anda, ia tidak masuk ke pelan anda.', 'Avoid random tips. If a stock has not gone through your process, it does not go into your plan.']]),
        items: [{ t: 'Write everything down', k: 1 }, { t: 'Few candidates, analysed well', k: 2 }, { t: 'Weak market → fewer or smaller trades', k: 3 }, { t: 'No process, no trade — ignore random tips', k: 4 }]
      }),
      L.summary({
        title: 'Weekend routine — what to remember', size: 27,
        points: [{ t: 'Prepare on the weekend · execute on weekdays', s: { t: 'Sediakan pada hujung minggu, laksanakan pada hari dagangan.', en: 'Prepare on the weekend, execute on weekdays.' } },
          { t: 'Top-down: market → sector → stock', s: { t: 'Analisis top-down: pasaran, sektor, kemudian saham.', en: 'Top-down analysis: market, sector, then stock.' } },
          { t: 'Relative strength = performance vs benchmark', s: { t: 'Relative strength ialah prestasi berbanding penanda aras.', en: 'Relative strength is performance compared with a benchmark.' } },
          { t: 'Weekly = context · Daily = setup · 4H/1H = timing', s: { t: 'Mingguan untuk konteks, harian untuk setup, 4 jam dan 1 jam untuk masa masuk.', en: 'Weekly for context, daily for the setup, 4-hour and 1-hour for timing.' } },
          { t: 'Every candidate gets a category and a written plan', s: { t: 'Setiap calon diberi kategori dan pelan bertulis.', en: 'Every candidate gets a category and a written plan.' } }]
      }),
      L.kc({
        qs: [{ q: 'Advancers 300 · decliners 600. A/D ratio and meaning?', a: '300 ÷ 600 = 0.50 — more decliners; participation is weak.', qs: { t: 'Soalan satu. 300 saham naik, 600 saham turun. Berapakah nisbah advance decline, dan apa maksudnya?', en: 'Question one. 300 stocks advance and 600 decline. What is the advance-decline ratio, and what does it mean?' }, as: { t: 'Jawapan: 300 dibahagi 600 sama dengan 0.50. Lebih banyak saham turun, jadi penyertaan lemah.', en: 'Answer: 300 divided by 600 equals 0.50. More stocks are falling, so participation is weak.' } },
          { q: 'Market +2% · sector +3% · stock +1%. Strong candidate?', a: 'No — the stock lags both its sector and the market.', qs: { t: 'Soalan dua. Pasaran naik 2 peratus, sektor 3 peratus, saham 1 peratus. Adakah ini calon kuat?', en: 'Question two. The market is up 2 percent, the sector 3 percent, and the stock 1 percent. Is this a strong candidate?' }, as: { t: 'Tidak. Saham ini ketinggalan berbanding sektor dan pasaran.', en: 'No. The stock is lagging both its sector and the market.' } },
          { q: 'Entry RM2.00 · stop RM1.90. Target for 1 : 2?', a: 'Risk RM0.10 → reward RM0.20 → target RM2.20.', qs: { t: 'Soalan tiga. Entry RM2.00, stop RM1.90. Berapakah sasaran untuk nisbah 1 berbanding 2?', en: 'Question three. Entry is RM2.00 and the stop is RM1.90. What is the target for a 1 to 2 ratio?' }, as: { t: 'Risiko RM0.10, jadi ganjaran RM0.20, dan sasaran ialah RM2.20.', en: 'Risk is RM0.10, so the reward is RM0.20, and the target is RM2.20.' } }]
      }),
      E.map({ cur: '4.2', next: '4.3A', say: ['Seterusnya, dalam Video 4.3A, kita perincikan candle mingguan dan paras tertinggi 52 minggu.', 'Next, in Video 4.3A, we look closely at weekly candles and the 52-week high.'] }),
      L.refs({ items: [E.REF.bursa, E.REF.oneil, E.REF.minervini, E.REF.weinstein, E.REF.elder], say: { t: 'Rujukan untuk video ini dipaparkan di skrin. Sentiasa semak sumber rasmi Bursa Malaysia untuk maklumat terkini.', en: 'The references for this video are shown on screen. Always check official Bursa Malaysia sources for current information.' } }),
      E.disclaimer({}),
      E.closing({ next: 'Next: Video 4.3A — Weekly Candles & the 52-Week High' })
    ]
  });
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
