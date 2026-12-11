/* CMI Equity Series · Module 1 — VIDEO 02: Why You Should Understand Stock
 * Cue = { en: English narration (spoken), t: Malay subtitle (on screen) }. */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('../_lib.js');
  const E = typeof window !== 'undefined' ? window.E : require('../_eq.js');
  const C = E.C, q = (en, t) => ({ en, t });
  const EPISODE = Object.assign({}, E.META, {
    splitSubs: 112, id: 'eq02', video: 'VIDEO 02', title: 'Why You Should Understand Stock',
    scenes: [
      /* 1 · HOOK */
      E.bars({
        label: 'PEMBUKA', kicker: 'HOOK', title: 'Wang yang sama · nilai yang berbeza', ptitle: 'KUASA BELI RM100 · ANDAIAN INFLASI 3% SETAHUN · ILUSTRASI', max: 110, bw: 200, h: 520,
        cues: [
          q('Imagine keeping one hundred ringgit in a drawer for ten years.', 'Bayangkan anda menyimpan seratus ringgit di dalam laci selama sepuluh tahun.'),
          q('When you take it out, it is still one hundred ringgit. But it may no longer buy what it used to buy.', 'Apabila dikeluarkan, ia masih seratus ringgit. Tetapi ia mungkin tidak lagi mampu membeli apa yang pernah dibelinya.'),
          q('Your money did not disappear. Its purchasing power did. Understanding why, and what people do about it, is where stock knowledge begins.', 'Wang anda tidak hilang. Kuasa belinya yang berkurang. Memahami sebabnya, dan apa yang orang lakukan, ialah permulaan ilmu saham.')],
        bars: [{ t: 'Hari ini', v: 100, c: C.elec, lbl: 'RM100.00', k: 0, d: .5 }, { t: '10 tahun kemudian', t2: 'KUASA BELI SETARA', v: 74.41, c: C.bear, lbl: '≈ RM74.41', k: 1, d: 1 }],
        note: { t: 'Ilustrasi hipotetikal: RM100 ÷ 1.03¹⁰ ≈ RM74.41. Kadar inflasi sebenar berubah dari tahun ke tahun.', k: 2, fs: 23 }
      }),
      /* 2 · TITLE */
      E.title({
        kicker: 'VIDEO 02 · MODUL 1 · PENGENALAN PASARAN SAHAM & EKUITI', title: 'Why You Should Understand Stock', tfs: 60, sub: 'Kekayaan · Inflasi · Pemilikan · Literasi Kewangan · Kepelbagaian · Ekonomi',
        cues: [
          q('Welcome back. This is Video Two of Module One: Why You Should Understand Stock.', 'Selamat kembali. Ini Video Dua, Modul Satu: Why You Should Understand Stock.'),
          q('In Video One, we learned what a share is. Now we will see why that knowledge matters for your own finances.', 'Dalam Video Satu, kita belajar apa itu saham. Sekarang kita lihat mengapa ilmu itu penting untuk kewangan anda sendiri.'),
          q('We will cover wealth creation, inflation, business ownership, basic financial terms, diversification, and the role of the stock market in the economy.', 'Kita akan bincang penciptaan kekayaan, inflasi, pemilikan perniagaan, istilah kewangan asas, kepelbagaian, dan peranan pasaran saham dalam ekonomi.')],
        obj: [{ t: 'Pendapatan vs membina aset', k: 2 }, { t: 'Inflasi & kuasa beli', k: 2, d: 1 }, { t: 'Menjadi pemilik perniagaan melalui saham', k: 2, d: 2 }, { t: 'Revenue · profit · assets · liabilities · debt', k: 2, d: 3 }, { t: 'Kepelbagaian & peranan pasaran saham', k: 2, d: 4 }]
      }),
      /* 3 · A — income vs assets */
      E.compare({
        label: 'PENDAPATAN VS ASET', kicker: 'A · UNDERSTANDING WEALTH CREATION', title: 'Memperoleh pendapatan vs membina aset',
        cues: [
          q('Let us start with a simple but powerful idea: earning income is not the same as building wealth.', 'Mari mulakan dengan idea yang mudah tetapi penting: memperoleh pendapatan tidak sama dengan membina kekayaan.'),
          q('Income is what you earn from work, such as a salary. It usually stops when you stop working.', 'Pendapatan ialah apa yang anda peroleh daripada kerja, seperti gaji. Ia biasanya berhenti apabila anda berhenti bekerja.'),
          q('Most people spend most of their income on living costs. What remains becomes savings.', 'Kebanyakan orang membelanjakan sebahagian besar pendapatan untuk kos sara hidup. Bakinya menjadi simpanan.'),
          q('An asset is something you own that has value, and that may generate income or grow in value over time.', 'Aset ialah sesuatu yang anda miliki yang bernilai, dan berpotensi menjana pendapatan atau meningkat nilainya dari masa ke masa.'),
          q('Examples include savings, property, sukuk, unit trusts, and shares, which represent ownership in businesses.', 'Contohnya simpanan, hartanah, sukuk, unit amanah, dan saham, yang mewakili pemilikan dalam perniagaan.'),
          q('Building wealth usually means turning part of your income into assets. Investing in shares is one possible way, not the only way, and never a guaranteed way.', 'Membina kekayaan biasanya bermaksud menukar sebahagian pendapatan kepada aset. Melabur dalam saham ialah satu cara, bukan satu-satunya, dan tidak pernah dijamin.')],
        left: { kicker: 'PENDAPATAN · INCOME', title: 'Wang daripada kerja', c: C.dim, k: 1, items: [{ t: 'Gaji, upah, komisen', k: 1 }, { t: 'Biasanya berhenti apabila berhenti bekerja', k: 1, d: 2 }, { t: 'Sebahagian besar untuk kos sara hidup', k: 2 }] },
        right: { kicker: 'ASET · ASSETS', title: 'Sesuatu yang anda miliki', c: C.elec, k: 3, items: [{ t: 'Berpotensi menjana pendapatan atau meningkat nilai', k: 3 }, { t: 'Simpanan · hartanah · sukuk · unit amanah · saham', k: 4 }, { t: 'Saham = satu cara · bukan satu-satunya · tidak dijamin', k: 5 }] }
      }),
      /* 4 · business growth */
      L.flow({
        label: 'PERTUMBUHAN PERNIAGAAN', kicker: 'A · HOW SHAREHOLDERS MAY BENEFIT', title: 'Bagaimana pertumbuhan perniagaan boleh memberi manfaat', per: 3, bh: 120, y0: 200, rg: 110,
        cues: [
          q('How can a growing business benefit its shareholders? Follow the chain.', 'Bagaimana perniagaan yang berkembang boleh memberi manfaat kepada pemegang saham? Ikuti rantaian ini.'),
          q('A company sells products and services, and if it is well run, it earns a profit.', 'Syarikat menjual produk dan perkhidmatan, dan jika diurus dengan baik, ia memperoleh keuntungan.'),
          q('Part of the profit may be reinvested to grow the business, for example by opening new stores or building new capacity.', 'Sebahagian keuntungan mungkin dilabur semula untuk mengembangkan perniagaan, contohnya membuka kedai baharu atau menambah kapasiti.'),
          q('Part of it may be paid to shareholders as dividends, if the board decides to declare them.', 'Sebahagian lagi mungkin dibayar kepada pemegang saham sebagai dividen, jika lembaga pengarah memutuskan untuk mengisytiharkannya.'),
          q('Over time, a bigger and more profitable business may be valued more highly by the market, which may lift the share price.', 'Dari masa ke masa, perniagaan yang lebih besar dan menguntungkan mungkin dinilai lebih tinggi oleh pasaran, yang boleh menaikkan harga saham.'),
          q('Notice the word "may" in every step. Businesses can also shrink, make losses, cut dividends, and see their share prices fall. Returns are never guaranteed.', 'Perhatikan perkataan "mungkin" dalam setiap langkah. Perniagaan juga boleh mengecil, rugi, memotong dividen, dan harga saham boleh jatuh. Pulangan tidak pernah dijamin.')],
        steps: [
          { t: 'Jualan produk & servis', s: 'SYARIKAT BEROPERASI', c: C.elec, k: 1 },
          { t: 'Keuntungan', s: 'JIKA DIURUS DENGAN BAIK', c: C.green, k: 1, d: 2 },
          { t: 'Dilabur semula', s: 'PERNIAGAAN BERKEMBANG', c: C.elec, k: 2 },
          { t: 'Dividen', s: 'JIKA DIISYTIHARKAN', c: C.amber, k: 3 },
          { t: 'Harga saham', s: 'MUNGKIN DINILAI LEBIH TINGGI', c: C.amber, k: 4 },
          { t: 'Pemegang saham', s: 'POTENSI MANFAAT', c: C.amber, k: 4, d: 2 }],
        note: { t: '⚠ "Mungkin" — perniagaan juga boleh rugi, memotong dividen, dan harga saham boleh jatuh.', k: 5 }
      }),
      /* 5 · B — inflation */
      L.calc({
        label: 'INFLASI', kicker: 'B · INFLATION AND PURCHASING POWER', title: 'Apa itu inflasi?', ptitle: 'ANDAIAN INFLASI 3% SETAHUN · ILUSTRASI HIPOTETIKAL', h: 440,
        side: { kicker: 'ISTILAH', title: 'Inflation · Purchasing power', k: 1, items: [{ t: '<b>Inflation</b> — kenaikan umum harga barang & perkhidmatan dari masa ke masa', c: C.bear, k: 1 }, { t: '<b>Purchasing power</b> — jumlah barang yang boleh dibeli dengan wang anda', c: C.elec, k: 2 }] },
        cues: [
          q('Now let us look more closely at inflation.', 'Sekarang mari kita lihat inflasi dengan lebih dekat.'),
          q('Inflation is the general rise in the prices of goods and services over time.', 'Inflation, atau inflasi, ialah kenaikan umum harga barang dan perkhidmatan dari masa ke masa.'),
          q('When prices rise, each ringgit buys a little less. We call this a fall in purchasing power, meaning how much your money can actually buy.', 'Apabila harga naik, setiap ringgit membeli sedikit kurang. Ini dipanggil penurunan purchasing power, iaitu kuasa beli wang anda.'),
          q('Think of a basket of groceries that costs one hundred ringgit today.', 'Bayangkan sebakul barang dapur yang berharga seratus ringgit hari ini.'),
          q('If prices rise by three percent a year, the same basket would cost about one hundred and three ringgit next year, and about one hundred and thirty-four ringgit after ten years.', 'Jika harga naik tiga peratus setahun, bakul yang sama berharga kira-kira seratus tiga ringgit tahun depan, dan kira-kira seratus tiga puluh empat ringgit selepas sepuluh tahun.'),
          q('Put another way, one hundred ringgit kept as cash for ten years would buy only about seventy-four ringgit worth of today\'s groceries.', 'Dengan kata lain, seratus ringgit yang disimpan sebagai tunai selama sepuluh tahun hanya mampu membeli kira-kira tujuh puluh empat ringgit nilai barang dapur hari ini.'),
          q('The three percent here is only an illustration. Actual inflation changes every year and differs between items.', 'Tiga peratus di sini hanyalah ilustrasi. Inflasi sebenar berubah setiap tahun dan berbeza antara barangan.')],
        lines: [
          { t: 'Bakul hari ini      = RM100.00', k: 3 },
          { t: 'Tahun 1  : 100 × 1.03     = RM103.00', k: 4 },
          { t: 'Tahun 10 : 100 × 1.03¹⁰   = <span class="em">RM134.39</span>', k: 4, d: 3 },
          { t: 'Kuasa beli: 100 ÷ 1.03¹⁰  = <span class="em">RM74.41</span>', k: 5 },
          { t: 'Kadar 3% = andaian ilustrasi sahaja', k: 6 }]
      }),
      /* 6 · real return */
      E.bars({
        label: 'PULANGAN BENAR', kicker: 'B · PRESERVING PURCHASING POWER', title: 'Pulangan vs inflasi — konsep pulangan benar', ptitle: 'PULANGAN SETAHUN · % · ILUSTRASI HIPOTETIKAL', max: 8, bw: 170, h: 540,
        refs: [{ v: 3, t: 'ANDAIAN INFLASI 3%', c: C.bear, k: 1 }],
        cues: [
          q('This is why investors think about returns compared with inflation, not just returns on their own.', 'Inilah sebabnya pelabur menilai pulangan berbanding inflasi, bukan pulangan semata-mata.'),
          q('If inflation is three percent, and your money earns two and a half percent, your purchasing power still shrinks by roughly half a percent a year.', 'Jika inflasi tiga peratus, dan wang anda memperoleh dua setengah peratus, kuasa beli anda masih menyusut kira-kira setengah peratus setahun.'),
          q('The return after accounting for inflation is called the real return.', 'Pulangan selepas mengambil kira inflasi dipanggil real return, iaitu pulangan benar.'),
          q('Some people invest in assets such as shares hoping to earn returns above inflation over the long term.', 'Sesetengah orang melabur dalam aset seperti saham dengan harapan memperoleh pulangan melebihi inflasi dalam jangka panjang.'),
          q('But this is a hope, not a promise. Share prices can fall, sometimes sharply, and an investment can underperform inflation or even lose money.', 'Tetapi ini harapan, bukan janji. Harga saham boleh jatuh, kadangkala dengan mendadak, dan pelaburan boleh berprestasi lebih rendah daripada inflasi atau rugi.'),
          q('So the goal is not to chase high returns. It is to understand the trade-off between protecting purchasing power and taking risk.', 'Jadi matlamatnya bukan mengejar pulangan tinggi. Ia ialah memahami pertukaran antara melindungi kuasa beli dan mengambil risiko.')],
        bars: [{ t: 'Simpanan A', t2: 'PULANGAN 2.5%', v: 2.5, c: C.blue, lbl: '2.5%', k: 1 }, { t: 'Pelaburan B', t2: 'TIDAK TETAP · BOLEH NEGATIF', v: 6, c: C.amber, lbl: '? %', k: 3 }],
        side: { kicker: 'REAL RETURN', title: 'Pulangan selepas inflasi', k: 2, items: [{ t: '2.5% − 3% ≈ −0.5% setahun', c: C.bear, k: 2 }, { t: 'Saham: berpotensi melebihi inflasi — tidak dijamin', c: C.amber, k: 3 }, { t: 'Harga boleh jatuh · boleh rugi', c: C.bear, k: 4 }] }
      }),
      /* 7 · C — business owner */
      L.cards({
        label: 'PEMILIK PERNIAGAAN', kicker: 'C · BECOMING A BUSINESS OWNER', title: 'Memiliki sebahagian perniagaan merentas sektor', cols: 3, h: 205,
        cues: [
          q('When you buy shares, you become a part owner of a business. And listed companies cover many sectors you already know.', 'Apabila anda membeli saham, anda menjadi pemilik sebahagian perniagaan. Dan syarikat tersenarai merangkumi banyak sektor yang anda kenali.'),
          q('Technology: companies that design devices, software or semiconductors. Apple Inc. in the United States is one well-known example.', 'Teknologi: syarikat yang mereka peranti, perisian atau semikonduktor. Apple Inc. di Amerika Syarikat ialah satu contoh terkenal.'),
          q('Banking: on Bursa Malaysia, Malayan Banking Berhad and CIMB Group Holdings Berhad are examples of listed banking groups.', 'Perbankan: di Bursa Malaysia, Malayan Banking Berhad dan CIMB Group Holdings Berhad ialah contoh kumpulan perbankan tersenarai.'),
          q('Consumer products: Nestlé Malaysia Berhad, which makes food and beverage products, is listed on Bursa Malaysia, and so is MR D.I.Y. Group.', 'Produk pengguna: Nestlé (Malaysia) Berhad, pengeluar makanan dan minuman, tersenarai di Bursa Malaysia, begitu juga MR D.I.Y. Group.'),
          q('Telecommunications: Maxis Berhad and Telekom Malaysia Berhad are listed telecommunication companies.', 'Telekomunikasi: Maxis Berhad dan Telekom Malaysia Berhad ialah syarikat telekomunikasi tersenarai.'),
          q('Plantations: Malaysia has many listed plantation companies, such as SD Guthrie Berhad, which grow oil palm and produce palm oil.', 'Perladangan: Malaysia mempunyai banyak syarikat perladangan tersenarai, seperti SD Guthrie Berhad, yang mengusahakan kelapa sawit dan menghasilkan minyak sawit.'),
          q('These names are examples to help you recognise sectors. They are not recommendations to buy or sell.', 'Nama-nama ini contoh untuk membantu anda mengenali sektor. Ia bukan cadangan untuk membeli atau menjual.')],
        cards: [
          { n: 'TEKNOLOGI', t: 'Apple Inc.', b: 'NASDAQ · peranti & perisian', c: C.elec, k: 1 },
          { n: 'PERBANKAN', t: 'Maybank · CIMB Group', b: 'Bursa Malaysia · 1155 · 1023', c: C.amber, k: 2 },
          { n: 'PRODUK PENGGUNA', t: 'Nestlé (Malaysia) · MR D.I.Y.', b: 'Bursa Malaysia · makanan, minuman, barangan rumah', c: C.amber, k: 3 },
          { n: 'TELEKOMUNIKASI', t: 'Maxis · Telekom Malaysia', b: 'Bursa Malaysia · 6012 · 4863', c: C.amber, k: 4 },
          { n: 'PERLADANGAN', t: 'SD Guthrie Berhad', b: 'Bursa Malaysia · kelapa sawit', c: C.green, k: 5 },
          { n: 'NOTA', t: 'Contoh sahaja', b: 'Bukan cadangan membeli atau menjual.', c: C.bear, k: 6 }]
      }),
      /* 8 · no need to manage */
      L.flow({
        label: 'TADBIR URUS', kicker: 'C · YOU OWN, OTHERS MANAGE', title: 'Pemegang saham tidak perlu mengurus operasi harian', per: 4, bh: 130, y0: 230,
        cues: [
          q('Owning shares does not mean you have to run the company. So who does?', 'Memiliki saham tidak bermakna anda perlu menjalankan syarikat. Jadi siapa yang menguruskannya?'),
          q('Shareholders vote at general meetings, including the annual general meeting, on matters such as electing directors.', 'Pemegang saham mengundi di mesyuarat agung, termasuk mesyuarat agung tahunan, atas perkara seperti pelantikan pengarah.'),
          q('The board of directors oversees the company and sets its overall direction on behalf of shareholders.', 'Lembaga pengarah menyelia syarikat dan menetapkan hala tuju keseluruhannya bagi pihak pemegang saham.'),
          q('The board appoints the management team, led by the chief executive, who runs the business day to day.', 'Lembaga pengarah melantik pasukan pengurusan, diketuai oleh ketua pegawai eksekutif, yang menjalankan perniagaan setiap hari.'),
          q('So as a shareholder, you own a share of the business, while professional managers handle daily operations. Your role is to understand what you own and monitor it.', 'Jadi sebagai pemegang saham, anda memiliki sebahagian perniagaan, manakala pengurus profesional mengendalikan operasi harian. Peranan anda ialah memahami dan memantau apa yang anda miliki.')],
        steps: [
          { t: 'Pemegang saham', s: 'MENGUNDI DI AGM', c: C.amber, k: 1 },
          { t: 'Lembaga pengarah', s: 'PENYELIAAN & HALA TUJU', c: C.elec, k: 2 },
          { t: 'Pengurusan (CEO)', s: 'OPERASI HARIAN', c: C.green, k: 3 },
          { t: 'Perniagaan', s: 'PRODUK · PEKERJA · PELANGGAN', c: C.text, k: 3, d: 2 }],
        note: { t: 'Peranan pemegang saham: memahami syarikat, membaca laporan, mengundi & memantau.', k: 4 }
      }),
      /* 9 · D — revenue, expenses, profit */
      L.calc({
        label: 'REVENUE & PROFIT', kicker: 'D · FINANCIAL LITERACY · INCOME STATEMENT', title: 'Revenue − Expenses = Profit', ptitle: 'SYARIKAT HIPOTETIKAL · SETAHUN · ILUSTRASI', h: 440,
        side: { kicker: 'ISTILAH', title: 'Tiga istilah asas', k: 1, items: [{ t: '<b>Revenue</b> — hasil jualan sebelum ditolak kos', c: C.elec, k: 1 }, { t: '<b>Expenses</b> — kos menjalankan perniagaan', c: C.bear, k: 2 }, { t: '<b>Profit</b> — baki selepas semua kos', c: C.green, k: 3 }] },
        cues: [
          q('To understand a business, you need a few basic financial terms. Let us start with the income statement.', 'Untuk memahami perniagaan, anda perlukan beberapa istilah kewangan asas. Kita mulakan dengan penyata pendapatan.'),
          q('Revenue is the money a company earns from selling its products or services, before any costs are deducted. It is sometimes called the top line.', 'Revenue, atau hasil, ialah wang yang diperoleh syarikat daripada jualan produk atau perkhidmatan, sebelum ditolak sebarang kos.'),
          q('Expenses are the costs of running the business: raw materials, salaries, rent, utilities, interest and taxes.', 'Expenses, atau perbelanjaan, ialah kos menjalankan perniagaan: bahan mentah, gaji, sewa, utiliti, faedah dan cukai.'),
          q('Profit is what remains after all expenses are deducted from revenue. If expenses are larger than revenue, the company makes a loss.', 'Profit, atau keuntungan, ialah baki selepas semua perbelanjaan ditolak daripada hasil. Jika perbelanjaan melebihi hasil, syarikat mengalami kerugian.'),
          q('For example, a company with fifty million ringgit in revenue and forty-two million in total expenses earns a profit of eight million ringgit.', 'Contohnya, syarikat dengan hasil lima puluh juta ringgit dan jumlah perbelanjaan empat puluh dua juta memperoleh keuntungan lapan juta ringgit.'),
          q('Remember: high revenue does not always mean high profit. A company can sell a lot and still lose money if its costs are too high.', 'Ingat: hasil yang tinggi tidak semestinya keuntungan yang tinggi. Syarikat boleh menjual banyak tetapi masih rugi jika kosnya terlalu tinggi.')],
        lines: [
          { t: 'Revenue (hasil)          RM50.0 juta', k: 4 },
          { t: '− Expenses (perbelanjaan) RM42.0 juta', k: 4, d: 1.5 },
          { t: '= Profit (keuntungan)     <span class="em">RM 8.0 juta</span>', k: 4, d: 3 },
          { t: 'Revenue tinggi ≠ profit tinggi', k: 5 }]
      }),
      /* 10 · balance sheet */
      E.bars({
        label: 'ASET & LIABILITI', kicker: 'D · FINANCIAL LITERACY · BALANCE SHEET', title: 'Assets = Liabilities + Equity', ptitle: 'SYARIKAT HIPOTETIKAL · RM JUTA · ILUSTRASI', max: 115, bw: 240, h: 560, vfs: 22,
        cues: [
          q('Next, the balance sheet, which shows what a company owns and what it owes at a point in time.', 'Seterusnya, penyata kedudukan kewangan, atau balance sheet, yang menunjukkan apa yang dimiliki dan apa yang dihutang syarikat pada satu-satu masa.'),
          q('Assets are everything the company owns or controls that has value: cash, buildings, machinery, inventory, and money owed by customers.', 'Assets, atau aset, ialah semua yang dimiliki atau dikawal syarikat yang bernilai: tunai, bangunan, mesin, inventori, dan wang yang dihutang oleh pelanggan.'),
          q('Liabilities are what the company owes to others: amounts due to suppliers, and debt, meaning borrowings such as bank loans or bonds that must be repaid.', 'Liabilities, atau liabiliti, ialah apa yang dihutang syarikat: jumlah kepada pembekal, dan debt, iaitu pinjaman seperti pinjaman bank atau bon yang mesti dibayar balik.'),
          q('What is left after subtracting liabilities from assets belongs to the shareholders. This is shareholders\' equity.', 'Baki selepas liabiliti ditolak daripada aset adalah milik pemegang saham. Inilah shareholders\' equity, iaitu ekuiti pemegang saham.'),
          q('In this example, assets of one hundred million, minus liabilities of sixty million, leaves forty million ringgit of shareholders\' equity.', 'Dalam contoh ini, aset seratus juta, ditolak liabiliti enam puluh juta, meninggalkan empat puluh juta ringgit ekuiti pemegang saham.'),
          q('A company with too much debt can be risky. If business slows, it still has to pay interest and repay its loans.', 'Syarikat dengan hutang yang terlalu tinggi boleh berisiko. Jika perniagaan perlahan, ia masih perlu membayar faedah dan melunaskan pinjaman.')],
        bars: [
          { t: 'Assets', t2: 'APA YANG DIMILIKI', v: 100, c: C.elec, lbl: 'RM100', k: 1 },
          { t: 'Liabilities + Equity', t2: 'SIAPA YANG MEMBIAYAI', v: 100, stack: [{ v: 40, c: C.bear }, { v: 20, c: '#b45309' }, { v: 40, c: C.green }], lbl: 'RM100', k: 2 }],
        side: { kicker: 'PECAHAN', title: 'Sisi kanan', k: 2, items: [{ t: 'Debt (pinjaman) · RM40 juta', c: C.bear, k: 2 }, { t: 'Liabiliti lain · RM20 juta', c: '#b45309', k: 2, d: 2 }, { t: 'Shareholders\' equity · RM40 juta', c: C.green, k: 3 }, { t: '100 − 60 = 40', c: C.amber, k: 4 }, { t: 'Hutang tinggi = risiko lebih tinggi', c: C.bear, k: 5 }] }
      }),
      /* 11 · why it matters */
      L.bullets({
        label: 'KENAPA PENTING', kicker: 'D · BEFORE YOU INVEST', title: 'Fahami keadaan kewangan syarikat dahulu', check: true,
        cues: [
          q('Why does all of this matter? Because when you buy a share, you are buying part of a business, including its strengths and its problems.', 'Mengapa semua ini penting? Kerana apabila anda membeli saham, anda membeli sebahagian perniagaan, termasuk kekuatan dan masalahnya.'),
          q('Before investing, you should at least ask: is revenue growing, and is the company actually profitable?', 'Sebelum melabur, sekurang-kurangnya tanya: adakah hasil meningkat, dan adakah syarikat benar-benar menguntungkan?'),
          q('How much debt does it carry compared with its equity, and can it comfortably meet its obligations?', 'Berapa banyak hutangnya berbanding ekuiti, dan mampukah ia menunaikan tanggungjawabnya dengan selesa?'),
          q('Listed companies publish quarterly reports and annual reports, and these are available through Bursa Malaysia\'s website and the companies\' own investor relations pages.', 'Syarikat tersenarai menerbitkan laporan suku tahunan dan laporan tahunan, yang boleh didapati melalui laman Bursa Malaysia dan laman perhubungan pelabur syarikat.'),
          q('You do not need to be an accountant. But you should never invest in a business you do not understand at all.', 'Anda tidak perlu menjadi akauntan. Tetapi jangan sekali-kali melabur dalam perniagaan yang langsung tidak anda fahami.')],
        items: [
          { t: 'Adakah revenue meningkat?', k: 1 },
          { t: 'Adakah syarikat menguntungkan (profit)?', k: 1, d: 1.5 },
          { t: 'Berapa tinggi debt berbanding equity?', k: 2 },
          { t: 'Mampukah ia membayar tanggungjawab kewangannya?', k: 2, d: 2 },
          { t: 'Baca laporan suku tahunan & laporan tahunan', k: 3 }],
        side: { kicker: 'SUMBER RASMI', title: 'Di mana mencari maklumat', k: 3, items: [{ t: 'Pengumuman syarikat — laman Bursa Malaysia', c: C.elec, k: 3 }, { t: 'Laporan tahunan & suku tahunan', c: C.elec, k: 3, d: 1.5 }, { t: 'Laman investor relations syarikat', c: C.elec, k: 3, d: 3 }] }
      }),
      /* 12 · E — diversification table */
      L.table({
        label: 'KELAS ASET', kicker: 'E · INVESTMENT DIVERSIFICATION', title: 'Pilihan pelaburan berbeza · risiko berbeza', fs: 21,
        cues: [
          q('Shares are only one type of investment. To understand diversification, we need to compare the main options.', 'Saham hanya satu jenis pelaburan. Untuk memahami kepelbagaian, kita perlu bandingkan pilihan utama.'),
          q('Cash and fixed deposits are the most stable. Returns are low but predictable, and eligible deposits are protected by PIDM up to its set limits. The main risk is losing to inflation.', 'Tunai dan simpanan tetap paling stabil. Pulangan rendah tetapi boleh dijangka, dan deposit layak dilindungi PIDM sehingga had yang ditetapkan. Risiko utama ialah kalah kepada inflasi.'),
          q('Stocks give ownership in companies. Returns come from dividends and price changes, and they can be higher over time, but prices can fall significantly.', 'Saham memberi pemilikan dalam syarikat. Pulangan datang daripada dividen dan perubahan harga, berpotensi lebih tinggi, tetapi harga boleh jatuh dengan ketara.'),
          q('Bonds and sukuk are debt-type instruments. The investor provides financing and receives periodic payments. Sukuk are structured to comply with Shariah. Risks include the issuer failing to pay.', 'Bon dan sukuk ialah instrumen jenis hutang. Pelabur menyediakan pembiayaan dan menerima bayaran berkala. Sukuk distrukturkan mematuhi Shariah. Risikonya termasuk penerbit gagal membayar.'),
          q('Unit trusts pool money from many investors, and a professional fund manager invests it in a portfolio of assets, for a fee.', 'Unit amanah mengumpul wang daripada ramai pelabur, dan pengurus dana profesional melaburkannya dalam portfolio aset, dengan bayaran.'),
          q('ETFs, or exchange-traded funds, are funds listed on the stock exchange. Many track an index, and they can be bought and sold like shares.', 'ETF, atau exchange-traded fund, ialah dana yang tersenarai di bursa saham. Banyak yang menjejak indeks, dan boleh dijual beli seperti saham.'),
          q('Each option has a different balance of potential return, risk and liquidity. None of them is best for everyone.', 'Setiap pilihan mempunyai keseimbangan berbeza antara potensi pulangan, risiko dan kecairan. Tiada satu pun yang terbaik untuk semua orang.')],
        cols: ['Kelas aset', 'Apa itu', 'Sumber pulangan', 'Risiko utama'], colw: ['17%', '33%', '25%', '25%'],
        rows: [
          ['Tunai & FD', 'Simpanan bank · deposit layak dilindungi PIDM (had ditetapkan)', 'Faedah / keuntungan tetap', 'Kalah kepada inflasi'],
          ['Saham', 'Pemilikan dalam syarikat', 'Dividen + perubahan harga', 'Harga boleh jatuh ketara'],
          ['Bon & Sukuk', 'Instrumen hutang · sukuk patuh Shariah', 'Bayaran berkala', 'Penerbit gagal bayar, kadar'],
          ['Unit amanah', 'Dana dikumpul · diurus pengurus dana', 'Ikut aset dalam dana', 'Ikut aset · yuran'],
          ['ETF', 'Dana tersenarai di bursa · selalunya jejak indeks', 'Ikut indeks / aset', 'Ikut pasaran · yuran']],
        rowK: [1, 2, 3, 4, 5],
        note: { t: 'Setiap kelas aset: pulangan, risiko & kecairan yang berbeza.', k: 6 }
      }),
      /* 13 · diversification calc */
      L.calc({
        label: 'KEPELBAGAIAN', kicker: 'E · WHY DIVERSIFY', title: 'Jangan letak semua telur dalam satu bakul', ptitle: 'PORTFOLIO RM10,000 · ILUSTRASI HIPOTETIKAL', h: 440,
        side: { kicker: 'DIVERSIFICATION', title: 'Mengurus, bukan menghapus risiko', k: 1, items: [{ t: 'Sebarkan wang merentas syarikat, sektor & kelas aset', c: C.elec, k: 1 }, { t: 'Kurangkan kesan satu kegagalan', c: C.green, k: 4 }, { t: 'Tidak melindungi daripada kejatuhan pasaran menyeluruh', c: C.bear, k: 5 }] },
        cues: [
          q('Diversification means spreading your money across different investments, so that one bad outcome does not damage your whole portfolio.', 'Diversification, atau kepelbagaian, bermaksud menyebarkan wang merentas pelaburan berbeza, supaya satu hasil buruk tidak merosakkan seluruh portfolio.'),
          q('Imagine you have ten thousand ringgit, and put all of it into one company. That company\'s share price falls by fifty percent.', 'Bayangkan anda mempunyai sepuluh ribu ringgit, dan meletakkan semuanya dalam satu syarikat. Harga saham syarikat itu jatuh lima puluh peratus.'),
          q('Your portfolio is now worth five thousand ringgit. A loss of fifty percent.', 'Portfolio anda kini bernilai lima ribu ringgit. Kerugian lima puluh peratus.'),
          q('Now imagine you spread the same ten thousand equally across five investments. The same company falls fifty percent, and the others are unchanged.', 'Sekarang bayangkan anda sebarkan sepuluh ribu itu sama rata kepada lima pelaburan. Syarikat yang sama jatuh lima puluh peratus, yang lain tidak berubah.'),
          q('You lose one thousand ringgit, which is ten percent of the portfolio. Painful, but far less damaging.', 'Anda rugi seribu ringgit, iaitu sepuluh peratus portfolio. Menyakitkan, tetapi kesannya jauh lebih kecil.'),
          q('Diversification helps manage risk, but it does not eliminate it. When the whole market falls, most investments may fall together.', 'Kepelbagaian membantu mengurus risiko, tetapi tidak menghapuskannya. Apabila seluruh pasaran jatuh, kebanyakan pelaburan mungkin jatuh bersama.')],
        lines: [
          { t: 'Tertumpu : RM10,000 dalam 1 saham', k: 1 },
          { t: '  Jatuh 50% → RM5,000 · rugi <span style="color:#ef5350">−50%</span>', k: 2 },
          { t: 'Pelbagai : 5 × RM2,000', k: 3 },
          { t: '  1 jatuh 50% → rugi RM1,000', k: 4 },
          { t: '  RM1,000 ÷ RM10,000 = <span class="em">−10%</span>', k: 4, d: 2 }]
      }),
      /* 14 · F — economy */
      L.flow({
        label: 'PASARAN SAHAM & EKONOMI', kicker: 'F · THE ROLE OF THE STOCK MARKET IN THE ECONOMY', title: 'Menghubungkan pelabur, perniagaan dan ekonomi', per: 3, bh: 120, y0: 200, rg: 110,
        cues: [
          q('Finally, let us zoom out and see the role the stock market plays in the economy.', 'Akhir sekali, mari kita lihat gambaran besar peranan pasaran saham dalam ekonomi.'),
          q('On one side are businesses that need capital to grow. On the other are investors with savings, looking for opportunities.', 'Di satu pihak, perniagaan yang memerlukan modal untuk berkembang. Di pihak lain, pelabur dengan simpanan yang mencari peluang.'),
          q('The stock market connects them. Investors provide capital, and businesses use it to build factories, develop products and hire people.', 'Pasaran saham menghubungkan mereka. Pelabur menyediakan modal, dan perniagaan menggunakannya untuk membina kilang, membangunkan produk dan mengambil pekerja.'),
          q('That activity contributes to economic growth: more jobs, more goods and services, and more tax revenue.', 'Aktiviti ini menyumbang kepada pertumbuhan ekonomi: lebih banyak pekerjaan, barangan dan perkhidmatan, serta hasil cukai.'),
          q('If the businesses succeed, investors may be rewarded through dividends and higher share values, which encourages more investment.', 'Jika perniagaan berjaya, pelabur mungkin diberi ganjaran melalui dividen dan nilai saham yang lebih tinggi, yang menggalakkan lebih banyak pelaburan.'),
          q('This process is called capital allocation: money tends to flow toward businesses that investors believe can use it productively.', 'Proses ini dipanggil capital allocation, iaitu peruntukan modal: wang cenderung mengalir kepada perniagaan yang dipercayai pelabur dapat menggunakannya secara produktif.')],
        steps: [
          { t: 'Pelabur', s: 'SIMPANAN · MENCARI PELUANG', c: C.amber, k: 1 },
          { t: 'Pasaran saham', s: 'PENGHUBUNG', c: C.elec, k: 2 },
          { t: 'Perniagaan', s: 'MODAL UNTUK BERKEMBANG', c: C.green, k: 1, d: 2 },
          { t: 'Operasi & pengembangan', s: 'KILANG · PRODUK · PEKERJA', c: C.green, k: 3 },
          { t: 'Pertumbuhan ekonomi', s: 'PEKERJAAN · CUKAI · PRODUK', c: C.text, k: 3, d: 2 },
          { t: 'Pulangan pelabur', s: 'DIVIDEN · NILAI SAHAM (TIDAK DIJAMIN)', c: C.amber, k: 4 }],
        note: { t: 'Capital allocation — modal mengalir kepada perniagaan yang dijangka menggunakannya secara produktif.', k: 5 }
      }),
      /* 15 · primary/secondary in economy */
      E.compare({
        label: 'PRIMER & SEKUNDER', kicker: 'F · TWO MARKETS, TWO ROLES', title: 'Peranan pasaran primer dan sekunder dalam ekonomi',
        cues: [
          q('In Video One, we saw the difference between primary and secondary markets. Here is why both matter to the economy.', 'Dalam Video Satu, kita lihat beza pasaran primer dan sekunder. Inilah sebab kedua-duanya penting kepada ekonomi.'),
          q('In a primary market transaction, such as an IPO of new shares, capital flows directly from investors to the company. This is where new funding is raised.', 'Dalam transaksi pasaran primer, seperti IPO saham baharu, modal mengalir terus daripada pelabur kepada syarikat. Di sinilah dana baharu dikumpul.'),
          q('In a secondary market transaction, shares change hands between investors. The company receives no new money.', 'Dalam transaksi pasaran sekunder, saham bertukar tangan antara pelabur. Syarikat tidak menerima wang baharu.'),
          q('But the secondary market still matters. It gives investors liquidity, the ability to sell when they need to, and it continuously reveals a market price.', 'Tetapi pasaran sekunder tetap penting. Ia memberi pelabur kecairan, iaitu keupayaan menjual apabila perlu, dan sentiasa mendedahkan harga pasaran.'),
          q('Because investors know they can sell later, they are more willing to invest in new issues. So a healthy secondary market supports the primary market.', 'Kerana pelabur tahu mereka boleh menjual kemudian, mereka lebih bersedia melabur dalam terbitan baharu. Jadi pasaran sekunder yang sihat menyokong pasaran primer.')],
        left: { kicker: 'PRIMARY MARKET', title: 'Mengumpul modal baharu', c: C.amber, k: 1, items: [{ t: 'Contoh: IPO saham baharu', k: 1 }, { t: 'Wang → terus kepada syarikat', k: 1, d: 2 }, { t: 'Membiayai pengembangan perniagaan', k: 1, d: 4 }] },
        right: { kicker: 'SECONDARY MARKET', title: 'Kecairan & penentuan harga', c: C.elec, k: 2, items: [{ t: 'Saham bertukar tangan antara pelabur', k: 2 }, { t: 'Syarikat tidak menerima wang baharu', k: 2, d: 2 }, { t: 'Liquidity · price discovery', k: 3 }, { t: 'Menyokong keyakinan pelabur dalam pasaran primer', k: 4 }] }
      }),
      /* 16 · summary */
      L.summary({
        title: 'Why You Should Understand Stock — perkara utama', size: 27, points: [
          { t: 'Pendapatan ≠ kekayaan · aset boleh menjana atau meningkat nilai', s: q('Income is not the same as wealth. Assets can generate income or grow in value.', 'Pendapatan tidak sama dengan kekayaan. Aset boleh menjana pendapatan atau meningkat nilai.') },
          { t: 'Inflasi mengurangkan kuasa beli · nilai pulangan selepas inflasi', s: q('Inflation reduces purchasing power, so judge returns after inflation.', 'Inflasi mengurangkan kuasa beli, jadi nilai pulangan selepas inflasi.') },
          { t: 'Saham = pemilikan perniagaan · pengurusan menjalankan operasi harian', s: q('Shares make you a part owner, while management runs daily operations.', 'Saham menjadikan anda pemilik sebahagian, manakala pengurusan menjalankan operasi harian.') },
          { t: 'Revenue − expenses = profit · assets − liabilities = equity', s: q('Revenue minus expenses equals profit. Assets minus liabilities equals equity.', 'Revenue tolak expenses bersamaan profit. Assets tolak liabilities bersamaan equity.') },
          { t: 'Kepelbagaian mengurus risiko — tidak menghapuskannya', s: q('Diversification helps manage risk, but does not eliminate it.', 'Kepelbagaian membantu mengurus risiko, tetapi tidak menghapuskannya.') },
          { t: 'Memahami saham ialah sebahagian daripada literasi kewangan', s: q('Understanding stocks is not only for professional traders. It is an important part of becoming financially literate.', 'Memahami saham bukan hanya untuk pedagang profesional. Ia sebahagian penting daripada literasi kewangan.') }]
      }),
      E.series({ cur: '02', cues: [q('In Video Three, we will look at how profits are actually made from stocks: capital gains, dividends, total return, and the risks involved.', 'Dalam Video Tiga, kita lihat bagaimana keuntungan sebenarnya diperoleh daripada saham: capital gain, dividen, jumlah pulangan, dan risikonya.')] }),
      E.outro({
        next: 'Seterusnya: Video 03 — How Profits Are Made',
        cues: [
          q('This content is prepared strictly for educational and informational purposes. It does not constitute investment advice, a recommendation to buy or sell any financial instrument, or a guarantee of investment returns.', 'Kandungan ini disediakan semata-mata untuk tujuan pendidikan dan maklumat. Ia bukan nasihat pelaburan, cadangan membeli atau menjual mana-mana instrumen kewangan, atau jaminan pulangan.'),
          q('Investors should conduct their own research and understand the risks involved before making investment decisions.', 'Pelabur hendaklah membuat kajian sendiri dan memahami risiko sebelum membuat keputusan pelaburan.'),
          q('Capital Market Institute. Understanding Markets. Building Knowledge.', 'Capital Market Institute. Understanding Markets. Building Knowledge.')]
      })
    ]
  });
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
