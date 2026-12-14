/* CMI Equity Series · Module 2 — VIDEO 03: From Revenue to Net Profit (Subtopic 3) */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('../_lib.js');
  const c = L.col;
  const EPISODE = L.EP({
    id: 'm2/v03', video: 'VIDEO 03', title: 'Revenue & Net Profit',
    scenes: [
      L.scene({
        label: 'HOOK', cues: [
          ['Sebuah syarikat menjual produk bernilai RM500 juta dalam setahun.', 'A company sells RM500 million worth of products in a year.'],
          ['Kedengaran besar. Tetapi berapa banyak yang benar-benar tinggal sebagai untung untuk pemegang saham?', 'That sounds big. But how much is really left as profit for shareholders?'],
          ['Dalam contoh kita, jawapannya hanya RM57 juta. Ke mana perginya selebihnya?', 'In our example, the answer is only RM57 million. Where did the rest go?']],
        build(S, C, H) {
          S.el('<div class="ptitle">REVENUE · ABC BERHAD (FICTIONAL)</div><div style="font:800 110px JBM;color:#5b8def;margin-top:16px">RM500<span style="font-size:56px"> million</span></div>', { x: 160, y: 150, w: 700, h: 340, cls: 'panel', style: 'padding:36px' }, { at: S.at(0, .2) });
          S.el('<div style="font:800 120px Inter;color:#e8b44c">?</div>', { x: 905, y: 210 }, { at: S.at(1), scale: .3 });
          S.el('<div class="ptitle">NET PROFIT</div><div style="font:800 110px JBM;color:#26a69a;margin-top:16px">RM57<span style="font-size:56px"> million</span></div>', { x: 1060, y: 150, w: 700, h: 340, cls: 'panel', style: 'padding:36px' }, { at: S.at(2) });
          H.tag(S, 'ALL FIGURES ILLUSTRATIVE', 160, 530, S.at(0, 1), '#7d8ba3');
        }
      }),
      L.title({
        kicker: 'VIDEO 03 · MODULE 2 · COMPANY ANALYSIS', title: 'From Revenue to Net Profit', sub: 'Revenue · Cost of sales · Gross profit · Operating profit · Net profit',
        cues: [
          ['Selamat datang ke Video 03: Revenue hingga Untung Bersih.', 'Welcome to Video 03: from Revenue to Net Profit.'],
          ['Kita akan memahami istilah utama dalam penyata pendapatan: revenue, kos jualan, untung kasar, untung operasi dan untung bersih.', 'We will understand the key terms in the income statement: revenue, cost of sales, gross profit, operating profit and net profit.'],
          ['Kemudian, kita ikuti perjalanan setiap ringgit, daripada jualan hingga menjadi untung bersih, menggunakan contoh dalam ringgit.', 'Then, we follow the journey of every ringgit, from sales to net profit, using an example in ringgit.']],
        obj: [{ t: 'Key income statement terms', k: 1 }, { t: 'How revenue becomes profit', k: 2 }, { t: 'Reading a real income statement', k: 2, d: 2 }],
        art(S, C, H) { [[500, c.elec], [150, c.cyan], [80, c.amber], [57, c.bull]].forEach(([v, cc], i) => { const h = v * .6; S.el('', { x: 1320 + i * 120, y: 700 - h, w: 80, h, style: `background:${cc};opacity:.8;border-radius:3px` }, { at: S.at(0, .6 + i * .2), dy: 20 }); }); }
      }),
      L.scene({
        label: 'REVENUE', cues: [
          ['Kita mulakan di baris paling atas: revenue, juga dipanggil hasil atau turnover.', "Let's start at the very top line: revenue, also called turnover."],
          ['Revenue ialah jumlah pendapatan daripada aktiviti perniagaan utama — biasanya jualan barangan atau perkhidmatan.', 'Revenue is the total income from the main business activities — usually sales of goods or services.'],
          ['Contohnya, ABC Berhad menjual 10 juta unit produk pada harga purata RM50 seunit. Revenue ialah RM500 juta.', 'For example, ABC Berhad sells 10 million units of product at an average price of RM50 per unit. Revenue is RM500 million.'],
          ['Penting: revenue belum ditolak sebarang kos. Ia bukan untung.', 'Important: revenue has not had any costs deducted. It is not profit.'],
          ['Revenue juga tidak semestinya tunai. Jika pelanggan membeli secara kredit, jualan sudah direkodkan walaupun wang belum diterima.', 'Revenue is also not necessarily cash. If customers buy on credit, the sale is recorded even though the money has not been received yet.']],
        build(S, C, H) {
          H.head(S, 'THE TOP LINE', 'Revenue — total sales before costs', S.at(0, -.3));
          H.calc(S, { x: 60, y: 170, w: 1100, h: 300, title: 'ABC BERHAD · FY · ILLUSTRATIVE', at: S.at(1, .5), fs: 32, lh: 64, lines: [{ t: 'Units sold      10,000,000', k: 2 }, { t: 'Average price ×  RM50', k: 2, d: 1.5 }, { t: '<span class="em">Revenue       =  RM500,000,000</span>', k: 2, d: 3 }] });
          const p = H.panel(S, 1190, 170, 670, 520, 'REMEMBER', S.at(3, -.3));
          S.bullets([{ t: 'Revenue is before costs — <b>not profit</b>', c: c.bear }, { t: 'Revenue ≠ cash — credit sales are recorded before the money is received', c: c.amber }, { t: 'Also called: turnover, sales', c: c.elec }], 28, 80, 610, [S.at(3), S.at(4), S.at(4, 3)], { size: 25, parent: p });
        }
      }),
      L.scene({
        label: 'COST OF SALES & GROSS PROFIT', cues: [
          ['Seterusnya, kos jualan, atau cost of sales.', 'Next, cost of sales.'],
          ['Ini ialah kos langsung untuk menghasilkan barang yang dijual — contohnya bahan mentah, upah pekerja kilang dan overhed pengeluaran.', 'These are the direct costs of producing the goods sold — for example, raw materials, factory wages and production overheads.'],
          ['Bagi ABC Berhad, kos jualan ialah RM350 juta.', 'For ABC Berhad, cost of sales is RM350 million.'],
          ['Revenue tolak kos jualan memberikan untung kasar, atau gross profit: 500 tolak 350, bersamaan RM150 juta.', 'Revenue minus cost of sales gives gross profit: 500 minus 350, equals RM150 million.'],
          ['Untung kasar menunjukkan berapa banyak yang tinggal daripada jualan, selepas kos membuat produk — sebelum kos menjalankan syarikat.', 'Gross profit shows how much is left from sales after the cost of making the product — before the costs of running the company.']],
        build(S, C, H) {
          H.head(S, 'STEP 1', 'Cost of sales & gross profit', S.at(0, -.3));
          H.formula(S, { x: 60, y: 170, w: 1800, t: 'Gross Profit = Revenue − Cost of Sales', s: 'GROSS PROFIT = REVENUE − COST OF SALES', at: S.at(3, -.5) });
          H.fs(S, { x: 60, y: 340, w: 900, h: 300, title: 'RM MILLION', at: S.at(0, .3), rows: [{ l: 'Revenue', v: '500', k: 0, d: .5 }, { l: 'Cost of sales', v: '(350)', c: c.bear, k: 2 }, { l: 'Gross profit', v: '150', tot: 1, c: c.cyan, k: 3, d: 1.5 }] });
          const p = H.panel(S, 990, 340, 870, 300, 'COST OF SALES · EXAMPLES', S.at(1, -.2));
          S.bullets([{ t: 'Raw materials', c: c.bear }, { t: 'Factory wages', c: c.bear }, { t: 'Production overheads', c: c.bear }], 28, 74, 800, [S.at(1, 1), S.at(1, 2), S.at(1, 3)], { size: 25, parent: p });
        }
      }),
      L.scene({
        label: 'OPERATING PROFIT', cues: [
          ['Syarikat juga ada kos untuk menjalankan perniagaan, selain membuat produk.', 'A company also has costs of running the business, besides making the product.'],
          ['Ini termasuk kos pengedaran dan pemasaran, serta kos pentadbiran seperti gaji pejabat, sewa dan utiliti.', 'These include distribution and marketing costs, and administrative costs such as office salaries, rent and utilities.'],
          ['Bagi ABC Berhad, perbelanjaan operasi berjumlah RM70 juta.', 'For ABC Berhad, operating expenses total RM70 million.'],
          ['Untung kasar tolak perbelanjaan operasi memberikan untung operasi: 150 tolak 70, bersamaan RM80 juta.', 'Gross profit minus operating expenses gives operating profit: 150 minus 70, equals RM80 million.'],
          ['Untung operasi menunjukkan keuntungan daripada operasi teras, sebelum kos pembiayaan dan cukai. Nama dan susunan baris boleh berbeza sedikit antara syarikat.', 'Operating profit shows the profit from core operations, before finance costs and tax. Line names and layout can differ slightly between companies.']],
        build(S, C, H) {
          H.head(S, 'STEP 2', 'Operating expenses & operating profit', S.at(0, -.3));
          H.formula(S, { x: 60, y: 170, w: 1800, t: 'Operating Profit = Gross Profit − Operating Expenses', s: 'OPERATING PROFIT = GROSS PROFIT − OPERATING EXPENSES', at: S.at(3, -.5) });
          H.fs(S, { x: 60, y: 340, w: 900, h: 300, title: 'RM MILLION', at: S.at(0, .3), rows: [{ l: 'Gross profit', v: '150', c: c.cyan, k: 0, d: .5 }, { l: 'Operating expenses', v: '(70)', c: c.bear, k: 2 }, { l: 'Operating profit', v: '80', tot: 1, c: c.amber, k: 3, d: 1.5 }] });
          const p = H.panel(S, 990, 340, 870, 300, 'OPERATING EXPENSES · EXAMPLES', S.at(1, -.2));
          S.bullets([{ t: 'Distribution & marketing', c: c.bear }, { t: 'Administration: office salaries, rent, utilities', c: c.bear }, { t: 'Line names can differ between companies', c: c.dim }], 28, 74, 800, [S.at(1, .5), S.at(1, 2.5), S.at(4, 3)], { size: 25, parent: p });
        }
      }),
      L.scene({
        label: 'NET PROFIT', cues: [
          ['Seterusnya, kos pembiayaan — iaitu faedah ke atas pinjaman. Bagi ABC Berhad, RM5 juta.', 'Next, finance costs — that is, interest on borrowings. For ABC Berhad, RM5 million.'],
          ['Untung operasi tolak kos pembiayaan memberikan untung sebelum cukai, atau PBT: 80 tolak 5, bersamaan RM75 juta.', 'Operating profit minus finance costs gives profit before tax, or P B T: 80 minus 5, equals RM75 million.'],
          ['Kemudian cukai pendapatan. Kadar cukai korporat am di Malaysia ialah 24 peratus, tetapi kadar efektif sebenar boleh berbeza. Di sini, cukai ialah RM18 juta.', 'Then income tax. The general corporate tax rate in Malaysia is 24 percent, but the actual effective rate can differ. Here, tax is RM18 million.'],
          ['Akhirnya, untung bersih, atau net profit: 75 tolak 18, bersamaan RM57 juta. Inilah baris paling bawah — bottom line.', 'Finally, net profit: 75 minus 18, equals RM57 million. This is the bottom line.'],
          ['Jika syarikat mempunyai subsidiari yang tidak dimiliki sepenuhnya, perhatikan baris untung yang boleh diagihkan kepada pemilik syarikat. Itulah bahagian pemegang saham anda.', "If the company has subsidiaries it does not fully own, look for the line showing profit attributable to owners of the company. That is the part that belongs to you as a shareholder."]],
        build(S, C, H) {
          H.head(S, 'STEP 3', 'Finance costs, tax & net profit', S.at(0, -.3));
          H.fs(S, { x: 60, y: 170, w: 1000, h: 420, title: 'RM MILLION', at: S.at(0, -.2), rows: [{ l: 'Operating profit', v: '80', c: c.amber, k: 0, d: .2 }, { l: 'Finance costs (interest)', v: '(5)', c: c.bear, k: 0, d: 1.5 }, { l: 'Profit before tax (PBT)', v: '75', tot: 1, k: 1, d: 1 }, { l: 'Tax', v: '(18)', c: c.bear, k: 2, d: 3 }, { l: 'Net profit', v: '57', tot: 1, c: c.bull, k: 3, d: .5, hl: { k: 3, d: 1.5 } }] });
          const p = H.panel(S, 1090, 170, 770, 420, 'NOTE', S.at(2, -.3));
          S.bullets([{ t: 'General corporate tax rate: 24% · effective rate can differ', c: c.amber }, { t: 'Tax here: 18 ÷ 75 = 24%', c: c.amber }, { t: 'Profit attributable to owners of the company = shareholders’ portion', c: c.bull }], 28, 74, 710, [S.at(2), S.at(2, 4), S.at(4)], { size: 24, parent: p });
        }
      }),
      L.scene({
        label: 'PROFIT WATERFALL', cues: [
          ['Mari lihat keseluruhan perjalanan dalam satu carta.', "Let's see the whole journey in one chart."],
          ['Bermula dengan revenue RM500 juta. Tolak kos jualan 350, tinggal untung kasar 150.', 'Starting with revenue of RM500 million. Subtract cost of sales of 350, leaving gross profit of 150.'],
          ['Tolak perbelanjaan operasi 70, tinggal untung operasi 80. Tolak kos pembiayaan 5, tinggal untung sebelum cukai 75.', 'Subtract operating expenses of 70, leaving operating profit of 80. Subtract finance costs of 5, leaving profit before tax of 75.'],
          ['Tolak cukai 18, dan kita dapat untung bersih RM57 juta.', 'Subtract tax of 18, and we get net profit of RM57 million.'],
          ['Dengan kata lain, untuk setiap RM100 jualan, kira-kira RM11.40 menjadi untung bersih.', 'In other words, for every RM100 of sales, about RM11.40 becomes net profit.']],
        build(S, C, H) {
          H.head(S, 'FROM SALES TO PROFIT', 'Where every ringgit goes', S.at(0, -.3));
          H.waterfall(S, { x: 60, y: 170, w: 1800, h: 560, title: 'ABC BERHAD · RM MILLION · ILLUSTRATIVE', at: S.at(0, .2), max: 540, items: [
            { l: 'Revenue', v: 500, tot: 1, k: 1 }, { l: 'Cost of sales', v: -350, k: 1, d: 2 }, { l: 'Gross profit', v: 150, tot: 1, c: c.cyan, k: 1, d: 4 },
            { l: 'Operating expenses', v: -70, k: 2 }, { l: 'Operating profit', v: 80, tot: 1, c: c.amber, k: 2, d: 2 }, { l: 'Finance costs', v: -5, k: 2, d: 4 }, { l: 'PBT', v: 75, tot: 1, c: '#94a3b8', k: 2, d: 5.5 },
            { l: 'Tax', v: -18, k: 3 }, { l: 'Net profit', v: 57, tot: 1, c: c.bull, k: 3, d: 1.5 }] });
          H.tag(S, 'RM100 OF SALES → ≈RM11.40 NET PROFIT', 1300, 250, S.at(4), c.bull, { fs: 19 });
        }
      }),
      L.scene({
        label: 'REAL STATEMENT', cues: [
          ['Dalam laporan sebenar, penyata pendapatan biasanya memaparkan tempoh semasa bersebelahan tempoh perbandingan.', 'In an actual report, the income statement usually shows the current period next to a comparative period.'],
          ['Laporan suku tahunan di Bursa Malaysia biasanya membandingkan suku semasa dengan suku yang sama tahun sebelumnya, serta angka kumulatif tahun semasa.', 'Quarterly reports on Bursa Malaysia usually compare the current quarter with the same quarter of the previous year, as well as cumulative year-to-date figures.'],
          ['Contoh ini menunjukkan ABC Berhad bagi tahun kewangan semasa berbanding tahun sebelumnya. Revenue meningkat daripada 450 kepada 500 juta.', 'This example shows ABC Berhad for the current financial year versus the previous year. Revenue increased from 450 to 500 million.'],
          ['Untung bersih pula meningkat daripada 48 kepada 57 juta. Dalam video seterusnya, kita akan mengira margin dan kadar pertumbuhan daripada angka ini.', 'Net profit increased from 48 to 57 million. In the next video, we will calculate margins and growth rates from these figures.'],
          ['Angka dalam kurungan bermaksud nilai negatif, atau jumlah yang ditolak.', 'Figures in brackets mean negative values, or amounts being deducted.']],
        build(S, C, H) {
          H.head(S, 'SAMPLE STATEMENT FORMAT', 'Income statement · current vs last year', S.at(0, -.3));
          H.fs(S, { x: 60, y: 160, w: 1180, h: 610, title: 'ABC BERHAD · INCOME STATEMENT · RM MILLION · ILLUSTRATIVE', at: S.at(0, .2), cols: ['CURRENT FY', 'PREVIOUS FY'], fs: 24, rh: 52, rows: [
            { l: 'Revenue', v: '500', v2: '450', k: 2, hl: { k: 2, d: 1, until: 3 } }, { l: 'Cost of sales', v: '(350)', v2: '(324)', k: 2, d: .3 }, { l: 'Gross profit', v: '150', v2: '126', tot: 1, k: 2, d: .6 }, { l: 'Operating expenses', v: '(70)', v2: '(59)', k: 2, d: .9 },
            { l: 'Operating profit', v: '80', v2: '67', tot: 1, k: 2, d: 1.2 }, { l: 'Finance costs', v: '(5)', v2: '(4)', k: 2, d: 1.5 }, { l: 'Profit before tax', v: '75', v2: '63', tot: 1, k: 2, d: 1.8 }, { l: 'Tax', v: '(18)', v2: '(15)', k: 2, d: 2.1 },
            { l: 'Net profit', v: '57', v2: '48', tot: 1, c: c.bull, k: 2, d: 2.4, hl: { k: 3, until: 4 } }] });
          const p = H.panel(S, 1270, 160, 590, 610, 'HOW TO READ IT', S.at(1, -.3));
          S.bullets([{ t: 'Current quarter vs same quarter last year', c: c.elec }, { t: 'Cumulative year-to-date figures', c: c.elec }, { t: '( ) = deducted / negative value', c: c.amber }, { t: 'Source: financial results announcements on Bursa', c: c.bull }], 28, 74, 540, [S.at(1, .5), S.at(1, 3), S.at(4), S.at(4, 2)], { size: 23, parent: p });
        }
      }),
      L.mistakes({
        title: 'Avoid these mistakes',
        cues: [
          ['Beberapa kesilapan biasa semasa membaca penyata pendapatan.', 'Some common mistakes when reading the income statement.'],
          ['Satu, menyangka revenue yang besar bermakna untung yang besar. Selalu turun ke baris bawah.', 'One, assuming large revenue means large profit. Always go down to the bottom line.'],
          ['Dua, menyangka revenue sama dengan tunai yang diterima. Jualan kredit belum tentu sudah dibayar.', 'Two, assuming revenue equals cash received. Credit sales may not have been paid yet.'],
          ['Tiga, mencampur adukkan untung kasar, untung sebelum cukai dan untung bersih. Pastikan anda tahu baris mana yang dibincangkan.', 'Three, mixing up gross profit, profit before tax and net profit. Make sure you know which line is being discussed.'],
          ['Empat, terlepas pandang kepentingan tidak mengawal. Gunakan untung yang boleh diagihkan kepada pemilik syarikat.', 'Four, overlooking non-controlling interests. Use profit attributable to owners of the company.']],
        items: [{ t: 'Big revenue = big profit', f: 'Go down to the bottom line — check net profit.', k: 1 }, { t: 'Revenue = cash received', f: 'Credit sales may not have been paid yet.', k: 2 },
        { t: 'Mixing up gross profit, PBT & net profit', f: 'Identify the exact line before comparing.', k: 3 }, { t: 'Ignoring non-controlling interests', f: 'Use profit attributable to owners of the company.', k: 4 }]
      }),
      L.summary({
        title: 'Revenue to net profit — what to remember',
        cues: [
          ['Ringkasnya.', 'To summarise.'],
          ['Revenue ialah jualan sebelum kos. Tolak kos jualan untuk dapat untung kasar, dan tolak perbelanjaan operasi untuk dapat untung operasi.', 'Revenue is sales before costs. Subtract cost of sales to get gross profit, and subtract operating expenses to get operating profit.'],
          ['Tolak kos pembiayaan untuk dapat untung sebelum cukai, dan tolak cukai untuk dapat untung bersih.', 'Subtract finance costs to get profit before tax, and subtract tax to get net profit.'],
          ['Dalam video seterusnya, kita gunakan angka ini untuk mengukur margin dan pertumbuhan.', 'In the next video, we use these figures to measure margins and growth.']],
        points: [{ t: 'Revenue = sales before costs', k: 1 }, { t: 'Gross profit = revenue − cost of sales', k: 1, d: 2 }, { t: 'Operating profit = gross profit − operating expenses', k: 1, d: 4 }, { t: 'PBT = operating profit − finance costs', k: 2 }, { t: 'Net profit = PBT − tax', k: 2, d: 2 }, { t: 'Revenue ≠ profit ≠ cash', k: 2, d: 4 }],
        big: { t: 'Revenue is the start — <span style="color:#e8b44c">net profit</span> is the finish.', k: 3, y: 520 }
      }),
      L.refs({ items: [L.REF.mfrs, ['MFRS 134 Interim Financial Reporting · MFRS 15 Revenue from Contracts with Customers', 'masb.org.my'], L.REF.bursaMR, ['LHDN — Corporate income tax rates', 'hasil.gov.my'], L.REF.bursaAnn, L.REF.cfa] }),
      L.disclaimer({ next: 'Next: Video 04 — Margins & Profit Growth' })
    ]
  });
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
