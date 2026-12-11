/* CMI Equity Series · Module 1 — VIDEO 03: How Profits Are Made
 * Cue = { en: English narration (spoken), t: Malay subtitle (on screen) }. */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('../_lib.js');
  const E = typeof window !== 'undefined' ? window.E : require('../_eq.js');
  const C = E.C, q = (en, t) => ({ en, t });
  // illustrative daily candles for the platform mock (fictional "SAHAM A")
  const CANDLES = (() => { const out = []; let p = 1.80; const d = [.02, .03, -.01, .02, -.02, .01, .03, .02, -.03, -.01, .02, .04, -.02, .01, .02, -.01, .03, .02, -.02, -.03, .01, .02, .03, -.01, .02, .01, -.02, .03, .02, .01]; for (const x of d) { const o = p, c = +(p + x).toFixed(2); out.push([o, Math.max(o, c) + .01, Math.min(o, c) - .01, c]); p = c; } return out; })();
  const EPISODE = Object.assign({}, E.META, {
    splitSubs: 112, id: 'eq03', video: 'VIDEO 03', title: 'How Profits Are Made',
    scenes: [
      /* 1 · HOOK */
      E.price({
        label: 'PEMBUKA', kicker: 'HOOK', title: 'Saham yang sama · keputusan yang berbeza', ptitle: 'SAHAM HIPOTETIKAL · ILUSTRASI', min: 1.6, max: 2.6, step: .2, h: 560, dur: 4,
        pts: [[0, 1.8], [.12, 1.9], [.22, 2.05], [.32, 2.0], [.45, 2.4], [.55, 2.3], [.68, 2.1], [.8, 1.85], [.9, 1.95], [1, 1.9]],
        marks: [{ x: .12, v: 1.9, t: 'AINA BELI RM1.90', c: C.green, k: 0, d: 1.2, pos: 'below' }, { x: .45, v: 2.4, t: 'AINA JUAL RM2.40', c: C.green, k: 1 }, { x: .55, v: 2.3, t: 'BEN BELI RM2.30', c: C.bear, k: 1, d: 1.5 }, { x: .8, v: 1.85, t: 'BEN JUAL RM1.85', c: C.bear, k: 2, pos: 'below' }],
        cues: [
          q('Two people buy shares in the same company, in the same year.', 'Dua orang membeli saham syarikat yang sama, dalam tahun yang sama.'),
          q('One sells at a profit. The other sells at a loss.', 'Seorang menjual dengan untung. Seorang lagi menjual dengan rugi.'),
          q('Same company, very different results. To understand why, we need to understand exactly how profits, and losses, are made in the stock market.', 'Syarikat yang sama, keputusan yang sangat berbeza. Untuk memahaminya, kita perlu faham bagaimana untung, dan rugi, sebenarnya terhasil dalam pasaran saham.')]
      }),
      /* 2 · TITLE */
      E.title({
        kicker: 'VIDEO 03 · MODUL 1 · PENGENALAN PASARAN SAHAM & EKUITI', title: 'How Profits Are Made', sub: 'Capital Gain · Dividend · Total Return · Investor vs Trader',
        cues: [
          q('Welcome to Video Three of Module One: How Profits Are Made. I am Remisier Danial.', 'Selamat datang ke Video Tiga, Modul Satu: How Profits Are Made. Saya Remisier Danial.'),
          q('We will learn the two main sources of return from shares: capital gain and dividend income, with full calculations.', 'Kita akan belajar dua sumber utama pulangan saham: capital gain dan pendapatan dividen, dengan pengiraan lengkap.'),
          q('Then we combine them into total return, including transaction costs, and look at what makes share prices move.', 'Kemudian kita gabungkan menjadi jumlah pulangan, termasuk kos transaksi, dan lihat apa yang menggerakkan harga saham.'),
          q('Finally, we compare investors and traders, and see how a trading platform is used to observe listed shares.', 'Akhir sekali, kita bandingkan pelabur dan pedagang, dan lihat bagaimana platform dagangan digunakan untuk memerhati saham tersenarai.')],
        obj: [{ t: 'Capital gain · realised vs unrealised', k: 1 }, { t: 'Dividend · DPS · dividend yield · ex-date', k: 1, d: 2 }, { t: 'Total return & kos transaksi', k: 2 }, { t: 'Faktor pergerakan harga saham', k: 2, d: 2 }, { t: 'Investor vs trader · platform dagangan', k: 3 }]
      }),
      /* 3 · A — two sources */
      L.cards({
        label: 'DUA SUMBER PULANGAN', kicker: 'A · HOW DO PEOPLE MAKE MONEY FROM STOCKS?', title: 'Dua sumber utama potensi pulangan', cols: 2, h: 300,
        cues: [
          q('There are two primary ways a shareholder can potentially earn a return.', 'Ada dua cara utama pemegang saham berpotensi memperoleh pulangan.'),
          q('The first is capital gain: profit from selling shares at a higher price than you paid.', 'Pertama ialah capital gain, iaitu keuntungan modal: untung daripada menjual saham pada harga lebih tinggi daripada harga belian.'),
          q('The second is dividend income: a share of the company\'s profits paid out to shareholders.', 'Kedua ialah pendapatan dividen: sebahagian keuntungan syarikat yang dibayar kepada pemegang saham.'),
          q('A share can provide one, both, or neither. And just as importantly, prices can fall and produce a capital loss.', 'Sesuatu saham boleh memberi satu, kedua-dua, atau tiada langsung. Dan sama penting, harga boleh jatuh dan menyebabkan kerugian modal.')],
        cards: [
          { n: '01 · CAPITAL GAIN', t: 'Beli rendah, jual lebih tinggi', b: 'Untung daripada perbezaan harga jual dan harga beli. Boleh juga menjadi capital loss jika harga jatuh.', c: C.elec, k: 1 },
          { n: '02 · DIVIDEND INCOME', t: 'Bahagian keuntungan syarikat', b: 'Dibayar kepada pemegang saham yang layak apabila syarikat mengisytiharkan dividen. Tidak dijamin.', c: C.amber, k: 2 }],
        note: { t: 'Satu saham boleh memberi kedua-duanya, salah satu, atau tiada — dan boleh juga rugi.', k: 3 }
      }),
      /* 4 · B — capital gain chart */
      E.price({
        label: 'CAPITAL GAIN', kicker: 'B · CAPITAL GAIN', title: 'Beli pada RM1.00, jual pada RM1.50', ptitle: 'SAHAM HIPOTETIKAL · ILUSTRASI', min: .8, max: 1.7, step: .1, h: 560, side: { kicker: 'ISTILAH', title: 'Capital gain', k: 1, items: [{ t: 'Untung = (harga jual − harga beli) × bilangan saham', c: C.green, k: 4 }, { t: 'Harga jual < harga beli → capital loss', c: C.bear, k: 5 }] },
        pts: [[.06, 1.0], [.12, .98], [.2, 1.05], [.3, 1.1], [.4, 1.06], [.5, 1.2], [.6, 1.28], [.7, 1.24], [.82, 1.38], [.92, 1.5], [1, 1.47]],
        draw: { k: 1, d: .5 }, dur: 4,
        hl: [{ v: 1.0, c: C.dim, k: 1, d: .5 }, { v: 1.5, c: C.green, k: 3, x1: .5 }],
        marks: [{ x: .06, v: 1.0, t: 'BELI RM1.00', c: C.elec, k: 1, pos: 'below' }, { x: .92, v: 1.5, t: 'JUAL RM1.50', c: C.green, k: 3 }],
        cues: [
          q('Let us start with capital gain.', 'Kita mulakan dengan capital gain.'),
          q('Suppose you buy one thousand shares of a company at one ringgit per share.', 'Andaikan anda membeli seribu unit saham sebuah syarikat pada harga satu ringgit sesaham.'),
          q('Over the following months, the company performs well, and demand for its shares increases.', 'Dalam beberapa bulan berikutnya, syarikat berprestasi baik, dan permintaan untuk sahamnya meningkat.'),
          q('The share price rises to one ringgit fifty sen, and you decide to sell.', 'Harga saham naik ke satu ringgit lima puluh sen, dan anda memutuskan untuk menjual.'),
          q('The difference between your selling price and your buying price, multiplied by the number of shares, is your capital gain.', 'Perbezaan antara harga jual dan harga beli, didarab dengan bilangan saham, ialah capital gain anda.'),
          q('If the selling price is lower than the buying price, the result is a capital loss.', 'Jika harga jual lebih rendah daripada harga beli, hasilnya ialah capital loss, iaitu kerugian modal.')]
      }),
      /* 5 · capital gain calc */
      L.calc({
        label: 'KIRA UNTUNG', kicker: 'B · CALCULATING PROFIT & % RETURN', title: 'Berapa untung anda?', ptitle: 'CONTOH HIPOTETIKAL · SEBELUM KOS TRANSAKSI', h: 470,
        cues: [
          q('Let us calculate it step by step.', 'Mari kita kira langkah demi langkah.'),
          q('Your cost is one thousand shares times one ringgit, which is one thousand ringgit.', 'Kos anda ialah seribu unit darab satu ringgit, iaitu seribu ringgit.'),
          q('Your sale proceeds are one thousand shares times one ringgit fifty, which is one thousand five hundred ringgit.', 'Hasil jualan anda ialah seribu unit darab satu ringgit lima puluh, iaitu seribu lima ratus ringgit.'),
          q('Your capital gain is one thousand five hundred minus one thousand, which is five hundred ringgit.', 'Capital gain anda ialah seribu lima ratus tolak seribu, iaitu lima ratus ringgit.'),
          q('To express it as a percentage return, divide the gain by the amount invested: five hundred divided by one thousand, which is fifty percent.', 'Untuk menyatakannya sebagai peratus pulangan, bahagikan untung dengan jumlah pelaburan: lima ratus dibahagi seribu, iaitu lima puluh peratus.'),
          q('Percentage returns let you compare results fairly, whether you invested one thousand ringgit or one hundred thousand. We have not included transaction costs yet. We will add them later.', 'Peratus pulangan membolehkan perbandingan yang adil, sama ada anda melabur seribu atau seratus ribu ringgit. Kos transaksi belum dimasukkan. Kita tambah kemudian.')],
        lines: [
          { t: 'Kos belian   = 1,000 × RM1.00 = RM1,000', k: 1 },
          { t: 'Hasil jualan = 1,000 × RM1.50 = RM1,500', k: 2 },
          { t: 'Capital gain = RM1,500 − RM1,000 = <span class="em">RM500</span>', k: 3 },
          { t: '% pulangan   = RM500 ÷ RM1,000 × 100% = <span class="em">50%</span>', k: 4 },
          { t: '* Sebelum kos transaksi', k: 5 }]
      }),
      /* 6 · loss example */
      L.calc({
        label: 'CONTOH RUGI', kicker: 'B · WHEN PRICES FALL', title: 'Harga boleh jatuh — contoh kerugian', ptitle: 'CONTOH HIPOTETIKAL · SEBELUM KOS TRANSAKSI', h: 470,
        side: { kicker: 'PERHATIAN', title: 'Kerugian lebih sukar dipulihkan', k: 4, items: [{ t: 'Turun 20% memerlukan naik 25% untuk kembali ke modal asal', c: C.bear, k: 4 }, { t: 'Harga saham boleh jatuh jauh, malah hampir sifar jika syarikat gagal', c: C.bear, k: 5 }] },
        cues: [
          q('Now the other side. Suppose you buy the same one thousand shares at one ringgit, but the price falls to eighty sen.', 'Sekarang sisi sebaliknya. Andaikan anda membeli seribu unit yang sama pada satu ringgit, tetapi harga jatuh ke lapan puluh sen.'),
          q('If you sell at eighty sen, you receive eight hundred ringgit.', 'Jika anda menjual pada lapan puluh sen, anda menerima lapan ratus ringgit.'),
          q('Eight hundred minus one thousand is a loss of two hundred ringgit.', 'Lapan ratus tolak seribu ialah kerugian dua ratus ringgit.'),
          q('As a percentage, that is minus two hundred divided by one thousand, or a twenty percent loss.', 'Dalam peratus, itu negatif dua ratus dibahagi seribu, atau kerugian dua puluh peratus.'),
          q('Notice something important: to get back from eighty sen to one ringgit, the price must rise by twenty-five percent, not twenty.', 'Perhatikan sesuatu yang penting: untuk kembali dari lapan puluh sen ke satu ringgit, harga perlu naik dua puluh lima peratus, bukan dua puluh.'),
          q('And in serious cases, such as a business failing, a share price can fall much further. This is why risk must always be understood before investing.', 'Dalam kes serius, seperti perniagaan gagal, harga saham boleh jatuh lebih jauh. Sebab itu risiko mesti difahami sebelum melabur.')],
        lines: [
          { t: 'Kos belian   = 1,000 × RM1.00 = RM1,000', k: 0 },
          { t: 'Hasil jualan = 1,000 × RM0.80 = RM800', k: 1 },
          { t: 'Capital loss = RM800 − RM1,000 = <span style="color:#ef5350">−RM200</span>', k: 2 },
          { t: '% pulangan   = −RM200 ÷ RM1,000 = <span style="color:#ef5350">−20%</span>', k: 3 },
          { t: 'Pulih: RM0.80 → RM1.00 = +RM0.20 ÷ RM0.80 = <span class="em">+25%</span>', k: 4 }]
      }),
      /* 7 · realised vs unrealised */
      E.compare({
        label: 'REALISED VS UNREALISED', kicker: 'B · REALISED VS UNREALISED P&L', title: 'Untung di atas kertas vs untung sebenar',
        cues: [
          q('There is one more important distinction: realised versus unrealised profit and loss.', 'Satu lagi perbezaan penting: untung dan rugi realised berbanding unrealised.'),
          q('Unrealised profit or loss is the gain or loss on shares you still hold, based on the current market price. It is a paper gain or paper loss.', 'Unrealised profit or loss ialah untung atau rugi atas saham yang masih dipegang, berdasarkan harga pasaran semasa. Ia untung atau rugi di atas kertas.'),
          q('If you bought at one ringgit and the price is now one ringgit fifty, you have an unrealised gain of five hundred ringgit. But it can change tomorrow.', 'Jika anda beli pada satu ringgit dan harga kini satu ringgit lima puluh, anda ada unrealised gain lima ratus ringgit. Tetapi ia boleh berubah esok.'),
          q('Realised profit or loss happens only when you actually sell. The result is then locked in.', 'Realised profit or loss hanya berlaku apabila anda benar-benar menjual. Hasilnya kemudian dikunci.'),
          q('Many beginners treat paper profits as money already earned. Until you sell, the market can take it back, and a paper loss is still a real decline in the value of what you own.', 'Ramai pemula menganggap untung kertas sebagai wang yang sudah diperoleh. Selagi belum dijual, pasaran boleh mengambilnya kembali, dan rugi kertas tetap penurunan nilai sebenar pegangan anda.')],
        left: { kicker: 'UNREALISED P&L', title: 'Saham masih dipegang', c: C.amber, k: 1, items: [{ t: 'Dikira pada harga pasaran semasa', k: 1 }, { t: 'Contoh: beli RM1.00, harga kini RM1.50 → +RM500 di atas kertas', k: 2 }, { t: 'Berubah setiap kali harga berubah', k: 2, d: 3 }] },
        right: { kicker: 'REALISED P&L', title: 'Saham telah dijual', c: C.green, k: 3, items: [{ t: 'Hanya berlaku selepas jualan', k: 3 }, { t: 'Untung / rugi dikunci', k: 3, d: 1.5 }, { t: 'Untung kertas ≠ wang di tangan', k: 4 }] }
      }),
      /* 8 · C — dividends flow */
      L.flow({
        label: 'DIVIDEN', kicker: 'C · DIVIDEND INCOME', title: 'Bagaimana syarikat mengagihkan keuntungan', per: 4, bh: 130, y0: 220,
        cues: [
          q('Now, the second source of return: dividends.', 'Sekarang, sumber pulangan kedua: dividen.'),
          q('A dividend is a payment a company makes to its shareholders, usually from its profits.', 'Dividen ialah bayaran oleh syarikat kepada pemegang sahamnya, biasanya daripada keuntungan.'),
          q('After earning a profit, the board of directors decides how much to keep for the business, and how much, if any, to distribute.', 'Selepas memperoleh keuntungan, lembaga pengarah memutuskan berapa banyak disimpan untuk perniagaan, dan berapa banyak, jika ada, untuk diagihkan.'),
          q('If the board declares a dividend, it is announced to the market, together with key dates.', 'Jika lembaga pengarah mengisytiharkan dividen, ia diumumkan kepada pasaran, bersama tarikh-tarikh penting.'),
          q('The dividend is then paid to shareholders who are entitled on the record date, usually directly into their bank accounts.', 'Dividen kemudian dibayar kepada pemegang saham yang layak pada tarikh kelayakan, biasanya terus ke akaun bank mereka.'),
          q('Some companies pay dividends once a year. Others pay interim and final dividends several times a year. Some pay none, preferring to reinvest.', 'Sesetengah syarikat membayar dividen setahun sekali. Ada yang membayar dividen interim dan akhir beberapa kali setahun. Ada yang tidak membayar langsung, memilih untuk melabur semula.')],
        steps: [
          { t: 'Keuntungan syarikat', s: 'SELEPAS SEMUA KOS', c: C.green, k: 1 },
          { t: 'Keputusan lembaga', s: 'SIMPAN vs AGIH', c: C.elec, k: 2 },
          { t: 'Pengisytiharan', s: 'DIUMUMKAN · TARIKH PENTING', c: C.amber, k: 3 },
          { t: 'Pembayaran', s: 'KEPADA PEMEGANG SAHAM LAYAK', c: C.amber, k: 4 }],
        note: { t: 'Interim · akhir · khas — atau tiada dividen langsung. Bergantung kepada keputusan lembaga pengarah.', k: 5 }
      }),
      /* 9 · DPS calc */
      L.calc({
        label: 'DIVIDEND PER SHARE', kicker: 'C · DIVIDEND PER SHARE (DPS)', title: '1,000 saham × RM0.10 sesaham', ptitle: 'CONTOH HIPOTETIKAL', h: 400,
        side: { kicker: 'ISTILAH', title: 'Dividend per share', k: 1, items: [{ t: '<b>DPS</b> — jumlah dividen bagi setiap satu saham', c: C.amber, k: 1 }, { t: 'Dividen diterima = DPS × bilangan saham layak', c: C.green, k: 2 }] },
        cues: [
          q('Dividends are usually announced as an amount per share, called dividend per share, or DPS.', 'Dividen biasanya diumumkan sebagai jumlah sesaham, dipanggil dividend per share, atau DPS.'),
          q('To calculate what you receive, multiply the dividend per share by the number of shares you are entitled to.', 'Untuk mengira jumlah yang diterima, darabkan DPS dengan bilangan saham yang layak.'),
          q('If you hold one thousand shares, and the company declares ten sen per share, you receive one hundred ringgit.', 'Jika anda memegang seribu unit, dan syarikat mengisytiharkan sepuluh sen sesaham, anda menerima seratus ringgit.'),
          q('If you held ten thousand shares, you would receive one thousand ringgit. The dividend scales with your holding.', 'Jika anda memegang sepuluh ribu unit, anda menerima seribu ringgit. Dividen meningkat mengikut pegangan.'),
          q('Tax treatment of dividends can change with national policy, so always refer to the latest rules from the tax authority.', 'Layanan cukai dividen boleh berubah mengikut dasar negara, jadi sentiasa rujuk peraturan terkini pihak berkuasa cukai.')],
        lines: [
          { t: 'Dividen = DPS × bilangan saham', k: 1 },
          { t: '        = RM0.10 × 1,000', k: 2 },
          { t: '        = <span class="em">RM100</span>', k: 2, d: 1.5 },
          { t: '10,000 saham → RM0.10 × 10,000 = <span class="em">RM1,000</span>', k: 3 }]
      }),
      /* 10 · dividend yield */
      L.calc({
        label: 'DIVIDEND YIELD', kicker: 'C · DIVIDEND YIELD', title: 'Berapa peratus dividen berbanding harga saham?', ptitle: 'CONTOH HIPOTETIKAL', h: 440,
        side: { kicker: 'PERHATIAN', title: 'Yield yang tinggi bukan semestinya baik', k: 4, items: [{ t: 'Harga jatuh → yield nampak lebih tinggi', c: C.amber, k: 4 }, { t: 'Dividen lepas ≠ dividen akan datang', c: C.bear, k: 5 }] },
        cues: [
          q('Dividend yield tells you how much dividend you receive relative to the share price, expressed as a percentage.', 'Dividend yield menunjukkan berapa banyak dividen diterima berbanding harga saham, dalam bentuk peratus.'),
          q('The formula is dividend per share divided by the share price, multiplied by one hundred.', 'Formulanya: dividend per share dibahagi harga saham, darab seratus.'),
          q('If a share costs two ringgit and pays ten sen in dividends over a year, the yield is ten sen divided by two ringgit, which is five percent.', 'Jika saham berharga dua ringgit dan membayar dividen sepuluh sen setahun, yield ialah sepuluh sen dibahagi dua ringgit, iaitu lima peratus.'),
          q('If the same share costs one ringgit, the yield on the same dividend becomes ten percent.', 'Jika saham yang sama berharga satu ringgit, yield bagi dividen yang sama menjadi sepuluh peratus.'),
          q('That is why a very high yield needs care. Sometimes it is high only because the share price has fallen, perhaps because the market expects problems.', 'Sebab itu yield yang sangat tinggi perlu diteliti. Kadangkala ia tinggi hanya kerana harga saham telah jatuh, mungkin kerana pasaran menjangka masalah.'),
          q('And yields are usually calculated from past dividends. A company can reduce or stop dividends in the future.', 'Dan yield biasanya dikira daripada dividen lepas. Syarikat boleh mengurangkan atau menghentikan dividen pada masa hadapan.')],
        lines: [
          { t: 'Yield = DPS ÷ Harga saham × 100%', k: 1 },
          { t: 'RM0.10 ÷ RM2.00 × 100% = <span class="em">5%</span>', k: 2 },
          { t: 'RM0.10 ÷ RM1.00 × 100% = <span class="em">10%</span>', k: 3 }]
      }),
      /* 11 · not guaranteed + ex-date */
      E.price({
        label: 'EX-DATE', kicker: 'C · DIVIDENDS ARE NOT GUARANTEED · EX-DIVIDEND DATE', title: 'Siapa yang layak menerima dividen?', ptitle: 'GARIS MASA DIVIDEN · ILUSTRASI', min: 1.8, max: 2.2, step: .1, h: 520,
        pts: [[0, 2.0], [.15, 2.02], [.3, 2.05], [.45, 2.06], [.5, 1.97], [.62, 1.98], [.8, 2.0], [1, 2.01]], dur: 3,
        zones: [{ x1: 0, x2: .48, v1: 1.8, v2: 2.2, c: C.green, t: 'BELI SEBELUM EX-DATE → LAYAK', k: 4 }, { x1: .48, x2: 1, v1: 1.8, v2: 2.2, c: C.bear, t: 'BELI PADA / SELEPAS EX-DATE → TIDAK LAYAK', k: 5 }],
        marks: [{ x: .15, v: 2.02, t: 'PENGUMUMAN', c: C.elec, k: 3, pos: 'below' }, { x: .48, v: 2.0, t: 'EX-DATE', c: C.amber, k: 4, pos: 'below' }, { x: .8, v: 2.0, t: 'PEMBAYARAN', c: C.green, k: 6 }],
        cues: [
          q('Two important points about dividends.', 'Dua perkara penting tentang dividen.'),
          q('First, dividends are not guaranteed. The board can raise, reduce, suspend or stop dividends, depending on profits, cash needs and business conditions.', 'Pertama, dividen tidak dijamin. Lembaga pengarah boleh menaikkan, mengurangkan, menggantung atau menghentikan dividen, bergantung kepada keuntungan, keperluan tunai dan keadaan perniagaan.'),
          q('Second, to receive a declared dividend, you must own the shares in time. This is where the ex-dividend date, or ex-date, matters.', 'Kedua, untuk menerima dividen yang diisytiharkan, anda mesti memiliki saham tepat pada masanya. Di sinilah tarikh ex-dividen, atau ex-date, penting.'),
          q('When a dividend is announced, the company sets an entitlement date, and the exchange\'s rules then determine the ex-date.', 'Apabila dividen diumumkan, syarikat menetapkan tarikh kelayakan, dan peraturan bursa menentukan ex-date.'),
          q('In simple terms, if you buy before the ex-date, you are entitled to the dividend.', 'Secara mudah, jika anda membeli sebelum ex-date, anda layak menerima dividen.'),
          q('If you buy on or after the ex-date, the dividend goes to the seller instead. That is why share prices often adjust downward around the ex-date, roughly reflecting the dividend.', 'Jika anda membeli pada atau selepas ex-date, dividen menjadi hak penjual. Sebab itu harga saham sering menyesuaikan ke bawah sekitar ex-date, lebih kurang mencerminkan dividen.'),
          q('The dividend is then paid on the payment date to those who were entitled.', 'Dividen kemudian dibayar pada tarikh pembayaran kepada mereka yang layak.')]
      }),
      /* 12 · D — total return */
      E.bars({
        label: 'TOTAL RETURN', kicker: 'D · TOTAL RETURN', title: 'Capital gain + dividen − kos = pulangan bersih', ptitle: 'RM · CONTOH HIPOTETIKAL · 1,000 SAHAM', max: 340, bw: 170, h: 560, vfs: 22, tfs: 19,
        side: { kicker: 'PENGIRAAN', title: 'Beli RM2.00 · jual RM2.20', k: 1, size: 22, items: [{ t: 'Capital gain: (2.20 − 2.00) × 1,000 = RM200', c: C.elec, k: 1 }, { t: 'Dividen: RM0.10 × 1,000 = RM100', c: C.amber, k: 2 }, { t: 'Total return kasar: RM300 = 15%', c: C.green, k: 3 }, { t: 'Kos transaksi (ilustrasi): −RM40', c: C.bear, k: 5 }, { t: 'Pulangan bersih: RM260 = 13%', c: C.green, k: 6 }] },
        cues: [
          q('Now let us combine both sources into total return.', 'Sekarang mari kita gabungkan kedua-dua sumber menjadi total return, iaitu jumlah pulangan.'),
          q('You buy one thousand shares at two ringgit, a cost of two thousand ringgit. A year later, you sell at two ringgit twenty. Your capital gain is two hundred ringgit.', 'Anda membeli seribu unit pada dua ringgit, kos dua ribu ringgit. Setahun kemudian, anda menjual pada dua ringgit dua puluh sen. Capital gain anda dua ratus ringgit.'),
          q('During that year, you also received a dividend of ten sen per share, which is one hundred ringgit.', 'Dalam tahun itu, anda juga menerima dividen sepuluh sen sesaham, iaitu seratus ringgit.'),
          q('Your gross total return is three hundred ringgit, or fifteen percent of the two thousand you invested.', 'Jumlah pulangan kasar anda ialah tiga ratus ringgit, atau lima belas peratus daripada dua ribu yang dilaburkan.'),
          q('But every trade has costs. In Malaysia these typically include brokerage, a clearing fee, stamp duty, and tax charged on the brokerage. Rates vary and can change, so check your broker\'s current fee schedule.', 'Tetapi setiap dagangan ada kos. Di Malaysia, ia lazimnya termasuk brokerage, yuran penjelasan, duti setem, dan cukai ke atas brokerage. Kadar berbeza dan boleh berubah, jadi semak jadual yuran terkini broker anda.'),
          q('Suppose your total costs for buying and selling come to forty ringgit. This figure is only an illustration.', 'Andaikan jumlah kos membeli dan menjual ialah empat puluh ringgit. Angka ini hanyalah ilustrasi.'),
          q('Your net return is then two hundred and sixty ringgit, or thirteen percent. Costs matter, especially for small amounts and for frequent trading.', 'Pulangan bersih anda menjadi dua ratus enam puluh ringgit, atau tiga belas peratus. Kos penting, terutama untuk jumlah kecil dan dagangan yang kerap.')],
        bars: [
          { t: 'Capital gain', v: 200, c: C.elec, lbl: 'RM200', k: 1 },
          { t: 'Dividen', v: 100, c: C.amber, lbl: 'RM100', k: 2 },
          { t: 'Kasar', v: 300, stack: [{ v: 200, c: C.elec }, { v: 100, c: C.amber }], lbl: 'RM300 · 15%', k: 3 },
          { t: 'Bersih', t2: 'SELEPAS KOS RM40', v: 260, c: C.green, lbl: 'RM260 · 13%', k: 6 }]
      }),
      /* 13 · E — price drivers */
      L.cards({
        label: 'PENGGERAK HARGA', kicker: 'E · WHAT MAKES STOCK PRICES MOVE?', title: 'Apa yang menggerakkan harga saham?', cols: 3, h: 168, tfs: 24, bfs: 19,
        cues: [
          q('So what makes share prices move? At the most basic level, it is supply and demand.', 'Jadi apa yang menggerakkan harga saham? Pada tahap paling asas, ia ialah penawaran dan permintaan.'),
          q('When more investors want to buy than sell at the current price, the price tends to rise. When more want to sell, it tends to fall.', 'Apabila lebih ramai mahu membeli daripada menjual pada harga semasa, harga cenderung naik. Apabila lebih ramai mahu menjual, harga cenderung turun.'),
          q('But what changes supply and demand? First, company earnings, and the revenue and profitability behind them.', 'Tetapi apa yang mengubah penawaran dan permintaan? Pertama, pendapatan syarikat, serta hasil dan keuntungan di sebaliknya.'),
          q('Even more important are expectations of future earnings. Markets look forward, not only backward.', 'Lebih penting lagi ialah jangkaan pendapatan masa hadapan. Pasaran melihat ke hadapan, bukan hanya ke belakang.'),
          q('Interest rates matter too. When rates rise, borrowing costs increase and safer deposits become more attractive, which can weigh on share prices.', 'Kadar faedah juga penting. Apabila kadar naik, kos pinjaman meningkat dan simpanan yang lebih selamat menjadi lebih menarik, yang boleh menekan harga saham.'),
          q('Economic conditions, such as growth, employment and consumer spending, affect almost every business.', 'Keadaan ekonomi, seperti pertumbuhan, pekerjaan dan perbelanjaan pengguna, memberi kesan kepada hampir setiap perniagaan.'),
          q('The industry outlook matters as well. For example, a plantation company is affected by commodity prices, and a bank by loan growth and credit quality.', 'Prospek industri juga penting. Contohnya, syarikat perladangan dipengaruhi harga komoditi, dan bank oleh pertumbuhan pinjaman dan kualiti kredit.'),
          q('Investor sentiment, meaning the general mood of optimism or fear, can push prices beyond what fundamentals justify, in either direction.', 'Sentimen pelabur, iaitu suasana umum optimis atau takut, boleh menolak harga melebihi apa yang dijustifikasikan oleh asas syarikat, ke mana-mana arah.'),
          q('And corporate announcements, such as quarterly results, contracts, mergers, or dividend changes, can move prices quickly.', 'Dan pengumuman korporat, seperti keputusan suku tahunan, kontrak, penggabungan, atau perubahan dividen, boleh menggerakkan harga dengan pantas.')],
        cards: [
          { n: '01', t: 'Penawaran & permintaan', b: 'Lebih ramai pembeli → harga cenderung naik', c: C.elec, k: 0 },
          { n: '02', t: 'Pendapatan syarikat', b: 'Revenue & profitability', c: C.green, k: 2 },
          { n: '03', t: 'Jangkaan masa hadapan', b: 'Pasaran melihat ke hadapan', c: C.green, k: 3 },
          { n: '04', t: 'Kadar faedah', b: 'Kos pinjaman & alternatif pelaburan', c: C.amber, k: 4 },
          { n: '05', t: 'Keadaan ekonomi', b: 'Pertumbuhan · pekerjaan · perbelanjaan', c: C.amber, k: 5 },
          { n: '06', t: 'Prospek industri', b: 'Contoh: harga komoditi, pertumbuhan pinjaman', c: C.amber, k: 6 },
          { n: '07', t: 'Sentimen pelabur', b: 'Optimis atau takut', c: C.poi, k: 7 },
          { n: '08', t: 'Pengumuman korporat', b: 'Keputusan · kontrak · penggabungan · dividen', c: C.poi, k: 8 },
          { n: '!', t: 'Banyak faktor serentak', b: 'Tiada satu faktor yang menentukan harga', c: C.bear, k: 8, d: 3 }]
      }),
      /* 14 · profitable ≠ rising */
      L.calc({
        label: 'UNTUNG ≠ HARGA NAIK', kicker: 'E · PROFITABLE ≠ RISING SHARE PRICE', title: 'Syarikat untung, tetapi harga saham jatuh?', ptitle: 'CONTOH HIPOTETIKAL', h: 440,
        side: { kicker: 'PENGAJARAN', title: 'Harga mencerminkan jangkaan', k: 4, items: [{ t: 'Keputusan baik tetapi bawah jangkaan → harga boleh jatuh', c: C.bear, k: 4 }, { t: 'Berita baik mungkin sudah "priced in"', c: C.amber, k: 5 }, { t: 'Faktor luar: kadar faedah, ekonomi, sentimen', c: C.amber, k: 6 }] },
        cues: [
          q('Here is something that surprises many beginners: a profitable company does not automatically see its share price rise.', 'Ini sesuatu yang mengejutkan ramai pemula: syarikat yang menguntungkan tidak semestinya harga sahamnya naik.'),
          q('Imagine a company reports that its profit grew by ten percent this year. That sounds like good news.', 'Bayangkan syarikat melaporkan keuntungan meningkat sepuluh peratus tahun ini. Bunyinya seperti berita baik.'),
          q('But suppose the market had expected growth of twenty-five percent. Compared with that expectation, the result is a disappointment.', 'Tetapi andaikan pasaran menjangka pertumbuhan dua puluh lima peratus. Berbanding jangkaan itu, keputusan ini mengecewakan.'),
          q('The share price may fall, even though the company is still profitable and still growing.', 'Harga saham mungkin jatuh, walaupun syarikat masih menguntungkan dan masih berkembang.'),
          q('This happens because share prices reflect expectations about the future, not just current results.', 'Ini berlaku kerana harga saham mencerminkan jangkaan masa hadapan, bukan hanya keputusan semasa.'),
          q('Good news that investors already expected may already be reflected in the price. We say it is "priced in".', 'Berita baik yang telah dijangka pelabur mungkin sudah dicerminkan dalam harga. Kita sebut ia sudah "priced in".'),
          q('And outside factors, such as rising interest rates or a weak economy, can pull down the prices of even strong companies.', 'Dan faktor luar, seperti kadar faedah meningkat atau ekonomi lemah, boleh menurunkan harga saham syarikat yang kukuh sekalipun.')],
        lines: [
          { t: 'Keuntungan tahun lalu   = RM100 juta', k: 1 },
          { t: 'Keuntungan tahun ini    = RM110 juta (+10%)', k: 1, d: 2 },
          { t: 'Jangkaan pasaran        = RM125 juta (+25%)', k: 2 },
          { t: 'Keputusan vs jangkaan   = <span style="color:#ef5350">−RM15 juta</span>', k: 2, d: 3 },
          { t: 'Reaksi harga            = <span class="em">mungkin jatuh</span>', k: 3 }]
      }),
      /* 15 · F — investors vs traders */
      L.table({
        label: 'INVESTOR VS TRADER', kicker: 'F · INVESTORS VS TRADERS', title: 'Dua pendekatan berbeza dalam pasaran yang sama', fs: 22,
        cues: [
          q('People in the stock market are often described as either investors or traders. Let us compare the two approaches.', 'Peserta pasaran saham sering digambarkan sebagai pelabur atau pedagang. Mari bandingkan kedua-dua pendekatan.'),
          q('An investor\'s objective is usually to grow wealth over the long term by owning good businesses. A trader aims to profit from shorter-term price movements.', 'Objektif pelabur biasanya mengembangkan kekayaan dalam jangka panjang dengan memiliki perniagaan yang baik. Pedagang bertujuan mendapat untung daripada pergerakan harga jangka pendek.'),
          q('Holding periods differ. Investors may hold for years. Traders may hold for days, weeks, or sometimes only within a single day.', 'Tempoh pegangan berbeza. Pelabur mungkin memegang bertahun-tahun. Pedagang mungkin memegang beberapa hari, minggu, atau kadangkala dalam satu hari sahaja.'),
          q('Strategies differ too. Investors often focus on business quality, valuation and dividends. Traders focus more on price trends, momentum and timing.', 'Strategi juga berbeza. Pelabur sering memberi tumpuan kepada kualiti perniagaan, penilaian dan dividen. Pedagang lebih fokus kepada trend harga, momentum dan masa.'),
          q('Trading more frequently also means paying transaction costs more often, and it usually requires more time, discipline and risk control.', 'Berdagang lebih kerap juga bermakna membayar kos transaksi lebih kerap, dan biasanya memerlukan lebih banyak masa, disiplin dan kawalan risiko.'),
          q('Neither approach guarantees profit. Each carries its own risks, and many beginners lose money by trading without a plan.', 'Kedua-dua pendekatan tidak menjamin keuntungan. Setiap satu ada risikonya, dan ramai pemula kerugian kerana berdagang tanpa perancangan.')],
        cols: ['Aspek', 'Investor (pelabur)', 'Trader (pedagang)'], colw: ['22%', '39%', '39%'],
        rows: [
          ['Objektif', 'Pertumbuhan kekayaan jangka panjang', 'Untung daripada pergerakan harga jangka pendek'],
          ['Tempoh pegangan', 'Bulan hingga tahun', 'Hari, minggu, atau dalam hari yang sama'],
          ['Strategi', 'Kualiti perniagaan · penilaian · dividen', 'Trend · momentum · masa masuk & keluar'],
          ['Kos & masa', 'Dagangan kurang kerap', 'Kos lebih kerap · perlu disiplin tinggi'],
          ['Risiko', 'Tidak dijamin untung', 'Tidak dijamin untung']],
        rowK: [1, 2, 3, 4, 5]
      }),
      /* 16 · FA vs TA */
      E.compare({
        label: 'FA & TA', kicker: 'F · FUNDAMENTAL & TECHNICAL ANALYSIS', title: 'Dua alat analisis — bukan dua kumpulan manusia',
        cues: [
          q('Two analytical approaches are commonly used: fundamental analysis and technical analysis.', 'Dua pendekatan analisis biasa digunakan: fundamental analysis dan technical analysis.'),
          q('Fundamental analysis studies the business itself: its revenue, profit, debt, cash flow, management, industry and valuation. It asks: what is this business worth?', 'Fundamental analysis, atau analisis asas, mengkaji perniagaan itu sendiri: hasil, keuntungan, hutang, aliran tunai, pengurusan, industri dan penilaian. Ia bertanya: berapa nilai perniagaan ini?'),
          q('Technical analysis studies market data, mainly price and volume, using charts to identify trends, patterns and levels. It asks: what is the market doing, and when?', 'Technical analysis, atau analisis teknikal, mengkaji data pasaran, terutamanya harga dan volum, menggunakan carta untuk mengenal pasti trend, corak dan paras. Ia bertanya: apa yang pasaran lakukan, dan bila?'),
          q('A common myth is that investors only use fundamentals and traders only use charts. In reality, both may use both, depending on their approach.', 'Mitos biasa ialah pelabur hanya guna analisis asas dan pedagang hanya guna carta. Hakikatnya, kedua-duanya boleh menggunakan kedua-dua alat, bergantung kepada pendekatan.'),
          q('An investor may use fundamentals to choose a company and charts to plan the timing. A trader may check fundamentals to avoid weak companies.', 'Pelabur mungkin guna analisis asas untuk memilih syarikat dan carta untuk merancang masa. Pedagang mungkin menyemak asas syarikat untuk mengelak syarikat lemah.'),
          q('We will study both approaches in more detail in later modules.', 'Kita akan mempelajari kedua-dua pendekatan dengan lebih terperinci dalam modul seterusnya.')],
        left: { kicker: 'FUNDAMENTAL ANALYSIS', title: 'Apa nilai perniagaan ini?', c: C.green, k: 1, items: [{ t: 'Revenue · profit · debt · cash flow', k: 1 }, { t: 'Pengurusan · industri · penilaian', k: 1, d: 2 }, { t: 'Sumber: laporan kewangan & pengumuman', k: 1, d: 4 }] },
        right: { kicker: 'TECHNICAL ANALYSIS', title: 'Apa yang pasaran lakukan?', c: C.elec, k: 2, items: [{ t: 'Harga & volum', k: 2 }, { t: 'Trend · corak · paras', k: 2, d: 2 }, { t: 'Sumber: carta harga', k: 2, d: 4 }] },
        note: { t: 'Investor dan trader boleh menggunakan kedua-dua FA dan TA — bergantung kepada pendekatan.', k: 3 }
      }),
      /* 17 · G — platform */
      E.platform({
        label: 'PLATFORM DAGANGAN', kicker: 'G · INTRODUCTION TO EQUITY TRADING PLATFORMS', title: 'Persekitaran sebenar: platform dagangan ekuiti',
        watch: [['SAHAM A', '2.17', '+0.02'], ['SAHAM B', '0.865', '-0.010'], ['SAHAM C', '5.40', '+0.06'], ['SAHAM D', '1.23', '0.00'], ['SAHAM E', '3.08', '-0.04'], ['SAHAM F', '0.415', '+0.005']],
        quote: [['Harga terakhir', '2.17'], ['Perubahan', '+0.02'], ['Volum', '1,245,300'], ['Bid / Ask', '2.16 / 2.17'], ['Tinggi / Rendah', '2.19 / 2.14'], ['Papan', 'Main Market']],
        candles: CANDLES, chartK: { k: 1, d: .5 },
        callouts: [{ t: 'WATCHLIST', z: 'watch', k: 5, until: 6 }, { t: 'HARGA PASARAN', z: 'quote', k: 6, until: 7 }, { t: 'CARTA', z: 'chart', k: 7, until: 8 }],
        cues: [
          q('So far we have discussed concepts. Now let us look at the practical environment where investors observe and trade shares.', 'Setakat ini kita bincang konsep. Sekarang mari lihat persekitaran praktikal di mana pelabur memerhati dan berdagang saham.'),
          q('Today, most retail investors access the market through an online trading platform provided by their stockbroking firm.', 'Hari ini, kebanyakan pelabur runcit mengakses pasaran melalui platform dagangan dalam talian yang disediakan oleh firma broker saham mereka.'),
          q('As a real-world example, Phillip Capital Sdn Bhd, a Malaysian firm formerly known as Phillip Futures Sdn Bhd, expanded into stockbroking in 2022.', 'Sebagai contoh dunia sebenar, Phillip Capital Sdn Bhd, firma Malaysia yang dahulunya dikenali sebagai Phillip Futures Sdn Bhd, berkembang ke perniagaan broker saham pada 2022.'),
          q('Its investing and trading platform is called POEMS MY. According to the firm\'s official information, users can follow market prices, market news and charts, and build watchlists.', 'Platform pelaburan dan dagangannya dinamakan POEMS MY. Menurut maklumat rasmi firma, pengguna boleh mengikuti harga pasaran, berita pasaran dan carta, serta membina watchlist.'),
          q('The screen you see here is a generic illustration, not an actual platform screen. But most platforms share similar building blocks.', 'Paparan yang anda lihat ialah ilustrasi umum, bukan paparan platform sebenar. Tetapi kebanyakan platform mempunyai komponen asas yang serupa.'),
          q('A watchlist is a list of shares you want to monitor, so you can follow them without buying them.', 'Watchlist ialah senarai saham yang ingin anda pantau, supaya anda boleh mengikutinya tanpa membelinya.'),
          q('The quote panel shows market prices: the last traded price, the change for the day, trading volume, and the best bid and ask prices.', 'Panel harga menunjukkan harga pasaran: harga dagangan terakhir, perubahan hari itu, volum dagangan, dan harga bida dan tawaran terbaik.'),
          q('And the chart shows how the price has moved over time, which you will learn to read in later modules.', 'Dan carta menunjukkan bagaimana harga bergerak dari masa ke masa, yang akan anda pelajari dalam modul akan datang.'),
          q('Features, market access and fees differ between platforms and account types, so always refer to the broker\'s official documentation.', 'Ciri, akses pasaran dan yuran berbeza antara platform dan jenis akaun, jadi sentiasa rujuk dokumentasi rasmi broker.')],
        note: { t: 'Ilustrasi umum. POEMS MY ialah platform Phillip Capital Sdn Bhd — rujuk maklumat rasmi untuk ciri & yuran terkini.', k: 4, fs: 21, y: 772 }
      }),
      /* 18 · observing a share */
      L.sop({
        label: 'MEMERHATI SAHAM', kicker: 'G · OBSERVING A LISTED SHARE', title: 'Langkah asas memerhati saham tersenarai', cols: 1, h: 76, fs: 24,
        cues: [
          q('Here is how a beginner can use a platform simply to observe a listed share, before making any decision.', 'Inilah cara pemula boleh menggunakan platform sekadar untuk memerhati saham tersenarai, sebelum membuat sebarang keputusan.'),
          q('Search for the company by its name or its stock code. On Bursa Malaysia, each listed security has its own code.', 'Cari syarikat menggunakan nama atau kod sahamnya. Di Bursa Malaysia, setiap sekuriti tersenarai mempunyai kodnya sendiri.'),
          q('Add it to your watchlist, and observe its price, daily change and volume over several days or weeks.', 'Tambah ke watchlist, dan perhatikan harga, perubahan harian dan volumnya selama beberapa hari atau minggu.'),
          q('Open the chart to see how the price has moved, and read the company\'s latest announcements and financial reports.', 'Buka carta untuk melihat pergerakan harga, dan baca pengumuman serta laporan kewangan terkini syarikat.'),
          q('Observing is not the same as investing. A platform gives you access and information. It does not guarantee any return. The decision, and the risk, remain yours.', 'Memerhati tidak sama dengan melabur. Platform memberi akses dan maklumat. Ia tidak menjamin sebarang pulangan. Keputusan, dan risikonya, tetap milik anda.')],
        steps: [
          { t: 'Cari syarikat — nama atau kod saham Bursa', c: C.elec, k: 1 },
          { t: 'Tambah ke watchlist — pantau harga, perubahan & volum', c: C.elec, k: 2 },
          { t: 'Buka carta — lihat pergerakan harga dari masa ke masa', c: C.amber, k: 3 },
          { t: 'Baca pengumuman & laporan kewangan syarikat', c: C.amber, k: 3, d: 3 },
          { t: 'Memerhati ≠ melabur · platform ≠ jaminan pulangan', c: C.bear, k: 4 }]
      }),
      L.kc({
        title: 'Cuba jawab sebelum jawapan dipaparkan',
        intro: q('Knowledge check. Pause and try to answer before the answer appears.', 'Semakan pengetahuan. Berhenti seketika dan cuba jawab sebelum jawapan dipaparkan.'),
        qs: [
          { q: 'Beli 2,000 saham pada RM0.50, jual pada RM0.60. Berapa capital gain & % pulangan?', a: '(0.60 − 0.50) × 2,000 = RM200 · RM200 ÷ RM1,000 = 20% (sebelum kos)',
            qs: q('Question one. You buy two thousand shares at fifty sen and sell at sixty sen. What is your capital gain, and your percentage return?', 'Soalan satu. Anda membeli dua ribu unit pada lima puluh sen dan menjual pada enam puluh sen. Berapakah capital gain dan peratus pulangan?'),
            as: q('Ten sen times two thousand is two hundred ringgit. Divided by one thousand ringgit invested, that is twenty percent, before costs.', 'Sepuluh sen darab dua ribu ialah dua ratus ringgit. Dibahagi seribu ringgit yang dilaburkan, ia dua puluh peratus, sebelum kos.') },
          { q: 'Harga RM4.00, DPS RM0.20. Berapa dividend yield?', a: 'RM0.20 ÷ RM4.00 × 100% = 5% — berdasarkan dividen lepas, tidak dijamin',
            qs: q('Question two. A share costs four ringgit and pays a dividend of twenty sen per share. What is the dividend yield?', 'Soalan dua. Saham berharga empat ringgit dan membayar dividen dua puluh sen sesaham. Berapakah dividend yield?'),
            as: q('Twenty sen divided by four ringgit is five percent. Remember, it is based on past dividends, which are not guaranteed.', 'Dua puluh sen dibahagi empat ringgit ialah lima peratus. Ingat, ia berdasarkan dividen lepas, yang tidak dijamin.') },
          { q: 'Anda membeli saham PADA ex-date. Adakah anda layak menerima dividen itu?', a: 'Tidak. Hanya pembelian SEBELUM ex-date layak — dividen menjadi hak penjual',
            qs: q('Question three. You buy a share on its ex-dividend date. Are you entitled to that dividend?', 'Soalan tiga. Anda membeli saham pada ex-date. Adakah anda layak menerima dividen tersebut?'),
            as: q('No. Only purchases made before the ex-date are entitled. The dividend goes to the seller.', 'Tidak. Hanya pembelian sebelum ex-date yang layak. Dividen menjadi hak penjual.') }]
      }),
      /* 19 · summary */
      L.summary({
        title: 'How Profits Are Made — perkara utama', size: 27, points: [
          { t: 'Capital gain = (harga jual − harga beli) × saham · boleh jadi capital loss', s: q('Capital gain is the sale price minus the purchase price, times the shares. It can also be a loss.', 'Capital gain ialah harga jual tolak harga beli, darab bilangan saham. Ia juga boleh menjadi kerugian.') },
          { t: 'Unrealised = di atas kertas · realised = selepas dijual', s: q('Unrealised profit is on paper. It is realised only when you sell.', 'Untung unrealised hanya di atas kertas. Ia menjadi realised hanya apabila dijual.') },
          { t: 'Dividen = DPS × saham · yield = DPS ÷ harga · beli sebelum ex-date', s: q('Dividends equal DPS times shares. Yield equals DPS divided by price. Buy before the ex-date to be entitled.', 'Dividen ialah DPS darab saham. Yield ialah DPS dibahagi harga. Beli sebelum ex-date untuk layak.') },
          { t: 'Total return = capital gain + dividen − kos transaksi', s: q('Total return combines capital gain and dividends, after transaction costs.', 'Total return menggabungkan capital gain dan dividen, selepas kos transaksi.') },
          { t: 'Harga dipacu jangkaan — untung ≠ harga pasti naik', s: q('Prices are driven by expectations. A profitable company does not always see its price rise.', 'Harga dipacu oleh jangkaan. Syarikat yang untung tidak semestinya harganya naik.') },
          { t: 'Tiada pulangan yang dijamin dalam pasaran saham', s: q('There are opportunities to earn through capital gains and dividends, but there is no guaranteed return in the stock market.', 'Ada peluang memperoleh pulangan melalui capital gain dan dividen, tetapi tiada pulangan yang dijamin dalam pasaran saham.') }]
      }),
      E.series({ cur: '03', cues: [q('In Video Four, we turn to an important topic for Muslim investors: Shariah rulings and the screening criteria used in Malaysia.', 'Dalam Video Empat, kita beralih kepada topik penting untuk pelabur Muslim: hukum Shariah dan kriteria saringan yang digunakan di Malaysia.')] }),
      E.outro({
        next: 'Seterusnya: Video 04 — Shariah Ruling & Screening Criteria',
        cues: [
          q('This content is prepared strictly for educational and informational purposes. It does not constitute investment advice, a recommendation to buy or sell any financial instrument, or a guarantee of investment returns.', 'Kandungan ini disediakan semata-mata untuk tujuan pendidikan dan maklumat. Ia bukan nasihat pelaburan, cadangan membeli atau menjual mana-mana instrumen kewangan, atau jaminan pulangan.'),
          q('Investors should conduct their own research and understand the risks involved before making investment decisions.', 'Pelabur hendaklah membuat kajian sendiri dan memahami risiko sebelum membuat keputusan pelaburan.'),
          q('Capital Market Institute. Understanding Markets. Building Knowledge.', 'Capital Market Institute. Understanding Markets. Building Knowledge.')]
      })
    ]
  });
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
