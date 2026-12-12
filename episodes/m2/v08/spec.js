/* CMI Equity Series · Modul 2 — VIDEO 08: EPS & Nisbah P/E (Subtopik 5) */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('../_lib.js');
  const c = L.col;
  const EPISODE = L.EP({
    id: 'm2/v08', video: 'VIDEO 08', title: 'EPS & Nisbah P/E',
    scenes: [
      L.scene({
        label: 'HOOK', cues: [
          ['Saham P berharga RM3.00. Saham Q hanya RM1.20.', 'Stock P costs RM3.00. Stock Q costs only RM1.20.'],
          ['Mana satu lebih murah?', 'Which one is cheaper?'],
          ['Jawapannya: kita tidak boleh tahu daripada harga sahaja. Kita perlu tahu berapa banyak untung yang kita dapat bagi setiap ringgit yang dibayar.', 'The answer: we cannot tell from the price alone. We need to know how much profit we get for every ringgit we pay.']],
        build(S, C, H) {
          [['SAHAM P · ILUSTRASI', 'RM3.00', c.elec], ['SAHAM Q · ILUSTRASI', 'RM1.20', c.violet]].forEach(([n, p, cc], i) => S.el(`<div class="ptitle">${n}</div><div style="font:800 110px JBM;color:${cc};margin-top:30px">${p}</div>`, { x: 200 + i * 800, y: 120, w: 720, h: 360, cls: 'panel', style: 'padding:36px' }, { at: S.at(0, .3 + i * 1.2) }));
          S.el('<div style="font:800 110px Inter;color:#e8b44c;opacity:.6">?</div>', { x: 928, y: 220 }, { at: S.at(1), scale: .3 });
          H.tag(S, 'HARGA SAHAJA TIDAK MENUNJUKKAN MAHAL ATAU MURAH', 640, 540, S.at(2), c.amber, { fs: 20 });
        }
      }),
      L.title({
        kicker: 'VIDEO 08 · MODUL 2 · COMPANY ANALYSIS', title: 'EPS & Nisbah P/E', sub: 'Untung sesaham · Price-to-earnings · Trailing vs forward · Perbandingan sektor',
        cues: [
          ['Selamat datang ke Video 08: EPS dan Nisbah P/E.', 'Welcome to Video 08: E P S and the P E Ratio.'],
          ['Kita akan memahami untung sesaham, atau EPS, dan nisbah harga kepada pendapatan, atau P/E.', 'We will understand earnings per share, or E P S, and the price-to-earnings ratio, or P E.'],
          ['Kita juga akan membandingkan dua syarikat dalam sektor yang sama, dan memahami mengapa P/E rendah tidak semestinya murah.', 'We will also compare two companies in the same sector, and understand why a low P E is not necessarily cheap.']],
        obj: [{ t: 'Earnings per share (EPS)', k: 1 }, { t: 'Pengiraan & tafsiran P/E', k: 1, d: 3 }, { t: 'Trailing vs forward · EPS negatif', k: 2 }, { t: 'Perbandingan dalam sektor yang sama', k: 2, d: 3 }],
        art(S, C, H) { S.el('<div style="font:800 150px JBM;color:#e8b44c;opacity:.85">14.0x</div>', { x: 1300, y: 430 }, { at: S.at(0, .6), scale: .2 }); }
      }),
      L.scene({
        label: 'EPS', cues: [
          ['Kita mulakan dengan EPS — earnings per share, atau untung sesaham.', "Let's start with E P S — earnings per share."],
          ['EPS ialah untung bersih yang boleh diagihkan kepada pemilik syarikat, dibahagi bilangan purata wajaran saham biasa dalam tempoh tersebut.', 'E P S is net profit attributable to owners of the company, divided by the weighted average number of ordinary shares during the period.'],
          ['ABC Berhad: untung bersih RM57 juta, 400 juta saham. EPS: 14.25 sen.', 'ABC Berhad: net profit of RM57 million, 400 million shares. E P S: 14.25 sen.'],
          ['Purata wajaran digunakan kerana bilangan saham boleh berubah dalam tahun itu, contohnya selepas terbitan saham baharu.', 'A weighted average is used because the number of shares can change during the year, for example after new shares are issued.'],
          ['Syarikat juga melaporkan EPS cair, atau diluted EPS, yang mengambil kira saham yang mungkin diterbitkan pada masa depan, seperti daripada waran.', 'Companies also report diluted E P S, which takes into account shares that may be issued in the future, such as from warrants.']],
        build(S, C, H) {
          H.head(S, 'EARNINGS PER SHARE', 'EPS — untung bagi setiap saham', S.at(0, -.3));
          H.formula(S, { x: 60, y: 170, w: 1800, t: 'EPS = Untung Bersih (pemilik syarikat) ÷ Purata Wajaran Bilangan Saham', fs: 34, at: S.at(1) });
          H.calc(S, { x: 60, y: 320, w: 1000, h: 280, title: 'ABC BERHAD · FY · ILUSTRASI', at: S.at(2, -.3), fs: 30, lh: 62, lines: [{ t: 'RM57,000,000 ÷ 400,000,000', k: 2 }, { t: '<span class="em">EPS = RM0.1425 = 14.25 sen</span>', k: 2, d: 2 }] });
          const p = H.panel(S, 1090, 320, 770, 280, 'NOTA', S.at(3, -.3));
          S.bullets([{ t: 'Purata wajaran: bilangan saham boleh berubah', c: c.amber }, { t: 'Diluted EPS: ambil kira waran, opsyen dsb.', c: c.amber }], 28, 74, 710, [S.at(3), S.at(4)], { size: 24, parent: p });
        }
      }),
      L.scene({
        label: 'P/E', cues: [
          ['Sekarang, nisbah P/E — price-to-earnings: harga saham dibahagi EPS.', 'Now, the P E ratio — price-to-earnings: share price divided by E P S.'],
          ['ABC Berhad: harga RM2.00, atau 200 sen, dibahagi EPS 14.25 sen. P/E bersamaan 14.0 kali.', 'ABC Berhad: price of RM2.00, or 200 sen, divided by E P S of 14.25 sen. The P E equals 14.0 times.'],
          ['Maksudnya, pelabur membayar kira-kira RM14 bagi setiap RM1 untung tahunan syarikat.', 'This means investors are paying about RM14 for every RM1 of the company\'s annual earnings.'],
          ['Cara lain melihatnya ialah earnings yield — kebalikan P/E: 1 dibahagi 14.0, iaitu kira-kira 7.1 peratus.', 'Another way to look at it is the earnings yield — the inverse of P E: 1 divided by 14.0, about 7.1 percent.'],
          ['Pastikan unit sama. Jika harga dalam sen, EPS juga mesti dalam sen.', 'Make sure the units match. If the price is in sen, E P S must also be in sen.']],
        build(S, C, H) {
          H.head(S, 'PRICE-TO-EARNINGS', 'Nisbah P/E', S.at(0, -.3));
          H.formula(S, { x: 60, y: 170, w: 1800, t: 'P/E = Harga Saham ÷ EPS', s: 'EARNINGS YIELD = EPS ÷ HARGA = 1 ÷ P/E', at: S.at(0, .5) });
          H.calc(S, { x: 60, y: 340, w: 1100, h: 330, title: 'ABC BERHAD · ILUSTRASI', at: S.at(1, -.3), fs: 30, lh: 62, lines: [{ t: '200 sen ÷ 14.25 sen', k: 1, d: 1 }, { t: '<span class="em">P/E = 14.0x</span>', k: 1, d: 3 }, { t: 'Earnings yield = 14.25 ÷ 200 = 7.1%', k: 3, d: 1 }, { t: 'Unit mesti sama: sen ÷ sen', k: 4, c: '#9aa8be', fs: 24 }] });
          const p = H.panel(S, 1190, 340, 670, 330, 'MAKSUDNYA', S.at(2, -.3));
          S.el('<div style="font:800 64px JBM;color:#e8b44c">RM14 : RM1</div><div class="body" style="font-size:23px;margin-top:12px">dibayar bagi setiap RM1 untung tahunan</div>', { x: 30, y: 80, w: 610, parent: p }, { at: S.at(2, .5) });
        }
      }),
      L.compare({
        label: 'TRAILING VS FORWARD', kicker: 'JENIS P/E', title: 'Trailing P/E vs forward P/E', h: 420,
        cues: [
          ['Terdapat dua jenis P/E yang biasa anda temui.', 'There are two common types of P E you will see.'],
          ['Trailing P/E menggunakan EPS sebenar bagi 12 bulan lepas — biasanya jumlah empat suku terkini. Ia berdasarkan angka yang telah dilaporkan.', 'Trailing P E uses actual E P S for the past 12 months — usually the sum of the latest four quarters. It is based on reported figures.'],
          ['Forward P/E menggunakan anggaran EPS masa depan, biasanya daripada penganalisis. Ia melihat ke hadapan, tetapi anggaran boleh salah.', 'Forward P E uses estimated future E P S, usually from analysts. It looks ahead, but estimates can be wrong.'],
          ['Platform berbeza mungkin memaparkan jenis P/E yang berbeza. Semak jenis yang dipaparkan sebelum membandingkan.', 'Different platforms may display different types of P E. Check which type is shown before comparing.']],
        cols: [{ h: 'TRAILING P/E', c: c.elec, tag: 'SEBENAR', k: 1, items: [{ t: 'EPS 12 bulan lepas (4 suku terkini)', k: 1, d: .5 }, { t: 'Berdasarkan angka dilaporkan', k: 1, d: 2.5 }] },
        { h: 'FORWARD P/E', c: c.violet, tag: 'ANGGARAN', k: 2, items: [{ t: 'EPS anggaran masa depan', k: 2, d: .5 }, { t: 'Melihat ke hadapan — anggaran boleh salah', k: 2, d: 2.5 }] }],
        note: { t: 'Semak jenis P/E yang dipaparkan oleh platform sebelum membandingkan.', k: 3 }
      }),
      L.bullets({
        label: 'EPS NEGATIF', kicker: 'HAD P/E', title: 'Apabila P/E tidak bermakna',
        cues: [
          ['P/E juga mempunyai had.', 'P E also has limitations.'],
          ['Jika syarikat rugi, EPS negatif. P/E negatif tidak bermakna, dan banyak platform memaparkannya sebagai kosong atau tidak berkenaan.', 'If a company makes a loss, E P S is negative. A negative P E is meaningless, and many platforms display it as blank or not applicable.'],
          ['Jika EPS sangat kecil, P/E boleh menjadi sangat tinggi dan mengelirukan.', 'If E P S is very small, the P E can become extremely high and misleading.'],
          ['Untung sekali sahaja juga boleh menjadikan P/E kelihatan rendah secara palsu. Gunakan untung teras apabila perlu.', 'One-off gains can also make the P E look artificially low. Use core profit where needed.'],
          ['Bagi syarikat sebegini, pelabur biasanya melihat ukuran lain, seperti nilai aset atau aliran tunai.', 'For such companies, investors usually look at other measures, such as asset value or cash flow.']],
        items: [{ t: 'EPS negatif → P/E tidak bermakna', c: c.bear, k: 1 }, { t: 'EPS sangat kecil → P/E sangat tinggi & mengelirukan', c: c.bear, k: 2 }, { t: 'Untung one-off → P/E rendah secara palsu', c: c.amber, k: 3 }, { t: 'Gunakan ukuran lain: nilai aset, aliran tunai', c: c.bull, k: 4 }]
      }),
      L.compare({
        label: 'TINGGI VS RENDAH', kicker: 'MENTAFSIR P/E', title: 'P/E tinggi vs P/E rendah', h: 420,
        cues: [
          ['Bagaimana mentafsir P/E yang tinggi atau rendah?', 'How do we interpret a high or low P E?'],
          ['P/E tinggi bermakna pasaran sanggup membayar lebih bagi setiap ringgit untung — selalunya kerana menjangkakan pertumbuhan, atau melihat kualiti perniagaan yang tinggi. Tetapi ia juga mungkin terlalu mahal.', 'A high P E means the market is willing to pay more for each ringgit of earnings — often because it expects growth, or sees high business quality. But it may also be overpriced.'],
          ['P/E rendah boleh bermakna saham dinilai rendah. Tetapi ia juga boleh bermakna pasaran menjangkakan untung akan merosot, atau melihat risiko yang tinggi.', 'A low P E can mean the stock is undervalued. But it can also mean the market expects profits to fall, or sees high risk.'],
          ['Jadi P/E rendah tidak automatik bermaksud murah. Kita perlu memahami sebabnya.', 'So a low P E does not automatically mean cheap. We need to understand why.']],
        cols: [{ h: 'P/E TINGGI', c: c.violet, k: 1, items: [{ t: 'Jangkaan pertumbuhan / kualiti tinggi', k: 1, d: 1 }, { t: '…atau mungkin terlalu mahal', k: 1, d: 4, c: c.bear }] },
        { h: 'P/E RENDAH', c: c.cyan, k: 2, items: [{ t: 'Mungkin dinilai rendah', k: 2, d: .5 }, { t: '…atau untung dijangka merosot / risiko tinggi', k: 2, d: 3, c: c.bear }] }],
        note: { t: 'P/E rendah ≠ murah secara automatik. Fahami sebabnya.', k: 3 }
      }),
      L.table({
        label: 'BANDING DUA SYARIKAT', kicker: 'SEKTOR SAMA · ILUSTRASI', title: 'Saham P vs Saham Q', colw: ['36%', '32%', '32%'], fs: 23,
        cues: [
          ['Kembali kepada Saham P dan Saham Q. Andaikan kedua-duanya dalam sektor yang sama, dengan EPS 15 sen.', 'Back to Stock P and Stock Q. Assume both are in the same sector, with E P S of 15 sen.'],
          ['P/E Saham P: 300 dibahagi 15, iaitu 20 kali. Saham Q: 120 dibahagi 15, iaitu 8 kali. Q kelihatan jauh lebih murah.', "Stock P's P E: 300 divided by 15, which is 20 times. Stock Q: 120 divided by 15, which is 8 times. Q looks much cheaper."],
          ['Tetapi untung P dijangka tumbuh 20 peratus setahun, dan ia mempunyai tunai bersih. Untung Q pula merosot tiga tahun berturut-turut, dan hutangnya tinggi.', "But P's earnings are expected to grow 20 percent a year, and it has net cash. Q's earnings have declined for three years in a row, and its debt is high."],
          ['Jika jangkaan itu tepat, selepas dua tahun EPS P menjadi 21.6 sen — P/E pada harga hari ini hanya 13.9 kali. EPS Q, jika terus jatuh 15 peratus setahun, menjadi 10.8 sen — P/E 11.1 kali.', "If those expectations hold, after two years P's E P S becomes 21.6 sen — a P E of only 13.9 times at today's price. Q's E P S, if it keeps falling 15 percent a year, becomes 10.8 sen — a P E of 11.1 times."],
          ['Jurang P/E yang besar hari ini mengecil apabila pertumbuhan diambil kira. Tetapi ingat, jangkaan pertumbuhan juga boleh tersasar — ia bukan jaminan.', "Today's big P E gap narrows once growth is taken into account. But remember, growth expectations can also miss — they are not guaranteed."]],
        cols: ['Ukuran', 'Saham P', 'Saham Q'], colColor: [null, '#5b8def', '#8b7cf6'],
        rows: [['Harga · EPS', 'RM3.00 · 15 sen', 'RM1.20 · 15 sen'], ['P/E hari ini', '20.0x', '8.0x'], ['Trend untung · hutang', '+20% setahun · tunai bersih', 'Merosot 3 tahun · hutang tinggi'], ['EPS selepas 2 tahun (andaian)', '15 × 1.2 × 1.2 = 21.6 sen', '15 × 0.85 × 0.85 = 10.8 sen'], ['P/E pada harga hari ini', '300 ÷ 21.6 = 13.9x', '120 ÷ 10.8 = 11.1x']],
        rowK: [[0, .5], [1, 0], [2, 0], [3, 0], [3, 5]], note: { t: 'Andaian pertumbuhan ialah ilustrasi — bukan ramalan atau jaminan.', k: 4, y: 600 }
      }),
      L.bullets({
        label: 'PERBANDINGAN SEKTOR', kicker: 'BANDING DENGAN ADIL', title: 'P/E paling bermakna dalam sektor yang sama',
        cues: [
          ['Mengapa P/E perlu dibandingkan dalam sektor yang sama?', 'Why should P E be compared within the same sector?'],
          ['Kerana setiap sektor mempunyai prospek pertumbuhan, risiko dan kestabilan untung yang berbeza. Purata P/E bagi sektor yang berbeza boleh berbeza dengan ketara.', 'Because each sector has different growth prospects, risks and earnings stability. Average P E levels across sectors can differ significantly.'],
          ['Bandingkan juga P/E syarikat dengan sejarahnya sendiri, dan dengan kadar pertumbuhan untungnya.', "Also compare a company's P E with its own history, and with its earnings growth rate."],
          ['P/E ialah titik permulaan perbincangan tentang nilai — bukan jawapan akhir.', 'P E is the starting point of a conversation about value — not the final answer.']],
        items: [{ t: 'Banding dengan syarikat sektor yang sama', c: c.amber, k: 1 }, { t: 'Banding dengan sejarah P/E syarikat sendiri', c: c.elec, k: 2 }, { t: 'Ambil kira kadar pertumbuhan untung', c: c.bull, k: 2, d: 2.5 }, { t: 'P/E = titik permulaan, bukan jawapan akhir', c: c.violet, k: 3 }]
      }),
      L.mistakes({
        title: 'Elakkan kesilapan ini',
        cues: [
          ['Beberapa kesilapan biasa tentang P/E.', 'Some common mistakes about P E.'],
          ['Satu, menganggap saham berharga rendah sebagai murah. Harga mesti dibandingkan dengan untung.', 'One, assuming a low-priced stock is cheap. Price must be compared with earnings.'],
          ['Dua, menganggap P/E rendah sentiasa bermaksud dinilai rendah. Semak trend untung dan risiko.', 'Two, assuming a low P E always means undervalued. Check the earnings trend and risks.'],
          ['Tiga, menggunakan P/E apabila EPS negatif, atau apabila untung termasuk item sekali sahaja yang besar.', 'Three, using P E when E P S is negative, or when profit includes large one-off items.'],
          ['Empat, membandingkan trailing P/E sebuah syarikat dengan forward P/E syarikat lain.', "Four, comparing one company's trailing P E with another company's forward P E."]],
        items: [{ t: 'Harga saham rendah = murah', f: 'Banding harga dengan untung (P/E).', k: 1 }, { t: 'P/E rendah = dinilai rendah', f: 'Semak trend untung, hutang & risiko.', k: 2 },
        { t: 'Guna P/E untuk EPS negatif / one-off besar', f: 'Gunakan untung teras atau ukuran lain.', k: 3 }, { t: 'Banding trailing dengan forward', f: 'Gunakan jenis P/E yang sama.', k: 4 }]
      }),
      L.summary({
        title: 'EPS & P/E — apa yang perlu diingat',
        cues: [
          ['Ringkasnya.', 'To summarise.'],
          ['EPS ialah untung bersih dibahagi purata wajaran saham. P/E ialah harga dibahagi EPS — berapa ringgit dibayar bagi setiap ringgit untung.', 'E P S is net profit divided by weighted average shares. P E is price divided by E P S — how many ringgit are paid for each ringgit of earnings.'],
          ['Bezakan trailing dan forward P/E. P/E tidak bermakna bagi EPS negatif, dan P/E rendah tidak semestinya murah.', 'Distinguish trailing from forward P E. P E is meaningless for negative E P S, and a low P E is not necessarily cheap.'],
          ['Dalam video seterusnya, kita praktikkan semua ini dengan alat percuma: TradingView.', 'In the next video, we put all of this into practice with a free tool: TradingView.']],
        points: [{ t: 'EPS = untung bersih ÷ purata wajaran saham', k: 1 }, { t: 'P/E = harga ÷ EPS', k: 1, d: 3 }, { t: 'Trailing (sebenar) vs forward (anggaran)', k: 2 }, { t: 'EPS negatif → P/E tidak bermakna', k: 2, d: 3 }, { t: 'P/E rendah ≠ murah secara automatik', k: 2, d: 5 }, { t: 'Banding dalam sektor yang sama', k: 3 }],
        big: { t: 'Murah atau mahal bergantung pada <span style="color:#e8b44c">untung & prospek</span> — bukan harga.', k: 3, d: 2, y: 520 }
      }),
      L.refs({ items: [['MASB — MFRS 133 Earnings per Share (basic & diluted, weighted average shares)', 'masb.org.my'], L.REF.graham, L.REF.cfa, ['Aswath Damodaran — Investment Valuation (3rd ed., Wiley, 2012): P/E multiples', 'Wiley'], L.REF.bursaAnn] }),
      L.disclaimer({ next: 'Seterusnya: Video 09 — TradingView untuk Kajian Syarikat' })
    ]
  });
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
