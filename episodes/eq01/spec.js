/* CMI Equity Series · Module 1 — VIDEO 01: Stocks in Everyday Life
 * Cue = { en: English narration (spoken), t: Malay subtitle (on screen) }. */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('../_lib.js');
  const E = typeof window !== 'undefined' ? window.E : require('../_eq.js');
  const C = E.C, q = (en, t) => ({ en, t });
  const EPISODE = Object.assign({}, E.META, {
    splitSubs: 112, id: 'eq01', video: 'VIDEO 01', title: 'Stocks in Everyday Life',
    scenes: [
      /* 1 · HOOK */
      L.cards({
        label: 'PEMBUKA', kicker: 'HOOK', title: 'Anda pelanggan mereka setiap hari', cols: 3, h: 250,
        cues: [
          q('This morning, you may have checked your phone, bought a coffee, or picked up something from a hardware store.', 'Pagi tadi, anda mungkin menyemak telefon, membeli kopi, atau singgah di kedai perkakasan.'),
          q('Each time, you paid a business. You were the customer.', 'Setiap kali, anda membayar sebuah perniagaan. Anda ialah pelanggan.'),
          q('But here is a question that changes how you see money: what if you could also own a small part of that business?', 'Tetapi inilah soalan yang mengubah cara anda melihat wang: bagaimana jika anda juga boleh memiliki sebahagian kecil perniagaan itu?'),
          q('That is exactly what a stock is. And by the end of this video, you will understand how it works.', 'Itulah sebenarnya saham. Dan di akhir video ini, anda akan faham bagaimana ia berfungsi.')],
        cards: [
          { n: 'NASDAQ · AAPL', t: 'Apple Inc.', b: 'Telefon dan komputer yang kita gunakan setiap hari.', c: C.elec, k: 0 },
          { n: 'NYSE · MCD', t: "McDonald's Corporation", b: 'Jenama makanan segera global.', c: C.elec, k: 0, d: .6 },
          { n: 'BURSA · 5296', t: 'MR D.I.Y. Group (M) Berhad', b: 'Rangkaian kedai perkakasan dan barangan rumah.', c: C.amber, k: 0, d: 1.2 }],
        note: { t: 'Pelanggan membayar perniagaan → Pemegang saham memiliki sebahagian perniagaan.', k: 2, fs: 30 }
      }),
      /* 2 · TITLE */
      E.title({
        kicker: 'VIDEO 01 · MODUL 1 · PENGENALAN PASARAN SAHAM & EKUITI', title: 'Stocks in Everyday Life', sub: 'Saham · Shareholder · Equity · Bursa Malaysia · Market Capitalisation',
        cues: [
          q('Welcome to Capital Market Institute. I am Remisier Danial, and this is Video One of Module One: Stocks in Everyday Life.', 'Selamat datang ke Capital Market Institute. Saya Remisier Danial, dan ini Video Satu, Modul Satu: Stocks in Everyday Life.'),
          q('First, we will define what a stock or share really is, and what it means to be a shareholder.', 'Pertama, kita akan takrifkan apa sebenarnya saham, dan apa maksud menjadi seorang shareholder, iaitu pemegang saham.'),
          q('Second, we will use a simple business example to understand equity and ownership percentages.', 'Kedua, kita gunakan contoh perniagaan mudah untuk memahami equity, iaitu ekuiti, dan peratus pemilikan.'),
          q('Third, we will look at public and private companies, Bursa Malaysia, and the primary and secondary markets.', 'Ketiga, kita lihat syarikat awam dan persendirian, Bursa Malaysia, serta pasaran primer dan sekunder.'),
          q('And finally, we will learn how to measure the size of a listed company using market capitalisation.', 'Akhir sekali, kita belajar mengukur saiz syarikat tersenarai menggunakan market capitalisation, iaitu permodalan pasaran.')],
        obj: [{ t: 'Maksud saham, shareholder & equity', k: 1 }, { t: 'Pemilikan melalui contoh perniagaan mudah', k: 2 }, { t: 'Syarikat awam vs persendirian · Bursa Malaysia', k: 3 }, { t: 'Primary vs secondary market · IPO', k: 3, d: 2 }, { t: 'Market capitalisation', k: 4 }]
      }),
      /* 3 · A — stocks are closer than you think */
      L.cards({
        label: 'SAHAM DALAM KEHIDUPAN', kicker: 'A · STOCKS ARE CLOSER THAN YOU THINK', title: 'Satu hari biasa · banyak syarikat tersenarai', cols: 3, h: 205,
        cues: [
          q('Let us walk through an ordinary day.', 'Mari kita lalui satu hari yang biasa.'),
          q('You wake up and check your iPhone. The iPhone is a product of Apple Inc., a company whose shares are listed on the NASDAQ exchange in the United States.', 'Anda bangun dan menyemak iPhone. iPhone ialah produk Apple Inc., syarikat yang sahamnya tersenarai di bursa NASDAQ, Amerika Syarikat.'),
          q('You pay a bill through your bank. Malayan Banking Berhad, better known as Maybank, is listed on Bursa Malaysia.', 'Anda membayar bil melalui bank. Malayan Banking Berhad, atau Maybank, tersenarai di Bursa Malaysia.'),
          q('The lights at home run on electricity supplied by Tenaga Nasional Berhad, which is also listed on Bursa Malaysia.', 'Lampu di rumah menggunakan elektrik yang dibekalkan oleh Tenaga Nasional Berhad, yang juga tersenarai di Bursa Malaysia.'),
          q('Your mobile plan may come from Maxis Berhad, another company listed on Bursa Malaysia.', 'Pelan telefon bimbit anda mungkin daripada Maxis Berhad, satu lagi syarikat tersenarai di Bursa Malaysia.'),
          q('After work, you buy a few items at MR.DIY, operated by MR D.I.Y. Group (M) Berhad, which is listed on Bursa Malaysia.', 'Selepas kerja, anda membeli barang di MR.DIY, yang dikendalikan oleh MR D.I.Y. Group (M) Berhad, tersenarai di Bursa Malaysia.'),
          q('In one day, you may have paid money to several listed companies without even thinking about it.', 'Dalam satu hari, anda mungkin telah membayar kepada beberapa syarikat tersenarai tanpa menyedarinya.'),
          q('Every one of these companies is owned by thousands of shareholders. Ordinary people can be among them.', 'Setiap syarikat ini dimiliki oleh ribuan pemegang saham. Orang biasa juga boleh menjadi salah seorang daripadanya.')],
        cards: [
          { n: '07:00 · NASDAQ: AAPL', t: 'Apple Inc.', b: 'iPhone · telefon pintar', c: C.elec, k: 1 },
          { n: '09:00 · BURSA: 1155', t: 'Malayan Banking Berhad', b: 'Maybank · perbankan', c: C.amber, k: 2 },
          { n: '12:00 · BURSA: 5347', t: 'Tenaga Nasional Berhad', b: 'Bekalan elektrik', c: C.amber, k: 3 },
          { n: '15:00 · BURSA: 6012', t: 'Maxis Berhad', b: 'Telekomunikasi', c: C.amber, k: 4 },
          { n: '18:00 · BURSA: 5296', t: 'MR D.I.Y. Group (M) Berhad', b: 'Barangan rumah & perkakasan', c: C.amber, k: 5 },
          { n: '→', t: 'Pengguna ↔ pemilik', b: 'Syarikat yang sama boleh dimiliki oleh orang awam melalui saham.', c: C.green, k: 7 }]
      }),
      /* 4 · customer vs shareholder */
      E.compare({
        label: 'PELANGGAN VS PEMILIK', kicker: 'A · DARI PELANGGAN KEPADA PEMILIK', title: 'Dua hubungan dengan syarikat yang sama',
        cues: [
          q('There are two very different ways to be connected to a company.', 'Ada dua cara yang sangat berbeza untuk berhubung dengan sesebuah syarikat.'),
          q('As a customer, you pay money and receive a product or service. The transaction ends there.', 'Sebagai pelanggan, anda membayar wang dan menerima produk atau perkhidmatan. Urus niaga tamat di situ.'),
          q('You have no ownership, and you do not share in the company\'s profits or losses.', 'Anda tiada pemilikan, dan anda tidak berkongsi keuntungan atau kerugian syarikat.'),
          q('As a shareholder, you own a portion of the company itself.', 'Sebagai shareholder, anda memiliki sebahagian daripada syarikat itu sendiri.'),
          q('You may share in its success through dividends or a rising share price, but you also share in the risk if the business does poorly.', 'Anda mungkin berkongsi kejayaannya melalui dividen atau kenaikan harga saham, tetapi anda juga menanggung risiko jika perniagaan merosot.'),
          q('The company is the same. What changes is your relationship with it.', 'Syarikatnya sama. Yang berubah ialah hubungan anda dengannya.')],
        left: { kicker: 'PELANGGAN · CUSTOMER', title: 'Membeli produk', c: C.dim, k: 1, items: [{ t: 'Bayar wang → terima produk / servis', k: 1 }, { t: 'Tiada pemilikan dalam syarikat', k: 2 }, { t: 'Tidak berkongsi untung atau rugi syarikat', k: 2, d: 1 }] },
        right: { kicker: 'PEMEGANG SAHAM · SHAREHOLDER', title: 'Memiliki sebahagian syarikat', c: C.elec, k: 3, items: [{ t: 'Memiliki sebahagian ekuiti syarikat', k: 3 }, { t: 'Potensi dividen & kenaikan harga saham', k: 4 }, { t: 'Turut menanggung risiko jika prestasi merosot', k: 4, d: 2 }] }
      }),
      /* 5 · B — what is a stock */
      L.statement({
        label: 'APA ITU SAHAM', kicker: 'B · WHAT IS A STOCK OR SHARE?', text: 'Saham = satu unit<br>pemilikan dalam syarikat.', fs: 72,
        cues: [
          q('So, what exactly is a stock?', 'Jadi, apakah sebenarnya saham?'),
          q('A share is one unit of ownership in a company. When a company\'s ownership is divided into units, each unit is called a share.', 'Share ialah satu unit pemilikan dalam syarikat. Apabila pemilikan syarikat dibahagikan kepada unit, setiap unit dipanggil saham.'),
          q('The words stock and share are often used interchangeably. In everyday use, both mean ownership in a company.', 'Perkataan stock dan share sering digunakan secara bergilir. Dalam penggunaan harian, kedua-duanya bermaksud pemilikan dalam syarikat.'),
          q('Strictly speaking, "share" usually refers to units in one particular company, while "stocks" is often used more generally.', 'Secara tepat, "share" biasanya merujuk kepada unit dalam satu syarikat tertentu, manakala "stocks" lebih kerap digunakan secara umum.'),
          q('For example, you might say: I own one thousand shares of a company, or I invest in stocks.', 'Contohnya: saya memiliki seribu unit saham sebuah syarikat, atau saya melabur dalam saham.'),
          q('The key idea is simple: a share is not just a price on a screen. It is a piece of a real business.', 'Idea utamanya mudah: saham bukan sekadar harga di skrin. Ia ialah sebahagian daripada perniagaan sebenar.')],
        subs: [{ t: 'Stock / Share — digunakan secara bergilir dalam bahasa harian', k: 2 }, { t: '"1,000 shares of a company" · "I invest in stocks"', k: 4 }, { t: 'Bukan sekadar harga di skrin — sebahagian daripada perniagaan sebenar', k: 5 }]
      }),
      /* 6 · shareholder & equity */
      L.bullets({
        label: 'SHAREHOLDER & EQUITY', kicker: 'B · ISTILAH ASAS', title: 'Shareholder, equity dan issued shares',
        cues: [
          q('Let us define three important terms.', 'Mari kita takrifkan tiga istilah penting.'),
          q('A shareholder is a person or institution that owns shares in a company. Shareholders are the owners of the company.', 'Shareholder, atau pemegang saham, ialah individu atau institusi yang memiliki saham syarikat. Merekalah pemilik syarikat.'),
          q('Equity means an ownership interest in a business. When we say equity investment, we mean investing as an owner, not as a lender.', 'Equity bermaksud kepentingan pemilikan dalam perniagaan. Pelaburan ekuiti bermakna melabur sebagai pemilik, bukan sebagai pemberi pinjaman.'),
          q('This is different from putting money in a deposit or lending money, where you expect your money back with a fixed return.', 'Ini berbeza daripada meletakkan wang dalam simpanan atau memberi pinjaman, di mana anda menjangka wang dipulangkan dengan pulangan tetap.'),
          q('Issued shares are the total number of shares a company has issued to its shareholders.', 'Issued shares ialah jumlah keseluruhan saham yang telah diterbitkan oleh syarikat kepada para pemegang sahamnya.'),
          q('Your percentage of ownership depends on how many shares you hold, compared with the total issued shares.', 'Peratus pemilikan anda bergantung kepada bilangan saham yang anda pegang berbanding jumlah issued shares.')],
        items: [
          { t: '<b>Shareholder</b> — pemilik saham; pemilik bersama syarikat', c: C.elec, k: 1 },
          { t: '<b>Equity</b> — kepentingan pemilikan dalam perniagaan', c: C.amber, k: 2 },
          { t: 'Ekuiti ≠ pinjaman: tiada pulangan tetap yang dijanjikan', c: C.dim, k: 3 },
          { t: '<b>Issued shares</b> — jumlah saham yang telah diterbitkan', c: C.green, k: 4 }],
        side: { kicker: 'FORMULA', title: 'Peratus pemilikan', k: 5, items: [{ t: 'Saham dipegang ÷ Jumlah issued shares × 100%', c: C.amber, k: 5 }] }
      }),
      /* 7 · percentage ownership calc */
      L.calc({
        label: 'PERATUS PEMILIKAN', kicker: 'B · CONTOH PENGIRAAN', title: 'Berapa peratus yang anda miliki?', ptitle: 'SYARIKAT HIPOTETIKAL · ILUSTRASI', h: 430,
        cues: [
          q('Here is a simple example. Imagine a company that has issued one million shares.', 'Contoh mudah. Bayangkan sebuah syarikat yang telah menerbitkan satu juta unit saham.'),
          q('You buy ten thousand of those shares.', 'Anda membeli sepuluh ribu unit daripada saham tersebut.'),
          q('Ten thousand divided by one million equals zero point zero one. Multiply by one hundred, and you own one percent of the company.', 'Sepuluh ribu dibahagi satu juta bersamaan 0.01. Darab seratus, dan anda memiliki satu peratus syarikat itu.'),
          q('If another investor holds two hundred thousand shares, they own twenty percent.', 'Jika pelabur lain memegang dua ratus ribu unit, mereka memiliki dua puluh peratus.'),
          q('The more shares you hold relative to the total, the larger your ownership. It is always relative, never absolute.', 'Semakin banyak saham yang anda pegang berbanding jumlah keseluruhan, semakin besar pemilikan anda. Ia sentiasa relatif.')],
        lines: [
          { t: 'Issued shares            = 1,000,000 unit', k: 0 },
          { t: 'Saham anda               =    10,000 unit', k: 1 },
          { t: 'Pemilikan  = 10,000 ÷ 1,000,000 × 100%', k: 2 },
          { t: '           = <span class="em">1%</span>', k: 2, d: 2 },
          { t: 'Pelabur B  = 200,000 ÷ 1,000,000 × 100% = <span class="em">20%</span>', k: 3 }]
      }),
      /* 8 · C — RM100,000 business */
      E.donut({
        label: 'CONTOH PERNIAGAAN', kicker: 'C · UNDERSTANDING EQUITY', title: 'Perniagaan memerlukan modal RM100,000', ptitle: 'KEDAI KOPI HIPOTETIKAL · ILUSTRASI',
        cues: [
          q('Now let us understand equity through a small business.', 'Sekarang mari fahami ekuiti melalui sebuah perniagaan kecil.'),
          q('Imagine a friend wants to open a coffee shop. She needs one hundred thousand ringgit in capital to start.', 'Bayangkan seorang rakan ingin membuka kedai kopi. Dia memerlukan modal seratus ribu ringgit untuk bermula.'),
          q('She puts in ninety thousand ringgit of her own money, but she is short by ten thousand.', 'Dia menyumbang sembilan puluh ribu ringgit wang sendiri, tetapi masih kurang sepuluh ribu.'),
          q('You invest ten thousand ringgit. In exchange, you receive ten percent ownership of the business.', 'Anda melabur sepuluh ribu ringgit. Sebagai pertukaran, anda menerima sepuluh peratus pemilikan perniagaan itu.'),
          q('Ten thousand out of one hundred thousand is ten percent. That ten percent is your equity in the coffee shop.', 'Sepuluh ribu daripada seratus ribu ialah sepuluh peratus. Sepuluh peratus itulah ekuiti anda dalam kedai kopi tersebut.'),
          q('If the shop earns a profit and the owners decide to distribute part of it, you are entitled to your ten percent share of what is distributed.', 'Jika kedai itu untung dan pemilik memutuskan untuk mengagihkan sebahagiannya, anda berhak kepada sepuluh peratus daripada jumlah yang diagihkan.'),
          q('If the business grows and becomes more valuable, your ten percent becomes more valuable too.', 'Jika perniagaan berkembang dan nilainya meningkat, nilai sepuluh peratus anda juga meningkat.'),
          q('But if the shop struggles or closes, you could lose part or all of your ten thousand ringgit. Ownership means sharing both upside and risk.', 'Tetapi jika kedai itu bermasalah atau tutup, anda boleh kehilangan sebahagian atau keseluruhan sepuluh ribu ringgit. Pemilikan bermakna berkongsi potensi untung dan risiko.')],
        segs: [{ v: 90, c: C.blue, k: 2, lbl: '90%' }, { v: 10, c: C.amber, k: 3, lbl: '10%', hk: 4 }],
        center: [{ t: 'RM100,000', s: 'MODAL DIPERLUKAN', k: 1 }, { t: '10%', s: 'EKUITI ANDA', c: C.amber, k: 4 }],
        legend: [{ t: 'Pemilik asal · RM90,000 · 90%', c: C.blue, k: 2 }, { t: 'Anda · RM10,000 · 10%', c: C.amber, k: 3 }],
        ctitle: 'APA MAKSUD 10% EKUITI', lines: [{ t: 'RM10,000 ÷ RM100,000 = <span class="em">10%</span>', k: 4 }, { t: '✓ 10% daripada untung yang diagihkan', k: 5 }, { t: '✓ Nilai meningkat jika perniagaan berkembang', k: 6 }, { t: '✕ Boleh rugi jika perniagaan gagal', k: 7 }]
      }),
      /* 9 · link to listed company */
      L.calc({
        label: 'DARI KEDAI KE SYARIKAT TERSENARAI', kicker: 'C · KONSEP YANG SAMA, SKALA BERBEZA', title: 'Bagaimana ini berkait dengan syarikat tersenarai?', ptitle: 'ILUSTRASI', h: 470,
        cues: [
          q('A publicly listed company works on the same principle, just on a much larger scale.', 'Syarikat tersenarai awam beroperasi dengan prinsip yang sama, cuma dalam skala yang jauh lebih besar.'),
          q('Suppose our coffee shop divides its ownership into one hundred thousand shares. Your ten percent would be ten thousand shares.', 'Andaikan kedai kopi kita membahagikan pemilikannya kepada seratus ribu unit saham. Sepuluh peratus anda bersamaan sepuluh ribu unit.'),
          q('A large listed company may have hundreds of millions, or even billions, of issued shares.', 'Syarikat tersenarai yang besar mungkin mempunyai ratusan juta, malah berbilion, issued shares.'),
          q('So if you buy one thousand shares in a company with one billion issued shares, you own zero point zero zero zero one percent.', 'Jadi jika anda membeli seribu unit dalam syarikat yang mempunyai satu bilion issued shares, anda memiliki 0.0001 peratus.'),
          q('That is a very small slice. But it is still real ownership, with the same type of rights as every other ordinary shareholder.', 'Itu bahagian yang sangat kecil. Tetapi ia tetap pemilikan sebenar, dengan jenis hak yang sama seperti pemegang saham biasa yang lain.'),
          q('These rights typically include receiving dividends when declared, and voting at general meetings, in proportion to the shares you hold.', 'Hak ini lazimnya termasuk menerima dividen apabila diisytiharkan, dan mengundi di mesyuarat agung, mengikut kadar saham yang dipegang.')],
        lines: [
          { t: 'Kedai kopi : 100,000 saham → anda 10,000 = <span class="em">10%</span>', k: 1 },
          { t: 'Syarikat tersenarai : 1,000,000,000 saham', k: 2 },
          { t: 'Anda beli : 1,000 saham', k: 3 },
          { t: '1,000 ÷ 1,000,000,000 × 100% = <span class="em">0.0001%</span>', k: 3, d: 1.5 },
          { t: 'Kecil — tetapi tetap pemilikan sebenar', k: 4 },
          { t: 'Hak: dividen (jika diisytihar) · undi di AGM', k: 5 }]
      }),
      /* 10 · D — public vs private */
      L.table({
        label: 'AWAM VS PERSENDIRIAN', kicker: 'D · PUBLICLY LISTED VS PRIVATE', title: 'Syarikat tersenarai awam vs syarikat persendirian', fs: 23,
        cues: [
          q('Not every company can be bought on the stock market. This depends on whether the company is publicly listed.', 'Bukan setiap syarikat boleh dibeli di pasaran saham. Ia bergantung sama ada syarikat itu tersenarai awam.'),
          q('A private company in Malaysia usually carries "Sdn Bhd" in its name. Its shares are held privately and cannot be bought by the public on an exchange.', 'Syarikat persendirian di Malaysia biasanya menggunakan "Sdn Bhd". Sahamnya dipegang secara persendirian dan tidak boleh dibeli oleh orang awam di bursa.'),
          q('A public company carries "Berhad". Only a public company can apply to be listed, but not every Berhad company is actually listed.', 'Syarikat awam menggunakan "Berhad". Hanya syarikat awam boleh memohon untuk disenaraikan, tetapi bukan setiap syarikat Berhad tersenarai.'),
          q('A publicly listed company is a public company whose shares are admitted to trading on a stock exchange, such as Bursa Malaysia.', 'Syarikat tersenarai awam ialah syarikat awam yang sahamnya diterima untuk didagangkan di bursa saham, seperti Bursa Malaysia.'),
          q('Listed companies must follow listing requirements, including publishing financial reports and making timely announcements to the market.', 'Syarikat tersenarai mesti mematuhi keperluan penyenaraian, termasuk menerbitkan laporan kewangan dan membuat pengumuman tepat pada masanya.'),
          q('This disclosure is important for investors, because it lets the public examine the company before deciding to invest.', 'Pendedahan ini penting kerana ia membolehkan orang awam menilai syarikat sebelum membuat keputusan melabur.')],
        cols: ['Ciri', 'Syarikat persendirian', 'Syarikat tersenarai awam'], colw: ['24%', '38%', '38%'],
        rows: [
          ['Nama lazim', 'Sdn Bhd', 'Berhad (yang tersenarai)'],
          ['Pemegang saham', 'Terhad · dipegang secara persendirian', 'Orang awam & institusi'],
          ['Jual beli saham', 'Tidak di bursa', 'Di bursa saham (Bursa Malaysia)'],
          ['Pendedahan', 'Terhad kepada umum', 'Laporan kewangan & pengumuman berkala'],
          ['Peraturan', 'Akta Syarikat 2016', 'Akta Syarikat + Listing Requirements Bursa']],
        rowK: [1, 2, 3, 4, 4],
        note: { t: 'Nota: Bukan setiap "Berhad" tersenarai di bursa.', k: 2, d: 3 }
      }),
      /* 11 · brand vs company */
      L.table({
        label: 'JENAMA VS SYARIKAT', kicker: 'D · BRAND ≠ LISTED COMPANY', title: 'Jenama yang dikenali — siapa pemiliknya?', fs: 21,
        cues: [
          q('Here is a common mistake beginners make: assuming that every famous brand is a listed company you can invest in.', 'Inilah kesilapan biasa pemula: menganggap setiap jenama terkenal ialah syarikat tersenarai yang boleh dilaburkan.'),
          q('A brand is a name or logo. What you invest in is the company that owns or operates that brand.', 'Jenama ialah nama atau logo. Yang anda labur ialah syarikat yang memiliki atau mengendalikan jenama itu.'),
          q('The iPhone brand belongs to Apple Inc., which is listed in the United States, not on Bursa Malaysia.', 'Jenama iPhone milik Apple Inc., yang tersenarai di Amerika Syarikat, bukan di Bursa Malaysia.'),
          q('McDonald\'s Corporation is listed on the New York Stock Exchange. But McDonald\'s restaurants in Malaysia are operated by a local licensee, Gerbang Alaf Restaurants Sdn Bhd, which is a private company.', 'McDonald\'s Corporation tersenarai di New York Stock Exchange. Tetapi restoran McDonald\'s di Malaysia dikendalikan oleh pemegang lesen tempatan, Gerbang Alaf Restaurants Sdn Bhd, sebuah syarikat persendirian.'),
          q('So buying a Big Mac in Kuala Lumpur supports a private Malaysian company, even though the global brand owner is listed overseas.', 'Jadi membeli burger di Kuala Lumpur menyokong syarikat persendirian Malaysia, walaupun pemilik jenama global tersenarai di luar negara.'),
          q('MR.DIY stores are operated by MR D.I.Y. Group (M) Berhad, which is listed on the Main Market of Bursa Malaysia.', 'Kedai MR.DIY dikendalikan oleh MR D.I.Y. Group (M) Berhad, yang tersenarai di Pasaran Utama Bursa Malaysia.'),
          q('PETRONAS is a good example of a parent and its subsidiaries. The parent, Petroliam Nasional Berhad, is not listed, but some of its subsidiaries, such as PETRONAS Dagangan Berhad, are listed on Bursa Malaysia.', 'PETRONAS ialah contoh syarikat induk dan subsidiari. Syarikat induk, Petroliam Nasional Berhad, tidak tersenarai, tetapi beberapa subsidiarinya, seperti PETRONAS Dagangan Berhad, tersenarai di Bursa Malaysia.'),
          q('The lesson: always check which company owns the business, and whether that company is actually listed, before assuming you can buy its shares.', 'Pengajarannya: sentiasa semak syarikat mana yang memiliki perniagaan, dan sama ada ia benar-benar tersenarai, sebelum menganggap anda boleh membeli sahamnya.')],
        cols: ['Jenama', 'Syarikat di belakangnya', 'Tersenarai?'], colw: ['26%', '46%', '28%'], colColor: [null, null, '#e8b44c'],
        rows: [
          ['iPhone', 'Apple Inc.', 'Ya · NASDAQ (AAPL)'],
          ["McDonald's (global)", "McDonald's Corporation", 'Ya · NYSE (MCD)'],
          ["McDonald's Malaysia", 'Gerbang Alaf Restaurants Sdn Bhd (pemegang lesen)', 'Tidak · persendirian'],
          ['MR.DIY', 'MR D.I.Y. Group (M) Berhad', 'Ya · Bursa (5296)'],
          ['PETRONAS (induk)', 'Petroliam Nasional Berhad', 'Tidak tersenarai'],
          ['Stesen minyak PETRONAS', 'PETRONAS Dagangan Berhad (subsidiari)', 'Ya · Bursa Malaysia']],
        rowK: [2, 3, [3, 3], 5, 6, [6, 4]],
        note: { t: 'Jenama ≠ syarikat. Semak pemilik sebenar & status penyenaraian.', k: 7 }
      }),
      /* 12 · E — stock exchange */
      L.bullets({
        label: 'BURSA SAHAM', kicker: 'E · INTRODUCTION TO THE STOCK MARKET', title: 'Apa itu bursa saham? · Bursa Malaysia',
        cues: [
          q('So where are listed shares bought and sold? On a stock exchange.', 'Jadi di mana saham tersenarai dibeli dan dijual? Di bursa saham.'),
          q('A stock exchange is an organised and regulated marketplace where buyers and sellers trade listed securities through a central system.', 'Bursa saham ialah pasaran tersusun dan dikawal selia di mana pembeli dan penjual memperdagangkan sekuriti tersenarai melalui sistem berpusat.'),
          q('In Malaysia, the stock exchange is operated by Bursa Malaysia, through its subsidiary Bursa Malaysia Securities Berhad.', 'Di Malaysia, bursa saham dikendalikan oleh Bursa Malaysia, melalui subsidiarinya Bursa Malaysia Securities Berhad.'),
          q('Bursa Malaysia offers three markets for companies: the Main Market for larger, established companies, the ACE Market for growth companies, and the LEAP Market for smaller companies, which is open only to sophisticated investors.', 'Bursa Malaysia menawarkan tiga pasaran: Main Market untuk syarikat besar dan mantap, ACE Market untuk syarikat pertumbuhan, dan LEAP Market untuk syarikat kecil, yang terbuka hanya kepada pelabur sofistikated.'),
          q('The capital market as a whole is regulated by the Securities Commission Malaysia, which protects investors and supervises market institutions.', 'Pasaran modal secara keseluruhan dikawal selia oleh Suruhanjaya Sekuriti Malaysia, yang melindungi pelabur dan menyelia institusi pasaran.'),
          q('Think of the exchange as a regulated marketplace. It does not decide prices. Prices come from buyers and sellers agreeing on a trade.', 'Anggaplah bursa sebagai pasaran yang dikawal selia. Ia tidak menetapkan harga. Harga terhasil apabila pembeli dan penjual bersetuju untuk berdagang.')],
        items: [
          { t: '<b>Stock exchange</b> — pasaran tersusun & dikawal selia untuk sekuriti tersenarai', c: C.elec, k: 1 },
          { t: '<b>Bursa Malaysia</b> — pengendali bursa di Malaysia', c: C.amber, k: 2 },
          { t: '<b>Suruhanjaya Sekuriti Malaysia (SC)</b> — pengawal selia pasaran modal', c: C.green, k: 4 },
          { t: 'Harga ditentukan oleh pembeli & penjual, bukan oleh bursa', c: C.dim, k: 5 }],
        side: { kicker: 'BURSA MALAYSIA', title: 'Tiga pasaran', k: 3, items: [{ t: '<b>Main Market</b> — syarikat besar & mantap', c: C.amber, k: 3 }, { t: '<b>ACE Market</b> — syarikat pertumbuhan', c: C.elec, k: 3, d: 2 }, { t: '<b>LEAP Market</b> — syarikat kecil · pelabur sofistikated sahaja', c: C.dim, k: 3, d: 4.5 }] }
      }),
      /* 13 · why companies list */
      L.cards({
        label: 'KENAPA SYARIKAT DISENARAIKAN', kicker: 'E · WHY COMPANIES LIST', title: 'Kenapa syarikat menyenaraikan saham mereka?', cols: 2, h: 190,
        cues: [
          q('Why would a company choose to list its shares on the stock exchange?', 'Mengapa sesebuah syarikat memilih untuk menyenaraikan sahamnya di bursa?'),
          q('The main reason is to raise capital. By selling new shares to the public, a company can fund expansion, new factories, or new branches.', 'Sebab utama ialah mengumpul modal. Dengan menjual saham baharu kepada orang awam, syarikat boleh membiayai pengembangan, kilang atau cawangan baharu.'),
          q('Unlike a loan, money raised by selling shares does not need to be repaid with interest. The new shareholders become co-owners instead.', 'Berbeza dengan pinjaman, wang daripada penjualan saham tidak perlu dibayar balik dengan faedah. Sebaliknya, pemegang saham baharu menjadi pemilik bersama.'),
          q('Listing also gives existing owners a way to sell part of their holdings, and it can raise the company\'s public profile.', 'Penyenaraian juga memberi pemilik sedia ada cara menjual sebahagian pegangan, dan boleh meningkatkan profil syarikat.'),
          q('In return, the company accepts more rules: regular financial reporting, timely disclosure, and stronger corporate governance.', 'Sebagai balasan, syarikat menerima lebih banyak peraturan: laporan kewangan berkala, pendedahan tepat pada masanya, dan tadbir urus korporat yang lebih kukuh.')],
        cards: [
          { n: '01', t: 'Mengumpul modal', b: 'Dana untuk pengembangan, kilang, cawangan baharu.', c: C.elec, k: 1 },
          { n: '02', t: 'Bukan pinjaman', b: 'Tiada faedah untuk dibayar balik — pemegang saham menjadi pemilik bersama.', c: C.elec, k: 2 },
          { n: '03', t: 'Kecairan & profil', b: 'Pemilik sedia ada boleh menjual pegangan; profil syarikat meningkat.', c: C.green, k: 3 },
          { n: '04', t: 'Tanggungjawab', b: 'Laporan kewangan, pendedahan & tadbir urus yang lebih ketat.', c: C.amber, k: 4 }]
      }),
      /* 14 · primary vs secondary */
      L.flow({
        label: 'PASARAN PRIMER & SEKUNDER', kicker: 'E · PRIMARY VS SECONDARY MARKET', title: 'Di mana wang anda pergi?', per: 3, bh: 120, y0: 200, rg: 110,
        cues: [
          q('Now, a very important distinction: the primary market and the secondary market.', 'Sekarang, perbezaan yang sangat penting: pasaran primer dan pasaran sekunder.'),
          q('The primary market is where a company issues new shares and sells them directly to investors for the first time.', 'Pasaran primer ialah tempat syarikat menerbitkan saham baharu dan menjualnya terus kepada pelabur buat kali pertama.'),
          q('The best-known example is an IPO, or Initial Public Offering. It is the first time a company offers its shares to the public before listing.', 'Contoh paling dikenali ialah IPO, atau Initial Public Offering, iaitu tawaran awam permulaan. Ia kali pertama syarikat menawarkan sahamnya kepada orang awam sebelum disenaraikan.'),
          q('In an IPO for new shares, the money paid by investors flows to the company, which then uses it for its business plans.', 'Dalam IPO untuk saham baharu, wang yang dibayar pelabur mengalir kepada syarikat, yang kemudian menggunakannya untuk rancangan perniagaan.'),
          q('Once the shares are listed, they trade on the secondary market. Here, investors buy and sell existing shares among themselves.', 'Selepas disenaraikan, saham didagangkan di pasaran sekunder. Di sini, pelabur membeli dan menjual saham sedia ada sesama mereka.'),
          q('When you buy shares on the secondary market, your money goes to the seller, not to the company.', 'Apabila anda membeli saham di pasaran sekunder, wang anda pergi kepada penjual, bukan kepada syarikat.'),
          q('So most everyday trading on Bursa Malaysia is secondary market activity. The company does not receive new money from these trades.', 'Jadi kebanyakan dagangan harian di Bursa Malaysia ialah aktiviti pasaran sekunder. Syarikat tidak menerima wang baharu daripada dagangan ini.')],
        steps: [
          { t: 'Syarikat', s: 'TERBITKAN SAHAM BAHARU', c: C.amber, k: 1 },
          { t: 'IPO · Primary market', s: 'TAWARAN KALI PERTAMA', c: C.amber, k: 2 },
          { t: 'Pelabur awal', s: 'WANG → SYARIKAT', c: C.green, k: 3 },
          { t: 'Saham disenaraikan', s: 'BURSA MALAYSIA', c: C.text, k: 4, d: -.6 },
          { t: 'Secondary market', s: 'JUAL BELI SESAMA PELABUR', c: C.elec, k: 4 },
          { t: 'Pelabur baharu', s: 'WANG → PENJUAL', c: C.elec, k: 5 }],
        note: { t: 'Primer: wang → syarikat · Sekunder: wang → penjual (pelabur lain)', k: 6 }
      }),
      /* 15 · how to buy/sell */
      L.sop({
        label: 'CARA JUAL BELI', kicker: 'E · HOW INVESTORS TRADE', title: 'Bagaimana pelabur membeli dan menjual saham', cols: 1, h: 78, fs: 25,
        cues: [
          q('How does an ordinary investor actually buy shares on the secondary market? Here is the basic flow.', 'Bagaimana pelabur biasa sebenarnya membeli saham di pasaran sekunder? Inilah aliran asasnya.'),
          q('First, you open a trading account with a licensed stockbroking firm, known as a Participating Organisation of Bursa Malaysia.', 'Pertama, buka akaun dagangan dengan firma broker saham berlesen, dikenali sebagai Participating Organisation Bursa Malaysia.'),
          q('You also need a CDS account, the Central Depository System account, which records the shares you own electronically.', 'Anda juga memerlukan akaun CDS, iaitu Central Depository System, yang merekodkan pegangan saham anda secara elektronik.'),
          q('Next, you place a buy order through your broker, by phone through a remisier or dealer, or through an online platform.', 'Seterusnya, anda membuat pesanan beli melalui broker, sama ada melalui remisier atau dealer, atau platform dalam talian.'),
          q('On Bursa Malaysia, shares are normally traded in board lots of one hundred shares.', 'Di Bursa Malaysia, saham biasanya didagangkan dalam board lot, iaitu satu lot bersamaan seratus unit saham.'),
          q('Your order is matched with a seller\'s order in the exchange\'s trading system. The trade is then settled, and the shares are credited to your CDS account.', 'Pesanan anda dipadankan dengan pesanan penjual dalam sistem dagangan bursa. Dagangan kemudian diselesaikan, dan saham dikreditkan ke akaun CDS anda.')],
        steps: [
          { t: 'Buka akaun dagangan dengan broker berlesen (Participating Organisation)', c: C.elec, k: 1 },
          { t: 'Buka akaun CDS — rekod pegangan saham secara elektronik', c: C.elec, k: 2 },
          { t: 'Buat pesanan beli / jual — remisier, dealer atau platform dalam talian', c: C.amber, k: 3 },
          { t: '1 board lot = 100 unit saham', c: C.amber, k: 4 },
          { t: 'Pesanan dipadankan di sistem dagangan bursa → penyelesaian → saham dikreditkan ke CDS', c: C.green, k: 5 }]
      }),
      /* 16 · F — market cap */
      L.calc({
        label: 'MARKET CAPITALISATION', kicker: 'F · MARKET CAPITALISATION', title: 'Berapa "besar" syarikat ini di pasaran?', ptitle: 'SYARIKAT HIPOTETIKAL · ILUSTRASI', h: 420,
        cues: [
          q('Finally, how do we measure the size of a listed company? One common measure is market capitalisation, or market cap.', 'Akhir sekali, bagaimana kita mengukur saiz syarikat tersenarai? Satu ukuran biasa ialah market capitalisation, atau market cap.'),
          q('Market capitalisation is the total market value of all of a company\'s issued shares.', 'Market capitalisation ialah jumlah nilai pasaran bagi semua issued shares sesebuah syarikat.'),
          q('The formula is simple: share price multiplied by total issued shares.', 'Formulanya mudah: harga saham didarab dengan jumlah issued shares.'),
          q('Imagine a company with four hundred million issued shares, trading at two ringgit fifty sen per share.', 'Bayangkan syarikat dengan empat ratus juta issued shares, didagangkan pada harga dua ringgit lima puluh sen sesaham.'),
          q('Two ringgit fifty multiplied by four hundred million equals one billion ringgit. That is its market capitalisation.', 'Dua ringgit lima puluh darab empat ratus juta bersamaan satu bilion ringgit. Itulah market capitalisation syarikat tersebut.'),
          q('If the share price rises to three ringgit, the market cap becomes one point two billion ringgit, even though the business itself may not have changed that day.', 'Jika harga saham naik ke tiga ringgit, market cap menjadi satu perpuluhan dua bilion ringgit, walaupun perniagaannya mungkin tidak berubah pada hari itu.'),
          q('Remember, market cap is not the company\'s revenue, and it is not its profit. It is the value the market places on its shares at a given moment.', 'Ingat, market cap bukan hasil syarikat, dan bukan keuntungannya. Ia ialah nilai yang diletakkan pasaran ke atas sahamnya pada satu-satu masa.')],
        lines: [
          { t: 'Market Cap = Harga Saham × Jumlah Issued Shares', k: 2 },
          { t: 'Harga saham     = RM2.50', k: 3 },
          { t: 'Issued shares   = 400,000,000', k: 3, d: 1 },
          { t: 'Market Cap      = RM2.50 × 400,000,000 = <span class="em">RM1,000,000,000</span>', k: 4 },
          { t: 'Jika harga RM3.00 → RM3.00 × 400,000,000 = <span class="em">RM1.2 bilion</span>', k: 5 }],
        note: { t: 'Market cap ≠ revenue ≠ profit. Ia nilai pasaran saham pada satu-satu masa.', k: 6 }
      }),
      /* 17 · price vs size */
      E.bars({
        label: 'HARGA ≠ SAIZ', kicker: 'F · HARGA SAHAM TINGGI ≠ SYARIKAT BESAR', title: 'Bandingkan dua syarikat', ptitle: 'MARKET CAP · RM JUTA · ILUSTRASI', max: 2400, bw: 220, h: 540,
        cues: [
          q('Here is a common misunderstanding. Many beginners think a higher share price means a bigger company. That is not necessarily true.', 'Inilah salah faham biasa. Ramai pemula menyangka harga saham yang tinggi bermaksud syarikat lebih besar. Itu tidak semestinya benar.'),
          q('Company A trades at ten ringgit per share, with fifty million issued shares. Its market cap is five hundred million ringgit.', 'Syarikat A berharga sepuluh ringgit sesaham, dengan lima puluh juta issued shares. Market capnya lima ratus juta ringgit.'),
          q('Company B trades at only one ringgit, but it has two billion issued shares. Its market cap is two billion ringgit.', 'Syarikat B hanya berharga satu ringgit, tetapi mempunyai dua bilion issued shares. Market capnya dua bilion ringgit.'),
          q('Company B has the lower share price, yet the market values it at four times Company A.', 'Syarikat B mempunyai harga saham lebih rendah, namun pasaran menilainya empat kali ganda Syarikat A.'),
          q('So never judge a company\'s size, or whether it is cheap or expensive, from the share price alone.', 'Jadi jangan menilai saiz syarikat, atau sama ada ia murah atau mahal, berdasarkan harga saham semata-mata.')],
        bars: [{ t: 'Syarikat A', t2: 'RM10.00 × 50 juta', v: 500, c: C.blue, lbl: 'RM500 juta', k: 1 }, { t: 'Syarikat B', t2: 'RM1.00 × 2,000 juta', v: 2000, c: C.amber, lbl: 'RM2,000 juta', k: 2 }],
        side: { kicker: 'PENGAJARAN', title: 'Harga saham sahaja tidak cukup', k: 3, items: [{ t: 'Harga tinggi ≠ syarikat besar', c: C.bear, k: 3 }, { t: 'Lihat harga × issued shares', c: C.amber, k: 3, d: 1.5 }, { t: 'Harga rendah ≠ "murah"', c: C.bear, k: 4 }] }
      }),
      /* 18 · summary */
      L.summary({
        title: 'Stocks in Everyday Life — perkara utama', size: 28, points: [
          { t: 'Saham = satu unit pemilikan dalam syarikat · shareholder = pemilik', s: q('A share is a unit of ownership in a company, and a shareholder is one of its owners.', 'Saham ialah satu unit pemilikan dalam syarikat, dan shareholder ialah salah seorang pemiliknya.') },
          { t: 'Equity = kepentingan pemilikan · % = saham dipegang ÷ issued shares', s: q('Equity is an ownership interest. Your percentage equals shares held divided by total issued shares.', 'Equity ialah kepentingan pemilikan. Peratus anda ialah saham dipegang dibahagi jumlah issued shares.') },
          { t: 'Jenama ≠ syarikat tersenarai — semak pemilik & status penyenaraian', s: q('A brand is not always a listed company. Check who owns it and whether that company is listed.', 'Jenama tidak semestinya syarikat tersenarai. Semak siapa pemiliknya dan sama ada syarikat itu tersenarai.') },
          { t: 'Primer (IPO): wang → syarikat · Sekunder: wang → penjual', s: q('In the primary market, money goes to the company. In the secondary market, it goes to the seller.', 'Di pasaran primer, wang pergi kepada syarikat. Di pasaran sekunder, wang pergi kepada penjual.') },
          { t: 'Market cap = harga saham × issued shares — bukan revenue, bukan profit', s: q('Market cap equals share price times issued shares. It is not revenue, and it is not profit.', 'Market cap bersamaan harga saham darab issued shares. Ia bukan revenue, dan bukan profit.') },
          { t: 'Saham bukan sekadar nombor di skrin — ia pemilikan dalam perniagaan', s: q('A stock is not simply a number on a trading screen. It represents ownership in a business.', 'Saham bukan sekadar nombor di skrin dagangan. Ia mewakili pemilikan dalam sebuah perniagaan.') }]
      }),
      /* 19 · series */
      E.series({ cur: '01', cues: [q('In Video Two, we will ask a deeper question: why should you understand stocks at all? We will look at wealth, inflation and financial literacy.', 'Dalam Video Dua, kita tanya soalan yang lebih mendalam: mengapa anda perlu memahami saham? Kita akan lihat kekayaan, inflasi dan literasi kewangan.')] }),
      /* 20 · outro */
      E.outro({
        next: 'Seterusnya: Video 02 — Why You Should Understand Stock',
        cues: [
          q('This content is prepared strictly for educational and informational purposes. It does not constitute investment advice, a recommendation to buy or sell any financial instrument, or a guarantee of investment returns.', 'Kandungan ini disediakan semata-mata untuk tujuan pendidikan dan maklumat. Ia bukan nasihat pelaburan, cadangan membeli atau menjual mana-mana instrumen kewangan, atau jaminan pulangan.'),
          q('Investors should conduct their own research and understand the risks involved before making investment decisions.', 'Pelabur hendaklah membuat kajian sendiri dan memahami risiko sebelum membuat keputusan pelaburan.'),
          q('Capital Market Institute. Understanding Markets. Building Knowledge.', 'Capital Market Institute. Understanding Markets. Building Knowledge.')]
      })
    ]
  });
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
