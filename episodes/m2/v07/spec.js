/* CMI Equity Series · Modul 2 — VIDEO 07: Dividen & Dividend Yield (Subtopik 5) */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('../_lib.js');
  const c = L.col;
  const EPISODE = L.EP({
    id: 'm2/v07', video: 'VIDEO 07', title: 'Dividen & Dividend Yield',
    scenes: [
      L.scene({
        label: 'HOOK', cues: [
          ['Anda menemui saham dengan dividend yield 10 peratus. Jauh lebih tinggi daripada kebanyakan simpanan tetap.', 'You find a stock with a 10 percent dividend yield. Far higher than most fixed deposits.'],
          ['Kedengaran seperti peluang yang sangat baik.', 'It sounds like a great opportunity.'],
          ['Tetapi yield itu tinggi kerana harga saham telah jatuh separuh — dan syarikat membayar dividen melebihi untungnya.', 'But the yield is high because the share price has halved — and the company is paying out more than it earns.'],
          ['Adakah dividen itu akan berterusan? Dalam video ini, kita belajar cara menilainya.', 'Will that dividend continue? In this video, we learn how to assess it.']],
        build(S, C, H) {
          S.el('<div class="ptitle">SYARIKAT Z · ILUSTRASI</div><div style="font:500 24px Inter;color:#9aa8be;margin-top:30px">Dividend yield</div><div style="font:800 140px JBM;color:#26a69a">10%</div>', { x: 560, y: 80, w: 800, h: 420, cls: 'panel', style: 'padding:36px;text-align:center' }, { at: S.at(0, .2) });
          H.tag(S, 'HARGA JATUH 50%', 600, 540, S.at(2), c.bear, { fs: 20 }); H.tag(S, 'BAYARAN &gt; UNTUNG', 1000, 540, S.at(2, 2), c.bear, { fs: 20 });
          S.el('<div style="font:700 34px Inter;color:#e8b44c;text-align:center;width:1920px">Mampan atau perangkap?</div>', { x: 0, y: 620 }, { at: S.at(3) });
        }
      }),
      L.title({
        kicker: 'VIDEO 07 · MODUL 2 · COMPANY ANALYSIS', title: 'Dividen & Dividend Yield', sub: 'DPS · Cara menerima dividen · Dividend yield · Payout ratio · Kemampanan',
        cues: [
          ['Selamat datang ke Video 07: Dividen dan Dividend Yield.', 'Welcome to Video 07: Dividends and Dividend Yield.'],
          ['Kita akan memahami apa itu dividen, mengapa syarikat membayarnya, dan bagaimana pemegang saham menerimanya.', 'We will understand what a dividend is, why companies pay it, and how shareholders receive it.'],
          ['Kemudian kita mengira dividend yield dan payout ratio, dan membezakan dividen yang mampan daripada yang berisiko.', 'Then we calculate dividend yield and payout ratio, and distinguish sustainable dividends from risky ones.']],
        obj: [{ t: 'Maksud dividen & DPS', k: 1 }, { t: 'Cara pemegang saham menerima dividen', k: 1, d: 3 }, { t: 'Dividend yield & payout ratio', k: 2 }, { t: 'Dividen mampan vs berisiko', k: 2, d: 3 }],
        art(S, C, H) { [0, 1, 2, 3].forEach(i => S.el('', { x: 1320 + i * 130, y: 560 - i * 40, w: 90, h: 140 + i * 40, style: 'background:#26a69a;opacity:.75;border-radius:3px' }, { at: S.at(0, .6 + i * .2), dy: 20 })); }
      }),
      L.bullets({
        label: 'APA ITU DIVIDEN', kicker: 'APA ITU DIVIDEN', title: 'Bahagian untung yang diagihkan kepada pemegang saham',
        cues: [
          ['Dividen ialah sebahagian daripada untung syarikat yang diagihkan kepada pemegang saham, biasanya dalam bentuk tunai.', "A dividend is a portion of the company's profit that is distributed to shareholders, usually in cash."],
          ['Dividen diputuskan oleh lembaga pengarah. Ia tidak wajib, dan tidak dijamin — jumlahnya boleh dinaikkan, dikurangkan atau dihentikan.', 'Dividends are decided by the board of directors. They are not compulsory, and not guaranteed — the amount can be raised, cut or stopped.'],
          ['Jenis biasa termasuk dividen interim, dividen akhir, dan dividen khas yang biasanya sekali sahaja.', 'Common types include interim dividends, final dividends, and special dividends, which are usually one-off.'],
          ['Mengapa syarikat membayar dividen? Untuk memberi pulangan kepada pemegang saham, terutamanya apabila syarikat menjana lebih banyak tunai daripada yang diperlukan untuk berkembang.', 'Why do companies pay dividends? To return cash to shareholders, especially when the company generates more cash than it needs to grow.'],
          ['Syarikat yang sedang berkembang pesat mungkin memilih untuk menyimpan untung bagi melabur semula. Itu juga keputusan yang sah.', 'A fast-growing company may choose to retain profits for reinvestment. That is also a legitimate decision.']],
        items: [{ t: 'Sebahagian untung diagihkan kepada pemegang saham', c: c.bull, k: 0, d: .5 }, { t: 'Diputuskan lembaga pengarah — tidak dijamin', c: c.bear, k: 1 }, { t: 'Interim · akhir · khas (biasanya sekali sahaja)', c: c.amber, k: 2 }, { t: 'Pulangan tunai apabila tunai melebihi keperluan', c: c.bull, k: 3 }, { t: 'Syarikat berkembang mungkin melabur semula', c: c.elec, k: 4 }],
        side(S, C, H) {
          S.flow([{ id: 'a', x: 1250, y: 150, w: 520, h: 100, t: 'UNTUNG BERSIH', s: 'ABC Berhad · RM57 juta', c: c.bull, at: S.at(0, 1), fs: 24 },
          { id: 'b', x: 1170, y: 360, w: 300, h: 110, t: 'DIVIDEN', s: 'RM24 juta', c: c.amber, at: S.at(0, 2), fs: 24 },
          { id: 'd', x: 1550, y: 360, w: 300, h: 110, t: 'DISIMPAN', s: 'RM33 juta · labur semula', c: c.elec, at: S.at(0, 2.6), fs: 24 }],
            [{ f: 'a', to: 'b', at: S.at(0, 1.8), c: c.amber }, { f: 'a', to: 'd', at: S.at(0, 2.4), c: c.elec }]);
        }
      }),
      L.scene({
        label: 'DPS', cues: [
          ['Dividen biasanya diumumkan sebagai dividen sesaham, atau DPS — dividend per share — dalam sen.', 'Dividends are usually announced as dividend per share, or D P S, in sen.'],
          ['ABC Berhad mempunyai 400 juta saham, dan membayar jumlah dividen RM24 juta bagi tahun kewangan. DPS: 24 juta dibahagi 400 juta, bersamaan 6 sen.', 'ABC Berhad has 400 million shares, and pays total dividends of RM24 million for the financial year. D P S: 24 million divided by 400 million, equals 6 sen.'],
          ['Ia dibayar dalam dua bahagian: dividen interim 2.5 sen, dan dividen akhir 3.5 sen.', 'It is paid in two parts: an interim dividend of 2.5 sen, and a final dividend of 3.5 sen.'],
          ['Jika anda memegang 1,000 saham, iaitu 10 lot, anda menerima 1,000 darab 6 sen, bersamaan RM60 untuk tahun itu.', 'If you hold 1,000 shares, which is 10 lots, you receive 1,000 times 6 sen, equals RM60 for the year.']],
        build(S, C, H) {
          H.head(S, 'DIVIDEND PER SHARE', 'DPS — dividen bagi setiap saham', S.at(0, -.3));
          H.formula(S, { x: 60, y: 170, w: 1800, t: 'DPS = Jumlah Dividen ÷ Bilangan Saham', at: S.at(0, .5) });
          H.calc(S, { x: 60, y: 320, w: 1100, h: 400, title: 'ABC BERHAD · FY · ILUSTRASI', at: S.at(1, -.3), fs: 28, lh: 60, lines: [{ t: 'RM24,000,000 ÷ 400,000,000 = <span class="em">6 sen</span>', k: 1, d: 2 }, { t: 'Interim  2.5 sen + Akhir 3.5 sen = 6 sen', k: 2 }, { t: '1,000 saham (10 lot) × 6 sen', k: 3 }, { t: '= <span class="em">RM60</span> setahun', k: 3, d: 2 }] });
          const p = H.panel(S, 1190, 320, 670, 400, 'NOTA', S.at(3, -.3));
          S.bullets([{ t: '1 lot di Bursa = 100 saham', c: c.amber }, { t: 'DPS diumumkan dalam sen', c: c.amber }], 28, 74, 610, [S.at(3, .5), S.at(3, 1.5)], { size: 25, parent: p });
        }
      }),
      L.scene({
        label: 'CARA MENERIMA', cues: [
          ['Bagaimana pemegang saham menerima dividen? Terdapat beberapa tarikh penting dalam pengumuman dividen.', 'How do shareholders receive dividends? There are several important dates in a dividend announcement.'],
          ['Pertama, tarikh pengumuman. Kemudian tarikh kelayakan, atau entitlement date — pemegang saham yang tercatat dalam rekod pada tarikh ini layak menerima dividen.', 'First, the announcement date. Then the entitlement date — shareholders on record on this date are entitled to the dividend.'],
          ['Disebabkan penyelesaian dagangan T tambah 2, tarikh ex biasanya satu hari pasaran sebelum tarikh kelayakan. Untuk layak, anda perlu membeli sebelum tarikh ex.', 'Because of T plus 2 trade settlement, the ex-date is usually one market day before the entitlement date. To qualify, you need to buy before the ex-date.'],
          ['Pada tarikh bayaran, dividen dikreditkan terus ke akaun bank yang didaftarkan dengan akaun CDS anda, melalui perkhidmatan eDividend.', 'On the payment date, the dividend is credited directly to the bank account registered with your C D S account, through the eDividend service.'],
          ['Perhatikan juga: pada tarikh ex, harga saham sering terlaras turun, lebih kurang sebanyak dividen. Jadi dividen bukan wang percuma.', 'Note too: on the ex-date, the share price often adjusts down by roughly the dividend amount. So a dividend is not free money.']],
        build(S, C, H) {
          H.head(S, 'TARIKH PENTING', 'Bagaimana dividen sampai kepada anda', S.at(0, -.3));
          const st = [['Pengumuman', 'Lembaga umum DPS & tarikh', c.elec, 1, 0], ['Tarikh ex', 'Beli SEBELUM tarikh ini', c.amber, 2, 0], ['Tarikh kelayakan', 'Rekod pemegang saham', c.violet, 1, 2.5], ['Tarikh bayaran', 'Dikredit ke bank (eDividend)', c.bull, 3, 0]];
          S.flow(st.map((s, i) => ({ id: 'n' + i, x: 60 + i * 460, y: 220, w: 400, h: 170, t: s[0], s: s[1], c: s[2], at: S.at(s[3], s[4]), fs: 28 })), [{ f: 'n0', to: 'n1', at: S.at(2, .3) }, { f: 'n1', to: 'n2', at: S.at(2, .6) }, { f: 'n2', to: 'n3', at: S.at(3, .2) }]);
          H.tag(S, 'T+2 → TARIKH EX ≈ 1 HARI PASARAN SEBELUM TARIKH KELAYAKAN', 60, 430, S.at(2, 2), c.amber);
          S.el('<div class="body" style="font-size:26px;color:#9aa8be">Pada tarikh ex, harga sering terlaras turun lebih kurang sebanyak dividen — <span style="color:#e8b44c">dividen bukan wang percuma.</span></div>', { x: 60, y: 520, w: 1800 }, { at: S.at(4) });
        }
      }),
      L.scene({
        label: 'DIVIDEND YIELD', cues: [
          ['Sekarang, dividend yield — pulangan dividen berbanding harga saham.', 'Now, dividend yield — the dividend return relative to the share price.'],
          ['Formulanya: DPS bagi tempoh 12 bulan, dibahagi harga saham semasa, darab 100 peratus.', 'The formula: D P S for a 12-month period, divided by the current share price, times 100 percent.'],
          ['ABC Berhad: DPS 6 sen, harga saham RM2.00. Yield: 6 dibahagi 200 sen, bersamaan 3 peratus.', 'ABC Berhad: D P S of 6 sen, share price RM2.00. Yield: 6 divided by 200 sen, equals 3 percent.'],
          ['Pastikan tempoh dividen betul. Jangan darab dividen interim seolah-olah ia dibayar sepanjang tahun, dan jangan anggap dividen khas akan berulang.', 'Make sure the dividend period is correct. Do not multiply an interim dividend as if it is paid all year, and do not assume a special dividend will repeat.'],
          ['Ingat juga, yield berubah apabila harga berubah. Jika harga naik kepada RM2.40, yield menjadi 2.5 peratus, walaupun dividen tidak berubah.', 'Remember too, yield changes when price changes. If the price rises to RM2.40, the yield becomes 2.5 percent, even though the dividend is unchanged.']],
        build(S, C, H) {
          H.head(S, 'DIVIDEND YIELD (DY)', 'Pulangan dividen berbanding harga', S.at(0, -.3));
          H.formula(S, { x: 60, y: 170, w: 1800, t: 'DY = DPS (12 bulan) ÷ Harga Saham × 100%', at: S.at(1) });
          H.calc(S, { x: 60, y: 320, w: 1000, h: 300, title: 'ABC BERHAD · ILUSTRASI', at: S.at(2, -.3), fs: 30, lh: 62, lines: [{ t: 'DPS 6 sen ÷ harga 200 sen', k: 2 }, { t: '<span class="em">DY = 3.0%</span>', k: 2, d: 2 }, { t: 'Jika harga RM2.40: 6 ÷ 240 = 2.5%', k: 4, d: 1, c: '#9aa8be', fs: 25 }] });
          const p = H.panel(S, 1090, 320, 770, 300, 'TEMPOH YANG BETUL', S.at(3, -.3));
          S.bullets([{ t: 'Gunakan dividen 12 bulan / tahun kewangan', c: c.bull }, { t: 'Jangan darab dividen interim', c: c.bear }, { t: 'Dividen khas ≠ berulang', c: c.bear }], 28, 74, 710, [S.at(3, .3), S.at(3, 2), S.at(3, 4.5)], { size: 25, parent: p });
        }
      }),
      L.scene({
        label: 'PAYOUT RATIO', cues: [
          ['Seterusnya, dividend payout ratio: berapa peratus daripada untung yang dibayar sebagai dividen.', 'Next, the dividend payout ratio: what percentage of profit is paid out as dividends.'],
          ['Formulanya: DPS dibahagi EPS, iaitu untung sesaham, darab 100 peratus. Atau, jumlah dividen dibahagi untung bersih.', 'The formula: D P S divided by E P S, or earnings per share, times 100 percent. Or, total dividends divided by net profit.'],
          ['EPS ABC Berhad ialah 57 juta dibahagi 400 juta saham, iaitu 14.25 sen. Payout: 6 dibahagi 14.25, bersamaan 42.1 peratus. Atau: 24 dibahagi 57 — hasil yang sama.', "ABC Berhad's E P S is 57 million divided by 400 million shares, which is 14.25 sen. Payout: 6 divided by 14.25, equals 42.1 percent. Or: 24 divided by 57 — the same result."],
          ['Payout di bawah 100 peratus bermakna dividen dibiayai oleh untung tahun semasa, dan selebihnya disimpan.', 'A payout below 100 percent means the dividend is covered by current-year profit, with the rest retained.'],
          ['Payout melebihi 100 peratus bermakna syarikat membayar lebih daripada untungnya — mungkin daripada rizab atau pinjaman. Ia mungkin tidak boleh berterusan lama.', 'A payout above 100 percent means the company is paying more than it earns — possibly from reserves or borrowings. It may not be able to continue for long.']],
        build(S, C, H) {
          H.head(S, 'DIVIDEND PAYOUT RATIO', 'Berapa banyak untung yang diagihkan', S.at(0, -.3));
          H.formula(S, { x: 60, y: 170, w: 1800, t: 'Payout = DPS ÷ EPS × 100%  =  Jumlah Dividen ÷ Untung Bersih × 100%', fs: 34, at: S.at(1) });
          H.calc(S, { x: 60, y: 320, w: 1000, h: 300, title: 'ABC BERHAD · ILUSTRASI', at: S.at(2, -.3), fs: 28, lh: 60, lines: [{ t: 'EPS = 57j ÷ 400j saham = 14.25 sen', k: 2 }, { t: 'Payout = 6 ÷ 14.25 = <span class="em">42.1%</span>', k: 2, d: 3 }, { t: 'Semak: 24 ÷ 57 = 42.1% ✓', k: 2, d: 6, c: '#26a69a' }] });
          H.split(S, { x: 1090, y: 320, w: 770, h: 300, title: 'UNTUNG BERSIH RM57 JUTA', at: S.at(3, -.3), parts: [{ l: 'Dividen 42%', s: 'RM24j', v: .421, c: c.amber, k: 3 }, { l: 'Disimpan 58%', s: 'RM33j', v: .579, c: c.elec, k: 3, d: .6 }] });
          H.tag(S, 'PAYOUT &gt; 100% → BAYAR LEBIH DARIPADA UNTUNG · SEMAK KEMAMPANAN', 60, 660, S.at(4), c.bear);
        }
      }),
      L.table({
        label: 'MAMPAN VS BERISIKO', kicker: 'MAMPAN ATAU TIDAK?', title: 'ABC Berhad vs Syarikat Z', colw: ['34%', '33%', '33%'], fs: 23,
        cues: [
          ['Mari bandingkan dividen ABC Berhad dengan Syarikat Z dari awal video tadi.', "Let's compare ABC Berhad's dividend with Company Z from the start of the video."],
          ['Syarikat Z mempunyai EPS 5 sen, tetapi membayar DPS 8 sen. Payout: 160 peratus.', 'Company Z has E P S of 5 sen, but pays a D P S of 8 sen. Payout: 160 percent.'],
          ['Aliran tunai bebasnya negatif, dan hutangnya meningkat. Dividen sebahagiannya dibiayai oleh pinjaman.', 'Its free cash flow is negative, and its debt is rising. The dividend is partly funded by borrowing.'],
          ['Harga sahamnya jatuh daripada RM1.60 kepada 80 sen. Yield naik daripada 5 kepada 10 peratus — bukan kerana dividen meningkat, tetapi kerana harga runtuh.', 'Its share price fell from RM1.60 to 80 sen. The yield rose from 5 to 10 percent — not because the dividend increased, but because the price collapsed.'],
          ['Inilah yang dipanggil perangkap yield, atau yield trap. Jika dividen dipotong, yield yang tinggi itu boleh hilang.', 'This is what is called a yield trap. If the dividend is cut, that high yield can disappear.']],
        cols: ['Ukuran', 'ABC Berhad', 'Syarikat Z'], colColor: [null, '#26a69a', '#ef5350'],
        rows: [['EPS · DPS', '14.25 sen · 6 sen', '5 sen · 8 sen'], ['Payout ratio', '42%', '160%'], ['FCF vs dividen', 'FCF 40 > dividen 24', 'FCF negatif'], ['Trend hutang', 'Rendah · stabil', 'Meningkat'], ['Dividend yield', '3.0% · harga RM2.00', '10% · harga jatuh ke 80 sen']],
        rowK: [[0, 1], [1, 1.5], [2, 0], [2, 2.5], [3, 1]], note: { t: 'Yield tinggi kerana harga runtuh = amaran, bukan peluang automatik.', k: 4, y: 600 }
      }),
      L.mistakes({
        title: 'Elakkan kesilapan ini',
        cues: [
          ['Beberapa kesilapan biasa tentang dividen.', 'Some common mistakes about dividends.'],
          ['Satu, memilih saham hanya kerana dividend yield tinggi. Semak mengapa yield itu tinggi.', 'One, choosing a stock just because its dividend yield is high. Check why the yield is high.'],
          ['Dua, mengira yield dengan tempoh yang salah — contohnya mendarab dividen interim, atau memasukkan dividen khas sebagai dividen biasa.', 'Two, calculating yield with the wrong period — for example, multiplying an interim dividend, or counting a special dividend as a regular one.'],
          ['Tiga, membeli sejurus sebelum tarikh ex dengan harapan mendapat wang percuma. Harga biasanya terlaras pada tarikh ex.', 'Three, buying just before the ex-date hoping for free money. The price usually adjusts on the ex-date.'],
          ['Empat, mengabaikan payout ratio dan aliran tunai bebas. Dividen yang mampan perlu disokong oleh untung dan tunai.', 'Four, ignoring the payout ratio and free cash flow. A sustainable dividend needs to be backed by profit and cash.']],
        items: [{ t: 'Pilih saham hanya kerana yield tinggi', f: 'Semak mengapa yield tinggi — harga jatuh? untung merosot?', k: 1 }, { t: 'Tempoh dividen yang salah', f: 'Guna 12 bulan · jangan darab interim · asingkan dividen khas.', k: 2 },
        { t: 'Beli sebelum tarikh ex untuk “wang percuma”', f: 'Harga biasanya terlaras pada tarikh ex.', k: 3 }, { t: 'Abaikan payout & FCF', f: 'Dividen mampan disokong untung & tunai.', k: 4 }]
      }),
      L.summary({
        title: 'Dividen — apa yang perlu diingat',
        cues: [
          ['Ringkasnya.', 'To summarise.'],
          ['Dividen ialah agihan untung yang diputuskan oleh lembaga pengarah, dan tidak dijamin. Layak jika membeli sebelum tarikh ex.', 'A dividend is a distribution of profit decided by the board, and it is not guaranteed. You qualify if you buy before the ex-date.'],
          ['Dividend yield ialah DPS 12 bulan dibahagi harga. Payout ratio ialah DPS dibahagi EPS.', 'Dividend yield is 12-month D P S divided by price. Payout ratio is D P S divided by E P S.'],
          ['Yield tinggi tidak semestinya pelaburan yang baik. Dalam video seterusnya, kita belajar EPS dan nisbah P/E untuk menilai harga saham.', 'A high yield is not necessarily a good investment. In the next video, we learn E P S and the P E ratio to assess share valuation.']],
        points: [{ t: 'Dividen tidak dijamin', k: 1 }, { t: 'Beli sebelum tarikh ex untuk layak', k: 1, d: 3 }, { t: 'DY = DPS 12 bulan ÷ harga', k: 2 }, { t: 'Payout = DPS ÷ EPS', k: 2, d: 2.5 }, { t: 'Payout & FCF → kemampanan', k: 3 }, { t: 'Yield tinggi ≠ pelaburan baik', k: 3, d: 2 }],
        big: { t: 'Tanya bukan sahaja <span style="color:#e8b44c">berapa</span> — tetapi <span style="color:#e8b44c">berapa lama</span>.', k: 3, d: 4, y: 520 }
      }),
      L.refs({ items: [['Bursa Malaysia — Main Market Listing Requirements: dividend announcements & entitlement dates', 'bursamalaysia.com'], ['Bursa Malaysia Depository — eDividend', 'bursamalaysia.com'], ['Bursa Malaysia — T+2 settlement & ex-date', 'bursamalaysia.com'], ['MASB — MFRS 133 Earnings per Share', 'masb.org.my'], L.REF.sc, L.REF.cfa] }),
      L.disclaimer({ next: 'Seterusnya: Video 08 — EPS & Nisbah P/E' })
    ]
  });
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
