/* CMI Equity Series · Modul 2 — VIDEO 02: Sektor & Model Perniagaan (Subtopik 2) */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('../_lib.js');
  const c = L.col;
  const SECT = [
    ['Financial Services', 'Faedah pinjaman, yuran, premium insurans', c.elec, 1, 0], ['Plantation', 'Jualan BTS, minyak sawit mentah & isirung', c.bull, 2, 0], ['Technology', 'Semikonduktor, pembuatan elektronik, perisian', c.cyan, 2, 3.5],
    ['Health Care', 'Hospital, sarung tangan, farmaseutikal', c.pink, 3, 0], ['Energy', 'Perkhidmatan minyak & gas · tenaga boleh baharu', c.orange, 3, 3.5], ['Construction', 'Kontrak projek bangunan & infrastruktur', c.amber, 4, 0],
    ['Property', 'Jualan pembangunan hartanah & sewaan', c.violet, 4, 2.5], ['Consumer Products & Services', 'Makanan, minuman, runcit, automotif', c.green, 5, 0], ['Industrial Products & Services', 'Bahan binaan, kimia, logam, pembungkusan', '#94a3b8', 5, 4],
    ['Telecommunications & Media', 'Langganan mudah alih, jalur lebar, iklan', c.blue, 6, 0], ['Transportation & Logistics', 'Tambang, caj pelabuhan, penghantaran', '#fb923c', 6, 3], ['Utilities', 'Elektrik, air, gas — tarif dikawal selia', '#facc15', 7, 0],
    ['REIT', 'Pendapatan sewa hartanah komersial', '#a78bfa', 7, 3.5]];
  const EPISODE = L.EP({
    id: 'm2/v02', video: 'VIDEO 02', title: 'Sektor & Model Perniagaan',
    scenes: [
      L.scene({
        label: 'HOOK', cues: [
          ['Andaikan harga minyak sawit mentah naik dengan ketara.', 'Suppose the price of crude palm oil rises sharply.'],
          ['Bagi syarikat perladangan, ini biasanya bermakna harga jualan lebih tinggi.', 'For plantation companies, this usually means higher selling prices.'],
          ['Tetapi bagi pengeluar makanan yang menggunakan minyak sawit sebagai bahan mentah, kos pula meningkat.', 'But for food manufacturers that use palm oil as a raw material, costs go up instead.'],
          ['Peristiwa yang sama, kesan berbeza. Sebab itu kita perlu memahami sektor dan model perniagaan.', 'The same event, different effects. That is why we need to understand sectors and business models.']],
        build(S, C, H) {
          S.flow([{ id: 'a', x: 660, y: 90, w: 600, h: 130, t: 'Harga CPO naik ▲', s: 'ILUSTRASI', c: c.amber, at: S.at(0, .2), fs: 32 },
          { id: 'b', x: 160, y: 360, w: 680, h: 200, t: 'Syarikat perladangan', s: 'Harga jualan ▲ · revenue cenderung ▲', c: c.bull, at: S.at(1), fs: 30 },
          { id: 'c', x: 1080, y: 360, w: 680, h: 200, t: 'Pengeluar makanan', s: 'Kos bahan mentah ▲ · margin tertekan', c: c.bear, at: S.at(2), fs: 30 }],
            [{ f: 'a', to: 'b', at: S.at(1, -.2), c: c.bull }, { f: 'a', to: 'c', at: S.at(2, -.2), c: c.bear }]);
          H.tag(S, 'PERISTIWA SAMA · KESAN BERBEZA', 760, 620, S.at(3), c.amber, { fs: 20 });
        }
      }),
      L.title({
        kicker: 'VIDEO 02 · MODUL 2 · COMPANY ANALYSIS', title: 'Sektor & Model Perniagaan', sub: 'Sektor Bursa Malaysia · Sumber revenue · Model perniagaan · Kitaran ekonomi',
        cues: [
          ['Selamat datang ke Video 02: Sektor dan Model Perniagaan.', 'Welcome to Video 02: Sectors and Business Models.'],
          ['Kita mulakan dengan maksud sektor, dan sektor-sektor utama di Bursa Malaysia.', 'We begin with what a sector is, and the main sectors on Bursa Malaysia.'],
          ['Kemudian, bagaimana industri berbeza menjana revenue, dan jenis-jenis model perniagaan.', 'Then, how different industries generate revenue, and the types of business models.'],
          ['Akhir sekali, kesan kitaran ekonomi, dan mengapa kita membandingkan syarikat dalam industri yang sama.', 'Finally, the effect of economic cycles, and why we compare companies within the same industry.']],
        obj: [{ t: 'Maksud sektor & klasifikasi Bursa', k: 1 }, { t: 'Bagaimana setiap industri menjana revenue', k: 2 }, { t: 'Enam jenis model perniagaan', k: 2, d: 2 }, { t: 'Kitaran ekonomi & perbandingan sektor', k: 3 }],
        art(S, C, H) { [c.elec, c.bull, c.amber, c.violet, c.pink, c.cyan].forEach((cc, i) => S.el('', { x: 1300 + (i % 3) * 170, y: 420 + Math.floor(i / 3) * 130, w: 150, h: 110, style: `border:1.5px solid ${cc}88;border-radius:10px;background:${cc}14` }, { at: S.at(0, .6 + i * .15), scale: .1 })); }
      }),
      L.bullets({
        label: 'APA ITU SEKTOR', kicker: 'APA ITU SEKTOR', title: 'Kumpulan syarikat dengan perniagaan serupa',
        cues: [
          ['Sektor ialah kumpulan syarikat yang menjalankan perniagaan yang serupa.', 'A sector is a group of companies that carry out similar businesses.'],
          ['Bursa Malaysia mengklasifikasikan syarikat tersenarai mengikut sektor dan subsektor, terutamanya berdasarkan sumber revenue utama mereka.', 'Bursa Malaysia classifies listed companies into sectors and sub-sectors, based mainly on their main sources of revenue.'],
          ['Klasifikasi ini dikemas kini dari semasa ke semasa. Syarikat juga boleh dipindahkan ke sektor lain apabila perniagaannya berubah.', 'This classification is updated from time to time. A company can also be moved to another sector when its business changes.'],
          ['Mengetahui sektor membantu kita memilih perbandingan yang adil, dan memahami risiko yang dikongsi oleh syarikat dalam industri yang sama.', 'Knowing the sector helps us choose fair comparisons, and understand the risks shared by companies in the same industry.']],
        items: [{ t: 'Kumpulan syarikat dengan perniagaan serupa', c: c.amber, k: 0, d: .5 }, { t: 'Bursa: sektor → subsektor, ikut sumber revenue utama', c: c.amber, k: 1 }, { t: 'Klasifikasi boleh berubah dari semasa ke semasa', c: c.amber, k: 2 }, { t: 'Membantu perbandingan adil & memahami risiko bersama', c: c.green, k: 3 }],
        side(S, C, H) {
          S.flow([{ id: 'a', x: 1250, y: 150, w: 520, h: 110, t: 'SEKTOR', s: 'cth. Financial Services', c: c.elec, at: S.at(1), fs: 26 },
          { id: 'b', x: 1250, y: 330, w: 520, h: 110, t: 'SUBSEKTOR', s: 'cth. Banking · Insurance', c: c.cyan, at: S.at(1, 1.2), fs: 26 },
          { id: 'c', x: 1250, y: 510, w: 520, h: 110, t: 'SYARIKAT TERSENARAI', s: 'dikelaskan ikut revenue utama', c: c.amber, at: S.at(1, 2.4), fs: 26 }],
            [{ f: 'a', to: 'b', at: S.at(1, 1) }, { f: 'b', to: 'c', at: S.at(1, 2.2) }]);
        }
      }),
      L.scene({
        label: 'SEKTOR BURSA', hold: 1, cues: [
          ['Antara sektor utama di Bursa Malaysia, dan bagaimana setiap satu menjana pendapatan:', 'Here are the main sectors on Bursa Malaysia, and how each one generates income:'],
          ['Financial Services, seperti bank dan syarikat insurans, menjana pendapatan daripada faedah pinjaman, yuran dan premium.', 'Financial Services, such as banks and insurers, earn income from loan interest, fees and premiums.'],
          ['Plantation menjual buah tandan segar, minyak sawit mentah dan isirung sawit. Technology pula merangkumi semikonduktor, pembuatan elektronik dan perisian.', 'Plantation companies sell fresh fruit bunches, crude palm oil and palm kernel. Technology covers semiconductors, electronics manufacturing and software.'],
          ['Health Care merangkumi hospital, sarung tangan dan farmaseutikal. Energy pula termasuk perkhidmatan minyak dan gas, serta subsektor tenaga boleh baharu.', 'Health Care includes hospitals, gloves and pharmaceuticals. Energy includes oil and gas services, as well as a renewable energy sub-sector.'],
          ['Construction menjana pendapatan daripada kontrak projek. Property pula daripada jualan pembangunan hartanah dan sewaan.', 'Construction earns revenue from project contracts. Property earns from sales of property developments and rentals.'],
          ['Consumer Products & Services menjual makanan, minuman, barangan runcit dan automotif. Industrial Products & Services membekalkan bahan binaan, bahan kimia, logam dan pembungkusan.', 'Consumer Products and Services sell food, beverages, retail goods and automotive products. Industrial Products and Services supply building materials, chemicals, metals and packaging.'],
          ['Telecommunications & Media menjana pendapatan daripada langganan dan iklan. Transportation & Logistics pula daripada tambang, caj pelabuhan dan penghantaran.', 'Telecommunications and Media earn from subscriptions and advertising. Transportation and Logistics earn from fares, port charges and deliveries.'],
          ['Utilities membekalkan elektrik, air dan gas, biasanya dengan tarif yang dikawal selia. REIT pula menjana pendapatan sewa daripada hartanah seperti pusat beli-belah dan pejabat.', 'Utilities supply electricity, water and gas, usually with regulated tariffs. And REITs earn rental income from properties such as shopping malls and offices.'],
          ['Senarai penuh dan terkini, termasuk subsektor, boleh disemak di laman web Bursa Malaysia.', 'The full and latest list, including sub-sectors, can be checked on the Bursa Malaysia website.']],
        build(S, C, H) {
          H.head(S, 'SEKTOR UTAMA · BURSA MALAYSIA', 'Sektor berbeza, sumber pendapatan berbeza', S.at(0, -.3));
          const w = 432, h = 128, gap = 24;
          SECT.forEach((s, i) => {
            const cc = i % 4, r = Math.floor(i / 4);
            const d = S.el(`<div style="font:700 22px/1.2 Inter;color:${s[2]}">${s[0]}</div><div style="font:400 18px/1.35 Inter;color:#b8c3d4;margin-top:8px">${s[1]}</div>`, { x: 60 + cc * (w + gap), y: 160 + r * (h + 16), w, h, cls: 'panel', style: `padding:16px 20px;border-left:3px solid ${s[2]}` }, { at: S.at(s[3], s[4]), dy: 8 });
          });
          H.tag(S, 'SEMAK SENARAI TERKINI DI BURSAMALAYSIA.COM', 1376, 738, S.at(8), c.amber);
        }
      }),
      L.cards({
        label: 'MODEL PERNIAGAAN', kicker: 'JENIS MODEL PERNIAGAAN', title: 'Bagaimana syarikat menjana keuntungan', h: 270, tfs: 25, bfs: 20,
        cues: [
          ['Selain sektor, kita perlu faham model perniagaan — iaitu bagaimana syarikat menjana keuntungan.', 'Besides the sector, we need to understand the business model — that is, how a company makes its profit.'],
          ['Pembuatan: syarikat menukar bahan mentah menjadi produk. Untung bergantung pada kos bahan, kecekapan kilang dan penggunaan kapasiti.', 'Manufacturing: the company turns raw materials into products. Profit depends on material costs, factory efficiency and capacity utilisation.'],
          ['Perdagangan dan pengedaran: membeli dan menjual semula. Margin biasanya nipis, jadi volume jualan dan pengurusan inventori sangat penting.', 'Trading and distribution: buying and reselling. Margins are usually thin, so sales volume and inventory management are crucial.'],
          ['Runcit: menjual terus kepada pengguna. Pemacu utama ialah jualan setiap kedai, kos sewa dan kos pekerja.', 'Retail: selling directly to consumers. The key drivers are sales per store, rental costs and staff costs.'],
          ['Perkhidmatan: menjual kepakaran atau masa. Aset fizikal biasanya kecil; aset utama ialah manusia dan kontrak.', 'Services: selling expertise or time. Physical assets are usually small; the main assets are people and contracts.'],
          ['Berasaskan aset: aset besar menjana pendapatan berulang, seperti REIT, utiliti dan pelabuhan. Pelaburan awal tinggi, tetapi pendapatan cenderung lebih stabil.', 'Asset-based: large assets generate recurring income, such as REITs, utilities and ports. The upfront investment is high, but income tends to be more stable.'],
          ['Berasaskan komoditi: harga jualan ditentukan oleh pasaran global, seperti perladangan, serta minyak dan gas. Untung sangat bergantung pada harga komoditi.', 'Commodity-based: selling prices are set by global markets, such as plantations, and oil and gas. Profit depends heavily on commodity prices.']],
        cards: [{ n: '01', tag: 'PEMBUATAN', t: 'Bahan mentah → produk', b: 'Pemacu: kos bahan, kecekapan kilang, penggunaan kapasiti.', k: 1, c: c.elec },
        { n: '02', tag: 'PERDAGANGAN', t: 'Beli & jual semula', b: 'Margin nipis — volume & pengurusan inventori sangat penting.', k: 2, c: c.cyan },
        { n: '03', tag: 'RUNCIT', t: 'Jual terus kepada pengguna', b: 'Pemacu: jualan setiap kedai, sewa & kos pekerja.', k: 3, c: c.green },
        { n: '04', tag: 'PERKHIDMATAN', t: 'Jual kepakaran & masa', b: 'Aset fizikal kecil — aset utama ialah manusia & kontrak.', k: 4, c: c.violet },
        { n: '05', tag: 'BERASASKAN ASET', t: 'Aset besar, pendapatan berulang', b: 'cth. REIT, utiliti, pelabuhan. Modal awal tinggi; pendapatan cenderung stabil.', k: 5, c: c.amber },
        { n: '06', tag: 'KOMODITI', t: 'Harga ditentukan pasaran global', b: 'cth. perladangan, minyak & gas. Untung sangat sensitif kepada harga komoditi.', k: 6, c: c.orange }]
      }),
      L.scene({
        label: 'MARGIN IKUT MODEL', cues: [
          ['Model perniagaan mempengaruhi berapa banyak untung yang tinggal daripada setiap ringgit jualan.', 'The business model affects how much profit is left from every ringgit of sales.'],
          ['Dalam ilustrasi ini, tiga syarikat masing-masing menjana revenue RM100 juta.', 'In this illustration, three companies each generate revenue of RM100 million.'],
          ['Pengedar mungkin hanya mendapat untung kasar RM8 juta. Pengilang, RM25 juta. Syarikat perisian, RM60 juta.', 'A distributor might earn a gross profit of only RM8 million. A manufacturer, RM25 million. A software company, RM60 million.'],
          ['Ini bukan bermakna perisian sentiasa lebih baik. Setiap model mempunyai risiko dan keperluan modal yang berbeza.', 'This does not mean software is always better. Each model has different risks and capital needs.'],
          ['Sebab itu, margin perlu dibandingkan dengan syarikat yang mempunyai model perniagaan serupa.', 'That is why margins should be compared with companies that have a similar business model.']],
        build(S, C, H) {
          H.head(S, 'MODEL PERNIAGAAN & MARGIN', 'Revenue sama, untung kasar berbeza', S.at(0, -.3));
          H.bars(S, { x: 60, y: 170, w: 1100, h: 560, title: 'UNTUNG KASAR · RM JUTA · REVENUE RM100 JUTA SETIAP SATU · ILUSTRASI', at: S.at(1, -.3), max: 100, bw: 190, gap: 110, items: [{ l: 'Pengedar', v: 8, txt: '8 · 8%', c: c.cyan, k: 2 }, { l: 'Pengilang', v: 25, txt: '25 · 25%', c: c.elec, k: 2, d: 2 }, { l: 'Perisian', v: 60, txt: '60 · 60%', c: c.violet, k: 2, d: 4 }] });
          const p = H.panel(S, 1190, 170, 670, 560, 'TAFSIRAN', S.at(3, -.3));
          S.bullets([{ t: 'Margin tinggi ≠ semestinya lebih baik', c: c.amber }, { t: 'Setiap model: risiko & keperluan modal berbeza', c: c.amber }, { t: 'Banding margin dengan model serupa', c: c.green }], 28, 80, 610, [S.at(3), S.at(3, 2), S.at(4)], { size: 25, parent: p });
        }
      }),
      L.scene({
        label: 'KITARAN EKONOMI', cues: [
          ['Ekonomi bergerak dalam kitaran: pengembangan, puncak, kemelesetan dan pemulihan.', 'The economy moves in cycles: expansion, peak, contraction and recovery.'],
          ['Sesetengah sektor bersifat kitaran — prestasinya cenderung naik dan turun mengikut ekonomi. Contohnya pembinaan, hartanah, automotif dan komoditi.', 'Some sectors are cyclical — their performance tends to rise and fall with the economy. For example, construction, property, automotive and commodities.'],
          ['Sektor lain lebih defensif, kerana permintaan agak stabil dalam apa jua keadaan — seperti utiliti, makanan asas dan penjagaan kesihatan.', 'Other sectors are more defensive, because demand is fairly stable in most conditions — such as utilities, basic food and health care.'],
          ['Kadar faedah juga memberi kesan berbeza. Contohnya, margin pinjaman bank dan permintaan hartanah boleh dipengaruhi oleh perubahan Kadar Dasar Semalaman, atau OPR.', 'Interest rates also have different effects. For example, bank lending margins and property demand can be affected by changes in the Overnight Policy Rate, or OPR.'],
          ['Ini hanyalah kecenderungan umum. Setiap syarikat tetap perlu dinilai berdasarkan perniagaannya sendiri.', 'These are only general tendencies. Each company still needs to be assessed on its own business.']],
        build(S, C, H) {
          H.head(S, 'KITARAN EKONOMI', 'Sektor kitaran vs defensif', S.at(0, -.3));
          const pts = []; for (let i = 0; i <= 40; i++) { const x = i / 40; pts.push([x, .5 + .32 * Math.sin(x * Math.PI * 2 - .3) + x * .05]); }
          H.plot(S, { x: 60, y: 170, w: 1100, h: 400, title: 'KITARAN EKONOMI · SKEMATIK', at: S.at(0, -.2), series: [{ pts, c: c.elec, k: 0, d: .2, dur: 2.6 }],
            tags: [{ x: .12, y: .62, t: 'Pengembangan', c: c.bull, k: 0, d: 1 }, { x: .30, y: .86, t: 'Puncak', c: c.amber, k: 0, d: 1.6 }, { x: .55, y: .45, t: 'Kemelesetan', c: c.bear, k: 0, d: 2.2, dx: 90 }, { x: .8, y: .2, dy: 40, t: 'Pemulihan', c: c.cyan, k: 0, d: 2.8 }] });
          const a = H.panel(S, 1190, 170, 670, 195, null, S.at(1, -.2), { style: 'border-left:3px solid #f59e0b' });
          S.el('<div class="h3" style="font-size:25px;color:#f59e0b">KITARAN</div><div class="body" style="font-size:21px;margin-top:8px">Pembinaan · hartanah · automotif · komoditi — prestasi cenderung ikut ekonomi</div>', { x: 26, y: 22, w: 620, parent: a }, { at: S.at(1) });
          const b = H.panel(S, 1190, 385, 670, 185, null, S.at(2, -.2), { style: 'border-left:3px solid #34d399' });
          S.el('<div class="h3" style="font-size:25px;color:#34d399">DEFENSIF</div><div class="body" style="font-size:21px;margin-top:8px">Utiliti · makanan asas · penjagaan kesihatan — permintaan lebih stabil</div>', { x: 26, y: 22, w: 620, parent: b }, { at: S.at(2) });
          S.el('<div class="body" style="font-size:24px;color:#9aa8be"><span style="color:#e8b44c;font-weight:700">Kadar faedah (OPR)</span> → margin pinjaman bank · permintaan hartanah · kos pinjaman syarikat</div>', { x: 60, y: 600, w: 1800 }, { at: S.at(3) });
          H.tag(S, 'KECENDERUNGAN UMUM — BUKAN PERATURAN MUTLAK', 60, 670, S.at(4), c.amber);
        }
      }),
      L.table({
        label: 'BANDING SEKTOR SAMA', kicker: 'BANDING DALAM INDUSTRI YANG SAMA', title: 'Setiap sektor ada ukuran khusus', colw: ['20%', '40%', '40%'], colColor: [null, '#e8b44c', null], fs: 22,
        cues: [
          ['Mengapa kita perlu membandingkan syarikat dalam industri yang sama?', 'Why should we compare companies within the same industry?'],
          ['Kerana setiap industri mempunyai struktur kewangan berbeza. Contohnya bank: deposit pelanggan ialah liabiliti, jadi nisbah hutang biasa tidak sesuai. Penganalisis melihat kualiti pinjaman dan nisbah modal.', 'Because each industry has a different financial structure. Take banks: customer deposits are liabilities, so the usual debt ratio does not fit. Analysts look at loan quality and capital ratios instead.'],
          ['Bagi REIT, kita melihat agihan seunit, gearing dan kadar penghunian. Bagi pembinaan, buku pesanan atau order book menunjukkan kerja masa depan.', 'For REITs, we look at distribution per unit, gearing and occupancy rates. For construction, the order book shows future work.'],
          ['Bagi perladangan, hasil tandan setiap hektar dan kos pengeluaran. Bagi hartanah, jualan baharu dan jualan belum dibil.', 'For plantations, yield per hectare and production cost. For property, new sales and unbilled sales.'],
          ['Jadi, sebelum membandingkan nisbah, pastikan anda membandingkan syarikat yang serupa.', 'So, before comparing ratios, make sure you are comparing similar companies.']],
        cols: ['Sektor', 'Ukuran tambahan penting', 'Sebab'],
        rows: [['Bank', 'Kualiti pinjaman · nisbah modal', 'Deposit ialah liabiliti — nisbah hutang biasa tidak sesuai'], ['REIT', 'Agihan seunit · gearing · penghunian', 'Pendapatan berasaskan sewa'], ['Pembinaan', 'Buku pesanan (order book)', 'Petunjuk kerja & revenue akan datang'], ['Perladangan', 'Hasil sehektar · kos pengeluaran', 'Untung sensitif kepada harga CPO'], ['Hartanah', 'Jualan baharu · jualan belum dibil', 'Revenue diiktiraf mengikut kemajuan projek']],
        rowK: [[1, .5], [2, 0], [2, 3], [3, 0], [3, 2.5]], note: { t: 'Banding nisbah hanya dengan syarikat yang serupa.', k: 4, y: 640 }
      }),
      L.mistakes({
        title: 'Elakkan kesilapan ini',
        cues: [
          ['Beberapa kesilapan biasa.', 'A few common mistakes.'],
          ['Satu, membandingkan nisbah syarikat daripada sektor yang sangat berbeza, seperti bank dengan syarikat teknologi.', 'One, comparing ratios of companies from very different sectors, such as a bank with a technology company.'],
          ['Dua, menganggap untung pada puncak kitaran akan berulang setiap tahun. Bagi syarikat kitaran, lihat prestasi merentasi satu kitaran penuh.', 'Two, assuming profit at the peak of a cycle will repeat every year. For cyclical companies, look at performance across a full cycle.'],
          ['Tiga, melabel sesuatu sektor sebagai selamat atau berisiko secara mutlak. Setiap syarikat berbeza.', 'Three, labelling a sector as safe or risky in absolute terms. Every company is different.'],
          ['Empat, tidak tahu dari mana revenue sebenar datang. Semak maklumat segmen dalam laporan tahunan.', 'Four, not knowing where revenue really comes from. Check the segment information in the annual report.']],
        items: [{ t: 'Banding bank dengan syarikat teknologi', f: 'Banding dalam sektor & subsektor yang sama.', k: 1 }, { t: 'Anggap untung puncak kitaran akan berulang', f: 'Nilai prestasi merentasi satu kitaran penuh.', k: 2 },
        { t: 'Label sektor “selamat” atau “berisiko” secara mutlak', f: 'Setiap syarikat berbeza — nilai perniagaannya sendiri.', k: 3 }, { t: 'Tidak tahu sumber revenue sebenar', f: 'Semak maklumat segmen dalam laporan tahunan.', k: 4 }]
      }),
      L.summary({
        title: 'Sektor & model perniagaan — apa yang perlu diingat',
        cues: [
          ['Ringkasnya.', 'To summarise.'],
          ['Sektor mengumpulkan syarikat dengan perniagaan serupa. Bursa Malaysia mengelaskannya terutamanya berdasarkan sumber revenue utama.', 'A sector groups companies with similar businesses. Bursa Malaysia classifies them mainly by their main source of revenue.'],
          ['Model perniagaan menentukan bagaimana revenue menjadi untung, dan risiko yang dihadapi.', 'The business model determines how revenue becomes profit, and the risks the company faces.'],
          ['Kitaran ekonomi dan kadar faedah memberi kesan berbeza kepada setiap sektor. Jadi, bandingkan syarikat yang serupa.', 'Economic cycles and interest rates affect each sector differently. So, compare similar companies.'],
          ['Dalam video seterusnya, kita lihat bagaimana revenue bertukar menjadi untung bersih dalam penyata pendapatan.', 'In the next video, we see how revenue turns into net profit in the income statement.']],
        points: [{ t: 'Sektor = syarikat dengan perniagaan serupa', k: 1 }, { t: 'Bursa: sektor & subsektor ikut revenue utama', k: 1, d: 2.5 }, { t: 'Model perniagaan → struktur margin & risiko', k: 2 }, { t: 'Kitaran vs defensif · kesan OPR', k: 3 }, { t: 'Banding syarikat yang serupa', k: 3, d: 2.5 }, { t: 'Semak segmen dalam laporan tahunan', k: 3, d: 4 }],
        big: { t: 'Kenali <span style="color:#e8b44c">industrinya</span> sebelum menilai angkanya.', k: 4, y: 520 }
      }),
      L.refs({ items: [L.REF.bursaSector, ['Bursa Malaysia — Sector & sub-sector updates (incl. Renewable Energy sub-sector, Jan 2025)', 'bursamalaysia.com'], L.REF.bnm, ['MASB — MFRS 8 Operating Segments', 'masb.org.my'], L.REF.sc, L.REF.cfa] }),
      L.disclaimer({ next: 'Seterusnya: Video 03 — Revenue hingga Untung Bersih' })
    ]
  });
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
