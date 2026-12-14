/* CMI Equity Series · Module 1 — VIDEO 04: Shariah Ruling & Screening Criteria
 * Cue = { en: English narration (spoken), t: Malay subtitle (on screen) }.
 * Methodology per SC SAC resolutions: 281st (11 Jul 2024, total income denominator),
 * 288th (24 Feb 2025) & 296th (13 Nov 2025): single 5% business activity benchmark,
 * effective for listed companies with financial year ending on or after 31 Dec 2025. */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('../_lib.js');
  const E = typeof window !== 'undefined' ? window.E : require('../_eq.js');
  const C = E.C, q = (en, t) => ({ en, t });
  const EPISODE = Object.assign({}, E.META, {
    splitSubs: 112, id: 'eq04', video: 'VIDEO 04', title: 'Shariah Ruling & Screening Criteria',
    scenes: [
      /* 1 · HOOK */
      E.compare({
        label: 'OPENING', kicker: 'HOOK', title: 'Two listed companies · two different statuses', h: 470,
        cues: [
          q('Two companies are listed on the same exchange. Both are well known, and both are profitable.', 'Dua syarikat tersenarai di bursa yang sama. Kedua-duanya terkenal, dan kedua-duanya menguntungkan.'),
          q('One is classified as Shariah-compliant. The other is not.', 'Satu diklasifikasikan sebagai patuh Shariah. Yang satu lagi tidak.'),
          q('A good reputation is not the deciding factor. What decides it is what the business does, how it is financed, and the assessment of the relevant Shariah authority. Let us see how this works in Malaysia.', 'Reputasi yang baik bukan faktor penentu. Yang menentukan ialah apa yang dilakukan perniagaan, bagaimana ia dibiayai, dan penilaian pihak berkuasa Shariah yang berkaitan. Mari lihat bagaimana ia berfungsi di Malaysia.')],
        left: { kicker: 'COMPANY P · ILLUSTRATION', title: 'Shariah-compliant', c: C.green, k: 1, items: [{ t: 'Core business is permissible', k: 2 }, { t: 'Passes the quantitative benchmarks', k: 2, d: 1 }, { t: 'Passes the SAC qualitative assessment', k: 2, d: 2 }], check: true },
        right: { kicker: 'COMPANY Q · ILLUSTRATION', title: 'Shariah non-compliant', c: C.bear, k: 1, d: .6, items: [{ t: 'Non-compliant income exceeds the benchmark', k: 2, x: 1 }, { t: 'Or financial ratios exceed the limit', k: 2, d: 1, x: 1 }, { t: 'Good reputation ≠ Shariah-compliant', k: 2, d: 2, x: 1 }], check: true }
      }),
      /* 2 · TITLE */
      E.title({
        kicker: 'VIDEO 04 · MODULE 1 · INTRODUCTION TO THE STOCK MARKET & EQUITY', title: 'Shariah Ruling & Screening Criteria', tfs: 58, sub: 'SC · SAC · Business Activity · Financial Ratio · Qualitative Assessment',
        cues: [
          q('Welcome to Video Four, the final video of Module One: Shariah Ruling and Screening Criteria.', 'Selamat datang ke Video Empat, video terakhir Modul Satu: Shariah Ruling and Screening Criteria.'),
          q('We will begin with the basic Islamic principles behind investing in shares, and who determines Shariah status in Malaysia.', 'Kita mulakan dengan prinsip Islam asas di sebalik pelaburan saham, dan siapa yang menentukan status Shariah di Malaysia.'),
          q('Then we will study the screening methodology: the business activity benchmark, the financial ratio benchmarks, and the qualitative assessment.', 'Kemudian kita kaji metodologi saringan: penanda aras aktiviti perniagaan, penanda aras nisbah kewangan, dan penilaian kualitatif.'),
          q('We will apply it to a fictional company, and finish with how to check official Shariah status yourself.', 'Kita akan aplikasikannya kepada syarikat fiksyen, dan akhiri dengan cara menyemak status Shariah rasmi sendiri.')],
        obj: [{ t: 'Principles of Shariah-compliant investing', k: 1 }, { t: 'The role of the SC & the Shariah Advisory Council (SAC)', k: 1, d: 2 }, { t: 'The 5% business activity benchmark', k: 2 }, { t: 'Cash & debt ratios < 33% · qualitative assessment', k: 2, d: 2 }, { t: 'Screening examples & how to check the official list', k: 3 }]
      }),
      /* 3 · A — principles */
      L.bullets({
        label: 'CORE PRINCIPLES', kicker: 'A · INTRODUCTION TO SHARIAH-COMPLIANT INVESTING', title: 'Core principles of investing in Islam',
        cues: [
          q('In Islam, trade and investment are permissible in principle. Seeking profit through legitimate business is encouraged.', 'Dalam Islam, perniagaan dan pelaburan pada asasnya dibenarkan. Mencari keuntungan melalui perniagaan yang sah adalah digalakkan.'),
          q('But certain elements must be avoided. The most important include riba, meaning interest or usury.', 'Tetapi unsur tertentu mesti dielakkan. Yang paling utama termasuk riba, iaitu faedah atau usuri.'),
          q('Maysir, meaning gambling and speculation based on chance.', 'Maisir, iaitu perjudian dan spekulasi berasaskan untung nasib.'),
          q('Gharar, meaning excessive uncertainty or ambiguity in a contract.', 'Gharar, iaitu ketidakpastian atau kesamaran yang berlebihan dalam kontrak.'),
          q('And dealing in prohibited goods and services, such as alcohol and pork.', 'Dan urusan melibatkan barangan dan perkhidmatan yang diharamkan, seperti arak dan babi.'),
          q('Remember from Video One: a share represents ownership in a business. When you own shares, you own part of that business and its activities.', 'Ingat daripada Video Satu: saham mewakili pemilikan dalam perniagaan. Apabila anda memiliki saham, anda memiliki sebahagian perniagaan itu dan aktivitinya.'),
          q('So the principle is clear: for a share to be Shariah-compliant, the underlying business and its activities must comply with Shariah requirements.', 'Jadi prinsipnya jelas: untuk sesuatu saham patuh Shariah, perniagaan asas dan aktivitinya mesti mematuhi keperluan Shariah.')],
        items: [
          { t: '<b>Riba</b> — interest / usury', c: C.bear, k: 1 },
          { t: '<b>Maisir</b> — gambling & speculation on pure chance', c: C.bear, k: 2 },
          { t: '<b>Gharar</b> — excessive uncertainty in contracts', c: C.bear, k: 3 },
          { t: '<b>Prohibited goods & services</b> — e.g. alcohol, pork', c: C.bear, k: 4 }],
        side: { kicker: 'PRINCIPLE', title: 'Stock = business ownership', k: 5, items: [{ t: 'Owning shares = owning part of the business activities', c: C.elec, k: 5 }, { t: 'The underlying business must meet Shariah requirements', c: C.green, k: 6 }] }
      }),
      /* 4 · not automatic */
      L.statement({
        label: 'NOT AUTOMATIC', kicker: 'A · NOT EVERY LISTED COMPANY IS COMPLIANT', text: 'Listed on Bursa ≠<br>automatically Shariah-compliant.', fs: 66,
        cues: [
          q('This leads to an important point. Being listed on Bursa Malaysia does not automatically make a company Shariah-compliant.', 'Ini membawa kepada perkara penting. Tersenarai di Bursa Malaysia tidak menjadikan syarikat patuh Shariah secara automatik.'),
          q('A conventional bank earns most of its income from interest. A company that brews beer, or runs gaming operations, is built around prohibited activities.', 'Bank konvensional memperoleh sebahagian besar pendapatannya daripada faedah. Syarikat yang membuat bir, atau mengendalikan operasi perjudian, dibina atas aktiviti yang dilarang.'),
          q('Other companies have permissible core businesses, but may still earn some income from non-compliant sources, or rely heavily on conventional debt.', 'Syarikat lain mempunyai perniagaan teras yang dibenarkan, tetapi mungkin masih memperoleh sebahagian pendapatan daripada sumber tidak patuh, atau sangat bergantung kepada hutang konvensional.'),
          q('That is why a systematic screening process is needed.', 'Sebab itu proses saringan yang sistematik diperlukan.')],
        subs: [{ t: 'Conventional banks · alcohol producers · gambling → non-compliant core activities', k: 1 }, { t: 'Core business is permissible, but has non-compliant income or high conventional debt', k: 2 }, { t: '→ A systematic screening process is needed', k: 3 }]
      }),
      /* 5 · B — SC & SAC */
      L.bullets({
        label: 'SC & SAC', kicker: 'B · WHO DETERMINES SHARIAH STATUS IN MALAYSIA?', title: 'Securities Commission & Shariah Advisory Council',
        cues: [
          q('In Malaysia, who decides whether a listed share is Shariah-compliant?', 'Di Malaysia, siapa yang menentukan sama ada saham tersenarai patuh Shariah?'),
          q('The Securities Commission Malaysia, or SC, is the statutory regulator of the Malaysian capital market.', 'Suruhanjaya Sekuriti Malaysia, atau SC, ialah pengawal selia berkanun pasaran modal Malaysia.'),
          q('The SC has a Shariah Advisory Council, known as the SAC, made up of Shariah scholars and experts in Islamic finance.', 'SC mempunyai Majlis Penasihat Shariah, atau SAC, yang dianggotai oleh ulama Shariah dan pakar kewangan Islam.'),
          q('The SAC advises on Shariah matters relating to the Islamic capital market, and its resolutions are the key reference for these matters.', 'SAC memberi nasihat tentang perkara Shariah berkaitan pasaran modal Islam, dan resolusinya menjadi rujukan utama bagi perkara ini.'),
          q('One of its most visible roles is to evaluate listed securities and publish the official List of Shariah-Compliant Securities.', 'Salah satu peranan paling ketara ialah menilai sekuriti tersenarai dan menerbitkan Senarai Sekuriti Patuh Shariah yang rasmi.'),
          q('This list is updated periodically, twice a year, generally in May and November, using the companies\' latest audited financial statements.', 'Senarai ini dikemas kini secara berkala, dua kali setahun, lazimnya pada bulan Mei dan November, menggunakan penyata kewangan beraudit terkini syarikat.'),
          q('Between updates, the SAC may also reclassify a security when new information makes this necessary.', 'Di antara kemas kini, SAC juga boleh mengklasifikasikan semula sesuatu sekuriti apabila maklumat baharu memerlukannya.')],
        items: [
          { t: '<b>SC</b> — the statutory regulator of Malaysia\'s capital market', c: C.elec, k: 1 },
          { t: '<b>SAC</b> — the SC\'s Shariah Advisory Council: scholars & Islamic finance experts', c: C.green, k: 2 },
          { t: 'SAC resolutions = the main reference on capital-market Shariah matters', c: C.green, k: 3 },
          { t: 'Assesses & publishes the List of Shariah-Compliant Securities', c: C.amber, k: 4 }],
        side: { kicker: 'LIST UPDATES', title: 'Twice a year', k: 5, items: [{ t: '<b>May</b> & <b>November</b> (usually)', c: C.amber, k: 5 }, { t: 'Based on the latest audited financial statements', c: C.elec, k: 5, d: 2 }, { t: 'Status can change at every update', c: C.bear, k: 6 }] }
      }),
      /* 6 · C — methodology */
      L.flow({
        label: 'SCREENING METHODOLOGY', kicker: 'C · SHARIAH SCREENING METHODOLOGY', title: 'The three components of SAC screening', per: 3, bh: 150, y0: 230,
        cues: [
          q('So how does the SAC screen a listed company? The Malaysian framework combines quantitative and qualitative assessment.', 'Jadi bagaimana SAC menyaring syarikat tersenarai? Rangka kerja Malaysia menggabungkan penilaian kuantitatif dan kualitatif.'),
          q('First, the business activity benchmark, which measures how much of the company\'s income comes from non-compliant activities.', 'Pertama, penanda aras aktiviti perniagaan, yang mengukur berapa banyak pendapatan syarikat datang daripada aktiviti tidak patuh.'),
          q('Second, the financial ratio benchmarks, which look at how much conventional cash the company holds and how much interest-bearing debt it carries.', 'Kedua, penanda aras nisbah kewangan, yang melihat berapa banyak tunai konvensional dipegang dan berapa banyak hutang berasaskan faedah ditanggung syarikat.'),
          q('Third, the qualitative assessment, in which the SAC considers factors such as public perception and the company\'s image.', 'Ketiga, penilaian kualitatif, di mana SAC menimbang faktor seperti persepsi awam dan imej syarikat.'),
          q('A company must satisfy all three before it can be classified as Shariah-compliant. Let us examine each one.', 'Syarikat mesti memenuhi ketiga-tiganya sebelum boleh diklasifikasikan patuh Shariah. Mari kita teliti setiap satu.')],
        steps: [
          { t: '1 · Business Activity Benchmark', s: 'NON-COMPLIANT INCOME < 5%', c: C.amber, k: 1, fs: 22 },
          { t: '2 · Financial Ratio Benchmark', s: 'CASH < 33% · DEBT < 33%', c: C.elec, k: 2, fs: 22 },
          { t: '3 · Qualitative Assessment', s: 'PUBLIC PERCEPTION · IMAGE · MASLAHAH', c: C.green, k: 3, fs: 22 }],
        note: { t: 'All three components must be met → final determination by the SAC.', k: 4, fs: 30 }
      }),
      /* 7 · D — non-compliant activities */
      L.cards({
        label: 'NON-COMPLIANT ACTIVITIES', kicker: 'D · BUSINESS ACTIVITY BENCHMARK', title: 'Examples of Shariah non-compliant activities', cols: 4, h: 150, tfs: 22, bfs: 17,
        cues: [
          q('The business activity benchmark starts by identifying income from Shariah non-compliant activities.', 'Penanda aras aktiviti perniagaan bermula dengan mengenal pasti pendapatan daripada aktiviti tidak patuh Shariah.'),
          q('These include conventional banking and lending, and conventional insurance, because they are based on interest and other non-compliant elements.', 'Ini termasuk perbankan dan pemberian pinjaman konvensional, serta insurans konvensional, kerana ia berasaskan faedah dan unsur tidak patuh lain.'),
          q('Gambling, liquor and liquor-related activities, and pork and pork-related activities.', 'Perjudian, arak dan aktiviti berkaitan arak, serta babi dan aktiviti berkaitan babi.'),
          q('Non-halal food and beverages, tobacco and tobacco-related activities, and Shariah non-compliant entertainment.', 'Makanan dan minuman tidak halal, tembakau dan aktiviti berkaitan tembakau, serta hiburan tidak patuh Shariah.'),
          q('Interest income from conventional accounts and instruments is also counted, as are dividends from Shariah non-compliant investments.', 'Pendapatan faedah daripada akaun dan instrumen konvensional juga diambil kira, begitu juga dividen daripada pelaburan tidak patuh Shariah.'),
          q('Activities that were previously assessed under a separate twenty percent benchmark, such as conventional stockbroking and rental received from non-compliant activities, now fall under the single benchmark.', 'Aktiviti yang sebelum ini dinilai di bawah penanda aras dua puluh peratus yang berasingan, seperti broker saham konvensional dan sewa daripada aktiviti tidak patuh, kini di bawah penanda aras tunggal.'),
          q('And finally, any other activity that the SAC determines to be non-compliant according to Shariah principles.', 'Dan akhir sekali, sebarang aktiviti lain yang ditentukan oleh SAC sebagai tidak patuh mengikut prinsip Shariah.')],
        cards: [
          { n: '01', ic: 'bank', t: 'Conventional banking & lending', c: C.bear, k: 1 },
          { n: '02', ic: 'shield', t: 'Conventional insurance', c: C.bear, k: 1, d: 2 },
          { n: '03', ic: 'ban', t: 'Gambling', c: C.bear, k: 2 },
          { n: '04', ic: 'ban', t: 'Liquor & liquor-related', c: C.bear, k: 2, d: 1 },
          { n: '05', ic: 'ban', t: 'Pork & pork-related', c: C.bear, k: 2, d: 2 },
          { n: '06', ic: 'ban', t: 'Non-halal food & beverages', c: C.bear, k: 3 },
          { n: '07', ic: 'ban', t: 'Tobacco & tobacco-related', c: C.bear, k: 3, d: 1.5 },
          { n: '08', ic: 'ban', t: 'Shariah non-compliant entertainment', c: C.bear, k: 3, d: 3 },
          { n: '09', ic: 'percent', t: 'Non-compliant interest & dividends', b: 'Conventional accounts / instruments', c: C.amber, k: 4 },
          { n: '10', ic: 'candles', t: 'Conventional stockbroking', b: 'Previously under 20%', c: C.amber, k: 5 },
          { n: '11', ic: 'home', t: 'Rent from non-compliant activities', b: 'Previously under 20%', c: C.amber, k: 5, d: 2 },
          { n: '12', ic: 'book', t: 'Other activities determined by the SAC', c: C.dim, k: 6 }]
      }),
      /* 8 · D — revision timeline */
      L.table({
        label: '5% BENCHMARK', kicker: 'D · THE REVISED METHODOLOGY', title: 'From 5% & 20% to a single 5% benchmark', fs: 22,
        cues: [
          q('Now, the benchmark itself. It is important to use the current methodology, because it has been revised.', 'Sekarang, penanda aras itu sendiri. Penting untuk menggunakan metodologi semasa, kerana ia telah disemak semula.'),
          q('Under the previous methodology, the SAC used two business activity benchmarks: five percent for some activities, and twenty percent for others.', 'Di bawah metodologi terdahulu, SAC menggunakan dua penanda aras aktiviti perniagaan: lima peratus bagi sesetengah aktiviti, dan dua puluh peratus bagi yang lain.'),
          q('At its 281st meeting in July 2024, the SAC decided to use total income as the denominator, in place of group revenue and group profit before tax.', 'Dalam mesyuarat ke-281 pada Julai 2024, SAC memutuskan untuk menggunakan jumlah pendapatan, atau total income, sebagai penyebut, menggantikan hasil kumpulan dan keuntungan sebelum cukai kumpulan.'),
          q('Total income means revenue, plus other income, plus the share of profit from associates and joint ventures.', 'Total income bermaksud hasil, ditambah pendapatan lain, ditambah bahagian keuntungan daripada syarikat bersekutu dan usaha sama.'),
          q('At its 288th meeting in February 2025, the SAC decided to introduce a single five percent benchmark, and at its 296th meeting in November 2025, it removed the twenty percent benchmark.', 'Dalam mesyuarat ke-288 pada Februari 2025, SAC memutuskan untuk memperkenalkan penanda aras tunggal lima peratus, dan dalam mesyuarat ke-296 pada November 2025, penanda aras dua puluh peratus dimansuhkan.'),
          q('The single five percent benchmark applies to listed companies with financial years ending on or after the thirty-first of December 2025.', 'Penanda aras tunggal lima peratus terpakai kepada syarikat tersenarai dengan tahun kewangan berakhir pada atau selepas tiga puluh satu Disember 2025.'),
          q('So the old twenty percent benchmark should not be presented as the current general rule. Always check the latest SAC resolutions for implementation details.', 'Jadi penanda aras dua puluh peratus yang lama tidak patut dibentangkan sebagai peraturan umum semasa. Sentiasa semak resolusi SAC terkini untuk butiran pelaksanaan.')],
        cols: ['Stage', 'Activity benchmark', 'Denominator'], colw: ['34%', '33%', '33%'], colColor: [null, '#e8b44c', null],
        rows: [
          ['Previous methodology', '5% and 20%', 'Group revenue & group PBT'],
          ['281st SAC · 11 July 2024', '5% and 20%', 'Total income'],
          ['288th SAC · 24 Feb 2025', 'Single 5% benchmark decided', 'Total income'],
          ['296th SAC · 13 Nov 2025', '20% abolished', 'Total income'],
          ['Applies: FY ending ≥ 31 Dec 2025', '<b>Single: < 5%</b>', '<b>Total income</b>']],
        rowK: [1, 2, 4, [4, 3], 5],
        note: { t: 'Total income = revenue + other income + share of profit of associates & joint ventures.', k: 3, fs: 23 }
      }),
      /* 9 · D — formula */
      L.calc({
        label: '5% FORMULA', kicker: 'D · HOW NON-COMPLIANT INCOME IS ASSESSED', title: 'Non-compliant income compared with Group Total Income', ptitle: 'FORMULA', h: 380,
        side: { kicker: 'WHY 5%?', title: 'A tolerance threshold', k: 3, items: [{ t: 'Very small non-compliant income is treated as minimal', c: C.green, k: 3 }, { t: 'Reflects the reality of modern business, where it is hard to avoid entirely', c: C.elec, k: 4 }] },
        cues: [
          q('Here is how the benchmark works in practice.', 'Inilah cara penanda aras berfungsi secara praktikal.'),
          q('Add up all the income from non-compliant activities across the group. Then divide by the group\'s total income.', 'Jumlahkan semua pendapatan daripada aktiviti tidak patuh di seluruh kumpulan. Kemudian bahagikan dengan jumlah pendapatan kumpulan.'),
          q('The result must be less than five percent.', 'Hasilnya mesti kurang daripada lima peratus.'),
          q('The idea is that a very small contribution from non-compliant sources is tolerated as minimal.', 'Ideanya, sumbangan yang sangat kecil daripada sumber tidak patuh diterima sebagai minimum.'),
          q('This reflects the reality that in modern business, some exposure, such as interest on a conventional bank account, can be difficult to avoid completely.', 'Ini mencerminkan realiti bahawa dalam perniagaan moden, sesetengah pendedahan, seperti faedah akaun bank konvensional, sukar dielakkan sepenuhnya.')],
        lines: [
          { t: 'Non-compliant income (group)', k: 1 },
          { t: '─────────────────────────────── × 100%', k: 1, d: .8 },
          { t: 'Group Total Income', k: 1, d: 1.6 },
          { t: 'Must be <span class="em">< 5%</span>', k: 2 }]
      }),
      /* 10 · E — financial ratios */
      E.compare({
        label: 'FINANCIAL RATIOS', kicker: 'E · FINANCIAL RATIO BENCHMARK', title: 'Two financial ratios · each must be < 33%', h: 520,
        cues: [
          q('Next, the financial ratio benchmarks. There are two, and each must be less than thirty-three percent.', 'Seterusnya, penanda aras nisbah kewangan. Ada dua, dan setiap satu mesti kurang daripada tiga puluh tiga peratus.'),
          q('The first is cash over total assets. Only cash placed in conventional accounts and instruments is counted.', 'Pertama, tunai berbanding jumlah aset. Hanya tunai yang diletakkan dalam akaun dan instrumen konvensional diambil kira.'),
          q('Cash and cash equivalents placed in Islamic accounts and instruments are excluded from this calculation.', 'Tunai dan kesetaraan tunai yang diletakkan dalam akaun dan instrumen Islam dikecualikan daripada pengiraan ini.'),
          q('The second is debt over total assets. Only interest-bearing debt is counted.', 'Kedua, hutang berbanding jumlah aset. Hanya hutang berasaskan faedah diambil kira.'),
          q('Islamic financing and sukuk are excluded from this debt calculation.', 'Pembiayaan Islam dan sukuk dikecualikan daripada pengiraan hutang ini.'),
          q('Notice that both ratios use total assets as the denominator, and both measure exposure to conventional, interest-based finance.', 'Perhatikan kedua-dua nisbah menggunakan jumlah aset sebagai penyebut, dan kedua-duanya mengukur pendedahan kepada kewangan konvensional berasaskan faedah.')],
        left: { kicker: 'RATIO 1 · CASH / TOTAL ASSETS', title: 'Conventional cash < 33%', c: C.elec, k: 1, items: [{ t: 'Counted: cash in conventional accounts & instruments', k: 1 }, { t: 'Excluded: cash & cash equivalents in Islamic accounts / instruments', k: 2 }, { t: 'Conventional cash ÷ total assets × 100%', k: 5 }] },
        right: { kicker: 'RATIO 2 · DEBT / TOTAL ASSETS', title: 'Interest-bearing debt < 33%', c: C.amber, k: 3, items: [{ t: 'Counted: interest-based debt only', k: 3 }, { t: 'Excluded: Islamic financing & sukuk', k: 4 }, { t: 'Interest-bearing debt ÷ total assets × 100%', k: 5 }] }
      }),
      /* 11 · E — purpose */
      L.bullets({
        label: 'PURPOSE OF THE RATIOS', kicker: 'E · WHY THESE RATIOS?', title: 'The purpose of the financial ratios — in plain language', check: true,
        cues: [
          q('Why do these ratios matter? In simple language, they measure how deeply a company is involved with riba through its balance sheet.', 'Mengapa nisbah ini penting? Dalam bahasa mudah, ia mengukur sejauh mana syarikat terlibat dengan riba melalui kunci kira-kiranya.'),
          q('A company with large conventional deposits earns interest. A company with large conventional loans pays interest.', 'Syarikat dengan simpanan konvensional yang besar memperoleh faedah. Syarikat dengan pinjaman konvensional yang besar membayar faedah.'),
          q('A business may sell perfectly permissible products, but if it is heavily financed through interest, its overall Shariah standing is affected.', 'Perniagaan mungkin menjual produk yang dibenarkan sepenuhnya, tetapi jika ia banyak dibiayai melalui faedah, kedudukan Shariah keseluruhannya terjejas.'),
          q('The benchmarks also encourage companies to use Islamic financial products, such as Islamic deposits, Islamic financing and sukuk.', 'Penanda aras ini juga menggalakkan syarikat menggunakan produk kewangan Islam, seperti simpanan Islam, pembiayaan Islam dan sukuk.')],
        items: [
          { t: 'Measures involvement with riba through the balance sheet', k: 0, d: 1 },
          { t: 'Large conventional deposits → earning interest', k: 1 },
          { t: 'Large conventional borrowings → paying interest', k: 1, d: 2 },
          { t: 'Halal products + heavy interest-based financing → affected', k: 2 },
          { t: 'Encourages Islamic deposits, Islamic financing & sukuk', k: 3 }]
      }),
      /* 12 · F — qualitative */
      L.bullets({
        label: 'QUALITATIVE ASSESSMENT', kicker: 'F · QUALITATIVE ASSESSMENT', title: 'Beyond the numbers',
        cues: [
          q('Numbers alone are not enough. A company that passes every quantitative benchmark must still pass the SAC\'s qualitative assessment.', 'Nombor sahaja tidak mencukupi. Syarikat yang lulus semua penanda aras kuantitatif masih perlu lulus penilaian kualitatif SAC.'),
          q('The SAC considers general public perception, and the company\'s image. Its image should not be one that conflicts with Islamic teachings.', 'SAC menimbang persepsi awam secara umum, dan imej syarikat. Imejnya tidak sepatutnya bercanggah dengan ajaran Islam.'),
          q('It also considers the nature and overall acceptability of the company\'s activities from an Islamic perspective, including whether its core activities bring benefit, or maslahah, to the Muslim community and the country.', 'SAC juga menimbang sifat dan kebolehterimaan keseluruhan aktiviti syarikat dari perspektif Islam, termasuk sama ada aktiviti terasnya membawa manfaat, atau maslahah, kepada umat Islam dan negara.'),
          q('Where a small non-compliant element exists, the SAC may consider whether it is difficult to avoid, a concept known as umum balwa.', 'Jika wujud unsur tidak patuh yang kecil, SAC boleh menimbang sama ada ia sukar dielakkan, konsep yang dikenali sebagai umum balwa.'),
          q('This is a scholarly judgement made by the SAC. It is not something an individual investor can calculate from a spreadsheet.', 'Ini ialah penilaian ilmiah yang dibuat oleh SAC. Ia bukan sesuatu yang boleh dikira oleh pelabur individu menggunakan hamparan.')],
        items: [
          { t: '<b>Public perception</b> — the general view of the company', c: C.green, k: 1 },
          { t: '<b>Company image</b> — not in conflict with Islamic teachings', c: C.green, k: 1, d: 2 },
          { t: '<b>Nature of the activity</b> — acceptability from an Islamic perspective', c: C.green, k: 2 },
          { t: '<b>Maslahah</b> — benefit to the Muslim community & the country', c: C.green, k: 2, d: 3 },
          { t: '<b>Umum balwa</b> — small elements that are hard to avoid', c: C.amber, k: 3 }],
        side: { kicker: 'CAUTION', title: 'A scholarly SAC assessment', k: 4, items: [{ t: 'Investors cannot calculate it themselves with a spreadsheet', c: C.bear, k: 4 }] }
      }),
      /* 13 · G — example: business activity */
      L.calc({
        label: 'EXAMPLE · ACTIVITY', kicker: 'G · PRACTICAL EXAMPLE · BUSINESS ACTIVITY', title: 'Syarikat Contoh Berhad — a supermarket chain (FICTIONAL)', ptitle: 'FICTIONAL COMPANY · RM MILLION · ILLUSTRATION ONLY', h: 500, lh: 52, fs: 26,
        side: { kicker: 'FICTIONAL PROFILE', title: 'Everyday-goods supermarket', k: 1, size: 22, items: [{ t: 'Core: halal everyday-goods retail', c: C.green, k: 1 }, { t: 'A small share of cigarette sales', c: C.bear, k: 2 }, { t: 'Interest on conventional deposits', c: C.bear, k: 3 }, { t: 'Rent from a liquor-shop tenant', c: C.bear, k: 4 }] },
        cues: [
          q('Let us apply the framework to a fictional company. This company does not exist, and the numbers are for illustration only.', 'Mari aplikasikan rangka kerja kepada syarikat fiksyen. Syarikat ini tidak wujud, dan angka hanyalah ilustrasi.'),
          q('Syarikat Contoh Berhad runs a chain of supermarkets selling everyday halal goods. Its total income is five hundred million ringgit: revenue of four hundred and eighty, other income of fifteen, and share of associates\' profit of five.', 'Syarikat Contoh Berhad mengendalikan rangkaian pasar raya yang menjual barangan harian halal. Jumlah pendapatannya lima ratus juta ringgit: hasil empat ratus lapan puluh, pendapatan lain lima belas, dan bahagian keuntungan syarikat bersekutu lima.'),
          q('Some of its stores also sell cigarettes, contributing twelve million ringgit of revenue. That is tobacco-related, so it is non-compliant income.', 'Sesetengah kedainya juga menjual rokok, menyumbang dua belas juta ringgit hasil. Itu berkaitan tembakau, jadi ia pendapatan tidak patuh.'),
          q('It earned four million ringgit of interest from conventional deposits, which is also non-compliant.', 'Ia memperoleh empat juta ringgit faedah daripada simpanan konvensional, yang juga tidak patuh.'),
          q('And it received two million ringgit of rent from a tenant operating a liquor outlet in one of its buildings.', 'Dan ia menerima dua juta ringgit sewa daripada penyewa yang mengendalikan kedai arak di salah satu bangunannya.'),
          q('Total non-compliant income is eighteen million ringgit. Divided by total income of five hundred million, that is three point six percent.', 'Jumlah pendapatan tidak patuh ialah lapan belas juta ringgit. Dibahagi jumlah pendapatan lima ratus juta, hasilnya tiga perpuluhan enam peratus.'),
          q('Three point six percent is below the five percent benchmark. So on business activity, the company is within the benchmark.', 'Tiga perpuluhan enam peratus berada di bawah penanda aras lima peratus. Jadi dari segi aktiviti perniagaan, syarikat berada dalam penanda aras.')],
        lines: [
          { t: 'Total income = 480 + 15 + 5    = RM500', k: 1 },
          { t: 'Cigarette (tobacco) sales      = RM12', k: 2 },
          { t: 'Conventional deposit interest  = RM4', k: 3 },
          { t: 'Rent — liquor shop             = RM2', k: 4 },
          { t: 'Total non-compliant            = RM18', k: 5 },
          { t: '18 ÷ 500 × 100% = <span class="em">3.6%</span>  < 5%  ✓', k: 6 }]
      }),
      /* 14 · G — ratios */
      E.ratios({
        label: 'EXAMPLE · RATIOS', kicker: 'G · PRACTICAL EXAMPLE · FINANCIAL RATIOS', title: 'Syarikat Contoh Berhad — three quantitative tests (FICTIONAL)', ptitle: 'TOTAL ASSETS RM800 MILLION · ILLUSTRATION', max: 40, rowH: 150, h: 540, side: { kicker: 'FICTIONAL DATA', title: 'Balance sheet', k: 1, size: 21, items: [{ t: 'Conventional cash RM120m', c: C.elec, k: 1 }, { t: 'Islamic deposits RM60m — excluded', c: C.dim, k: 1, d: 2 }, { t: 'Conventional bank loans RM200m', c: C.amber, k: 3 }, { t: 'Sukuk RM150m — excluded', c: C.dim, k: 3, d: 2 }] },
        cues: [
          q('Now the financial ratios. The company has total assets of eight hundred million ringgit.', 'Sekarang nisbah kewangan. Syarikat mempunyai jumlah aset lapan ratus juta ringgit.'),
          q('It holds one hundred and twenty million in conventional deposits, and sixty million in Islamic deposits. Only the conventional amount is counted.', 'Ia memegang seratus dua puluh juta dalam simpanan konvensional, dan enam puluh juta dalam simpanan Islam. Hanya jumlah konvensional diambil kira.'),
          q('One hundred and twenty divided by eight hundred gives a cash ratio of fifteen percent, below thirty-three percent.', 'Seratus dua puluh dibahagi lapan ratus memberi nisbah tunai lima belas peratus, di bawah tiga puluh tiga peratus.'),
          q('It has a conventional bank loan of two hundred million, and sukuk of one hundred and fifty million. Only the interest-bearing loan is counted.', 'Ia mempunyai pinjaman bank konvensional dua ratus juta, dan sukuk seratus lima puluh juta. Hanya pinjaman berasaskan faedah diambil kira.'),
          q('Two hundred divided by eight hundred gives a debt ratio of twenty-five percent, also below thirty-three percent.', 'Dua ratus dibahagi lapan ratus memberi nisbah hutang dua puluh lima peratus, juga di bawah tiga puluh tiga peratus.')],
        rows: [
          { t: 'Business activity', s: 'RM18j ÷ RM500j', v: 3.6, lim: 5, max: 10, limT: '< 5%', k: 0, d: .5 },
          { t: 'Cash / Total Assets', s: 'RM120j ÷ RM800j', v: 15, lim: 33, limT: '< 33%', k: 2 },
          { t: 'Debt / Total Assets', s: 'RM200j ÷ RM800j', v: 25, lim: 33, limT: '< 33%', k: 4 }]
      }),
      /* 15 · G — what if + conclusion */
      L.calc({
        label: 'EXAMPLE · CONCLUSION', kicker: 'G · WHAT IF? · AND WHO DECIDES', title: 'Passing the numbers ≠ official status', ptitle: 'ALTERNATIVE SCENARIO · FICTIONAL', h: 400,
        side: { kicker: 'CONCLUSION', title: 'Who decides?', k: 3, items: [{ t: 'Quantitative: within the benchmarks (original scenario)', c: C.green, k: 3 }, { t: 'Qualitative: SAC assessment', c: C.amber, k: 4 }, { t: 'Official status: only through the SAC List', c: C.elec, k: 5 }] },
        cues: [
          q('Now consider a different scenario. Suppose cigarette sales were twenty-five million ringgit instead of twelve.', 'Sekarang pertimbangkan senario berbeza. Andaikan jualan rokok ialah dua puluh lima juta ringgit, bukan dua belas.'),
          q('Non-compliant income would be thirty-one million. Divided by five hundred million, that is six point two percent.', 'Pendapatan tidak patuh menjadi tiga puluh satu juta. Dibahagi lima ratus juta, hasilnya enam perpuluhan dua peratus.'),
          q('That exceeds five percent. Even with good financial ratios, the company would fail the business activity benchmark.', 'Itu melebihi lima peratus. Walaupun nisbah kewangannya baik, syarikat akan gagal penanda aras aktiviti perniagaan.'),
          q('In our original scenario, the company was within all three quantitative benchmarks. But does that make it Shariah-compliant?', 'Dalam senario asal, syarikat berada dalam ketiga-tiga penanda aras kuantitatif. Tetapi adakah itu menjadikannya patuh Shariah?'),
          q('Not on its own. The SAC must still complete its qualitative assessment, considering public perception, image and the nature of its activities.', 'Tidak dengan sendirinya. SAC masih perlu melengkapkan penilaian kualitatif, menimbang persepsi awam, imej dan sifat aktivitinya.'),
          q('So we do not declare a status here. In real life, only the SAC\'s official list determines whether a listed security is classified as Shariah-compliant.', 'Jadi kita tidak mengisytiharkan status di sini. Dalam realiti, hanya senarai rasmi SAC yang menentukan sama ada sekuriti tersenarai diklasifikasikan patuh Shariah.')],
        lines: [
          { t: 'Cigarette sales     = RM25 (not RM12)', k: 0 },
          { t: 'Non-compliant = 25 + 4 + 2 = RM31', k: 1 },
          { t: '31 ÷ 500 × 100% = <span style="color:#ef5350">6.2%</span>  > 5%  ✕', k: 1, d: 2.5 },
          { t: '→ Fails the activity benchmark', k: 2 }]
      }),
      /* 16 · H — how to check */
      L.sop({
        label: 'HOW TO CHECK', kicker: 'H · HOW TO CHECK SHARIAH-COMPLIANT STOCKS', title: 'Refer to official sources', cols: 1, h: 84, fs: 24,
        cues: [
          q('So how can you check whether a listed share is Shariah-compliant? Always go to official resources.', 'Jadi bagaimana anda boleh menyemak sama ada saham tersenarai patuh Shariah? Sentiasa rujuk sumber rasmi.'),
          q('First, the Securities Commission Malaysia\'s official List of Shariah-Compliant Securities, published on the SC website after each update.', 'Pertama, Senarai Sekuriti Patuh Shariah yang rasmi oleh Suruhanjaya Sekuriti Malaysia, diterbitkan di laman SC selepas setiap kemas kini.'),
          q('Check that you are reading the latest edition, and note its effective date. The list also shows which securities were newly added, and which were removed.', 'Pastikan anda membaca edisi terkini, dan perhatikan tarikh berkuat kuasa. Senarai juga menunjukkan sekuriti yang baru ditambah, dan yang dikeluarkan.'),
          q('Second, Bursa Malaysia\'s company information pages, where listed companies and their announcements can be looked up.', 'Kedua, halaman maklumat syarikat Bursa Malaysia, di mana syarikat tersenarai dan pengumumannya boleh dicari.'),
          q('Third, the company\'s own announcements and financial reports, which help you understand its business activities and financing.', 'Ketiga, pengumuman dan laporan kewangan syarikat sendiri, yang membantu anda memahami aktiviti perniagaan dan pembiayaannya.'),
          q('Third-party apps and websites may show Shariah labels, but they can be outdated. The SC\'s official list is the reference.', 'Aplikasi dan laman pihak ketiga mungkin memaparkan label Shariah, tetapi ia boleh ketinggalan. Senarai rasmi SC ialah rujukan.')],
        steps: [
          { t: 'List of Shariah-Compliant Securities — official SC website', c: C.green, k: 1 },
          { t: 'Check the latest edition · effective date · additions & deletions', c: C.green, k: 2 },
          { t: 'Company information & announcements — Bursa Malaysia', c: C.elec, k: 3 },
          { t: 'Company annual & quarterly reports', c: C.elec, k: 4 },
          { t: 'Third-party labels can be outdated → refer to the official SC list', c: C.bear, k: 5 }]
      }),
      /* 17 · I — responsibility */
      L.bullets({
        label: 'INVESTOR RESPONSIBILITY', kicker: 'I · IMPORTANT INVESTOR RESPONSIBILITY', title: 'Shariah status can change — check before you decide', check: true,
        cues: [
          q('Finally, an important responsibility for every Muslim investor.', 'Akhir sekali, tanggungjawab penting bagi setiap pelabur Muslim.'),
          q('Shariah status is not permanent. A company can be added to the list or removed from it when the list is updated, for example after a change in its business or its financing.', 'Status Shariah tidak kekal. Syarikat boleh ditambah atau dikeluarkan daripada senarai apabila ia dikemas kini, contohnya selepas perubahan dalam perniagaan atau pembiayaannya.'),
          q('So verify the latest official status before you invest, and check again after each update in May and November.', 'Jadi sahkan status rasmi terkini sebelum melabur, dan semak semula selepas setiap kemas kini pada bulan Mei dan November.'),
          q('If a share you hold is reclassified as non-compliant, the SAC has issued guidance on how investors should deal with it, including how any gains are treated. Refer to the SC\'s official guidance.', 'Jika saham yang anda pegang diklasifikasikan semula sebagai tidak patuh, SAC telah mengeluarkan panduan tentang cara pelabur menanganinya, termasuk layanan terhadap keuntungan. Rujuk panduan rasmi SC.'),
          q('And remember, this module explains the SAC screening framework for education. It is not a personal fatwa. For individual questions, consult a qualified Shariah adviser.', 'Dan ingat, modul ini menerangkan rangka kerja saringan SAC untuk pendidikan. Ia bukan fatwa peribadi. Untuk soalan individu, rujuk penasihat Shariah yang bertauliah.')],
        items: [
          { t: 'Status can change at every list update', k: 1 },
          { t: 'Confirm the latest official status before investing', k: 2 },
          { t: 'Re-check after the May & November updates', k: 2, d: 2 },
          { t: 'If reclassified: refer to official SC/SAC guidance', k: 3 },
          { t: 'Not a personal fatwa — consult a qualified Shariah adviser', k: 4 }]
      }),
      L.kc({
        title: 'Try to answer before the answer appears',
        intro: q('Knowledge check. Pause and try to answer before the answer appears.', 'Semakan pengetahuan. Berhenti seketika dan cuba jawab sebelum jawapan dipaparkan.'),
        qs: [
          { q: 'Total income RM200m · non-compliant income RM12m. Within the 5% benchmark?', a: '12 ÷ 200 = 6% → exceeds 5% · fails the business activity benchmark',
            qs: q('Question one. A company has total income of two hundred million ringgit and non-compliant income of twelve million. Is it within the five percent benchmark?', 'Soalan satu. Syarikat mempunyai total income dua ratus juta ringgit dan pendapatan tidak patuh dua belas juta. Adakah ia dalam penanda aras lima peratus?'),
            as: q('Twelve divided by two hundred is six percent. That exceeds five percent, so it fails the business activity benchmark.', 'Dua belas dibahagi dua ratus ialah enam peratus. Itu melebihi lima peratus, jadi ia gagal penanda aras aktiviti perniagaan.') },
          { q: 'Is sukuk counted in the Debt / Total Assets ratio?', a: 'No. Only interest-based debt — Islamic financing & sukuk are excluded',
            qs: q('Question two. Are sukuk included in the debt over total assets ratio?', 'Soalan dua. Adakah sukuk diambil kira dalam nisbah hutang berbanding jumlah aset?'),
            as: q('No. Only interest-bearing debt is counted. Islamic financing and sukuk are excluded.', 'Tidak. Hanya hutang berasaskan faedah diambil kira. Pembiayaan Islam dan sukuk dikecualikan.') },
          { q: 'A company passes all the quantitative ratios. Can you declare it Shariah-compliant?', a: 'No. The SAC also makes a qualitative assessment — refer to the latest official SC list',
            qs: q('Question three. A company passes all the quantitative benchmarks. Can you declare it Shariah-compliant yourself?', 'Soalan tiga. Syarikat lulus semua penanda aras kuantitatif. Bolehkah anda sendiri mengisytiharkannya patuh Shariah?'),
            as: q('No. The SAC also performs a qualitative assessment. Always refer to the latest official SC list.', 'Tidak. SAC juga membuat penilaian kualitatif. Sentiasa rujuk senarai rasmi SC yang terkini.') }]
      }),
      /* 18 · summary */
      L.summary({
        title: 'Shariah Ruling & Screening Criteria — key takeaways', size: 26, points: [
          { t: 'Stock = business ownership → underlying activities must be Shariah-compliant', s: q('A share is ownership in a business, so the underlying activities must comply with Shariah.', 'Saham ialah pemilikan perniagaan, jadi aktiviti asasnya mesti mematuhi Shariah.') },
          { t: 'The SC\'s SAC assesses & publishes the official list — May & November', s: q('The SC\'s Shariah Advisory Council evaluates and publishes the official list, generally in May and November.', 'Majlis Penasihat Shariah SC menilai dan menerbitkan senarai rasmi, lazimnya pada bulan Mei dan November.') },
          { t: 'Activity: non-compliant ÷ total income < 5% (FY ending ≥ 31 Dec 2025)', s: q('Business activity: non-compliant income over total income must be below five percent.', 'Aktiviti perniagaan: pendapatan tidak patuh berbanding total income mesti di bawah lima peratus.') },
          { t: 'Conventional cash ÷ assets < 33% · interest-bearing debt ÷ assets < 33%', s: q('Conventional cash over total assets, and interest-bearing debt over total assets, must each be below thirty-three percent.', 'Tunai konvensional berbanding jumlah aset, dan hutang berfaedah berbanding jumlah aset, masing-masing mesti di bawah tiga puluh tiga peratus.') },
          { t: 'Qualitative assessment: public perception · image · maslahah', s: q('The qualitative assessment considers public perception, image and the nature of activities.', 'Penilaian kualitatif menimbang persepsi awam, imej dan sifat aktiviti.') },
          { t: 'Good reputation ≠ Shariah-compliant — always check the latest official list', s: q('Shariah-compliant investing is not simply about choosing companies with good reputations. It requires understanding business activities, financial screening, and the Shariah authority\'s assessment.', 'Pelaburan patuh Shariah bukan sekadar memilih syarikat bereputasi baik. Ia memerlukan pemahaman aktiviti perniagaan, saringan kewangan, dan penilaian pihak berkuasa Shariah.') }]
      }),
      E.series({ cur: '04', title: 'Module 1 complete', cues: [q('This completes Module One. You now understand what shares are, why they matter, how returns are made, and how Shariah status is determined in Malaysia.', 'Ini melengkapkan Modul Satu. Anda kini memahami apa itu saham, mengapa ia penting, bagaimana pulangan diperoleh, dan bagaimana status Shariah ditentukan di Malaysia.')] }),
      E.outro({
        shariah: true, next: 'Module 1 complete · Thank you',
        cues: [
          q('This content is prepared strictly for educational and informational purposes. It does not constitute investment advice, a recommendation to buy or sell any financial instrument, or a guarantee of investment returns.', 'Kandungan ini disediakan semata-mata untuk tujuan pendidikan dan maklumat. Ia bukan nasihat pelaburan, cadangan membeli atau menjual mana-mana instrumen kewangan, atau jaminan pulangan.'),
          q('Investors should conduct their own research and understand the risks involved before making investment decisions.', 'Pelabur hendaklah membuat kajian sendiri dan memahami risiko sebelum membuat keputusan pelaburan.'),
          q('This module provides educational information about the Malaysian SAC screening framework, and is not a substitute for an individual Shariah ruling.', 'Modul ini memberi maklumat pendidikan tentang rangka kerja saringan SAC Malaysia, dan bukan pengganti hukum Shariah secara individu.'),
          q('Capital Market Institute. Understanding Markets. Building Knowledge.', 'Capital Market Institute. Understanding Markets. Building Knowledge.')]
      })
    ]
  });
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
