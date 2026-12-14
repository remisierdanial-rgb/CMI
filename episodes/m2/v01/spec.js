/* CMI Equity Series · Module 2 — VIDEO 01: Introduction to Company Analysis (Subtopic 1). On-screen text: English · narration: English · subtitles: Bahasa Melayu */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('../_lib.js');
  const c = L.col;
  const EPISODE = L.EP({
    id: 'm2/v01', video: 'VIDEO 01', title: 'Company Analysis',
    scenes: [
      L.scene({
        label: 'HOOK', cues: [
          ['Bayangkan dua saham di Bursa Malaysia, kedua-duanya berharga RM2.00 sesaham.', 'Imagine two stocks on Bursa Malaysia, both priced at RM2.00 per share.'],
          ['Dari harga sahaja, kedua-duanya kelihatan sama.', 'From the price alone, they look exactly the same.'],
          ['Tetapi di sebalik harga itu, satu syarikat untung dan berkembang. Satu lagi rugi, dengan hutang yang semakin tinggi.', 'But behind that price, one company is profitable and growing. The other is losing money, with debt that keeps rising.'],
          ['Bagaimana kita tahu yang mana satu? Jawapannya ialah company analysis.', 'How do we tell which is which? The answer is company analysis.']],
        build(S, C, H) {
          [['STOCK A', c.bull, ['Net profit rising', 'Positive operating cash flow', 'Low debt']], ['STOCK B', c.bear, ['Losses two years in a row', 'Negative operating cash flow', 'Debt keeps rising']]].forEach(([n, cc, it], i) => {
            const x = 220 + i * 780, p = S.el(`<div class="ptitle">${n} · ILLUSTRATIVE</div><div style="font:800 96px JBM;color:#f1f5fb;margin-top:30px">RM2.00</div><div style="font:400 20px JBM;color:#5f6e86;margin-top:6px">PRICE PER SHARE</div>`, { x, y: 90, w: 700, h: 560, cls: 'panel', style: 'padding:30px 36px' }, { at: S.at(0, .2 + i * .3) });
            const q = S.el(`<div style="font:800 120px Inter;color:#e8b44c;opacity:.35">?</div>`, { x: 560, y: 20, parent: p }, { at: S.at(1), until: S.at(2) });
            S.bullets(it.map(t => ({ t, c: cc })), 36, 330, 630, [S.at(2, .3 + i * 1.2), S.at(2, .7 + i * 1.2), S.at(2, 1.1 + i * 1.2)], { size: 26, parent: p });
            S.anim(t => { const k = CMI.ease((t - S.at(2, i * 1.2)) / .5); p.style.borderColor = k > 0 ? cc + Math.round(40 + 80 * k).toString(16) : ''; });
          });
          H.tag(S, 'SAME PRICE ≠ SAME BUSINESS', 770, 690, S.at(3), c.amber, { fs: 20 });
        }
      }),
      L.title({
        kicker: 'VIDEO 01 · MODULE 2 · COMPANY ANALYSIS', title: 'Introduction to Company Analysis', sub: 'Price vs value · Quantitative & qualitative · 3 financial statements · FA vs TA',
        cues: [
          ['Selamat datang ke Modul 2: Company Analysis, atau analisis fundamental.', 'Welcome to Module 2: Company Analysis, also known as fundamental analysis.'],
          ['Dalam video ini, pertama, kita fahami apa itu company analysis dan mengapa ia penting.', 'In this video, first, we look at what company analysis is and why it matters.'],
          ['Kedua, perbezaan antara harga saham dan nilai perniagaan.', 'Second, the difference between a share price and the value of a business.'],
          ['Ketiga, tiga penyata kewangan utama. Akhir sekali, bagaimana ia melengkapi analisis teknikal.', 'Third, the three main financial statements. And finally, how it complements technical analysis.']],
        obj: [{ t: 'What company analysis is & why it matters', k: 1 }, { t: 'Share price vs business value', k: 2 }, { t: 'Quantitative & qualitative analysis', k: 3 }, { t: 'Three financial statements · FA vs TA', k: 3, d: 2 }],
        art(S, C, H) { H.plot(S, { x: 1240, y: 380, w: 620, h: 340, bare: 1, pad: 20, at: S.at(0, .4), series: [{ candles: 26, vol: .035, seed: 11, pts: [[0, .12], [.2, .36], [.32, .26], [.55, .55], [.66, .45], [1, .86]], k: 0, d: .6, dur: 2.6 }] }); }
      }),
      L.bullets({
        label: 'WHAT IT IS', kicker: 'WHAT IS COMPANY ANALYSIS', title: 'Evaluating the business behind the share',
        cues: [
          ['Company analysis ialah proses menilai sebuah syarikat sebagai sebuah perniagaan.', 'Company analysis is the process of evaluating a company as a business.'],
          ['Kita bertanya: Bagaimana syarikat ini menjana pendapatan? Adakah ia untung? Adakah kewangannya kukuh?', 'We ask: How does this company make money? Is it profitable? Is its financial position strong?'],
          ['Kita juga bertanya: Siapa yang mengurusnya, dan bagaimana prospek industrinya?', 'We also ask: Who runs it, and what are the prospects of its industry?'],
          ['Ingat, apabila anda membeli saham, anda sebenarnya membeli sebahagian kecil pemilikan dalam perniagaan itu.', 'Remember, when you buy a share, you are buying a small piece of ownership in that business.'],
          ['Sebab itu, memahami perniagaan datang dahulu, sebelum memikirkan harga.', 'That is why understanding the business comes first, before thinking about the price.']],
        items: [{ t: 'How does the company make money?', c: c.elec, k: 1 }, { t: 'Is it profitable?', c: c.elec, k: 1, d: 1.6 }, { t: 'Is its financial position strong?', c: c.elec, k: 1, d: 3 }, { t: 'Who runs it?', c: c.amber, k: 2 }, { t: 'What are its industry prospects?', c: c.amber, k: 2, d: 1.6 }],
        side(S, C, H) {
          const p = H.panel(S, 1160, 170, 700, 560, 'SHARE = OWNERSHIP · ILLUSTRATIVE', S.at(3, -.3));
          let g = ''; for (let i = 0; i < 100; i++) g += `<div style="width:34px;height:34px;border-radius:4px;background:${i === 0 ? '#e8b44c' : 'rgba(91,141,239,.18)'};border:1px solid rgba(91,141,239,.3)"></div>`;
          S.el(`<div style="display:grid;grid-template-columns:repeat(10,34px);gap:6px">${g}</div>`, { x: 163, y: 76, parent: p }, { at: S.at(3), dy: 0 });
          S.el('<div style="font:500 20px Inter;color:#d6deea;text-align:center;width:640px">Each share represents a small piece<br>of ownership in the company</div>', { x: 30, y: 466, parent: p }, { at: S.at(3, 1) });
        }
      }),
      L.cards({
        label: 'WHY', kicker: 'WHY ANALYSE', title: 'Before you buy, understand what you are buying', h: 300,
        cues: [
          ['Mengapa pelabur menganalisis syarikat sebelum membeli sahamnya?', 'Why do investors analyse a company before buying its shares?'],
          ['Pertama, untuk memahami apa yang dibeli. Tanpa kajian, keputusan hanya berdasarkan khabar angin atau pergerakan harga.', 'First, to understand what they are buying. Without research, a decision rests only on rumours or price movements.'],
          ['Kedua, untuk mengenal pasti risiko lebih awal — contohnya hutang tinggi, untung yang merosot atau aliran tunai yang lemah.', 'Second, to identify risks early — for example, high debt, falling profits or weak cash flow.'],
          ['Ketiga, untuk menilai sama ada harga yang dibayar munasabah berbanding prestasi perniagaan.', 'Third, to judge whether the price being paid is reasonable compared with the business performance.'],
          ['Analisis tidak menjamin keuntungan. Tetapi ia membantu kita membuat keputusan yang lebih berasas.', 'Analysis does not guarantee profits. But it helps us make better-informed decisions.']],
        cards: [{ t: 'Understand what you buy', b: 'Decisions based on business facts — not rumours or price movements alone.', k: 1, c: c.elec },
        { t: 'Spot risks early', b: 'High debt, falling profit, weak cash flow — all visible in the financial reports.', k: 2, c: c.bear },
        { t: 'Judge the price', b: 'Is the price paid reasonable relative to the company’s earnings and prospects?', k: 3, c: c.amber }],
        note: { t: 'Analysis does not guarantee profit — it supports better-informed decisions.', k: 4, y: 520 }
      }),
      L.compare({
        label: 'PRICE VS VALUE', kicker: 'KEY CONCEPT', title: 'Share price ≠ business value', h: 400,
        cues: [
          ['Sekarang, satu konsep yang sangat penting: harga saham tidak sama dengan nilai perniagaan.', 'Now, a very important concept: the share price is not the same as the value of the business.'],
          ['Harga ditentukan oleh pembeli dan penjual di pasaran, dan boleh berubah setiap saat.', 'Price is set by buyers and sellers in the market, and it can change every second.'],
          ['Ia dipengaruhi berita, sentimen dan emosi pelabur.', 'It is influenced by news, sentiment and investor emotions.'],
          ['Nilai pula bergantung pada keupayaan perniagaan menjana keuntungan dan aliran tunai dalam jangka panjang.', 'Value, on the other hand, depends on the ability of the business to generate profit and cash flow over the long term.'],
          ['Nilai berubah lebih perlahan, dan ia hanya boleh dianggar — bukan satu angka yang tepat.', 'Value changes more slowly, and it can only be estimated — it is not one exact number.'],
          ['Seperti kata Warren Buffett, memetik Benjamin Graham: harga ialah apa yang anda bayar, nilai ialah apa yang anda dapat.', 'As Warren Buffett wrote, quoting Benjamin Graham: price is what you pay, value is what you get.']],
        cols: [{ h: 'SHARE PRICE', c: c.elec, k: 1, items: [{ t: 'Set by buyers & sellers', k: 1, d: .5 }, { t: 'Changes every second during trading', k: 1, d: 1.5 }, { t: 'Driven by news, sentiment & emotion', k: 2 }] },
        { h: 'BUSINESS VALUE', c: c.amber, k: 3, items: [{ t: 'Depends on profit & cash flow', k: 3, d: .5 }, { t: 'Changes more slowly', k: 4 }, { t: 'Estimated — not one exact number', k: 4, d: 1.5 }] }],
        note: { t: '“Price is what you pay; value is what you get.” — Warren Buffett, quoting Benjamin Graham (Berkshire Hathaway, 2008 Letter to Shareholders)', k: 5, y: 610 }
      }),
      L.scene({
        label: 'PRICE VS VALUE · CHART', cues: [
          ['Lihat ilustrasi ini. Candlestick menunjukkan harga saham. Garisan putus-putus ialah anggaran nilai perniagaan.', 'Look at this illustration. The candlesticks show the share price. The dashed line is the estimated value of the business.'],
          ['Setiap candle mewakili satu hari dagangan: harga buka, tertinggi, terendah dan tutup. Hijau bermaksud harga tutup lebih tinggi daripada harga buka; merah bermaksud lebih rendah.', "Each candle represents one trading day: the open, high, low and close. Green means the price closed higher than it opened; red means it closed lower."],
          ['Dalam jangka pendek, harga boleh bergerak jauh di atas atau di bawah anggaran nilai.', 'In the short term, price can move far above or below the estimated value.'],
          ['Company analysis membantu kita menilai sama ada harga semasa kelihatan mahal, munasabah atau murah — berbanding prestasi perniagaan.', 'Company analysis helps us judge whether the current price looks expensive, reasonable or cheap — relative to business performance.'],
          ['Tetapi ingat, anggaran nilai juga boleh salah. Sebab itu kita perlu sentiasa menyemak semula andaian.', 'But remember, estimates of value can also be wrong. That is why we must keep revisiting our assumptions.']],
        build(S, C, H) {
          H.head(S, 'PRICE VS VALUE', 'Price swings around estimated value', S.at(0, -.3));
          const val = [[0, .3], [1, .6]], px = [[0, .32], [.08, .45], [.15, .62], [.22, .58], [.3, .3], [.38, .2], [.45, .34], [.52, .52], [.6, .78], [.67, .84], [.74, .6], [.82, .42], [.9, .5], [1, .64]];
          H.plot(S, { x: 60, y: 170, w: 1800, h: 540, title: 'STOCK A · DAILY CANDLES · ILLUSTRATIVE · NOT REAL DATA', at: S.at(0, -.2), series: [{ candles: 60, vol: .022, seed: 5, pts: px, k: 0, d: 1.2, dur: 3.4 }, { pts: val, c: c.amber, dash: 1, sw: 3.5, k: 0, d: .3, dur: 1.4 }],
            tags: [{ x: .01, y: .22, t: 'ESTIMATED VALUE (DASHED)', c: c.amber, a: 'start', fs: 17, k: 0, d: 1.4 }, { x: .67, y: .93, t: 'Price > value · looks expensive', c: c.bear, k: 2, d: .6 }, { x: .38, y: .13, dy: 34, t: 'Price < value · looks cheap', c: c.bull, k: 2, d: 2 }] });
          H.tag(S, 'VALUE IS ONLY AN ESTIMATE — IT CAN BE WRONG', 60, 740, S.at(4), c.amber);
          const lg = S.el('<div class="ptitle" style="margin-bottom:12px">HOW TO READ A CANDLE</div><svg width="300" height="150"><line x1="60" x2="60" y1="8" y2="142" stroke="#26a69a" stroke-width="2"/><rect x="44" y="40" width="32" height="70" fill="#26a69a" rx="2"/><line x1="200" x2="200" y1="8" y2="142" stroke="#ef5350" stroke-width="2"/><rect x="184" y="40" width="32" height="70" fill="#ef5350" rx="2"/><g font-family="JBM" font-size="14" fill="#9aa8be"><text x="84" y="14">High</text><text x="84" y="46">Close</text><text x="84" y="112">Open</text><text x="84" y="146">Low</text><text x="224" y="46">Open</text><text x="224" y="112">Close</text></g></svg>', { x: 1500, y: 196, w: 330, h: 230, cls: 'panel', style: 'padding:18px 20px;background:rgba(6,14,28,.92)' }, { at: S.at(1), until: S.at(2, -.2) });
        }
      }),
      L.compare({
        label: 'QUANTITATIVE & QUALITATIVE', kicker: 'TWO PARTS OF ANALYSIS', title: 'Quantitative & qualitative', h: 430,
        cues: [
          ['Company analysis mempunyai dua bahagian: kuantitatif dan kualitatif.', 'Company analysis has two parts: quantitative and qualitative.'],
          ['Analisis kuantitatif melihat angka — revenue, untung bersih, aliran tunai, hutang dan nisbah kewangan.', 'Quantitative analysis looks at numbers — revenue, net profit, cash flow, debt and financial ratios.'],
          ['Angka ini datang daripada laporan kewangan yang diumumkan oleh syarikat.', 'These numbers come from the financial reports announced by the company.'],
          ['Analisis kualitatif pula melihat perkara yang sukar diukur dengan angka.', 'Qualitative analysis looks at things that are hard to measure with numbers.'],
          ['Contohnya, model perniagaan, kelebihan daya saing, kualiti pengurusan dan prospek industri.', 'For example, the business model, competitive advantage, quality of management and industry prospects.'],
          ['Kedua-duanya penting. Angka yang cantik tidak bermakna jika pengurusan tidak boleh dipercayai.', 'Both matter. Good-looking numbers mean little if management cannot be trusted.']],
        cols: [{ h: 'QUANTITATIVE · NUMBERS', c: c.elec, k: 1, items: [{ t: 'Revenue & net profit', k: 1, d: .4 }, { t: 'Cash flow & debt', k: 1, d: 1.6 }, { t: 'Ratios: ROE, P/E, dividend yield', k: 1, d: 3 }, { t: 'Source: financial reports', k: 2 }] },
        { h: 'QUALITATIVE · NON-NUMBERS', c: c.violet, k: 3, items: [{ t: 'Business model', k: 4 }, { t: 'Competitive advantage', k: 4, d: 1 }, { t: 'Management quality & integrity', k: 4, d: 2 }, { t: 'Industry prospects & risks', k: 4, d: 3 }] }],
        note: { t: 'Good-looking numbers mean little if management cannot be trusted.', k: 5 }
      }),
      L.cards({
        label: 'THREE STATEMENTS', kicker: 'THREE FINANCIAL STATEMENTS', title: 'The main source of quantitative data', h: 330,
        cues: [
          ['Data kuantitatif datang terutamanya daripada tiga penyata kewangan.', 'Quantitative data comes mainly from three financial statements.'],
          ['Pertama, penyata pendapatan, atau income statement. Ia menjawab soalan: adakah syarikat untung dalam satu tempoh?', 'First, the income statement. It answers the question: was the company profitable over a period?'],
          ['Kedua, kunci kira-kira, atau balance sheet. Ia menunjukkan apa yang syarikat miliki dan apa yang ia hutang, pada satu tarikh tertentu.', 'Second, the balance sheet. It shows what the company owns and what it owes, on a specific date.'],
          ['Ketiga, penyata aliran tunai, atau cash flow statement. Ia menunjukkan dari mana tunai masuk, dan ke mana tunai keluar.', 'Third, the cash flow statement. It shows where cash came in from, and where cash went out.'],
          ['Syarikat tersenarai di Bursa Malaysia menerbitkan laporan kewangan suku tahunan, serta laporan tahunan yang diaudit.', 'Companies listed on Bursa Malaysia publish quarterly financial reports, as well as audited annual reports.']],
        cards: [{ n: '01', tag: 'OVER A PERIOD', t: 'Income Statement', b: 'Was the company profitable?<br>Revenue → costs → net profit.', k: 1, c: c.elec },
        { n: '02', tag: 'AT ONE DATE', t: 'Balance Sheet', b: 'What does it own & what does it owe?<br>Assets = Liabilities + Equity.', k: 2, c: c.amber },
        { n: '03', tag: 'OVER A PERIOD', t: 'Cash Flow Statement', b: 'Where did cash come from & where did it go?<br>Operating · investing · financing.', k: 3, c: c.bull }],
        note: { t: 'Listed companies publish quarterly reports & audited annual reports.', k: 4, y: 540 }
      }),
      L.scene({
        label: 'EXAMPLE · ABC BERHAD', cues: [
          ['Mari lihat contoh ilustrasi: ABC Berhad, sebuah syarikat rekaan. Semua angka dalam juta ringgit.', "Let's look at an illustrative example: ABC Berhad, a fictional company. All figures are in millions of ringgit."],
          ['Penyata pendapatan menunjukkan revenue RM500 juta, dan untung bersih RM57 juta bagi tahun kewangan tersebut.', 'The income statement shows revenue of RM500 million, and net profit of RM57 million for the financial year.'],
          ['Kunci kira-kira menunjukkan jumlah aset RM703 juta, liabiliti RM220 juta, dan ekuiti pemegang saham RM483 juta.', "The balance sheet shows total assets of RM703 million, liabilities of RM220 million, and shareholders' equity of RM483 million."],
          ['Perhatikan: aset sentiasa sama dengan liabiliti tambah ekuiti. 220 tambah 483 bersamaan 703.', 'Notice: assets always equal liabilities plus equity. 220 plus 483 equals 703.'],
          ['Penyata aliran tunai menunjukkan tunai bersih daripada operasi RM70 juta — lebih tinggi daripada untung bersih. Secara umum, itu petanda positif.', 'The cash flow statement shows net cash from operations of RM70 million — higher than net profit. In general, that is a positive sign.'],
          ['Kita akan pelajari setiap penyata ini dengan lebih mendalam dalam video seterusnya.', 'We will study each of these statements in more depth in the coming videos.']],
        build(S, C, H) {
          H.head(S, 'ILLUSTRATIVE EXAMPLE · ABC BERHAD (FICTIONAL)', 'Three statements, one company · RM million', S.at(0, -.3));
          H.fs(S, { x: 60, y: 170, w: 580, h: 400, title: 'INCOME STATEMENT · FY', at: S.at(0, .4), rows: [{ l: 'Revenue', v: '500', k: 1 }, { l: 'Costs & expenses', v: '(425)', k: 1, d: .8 }, { l: 'Tax', v: '(18)', k: 1, d: 1.4 }, { l: 'Net profit', v: '57', tot: 1, c: c.bull, k: 1, d: 2.2 }] });
          H.fs(S, { x: 670, y: 170, w: 580, h: 400, title: 'BALANCE SHEET · END OF FY', at: S.at(0, .7), rows: [{ l: 'Total assets', v: '703', k: 2, tot: 1, hl: { k: 3, until: 4 } }, { l: 'Total liabilities', v: '220', k: 2, d: 1 }, { l: 'Shareholders’ equity', v: '483', k: 2, d: 2 }, { l: 'Liabilities + equity', v: '703', tot: 1, c: c.amber, k: 3, d: .5 }] });
          H.fs(S, { x: 1280, y: 170, w: 580, h: 400, title: 'CASH FLOW · FY', at: S.at(0, 1), rows: [{ l: 'Operating', v: '70', c: c.bull, k: 4 }, { l: 'Investing', v: '(30)', k: 4, d: 1 }, { l: 'Financing', v: '(34)', k: 4, d: 1.6 }, { l: 'Net change in cash', v: '6', tot: 1, k: 4, d: 2.4 }] });
          H.tag(S, 'OPERATING CASH 70 &gt; NET PROFIT 57', 1280, 600, S.at(4, 2), c.bull);
          H.tag(S, 'FICTIONAL COMPANY · ILLUSTRATIVE FIGURES', 60, 600, S.at(0, 1), '#7d8ba3');
        }
      }),
      L.compare({
        label: 'FA VS TA', kicker: 'COMPANY ANALYSIS VS TECHNICAL ANALYSIS', title: 'Two different questions — complementary', h: 420,
        cues: [
          ['Bagaimana pula company analysis berbanding analisis teknikal?', 'How does company analysis compare with technical analysis?'],
          ['Company analysis menilai perniagaan — revenue, untung, hutang dan prospek. Ia membantu menjawab: syarikat mana yang wajar dikaji dan dipertimbangkan?', 'Company analysis evaluates the business — revenue, profit, debt and prospects. It helps answer: which company is worth studying and considering?'],
          ['Analisis teknikal pula mengkaji harga dan volume pada carta. Ia sering digunakan untuk menilai masa — bila untuk masuk atau keluar.', 'Technical analysis studies price and volume on the chart. It is often used to assess timing — when to enter or exit.'],
          ['Prestasi perniagaan dan pergerakan harga tidak selalu bergerak seiring, terutamanya dalam jangka pendek.', 'Business performance and price movements do not always move together, especially in the short term.'],
          ['Sebab itu, kedua-duanya bukan musuh. Ia menjawab soalan berbeza, dan boleh saling melengkapi.', 'That is why the two are not enemies. They answer different questions, and can complement each other.']],
        cols: [{ h: 'COMPANY ANALYSIS', c: c.amber, tag: 'WHAT?', k: 1, items: [{ t: 'Evaluates the business', k: 1, d: .6 }, { t: 'Data: financial reports, industry, management', k: 1, d: 2 }, { t: 'Question: which company is worth studying?', k: 1, d: 4 }] },
        { h: 'TECHNICAL ANALYSIS', c: c.elec, tag: 'WHEN?', k: 2, items: [{ t: 'Studies price behaviour', k: 2, d: .6 }, { t: 'Data: price, volume, candlestick charts', k: 2, d: 2 }, { t: 'Question: when to enter or exit?', k: 2, d: 4 }] }],
        note: { t: 'Business performance & price do not always move together in the short term.', k: 3 }
      }),
      L.scene({
        label: 'WORKFLOW', cues: [
          ['Contoh aliran kerja praktikal: mulakan dengan perniagaan, kemudian barulah carta.', 'Here is a practical workflow example: start with the business, then the chart.'],
          ['Langkah satu, fahami model perniagaan. Langkah dua, semak penyata kewangan — untung, aliran tunai dan hutang.', 'Step one, understand the business model. Step two, check the financial statements — profit, cash flow and debt.'],
          ['Langkah tiga, nilai sama ada harga munasabah, menggunakan nisbah seperti P/E dan dividend yield.', 'Step three, judge whether the price is reasonable, using ratios such as P E and dividend yield.'],
          ['Langkah empat, barulah lihat carta untuk memahami trend dan paras harga penting.', 'Step four, only then look at the chart to understand the trend and key price levels.'],
          ['Langkah lima, tetapkan pelan risiko — berapa banyak modal, dan bila anda akan menilai semula keputusan.', 'Step five, set a risk plan — how much capital, and when you will reassess the decision.']],
        build(S, C, H) {
          H.head(S, 'EXAMPLE WORKFLOW', 'Business first, then the chart', S.at(0, -.3));
          const st = [['01', 'Understand the business', 'Business model', 1, 0, c.amber], ['02', 'Check the statements', 'Profit · cash · debt', 1, 1.6, c.amber], ['03', 'Judge the price', 'P/E · dividend yield', 2, 0, c.amber], ['04', 'Check the chart', 'Trend · key levels', 3, 0, c.elec], ['05', 'Risk plan', 'Capital · review', 4, 0, c.bull]];
          S.flow(st.map((s, i) => ({ id: 'n' + i, x: 60 + i * 364, y: 230, w: 320, h: 200, t: `<div style="font:700 20px JBM;color:${s[5]};margin-bottom:10px">${s[0]}</div>${s[1]}`, s: s[2], c: s[5], at: S.at(s[3], s[4]), fs: 27 })), st.slice(1).map((s, i) => ({ f: 'n' + i, to: 'n' + (i + 1), at: S.at(s[3], s[4] - .2) })));
          H.tag(S, 'COMPANY ANALYSIS', 60, 470, S.at(1), c.amber); H.tag(S, 'TECHNICAL ANALYSIS', 1152, 470, S.at(3), c.elec); H.tag(S, 'RISK MANAGEMENT', 1516, 470, S.at(4), c.bull);
          H.plot(S, { x: 1152, y: 530, w: 320, h: 200, title: 'CANDLESTICKS', pad: 22, at: S.at(3, .2), series: [{ candles: 18, vol: .05, seed: 3, pts: [[0, .25], [.35, .45], [.5, .38], [1, .8]], k: 3, d: .5, dur: 1.8 }] });
        }
      }),
      L.mistakes({
        title: 'Avoid these mistakes',
        cues: [
          ['Sekarang, beberapa kesilapan biasa pelabur baharu.', 'Now, some common mistakes made by new investors.'],
          ['Satu, membeli kerana harga saham kelihatan rendah. Harga 20 sen tidak semestinya lebih murah daripada harga 20 ringgit — yang penting ialah harga berbanding keuntungan dan nilai.', 'One, buying because the share price looks low. A 20 sen stock is not necessarily cheaper than a 20 ringgit stock — what matters is price relative to earnings and value.'],
          ['Dua, bergantung pada satu angka sahaja. Gabungkan beberapa ukuran, dan bandingkan dengan syarikat dalam industri yang sama.', 'Two, relying on a single number. Combine several measures, and compare with companies in the same industry.'],
          ['Tiga, mengabaikan faktor kualitatif seperti pengurusan dan risiko industri.', 'Three, ignoring qualitative factors such as management and industry risks.'],
          ['Empat, menganggap analisis menjamin keuntungan. Analisis mengurangkan ketidakpastian, tetapi tidak menghapuskan risiko.', 'Four, assuming analysis guarantees profit. Analysis reduces uncertainty, but it does not eliminate risk.']],
        items: [{ t: 'Buying because the share price is “low”', f: 'What matters is price relative to earnings & value — not the nominal price.', k: 1 }, { t: 'Relying on a single number', f: 'Combine several measures & compare within the same industry.', k: 2 },
        { t: 'Ignoring qualitative factors', f: 'Check management, business model & industry risks.', k: 3 }, { t: 'Assuming analysis guarantees profit', f: 'Analysis reduces uncertainty — it does not eliminate risk.', k: 4 }]
      }),
      L.summary({
        title: 'Company analysis — what to remember',
        cues: [
          ['Ringkasnya.', 'To summarise.'],
          ['Company analysis menilai saham sebagai sebahagian pemilikan dalam perniagaan. Harga saham tidak sama dengan nilai perniagaan.', 'Company analysis treats a share as part-ownership of a business. The share price is not the same as business value.'],
          ['Gunakan kedua-dua analisis kuantitatif dan kualitatif, bermula dengan tiga penyata kewangan.', 'Use both quantitative and qualitative analysis, starting with the three financial statements.'],
          ['Company analysis dan analisis teknikal menjawab soalan berbeza, dan boleh digunakan bersama.', 'Company analysis and technical analysis answer different questions, and can be used together.'],
          ['Dalam video seterusnya, kita kenali sektor di Bursa Malaysia dan pelbagai jenis model perniagaan.', 'In the next video, we explore the sectors on Bursa Malaysia and different types of business models.']],
        points: [{ t: 'A share = part-ownership of a business', k: 1 }, { t: 'Price ≠ business value', k: 1, d: 2.5 }, { t: 'Quantitative + qualitative', k: 2 }, { t: 'Income statement · balance sheet · cash flow', k: 2, d: 2 }, { t: 'FA = what? · TA = when?', k: 3 }, { t: 'Analysis ≠ guaranteed profit', k: 3, d: 2 }],
        big: { t: 'Understand the <span style="color:#e8b44c">business</span> behind the share.', k: 4, y: 520 }
      }),
      L.refs({ items: [L.REF.graham, ['Warren Buffett — Berkshire Hathaway 2008 Letter to Shareholders', 'berkshirehathaway.com/letters/2008ltr.pdf'], L.REF.mfrs, L.REF.bursaMR, L.REF.sc, L.REF.cfa] }),
      L.disclaimer({ next: 'Next: Video 02 — Sectors & Business Models' })
    ]
  });
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
