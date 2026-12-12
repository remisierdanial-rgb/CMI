/* CMI Equity Series · Modul 2 — VIDEO 05: Aliran Tunai & Hutang (Subtopik 4) */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('../_lib.js');
  const c = L.col;
  const EPISODE = L.EP({
    id: 'm2/v05', video: 'VIDEO 05', title: 'Aliran Tunai & Hutang',
    scenes: [
      L.scene({
        label: 'HOOK', cues: [
          ['Bolehkah syarikat yang untung kehabisan tunai?', 'Can a profitable company run out of cash?'],
          ['Ya. Syarikat GHI melaporkan untung bersih RM40 juta.', 'Yes. Company GHI reports a net profit of RM40 million.'],
          ['Tetapi pelanggannya belum membayar, dan inventori bertimbun di gudang. Tunai daripada operasinya negatif RM10 juta.', 'But its customers have not paid yet, and inventory is piling up in the warehouse. Its cash from operations is negative RM10 million.'],
          ['Untung di atas kertas tidak sama dengan tunai di bank. Inilah sebabnya kita perlu membaca penyata aliran tunai.', 'Profit on paper is not the same as cash in the bank. That is why we need to read the cash flow statement.']],
        build(S, C, H) {
          S.el('<div class="ptitle">SYARIKAT GHI · ILUSTRASI</div><div style="font:500 22px Inter;color:#9aa8be;margin-top:34px">Untung bersih</div><div style="font:800 76px JBM;color:#26a69a">+RM40 juta</div>', { x: 200, y: 120, w: 720, h: 400, cls: 'panel', style: 'padding:32px' }, { at: S.at(1) });
          S.el('<div class="ptitle">SYARIKAT GHI · ILUSTRASI</div><div style="font:500 22px Inter;color:#9aa8be;margin-top:34px">Tunai daripada operasi</div><div style="font:800 76px JBM;color:#ef5350">−RM10 juta</div>', { x: 1000, y: 120, w: 720, h: 400, cls: 'panel', style: 'padding:32px' }, { at: S.at(2, 1) });
          H.tag(S, 'UNTUNG ≠ TUNAI', 860, 570, S.at(3), c.amber, { fs: 22 });
        }
      }),
      L.title({
        kicker: 'VIDEO 05 · MODUL 2 · COMPANY ANALYSIS', title: 'Aliran Tunai & Hutang', sub: 'Operasi · Pelaburan · Pembiayaan · Untung vs tunai · Debt-to-equity',
        cues: [
          ['Selamat datang ke Video 05: Aliran Tunai dan Hutang.', 'Welcome to Video 05: Cash Flow and Debt.'],
          ['Kita akan memahami tiga bahagian penyata aliran tunai, dan maksud aliran tunai positif dan negatif.', 'We will understand the three sections of the cash flow statement, and what positive and negative cash flow mean.'],
          ['Kita juga akan melihat mengapa untung bersih berbeza daripada tunai operasi, dan bagaimana mengukur hutang syarikat.', 'We will also see why net profit differs from operating cash flow, and how to measure company debt.']],
        obj: [{ t: 'Tiga bahagian aliran tunai', k: 1 }, { t: 'Aliran tunai positif vs negatif', k: 1, d: 2.5 }, { t: 'Untung bersih vs tunai operasi', k: 2 }, { t: 'Hutang & nisbah debt-to-equity', k: 2, d: 2.5 }],
        art(S, C, H) { S.flow([{ id: 'a', x: 1300, y: 420, w: 160, h: 80, t: 'OPERASI', c: c.bull, at: S.at(0, .6), fs: 18 }, { id: 'b', x: 1500, y: 420, w: 160, h: 80, t: 'PELABURAN', c: c.elec, at: S.at(0, .8), fs: 18 }, { id: 'd', x: 1700, y: 420, w: 160, h: 80, t: 'PEMBIAYAAN', c: c.violet, at: S.at(0, 1), fs: 18 }], []); }
      }),
      L.cards({
        label: 'TIGA BAHAGIAN', kicker: 'PENYATA ALIRAN TUNAI', title: 'Tiga sumber pergerakan tunai', h: 340,
        cues: [
          ['Aliran tunai ialah pergerakan wang tunai sebenar, masuk dan keluar daripada syarikat, dalam satu tempoh.', 'Cash flow is the movement of actual cash, in and out of the company, over a period.'],
          ['Penyata aliran tunai membahagikannya kepada tiga bahagian. Pertama, aktiviti operasi: tunai daripada perniagaan harian — kutipan daripada pelanggan, bayaran kepada pembekal dan pekerja, dan cukai.', 'The cash flow statement divides it into three sections. First, operating activities: cash from the day-to-day business — collections from customers, payments to suppliers and staff, and tax.'],
          ['Kedua, aktiviti pelaburan: membeli atau menjual aset jangka panjang, seperti mesin, kilang dan tanah. Pembelian aset ini juga dipanggil capex.', 'Second, investing activities: buying or selling long-term assets, such as machinery, factories and land. Spending on these assets is also called capex.'],
          ['Ketiga, aktiviti pembiayaan: meminjam dan membayar balik pinjaman, menerbitkan saham, dan membayar dividen.', 'Third, financing activities: borrowing and repaying loans, issuing shares, and paying dividends.']],
        cards: [{ n: '01', tag: 'OPERATING', t: 'Aktiviti operasi', b: 'Kutipan daripada pelanggan, bayaran kepada pembekal & pekerja, cukai dibayar.', k: 1, c: c.bull },
        { n: '02', tag: 'INVESTING', t: 'Aktiviti pelaburan', b: 'Beli / jual aset jangka panjang: mesin, kilang, tanah (capex).', k: 2, c: c.elec },
        { n: '03', tag: 'FINANCING', t: 'Aktiviti pembiayaan', b: 'Pinjam & bayar balik pinjaman, terbit saham, bayar dividen.', k: 3, c: c.violet }]
      }),
      L.scene({
        label: 'CONTOH ABC', cues: [
          ['Lihat penyata aliran tunai ringkas ABC Berhad.', "Look at ABC Berhad's simplified cash flow statement."],
          ['Tunai bersih daripada operasi ialah RM70 juta. Positif, dan lebih tinggi daripada untung bersih RM57 juta.', 'Net cash from operations is RM70 million. Positive, and higher than net profit of RM57 million.'],
          ['Tunai bersih untuk pelaburan ialah negatif RM30 juta, kerana syarikat membeli mesin baharu. Ini tidak semestinya buruk — syarikat sedang melabur untuk masa depan.', 'Net cash used in investing is negative RM30 million, because the company bought new machinery. This is not necessarily bad — the company is investing for the future.'],
          ['Tunai bersih untuk pembiayaan ialah negatif RM34 juta: RM24 juta dividen kepada pemegang saham, dan RM10 juta bayaran balik pinjaman.', 'Net cash used in financing is negative RM34 million: RM24 million of dividends to shareholders, and RM10 million of loan repayments.'],
          ['Hasilnya, tunai syarikat bertambah RM6 juta dalam tahun tersebut.', "As a result, the company's cash increased by RM6 million during the year."]],
        build(S, C, H) {
          H.head(S, 'ABC BERHAD · ALIRAN TUNAI (RINGKAS)', 'Membaca penyata aliran tunai', S.at(0, -.3));
          H.fs(S, { x: 60, y: 170, w: 1100, h: 560, title: 'RM JUTA · DIPERMUDAHKAN · ILUSTRASI', at: S.at(0, .2), rh: 50, fs: 24, rows: [
            { l: 'Tunai bersih daripada operasi', v: '70', tot: 1, c: c.bull, k: 1 },
            { l: 'Beli mesin & peralatan (capex)', v: '(30)', ind: 1, k: 2 }, { l: 'Tunai bersih untuk pelaburan', v: '(30)', tot: 1, c: c.elec, k: 2, d: 1 },
            { l: 'Dividen dibayar', v: '(24)', ind: 1, k: 3 }, { l: 'Bayar balik pinjaman (bersih)', v: '(10)', ind: 1, k: 3, d: 1.5 }, { l: 'Tunai bersih untuk pembiayaan', v: '(34)', tot: 1, c: c.violet, k: 3, d: 3 },
            { l: 'Perubahan bersih tunai', v: '6', tot: 1, c: c.amber, k: 4 }] });
          const p = H.panel(S, 1190, 170, 670, 560, 'TAFSIRAN', S.at(1, -.2));
          S.bullets([{ t: 'Operasi +70 > untung bersih 57 ✓', c: c.bull }, { t: 'Pelaburan −30: melabur untuk masa depan', c: c.elec }, { t: 'Pembiayaan −34: dividen & bayar hutang', c: c.violet }, { t: '70 − 30 − 34 = +6', c: c.amber }], 28, 74, 610, [S.at(1, .5), S.at(2, .5), S.at(3, .5), S.at(4)], { size: 24, parent: p });
        }
      }),
      L.table({
        label: 'POSITIF VS NEGATIF', kicker: 'TANDA + DAN −', title: 'Positif tidak selalu baik, negatif tidak selalu buruk', colw: ['18%', '41%', '41%'], fs: 22,
        cues: [
          ['Jadi, adakah aliran tunai negatif sentiasa buruk? Tidak. Ia bergantung pada bahagian mana.', 'So, is negative cash flow always bad? No. It depends on which section.'],
          ['Bagi operasi, positif secara konsisten adalah petanda sihat. Negatif berulang kali perlu disiasat — perniagaan mungkin tidak menjana tunai.', 'For operations, consistently positive is a healthy sign. Repeatedly negative needs investigating — the business may not be generating cash.'],
          ['Bagi pelaburan, negatif biasanya bermaksud syarikat membeli aset untuk berkembang. Positif mungkin bermaksud syarikat menjual aset — semak sebabnya.', 'For investing, negative usually means the company is buying assets to grow. Positive may mean the company is selling assets — check the reason.'],
          ['Bagi pembiayaan, negatif boleh bermaksud membayar hutang atau dividen. Positif bermaksud syarikat mendapat dana baharu — melalui pinjaman atau terbitan saham.', 'For financing, negative can mean repaying debt or paying dividends. Positive means the company raised new funds — through borrowing or issuing shares.']],
        cols: ['Bahagian', 'Positif (+)', 'Negatif (−)'], colColor: [null, '#26a69a', '#ef5350'],
        rows: [['Operasi', 'Perniagaan menjana tunai — sihat jika konsisten', 'Perlu disiasat jika berulang'], ['Pelaburan', 'Jual aset — semak sebabnya', 'Beli aset untuk berkembang (capex)'], ['Pembiayaan', 'Dana baharu: pinjaman / terbitan saham', 'Bayar hutang atau dividen']],
        rowK: [1, 2, 3], note: { t: 'Baca setiap bahagian dalam konteks — dan lihat trend beberapa tahun.', k: 3, d: 4, y: 500 }
      }),
      L.scene({
        label: 'UNTUNG VS TUNAI', cues: [
          ['Sekarang, kembali kepada Syarikat GHI. Mengapa untung RM40 juta, tetapi tunai operasi negatif?', 'Now, back to Company GHI. Why is profit RM40 million, but operating cash flow negative?'],
          ['Pertama, susut nilai ialah perbelanjaan bukan tunai. Ia mengurangkan untung tetapi tiada wang keluar, jadi ia ditambah semula: tambah RM5 juta.', 'First, depreciation is a non-cash expense. It reduces profit but no cash leaves, so it is added back: plus RM5 million.'],
          ['Kedua, penghutang meningkat RM45 juta. Jualan sudah direkod sebagai revenue, tetapi pelanggan belum membayar.', 'Second, receivables increased by RM45 million. Sales were recorded as revenue, but customers have not paid.'],
          ['Ketiga, inventori meningkat RM10 juta — tunai digunakan untuk membeli stok yang belum dijual.', 'Third, inventory increased by RM10 million — cash was used to buy stock that has not been sold.'],
          ['Hasilnya: 40 tambah 5, tolak 45, tolak 10, bersamaan negatif RM10 juta.', 'The result: 40 plus 5, minus 45, minus 10, equals negative RM10 million.'],
          ['Sekali-sekala ini boleh berlaku semasa syarikat berkembang. Tetapi jika tunai operasi kekal jauh di bawah untung bersih tahun demi tahun, itu petanda amaran.', 'Occasionally this can happen while a company is growing. But if operating cash flow stays far below net profit year after year, that is a warning sign.']],
        build(S, C, H) {
          H.head(S, 'UNTUNG BERSIH VS TUNAI OPERASI', 'Mengapa untung tidak sama dengan tunai', S.at(0, -.3));
          H.waterfall(S, { x: 60, y: 170, w: 1100, h: 560, title: 'SYARIKAT GHI · RM JUTA · DIPERMUDAHKAN · ILUSTRASI', at: S.at(0, .2), max: 55, min: -15, gap: 30, items: [
            { l: 'Untung bersih', v: 40, tot: 1, c: c.bull, k: 0, d: 1 }, { l: 'Susut nilai', v: 5, k: 1 }, { l: 'Penghutang ▲', v: -45, k: 2 }, { l: 'Inventori ▲', v: -10, k: 3 }, { l: 'Tunai operasi', v: -10, tot: 1, c: c.bear, k: 4, d: .5 }] });
          const p = H.panel(S, 1190, 170, 670, 560, 'TUNAI OPERASI', S.at(4, -.3));
          S.el('<div style="font:500 28px JBM;color:#dfe6f0;line-height:1.8">40 + 5 − 45 − 10</div><div style="font:800 64px JBM;color:#ef5350;margin-top:10px">= −10</div>', { x: 30, y: 80, parent: p }, { at: S.at(4) });
          S.el('<div class="body" style="font-size:22px;color:#9aa8be">Sekali-sekala: mungkin kerana berkembang.<br><span style="color:#e8b44c">Berulang tahun demi tahun: petanda amaran.</span></div>', { x: 30, y: 330, w: 610, parent: p }, { at: S.at(5) });
        }
      }),
      L.scene({
        label: 'APA ITU HUTANG', cues: [
          ['Sekarang, hutang. Dalam kunci kira-kira, liabiliti ialah semua yang syarikat berhutang kepada pihak lain.', "Now, debt. In the balance sheet, liabilities are everything the company owes to others."],
          ['Tetapi tidak semua liabiliti dikenakan faedah. Contohnya, pemiutang perdagangan ialah wang yang perlu dibayar kepada pembekal, biasanya tanpa faedah.', 'But not all liabilities carry interest. For example, trade payables are money owed to suppliers, usually without interest.'],
          ['Hutang berfaedah, atau borrowings, termasuk pinjaman bank, bon dan sukuk. Inilah yang biasanya dimaksudkan apabila kita bercakap tentang hutang syarikat.', 'Interest-bearing debt, or borrowings, includes bank loans, bonds and sukuk. This is usually what we mean when we talk about company debt.'],
          ['Bagi ABC Berhad: jumlah liabiliti RM220 juta, yang mana RM120 juta ialah pinjaman berfaedah, dan RM100 juta ialah pemiutang dan liabiliti lain.', 'For ABC Berhad: total liabilities are RM220 million, of which RM120 million is interest-bearing borrowings, and RM100 million is payables and other liabilities.']],
        build(S, C, H) {
          H.head(S, 'HUTANG SYARIKAT', 'Jumlah liabiliti vs hutang berfaedah', S.at(0, -.3));
          H.split(S, { x: 60, y: 170, w: 1800, h: 260, title: 'ABC BERHAD · JUMLAH LIABILITI RM220 JUTA · ILUSTRASI', at: S.at(0, .2), parts: [{ l: 'Pinjaman berfaedah (borrowings)', s: 'RM120 juta · pinjaman bank, bon, sukuk', v: 120 / 220, c: c.bear, k: 2 }, { l: 'Pemiutang & lain-lain', s: 'RM100 juta · biasanya tanpa faedah', v: 100 / 220, c: c.dim, k: 1 }] });
          S.bullets([{ t: 'Liabiliti = semua yang dihutang kepada pihak lain', c: c.amber }, { t: 'Pemiutang perdagangan: biasanya tanpa faedah', c: c.dim }, { t: 'Hutang berfaedah: pinjaman bank, bon, sukuk', c: c.bear }], 60, 470, 1780, [S.at(0, 1), S.at(1), S.at(2)], { size: 27 });
        }
      }),
      L.scene({
        label: 'DEBT-TO-EQUITY', cues: [
          ['Nisbah yang biasa digunakan untuk mengukur hutang ialah debt-to-equity, atau D/E: jumlah pinjaman berfaedah dibahagi ekuiti pemegang saham.', 'A common ratio to measure debt is debt-to-equity, or D E: total interest-bearing borrowings divided by shareholders\' equity.'],
          ['Bagi ABC Berhad: 120 dibahagi 483, bersamaan 0.25 kali. Ini bermakna bagi setiap RM1 ekuiti, syarikat meminjam kira-kira 25 sen.', 'For ABC Berhad: 120 divided by 483, equals 0.25 times. This means that for every RM1 of equity, the company has borrowed about 25 sen.'],
          ['Sesetengah penganalisis menggunakan gearing bersih — iaitu pinjaman tolak tunai, dibahagi ekuiti. Dengan tunai RM60 juta: 120 tolak 60, dibahagi 483, bersamaan 0.12 kali.', "Some analysts use net gearing — borrowings minus cash, divided by equity. With cash of RM60 million: 120 minus 60, divided by 483, equals 0.12 times."],
          ['Definisi boleh berbeza antara sumber. Ada yang menggunakan jumlah liabiliti. Sentiasa semak definisi yang digunakan sebelum membandingkan.', 'Definitions can differ between sources. Some use total liabilities. Always check the definition being used before comparing.']],
        build(S, C, H) {
          H.head(S, 'MENGUKUR HUTANG', 'Debt-to-equity & gearing bersih', S.at(0, -.3));
          H.formula(S, { x: 60, y: 170, w: 1800, t: 'D/E = Pinjaman Berfaedah ÷ Ekuiti Pemegang Saham', at: S.at(0) });
          H.calc(S, { x: 60, y: 320, w: 1180, h: 330, title: 'ABC BERHAD · RM JUTA · ILUSTRASI', at: S.at(1, -.3), fs: 28, lh: 58, lines: [{ t: 'D/E           120 ÷ 483        = <span class="em">0.25x</span>', k: 1 }, { t: '              ≈ 25 sen pinjaman bagi setiap RM1 ekuiti', k: 1, d: 3, fs: 22, c: '#9aa8be' }, { t: 'Gearing bersih (120 − 60) ÷ 483 = <span class="em">0.12x</span>', k: 2, d: 2 }, { t: 'Jika guna jumlah liabiliti: 220 ÷ 483 = 0.46x', k: 3, c: '#9aa8be', fs: 24 }] });
          const p = H.panel(S, 1270, 320, 590, 330, 'PENTING', S.at(3, -.3));
          S.el('<div class="body" style="font-size:24px">Definisi berbeza antara sumber & platform.<br><br><span style="color:#e8b44c">Semak definisi sebelum membandingkan.</span></div>', { x: 28, y: 76, w: 530, parent: p }, { at: S.at(3, .5) });
        }
      }),
      L.scene({
        label: 'RISIKO HUTANG', cues: [
          ['Hutang tidak semestinya buruk. Ia boleh membiayai pertumbuhan dan meningkatkan pulangan pemegang saham.', 'Debt is not necessarily bad. It can fund growth and increase returns to shareholders.'],
          ['Tetapi hutang berlebihan meningkatkan risiko kewangan. Faedah mesti dibayar, sama ada syarikat untung atau tidak.', 'But excessive debt increases financial risk. Interest must be paid, whether the company is profitable or not.'],
          ['Jika kadar faedah naik, kos pembiayaan meningkat. Pinjaman yang matang juga perlu dibayar atau dibiayai semula, dan ini lebih sukar ketika keadaan ekonomi lemah.', 'If interest rates rise, finance costs increase. Maturing loans must also be repaid or refinanced, which is harder when economic conditions are weak.'],
          ['Satu cara mudah menilai keupayaan membayar faedah ialah nisbah perlindungan faedah: untung operasi dibahagi kos pembiayaan. ABC Berhad: 80 dibahagi 5, iaitu 16 kali.', 'A simple way to assess the ability to pay interest is the interest coverage ratio: operating profit divided by finance costs. ABC Berhad: 80 divided by 5, which is 16 times.'],
          ['Bandingkan dengan syarikat yang untung operasinya RM20 juta tetapi faedahnya RM15 juta: hanya 1.3 kali. Sedikit penurunan untung boleh menyukarkan bayaran faedah.', 'Compare with a company whose operating profit is RM20 million but interest is RM15 million: only 1.3 times. A small drop in profit could make interest payments difficult.']],
        build(S, C, H) {
          H.head(S, 'RISIKO HUTANG BERLEBIHAN', 'Hutang: alat yang perlu diurus', S.at(0, -.3));
          S.bullets([{ t: 'Boleh membiayai pertumbuhan', c: c.bull }, { t: 'Faedah wajib dibayar — untung atau rugi', c: c.bear }, { t: 'Kadar faedah naik → kos pembiayaan naik', c: c.bear }, { t: 'Risiko pembiayaan semula semasa ekonomi lemah', c: c.bear }], 60, 175, 840, [S.at(0, .5), S.at(1), S.at(2), S.at(2, 3)], { size: 26 });
          H.formula(S, { x: 940, y: 170, w: 920, t: 'Perlindungan Faedah = Untung Operasi ÷ Kos Pembiayaan', fs: 26, at: S.at(3) });
          H.bars(S, { x: 940, y: 300, w: 920, h: 420, title: 'NISBAH PERLINDUNGAN FAEDAH (KALI) · ILUSTRASI', at: S.at(3, .5), horizontal: true, lw: 280, max: 18, gap: 60, items: [{ l: 'ABC · 80 ÷ 5', v: 16, txt: '16.0x', c: c.bull, k: 3, d: 2 }, { l: 'Syarikat lain · 20 ÷ 15', v: 1.33, txt: '1.3x', c: c.bear, k: 4, d: 1 }] });
        }
      }),
      L.mistakes({
        title: 'Elakkan kesilapan ini',
        cues: [
          ['Beberapa kesilapan biasa.', 'A few common mistakes.'],
          ['Satu, menilai syarikat berdasarkan untung bersih sahaja, tanpa menyemak tunai operasi.', 'One, judging a company on net profit alone, without checking operating cash flow.'],
          ['Dua, menganggap semua aliran tunai negatif itu buruk. Capex untuk berkembang biasanya menyebabkan aliran tunai pelaburan negatif.', 'Two, assuming all negative cash flow is bad. Capex for growth usually makes investing cash flow negative.'],
          ['Tiga, mencampur adukkan jumlah liabiliti dengan hutang berfaedah.', 'Three, mixing up total liabilities with interest-bearing debt.'],
          ['Empat, membandingkan D/E antara sektor yang sangat berbeza, seperti bank, utiliti dan teknologi. Struktur modal setiap industri berbeza.', 'Four, comparing D E across very different sectors, such as banks, utilities and technology. Each industry has a different capital structure.']],
        items: [{ t: 'Lihat untung bersih sahaja', f: 'Sentiasa banding dengan tunai operasi.', k: 1 }, { t: 'Semua aliran tunai negatif = buruk', f: 'Fahami bahagian & sebabnya — capex boleh positif untuk masa depan.', k: 2 },
        { t: 'Keliru jumlah liabiliti vs hutang berfaedah', f: 'Semak definisi D/E yang digunakan.', k: 3 }, { t: 'Banding D/E merentas sektor berbeza', f: 'Banding dalam industri yang sama.', k: 4 }]
      }),
      L.summary({
        title: 'Aliran tunai & hutang — apa yang perlu diingat',
        cues: [
          ['Ringkasnya.', 'To summarise.'],
          ['Penyata aliran tunai mempunyai tiga bahagian: operasi, pelaburan dan pembiayaan. Tanda positif atau negatif mesti dibaca mengikut konteks.', 'The cash flow statement has three sections: operating, investing and financing. Positive or negative signs must be read in context.'],
          ['Untung bersih tidak sama dengan tunai operasi. Hutang berfaedah diukur menggunakan nisbah seperti D/E dan perlindungan faedah.', 'Net profit is not the same as operating cash flow. Interest-bearing debt is measured with ratios such as D E and interest coverage.'],
          ['Dalam video seterusnya, kita gabungkan semuanya dengan ROE dan aliran tunai bebas.', 'In the next video, we bring it all together with ROE and free cash flow.']],
        points: [{ t: 'Operasi · pelaburan · pembiayaan', k: 1 }, { t: '+ / − mesti dibaca dalam konteks', k: 1, d: 3 }, { t: 'Untung bersih ≠ tunai operasi', k: 2 }, { t: 'Liabiliti ≠ hutang berfaedah', k: 2, d: 2 }, { t: 'D/E = pinjaman ÷ ekuiti', k: 2, d: 3.5 }, { t: 'Perlindungan faedah = untung operasi ÷ faedah', k: 2, d: 5 }],
        big: { t: 'Untung ialah pendapat; <span style="color:#e8b44c">tunai</span> ialah fakta yang perlu disemak.', k: 3, y: 520 }
      }),
      L.refs({ items: [L.REF.mfrs, ['MASB — MFRS 107 Statement of Cash Flows', 'masb.org.my'], ['MASB — MFRS 9 Financial Instruments (borrowings)', 'masb.org.my'], L.REF.bnm, L.REF.bursaAnn, L.REF.cfa] }),
      L.disclaimer({ next: 'Seterusnya: Video 06 — ROE & Kesihatan Kewangan' })
    ]
  });
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
