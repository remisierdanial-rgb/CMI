/* CMI Equity Series · Module 2 — VIDEO 09: TradingView for Company Research (Subtopic 6) */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('../_lib.js');
  const c = L.col;
  const TABS = ['Overview', 'Income statement', 'Balance sheet', 'Cash flow', 'Statistics'];
  /* illustrative data table inside a UI mock */
  function grid(S, body, rows, at, o = {}) {
    const html = `<table class="t" style="width:100%"><thead><tr>${o.cols.map((h, i) => `<th style="text-align:${i ? 'right' : 'left'}">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((v, i) => `<td style="text-align:${i ? 'right' : 'left'};font-family:${i ? 'JBM' : 'Inter'};font-size:22px;padding:11px 18px">${v}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    const d = S.el(html, { x: 24, y: o.y || 14, w: o.w || (parseFloat(body.style.width) - 48), parent: body }, { at: at.t0, dy: 0 });
    d.querySelectorAll('tbody tr').forEach((tr, i) => { S.show(tr, { at: at.rows[i] !== undefined ? at.rows[i] : at.rows[at.rows.length - 1] + .4 * i, dy: 0, dx: -8 }); if (o.hl && o.hl[i]) S.hl(tr, o.hl[i], null); });
    return d;
  }
  const EPISODE = L.EP({
    id: 'm2/v09', video: 'VIDEO 09', title: 'TradingView',
    scenes: [
      L.scene({
        label: 'HOOK', cues: [
          ['Laporan tahunan sebuah syarikat boleh mencecah lebih 200 muka surat.', "A company's annual report can run to more than 200 pages."],
          ['Bagi pelabur baharu, mencari angka utama di dalamnya boleh mengambil masa yang lama.', 'For a new investor, finding the key figures in it can take a long time.'],
          ['Platform percuma boleh memaparkan ringkasan revenue, untung, aliran tunai dan nisbah dalam beberapa klik. Tetapi kita perlu tahu cara membacanya — dan hadnya.', 'Free platforms can show a summary of revenue, profit, cash flow and ratios in a few clicks. But we need to know how to read it — and its limits.']],
        build(S, C, H) {
          S.el('<div class="ptitle">ANNUAL REPORT</div><div style="font:800 96px JBM;color:#9aa8be;margin-top:24px">200+</div><div style="font:500 24px Inter;color:#9aa8be">pages</div>', { x: 200, y: 120, w: 640, h: 400, cls: 'panel', style: 'padding:36px' }, { at: S.at(0, .2) });
          S.flow([{ id: 'a', x: 870, y: 260, w: 150, h: 90, t: '→', c: c.amber, at: S.at(2), fs: 40 }], []);
          S.el('<div class="ptitle">PLATFORM SUMMARY</div><div style="margin-top:24px">' + ['Revenue', 'Net profit', 'Cash flow', 'P/E · ROE · DY'].map(t => `<div style="font:600 30px Inter;color:#f1f5fb;margin-bottom:16px">✓ ${t}</div>`).join('') + '</div>', { x: 1060, y: 120, w: 660, h: 400, cls: 'panel', style: 'padding:36px' }, { at: S.at(2, .5) });
        }
      }),
      L.title({
        kicker: 'VIDEO 09 · MODULE 2 · COMPANY ANALYSIS', title: 'TradingView for<br>Company Research', sub: 'Finding Bursa stocks · Financial statements · Statistics · Stock Screener',
        cues: [
          ['Selamat datang ke Video 09: TradingView untuk Kajian Syarikat.', 'Welcome to Video 09: TradingView for Company Research.'],
          ['Kita akan belajar mencari syarikat Bursa Malaysia, dan membaca penyata pendapatan, kunci kira-kira dan aliran tunai di platform ini.', 'We will learn to find Bursa Malaysia companies, and read the income statement, balance sheet and cash flow on this platform.'],
          ['Kemudian, kita gunakan Stock Screener untuk membandingkan syarikat menggunakan penunjuk kewangan.', 'Then, we use the Stock Screener to compare companies using financial indicators.']],
        obj: [{ t: 'Finding companies listed on Bursa', k: 1 }, { t: 'Reading the three financial statements', k: 1, d: 3 }, { t: 'Revenue, profit, EPS, ROE & P/E', k: 2 }, { t: 'Stock Screener & comparison', k: 2, d: 2.5 }]
      }),
      L.bullets({
        label: 'INTRODUCTION', kicker: 'INTRODUCING TRADINGVIEW', title: 'A charting & market data platform',
        cues: [
          ['TradingView ialah platform carta dan data pasaran yang boleh diakses melalui pelayar web dan aplikasi mudah alih, di tradingview.com.', 'TradingView is a charting and market data platform, accessible through a web browser and mobile apps, at tradingview.com.'],
          ['Ia mempunyai pelan asas percuma, dan pelan berbayar dengan ciri tambahan. Sesetengah ciri dan data memerlukan langganan.', 'It has a free basic plan, and paid plans with additional features. Some features and data require a subscription.'],
          ['Saham Bursa Malaysia disenaraikan di bawah kod bursa MYX. Menurut halaman liputan data TradingView, data harga Bursa bagi pengguna percuma adalah tertangguh — semak halaman tersebut untuk butiran terkini.', "Bursa Malaysia stocks are listed under the exchange code MYX. According to TradingView's data coverage page, Bursa price data for free users is delayed — check that page for the latest details."],
          ['Data kewangan syarikat dibekalkan oleh penyedia data pihak ketiga. TradingView sendiri menyatakan bahawa ia mungkin berbeza daripada laporan korporat.', 'Company financial data is supplied by third-party data providers. TradingView itself states that it may differ from corporate reports.'],
          ['Semua paparan antara muka dalam video ini ialah ilustrasi ringkas. Rupa, nama menu dan ciri sebenar boleh berubah dari semasa ke semasa.', 'All interface displays in this video are simplified illustrations. The actual look, menu names and features can change from time to time.']],
        items: [{ t: 'Web & mobile app · tradingview.com', c: c.elec, k: 0, d: .5 }, { t: 'Free plan + paid plans (extra features)', c: c.amber, k: 1 }, { t: 'Bursa stocks: exchange code MYX · free price data is delayed', c: c.amber, k: 2 }, { t: 'Third-party financial data — may differ from reports', c: c.bear, k: 3 }, { t: 'Screens in this video = illustrations · the interface can change', c: c.dim, k: 4 }]
      }),
      L.scene({
        label: 'FIND THE COMPANY', cues: [
          ['Langkah pertama: cari syarikat. Gunakan kotak carian di bahagian atas.', 'Step one: find the company. Use the search box at the top.'],
          ['Taip nama syarikat atau nama ringkas sahamnya. Senarai keputusan akan dipaparkan.', "Type the company name or the stock's short name. A list of results will appear."],
          ['Pilih keputusan yang menunjukkan bursa MYX — iaitu Bursa Malaysia. Nama yang sama mungkin wujud di bursa lain.', 'Choose the result that shows the MYX exchange — that is, Bursa Malaysia. The same name may exist on other exchanges.'],
          ['Dalam ilustrasi ini, kita menggunakan ABC Berhad, syarikat rekaan yang sama dalam video-video sebelum ini.', 'In this illustration, we use ABC Berhad, the same fictional company from the previous videos.']],
        build(S, C, H) {
          H.head(S, 'STEP 1', 'Find the company on the MYX exchange', S.at(0, -.3));
          const b = H.ui(S, { x: 60, y: 160, w: 1800, h: 560, url: 'tradingview.com', at: S.at(0, -.1) });
          const sb = S.el('<span style="color:#5f6e86">🔍 </span><span class="q" style="color:#f1f5fb"></span><span style="color:#2f80ff">|</span>', { x: 40, y: 30, w: 900, h: 56, parent: b, style: 'background:#08101d;border:1px solid rgba(47,128,255,.5);border-radius:8px;padding:12px 18px;font:500 24px Inter' }, { at: S.at(0, .6), dy: 0 });
          const q = sb.querySelector('.q'), word = 'ABC BERHAD';
          S.anim(t => { const n = Math.max(0, Math.min(word.length, Math.floor((t - S.at(1)) / .12))); q.textContent = word.slice(0, n); });
          [['ABC', 'ABC BERHAD', 'MYX', c.bull, 1], ['ABC', 'ABC HOLDINGS INC', 'OTHER', c.dim, 0], ['ABCX', 'ABCX GROUP LTD', 'OTHER', c.dim, 0]].forEach(([s, n, ex, cc, on], i) => {
            const r = S.el(`<div style="display:flex;align-items:center;gap:24px;height:100%"><span style="font:700 22px JBM;color:#f1f5fb;width:110px">${s}</span><span style="flex:1;font:400 22px Inter;color:#c7d0de">${n}</span><span class="tag" style="color:${cc};border-color:${cc}">${ex}</span></div>`, { x: 40, y: 100 + i * 70, w: 900, h: 62, parent: b, style: 'padding:0 18px;border-bottom:1px solid rgba(148,170,210,.08)' }, { at: S.at(1, 1.5 + i * .25), dy: 0 });
            if (on) S.hl(r, S.at(2, .5), null, 'rgba(38,166,154,.7)');
          });
          S.el('<div class="small" style="font-size:20px">Make sure the exchange is <b style="color:#26a69a">MYX</b> (Bursa Malaysia).<br>The same name can exist on other exchanges.</div>', { x: 1000, y: 110, w: 740, parent: b }, { at: S.at(2) });
          H.plot(S, { x: 1040, y: 380, w: 790, h: 320, title: 'ABC · MYX · 1D CANDLES · ILLUSTRATIVE', pad: 30, at: S.at(2, 1.2), series: [{ candles: 46, vol: .03, seed: 17, pts: [[0, .3], [.2, .42], [.35, .36], [.6, .6], [.75, .52], [1, .78]], k: 2, d: 1.4, dur: 2.6 }] });
          H.tag(S, 'ABC BERHAD = FICTIONAL COMPANY', 100, 640, S.at(3), c.amber);
        }
      }),
      L.scene({
        label: 'INCOME STATEMENT', cues: [
          ['Langkah kedua: buka bahagian kewangan, atau Financials, bagi syarikat tersebut.', 'Step two: open the Financials section for the company.'],
          ['Anda akan melihat beberapa tab, seperti ringkasan, penyata pendapatan, kunci kira-kira, aliran tunai dan statistik. Biasanya anda boleh memilih paparan tahunan atau suku tahunan.', 'You will see several tabs, such as overview, income statement, balance sheet, cash flow and statistics. You can usually choose an annual or quarterly view.'],
          ['Dalam penyata pendapatan, cari baris jumlah revenue, untung kasar, pendapatan operasi dan pendapatan bersih — atau net income.', 'In the income statement, look for the rows for total revenue, gross profit, operating income and net income.'],
          ['EPS asas dan cair juga biasanya dipaparkan di sini.', 'Basic and diluted E P S are usually shown here as well.'],
          ['Perhatikan bahawa platform mungkin menggunakan nama baris dalam bahasa Inggeris yang berbeza sedikit daripada laporan syarikat.', "Notice that the platform may use English row names that differ slightly from the company's report."]],
        build(S, C, H) {
          H.head(S, 'STEP 2 · FINANCIALS', 'Reading the income statement', S.at(0, -.3));
          const b = H.ui(S, { x: 60, y: 160, w: 1800, h: 580, url: 'tradingview.com · ABC · Financials', tabs: TABS, on: [{ i: 0, k: 1 }, { i: 1, k: 2 }], at: S.at(0, -.1) });
          S.el('<span class="pill" style="color:#cfe0ff;border-color:#2f80ff;background:rgba(47,128,255,.16)">Annual</span> <span class="pill" style="color:#9aa8be;border-color:#33415a">Quarterly</span>', { x: 1500, y: 14, parent: b }, { at: S.at(1, 2), dy: 0 });
          grid(S, b, [['Total revenue', '450', '500'], ['Gross profit', '126', '150'], ['Operating income', '67', '80'], ['Net income', '48', '57'], ['EPS basic (sen)', '12.00', '14.25'], ['EPS diluted (sen)', '12.00', '14.25']], { t0: S.at(2, -.2), rows: [S.at(2, .2), S.at(2, 1), S.at(2, 1.8), S.at(2, 2.6), S.at(3), S.at(3, .6)] }, { cols: ['RM million · illustrative', 'Previous FY', 'Current FY'], w: 1100 });
          S.el('<div class="small" style="font-size:20px;line-height:1.5">Platform line names ≠ necessarily the same as the company’s report.<br><br><span style="color:#e8b44c">Check definitions & periods.</span></div>', { x: 1180, y: 80, w: 560, parent: b }, { at: S.at(4) });
        }
      }),
      L.scene({
        label: 'BALANCE SHEET & CASH', cues: [
          ['Tab kunci kira-kira menunjukkan jumlah aset, jumlah liabiliti dan ekuiti — serta biasanya jumlah hutang.', 'The balance sheet tab shows total assets, total liabilities and equity — and usually total debt.'],
          ['Perhatikan bagaimana platform mentakrifkan hutang. Ia mungkin termasuk liabiliti pajakan, jadi angkanya mungkin berbeza daripada pinjaman bank sahaja.', 'Notice how the platform defines debt. It may include lease liabilities, so the figure may differ from bank borrowings alone.'],
          ['Tab aliran tunai menunjukkan tunai daripada operasi, pelaburan dan pembiayaan, dan selalunya aliran tunai bebas.', 'The cash flow tab shows cash from operating, investing and financing activities, and often free cash flow.'],
          ['Gunakan apa yang kita pelajari: bandingkan tunai operasi dengan untung bersih, dan aliran tunai bebas dengan dividen.', 'Use what we learned: compare operating cash flow with net profit, and free cash flow with dividends.']],
        build(S, C, H) {
          H.head(S, 'STEP 3', 'Balance sheet & cash flow', S.at(0, -.3));
          const b1 = H.ui(S, { x: 60, y: 160, w: 880, h: 560, url: 'ABC · Balance sheet', tabs: ['Balance sheet'], on: [{ i: 0, k: 0 }], at: S.at(0, -.1), note: 'ILLUSTRATIVE' });
          grid(S, b1, [['Total assets', '703'], ['Total liabilities', '220'], ['Total equity', '483'], ['Total debt', '120']], { t0: S.at(0, .2), rows: [S.at(0, .6), S.at(0, 1.2), S.at(0, 1.8), S.at(1)] }, { cols: ['RM million', 'Current FY'], hl: [null, null, null, S.at(1, .5)] });
          const b2 = H.ui(S, { x: 980, y: 160, w: 880, h: 560, url: 'ABC · Cash flow', tabs: ['Cash flow'], on: [{ i: 0, k: 2 }], at: S.at(2, -.3), note: 'ILLUSTRATIVE' });
          grid(S, b2, [['Cash from operating', '70'], ['Cash from investing', '(30)'], ['Cash from financing', '(34)'], ['Free cash flow', '40']], { t0: S.at(2), rows: [S.at(2, .4), S.at(2, 1), S.at(2, 1.6), S.at(2, 2.4)] }, { cols: ['RM million', 'Current FY'], hl: [S.at(3), null, null, S.at(3, 2.5)] });
        }
      }),
      L.scene({
        label: 'STATISTICS & RATIOS', cues: [
          ['Tab statistik memaparkan nisbah seperti P/E, ROE, margin dan dividend yield.', 'The statistics tab displays ratios such as P E, ROE, margins and dividend yield.'],
          ['Ini menjimatkan masa. Tetapi ingat, platform mungkin menggunakan data 12 bulan lepas, ekuiti akhir dan bukan purata, atau definisi lain.', 'This saves time. But remember, the platform may use trailing 12-month data, closing rather than average equity, or other definitions.'],
          ['Contohnya, ROE ABC Berhad yang kita kira menggunakan ekuiti purata ialah 12.2 peratus. Platform yang menggunakan ekuiti akhir mungkin menunjukkan 11.8 peratus.', "For example, ABC Berhad's ROE that we calculated with average equity is 12.2 percent. A platform using closing equity might show 11.8 percent."],
          ['Untuk keputusan penting, sentiasa semak semula angka utama dengan laporan kewangan rasmi syarikat di laman Bursa Malaysia.', "For important decisions, always cross-check key figures against the company's official financial reports on the Bursa Malaysia website."]],
        build(S, C, H) {
          H.head(S, 'STEP 4', 'Statistics: P/E, ROE & dividend yield', S.at(0, -.3));
          const b = H.ui(S, { x: 60, y: 160, w: 1100, h: 580, url: 'tradingview.com · ABC · Statistics', tabs: TABS, on: [{ i: 4, k: 0 }], at: S.at(0, -.1) });
          grid(S, b, [['Price to earnings (TTM)', '14.0'], ['Return on equity', '11.8%'], ['Gross margin', '30.0%'], ['Net margin', '11.4%'], ['Dividend yield', '3.0%']], { t0: S.at(0, .2), rows: [S.at(0, .6), S.at(0, 1.1), S.at(0, 1.6), S.at(0, 2.1), S.at(0, 2.6)] }, { cols: ['Illustrative', 'Value'], hl: [null, S.at(2, .5)] });
          const p = H.panel(S, 1190, 160, 670, 580, 'CHECK DEFINITIONS', S.at(1, -.3));
          S.bullets([{ t: 'TTM = trailing 12 months', c: c.amber }, { t: 'Closing vs average equity', c: c.amber }, { t: 'Our calculation: ROE 12.2% (average) vs 11.8% (closing)', c: c.elec }, { t: 'Check against official reports on Bursa', c: c.bull }], 28, 74, 610, [S.at(1, 1), S.at(1, 3), S.at(2), S.at(3)], { size: 24, parent: p });
        }
      }),
      L.scene({
        label: 'STOCK SCREENER', cues: [
          ['Seterusnya, Stock Screener — alat untuk menapis banyak saham sekali gus berdasarkan kriteria.', 'Next, the Stock Screener — a tool to filter many stocks at once based on criteria.'],
          ['Mula-mula, pilih pasaran Malaysia. Kemudian tambah penapis, contohnya sektor, P/E, ROE, dividend yield dan permodalan pasaran.', 'First, choose the Malaysia market. Then add filters, for example sector, P E, ROE, dividend yield and market capitalisation.'],
          ['Dalam contoh ini: sektor yang sama, ROE melebihi 10 peratus, dan P/E di bawah 20 kali.', 'In this example: the same sector, ROE above 10 percent, and P E below 20 times.'],
          ['Penapis hanya menghasilkan senarai pendek. Ia bukan senarai saham untuk dibeli. Setiap syarikat masih perlu dikaji satu demi satu.', 'Filters only produce a shortlist. It is not a list of stocks to buy. Each company still needs to be studied one by one.'],
          ['Bilangan penapis dan ciri yang tersedia mungkin bergantung pada pelan langganan anda.', 'The number of filters and features available may depend on your subscription plan.']],
        build(S, C, H) {
          H.head(S, 'STEP 5', 'Stock Screener: from hundreds to a shortlist', S.at(0, -.3));
          const b = H.ui(S, { x: 60, y: 160, w: 1800, h: 580, url: 'tradingview.com · Stock Screener', at: S.at(0, -.1) });
          const F = [['Market: Malaysia', 1, 0], ['Sector: (same)', 2, 0], ['ROE > 10%', 2, 1], ['P/E < 20', 2, 2]];
          F.forEach(([t, k, d], i) => S.el(`<span class="pill" style="color:#cfe0ff;border-color:#2f80ff;background:rgba(47,128,255,.14);font-size:20px">${t}</span>`, { x: 40 + i * 260, y: 28, parent: b }, { at: S.at(k, d), dy: 0, scale: .2 }));
          grid(S, b, [['ABC', '14.0', '12.2%', '3.0%'], ['DEF', '9.5', '10.8%', '5.1%'], ['JKL', '18.2', '16.4%', '1.9%']], { t0: S.at(2, 3), rows: [S.at(2, 3.4), S.at(2, 3.8), S.at(2, 4.2)] }, { cols: ['Symbol · illustrative', 'P/E', 'ROE', 'DY'], y: 100 });
          H.tag(S, 'SHORTLIST ≠ BUY LIST', 1000 + 60, 160 + 470, S.at(3), c.amber, { fs: 19 });
          H.tag(S, 'FEATURES DEPEND ON SUBSCRIPTION PLAN', 1000 + 60, 160 + 520, S.at(4), '#9aa8be');
        }
      }),
      L.table({
        label: 'COMPARE COMPANIES', kicker: 'COMPARING THE SHORTLIST', title: 'Numbers raise questions — they don’t give answers', colw: ['16%', '14%', '14%', '14%', '42%'], fs: 22,
        cues: [
          ['Sekarang, bandingkan senarai pendek itu. Semua angka di sini ialah ilustrasi.', 'Now, compare the shortlist. All figures here are illustrations.'],
          ['DEF mempunyai P/E paling rendah dan yield paling tinggi. Soalannya: mengapa? Adakah untungnya sedang merosot, atau hutangnya tinggi?', 'DEF has the lowest P E and the highest yield. The question is: why? Are its profits declining, or is its debt high?'],
          ['JKL mempunyai ROE paling tinggi tetapi P/E juga paling tinggi. Adakah ROE itu dipacu pertumbuhan, atau oleh hutang?', 'JKL has the highest ROE but also the highest P E. Is that ROE driven by growth, or by debt?'],
          ['Setiap angka membuka soalan. Jawapannya ada dalam laporan kewangan dan pengumuman syarikat — yang kita akan terokai dalam video seterusnya.', "Each number raises a question. The answers are in the company's financial reports and announcements — which we will explore in the next video."]],
        cols: ['Company', 'P/E', 'ROE', 'DY', 'Next question'], colColor: [null, null, null, null, '#e8b44c'],
        rows: [['ABC', '14.0x', '12.2%', '3.0%', 'Can 18.8% growth continue?'], ['DEF', '9.5x', '10.8%', '5.1%', 'Why cheap? Falling profit? Debt?'], ['JKL', '18.2x', '16.4%', '1.9%', 'Is ROE driven by growth or debt?']],
        rowK: [[0, 1], [1, 0], [2, 0]], note: { t: 'The answers are in the company’s financial reports & official announcements.', k: 3, y: 470 }
      }),
      L.scene({
        label: 'WORKFLOW', cues: [
          ['Mari susun aliran kerja yang praktikal.', "Let's put together a practical workflow."],
          ['Gunakan screener untuk senarai pendek. Kaji penyata kewangan setiap syarikat. Kemudian sahkan angka utama dengan laporan rasmi di laman Bursa Malaysia.', "Use the screener for a shortlist. Study each company's financial statements. Then verify the key figures against the official reports on the Bursa Malaysia website."],
          ['Selepas kita melakukan kajian fundamental dan mengenal pasti syarikat yang ingin dipantau, kita boleh menggunakan platform equity seperti POEMS MY daripada Phillip Capital Sdn Bhd, untuk melengkapkan workflow pemantauan dan akses pasaran saham.', 'After doing our fundamental research and identifying the companies we want to monitor, we can use an equity platform such as POEMS MY from Phillip Capital Sdn Bhd, to complete the workflow of monitoring and accessing the stock market.'],
          ['Platform dagangan membantu pemantauan dan pelaksanaan — ia bukan pengganti kepada kajian anda sendiri. Semak ciri, yuran dan terma terkini di laman rasmi Phillip Capital.', "A trading platform helps with monitoring and execution — it is not a substitute for your own research. Check the latest features, fees and terms on Phillip Capital's official website."]],
        build(S, C, H) {
          H.head(S, 'EXAMPLE WORKFLOW', 'From shortlist to monitoring', S.at(0, -.3));
          const st = [['01', 'Shortlist', 'Stock Screener', c.elec, 1, 0], ['02', 'Study the statements', 'Profit · cash · debt · ratios', c.elec, 1, 1.6], ['03', 'Verify', 'Official reports · Bursa Malaysia', c.amber, 1, 3.2], ['04', 'Monitor & market access', 'e.g. POEMS MY · Phillip Capital', c.bull, 2, 0]];
          S.flow(st.map((s, i) => ({ id: 'n' + i, x: 60 + i * 460, y: 200, w: 410, h: 200, t: `<div style="font:700 20px JBM;color:${s[3]};margin-bottom:10px">${s[0]}</div>${s[1]}`, s: s[2], c: s[3], at: S.at(s[4], s[5]), fs: 27 })), st.slice(1).map((s, i) => ({ f: 'n' + i, to: 'n' + (i + 1), at: S.at(s[4], s[5] - .2) })));
          S.el('<div class="body" style="font-size:25px;color:#9aa8be">A trading platform supports <b style="color:#d6deea">monitoring & execution</b> — it is not a substitute for your own research.<br><span style="font-size:21px">Check the latest features, fees & terms on Phillip Capital’s official website (phillip.com.my).</span></div>', { x: 60, y: 460, w: 1800 }, { at: S.at(3) });
        }
      }),
      L.mistakes({
        title: 'Avoid these mistakes',
        cues: [
          ['Beberapa kesilapan biasa semasa menggunakan platform data.', 'Some common mistakes when using data platforms.'],
          ['Satu, menganggap data platform sentiasa tepat. Sahkan angka penting dengan laporan rasmi.', 'One, assuming platform data is always accurate. Verify important figures with official reports.'],
          ['Dua, mencampur angka TTM, tahunan dan suku tahunan dalam satu perbandingan.', 'Two, mixing T T M, annual and quarterly figures in one comparison.'],
          ['Tiga, membeli terus daripada hasil screener tanpa kajian lanjut.', 'Three, buying straight from screener results without further research.'],
          ['Empat, menganggap harga yang dipaparkan sentiasa masa nyata. Pada pelan percuma, data harga Bursa mungkin tertangguh.', 'Four, assuming displayed prices are always real-time. On a free plan, Bursa price data may be delayed.']],
        items: [{ t: 'Platform data is always accurate', f: 'Verify key figures with official reports.', k: 1 }, { t: 'Mixing TTM, annual & quarterly', f: 'Use the same period for every company.', k: 2 },
        { t: 'Buying straight from screener results', f: 'Screener = a shortlist to research.', k: 3 }, { t: 'Assuming prices are always real-time', f: 'Free data may be delayed — check.', k: 4 }]
      }),
      L.summary({
        title: 'TradingView — what to remember',
        cues: [
          ['Ringkasnya.', 'To summarise.'],
          ['Cari syarikat dan pastikan bursa ialah MYX. Bahagian Financials memaparkan penyata pendapatan, kunci kira-kira, aliran tunai dan statistik.', 'Find the company and make sure the exchange is MYX. The Financials section shows the income statement, balance sheet, cash flow and statistics.'],
          ['Stock Screener membantu menghasilkan senarai pendek. Semak definisi nisbah, dan sahkan angka utama dengan laporan rasmi.', 'The Stock Screener helps create a shortlist. Check ratio definitions, and verify key figures with official reports.'],
          ['Dalam video seterusnya, kita gunakan i3investor untuk keputusan suku tahunan, pengumuman, dividen dan urus niaga pengarah.', 'In the next video, we use i3investor for quarterly results, announcements, dividends and director dealings.']],
        points: [{ t: 'Pick the symbol on MYX', k: 1 }, { t: 'Financials: 3 statements + statistics', k: 1, d: 3 }, { t: 'Check definitions: TTM, equity, debt', k: 2, d: 1.5 }, { t: 'Screener = shortlist', k: 2 }, { t: 'Verify with official Bursa reports', k: 2, d: 3 }, { t: 'Free data may be delayed', k: 2, d: 4.5 }],
        big: { t: 'Platforms speed up research — <span style="color:#e8b44c">they don’t replace it</span>.', k: 3, y: 520 }
      }),
      L.refs({ items: [['TradingView Help Center — How to access financial data on TradingView', 'tradingview.com/support'], ['TradingView — Data coverage (MYX · delayed / real-time)', 'tradingview.com/data-coverage'], ['TradingView — Stock Screener', 'tradingview.com/screener'], L.REF.bursaAnn, L.REF.poems, L.REF.sc] }),
      L.disclaimer({ next: 'Next: Video 10 — i3investor for Malaysian Stocks', note: 'Interface screens are simplified illustrations. Companies & figures are illustrative examples. Refer to each platform’s official website for current features.' })
    ]
  });
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
