/* CMI · Module 5 — BEFORE YOU HIT "BUY" · VIDEO 05: Position Sizing
 * Narration: English (cue.en, spoken). Subtitles: Bahasa Malaysia (cue.t). On-screen text: English.
 * All prices are HYPOTHETICAL. Every figure is recomputed below and the build fails on mismatch.
 */
(function () {
  const L = typeof module !== 'undefined' ? require('../_lib.js') : window.L;
  const chk = (c, m) => { if (!c) throw new Error('m5v05 check failed: ' + m); };
  const near = (a, b, e = 1e-6) => Math.abs(a - b) < e;
  const { card, ptxt, kv } = L;
  const SH = (acct, pct, e, sl) => Math.floor(acct * pct / (e - sl) + 1e-9);
  const money = x => '$' + x.toLocaleString('en-US', { maximumFractionDigits: 2 });

  /* ---------------- maths (verified at load) */
  const A = 10000;
  // hook: same 5 losses. A: 20 sh x $5 = $100/loss. B: 70 sh x $5 = $350/loss
  chk(20 * 5 === 100 && 70 * 5 === 350 && 70 * 140 === 9800 && 5 * 100 / A === .05 && 5 * 350 / A === .175, 'hook');
  // capital vs risk
  chk(20 * 100 === 2000 && 20 * (100 - 95) === 100 && 20 * (100 - 80) === 400, 'capital vs risk');
  // NVDA 1/2/3 %
  const NV = [.01, .02, .03].map(p => SH(A, p, 140, 135));
  chk(NV.join() === '20,40,60' && NV.map(s => s * 140).join() === '2800,5600,8400', 'nvda table');
  // capital cap 25% -> 17 shares
  chk(Math.floor(2500 / 140) === 17 && Math.min(20, 17) === 17 && 17 * 5 === 85 && 17 * 140 === 2380, 'capital cap');
  // AVGO / TSLA
  chk(SH(A, .01, 300, 290) === 10 && 10 * 300 === 3000, 'avgo');
  chk(near(100 / 15, 6.6667, 1e-3) && SH(A, .01, 300, 285) === 6 && 6 * 15 === 90 && 6 * 300 === 1800 && 7 * 15 === 105, 'tsla');
  // stop distance table, $100 risk, entry 140
  const SD = [2, 5, 10, 20].map(d => [d, Math.floor(100 / d), Math.floor(100 / d) * 140]);
  chk(SD.map(r => r[1]).join() === '50,20,10,5' && SD.map(r => r[2]).join() === '7000,2800,1400,700', 'stop distance');
  // ATR sizing
  chk(1.5 * 12 === 18 && 300 - 18 === 282 && Math.floor(100 / 18) === 5 && 5 * 18 === 90 && 5 * 300 === 1500, 'tsla atr');
  chk(1.5 * 4 === 6 && Math.floor(100 / 6) === 16 && 16 * 6 === 96 && 16 * 140 === 2240, 'nvda atr');
  // gap
  chk((140 - 128) * 20 === 240 && 240 / 100 === 2.4, 'gap');
  // portfolio: NVDA 140/135, AVGO 300/290, AMD (hypothetical) 160/152
  const P1 = [[140, 135], [300, 290], [160, 152]].map(([e, s]) => { const q = SH(A, .01, e, s); return [q, q * e, q * (e - s)]; });
  chk(P1.map(r => r[0]).join() === '20,10,12' && P1.map(r => r[1]).join() === '2800,3000,1920' && P1.map(r => r[2]).join() === '100,100,96', 'portfolio 1%');
  const P1v = P1.reduce((a, r) => a + r[1], 0), P1r = P1.reduce((a, r) => a + r[2], 0);
  chk(P1v === 7720 && P1r === 296, 'portfolio totals');
  const P2 = [[140, 135], [300, 290], [160, 152]].map(([e, s]) => { const q = SH(A, .005, e, s); return [q, q * e, q * (e - s)]; });
  chk(P2.map(r => r[0]).join() === '10,5,6' && P2.reduce((a, r) => a + r[2], 0) === 148 && P2.reduce((a, r) => a + r[1], 0) === 3860, 'portfolio 0.5%');
  // drawdown
  const DD = (p, n) => 1 - Math.pow(1 - p, n), REC = d => 1 / (1 - d) - 1;
  chk(near(A * Math.pow(.98, 10), 8170.73, .01) && near(DD(.02, 10), .1829, 1e-4) && near(REC(DD(.02, 10)), .2239, 1e-4), 'dd 2%');
  chk(near(DD(.01, 10), .0956, 1e-4) && near(REC(DD(.01, 10)), .1057, 1e-4), 'dd 1%');
  chk(near(DD(.01, 5), .0490, 1e-4) && near(DD(.02, 5), .0961, 1e-4), 'dd 5');
  chk([.1, .2, .3, .5].map(d => (REC(d) * 100).toFixed(1)).join() === '11.1,25.0,42.9,100.0', 'recovery');
  chk(9000 * .01 === 90, 'fixed fractional');

  /* equity bar helper for the hook */
  const EQ = (S, p, x, y, w, frac, col, at) => {
    S.el('', { x, y, w, h: 34, parent: p, style: 'background:#1b2638;border-radius:6px' }, { at, dy: 0 });
    S.el('', { x, y, w: w * frac, h: 34, parent: p, style: `background:${col};opacity:.75;border-radius:6px` }, { at: at + .3, dy: 0, dx: -20 });
  };

  const EPISODE = Object.assign({
    id: 'm5v05', video: 'VIDEO 05', title: 'Position Sizing', short: 'Position Sizing',
    scenes: [
      /* 1 HOOK */
      {
        label: 'HOOK', hold: .6,
        cues: [
          { t: 'Dua trader. Akaun yang sama, sepuluh ribu dolar. Setup NVDA yang sama: entry 140, Stop Loss 135. Harga hipotetikal.', en: 'Two traders. The same ten-thousand-dollar account. The same NVDA setup: entry 140, Stop Loss 135. Hypothetical prices.' },
          { t: 'Trader A mengira saiz: dua puluh saham, risiko seratus dolar, satu peratus akaun.', en: 'Trader A calculates the size: twenty shares, one hundred dollars at risk, one percent of the account.' },
          { t: 'Trader B membeli mengikut perasaan: tujuh puluh saham, hampir sepuluh ribu dolar. Risikonya tiga ratus lima puluh dolar.', en: 'Trader B buys on feel: seventy shares, almost ten thousand dollars. The risk is three hundred and fifty dollars.' },
          { t: 'Kemudian kedua-duanya mengalami lima kerugian berturut-turut pada setup yang serupa.', en: 'Then both suffer five losses in a row, on similar setups.' },
          { t: 'Trader A turun lima peratus. Trader B turun tujuh belas setengah peratus. Analisis yang sama, keputusan yang sangat berbeza. Perbezaannya ialah saiz posisi.', en: 'Trader A is down five percent. Trader B is down seventeen and a half percent. Same analysis, very different outcome. The difference is position size.' }
        ],
        build(S, C) {
          const mk = (x, name, title, col, k, sh, val, risk, dd, frac) => {
            const p = card(S, x, 21, 880, 760, name, title, S.at(k, -.2), col);
            ptxt(S, p, kv('Shares', sh, null, 820, 26) + kv('Position value', val, null, 820, 26) + kv('Risk per trade', risk, col, 820, 26), 28, 150, S.at(k, .8));
            ptxt(S, p, `<div class="mono" style="font-size:17px;color:#9aa8be;letter-spacing:2px">ACCOUNT AFTER 5 LOSSES</div>`, 28, 400, S.at(3, .4));
            EQ(S, p, 28, 440, 820, frac, col, S.at(3, 1));
            ptxt(S, p, `<div style="font:800 80px Inter;color:${col}">${dd}</div>`, 28, 500, S.at(4, x > 500 ? 1.6 : .3));
          };
          mk(36, 'TRADER A · HYPOTHETICAL', 'Calculates size', '#26a69a', 1, '20', '$2,800', '$100 · 1%', '−5%', .95);
          mk(1004, 'TRADER B · HYPOTHETICAL', 'Buys on feel', '#ef5350', 2, '70', '$9,800', '$350 · 3.5%', '−17.5%', .825);
          S.el('<div class="mono" style="font-size:17px;color:#5f6e86;text-align:center;width:1848px">$10,000 account · entry 140 · stop 135 · $5 risk per share · before costs and gaps</div>', { x: 36, y: 720 }, { at: S.at(0, 2) });
        }
      },
      /* 2 INTRO */
      L.title({
        kicker: 'VIDEO 05 · MODULE 5 · BEFORE YOU HIT “BUY”', title: 'Position Sizing', tfs: 92,
        sub: 'Protect your capital', subY: 290,
        cues: [
          { t: 'Ini Video 5 dalam Modul 5: Position Sizing, cara melindungi modal anda.', en: 'This is Video 5 of Module 5: Position Sizing, how to protect your capital.' },
          { t: 'Kita bezakan modal yang digunakan daripada modal yang berisiko, dan bina formula saiz posisi langkah demi langkah.', en: 'We separate capital used from capital at risk, and build the position-sizing formula step by step.' },
          { t: 'Kemudian contoh NVDA, AVGO dan TSLA, saiz berasaskan volatiliti, dan risiko gap.', en: 'Then examples for NVDA, AVGO and TSLA, volatility-based sizing, and gap risk.' },
          { t: 'Seterusnya risiko portfolio: jumlah risiko terbuka dan korelasi antara saham dalam sektor yang sama.', en: 'Next, portfolio risk: total open risk, and correlation between stocks in the same sector.' },
          { t: 'Akhir sekali, matematik drawdown dan pemulihan, serta aliran kerja saiz posisi yang lengkap.', en: 'Finally, the mathematics of drawdown and recovery, and a complete position-sizing workflow.' }
        ],
        obj: [
          { t: 'Capital used vs capital at risk', k: 1 },
          { t: 'The position-sizing formula · rounding down', k: 1, d: 2 },
          { t: 'NVDA · AVGO · TSLA · ATR sizing · gap risk', k: 2 },
          { t: 'Portfolio heat · correlation · sector exposure', k: 3 },
          { t: 'Drawdown & recovery maths · full workflow', k: 4 }
        ],
        schem: { k: 0, d: .6, dur: 2.4, pts: [[0, .3], [.2, .5], [.35, .42], [.6, .7], [.8, .62], [1, .9]], color: '#26a69a', panel: false, lines: [{ y: .42, x1: .35, x2: 1, c: '#ef5350', label: 'MAX LOSS DEFINED', k: 0, d: 2.2 }] }
      }),
      /* 3 WHAT IS POSITION SIZING */
      L.bullets({
        label: 'WHAT IS POSITION SIZING', kicker: 'WHAT IS POSITION SIZING', title: 'How many shares — decided by risk, not by conviction',
        cues: [
          { t: 'Position sizing menjawab satu soalan: berapa banyak saham yang patut saya beli?', en: 'Position sizing answers one question: how many shares should I buy?' },
          { t: 'Jawapannya bukan berdasarkan keyakinan, atau berapa banyak tunai yang ada. Ia berdasarkan berapa banyak anda sanggup rugi jika anda salah.', en: 'The answer is not based on conviction, or on how much cash is available. It is based on how much you are willing to lose if you are wrong.' },
          { t: 'Tiga input diperlukan: saiz akaun, peratus risiko setiap trade, dan jarak dari entry ke Stop Loss.', en: 'Three inputs are needed: account size, the percentage risked per trade, and the distance from entry to the Stop Loss.' },
          { t: 'Perhatikan urutannya. Invalidation dan Stop Loss ditentukan dahulu, daripada struktur. Saiz ialah keputusan terakhir, bukan yang pertama.', en: 'Note the order. Invalidation and the stop are set first, from structure. Size is the last decision, not the first.' }
        ],
        items: [
          { t: 'The question: how many shares?', k: 0, d: .5 },
          { t: 'Not conviction · not available cash · <b>acceptable loss</b>', k: 1 },
          { t: 'Inputs: account size · risk % per trade · entry-to-stop distance', k: 2 },
          { t: 'Order: structure → invalidation → stop → <b>size last</b>', k: 3, c: '#e8b44c' }
        ],
        side: { kicker: 'THREE INPUTS', title: 'Everything comes from these', k: 2, items: [{ t: 'Account size', c: '#5b8def', k: 2, d: .5 }, { t: 'Risk % per trade', c: '#e8b44c', k: 2, d: 1.5 }, { t: 'Entry − Stop Loss', c: '#ef5350', k: 2, d: 2.5 }], size: 26 }
      }),
      /* 4 CAPITAL vs RISK */
      L.calc({
        label: 'CAPITAL vs RISK', kicker: 'CAPITAL USED vs CAPITAL AT RISK', title: 'A $2,000 position does not mean $2,000 at risk', h: 470, fs: 27,
        ptitle: 'HYPOTHETICAL · STOCK X',
        cues: [
          { t: 'Salah faham yang paling biasa: modal yang digunakan dan modal yang berisiko adalah perkara yang berbeza.', en: 'The most common misunderstanding: capital used and capital at risk are different things.' },
          { t: 'Anda membeli dua puluh saham pada 100 dolar. Modal yang digunakan ialah dua ribu dolar.', en: 'You buy twenty shares at one hundred dollars. Capital used is two thousand dollars.' },
          { t: 'Dengan Stop Loss pada 95, risiko yang dirancang hanyalah lima dolar sesaham, atau seratus dolar.', en: 'With a stop at 95, the planned risk is only five dollars per share, or one hundred dollars.' },
          { t: 'Jika Stop Loss diletakkan pada 80, posisi dua ribu dolar yang sama membawa risiko empat ratus dolar.', en: 'If the stop is at 80, the same two-thousand-dollar position carries four hundred dollars of risk.' },
          { t: 'Dan tanpa Stop Loss, atau jika harga gap melepasi Stop Loss, kerugian sebenar boleh menjadi lebih besar. Stop Loss mentakrifkan risiko yang dirancang, bukan risiko maksimum yang dijamin.', en: 'And with no stop, or if price gaps through the stop, the real loss can be larger. A stop defines planned risk, not a guaranteed maximum.' }
        ],
        lines: [
          { t: 'Buy 20 shares × $100    capital used  = <span class="em">$2,000</span>', k: 1, d: .3 },
          { t: 'Stop at 95             risk = 20 × 5  = <span style="color:#26a69a">$100</span>', k: 2, d: .3 },
          { t: 'Stop at 80             risk = 20 × 20 = <span style="color:#ef5350">$400</span>', k: 3, d: .3 },
          { t: 'No stop / gap          planned risk ≠ actual loss', k: 4, d: .5 }
        ],
        side: { kicker: 'TWO NUMBERS', title: 'Track both — separately', k: 1, items: [{ t: 'Capital used: how much cash is tied up', c: '#5b8def', k: 1, d: 1.5 }, { t: 'Capital at risk: what you lose at the stop', c: '#ef5350', k: 2, d: 2 }, { t: 'A stop is not a guaranteed fill', c: '#e8b44c', k: 4, d: 3 }], size: 24 }
      }),
      /* 5 FORMULA */
      L.calc({
        label: 'THE FORMULA', kicker: 'THE POSITION-SIZING FORMULA', title: 'Five steps — the same every time', h: 470, fs: 28,
        ptitle: 'LONG POSITION · FIXED-FRACTIONAL RISK',
        cues: [
          { t: 'Inilah formula saiz posisi untuk posisi long.', en: 'Here is the position-sizing formula for a long position.' },
          { t: 'Langkah satu: risiko maksimum dalam dolar bersamaan saiz akaun didarab peratus risiko.', en: 'Step one: maximum dollar risk equals account size times risk percentage.' },
          { t: 'Langkah dua: risiko sesaham bersamaan harga entry tolak Stop Loss.', en: 'Step two: risk per share equals entry price minus Stop Loss.' },
          { t: 'Langkah tiga: bilangan saham bersamaan risiko maksimum dibahagi risiko sesaham. Sentiasa bundarkan ke bawah, supaya risiko tidak melebihi had.', en: 'Step three: shares equal maximum risk divided by risk per share. Always round down, so risk never exceeds the limit.' },
          { t: 'Langkah empat: nilai posisi bersamaan bilangan saham didarab harga entry. Langkah lima: semak nilai itu terhadap tunai dan had pemusatan anda.', en: 'Step four: position value equals shares times entry. Step five: check that value against your cash and your concentration limit.' }
        ],
        lines: [
          { t: '1  Max $ risk     = Account × Risk %', k: 1, d: .3 },
          { t: '2  Risk / share   = Entry − Stop Loss', k: 2, d: .3 },
          { t: '3  Shares         = <span class="em">Max $ risk ÷ Risk / share</span>  → round DOWN', k: 3, d: .3 },
          { t: '4  Position value = Shares × Entry', k: 4, d: .3 },
          { t: '5  Check          value ≤ cash · value ≤ concentration limit', k: 4, d: 3.5 }
        ],
        side: { kicker: 'WHY ROUND DOWN', title: 'Never exceed the limit', k: 3, items: [{ t: '6.67 shares → 6, not 7', c: '#e8b44c', k: 3, d: 2.5 }, { t: 'Rounding up adds risk you did not plan', c: '#ef5350', k: 3, d: 4 }], size: 24 }
      }),
      /* 6 NVDA 1/2/3% */
      L.table({
        label: 'NVDA · 1% / 2% / 3%', kicker: 'WORKED EXAMPLE · NVDA (HYPOTHETICAL)', title: 'Account $10,000 · entry 140 · stop 135 · risk $5 per share',
        cues: [
          { t: 'Contoh pertama: NVDA, harga hipotetikal. Akaun sepuluh ribu dolar, entry 140, Stop Loss 135. Risiko lima dolar sesaham.', en: 'First example: NVDA, hypothetical prices. A ten-thousand-dollar account, entry 140, Stop Loss 135. Five dollars of risk per share.' },
          { t: 'Pada risiko satu peratus, risiko maksimum ialah seratus dolar. Seratus dibahagi lima ialah dua puluh saham, dengan modal dua ribu lapan ratus dolar.', en: 'At one percent risk, the maximum is one hundred dollars. One hundred divided by five is twenty shares, using two thousand eight hundred dollars of capital.' },
          { t: 'Pada dua peratus: empat puluh saham, lima ribu enam ratus dolar. Pada tiga peratus: enam puluh saham, lapan ribu empat ratus dolar.', en: 'At two percent: forty shares, five thousand six hundred dollars. At three percent: sixty shares, eight thousand four hundred dollars.' },
          { t: 'Perhatikan lajur terakhir. Pada tiga peratus, lapan puluh empat peratus akaun berada dalam satu saham. Risiko mungkin terkawal, tetapi pemusatan modal sangat tinggi.', en: 'Look at the last column. At three percent, eighty-four percent of the account sits in one stock. Risk may be controlled, but capital concentration is very high.' }
        ],
        cols: ['Risk %', 'Max $ risk', 'Shares (÷ $5)', 'Capital used', '% of account'],
        colw: [300, 340, 380, 400, 380],
        rows: [
          ['1%', '$100', String(NV[0]), '$2,800', '28%'],
          ['2%', '$200', String(NV[1]), '$5,600', '56%'],
          ['3%', '$300', String(NV[2]), '$8,400', '84%']
        ],
        rowK: [[1, .5], [2, .3], [2, 3]],
        note: { t: 'Risk controlled ≠ concentration controlled. Check both.', k: 3, d: 3, y: 460 }
      }),
      /* 7 TWO LIMITS */
      L.calc({
        label: 'RISK LIMIT & CAPITAL LIMIT', kicker: 'TWO LIMITS', title: 'Size = the smaller of the risk limit and the capital limit', h: 470, fs: 27,
        ptitle: 'HYPOTHETICAL · NVDA 140 / 135 · $10,000 ACCOUNT',
        cues: [
          { t: 'Jadi saiz posisi profesional menggunakan dua had, bukan satu.', en: 'So professional position sizing uses two limits, not one.' },
          { t: 'Had risiko: satu peratus akaun, iaitu seratus dolar, memberikan dua puluh saham.', en: 'The risk limit: one percent of the account, one hundred dollars, gives twenty shares.' },
          { t: 'Had modal: contohnya, tiada satu posisi melebihi dua puluh lima peratus akaun. Dua ribu lima ratus dolar dibahagi 140 ialah tujuh belas saham, dibundarkan ke bawah.', en: 'The capital limit: for example, no single position above twenty-five percent of the account. Two thousand five hundred divided by 140 is seventeen shares, rounded down.' },
          { t: 'Ambil yang lebih kecil: tujuh belas saham. Risiko sebenar kini lapan puluh lima dolar, di bawah had satu peratus.', en: 'Take the smaller: seventeen shares. Actual risk is now eighty-five dollars, below the one percent limit.' },
          { t: 'Dua puluh lima peratus ialah angka ilustrasi. Tetapkan had pemusatan anda sendiri berdasarkan profil dan objektif anda.', en: 'Twenty-five percent is an illustrative number. Set your own concentration limit, based on your profile and objectives.' }
        ],
        lines: [
          { t: 'Risk limit      1% × 10,000 = $100  ÷ $5  = <span class="em">20 shares</span>', k: 1, d: .3 },
          { t: 'Capital limit   25% × 10,000 = $2,500 ÷ 140 = 17.86 → <span class="em">17 shares</span>', k: 2, d: 1 },
          { t: 'Final size      min(20, 17) = <span style="color:#26a69a">17 shares</span>', k: 3, d: .3 },
          { t: 'Actual risk     17 × $5 = <span style="color:#26a69a">$85</span>   ·  value $2,380', k: 3, d: 2.5 },
          { t: '<span style="color:#9aa8be">25% cap is illustrative — set your own</span>', k: 4, d: .5 }
        ],
        side: { kicker: 'RULE', title: 'The tighter limit wins', k: 3, items: [{ t: 'Risk limit protects against the stop', c: '#ef5350', k: 3, d: 1 }, { t: 'Capital limit protects against concentration and gaps', c: '#5b8def', k: 3, d: 3 }], size: 24 }
      }),
      /* 8 AVGO & TSLA */
      L.calc({
        label: 'AVGO & TSLA', kicker: 'WORKED EXAMPLES · AVGO & TSLA (HYPOTHETICAL)', title: 'Same 1% risk — different share counts', h: 500, fs: 27, lh: 56,
        cues: [
          { t: 'Dua lagi contoh dengan risiko satu peratus, seratus dolar.', en: 'Two more examples, each at one percent risk: one hundred dollars.' },
          { t: 'AVGO: entry 300, Stop Loss 290. Risiko sepuluh dolar sesaham. Seratus dibahagi sepuluh ialah sepuluh saham, modal tiga ribu dolar.', en: 'AVGO: entry 300, Stop Loss 290. Ten dollars of risk per share. One hundred divided by ten is ten shares, using three thousand dollars.' },
          { t: 'TSLA: entry 300, Stop Loss 285. Risiko lima belas dolar sesaham. Seratus dibahagi lima belas ialah enam perpuluhan enam tujuh.', en: 'TSLA: entry 300, Stop Loss 285. Fifteen dollars of risk per share. One hundred divided by fifteen is six point six seven.' },
          { t: 'Bundarkan ke bawah kepada enam saham. Risiko sembilan puluh dolar, modal seribu lapan ratus dolar. Jika dibundarkan ke atas kepada tujuh, risiko menjadi seratus lima dolar, melebihi had.', en: 'Round down to six shares. Risk is ninety dollars, capital eighteen hundred. Rounding up to seven would risk one hundred and five dollars, above the limit.' },
          { t: 'Perhatikan: harga saham yang sama, tetapi Stop Loss yang lebih jauh memberikan bilangan saham yang lebih kecil. Risiko dolar kekal sama.', en: 'Notice: the same share price, but a wider stop gives fewer shares. The dollar risk stays the same.' }
        ],
        lines: [
          { t: '<span style="color:#a78bfa">AVGO</span>  entry 300 · stop 290 · risk $10 / share', k: 1, d: .3 },
          { t: '      $100 ÷ $10 = <span class="em">10 shares</span>  · capital $3,000', k: 1, d: 3 },
          { t: '<span style="color:#ef5350">TSLA</span>  entry 300 · stop 285 · risk $15 / share', k: 2, d: .3 },
          { t: '      $100 ÷ $15 = 6.67 → <span class="em">6 shares</span> · risk $90 · capital $1,800', k: 3, d: .3 },
          { t: '      7 shares   = risk $105  <span style="color:#ef5350">✕ exceeds limit</span>', k: 3, d: 4 },
          { t: '<span style="color:#9aa8be">Same price · wider stop → fewer shares · same $ risk</span>', k: 4, d: .5 }
        ],
        side: { kicker: 'REMEMBER', title: 'Share count is an output', k: 4, items: [{ t: 'Risk $ is fixed by the plan', c: '#26a69a', k: 4, d: 1 }, { t: 'Stop distance comes from structure', c: '#e8b44c', k: 4, d: 2.5 }, { t: 'Shares = what is left', c: '#5b8def', k: 4, d: 4 }], size: 24 }
      }),
      /* 9 STOP DISTANCE */
      L.table({
        label: 'STOP DISTANCE DRIVES SIZE', kicker: 'STOP DISTANCE DRIVES SIZE', title: 'Fixed $100 risk · entry 140 · different stop distances',
        cues: [
          { t: 'Jadual ini menunjukkan hubungan antara jarak Stop Loss dan saiz posisi, dengan risiko tetap seratus dolar dan entry 140.', en: 'This table shows how stop distance and position size relate, with a fixed one hundred dollars of risk, and entry at 140.' },
          { t: 'Stop Loss dua dolar: lima puluh saham, tujuh ribu dolar. Lima dolar: dua puluh saham.', en: 'A two-dollar stop: fifty shares, seven thousand dollars. Five dollars: twenty shares.' },
          { t: 'Sepuluh dolar: sepuluh saham. Dua puluh dolar: lima saham, hanya tujuh ratus dolar.', en: 'Ten dollars: ten shares. Twenty dollars: five shares, only seven hundred dollars.' },
          { t: 'Jangan sesekali mengecilkan Stop Loss semata-mata untuk membeli lebih banyak saham. Stop Loss yang terlalu ketat mudah terkena oleh pergerakan biasa, walaupun idea anda betul.', en: 'Never tighten a stop just to buy more shares. A stop that is too tight is easily hit by normal movement, even when your idea is right.' }
        ],
        cols: ['Stop distance', 'Shares ($100 ÷ distance)', 'Position value', 'Risk at stop'],
        colw: [400, 520, 440, 440],
        rows: SD.map(r => ['$' + r[0], String(r[1]), money(r[2]), '$100']),
        rowK: [[1, .3], [1, 2.5], [2, .3], [2, 2.5]],
        note: { t: 'Never tighten the stop to buy more shares — the stop comes from structure.', k: 3, d: .5, y: 560 }
      }),
      /* 10 ATR SIZING */
      L.calc({
        label: 'VOLATILITY-ADJUSTED SIZING', kicker: 'VOLATILITY-ADJUSTED SIZING · ATR', title: 'Volatile stocks need wider stops — and fewer shares', h: 500, fs: 26, lh: 54,
        ptitle: 'HYPOTHETICAL ATR VALUES · $100 RISK',
        cues: [
          { t: 'Saham yang berbeza mempunyai volatiliti yang berbeza. Average True Range, atau ATR, mengukur julat pergerakan purata.', en: 'Different stocks have different volatility. The Average True Range, or ATR, measures the average size of price movement.' },
          { t: 'Andaikan ATR TSLA ialah dua belas dolar. Stop Loss satu setengah kali ATR ialah lapan belas dolar. Entry 300, jadi Stop Loss pada 282.', en: 'Suppose TSLA has an ATR of twelve dollars. A stop at one and a half times ATR is eighteen dollars. Entry 300, so the stop sits at 282.' },
          { t: 'Seratus dibahagi lapan belas ialah lima perpuluhan lima lima. Bundarkan ke bawah: lima saham, risiko sembilan puluh dolar, modal seribu lima ratus.', en: 'One hundred divided by eighteen is five point five five. Round down: five shares, ninety dollars of risk, fifteen hundred of capital.' },
          { t: 'Jika ATR NVDA ialah empat dolar, satu setengah kali ATR ialah enam dolar. Enam belas saham, risiko sembilan puluh enam dolar.', en: 'If NVDA has an ATR of four dollars, one and a half times ATR is six dollars. Sixteen shares, ninety-six dollars of risk.' },
          { t: 'Ingat: ATR tidak menunjukkan arah. Ia hanya mengukur saiz pergerakan. Stop Loss masih perlu berada di luar invalidation struktur. ATR membantu memastikan ia tidak berada dalam bunyi pasaran biasa.', en: 'Remember: ATR is not directional. It only measures movement size. The stop must still sit beyond structural invalidation. ATR helps check it is outside normal noise.' }
        ],
        lines: [
          { t: '<span style="color:#ef5350">TSLA</span>  ATR 12 · 1.5 × ATR = <span class="em">$18</span> · entry 300 → stop 282', k: 1, d: .5 },
          { t: '      $100 ÷ 18 = 5.55 → <span class="em">5 shares</span> · risk $90 · capital $1,500', k: 2, d: .3 },
          { t: '<span style="color:#26a69a">NVDA</span>  ATR 4  · 1.5 × ATR = <span class="em">$6</span>  · entry 140 → stop 134', k: 3, d: .3 },
          { t: '      $100 ÷ 6  = 16.67 → <span class="em">16 shares</span> · risk $96 · capital $2,240', k: 3, d: 2.5 },
          { t: '<span style="color:#9aa8be">ATR measures size of movement — not direction</span>', k: 4, d: .5 },
          { t: '<span style="color:#9aa8be">Structure first · ATR checks the stop is outside noise</span>', k: 4, d: 4 }
        ],
        side: { kicker: 'THE IDEA', title: 'Equal risk across different volatility', k: 3, items: [{ t: 'High ATR → wider stop → fewer shares', c: '#ef5350', k: 3, d: 4 }, { t: 'Low ATR → tighter stop → more shares', c: '#26a69a', k: 3, d: 5 }, { t: 'Multipliers are illustrative', c: '#e8b44c', k: 4, d: 2 }], size: 24 }
      }),
      /* 11 GAP RISK */
      L.calc({
        label: 'GAP RISK', kicker: 'GAP RISK', title: 'A stop defines planned risk — not a guaranteed maximum', h: 470, fs: 27,
        ptitle: 'HYPOTHETICAL · NVDA 20 SHARES · ENTRY 140 · STOP 135',
        cues: [
          { t: 'Saiz posisi mengandaikan anda keluar pada Stop Loss. Tetapi itu tidak dijamin.', en: 'Position sizing assumes you exit at the stop. But that is not guaranteed.' },
          { t: 'Andaikan NVDA dibuka gap turun ke 128 selepas berita semalaman. Stop market akan dicetuskan dan dilaksanakan pada harga terbaik yang ada, mungkin berhampiran 128.', en: 'Suppose NVDA gaps down to open at 128, after overnight news. A stop market order is triggered, and fills at the best available price, perhaps near 128.' },
          { t: 'Kerugian menjadi dua ratus empat puluh dolar, dua perpuluhan empat kali kerugian yang dirancang. Stop limit pula mungkin tidak dilaksanakan langsung.', en: 'The loss becomes two hundred and forty dollars: two point four times the planned loss. A stop-limit order may not fill at all.' },
          { t: 'Itulah sebabnya ramai trader mengurangkan saiz sebelum laporan pendapatan, atau tidak memegang posisi melalui peristiwa besar, dan mengekalkan had modal bagi setiap posisi.', en: 'That is why many traders reduce size before earnings, or avoid holding through major events, and keep a capital limit on every position.' }
        ],
        lines: [
          { t: 'Planned loss    20 × (140 − 135) = <span style="color:#26a69a">$100</span>', k: 0, d: 1 },
          { t: 'Gap open 128    stop market fills near 128', k: 1, d: 1 },
          { t: 'Actual loss     20 × (140 − 128) = <span style="color:#ef5350">$240</span>  ≈ 2.4×', k: 2, d: .3 },
          { t: 'Stop-limit      may not fill at all', k: 2, d: 3.5 },
          { t: 'Defence         smaller size into events · capital limit', k: 3, d: .5 }
        ],
        side: { kicker: 'EVENT RISK', title: 'Size for the gap, not only the stop', k: 3, items: [{ t: 'Earnings · guidance · macro data', c: '#e8b44c', k: 3, d: 1.5 }, { t: 'Overnight & weekend news', c: '#e8b44c', k: 3, d: 3 }, { t: 'Reduce size or stand aside', c: '#26a69a', k: 3, d: 4.5 }], size: 24 }
      }),
      /* 12 PORTFOLIO HEAT */
      L.bullets({
        label: 'PORTFOLIO HEAT', kicker: 'PORTFOLIO RISK', title: 'Portfolio heat = total risk across all open positions',
        cues: [
          { t: 'Saiz posisi bukan hanya tentang satu trade. Anda juga mesti mengukur jumlah risiko semua posisi terbuka.', en: 'Position sizing is not only about one trade. You must also measure the total risk across all open positions.' },
          { t: 'Ini dipanggil portfolio heat. Tiga posisi dengan risiko satu peratus setiap satu memberikan heat tiga peratus.', en: 'This is called portfolio heat. Three positions risking one percent each give three percent of heat.' },
          { t: 'Ramai trader menetapkan had heat maksimum, contohnya lima hingga enam peratus. Apabila had dicapai, tiada posisi baharu sehingga risiko berkurang.', en: 'Many traders set a maximum heat, for example five to six percent. When it is reached, no new positions until risk comes down.' },
          { t: 'Risiko berkurang apabila Stop Loss dinaikkan ke paras yang lebih selamat mengikut struktur, atau posisi ditutup.', en: 'Risk comes down when stops are raised to safer levels according to structure, or when positions are closed.' }
        ],
        items: [
          { t: 'Heat = sum of open risk at the stops', k: 1 },
          { t: '3 positions × 1% = 3% heat', k: 1, d: 3 },
          { t: 'Set a maximum heat (e.g. 5–6% · illustrative)', k: 2 },
          { t: 'At the limit: no new trades until risk falls', k: 2, d: 3, c: '#e8b44c' },
          { t: 'Risk falls when stops move up by structure, or positions close', k: 3 }
        ],
        side: { kicker: 'HEAT METER', title: 'Hypothetical $10,000 account', k: 1, items: [{ t: 'Position 1 · 1%', c: '#26a69a', k: 1, d: 3.5 }, { t: 'Position 2 · 1%', c: '#26a69a', k: 1, d: 4 }, { t: 'Position 3 · 1%', c: '#26a69a', k: 1, d: 4.5 }, { t: 'Heat 3% · limit 6%', c: '#e8b44c', k: 2, d: 1 }], size: 24 }
      }),
      /* 13 CORRELATION DASHBOARD */
      {
        label: 'CORRELATION & SECTOR EXPOSURE', hold: .8,
        cues: [
          { t: 'Sekarang lihat papan pemuka portfolio hipotetikal ini: NVDA, AVGO, dan satu lagi saham semikonduktor, AMD, semuanya dengan risiko satu peratus.', en: 'Now look at this hypothetical portfolio dashboard: NVDA, AVGO, and another semiconductor stock, AMD, each sized at one percent risk.' },
          { t: 'Jumlah modal tujuh ribu tujuh ratus dua puluh dolar, dan jumlah risiko dua ratus sembilan puluh enam dolar, hampir tiga peratus.', en: 'Total capital is seven thousand seven hundred and twenty dollars, and total risk is two hundred and ninety-six dollars: almost three percent.' },
          { t: 'Tetapi seratus peratus pendedahan berada dalam satu sektor. Saham semikonduktor sering bergerak bersama, terutamanya semasa berita sektor atau penjualan pasaran yang luas.', en: 'But one hundred percent of the exposure sits in one sector. Semiconductor stocks often move together, especially on sector news, or in a broad sell-off.' },
          { t: 'Dalam keadaan itu, tiga posisi kecil bertindak seperti satu posisi besar. Tiga Stop Loss boleh terkena pada hari yang sama.', en: 'In that case, three small positions behave like one large position. All three stops can be hit on the same day.' },
          { t: 'Satu penyelesaian: had risiko sektor. Contohnya, kurangkan setiap posisi kepada setengah peratus. Saiz menjadi sepuluh, lima dan enam saham, dengan jumlah risiko seratus empat puluh lapan dolar.', en: 'One solution: a sector risk limit. For example, cut each position to half a percent. Sizes become ten, five and six shares, with total risk of one hundred and forty-eight dollars.' }
        ],
        build(S, C) {
          S.heading('PORTFOLIO DASHBOARD · HYPOTHETICAL', 'Three “separate” trades — one sector', S.at(0, -.3));
          const cols = ['Stock', 'Sector', 'Entry / stop', 'Shares', 'Value', 'Risk'];
          const rows = [['NVDA', 'Semiconductors', '140 / 135', P1[0]], ['AVGO', 'Semiconductors', '300 / 290', P1[1]], ['AMD*', 'Semiconductors', '160 / 152', P1[2]]];
          const p = S.el('', { x: 60, y: 165, w: 1160, h: 470, cls: 'panel' }, { at: S.at(0, .2) });
          const cx = [30, 150, 390, 590, 730, 890];
          cols.forEach((c, i) => ptxt(S, p, `<div class="mono" style="font-size:16px;color:#5f6e86;letter-spacing:2px">${c.toUpperCase()}</div>`, cx[i], 28, S.at(0, .4)));
          rows.forEach((r, j) => {
            const y = 80 + j * 70, at = S.at(0, 1.2 + j * .7);
            [r[0], r[1], r[2], String(r[3][0]), money(r[3][1]), money(r[3][2])].forEach((v, i) => ptxt(S, p, `<div class="calc" style="font-size:25px;color:${i === 1 ? '#e8b44c' : '#f1f5fb'}">${v}</div>`, cx[i], y, at));
          });
          ptxt(S, p, `<div style="height:1px;width:1100px;background:#33415a"></div>`, 30, 296, S.at(1, .2));
          ptxt(S, p, `<div class="calc" style="font-size:26px">TOTAL</div>`, 30, 316, S.at(1, .4));
          ptxt(S, p, `<div class="calc" style="font-size:26px;color:#5b8def">${money(P1v)}</div>`, 730, 316, S.at(1, .8));
          ptxt(S, p, `<div class="calc" style="font-size:26px;color:#ef5350">${money(P1r)} · 2.96%</div>`, 890, 316, S.at(1, 2.5));
          ptxt(S, p, `<div class="mono" style="font-size:16px;color:#5f6e86">* AMD used as a hypothetical example only · all prices hypothetical</div>`, 30, 410, S.at(0, 3));
          // sector exposure panel
          const q = card(S, 1250, 165, 610, 470, 'SECTOR EXPOSURE', 'Semiconductors 100%', S.at(2, -.2), '#ef5350');
          S.el('', { x: 28, y: 150, w: 554, h: 40, parent: q, style: 'background:#ef5350;opacity:.7;border-radius:6px' }, { at: S.at(2, .6), dy: 0, dx: -30 });
          ptxt(S, q, `<div class="body" style="font-size:22px;line-height:1.5">Correlated positions can act like <b>one large position</b>. A sector sell-off may hit all three stops on the same day.</div>`, 28, 220, S.at(3, .2), 554);
          // fix row
          const f = S.el('', { x: 60, y: 655, w: 1800, h: 110, cls: 'panel', style: 'border-color:#26a69a88' }, { at: S.at(4, -.2) });
          ptxt(S, f, `<div class="mono" style="font-size:16px;color:#26a69a;letter-spacing:2px">FIX · SECTOR RISK LIMIT · 0.5% EACH (ILLUSTRATIVE)</div><div class="calc" style="font-size:25px;margin-top:10px">NVDA ${P2[0][0]} · AVGO ${P2[1][0]} · AMD ${P2[2][0]} shares  →  total risk <span style="color:#26a69a">$148 · 1.48%</span> · value $3,860</div>`, 28, 22, S.at(4, 1.5), 1740);
        }
      },
      /* 14 DRAWDOWN */
      L.table({
        label: 'DRAWDOWN MATHEMATICS', kicker: 'DRAWDOWN MATHEMATICS', title: '10 losses in a row · risk is a % of remaining equity · $10,000 start',
        cues: [
          { t: 'Sekarang matematik drawdown. Andaikan sepuluh kerugian berturut-turut, dan setiap kerugian ialah peratusan daripada baki ekuiti.', en: 'Now the mathematics of drawdown. Suppose ten losses in a row, where each loss is a percentage of remaining equity.' },
          { t: 'Pada risiko satu peratus, selepas lima kerugian akaun turun empat perpuluhan sembilan peratus. Selepas sepuluh, turun sembilan perpuluhan lima enam peratus.', en: 'At one percent risk, after five losses the account is down four point nine percent. After ten, down nine point five six percent.' },
          { t: 'Pada risiko dua peratus, selepas sepuluh kerugian akaun tinggal lapan ribu seratus tujuh puluh dolar. Drawdown lapan belas perpuluhan dua sembilan peratus.', en: 'At two percent risk, after ten losses the account is left with eight thousand one hundred and seventy dollars. A drawdown of eighteen point two nine percent.' },
          { t: 'Dan untuk pulih, anda memerlukan keuntungan yang lebih besar daripada drawdown itu: sepuluh perpuluhan lima tujuh peratus pada risiko satu peratus, dan dua puluh dua perpuluhan tiga sembilan peratus pada risiko dua peratus.', en: 'And to recover, you need a gain larger than the drawdown itself: ten point five seven percent at one percent risk, and twenty-two point three nine percent at two percent risk.' }
        ],
        cols: ['Risk / trade', 'After 5 losses', 'After 10 losses', 'Equity after 10', 'Gain to recover'],
        colw: [320, 340, 360, 400, 380],
        rows: [
          ['1%', '−4.90%', '−9.56%', '$9,043.82', '+10.57%'],
          ['2%', '−9.61%', '−18.29%', '$8,170.73', '+22.39%']
        ],
        rowK: [[1, .3], [2, .3]],
        tag: { t: 'EQUITY × (1 − RISK)^N · GAIN TO RECOVER = 1 ÷ (1 − DRAWDOWN) − 1 · BEFORE COSTS', k: 0, d: 2, y: 420 },
        note: { t: 'Doubling the risk per trade roughly doubles the drawdown — and more than doubles the recovery needed.', k: 3, d: 4, y: 490 }
      }),
      /* 15 RECOVERY ASYMMETRY */
      {
        label: 'RECOVERY ASYMMETRY', hold: .6,
        cues: [
          { t: 'Inilah sebabnya melindungi modal adalah keutamaan. Pemulihan tidak simetri.', en: 'This is why protecting capital comes first. Recovery is not symmetrical.' },
          { t: 'Drawdown sepuluh peratus memerlukan keuntungan sebelas perpuluhan satu peratus. Drawdown dua puluh peratus memerlukan dua puluh lima peratus.', en: 'A ten percent drawdown needs an eleven point one percent gain. A twenty percent drawdown needs twenty-five percent.' },
          { t: 'Drawdown tiga puluh peratus memerlukan empat puluh dua perpuluhan sembilan peratus. Dan drawdown lima puluh peratus memerlukan seratus peratus, menggandakan akaun hanya untuk kembali ke titik permulaan.', en: 'A thirty percent drawdown needs forty-two point nine percent. And a fifty percent drawdown needs one hundred percent: doubling the account just to get back to the start.' },
          { t: 'Semakin dalam lubangnya, semakin sukar untuk keluar. Saiz posisi yang kecil memastikan lubang itu kekal cetek.', en: 'The deeper the hole, the harder it is to climb out. Small position sizes keep the hole shallow.' }
        ],
        build(S, C) {
          S.heading('RECOVERY ASYMMETRY', 'Losses and recoveries are not symmetrical', S.at(0, -.3));
          const data = [[10, 11.1, 1, .3], [20, 25, 1, 2.5], [30, 42.9, 2, .3], [50, 100, 2, 3]];
          const base = 640, u = 4.2;
          data.forEach(([d, g, k, dd], i) => {
            const x = 150 + i * 420, at = S.at(k, dd);
            S.el('', { x, y: base - d * u, w: 120, h: d * u, style: 'background:#ef5350;opacity:.75;border-radius:4px 4px 0 0' }, { at, dy: 20 });
            S.el('', { x: x + 140, y: base - g * u, w: 120, h: g * u, style: 'background:#26a69a;opacity:.75;border-radius:4px 4px 0 0' }, { at: at + .5, dy: 20 });
            S.el(`<div class="mono" style="font-size:22px;color:#ef5350;width:120px;text-align:center">−${d}%</div>`, { x, y: base - d * u - 36 }, { at });
            S.el(`<div class="mono" style="font-size:22px;color:#26a69a;width:120px;text-align:center">+${g.toFixed(1)}%</div>`, { x: x + 140, y: base - g * u - 36 }, { at: at + .5 });
            S.el(`<div class="mono" style="font-size:16px;color:#9aa8be;width:260px;text-align:center">DRAWDOWN → GAIN NEEDED</div>`, { x, y: base + 14 }, { at: at + .5 });
          });
          S.el('<div class="body" style="color:#e8b44c;font-size:28px">The deeper the hole, the harder the climb. Small sizes keep the hole shallow.</div>', { x: 60, y: 720, w: 1800 }, { at: S.at(3, .3) });
        }
      },
      /* 16 FIXED FRACTIONAL */
      L.bullets({
        label: 'FIXED-FRACTIONAL RISK', kicker: 'FIXED-FRACTIONAL vs FIXED-DOLLAR', title: 'Risk a % of current equity — size adapts automatically',
        cues: [
          { t: 'Kaedah yang kita gunakan dipanggil fixed-fractional: risiko ialah peratusan tetap daripada ekuiti semasa.', en: 'The method we have used is called fixed-fractional: risk is a fixed percentage of current equity.' },
          { t: 'Jika akaun turun ke sembilan ribu dolar, satu peratus kini sembilan puluh dolar. Saiz posisi mengecil secara automatik semasa drawdown.', en: 'If the account falls to nine thousand dollars, one percent is now ninety dollars. Position size shrinks automatically during a drawdown.' },
          { t: 'Apabila akaun berkembang, saiz posisi berkembang secara perlahan bersama-samanya.', en: 'As the account grows, position size grows slowly along with it.' },
          { t: 'Risiko dolar tetap lebih mudah, tetapi ia tidak mengecil semasa drawdown. Apa pun kaedahnya, pilih satu, tulis, dan gunakan secara konsisten.', en: 'A fixed dollar risk is simpler, but it does not shrink during a drawdown. Whatever the method, choose one, write it down, and apply it consistently.' }
        ],
        items: [
          { t: 'Fixed-fractional: risk = fixed % × <b>current</b> equity', k: 0, d: 1 },
          { t: 'Equity $9,000 → 1% = $90 → smaller size in drawdown', k: 1, c: '#26a69a' },
          { t: 'Equity grows → size grows gradually', k: 2 },
          { t: 'Fixed-dollar: simpler, but does not shrink in drawdown', k: 3, c: '#e8b44c' },
          { t: 'Choose one · write it down · apply consistently', k: 3, d: 4 }
        ],
        side: { kicker: 'COMMON GUIDELINES', title: 'Many educators suggest', k: 1, items: [{ t: '0.5%–1% per trade for developing traders', c: '#26a69a', k: 1, d: 4 }, { t: 'Rarely above 2% per trade', c: '#e8b44c', k: 2, d: 1 }, { t: 'Guidelines — not rules for everyone', c: '#9aa8be', k: 2, d: 2.5 }], size: 24 }
      }),
      /* 17 STOP EXECUTION RECAP */
      L.cards({
        label: 'STOP EXECUTION RECAP', kicker: 'EXECUTION RECAP', title: 'Your size assumes the stop works — know how it works', cols: 3, h: 250,
        cues: [
          { t: 'Ringkasan pelaksanaan Stop Loss, kerana saiz posisi bergantung padanya.', en: 'A recap of stop execution, because position size depends on it.' },
          { t: 'Stop market menjadi arahan pasaran apabila dicetuskan. Ia biasanya dilaksanakan, tetapi harganya tidak dijamin.', en: 'A stop market order becomes a market order when triggered. It will usually fill, but the price is not guaranteed.' },
          { t: 'Stop limit menjadi arahan had. Harganya dikawal, tetapi ia mungkin tidak dilaksanakan langsung jika harga bergerak melepasinya.', en: 'A stop-limit becomes a limit order. The price is controlled, but it may not fill at all if price moves through it.' },
          { t: 'Semak sama ada arahan anda aktif semasa waktu dagangan lanjutan, dan sentiasa letakkan Stop Loss sejurus selepas entry. Peraturan setiap broker mungkin berbeza.', en: 'Check whether your orders are active in extended hours, and always place the stop immediately after entry. Each broker’s rules may differ.' }
        ],
        cards: [
          { t: 'Stop market', b: 'Triggered → market order. Usually fills · price not guaranteed.', k: 1, c: '#e8b44c' },
          { t: 'Stop limit', b: 'Triggered → limit order. Price controlled · may not fill.', k: 2, c: '#e8b44c' },
          { t: 'Gaps & slippage', b: 'Fills can be worse than the stop price.', k: 2, d: 3, c: '#ef5350' },
          { t: 'Extended hours', b: 'Check whether your orders are active outside regular hours.', k: 3, c: '#5b8def' },
          { t: 'Place it immediately', b: 'Stop order goes in right after the entry fills.', k: 3, d: 2.5, c: '#26a69a' },
          { t: 'Broker rules differ', b: 'Confirm order types with your broker’s official documentation.', k: 3, d: 4.5, c: '#9aa8be' }
        ]
      }),
      /* 18 WORKFLOW */
      L.sop({
        label: 'POSITION-SIZING WORKFLOW', kicker: 'WORKFLOW', title: 'Position sizing — step by step, before you hit “Buy”', cols: 2, fs: 23, h: 84,
        cues: [
          { t: 'Inilah aliran kerja lengkap saiz posisi.', en: 'Here is the complete position-sizing workflow.' },
          { t: 'Tentukan invalidation daripada struktur, kemudian letakkan Stop Loss di luar paras itu dan semak ATR.', en: 'Define invalidation from structure, then place the stop beyond it, and check it against ATR.' },
          { t: 'Kira risiko sesaham dan risiko dolar maksimum, kemudian bilangan saham, dibundarkan ke bawah.', en: 'Calculate risk per share and maximum dollar risk, then the share count, rounded down.' },
          { t: 'Semak had modal, portfolio heat dan pendedahan sektor.', en: 'Check the capital limit, portfolio heat, and sector exposure.' },
          { t: 'Semak peristiwa seperti laporan pendapatan, kemudian letakkan arahan entry dan Stop Loss bersama-sama.', en: 'Check for events such as earnings, then place the entry and stop orders together.' }
        ],
        steps: [
          { t: 'Define invalidation from structure', k: 1 },
          { t: 'Stop beyond invalidation · check vs ATR', k: 1, d: 2.5 },
          { t: 'Risk / share = entry − stop', k: 2 },
          { t: 'Max $ risk = account × risk %', k: 2, d: 1.5 },
          { t: 'Shares = max $ ÷ risk / share → round down', k: 2, d: 3.5 },
          { t: 'Capital limit · portfolio heat · sector exposure', k: 3 },
          { t: 'Event check: earnings · major news', k: 4 },
          { t: 'Place entry and stop orders together', k: 4, d: 2.5, hl: true, c: '#26a69a' }
        ]
      }),
      /* 19 COMMON MISTAKES */
      L.cards({
        label: 'COMMON MISTAKES', kicker: 'COMMON MISTAKES & MISCONCEPTIONS', title: 'Where position sizing goes wrong', cols: 3, h: 250, bad: true,
        cues: [
          { t: 'Kesilapan biasa dalam saiz posisi.', en: 'Common position-sizing mistakes.' },
          { t: 'Menyamakan modal yang digunakan dengan risiko, dan memilih saiz dahulu sebelum Stop Loss.', en: 'Confusing capital used with risk, and choosing the size before the stop.' },
          { t: 'Mengecilkan Stop Loss untuk membeli lebih banyak saham, dan membundarkan ke atas.', en: 'Tightening the stop to buy more shares, and rounding up.' },
          { t: 'Mengabaikan korelasi dan risiko gap, dan menambah saiz untuk menebus kerugian.', en: 'Ignoring correlation and gap risk, and increasing size to recover losses.' }
        ],
        cards: [
          { t: 'Capital = risk', b: 'A $2,000 position is not $2,000 at risk — nor capped at the stop.', k: 1 },
          { t: 'Size before stop', b: 'Size is the output. The stop comes from structure first.', k: 1, d: 3 },
          { t: 'Tightening the stop', b: 'Squeezing the stop to buy more shares.', k: 2 },
          { t: 'Rounding up', b: '6.67 → 7 shares adds unplanned risk.', k: 2, d: 2.5 },
          { t: 'Ignoring correlation & gaps', b: 'Three sector positions can act as one.', k: 3 },
          { t: 'Sizing up to recover', b: 'Bigger size after losses deepens drawdowns.', k: 3, d: 3 }
        ]
      }),
      /* 20 KEY LESSON */
      L.statement({
        label: 'KEY LESSON', kicker: 'KEY LESSON', fs: 66,
        text: 'Position sizing is not about how much you can buy. It is about <span style="color:#e8b44c">how much you can afford to lose.</span>',
        cues: [{ t: 'Pengajaran utama video ini:', en: 'The key lesson of this video:' }, { t: 'Position sizing bukan tentang berapa banyak yang anda boleh beli. Ia tentang berapa banyak yang anda mampu rugi.', en: 'Position sizing is not about how much you can buy. It is about how much you can afford to lose.' }],
        subs: [{ t: 'Shares = risk budget ÷ stop distance · then check capital, heat and correlation.', k: 1, d: 1.5 }]
      }),
      /* 21 SUMMARY */
      L.summary({
        title: 'Position Sizing — what to remember', size: 28,
        points: [
          { t: 'Capital used ≠ capital at risk · a stop is not a guaranteed maximum', s: { t: 'Modal yang digunakan bukan modal yang berisiko, dan Stop Loss bukan had maksimum yang dijamin.', en: 'Capital used is not capital at risk, and a stop is not a guaranteed maximum.' } },
          { t: 'Shares = (account × risk %) ÷ (entry − stop) · always round down', s: { t: 'Bilangan saham ialah risiko dolar dibahagi risiko sesaham, sentiasa dibundarkan ke bawah.', en: 'Shares equal dollar risk divided by risk per share, always rounded down.' } },
          { t: 'Use two limits — risk and capital — and take the smaller', s: { t: 'Gunakan dua had, risiko dan modal, dan ambil yang lebih kecil.', en: 'Use two limits, risk and capital, and take the smaller.' } },
          { t: 'Measure portfolio heat · correlated positions act like one', s: { t: 'Ukur portfolio heat. Posisi yang berkorelasi bertindak seperti satu posisi.', en: 'Measure portfolio heat. Correlated positions act like one position.' } },
          { t: 'Drawdowns grow fast and recovery is asymmetric — keep risk small', s: { t: 'Drawdown berkembang dengan cepat dan pemulihan tidak simetri. Kekalkan risiko kecil.', en: 'Drawdowns grow fast, and recovery is asymmetric. Keep risk small.' } }
        ]
      }),
      L.m5series(5, [
        { t: 'Ini ialah video kelima daripada enam video dalam Modul 5.', en: 'This is the fifth of six videos in Module 5.' },
        { t: 'Seterusnya, dalam Video 6, kita gabungkan semuanya dalam bengkel praktikal: NVDA, AVGO dan TSLA, dari analisis hingga ke senarai semak sebelum menekan Buy.', en: 'Next, in Video 6, we put everything together in a practical workshop: NVDA, AVGO and TSLA, from analysis to the final checklist before you hit Buy.' }
      ]),
      L.m5refs([
        ['Van K. Tharp — Trade Your Way to Financial Freedom, 2nd ed. (McGraw-Hill, 2007)', 'Position sizing · R-multiples'],
        ['Alexander Elder — The New Trading for a Living (Wiley, 2014)', 'Risk per trade · account limits'],
        ['Ralph Vince — The Mathematics of Money Management (Wiley, 1992)', 'Fixed-fractional sizing'],
        ['J. Welles Wilder Jr. — New Concepts in Technical Trading Systems (1978)', 'Average True Range'],
        ['Investor.gov (U.S. SEC) — Types of orders · Stop and stop-limit orders', 'Order execution'],
        ['Fidelity Learning Center — Risk management & diversification', 'Education resources']
      ]),
      L.m5close('Next: Video 06 — Practical Equity Workshop')
    ]
  }, L.M5);
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
