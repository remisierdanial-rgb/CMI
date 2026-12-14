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
        label: 'OPENING', kicker: 'HOOK', title: 'Same money · different value', ptitle: 'PURCHASING POWER OF RM100 · ASSUMED 3% INFLATION A YEAR · ILLUSTRATION', max: 110, bw: 200, h: 520,
        cues: [
          q('Imagine keeping one hundred ringgit in a drawer for ten years.', 'Bayangkan anda menyimpan seratus ringgit di dalam laci selama sepuluh tahun.'),
          q('When you take it out, it is still one hundred ringgit. But it may no longer buy what it used to buy.', 'Apabila dikeluarkan, ia masih seratus ringgit. Tetapi ia mungkin tidak lagi mampu membeli apa yang pernah dibelinya.'),
          q('Your money did not disappear. Its purchasing power did. Understanding why, and what people do about it, is where stock knowledge begins.', 'Wang anda tidak hilang. Kuasa belinya yang berkurang. Memahami sebabnya, dan apa yang orang lakukan, ialah permulaan ilmu saham.')],
        bars: [{ t: 'Today', v: 100, c: C.elec, lbl: 'RM100.00', k: 0, d: .5 }, { t: '10 years later', t2: 'EQUIVALENT PURCHASING POWER', v: 74.41, c: C.bear, lbl: '≈ RM74.41', k: 1, d: 1 }],
        note: { t: 'Hypothetical illustration: RM100 ÷ 1.03¹⁰ ≈ RM74.41. Actual inflation rates change from year to year.', k: 2, fs: 23 }
      }),
      /* 2 · TITLE */
      E.title({
        kicker: 'VIDEO 02 · MODULE 1 · INTRODUCTION TO THE STOCK MARKET & EQUITY', title: 'Why You Should Understand Stock', tfs: 60, sub: 'Wealth · Inflation · Ownership · Literacy · Diversification · Economy',
        cues: [
          q('Welcome back. This is Video Two of Module One: Why You Should Understand Stock.', 'Selamat kembali. Ini Video Dua, Modul Satu: Why You Should Understand Stock.'),
          q('In Video One, we learned what a share is. Now we will see why that knowledge matters for your own finances.', 'Dalam Video Satu, kita belajar apa itu saham. Sekarang kita lihat mengapa ilmu itu penting untuk kewangan anda sendiri.'),
          q('We will cover wealth creation, inflation, business ownership, basic financial terms, diversification, and the role of the stock market in the economy.', 'Kita akan bincang penciptaan kekayaan, inflasi, pemilikan perniagaan, istilah kewangan asas, kepelbagaian, dan peranan pasaran saham dalam ekonomi.')],
        obj: [{ t: 'Earning income vs building assets', k: 2 }, { t: 'Inflation & purchasing power', k: 2, d: 1 }, { t: 'Becoming a business owner through stocks', k: 2, d: 2 }, { t: 'Revenue · profit · assets · liabilities · debt', k: 2, d: 3 }, { t: 'Diversification & the role of the stock market', k: 2, d: 4 }]
      }),
      /* 3 · A — income vs assets */
      E.compare({
        label: 'INCOME VS ASSETS', kicker: 'A · UNDERSTANDING WEALTH CREATION', title: 'Earning income vs building assets',
        cues: [
          q('Let us start with a simple but powerful idea: earning income is not the same as building wealth.', 'Mari mulakan dengan idea yang mudah tetapi penting: memperoleh pendapatan tidak sama dengan membina kekayaan.'),
          q('Income is what you earn from work, such as a salary. It usually stops when you stop working.', 'Pendapatan ialah apa yang anda peroleh daripada kerja, seperti gaji. Ia biasanya berhenti apabila anda berhenti bekerja.'),
          q('Most people spend most of their income on living costs. What remains becomes savings.', 'Kebanyakan orang membelanjakan sebahagian besar pendapatan untuk kos sara hidup. Bakinya menjadi simpanan.'),
          q('An asset is something you own that has value, and that may generate income or grow in value over time.', 'Aset ialah sesuatu yang anda miliki yang bernilai, dan berpotensi menjana pendapatan atau meningkat nilainya dari masa ke masa.'),
          q('Examples include savings, property, sukuk, unit trusts, and shares, which represent ownership in businesses.', 'Contohnya simpanan, hartanah, sukuk, unit amanah, dan saham, yang mewakili pemilikan dalam perniagaan.'),
          q('Building wealth usually means turning part of your income into assets. Investing in shares is one possible way, not the only way, and never a guaranteed way.', 'Membina kekayaan biasanya bermaksud menukar sebahagian pendapatan kepada aset. Melabur dalam saham ialah satu cara, bukan satu-satunya, dan tidak pernah dijamin.')],
        left: { kicker: 'INCOME', title: 'Money from work', c: C.dim, k: 1, items: [{ t: 'Salary, wages, commission', k: 1 }, { t: 'Usually stops when you stop working', k: 1, d: 2 }, { t: 'Much of it goes to living costs', k: 2 }] },
        right: { kicker: 'ASSETS', title: 'Something you own', c: C.elec, k: 3, items: [{ t: 'Can generate income or grow in value', k: 3 }, { t: 'Savings · property · sukuk · unit trusts · stocks', k: 4 }, { t: 'Stocks = one way · not the only way · not guaranteed', k: 5 }] }
      }),
      /* 4 · business growth */
      L.flow({
        label: 'BUSINESS GROWTH', kicker: 'A · HOW SHAREHOLDERS MAY BENEFIT', title: 'How business growth can benefit shareholders', per: 3, bh: 120, y0: 200, rg: 110,
        cues: [
          q('How can a growing business benefit its shareholders? Follow the chain.', 'Bagaimana perniagaan yang berkembang boleh memberi manfaat kepada pemegang saham? Ikuti rantaian ini.'),
          q('A company sells products and services, and if it is well run, it earns a profit.', 'Syarikat menjual produk dan perkhidmatan, dan jika diurus dengan baik, ia memperoleh keuntungan.'),
          q('Part of the profit may be reinvested to grow the business, for example by opening new stores or building new capacity.', 'Sebahagian keuntungan mungkin dilabur semula untuk mengembangkan perniagaan, contohnya membuka kedai baharu atau menambah kapasiti.'),
          q('Part of it may be paid to shareholders as dividends, if the board decides to declare them.', 'Sebahagian lagi mungkin dibayar kepada pemegang saham sebagai dividen, jika lembaga pengarah memutuskan untuk mengisytiharkannya.'),
          q('Over time, a bigger and more profitable business may be valued more highly by the market, which may lift the share price.', 'Dari masa ke masa, perniagaan yang lebih besar dan menguntungkan mungkin dinilai lebih tinggi oleh pasaran, yang boleh menaikkan harga saham.'),
          q('Notice the word "may" in every step. Businesses can also shrink, make losses, cut dividends, and see their share prices fall. Returns are never guaranteed.', 'Perhatikan perkataan "mungkin" dalam setiap langkah. Perniagaan juga boleh mengecil, rugi, memotong dividen, dan harga saham boleh jatuh. Pulangan tidak pernah dijamin.')],
        steps: [
          { t: 'Selling products & services', s: 'COMPANY OPERATES', c: C.elec, k: 1 },
          { t: 'Profit', s: 'IF WELL MANAGED', c: C.green, k: 1, d: 2 },
          { t: 'Reinvested', s: 'BUSINESS GROWS', c: C.elec, k: 2 },
          { t: 'Dividends', s: 'IF DECLARED', c: C.amber, k: 3 },
          { t: 'Share price', s: 'MAY BE VALUED HIGHER', c: C.amber, k: 4 },
          { t: 'Shareholders', s: 'POTENTIAL BENEFIT', c: C.amber, k: 4, d: 2 }],
        note: { t: '⚠ "May" — a business can also make losses, cut dividends, and share prices can fall.', k: 5 }
      }),
      /* 5 · B — inflation */
      L.calc({
        label: 'INFLATION', kicker: 'B · INFLATION AND PURCHASING POWER', title: 'What is inflation?', ptitle: 'ASSUMED 3% INFLATION A YEAR · HYPOTHETICAL ILLUSTRATION', h: 440,
        side: { kicker: 'TERMS', title: 'Inflation · Purchasing power', k: 1, items: [{ t: '<b>Inflation</b> — a general rise in the prices of goods & services over time', c: C.bear, k: 1 }, { t: '<b>Purchasing power</b> — how much your money can buy', c: C.elec, k: 2 }] },
        cues: [
          q('Now let us look more closely at inflation.', 'Sekarang mari kita lihat inflasi dengan lebih dekat.'),
          q('Inflation is the general rise in the prices of goods and services over time.', 'Inflation, atau inflasi, ialah kenaikan umum harga barang dan perkhidmatan dari masa ke masa.'),
          q('When prices rise, each ringgit buys a little less. We call this a fall in purchasing power, meaning how much your money can actually buy.', 'Apabila harga naik, setiap ringgit membeli sedikit kurang. Ini dipanggil penurunan purchasing power, iaitu kuasa beli wang anda.'),
          q('Think of a basket of groceries that costs one hundred ringgit today.', 'Bayangkan sebakul barang dapur yang berharga seratus ringgit hari ini.'),
          q('If prices rise by three percent a year, the same basket would cost about one hundred and three ringgit next year, and about one hundred and thirty-four ringgit after ten years.', 'Jika harga naik tiga peratus setahun, bakul yang sama berharga kira-kira seratus tiga ringgit tahun depan, dan kira-kira seratus tiga puluh empat ringgit selepas sepuluh tahun.'),
          q('Put another way, one hundred ringgit kept as cash for ten years would buy only about seventy-four ringgit worth of today\'s groceries.', 'Dengan kata lain, seratus ringgit yang disimpan sebagai tunai selama sepuluh tahun hanya mampu membeli kira-kira tujuh puluh empat ringgit nilai barang dapur hari ini.'),
          q('The three percent here is only an illustration. Actual inflation changes every year and differs between items.', 'Tiga peratus di sini hanyalah ilustrasi. Inflasi sebenar berubah setiap tahun dan berbeza antara barangan.')],
        lines: [
          { t: 'Basket today        = RM100.00', k: 3 },
          { t: 'Year 1   : 100 × 1.03     = RM103.00', k: 4 },
          { t: 'Year 10  : 100 × 1.03¹⁰   = <span class="em">RM134.39</span>', k: 4, d: 3 },
          { t: 'Purchasing power: 100 ÷ 1.03¹⁰ = <span class="em">RM74.41</span>', k: 5 },
          { t: '3% rate = illustrative assumption only', k: 6 }]
      }),
      /* 6 · real return */
      E.bars({
        label: 'REAL RETURN', kicker: 'B · PRESERVING PURCHASING POWER', title: 'Return vs inflation — the concept of real return', ptitle: 'ANNUAL RETURN · % · HYPOTHETICAL ILLUSTRATION', max: 8, bw: 170, h: 540,
        refs: [{ v: 3, t: 'ASSUMED INFLATION 3%', c: C.bear, k: 1 }],
        cues: [
          q('This is why investors think about returns compared with inflation, not just returns on their own.', 'Inilah sebabnya pelabur menilai pulangan berbanding inflasi, bukan pulangan semata-mata.'),
          q('If inflation is three percent, and your money earns two and a half percent, your purchasing power still shrinks by roughly half a percent a year.', 'Jika inflasi tiga peratus, dan wang anda memperoleh dua setengah peratus, kuasa beli anda masih menyusut kira-kira setengah peratus setahun.'),
          q('The return after accounting for inflation is called the real return.', 'Pulangan selepas mengambil kira inflasi dipanggil real return, iaitu pulangan benar.'),
          q('Some people invest in assets such as shares hoping to earn returns above inflation over the long term.', 'Sesetengah orang melabur dalam aset seperti saham dengan harapan memperoleh pulangan melebihi inflasi dalam jangka panjang.'),
          q('But this is a hope, not a promise. Share prices can fall, sometimes sharply, and an investment can underperform inflation or even lose money.', 'Tetapi ini harapan, bukan janji. Harga saham boleh jatuh, kadangkala dengan mendadak, dan pelaburan boleh berprestasi lebih rendah daripada inflasi atau rugi.'),
          q('So the goal is not to chase high returns. It is to understand the trade-off between protecting purchasing power and taking risk.', 'Jadi matlamatnya bukan mengejar pulangan tinggi. Ia ialah memahami pertukaran antara melindungi kuasa beli dan mengambil risiko.')],
        bars: [{ t: 'Savings A', t2: '2.5% RETURN', v: 2.5, c: C.blue, lbl: '2.5%', lblIn: true, k: 1 }, { t: 'Investment B', t2: 'NOT FIXED · CAN BE NEGATIVE', v: 6, c: C.amber, lbl: '? %', k: 3 }],
        side: { kicker: 'REAL RETURN', title: 'Return after inflation', k: 2, items: [{ t: '2.5% − 3% ≈ −0.5% a year', c: C.bear, k: 2 }, { t: 'Stocks: may beat inflation — not guaranteed', c: C.amber, k: 3 }, { t: 'Prices can fall · losses are possible', c: C.bear, k: 4 }] }
      }),
      /* 7 · C — business owner */
      L.cards({
        label: 'BUSINESS OWNER', kicker: 'C · BECOMING A BUSINESS OWNER', title: 'Owning part of businesses across sectors', cols: 3, h: 205,
        cues: [
          q('When you buy shares, you become a part owner of a business. And listed companies cover many sectors you already know.', 'Apabila anda membeli saham, anda menjadi pemilik sebahagian perniagaan. Dan syarikat tersenarai merangkumi banyak sektor yang anda kenali.'),
          q('Technology: companies that design devices, software or semiconductors. Apple Inc. in the United States is one well-known example.', 'Teknologi: syarikat yang mereka peranti, perisian atau semikonduktor. Apple Inc. di Amerika Syarikat ialah satu contoh terkenal.'),
          q('Banking: on Bursa Malaysia, Malayan Banking Berhad and CIMB Group Holdings Berhad are examples of listed banking groups.', 'Perbankan: di Bursa Malaysia, Malayan Banking Berhad dan CIMB Group Holdings Berhad ialah contoh kumpulan perbankan tersenarai.'),
          q('Consumer products: Nestlé Malaysia Berhad, which makes food and beverage products, is listed on Bursa Malaysia, and so is MR D.I.Y. Group.', 'Produk pengguna: Nestlé (Malaysia) Berhad, pengeluar makanan dan minuman, tersenarai di Bursa Malaysia, begitu juga MR D.I.Y. Group.'),
          q('Telecommunications: Maxis Berhad and Telekom Malaysia Berhad are listed telecommunication companies.', 'Telekomunikasi: Maxis Berhad dan Telekom Malaysia Berhad ialah syarikat telekomunikasi tersenarai.'),
          q('Plantations: Malaysia has many listed plantation companies, such as SD Guthrie Berhad, which grow oil palm and produce palm oil.', 'Perladangan: Malaysia mempunyai banyak syarikat perladangan tersenarai, seperti SD Guthrie Berhad, yang mengusahakan kelapa sawit dan menghasilkan minyak sawit.'),
          q('These names are examples to help you recognise sectors. They are not recommendations to buy or sell.', 'Nama-nama ini contoh untuk membantu anda mengenali sektor. Ia bukan cadangan untuk membeli atau menjual.')],
        cards: [
          { n: 'TECHNOLOGY', ic: 'phone', t: 'Apple Inc.', b: 'NASDAQ · devices & software', c: C.elec, k: 1 },
          { n: 'BANKING', ic: 'bank', t: 'Maybank · CIMB Group', b: 'Bursa Malaysia · 1155 · 1023', c: C.amber, k: 2 },
          { n: 'CONSUMER PRODUCTS', ic: 'cart', t: 'Nestlé (Malaysia) · MR D.I.Y.', b: 'Bursa Malaysia · food, beverages, household goods', c: C.amber, k: 3 },
          { n: 'TELECOMMUNICATIONS', ic: 'signal', t: 'Maxis · Telekom Malaysia', b: 'Bursa Malaysia · 6012 · 4863', c: C.amber, k: 4 },
          { n: 'PLANTATION', ic: 'leaf', t: 'SD Guthrie Berhad', b: 'Bursa Malaysia · palm oil', c: C.green, k: 5 },
          { n: 'NOTE', ic: 'ban', t: 'Examples only', b: 'Not a recommendation to buy or sell.', c: C.bear, k: 6 }]
      }),
      /* 8 · no need to manage */
      L.flow({
        label: 'GOVERNANCE', kicker: 'C · YOU OWN, OTHERS MANAGE', title: 'Shareholders do not need to run daily operations', per: 4, bh: 130, y0: 230,
        cues: [
          q('Owning shares does not mean you have to run the company. So who does?', 'Memiliki saham tidak bermakna anda perlu menjalankan syarikat. Jadi siapa yang menguruskannya?'),
          q('Shareholders vote at general meetings, including the annual general meeting, on matters such as electing directors.', 'Pemegang saham mengundi di mesyuarat agung, termasuk mesyuarat agung tahunan, atas perkara seperti pelantikan pengarah.'),
          q('The board of directors oversees the company and sets its overall direction on behalf of shareholders.', 'Lembaga pengarah menyelia syarikat dan menetapkan hala tuju keseluruhannya bagi pihak pemegang saham.'),
          q('The board appoints the management team, led by the chief executive, who runs the business day to day.', 'Lembaga pengarah melantik pasukan pengurusan, diketuai oleh ketua pegawai eksekutif, yang menjalankan perniagaan setiap hari.'),
          q('So as a shareholder, you own a share of the business, while professional managers handle daily operations. Your role is to understand what you own and monitor it.', 'Jadi sebagai pemegang saham, anda memiliki sebahagian perniagaan, manakala pengurus profesional mengendalikan operasi harian. Peranan anda ialah memahami dan memantau apa yang anda miliki.')],
        steps: [
          { t: 'Shareholders', s: 'VOTE AT THE AGM', c: C.amber, k: 1 },
          { t: 'Board of directors', s: 'OVERSIGHT & DIRECTION', c: C.elec, k: 2 },
          { t: 'Management (CEO)', s: 'DAILY OPERATIONS', c: C.green, k: 3 },
          { t: 'The business', s: 'PRODUCTS · EMPLOYEES · CUSTOMERS', c: C.text, k: 3, d: 2 }],
        note: { t: 'The shareholder\'s role: understand the company, read reports, vote & monitor.', k: 4 }
      }),
      /* 9 · D — revenue, expenses, profit */
      L.calc({
        label: 'REVENUE & PROFIT', kicker: 'D · FINANCIAL LITERACY · INCOME STATEMENT', title: 'Revenue − Expenses = Profit', ptitle: 'HYPOTHETICAL COMPANY · ONE YEAR · ILLUSTRATION', h: 440,
        side: { kicker: 'TERMS', title: 'Three basic terms', k: 1, items: [{ t: '<b>Revenue</b> — sales before costs are deducted', c: C.elec, k: 1 }, { t: '<b>Expenses</b> — the costs of running the business', c: C.bear, k: 2 }, { t: '<b>Profit</b> — what is left after all costs', c: C.green, k: 3 }] },
        cues: [
          q('To understand a business, you need a few basic financial terms. Let us start with the income statement.', 'Untuk memahami perniagaan, anda perlukan beberapa istilah kewangan asas. Kita mulakan dengan penyata pendapatan.'),
          q('Revenue is the money a company earns from selling its products or services, before any costs are deducted. It is sometimes called the top line.', 'Revenue, atau hasil, ialah wang yang diperoleh syarikat daripada jualan produk atau perkhidmatan, sebelum ditolak sebarang kos.'),
          q('Expenses are the costs of running the business: raw materials, salaries, rent, utilities, interest and taxes.', 'Expenses, atau perbelanjaan, ialah kos menjalankan perniagaan: bahan mentah, gaji, sewa, utiliti, faedah dan cukai.'),
          q('Profit is what remains after all expenses are deducted from revenue. If expenses are larger than revenue, the company makes a loss.', 'Profit, atau keuntungan, ialah baki selepas semua perbelanjaan ditolak daripada hasil. Jika perbelanjaan melebihi hasil, syarikat mengalami kerugian.'),
          q('For example, a company with fifty million ringgit in revenue and forty-two million in total expenses earns a profit of eight million ringgit.', 'Contohnya, syarikat dengan hasil lima puluh juta ringgit dan jumlah perbelanjaan empat puluh dua juta memperoleh keuntungan lapan juta ringgit.'),
          q('Remember: high revenue does not always mean high profit. A company can sell a lot and still lose money if its costs are too high.', 'Ingat: hasil yang tinggi tidak semestinya keuntungan yang tinggi. Syarikat boleh menjual banyak tetapi masih rugi jika kosnya terlalu tinggi.')],
        lines: [
          { t: 'Revenue                  RM50.0 million', k: 4 },
          { t: '− Expenses               RM42.0 million', k: 4, d: 1.5 },
          { t: '= Profit                 <span class="em">RM8.0 million</span>', k: 4, d: 3 },
          { t: 'High revenue ≠ high profit', k: 5 }]
      }),
      /* 10 · balance sheet */
      E.bars({
        label: 'ASSETS & LIABILITIES', kicker: 'D · FINANCIAL LITERACY · BALANCE SHEET', title: 'Assets = Liabilities + Equity', ptitle: 'HYPOTHETICAL COMPANY · RM MILLION · ILLUSTRATION', max: 115, bw: 240, h: 560, vfs: 22,
        cues: [
          q('Next, the balance sheet, which shows what a company owns and what it owes at a point in time.', 'Seterusnya, penyata kedudukan kewangan, atau balance sheet, yang menunjukkan apa yang dimiliki dan apa yang dihutang syarikat pada satu-satu masa.'),
          q('Assets are everything the company owns or controls that has value: cash, buildings, machinery, inventory, and money owed by customers.', 'Assets, atau aset, ialah semua yang dimiliki atau dikawal syarikat yang bernilai: tunai, bangunan, mesin, inventori, dan wang yang dihutang oleh pelanggan.'),
          q('Liabilities are what the company owes to others: amounts due to suppliers, and debt, meaning borrowings such as bank loans or bonds that must be repaid.', 'Liabilities, atau liabiliti, ialah apa yang dihutang syarikat: jumlah kepada pembekal, dan debt, iaitu pinjaman seperti pinjaman bank atau bon yang mesti dibayar balik.'),
          q('What is left after subtracting liabilities from assets belongs to the shareholders. This is shareholders\' equity.', 'Baki selepas liabiliti ditolak daripada aset adalah milik pemegang saham. Inilah shareholders\' equity, iaitu ekuiti pemegang saham.'),
          q('In this example, assets of one hundred million, minus liabilities of sixty million, leaves forty million ringgit of shareholders\' equity.', 'Dalam contoh ini, aset seratus juta, ditolak liabiliti enam puluh juta, meninggalkan empat puluh juta ringgit ekuiti pemegang saham.'),
          q('A company with too much debt can be risky. If business slows, it still has to pay interest and repay its loans.', 'Syarikat dengan hutang yang terlalu tinggi boleh berisiko. Jika perniagaan perlahan, ia masih perlu membayar faedah dan melunaskan pinjaman.')],
        bars: [
          { t: 'Assets', t2: 'WHAT IT OWNS', v: 100, c: C.elec, lbl: 'RM100', k: 1 },
          { t: 'Liabilities + Equity', t2: 'WHO FUNDS IT', v: 100, stack: [{ v: 40, c: C.bear }, { v: 20, c: '#b45309' }, { v: 40, c: C.green }], lbl: 'RM100', k: 2 }],
        side: { kicker: 'BREAKDOWN', title: 'Right-hand side', k: 2, items: [{ t: 'Debt (borrowings) · RM40 million', c: C.bear, k: 2 }, { t: 'Other liabilities · RM20 million', c: '#b45309', k: 2, d: 2 }, { t: 'Shareholders\' equity · RM40 million', c: C.green, k: 3 }, { t: '100 − 60 = 40', c: C.amber, k: 4 }, { t: 'High debt = higher risk', c: C.bear, k: 5 }] }
      }),
      /* 11 · why it matters */
      L.bullets({
        label: 'WHY IT MATTERS', kicker: 'D · BEFORE YOU INVEST', title: 'Understand the company\'s finances first', check: true,
        cues: [
          q('Why does all of this matter? Because when you buy a share, you are buying part of a business, including its strengths and its problems.', 'Mengapa semua ini penting? Kerana apabila anda membeli saham, anda membeli sebahagian perniagaan, termasuk kekuatan dan masalahnya.'),
          q('Before investing, you should at least ask: is revenue growing, and is the company actually profitable?', 'Sebelum melabur, sekurang-kurangnya tanya: adakah hasil meningkat, dan adakah syarikat benar-benar menguntungkan?'),
          q('How much debt does it carry compared with its equity, and can it comfortably meet its obligations?', 'Berapa banyak hutangnya berbanding ekuiti, dan mampukah ia menunaikan tanggungjawabnya dengan selesa?'),
          q('Listed companies publish quarterly reports and annual reports, and these are available through Bursa Malaysia\'s website and the companies\' own investor relations pages.', 'Syarikat tersenarai menerbitkan laporan suku tahunan dan laporan tahunan, yang boleh didapati melalui laman Bursa Malaysia dan laman perhubungan pelabur syarikat.'),
          q('You do not need to be an accountant. But you should never invest in a business you do not understand at all.', 'Anda tidak perlu menjadi akauntan. Tetapi jangan sekali-kali melabur dalam perniagaan yang langsung tidak anda fahami.')],
        items: [
          { t: 'Is revenue growing?', k: 1 },
          { t: 'Is the company profitable?', k: 1, d: 1.5 },
          { t: 'How high is debt compared with equity?', k: 2 },
          { t: 'Can it meet its financial obligations?', k: 2, d: 2 },
          { t: 'Read the quarterly & annual reports', k: 3 }],
        side: { kicker: 'OFFICIAL SOURCES', title: 'Where to find information', k: 3, items: [{ t: 'Company announcements — Bursa Malaysia website', c: C.elec, k: 3 }, { t: 'Annual & quarterly reports', c: C.elec, k: 3, d: 1.5 }, { t: 'Company investor relations websites', c: C.elec, k: 3, d: 3 }] }
      }),
      /* 12 · E — diversification table */
      L.table({
        label: 'ASSET CLASSES', kicker: 'E · INVESTMENT DIVERSIFICATION', title: 'Different investments · different risks', fs: 21,
        cues: [
          q('Shares are only one type of investment. To understand diversification, we need to compare the main options.', 'Saham hanya satu jenis pelaburan. Untuk memahami kepelbagaian, kita perlu bandingkan pilihan utama.'),
          q('Cash and fixed deposits are the most stable. Returns are low but predictable, and eligible deposits are protected by PIDM up to its set limits. The main risk is losing to inflation.', 'Tunai dan simpanan tetap paling stabil. Pulangan rendah tetapi boleh dijangka, dan deposit layak dilindungi PIDM sehingga had yang ditetapkan. Risiko utama ialah kalah kepada inflasi.'),
          q('Stocks give ownership in companies. Returns come from dividends and price changes, and they can be higher over time, but prices can fall significantly.', 'Saham memberi pemilikan dalam syarikat. Pulangan datang daripada dividen dan perubahan harga, berpotensi lebih tinggi, tetapi harga boleh jatuh dengan ketara.'),
          q('Bonds and sukuk are debt-type instruments. The investor provides financing and receives periodic payments. Sukuk are structured to comply with Shariah. Risks include the issuer failing to pay.', 'Bon dan sukuk ialah instrumen jenis hutang. Pelabur menyediakan pembiayaan dan menerima bayaran berkala. Sukuk distrukturkan mematuhi Shariah. Risikonya termasuk penerbit gagal membayar.'),
          q('Unit trusts pool money from many investors, and a professional fund manager invests it in a portfolio of assets, for a fee.', 'Unit amanah mengumpul wang daripada ramai pelabur, dan pengurus dana profesional melaburkannya dalam portfolio aset, dengan bayaran.'),
          q('ETFs, or exchange-traded funds, are funds listed on the stock exchange. Many track an index, and they can be bought and sold like shares.', 'ETF, atau exchange-traded fund, ialah dana yang tersenarai di bursa saham. Banyak yang menjejak indeks, dan boleh dijual beli seperti saham.'),
          q('Each option has a different balance of potential return, risk and liquidity. None of them is best for everyone.', 'Setiap pilihan mempunyai keseimbangan berbeza antara potensi pulangan, risiko dan kecairan. Tiada satu pun yang terbaik untuk semua orang.')],
        cols: ['Asset class', 'What it is', 'Source of return', 'Main risk'], colw: ['17%', '33%', '25%', '25%'],
        rows: [
          ['Cash & FD', 'Bank savings · eligible deposits protected by PIDM (up to a set limit)', 'Fixed interest / profit', 'Losing to inflation'],
          ['Stocks', 'Ownership in a company', 'Dividends + price changes', 'Prices can fall sharply'],
          ['Bonds & Sukuk', 'Debt instruments · sukuk are Shariah-compliant', 'Periodic payments', 'Issuer default, rates'],
          ['Unit trusts', 'Pooled funds · run by a fund manager', 'Depends on the fund\'s assets', 'Depends on assets · fees'],
          ['ETF', 'Exchange-listed funds · often track an index', 'Tracks an index / assets', 'Follows the market · fees']],
        rowK: [1, 2, 3, 4, 5],
        note: { t: 'Each asset class: different return, risk & liquidity.', k: 6 }
      }),
      /* 13 · diversification calc */
      L.calc({
        label: 'DIVERSIFICATION', kicker: 'E · WHY DIVERSIFY', title: 'Don\'t put all your eggs in one basket', ptitle: 'RM10,000 PORTFOLIO · HYPOTHETICAL ILLUSTRATION', h: 440,
        side: { kicker: 'DIVERSIFICATION', title: 'Managing risk, not removing it', k: 1, items: [{ t: 'Spread money across companies, sectors & asset classes', c: C.elec, k: 1 }, { t: 'Reduce the impact of any single failure', c: C.green, k: 4 }, { t: 'Does not protect against a market-wide fall', c: C.bear, k: 5 }] },
        cues: [
          q('Diversification means spreading your money across different investments, so that one bad outcome does not damage your whole portfolio.', 'Diversification, atau kepelbagaian, bermaksud menyebarkan wang merentas pelaburan berbeza, supaya satu hasil buruk tidak merosakkan seluruh portfolio.'),
          q('Imagine you have ten thousand ringgit, and put all of it into one company. That company\'s share price falls by fifty percent.', 'Bayangkan anda mempunyai sepuluh ribu ringgit, dan meletakkan semuanya dalam satu syarikat. Harga saham syarikat itu jatuh lima puluh peratus.'),
          q('Your portfolio is now worth five thousand ringgit. A loss of fifty percent.', 'Portfolio anda kini bernilai lima ribu ringgit. Kerugian lima puluh peratus.'),
          q('Now imagine you spread the same ten thousand equally across five investments. The same company falls fifty percent, and the others are unchanged.', 'Sekarang bayangkan anda sebarkan sepuluh ribu itu sama rata kepada lima pelaburan. Syarikat yang sama jatuh lima puluh peratus, yang lain tidak berubah.'),
          q('You lose one thousand ringgit, which is ten percent of the portfolio. Painful, but far less damaging.', 'Anda rugi seribu ringgit, iaitu sepuluh peratus portfolio. Menyakitkan, tetapi kesannya jauh lebih kecil.'),
          q('Diversification helps manage risk, but it does not eliminate it. When the whole market falls, most investments may fall together.', 'Kepelbagaian membantu mengurus risiko, tetapi tidak menghapuskannya. Apabila seluruh pasaran jatuh, kebanyakan pelaburan mungkin jatuh bersama.')],
        lines: [
          { t: 'Concentrated : RM10,000 in 1 stock', k: 1 },
          { t: '  Falls 50% → RM5,000 · loss <span style="color:#ef5350">−50%</span>', k: 2 },
          { t: 'Diversified  : 5 × RM2,000', k: 3 },
          { t: '  1 falls 50% → loss of RM1,000', k: 4 },
          { t: '  RM1,000 ÷ RM10,000 = <span class="em">−10%</span>', k: 4, d: 2 }]
      }),
      /* 14 · F — economy */
      L.flow({
        label: 'STOCK MARKET & THE ECONOMY', kicker: 'F · THE ROLE OF THE STOCK MARKET IN THE ECONOMY', title: 'Connecting investors, businesses and the economy', per: 3, bh: 120, y0: 200, rg: 110,
        cues: [
          q('Finally, let us zoom out and see the role the stock market plays in the economy.', 'Akhir sekali, mari kita lihat gambaran besar peranan pasaran saham dalam ekonomi.'),
          q('On one side are businesses that need capital to grow. On the other are investors with savings, looking for opportunities.', 'Di satu pihak, perniagaan yang memerlukan modal untuk berkembang. Di pihak lain, pelabur dengan simpanan yang mencari peluang.'),
          q('The stock market connects them. Investors provide capital, and businesses use it to build factories, develop products and hire people.', 'Pasaran saham menghubungkan mereka. Pelabur menyediakan modal, dan perniagaan menggunakannya untuk membina kilang, membangunkan produk dan mengambil pekerja.'),
          q('That activity contributes to economic growth: more jobs, more goods and services, and more tax revenue.', 'Aktiviti ini menyumbang kepada pertumbuhan ekonomi: lebih banyak pekerjaan, barangan dan perkhidmatan, serta hasil cukai.'),
          q('If the businesses succeed, investors may be rewarded through dividends and higher share values, which encourages more investment.', 'Jika perniagaan berjaya, pelabur mungkin diberi ganjaran melalui dividen dan nilai saham yang lebih tinggi, yang menggalakkan lebih banyak pelaburan.'),
          q('This process is called capital allocation: money tends to flow toward businesses that investors believe can use it productively.', 'Proses ini dipanggil capital allocation, iaitu peruntukan modal: wang cenderung mengalir kepada perniagaan yang dipercayai pelabur dapat menggunakannya secara produktif.')],
        steps: [
          { t: 'Investors', s: 'SAVINGS · SEEKING OPPORTUNITY', c: C.amber, k: 1 },
          { t: 'Stock market', s: 'THE CONNECTOR', c: C.elec, k: 2 },
          { t: 'Businesses', s: 'CAPITAL TO GROW', c: C.green, k: 1, d: 2 },
          { t: 'Operations & expansion', s: 'FACTORIES · PRODUCTS · JOBS', c: C.green, k: 3 },
          { t: 'Economic growth', s: 'JOBS · TAXES · PRODUCTS', c: C.text, k: 3, d: 2 },
          { t: 'Investor returns', s: 'DIVIDENDS · SHARE VALUE (NOT GUARANTEED)', c: C.amber, k: 4 }],
        note: { t: 'Capital allocation — capital flows to businesses expected to use it productively.', k: 5 }
      }),
      /* 15 · primary/secondary in economy */
      E.compare({
        label: 'PRIMARY & SECONDARY', kicker: 'F · TWO MARKETS, TWO ROLES', title: 'The role of the primary and secondary markets in the economy',
        cues: [
          q('In Video One, we saw the difference between primary and secondary markets. Here is why both matter to the economy.', 'Dalam Video Satu, kita lihat beza pasaran primer dan sekunder. Inilah sebab kedua-duanya penting kepada ekonomi.'),
          q('In a primary market transaction, such as an IPO of new shares, capital flows directly from investors to the company. This is where new funding is raised.', 'Dalam transaksi pasaran primer, seperti IPO saham baharu, modal mengalir terus daripada pelabur kepada syarikat. Di sinilah dana baharu dikumpul.'),
          q('In a secondary market transaction, shares change hands between investors. The company receives no new money.', 'Dalam transaksi pasaran sekunder, saham bertukar tangan antara pelabur. Syarikat tidak menerima wang baharu.'),
          q('But the secondary market still matters. It gives investors liquidity, the ability to sell when they need to, and it continuously reveals a market price.', 'Tetapi pasaran sekunder tetap penting. Ia memberi pelabur kecairan, iaitu keupayaan menjual apabila perlu, dan sentiasa mendedahkan harga pasaran.'),
          q('Because investors know they can sell later, they are more willing to invest in new issues. So a healthy secondary market supports the primary market.', 'Kerana pelabur tahu mereka boleh menjual kemudian, mereka lebih bersedia melabur dalam terbitan baharu. Jadi pasaran sekunder yang sihat menyokong pasaran primer.')],
        left: { kicker: 'PRIMARY MARKET', title: 'Raising new capital', c: C.amber, k: 1, items: [{ t: 'Example: an IPO of new shares', k: 1 }, { t: 'Money → goes directly to the company', k: 1, d: 2 }, { t: 'Funds business expansion', k: 1, d: 4 }] },
        right: { kicker: 'SECONDARY MARKET', title: 'Liquidity & price discovery', c: C.elec, k: 2, items: [{ t: 'Shares change hands between investors', k: 2 }, { t: 'The company receives no new money', k: 2, d: 2 }, { t: 'Liquidity · price discovery', k: 3 }, { t: 'Supports investor confidence in the primary market', k: 4 }] }
      }),
      /* 16 · summary */
      L.summary({
        title: 'Why You Should Understand Stock — key takeaways', size: 27, points: [
          { t: 'Income ≠ wealth · assets can generate income or grow in value', s: q('Income is not the same as wealth. Assets can generate income or grow in value.', 'Pendapatan tidak sama dengan kekayaan. Aset boleh menjana pendapatan atau meningkat nilai.') },
          { t: 'Inflation erodes purchasing power · judge returns after inflation', s: q('Inflation reduces purchasing power, so judge returns after inflation.', 'Inflasi mengurangkan kuasa beli, jadi nilai pulangan selepas inflasi.') },
          { t: 'Stocks = business ownership · management runs daily operations', s: q('Shares make you a part owner, while management runs daily operations.', 'Saham menjadikan anda pemilik sebahagian, manakala pengurusan menjalankan operasi harian.') },
          { t: 'Revenue − expenses = profit · assets − liabilities = equity', s: q('Revenue minus expenses equals profit. Assets minus liabilities equals equity.', 'Revenue tolak expenses bersamaan profit. Assets tolak liabilities bersamaan equity.') },
          { t: 'Diversification manages risk — it does not remove it', s: q('Diversification helps manage risk, but does not eliminate it.', 'Kepelbagaian membantu mengurus risiko, tetapi tidak menghapuskannya.') },
          { t: 'Understanding stocks is part of financial literacy', s: q('Understanding stocks is not only for professional traders. It is an important part of becoming financially literate.', 'Memahami saham bukan hanya untuk pedagang profesional. Ia sebahagian penting daripada literasi kewangan.') }]
      }),
      E.series({ cur: '02', cues: [q('In Video Three, we will look at how profits are actually made from stocks: capital gains, dividends, total return, and the risks involved.', 'Dalam Video Tiga, kita lihat bagaimana keuntungan sebenarnya diperoleh daripada saham: capital gain, dividen, jumlah pulangan, dan risikonya.')] }),
      E.outro({
        next: 'Next: Video 03 — How Profits Are Made',
        cues: [
          q('This content is prepared strictly for educational and informational purposes. It does not constitute investment advice, a recommendation to buy or sell any financial instrument, or a guarantee of investment returns.', 'Kandungan ini disediakan semata-mata untuk tujuan pendidikan dan maklumat. Ia bukan nasihat pelaburan, cadangan membeli atau menjual mana-mana instrumen kewangan, atau jaminan pulangan.'),
          q('Investors should conduct their own research and understand the risks involved before making investment decisions.', 'Pelabur hendaklah membuat kajian sendiri dan memahami risiko sebelum membuat keputusan pelaburan.'),
          q('Capital Market Institute. Understanding Markets. Building Knowledge.', 'Capital Market Institute. Understanding Markets. Building Knowledge.')]
      })
    ]
  });
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
