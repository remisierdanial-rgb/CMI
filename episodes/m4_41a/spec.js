/* CMI Equity Series · Module 4 — VIDEO 4.1A: Stock Screener Fundamentals & Filters (brief §5 A–D) */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('../_lib.js');
  const E = typeof window !== 'undefined' ? window.E : require('../_eq.js');
  const Q = E.Q, C = { bull: '#26a69a', bear: '#ef5350', amber: '#e8b44c', blue: '#5b8def', liq: '#22d3ee', poi: '#8b7cf6', green: '#34d399', elec: '#2f80ff', text: '#f1f5fb', dim: '#5f6e86' };

  /* ---- volume + price scenarios (fictional) ---- */
  const upC = E.path([[0, 1.00], [10, 1.05], [16, 1.04], [23, 1.22]], 3, .006), upK = E.ohlc(upC, { seed: 4 }), upV = E.vols(24, 400000, 2, { 17: 1.6, 18: 1.9, 19: 2.2, 20: 2.0, 21: 2.4, 22: 2.1, 23: 2.6 }, .2);
  const dnC = E.path([[0, 1.22], [10, 1.15], [16, 1.16], [23, 0.99]], 8, .006), dnK = E.ohlc(dnC, { seed: 9 }), dnV = E.vols(24, 400000, 6, { 17: 1.7, 18: 2.0, 19: 2.3, 20: 2.1, 21: 2.6, 22: 2.2, 23: 2.8 }, .2);
  const sdC = E.path([[0, 1.10], [5, 1.13], [9, 1.08], [13, 1.13], [17, 1.08], [21, 1.12], [23, 1.10]], 12, .004), sdK = E.ohlc(sdC, { seed: 13 }), sdV = E.vols(24, 400000, 14, { 19: 1.8, 20: 2.3, 21: 2.5, 22: 2.2, 23: 2.4 }, .2);

  /* ---- RSI demonstration (Wilder 14) ---- */
  const rC = E.path([[0, 1.10], [14, 1.06], [22, 1.12], [32, 1.38], [35, 1.35], [44, 1.58], [54, 1.42], [63, 1.66]], 23, .018), rK = E.ohlc(rC, { seed: 22 }), rR = E.rsi(rC, 14);
  const ob = rR.map((v, i) => v != null && v > 70 ? i : -1).filter(i => i >= 0), ob1 = ob[0];
  let run = 0, best = 0; rR.forEach(v => { run = v > 70 ? run + 1 : 0; best = Math.max(best, run); });
  E.chk(ob1 > 20 && best >= 4, 'RSI stays above 70 for several sessions');
  E.chk(Math.max(...rC.slice(ob1 + 1, 45)) > rC[ob1] + .1, 'price keeps rising after first RSI>70');
  const gainAfter = E.r2(Math.max(...rC.slice(ob1, 46)) - rC[ob1]);
  const pb = rR.slice(46, 56).filter(v => v != null), pbMin = Math.min(...pb);
  E.chk(pbMin > 40 && pbMin < 55, 'pullback RSI holds 40s-50s');
  /* downtrend: oversold persists */
  const dC = E.path([[0, 1.60], [12, 1.62], [26, 1.30], [30, 1.36], [44, 1.02], [50, 1.08], [63, 0.92]], 33, .018), dK = E.ohlc(dC, { seed: 32 }), dR = E.rsi(dC, 14);
  const os = dR.map((v, i) => v != null && v < 30 ? i : -1).filter(i => i >= 0), os1 = os[0];
  E.chk(os1 > 15 && Math.min(...dC.slice(os1 + 1)) < dC[os1] - .1, 'price keeps falling after first RSI<30');
  const dropAfter = E.r2(dC[os1] - Math.min(...dC.slice(os1 + 1)));
  /* bearish divergence: price higher high, RSI lower high */
  const vC = E.path([[0, 1.00], [8, 1.12], [11, 1.08], [18, 1.40], [26, 1.30], [36, 1.45], [44, 1.36]], 41, .02), vK = E.ohlc(vC, { seed: 42 }), vR = E.rsi(vC, 14);
  const h1 = E.argHi(vK, 14, 22), h2 = E.argHi(vK, 30, 40);
  E.chk(vK[h2][1] > vK[h1][1] && Math.max(...vR.slice(h2 - 2, h2 + 1)) < Math.max(...vR.slice(h1 - 2, h1 + 1)), 'divergence');
  const r1 = h1 - 2 + [0, 1, 2].reduce((a, k) => vR[h1 - 2 + k] > vR[h1 - 2 + a] ? k : a, 0), r2i = h2 - 2 + [0, 1, 2].reduce((a, k) => vR[h2 - 2 + k] > vR[h2 - 2 + a] ? k : a, 0);

  const EPISODE = E.ep({
    id: 'm4_41a', video: 'VIDEO 4.1A', title: 'Stock Screener Fundamentals & Filters',
    scenes: [
      L.title({
        kicker: 'VIDEO 4.1A · MODULE 4 · PRO STYLE & STRATEGY', title: 'Mastering the<br>Stock Screener', sub: 'Fundamentals · Filters · Relative Volume · RSI', subY: 360,
        cues: Q([['Selamat datang ke Modul 4, Pro Style and Strategy. Modul ini membina satu sistem kerja yang boleh diulang setiap minggu.', 'Welcome to Module 4, Pro Style and Strategy. This module builds a working system you can repeat every single week.'],
          ['Langkah pertama sistem itu ialah screening: mengecilkan ratusan saham kepada senarai kecil yang berbaloi untuk dianalisis.', 'The first step of that system is screening: narrowing hundreds of stocks down to a short list worth analysing.'],
          ['Dalam video ini, kita fahami apa itu stock screener, dan setiap filter utama yang digunakan.', 'In this video, we will understand what a stock screener is, and every major filter it uses.'],
          ['Kemudian kita pelajari dua alat penting secara terperinci: Relative Volume dan RSI.', 'Then we will study two important tools in detail: Relative Volume and RSI.']]),
        obj: [{ t: 'What a screener does — and does not do', k: 1 }, { t: 'Nine core filters: meaning & limitations', k: 2 }, { t: 'Relative Volume: formula & context', k: 3 }, { t: 'RSI: calculation, 50-line, divergence', k: 3, d: 1.2 }],
        schem: { pts: [[0, .9], [.25, .72], [.5, .5], [.75, .32], [1, .18]], color: C.amber, title: 'MANY STOCKS → FEW CANDIDATES', k: 1, labels: [{ i: 0, t: 'Universe', c: C.text, pos: 'below' }, { i: 4, t: 'Shortlist', c: C.amber, pos: 'below' }] }
      }),
      L.statement({
        label: 'WHY SCREEN', kicker: 'THE PROBLEM', text: 'Too many charts.<br><span style="color:#e8b44c">Too little time.</span>',
        cues: Q([['Bursa Malaysia mempunyai ratusan syarikat tersenarai. Tiada trader yang mampu membuka setiap carta setiap minggu dengan teliti.', 'Bursa Malaysia has hundreds of listed companies. No trader can open every chart, every week, with real care.'],
          ['Tanpa proses, trader cenderung melihat saham yang sedang hangat, atau mengikut tip rawak.', 'Without a process, traders tend to look at whatever is hot, or follow random tips.'],
          ['Stock screener menyelesaikan masalah ini dengan menapis saham secara automatik berdasarkan kriteria yang anda tetapkan.', 'A stock screener solves this by filtering stocks automatically, based on criteria that you define.']]),
        subs: [{ t: 'A <b style="color:#fff">stock screener</b> = a tool that filters the whole market by rules <i>you</i> set.', k: 2 }, { t: 'Same rules every week → consistent, comparable candidates.', k: 2, d: 2 }]
      }),
      L.flow({
        label: 'THE SCREENING PIPELINE', kicker: 'PROCESS', title: 'From universe to decision', per: 5, bh: 130, y0: 230,
        cues: Q([['Proses screening profesional mengikut lima peringkat.', 'A professional screening process follows five stages.'],
          ['Pertama, universe: semua saham dalam pasaran yang dipilih.', 'First, the universe: every stock in the chosen market.'],
          ['Kedua, screening: filter automatik membuang saham yang tidak memenuhi syarat, contohnya kecairan yang terlalu rendah.', 'Second, screening: automatic filters remove stocks that fail your conditions, for example liquidity that is too low.'],
          ['Ketiga, shortlisting: anda menyemak hasil dan memilih calon yang paling bersih.', 'Third, shortlisting: you review the results and keep the cleanest candidates.'],
          ['Keempat, analisis carta secara manual. Kelima, keputusan dagangan, termasuk keputusan untuk tidak berdagang.', 'Fourth, manual chart analysis. Fifth, the trading decision, which includes the decision not to trade.']]),
        steps: [{ t: 'Universe', s: 'ALL STOCKS · ONE MARKET', c: C.dim, k: 1 }, { t: 'Screening', s: 'AUTOMATED FILTERS', c: C.elec, k: 2 }, { t: 'Shortlisting', s: 'HUMAN REVIEW', c: C.blue, k: 3 }, { t: 'Chart analysis', s: 'MANUAL · MULTI-TF', c: C.poi, k: 4 }, { t: 'Decision', s: 'TRADE · WAIT · SKIP', c: C.amber, k: 4, d: 2.5 }],
        note: { t: 'A screener produces <b style="color:#e8b44c">candidates</b>, never automatic buy signals.', k: 4, d: 4, y: 470 }
      }),
      L.table({
        label: 'SCREENING VS CHART ANALYSIS', kicker: 'TWO DIFFERENT JOBS', title: 'Screening ≠ chart analysis',
        cues: Q([['Screening dan analisis carta ialah dua kerja yang berbeza.', 'Screening and chart analysis are two different jobs.'],
          ['Screening bersifat automatik, pantas dan meliputi seluruh pasaran. Ia menjawab soalan: saham mana yang memenuhi syarat saya?', 'Screening is automated, fast and covers the whole market. It answers the question: which stocks meet my conditions?'],
          ['Analisis carta bersifat manual dan mendalam. Ia menjawab: adakah struktur harga ini memberi peluang dengan risiko yang jelas?', 'Chart analysis is manual and deep. It answers: does this price structure offer an opportunity with a clearly defined risk?'],
          ['Screener tidak boleh melihat konteks seperti zon sokongan yang anda lukis, corak konsolidasi, atau berita syarikat. Itu kerja anda.', 'A screener cannot see context such as the support zones you draw, consolidation patterns, or company news. That is your job.']]),
        cols: ['', 'Stock screening', 'Chart analysis'], colw: ['22%', '39%', '39%'], colColor: [null, '#5b8def', '#8b7cf6'],
        rows: [['Method', 'Automated rules', 'Manual, visual judgement'], ['Coverage', 'Whole market in seconds', 'A few charts, in depth'], ['Question', 'Who meets my criteria?', 'Is there a setup with defined risk?'], ['Blind spots', 'Context, drawn zones, news', 'Limited by time & attention']],
        rowK: [1, 1, [2, 0], 3]
      }),
      L.table({
        label: 'FUNDAMENTAL VS TECHNICAL', kicker: 'TWO TYPES OF FILTERS', title: 'Fundamental vs technical screening',
        cues: Q([['Filter boleh dibahagikan kepada dua jenis.', 'Filters fall into two broad types.'],
          ['Screening fundamental menapis berdasarkan data perniagaan: contohnya pertumbuhan pendapatan, nisbah harga kepada pendapatan, atau hutang.', 'Fundamental screening filters on business data: for example earnings growth, the price-to-earnings ratio, or debt.'],
          ['Screening teknikal menapis berdasarkan harga dan volume: prestasi, RSI, moving average, dan kecairan.', 'Technical screening filters on price and volume: performance, RSI, moving averages, and liquidity.'],
          ['Modul ini memberi fokus kepada screening teknikal untuk trading. Ramai trader profesional menggabungkan kedua-duanya, contohnya kaedah CAN SLIM oleh William O\'Neil.', 'This module focuses on technical screening for trading. Many professional traders combine both, for example the CAN SLIM approach by William O\'Neil.']]),
        cols: ['', 'Fundamental screening', 'Technical screening'], colw: ['22%', '39%', '39%'], colColor: [null, '#34d399', '#2f80ff'],
        rows: [['Data', 'Financial statements', 'Price & volume'], ['Examples', 'EPS growth · P/E · debt', 'Performance · RSI · MA · RVOL'], ['Answers', 'Is the business strong?', 'Is the stock acting strong?'], ['Horizon', 'Usually longer', 'Trading horizon']],
        rowK: [1, [1, 2], 2, [3, 0]]
      }),
      L.cards({
        label: 'NINE CORE FILTERS', kicker: 'FILTER TOOLKIT', title: 'Nine filters we will use in this module', cols: 3, h: 150, tfs: 25, bfs: 19,
        cues: Q([['Berikut ialah sembilan filter teras yang akan kita gunakan sepanjang modul ini.', 'Here are the nine core filters we will use throughout this module.'],
          ['Tiga filter pertama menapis saiz dan kecairan: Market Capitalization, Price dan Average Trading Volume.', 'The first three filter size and liquidity: Market Capitalization, Price and Average Trading Volume.'],
          ['Tiga seterusnya mengukur aktiviti dan prestasi: Relative Volume, prestasi satu minggu dan prestasi satu bulan.', 'The next three measure activity and performance: Relative Volume, one-week performance and one-month performance.'],
          ['Tiga terakhir ialah penunjuk teknikal: RSI, moving average dan Technical Rating.', 'The last three are technical indicators: RSI, moving averages and Technical Rating.'],
          ['Untuk setiap filter, kita tanya: apa yang ia ukur, kenapa ia berguna, dan bagaimana ia boleh mengelirukan.', 'For each filter, we ask: what does it measure, why is it useful, and how can it mislead.']]),
        cards: [{ t: 'Market Capitalization', b: 'Company size', k: 1 }, { t: 'Price', b: 'Price band', k: 1, d: 1 }, { t: 'Average Volume', b: 'Typical liquidity', k: 1, d: 2 }, { t: 'Relative Volume', b: 'Activity vs normal', c: C.elec, k: 2 }, { t: 'Performance 1W', b: 'Short-term strength', c: C.elec, k: 2, d: 1 }, { t: 'Performance 1M', b: 'Medium-term strength', c: C.elec, k: 2, d: 2 }, { t: 'RSI', b: 'Momentum oscillator', c: C.poi, k: 3 }, { t: 'Moving Average', b: 'Trend filter', c: C.poi, k: 3, d: 1 }, { t: 'Technical Rating', b: 'Composite indicator summary', c: C.poi, k: 3, d: 2 }]
      }),
      L.table({
        label: 'FILTERS 1–3 · SIZE & LIQUIDITY', kicker: 'FILTERS 1–3', title: 'Market cap · Price · Average volume', fs: 21,
        cues: Q([['Filter pertama, Market Capitalization, atau permodalan pasaran. Ia ialah harga saham didarab dengan jumlah saham diterbitkan.', 'Filter one, Market Capitalization. It is the share price multiplied by the number of shares issued.'],
          ['Ia memberitahu saiz syarikat. Syarikat yang lebih besar biasanya lebih stabil dan lebih cair, tetapi saiz bukan ukuran kualiti perniagaan.', 'It tells you the size of the company. Larger companies are usually more stable and more liquid, but size is not a measure of business quality.'],
          ['Filter kedua, Price. Trader menetapkan harga minimum untuk mengelak saham berharga sangat rendah, di mana satu tick harga mewakili peratusan yang besar.', 'Filter two, Price. Traders set a minimum price to avoid very low-priced stocks, where a single price tick is a large percentage move.'],
          ['Namun harga saham yang rendah tidak bermaksud saham itu murah. Murah atau mahal bergantung pada nilai, bukan harga seunit.', 'But a low share price does not mean a stock is cheap. Cheap or expensive depends on value, not on the price per share.'],
          ['Filter ketiga, Average Trading Volume: purata bilangan saham yang didagangkan sehari dalam satu tempoh.', 'Filter three, Average Trading Volume: the average number of shares traded per day over a period.'],
          ['Ia mengukur kecairan. Kecairan yang cukup bermaksud anda boleh masuk dan keluar dengan spread yang lebih kecil dan slippage yang lebih rendah.', 'It measures liquidity. Enough liquidity means you can enter and exit with a tighter spread and less slippage.'],
          ['Hadnya: purata boleh dipengaruhi oleh satu hari yang luar biasa. Sentiasa semak volume harian di carta.', 'The limitation: an average can be distorted by one unusual day. Always check the daily volume on the chart.']]),
        cols: ['Filter', 'Measures', 'Why traders use it', 'Can mislead when…'], colw: ['20%', '24%', '28%', '28%'], colColor: [null, null, '#34d399', '#ef5350'],
        rows: [['Market Cap', 'Price × shares issued', 'Size, stability, liquidity', 'Big ≠ good business'], ['Price', 'Last traded price', 'Avoid tick-size distortion', 'Low price ≠ cheap'], ['Avg Volume', 'Mean daily shares traded', 'Liquidity · lower slippage', 'One spike inflates the average']],
        rowK: [[0, 0], [2, 0], [4, 0]], note: { t: 'Liquidity filters protect your <b style="color:#fff">execution</b> — they say nothing about direction.', k: 6, y: 560 }
      }),
      L.table({
        label: 'FILTERS 4–6 · ACTIVITY & PERFORMANCE', kicker: 'FILTERS 4–6', title: 'Relative volume · Performance 1W · Performance 1M', fs: 21,
        cues: Q([['Filter keempat, Relative Volume, atau RVOL. Ia membandingkan volume semasa dengan volume purata.', 'Filter four, Relative Volume, or RVOL. It compares current volume with average volume.'],
          ['Ia menunjukkan sama ada saham itu luar biasa aktif hari ini. Kita akan perincikan formulanya sebentar lagi.', 'It shows whether a stock is unusually active today. We will look at the formula in detail shortly.'],
          ['Filter kelima dan keenam, prestasi satu minggu dan satu bulan, ialah perubahan harga dalam peratus bagi tempoh tersebut.', 'Filters five and six, one-week and one-month performance, are the percentage price change over those periods.'],
          ['Trader menggunakannya untuk mencari saham yang sudah menunjukkan kekuatan, iaitu idea relative strength.', 'Traders use them to find stocks that are already showing strength, which is the idea of relative strength.'],
          ['Tetapi peratus kenaikan yang besar boleh bermakna saham itu sudah terlalu jauh daripada sokongan, dan risiko untuk masuk menjadi lebih besar.', 'But a large percentage gain can mean the stock is already far from support, so the risk of entering becomes larger.']]),
        cols: ['Filter', 'Measures', 'Why traders use it', 'Can mislead when…'], colw: ['20%', '24%', '28%', '28%'], colColor: [null, null, '#34d399', '#ef5350'],
        rows: [['Relative Volume', 'Current ÷ average volume', 'Spot unusual participation', 'Volume has no direction'], ['Perf % 1W', '% change, 1 week', 'Short-term strength', 'Can be one news spike'], ['Perf % 1M', '% change, 1 month', 'Sustained strength', 'Big gain = extended, wide risk']],
        rowK: [[0, 0], [2, 0], [2, 1]]
      }),
      L.table({
        label: 'FILTERS 7–9 · INDICATORS', kicker: 'FILTERS 7–9', title: 'RSI · Moving average · Technical rating', fs: 21,
        cues: Q([['Filter ketujuh, RSI, mengukur momentum harga pada skala 0 hingga 100. Kita akan perincikannya selepas ini.', 'Filter seven, RSI, measures price momentum on a scale of 0 to 100. We will look at it in detail next.'],
          ['Filter kelapan, moving average, iaitu purata harga bergerak. Filter biasa ialah harga di atas moving average 50 hari atau 200 hari.', 'Filter eight, the moving average, the rolling average price. A common filter is price above the 50-day or 200-day moving average.'],
          ['Ia ialah penapis trend yang ringkas. Hadnya: moving average ialah penunjuk lagging, ia bertindak selepas harga bergerak.', 'It is a simple trend filter. The limitation: a moving average is a lagging indicator, it reacts after price has moved.'],
          ['Filter kesembilan, Technical Rating, ialah ringkasan gabungan beberapa penunjuk teknikal yang dikira oleh platform.', 'Filter nine, Technical Rating, is a combined summary of several technical indicators calculated by the platform.'],
          ['Gunakannya sebagai penapis awal sahaja. Ia bukan cadangan beli atau jual, dan anda perlu faham apa yang ada di dalamnya sebelum bergantung kepadanya.', 'Use it as a first-pass filter only. It is not a buy or sell recommendation, and you should understand what goes into it before relying on it.']]),
        cols: ['Filter', 'Measures', 'Why traders use it', 'Can mislead when…'], colw: ['20%', '24%', '28%', '28%'], colColor: [null, null, '#34d399', '#ef5350'],
        rows: [['RSI (14)', 'Momentum, 0–100', 'Strength / exhaustion context', 'Overbought ≠ sell'], ['Moving Average', 'Rolling mean price', 'Trend direction filter', 'Lags · whipsaws in ranges'], ['Technical Rating', 'Composite of indicators', 'Quick first pass', 'Not a recommendation']],
        rowK: [[0, 0], [1, 0], [3, 0]], note: { t: 'Indicator filters are <b style="color:#fff">derived from price</b>. They summarise what price already did.', k: 4, d: 2, y: 560 }
      }),
      L.calc({
        label: 'RELATIVE VOLUME · FORMULA', kicker: 'RELATIVE VOLUME (RVOL)', title: 'How unusual is today\'s activity?', h: 480, fs: 30,
        cues: Q([['Sekarang kita perincikan Relative Volume.', 'Now let us look at Relative Volume in detail.'],
          ['Formulanya: RVOL sama dengan volume semasa dibahagi dengan volume purata.', 'The formula: RVOL equals current volume divided by average volume.'],
          ['Contoh fiksyen: volume purata ialah 500,000 saham. Volume hari ini ialah 1,000,000 saham.', 'A fictional example: average volume is 500,000 shares. Today\'s volume is 1,000,000 shares.'],
          ['1,000,000 dibahagi 500,000 sama dengan 2.0. Saham ini didagangkan dua kali ganda daripada kebiasaannya.', '1,000,000 divided by 500,000 equals 2.0. The stock is trading twice its normal amount.'],
          ['RVOL 1.0 bermaksud aktiviti biasa. Di atas 1.0 bermaksud lebih aktif daripada biasa. Di bawah 1.0 bermaksud lebih perlahan.', 'An RVOL of 1.0 means normal activity. Above 1.0 means more active than normal. Below 1.0 means quieter.'],
          ['Penting: tempoh purata dan cara pengiraan berbeza mengikut platform. Sesetengahnya membandingkan volume pada waktu yang sama dalam hari dagangan. Semak definisi di platform anda.', 'Important: the averaging period and calculation method differ by platform. Some compare volume at the same time of the trading day. Check the definition on your platform.']]),
        ptitle: 'FICTIONAL EXAMPLE', lines: [{ t: 'RVOL = <span class="em">Current Volume ÷ Average Volume</span>', k: 1 }, { t: 'Average volume  =   500,000 shares', k: 2 }, { t: 'Current volume  = 1,000,000 shares', k: 2, d: 1.5 }, { t: 'RVOL = 1,000,000 ÷ 500,000 = <span class="em">2.0</span>', k: 3 }, { t: '<span style="color:#9aa8be">1.0 = normal · &gt;1.0 = above normal · &lt;1.0 = quiet</span>', k: 4 }],
        side: { kicker: 'READ IT CORRECTLY', title: 'RVOL measures participation', items: [{ t: 'High RVOL = attention, not direction', c: C.amber, k: 4, d: 1 }, { t: 'Lookback period differs by platform', c: C.bear, k: 5 }, { t: 'Some use time-of-day comparison', c: C.bear, k: 5, d: 2 }, { t: 'Always read it with price action', c: C.green, k: 5, d: 4 }] }
      }),
      E.multi({
        label: 'VOLUME NEEDS PRICE', kicker: 'VOLUME + PRICE ACTION', title: 'Rising volume does not automatically mean bullish', h: 470,
        cues: Q([['Volume yang meningkat tidak secara automatik bermaksud bullish. Lihat tiga senario fiksyen ini.', 'Rising volume does not automatically mean bullish. Look at these three fictional scenarios.'],
          ['Pertama, harga naik dan volume meningkat. Pembeli agresif dan permintaan menyokong kenaikan. Ini konsisten dengan momentum bullish.', 'First, price rises and volume increases. Buyers are aggressive and demand supports the advance. This is consistent with bullish momentum.'],
          ['Kedua, harga jatuh dan volume meningkat. Volume tinggi di sini menunjukkan tekanan jualan yang kuat. Ini bearish, walaupun RVOL tinggi.', 'Second, price falls and volume increases. High volume here shows strong selling pressure. This is bearish, even though RVOL is high.'],
          ['Ketiga, harga mendatar tetapi volume meningkat. Ada pertarungan antara pembeli dan penjual. Arahnya belum diketahui sehingga harga keluar dari julat.', 'Third, price moves sideways but volume increases. Buyers and sellers are battling. The direction is unknown until price leaves the range.'],
          ['Kesimpulannya, volume memberitahu tahap penyertaan. Harga memberitahu siapa yang menang. Baca kedua-duanya bersama.', 'In short, volume tells you the level of participation. Price tells you who is winning. Read them together.']]),
        panels: [
          { cand: upK, vol: upV, title: 'PRICE ↑ · VOLUME ↑', k: 1, tag: 'CONSISTENT WITH BULLISH MOMENTUM', tagc: C.bull, tk: 1, td: 2.5 },
          { cand: dnK, vol: dnV, title: 'PRICE ↓ · VOLUME ↑', k: 2, tag: 'HEAVY SELLING · BEARISH', tagc: C.bear, tk: 2, td: 2.5 },
          { cand: sdK, vol: sdV, title: 'SIDEWAYS · VOLUME ↑', k: 3, tag: 'BATTLE · DIRECTION UNKNOWN', tagc: C.amber, tk: 3, td: 2.5,
            ann: (ch, S, C, A) => { ch.zone({ p1: E.lo(sdK), p2: E.hi(sdK), from: 0, to: 'end', c: C.amber, at: A(3, 1), fo: .07, dash: true }); } }]
      }),
      L.calc({
        label: 'RSI · CALCULATION', kicker: 'RELATIVE STRENGTH INDEX (RSI)', title: 'How RSI is calculated', h: 520, fs: 27, lh: 56,
        cues: Q([['Seterusnya, RSI, atau Relative Strength Index, yang diperkenalkan oleh J. Welles Wilder Jr. dalam bukunya pada tahun 1978, New Concepts in Technical Trading Systems.', 'Next, RSI, the Relative Strength Index, introduced by J. Welles Wilder Junior in his 1978 book, New Concepts in Technical Trading Systems.'],
          ['RSI membandingkan purata kenaikan dengan purata penurunan harga penutup dalam satu tempoh, biasanya 14 tempoh.', 'RSI compares the average gain with the average loss of closing prices over a period, usually 14 periods.'],
          ['Pertama, kira RS: purata kenaikan dibahagi purata penurunan. Wilder menggunakan purata terlicin, jadi data lama masih memberi sedikit kesan.', 'First, calculate RS: average gain divided by average loss. Wilder uses a smoothed average, so older data still has a small effect.'],
          ['Kemudian, RSI sama dengan 100 tolak 100 dibahagi dengan 1 tambah RS. Hasilnya sentiasa di antara 0 dan 100.', 'Then, RSI equals 100 minus 100 divided by 1 plus RS. The result always sits between 0 and 100.'],
          ['Contoh fiksyen: purata kenaikan 0.30, purata penurunan 0.15. RS sama dengan 2. RSI sama dengan 100 tolak 100 per 3, iaitu 66.67.', 'A fictional example: average gain 0.30, average loss 0.15. RS equals 2. RSI equals 100 minus 100 over 3, which is 66.67.'],
          ['Jadi RSI yang tinggi bermaksud kenaikan baru-baru ini lebih besar daripada penurunan. Ia mengukur momentum, bukan nilai saham.', 'So a high RSI means recent gains have outweighed recent losses. It measures momentum, not the value of the stock.']]),
        ptitle: 'WILDER RSI · 14 PERIODS', lines: [{ t: 'RS  = Average Gain ÷ Average Loss', k: 2 }, { t: 'RSI = <span class="em">100 − 100 ÷ (1 + RS)</span>', k: 3 }, { t: '<span style="color:#9aa8be">Example (fictional):</span>', k: 4 }, { t: 'Avg gain 0.30 · Avg loss 0.15', k: 4, d: .5 }, { t: 'RS  = 0.30 ÷ 0.15 = 2', k: 4, d: 2.5 }, { t: 'RSI = 100 − 100 ÷ 3 = <span class="em">66.67</span>', k: 4, d: 4.5 }],
        side: { kicker: 'SCALE', title: '0 to 100', items: [{ t: '> 70 · conventionally "overbought"', c: C.bear, k: 5 }, { t: '50 · momentum midline', c: '#9aa8be', k: 5, d: 1.2 }, { t: '< 30 · conventionally "oversold"', c: C.bull, k: 5, d: 2.4 }, { t: 'Measures momentum, not value', c: C.amber, k: 5, d: 3.6 }] }
      }),
      E.chart({
        label: 'RSI · OVERBOUGHT IN AN UPTREND', kicker: 'RSI IN CONTEXT', title: 'Overbought does not automatically mean sell', cand: rK, h: 400, slots: rK.length + 3,
        ptitle: 'STOCK ABC · DAILY · FICTIONAL ILLUSTRATION', rev: [[22, 0, .2, .03], [rK.length - 1, 2, 0, .09]],
        cues: Q([['Mari lihat RSI pada carta. Ini saham fiksyen dalam uptrend.', 'Let us see RSI on a chart. This is a fictional stock in an uptrend.'],
          ['Paras 70 dan 30 secara konvensional dipanggil overbought dan oversold.', 'The 70 and 30 levels are conventionally called overbought and oversold.'],
          [`Apabila trend menguat, RSI melepasi 70, dan kekal di atas 70 selama ${best} sesi berturut-turut.`, `As the trend strengthens, RSI crosses above 70, and stays above 70 for ${best} consecutive sessions.`],
          [`Jika anda menjual hanya kerana RSI melepasi 70, anda terlepas kenaikan lanjut sebanyak ${E.RM(gainAfter)} sesaham dalam contoh ini.`, `If you had sold just because RSI crossed 70, you would have missed a further rise of ${E.RM(gainAfter)} per share in this example.`],
          [`Dalam uptrend yang kuat, RSI tinggi menunjukkan momentum yang kuat. Perhatikan juga, semasa pullback, RSI hanya turun ke sekitar ${Math.round(pbMin)}, tidak jatuh ke bawah 40.`, `In a strong uptrend, a high RSI shows strong momentum. Notice too that during the pullback, RSI only dipped to around ${Math.round(pbMin)}, staying above 40.`],
          ['Sebab itu ramai trader menggunakan RSI 50 sebagai rujukan momentum: di atas 50, momentum condong bullish; di bawah 50, condong bearish.', 'That is why many traders use RSI 50 as a momentum reference: above 50, momentum leans bullish; below 50, it leans bearish.']]),
        ann: (ch, S, C, A) => {
          E.oscUnder(S, C, ch, rR, { y: 150 + 400 + 12, h: 230, at: A(1, -.3), bands: [{ v1: 70, v2: 100, c: C.bear, at: A(1, .5) }, { v1: 0, v2: 30, c: C.bull, at: A(1, 1) }], marks: [{ i: ob1, at: A(2, 1), t: 'RSI > 70', c: C.bear }, { i: rR.indexOf(pbMin), at: A(4, 2.5), t: `≈${Math.round(pbMin)}`, below: true, c: C.amber }] });
          ch.marker({ i: ob1, p: rK[ob1][3], c: C.bear, t: 'RSI crosses 70', pos: 'below', dx: -70, at: A(2, 1.2), fs: 18 });
          ch.measure({ i: E.argHi(rK, ob1, 46), p1: rC[ob1], p2: rC[ob1] + gainAfter, c: C.bull, t: `+${E.RM(gainAfter)} after`, at: A(3, 1), dx: 26, tx: 18, anchor: 'start' });
        }
      }),
      E.chart({
        label: 'RSI · OVERSOLD IN A DOWNTREND', kicker: 'RSI IN CONTEXT', title: 'Oversold does not automatically mean buy', cand: dK, h: 400, slots: dK.length + 3,
        ptitle: 'STOCK XYZ · DAILY · FICTIONAL ILLUSTRATION', rev: [[dK.length - 1, 0, .2, .07]],
        cues: Q([['Sebaliknya, dalam downtrend, RSI boleh kekal oversold untuk tempoh yang lama.', 'In reverse, in a downtrend, RSI can stay oversold for a long time.'],
          [`Dalam contoh ini, selepas RSI jatuh di bawah 30, harga masih jatuh sebanyak ${E.RM(dropAfter)} lagi.`, `In this example, after RSI fell below 30, price still dropped by another ${E.RM(dropAfter)}.`],
          ['Membeli hanya kerana RSI oversold bermaksud anda melawan trend tanpa sebarang pengesahan.', 'Buying just because RSI is oversold means fighting the trend without any confirmation.'],
          ['Peraturannya: RSI memberi konteks momentum. Keputusan masuk memerlukan struktur harga, lokasi dan pengesahan.', 'The rule: RSI gives momentum context. An entry decision needs price structure, location and confirmation.']]),
        ann: (ch, S, C, A) => {
          E.oscUnder(S, C, ch, dR, { y: 150 + 400 + 12, h: 230, at: A(0, .2), bands: [{ v1: 0, v2: 30, c: C.bull, at: A(1, 0) }], marks: [{ i: os1, at: A(1, .3), t: 'RSI < 30', below: true, c: C.bull }] });
          ch.marker({ i: os1, p: dK[os1][3], c: C.bull, t: 'RSI < 30', at: A(1, .5), fs: 18 });
          ch.measure({ i: E.argLo(dK, os1), p1: dC[os1], p2: dC[os1] - dropAfter, c: C.bear, t: `−${E.RM(dropAfter)} after`, at: A(1, 1.5), dx: 24, tx: 18, anchor: 'start' });
        }
      }),
      E.chart({
        label: 'RSI · DIVERGENCE', kicker: 'RSI DIVERGENCE', title: 'Divergence: extra context, not a trigger', cand: vK, h: 400, slots: vK.length + 3,
        ptitle: 'STOCK DEF · DAILY · FICTIONAL ILLUSTRATION', rev: [[vK.length - 1, 0, .2, .05]],
        cues: Q([['RSI juga boleh menunjukkan divergence, iaitu apabila harga dan RSI bergerak berlawanan arah.', 'RSI can also show divergence, when price and RSI move in opposite directions.'],
          ['Di sini, harga membuat high yang lebih tinggi, tetapi RSI membuat high yang lebih rendah. Ini dipanggil bearish divergence.', 'Here, price makes a higher high, but RSI makes a lower high. This is called bearish divergence.'],
          ['Ia menunjukkan momentum kenaikan semakin lemah. Tetapi divergence boleh berterusan lama, dan harga boleh terus naik.', 'It shows the upward momentum is weakening. But divergence can persist for a long time, and price can keep rising.'],
          ['Gunakan divergence sebagai konteks tambahan, contohnya untuk lebih berhati-hati, bukan sebagai isyarat jual automatik.', 'Use divergence as additional context, for example to be more cautious, not as an automatic sell signal.']]),
        ann: (ch, S, C, A) => {
          E.oscUnder(S, C, ch, vR, { y: 150 + 400 + 12, h: 230, at: A(0, .2), segs: [{ i1: r1, i2: r2i, c: C.bear, at: A(1, 2.5) }], marks: [{ i: r1, at: A(1, 2), c: C.bear }, { i: r2i, at: A(1, 2.4), t: 'LOWER HIGH', c: C.bear }] });
          ch.marker({ i: h1, p: vK[h1][1], c: C.bull, at: A(1, .5) }); ch.marker({ i: h2, p: vK[h2][1], c: C.bull, t: 'HIGHER HIGH', at: A(1, .9), fs: 18 });
          ch.arrow({ i1: h1, p1: vK[h1][1], i2: h2, p2: vK[h2][1], c: C.bull, at: A(1, 1), dash: true });
        }
      }),
      L.bullets({
        label: 'PROFESSIONAL INSIGHT', kicker: 'PROFESSIONAL INSIGHT', title: 'Using filters like a professional',
        cues: Q([['Beberapa panduan profesional untuk menggunakan filter.', 'A few professional guidelines for using filters.'],
          ['Pertama, gunakan filter kecairan dahulu. Peluang pada saham yang tidak boleh anda jual dengan mudah ialah risiko tersembunyi.', 'First, apply liquidity filters first. An opportunity in a stock you cannot sell easily is a hidden risk.'],
          ['Kedua, setiap filter mesti ada sebab. Terlalu banyak filter akan menghasilkan senarai kosong; terlalu sedikit menghasilkan terlalu banyak saham.', 'Second, every filter needs a reason. Too many filters produce an empty list; too few produce too many stocks.'],
          ['Ketiga, nilai parameter seperti RSI 50 hingga 70 ialah pilihan strategi, bukan peraturan pasaran. Uji dan rekod hasilnya.', 'Third, parameter values like RSI 50 to 70 are strategy choices, not market rules. Test them and record the results.'],
          ['Keempat, data screener boleh ditangguhkan atau dikemas kini pada akhir hari bergantung pada langganan dan bursa. Sahkan pada carta.', 'Fourth, screener data may be delayed or updated at the end of the day, depending on your subscription and the exchange. Confirm on the chart.']]),
        items: [{ t: 'Liquidity first — you must be able to exit', c: C.green, k: 1 }, { t: 'Every filter needs a reason', c: C.blue, k: 2 }, { t: 'Parameters are strategy choices, not market rules', c: C.amber, k: 3 }, { t: 'Data may be delayed — confirm on the chart', c: C.bear, k: 4 }]
      }),
      L.summary({
        title: 'Screener fundamentals — what to remember', size: 27,
        points: [{ t: 'Screener = candidates, not buy signals', s: { t: 'Screener menghasilkan calon, bukan isyarat beli.', en: 'A screener produces candidates, not buy signals.' } },
          { t: 'Liquidity filters protect execution', s: { t: 'Filter kecairan melindungi pelaksanaan dagangan anda.', en: 'Liquidity filters protect your trade execution.' } },
          { t: 'RVOL = current ÷ average volume · no direction', s: { t: 'RVOL ialah volume semasa dibahagi volume purata, dan ia tidak menunjukkan arah.', en: 'RVOL is current volume divided by average volume, and it shows no direction.' } },
          { t: 'Overbought ≠ sell · Oversold ≠ buy', s: { t: 'Overbought bukan isyarat jual, oversold bukan isyarat beli.', en: 'Overbought is not a sell signal, and oversold is not a buy signal.' } },
          { t: 'RSI 50 = momentum reference · divergence = context', s: { t: 'RSI 50 ialah rujukan momentum, dan divergence ialah konteks tambahan.', en: 'RSI 50 is a momentum reference, and divergence is additional context.' } }]
      }),
      L.kc({
        qs: [{ q: 'Average volume 400,000 · today 1,000,000. RVOL?', a: '1,000,000 ÷ 400,000 = 2.5 — activity is 2.5× normal. Direction still unknown.', qs: { t: 'Soalan satu. Volume purata 400,000, volume hari ini 1,000,000. Berapakah RVOL?', en: 'Question one. Average volume is 400,000, and today\'s volume is 1,000,000. What is the RVOL?' }, as: { t: 'Jawapan: 1,000,000 dibahagi 400,000 sama dengan 2.5. Aktiviti dua setengah kali ganda, tetapi arah masih belum diketahui.', en: 'Answer: 1,000,000 divided by 400,000 equals 2.5. Activity is two and a half times normal, but the direction is still unknown.' } },
          { q: 'RSI is 76 in a strong uptrend. Sell?', a: 'Not automatically. In strong trends RSI can stay above 70. Look for structure and confirmation.', qs: { t: 'Soalan dua. RSI ialah 76 dalam uptrend yang kuat. Perlukah anda jual?', en: 'Question two. RSI is 76 in a strong uptrend. Should you sell?' }, as: { t: 'Tidak secara automatik. Dalam trend kuat, RSI boleh kekal di atas 70. Cari struktur harga dan pengesahan.', en: 'Not automatically. In strong trends, RSI can stay above 70. Look for price structure and confirmation.' } },
          { q: 'Price falls 6% on RVOL 3.0. Bullish?', a: 'No. High volume on a falling price signals heavy selling pressure.', qs: { t: 'Soalan tiga. Harga jatuh 6 peratus dengan RVOL 3.0. Adakah ini bullish?', en: 'Question three. Price falls 6 percent on an RVOL of 3.0. Is this bullish?' }, as: { t: 'Tidak. Volume tinggi ketika harga jatuh menunjukkan tekanan jualan yang kuat.', en: 'No. High volume on a falling price shows heavy selling pressure.' } }]
      }),
      E.map({ cur: '4.1A', next: '4.1B', say: ['Seterusnya, dalam Video 4.1B, kita bina tiga screener profesional langkah demi langkah.', 'Next, in Video 4.1B, we build three professional screeners step by step.'] }),
      L.refs({ items: [E.REF.tvScreener, E.REF.tvFilters, E.REF.wilder, E.REF.oneil, E.REF.elder], say: { t: 'Rujukan untuk video ini dipaparkan di skrin. Sentiasa semak dokumentasi rasmi platform untuk maklumat terkini.', en: 'The references for this video are shown on screen. Always check the official platform documentation for current information.' } }),
      E.disclaimer({}),
      E.closing({ next: 'Next: Video 4.1B — Building Three Professional Screeners' })
    ]
  });
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
