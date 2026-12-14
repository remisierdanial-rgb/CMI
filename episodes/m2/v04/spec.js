/* CMI Equity Series · Module 2 — VIDEO 04: Margins & Profit Growth (Subtopic 3) */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('../_lib.js');
  const c = L.col;
  const EPISODE = L.EP({
    id: 'm2/v04', video: 'VIDEO 04', title: 'Margins & Growth',
    scenes: [
      L.scene({
        label: 'HOOK', cues: [
          ['Syarikat X mencatat revenue RM1 bilion setahun. Syarikat Y hanya RM200 juta.', 'Company X records revenue of RM1 billion a year. Company Y only RM200 million.'],
          ['Ramai akan menganggap Syarikat X lebih hebat.', 'Many people would assume Company X is the stronger company.'],
          ['Tetapi untung bersih X hanya RM10 juta, manakala Y mencatat RM30 juta. Siapa yang lebih menguntungkan?', 'But X earns a net profit of only RM10 million, while Y earns RM30 million. Which one is more profitable?']],
        build(S, C, H) {
          [['COMPANY X · ILLUSTRATIVE', 'RM1 billion', 'RM10 million', c.elec], ['COMPANY Y · ILLUSTRATIVE', 'RM200 million', 'RM30 million', c.violet]].forEach(([n, r, p, cc], i) => {
            const b = S.el(`<div class="ptitle">${n}</div><div style="font:500 22px Inter;color:#9aa8be;margin-top:34px">Revenue</div><div style="font:800 64px JBM;color:${cc}">${r}</div>`, { x: 200 + i * 800, y: 110, w: 720, h: 470, cls: 'panel', style: 'padding:32px' }, { at: S.at(0, .3 + i * 1.6) });
            S.el(`<div style="font:500 22px Inter;color:#9aa8be">Net profit</div><div style="font:800 64px JBM;color:#26a69a">${p}</div>`, { x: 32, y: 260, parent: b }, { at: S.at(2, i * 1.5) });
          });
          H.tag(S, 'BIGGER REVENUE ≠ MORE PROFITABLE', 740, 620, S.at(2, 3.5), c.amber, { fs: 20 });
        }
      }),
      L.title({
        kicker: 'VIDEO 04 · MODULE 2 · COMPANY ANALYSIS', title: 'Margins & Profit Growth', sub: 'Gross margin · Net margin · YoY growth · One-off gains',
        cues: [
          ['Selamat datang ke Video 04: Margin dan Pertumbuhan Untung.', 'Welcome to Video 04: Margins and Profit Growth.'],
          ['Kita akan mengira margin untung kasar dan margin untung bersih, serta pertumbuhan revenue dan untung bersih tahun ke tahun.', 'We will calculate gross profit margin and net profit margin, as well as year-on-year growth in revenue and net profit.'],
          ['Kemudian, kita belajar mengenal pasti prestasi yang bertambah baik atau merosot, dan cara mengendalikan keuntungan luar biasa.', 'Then, we learn to identify improving or deteriorating performance, and how to handle unusual earnings.']],
        obj: [{ t: 'Gross profit margin & net profit margin', k: 1 }, { t: 'Revenue & net profit growth (YoY)', k: 1, d: 3 }, { t: 'Improving vs deteriorating performance', k: 2 }, { t: 'One-off gains', k: 2, d: 2.5 }],
        art(S, C, H) { H.plot(S, { x: 1240, y: 380, w: 620, h: 340, bare: 1, pad: 20, at: S.at(0, .4), series: [{ candles: 26, vol: .035, seed: 21, pts: [[0, .18], [.25, .3], [.5, .44], [.75, .6], [1, .84]], k: 0, d: .6, dur: 2.6 }] }); }
      }),
      L.scene({
        label: 'GROSS PROFIT MARGIN', cues: [
          ['Margin menunjukkan berapa peratus daripada revenue yang tinggal sebagai untung, pada satu peringkat tertentu.', 'A margin shows what percentage of revenue is left as profit, at a particular level.'],
          ['Pertama, margin untung kasar, atau gross profit margin. Formulanya: untung kasar dibahagi revenue, darab 100 peratus.', 'First, gross profit margin. The formula: gross profit divided by revenue, times 100 percent.'],
          ['Bagi ABC Berhad: 150 dibahagi 500, bersamaan 30 peratus.', 'For ABC Berhad: 150 divided by 500, equals 30 percent.'],
          ['Maksudnya, daripada setiap RM1 jualan, 30 sen tinggal selepas kos menghasilkan produk.', 'This means that from every RM1 of sales, 30 sen remains after the cost of producing the goods.'],
          ['Margin kasar yang stabil atau meningkat boleh menunjukkan kuasa penetapan harga, atau kawalan kos pengeluaran yang baik.', 'A stable or rising gross margin can indicate pricing power, or good control of production costs.']],
        build(S, C, H) {
          H.head(S, 'MARGIN 1', 'Gross profit margin', S.at(0, -.3));
          H.formula(S, { x: 60, y: 170, w: 1800, t: 'Gross Profit Margin = Gross Profit ÷ Revenue × 100%', at: S.at(1) });
          H.calc(S, { x: 60, y: 320, w: 1000, h: 320, title: 'ABC BERHAD · CURRENT FY · RM MILLION', at: S.at(2, -.3), fs: 32, lh: 64, lines: [{ t: 'Gross profit ÷ Revenue', k: 2 }, { t: '150 ÷ 500 = 0.30', k: 2, d: 1.5 }, { t: '<span class="em">Gross margin = 30.0%</span>', k: 2, d: 3 }] });
          H.split(S, { x: 1090, y: 320, w: 770, h: 320, title: 'EVERY RM1 OF SALES', at: S.at(3, -.3), parts: [{ l: 'Cost of sales', s: '70 sen', v: .7, c: c.bear, k: 3 }, { l: 'Gross profit', s: '30 sen', v: .3, c: c.cyan, k: 3, d: .8 }] });
          H.tag(S, 'STABLE / RISING → PRICING POWER OR COST CONTROL', 60, 680, S.at(4), c.bull);
        }
      }),
      L.scene({
        label: 'NET PROFIT MARGIN', cues: [
          ['Kedua, margin untung bersih, atau net profit margin: untung bersih dibahagi revenue, darab 100 peratus.', 'Second, net profit margin: net profit divided by revenue, times 100 percent.'],
          ['Bagi ABC Berhad: 57 dibahagi 500, bersamaan 11.4 peratus.', 'For ABC Berhad: 57 divided by 500, equals 11.4 percent.'],
          ['Daripada setiap RM1 jualan, kira-kira 11 sen menjadi untung bersih untuk pemegang saham, selepas semua kos, faedah dan cukai.', 'From every RM1 of sales, about 11 sen becomes net profit for shareholders, after all costs, interest and tax.'],
          ['Margin bersih yang baik berbeza mengikut industri. Pasar raya biasanya bermargin nipis, manakala syarikat perisian boleh bermargin jauh lebih tinggi.', 'What counts as a good net margin differs by industry. Supermarkets usually have thin margins, while software companies can have much higher ones.']],
        build(S, C, H) {
          H.head(S, 'MARGIN 2', 'Net profit margin', S.at(0, -.3));
          H.formula(S, { x: 60, y: 170, w: 1800, t: 'Net Profit Margin = Net Profit ÷ Revenue × 100%', at: S.at(0) });
          H.calc(S, { x: 60, y: 320, w: 1000, h: 320, title: 'ABC BERHAD · CURRENT FY · RM MILLION', at: S.at(1, -.3), fs: 32, lh: 64, lines: [{ t: 'Net profit ÷ Revenue', k: 1 }, { t: '57 ÷ 500 = 0.114', k: 1, d: 1.5 }, { t: '<span class="em">Net margin = 11.4%</span>', k: 1, d: 3 }] });
          H.split(S, { x: 1090, y: 320, w: 770, h: 320, title: 'EVERY RM1 OF SALES', at: S.at(2, -.3), parts: [{ l: 'Costs, interest & tax', s: '≈88.6 sen', v: .886, c: c.bear, k: 2 }, { l: '', s: '', v: .114, c: c.bull, k: 2, d: .8 }] });
          S.el('<div style="font:600 21px Inter;color:#26a69a">Net profit ≈11.4 sen</div>', { x: 1500, y: 500 }, { at: S.at(2, 1.4) });
          H.tag(S, 'A “GOOD” MARGIN DIFFERS BY INDUSTRY', 60, 680, S.at(3), c.amber);
        }
      }),
      L.scene({
        label: 'YOY GROWTH', cues: [
          ['Sekarang, pertumbuhan. Formulanya: nilai semasa tolak nilai sebelumnya, dibahagi nilai sebelumnya, darab 100 peratus.', 'Now, growth. The formula: current value minus previous value, divided by the previous value, times 100 percent.'],
          ['Pertumbuhan revenue ABC Berhad: 500 tolak 450, dibahagi 450, bersamaan 11.1 peratus.', 'ABC Berhad revenue growth: 500 minus 450, divided by 450, equals 11.1 percent.'],
          ['Pertumbuhan untung bersih: 57 tolak 48, dibahagi 48, bersamaan 18.8 peratus.', 'Net profit growth: 57 minus 48, divided by 48, equals 18.8 percent.'],
          ['YoY bermaksud year-on-year: membandingkan tempoh yang sama tahun ini dengan tahun lepas.', 'Y o Y means year-on-year: comparing the same period this year with last year.'],
          ['Untuk keputusan suku tahunan, banding suku semasa dengan suku yang sama tahun lepas. Ini mengurangkan kesan musim, seperti jualan musim perayaan.', "For quarterly results, compare the current quarter with the same quarter last year. This reduces seasonal effects, such as festive season sales."]],
        build(S, C, H) {
          H.head(S, 'GROWTH', 'Year-on-year (YoY) growth', S.at(0, -.3));
          H.formula(S, { x: 60, y: 170, w: 1800, t: 'Growth = (Current − Previous) ÷ Previous × 100%', at: S.at(0) });
          H.calc(S, { x: 60, y: 320, w: 1100, h: 300, title: 'ABC BERHAD · RM MILLION', at: S.at(1, -.3), fs: 30, lh: 62, lines: [{ t: 'Revenue      (500 − 450) ÷ 450 = <span class="em">+11.1%</span>', k: 1 }, { t: 'Net profit    (57 − 48) ÷ 48  = <span class="em">+18.8%</span>', k: 2 }, { t: 'Profit grew faster than revenue', k: 2, d: 3, c: '#26a69a', fs: 24 }] });
          const p = H.panel(S, 1190, 320, 670, 300, 'YOY · QUARTERLY', S.at(3, -.3));
          S.flow([{ id: 'a', x: 1220, y: 400, w: 280, h: 100, t: 'Q3 2025', s: 'Jul – Sep', c: c.dim, at: S.at(4) }, { id: 'b', x: 1550, y: 400, w: 280, h: 100, t: 'Q3 2026', s: 'Jul – Sep', c: c.elec, at: S.at(4, .4) }], [{ f: 'a', to: 'b', at: S.at(4, .8), c: c.amber }]);
          S.el('<div class="small" style="font-size:20px">Same quarter → seasonal effects reduced</div>', { x: 30, y: 210, parent: p }, { at: S.at(4, 1.5) });
        }
      }),
      L.scene({
        label: 'VISUAL COMPARISON', cues: [
          ['Mari bandingkan kedua-dua tahun secara visual.', "Let's compare both years visually."],
          ['Margin kasar meningkat daripada 28 kepada 30 peratus. Margin bersih meningkat daripada 10.7 kepada 11.4 peratus.', 'Gross margin increased from 28 to 30 percent. Net margin increased from 10.7 to 11.4 percent.'],
          ['Apabila untung tumbuh lebih laju daripada revenue, margin meluas. Ini menunjukkan syarikat menjana lebih banyak untung bagi setiap ringgit jualan.', 'When profit grows faster than revenue, margins expand. This shows the company is generating more profit from every ringgit of sales.'],
          ['Namun, satu tahun sahaja tidak mencukupi. Lihat trend sekurang-kurangnya beberapa tahun atau beberapa suku.', 'However, one year alone is not enough. Look at the trend over at least several years or several quarters.']],
        build(S, C, H) {
          H.head(S, 'ABC BERHAD · PREVIOUS FY VS CURRENT FY', 'Margins widen when profit grows faster', S.at(0, -.3));
          H.bars(S, { x: 60, y: 170, w: 880, h: 520, title: 'GROSS MARGIN %', at: S.at(0, .2), max: 36, bw: 160, gap: 90, items: [{ l: 'Previous FY', v: 28, txt: '28.0%', c: c.dim, k: 1 }, { l: 'Current FY', v: 30, txt: '30.0%', c: c.cyan, k: 1, d: .8 }] });
          H.bars(S, { x: 980, y: 170, w: 880, h: 520, title: 'NET MARGIN %', at: S.at(0, .4), max: 14, bw: 160, gap: 90, items: [{ l: 'Previous FY', v: 10.67, txt: '10.7%', c: c.dim, k: 1, d: 2.5 }, { l: 'Current FY', v: 11.4, txt: '11.4%', c: c.bull, k: 1, d: 3.3 }] });
          H.tag(S, 'ONE YEAR IS NOT ENOUGH — LOOK AT THE TREND', 60, 720, S.at(3), c.amber);
        }
      }),
      L.table({
        label: 'IMPROVING OR WORSENING', kicker: 'READING THE DIRECTION OF PERFORMANCE', title: 'Improving or deteriorating?', colw: ['22%', '22%', '56%'], fs: 23,
        cues: [
          ['Bagaimana mengenal pasti prestasi yang bertambah baik atau merosot? Lihat revenue dan margin bersama-sama.', 'How do we identify improving or deteriorating performance? Look at revenue and margins together.'],
          ['Revenue naik dan margin naik: biasanya petanda prestasi bertambah baik.', 'Revenue up and margins up: usually a sign of improving performance.'],
          ['Revenue naik tetapi margin turun: syarikat berkembang, tetapi kos meningkat lebih cepat, atau harga jualan ditekan. Selidik sebabnya.', 'Revenue up but margins down: the company is growing, but costs are rising faster, or selling prices are under pressure. Investigate why.'],
          ['Revenue turun tetapi margin naik: mungkin syarikat lebih selektif atau mengawal kos dengan baik — tetapi semak sama ada ia boleh berterusan.', 'Revenue down but margins up: the company may be more selective or controlling costs well — but check whether it can last.'],
          ['Revenue turun dan margin turun: petanda amaran. Fahami punca sebelum membuat sebarang keputusan.', 'Revenue down and margins down: a warning sign. Understand the cause before making any decision.']],
        cols: ['Revenue', 'Margin', 'First interpretation'], colColor: [null, null, '#d6deea'],
        rows: [['<span style="color:#26a69a">▲ Up</span>', '<span style="color:#26a69a">▲ Up</span>', 'Performance usually improving'], ['<span style="color:#26a69a">▲ Up</span>', '<span style="color:#ef5350">▼ Down</span>', 'Growing, but costs up / prices squeezed — investigate'], ['<span style="color:#ef5350">▼ Down</span>', '<span style="color:#26a69a">▲ Up</span>', 'More selective / cost control — check sustainability'], ['<span style="color:#ef5350">▼ Down</span>', '<span style="color:#ef5350">▼ Down</span>', 'Warning sign — understand the cause']],
        rowK: [1, 2, 3, 4], note: { t: 'First interpretation only — always read management’s performance review.', k: 4, d: 2, y: 560 }
      }),
      L.scene({
        label: 'HIGH REVENUE ≠ PROFIT', cues: [
          ['Kembali kepada soalan awal tadi: Syarikat X dan Syarikat Y.', "Back to the opening question: Company X and Company Y."],
          ['Margin bersih Syarikat X: 10 dibahagi 1,000, iaitu hanya 1 peratus. Syarikat Y: 30 dibahagi 200, iaitu 15 peratus.', "Company X's net margin: 10 divided by 1,000, which is only 1 percent. Company Y: 30 divided by 200, which is 15 percent."],
          ['Syarikat Y menjana lebih banyak untung bersih, walaupun revenuenya hanya satu perlima daripada X.', 'Company Y generates more net profit, even though its revenue is only one fifth of X.'],
          ['Tetapi ingat, jika X dan Y berada dalam industri berbeza, margin mereka memang dijangka berbeza. Perbandingan paling bermakna ialah dalam industri yang sama.', 'But remember, if X and Y are in different industries, their margins are expected to differ. The most meaningful comparison is within the same industry.']],
        build(S, C, H) {
          H.head(S, 'HIGH REVENUE ≠ HIGH PROFIT', 'Size is not a measure of profitability', S.at(0, -.3));
          H.bars(S, { x: 60, y: 170, w: 880, h: 520, title: 'NET PROFIT · RM MILLION · ILLUSTRATIVE', at: S.at(0, .2), max: 36, bw: 160, gap: 90, items: [{ l: 'Company X', v: 10, txt: '10', c: c.elec, k: 0, d: .8 }, { l: 'Company Y', v: 30, txt: '30', c: c.violet, k: 0, d: 1.4 }] });
          H.bars(S, { x: 980, y: 170, w: 880, h: 520, title: 'NET MARGIN %', at: S.at(1, -.3), max: 18, bw: 160, gap: 90, items: [{ l: 'X · 10 ÷ 1,000', v: 1, txt: '1.0%', c: c.elec, k: 1, d: .5 }, { l: 'Y · 30 ÷ 200', v: 15, txt: '15.0%', c: c.violet, k: 1, d: 3 }] });
          H.tag(S, 'COMPARE WITHIN THE SAME INDUSTRY', 60, 720, S.at(3), c.amber);
        }
      }),
      L.scene({
        label: 'ONE-OFF GAINS', cues: [
          ['Satu lagi perangkap penting: keuntungan luar biasa, atau one-off gains.', 'One more important trap: unusual or one-off gains.'],
          ['Contoh ilustrasi: Syarikat DEF mencatat untung bersih RM40 juta tahun lepas, dan RM75 juta tahun ini. Pertumbuhan 87.5 peratus!', 'An illustrative example: Company DEF recorded net profit of RM40 million last year, and RM75 million this year. Growth of 87.5 percent!'],
          ['Tetapi RM30 juta daripadanya ialah keuntungan sekali sahaja daripada penjualan sebidang tanah. Untuk mudah, kita abaikan kesan cukai.', 'But RM30 million of that is a one-off gain from selling a piece of land. For simplicity, we ignore any tax effect.'],
          ['Tanpa keuntungan itu, untung teras ialah RM45 juta. Pertumbuhan sebenar operasi hanya 12.5 peratus.', 'Without that gain, core profit is RM45 million. The real growth from operations is only 12.5 percent.'],
          ['Kerugian sekali sahaja juga boleh berlaku, seperti rosot nilai aset atau kerugian pertukaran asing. Semak nota dan bahagian ulasan prestasi dalam laporan suku tahunan.', 'One-off losses can happen too, such as asset impairments or foreign exchange losses. Check the notes and the performance review section in the quarterly report.']],
        build(S, C, H) {
          H.head(S, 'ONE-OFF GAINS', 'Separate out unusual gains', S.at(0, -.3));
          H.fs(S, { x: 60, y: 170, w: 960, h: 470, title: 'COMPANY DEF · RM MILLION · ILLUSTRATIVE', at: S.at(1, -.3), cols: ['CURRENT FY', 'PREVIOUS FY'], cw: 170, rows: [
            { l: 'Reported net profit', v: '75', v2: '40', k: 1, tot: 1 }, { l: 'Reported growth', v: '+87.5%', v2: '', k: 1, d: 2, c: c.amber }, { l: '(−) Gain on land sale · one-off', v: '(30)', v2: '—', k: 2, c: c.bear }, { l: 'Core profit', v: '45', v2: '40', tot: 1, k: 3, c: c.bull }, { l: 'Core growth', v: '+12.5%', v2: '', k: 3, d: 1.5, c: c.bull, hl: { k: 3, d: 2 } }] });
          const p = H.panel(S, 1050, 170, 810, 470, 'EXAMPLES OF UNUSUAL ITEMS', S.at(4, -.3));
          S.bullets([{ t: 'Gain / loss on asset disposal', c: c.amber }, { t: 'Impairment', c: c.amber }, { t: 'Foreign exchange gain / loss', c: c.amber }, { t: 'Check: notes & performance review', c: c.bull }], 28, 74, 750, [S.at(4, .3), S.at(4, 1.6), S.at(4, 3), S.at(4, 5)], { size: 25, parent: p });
        }
      }),
      L.mistakes({
        title: 'Avoid these mistakes',
        cues: [
          ['Beberapa kesilapan biasa tentang margin dan pertumbuhan.', 'Some common mistakes about margins and growth.'],
          ['Satu, menilai syarikat hanya berdasarkan saiz revenue. Semak margin dan untung bersih.', 'One, judging a company only by the size of its revenue. Check its margins and net profit.'],
          ['Dua, membandingkan suku semasa dengan suku sebelumnya untuk perniagaan bermusim. Gunakan perbandingan tahun ke tahun.', 'Two, comparing the current quarter with the previous quarter for a seasonal business. Use year-on-year comparisons.'],
          ['Tiga, teruja dengan lonjakan untung tanpa menyemak item sekali sahaja.', 'Three, getting excited about a profit jump without checking for one-off items.'],
          ['Empat, membuat kesimpulan daripada satu suku sahaja. Lihat trend beberapa tempoh.', 'Four, drawing conclusions from a single quarter. Look at the trend over several periods.']],
        items: [{ t: 'Judging a company by revenue size alone', f: 'Check margins & net profit.', k: 1 }, { t: 'Comparing QoQ for seasonal businesses', f: 'Use YoY comparisons.', k: 2 },
        { t: 'Getting excited by a profit jump', f: 'Separate one-off items — work out core profit.', k: 3 }, { t: 'Drawing conclusions from one quarter', f: 'Look at the trend over several periods.', k: 4 }]
      }),
      L.summary({
        title: 'Margins & growth — what to remember',
        cues: [
          ['Ringkasnya.', 'To summarise.'],
          ['Margin kasar dan margin bersih mengukur berapa banyak untung yang tinggal daripada setiap ringgit jualan.', 'Gross margin and net margin measure how much profit is left from every ringgit of sales.'],
          ['Pertumbuhan YoY membandingkan tempoh yang sama. Untung yang tumbuh lebih laju daripada revenue meluaskan margin.', 'Y o Y growth compares the same periods. Profit growing faster than revenue widens margins.'],
          ['Asingkan item sekali sahaja, dan lihat trend. Dalam video seterusnya, kita lihat aliran tunai dan hutang.', "Separate out one-off items, and look at the trend. In the next video, we look at cash flow and debt."]],
        points: [{ t: 'GPM = gross profit ÷ revenue', k: 1 }, { t: 'NPM = net profit ÷ revenue', k: 1, d: 2 }, { t: 'Growth = (current − previous) ÷ previous', k: 2 }, { t: 'YoY reduces seasonal effects', k: 2, d: 2.5 }, { t: 'High revenue ≠ high profit', k: 3 }, { t: 'Separate one-offs · look at the trend', k: 3, d: 2 }],
        big: { t: 'Not just <span style="color:#e8b44c">how much you sell</span> — but how much is left.', k: 3, d: 3.5, y: 520 }
      }),
      L.refs({ items: [L.REF.mfrs, ['MFRS 134 Interim Financial Reporting', 'masb.org.my'], ['Bursa Malaysia — Main Market Listing Requirements, Appendix 9B (quarterly report contents)', 'bursamalaysia.com'], L.REF.bursaAnn, L.REF.cfa] }),
      L.disclaimer({ next: 'Next: Video 05 — Cash Flow & Debt' })
    ]
  });
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
