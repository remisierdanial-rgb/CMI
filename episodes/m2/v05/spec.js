/* CMI Equity Series · Module 2 — VIDEO 05: Cash Flow & Debt (Subtopic 4) */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('../_lib.js');
  const c = L.col;
  const EPISODE = L.EP({
    id: 'm2/v05', video: 'VIDEO 05', title: 'Cash Flow & Debt',
    scenes: [
      L.scene({
        label: 'HOOK', cues: [
          ['Bolehkah syarikat yang untung kehabisan tunai?', 'Can a profitable company run out of cash?'],
          ['Ya. Syarikat GHI melaporkan untung bersih RM40 juta.', 'Yes. Company GHI reports a net profit of RM40 million.'],
          ['Tetapi pelanggannya belum membayar, dan inventori bertimbun di gudang. Tunai daripada operasinya negatif RM10 juta.', 'But its customers have not paid yet, and inventory is piling up in the warehouse. Its cash from operations is negative RM10 million.'],
          ['Untung di atas kertas tidak sama dengan tunai di bank. Inilah sebabnya kita perlu membaca penyata aliran tunai.', 'Profit on paper is not the same as cash in the bank. That is why we need to read the cash flow statement.']],
        build(S, C, H) {
          S.el('<div class="ptitle">COMPANY GHI · ILLUSTRATIVE</div><div style="font:500 22px Inter;color:#9aa8be;margin-top:34px">Net profit</div><div style="font:800 76px JBM;color:#26a69a">+RM40 million</div>', { x: 200, y: 120, w: 720, h: 400, cls: 'panel', style: 'padding:32px' }, { at: S.at(1) });
          S.el('<div class="ptitle">COMPANY GHI · ILLUSTRATIVE</div><div style="font:500 22px Inter;color:#9aa8be;margin-top:34px">Cash from operations</div><div style="font:800 76px JBM;color:#ef5350">−RM10 million</div>', { x: 1000, y: 120, w: 720, h: 400, cls: 'panel', style: 'padding:32px' }, { at: S.at(2, 1) });
          H.tag(S, 'PROFIT ≠ CASH', 860, 570, S.at(3), c.amber, { fs: 22 });
        }
      }),
      L.title({
        kicker: 'VIDEO 05 · MODULE 2 · COMPANY ANALYSIS', title: 'Cash Flow & Debt', sub: 'Operating · Investing · Financing · Profit vs cash · Debt-to-equity',
        cues: [
          ['Selamat datang ke Video 05: Aliran Tunai dan Hutang.', 'Welcome to Video 05: Cash Flow and Debt.'],
          ['Kita akan memahami tiga bahagian penyata aliran tunai, dan maksud aliran tunai positif dan negatif.', 'We will understand the three sections of the cash flow statement, and what positive and negative cash flow mean.'],
          ['Kita juga akan melihat mengapa untung bersih berbeza daripada tunai operasi, dan bagaimana mengukur hutang syarikat.', 'We will also see why net profit differs from operating cash flow, and how to measure company debt.']],
        obj: [{ t: 'The three parts of cash flow', k: 1 }, { t: 'Positive vs negative cash flow', k: 1, d: 2.5 }, { t: 'Net profit vs operating cash', k: 2 }, { t: 'Debt & the debt-to-equity ratio', k: 2, d: 2.5 }],
        art(S, C, H) { S.flow([{ id: 'a', x: 1300, y: 420, w: 160, h: 80, t: 'OPERATING', c: c.bull, at: S.at(0, .6), fs: 18 }, { id: 'b', x: 1500, y: 420, w: 160, h: 80, t: 'INVESTING', c: c.elec, at: S.at(0, .8), fs: 18 }, { id: 'd', x: 1700, y: 420, w: 160, h: 80, t: 'FINANCING', c: c.violet, at: S.at(0, 1), fs: 18 }], []); }
      }),
      L.cards({
        label: 'THREE PARTS', kicker: 'CASH FLOW STATEMENT', title: 'Three sources of cash movement', h: 340,
        cues: [
          ['Aliran tunai ialah pergerakan wang tunai sebenar, masuk dan keluar daripada syarikat, dalam satu tempoh.', 'Cash flow is the movement of actual cash, in and out of the company, over a period.'],
          ['Penyata aliran tunai membahagikannya kepada tiga bahagian. Pertama, aktiviti operasi: tunai daripada perniagaan harian — kutipan daripada pelanggan, bayaran kepada pembekal dan pekerja, dan cukai.', 'The cash flow statement divides it into three sections. First, operating activities: cash from the day-to-day business — collections from customers, payments to suppliers and staff, and tax.'],
          ['Kedua, aktiviti pelaburan: membeli atau menjual aset jangka panjang, seperti mesin, kilang dan tanah. Pembelian aset ini juga dipanggil capex.', 'Second, investing activities: buying or selling long-term assets, such as machinery, factories and land. Spending on these assets is also called capex.'],
          ['Ketiga, aktiviti pembiayaan: meminjam dan membayar balik pinjaman, menerbitkan saham, dan membayar dividen.', 'Third, financing activities: borrowing and repaying loans, issuing shares, and paying dividends.']],
        cards: [{ n: '01', tag: 'OPERATING', t: 'Operating activities', b: 'Collections from customers, payments to suppliers & staff, tax paid.', k: 1, c: c.bull },
        { n: '02', tag: 'INVESTING', t: 'Investing activities', b: 'Buying / selling long-term assets: machinery, plants, land (capex).', k: 2, c: c.elec },
        { n: '03', tag: 'FINANCING', t: 'Financing activities', b: 'Borrowing & repaying loans, issuing shares, paying dividends.', k: 3, c: c.violet }]
      }),
      L.scene({
        label: 'ABC EXAMPLE', cues: [
          ['Lihat penyata aliran tunai ringkas ABC Berhad.', "Look at ABC Berhad's simplified cash flow statement."],
          ['Tunai bersih daripada operasi ialah RM70 juta. Positif, dan lebih tinggi daripada untung bersih RM57 juta.', 'Net cash from operations is RM70 million. Positive, and higher than net profit of RM57 million.'],
          ['Tunai bersih untuk pelaburan ialah negatif RM30 juta, kerana syarikat membeli mesin baharu. Ini tidak semestinya buruk — syarikat sedang melabur untuk masa depan.', 'Net cash used in investing is negative RM30 million, because the company bought new machinery. This is not necessarily bad — the company is investing for the future.'],
          ['Tunai bersih untuk pembiayaan ialah negatif RM34 juta: RM24 juta dividen kepada pemegang saham, dan RM10 juta bayaran balik pinjaman.', 'Net cash used in financing is negative RM34 million: RM24 million of dividends to shareholders, and RM10 million of loan repayments.'],
          ['Hasilnya, tunai syarikat bertambah RM6 juta dalam tahun tersebut.', "As a result, the company's cash increased by RM6 million during the year."]],
        build(S, C, H) {
          H.head(S, 'ABC BERHAD · CASH FLOW (SUMMARY)', 'Reading the cash flow statement', S.at(0, -.3));
          H.fs(S, { x: 60, y: 170, w: 1100, h: 560, title: 'RM MILLION · SIMPLIFIED · ILLUSTRATIVE', at: S.at(0, .2), rh: 50, fs: 24, rows: [
            { l: 'Net cash from operating activities', v: '70', tot: 1, c: c.bull, k: 1 },
            { l: 'Purchase of machinery & equipment (capex)', v: '(30)', ind: 1, k: 2 }, { l: 'Net cash used in investing activities', v: '(30)', tot: 1, c: c.elec, k: 2, d: 1 },
            { l: 'Dividends paid', v: '(24)', ind: 1, k: 3 }, { l: 'Net repayment of borrowings', v: '(10)', ind: 1, k: 3, d: 1.5 }, { l: 'Net cash used in financing activities', v: '(34)', tot: 1, c: c.violet, k: 3, d: 3 },
            { l: 'Net change in cash', v: '6', tot: 1, c: c.amber, k: 4 }] });
          const p = H.panel(S, 1190, 170, 670, 560, 'INTERPRETATION', S.at(1, -.2));
          S.bullets([{ t: 'Operating +70 > net profit 57 ✓', c: c.bull }, { t: 'Investing −30: investing for the future', c: c.elec }, { t: 'Financing −34: dividends & debt repayment', c: c.violet }, { t: '70 − 30 − 34 = +6', c: c.amber }], 28, 74, 610, [S.at(1, .5), S.at(2, .5), S.at(3, .5), S.at(4)], { size: 24, parent: p });
        }
      }),
      L.table({
        label: 'POSITIVE VS NEGATIVE', kicker: 'THE + AND − SIGNS', title: 'Positive is not always good, negative is not always bad', colw: ['18%', '41%', '41%'], fs: 22,
        cues: [
          ['Jadi, adakah aliran tunai negatif sentiasa buruk? Tidak. Ia bergantung pada bahagian mana.', 'So, is negative cash flow always bad? No. It depends on which section.'],
          ['Bagi operasi, positif secara konsisten adalah petanda sihat. Negatif berulang kali perlu disiasat — perniagaan mungkin tidak menjana tunai.', 'For operations, consistently positive is a healthy sign. Repeatedly negative needs investigating — the business may not be generating cash.'],
          ['Bagi pelaburan, negatif biasanya bermaksud syarikat membeli aset untuk berkembang. Positif mungkin bermaksud syarikat menjual aset — semak sebabnya.', 'For investing, negative usually means the company is buying assets to grow. Positive may mean the company is selling assets — check the reason.'],
          ['Bagi pembiayaan, negatif boleh bermaksud membayar hutang atau dividen. Positif bermaksud syarikat mendapat dana baharu — melalui pinjaman atau terbitan saham.', 'For financing, negative can mean repaying debt or paying dividends. Positive means the company raised new funds — through borrowing or issuing shares.']],
        cols: ['Section', 'Positive (+)', 'Negative (−)'], colColor: [null, '#26a69a', '#ef5350'],
        rows: [['Operating', 'The business generates cash — healthy if consistent', 'Investigate if it repeats'], ['Investing', 'Selling assets — check why', 'Buying assets to grow (capex)'], ['Financing', 'New funds: borrowings / share issues', 'Repaying debt or paying dividends']],
        rowK: [1, 2, 3], note: { t: 'Read each section in context — and look at the trend over several years.', k: 3, d: 4, y: 500 }
      }),
      L.scene({
        label: 'PROFIT VS CASH', cues: [
          ['Sekarang, kembali kepada Syarikat GHI. Mengapa untung RM40 juta, tetapi tunai operasi negatif?', 'Now, back to Company GHI. Why is profit RM40 million, but operating cash flow negative?'],
          ['Pertama, susut nilai ialah perbelanjaan bukan tunai. Ia mengurangkan untung tetapi tiada wang keluar, jadi ia ditambah semula: tambah RM5 juta.', 'First, depreciation is a non-cash expense. It reduces profit but no cash leaves, so it is added back: plus RM5 million.'],
          ['Kedua, penghutang meningkat RM45 juta. Jualan sudah direkod sebagai revenue, tetapi pelanggan belum membayar.', 'Second, receivables increased by RM45 million. Sales were recorded as revenue, but customers have not paid.'],
          ['Ketiga, inventori meningkat RM10 juta — tunai digunakan untuk membeli stok yang belum dijual.', 'Third, inventory increased by RM10 million — cash was used to buy stock that has not been sold.'],
          ['Hasilnya: 40 tambah 5, tolak 45, tolak 10, bersamaan negatif RM10 juta.', 'The result: 40 plus 5, minus 45, minus 10, equals negative RM10 million.'],
          ['Sekali-sekala ini boleh berlaku semasa syarikat berkembang. Tetapi jika tunai operasi kekal jauh di bawah untung bersih tahun demi tahun, itu petanda amaran.', 'Occasionally this can happen while a company is growing. But if operating cash flow stays far below net profit year after year, that is a warning sign.']],
        build(S, C, H) {
          H.head(S, 'NET PROFIT VS OPERATING CASH', 'Why profit is not the same as cash', S.at(0, -.3));
          H.waterfall(S, { x: 60, y: 170, w: 1100, h: 560, title: 'COMPANY GHI · RM MILLION · SIMPLIFIED · ILLUSTRATIVE', at: S.at(0, .2), max: 55, min: -15, gap: 30, items: [
            { l: 'Net profit', v: 40, tot: 1, c: c.bull, k: 0, d: 1 }, { l: 'Depreciation', v: 5, k: 1 }, { l: 'Receivables ▲', v: -45, k: 2 }, { l: 'Inventory ▲', v: -10, k: 3 }, { l: 'Operating cash', v: -10, tot: 1, c: c.bear, k: 4, d: .5 }] });
          const p = H.panel(S, 1190, 170, 670, 560, 'OPERATING CASH', S.at(4, -.3));
          S.el('<div style="font:500 28px JBM;color:#dfe6f0;line-height:1.8">40 + 5 − 45 − 10</div><div style="font:800 64px JBM;color:#ef5350;margin-top:10px">= −10</div>', { x: 30, y: 80, parent: p }, { at: S.at(4) });
          S.el('<div class="body" style="font-size:22px;color:#9aa8be">Occasionally: may be due to growth.<br><span style="color:#e8b44c">Year after year: a warning sign.</span></div>', { x: 30, y: 330, w: 610, parent: p }, { at: S.at(5) });
        }
      }),
      L.scene({
        label: 'WHAT IS DEBT', cues: [
          ['Sekarang, hutang. Dalam kunci kira-kira, liabiliti ialah semua yang syarikat berhutang kepada pihak lain.', "Now, debt. In the balance sheet, liabilities are everything the company owes to others."],
          ['Tetapi tidak semua liabiliti dikenakan faedah. Contohnya, pemiutang perdagangan ialah wang yang perlu dibayar kepada pembekal, biasanya tanpa faedah.', 'But not all liabilities carry interest. For example, trade payables are money owed to suppliers, usually without interest.'],
          ['Hutang berfaedah, atau borrowings, termasuk pinjaman bank, bon dan sukuk. Inilah yang biasanya dimaksudkan apabila kita bercakap tentang hutang syarikat.', 'Interest-bearing debt, or borrowings, includes bank loans, bonds and sukuk. This is usually what we mean when we talk about company debt.'],
          ['Bagi ABC Berhad: jumlah liabiliti RM220 juta, yang mana RM120 juta ialah pinjaman berfaedah, dan RM100 juta ialah pemiutang dan liabiliti lain.', 'For ABC Berhad: total liabilities are RM220 million, of which RM120 million is interest-bearing borrowings, and RM100 million is payables and other liabilities.']],
        build(S, C, H) {
          H.head(S, 'COMPANY DEBT', 'Total liabilities vs interest-bearing debt', S.at(0, -.3));
          H.split(S, { x: 60, y: 170, w: 1800, h: 260, title: 'ABC BERHAD · TOTAL LIABILITIES RM220 MILLION · ILLUSTRATIVE', at: S.at(0, .2), parts: [{ l: 'Interest-bearing borrowings', s: 'RM120 million · bank loans, bonds, sukuk', v: 120 / 220, c: c.bear, k: 2 }, { l: 'Payables & others', s: 'RM100 million · usually interest-free', v: 100 / 220, c: c.dim, k: 1 }] });
          S.bullets([{ t: 'Liabilities = everything owed to others', c: c.amber }, { t: 'Trade payables: usually interest-free', c: c.dim }, { t: 'Interest-bearing debt: bank loans, bonds, sukuk', c: c.bear }], 60, 470, 1780, [S.at(0, 1), S.at(1), S.at(2)], { size: 27 });
        }
      }),
      L.scene({
        label: 'DEBT-TO-EQUITY', cues: [
          ['Nisbah yang biasa digunakan untuk mengukur hutang ialah debt-to-equity, atau D/E: jumlah pinjaman berfaedah dibahagi ekuiti pemegang saham.', 'A common ratio to measure debt is debt-to-equity, or D E: total interest-bearing borrowings divided by shareholders\' equity.'],
          ['Bagi ABC Berhad: 120 dibahagi 483, bersamaan 0.25 kali. Ini bermakna bagi setiap RM1 ekuiti, syarikat meminjam kira-kira 25 sen.', 'For ABC Berhad: 120 divided by 483, equals 0.25 times. This means that for every RM1 of equity, the company has borrowed about 25 sen.'],
          ['Sesetengah penganalisis menggunakan gearing bersih — iaitu pinjaman tolak tunai, dibahagi ekuiti. Dengan tunai RM60 juta: 120 tolak 60, dibahagi 483, bersamaan 0.12 kali.', "Some analysts use net gearing — borrowings minus cash, divided by equity. With cash of RM60 million: 120 minus 60, divided by 483, equals 0.12 times."],
          ['Definisi boleh berbeza antara sumber. Ada yang menggunakan jumlah liabiliti. Sentiasa semak definisi yang digunakan sebelum membandingkan.', 'Definitions can differ between sources. Some use total liabilities. Always check the definition being used before comparing.']],
        build(S, C, H) {
          H.head(S, 'MEASURING DEBT', 'Debt-to-equity & net gearing', S.at(0, -.3));
          H.formula(S, { x: 60, y: 170, w: 1800, t: 'D/E = Interest-bearing Borrowings ÷ Shareholders’ Equity', at: S.at(0) });
          H.calc(S, { x: 60, y: 320, w: 1180, h: 330, title: 'ABC BERHAD · RM MILLION · ILLUSTRATIVE', at: S.at(1, -.3), fs: 28, lh: 58, lines: [{ t: 'D/E           120 ÷ 483        = <span class="em">0.25x</span>', k: 1 }, { t: '              ≈ 25 sen of borrowings for every RM1 of equity', k: 1, d: 3, fs: 22, c: '#9aa8be' }, { t: 'Net gearing  (120 − 60) ÷ 483 = <span class="em">0.12x</span>', k: 2, d: 2 }, { t: 'Using total liabilities: 220 ÷ 483 = 0.46x', k: 3, c: '#9aa8be', fs: 24 }] });
          const p = H.panel(S, 1270, 320, 590, 330, 'IMPORTANT', S.at(3, -.3));
          S.el('<div class="body" style="font-size:24px">Definitions differ between sources & platforms.<br><br><span style="color:#e8b44c">Check the definition before comparing.</span></div>', { x: 28, y: 76, w: 530, parent: p }, { at: S.at(3, .5) });
        }
      }),
      L.scene({
        label: 'DEBT RISK', cues: [
          ['Hutang tidak semestinya buruk. Ia boleh membiayai pertumbuhan dan meningkatkan pulangan pemegang saham.', 'Debt is not necessarily bad. It can fund growth and increase returns to shareholders.'],
          ['Tetapi hutang berlebihan meningkatkan risiko kewangan. Faedah mesti dibayar, sama ada syarikat untung atau tidak.', 'But excessive debt increases financial risk. Interest must be paid, whether the company is profitable or not.'],
          ['Jika kadar faedah naik, kos pembiayaan meningkat. Pinjaman yang matang juga perlu dibayar atau dibiayai semula, dan ini lebih sukar ketika keadaan ekonomi lemah.', 'If interest rates rise, finance costs increase. Maturing loans must also be repaid or refinanced, which is harder when economic conditions are weak.'],
          ['Satu cara mudah menilai keupayaan membayar faedah ialah nisbah perlindungan faedah: untung operasi dibahagi kos pembiayaan. ABC Berhad: 80 dibahagi 5, iaitu 16 kali.', 'A simple way to assess the ability to pay interest is the interest coverage ratio: operating profit divided by finance costs. ABC Berhad: 80 divided by 5, which is 16 times.'],
          ['Bandingkan dengan syarikat yang untung operasinya RM20 juta tetapi faedahnya RM15 juta: hanya 1.3 kali. Sedikit penurunan untung boleh menyukarkan bayaran faedah.', 'Compare with a company whose operating profit is RM20 million but interest is RM15 million: only 1.3 times. A small drop in profit could make interest payments difficult.']],
        build(S, C, H) {
          H.head(S, 'THE RISK OF EXCESSIVE DEBT', 'Debt: a tool that must be managed', S.at(0, -.3));
          S.bullets([{ t: 'Can fund growth', c: c.bull }, { t: 'Interest must be paid — profit or loss', c: c.bear }, { t: 'Interest rates up → finance costs up', c: c.bear }, { t: 'Refinancing risk in a weak economy', c: c.bear }], 60, 175, 840, [S.at(0, .5), S.at(1), S.at(2), S.at(2, 3)], { size: 26 });
          H.formula(S, { x: 940, y: 170, w: 920, t: 'Interest Cover = Operating Profit ÷ Finance Costs', fs: 26, at: S.at(3) });
          H.bars(S, { x: 940, y: 300, w: 920, h: 420, title: 'INTEREST COVER (TIMES) · ILLUSTRATIVE', at: S.at(3, .5), horizontal: true, lw: 280, max: 18, gap: 60, items: [{ l: 'ABC · 80 ÷ 5', v: 16, txt: '16.0x', c: c.bull, k: 3, d: 2 }, { l: 'Another company · 20 ÷ 15', v: 1.33, txt: '1.3x', c: c.bear, k: 4, d: 1 }] });
        }
      }),
      L.mistakes({
        title: 'Avoid these mistakes',
        cues: [
          ['Beberapa kesilapan biasa.', 'A few common mistakes.'],
          ['Satu, menilai syarikat berdasarkan untung bersih sahaja, tanpa menyemak tunai operasi.', 'One, judging a company on net profit alone, without checking operating cash flow.'],
          ['Dua, menganggap semua aliran tunai negatif itu buruk. Capex untuk berkembang biasanya menyebabkan aliran tunai pelaburan negatif.', 'Two, assuming all negative cash flow is bad. Capex for growth usually makes investing cash flow negative.'],
          ['Tiga, mencampur adukkan jumlah liabiliti dengan hutang berfaedah.', 'Three, mixing up total liabilities with interest-bearing debt.'],
          ['Empat, membandingkan D/E antara sektor yang sangat berbeza, seperti bank, utiliti dan teknologi. Struktur modal setiap industri berbeza.', 'Four, comparing D E across very different sectors, such as banks, utilities and technology. Each industry has a different capital structure.']],
        items: [{ t: 'Looking at net profit only', f: 'Always compare with operating cash.', k: 1 }, { t: 'All negative cash flow = bad', f: 'Understand the section & the reason — capex can be good for the future.', k: 2 },
        { t: 'Confusing total liabilities with interest-bearing debt', f: 'Check which D/E definition is used.', k: 3 }, { t: 'Comparing D/E across different sectors', f: 'Compare within the same industry.', k: 4 }]
      }),
      L.summary({
        title: 'Cash flow & debt — what to remember',
        cues: [
          ['Ringkasnya.', 'To summarise.'],
          ['Penyata aliran tunai mempunyai tiga bahagian: operasi, pelaburan dan pembiayaan. Tanda positif atau negatif mesti dibaca mengikut konteks.', 'The cash flow statement has three sections: operating, investing and financing. Positive or negative signs must be read in context.'],
          ['Untung bersih tidak sama dengan tunai operasi. Hutang berfaedah diukur menggunakan nisbah seperti D/E dan perlindungan faedah.', 'Net profit is not the same as operating cash flow. Interest-bearing debt is measured with ratios such as D E and interest coverage.'],
          ['Dalam video seterusnya, kita gabungkan semuanya dengan ROE dan aliran tunai bebas.', 'In the next video, we bring it all together with ROE and free cash flow.']],
        points: [{ t: 'Operating · investing · financing', k: 1 }, { t: '+ / − must be read in context', k: 1, d: 3 }, { t: 'Net profit ≠ operating cash', k: 2 }, { t: 'Liabilities ≠ interest-bearing debt', k: 2, d: 2 }, { t: 'D/E = borrowings ÷ equity', k: 2, d: 3.5 }, { t: 'Interest cover = operating profit ÷ interest', k: 2, d: 5 }],
        big: { t: 'Profit is an opinion; <span style="color:#e8b44c">cash</span> is a fact you must check.', k: 3, y: 520 }
      }),
      L.refs({ items: [L.REF.mfrs, ['MASB — MFRS 107 Statement of Cash Flows', 'masb.org.my'], ['MASB — MFRS 9 Financial Instruments (borrowings)', 'masb.org.my'], L.REF.bnm, L.REF.bursaAnn, L.REF.cfa] }),
      L.disclaimer({ next: 'Next: Video 06 — ROE & Financial Health' })
    ]
  });
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
