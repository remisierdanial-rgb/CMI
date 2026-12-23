/* CMI Equity Series — MODULE 3 · VIDEO 01: Technical Analysis Overview
 * Cues: c(BM subtitle, EN narration). All charts are hypothetical; every label/indicator is computed from the candles. */
(function () {
  const br = typeof window !== 'undefined';
  const L = br ? window.L : require('../_lib.js'), Q = br ? window.EQ : require('../_eq.js');
  const C = { bull: '#26a69a', bear: '#ef5350', liq: '#22d3ee', poi: '#8b7cf6', amber: '#e8b44c', blue: '#5b8def', green: '#34d399', text: '#f1f5fb', sub: '#9aa8be', dim: '#7f8da6' };
  const c = (t, en) => ({ t, en });
  const HYP = 'HYPOTHETICAL ILLUSTRATION';

  /* ================= chart data ================= */
  const D = {};
  // hook: advance with pullbacks
  D.hook = Q.build(1.80, [[9, 2.06], [5, 1.96], [9, 2.27], [6, 2.13], [7, 2.26], [5, 2.15], [9, 2.50]], { seed: 11 });
  D.hookV = Q.vol(D.hook, 100, 5, i => i >= 42 ? 1.7 : 1);
  // expectations: rally into results, then a decline on "good" news
  D.news = Q.build(1.80, [[8, 1.92], [4, 1.88], [9, 2.12], [4, 2.07], [8, 2.32], [1, 2.25, 0, .02], [6, 2.12], [4, 2.17], [6, 2.05]], { seed: 21, noise: .010 });
  D.newsI = 33;
  // price action
  D.pa = Q.build(2.00, [[3, 2.03], [7, 2.32, .008], [7, 2.22, .008, .02], [4, 2.30], [1, 2.31, 0, .01], [8, 2.44, .012, .03]], { seed: 8, noise: .008 });
  // volume pair: same range, two breakouts
  const rng = [[5, 2.14], [4, 2.05], [5, 2.15], [5, 2.06], [5, 2.14], [3, 2.10]];
  D.vA = Q.build(2.05, rng.concat([[2, 2.22, 0], [3, 2.20, .005], [5, 2.33]]), { seed: 5, noise: .008, wick: .010 });
  D.vB = Q.build(2.05, rng.concat([[2, 2.20, 0], [2, 2.18, .005], [6, 2.07]]), { seed: 5, noise: .008, wick: .010 });
  D.vBrk = 27;
  D.vAv = Q.vol(D.vA, 100, 9, i => i === 27 || i === 28 ? 2.6 : i > 28 ? 1.4 : .85);
  D.vBv = Q.vol(D.vB, 100, 9, i => i === 27 || i === 28 ? .62 : .85);
  // one stock, three timeframes: weekly & 60-min are built from the SAME daily candles
  D.day = Q.build(1.60, [[25, 1.88], [12, 1.80], [28, 2.14], [13, 2.04], [32, 2.46], [10, 2.32], [5, 2.33, .03, .05]], { seed: 33, noise: .016, wick: .02 });
  D.week = Q.agg(D.day, 5);
  D.dayView = D.day.slice(-40);
  { const R = Q.rng(4); D.hour = D.day.slice(-5).flatMap(d => Q.split(d, 8, R)); }
  // four lenses
  D.lt = Q.build(2.00, [[7, 2.18], [4, 2.11], [7, 2.30], [4, 2.22], [7, 2.42]], { seed: 3, noise: .008, wick: .012 });
  D.lm = Q.build(2.00, [[7, 2.26], [4, 2.18], [7, 2.34], [4, 2.29], [7, 2.37]], { seed: 6, noise: .006, wick: .012 });
  D.lv = Q.build(2.18, [[8, 2.20, .008, .008], [8, 2.19, .008, .008], [3, 2.28, .05, .04], [3, 2.12, .05, .04], [3, 2.30, .05, .04], [4, 2.20, .05, .04]], { seed: 9 });
  D.ls = Q.build(2.00, [[7, 2.18], [4, 2.10], [7, 2.30], [5, 2.20], [4, 2.26], [5, 2.12]], { seed: 13, noise: .006, wick: .012 });
  // conditions: advance -> range -> breakdown -> decline
  D.cond = Q.build(1.90, [[8, 2.14], [4, 2.06], [8, 2.32], [5, 2.21], [5, 2.33], [5, 2.22], [5, 2.32], [5, 2.21], [2, 2.13, 0], [4, 2.19, .005], [7, 1.97], [3, 2.02], [4, 1.92]], { seed: 17, noise: .008, wick: .012 });
  // indicator study: decline, turn, long advance
  D.ind = Q.build(2.30, [[14, 2.02], [3, 2.05], [4, 2.00], [8, 2.17], [3, 2.13], [12, 2.44], [3, 2.41], [9, 2.62], [6, 2.48]], { seed: 29, noise: .008, wick: .014 });
  D.sma = Q.sma(D.ind, 20); D.rsi = Q.rsi(D.ind, 14);
  D.indLow = Q.ext(D.ind, 0, 30, false).i;
  D.cross = D.ind.findIndex((x, i) => i > D.indLow && D.sma[i] && x[3] > D.sma[i]);
  D.smaTurn = D.sma.findIndex((v, i) => i > D.indLow && v > D.sma[i - 1]);
  D.ob = D.rsi.findIndex(v => v !== null && v > 70);
  D.indTop = Q.ext(D.ind, 0, D.ind.length - 1, true).i;
  // same hammer, two contexts
  const HAM = (p) => [p, +(p + .01).toFixed(2), +(p - .09).toFixed(2), +(p + .01).toFixed(2)].map((v, i) => i === 1 ? +(p + .015).toFixed(2) : v);
  D.hamA = Q.build(2.10, [[5, 2.27], [5, 2.02], [5, 2.28], [5, 2.01], [4, 2.19], [2, 2.14]], { seed: 41, noise: .008, wick: .012 }).concat([HAM(2.14)]);
  D.hamB = Q.build(1.86, [[7, 2.10], [4, 2.02], [8, 2.30], [7, 2.14, .006]], { seed: 43, noise: .008, wick: .012 }).concat([HAM(2.14)]);
  // trade plan and its two possible outcomes (shared history)
  const hist = Q.build(1.84, [[7, 2.05], [4, 1.98], [8, 2.27], [6, 2.05, .006]], { seed: 51, noise: .008, wick: .012 }).concat([[2.05, 2.06, 2.01, 2.04], [2.04, 2.11, 2.03, 2.10]]);
  D.plan = hist;
  D.win = hist.concat([[2.10, 2.14, 2.08, 2.13], [2.13, 2.15, 2.11, 2.12], [2.12, 2.19, 2.11, 2.18], [2.18, 2.24, 2.17, 2.23], [2.23, 2.25, 2.19, 2.20], [2.20, 2.28, 2.19, 2.27], [2.27, 2.33, 2.26, 2.32], [2.32, 2.36, 2.30, 2.35], [2.35, 2.42, 2.34, 2.40]]);
  D.loss = hist.concat([[2.10, 2.14, 2.08, 2.13], [2.13, 2.14, 2.09, 2.10], [2.10, 2.12, 2.06, 2.07], [2.07, 2.09, 2.04, 2.08], [2.08, 2.09, 2.02, 2.03], [2.03, 2.04, 1.98, 1.99], [1.99, 2.01, 1.95, 1.96], [1.96, 1.99, 1.94, 1.98], [1.98, 1.99, 1.92, 1.93]]);
  D.trade = { entry: 2.10, sl: 2.00, tp: 2.40, i: hist.length };

  /* ================= scene helpers ================= */
  const chart = (S, o) => {
    const ch = S.chart(Object.assign({ x: 60, y: 160, w: 1800, h: 560, dec: 2, step: .1 }, Q.range(o.candles), o));
    ch.last = o.candles.length - 1; return ch;
  };
  const side = (S, o) => L.side(S, o, 1330, 160, 530, o.h || 560);
  const foot = (S, t, at, y) => S.el(`<div class="body" style="color:#9aa8be;font-size:26px">${t}</div>`, { x: 60, y: y || 742, w: 1800 }, { at });
  const big = (S, t, at, y) => S.el(`<div style="font:800 40px/1.25 Inter;letter-spacing:-.4px;text-align:center;width:1800px">${t}</div>`, { x: 60, y }, { at });
  const am = t => `<span style="color:#e8b44c">${t}</span>`;
  const topBar = (S, x, y, w, col, at) => S.el('', { x, y, w, h: 3, style: `background:${col};border-radius:2px` }, { at, dy: 0 });

  const scenes = [
    /* 1 */ { label: 'HOOK', lead: 3.3, cues: [
      c('Ini ialah carta kosong. Tiada harga, tiada sejarah, tiada konteks.', 'This is a blank chart. No price, no history, no context.'),
      c('Sekarang, tambah harga. Setiap candle merekodkan di mana dagangan sebenarnya berlaku.', 'Now, add price. Every candle records where trading actually took place.'),
      c('Tambah volume, dan kita nampak berapa banyak saham yang bertukar tangan.', 'Add volume, and we can see how many shares changed hands.'),
      c('Tambah trend, support dan resistance, dan carta ini mula menjadi seperti peta.', 'Add trend, support and resistance, and the chart starts to look like a map.'),
      c('Tetapi peta bukan ramalan. Jadi, apa sebenarnya yang boleh diberitahu oleh Technical Analysis?', 'But a map is not a forecast. So what can technical analysis really tell us?')],
      build(S) {
        const k = D.hook, lo1 = Q.ext(k, 25, 31, false), lo2 = Q.ext(k, 37, 43, false), hi1 = Q.ext(k, 20, 26, true), hi2 = Q.ext(k, 32, 38, true);
        const ch = chart(S, { y: 60, h: 760, candles: k, vol: D.hookV, volH: 110, volAt: S.at(2), title: `STOCK A · DAILY · ${HYP}`, slots: 58, at: S.at(0, -.6) });
        ch.reveal(ch.last, S.at(1), .085);
        ch.path({ pts: Q.pts(Q.sma(k, 20)), c: C.blue, at: S.at(3), label: 'TREND · MA20' });
        ch.zone({ from: hi1.i - 2, to: 'end', p1: Math.min(hi1.p, hi2.p) - .015, p2: Math.max(hi1.p, hi2.p) + .005, c: C.bear, at: S.at(3, 1.4), label: 'RESISTANCE ZONE' });
        ch.zone({ from: lo1.i - 2, to: 'end', p1: Math.min(lo1.p, lo2.p) - .005, p2: Math.max(lo1.p, lo2.p) + .015, c: C.bull, at: S.at(3, .7), label: 'SUPPORT ZONE', lpos: 'below' });
        S.el(`<div style="font:800 40px Inter;color:#e8b44c">A map — not a forecast.</div>`, { x: 130, y: 150 }, { at: S.at(4) });
      } },

    /* 2 */ L.title({
      kicker: 'VIDEO 01 · MODULE 3 · READING CHART & MARKET', title: 'Technical Analysis<br>Overview', sub: 'Price · Volume · Timeframe · Context · Risk',
      cues: [
        c('Selamat datang ke Modul 3: Reading Chart and Market. Ini video pertama.', 'Welcome to Module Three: Reading Chart and Market. This is the first video.'),
        c('Kita akan bina asasnya: apa itu Technical Analysis, dan bagaimana ia berbeza daripada Fundamental Analysis.', 'We will build the foundation: what technical analysis is, and how it differs from fundamental analysis.'),
        c('Kemudian, cara membaca harga, volume dan timeframe secara bersama.', 'Then, how to read price, volume and timeframe together.'),
        c('Selepas itu, tempat sebenar indikator, dan kenapa konteks perlu datang sebelum signal.', 'After that, where indicators really belong, and why context must come before any signal.'),
        c('Akhir sekali, cara menukar analisis menjadi pelan yang mengawal risiko.', 'And finally, how to turn analysis into a plan that controls risk.')],
      obj: [{ t: 'Technical vs Fundamental Analysis', k: 1 }, { t: 'Reading price, volume & timeframe', k: 2 }, { t: 'Indicators in their proper place · context before signal', k: 3 }, { t: 'Entry, exit, invalidation & risk', k: 4 }],
      schem: { panel: false, pts: [[0, .1], [.22, .42], [.34, .28], [.6, .7], [.72, .55], [1, .95]], k: 0, d: .6 }
    }),

    /* 3 */ { label: 'WHAT IS TECHNICAL ANALYSIS', cues: [
      c('Technical Analysis ialah kajian tentang tingkah laku pasaran, terutamanya melalui carta.', 'Technical analysis is the study of market behaviour, mainly through charts.'),
      c('Bahan asasnya mudah. Pertama, harga: di mana pasaran berdagang.', 'Its raw material is simple. First, price: where the market traded.'),
      c('Kedua, volume: berapa banyak yang didagangkan.', 'Second, volume: how much was traded.'),
      c('Ketiga, masa: berapa lama pergerakan itu mengambil masa, dan pada timeframe mana kita melihatnya.', 'Third, time: how long the move took, and on which timeframe we are looking at it.'),
      c('Daripada tiga maklumat ini, kita menilai apa yang lebih mungkin berlaku, dan pada harga mana kita ternyata salah.', 'From these three inputs, we judge what is more likely, and at what price we would be wrong.'),
      c('Jadi, ia satu rangka kerja kebarangkalian. Ia bukan mesin ramalan.', 'So it is a framework for thinking in probabilities. It is not a prediction machine.')],
      build(S) {
        S.heading('DEFINITION', 'What is Technical Analysis?', S.at(0, -.3));
        S.el('<div class="lead" style="font-size:32px">The study of <b style="color:#f1f5fb">market behaviour</b>, mainly through charts.</div>', { x: 60, y: 150 }, { at: S.at(0, .4) });
        [['PRICE', 'Where the market traded', C.bull, 1], ['VOLUME', 'How much was traded', C.blue, 2], ['TIME', 'How long it took · which timeframe', C.poi, 3]].forEach((q, i) => {
          const x = 60 + i * 610; S.el('', { x, y: 230, w: 580, h: 300, cls: 'panel' }, { at: S.at(q[3]) }); topBar(S, x, 230, 580, q[2], S.at(q[3]));
          S.el(`<div style="font:800 34px Inter;color:${q[2]}">${q[0]}</div><div class="cb" style="font:400 24px Inter;color:#9aa8be;margin-top:8px">${q[1]}</div>`, { x: x + 28, y: 256 }, { at: S.at(q[3], .1) });
          const s = S.svg(x + 28, 370, 524, 140), kk = D.hook.slice(18, 42), Y = p => 135 - (p - 2.08) / .24 * 130;
          S.anim(t => { const e = t - S.at(q[3], .3); let g = '';
            kk.forEach((d, j) => { const p = Math.max(0, Math.min(1, (e - j * .05) / .25)); if (p <= 0) return; const X = 10 + j * 21.8, col = d[3] >= d[0] ? C.bull : C.bear;
              if (i === 0) g += `<g opacity="${p}"><line x1="${X}" x2="${X}" y1="${Y(d[1])}" y2="${Y(d[2])}" stroke="${col}" stroke-width="2"/><rect x="${X - 6}" y="${Math.min(Y(d[0]), Y(d[3]))}" width="12" height="${Math.max(2, Math.abs(Y(d[0]) - Y(d[3])))}" fill="${col}"/></g>`;
              if (i === 1) { const h = D.hookV[18 + j] / 240 * 130 * p; g += `<rect x="${X - 7}" y="${135 - h}" width="14" height="${h}" fill="${C.blue}" opacity=".8"/>`; }
              if (i === 2) g += `<line x1="${X}" x2="${X}" y1="${j % 6 ? 80 : 58}" y2="100" stroke="${j % 6 ? '#5f6e86' : C.poi}" stroke-width="2" opacity="${p}"/>`; });
            if (i === 2 && e > 0) g += `<line x1="10" x2="${10 + 501 * Math.min(1, e / 1.4)}" y1="100" y2="100" stroke="${C.poi}" stroke-width="2.5"/>`;
            s.innerHTML = g; });
        });
        S.flow([{ id: 'a', x: 60, y: 580, w: 580, h: 84, t: 'What is more likely?', c: C.bull, at: S.at(4, .2) }, { id: 'b', x: 670, y: 580, w: 580, h: 84, t: 'At what price am I wrong?', c: C.bear, at: S.at(4, 3) }, { id: 'd', x: 1280, y: 580, w: 580, h: 84, t: 'What do I risk if I am?', c: C.amber, at: S.at(4, 4.6) }], []);
        big(S, `A ${am('probability')} framework — not a prediction machine.`, S.at(5), 715);
      } },

    /* 4 */ { label: 'FUNDAMENTAL vs TECHNICAL', cues: [
      c('Bandingkan dua cara melihat syarikat yang sama. Ini contoh hipotetikal.', 'Compare two ways of looking at the same company. This is a hypothetical example.'),
      c('Fundamental Analysis mengkaji perniagaan: hasil, keuntungan, hutang, aliran tunai dan prospek.', 'Fundamental analysis studies the business: revenue, profit, debt, cash flow and prospects.'),
      c('Ia bertanya: berapakah nilai syarikat ini?', 'It asks: what is this company worth?'),
      c('Technical Analysis mengkaji pasaran bagi saham itu: trend, struktur, volume dan reaksi harga.', 'Technical analysis studies the market for the stock: trend, structure, volume and price reaction.'),
      c('Ia bertanya: bagaimana pasaran sedang bertindak, dan di mana risiko saya boleh ditentukan?', 'It asks: how is the market behaving right now, and where can my risk be defined?'),
      c('Perhatikan: keuntungan boleh meningkat sementara harga saham menurun. Perniagaan dan saham tidak sentiasa bergerak serentak.', 'Notice this: profit can grow while the share price falls. The business and the stock do not always move together.')],
      build(S) {
        S.heading('TWO LENSES · ONE COMPANY', 'Fundamental Analysis vs Technical Analysis', S.at(0, -.3));
        S.el('', { x: 60, y: 160, w: 885, h: 560, cls: 'panel' }, { at: S.at(1, -.2) }); topBar(S, 60, 160, 885, C.blue, S.at(1, -.2));
        S.el(`<div class="ptitle">NET PROFIT · RM MILLION · ${HYP}</div>`, { x: 84, y: 184 }, { at: S.at(1) });
        const s = S.svg(84, 220, 840, 330), V = [18, 21, 25, 29, 34];
        S.anim(t => { let g = '<line x1="20" x2="820" y1="290" y2="290" stroke="rgba(148,170,210,.25)"/>'; V.forEach((v, i) => { const p = CMI.ease((t - S.at(1, .4 + i * .45)) / .7), h = v * 6.6 * p, x = 60 + i * 155; if (p <= 0) return; g += `<rect x="${x}" y="${290 - h}" width="86" height="${h}" rx="4" fill="${C.blue}" opacity=".85"/><text x="${x + 43}" y="${276 - h}" text-anchor="middle" font-family="JBM" font-size="20" fill="#f1f5fb" opacity="${p}">${v}</text><text x="${x + 43}" y="318" text-anchor="middle" font-family="JBM" font-size="16" fill="#5f6e86">YEAR ${i + 1}</text>`; }); s.innerHTML = t > S.at(1) ? g : ''; });
        S.el('<div class="kicker" style="font-size:16px;color:#5b8def">FUNDAMENTAL ANALYSIS ASKS</div><div style="font:700 30px/1.3 Inter;margin-top:8px">What is the company worth?</div>', { x: 100, y: 590 }, { at: S.at(2) });
        const k = Q.build(2.50, [[7, 2.36], [4, 2.42], [8, 2.20], [4, 2.27], [8, 2.08]], { seed: 61, noise: .008 });
        const ch = chart(S, { x: 975, w: 885, h: 400, candles: k, title: `SAME STOCK · ${HYP}`, at: S.at(3, -.2), slots: 34 }); ch.reveal(ch.last, S.at(3), .1); topBar(S, 975, 160, 885, C.amber, S.at(3, -.2));
        S.el('', { x: 975, y: 570, w: 885, h: 150, cls: 'panel' }, { at: S.at(4, -.2) });
        S.el('<div class="kicker" style="font-size:16px">TECHNICAL ANALYSIS ASKS</div><div style="font:700 30px/1.3 Inter;margin-top:8px">How is the market behaving — and where is my risk?</div>', { x: 1003, y: 590 }, { at: S.at(4) });
        big(S, `Profit ${'<span style="color:#5b8def">up</span>'} · price <span style="color:#ef5350">down</span> — the business and the stock can diverge.`, S.at(5), 748);
      } },

    /* 5 */ { label: 'USING BOTH', cues: [
      c('Kedua-duanya bukan musuh. Ia menjawab soalan yang berbeza.', 'The two are not enemies. They answer different questions.'),
      c('Data yang digunakan berbeza: laporan kewangan di satu pihak, harga dan volume di pihak yang lain.', 'They use different data: financial statements on one side, price and volume on the other.'),
      c('Tempohnya biasanya berbeza juga, walaupun Technical Analysis boleh digunakan pada carta mingguan dan bulanan.', 'The horizon often differs too, although technical analysis also works with weekly and monthly charts.'),
      c('Kelemahannya juga berbeza. Nilai boleh kekal salah untuk masa yang lama, dan carta boleh memberi signal palsu.', 'Their weaknesses differ as well. A stock can stay mispriced for a long time, and a chart can give false signals.'),
      c('Sebab itu ramai pelabur menggabungkannya: asas perniagaan untuk apa yang dibeli, dan carta untuk bila, serta di mana mereka silap.', 'That is why many investors combine them: the business for what to buy, and the chart for when, and for where they are wrong.')],
      build(S) {
        S.heading('SIDE BY SIDE', 'Different questions, different tools', S.at(0, -.3));
        S.table(60, 160, 1800, ['', 'Fundamental Analysis', 'Technical Analysis'], [
          ['Main question', 'What is it worth?', 'How is it behaving?'], ['Data', 'Earnings · balance sheet · cash flow · industry', 'Price · volume · time'],
          ['Typical horizon', 'Often quarters to years', 'Minutes to years — depends on timeframe'], ['Main weakness', 'Mispricing can last a long time', 'False signals · subjective reading'],
          ['Combined use', '<b style="color:#5b8def">WHAT</b> to consider', '<b style="color:#e8b44c">WHEN</b> — and where the idea is wrong']],
          [S.at(0, .5), S.at(1), S.at(2), S.at(3), S.at(4)], { colw: ['20%', '40%', '40%'], fs: 27, at: S.at(0, .1) });
      } },

    /* 6 */ { label: 'WHY STUDY PRICE', cues: [
      c('Kenapa kita mengkaji pergerakan harga? Mari lihat bagaimana harga itu terbentuk.', 'Why do we study price movement? Let us look at how a price is formed.'),
      c('Dalam buku pesanan, pembeli meletakkan bid, dan penjual meletakkan ask.', 'In the order book, buyers post bids, and sellers post asks.'),
      c('Apabila seorang pembeli mahu segera, dia membeli terus pada harga ask.', 'When a buyer is in a hurry, they simply buy at the ask price.'),
      c('Bila semua saham pada harga itu habis dibeli, dagangan seterusnya mesti berlaku pada harga lebih tinggi. Harga pun naik.', 'Once all the shares at that price are taken, the next trade must happen higher. The price moves up.'),
      c('Ingat, setiap dagangan ada pembeli dan ada penjual. Harga bergerak kerana satu pihak lebih mendesak.', 'Remember, every trade has both a buyer and a seller. Price moves because one side is more urgent.'),
      c('Jadi carta ialah rekod keputusan sebenar. Tetapi ia tidak memberitahu siapa yang membeli, atau sebabnya.', 'So a chart is a record of real decisions. But it does not tell us who was buying, or why.')],
      build(S) {
        S.heading('WHY PRICE?', 'How a price moves', S.at(0, -.3));
        S.el('', { x: 60, y: 160, w: 885, h: 560, cls: 'panel' }, { at: S.at(1, -.3) });
        S.el(`<div class="ptitle">ORDER BOOK · ${HYP}</div>`, { x: 84, y: 180 }, { at: S.at(1, -.2) });
        const s = S.svg(60, 160, 885, 560), rows = [['2.05', 420, 1], ['2.04', 360, 1], ['2.03', 300, 1], ['2.02', 280, 0], ['2.01', 410, 0], ['2.00', 520, 0]];
        S.anim(t => { const eat = CMI.ease((t - S.at(2, 1.2)) / Math.max(1, S.at(3, 1.2) - S.at(2, 1.2))); let g = '';
          if (t < S.at(1)) { s.innerHTML = ''; return; }
          g += `<text x="300" y="92" text-anchor="middle" font-family="JBM" font-size="16" fill="#5f6e86">PRICE</text><text x="420" y="92" font-family="JBM" font-size="16" fill="#5f6e86">LOTS WAITING</text>`;
          rows.forEach((r, i) => { const p = CMI.ease((t - S.at(1, .2 + (r[2] ? (2 - i) * .2 + 1.4 : (i - 3) * .2))) / .4), y = 112 + i * 68 + (i > 2 ? 24 : 0), col = r[2] ? C.bear : C.bull, q = i === 2 ? Math.round(r[1] * (1 - eat)) : r[1];
            g += `<g opacity="${p}"><rect x="410" y="${y}" width="${q * .72 * p}" height="48" rx="4" fill="${col}" opacity=".32"/><text x="300" y="${y + 33}" text-anchor="middle" font-family="JBM" font-weight="700" font-size="26" fill="${col}">${r[0]}</text><text x="424" y="${y + 32}" font-family="JBM" font-size="22" fill="#dfe6f0">${q}</text><text x="110" y="${y + 32}" font-family="JBM" font-size="18" fill="#7f8da6">${r[2] ? 'ASK' : 'BID'}</text></g>`; });
          const a = CMI.ease((t - S.at(2, .3)) / .5); if (a > 0) { const lv = eat >= .995 ? 1 : 2, y = 112 + lv * 68 + 24; g += `<g opacity="${a}"><path d="M842,${y} L790,${y - 0.01}" stroke="${C.amber}" stroke-width="4"/><path d="M778,${y} l18,-10 v20 Z" fill="${C.amber}"/><text x="842" y="${y - 18}" text-anchor="end" font-family="JBM" font-size="17" fill="${C.amber}">BUYER LIFTS ASK</text></g>`; }
          s.innerHTML = g; });
        const mk = [[2.02, 2.03, 2.02, 2.03], [2.03, 2.03, 2.02, 2.02], [2.02, 2.03, 2.02, 2.03], [2.03, 2.03, 2.02, 2.03], [2.03, 2.04, 2.03, 2.04]];
        const ch = chart(S, { x: 975, w: 885, h: 330, candles: mk, yMin: 2.005, yMax: 2.055, step: .01, slots: 9, title: 'LAST TRADED PRICE', at: S.at(1, .2) });
        ch.reveal(3, S.at(1, 1), .35); ch.reveal(4, S.at(3, 1.4)); ch.arrow({ i1: 5.2, p1: 2.031, i2: 5.2, p2: 2.041, c: C.bull, at: S.at(3, 2) }); ch.label({ i: 6.8, p: 2.036, t: 'UP ONE TICK', c: C.bull, at: S.at(3, 2.2) });
        S.el('', { x: 975, y: 510, w: 885, h: 210, cls: 'panel' }, { at: S.at(4, -.2) });
        S.bullets([{ t: 'Every trade = one buyer <b>and</b> one seller', c: C.text }, { t: 'Price moves when one side is <b style="color:#e8b44c">more urgent</b>', c: C.amber }, { t: 'A chart does not show <b>who</b> traded, or <b>why</b>', c: C.bear }], 1005, 540, 830, [S.at(4), S.at(4, 3), S.at(5, 2.5)], { size: 27 });
      } },

    /* 7 */ { label: 'MARKET DISCOUNTS INFORMATION', cues: [
      c('Prinsip pertama yang klasik: pasaran mendiskaun maklumat.', 'The first classic principle: the market discounts information.'),
      c('Maksudnya, harga cenderung mencerminkan apa yang peserta pasaran sudah tahu, dan apa yang mereka jangkakan.', 'It means that price tends to reflect what participants already know, and what they expect.'),
      c('Lihat contoh ini. Saham ini naik selama beberapa minggu, sebelum keputusan suku tahunan diumumkan.', 'Look at this example. The stock climbs for several weeks, before the quarterly results are released.'),
      c('Keputusan keluar, dan ia bagus. Tetapi harga jatuh.', 'The results come out, and they are good. But the price falls.'),
      c('Satu penjelasan yang munasabah: berita baik itu sudah dijangka dan sudah diambil kira dalam harga.', 'One reasonable explanation is that good news was already expected, and already in the price.'),
      c('Tetapi ia bukan satu-satunya kemungkinan. Prospek, sentimen pasaran, atau pengambilan untung juga boleh memainkan peranan.', 'But that is not the only possibility. Guidance, market sentiment, or profit taking could also play a part.'),
      c('Dan ini tidak bermakna harga sentiasa betul. Maklumat baharu yang mengejutkan masih boleh menggerakkan pasaran dengan pantas.', 'And it does not mean that price is always right. Genuinely new information can still move the market quickly.')],
      build(S) {
        S.heading('CLASSIC PRINCIPLE', 'The market discounts information', S.at(0, -.3));
        const k = D.news, n = D.newsI, ch = chart(S, { w: 1240, candles: k, title: `STOCK B · DAILY · ${HYP}`, slots: 54, at: S.at(1, -.3) });
        ch.reveal(n - 1, S.at(2), .13); ch.reveal(ch.last, S.at(3, 2.0), .2);
        ch.candleHL({ i1: 12, i2: n - 1, p1: 1.86, p2: 2.36, c: C.blue, t: 'EXPECTATIONS BUILD', at: S.at(2, 3.6), below: true });
        ch.vline({ i: n - .5, c: C.amber, t: 'GOOD RESULTS RELEASED', at: S.at(3, -.1) });
        ch.arrow({ i1: n + 5, p1: 2.31, i2: n + 12, p2: 2.20, c: C.bear, at: S.at(3, 3.2) });
        side(S, { k: 1, kicker: 'READING IT CAREFULLY', title: 'News vs expectations', size: 25, items: [
          { t: 'Price reflects what is <b>known</b> and <b>expected</b>', c: C.blue, k: 1, d: 1 }, { t: 'Good news may already be priced in', c: C.amber, k: 4 }, { t: 'Other causes: guidance · sentiment · profit taking', c: C.amber, k: 5, d: 1.5 }, { t: 'Price is <b>not</b> always right', c: C.bear, k: 6 }, { t: 'Real surprises still move markets', c: C.bear, k: 6, d: 2.8 }] });
        foot(S, 'The chart shows <b style="color:#f1f5fb">what</b> price did. It does not prove <b style="color:#f1f5fb">why</b>.', S.at(5, .5));
      } },

    /* 8 */ { label: 'PRICE ACTION', cues: [
      c('Kerana itu, asas bagi Technical Analysis ialah price action: pergerakan harga itu sendiri.', 'This is why the foundation of technical analysis is price action: the movement of price itself.'),
      c('Mulakan dengan arah. Adakah harga secara umumnya bergerak naik, turun, atau mendatar?', 'Start with direction. Is price broadly moving up, down, or sideways?'),
      c('Kedua, kelajuan. Di sini harga naik dengan pantas dalam beberapa candle sahaja. Ini dipanggil impulse.', 'Second, speed. Here, price climbs quickly in just a few candles. This is called an impulse.'),
      c('Ketiga, kedalaman pullback. Pullback ini hanya mengambil semula sebahagian daripada kenaikan tadi.', 'Third, the depth of the pullback. This one gives back only part of the previous advance.'),
      c('Keempat, reaksi. Apa yang berlaku apabila harga kembali ke swing high yang lama?', 'Fourth, the reaction. What happens when price returns to the old swing high?'),
      c('Empat soalan ini boleh dijawab tanpa satu indikator pun.', 'These four questions can be answered without a single indicator.')],
      build(S) {
        S.heading('THE FOUNDATION', 'Price action comes first', S.at(0, -.3));
        const k = D.pa, hi = Q.ext(k, 6, 12, true), lo = Q.ext(k, 12, 19, false), ch = chart(S, { w: 1240, candles: k, title: `STOCK C · DAILY · ${HYP}`, slots: 37 });
        ch.reveal(3, S.at(0, .4), .1); ch.reveal(hi.i, S.at(0, 1), .15); ch.reveal(lo.i, S.at(0, 2.4), .15); ch.reveal(ch.last, S.at(0, 3.6), .12);
        ch.arrow({ i1: 0, p1: 2.07, i2: ch.last - 3, p2: 2.49, c: '#8794aa', dash: true, at: S.at(1), until: S.at(2, -.3) });
        ch.candleHL({ i1: 3, i2: hi.i, p1: k[3][2] - .01, p2: hi.p + .01, c: C.bull, t: 'IMPULSE', at: S.at(2, .8) });
        ch.candleHL({ i1: hi.i + 1, i2: lo.i, p1: lo.p - .01, p2: Math.max(...k.slice(hi.i + 1, lo.i + 1).map(x => x[1])) + .01, c: C.blue, t: 'PULLBACK', below: true, at: S.at(3, .5) });
        ch.hline({ p: hi.p, from: hi.i, c: C.amber, label: 'OLD SWING HIGH', at: S.at(4, .8), ly: 24 });
        side(S, { k: 1, kicker: 'FOUR QUESTIONS', title: 'Read price before anything else', size: 26, items: [{ t: '<b>Direction</b> — up, down or sideways?', c: C.text, k: 1 }, { t: '<b>Speed</b> — fast impulse or slow drift?', c: C.bull, k: 2 }, { t: '<b>Depth</b> — how much is given back?', c: C.blue, k: 3 }, { t: '<b>Reaction</b> — what happens at old highs and lows?', c: C.amber, k: 4 }] });
        big(S, `Four answers. ${am('Zero indicators.')}`, S.at(5), 748);
      } },

    /* 9 */ { label: 'THE ROLE OF VOLUME', cues: [
      c('Seterusnya, volume. Ia menunjukkan tahap penyertaan dalam sesuatu pergerakan.', 'Next, volume. It shows the level of participation behind a move.'),
      c('Dua carta ini mempunyai julat harga yang sama, dan kedua-duanya menembusi resistance.', 'These two charts share the same price range, and both of them break above resistance.'),
      c('Dalam carta pertama, volume melonjak semasa breakout. Lebih banyak penyertaan menyokong pergerakan itu.', 'In the first chart, volume expands on the breakout. Greater participation supports the move.'),
      c('Dalam carta kedua, volume lemah. Itu satu tanda berhati-hati, dan dalam contoh ini harga kembali ke dalam julat.', 'In the second, volume is weak. That is a caution sign, and in this example price slips back into the range.'),
      c('Tetapi ini bukan peraturan mutlak. Breakout dengan volume tinggi boleh gagal, dan yang bervolume rendah boleh berjaya.', 'But this is not an absolute rule. High-volume breakouts can fail, and low-volume breakouts can work.'),
      c('Bandingkan volume dengan purata saham itu sendiri, dan ketahui apa yang dikira oleh sumber data anda.', 'Compare volume with that stock\'s own average, and know what your data source actually counts.')],
      build(S) {
        S.heading('PARTICIPATION', 'The role of volume', S.at(0, -.3));
        [[D.vA, D.vAv, 60, C.bull, 'VOLUME EXPANDS', 2], [D.vB, D.vBv, 975, C.bear, 'VOLUME IS WEAK', 3]].forEach(([k, v, x, col, lab, q], j) => {
          const res = Math.max(...k.slice(0, 27).map(z => z[1]));
          const ch = chart(S, { x, w: 885, candles: k, vol: v, volH: 130, volMax: Math.max(...D.vAv, ...D.vBv), yMin: 1.98, yMax: 2.40, title: `${j ? 'STOCK E' : 'STOCK D'} · DAILY · ${HYP}`, slots: 41, at: S.at(0, .3 + j * .2), volAt: S.at(0, 1), volHi: i => i === 27 || i === 28 });
          ch.reveal(26, S.at(0, .8), .1); ch.reveal(28, S.at(1, 2.8), .4); ch.reveal(ch.last, S.at(q, 2.6), .3);
          ch.hline({ p: res, from: 2, c: C.amber, label: 'RESISTANCE', side: 'left', ly: -24, at: S.at(1, .6) });
          ch.label({ i: 27.5, p: 2.36, t: lab, c: col, at: S.at(q, .6) });
          topBar(S, x, 160, 885, col, S.at(q));
        });
        foot(S, 'Evidence, not proof. Compare volume with the stock’s <b style="color:#f1f5fb">own average</b> — and know what your data source includes.', S.at(4, .5));
      } },

    /* 10 */ { label: 'TIMEFRAMES', cues: [
      c('Sekarang, timeframe. Tiga carta ini ialah saham yang sama, pada masa yang sama.', 'Now, timeframes. These three charts show the same stock, at the same moment.'),
      c('Carta mingguan: aliran jelas menaik. Ini gambaran besar.', 'The weekly chart: the path is clearly upward. This is the big picture.'),
      c('Kita zoom masuk ke carta harian. Di sini, harga sedang berundur daripada paras tertinggi terbarunya.', 'We zoom in to the daily chart. Here, price is pulling back from its recent high.'),
      c('Zoom sekali lagi, ke carta 60 minit bagi lima hari terakhir. Di sini, harga hanya cuba untuk stabil.', 'Zoom in again, to the 60-minute chart of the last five days. Here, price is only trying to stabilise.'),
      c('Naik, turun, dan mendatar. Ketiga-tiganya betul. Yang berbeza hanyalah jarak kita melihat.', 'Up, down, and flat. All three are correct. What changes is how closely we are looking.'),
      c('Penganalisis biasanya bermula dari timeframe tinggi ke rendah: arah dahulu, kemudian lokasi, kemudian masa untuk bertindak.', 'Analysts usually work from the higher timeframe down: direction first, then location, then timing.')],
      build(S) {
        S.heading('TOP-DOWN READING', 'One stock, three timeframes', S.at(0, -.3));
        const w = 580, y = 160, h = 440;
        const A = chart(S, { x: 60, y, w, h, candles: D.week, title: 'WEEKLY', titleR: '', slots: 27, step: .2, at: S.at(0, .2) });
        const B = chart(S, { x: 670, y, w, h, candles: D.dayView, title: 'DAILY · LAST 8 WEEKS', slots: 42, at: S.at(0, .4) });
        const E = chart(S, { x: 1280, y, w, h, candles: D.hour, title: '60-MINUTE · LAST 5 DAYS', slots: 42, step: .05, yMin: 2.20, yMax: 2.44, at: S.at(0, .6) });
        A.reveal(A.last, S.at(1, -.2), .1); B.reveal(B.last, S.at(2, .8), .07); E.reveal(E.last, S.at(3, .8), .07);
        const z = (ch, k, a, b) => ({ i1: a, i2: b, p1: Math.min(...k.slice(a, b + 1).map(x => x[2])) - .015, p2: Math.max(...k.slice(a, b + 1).map(x => x[1])) + .015, c: C.amber });
        const zA = z(A, D.week, 17, 24), zB = z(B, D.dayView, 35, 39); A.candleHL(Object.assign({ at: S.at(2, -.2) }, zA)); B.candleHL(Object.assign({ at: S.at(3, -.2) }, zB));
        const s = S.svg(0, 0, 1920, 820);
        S.anim(t => { let g = ''; [[A, zA, 60, 670, S.at(2, .1)], [B, zB, 670, 1280, S.at(3, .1)]].forEach(([ch, q, x0, x1, at]) => { const p = CMI.ease((t - at) / .7); if (p <= 0) return; const X = x0 + ch.X(q.i2) + ch.cw * .55, a = y + ch.Y(q.p2), b = y + ch.Y(q.p1); g += `<path d="M${X},${a} L${X + (x1 - X) * p},${a + (y - a) * p} L${X + (x1 - X) * p},${b + (y + h - b) * p} L${X},${b} Z" fill="${C.amber}" fill-opacity=".05" stroke="${C.amber}" stroke-opacity=".45" stroke-dasharray="5 5"/>`; }); s.innerHTML = g; });
        [['UPTREND', C.bull, 60, 1, 1.6], ['PULLBACK', C.bear, 670, 2, 3], ['STABILISING', C.amber, 1280, 3, 5]].forEach(q => S.el(`<span class="tag" style="color:${q[1]};border-color:${q[1]}">${q[0]}</span>`, { x: q[2] + 24, y: 620 }, { at: S.at(q[3], q[4]) }));
        S.flow([['a', '1 · DIRECTION', 'HIGHER TIMEFRAME', 60, 0.6], ['b', '2 · LOCATION', 'MIDDLE TIMEFRAME', 670, 4], ['d', '3 · TIMING', 'LOWER TIMEFRAME', 1280, 5.4]].map(q => ({ id: q[0], t: q[1], s: q[2], x: q[3], y: 690, w, h: 92, c: C.amber, at: S.at(5, q[4]) })), [{ f: 'a', to: 'b', at: S.at(5, 3.6) }, { f: 'b', to: 'd', at: S.at(5, 5) }]);
        S.el(`<div class="ptitle" style="font-size:15px;text-align:right;width:1080px">STOCK F · ${HYP}</div>`, { x: 780, y: 115 }, { at: S.at(0) });
      } },

    /* 11 */ { label: 'TREND · MOMENTUM · VOLATILITY · STRUCTURE', cues: [
      c('Empat perkataan yang sering bercampur aduk. Mari kita asingkan.', 'Four words that often get mixed up. Let us separate them.'),
      c('Trend ialah arah umum harga. Di sini, ke atas.', 'Trend is the general direction of price. Here, it is up.'),
      c('Momentum ialah kekuatan atau kepantasan pergerakan. Harga masih naik di sini, tetapi setiap kenaikan semakin kecil.', 'Momentum is the strength, or rate, of the move. Price still rises here, but each advance is smaller than the last.'),
      c('Volatility ialah saiz turun naik harga. Julat candle yang kecil menjadi besar. Ia tidak memberitahu arah.', 'Volatility is the size of the price swings. Small candles turn into large ones. It says nothing about direction.'),
      c('Market structure ialah susunan swing high dan swing low. Di sini, low terakhir jatuh di bawah low sebelumnya.', 'Market structure is the sequence of swing highs and swing lows. Here, the last low drops below the previous one.'),
      c('Satu saham boleh berada dalam uptrend, dengan momentum yang perlahan dan volatility yang tinggi, semuanya serentak.', 'A stock can be in an uptrend, with slowing momentum and high volatility, all at the same time.')],
      build(S) {
        S.heading('FOUR LENSES', 'Trend, momentum, volatility and structure', S.at(0, -.3));
        const sw = (k, a, b, hi) => Q.ext(k, a, b, hi);
        const P = [['TREND', 'Direction', D.lt, C.bull, 1], ['MOMENTUM', 'Strength of the move', D.lm, C.blue, 2], ['VOLATILITY', 'Size of the swings', D.lv, C.amber, 3], ['MARKET STRUCTURE', 'Sequence of highs and lows', D.ls, C.poi, 4]].map((q, i) => {
          const x = 60 + (i % 2) * 915, y = 145 + (i >> 1) * 318, k = q[2], ch = chart(S, { x, y, w: 885, h: 300, candles: k, title: `${q[0]} — ${q[1]}`, slots: 38, at: S.at(q[4], -.2) });
          topBar(S, x, y, 885, q[3], S.at(q[4], -.2)); ch.reveal(ch.last, S.at(q[4], .2), .09); return ch; });
        P[0].arrow({ i1: 1, p1: 2.10, i2: 27, p2: 2.455, c: C.bull, at: S.at(1, 2) });
        const m = D.lm, a = [[sw(m, 0, 2, false), sw(m, 4, 9, true)], [sw(m, 8, 13, false), sw(m, 15, 20, true)], [sw(m, 19, 24, false), sw(m, 25, 28, true)]];
        a.forEach((q, i) => P[1].measure({ i: q[1].i, dx: 24, p1: q[0].p, p2: q[1].p, c: C.blue, at: S.at(2, 3 + i * 1.1), }));
        a.forEach((q, i) => P[1].label({ i: q[1].i, dx: 24, p: q[1].p, dy: -20, t: '+' + (q[1].p - q[0].p).toFixed(2), c: C.blue, at: S.at(2, 3.2 + i * 1.1) }));
        P[2].candleHL({ i1: 0, i2: 15, p1: 2.14, p2: 2.25, c: C.dim, t: 'LOW', at: S.at(3, 2) }); P[2].candleHL({ i1: 16, i2: 28, p1: Q.range(D.lv, .01).yMin, p2: Q.range(D.lv, .01).yMax, c: C.amber, t: 'HIGH', side: 'x', at: S.at(3, 3.4) });
        const s = D.ls, H = [sw(s, 4, 9, true), sw(s, 15, 20, true), sw(s, 24, 28, true)], Lw = [sw(s, 8, 13, false), sw(s, 20, 24, false), sw(s, 29, 31, false)];
        [[H[0], 'H'], [H[1], 'HH'], [H[2], 'LH']].forEach((q, i) => P[3].marker({ i: q[0].i, p: q[0].p, t: q[1], c: q[1] === 'LH' ? C.bear : C.bull, fs: 19, at: S.at(4, 1.6 + i * .5) }));
        [[Lw[0], 'L'], [Lw[1], 'HL'], [Lw[2], 'LL']].forEach((q, i) => P[3].marker({ i: q[0].i, p: q[0].p, t: q[1], pos: 'below', c: q[1] === 'LL' ? C.bear : C.bull, fs: 19, at: S.at(4, 1.9 + i * .5) }));
        S.el(`<div class="ptitle" style="font-size:15px">${HYP}</div>`, { x: 60, y: 788 }, { at: S.at(0) });
      } },

    /* 12 */ { label: 'HOW PRICE REACTS', cues: [
      c('Harga bertindak balas secara berbeza dalam keadaan pasaran yang berbeza.', 'Price reacts differently in different market conditions.'),
      c('Dalam uptrend, pullback cenderung berakhir di atas low sebelumnya, dan pembeli muncul semula.', 'In an uptrend, pullbacks tend to end above the previous low, as buyers step back in.'),
      c('Kemudian pasaran menjadi mendatar. Harga berulang-alik antara kawasan support dan kawasan resistance.', 'Then the market turns sideways. Price swings back and forth between a support area and a resistance area.'),
      c('Akhirnya, support gagal. Harga ditutup di bawah kawasan itu.', 'Eventually, support fails. Price closes below the area.'),
      c('Bila harga kembali menguji kawasan tersebut dari bawah, ia ditolak. Support lama bertindak sebagai resistance.', 'When price returns to test the area from below, it is turned away. The old support acts as resistance.'),
      c('Ini boleh berlaku, tetapi tidak semestinya. Sebab itu, kenal pasti keadaan pasaran dahulu, sebelum memilih strategi.', 'This can happen, but it does not have to. So identify the market condition first, before choosing a strategy.')],
      build(S) {
        S.heading('MARKET CONDITIONS', 'Same stock, changing behaviour', S.at(0, -.3));
        const k = D.cond, ch = chart(S, { candles: k, title: `STOCK G · DAILY · ${HYP}`, slots: 72 });
        const sLo = Math.min(...k.slice(22, 45).map(x => x[2])), rHi = Math.max(...k.slice(18, 45).map(x => x[1])), pl = Q.ext(k, 9, 14, false);
        const brk = k.findIndex((x, i) => i > 30 && x[3] < sLo);
        ch.reveal(20, S.at(0, .6), .1); ch.reveal(brk - 1, S.at(2, .3), .16); ch.reveal(brk + 1, S.at(3, .8), .4); ch.reveal(ch.last, S.at(4, .3), .22);
        ch.marker({ i: pl.i, p: pl.p, t: 'BUYERS RETURN', pos: 'below', c: C.bull, fs: 18, at: S.at(1, 2.4) });
        ch.zone({ from: 17, to: 'end', p1: rHi - .025, p2: rHi + .003, c: C.bear, label: 'RESISTANCE AREA', at: S.at(2, 3), until: S.at(4, 0) });
        ch.zone({ from: 22, to: 'end', p1: sLo - .003, p2: sLo + .025, c: C.bull, label: 'SUPPORT AREA', lpos: 'below', at: S.at(2, 2.2), until: S.at(4, .6) });
        ch.zone({ from: 22, to: 'end', p1: sLo - .003, p2: sLo + .025, c: C.amber, label: 'OLD SUPPORT → POSSIBLE RESISTANCE', lx: 'right', at: S.at(4, .6) });
        ch.label({ i: brk, p: k[brk][2], dy: 40, dx: -20, t: 'CLOSE BELOW SUPPORT', c: C.bear, at: S.at(3, 1.4), anchor: 'end' });
        const rt = Q.ext(k, brk + 2, brk + 8, true); ch.marker({ i: rt.i, p: rt.p, c: C.bear, at: S.at(4, 2.6) });
        [['UPTREND', C.bull, 0, 20, 1], ['RANGE', C.amber, 21, 44, 2], ['DOWNTREND', C.bear, 46, 65, 4]].forEach(q => { const x1 = 60 + ch.X(q[2]) - 6, x2 = 60 + ch.X(q[3]) + 6; S.el(`<div style="border-top:3px solid ${q[1]};padding-top:8px;text-align:center;font:700 19px Inter;color:${q[1]}">${q[0]}</div>`, { x: x1, y: 732, w: x2 - x1 }, { at: S.at(q[4], .6) }); });
      } },

    /* 13 */ { label: 'LEADING vs LAGGING INDICATORS', cues: [
      c('Sekarang, indikator. Ada dua keluarga utama: lagging dan leading.', 'Now, indicators. There are two broad families: lagging and leading.'),
      c('Moving average ialah contoh lagging. Garis ini ialah purata harga penutup bagi dua puluh candle terakhir.', 'A moving average is a lagging example. This line is the average closing price of the last twenty candles.'),
      c('Harga mencecah titik terendah di sini. Tetapi purata itu hanya mula menaik beberapa candle kemudian.', 'Price makes its low here. But the average only turns up several candles later.'),
      c('Kelewatan itu bukan kecacatan. Ia harga yang dibayar untuk pandangan yang lebih licin.', 'That delay is not a defect. It is the price you pay for a smoother view.'),
      c('Oscillator seperti RSI dipanggil leading, kerana ia boleh memberi amaran sebelum harga berpatah.', 'Oscillators such as the RSI are called leading, because they may warn before price turns.'),
      c('Tetapi ia juga dikira daripada harga lampau. Leading bermaksud boleh memberi amaran awal, bukan mengetahui masa depan.', 'But they are also calculated from past prices. Leading means it may warn early. It does not mean it knows the future.')],
      build(S) {
        S.heading('INDICATORS', 'Lagging and leading indicators', S.at(0, -.3)); indChart(S, 0); 
        const k = D.ind, ch = S._ch;
        ch.reveal(ch.last, S.at(0, .4), .07);
        ch.path({ pts: Q.pts(D.sma), c: C.blue, at: S.at(1, .4), label: 'MA20' });
        ch.marker({ i: D.indLow, p: k[D.indLow][2], t: 'PRICE LOW', pos: 'below', c: C.text, fs: 18, at: S.at(2, .4) });
        ch.label({ i: D.smaTurn, p: D.sma[D.smaTurn], dy: 74, dx: 60, t: `MA TURNS UP · ${D.smaTurn - D.indLow} CANDLES LATER`, c: C.blue, at: S.at(2, 3), anchor: 'start' });
        ch.marker({ i: D.smaTurn, p: D.sma[D.smaTurn], c: C.blue, at: S.at(2, 2.8) });
        S._rsi(S.at(4, .2), S.at(4, 1.4));
        side(S, { k: 0, kicker: 'TWO FAMILIES', title: 'What each one does', size: 24, items: [{ t: '<b style="color:#5b8def">Lagging</b> — e.g. moving average. Smooths price, responds late', c: C.blue, k: 1 }, { t: 'Delay is the cost of smoothness', c: C.blue, k: 3 }, { t: '<b style="color:#8b7cf6">Leading</b> — e.g. RSI. May warn early, and may be wrong', c: C.poi, k: 4 }, { t: 'Both are calculated from <b>past</b> prices', c: C.amber, k: 5 }], h: 640 });
      } },

    /* 14 */ { label: 'PRICE BEFORE INDICATORS', cues: [
      c('Ini membawa kepada satu pengajaran penting: indikator tidak patut menggantikan price action.', 'This leads to an important lesson: indicators should not replace price action.'),
      c('Dalam contoh ini, RSI naik melebihi 70, paras yang biasa dipanggil overbought.', 'In this example, the RSI rises above seventy, a level commonly called overbought.'),
      c('Sesetengah pemula akan terus menjual. Tetapi harga terus membuat high yang lebih tinggi untuk masa yang agak lama.', 'Some beginners would sell immediately. But price keeps making higher highs for quite some time.'),
      c('Dalam trend yang kuat, overbought boleh kekal overbought. Ia menggambarkan momentum, bukan arahan untuk menjual.', 'In a strong trend, overbought can stay overbought. It describes momentum. It is not an instruction to sell.'),
      c('Aliran maklumatnya sehala: dagangan menghasilkan harga, harga masuk ke dalam formula, dan formula menghasilkan indikator.', 'Information flows one way: trading creates price, price goes into a formula, and the formula creates the indicator.'),
      c('Jadi baca harga dahulu. Gunakan satu atau dua indikator untuk menyokong bacaan itu, bukan membuat keputusan untuk anda.', 'So read price first. Use one or two indicators to support that reading, not to make the decision for you.')],
      build(S) {
        S.heading('PRICE FIRST', 'Why indicators should not replace price action', S.at(0, -.3)); indChart(S, 0);
        const k = D.ind, ch = S._ch; ch.reveal(D.ob, S.at(0, -.2), .05); ch.reveal(D.indTop, S.at(2, 1.4), .16); ch.reveal(ch.last, S.at(3, 1.5), .3);
        S._rsi(S.at(0), S.at(0), S.at(1, .4));
        ch.vline({ i: D.ob, c: C.poi, t: 'RSI ABOVE 70', low: true, at: S.at(1, .8) });
        ch.arrow({ i1: D.ob - 1, p1: k[D.ob][1] + .06, i2: D.indTop - 2, p2: k[D.indTop][1] + .03, c: C.bull, at: S.at(2, 3.5) });
        ch.label({ i: 69, p: 2.10, anchor: 'end', t: `HIGHER HIGHS FOR ${D.indTop - D.ob} MORE CANDLES`, c: C.bull, at: S.at(2, 4) });
        const y = [180, 330, 480, 630], T = [['Trading', 'BUYERS & SELLERS', C.text], ['Price & volume', 'THE SOURCE', C.amber], ['Formula', 'PAST DATA ONLY', C.dim], ['Indicator', 'A SUMMARY OF PRICE', C.poi]];
        S.flow(T.map((q, i) => ({ id: 'n' + i, x: 1360, y: y[i], w: 470, h: 96, t: q[0], s: q[1], c: q[2], at: S.at(4, i * 1.6) })), [0, 1, 2].map(i => ({ f: 'n' + i, to: 'n' + (i + 1), at: S.at(4, i * 1.6 + 1.3) })));
      } },

    /* 15 */ { label: 'CONTEXT BEFORE SIGNAL', cues: [
      c('Prinsip seterusnya: konteks sebelum signal.', 'The next principle: context before signal.'),
      c('Di kedua-dua carta, candle terakhir adalah sama: badan kecil, dengan wick bawah yang panjang.', 'On both charts, the final candle is identical: a small body, with a long lower wick.'),
      c('Di sebelah kiri, ia muncul di tengah-tengah julat. Tiada paras penting berhampiran. Maknanya sangat sedikit.', 'On the left, it appears in the middle of a range. There is no important level nearby. It means very little.'),
      c('Di sebelah kanan, ia muncul selepas pullback dalam uptrend, dan pada kawasan resistance lama yang mungkin menjadi support.', 'On the right, it appears after a pullback in an uptrend, at an old resistance area that may now act as support.'),
      c('Candle yang sama, tetapi cerita yang jauh lebih menarik. Ia masih memerlukan pengesahan, dan ia masih boleh gagal.', 'The same candle, but a far more interesting story. It still needs confirmation, and it can still fail.'),
      c('Jadi tanya "di mana ia berlaku?" sebelum bertanya "apakah signal ini?"', 'So ask, "Where did this happen?" before you ask, "What is the signal?"')],
      build(S) {
        S.heading('KEY PRINCIPLE', 'Context before signal', S.at(0, -.3));
        [[D.hamA, 60, C.dim, 2, 'MIDDLE OF A RANGE'], [D.hamB, 975, C.bull, 3, 'PULLBACK IN AN UPTREND']].forEach(([k, x, col, q, t], j) => {
          const ch = chart(S, { x, w: 885, candles: k, yMin: j ? 1.80 : 1.90, yMax: j ? 2.36 : 2.38, title: `${j ? 'STOCK J' : 'STOCK H'} · DAILY · ${HYP}`, slots: 33, at: S.at(0, .2 + j * .2) }); const n = ch.last;
          ch.reveal(n - 1, S.at(0, .5), .08); ch.reveal(n, S.at(1, .8));
          ch.candleHL({ i1: n, i2: n, p1: k[n][2] - .01, p2: k[n][1] + .01, c: C.amber, t: 'SAME CANDLE', at: S.at(1, 1.6), below: true });
          S.el(`<span class="tag" style="color:${j ? col : '#9aa8be'};border-color:${col}">${t}</span>`, { x: x + 24, y: 736 }, { at: S.at(q, .4) });
          if (!j) { const u = Math.max(...k.map(z => z[1])), d = Math.min(...k.slice(0, n).map(z => z[2])); ch.hline({ p: u, c: C.bear, label: 'RANGE HIGH', at: S.at(2, .6), side: 'left', ly: -22 }); ch.hline({ p: d, c: C.bull, label: 'RANGE LOW', at: S.at(2, 1), side: 'left', ly: 22 }); }
          else { const o = Q.ext(k, 4, 9, true); ch.zone({ from: o.i, to: 'end', p1: o.p - .06, p2: o.p + .005, c: C.bull, at: S.at(3, 2.6) }); ch.label({ i: 20, p: 1.94, t: 'OLD RESISTANCE · POSSIBLE SUPPORT', c: C.bull, at: S.at(3, 3) }); }
        });
        S.el(`<div style="font:700 28px Inter;text-align:right;width:1300px">Ask ${am('where?')} before you ask ${am('what?')}</div>`, { x: 560, y: 736 }, { at: S.at(5) });
      } },

    /* 16 */ { label: 'ENTRY · EXIT · INVALIDATION · RISK', cues: [
      c('Jadi, bagaimana Technical Analysis digunakan dalam pelan sebenar? Lihat contoh hipotetikal ini.', 'So how is technical analysis used in a real plan? Consider this hypothetical example.'),
      c('Konteks: uptrend, dan harga berundur ke satu kawasan support. Candle terbaru menunjukkan pembeli bertindak balas.', 'The context: an uptrend, with price pulling back to a support area. The latest candle shows buyers responding.'),
      c('Entry pada 2.10. Itu harga di mana idea ini diaktifkan.', 'The entry is at two ringgit ten. That is the price where the idea is activated.'),
      c('Invalidation berada di bawah low pullback. Jika harga ke sana, alasan asal untuk dagangan ini sudah tidak sah.', 'The invalidation sits below the pullback low. If price gets there, the original reason for the trade is gone.'),
      c('Jadi stop loss diletakkan pada 2.00. Risikonya 10 sen sesaham.', 'So the stop loss goes at two ringgit. The risk is ten sen per share.'),
      c('Sasaran ialah 2.40, melepasi high sebelumnya. Potensi ganjaran 30 sen, iaitu nisbah tiga kepada satu.', 'The target is two ringgit forty, above the previous high. The potential reward is thirty sen, a ratio of three to one.'),
      c('Kemudian, saiz posisi. Jika kita sanggup menanggung risiko RM500, bahagikan dengan 10 sen: 5,000 saham, atau 50 lot.', 'Then, position size. If we are willing to risk five hundred ringgit, divide by ten sen: five thousand shares, or fifty lots.'),
      c('Nisbah tiga kepada satu tidak bermakna dagangan ini akan berjaya. Kos, slippage dan gap juga boleh menambah kerugian.', 'Three to one does not mean the trade will work. Costs, slippage and price gaps can also make the loss larger.')],
      build(S) {
        S.heading('FROM ANALYSIS TO PLAN', 'Entry, exit, invalidation and risk', S.at(0, -.3));
        const k = D.plan, T = D.trade, lo = Q.ext(k, 20, k.length - 1, false), ch = chart(S, { w: 1240, h: 600, candles: k, yMin: 1.80, yMax: 2.46, title: `STOCK K · DAILY · ${HYP}`, slots: 42 });
        ch.reveal(k.length - 2, S.at(0, .3), .1); ch.reveal(k.length - 1, S.at(1, 3.6));
        ch.zone({ from: 6, to: k.length - .5, p1: lo.p - .003, p2: lo.p + .045, c: C.bull, at: S.at(1, 1.6) }); ch.label({ i: 15, p: 1.93, t: 'SUPPORT AREA', c: C.bull, at: S.at(1, 1.8) });
        ch.trade({ i: T.i, entry: T.entry, sl: T.sl, tp: T.tp, tags: false, at: S.at(5) });
        ch.hline({ p: T.entry, from: T.i, c: C.text, solid: true, label: 'ENTRY 2.10', at: S.at(2) });
        ch.marker({ i: lo.i, p: lo.p, c: C.bear, at: S.at(3, .4) });
        ch.hline({ p: T.sl, from: lo.i, c: C.bear, solid: true, label: 'STOP LOSS 2.00 · INVALIDATION', at: S.at(4), ly: 24 });
        ch.hline({ p: T.tp, from: T.i, c: C.bull, solid: true, label: 'TARGET 2.40', at: S.at(5), ly: 24 });
        const p = S.el('', { x: 1330, y: 160, w: 530, h: 600, cls: 'panel' }, { at: S.at(1, -.2) });
        S.el('<div class="kicker" style="font-size:17px">TRADE PLAN · RM PER SHARE</div>', { x: 28, y: 28, parent: p });
        [['Entry', '2.10', C.text, 2, 0], ['Stop loss', '2.00', C.bear, 4, 0], ['Risk', '2.10 − 2.00 = 0.10', C.bear, 4, 2.2], ['Target', '2.40', C.bull, 5, 0], ['Reward', '2.40 − 2.10 = 0.30', C.bull, 5, 3.6], ['Reward : risk', '0.30 ÷ 0.10 = 3 : 1', C.amber, 5, 5.4], ['Max risk', 'RM500', C.text, 6, 1.4], ['Size', '500 ÷ 0.10 = 5,000', C.amber, 6, 3.8], ['Lots', '5,000 ÷ 100 = 50', C.amber, 6, 5.6]].forEach((r, i) =>
          S.el(`<div style="display:flex;justify-content:space-between;width:474px;border-bottom:1px solid rgba(148,170,210,.08);padding-bottom:9px"><span style="font:500 22px Inter;color:#9aa8be">${r[0]}</span><span style="font:500 22px JBM;color:${r[2]}">${r[1]}</span></div>`, { x: 28, y: 74 + i * 49, parent: p }, { at: S.at(r[3], r[4]), dy: 0, dx: -10 }));
        S.el('<div class="small" style="font-size:19px;color:#f59e0b">Before costs. Slippage and gaps can make the actual loss larger than planned.</div>', { x: 28, y: 524, w: 474, parent: p }, { at: S.at(7, 2) });
      } },

    /* 17 */ { label: 'SAME SETUP, TWO OUTCOMES', cues: [
      c('Sekarang bahagian yang paling jujur. Setup yang sama, entry yang sama, stop yang sama.', 'Now for the most honest part. The same setup, the same entry, the same stop.'),
      c('Dalam senario pertama, harga naik dan mencapai sasaran.', 'In the first scenario, price climbs and reaches the target.'),
      c('Dalam senario kedua, harga jatuh dan mengenai stop loss.', 'In the second scenario, price falls and hits the stop loss.'),
      c('Pada saat entry, kedua-dua carta kelihatan sama. Tiada sesiapa boleh tahu yang mana satu akan berlaku.', 'At the moment of entry, both charts looked the same. Nobody could know which one would follow.'),
      c('Sebab itulah tiada corak yang menjamin pergerakan harga pada masa depan.', 'That is why no pattern guarantees a future price movement.'),
      c('Apa yang boleh kita kawal ialah saiz kerugian apabila kita silap, dan disiplin merentasi banyak dagangan.', 'What we can control is the size of the loss when we are wrong, and our discipline across many trades.')],
      build(S) {
        S.heading('NO GUARANTEES', 'Same setup, two outcomes', S.at(0, -.3)); const T = D.trade;
        [[D.win, 60, C.bull, 1, 'TARGET REACHED · +3R'], [D.loss, 975, C.bear, 2, 'STOP LOSS HIT · −1R']].forEach(([k, x, col, q, t], j) => {
          const ch = chart(S, { x, w: 885, h: 520, candles: k, yMin: 1.80, yMax: 2.46, title: `SCENARIO ${j ? 'B' : 'A'} · ${HYP}`, slots: 42, at: S.at(0, j * .2) });
          ch.reveal(T.i - 1, S.at(0, .4), .06); ch.reveal(ch.last, S.at(q, .4), .3);
          ch.trade({ i: T.i, entry: T.entry, sl: T.sl, tp: T.tp, tags: false, at: S.at(0, 2.6) });
          ch.vline({ i: T.i - .5, c: C.amber, t: 'ENTRY', low: true, at: S.at(0, 2.2) });
          S.el(`<span class="tag" style="color:${col};border-color:${col}">${t}</span>`, { x: x + 24, y: 696 }, { at: S.at(q, 3.2) });
        });
        big(S, `We cannot control the ${am('outcome')}. We can control the ${am('risk')}.`, S.at(5), 752);
      } },

    /* 18 */ L.cards({ label: 'LIMITATIONS', kicker: 'KNOW THE LIMITS', title: 'The limitations of Technical Analysis', cols: 3, h: 245, tfs: 28, bfs: 23, y0: 160, cues: [
      c('Technical Analysis berguna, tetapi ia ada batasan yang nyata.', 'Technical analysis is useful, but it has real limitations.'),
      c('Ia subjektif. Dua penganalisis boleh melukis paras yang berbeza pada carta yang sama.', 'It is subjective. Two analysts can draw different levels on the same chart.'),
      c('Ia menggunakan data lampau. Tingkah laku pasaran boleh berubah tanpa amaran.', 'It uses past data. Market behaviour can change without warning.'),
      c('Signal palsu adalah perkara biasa, terutamanya dalam pasaran mendatar.', 'False signals are common, especially in sideways markets.'),
      c('Berita mengejut boleh menyebabkan harga melompat terus melepasi stop loss anda.', 'Surprise news can make price jump straight past your stop loss.'),
      c('Saham yang kurang cair menghasilkan carta yang kurang boleh dipercayai, kerana sedikit pesanan sahaja boleh menggerakkannya.', 'Thinly traded stocks produce less reliable charts, because only a few orders can move them.'),
      c('Dan hindsight bias: setiap corak nampak jelas selepas ia berlaku. Di hujung kanan carta, tiada apa yang jelas.', 'And hindsight bias: every pattern looks obvious after it has happened. At the right-hand edge of the chart, nothing is obvious.')],
      cards: [{ t: 'Subjective', b: 'Two analysts can draw two different sets of levels.', c: C.amber, k: 1 }, { t: 'Based on past data', b: 'Behaviour can change without warning.', c: C.amber, k: 2 }, { t: 'False signals', b: 'Common, especially in sideways markets.', c: C.bear, k: 3 }, { t: 'News & price gaps', b: 'Price can jump past a stop loss.', c: C.bear, k: 4 }, { t: 'Low liquidity', b: 'A few orders can distort the chart.', c: C.bear, k: 5 }, { t: 'Hindsight bias', b: 'Patterns look obvious only afterwards.', c: C.poi, k: 6 }] }),

    /* 19 */ L.flow({ label: 'THE READING PROCESS', kicker: 'PUTTING IT TOGETHER', title: 'A seven-step reading process', per: 4, bh: 150, y0: 200, rg: 100, cues: [
      c('Mari satukan semuanya menjadi satu proses yang boleh diulang.', 'Let us put everything together into one repeatable process.'),
      c('Satu, konteks: timeframe tinggi dan keadaan pasaran. Dua, struktur: swing high dan swing low.', 'One, context: the higher timeframe and the market condition. Two, structure: the swing highs and swing lows.'),
      c('Tiga, paras: kawasan support dan resistance. Empat, signal: price action, disokong oleh volume.', 'Three, levels: the support and resistance areas. Four, the signal: price action, supported by volume.'),
      c('Lima, invalidation: harga yang membuktikan kita silap. Enam, risiko: saiz posisi dan nisbah risk to reward.', 'Five, invalidation: the price that proves us wrong. Six, risk: position size and the risk-to-reward ratio.'),
      c('Tujuh, semakan: rekod keputusan, dan belajar daripada prosesnya, bukan hanya untung atau rugi.', 'Seven, review: record the decision, and learn from the process, not only from the profit or loss.'),
      c('Perhatikan bahawa signal hanya berada di tempat keempat. Ramai pemula bermula di situ.', 'Notice that the signal comes only fourth. Many beginners start there.')],
      steps: [{ t: '1 · Context', s: 'TIMEFRAME · CONDITION', c: C.blue, k: 1, fs: 27 }, { t: '2 · Structure', s: 'SWING HIGHS & LOWS', c: C.blue, k: 1, d: 4.4, fs: 27 }, { t: '3 · Levels', s: 'SUPPORT · RESISTANCE', c: C.blue, k: 2, fs: 27 }, { t: '4 · Signal', s: 'PRICE ACTION · VOLUME', c: C.amber, k: 2, d: 3.6, fs: 27 }, { t: '5 · Invalidation', s: 'WHERE AM I WRONG?', c: C.bear, k: 3, fs: 27 }, { t: '6 · Risk', s: 'SIZE · RISK : REWARD', c: C.bear, k: 3, d: 3.8, fs: 27 }, { t: '7 · Review', s: 'RECORD · LEARN', c: C.green, k: 4, fs: 27 }],
      note: { t: 'The signal is step <b style="color:#e8b44c">four</b> — not step one.', k: 5, y: 670 } }),

    /* 20 */ L.kc({ title: 'Try to answer before the reveal', intro: c('Semakan pengetahuan. Hentikan video seketika dan cuba jawab dahulu.', 'Knowledge check. Pause the video, and try to answer first.'), qs: [
      { q: 'Good results are released, but the price falls. What can we conclude?', a: 'Only that price fell. “Already priced in” is one possible reason, not a proven one.', qs: c('Soalan satu. Keputusan bagus diumumkan, tetapi harga jatuh. Apa kesimpulan kita?', 'Question one. Good results are released, but the price falls. What can we conclude?'), as: c('Hanya bahawa harga jatuh. "Sudah diambil kira" ialah satu kemungkinan, bukan sebab yang terbukti.', 'Only that the price fell. Already priced in is one possible reason, not a proven one.') },
      { q: 'RSI is above 70 in a strong uptrend. Is this a sell signal?', a: 'Not by itself. It describes strong momentum; price action and context decide.', qs: c('Soalan dua. RSI melebihi 70 dalam uptrend yang kuat. Adakah ini signal untuk menjual?', 'Question two. The RSI is above seventy in a strong uptrend. Is this a sell signal?'), as: c('Tidak, jika bersendirian. Ia menggambarkan momentum yang kuat. Price action dan konteks yang menentukan.', 'Not by itself. It describes strong momentum. Price action and context decide.') },
      { q: 'Entry 1.50, stop loss 1.45, target 1.60. How does the reward compare with the risk?', a: 'Risk 0.05, reward 0.10 → reward is 2× the risk (2 : 1), before costs.', qs: c('Soalan tiga. Entry 1.50, stop loss 1.45, sasaran 1.60. Berapakah nisbah ganjaran kepada risiko?', 'Question three. Entry at one fifty, stop loss at one forty-five, target at one sixty. What is the reward compared with the risk?'), as: c('Risiko 5 sen, ganjaran 10 sen. Jadi dua kepada satu, sebelum kos.', 'The risk is five sen, and the reward is ten sen. So two to one, before costs.') }] }),

    /* 21 */ { label: 'SUMMARY', hold: .6, cues: [
      c('Mari kita rumuskan.', 'Let us summarise.'),
      c('Technical Analysis mengkaji harga, volume dan masa. Ia melengkapi Fundamental Analysis.', 'Technical analysis studies price, volume and time. It complements fundamental analysis.'),
      c('Harga cenderung mencerminkan maklumat dan jangkaan, tetapi carta tidak membuktikan sebabnya.', 'Price tends to reflect information and expectations, but the chart does not prove the reason.'),
      c('Baca price action dahulu. Indikator hanyalah ringkasan harga lampau.', 'Read price action first. Indicators are only summaries of past prices.'),
      c('Mulakan dari timeframe tinggi, dan letakkan konteks sebelum signal.', 'Start from the higher timeframe, and put context before signal.'),
      c('Tentukan invalidation dan risiko sebelum entry. Tiada corak yang memberi jaminan.', 'Define invalidation and risk before entry. No pattern is a guarantee.')],
      build(S) {
        S.heading('KEY POINTS', 'What to remember', S.at(0, -.3));
        S.bullets(['TA studies price, volume and time', 'It complements Fundamental Analysis', 'Price reflects information & expectations'].map(t => ({ t })), 90, 180, 850, [S.at(1), S.at(1, 3), S.at(2)], { check: true, size: 31 });
        S.bullets(['Price action first · indicators second', 'Higher timeframe & context before signal', 'Define invalidation & risk before entry'].map(t => ({ t })), 970, 180, 880, [S.at(3), S.at(4), S.at(5)], { check: true, size: 31 });
        big(S, `Think in ${am('probabilities')}, not predictions.`, S.at(5, 2.4), 560);
      } },

    /* 22 */ { label: 'UP NEXT', hold: .6, cues: [
      c('Ini video pertama daripada lapan video dalam Modul 3.', 'This is the first of eight videos in Module Three.'),
      c('Seterusnya, kita zoom masuk ke dalam blok binaan setiap carta: membaca candlestick.', 'Next, we zoom in on the building block of every chart: reading candlesticks.')],
      build(S) {
        S.heading('EQUITY SERIES · MODULE 3', 'Reading Chart & Market — eight videos', S.at(0, -.3));
        ['Technical Analysis Overview', 'Reading Candlesticks', 'The 4 Rules of Technical Analysis', 'Trends & Market Phases', 'The Setup We Look For: Uptrend (HH, HL)', 'Continuation Patterns', 'Reversal Patterns: Double Top & Double Bottom', 'Support & Resistance'].forEach((t, i) => {
          const d = S.el(`<span class="mono" style="font-size:19px;color:${i ? '#5f6e86' : '#e8b44c'};margin-right:24px">0${i + 1}</span><span style="font:${i ? 500 : 700} 25px Inter;color:${i ? '#c7d0de' : '#f1f5fb'}">${t}</span>`, { x: 90, y: 150 + i * 76, w: 960, h: 64, cls: 'panel', style: 'display:flex;align-items:center;padding:0 24px' }, { at: S.at(0, .1 + i * .12), dy: 0, dx: -12 });
          if (i === 0) d.style.borderColor = C.amber; if (i === 1) S.hl(d, S.at(1, .6), null, 'rgba(91,141,239,.9)');
        });
        S.el('<span class="tag" style="color:#e8b44c;border-color:#e8b44c">YOU ARE HERE</span>', { x: 1080, y: 166 }, { at: S.at(0, 1.2) });
        S.el('<span class="tag" style="color:#5b8def;border-color:#5b8def">UP NEXT</span>', { x: 1080, y: 242 }, { at: S.at(1, .8) });
      } },

    /* 23 */ L.refs({ kicker: 'REFERENCES', say: c('Rujukan untuk video ini dipaparkan di skrin.', 'The references for this video are shown on screen.'), items: [
      ['John J. Murphy — Technical Analysis of the Financial Markets (1999)', 'Principles · trend · volume · indicators'],
      ['Adam Grimes — The Art and Science of Technical Analysis (Wiley, 2012)', 'Probability · structure · risk'],
      ['Steve Nison — Japanese Candlestick Charting Techniques', 'Candles in market context'],
      ['Robert Rhea — The Dow Theory (1932)', 'The market discounts information'],
      ['J. Welles Wilder Jr. — New Concepts in Technical Trading Systems (1978)', 'RSI calculation']] }),

    /* 24 */ { label: 'DISCLAIMER', hold: 2.6, cues: [
      c('Video ini untuk tujuan pendidikan sahaja. Ia bukan nasihat pelaburan atau cadangan untuk membeli atau menjual mana-mana sekuriti.', 'This video is for educational purposes only. It is not investment advice, or a recommendation to buy or sell any security.'),
      c('Capital Market Institute. Understanding Markets. Building Knowledge.', 'Capital Market Institute. Understanding Markets. Building Knowledge.')],
      build(S) {
        S.el(`<div style="text-align:center"><svg width="52" height="46" viewBox="0 0 52 46"><path d="M26 3 L49 43 H3 Z" fill="none" stroke="#e8b44c" stroke-width="3.4" stroke-linejoin="round"/><path d="M26 17v13M26 35v3" stroke="#e8b44c" stroke-width="3.6"/></svg><div class="kicker" style="margin-top:14px">DISCLAIMER</div>
          <div style="font:700 34px Inter;margin-top:22px">Educational Content Only.</div>
          <div class="body" style="margin-top:16px;font-size:24px">This content is intended for general educational purposes and does not constitute investment advice or a recommendation to buy or sell any securities.</div>
          <div class="mono" style="margin-top:22px;font-size:17px;color:#7f8da6">All prices and charts in this video are hypothetical illustrations, not real market data.</div></div>`,
          { x: 380, y: 75, w: 1160, h: 430, cls: 'panel', style: 'border-color:#e8b44c55;display:flex;align-items:center;padding:36px 70px' }, { at: S.at(0, -.3) });
        S.el('<div style="text-align:center;width:1920px;font:800 32px Inter;letter-spacing:3px">CAPITAL MARKET INSTITUTE</div><div class="mono" style="text-align:center;width:1920px;color:#5b8def;font-size:19px;letter-spacing:3.4px;margin-top:14px">UNDERSTANDING MARKETS. BUILDING KNOWLEDGE.</div>', { x: 0, y: 600 }, { at: S.at(1) });
        S.el('<div class="small" style="text-align:center;width:1920px;font-size:24px">Up next: Video 02 — Reading Candlesticks</div>', { x: 0, y: 716 }, { at: S.at(1, 1) });
      } }
  ];

  /* price chart (top) + RSI-14 pane (bottom), both from D.ind */
  function indChart(S) {
    const ch = chart(S, { w: 1240, h: 430, candles: D.ind, title: `STOCK I · DAILY · ${HYP}`, slots: 70, at: S.at(0, -.2) }); S._ch = ch;
    S._rsi = (at, lineAt, hiAt) => {
      const py = 602, ph = 198, w = 1240; S.el('', { x: 60, y: py, w, h: ph, cls: 'panel' }, { at }); S.el('<div class="ptitle">RSI (14)</div>', { x: 84, y: py + 14 }, { at });
      const s = S.svg(60, py, w, ph), Y = v => 38 + (100 - v) / 100 * (ph - 54);
      S.anim(t => { const a = CMI.ease((t - at) / .5); if (a <= 0) { s.innerHTML = ''; return; } let g = '';
        [70, 30].forEach(v => g += `<line x1="${ch.pl}" x2="${ch.pl + ch.pw}" y1="${Y(v)}" y2="${Y(v)}" stroke="#8b7cf6" stroke-opacity=".45" stroke-dasharray="6 6"/><text x="${ch.pl + ch.pw + 22}" y="${Y(v) + 6}" font-family="JBM" font-size="16" fill="#5f6e86">${v}</text>`);
        const P = D.rsi.map((v, i) => [i, v]).filter(q => q[1] !== null && ch.cT[q[0]] !== undefined && t >= ch.cT[q[0]] && t >= lineAt + (q[0] - 14) * .03);
        if (hiAt && t > hiAt) { P.filter(q => q[1] > 70).forEach(q => g += `<rect x="${ch.X(q[0]) - ch.cw / 2}" y="${Y(100)}" width="${ch.cw}" height="${Y(70) - Y(100)}" fill="#8b7cf6" opacity=".22"/>`); }
        if (P.length > 1) g += `<path d="${P.map((q, i) => (i ? 'L' : 'M') + ch.X(q[0]).toFixed(1) + ',' + Y(q[1]).toFixed(1)).join(' ')}" fill="none" stroke="#8b7cf6" stroke-width="2.6"/>`;
        s.innerHTML = `<g opacity="${a}">${g}</g>`; });
    };
  }

  const EPISODE = { id: 'm3v01', theme: 'eq', intro: 3.05, badge: 'M3', hl1: 'MODULE 3 · READING CHART & MARKET', hl2: 'CAPITAL MARKET INSTITUTE · EQUITY SERIES', video: 'VIDEO 01', title: 'Technical Analysis Overview', scenes, D };
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
