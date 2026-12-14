/* CMI Equity Series · Module 4 — VIDEO 4.5A: Pre-Market Preparation & Market-Open Observation (brief §9 A–B) */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('../_lib.js');
  const E = typeof window !== 'undefined' ? window.E : require('../_eq.js');
  const Q = E.Q, C = { bull: '#26a69a', bear: '#ef5350', amber: '#e8b44c', blue: '#5b8def', liq: '#22d3ee', poi: '#8b7cf6', green: '#34d399', elec: '#2f80ff', text: '#f1f5fb', dim: '#5f6e86' };
  const fix = k => k.map(c => [c[0], Math.max(...c), Math.min(...c), c[3]].map(E.r2));
  const pre = E.ohlc(E.path([[0, 1.36], [10, 1.46], [14, 1.43], [19, 1.50]], 401, .006), { seed: 402 });
  const gHold = fix(pre.concat([[1.58, 1.64, 1.57, 1.63], [1.63, 1.67, 1.61, 1.66], [1.66, 1.68, 1.63, 1.67], [1.67, 1.72, 1.66, 1.71]]));
  const gFade = fix(pre.concat([[1.60, 1.61, 1.49, 1.50], [1.50, 1.52, 1.45, 1.46], [1.46, 1.48, 1.43, 1.44], [1.44, 1.47, 1.42, 1.45]]));
  const gDown = fix(pre.concat([[1.42, 1.43, 1.36, 1.37], [1.37, 1.39, 1.33, 1.34], [1.34, 1.36, 1.31, 1.35], [1.35, 1.36, 1.30, 1.31]]));
  E.chk(pre[19][3] === 1.50, 'prior close');
  /* gap-risk maths (fictional) */
  const G = { pc: 1.50, open: 1.60, plannedEntry: 1.52, sl: 1.46 };
  G.gapPct = ((G.open - G.pc) / G.pc * 100).toFixed(2); G.r0 = E.r2(G.plannedEntry - G.sl); G.r1 = E.r2(G.open - G.sl); G.mult = (G.r1 / G.r0).toFixed(2);
  E.chk(G.gapPct === '6.67' && G.r0 === .06 && G.r1 === .14 && G.mult === '2.33', 'gap maths');
  /* order book (fictional) */
  const BID = [['1.50', '182,000'], ['1.49', '240,500'], ['1.48', '96,300'], ['1.47', '310,000'], ['1.46', '128,700']], ASK = [['1.51', '75,400'], ['1.52', '210,000'], ['1.53', '140,200'], ['1.54', '388,000'], ['1.55', '99,600']];

  const EPISODE = E.ep({
    id: 'm4_45a', video: 'VIDEO 4.5A', title: 'Pre-Market Preparation & Market-Open Observation',
    scenes: [
      L.title({
        kicker: 'VIDEO 4.5A · MODULE 4 · PRO STYLE & STRATEGY', title: 'Pre-Market Preparation<br>& Market-Open Plan', sub: 'Global review · corporate news · the opening session', subY: 360, tfs: 70,
        cues: Q([['Selamat datang ke Video 4.5A. Ini bahagian pertama daripada tiga video tentang market-open plan.', 'Welcome to Video 4.5A. This is the first of three videos on the market-open plan.'],
          ['Analisis hujung minggu dan watchlist kini perlu ditukar menjadi tindakan. Tetapi sebelum pasaran dibuka, kita semak apa yang berubah sejak pelan ditulis.', 'The weekend analysis and watchlist now need to become action. But before the market opens, we check what has changed since the plan was written.'],
          ['Kita lalui semakan pasaran global, berita korporat, dan cara mencari pengumuman rasmi di Bursa Malaysia.', 'We go through the global market review, corporate news, and how to find official announcements on Bursa Malaysia.'],
          ['Kemudian kita pelajari cara memerhati pembukaan pasaran: harga pembukaan, gap, volume awal, bid dan ask, breadth dan tingkah laku sektor.', 'Then we learn how to observe the market open: the opening price, gaps, early volume, bid and ask, breadth and sector behaviour.']]),
        obj: [{ t: 'Global market review', k: 2 }, { t: 'Corporate news & Bursa announcements', k: 2, d: 1.5 }, { t: 'Gap up ≠ automatic buy', k: 3 }, { t: 'Bid, ask, spread & order book', k: 3, d: 1.5 }, { t: 'Breadth & sector behaviour at the open', k: 3, d: 3 }]
      }),
      L.flow({
        label: 'PRE-MARKET SEQUENCE', kicker: 'PRE-MARKET PREPARATION', title: 'What changed since the weekend?', per: 4, bh: 140, y0: 220,
        cues: Q([['Persediaan sebelum pasaran dibuka mengikut empat langkah.', 'Pre-market preparation follows four steps.'],
          ['Satu, semak pasaran global dan faktor makro. Dua, semak berita dan pengumuman korporat bagi saham dalam watchlist.', 'One, review global markets and macro factors. Two, check news and corporate announcements for the stocks on your watchlist.'],
          ['Tiga, sahkan semula paras dalam watchlist: adakah ia masih relevan? Empat, laraskan pelan jika perlu, contohnya mengurangkan saiz atau membatalkan setup.', 'Three, reconfirm the watchlist levels: are they still relevant? Four, adjust the plan if needed, for example reducing size or cancelling a setup.'],
          ['Matlamatnya bukan mencari idea baru, tetapi memastikan pelan sedia ada masih sah.', 'The goal is not to find new ideas, but to make sure the existing plan is still valid.']]),
        steps: [{ t: 'Global review', s: 'MARKETS · RATES · FX · COMMODITIES', c: C.elec, k: 1 }, { t: 'Corporate news', s: 'BURSA ANNOUNCEMENTS', c: C.poi, k: 1, d: 3 }, { t: 'Recheck levels', s: 'WATCHLIST STILL VALID?', c: C.amber, k: 2 }, { t: 'Adjust the plan', s: 'SIZE · CANCEL · WAIT', c: C.bull, k: 2, d: 4 }],
        note: { t: 'Pre-market is for <b style="color:#fff">validating</b> the plan — not for hunting new tips.', k: 3, y: 440 }
      }),
      L.table({
        label: 'GLOBAL MARKET REVIEW', kicker: 'GLOBAL MARKET', title: 'Six global factors to review', fs: 21,
        cues: Q([['Enam faktor global yang biasa disemak sebelum pasaran Malaysia dibuka.', 'Six global factors commonly reviewed before the Malaysian market opens.'],
          ['Prestasi pasaran Amerika Syarikat pada malam sebelumnya, kerana ia sering mempengaruhi sentimen awal di Asia. Kemudian sentimen pasaran Asia yang dibuka lebih awal.', 'The performance of US markets the night before, because it often affects early sentiment in Asia. Then the sentiment of Asian markets that open earlier.'],
          ['Jangkaan kadar faedah, yang boleh mempengaruhi penilaian saham dan sektor seperti perbankan. Dan pergerakan mata wang, termasuk ringgit, yang boleh mempengaruhi aliran dana asing.', 'Interest rate expectations, which can affect stock valuations and sectors such as banking. And currency movements, including the ringgit, which can influence foreign fund flows.'],
          ['Harga komoditi seperti minyak mentah dan minyak sawit, yang berkait dengan sektor tenaga dan perladangan. Akhir sekali, perkembangan ekonomi global yang penting, contohnya data ekonomi utama.', 'Commodity prices such as crude oil and palm oil, which relate to the energy and plantation sectors. Finally, relevant global economic developments, for example major economic data.'],
          ['Faktor-faktor ini memberi konteks. Ia tidak menentukan arah setiap saham, dan hubungannya boleh berubah.', 'These factors give context. They do not decide the direction of every stock, and the relationships can change.']]),
        cols: ['Factor', 'What to check', 'Why it can matter'], colw: ['22%', '36%', '42%'], colColor: ['#e8b44c', null, '#9aa8be'],
        rows: [['US markets', 'Overnight index performance', 'Often shapes early Asian sentiment'], ['Asian markets', 'Markets that opened earlier', 'Regional risk appetite'], ['Interest rates', 'Rate expectations & decisions', 'Valuations · banking sector'], ['Currencies', 'Ringgit & major currencies', 'Foreign fund flows'], ['Commodities', 'Crude oil · palm oil', 'Energy & plantation sectors'], ['Economic news', 'Major data & events', 'Volatility around releases']],
        rowK: [[1, 0], [1, 3], [2, 0], [2, 3.5], [3, 0], [3, 3.5]], note: { t: 'Context, not prediction — relationships between markets change over time.', k: 4, y: 740 }
      }),
      L.cards({
        label: 'CORPORATE NEWS', kicker: 'CORPORATE NEWS', title: 'Six types of announcement that can move a stock', cols: 3, h: 210, tfs: 26, bfs: 20,
        cues: Q([['Seterusnya, berita korporat. Berikut enam jenis pengumuman yang boleh menggerakkan harga saham.', 'Next, corporate news. Here are six types of announcement that can move a share price.'],
          ['Keputusan suku tahunan, yang menunjukkan prestasi kewangan terkini. Pengumuman dividen. Dan penggabungan atau pengambilalihan.', 'Quarterly earnings, which show the latest financial performance. Dividend announcements. And mergers or acquisitions.'],
          ['Terbitan hak, atau rights issue, dan private placement. Kedua-duanya menambah bilangan saham, jadi pemegang saham sedia ada boleh mengalami pencairan.', 'Rights issues and private placements. Both increase the number of shares, so existing shareholders can face dilution.'],
          ['Dan pengumuman material lain, contohnya kontrak besar, litigasi, atau perubahan pengurusan.', 'And other material announcements, for example major contracts, litigation, or management changes.'],
          ['Peraturan kita: jangan bergantung pada khabar angin atau media sosial. Baca pengumuman rasmi.', 'Our rule: do not rely on rumours or social media. Read the official announcement.']]),
        cards: [{ t: 'Quarterly earnings', b: 'Latest financial performance', c: C.elec, k: 1 }, { t: 'Dividends', b: 'Entitlement & ex-dates', c: C.green, k: 1, d: 2 }, { t: 'Mergers & acquisitions', b: 'Corporate structure changes', c: C.poi, k: 1, d: 4 }, { t: 'Rights issue', b: 'New shares → possible dilution', c: C.bear, k: 2 }, { t: 'Private placement', b: 'New shares to placees → dilution', c: C.bear, k: 2, d: 2 }, { t: 'Other material news', b: 'Contracts · litigation · management', c: C.amber, k: 3 }],
        note: { t: 'Read the <b style="color:#fff">official</b> announcement — never trade on rumours.', k: 4 }
      }),
      L.sop({
        label: 'BURSA ANNOUNCEMENTS', kicker: 'OFFICIAL SOURCE · BURSA MALAYSIA', title: 'Finding company announcements on bursamalaysia.com', cols: 2, fs: 23, h: 100,
        cues: Q([['Untuk saham Bursa Malaysia, sumber rasmi ialah laman web Bursa Malaysia di bursamalaysia.com.', 'For Bursa Malaysia stocks, the official source is the Bursa Malaysia website at bursamalaysia.com.'],
          ['Buka laman web itu dan pergi ke bahagian maklumat pasaran, kemudian pengumuman syarikat.', 'Open the website and go to the market information section, then company announcements.'],
          ['Tapis mengikut nama syarikat atau kod saham, tarikh, dan kategori pengumuman.', 'Filter by company name or stock code, date, and announcement category.'],
          ['Buka pengumuman dan baca dokumen penuh, bukan tajuknya sahaja. Semak tarikh dan masa pengumuman dibuat.', 'Open the announcement and read the full document, not just the headline. Check the date and time it was released.'],
          ['Susunan menu laman web boleh berubah. Dalam video ini, kita tidak memaparkan sebarang berita syarikat sebenar.', 'The website\'s menu layout can change. In this video, we do not show any real company news.']]),
        steps: [{ t: 'Go to bursamalaysia.com', k: 1, d: 0 }, { t: 'Market information → company announcements', k: 1, d: .5 }, { t: 'Filter: company / stock code', k: 2 }, { t: 'Filter: date & category', k: 2, d: 2 }, { t: 'Read the full document', k: 3, hl: true }, { t: 'Note the release date & time', k: 3, d: 3 }],
        note: { t: 'Menu labels may change — follow the current Bursa Malaysia website. No real company news is shown in this video.', k: 4, y: 520 }
      }),
      L.bullets({
        label: 'NEWS → PLAN ADJUSTMENT', kicker: 'FROM NEWS TO PLAN', title: 'What to do when a watchlist stock has news', check: true,
        cues: Q([['Jika saham dalam watchlist anda ada pengumuman baru, apa yang perlu dibuat?', 'If a stock on your watchlist has a new announcement, what should you do?'],
          ['Pertama, fahami isinya. Jika anda tidak faham kesannya, lebih selamat untuk tidak berdagang saham itu hari ini.', 'First, understand what it says. If you do not understand its impact, it is safer not to trade that stock today.'],
          ['Kedua, jangkakan volatiliti. Berita material boleh menyebabkan gap besar dan pergerakan yang tidak mengikut paras teknikal.', 'Second, expect volatility. Material news can cause large gaps and moves that ignore technical levels.'],
          ['Ketiga, nilai semula pelan: paras entry, stop-loss dan saiz posisi mungkin perlu dilaraskan, atau setup dibatalkan.', 'Third, reassess the plan: the entry, stop-loss and position size may need adjusting, or the setup may be cancelled.']]),
        items: [{ t: 'Understand it — or do not trade it today', k: 1 }, { t: 'Expect gaps and volatility', k: 2 }, { t: 'Reassess entry, stop & size — or cancel', k: 3 }]
      }),
      L.table({
        label: 'BURSA SESSION STRUCTURE', kicker: 'MARKET OPEN · BURSA MALAYSIA', title: 'How the trading day is structured', fs: 22,
        cues: Q([['Sebelum memerhati pembukaan, fahami struktur sesi dagangan Bursa Malaysia. Sentiasa sahkan waktu terkini di laman web rasmi Bursa.', 'Before observing the open, understand the structure of the Bursa Malaysia trading day. Always confirm current hours on the official Bursa website.'],
          ['Sesi pra-pembukaan berlaku sebelum dagangan berterusan bermula. Pesanan boleh dimasukkan, dan harga pembukaan ditentukan apabila sesi dibuka.', 'A pre-opening session takes place before continuous trading starts. Orders can be entered, and the opening price is determined when the session opens.'],
          ['Kemudian sesi pagi dengan dagangan berterusan, rehat tengah hari, dan sesi petang.', 'Then the morning session with continuous trading, a lunch break, and the afternoon session.'],
          ['Hari dagangan berakhir dengan sesi pra-penutupan dan trading at last, di mana harga penutup ditentukan.', 'The trading day ends with a pre-closing session and trading at last, where the closing price is determined.']]),
        cols: ['Phase', 'Typical time (MYT)', 'What happens'], colw: ['26%', '24%', '50%'], colColor: ['#e8b44c', '#5b8def', null],
        rows: [['Pre-opening', '8:30 – 9:00 am', 'Orders entered · opening price discovered'], ['Morning session', '9:00 am – 12:30 pm', 'Continuous trading'], ['Lunch break', '12:30 – 2:30 pm', 'No continuous trading'], ['Afternoon session', '2:30 – 4:45 pm', 'Continuous trading'], ['Pre-closing · trading at last', '4:45 – 5:00 pm', 'Closing price determined']],
        rowK: [[1, 0], [2, 0], [2, 1.5], [2, 3], [3, 0]], note: { t: '⚠ Verify current session times on bursamalaysia.com — schedules can change (e.g. half-day sessions).', k: 3, d: 2, y: 600 }
      }),
      E.multi({
        label: 'GAP UP · GAP DOWN', kicker: 'OPENING PRICE & GAPS', title: 'A gap is information — not an instruction', h: 470,
        cues: Q([['Gap berlaku apabila harga pembukaan jauh berbeza daripada harga penutup sebelumnya, meninggalkan ruang kosong di carta.', 'A gap happens when the opening price is far from the previous close, leaving an empty space on the chart.'],
          ['Gap up yang bertahan: harga dibuka lebih tinggi dan terus dibeli. Permintaan kuat menyokong harga baru.', 'A gap up that holds: price opens higher and keeps being bought. Strong demand supports the new price.'],
          ['Gap up yang gagal: harga dibuka lebih tinggi, tetapi penjual mengambil untung, dan harga jatuh semula menutup gap. Pembeli awal terperangkap.', 'A gap up that fades: price opens higher, but sellers take profits, and price falls back to fill the gap. Early buyers are trapped.'],
          ['Gap down: harga dibuka lebih rendah, sering kerana berita negatif. Ia boleh melepasi stop-loss anda, jadi kerugian sebenar mungkin lebih besar daripada dirancang.', 'A gap down: price opens lower, often on negative news. It can jump past your stop-loss, so the actual loss may be larger than planned.']]),
        panels: [{ cand: gHold, title: 'GAP UP · HOLDS', k: 1, tag: 'DEMAND ACCEPTS HIGHER PRICES', tagc: C.bull, ann: (ch, S, C, A) => ch.zone({ p1: 1.50, p2: 1.57, from: 19, to: 21, c: C.amber, at: A(1, 1) }) },
          { cand: gFade, title: 'GAP UP · FADES', k: 2, tag: 'GAP FILLED · BUYERS TRAPPED', tagc: C.bear, ann: (ch, S, C, A) => ch.zone({ p1: 1.50, p2: 1.60, from: 19, to: 21, c: C.amber, at: A(2, 1) }) },
          { cand: gDown, title: 'GAP DOWN', k: 3, tag: 'CAN JUMP PAST A STOP', tagc: C.bear, ann: (ch, S, C, A) => ch.zone({ p1: 1.43, p2: 1.50, from: 19, to: 21, c: C.amber, at: A(3, 1) }) }]
      }),
      L.calc({
        label: 'GAP UP · RISK MATHS', kicker: 'WHY A GAP UP IS NOT AN AUTOMATIC BUY', title: 'The gap changes your risk', h: 470, fs: 28, lh: 56,
        cues: Q([['Kenapa gap up tidak semestinya peluang beli? Lihat kesannya pada risiko. Contoh fiksyen.', 'Why is a gap up not automatically a buying opportunity? Look at its effect on risk. A fictional example.'],
          [`Harga penutup semalam ${E.RM(G.pc)}. Pelan anda: entry ${E.RM(G.plannedEntry)}, stop-loss ${E.RM(G.sl)}. Risiko dirancang ${E.RM(G.r0)} sesaham.`, `Yesterday's close was ${E.RM(G.pc)}. Your plan: entry ${E.RM(G.plannedEntry)}, stop-loss ${E.RM(G.sl)}. Planned risk is ${E.RM(G.r0)} per share.`],
          [`Hari ini harga dibuka pada ${E.RM(G.open)}, gap up sebanyak ${G.gapPct} peratus.`, `Today price opens at ${E.RM(G.open)}, a gap up of ${G.gapPct} percent.`],
          [`Jika anda membeli pada pembukaan dengan stop yang sama, risiko menjadi ${E.RM(G.r1)} sesaham, iaitu ${G.mult} kali ganda risiko yang dirancang.`, `If you buy at the open with the same stop, risk becomes ${E.RM(G.r1)} per share, which is ${G.mult} times the planned risk.`],
          ['Pilihan profesional: tunggu harga stabil dan bina struktur baru, kurangkan saiz posisi, atau lepaskan peluang ini.', 'The professional options: wait for price to settle and build a new structure, reduce the position size, or let this one go.']]),
        ptitle: 'FICTIONAL EXAMPLE', lines: [{ t: `Prior close     ${E.RM(G.pc)}`, k: 1 }, { t: `Planned entry   ${E.RM(G.plannedEntry)} · stop ${E.RM(G.sl)}`, k: 1, d: 1.5 }, { t: `Planned risk    = <span class="em">${E.RM(G.r0)}</span>`, k: 1, d: 3 }, { t: `Open            ${E.RM(G.open)} · gap = (1.60 − 1.50) ÷ 1.50 = ${G.gapPct}%`, k: 2 }, { t: `Risk at open    = ${E.f2(G.open)} − ${E.f2(G.sl)} = <span style="color:#ef5350">${E.RM(G.r1)}</span>`, k: 3 }, { t: `                = ${E.f2(G.r1)} ÷ ${E.f2(G.r0)} = <span style="color:#ef5350">${G.mult}×</span> planned risk`, k: 3, d: 2.5 }],
        side: { kicker: 'OPTIONS', title: 'Three professional responses', items: [{ t: 'Wait for a new structure', c: C.amber, k: 4 }, { t: 'Reduce position size', c: C.elec, k: 4, d: 1.5 }, { t: 'Let it go — no chasing', c: C.bull, k: 4, d: 3 }] }
      }),
      E.record({
        label: 'BID · ASK · SPREAD', kicker: 'BID, ASK & THE ORDER BOOK', title: 'Reading the queue at the open', ptitle: 'ORDER BOOK · FICTIONAL · PRICES IN RM · VOLUMES IN SHARES', ncol: 2, h: 470, lh: 70, fs: 25,
        cues: Q([['Pada pembukaan, perhatikan juga bid, ask dan order book. Ini contoh fiksyen.', 'At the open, also watch the bid, the ask and the order book. This is a fictional example.'],
          ['Bid ialah harga tertinggi yang pembeli sanggup bayar sekarang. Ask ialah harga terendah yang penjual sanggup terima.', 'The bid is the highest price a buyer is willing to pay right now. The ask is the lowest price a seller is willing to accept.'],
          ['Spread ialah perbezaan antara ask dan bid. Di sini, 1.51 tolak 1.50, iaitu satu sen, satu tick dalam julat harga ini. Spread yang kecil menandakan kecairan yang baik.', 'The spread is the difference between the ask and the bid. Here, 1.51 minus 1.50, one sen, one tick in this price range. A tight spread signals good liquidity.'],
          ['Order book menunjukkan barisan pesanan pada setiap harga. Tetapi pesanan boleh dibatalkan pada bila-bila masa, jadi jangan anggap barisan besar sebagai sokongan yang pasti.', 'The order book shows the queue of orders at each price. But orders can be cancelled at any time, so do not treat a large queue as guaranteed support.']]),
        rows: [['BID 1.50', BID[0][1], '#26a69a', 1], ['BID 1.49', BID[1][1], '#26a69a', 1, .3], ['BID 1.48', BID[2][1], '#26a69a', 1, .6], ['BID 1.47', BID[3][1], '#26a69a', 3], ['BID 1.46', BID[4][1], '#26a69a', 1, 1.2],
          ['ASK 1.51', ASK[0][1], '#ef5350', 1, .2], ['ASK 1.52', ASK[1][1], '#ef5350', 1, .5], ['ASK 1.53', ASK[2][1], '#ef5350', 1, .8], ['ASK 1.54', ASK[3][1], '#ef5350', 3, .5], ['ASK 1.55', ASK[4][1], '#ef5350', 1, 1.4]],
        note: { t: 'Spread = best ask − best bid = 1.51 − 1.50 = RM0.01 (one tick in this price range). Large queues can be cancelled.', c: '#e8b44c', k: 2, d: 2 }
      }),
      L.table({
        label: 'OPEN OBSERVATION · WHAT TO WATCH', kicker: 'MARKET-OPEN OBSERVATION', title: 'Six things to observe in the first minutes', fs: 21,
        cues: Q([['Ringkasnya, enam perkara untuk diperhatikan pada minit-minit pertama pasaran dibuka.', 'In summary, six things to observe in the first minutes after the open.'],
          ['Harga pembukaan berbanding penutup semalam. Volume awal: adakah aktiviti lebih tinggi daripada biasa?', 'The opening price against yesterday\'s close. Early volume: is activity higher than usual?'],
          ['Bid dan ask: adakah spread kecil, dan siapa yang lebih agresif? Reaksi harga: adakah harga bertahan atau ditolak dari paras penting?', 'Bid and ask: is the spread tight, and which side is more aggressive? Price reaction: does price hold, or get rejected at key levels?'],
          ['Market breadth: adakah kebanyakan saham naik atau turun? Tingkah laku sektor: adakah sektor saham anda memimpin atau ketinggalan hari ini?', 'Market breadth: are most stocks rising or falling? Sector behaviour: is your stock\'s sector leading or lagging today?'],
          ['Minit-minit awal sering lebih bising dan tidak menentu. Ramai trader memerhati dahulu sebelum bertindak, seperti yang akan kita lihat dengan strategi ORB dalam video seterusnya.', 'The first minutes are often noisier and more erratic. Many traders observe first before acting, as we will see with the ORB strategy in the next video.']]),
        cols: ['Observe', 'Question', 'Why'], colw: ['22%', '42%', '36%'], colColor: ['#e8b44c', null, '#9aa8be'],
        rows: [['Opening price', 'Gap vs yesterday\'s close?', 'Changes risk & plan validity'], ['Initial volume', 'Above normal activity?', 'Participation behind the move'], ['Bid & ask', 'Tight spread? Who is aggressive?', 'Liquidity & pressure'], ['Price reaction', 'Holding or rejecting key levels?', 'Acceptance vs rejection'], ['Market breadth', 'Most stocks up or down?', 'Tailwind or headwind'], ['Sector behaviour', 'Sector leading or lagging today?', 'Confirms relative strength']],
        rowK: [[1, 0], [1, 2.5], [2, 0], [2, 3], [3, 0], [3, 3]]
      }),
      L.summary({
        title: 'Pre-market & market-open — what to remember', size: 27,
        points: [{ t: 'Pre-market validates the plan — it does not replace it', s: { t: 'Persediaan pra-pasaran mengesahkan pelan, bukan menggantikannya.', en: 'Pre-market preparation validates the plan, it does not replace it.' } },
          { t: 'Global factors give context, not predictions', s: { t: 'Faktor global memberi konteks, bukan ramalan.', en: 'Global factors give context, not predictions.' } },
          { t: 'Official Bursa announcements only — read the full document', s: { t: 'Gunakan pengumuman rasmi Bursa sahaja, dan baca dokumen penuh.', en: 'Use official Bursa announcements only, and read the full document.' } },
          { t: 'Gap up can multiply risk — never an automatic buy', s: { t: 'Gap up boleh menggandakan risiko, dan ia bukan isyarat beli automatik.', en: 'A gap up can multiply risk, and it is never an automatic buy.' } },
          { t: 'Spread = ask − bid · queues can disappear', s: { t: 'Spread ialah ask tolak bid, dan barisan pesanan boleh hilang.', en: 'The spread is ask minus bid, and order queues can disappear.' } }]
      }),
      L.kc({
        qs: [{ q: 'Close RM2.00 · open RM2.10. Gap %?', a: '(2.10 − 2.00) ÷ 2.00 × 100 = 5.00%.', qs: { t: 'Soalan satu. Harga penutup RM2.00, harga pembukaan RM2.10. Berapakah peratus gap?', en: 'Question one. The close is RM2.00 and the open is RM2.10. What is the gap percentage?' }, as: { t: '2.10 tolak 2.00, dibahagi 2.00, darab 100, sama dengan 5 peratus.', en: '2.10 minus 2.00, divided by 2.00, times 100, equals 5 percent.' } },
          { q: 'Best bid RM0.835 · best ask RM0.840. Spread?', a: 'RM0.005 — one tick in that price range.', qs: { t: 'Soalan dua. Bid terbaik RM0.835, ask terbaik RM0.840. Berapakah spread?', en: 'Question two. The best bid is 83.5 sen and the best ask is 84 sen. What is the spread?' }, as: { t: 'Setengah sen, iaitu satu tick dalam julat harga itu.', en: 'Half a sen, which is one tick in that price range.' } },
          { q: 'A watchlist stock has a rights-issue announcement you do not understand. Trade it?', a: 'No — understand the impact first, or skip it today.', qs: { t: 'Soalan tiga. Saham dalam watchlist ada pengumuman rights issue yang anda tidak faham. Perlukah anda berdagang?', en: 'Question three. A watchlist stock has a rights issue announcement you do not understand. Should you trade it?' }, as: { t: 'Tidak. Fahami kesannya dahulu, atau lepaskan saham itu untuk hari ini.', en: 'No. Understand the impact first, or skip that stock for today.' } }]
      }),
      E.map({ cur: '4.5A', next: '4.5B', say: ['Seterusnya, dalam Video 4.5B, kita laksanakan tiga strategi: breakout, pullback dan opening range breakout.', 'Next, in Video 4.5B, we execute three strategies: breakout, pullback and the opening range breakout.'] }),
      L.refs({ items: [E.REF.bursa, E.REF.elder, E.REF.oneil, E.REF.minervini, E.REF.tvHelp] }),
      E.disclaimer({}),
      E.closing({ next: 'Next: Video 4.5B — Breakout, Pullback & ORB Execution' })
    ]
  });
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
