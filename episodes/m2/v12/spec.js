/* CMI Equity Series · Modul 2 — VIDEO 12: Insider Moves & Perubahan Pegangan Saham (Subtopik 7) */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('../_lib.js');
  const c = L.col;
  const EPISODE = L.EP({
    id: 'm2/v12', video: 'VIDEO 12', title: 'Insider Moves',
    scenes: [
      L.scene({
        label: 'HOOK', cues: [
          ['Seorang pengarah membeli 200,000 saham syarikatnya sendiri.', "A director buys 200,000 shares of their own company."],
          ['Pada minggu yang sama, seorang pemegang saham utama menjual 1.5 juta saham.', 'In the same week, a substantial shareholder sells 1.5 million shares.'],
          ['Apa maksudnya? Patutkah kita ikut? Dalam video ini, kita belajar membaca urus niaga insider dengan betul — dan memahami hadnya.', 'What does it mean? Should we follow? In this video, we learn to read insider dealings correctly — and understand their limits.']],
        build(S, C, H) {
          S.el('<div class="ptitle">PENGARAH A · ILUSTRASI</div><div style="font:800 80px JBM;color:#26a69a;margin-top:30px">BELI</div><div style="font:600 34px JBM;color:#f1f5fb;margin-top:12px">200,000 saham</div>', { x: 200, y: 120, w: 720, h: 360, cls: 'panel', style: 'padding:36px;border-top:3px solid #26a69a' }, { at: S.at(0, .2) });
          S.el('<div class="ptitle">PEMEGANG SAHAM UTAMA B · ILUSTRASI</div><div style="font:800 80px JBM;color:#ef5350;margin-top:30px">JUAL</div><div style="font:600 34px JBM;color:#f1f5fb;margin-top:12px">1,500,000 saham</div>', { x: 1000, y: 120, w: 720, h: 360, cls: 'panel', style: 'padding:36px;border-top:3px solid #ef5350' }, { at: S.at(1) });
          H.tag(S, 'MAKLUMAT BERGUNA — BUKAN ISYARAT TUNGGAL', 720, 540, S.at(2), c.amber, { fs: 20 });
        }
      }),
      L.title({
        kicker: 'VIDEO 12 · MODUL 2 · COMPANY ANALYSIS', title: 'Insider Moves &<br>Perubahan Pegangan Saham', sub: 'Pengarah · Pemegang saham utama · Closed period · Insider trading',
        cues: [
          ['Selamat datang ke Video 12: Insider Moves dan Perubahan Pegangan Saham.', 'Welcome to Video 12: Insider Moves and Changes in Shareholdings.'],
          ['Kita akan memahami siapa insider, urus niaga pengarah, dan pemegang saham utama.', 'We will understand who insiders are, director dealings, and substantial shareholders.'],
          ['Kita juga akan membaca pengumuman berkaitan, memahami closed period, dan membezakan urus niaga sah yang didedahkan daripada insider trading yang menyalahi undang-undang.', 'We will also read the related announcements, understand the closed period, and distinguish legal, disclosed dealings from illegal insider trading.']],
        obj: [{ t: 'Siapa insider', k: 1 }, { t: 'Pengarah & pemegang saham utama (≥5%)', k: 1, d: 3 }, { t: 'Pengumuman & closed period', k: 2 }, { t: 'Urus niaga sah vs insider trading', k: 2, d: 4 }]
      }),
      L.cards({
        label: 'SIAPA INSIDER', kicker: 'SIAPA INSIDER', title: 'Mereka yang dekat dengan syarikat', h: 300,
        cues: [
          ['Dalam konteks ini, insider merujuk kepada orang yang dekat dengan syarikat dan urus niaga mereka wajib didedahkan.', 'In this context, insiders are people close to the company whose dealings must be disclosed.'],
          ['Pertama, pengarah syarikat.', 'First, the directors of the company.'],
          ['Kedua, pegawai utama atau pengurusan kanan, seperti ketua pegawai eksekutif.', 'Second, principal officers or senior management, such as the chief executive officer.'],
          ['Ketiga, pemegang saham utama — mereka yang memegang sekurang-kurangnya 5 peratus saham mengundi syarikat.', "Third, substantial shareholders — those who hold at least 5 percent of the company's voting shares."]],
        cards: [{ t: 'Pengarah', b: 'Ahli lembaga pengarah syarikat.', k: 1, c: c.elec },
        { t: 'Pegawai utama', b: 'Pengurusan kanan, cth. ketua pegawai eksekutif.', k: 2, c: c.violet },
        { t: 'Pemegang saham utama', b: 'Kepentingan dalam ≥ 5% saham mengundi.', k: 3, c: c.amber, tag: '≥ 5%' }]
      }),
      L.scene({
        label: 'PENGARAH', cues: [
          ['Pengarah boleh membeli dan menjual saham syarikat mereka secara sah, tetapi mereka wajib memaklumkan syarikat, dan syarikat tersenarai perlu mengumumkannya kepada Bursa Malaysia.', 'Directors can legally buy and sell shares in their company, but they must notify the company, and the listed company must announce it to Bursa Malaysia.'],
          ['Pembelian oleh pengarah dengan wang sendiri mungkin menunjukkan keyakinan terhadap syarikat.', 'A purchase by a director with their own money may indicate confidence in the company.'],
          ['Tetapi jualan tidak semestinya negatif. Pengarah mungkin menjual atas sebab peribadi — contohnya keperluan kewangan, cukai, atau untuk mempelbagaikan pelaburan.', 'But a sale is not necessarily negative. A director may sell for personal reasons — for example, financial needs, taxes, or to diversify their investments.'],
          ['Pengarah A membeli 200,000 saham pada RM2.00. Nilainya RM400,000. Bandingkan dengan pegangan sedia ada dan saiz syarikat sebelum membuat kesimpulan.', 'Director A buys 200,000 shares at RM2.00. That is worth RM400,000. Compare this with their existing holding and the size of the company before drawing conclusions.']],
        build(S, C, H) {
          H.head(S, 'URUS NIAGA PENGARAH', 'Beli & jual — sah, tetapi wajib didedahkan', S.at(0, -.3));
          const p1 = H.panel(S, 60, 170, 880, 330, 'BELI', S.at(1, -.3));
          S.bullets([{ t: 'Mungkin tanda keyakinan', c: c.bull }, { t: 'Menggunakan wang sendiri', c: c.bull }], 28, 74, 820, [S.at(1), S.at(1, 1.5)], { size: 26, parent: p1 });
          const p2 = H.panel(S, 980, 170, 880, 330, 'JUAL', S.at(2, -.3));
          S.bullets([{ t: 'Tidak semestinya negatif', c: c.amber }, { t: 'Keperluan kewangan · cukai · kepelbagaian', c: c.amber }], 28, 74, 820, [S.at(2), S.at(2, 2.5)], { size: 26, parent: p2 });
          H.calc(S, { x: 60, y: 530, w: 1800, h: 170, title: 'PENGARAH A · ILUSTRASI', at: S.at(3, -.3), fs: 30, lh: 60, lines: [{ t: '200,000 saham × RM2.00 = <span class="em">RM400,000</span>  ·  bandingkan dengan pegangan sedia ada & saiz syarikat', k: 3, d: .5 }] });
        }
      }),
      L.scene({
        label: 'PEMEGANG SAHAM UTAMA', cues: [
          ['Sekarang, pemegang saham utama. Di bawah Akta Syarikat 2016, seseorang ialah pemegang saham utama jika dia mempunyai kepentingan dalam sekurang-kurangnya 5 peratus saham mengundi.', 'Now, substantial shareholders. Under the Companies Act 2016, a person is a substantial shareholder if they have an interest in at least 5 percent of the voting shares.'],
          ['Mereka wajib memberi notis kepada syarikat dalam tempoh 3 hari apabila menjadi pemegang saham utama, apabila kepentingan mereka berubah, dan apabila mereka berhenti menjadi pemegang saham utama.', 'They must give notice to the company within 3 days when they become a substantial shareholder, when their interest changes, and when they cease to be a substantial shareholder.'],
          ['Contoh: ABC mempunyai 400 juta saham. Pemegang saham B memegang 24.8 juta saham, iaitu 6.20 peratus.', 'Example: ABC has 400 million shares. Shareholder B holds 24.8 million shares, which is 6.20 percent.'],
          ['B menjual 1.5 juta saham. Pegangan menjadi 23.3 juta, atau kira-kira 5.83 peratus. B masih pemegang saham utama, dan perubahan ini perlu dimaklumkan.', 'B sells 1.5 million shares. The holding becomes 23.3 million, or about 5.83 percent. B is still a substantial shareholder, and this change must be notified.'],
          ['Jika pegangan jatuh di bawah 5 peratus, B berhenti menjadi pemegang saham utama — dan itu juga perlu dimaklumkan.', 'If the holding falls below 5 percent, B ceases to be a substantial shareholder — and that must also be notified.']],
        build(S, C, H) {
          H.head(S, 'PEMEGANG SAHAM UTAMA', 'Ambang 5% · notis dalam 3 hari', S.at(0, -.3));
          const p = H.panel(S, 60, 170, 820, 520, 'AKTA SYARIKAT 2016 · NOTIS', S.at(0, .2));
          S.bullets([{ t: 's.137 — menjadi pemegang saham utama', c: c.bull }, { t: 's.138 — perubahan kepentingan', c: c.amber }, { t: 's.139 — berhenti menjadi pemegang saham utama', c: c.bear }, { t: 'Notis kepada syarikat dalam 3 hari', c: c.elec }], 28, 74, 760, [S.at(1, .5), S.at(1, 3), S.at(1, 5.5), S.at(1, 1.5)], { size: 24, parent: p });
          H.bars(S, { x: 920, y: 170, w: 940, h: 380, title: 'PEGANGAN B · % SAHAM MENGUNDI · ILUSTRASI', at: S.at(2, -.3), max: 8, bw: 200, gap: 160, items: [{ l: 'Sebelum · 24.8 juta', v: 6.2, txt: '6.20%', c: c.elec, k: 2, d: .5 }, { l: 'Selepas · 23.3 juta', v: 5.825, txt: '≈5.83%', c: c.amber, k: 3, d: 1 }] });
          S.el('', { x: 950, y: 170 + 70 + (380 - 140) * (1 - 5 / 8), w: 880, h: 0, style: 'border-top:2px dashed #ef5350' }, { at: S.at(2, 2) });
          H.tag(S, 'AMBANG 5%', 1720, 170 + 70 + (380 - 140) * (1 - 5 / 8) - 34, S.at(2, 2), c.bear);
          H.calc(S, { x: 920, y: 570, w: 940, h: 120, at: S.at(3, -.2), fs: 26, lh: 52, lines: [{ t: '(24.8 − 1.5) ÷ 400 = 5.825% → <span class="em">masih ≥ 5%</span>', k: 3, d: 1 }] });
        }
      }),
      L.compare({
        label: 'LANGSUNG VS TIDAK LANGSUNG', kicker: 'KEPENTINGAN LANGSUNG VS TIDAK LANGSUNG', title: 'Direct vs deemed interest', h: 380,
        cues: [
          ['Dalam pengumuman, anda akan melihat kepentingan langsung dan tidak langsung.', 'In announcements, you will see direct and indirect interests.'],
          ['Kepentingan langsung bermaksud saham dipegang atas nama orang itu sendiri.', "A direct interest means the shares are held in the person's own name."],
          ['Kepentingan tidak langsung, atau deemed interest di bawah seksyen 8 Akta Syarikat 2016, ialah kepentingan melalui pihak lain — contohnya melalui syarikat yang dikawalnya.', 'An indirect interest, or deemed interest under section 8 of the Companies Act 2016, is an interest held through another party — for example, through a company they control.'],
          ['Jadi, untuk melihat jumlah kepentingan sebenar seseorang, jumlahkan kepentingan langsung dan tidak langsung.', "So, to see a person's total interest, add up the direct and indirect interests."]],
        cols: [{ h: 'LANGSUNG', c: c.elec, tag: 'DIRECT', k: 1, items: [{ t: 'Saham atas nama sendiri', k: 1, d: .5 }] },
        { h: 'TIDAK LANGSUNG', c: c.violet, tag: 'DEEMED · s.8', k: 2, items: [{ t: 'Melalui pihak lain', k: 2, d: .5 }, { t: 'cth. melalui syarikat yang dikawal', k: 2, d: 4 }] }],
        note: { t: 'Jumlah kepentingan = langsung + tidak langsung.', k: 3 }
      }),
      L.table({
        label: 'JENIS PENGUMUMAN', kicker: 'PENGUMUMAN DI BURSA MALAYSIA', title: 'Jenis pengumuman berkaitan', colw: ['38%', '22%', '40%'], colColor: [null, '#e8b44c', null], fs: 22,
        cues: [
          ['Urus niaga ini muncul sebagai pengumuman di laman Bursa Malaysia. Tajuknya biasanya dalam bahasa Inggeris.', 'These dealings appear as announcements on the Bursa Malaysia website. Their titles are usually in English.'],
          ['Changes in Director\'s Interest — perubahan kepentingan pengarah, berkaitan seksyen 219 Akta Syarikat 2016.', "Changes in Director's Interest — a change in a director's interest, related to section 219 of the Companies Act 2016."],
          ['Notice of Interest of Substantial Shareholder, Notice of Change in Interest, dan Notice of Person Ceasing — berkaitan seksyen 137, 138 dan 139.', 'Notice of Interest of Substantial Shareholder, Notice of Change in Interest, and Notice of Person Ceasing — related to sections 137, 138 and 139.'],
          ['Baca butiran: tarikh urus niaga, bilangan saham, harga jika dinyatakan, kepentingan langsung dan tidak langsung, serta pegangan selepas urus niaga.', 'Read the details: the transaction date, number of shares, price if stated, direct and indirect interests, and the holding after the transaction.']],
        cols: ['Tajuk pengumuman (biasa)', 'Rujukan', 'Maksud'],
        rows: [["Changes in Director's Interest", 'CA2016 s.219', 'Pengarah beli / jual / perubahan kepentingan'], ['Notice of Interest of Substantial Shareholder', 'CA2016 s.137', 'Menjadi pemegang saham utama (≥5%)'], ['Notice of Change in Interest of Substantial Shareholder', 'CA2016 s.138', 'Perubahan kepentingan'], ['Notice of Person Ceasing', 'CA2016 s.139', 'Berhenti menjadi pemegang saham utama']],
        rowK: [[1, 0], [2, 0], [2, 2], [2, 4]], note: { t: 'Baca butiran: tarikh · bilangan saham · harga · langsung/tidak langsung · pegangan selepas.', k: 3, y: 600 }
      }),
      L.scene({
        label: 'CLOSED PERIOD', cues: [
          ['Satu lagi peraturan penting: closed period.', 'Another important rule: the closed period.'],
          ['Di bawah Keperluan Penyenaraian Bursa Malaysia, pengarah dan pegawai utama yang ingin berurus niaga dalam saham syarikat semasa closed period mesti mematuhi prosedur yang ketat — termasuk memberi notis sebelum berurus niaga, dan urus niaga itu mesti diumumkan.', 'Under the Bursa Malaysia Listing Requirements, directors and principal officers who wish to deal in the company\'s shares during the closed period must follow strict procedures — including giving notice before dealing, and the dealing must be announced.'],
          ['Closed period ialah tempoh 30 hari kalendar sebelum tarikh sasaran pengumuman keputusan suku tahunan, sehingga pengumuman dibuat.', 'The closed period is the 30 calendar days before the targeted date of the quarterly results announcement, until the announcement is made.'],
          ['Tujuannya: ketelusan, dan mengurangkan risiko urus niaga berdasarkan keputusan yang belum diumumkan.', 'Its purpose: transparency, and reducing the risk of dealing on results that have not yet been announced.']],
        build(S, C, H) {
          H.head(S, 'CLOSED PERIOD', 'Tempoh larangan sebelum keputusan diumumkan', S.at(0, -.3));
          const x0 = 120, w = 1680, y = 360;
          S.el('', { x: x0, y, w, h: 4, style: 'background:#2a3a55' }, { at: S.at(1, -.2), dy: 0 });
          S.el('<div style="font:700 26px Inter;color:#ef5350;text-align:center">CLOSED PERIOD · 30 HARI KALENDAR</div><div class="small" style="text-align:center;margin-top:8px">Urus niaga pengarah & pegawai utama: notis dahulu + diumumkan (para 14.08)</div>', { x: x0 + 700, y: y - 140, w: 900, h: 120 }, { at: S.at(2) });
          S.el('', { x: x0 + 700, y: y - 10, w: 900, h: 24, style: 'background:rgba(239,83,80,.35);border:1px solid #ef5350;border-radius:4px' }, { at: S.at(2), dy: 0 });
          [[x0 + 700, 'Mula closed period', '#9aa8be', 2], [x0 + 1600, 'Tarikh sasaran pengumuman keputusan', '#26a69a', 2]].forEach(([x, t, cc, k]) => {
            S.el('', { x: x - 2, y: y - 20, w: 4, h: 44, style: `background:${cc}` }, { at: S.at(k, .4), dy: 0 });
            S.el(`<div style="font:600 22px Inter;color:${cc};width:300px;text-align:center">${t}</div>`, { x: x - 150, y: y + 40 }, { at: S.at(k, .6) });
          });
          H.tag(S, 'TUJUAN: ELAK URUS NIAGA BERDASARKAN MAKLUMAT BELUM DIUMUMKAN', 120, 560, S.at(3), c.amber, { fs: 20 });
        }
      }),
      L.compare({
        label: 'SAH VS INSIDER TRADING', kicker: 'URUS NIAGA SAH VS INSIDER TRADING', title: 'Didedahkan vs menyalahi undang-undang', h: 400,
        cues: [
          ['Sekarang, perbezaan yang sangat penting.', 'Now, a very important difference.'],
          ['Urus niaga insider yang kita lihat dalam pengumuman adalah sah, kerana ia dibuat secara terbuka dan didedahkan mengikut peraturan.', 'The insider dealings we see in announcements are legal, because they are made openly and disclosed according to the rules.'],
          ['Insider trading pula ialah berurus niaga — atau menyampaikan maklumat kepada orang lain — berdasarkan maklumat material yang belum diumumkan kepada umum.', 'Insider trading, on the other hand, is dealing — or passing information to others — based on material information that has not been made public.'],
          ['Ini satu kesalahan di bawah seksyen 188 Akta Pasaran Modal dan Perkhidmatan 2007. Hukumannya penjara sehingga 10 tahun dan denda tidak kurang daripada RM1 juta.', 'This is an offence under section 188 of the Capital Markets and Services Act 2007. The penalty is imprisonment of up to 10 years and a fine of not less than RM1 million.'],
          ['Jadi, jangan sekali-kali berdagang berdasarkan maklumat dalaman yang anda terima — termasuk khabar angin “sumber dalaman” di media sosial.', 'So, never trade on inside information you receive — including "inside source" rumours on social media.']],
        cols: [{ h: 'URUS NIAGA DIDEDAHKAN', c: c.bull, tag: 'SAH', k: 1, items: [{ t: 'Dibuat secara terbuka', k: 1, d: .5 }, { t: 'Diumumkan mengikut peraturan', k: 1, d: 2.5 }, { t: 'Boleh dibaca oleh semua pelabur', k: 1, d: 4.5 }] },
        { h: 'INSIDER TRADING', c: c.bear, tag: 'SALAH DI SISI UNDANG-UNDANG', k: 2, items: [{ t: 'Guna maklumat material belum diumumkan', k: 2, d: .5 }, { t: 'Termasuk menyampaikan maklumat kepada orang lain', k: 2, d: 3 }, { t: 'CMSA s.188: penjara ≤10 tahun & denda ≥ RM1 juta', k: 3, d: .5 }] }],
        note: { t: 'Jangan berdagang berdasarkan “sumber dalaman” — termasuk khabar angin media sosial.', k: 4 }
      }),
      L.bullets({
        label: 'BUKAN ISYARAT TUNGGAL', kicker: 'CARA MENGGUNAKAN MAKLUMAT INI', title: 'Bukan isyarat tunggal',
        cues: [
          ['Bagaimana menggunakan maklumat urus niaga insider?', 'How should we use insider dealing information?'],
          ['Lihat corak, bukan satu urus niaga. Beberapa pengarah membeli dalam tempoh yang sama lebih bermakna daripada satu pembelian kecil.', 'Look at patterns, not a single transaction. Several directors buying in the same period is more meaningful than one small purchase.'],
          ['Fahami konteks. Jualan mungkin sebahagian daripada penstrukturan semula, pemindahan antara syarikat berkaitan, atau penggunaan saham sebagai cagaran.', 'Understand the context. A sale may be part of a restructuring, a transfer between related companies, or the use of shares as collateral.'],
          ['Dan yang paling penting, gabungkan dengan analisis fundamental: untung, aliran tunai, hutang dan penilaian. Insider juga boleh salah.', 'And most importantly, combine it with fundamental analysis: profits, cash flow, debt and valuation. Insiders can be wrong too.']],
        items: [{ t: 'Lihat corak — bukan satu urus niaga', c: c.elec, k: 1 }, { t: 'Fahami konteks: penstrukturan · pindahan · cagaran', c: c.amber, k: 2 }, { t: 'Gabungkan dengan analisis fundamental', c: c.bull, k: 3 }, { t: 'Insider juga boleh salah', c: c.bear, k: 3, d: 5 }]
      }),
      L.mistakes({
        title: 'Elakkan kesilapan ini',
        cues: [
          ['Beberapa kesilapan biasa.', 'A few common mistakes.'],
          ['Satu, membeli hanya kerana pengarah membeli.', 'One, buying only because a director bought.'],
          ['Dua, panik setiap kali insider menjual, tanpa memahami sebabnya.', 'Two, panicking every time an insider sells, without understanding why.'],
          ['Tiga, melihat kepentingan langsung sahaja dan terlepas kepentingan tidak langsung.', 'Three, looking only at the direct interest and missing the indirect interest.'],
          ['Empat, mempercayai atau bertindak atas “maklumat dalaman” daripada forum atau media sosial.', 'Four, believing or acting on "inside information" from forums or social media.']],
        items: [{ t: 'Beli kerana pengarah beli', f: 'Gabungkan dengan analisis fundamental.', k: 1 }, { t: 'Panik setiap kali insider jual', f: 'Fahami konteks & sebab jualan.', k: 2 },
        { t: 'Lihat kepentingan langsung sahaja', f: 'Jumlahkan langsung + tidak langsung.', k: 3 }, { t: 'Bertindak atas “maklumat dalaman”', f: 'Boleh jadi kesalahan — rujuk pengumuman rasmi sahaja.', k: 4 }]
      }),
      L.summary({
        title: 'Insider moves — apa yang perlu diingat',
        cues: [
          ['Ringkasnya.', 'To summarise.'],
          ['Pengarah dan pemegang saham utama — iaitu yang berkepentingan dalam sekurang-kurangnya 5 peratus — wajib mendedahkan urus niaga mereka, dan ia diumumkan di Bursa Malaysia.', 'Directors and substantial shareholders — those with an interest in at least 5 percent — must disclose their dealings, and these are announced on Bursa Malaysia.'],
          ['Urus niaga yang didedahkan adalah sah. Insider trading menggunakan maklumat belum diumumkan adalah satu kesalahan.', 'Disclosed dealings are legal. Insider trading using unpublished information is an offence.'],
          ['Ini melengkapkan siri kita untuk Modul 2. Gunakan semua alat ini bersama-sama — dan sentiasa rujuk sumber rasmi.', 'This completes our series for Module 2. Use all these tools together — and always refer to official sources.']],
        points: [{ t: 'Insider: pengarah, pegawai utama, ≥5%', k: 1 }, { t: 'Notis 3 hari · s.137–139', k: 1, d: 3 }, { t: 'Langsung + tidak langsung (s.8)', k: 1, d: 5 }, { t: 'Closed period: 30 hari sebelum keputusan', k: 2 }, { t: 'Insider trading: CMSA s.188', k: 2, d: 2 }, { t: 'Bukan isyarat tunggal', k: 2, d: 4 }],
        big: { t: 'Urus niaga insider ialah <span style="color:#e8b44c">petunjuk</span> — bukan <span style="color:#ef5350">jawapan</span>.', k: 3, y: 520 }
      }),
      L.refs({ items: [L.REF.ca2016, L.REF.cmsa, L.REF.bursaMR, L.REF.bursaAnn, L.REF.sc, L.REF.i3] }),
      L.disclaimer({ next: 'Tamat Modul 2 — Company Analysis (Fundamentals)', note: 'Nama, syarikat & angka ialah contoh ilustrasi. Ringkasan undang-undang ini untuk pendidikan — rujuk teks rasmi akta & peraturan terkini.' })
    ]
  });
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
