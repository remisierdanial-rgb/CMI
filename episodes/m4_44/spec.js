/* CMI Equity Series · Module 4 — VIDEO 4.4: Building a Professional Stock Watchlist (brief §8) */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('../_lib.js');
  const E = typeof window !== 'undefined' ? window.E : require('../_eq.js');
  const Q = E.Q, C = { bull: '#26a69a', bear: '#ef5350', amber: '#e8b44c', blue: '#5b8def', liq: '#22d3ee', poi: '#8b7cf6', green: '#34d399', elec: '#2f80ff', text: '#f1f5fb', dim: '#5f6e86' };
  /* brief §8 D example (fictional): */
  const W = { cur: 1.50, sup: 1.42, res: 1.60, entry: 1.52, sl: 1.46, t1: 1.65, t2: 1.72 };
  W.risk = E.r2(W.entry - W.sl); W.r1 = E.r2(W.t1 - W.entry); W.r2 = E.r2(W.t2 - W.entry); W.rr1 = (W.r1 / W.risk).toFixed(2); W.rr2 = (W.r2 / W.risk).toFixed(2);
  E.chk(W.risk === 0.06 && W.r1 === 0.13 && W.r2 === 0.2 && W.rr1 === '2.17' && W.rr2 === '3.33', 'watchlist math');
  /* chart for ABC around those levels (fictional) */
  const aK = E.ohlc(E.path([[0, 1.28], [14, 1.58], [20, 1.45], [28, 1.585], [34, 1.445], [40, 1.50]], 301, .006), { seed: 302 }).map(c => [c[0], Math.min(c[1], 1.60), Math.max(c[2], 1.42), c[3]]).map(c => [c[0], Math.max(c[0], c[1], c[3]), Math.min(c[0], c[2], c[3]), c[3]].map(E.r2));
  E.chk(aK[aK.length - 1][3] === W.cur && E.hi(aK) <= W.res && E.lo(aK, 10) >= W.sup, 'ABC chart levels');
  /* failed breakout for maintenance (fictional) */
  const fK = aK.slice(0, 36).concat([[1.47, 1.53, 1.47, 1.52], [1.52, 1.59, 1.51, 1.58], [1.58, 1.64, 1.57, 1.63], [1.63, 1.64, 1.55, 1.56], [1.56, 1.57, 1.44, 1.45]]);
  fK[36][0] = fK[35][3]; fK[36] = [fK[36][0], Math.max(...fK[36]), Math.min(...fK[36]), fK[36][3]];

  const EPISODE = E.ep({
    id: 'm4_44', video: 'VIDEO 4.4', title: 'Building a Professional Stock Watchlist',
    scenes: [
      L.title({
        kicker: 'VIDEO 4.4 · MODULE 4 · PRO STYLE & STRATEGY', title: 'Building a Professional<br>Stock Watchlist', sub: 'Categories · selection · records · alerts · maintenance', subY: 360, tfs: 70,
        cues: Q([['Selamat datang ke Video 4.4. Kita sudah ada calon daripada screener dan analisis hujung minggu.', 'Welcome to Video 4.4. We already have candidates from our screeners and weekend analysis.'],
          ['Sekarang kita susun calon itu ke dalam watchlist profesional, dengan kategori dan maklumat yang jelas.', 'Now we organise those candidates into a professional watchlist, with clear categories and information.'],
          ['Kita juga belajar menggunakan price alert, supaya pasaran memberitahu anda apabila harga sampai ke paras penting.', 'We also learn to use price alerts, so the market tells you when price reaches an important level.'],
          ['Akhir sekali, kita bincangkan cara menyelenggara watchlist setiap minggu.', 'Finally, we discuss how to maintain the watchlist every week.']]),
        obj: [{ t: 'Watchlist vs screener', k: 1 }, { t: 'Four professional categories', k: 1, d: 1.5 }, { t: 'Company vs stock vs entry', k: 1, d: 3 }, { t: 'TradingView watchlists & alerts', k: 2 }, { t: 'Weekly maintenance rules', k: 3 }]
      }),
      L.table({
        label: 'WATCHLIST VS SCREENER', kicker: 'DEFINITION', title: 'A watchlist is a curated shortlist', fs: 22,
        cues: Q([['Watchlist ialah senarai pendek saham yang telah anda pilih untuk dipantau secara aktif.', 'A watchlist is a short list of stocks you have chosen to monitor actively.'],
          ['Bezanya dengan screener: screener ialah penapis automatik yang hasilnya berubah setiap kali data berubah. Watchlist dipilih oleh anda selepas analisis.', 'The difference from a screener: a screener is an automatic filter whose results change whenever the data changes. A watchlist is chosen by you, after analysis.'],
          ['Screener menjawab: siapa yang layak dilihat? Watchlist menjawab: siapa yang saya pantau, dan pada paras mana saya bertindak?', 'A screener answers: who is worth looking at? A watchlist answers: who am I monitoring, and at what level will I act?'],
          ['Kerana itu, setiap saham dalam watchlist profesional disertai paras dan status, bukan sekadar nama.', 'That is why every stock in a professional watchlist comes with levels and a status, not just a name.']]),
        cols: ['', 'Screener', 'Watchlist'], colw: ['22%', '39%', '39%'], colColor: [null, '#5b8def', '#e8b44c'],
        rows: [['Built by', 'Automated rules', 'You, after chart analysis'], ['Changes', 'Every time data updates', 'When you update it'], ['Size', 'Can be dozens', 'Short — typically a handful'], ['Contains', 'Tickers & metrics', 'Tickers + levels + plan + status']],
        rowK: [1, 1, [2, 0], 3]
      }),
      L.cards({
        label: 'WHY A SHORTLIST', kicker: 'WHY PROFESSIONALS KEEP A SHORTLIST', title: 'Focus is a trading edge you control', cols: 3, h: 230, tfs: 26, bfs: 20,
        cues: Q([['Kenapa trader profesional menyimpan senarai pendek?', 'Why do professional traders keep a short list?'],
          ['Pertama, fokus. Anda boleh memantau lima saham dengan teliti, tetapi bukan lima puluh.', 'First, focus. You can monitor five stocks carefully, but not fifty.'],
          ['Kedua, kesediaan. Paras masuk, stop-loss dan sasaran sudah ditentukan, jadi anda boleh bertindak tanpa panik.', 'Second, readiness. Entry, stop-loss and targets are already defined, so you can act without panic.'],
          ['Ketiga, disiplin. Jika saham tiada dalam watchlist, anda tidak berdagang saham itu secara spontan.', 'Third, discipline. If a stock is not on the watchlist, you do not trade it on impulse.']]),
        cards: [{ t: 'Focus', b: 'Monitor a few stocks well, not many stocks badly', c: C.elec, k: 1 }, { t: 'Readiness', b: 'Levels defined in advance → act without panic', c: C.amber, k: 2 }, { t: 'Discipline', b: 'Not on the list → no impulsive trade', c: C.bull, k: 3 }]
      }),
      L.cards({
        label: 'FOUR WATCHLISTS', kicker: 'FOUR PROFESSIONAL CATEGORIES', title: 'Four watchlists, four purposes', cols: 2, h: 250, tfs: 30, bfs: 21,
        cues: Q([['Kita bina empat watchlist yang berbeza, setiap satu dengan kriteria yang jelas.', 'We build four separate watchlists, each with clear criteria.'],
          ['Breakout watchlist: saham yang berkonsolidasi di bawah rintangan yang jelas, dengan trend naik dan volume yang sihat.', 'Breakout watchlist: stocks consolidating below clear resistance, in an uptrend with healthy volume.'],
          ['Pullback watchlist: saham dalam uptrend yang sedang menarik balik ke zon sokongan.', 'Pullback watchlist: stocks in an uptrend that are retracing towards a support zone.'],
          ['Momentum watchlist: saham yang sedang bergerak kuat dengan struktur yang sihat, tetapi memerlukan titik masuk dengan risiko yang munasabah.', 'Momentum watchlist: stocks moving strongly with a healthy structure, but which need an entry point with reasonable risk.'],
          ['Avoid atau Monitor: saham yang menarik tetapi belum bersedia, contohnya terlalu jauh daripada sokongan, ada berita yang belum jelas, atau struktur yang rosak.', 'Avoid or Monitor: stocks that are interesting but not ready, for example too far from support, with unclear news, or a damaged structure.']]),
        cards: [{ n: 'WATCHLIST 1', t: 'Breakout', b: 'Uptrend · tight base below clear resistance · healthy volume', c: C.amber, k: 1 }, { n: 'WATCHLIST 2', t: 'Pullback', b: 'Uptrend intact · retracing into a support zone', c: C.bull, k: 2 }, { n: 'WATCHLIST 3', t: 'Momentum', b: 'Strong move · healthy structure · needs a low-risk entry', c: C.elec, k: 3 }, { n: 'WATCHLIST 4', t: 'Avoid / Monitor', b: 'Extended · unclear news · damaged structure', c: C.bear, k: 4 }]
      }),
      L.table({
        label: 'SELECTION CRITERIA', kicker: 'STOCK SELECTION CRITERIA', title: 'Six questions before a stock joins the list', fs: 22,
        cues: Q([['Sebelum saham masuk ke watchlist, nilai enam perkara.', 'Before a stock joins the watchlist, assess six things.'],
          ['Trend: adakah trend utama menyokong setup? Kecairan: bolehkah anda masuk dan keluar dengan mudah?', 'Trend: does the major trend support the setup? Liquidity: can you get in and out easily?'],
          ['Momentum: adakah saham menunjukkan kekuatan? Lokasi harga: adakah harga dekat dengan paras yang bermakna, seperti sokongan atau rintangan?', 'Momentum: is the stock showing strength? Price location: is price near a meaningful level, such as support or resistance?'],
          ['Risiko: di mana stop-loss yang logik, dan berapa jauh? Potensi ganjaran: adakah ruang ke sasaran cukup berbanding risiko?', 'Risk: where is the logical stop-loss, and how far away is it? Potential reward: is there enough room to the target compared with the risk?']]),
        cols: ['Criterion', 'Question to ask', 'Red flag'], colw: ['20%', '46%', '34%'], colColor: ['#e8b44c', null, '#ef5350'],
        rows: [['Trend', 'Does the major trend support the setup?', 'Against the weekly trend'], ['Liquidity', 'Can I enter and exit easily?', 'Thin volume · wide spread'], ['Momentum', 'Is the stock showing strength?', 'Lagging sector & market'], ['Price location', 'Is price near a meaningful level?', 'Mid-range · no reference'], ['Risk', 'Where is the logical stop, and how far?', 'Stop too far to size sensibly'], ['Potential reward', 'Is there room to the target vs the risk?', 'Resistance just overhead']],
        rowK: [[1, 0], [1, 2.5], [2, 0], [2, 3], [3, 0], [3, 3]]
      }),
      L.cards({
        label: 'COMPANY · STOCK · ENTRY', kicker: 'THREE DIFFERENT THINGS', title: 'Good company ≠ strong stock ≠ good entry', cols: 3, h: 300, tfs: 28, bfs: 21,
        cues: Q([['Satu konsep penting: syarikat yang baik, saham yang kuat, dan peluang masuk yang baik ialah tiga perkara berbeza.', 'An important concept: a good company, a strong stock, and a good entry opportunity are three different things.'],
          ['Syarikat yang baik ialah perniagaan yang kukuh. Tetapi sahamnya boleh bergerak mendatar atau jatuh untuk tempoh yang lama.', 'A good company is a solid business. But its share price can move sideways or fall for a long time.'],
          ['Saham yang kuat ialah saham yang harganya menunjukkan permintaan dan momentum. Ia mungkin bukan syarikat terbaik.', 'A strong stock is one whose price shows demand and momentum. It may not be the best company.'],
          ['Peluang masuk yang baik ialah lokasi di mana risiko jelas dan kecil berbanding potensi ganjaran. Saham kuat yang sudah terlanjur jauh bukan peluang masuk yang baik.', 'A good entry is a location where risk is clear and small relative to the potential reward. A strong stock that is already far extended is not a good entry.'],
          ['Watchlist trader memerlukan saham yang kuat, dan menunggu peluang masuk yang baik.', 'A trader\'s watchlist needs strong stocks, and waits for good entries.']]),
        cards: [{ n: 'BUSINESS', t: 'Good company', b: 'Solid fundamentals — but the share price can still go nowhere for months.', c: C.green, k: 1 }, { n: 'PRICE ACTION', t: 'Strong stock', b: 'Price shows demand & momentum — regardless of headlines.', c: C.elec, k: 2 }, { n: 'LOCATION', t: 'Good entry', b: 'Clear, small risk vs potential reward. Extended ≠ good entry.', c: C.amber, k: 3 }],
        note: { t: 'A trading watchlist = <b style="color:#fff">strong stocks</b>, waiting for <b style="color:#e8b44c">good entries</b>.', k: 4 }
      }),
      E.record({
        label: 'WATCHLIST RECORD · ABC', kicker: 'WATCHLIST INFORMATION MANAGEMENT', title: 'One watchlist entry — Stock ABC', ptitle: 'FICTIONAL EDUCATIONAL EXAMPLE · ALL NUMBERS ILLUSTRATIVE', ncol: 2, h: 520, lh: 82,
        cues: Q([['Ini contoh satu rekod watchlist untuk saham fiksyen ABC. Semua nombor ialah contoh pendidikan.', 'Here is one watchlist record for the fictional stock ABC. All numbers are educational examples.'],
          [`Harga semasa ${E.RM(W.cur)}. Sokongan ${E.RM(W.sup)}. Rintangan ${E.RM(W.res)}.`, `Current price ${E.RM(W.cur)}. Support ${E.RM(W.sup)}. Resistance ${E.RM(W.res)}.`],
          [`Potensi entry ${E.RM(W.entry)}, stop-loss ${E.RM(W.sl)}, sasaran pertama ${E.RM(W.t1)}, dan sasaran kedua ${E.RM(W.t2)}.`, `Potential entry ${E.RM(W.entry)}, stop-loss ${E.RM(W.sl)}, target one ${E.RM(W.t1)}, and target two ${E.RM(W.t2)}.`],
          ['Setup: breakout. Status: menunggu pengesahan.', 'Setup: breakout. Status: waiting for confirmation.']]),
        rows: [['Counter', 'ABC', null, 0, .5], ['Current price', E.RM(W.cur), null, 1], ['Support', E.RM(W.sup), '#26a69a', 1, 1.2], ['Resistance', E.RM(W.res), '#ef5350', 1, 2.4], ['Setup', 'Breakout', '#e8b44c', 3],
          ['Potential entry', E.RM(W.entry), '#e8b44c', 2], ['Stop loss', E.RM(W.sl), '#ef5350', 2, 1.5], ['Target 1', E.RM(W.t1), '#26a69a', 2, 3], ['Target 2', E.RM(W.t2), '#26a69a', 2, 4.5], ['Status', 'Waiting confirmation', '#5b8def', 3, 1.2]]
      }),
      E.chart({
        label: 'WATCHLIST RECORD · ANALYSIS', kicker: 'READING THE RECORD', title: 'Why each number matters', cand: aK, extra: [W.t2, W.sup - .02], slots: aK.length + 10,
        ptitle: 'STOCK ABC · DAILY · FICTIONAL ILLUSTRATION', rev: [[aK.length - 1, 0, .1, .03]],
        side: { kicker: 'RISK & REWARD', title: 'Check the plan', calc: [{ t: `Risk   ${E.f2(W.entry)} − ${E.f2(W.sl)} = <span style="color:#ef5350">${E.f2(W.risk)}</span>`, k: 1 }, { t: `T1     ${E.f2(W.t1)} − ${E.f2(W.entry)} = ${E.f2(W.r1)}`, k: 2 }, { t: `       RR = <span class="em">1 : ${W.rr1}</span>`, k: 2, d: 2 }, { t: `T2     ${E.f2(W.t2)} − ${E.f2(W.entry)} = ${E.f2(W.r2)}`, k: 2, d: 4 }, { t: `       RR = <span class="em">1 : ${W.rr2}</span>`, k: 2, d: 6 }], fs: 19, cy: 160, lh: 46,
          note: { t: `Resistance ${E.RM(W.res)} sits between entry and T1 → status: waiting confirmation.`, c: '#e8b44c', k: 3, y: 130 } },
        cues: Q([['Kenapa setiap maklumat ini penting? Mari lihat di carta.', 'Why does each piece of information matter? Let us look at the chart.'],
          [`Entry dan stop-loss menentukan risiko: ${E.RM(W.entry)} tolak ${E.RM(W.sl)} sama dengan ${E.RM(W.risk)} sesaham. Tanpa stop-loss, risiko tidak boleh diukur.`, `The entry and stop-loss define the risk: ${E.RM(W.entry)} minus ${E.RM(W.sl)} equals ${E.RM(W.risk)} per share. Without a stop-loss, risk cannot be measured.`],
          [`Sasaran menentukan potensi ganjaran. Ke sasaran pertama, ${E.RM(W.r1)}, iaitu 1 berbanding ${W.rr1}. Ke sasaran kedua, ${E.RM(W.r2)}, iaitu 1 berbanding ${W.rr2}.`, `The targets define the potential reward. To target one, ${E.RM(W.r1)}, which is 1 to ${W.rr1}. To target two, ${E.RM(W.r2)}, which is 1 to ${W.rr2}.`],
          [`Perhatikan rintangan ${E.RM(W.res)} terletak di antara entry dan sasaran pertama. Harga mesti menembusi rintangan untuk sampai ke sasaran. Sebab itu statusnya menunggu pengesahan.`, `Notice the ${E.RM(W.res)} resistance sits between the entry and target one. Price must break that resistance to reach the target. That is why the status is waiting for confirmation.`],
          ['Lajur status memberitahu anda apa yang perlu dibuat esok: tunggu, bertindak, atau keluarkan daripada senarai.', 'The status column tells you what to do tomorrow: wait, act, or remove from the list.']]),
        ann: (ch, S, C, A) => {
          ch.zone({ p1: W.sup - .01, p2: W.sup + .01, from: 8, to: 'end', c: C.bull, label: `SUPPORT ${E.f2(W.sup)}`, lpos: 'below', at: A(0, .5) });
          ch.zone({ p1: W.res - .01, p2: W.res + .01, from: 8, to: 'end', c: C.bear, label: `RESISTANCE ${E.f2(W.res)}`, at: A(0, .8) });
          ch.hline({ p: W.entry, from: 38, c: C.text, label: `ENTRY ${E.f2(W.entry)}`, at: A(1, .3), solid: true });
          ch.hline({ p: W.sl, from: 38, c: C.bear, label: `STOP ${E.f2(W.sl)}`, at: A(1, 1), solid: true });
          ch.hline({ p: W.t1, from: 38, c: C.bull, label: `T1 ${E.f2(W.t1)}`, at: A(2, .3), solid: true });
          ch.hline({ p: W.t2, from: 38, c: C.bull, label: `T2 ${E.f2(W.t2)}`, at: A(2, 2), solid: true });
          ch.candleHL({ i1: 41, i2: 45, p1: W.res - .015, p2: W.res + .015, c: C.amber, t: 'OBSTACLE', at: A(3, 1) });
        }
      }),
      L.sop({
        label: 'TRADINGVIEW WATCHLIST TUTORIAL', kicker: 'PRACTICAL · TRADINGVIEW', title: 'Setting up the watchlists in TradingView', cols: 2, fs: 22, h: 100,
        cues: Q([['Sekarang aliran kerja praktikal di TradingView. Nama menu boleh berubah, jadi rujuk Help Center TradingView untuk antara muka terkini.', 'Now the practical workflow in TradingView. Menu names can change, so refer to the TradingView Help Center for the current interface.'],
          ['Satu: buka TradingView. Dua: buka panel watchlist di bahagian kanan carta. Tiga: cipta senarai baru.', 'One: open TradingView. Two: open the watchlist panel on the right side of the chart. Three: create a new list.'],
          ['Empat: namakan setiap senarai mengikut kategori, contohnya Breakout, Pullback, Momentum dan Monitor. Lima: cari ticker saham. Enam: tambah saham yang dipilih ke senarai yang betul.', 'Four: name each list by category, for example Breakout, Pullback, Momentum and Monitor. Five: search for the stock ticker. Six: add the selected stock to the right list.'],
          ['Tujuh: susun kaunter dalam senarai. Lapan: buka carta setiap saham dengan klik pada namanya.', 'Seven: organise the counters within each list. Eight: open each stock\'s chart by clicking its name.'],
          ['Sembilan: tandakan sokongan dan rintangan menggunakan alat lukisan. Sepuluh: tetapkan price alert pada paras penting.', 'Nine: mark support and resistance using the drawing tools. Ten: set price alerts at the key levels.'],
          ['TradingView juga membolehkan anda mengimbas watchlist dalam screener, jadi anda boleh melihat data screener bagi saham dalam senarai anda sahaja.', 'TradingView also lets you scan a watchlist in the screener, so you can see screener data for just the stocks on your list.']]),
        steps: [{ t: 'Open TradingView', k: 1 }, { t: 'Open the watchlist panel', k: 1, d: 1.5 }, { t: 'Create a new list', k: 1, d: 3 }, { t: 'Name it by category', k: 2 }, { t: 'Search the ticker', k: 2, d: 3 }, { t: 'Add the stock to its list', k: 2, d: 5 }, { t: 'Organise the counters', k: 3 }, { t: 'Open each chart', k: 3, d: 2 }, { t: 'Mark support & resistance', k: 4 }, { t: 'Set price alerts', k: 4, d: 2, hl: true }],
        note: { t: 'Per TradingView Help Center at time of production (incl. "How to scan watchlist or flagged list"). Labels may change.', k: 5, y: 760 }
      }),
      E.chart({
        label: 'PRICE ALERTS', kicker: 'PRICE ALERTS', title: 'Let the market call you', cand: aK, extra: [W.t2, W.sup - .02], slots: aK.length + 10,
        ptitle: 'STOCK ABC · DAILY · FICTIONAL ILLUSTRATION', rev: [[aK.length - 1, 0, .1, .03]],
        side: { kicker: 'HOW ALERTS WORK', title: 'Condition → notification', items: [{ t: 'Set on a price level or drawing', c: C.text, k: 1 }, { t: `Crossing up ${E.RM(W.res)} → breakout watch`, c: C.bull, k: 2 }, { t: `Crossing down ${E.RM(W.sup)} → support broken`, c: C.bear, k: 3 }, { t: 'Frequency: once, or every time', c: C.amber, k: 4 }, { t: 'An alert is information — not an order', c: C.bear, k: 5 }] },
        cues: Q([['Price alert ialah pemberitahuan automatik apabila harga memenuhi syarat yang anda tetapkan.', 'A price alert is an automatic notification when price meets a condition you set.'],
          ['Anda menetapkan alert pada paras harga atau pada garisan yang dilukis. Apabila syarat dipenuhi, platform menghantar notifikasi.', 'You set the alert on a price level or on a drawn line. When the condition is met, the platform sends a notification.'],
          [`Contohnya, alert apabila harga melintasi ke atas rintangan ${E.RM(W.res)}. Ini memberitahu anda untuk menyemak sama ada breakout berlaku.`, `For example, an alert when price crosses above the ${E.RM(W.res)} resistance. This tells you to check whether a breakout is happening.`],
          [`Dan alert apabila harga melintasi ke bawah sokongan ${E.RM(W.sup)}. Ini memberitahu anda bahawa idea dagangan mungkin telah batal.`, `And an alert when price crosses below the ${E.RM(W.sup)} support. This tells you the trade idea may be invalid.`],
          ['Anda juga memilih kekerapan, contohnya sekali sahaja, atau setiap kali syarat dipenuhi. Pilihan tepat bergantung pada platform.', 'You also choose the frequency, for example only once, or every time the condition is met. The exact options depend on the platform.'],
          ['Penting: alert bukan isyarat dagangan automatik dan bukan pesanan. Ia hanya memanggil anda untuk menyemak carta dan pelan.', 'Important: an alert is not an automatic trading signal, and not an order. It only calls you to check the chart and the plan.']]),
        ann: (ch, S, C, A) => {
          ch.hline({ p: W.res, c: C.bull, label: `ALERT · CROSSING UP ${E.f2(W.res)}`, at: A(2, .3), solid: true, from: 8 });
          ch.hline({ p: W.sup, c: C.bear, label: `ALERT · CROSSING DOWN ${E.f2(W.sup)}`, at: A(3, .3), solid: true, from: 8 });
        }
      }),
      L.statement({
        label: 'ALERTS ARE NOT SIGNALS', kicker: 'PROFESSIONAL PRINCIPLE', text: 'An alert asks a question.<br><span style="color:#e8b44c">Your plan answers it.</span>', fs: 60,
        cues: Q([['Apabila alert berbunyi, jangan terus membeli atau menjual.', 'When an alert fires, do not buy or sell straight away.'],
          ['Buka carta. Semak sama ada syarat entry dalam pelan anda benar-benar dipenuhi, contohnya penutupan di atas rintangan dengan volume yang meningkat.', 'Open the chart. Check whether the entry condition in your plan is really met, for example a close above resistance on rising volume.'],
          ['Harga boleh melintasi satu paras secara intraday dan kembali semula. Alert hanya memberitahu harga telah sampai, bukan bahawa setup telah sah.', 'Price can cross a level intraday and come straight back. An alert only tells you price has arrived, not that the setup is valid.']]),
        subs: [{ t: 'Alert fires → open chart → check plan conditions → act, wait or cancel', k: 1, d: 1 }]
      }),
      L.table({
        label: 'WATCHLIST MAINTENANCE', kicker: 'WATCHLIST MAINTENANCE', title: 'Keep · remove · recategorise', fs: 21,
        cues: Q([['Watchlist mesti diselenggara setiap minggu. Berikut peraturan asas.', 'A watchlist must be maintained every week. Here are the basic rules.'],
          ['Kekalkan saham jika setup masih sah dan harga masih dalam pelan. Keluarkan saham jika struktur rosak atau tiada lagi setup yang jelas.', 'Keep a stock if the setup is still valid and price is still within the plan. Remove it if the structure is damaged or there is no longer a clear setup.'],
          ['Tukar kategori apabila keadaan berubah, contohnya breakout yang berjaya kemudian menarik balik menjadi calon pullback.', 'Change the category when conditions change, for example a successful breakout that later retraces becomes a pullback candidate.'],
          ['Jika breakout gagal, nilai semula: alihkan ke Monitor, dan tunggu asas baru terbentuk. Jika sokongan pecah, idea pullback batal.', 'If a breakout fails, reassess: move it to Monitor, and wait for a new base to form. If support breaks, the pullback idea is cancelled.'],
          ['Jika sasaran tercapai, pantau sama ada saham membina setup baru, tetapi jangan masuk semula hanya kerana ia pernah memberi keuntungan.', 'If a target is reached, monitor whether the stock builds a new setup, but do not re-enter just because it was profitable before.']]),
        cols: ['Situation', 'Action', 'Reason'], colw: ['26%', '28%', '46%'], colColor: ['#e8b44c', null, '#9aa8be'],
        rows: [['Setup still valid', 'Keep', 'Price still inside the plan'], ['Structure damaged', 'Remove', 'No clear setup or invalidated'], ['Conditions changed', 'Change category', 'e.g. breakout → pullback'], ['Failed breakout', 'Move to Monitor', 'Wait for a new base'], ['Support broken', 'Remove / Monitor', 'Pullback idea cancelled'], ['Target reached', 'Monitor', 'Look for a new setup — not "revenge" re-entry']],
        rowK: [[1, 0], [1, 3], [2, 0], [3, 0], [3, 3], [4, 0]]
      }),
      E.chart({
        label: 'MAINTENANCE · FAILED BREAKOUT', kicker: 'MAINTENANCE EXAMPLE', title: 'Reassessing a failed breakout', cand: fK, slots: fK.length + 6, extra: [1.66],
        ptitle: 'STOCK ABC · DAILY · FICTIONAL ILLUSTRATION', rev: [[35, 0, .1, .03], [38, 1, 0, .5], [40, 2, 0, .6]],
        side: { kicker: 'STATUS UPDATE', title: 'Breakout → Monitor', items: [{ t: 'Status: waiting confirmation', c: C.blue, k: 0, d: 1 }, { t: `Close above ${E.RM(W.res)} → plan triggered`, c: C.bull, k: 1, d: 1 }, { t: 'Closes back inside the range', c: C.bear, k: 2, d: 1 }, { t: 'Stop honoured · moved to Monitor', c: C.amber, k: 3 }] },
        cues: Q([['Contoh fiksyen penyelenggaraan: saham ABC dalam watchlist breakout.', 'A fictional maintenance example: stock ABC on the breakout watchlist.'],
          [`Harga ditutup di atas ${E.RM(W.res)}. Syarat breakout dipenuhi, dan pelan diaktifkan.`, `Price closes above ${E.RM(W.res)}. The breakout condition is met, and the plan is activated.`],
          ['Tetapi dalam dua hari, harga jatuh semula ke dalam julat. Breakout gagal.', 'But within two days, price falls back into the range. The breakout has failed.'],
          [`Harga kemudian jatuh di bawah stop-loss ${E.RM(W.sl)}. Tindakan: stop-loss dihormati, rekod dibuat, dan ABC dialihkan ke kategori Monitor sehingga asas baru terbentuk.`, `Price then falls through the ${E.RM(W.sl)} stop-loss. Action: the stop-loss is honoured, the record is made, and ABC moves to the Monitor category until a new base forms.`]]),
        ann: (ch, S, C, A) => { ch.hline({ p: W.res, c: C.amber, label: `RESISTANCE ${E.f2(W.res)}`, at: A(0, .5), side: 'left', from: 0 }); ch.marker({ i: 38, p: fK[38][3], c: C.bull, t: 'BREAKOUT', at: A(1, 1.5), fs: 17 }); ch.marker({ i: 40, p: fK[40][3], c: C.bear, t: 'FAILED', pos: 'below', at: A(2, 1.5), fs: 17 }); ch.hline({ p: W.sl, from: 36, c: C.bear, label: `STOP ${E.f2(W.sl)}`, at: A(1, 2), solid: true }); }
      }),
      L.summary({
        title: 'Professional watchlist — what to remember', size: 27,
        points: [{ t: 'Screener = automated filter · watchlist = your curated shortlist', s: { t: 'Screener ialah penapis automatik, watchlist ialah senarai pendek pilihan anda.', en: 'A screener is an automated filter, a watchlist is your curated shortlist.' } },
          { t: 'Four lists: Breakout · Pullback · Momentum · Avoid/Monitor', s: { t: 'Empat senarai: breakout, pullback, momentum, dan avoid atau monitor.', en: 'Four lists: breakout, pullback, momentum, and avoid or monitor.' } },
          { t: 'Good company ≠ strong stock ≠ good entry', s: { t: 'Syarikat baik, saham kuat dan entry yang baik ialah tiga perkara berbeza.', en: 'A good company, a strong stock and a good entry are three different things.' } },
          { t: 'Every entry: levels · RR · setup · status', s: { t: 'Setiap rekod perlu paras, nisbah risk-to-reward, setup dan status.', en: 'Every record needs levels, the risk-to-reward ratio, the setup and the status.' } },
          { t: 'Alerts call you to check — they never trade for you', s: { t: 'Alert memanggil anda untuk menyemak, ia tidak berdagang untuk anda.', en: 'Alerts call you to check, they never trade for you.' } }]
      }),
      L.kc({
        qs: [{ q: 'Entry RM2.10 · stop RM2.00 · target RM2.35. RR?', a: 'Risk 0.10 · reward 0.25 → 1 : 2.5.', qs: { t: 'Soalan satu. Entry RM2.10, stop RM2.00, sasaran RM2.35. Berapakah nisbah risk-to-reward?', en: 'Question one. Entry RM2.10, stop RM2.00, target RM2.35. What is the risk-to-reward ratio?' }, as: { t: 'Risiko 0.10, ganjaran 0.25, jadi nisbahnya 1 berbanding 2.5.', en: 'Risk is 0.10 and reward is 0.25, so the ratio is 1 to 2.5.' } },
          { q: 'Your "crossing up" alert fires. Buy immediately?', a: 'No — open the chart and check the plan\'s entry condition (e.g. a confirmed close).', qs: { t: 'Soalan dua. Alert crossing up anda berbunyi. Perlukah anda beli segera?', en: 'Question two. Your crossing-up alert fires. Should you buy immediately?' }, as: { t: 'Tidak. Buka carta dan semak syarat entry dalam pelan, contohnya penutupan yang disahkan.', en: 'No. Open the chart and check the plan\'s entry condition, for example a confirmed close.' } },
          { q: 'A breakout closes back inside the range. Category?', a: 'Reassess → usually Monitor until a new base forms.', qs: { t: 'Soalan tiga. Breakout ditutup semula di dalam julat. Kategori apa sekarang?', en: 'Question three. A breakout closes back inside the range. Which category now?' }, as: { t: 'Nilai semula. Biasanya dialihkan ke Monitor sehingga asas baru terbentuk.', en: 'Reassess. Usually it moves to Monitor until a new base forms.' } }]
      }),
      E.map({ cur: '4.4', next: '4.5A', say: ['Seterusnya, dalam Video 4.5A, kita sediakan diri untuk pembukaan pasaran: semakan global, berita korporat, dan pemerhatian awal pasaran.', 'Next, in Video 4.5A, we prepare for the market open: the global review, corporate news, and early market observation.'] }),
      L.refs({ items: [E.REF.tvWatch, E.REF.tvHelp, E.REF.minervini, E.REF.oneil, E.REF.elder] }),
      E.disclaimer({}),
      E.closing({ next: 'Next: Video 4.5A — Pre-Market Preparation & Market-Open Observation' })
    ]
  });
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
