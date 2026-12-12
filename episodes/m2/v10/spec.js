/* CMI Equity Series · Modul 2 — VIDEO 10: i3investor untuk Saham Malaysia (Subtopik 6) */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('../_lib.js');
  const c = L.col;
  const TABS = ['Ringkasan', 'Keputusan suku', 'Pengumuman', 'Entitlement', 'Insider', 'Forum'];
  function grid(S, body, cols, rows, t0, ats, o = {}) {
    const html = `<table class="t" style="width:100%"><thead><tr>${cols.map((h, i) => `<th style="text-align:${i && !o.left ? 'right' : 'left'};font-size:15px;padding:10px 12px">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((v, i) => `<td style="text-align:${i && !o.left ? 'right' : 'left'};font-family:${i && !o.left ? 'JBM' : 'Inter'};font-size:${o.fs || 21}px;padding:10px 12px">${v}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    const d = S.el(html, { x: 24, y: o.y || 14, w: o.w || (parseFloat(body.style.width) - 48), parent: body }, { at: t0, dy: 0 });
    d.querySelectorAll('tbody tr').forEach((tr, i) => { S.show(tr, { at: ats[i] !== undefined ? ats[i] : ats[ats.length - 1] + .4 * (i - ats.length + 1), dy: 0, dx: -8 }); if (o.hl && o.hl[i]) S.hl(tr, o.hl[i], null); });
    return d;
  }
  const EPISODE = L.EP({
    id: 'm2/v10', video: 'VIDEO 10', title: 'i3investor',
    scenes: [
      L.scene({
        label: 'HOOK', cues: [
          ['Anda membaca di forum: “Saham ini pasti naik 50 peratus. Ada sumber dalaman!”', 'You read on a forum: "This stock will surely rise 50 percent. There is an inside source!"'],
          ['Pada masa yang sama, syarikat itu membuat pengumuman rasmi di Bursa Malaysia yang menunjukkan untungnya merosot.', 'At the same time, the company makes an official announcement on Bursa Malaysia showing that its profit has declined.'],
          ['Mana satu yang patut anda percayai? Dalam video ini, kita belajar membezakan perbincangan pelabur daripada maklumat rasmi.', 'Which should you trust? In this video, we learn to tell investor discussions apart from official information.']],
        build(S, C, H) {
          S.el('<div class="ptitle">FORUM · ILUSTRASI</div><div style="font:600 34px/1.35 Inter;color:#f1f5fb;margin-top:30px">“Saham ini pasti naik 50%. Ada sumber dalaman!”</div><div style="font:400 20px JBM;color:#5f6e86;margin-top:24px">— pengguna tanpa nama</div>', { x: 200, y: 110, w: 720, h: 400, cls: 'panel', style: 'padding:36px;border-top:3px solid #ef5350' }, { at: S.at(0, .2) });
          S.el('<div class="ptitle">PENGUMUMAN RASMI · ILUSTRASI</div><div style="font:600 30px/1.35 Inter;color:#f1f5fb;margin-top:30px">Keputusan kewangan suku tahunan</div><div style="font:700 46px JBM;color:#ef5350;margin-top:18px">Untung bersih ▼</div><div style="font:400 20px JBM;color:#5f6e86;margin-top:24px">— difailkan kepada Bursa Malaysia</div>', { x: 1000, y: 110, w: 720, h: 400, cls: 'panel', style: 'padding:36px;border-top:3px solid #26a69a' }, { at: S.at(1) });
          H.tag(S, 'PENDAPAT ≠ PENGUMUMAN RASMI', 790, 560, S.at(2), c.amber, { fs: 20 });
        }
      }),
      L.title({
        kicker: 'VIDEO 10 · MODUL 2 · COMPANY ANALYSIS', title: 'i3investor untuk<br>Saham Malaysia', sub: 'Profil syarikat · Keputusan suku · Pengumuman · Dividen · Insider',
        cues: [
          ['Selamat datang ke Video 10: i3investor untuk Kajian Saham Malaysia.', 'Welcome to Video 10: i3investor for Malaysian Stock Research.'],
          ['Kita akan belajar mencari profil syarikat, membaca keputusan suku tahunan, dan memahami pengumuman syarikat.', 'We will learn to find company profiles, read quarterly results, and understand company announcements.'],
          ['Kita juga akan menyemak maklumat dividen dan urus niaga pengarah, membezakan perbincangan pelabur daripada pengumuman rasmi, dan menyemak silang dengan Bursa Malaysia.', 'We will also check dividend information and director dealings, distinguish investor discussions from official announcements, and cross-check with Bursa Malaysia.']],
        obj: [{ t: 'Profil syarikat & keputusan suku tahunan', k: 1 }, { t: 'Pengumuman, dividen & urus niaga insider', k: 2 }, { t: 'Forum vs pengumuman rasmi', k: 2, d: 3.5 }, { t: 'Semak silang dengan Bursa Malaysia', k: 2, d: 5 }]
      }),
      L.bullets({
        label: 'PENGENALAN', kicker: 'PENGENALAN I3INVESTOR', title: 'Portal maklumat saham Malaysia',
        cues: [
          ['i3investor ialah portal maklumat pelaburan yang popular dalam kalangan pelabur Malaysia, di klse.i3investor.com.', 'i3investor is an investment information portal popular among Malaysian investors, at klse.i3investor.com.'],
          ['Halaman setiap saham mengumpulkan maklumat seperti harga, keputusan suku tahunan, pengumuman, entitlement atau dividen, dan urus niaga pengarah serta pemegang saham utama.', 'Each stock page gathers information such as price, quarterly results, announcements, entitlements or dividends, and dealings by directors and substantial shareholders.'],
          ['Ia juga mempunyai forum dan blog, di mana pengguna berkongsi pendapat.', 'It also has forums and blogs, where users share their opinions.'],
          ['Banyak maklumat asas boleh dibaca secara percuma. Sesetengah ciri mungkin memerlukan akaun. Paparan dalam video ini ialah ilustrasi ringkas — nama menu sebenar mungkin berbeza.', 'Much of the basic information can be read for free. Some features may require an account. The displays in this video are simplified illustrations — actual menu names may differ.']],
        items: [{ t: 'Portal maklumat saham · klse.i3investor.com', c: c.elec, k: 0, d: .5 }, { t: 'Harga · keputusan suku · pengumuman · entitlement · insider', c: c.amber, k: 1 }, { t: 'Forum & blog: pendapat pengguna', c: c.bear, k: 2 }, { t: 'Paparan = ilustrasi · nama menu mungkin berbeza', c: c.dim, k: 3 }]
      }),
      L.scene({
        label: 'PROFIL SYARIKAT', cues: [
          ['Langkah pertama: cari syarikat menggunakan nama atau kod saham. Setiap saham di Bursa Malaysia mempunyai kod saham yang unik.', 'Step one: search for the company by name or stock code. Each stock on Bursa Malaysia has a unique stock code.'],
          ['Halaman profil biasanya menunjukkan pasaran — Pasaran Utama atau Pasaran ACE — sektor, harga terkini dan ringkasan maklumat syarikat.', 'The profile page usually shows the market — Main Market or ACE Market — the sector, the latest price and a summary of company information.'],
          ['Pastikan anda memilih saham biasa syarikat itu, dan bukan waran atau sekuriti lain yang mempunyai nama hampir sama.', "Make sure you select the company's ordinary shares, and not warrants or other securities with similar names."]],
        build(S, C, H) {
          H.head(S, 'LANGKAH 1', 'Cari & semak profil syarikat', S.at(0, -.3));
          const b = H.ui(S, { x: 60, y: 160, w: 1800, h: 560, url: 'klse.i3investor.com', tabs: TABS, on: [{ i: 0, k: 1 }], at: S.at(0, -.1) });
          const rows = [['Nama', 'ABC BERHAD (rekaan)'], ['Kod saham', '9xxx · ilustrasi'], ['Pasaran', 'Main Market'], ['Sektor', 'Industrial Products & Services'], ['Harga terakhir', 'RM2.00']];
          rows.forEach(([k, v], i) => S.el(`<div style="display:flex;gap:30px;font:400 24px Inter"><span style="width:240px;color:#7d8ba3">${k}</span><span style="color:#f1f5fb;font-weight:600">${v}</span></div>`, { x: 40, y: 30 + i * 62, w: 900, parent: b }, { at: S.at(1, .3 + i * .5), dy: 0, dx: -8 }));
          S.el('<div class="small" style="font-size:20px;line-height:1.5">Pilih <b style="color:#26a69a">saham biasa</b> —<br>bukan waran (cth. ABC-WA)<br>atau sekuriti lain.</div>', { x: 1100, y: 40, w: 600, parent: b }, { at: S.at(2) });
        }
      }),
      L.scene({
        label: 'KEPUTUSAN SUKU', cues: [
          ['Langkah kedua: keputusan suku tahunan. Jadual ini biasanya menyenaraikan revenue, untung dan EPS bagi setiap suku.', 'Step two: quarterly results. This table usually lists revenue, profit and E P S for each quarter.'],
          ['Bagi ABC Berhad, jumlah empat suku memberikan revenue RM500 juta, dan untung bersih RM57 juta — sama dengan angka tahunan yang kita kaji sebelum ini.', 'For ABC Berhad, the four quarters add up to revenue of RM500 million, and net profit of RM57 million — the same as the annual figures we studied before.'],
          ['Bandingkan suku keempat dengan suku yang sama tahun lepas. Revenue naik daripada 120 kepada 137 juta, iaitu 14.2 peratus. Untung bersih naik daripada 13 kepada 16.5 juta, iaitu 26.9 peratus.', 'Compare the fourth quarter with the same quarter last year. Revenue rose from 120 to 137 million, which is 14.2 percent. Net profit rose from 13 to 16.5 million, which is 26.9 percent.'],
          ['Jumlah EPS empat suku terkini, kira-kira 14.25 sen, ialah EPS 12 bulan lepas — asas kepada trailing P/E.', 'The sum of E P S for the latest four quarters, about 14.25 sen, is the trailing 12-month E P S — the basis of the trailing P E.']],
        build(S, C, H) {
          H.head(S, 'LANGKAH 2', 'Membaca keputusan suku tahunan', S.at(0, -.3));
          const b = H.ui(S, { x: 60, y: 160, w: 1800, h: 580, url: 'klse.i3investor.com · ABC · Keputusan suku', tabs: TABS, on: [{ i: 1, k: 0 }], at: S.at(0, -.1) });
          grid(S, b, ['Suku · RM juta · ilustrasi', 'Revenue', 'Untung bersih', 'EPS (sen)', 'YoY revenue', 'YoY untung'], [['S1', '115', '12.0', '3.00', '', ''], ['S2', '120', '13.5', '3.38', '', ''], ['S3', '128', '15.0', '3.75', '', ''], ['S4', '137', '16.5', '4.13', '<span style="color:#26a69a">+14.2%</span>', '<span style="color:#26a69a">+26.9%</span>'], ['<b>Jumlah 4 suku</b>', '<b>500</b>', '<b>57.0</b>', '<b>≈14.25</b>', '', '']],
            S.at(0, .2), [S.at(0, .6), S.at(0, 1), S.at(0, 1.4), S.at(0, 1.8), S.at(1)], { hl: [null, null, null, S.at(2), S.at(3)] });
          H.tag(S, 'S4 TAHUN LEPAS: REVENUE 120 · UNTUNG 13', 84, 160 + 108 + 360, S.at(2, .5), '#9aa8be');
        }
      }),
      L.scene({
        label: 'PENGUMUMAN', cues: [
          ['Langkah ketiga: pengumuman syarikat. Syarikat tersenarai wajib membuat pengumuman kepada Bursa Malaysia mengikut Keperluan Penyenaraian.', 'Step three: company announcements. Listed companies must make announcements to Bursa Malaysia under the Listing Requirements.'],
          ['Jenis pengumuman biasa termasuk keputusan kewangan, entitlement seperti dividen, perubahan kepentingan pengarah, dan perubahan kepentingan pemegang saham utama.', "Common announcement types include financial results, entitlements such as dividends, changes in directors' interests, and changes in substantial shareholders' interests."],
          ['Ada juga pengumuman tentang kontrak baharu, cadangan korporat dan perubahan lembaga pengarah.', 'There are also announcements about new contracts, corporate proposals and board changes.'],
          ['i3investor memaparkan semula pengumuman ini. Untuk butiran penuh, buka dokumen asal yang difailkan di laman Bursa Malaysia.', 'i3investor displays these announcements. For full details, open the original document filed on the Bursa Malaysia website.']],
        build(S, C, H) {
          H.head(S, 'LANGKAH 3', 'Pengumuman syarikat', S.at(0, -.3));
          const b = H.ui(S, { x: 60, y: 160, w: 1800, h: 580, url: 'klse.i3investor.com · ABC · Pengumuman', tabs: TABS, on: [{ i: 2, k: 0 }], at: S.at(0, -.1) });
          grid(S, b, ['Tarikh · ilustrasi', 'Kategori', 'Tajuk'], [['—', 'Financial Results', 'Keputusan kewangan suku keempat'], ['—', 'Entitlements', 'Dividen akhir 3.5 sen sesaham'], ['—', "Changes in Director's Interest", 'Pengarah membeli 200,000 saham'], ['—', "Changes in Substantial Shareholder's Interest", 'Pemegang saham utama menjual 1.5 juta saham'], ['—', 'General Announcement', 'Kontrak baharu bernilai RM80 juta']],
            S.at(0, .3), [S.at(1, .5), S.at(1, 1.5), S.at(1, 3), S.at(1, 4.5), S.at(2)], { left: 1, fs: 20 });
          H.tag(S, 'SUMBER ASAL: PENGUMUMAN DI LAMAN BURSA MALAYSIA', 84, 160 + 108 + 380, S.at(3), c.bull);
        }
      }),
      L.scene({
        label: 'DIVIDEN', cues: [
          ['Langkah keempat: maklumat dividen, biasanya di bahagian entitlement.', 'Step four: dividend information, usually in the entitlement section.'],
          ['Anda boleh melihat jenis dividen, jumlah sesaham, tarikh ex, tarikh kelayakan dan tarikh bayaran.', 'You can see the type of dividend, the amount per share, the ex-date, the entitlement date and the payment date.'],
          ['Gunakan sejarah dividen untuk menilai konsistensi. Adakah dividen stabil, meningkat, atau tidak menentu?', 'Use the dividend history to assess consistency. Is the dividend stable, rising, or irregular?'],
          ['Ingat apa yang kita pelajari: jumlahkan dividen bagi tempoh 12 bulan yang betul, dan asingkan dividen khas.', 'Remember what we learned: add up dividends for the correct 12-month period, and separate out special dividends.']],
        build(S, C, H) {
          H.head(S, 'LANGKAH 4', 'Maklumat dividen & entitlement', S.at(0, -.3));
          const b = H.ui(S, { x: 60, y: 160, w: 1800, h: 580, url: 'klse.i3investor.com · ABC · Entitlement', tabs: TABS, on: [{ i: 3, k: 0 }], at: S.at(0, -.1) });
          grid(S, b, ['Jenis · ilustrasi', 'Sen', 'Tarikh ex', 'Kelayakan', 'Bayaran'], [['Dividen akhir FY semasa', '3.5', 'T−1', 'T', 'T + beberapa minggu'], ['Dividen interim FY semasa', '2.5', '—', '—', '—'], ['Dividen akhir FY lepas', '3.0', '—', '—', '—'], ['Dividen interim FY lepas', '2.0', '—', '—', '—']],
            S.at(0, .3), [S.at(1), S.at(1, 1), S.at(2), S.at(2, .7)], { fs: 21 });
          H.tag(S, 'FY SEMASA: 2.5 + 3.5 = 6.0 SEN · FY LEPAS: 5.0 SEN', 84, 160 + 108 + 330, S.at(2, 2), c.bull);
          H.tag(S, 'JUMLAHKAN 12 BULAN YANG BETUL · ASINGKAN DIVIDEN KHAS', 84, 160 + 108 + 380, S.at(3), c.amber);
        }
      }),
      L.scene({
        label: 'INSIDER', cues: [
          ['Langkah kelima: urus niaga pengarah dan pemegang saham utama.', 'Step five: dealings by directors and substantial shareholders.'],
          ['Bahagian ini menyenaraikan siapa yang membeli atau menjual, jumlah saham, tarikh, dan sama ada kepentingan itu langsung atau tidak langsung.', 'This section lists who bought or sold, the number of shares, the date, and whether the interest is direct or indirect.'],
          ['Maklumat ini berasal daripada pengumuman rasmi yang diwajibkan oleh undang-undang dan Keperluan Penyenaraian.', 'This information comes from official announcements required by law and the Listing Requirements.'],
          ['Cara mentafsir urus niaga ini dengan betul — dan hadnya — akan dibincangkan dalam Video 12.', 'How to interpret these dealings correctly — and their limits — will be discussed in Video 12.']],
        build(S, C, H) {
          H.head(S, 'LANGKAH 5', 'Urus niaga pengarah & pemegang saham utama', S.at(0, -.3));
          const b = H.ui(S, { x: 60, y: 160, w: 1800, h: 580, url: 'klse.i3investor.com · ABC · Insider', tabs: TABS, on: [{ i: 4, k: 0 }], at: S.at(0, -.1) });
          grid(S, b, ['Nama · ilustrasi', 'Jawatan', 'Jenis', 'Saham', 'Kepentingan'], [['Pengarah A', 'Pengarah', '<span style="color:#26a69a">Beli</span>', '200,000', 'Langsung'], ['Syarikat Pegangan B', 'Pemegang saham utama', '<span style="color:#ef5350">Jual</span>', '1,500,000', 'Langsung'], ['Pengarah C', 'Pengarah', '<span style="color:#26a69a">Beli</span>', '50,000', 'Tidak langsung']],
            S.at(0, .3), [S.at(1), S.at(1, 1.2), S.at(1, 2.4)], { fs: 21 });
          H.tag(S, 'SUMBER: PENGUMUMAN RASMI · TAFSIRAN → VIDEO 12', 84, 160 + 108 + 330, S.at(2), c.amber);
        }
      }),
      L.compare({
        label: 'FORUM VS RASMI', kicker: 'PERBINCANGAN VS PENGUMUMAN RASMI', title: 'Bezakan pendapat daripada fakta', h: 430,
        cues: [
          ['Sekarang, bahagian yang sangat penting: forum dan blog berbanding pengumuman rasmi.', 'Now, a very important part: forums and blogs versus official announcements.'],
          ['Perbincangan pelabur ialah pendapat peribadi. Ia boleh berguna untuk idea, tetapi boleh juga berat sebelah, tidak tepat, atau bertujuan mempengaruhi harga.', 'Investor discussions are personal opinions. They can be useful for ideas, but they can also be biased, inaccurate, or intended to influence the price.'],
          ['Penulis mungkin sudah memegang saham itu, dan tiada siapa yang mengesahkan dakwaan mereka.', 'The writer may already own the stock, and nobody verifies their claims.'],
          ['Pengumuman rasmi pula difailkan oleh syarikat kepada Bursa Malaysia, dan tertakluk kepada Keperluan Penyenaraian dan undang-undang sekuriti.', 'Official announcements are filed by the company with Bursa Malaysia, and are subject to the Listing Requirements and securities laws.'],
          ['Jadi, gunakan forum untuk mencari soalan — dan pengumuman rasmi untuk mencari jawapan.', 'So, use forums to find questions — and official announcements to find answers.']],
        cols: [{ h: 'FORUM & BLOG', c: c.bear, tag: 'PENDAPAT', k: 1, items: [{ t: 'Pendapat peribadi — boleh berat sebelah', k: 1, d: .5 }, { t: 'Mungkin tidak tepat atau bertujuan mempengaruhi harga', k: 1, d: 3 }, { t: 'Dakwaan tidak disahkan', k: 2 }] },
        { h: 'PENGUMUMAN RASMI', c: c.bull, tag: 'DIFAILKAN', k: 3, items: [{ t: 'Difailkan syarikat kepada Bursa Malaysia', k: 3, d: .5 }, { t: 'Tertakluk kepada Keperluan Penyenaraian & undang-undang', k: 3, d: 2.5 }, { t: 'Sumber utama untuk keputusan', k: 3, d: 4.5 }] }],
        note: { t: 'Forum → cari soalan. Pengumuman rasmi → cari jawapan.', k: 4 }
      }),
      L.scene({
        label: 'SEMAK SILANG', cues: [
          ['Akhir sekali, semak silang maklumat penting.', 'Finally, cross-check important information.'],
          ['Gunakan i3investor untuk akses pantas. Kemudian buka pengumuman asal di laman Bursa Malaysia untuk mengesahkan angka dan butiran.', 'Use i3investor for quick access. Then open the original announcement on the Bursa Malaysia website to confirm the figures and details.'],
          ['Untuk maklumat lebih mendalam, rujuk laporan tahunan dan laman perhubungan pelabur syarikat.', "For deeper information, refer to the annual report and the company's investor relations website."],
          ['Seperti dalam video sebelum ini, selepas kajian selesai, syarikat yang ingin dipantau boleh dimasukkan ke dalam senarai pantauan di platform equity anda — contohnya POEMS MY daripada Phillip Capital.', 'As in the previous video, once the research is done, the companies you want to monitor can be added to a watchlist on your equity platform — for example, POEMS MY from Phillip Capital.']],
        build(S, C, H) {
          H.head(S, 'SEMAK SILANG', 'Pantas → rasmi → mendalam', S.at(0, -.3));
          const st = [['01', 'i3investor', 'Akses pantas · ringkasan', c.elec, 1, 0], ['02', 'Bursa Malaysia', 'Pengumuman asal · sahkan', c.bull, 1, 2], ['03', 'Laporan tahunan & IR', 'Butiran mendalam', c.amber, 2, 0], ['04', 'Senarai pantauan', 'cth. POEMS MY · Phillip Capital', c.violet, 3, 0]];
          S.flow(st.map((s, i) => ({ id: 'n' + i, x: 60 + i * 460, y: 200, w: 410, h: 200, t: `<div style="font:700 20px JBM;color:${s[3]};margin-bottom:10px">${s[0]}</div>${s[1]}`, s: s[2], c: s[3], at: S.at(s[4], s[5]), fs: 27 })), st.slice(1).map((s, i) => ({ f: 'n' + i, to: 'n' + (i + 1), at: S.at(s[4], s[5] - .2) })));
          H.tag(S, 'ANGKA PENTING → SENTIASA SAHKAN DENGAN SUMBER RASMI', 60, 460, S.at(1, 4), c.bull);
        }
      }),
      L.mistakes({
        title: 'Elakkan kesilapan ini',
        cues: [
          ['Beberapa kesilapan biasa.', 'A few common mistakes.'],
          ['Satu, membuat keputusan berdasarkan khabar angin di forum.', 'One, making decisions based on forum rumours.'],
          ['Dua, membaca tajuk pengumuman sahaja tanpa membuka dokumen penuh.', 'Two, reading only the announcement headline without opening the full document.'],
          ['Tiga, tersilap memilih waran atau sekuriti lain dengan nama yang hampir sama.', 'Three, accidentally selecting a warrant or another security with a similar name.'],
          ['Empat, membandingkan suku semasa dengan suku sebelumnya sahaja, tanpa melihat suku yang sama tahun lepas.', 'Four, comparing the current quarter only with the previous quarter, without looking at the same quarter last year.']],
        items: [{ t: 'Keputusan berdasarkan khabar angin forum', f: 'Sahkan dengan pengumuman rasmi.', k: 1 }, { t: 'Baca tajuk sahaja', f: 'Buka dokumen penuh di laman Bursa.', k: 2 },
        { t: 'Tersilap pilih waran / sekuriti lain', f: 'Semak kod & jenis sekuriti.', k: 3 }, { t: 'Banding suku dengan suku sebelumnya sahaja', f: 'Lihat juga YoY — suku sama tahun lepas.', k: 4 }]
      }),
      L.summary({
        title: 'i3investor — apa yang perlu diingat',
        cues: [
          ['Ringkasnya.', 'To summarise.'],
          ['i3investor mengumpulkan profil, keputusan suku tahunan, pengumuman, dividen dan urus niaga insider bagi saham Bursa Malaysia.', 'i3investor gathers profiles, quarterly results, announcements, dividends and insider dealings for Bursa Malaysia stocks.'],
          ['Forum ialah pendapat; pengumuman rasmi ialah sumber utama. Sentiasa sahkan dengan laman Bursa Malaysia.', 'Forums are opinions; official announcements are the primary source. Always verify on the Bursa Malaysia website.'],
          ['Dalam video seterusnya, kita belajar membaca sentimen pasaran — dan mengapa harga boleh jatuh walaupun keputusan baik.', 'In the next video, we learn to read market sentiment — and why prices can fall even after good results.']],
        points: [{ t: 'Cari ikut nama / kod saham', k: 1 }, { t: 'Keputusan suku: banding YoY', k: 1, d: 2 }, { t: 'Pengumuman & entitlement dividen', k: 1, d: 4 }, { t: 'Insider: pengarah & pemegang saham utama', k: 1, d: 6 }, { t: 'Forum = pendapat', k: 2 }, { t: 'Sahkan di laman Bursa Malaysia', k: 2, d: 2.5 }],
        big: { t: 'Forum untuk <span style="color:#e8b44c">soalan</span> — pengumuman rasmi untuk <span style="color:#26a69a">jawapan</span>.', k: 3, y: 520 }
      }),
      L.refs({ items: [L.REF.i3, L.REF.bursaAnn, L.REF.bursaMR, L.REF.ca2016, L.REF.poems, L.REF.sc] }),
      L.disclaimer({ next: 'Seterusnya: Video 11 — Sentimen Pasaran', note: 'Paparan antara muka ialah ilustrasi ringkas. Syarikat, nama & angka ialah contoh ilustrasi. Rujuk laman rasmi setiap platform untuk ciri terkini.' })
    ]
  });
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
