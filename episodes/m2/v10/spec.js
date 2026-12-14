/* CMI Equity Series · Module 2 — VIDEO 10: i3investor for Malaysian Stocks (Subtopic 6) */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('../_lib.js');
  const c = L.col;
  const TABS = ['Overview', 'Quarterly results', 'Announcements', 'Entitlement', 'Insider', 'Forum'];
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
          S.el('<div class="ptitle">FORUM · ILLUSTRATIVE</div><div style="font:600 34px/1.35 Inter;color:#f1f5fb;margin-top:30px">“This stock will surely rise 50%. I have an inside source!”</div><div style="font:400 20px JBM;color:#5f6e86;margin-top:24px">— anonymous user</div>', { x: 200, y: 110, w: 720, h: 400, cls: 'panel', style: 'padding:36px;border-top:3px solid #ef5350' }, { at: S.at(0, .2) });
          S.el('<div class="ptitle">OFFICIAL ANNOUNCEMENT · ILLUSTRATIVE</div><div style="font:600 30px/1.35 Inter;color:#f1f5fb;margin-top:30px">Quarterly financial results</div><div style="font:700 46px JBM;color:#ef5350;margin-top:18px">Net profit ▼</div><div style="font:400 20px JBM;color:#5f6e86;margin-top:24px">— filed with Bursa Malaysia</div>', { x: 1000, y: 110, w: 720, h: 400, cls: 'panel', style: 'padding:36px;border-top:3px solid #26a69a' }, { at: S.at(1) });
          H.tag(S, 'OPINION ≠ OFFICIAL ANNOUNCEMENT', 790, 560, S.at(2), c.amber, { fs: 20 });
        }
      }),
      L.title({
        kicker: 'VIDEO 10 · MODULE 2 · COMPANY ANALYSIS', title: 'i3investor for<br>Malaysian Stocks', sub: 'Company profile · Quarterly results · Announcements · Dividends · Insiders',
        cues: [
          ['Selamat datang ke Video 10: i3investor untuk Kajian Saham Malaysia.', 'Welcome to Video 10: i3investor for Malaysian Stock Research.'],
          ['Kita akan belajar mencari profil syarikat, membaca keputusan suku tahunan, dan memahami pengumuman syarikat.', 'We will learn to find company profiles, read quarterly results, and understand company announcements.'],
          ['Kita juga akan menyemak maklumat dividen dan urus niaga pengarah, membezakan perbincangan pelabur daripada pengumuman rasmi, dan menyemak silang dengan Bursa Malaysia.', 'We will also check dividend information and director dealings, distinguish investor discussions from official announcements, and cross-check with Bursa Malaysia.']],
        obj: [{ t: 'Company profile & quarterly results', k: 1 }, { t: 'Announcements, dividends & insider dealings', k: 2 }, { t: 'Forums vs official announcements', k: 2, d: 3.5 }, { t: 'Cross-check with Bursa Malaysia', k: 2, d: 5 }]
      }),
      L.bullets({
        label: 'INTRODUCTION', kicker: 'INTRODUCING I3INVESTOR', title: 'A Malaysian stock information portal',
        cues: [
          ['i3investor ialah portal maklumat pelaburan yang popular dalam kalangan pelabur Malaysia, di klse.i3investor.com.', 'i3investor is an investment information portal popular among Malaysian investors, at klse.i3investor.com.'],
          ['Halaman setiap saham mengumpulkan maklumat seperti harga, keputusan suku tahunan, pengumuman, entitlement atau dividen, dan urus niaga pengarah serta pemegang saham utama.', 'Each stock page gathers information such as price, quarterly results, announcements, entitlements or dividends, and dealings by directors and substantial shareholders.'],
          ['Ia juga mempunyai forum dan blog, di mana pengguna berkongsi pendapat.', 'It also has forums and blogs, where users share their opinions.'],
          ['Banyak maklumat asas boleh dibaca secara percuma. Sesetengah ciri mungkin memerlukan akaun. Paparan dalam video ini ialah ilustrasi ringkas — nama menu sebenar mungkin berbeza.', 'Much of the basic information can be read for free. Some features may require an account. The displays in this video are simplified illustrations — actual menu names may differ.']],
        items: [{ t: 'Stock information portal · klse.i3investor.com', c: c.elec, k: 0, d: .5 }, { t: 'Prices · quarterly results · announcements · entitlements · insiders', c: c.amber, k: 1 }, { t: 'Forums & blogs: users’ opinions', c: c.bear, k: 2 }, { t: 'Screens = illustrations · menu names may differ', c: c.dim, k: 3 }]
      }),
      L.scene({
        label: 'COMPANY PROFILE', cues: [
          ['Langkah pertama: cari syarikat menggunakan nama atau kod saham. Setiap saham di Bursa Malaysia mempunyai kod saham yang unik.', 'Step one: search for the company by name or stock code. Each stock on Bursa Malaysia has a unique stock code.'],
          ['Halaman profil biasanya menunjukkan pasaran — Pasaran Utama atau Pasaran ACE — sektor, harga terkini dan ringkasan maklumat syarikat.', 'The profile page usually shows the market — Main Market or ACE Market — the sector, the latest price and a summary of company information.'],
          ['Pastikan anda memilih saham biasa syarikat itu, dan bukan waran atau sekuriti lain yang mempunyai nama hampir sama.', "Make sure you select the company's ordinary shares, and not warrants or other securities with similar names."]],
        build(S, C, H) {
          H.head(S, 'STEP 1', 'Search & check the company profile', S.at(0, -.3));
          const b = H.ui(S, { x: 60, y: 160, w: 1800, h: 560, url: 'klse.i3investor.com', tabs: TABS, on: [{ i: 0, k: 1 }], at: S.at(0, -.1) });
          const rows = [['Name', 'ABC BERHAD (fictional)'], ['Stock code', '9xxx · illustrative'], ['Market', 'Main Market'], ['Sector', 'Industrial Products & Services'], ['Last price', 'RM2.00']];
          rows.forEach(([k, v], i) => S.el(`<div style="display:flex;gap:30px;font:400 24px Inter"><span style="width:240px;color:#7d8ba3">${k}</span><span style="color:#f1f5fb;font-weight:600">${v}</span></div>`, { x: 40, y: 30 + i * 62, w: 900, parent: b }, { at: S.at(1, .3 + i * .5), dy: 0, dx: -8 }));
          S.el('<div class="small" style="font-size:20px;line-height:1.5">Choose the <b style="color:#26a69a">ordinary shares</b> —<br>not warrants (e.g. ABC-WA)<br>or other securities.</div>', { x: 1100, y: 40, w: 600, parent: b }, { at: S.at(2) });
          H.plot(S, { x: 1160, y: 410, w: 660, h: 280, title: 'ABC · DAILY CANDLES · ILLUSTRATIVE', pad: 28, at: S.at(1, 2), series: [{ candles: 40, vol: .03, seed: 27, pts: [[0, .35], [.3, .5], [.45, .42], [.7, .62], [1, .7]], k: 1, d: 2.2, dur: 2.4 }] });
        }
      }),
      L.scene({
        label: 'QUARTERLY RESULTS', cues: [
          ['Langkah kedua: keputusan suku tahunan. Jadual ini biasanya menyenaraikan revenue, untung dan EPS bagi setiap suku.', 'Step two: quarterly results. This table usually lists revenue, profit and E P S for each quarter.'],
          ['Bagi ABC Berhad, jumlah empat suku memberikan revenue RM500 juta, dan untung bersih RM57 juta — sama dengan angka tahunan yang kita kaji sebelum ini.', 'For ABC Berhad, the four quarters add up to revenue of RM500 million, and net profit of RM57 million — the same as the annual figures we studied before.'],
          ['Bandingkan suku keempat dengan suku yang sama tahun lepas. Revenue naik daripada 120 kepada 137 juta, iaitu 14.2 peratus. Untung bersih naik daripada 13 kepada 16.5 juta, iaitu 26.9 peratus.', 'Compare the fourth quarter with the same quarter last year. Revenue rose from 120 to 137 million, which is 14.2 percent. Net profit rose from 13 to 16.5 million, which is 26.9 percent.'],
          ['Jumlah EPS empat suku terkini, kira-kira 14.25 sen, ialah EPS 12 bulan lepas — asas kepada trailing P/E.', 'The sum of E P S for the latest four quarters, about 14.25 sen, is the trailing 12-month E P S — the basis of the trailing P E.']],
        build(S, C, H) {
          H.head(S, 'STEP 2', 'Reading quarterly results', S.at(0, -.3));
          const b = H.ui(S, { x: 60, y: 160, w: 1800, h: 580, url: 'klse.i3investor.com · ABC · Quarterly results', tabs: TABS, on: [{ i: 1, k: 0 }], at: S.at(0, -.1) });
          grid(S, b, ['Quarter · RM million · illustrative', 'Revenue', 'Net profit', 'EPS (sen)', 'YoY revenue', 'YoY profit'], [['Q1', '115', '12.0', '3.00', '', ''], ['Q2', '120', '13.5', '3.38', '', ''], ['Q3', '128', '15.0', '3.75', '', ''], ['Q4', '137', '16.5', '4.13', '<span style="color:#26a69a">+14.2%</span>', '<span style="color:#26a69a">+26.9%</span>'], ['<b>Total of 4 quarters</b>', '<b>500</b>', '<b>57.0</b>', '<b>≈14.25</b>', '', '']],
            S.at(0, .2), [S.at(0, .6), S.at(0, 1), S.at(0, 1.4), S.at(0, 1.8), S.at(1)], { hl: [null, null, null, S.at(2), S.at(3)] });
          H.tag(S, 'Q4 LAST YEAR: REVENUE 120 · PROFIT 13', 84, 160 + 108 + 360, S.at(2, .5), '#9aa8be');
        }
      }),
      L.scene({
        label: 'ANNOUNCEMENTS', cues: [
          ['Langkah ketiga: pengumuman syarikat. Syarikat tersenarai wajib membuat pengumuman kepada Bursa Malaysia mengikut Keperluan Penyenaraian.', 'Step three: company announcements. Listed companies must make announcements to Bursa Malaysia under the Listing Requirements.'],
          ['Jenis pengumuman biasa termasuk keputusan kewangan, entitlement seperti dividen, perubahan kepentingan pengarah, dan perubahan kepentingan pemegang saham utama.', "Common announcement types include financial results, entitlements such as dividends, changes in directors' interests, and changes in substantial shareholders' interests."],
          ['Ada juga pengumuman tentang kontrak baharu, cadangan korporat dan perubahan lembaga pengarah.', 'There are also announcements about new contracts, corporate proposals and board changes.'],
          ['i3investor memaparkan semula pengumuman ini. Untuk butiran penuh, buka dokumen asal yang difailkan di laman Bursa Malaysia.', 'i3investor displays these announcements. For full details, open the original document filed on the Bursa Malaysia website.']],
        build(S, C, H) {
          H.head(S, 'STEP 3', 'Company announcements', S.at(0, -.3));
          const b = H.ui(S, { x: 60, y: 160, w: 1800, h: 580, url: 'klse.i3investor.com · ABC · Announcements', tabs: TABS, on: [{ i: 2, k: 0 }], at: S.at(0, -.1) });
          grid(S, b, ['Date · illustrative', 'Category', 'Title'], [['—', 'Financial Results', 'Fourth-quarter financial results'], ['—', 'Entitlements', 'Final dividend of 3.5 sen per share'], ['—', "Changes in Director's Interest", 'Director buys 200,000 shares'], ['—', "Changes in Substantial Shareholder's Interest", 'Substantial shareholder sells 1.5 million shares'], ['—', 'General Announcement', 'New contract worth RM80 million']],
            S.at(0, .3), [S.at(1, .5), S.at(1, 1.5), S.at(1, 3), S.at(1, 4.5), S.at(2)], { left: 1, fs: 20 });
          H.tag(S, 'ORIGINAL SOURCE: ANNOUNCEMENTS ON THE BURSA MALAYSIA WEBSITE', 84, 160 + 108 + 380, S.at(3), c.bull);
        }
      }),
      L.scene({
        label: 'DIVIDENDS', cues: [
          ['Langkah keempat: maklumat dividen, biasanya di bahagian entitlement.', 'Step four: dividend information, usually in the entitlement section.'],
          ['Anda boleh melihat jenis dividen, jumlah sesaham, tarikh ex, tarikh kelayakan dan tarikh bayaran.', 'You can see the type of dividend, the amount per share, the ex-date, the entitlement date and the payment date.'],
          ['Gunakan sejarah dividen untuk menilai konsistensi. Adakah dividen stabil, meningkat, atau tidak menentu?', 'Use the dividend history to assess consistency. Is the dividend stable, rising, or irregular?'],
          ['Ingat apa yang kita pelajari: jumlahkan dividen bagi tempoh 12 bulan yang betul, dan asingkan dividen khas.', 'Remember what we learned: add up dividends for the correct 12-month period, and separate out special dividends.']],
        build(S, C, H) {
          H.head(S, 'STEP 4', 'Dividend & entitlement information', S.at(0, -.3));
          const b = H.ui(S, { x: 60, y: 160, w: 1800, h: 580, url: 'klse.i3investor.com · ABC · Entitlement', tabs: TABS, on: [{ i: 3, k: 0 }], at: S.at(0, -.1) });
          grid(S, b, ['Type · illustrative', 'Sen', 'Ex-date', 'Entitlement', 'Payment'], [['Final dividend, current FY', '3.5', 'T−1', 'T', 'T + a few weeks'], ['Interim dividend, current FY', '2.5', '—', '—', '—'], ['Final dividend, previous FY', '3.0', '—', '—', '—'], ['Interim dividend, previous FY', '2.0', '—', '—', '—']],
            S.at(0, .3), [S.at(1), S.at(1, 1), S.at(2), S.at(2, .7)], { fs: 21 });
          H.tag(S, 'CURRENT FY: 2.5 + 3.5 = 6.0 SEN · PREVIOUS FY: 5.0 SEN', 84, 160 + 108 + 330, S.at(2, 2), c.bull);
          H.tag(S, 'ADD UP THE CORRECT 12 MONTHS · SEPARATE SPECIAL DIVIDENDS', 84, 160 + 108 + 380, S.at(3), c.amber);
        }
      }),
      L.scene({
        label: 'INSIDER', cues: [
          ['Langkah kelima: urus niaga pengarah dan pemegang saham utama.', 'Step five: dealings by directors and substantial shareholders.'],
          ['Bahagian ini menyenaraikan siapa yang membeli atau menjual, jumlah saham, tarikh, dan sama ada kepentingan itu langsung atau tidak langsung.', 'This section lists who bought or sold, the number of shares, the date, and whether the interest is direct or indirect.'],
          ['Maklumat ini berasal daripada pengumuman rasmi yang diwajibkan oleh undang-undang dan Keperluan Penyenaraian.', 'This information comes from official announcements required by law and the Listing Requirements.'],
          ['Cara mentafsir urus niaga ini dengan betul — dan hadnya — akan dibincangkan dalam Video 12.', 'How to interpret these dealings correctly — and their limits — will be discussed in Video 12.']],
        build(S, C, H) {
          H.head(S, 'STEP 5', 'Director & substantial shareholder dealings', S.at(0, -.3));
          const b = H.ui(S, { x: 60, y: 160, w: 1800, h: 580, url: 'klse.i3investor.com · ABC · Insider', tabs: TABS, on: [{ i: 4, k: 0 }], at: S.at(0, -.1) });
          grid(S, b, ['Name · illustrative', 'Position', 'Type', 'Shares', 'Interest'], [['Director A', 'Director', '<span style="color:#26a69a">Buy</span>', '200,000', 'Direct'], ['Holding Company B', 'Substantial shareholder', '<span style="color:#ef5350">Sell</span>', '1,500,000', 'Direct'], ['Director C', 'Director', '<span style="color:#26a69a">Buy</span>', '50,000', 'Indirect']],
            S.at(0, .3), [S.at(1), S.at(1, 1.2), S.at(1, 2.4)], { fs: 21 });
          H.tag(S, 'SOURCE: OFFICIAL ANNOUNCEMENTS · INTERPRETATION → VIDEO 12', 84, 160 + 108 + 330, S.at(2), c.amber);
        }
      }),
      L.compare({
        label: 'FORUM VS OFFICIAL', kicker: 'DISCUSSION VS OFFICIAL ANNOUNCEMENTS', title: 'Separate opinion from fact', h: 430,
        cues: [
          ['Sekarang, bahagian yang sangat penting: forum dan blog berbanding pengumuman rasmi.', 'Now, a very important part: forums and blogs versus official announcements.'],
          ['Perbincangan pelabur ialah pendapat peribadi. Ia boleh berguna untuk idea, tetapi boleh juga berat sebelah, tidak tepat, atau bertujuan mempengaruhi harga.', 'Investor discussions are personal opinions. They can be useful for ideas, but they can also be biased, inaccurate, or intended to influence the price.'],
          ['Penulis mungkin sudah memegang saham itu, dan tiada siapa yang mengesahkan dakwaan mereka.', 'The writer may already own the stock, and nobody verifies their claims.'],
          ['Pengumuman rasmi pula difailkan oleh syarikat kepada Bursa Malaysia, dan tertakluk kepada Keperluan Penyenaraian dan undang-undang sekuriti.', 'Official announcements are filed by the company with Bursa Malaysia, and are subject to the Listing Requirements and securities laws.'],
          ['Jadi, gunakan forum untuk mencari soalan — dan pengumuman rasmi untuk mencari jawapan.', 'So, use forums to find questions — and official announcements to find answers.']],
        cols: [{ h: 'FORUM & BLOG', c: c.bear, tag: 'OPINION', k: 1, items: [{ t: 'Personal opinion — can be biased', k: 1, d: .5 }, { t: 'May be inaccurate or meant to influence the price', k: 1, d: 3 }, { t: 'Claims are not verified', k: 2 }] },
        { h: 'OFFICIAL ANNOUNCEMENTS', c: c.bull, tag: 'FILED', k: 3, items: [{ t: 'Filed by the company with Bursa Malaysia', k: 3, d: .5 }, { t: 'Subject to the Listing Requirements & the law', k: 3, d: 2.5 }, { t: 'The primary source for decisions', k: 3, d: 4.5 }] }],
        note: { t: 'Forums → find questions. Official announcements → find answers.', k: 4 }
      }),
      L.scene({
        label: 'CROSS-CHECK', cues: [
          ['Akhir sekali, semak silang maklumat penting.', 'Finally, cross-check important information.'],
          ['Gunakan i3investor untuk akses pantas. Kemudian buka pengumuman asal di laman Bursa Malaysia untuk mengesahkan angka dan butiran.', 'Use i3investor for quick access. Then open the original announcement on the Bursa Malaysia website to confirm the figures and details.'],
          ['Untuk maklumat lebih mendalam, rujuk laporan tahunan dan laman perhubungan pelabur syarikat.', "For deeper information, refer to the annual report and the company's investor relations website."],
          ['Seperti dalam video sebelum ini, selepas kajian selesai, syarikat yang ingin dipantau boleh dimasukkan ke dalam senarai pantauan di platform equity anda — contohnya POEMS MY daripada Phillip Capital.', 'As in the previous video, once the research is done, the companies you want to monitor can be added to a watchlist on your equity platform — for example, POEMS MY from Phillip Capital.']],
        build(S, C, H) {
          H.head(S, 'CROSS-CHECK', 'Quick → official → in-depth', S.at(0, -.3));
          const st = [['01', 'i3investor', 'Quick access · summary', c.elec, 1, 0], ['02', 'Bursa Malaysia', 'Original announcement · verify', c.bull, 1, 2], ['03', 'Annual report & IR', 'In-depth details', c.amber, 2, 0], ['04', 'Watchlist', 'e.g. POEMS MY · Phillip Capital', c.violet, 3, 0]];
          S.flow(st.map((s, i) => ({ id: 'n' + i, x: 60 + i * 460, y: 200, w: 410, h: 200, t: `<div style="font:700 20px JBM;color:${s[3]};margin-bottom:10px">${s[0]}</div>${s[1]}`, s: s[2], c: s[3], at: S.at(s[4], s[5]), fs: 27 })), st.slice(1).map((s, i) => ({ f: 'n' + i, to: 'n' + (i + 1), at: S.at(s[4], s[5] - .2) })));
          H.tag(S, 'KEY FIGURES → ALWAYS VERIFY WITH OFFICIAL SOURCES', 60, 460, S.at(1, 4), c.bull);
        }
      }),
      L.mistakes({
        title: 'Avoid these mistakes',
        cues: [
          ['Beberapa kesilapan biasa.', 'A few common mistakes.'],
          ['Satu, membuat keputusan berdasarkan khabar angin di forum.', 'One, making decisions based on forum rumours.'],
          ['Dua, membaca tajuk pengumuman sahaja tanpa membuka dokumen penuh.', 'Two, reading only the announcement headline without opening the full document.'],
          ['Tiga, tersilap memilih waran atau sekuriti lain dengan nama yang hampir sama.', 'Three, accidentally selecting a warrant or another security with a similar name.'],
          ['Empat, membandingkan suku semasa dengan suku sebelumnya sahaja, tanpa melihat suku yang sama tahun lepas.', 'Four, comparing the current quarter only with the previous quarter, without looking at the same quarter last year.']],
        items: [{ t: 'Decisions based on forum rumours', f: 'Verify with official announcements.', k: 1 }, { t: 'Reading headlines only', f: 'Open the full document on the Bursa website.', k: 2 },
        { t: 'Picking a warrant / other security by mistake', f: 'Check the code & security type.', k: 3 }, { t: 'Comparing only with the previous quarter', f: 'Also look at YoY — the same quarter last year.', k: 4 }]
      }),
      L.summary({
        title: 'i3investor — what to remember',
        cues: [
          ['Ringkasnya.', 'To summarise.'],
          ['i3investor mengumpulkan profil, keputusan suku tahunan, pengumuman, dividen dan urus niaga insider bagi saham Bursa Malaysia.', 'i3investor gathers profiles, quarterly results, announcements, dividends and insider dealings for Bursa Malaysia stocks.'],
          ['Forum ialah pendapat; pengumuman rasmi ialah sumber utama. Sentiasa sahkan dengan laman Bursa Malaysia.', 'Forums are opinions; official announcements are the primary source. Always verify on the Bursa Malaysia website.'],
          ['Dalam video seterusnya, kita belajar membaca sentimen pasaran — dan mengapa harga boleh jatuh walaupun keputusan baik.', 'In the next video, we learn to read market sentiment — and why prices can fall even after good results.']],
        points: [{ t: 'Search by name / stock code', k: 1 }, { t: 'Quarterly results: compare YoY', k: 1, d: 2 }, { t: 'Announcements & dividend entitlements', k: 1, d: 4 }, { t: 'Insiders: directors & substantial shareholders', k: 1, d: 6 }, { t: 'Forums = opinion', k: 2 }, { t: 'Verify on the Bursa Malaysia website', k: 2, d: 2.5 }],
        big: { t: 'Forums for <span style="color:#e8b44c">questions</span> — official announcements for <span style="color:#26a69a">answers</span>.', k: 3, y: 520 }
      }),
      L.refs({ items: [L.REF.i3, L.REF.bursaAnn, L.REF.bursaMR, L.REF.ca2016, L.REF.poems, L.REF.sc] }),
      L.disclaimer({ next: 'Next: Video 11 — Market Sentiment', note: 'Interface screens are simplified illustrations. Companies, names & figures are illustrative examples. Refer to each platform’s official website for current features.' })
    ]
  });
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
