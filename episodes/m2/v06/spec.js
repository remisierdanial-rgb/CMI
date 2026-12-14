/* CMI Equity Series · Module 2 — VIDEO 06: ROE & Financial Health (Subtopic 4) */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('../_lib.js');
  const c = L.col;
  const EPISODE = L.EP({
    id: 'm2/v06', video: 'VIDEO 06', title: 'ROE & Financial Health',
    scenes: [
      L.scene({
        label: 'HOOK', cues: [
          ['Dua syarikat mencatat ROE yang hampir sama, kira-kira 18 peratus.', 'Two companies report almost the same ROE, about 18 percent.'],
          ['Syarikat pertama hampir tiada hutang, dan untungnya meningkat setiap tahun.', 'The first company has almost no debt, and its profit rises every year.'],
          ['Syarikat kedua mencapai ROE yang sama kerana hutang yang tinggi.', 'The second company reaches the same ROE because of high debt.'],
          ['Angka yang sama, risiko yang sangat berbeza. Mari kita fahami ROE dengan betul.', "The same number, very different risks. Let's understand ROE properly."]],
        build(S, C, H) {
          [['COMPANY P · ILLUSTRATIVE', 'Almost no debt', 'Profit rising every year', c.bull, 1], ['COMPANY Q · ILLUSTRATIVE', 'High debt', 'ROE driven by borrowing', c.bear, 2]].forEach(([n, a, b, cc, k], i) => {
            const p = S.el(`<div class="ptitle">${n}</div><div style="font:500 22px Inter;color:#9aa8be;margin-top:30px">ROE</div><div style="font:800 96px JBM;color:#f1f5fb">18%</div>`, { x: 200 + i * 800, y: 100, w: 720, h: 480, cls: 'panel', style: 'padding:32px' }, { at: S.at(0, .3 + i * .4) });
            S.bullets([{ t: a, c: cc }, { t: b, c: cc }], 32, 300, 650, [S.at(k), S.at(k, 1.2)], { size: 26, parent: p });
          });
          H.tag(S, 'SAME ROE · DIFFERENT RISK', 800, 620, S.at(3), c.amber, { fs: 20 });
        }
      }),
      L.title({
        kicker: 'VIDEO 06 · MODULE 2 · COMPANY ANALYSIS', title: 'ROE & Financial Health', sub: 'Return on equity · Effect of debt · Free cash flow · The full picture',
        cues: [
          ['Selamat datang ke Video 06: ROE dan Kesihatan Kewangan.', 'Welcome to Video 06: ROE and Financial Health.'],
          ['Kita akan memahami ROE, cara mengiranya, dan bagaimana hutang boleh mempengaruhinya.', 'We will understand ROE, how to calculate it, and how debt can affect it.'],
          ['Kemudian, kita perkenalkan aliran tunai bebas, dan menggabungkan aliran tunai, hutang dan ROE untuk menilai kesihatan kewangan syarikat.', "Then, we introduce free cash flow, and combine cash flow, debt and ROE to assess a company's financial health."]],
        obj: [{ t: 'What ROE is & how to calculate it', k: 1 }, { t: 'How debt affects ROE', k: 1, d: 2.5 }, { t: 'Free cash flow (FCF)', k: 2 }, { t: 'Assessing overall financial health', k: 2, d: 3 }],
        art(S, C, H) { H.plot(S, { x: 1240, y: 380, w: 620, h: 340, bare: 1, pad: 20, at: S.at(0, .4), series: [{ candles: 26, vol: .035, seed: 33, pts: [[0, .2], [.2, .3], [.4, .28], [.6, .5], [.8, .55], [1, .8]], k: 0, d: .6, dur: 2.6 }] }); }
      }),
      L.scene({
        label: 'WHAT IS ROE', cues: [
          ['ROE, atau return on equity, mengukur berapa banyak untung bersih yang dijana bagi setiap ringgit ekuiti pemegang saham.', "ROE, or return on equity, measures how much net profit is generated for every ringgit of shareholders' equity."],
          ['Ekuiti pemegang saham ialah aset tolak liabiliti — iaitu modal yang dimiliki pemegang saham dalam syarikat.', "Shareholders' equity is assets minus liabilities — the capital that shareholders own in the company."],
          ['Formulanya: untung bersih yang boleh diagihkan kepada pemilik syarikat, dibahagi ekuiti pemegang saham purata, darab 100 peratus.', "The formula: net profit attributable to owners of the company, divided by average shareholders' equity, times 100 percent."],
          ['Kita gunakan ekuiti purata — iaitu ekuiti awal tahun tambah ekuiti akhir tahun, dibahagi dua — kerana untung dijana sepanjang tahun, bukan pada satu tarikh.', 'We use average equity — opening equity plus closing equity, divided by two — because profit is earned throughout the year, not on one date.']],
        build(S, C, H) {
          H.head(S, 'RETURN ON EQUITY', 'Return on shareholders’ capital', S.at(0, -.3));
          H.formula(S, { x: 60, y: 170, w: 1800, t: 'ROE = Net Profit (owners of the company) ÷ Average Equity × 100%', s: 'AVERAGE EQUITY = (OPENING EQUITY + CLOSING EQUITY) ÷ 2', at: S.at(2) });
          S.bullets([{ t: 'Profit for every RM1 of shareholders’ equity', c: c.amber }, { t: 'Equity = assets − liabilities', c: c.elec }, { t: 'Average equity: profit is earned across the year', c: c.bull }], 60, 360, 1780, [S.at(0, .6), S.at(1), S.at(3)], { size: 28 });
        }
      }),
      L.scene({
        label: 'CALCULATING ROE', cues: [
          ['Mari kira ROE ABC Berhad. Ekuiti awal tahun ialah RM450 juta.', "Let's calculate ABC Berhad's ROE. Opening equity is RM450 million."],
          ['Sepanjang tahun, syarikat menjana untung bersih RM57 juta dan membayar dividen RM24 juta. Ekuiti akhir tahun: 450 tambah 57 tolak 24, bersamaan RM483 juta.', 'During the year, the company earned net profit of RM57 million and paid dividends of RM24 million. Closing equity: 450 plus 57 minus 24, equals RM483 million.'],
          ['Ekuiti purata: 450 tambah 483, dibahagi dua, bersamaan RM466.5 juta.', 'Average equity: 450 plus 483, divided by two, equals RM466.5 million.'],
          ['ROE: 57 dibahagi 466.5, bersamaan 12.2 peratus. Setiap RM1 ekuiti menjana kira-kira 12 sen untung bersih dalam tahun itu.', 'ROE: 57 divided by 466.5, equals 12.2 percent. Each RM1 of equity generated about 12 sen of net profit during the year.'],
          ['Sesetengah platform menggunakan ekuiti akhir sahaja, yang memberikan 11.8 peratus. Perbezaan kecil ini normal — pastikan anda membandingkan menggunakan kaedah yang sama.', 'Some platforms use closing equity only, which gives 11.8 percent. This small difference is normal — make sure you compare using the same method.']],
        build(S, C, H) {
          H.head(S, 'WORKED EXAMPLE · ABC BERHAD', 'ROE step by step', S.at(0, -.3));
          H.calc(S, { x: 60, y: 170, w: 1180, h: 560, title: 'RM MILLION · ILLUSTRATIVE', at: S.at(0, -.2), fs: 28, lh: 64, lines: [
            { t: 'Opening equity                 450', k: 0, d: .5 }, { t: '+ Net profit                    57', k: 1 }, { t: '− Dividends                    (24)', k: 1, d: 2.5 }, { t: 'Closing equity                  <span class="em">483</span>', k: 1, d: 5 },
            { t: 'Average equity (450 + 483) ÷ 2 = 466.5', k: 2 }, { t: '<span class="em">ROE = 57 ÷ 466.5 = 12.2%</span>', k: 3, fs: 32 }, { t: 'Using closing equity: 57 ÷ 483 = 11.8%', k: 4, c: '#9aa8be', fs: 23 }] });
          const p = H.panel(S, 1270, 170, 590, 560, 'WHAT IT MEANS', S.at(3, -.3));
          S.el('<div style="font:800 80px JBM;color:#e8b44c">12 sen</div><div class="body" style="font-size:23px;margin-top:10px">of net profit for every RM1 of shareholders’ equity in that year</div>', { x: 30, y: 80, w: 530, parent: p }, { at: S.at(3, 1) });
          S.el('<div class="small" style="font-size:20px;color:#e8b44c">Compare using the same method.</div>', { x: 30, y: 420, w: 530, parent: p }, { at: S.at(4, 2) });
        }
      }),
      L.compare({
        label: 'INTERPRETING ROE', kicker: 'INTERPRETING ROE', title: 'High or low — what does it mean?', h: 400,
        cues: [
          ['Bagaimana mentafsir ROE?', 'How do we interpret ROE?'],
          ['ROE yang tinggi dan konsisten boleh menunjukkan syarikat menggunakan modal pemegang saham dengan cekap.', "A high and consistent ROE can show that the company uses shareholders' capital efficiently."],
          ['ROE yang rendah boleh menunjukkan keuntungan yang lemah, atau modal yang tidak digunakan secara produktif.', 'A low ROE can indicate weak profitability, or capital that is not being used productively.'],
          ['Tetapi ROE tinggi tidak automatik bermaksud syarikat bagus. Ia mungkin disebabkan hutang tinggi, untung sekali sahaja, atau ekuiti yang mengecil akibat kerugian lalu.', 'But a high ROE does not automatically mean a good company. It may be due to high debt, a one-off gain, or equity that has shrunk because of past losses.'],
          ['Jika ekuiti negatif, ROE tidak bermakna langsung. Sentiasa lihat apa yang memacu ROE.', 'If equity is negative, ROE is meaningless. Always look at what is driving the ROE.']],
        cols: [{ h: 'HIGH & CONSISTENT ROE', c: c.bull, k: 1, items: [{ t: 'Can indicate efficient use of capital', k: 1, d: .5 }, { t: 'Check: debt-driven? one-off? shrinking equity?', k: 3, c: c.amber }] },
        { h: 'LOW ROE', c: c.bear, k: 2, items: [{ t: 'Weak profitability', k: 2, d: .5 }, { t: 'Capital not used productively', k: 2, d: 1.5 }] }],
        note: { t: 'Negative equity → ROE is meaningless. Always check what drives ROE.', k: 4 }
      }),
      L.scene({
        label: 'DEBT & ROE', cues: [
          ['Sekarang, bagaimana hutang mempengaruhi ROE? Untuk mudah, kita abaikan cukai.', 'Now, how does debt affect ROE? For simplicity, we ignore tax.'],
          ['Syarikat A dan Syarikat B masing-masing mempunyai aset RM200 juta dan untung operasi RM20 juta.', 'Company A and Company B each have assets of RM200 million and operating profit of RM20 million.'],
          ['Syarikat A dibiayai sepenuhnya oleh ekuiti RM200 juta. ROE: 20 dibahagi 200, iaitu 10 peratus.', 'Company A is fully financed by RM200 million of equity. ROE: 20 divided by 200, which is 10 percent.'],
          ['Syarikat B menggunakan ekuiti RM80 juta dan pinjaman RM120 juta pada faedah 5 peratus — iaitu RM6 juta setahun. Untung bersih: 20 tolak 6, iaitu 14. ROE: 14 dibahagi 80, iaitu 17.5 peratus.', 'Company B uses RM80 million of equity and RM120 million of borrowings at 5 percent interest — that is RM6 million a year. Net profit: 20 minus 6, which is 14. ROE: 14 divided by 80, which is 17.5 percent.'],
          ['Tetapi jika untung operasi jatuh kepada RM8 juta: ROE Syarikat A turun kepada 4 peratus. Syarikat B: 8 tolak 6, iaitu 2, dibahagi 80 — hanya 2.5 peratus.', "But if operating profit falls to RM8 million: Company A's ROE drops to 4 percent. Company B: 8 minus 6, which is 2, divided by 80 — only 2.5 percent."],
          ['Hutang menguatkan pulangan — ke atas dan ke bawah. ROE yang tinggi kerana hutang datang bersama risiko yang lebih tinggi.', 'Debt amplifies returns — both up and down. A high ROE driven by debt comes with higher risk.']],
        build(S, C, H) {
          H.head(S, 'DEBT AMPLIFIES ROE', 'Both up and down', S.at(0, -.3));
          S.table(60, 170, 1180, ['RM million · illustrative · tax ignored', 'Company A', 'Company B'], [['Equity / borrowings', '200 / 0', '80 / 120'], ['Operating profit', '20', '20'], ['Interest (5%)', '0', '(6)'], ['Net profit', '20', '14'], ['<b>ROE</b>', '<span style="color:#e8b44c">10.0%</span>', '<span style="color:#e8b44c">17.5%</span>']],
            [S.at(1), S.at(1, 1.5), S.at(3, 2), S.at(3, 5), S.at(3, 8)], { colw: ['44%', '28%', '28%'], fs: 24, at: S.at(1, -.3) });
          H.bars(S, { x: 1270, y: 170, w: 590, h: 560, title: 'ROE IF OPERATING PROFIT = 8', at: S.at(4, -.3), max: 20, bw: 130, gap: 80, items: [{ l: 'A', v: 4, txt: '4.0%', c: c.elec, k: 4, d: 1 }, { l: 'B', v: 2.5, txt: '2.5%', c: c.bear, k: 4, d: 3 }] });
          H.tag(S, 'DEBT = AMPLIFIER · RETURNS ▲ RISK ▲', 60, 560, S.at(5), c.amber, { fs: 19 });
        }
      }),
      L.scene({
        label: 'FREE CASH FLOW', cues: [
          ['Seterusnya, aliran tunai bebas, atau free cash flow — FCF.', 'Next, free cash flow — F C F.'],
          ['Definisi ringkas yang biasa digunakan: tunai operasi tolak perbelanjaan modal, atau capex.', 'A common simple definition: operating cash flow minus capital expenditure, or capex.'],
          ['Bagi ABC Berhad: 70 tolak 30, bersamaan RM40 juta.', 'For ABC Berhad: 70 minus 30, equals RM40 million.'],
          ['FCF ialah tunai yang tinggal selepas syarikat melabur untuk mengekalkan dan mengembangkan perniagaan. Ia boleh digunakan untuk membayar dividen, mengurangkan hutang atau membiayai peluang baharu.', 'F C F is the cash left after the company invests to maintain and grow the business. It can be used to pay dividends, reduce debt or fund new opportunities.'],
          ['ABC Berhad membayar dividen RM24 juta — dibiayai sepenuhnya oleh FCF RM40 juta. Ini petanda dividen yang lebih mampan.', 'ABC Berhad paid dividends of RM24 million — fully covered by F C F of RM40 million. This is a sign of a more sustainable dividend.']],
        build(S, C, H) {
          H.head(S, 'FREE CASH FLOW', 'Cash that is truly “free”', S.at(0, -.3));
          H.formula(S, { x: 60, y: 170, w: 1800, t: 'FCF = Operating Cash − Capex', s: 'SIMPLE DEFINITION · DEFINITIONS MAY DIFFER BETWEEN SOURCES', at: S.at(1) });
          H.waterfall(S, { x: 60, y: 330, w: 1000, h: 440, title: 'ABC BERHAD · RM MILLION · ILLUSTRATIVE', at: S.at(2, -.3), max: 80, gap: 40, items: [{ l: 'Operating cash', v: 70, tot: 1, c: c.bull, k: 2 }, { l: 'Capex', v: -30, k: 2, d: 1.5 }, { l: 'FCF', v: 40, tot: 1, c: c.amber, k: 2, d: 3 }, { l: 'Dividends', v: -24, k: 4 }, { l: 'Remaining', v: 16, tot: 1, c: c.elec, k: 4, d: 1.5 }] });
          const p = H.panel(S, 1090, 330, 770, 440, 'USES OF FCF', S.at(3, -.3));
          S.bullets([{ t: 'Pay dividends', c: c.amber }, { t: 'Reduce debt', c: c.amber }, { t: 'Fund new opportunities', c: c.amber }, { t: 'Dividends 24 &lt; FCF 40 → more sustainable', c: c.bull }], 28, 74, 710, [S.at(3, 2), S.at(3, 3), S.at(3, 4), S.at(4, 1)], { size: 25, parent: p });
        }
      }),
      L.scene({
        label: 'PUTTING IT TOGETHER', cues: [
          ['Sekarang, gabungkan semuanya untuk menilai kesihatan kewangan ABC Berhad.', "Now, combine everything to assess ABC Berhad's financial health."],
          ['Untung bersih meningkat 18.8 peratus, dan tunai operasi RM70 juta melebihi untung bersih. Kualiti untung kelihatan baik.', 'Net profit rose 18.8 percent, and operating cash flow of RM70 million exceeds net profit. Earnings quality looks good.'],
          ['FCF RM40 juta melebihi dividen RM24 juta. Debt-to-equity 0.25 kali, dan faedah dilindungi 16 kali. Hutang kelihatan terkawal.', 'F C F of RM40 million exceeds dividends of RM24 million. Debt-to-equity is 0.25 times, and interest is covered 16 times. Debt looks manageable.'],
          ['ROE 12.2 peratus, dicapai dengan hutang yang rendah. Sama ada ia baik atau sederhana, bergantung pada perbandingan dengan syarikat lain dalam industri yang sama, dan trend beberapa tahun.', 'ROE of 12.2 percent, achieved with low debt. Whether that is good or modest depends on comparison with other companies in the same industry, and the trend over several years.'],
          ['Tiada satu nisbah pun yang cukup dengan sendirinya. Kekuatan analisis datang daripada gambaran keseluruhan.', 'No single ratio is enough on its own. The strength of analysis comes from the overall picture.']],
        build(S, C, H) {
          H.head(S, 'FINANCIAL HEALTH CARD · ABC BERHAD', 'Combine cash flow, debt & ROE', S.at(0, -.3));
          const items = [['Net profit growth', '+18.8%', '✓', c.bull, 1, 0], ['Operating cash vs net profit', '70 > 57', '✓', c.bull, 1, 2.5], ['FCF vs dividends', '40 > 24', '✓', c.bull, 2, 0], ['Debt-to-equity', '0.25x', '✓', c.bull, 2, 2], ['Interest cover', '16x', '✓', c.bull, 2, 3.5], ['ROE (average equity)', '12.2%', '?', c.amber, 3, 0]];
          items.forEach(([l, v, m, cc, k, d], i) => {
            const cc2 = i % 2, r = Math.floor(i / 2);
            S.el(`<div style="display:flex;align-items:center;height:100%;gap:22px"><span style="width:52px;height:52px;border-radius:50%;border:2px solid ${cc};color:${cc};font:800 26px Inter;display:flex;align-items:center;justify-content:center;flex:none">${m}</span><span style="flex:1;font:500 25px Inter;color:#e3e9f2">${l}</span><span style="font:700 30px JBM;color:${cc}">${v}</span></div>`, { x: 60 + cc2 * 915, y: 175 + r * 130, w: 885, h: 110, cls: 'panel', style: 'padding:0 28px' }, { at: S.at(k, d), dy: 0, dx: -12 });
          });
          H.tag(S, '? = COMPARE WITH INDUSTRY PEERS & TREND', 975, 580, S.at(3, 3), c.amber);
          S.el('<div style="font:700 32px Inter;color:#9aa8be">No single ratio is enough on its own.</div>', { x: 60, y: 650, w: 1800 }, { at: S.at(4) });
        }
      }),
      L.mistakes({
        title: 'Avoid these mistakes',
        cues: [
          ['Beberapa kesilapan biasa.', 'A few common mistakes.'],
          ['Satu, menganggap ROE tinggi automatik bermaksud syarikat bagus. Semak hutang, item sekali sahaja dan saiz ekuiti.', 'One, assuming a high ROE automatically means a good company. Check debt, one-off items and the size of equity.'],
          ['Dua, membandingkan ROE bank dengan ROE syarikat perisian. Struktur modal berbeza — banding dalam industri yang sama.', "Two, comparing a bank's ROE with a software company's ROE. Capital structures differ — compare within the same industry."],
          ['Tiga, menganggap FCF negatif dalam satu tahun sentiasa buruk. Ia mungkin disebabkan pelaburan besar untuk pertumbuhan — lihat beberapa tahun.', 'Three, assuming negative F C F in one year is always bad. It may be due to a large investment for growth — look at several years.'],
          ['Empat, mencampur nisbah daripada platform berbeza yang menggunakan definisi berbeza.', 'Four, mixing ratios from different platforms that use different definitions.']],
        items: [{ t: 'High ROE = good company', f: 'Check debt, one-offs & equity size.', k: 1 }, { t: 'Comparing a bank’s ROE with a software company’s', f: 'Compare within the same industry.', k: 2 },
        { t: 'One year of negative FCF = bad', f: 'Check why (growth capex?) & look at several years.', k: 3 }, { t: 'Mixing ratios from different platforms', f: 'Use one source & consistent definitions.', k: 4 }]
      }),
      L.summary({
        title: 'ROE & financial health — what to remember',
        cues: [
          ['Ringkasnya.', 'To summarise.'],
          ['ROE mengukur untung bagi setiap ringgit ekuiti, sebaiknya menggunakan ekuiti purata. Hutang boleh menaikkan ROE, tetapi juga menaikkan risiko.', 'ROE measures profit per ringgit of equity, ideally using average equity. Debt can raise ROE, but it also raises risk.'],
          ['FCF ialah tunai operasi tolak capex — sumber sebenar dividen dan pembayaran hutang.', 'F C F is operating cash flow minus capex — the real source of dividends and debt repayment.'],
          ['Gabungkan aliran tunai, hutang dan ROE, dan bandingkan dalam industri yang sama. Dalam video seterusnya, kita belajar tentang dividen dan dividend yield.', 'Combine cash flow, debt and ROE, and compare within the same industry. In the next video, we learn about dividends and dividend yield.']],
        points: [{ t: 'ROE = net profit ÷ average equity', k: 1 }, { t: 'High ROE ≠ automatically a good company', k: 1, d: 3 }, { t: 'Debt amplifies ROE — and risk', k: 1, d: 5 }, { t: 'FCF = operating cash − capex', k: 2 }, { t: 'Combine: cash · debt · ROE', k: 3 }, { t: 'Compare within the same industry', k: 3, d: 2.5 }],
        big: { t: 'Look at <span style="color:#e8b44c">what drives</span> the numbers, not just the numbers.', k: 3, d: 4, y: 520 }
      }),
      L.refs({ items: [L.REF.mfrs, ['MASB — MFRS 107 Statement of Cash Flows', 'masb.org.my'], L.REF.cfa, ['Aswath Damodaran — Investment Valuation (3rd ed., Wiley, 2012): ROE & leverage', 'Wiley'], L.REF.bursaAnn] }),
      L.disclaimer({ next: 'Next: Video 07 — Dividends & Dividend Yield' })
    ]
  });
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
