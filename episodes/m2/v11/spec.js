/* CMI Equity Series · Module 2 — VIDEO 11: Market Sentiment (Subtopic 7) */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('../_lib.js');
  const c = L.col;
  const EPISODE = L.EP({
    id: 'm2/v11', video: 'VIDEO 11', title: 'Market Sentiment',
    scenes: [
      L.scene({
        label: 'HOOK', cues: [
          ['ABC Berhad mengumumkan untung bersih naik 18.8 peratus.', 'ABC Berhad announces that net profit rose 18.8 percent.'],
          ['Keesokan harinya, harga sahamnya jatuh.', 'The next day, its share price falls.'],
          ['Bagaimana keputusan yang baik boleh menyebabkan harga jatuh? Jawapannya terletak pada sentimen dan jangkaan pasaran.', 'How can good results make the price fall? The answer lies in market sentiment and expectations.']],
        build(S, C, H) {
          S.el('<div class="ptitle">RESULTS · ILLUSTRATIVE</div><div style="font:800 96px JBM;color:#26a69a;margin-top:30px">+18.8%</div><div style="font:500 24px Inter;color:#9aa8be;margin-top:14px">Net profit, year on year</div>', { x: 200, y: 120, w: 720, h: 360, cls: 'panel', style: 'padding:36px;border-top:3px solid #26a69a' }, { at: S.at(0, .2) });
          S.el('<div class="ptitle">SHARE PRICE · NEXT DAY</div><div style="font:800 96px JBM;color:#ef5350;margin-top:30px">▼</div><div style="font:500 24px Inter;color:#9aa8be;margin-top:14px">Price falls</div>', { x: 1000, y: 120, w: 720, h: 360, cls: 'panel', style: 'padding:36px;border-top:3px solid #ef5350' }, { at: S.at(1) });
          H.plot(S, { x: 1390, y: 180, w: 300, h: 270, bare: 1, pad: 14, at: S.at(1, .3), series: [{ candles: 14, vol: .04, seed: 21, pts: [[0, .55], [.6, .8], [.72, .35], [1, .22]], k: 1, d: .3, dur: 1.4 }] });
          H.tag(S, 'GOOD NEWS ≠ PRICE MUST RISE', 740, 540, S.at(2), c.amber, { fs: 20 });
        }
      }),
      L.title({
        kicker: 'VIDEO 11 · MODULE 2 · COMPANY ANALYSIS', title: 'Market Sentiment', sub: 'Bullish · Bearish · Neutral · Expectations · Economic factors · Volume',
        cues: [
          ['Selamat datang ke Video 11: Sentimen Pasaran.', 'Welcome to Video 11: Market Sentiment.'],
          ['Kita akan memahami maksud sentimen bullish, bearish dan neutral, serta kesan berita dan pengumuman syarikat.', 'We will understand what bullish, bearish and neutral sentiment mean, and the effect of news and company announcements.'],
          ['Kita juga akan melihat keputusan berbanding jangkaan, faktor ekonomi seperti OPR dan inflasi, dan hubungan volume dengan harga.', 'We will also look at results versus expectations, economic factors such as the O P R and inflation, and the relationship between volume and price.']],
        obj: [{ t: 'Bullish · bearish · neutral', k: 1 }, { t: 'News & company announcements', k: 1, d: 3 }, { t: 'Results vs market expectations', k: 2 }, { t: 'OPR, inflation, economy & volume', k: 2, d: 3 }]
      }),
      L.cards({
        label: 'WHAT IS SENTIMENT', kicker: 'WHAT IS MARKET SENTIMENT', title: 'The overall mood of investors', h: 300,
        cues: [
          ['Sentimen pasaran ialah sikap atau perasaan keseluruhan pelabur terhadap sesuatu saham, sektor atau pasaran.', 'Market sentiment is the overall attitude or feeling of investors towards a stock, a sector or the market.'],
          ['Bullish bermaksud pelabur secara umumnya optimis dan menjangkakan harga naik.', 'Bullish means investors are generally optimistic and expect prices to rise.'],
          ['Bearish bermaksud pelabur secara umumnya pesimis dan menjangkakan harga jatuh.', 'Bearish means investors are generally pessimistic and expect prices to fall.'],
          ['Neutral bermaksud tiada arah yang jelas. Harga mungkin bergerak mendatar.', 'Neutral means there is no clear direction. Prices may move sideways.'],
          ['Sentimen boleh berubah dengan cepat, dan dalam jangka pendek ia boleh menggerakkan harga jauh daripada nilai asas syarikat.', "Sentiment can change quickly, and in the short term it can move prices far from the company's fundamental value."]],
        cards: [{ t: 'Bullish', b: 'Optimistic — investors expect prices to rise.', k: 1, c: c.bull },
        { t: 'Bearish', b: 'Pessimistic — investors expect prices to fall.', k: 2, c: c.bear },
        { t: 'Neutral', b: 'No clear direction — prices may move sideways.', k: 3, c: c.dim }],
        note: { t: 'Short term: sentiment can push prices far from fundamental value.', k: 4 }
      }),
      L.scene({
        label: 'NEWS', cues: [
          ['Berita dan pengumuman syarikat ialah pemacu utama sentimen.', 'News and company announcements are major drivers of sentiment.'],
          ['Contohnya, kontrak baharu yang besar, keputusan suku tahunan, cadangan dividen, atau cadangan korporat.', 'For example, a large new contract, quarterly results, a dividend proposal, or a corporate proposal.'],
          ['Berita negatif pula termasuk kerugian, kehilangan pelanggan utama, tindakan kawal selia, atau peletakan jawatan pengurusan kanan.', 'Negative news includes losses, the loss of a major customer, regulatory action, or the resignation of senior management.'],
          ['Soalan penting: adakah berita itu mengubah keuntungan jangka panjang syarikat, atau hanya reaksi sementara?', "The key question: does the news change the company's long-term earnings, or is it only a temporary reaction?"]],
        build(S, C, H) {
          H.head(S, 'NEWS & ANNOUNCEMENTS', 'Drivers of sentiment', S.at(0, -.3));
          const p1 = H.panel(S, 60, 170, 880, 400, 'POSITIVE · EXAMPLES', S.at(1, -.3));
          S.bullets([{ t: 'A large new contract', c: c.bull }, { t: 'Results beat expectations', c: c.bull }, { t: 'Dividend proposal', c: c.bull }, { t: 'Corporate proposal', c: c.bull }], 28, 74, 820, [S.at(1, .3), S.at(1, 1.2), S.at(1, 2.4), S.at(1, 3.4)], { size: 26, parent: p1 });
          const p2 = H.panel(S, 980, 170, 880, 400, 'NEGATIVE · EXAMPLES', S.at(2, -.3));
          S.bullets([{ t: 'Losses', c: c.bear }, { t: 'Loss of a major customer', c: c.bear }, { t: 'Regulatory action', c: c.bear }, { t: 'Senior management resigns', c: c.bear }], 28, 74, 820, [S.at(2, .3), S.at(2, 1), S.at(2, 2.2), S.at(2, 3.4)], { size: 26, parent: p2 });
          H.tag(S, 'LONG-TERM IMPACT OR TEMPORARY REACTION?', 60, 610, S.at(3), c.amber, { fs: 20 });
        }
      }),
      L.scene({
        label: 'EXPECTATIONS', cues: [
          ['Sekarang, mengapa harga ABC boleh jatuh walaupun untung naik?', "Now, why can ABC's price fall even though profit rose?"],
          ['Harga saham hari ini sudah mencerminkan jangkaan pasaran. Katakan penganalisis secara purata menjangkakan untung bersih RM62 juta.', "Today's share price already reflects market expectations. Suppose analysts on average expected net profit of RM62 million."],
          ['Untung sebenar ialah RM57 juta. Ia naik 18.8 peratus berbanding tahun lepas, tetapi kira-kira 8.1 peratus lebih rendah daripada jangkaan.', 'Actual profit is RM57 million. It rose 18.8 percent compared with last year, but it is about 8.1 percent below expectations.'],
          ['Bagi pasaran, ini satu kekecewaan. Jadi yang penting bukan sahaja sama ada untung naik — tetapi sama ada ia lebih baik atau lebih buruk daripada yang dijangka.', 'To the market, this is a disappointment. So what matters is not only whether profit rose — but whether it was better or worse than expected.']],
        build(S, C, H) {
          H.head(S, 'RESULTS VS EXPECTATIONS', 'The market compares with expectations', S.at(0, -.3));
          H.bars(S, { x: 60, y: 170, w: 1000, h: 520, title: 'NET PROFIT · RM MILLION · ILLUSTRATIVE', at: S.at(1, -.3), max: 70, bw: 180, gap: 110, items: [{ l: 'Last year', v: 48, txt: '48', c: c.dim, k: 1, d: .3 }, { l: 'Expected', v: 62, txt: '62', c: c.amber, k: 1, d: 3 }, { l: 'Actual', v: 57, txt: '57', c: c.elec, k: 2 }] });
          H.calc(S, { x: 1100, y: 170, w: 760, h: 300, title: 'COMPARISON', at: S.at(2, .5), fs: 28, lh: 60, lines: [{ t: 'vs last year: <span style="color:#26a69a">+18.8%</span>', k: 2, d: .8 }, { t: '57 ÷ 62 − 1', k: 2, d: 2.5 }, { t: 'vs expected: <span style="color:#ef5350">≈ −8.1%</span>', k: 2, d: 4 }] });
          H.tag(S, 'BETTER / WORSE THAN EXPECTED', 1100, 500, S.at(3), c.amber);
        }
      }),
      L.bullets({
        label: 'OTHER REASONS', kicker: 'WHY PRICES FALL AFTER GOOD NEWS', title: 'Other reasons',
        cues: [
          ['Ada beberapa sebab lain mengapa harga boleh jatuh selepas berita baik.', 'There are several other reasons why a price can fall after good news.'],
          ['Pertama, berita itu sudah dijangka dan sudah dicerminkan dalam harga. Ada pelabur yang membeli lebih awal dan kini mengambil untung.', 'First, the news was already expected and already reflected in the price. Some investors bought earlier and are now taking profits.'],
          ['Kedua, kualiti untung. Kenaikan mungkin datang daripada keuntungan sekali sahaja, seperti jualan aset, dan bukan daripada perniagaan teras.', 'Second, the quality of earnings. The increase may come from a one-off gain, such as an asset sale, and not from the core business.'],
          ['Ketiga, prospek. Pengurusan mungkin memberi gambaran yang lebih berhati-hati untuk tahun hadapan.', 'Third, the outlook. Management may give a more cautious picture for the coming year.'],
          ['Keempat, pasaran keseluruhan sedang jatuh, dan menarik turun hampir semua saham.', 'Fourth, the overall market is falling, pulling down almost all stocks.']],
        items: [{ t: 'Already expected & priced in · profit-taking', c: c.amber, k: 1 }, { t: 'Quality of earnings: a one-off gain?', c: c.bear, k: 2 }, { t: 'A more cautious outlook for next year', c: c.violet, k: 3 }, { t: 'The overall market is falling', c: c.elec, k: 4 }]
      }),
      L.scene({
        label: 'ECONOMIC FACTORS', cues: [
          ['Sentimen juga dipengaruhi oleh faktor ekonomi.', 'Sentiment is also influenced by economic factors.'],
          ['OPR, atau Kadar Dasar Semalaman, ditetapkan oleh Bank Negara Malaysia melalui Jawatankuasa Dasar Monetari.', 'The O P R, or Overnight Policy Rate, is set by Bank Negara Malaysia through its Monetary Policy Committee.'],
          ['Apabila OPR naik, kos pinjaman biasanya meningkat, dan simpanan tetap menjadi alternatif yang lebih menarik. Ini boleh memberi tekanan kepada harga saham, terutamanya syarikat berhutang tinggi.', 'When the O P R rises, borrowing costs usually increase, and fixed deposits become a more attractive alternative. This can put pressure on share prices, especially for highly indebted companies.'],
          ['Inflasi yang tinggi boleh meningkatkan kos syarikat dan mengurangkan kuasa beli pengguna.', "High inflation can increase companies' costs and reduce consumers' purchasing power."],
          ['Pertumbuhan ekonomi yang kukuh pula biasanya menyokong jualan dan keuntungan. Tetapi ingat: kesan ini tidak automatik, dan berbeza mengikut sektor.', 'Strong economic growth usually supports sales and profits. But remember: these effects are not automatic, and they differ by sector.']],
        build(S, C, H) {
          H.head(S, 'ECONOMIC FACTORS', 'OPR · inflation · economic growth', S.at(0, -.3));
          const cards = [['OPR ▲', 'Overnight Policy Rate · BNM', ['Borrowing costs ▲', 'Fixed deposits more attractive', 'Pressure on highly indebted companies'], c.amber, 1], ['INFLATION ▲', 'Consumer Price Index · DOSM', ['Company costs ▲', 'Consumer purchasing power ▼', 'Margins may be squeezed'], c.bear, 3], ['ECONOMY ▲', 'GDP growth · DOSM', ['Demand ▲', 'Sales & profit supported', 'Effects differ by sector'], c.bull, 4]];
          cards.forEach(([h, s, items, cc, k], i) => {
            const p = S.el(`<div style="font:800 40px JBM;color:${cc}">${h}</div><div class="small" style="margin-top:8px">${s}</div>`, { x: 60 + i * 610, y: 170, w: 580, h: 420, cls: 'card', style: `padding:28px;border-top:3px solid ${cc}` }, { at: S.at(k, -.2) });
            S.bullets(items.map(t => ({ t, c: cc })), 28, 140, 520, items.map((_, j) => S.at(k === 1 ? 2 : k, .4 + j * 1.2)), { size: 24, parent: p });
          });
          H.tag(S, 'EFFECTS ARE NOT AUTOMATIC · THEY DIFFER BY SECTOR', 60, 630, S.at(4, 3), c.amber);
        }
      }),
      L.scene({
        label: 'VOLUME & PRICE', cues: [
          ['Satu lagi petunjuk sentimen ialah volume — bilangan saham yang didagangkan.', 'Another indicator of sentiment is volume — the number of shares traded.'],
          ['Kenaikan harga dengan volume tinggi menunjukkan ramai pelabur menyertai pergerakan itu.', 'A price rise on high volume shows that many investors are taking part in the move.'],
          ['Kenaikan harga dengan volume rendah menunjukkan penyertaan yang terhad, jadi pergerakan itu mungkin kurang meyakinkan.', 'A price rise on low volume shows limited participation, so the move may be less convincing.'],
          ['Volume membantu memahami sentimen, tetapi ia bukan isyarat beli atau jual. Analisis teknikal dibincangkan dalam modul lain.', 'Volume helps us understand sentiment, but it is not a buy or sell signal. Technical analysis is covered in another module.']],
        build(S, C, H) {
          H.head(S, 'VOLUME & PRICE', 'How many are taking part in the move?', S.at(0, -.3));
          [['HIGH VOLUME · ILLUSTRATIVE', [.3, .35, .4, .55, .7, .85, .9, .95], [[0, .2], [.3, .35], [.6, .6], [1, .85]], c.bull, 1, 'Broad participation'], ['LOW VOLUME · ILLUSTRATIVE', [.3, .2, .15, .18, .12, .15, .1, .12], [[0, .2], [.3, .35], [.6, .6], [1, .85]], c.amber, 2, 'Limited participation']].forEach(([t, vol, px, cc, k, lab], i) => {
            const x0 = 60 + i * 920;
            H.plot(S, { x: x0, y: 170, w: 880, h: 300, title: t, at: S.at(k, -.3), series: [{ candles: 24, vol: .03, seed: 7 + i, pts: px, k, d: .2, dur: 1.8 }] });
            H.bars(S, { x: x0, y: 490, w: 880, h: 190, at: S.at(k, .6), max: 1, bw: 60, gap: 40, items: vol.map((v, j) => ({ l: '', v, txt: ' ', c: cc, k, d: .6 + j * .12 })) });
            H.tag(S, lab, x0 + 24, 700, S.at(k, 2), cc);
          });
          H.tag(S, 'NOT A BUY / SELL SIGNAL', 1500, 700, S.at(3), c.bear);
        }
      }),
      L.compare({
        label: 'SENTIMENT VS FUNDAMENTALS', kicker: 'SENTIMENT VS FUNDAMENTALS', title: 'Short term vs long term', h: 400,
        cues: [
          ['Bagaimana sentimen berkait dengan analisis syarikat?', 'How does sentiment relate to company analysis?'],
          ['Dalam jangka pendek, harga sering digerakkan oleh sentimen, berita dan aliran dana.', 'In the short term, prices are often driven by sentiment, news and fund flows.'],
          ['Dalam jangka panjang, harga cenderung mengikuti prestasi perniagaan — untung, aliran tunai dan pertumbuhan. Namun, ini bukan satu jaminan.', 'In the long term, prices tend to follow business performance — profits, cash flow and growth. However, this is not a guarantee.'],
          ['Memahami sentimen membantu kita tidak panik apabila harga jatuh, dan tidak terlalu teruja apabila harga naik.', 'Understanding sentiment helps us not to panic when prices fall, and not to get overexcited when prices rise.']],
        cols: [{ h: 'SHORT TERM', c: c.amber, tag: 'SENTIMENT', k: 1, items: [{ t: 'News & rumours', k: 1, d: .5 }, { t: 'Expectations & market reaction', k: 1, d: 2 }, { t: 'Fund flows', k: 1, d: 3.5 }] },
        { h: 'LONG TERM', c: c.bull, tag: 'FUNDAMENTAL', k: 2, items: [{ t: 'Profit & growth', k: 2, d: .8 }, { t: 'Cash flow', k: 2, d: 2.5 }, { t: 'Not a guarantee', k: 2, d: 4.5, c: c.dim }] }],
        note: { t: 'Understand sentiment → avoid panic & avoid over-excitement.', k: 3 }
      }),
      L.mistakes({
        title: 'Avoid these mistakes',
        cues: [
          ['Beberapa kesilapan biasa.', 'A few common mistakes.'],
          ['Satu, menganggap berita baik pasti menaikkan harga.', 'One, assuming good news will surely push the price up.'],
          ['Dua, mengikut sentimen ramai tanpa kajian sendiri — membeli ketika euforia dan menjual ketika panik.', 'Two, following the crowd without your own research — buying in euphoria and selling in panic.'],
          ['Tiga, membaca tajuk berita tanpa menyemak butiran dalam pengumuman rasmi.', 'Three, reading the news headline without checking the details in the official announcement.'],
          ['Empat, menganggap kesan OPR atau inflasi sama untuk semua syarikat dan sektor.', 'Four, assuming the effect of the O P R or inflation is the same for all companies and sectors.']],
        items: [{ t: 'Good news = price will surely rise', f: 'Compare with market expectations.', k: 1 }, { t: 'Following the crowd’s emotions', f: 'Do your own research; avoid euphoria & panic.', k: 2 },
        { t: 'Reading headlines only', f: 'Check the details in official announcements.', k: 3 }, { t: 'Economic effects are the same for all', f: 'Assess by sector & company structure.', k: 4 }]
      }),
      L.summary({
        title: 'Market sentiment — what to remember',
        cues: [
          ['Ringkasnya.', 'To summarise.'],
          ['Sentimen boleh bullish, bearish atau neutral, dan dipengaruhi oleh berita, faktor ekonomi dan aliran pasaran.', 'Sentiment can be bullish, bearish or neutral, and is influenced by news, economic factors and market flows.'],
          ['Pasaran membandingkan keputusan dengan jangkaan — sebab itu harga boleh jatuh walaupun keputusan baik.', 'The market compares results with expectations — that is why prices can fall even after good results.'],
          ['Dalam video seterusnya, kita belajar tentang urus niaga insider dan perubahan pegangan saham.', 'In the next video, we learn about insider dealings and changes in shareholdings.']],
        points: [{ t: 'Bullish · bearish · neutral', k: 1 }, { t: 'News: long-term impact?', k: 1, d: 2 }, { t: 'OPR, inflation, economy: by sector', k: 1, d: 4 }, { t: 'Results vs expectations', k: 2 }, { t: 'Volume = level of participation', k: 2, d: 2 }, { t: 'Long term: fundamentals', k: 2, d: 4 }],
        big: { t: 'What matters is not just <span style="color:#26a69a">good</span> — but <span style="color:#e8b44c">better than expected</span>.', k: 2, d: 5, y: 520 }
      }),
      L.refs({ items: [L.REF.bnm, ['Department of Statistics Malaysia (DOSM) — CPI & GDP releases', 'dosm.gov.my'], L.REF.bursaAnn, L.REF.sc, L.REF.cfa, L.REF.graham] }),
      L.disclaimer({ next: 'Next: Video 12 — Insider Moves & Shareholding Changes', note: 'Companies, expectations & figures are illustrative examples — not real data or forecasts.' })
    ]
  });
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
