/* CMI Equity Series · Module 4 — VIDEO 4.5C: Risk Management, Execution & Post-Market Review (brief §9 F–I) */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('../_lib.js');
  const E = typeof window !== 'undefined' ? window.E : require('../_eq.js');
  const Q = E.Q, C = { bull: '#26a69a', bear: '#ef5350', amber: '#e8b44c', blue: '#5b8def', liq: '#22d3ee', poi: '#8b7cf6', green: '#34d399', elec: '#2f80ff', text: '#f1f5fb', dim: '#5f6e86' };
  const fmt = n => n.toLocaleString('en-US'), RMi = n => 'RM' + fmt(n);
  const fix = k => k.map(c => [c[0], Math.max(...c), Math.min(...c), c[3]].map(E.r2));
  const seq = (open, rows) => { let o = open; return fix(rows.map(([h, l, c]) => { const k = [o, h, l, c]; o = c; return k; })); };

  /* ---- the brief's risk example ---- */
  const R = { cap: 10000, pct: 1, entry: 1.50, sl: 1.45, tp: 1.60, lot: 100 };
  R.risk = R.cap * R.pct / 100; R.ps = E.r2(R.entry - R.sl); R.sh = Math.round(R.risk / R.ps); R.lots = R.sh / R.lot; R.val = R.sh * R.entry; R.valPct = R.val / R.cap * 100;
  R.rw = E.r2(R.tp - R.entry); R.reward = Math.round(R.sh * R.rw); R.rr = R.reward / R.risk;
  E.chk(R.risk === 100 && R.ps === .05 && R.sh === 2000 && R.lots === 20 && R.val === 3000 && R.reward === 200 && R.rr === 2, 'brief risk example');
  /* board-lot rounding (stop 1.43) */
  const RD = { sl: 1.43 }; RD.ps = E.r2(R.entry - RD.sl); RD.raw = R.risk / RD.ps; RD.sh = Math.floor(RD.raw / R.lot) * R.lot; RD.risk = Math.round(RD.sh * RD.ps);
  E.chk(RD.ps === .07 && RD.raw.toFixed(2) === '1428.57' && RD.sh === 1400 && RD.risk === 98, 'rounding');
  /* other risk levels */
  const lv = [.5, 1, 2].map(p => ({ p, rm: R.cap * p / 100, sh: R.cap * p / 100 / R.ps }));
  E.chk(lv[0].rm === 50 && lv[0].sh === 1000 && lv[2].rm === 200 && lv[2].sh === 4000, 'levels');
  /* expectancy */
  const ex = w => E.r2(w * R.reward - (1 - w) * R.risk);
  const X = { w1: .4, e1: ex(.4), w2: .3, e2: ex(.3), be: (R.risk / (R.risk + R.reward) * 100).toFixed(1) };
  E.chk(X.e1 === 20 && X.e2 === -10 && X.be === '33.3', 'expectancy');
  /* losing streak */
  const st = p => (1 - Math.pow(1 - p / 100, 10)) * 100;
  const SK = { a: st(1).toFixed(2), b: st(5).toFixed(2) }; SK.rec = ((1 / Math.pow(.95, 10) - 1) * 100).toFixed(1);
  E.chk(SK.a === '9.56' && SK.b === '40.13' && SK.rec === '67.0', 'streak');
  /* order book (fictional) */
  const asks = [[1.52, 5000], [1.51, 3000], [1.50, 1200]], bids = [[1.49, 2500], [1.48, 4000], [1.47, 6000]];
  const OB = { spread: E.r2(asks[2][0] - bids[0][0]) }; OB.f1 = 1200 * 1.50; OB.f2 = E.r2(800 * 1.51); OB.tot = E.r2(OB.f1 + OB.f2); OB.avg = (OB.tot / 2000).toFixed(3);
  E.chk(OB.spread === .01 && OB.f1 === 1800 && OB.f2 === 1208 && OB.tot === 3008 && OB.avg === '1.504', 'order book');
  /* journal example: slipped entry, stopped out */
  const J = { plan: 1.50, act: 1.51, sl: 1.45, sh: 2000 }; J.loss = Math.round((J.act - J.sl) * J.sh); J.R = (J.loss / R.risk).toFixed(1);
  E.chk(J.loss === 120 && J.R === '1.2', 'journal');

  /* RR chart data (fictional): last close = entry 1.50; recent lows above the 1.45 stop */
  const rk = fix(E.ohlc(E.path([[0, 1.28], [12, 1.42], [18, 1.38], [26, 1.47]], 601, .008), { seed: 602 }).map(c => c.map(x => Math.min(x, 1.48))));
  const RK = rk.concat(seq(rk[rk.length - 1][3], [[1.48, 1.46, 1.48], [1.48, 1.46, 1.47], [1.48, 1.46, 1.47], [1.48, 1.46, 1.47], [1.49, 1.46, 1.48], [1.51, 1.47, 1.50]]));
  E.chk(RK[RK.length - 1][3] === R.entry && E.lo(RK, RK.length - 6) > R.sl, 'rr chart');

  const EPISODE = E.ep({
    id: 'm4_45c', video: 'VIDEO 4.5C', title: 'Risk Management, Execution & Post-Market Review',
    scenes: [
      L.title({
        kicker: 'VIDEO 4.5C · MODULE 4 · PRO STYLE & STRATEGY', title: 'Risk, Execution<br>& Post-Market Review', sub: 'Position sizing · order types · the trading journal', subY: 360,
        cues: Q([['Selamat datang ke Video 4.5C, video terakhir dalam Modul 4.', 'Welcome to Video 4.5C, the final video in Module 4.'],
          ['Strategi memberitahu kita bila untuk masuk. Pengurusan risiko memberitahu kita berapa banyak, dan berapa yang kita sanggup rugi.', 'A strategy tells us when to enter. Risk management tells us how much, and how much we are willing to lose.'],
          ['Kita akan mengira risiko setiap dagangan, saiz posisi, nisbah risk-to-reward dan expectancy. Kemudian kita fahami jenis pesanan dan pelaksanaan.', 'We will calculate risk per trade, position size, the risk-to-reward ratio and expectancy. Then we look at order types and execution.'],
          ['Akhir sekali, semakan selepas pasaran, kerana proses lebih penting daripada keuntungan satu dagangan.', 'Finally, the post-market review, because process matters more than the profit of a single trade.']]),
        obj: [{ t: 'Risk per trade & position sizing', k: 2 }, { t: 'Risk-to-reward · win rate · expectancy', k: 2, d: 2 }, { t: 'Order types & the order book', k: 2, d: 4 }, { t: 'Execution checklist', k: 2, d: 5.5 }, { t: 'Post-market review: process over profit', k: 3 }]
      }),
      L.bullets({
        label: 'WHY RISK FIRST', kicker: 'RISK MANAGEMENT', title: 'Survive first — then grow',
        cues: Q([['Kenapa pengurusan risiko didahulukan?', 'Why does risk management come first?'],
          ['Kerana tiada strategi yang menang setiap kali. Breakout boleh gagal, dan sokongan boleh pecah. Kerugian adalah sebahagian daripada dagangan.', 'Because no strategy wins every time. Breakouts can fail, and support can break. Losses are part of trading.'],
          ['Jika satu kerugian terlalu besar, ia boleh memadamkan hasil banyak dagangan yang baik. Jadi kita tetapkan kerugian maksimum sebelum masuk.', 'If one loss is too large, it can wipe out the results of many good trades. So we fix the maximum loss before entering.'],
          ['Stop-loss menentukan di mana kita salah. Saiz posisi menentukan berapa kosnya apabila kita salah.', 'The stop-loss defines where we are wrong. The position size defines how much it costs when we are wrong.']]),
        items: [{ t: 'No strategy wins every trade', c: C.amber, k: 1 }, { t: 'One oversized loss can erase many wins', c: C.bear, k: 2 }, { t: 'Decide the maximum loss before entry', c: C.bull, k: 2, d: 3 }, { t: 'Stop = where you are wrong', c: C.elec, k: 3 }, { t: 'Size = what being wrong costs', c: C.elec, k: 3, d: 2.5 }],
        side: { kicker: 'THE ORDER OF DECISIONS', title: 'Stop first, size second', items: [{ t: '1 · Chart → stop level', c: C.amber, k: 3, d: 1 }, { t: '2 · Capital × % → RM risk', c: C.amber, k: 3, d: 2 }, { t: '3 · RM risk ÷ risk/share → shares', c: C.amber, k: 3, d: 3.5 }] }
      }),
      L.calc({
        label: 'RISK PER TRADE', kicker: 'STEP 1 · RISK PER TRADE', title: 'How much can one trade cost?', h: 470, fs: 30, lh: 62,
        cues: Q([['Langkah pertama: risiko setiap dagangan. Contoh fiksyen.', 'Step one: risk per trade. A fictional example.'],
          [`Modal dagangan ${RMi(R.cap)}. Jika anda memilih untuk merisikokan ${R.pct} peratus setiap dagangan, risiko maksimum ialah ${RMi(R.risk)}.`, `Trading capital is ${RMi(R.cap)}. If you choose to risk ${R.pct} percent per trade, the maximum risk is ${RMi(R.risk)}.`],
          [`Pada setengah peratus, risikonya ${RMi(lv[0].rm)}. Pada dua peratus, ${RMi(lv[2].rm)}.`, `At half a percent, the risk is ${RMi(lv[0].rm)}. At two percent, ${RMi(lv[2].rm)}.`],
          ['Peratusan ini ialah pilihan peribadi, bukan peraturan. Ramai trader menggunakan peratusan yang kecil supaya satu siri kerugian tidak memusnahkan akaun.', 'This percentage is a personal choice, not a rule. Many traders use a small percentage so that a series of losses does not destroy the account.']]),
        ptitle: 'FICTIONAL EXAMPLE', lines: [{ t: `Capital           ${RMi(R.cap)}`, k: 1 }, { t: `Risk per trade    ${R.pct}%`, k: 1, d: 2 }, { t: `Maximum risk      ${fmt(R.cap)} × ${R.pct}% = <span class="em">${RMi(R.risk)}</span>`, k: 1, d: 4 }, { t: `At 0.5%  →  ${RMi(lv[0].rm)}`, k: 2 }, { t: `At 2%    →  ${RMi(lv[2].rm)}`, k: 2, d: 2 }],
        side: { kicker: 'NOTE', title: 'A choice, not a rule', items: [{ t: 'Set by you, written in your plan', c: C.amber, k: 3 }, { t: 'Same % on every trade', c: C.bull, k: 3, d: 2 }, { t: 'Never raised after a loss', c: C.bear, k: 3, d: 4 }] }
      }),
      L.calc({
        label: 'POSITION SIZING', kicker: 'STEP 2 · POSITION SIZING', title: 'From RM risk to number of shares', h: 470, fs: 28, lh: 58,
        cues: Q([['Langkah kedua: saiz posisi.', 'Step two: position size.'],
          [`Entry ${E.RM(R.entry)}, stop-loss ${E.RM(R.sl)}. Risiko sesaham ialah ${E.RM(R.ps)}.`, `Entry is ${E.RM(R.entry)}, the stop-loss ${E.RM(R.sl)}. Risk per share is ${E.RM(R.ps)}.`],
          [`${RMi(R.risk)} dibahagi ${E.RM(R.ps)} bersamaan ${fmt(R.sh)} saham. Dengan satu lot papan bersamaan ${R.lot} unit, itu ${R.lots} lot.`, `${RMi(R.risk)} divided by ${E.RM(R.ps)} equals ${fmt(R.sh)} shares. With one board lot equal to ${R.lot} units, that is ${R.lots} lots.`],
          [`Nilai posisi ialah ${RMi(R.val)}, iaitu ${R.valPct} peratus modal. Tetapi risikonya hanya ${RMi(R.risk)}, kerana stop-loss mengehadkan kerugian.`, `The position value is ${RMi(R.val)}, which is ${R.valPct} percent of capital. But the risk is only ${RMi(R.risk)}, because the stop-loss limits the loss.`],
          ['Ingat, ini sebelum kos. Brokeraj, duti setem, fi penjelasan dan slippage akan menambah kerugian sebenar.', 'Remember, this is before costs. Brokerage, stamp duty, clearing fees and slippage will add to the real loss.']]),
        ptitle: 'FICTIONAL EXAMPLE · BEFORE COSTS', lines: [{ t: `Entry ${E.f2(R.entry)} − Stop ${E.f2(R.sl)} = <span class="em">${E.f2(R.ps)}</span> / share`, k: 1 }, { t: `Shares = ${RMi(R.risk)} ÷ ${E.f2(R.ps)} = <span class="em">${fmt(R.sh)}</span>`, k: 2 }, { t: `Board lots = ${fmt(R.sh)} ÷ ${R.lot} = <span class="em">${R.lots} lots</span>`, k: 2, d: 3 }, { t: `Position value = ${fmt(R.sh)} × ${E.f2(R.entry)} = ${RMi(R.val)}`, k: 3 }, { t: `                 = ${R.valPct}% of capital · risk ${RMi(R.risk)}`, k: 3, d: 2 }],
        side: { kicker: 'NOT INCLUDED ABOVE', title: 'Real costs', items: [{ t: 'Brokerage', c: C.bear, k: 4, d: .5 }, { t: 'Stamp duty', c: C.bear, k: 4, d: 1.2 }, { t: 'Clearing fee', c: C.bear, k: 4, d: 2 }, { t: 'Slippage', c: C.bear, k: 4, d: 3 }], size: 22 }
      }),
      L.calc({
        label: 'BOARD-LOT ROUNDING', kicker: 'POSITION SIZING · PRACTICAL ADJUSTMENTS', title: 'Round down, then account for costs', h: 470, fs: 28, lh: 58,
        cues: Q([['Dalam praktik, jawapan jarang tepat. Contoh fiksyen kedua.', 'In practice, the answer is rarely exact. A second fictional example.'],
          [`Jika stop-loss di ${E.RM(RD.sl)}, risiko sesaham ialah ${E.RM(RD.ps)}. ${RMi(R.risk)} dibahagi ${E.RM(RD.ps)} bersamaan ${RD.raw.toFixed(2)} saham.`, `If the stop-loss is at ${E.RM(RD.sl)}, risk per share is ${E.RM(RD.ps)}. ${RMi(R.risk)} divided by ${E.RM(RD.ps)} equals ${RD.raw.toFixed(2)} shares.`],
          [`Kita tidak boleh membeli pecahan lot, jadi kita bundarkan ke bawah kepada ${fmt(RD.sh)} saham, iaitu ${RD.sh / R.lot} lot. Risiko sebenar ${RMi(RD.risk)}, sedikit di bawah had.`, `We cannot buy part of a lot, so we round down to ${fmt(RD.sh)} shares, which is ${RD.sh / R.lot} lots. The actual risk is ${RMi(RD.risk)}, just below the limit.`],
          ['Sentiasa bundarkan ke bawah, bukan ke atas. Kemudian semak kadar kos semasa daripada broker anda dan kenyataan kontrak, kerana kos menambah kerugian dan mengurangkan keuntungan.', 'Always round down, not up. Then check the current cost rates from your broker and contract notes, because costs add to losses and reduce profits.']]),
        ptitle: 'FICTIONAL EXAMPLE', lines: [{ t: `Entry ${E.f2(R.entry)} − Stop ${E.f2(RD.sl)} = ${E.f2(RD.ps)} / share`, k: 1 }, { t: `${RMi(R.risk)} ÷ ${E.f2(RD.ps)} = ${RD.raw.toFixed(2)} shares`, k: 1, d: 3 }, { t: `Round DOWN → <span class="em">${fmt(RD.sh)} shares (${RD.sh / R.lot} lots)</span>`, k: 2 }, { t: `Actual risk = ${fmt(RD.sh)} × ${E.f2(RD.ps)} = <span class="em">${RMi(RD.risk)}</span>`, k: 2, d: 3 }],
        side: { kicker: 'RULES', title: 'Practical sizing', items: [{ t: 'Always round down', c: C.amber, k: 3 }, { t: 'Get cost rates from your broker', c: C.elec, k: 3, d: 2 }, { t: 'Allow for slippage on the stop', c: C.bear, k: 3, d: 4 }] }
      }),
      E.chart({
        label: 'RISK TO REWARD', kicker: 'STEP 3 · RISK-TO-REWARD', title: `Risk ${RMi(R.risk)} to make ${RMi(R.reward)} = 1:${R.rr}`, cand: RK, slots: RK.length + 14, extra: [R.tp, R.sl - .02],
        ptitle: 'STOCK XYZ · DAILY · FICTIONAL ILLUSTRATION', rev: [[RK.length - 1, 0, .2, .04]],
        side: { kicker: 'THE TRADE', title: `${fmt(R.sh)} shares`, calc: [{ t: `Entry   <span class="em">${E.RM(R.entry)}</span>`, k: 1 }, { t: `Stop    <span style="color:#ef5350">${E.RM(R.sl)}</span>`, k: 1, d: 1.5 }, { t: `Target  <span style="color:#26a69a">${E.RM(R.tp)}</span>`, k: 1, d: 3 }, { t: `Risk    ${E.f2(R.ps)} × ${fmt(R.sh)} = <span style="color:#ef5350">${RMi(R.risk)}</span>`, k: 2 }, { t: `Reward  ${E.f2(R.rw)} × ${fmt(R.sh)} = <span style="color:#26a69a">${RMi(R.reward)}</span>`, k: 2, d: 2 }, { t: `RR      <span class="em">1 : ${R.rr}</span>`, k: 3 }], fs: 20, cy: 160, lh: 50, note: { t: 'Target based on structure, not on a wish.', c: '#9aa8be', k: 4, y: 110 } },
        cues: Q([['Langkah ketiga: nisbah risk-to-reward.', 'Step three: the risk-to-reward ratio.'],
          [`Entry ${E.RM(R.entry)}, stop ${E.RM(R.sl)}, dan sasaran ${E.RM(R.tp)} berdasarkan struktur carta.`, `Entry ${E.RM(R.entry)}, stop ${E.RM(R.sl)}, and a target of ${E.RM(R.tp)} based on chart structure.`],
          [`Dengan ${fmt(R.sh)} saham, risikonya ${RMi(R.risk)} dan potensi ganjaran ${RMi(R.reward)}.`, `With ${fmt(R.sh)} shares, the risk is ${RMi(R.risk)} and the potential reward is ${RMi(R.reward)}.`],
          [`Itu nisbah satu berbanding ${R.rr}. Untuk setiap ringgit yang dirisikokan, potensi ganjaran ialah dua ringgit.`, `That is a ratio of one to ${R.rr}. For every ringgit risked, the potential reward is two ringgit.`],
          ['Tetapi sasaran mesti realistik. Jika ada rintangan kuat sebelum sasaran, nisbah di atas kertas tidak bermakna. Dan bahagian kanan carta tidak diketahui.', 'But the target must be realistic. If there is strong resistance before the target, the ratio on paper means little. And the right side of the chart is unknown.']]),
        ann: (ch, S, C, A) => { ch.trade({ i: RK.length, to: RK.length + 10, entry: R.entry, sl: R.sl, tp: R.tp, tags: false, at: A(1, .5) }); ch.hline({ p: R.tp, from: RK.length, to: RK.length + 10, c: C.bull, label: `TARGET ${E.f2(R.tp)}`, at: A(1, 3) }); ch.hline({ p: R.entry, from: RK.length, to: RK.length + 10, c: C.text, label: `ENTRY ${E.f2(R.entry)}`, at: A(1, .5) }); ch.hline({ p: R.sl, from: RK.length, to: RK.length + 10, c: C.bear, label: `STOP ${E.f2(R.sl)}`, ly: 18, at: A(1, 1.5) }); ch.question({ i: RK.length + 11, at: A(4, 2), t: 'UNKNOWN' }); }
      }),
      L.calc({
        label: 'WIN RATE & EXPECTANCY', kicker: 'STEP 4 · WIN RATE & EXPECTANCY', title: 'You do not need to win most trades', h: 500, fs: 26, lh: 56,
        cues: Q([['Langkah keempat: kadar kemenangan dan expectancy.', 'Step four: win rate and expectancy.'],
          ['Expectancy ialah purata hasil setiap dagangan dalam jangka panjang: kadar menang darab purata untung, tolak kadar kalah darab purata rugi.', 'Expectancy is the average result per trade over the long run: win rate times average win, minus loss rate times average loss.'],
          [`Andaian ilustrasi: kadar menang ${X.w1 * 100} peratus, untung ${RMi(R.reward)}, rugi ${RMi(R.risk)}. Expectancy ialah ${RMi(80)} tolak ${RMi(60)}, iaitu tambah ${RMi(X.e1)} setiap dagangan, sebelum kos.`, `An illustrative assumption: a ${X.w1 * 100} percent win rate, wins of ${RMi(R.reward)}, losses of ${RMi(R.risk)}. Expectancy is ${RMi(80)} minus ${RMi(60)}, which is plus ${RMi(X.e1)} per trade, before costs.`],
          [`Pada kadar menang ${X.w2 * 100} peratus, expectancy menjadi negatif ${RMi(Math.abs(X.e2))}. Titik pulang modal untuk nisbah 1 berbanding 2 ialah kira-kira ${X.be} peratus.`, `At a ${X.w2 * 100} percent win rate, expectancy becomes minus ${RMi(Math.abs(X.e2))}. The breakeven win rate for a one-to-two ratio is about ${X.be} percent.`],
          ['Ini andaian, bukan statistik sebenar. Kadar menang anda hanya diketahui daripada jurnal anda sendiri, selepas banyak dagangan.', 'These are assumptions, not real statistics. Your own win rate is only known from your own journal, after many trades.']]),
        ptitle: 'ILLUSTRATIVE ASSUMPTIONS · NOT REAL STATISTICS · BEFORE COSTS', lines: [{ t: 'E = (Win% × Avg win) − (Loss% × Avg loss)', k: 1 }, { t: `40% win:  0.40 × 200 − 0.60 × 100 = 80 − 60 = <span style="color:#26a69a">+RM${X.e1}</span>`, k: 2 }, { t: `30% win:  0.30 × 200 − 0.70 × 100 = 60 − 70 = <span style="color:#ef5350">−RM${Math.abs(X.e2)}</span>`, k: 3 }, { t: `Breakeven at 1:2 = 1 ÷ (1 + 2) = <span class="em">${X.be}%</span>`, k: 3, d: 3 }],
        side: { kicker: 'KEY POINTS', title: 'RR and win rate work together', items: [{ t: 'Higher RR → lower win rate needed', c: C.bull, k: 3, d: 5 }, { t: 'Assumed numbers only', c: C.bear, k: 4 }, { t: 'Measure yours in a journal', c: C.amber, k: 4, d: 2.5 }] }
      }),
      L.calc({
        label: 'LOSING STREAKS', kicker: 'WHY SMALL RISK MATTERS', title: 'Ten losses in a row — 1% versus 5%', h: 440, fs: 28, lh: 60,
        cues: Q([['Kenapa risiko yang kecil penting? Lihat siri kerugian.', 'Why does small risk matter? Look at a losing streak.'],
          [`Sepuluh kerugian berturut-turut pada satu peratus modal semasa setiap kali: akaun turun kira-kira ${SK.a} peratus. Masih boleh dipulihkan.`, `Ten losses in a row at one percent of current capital each time: the account falls by about ${SK.a} percent. Still recoverable.`],
          [`Pada lima peratus setiap dagangan: akaun turun kira-kira ${SK.b} peratus. Untuk kembali ke paras asal, anda perlu untung kira-kira ${SK.rec} peratus.`, `At five percent per trade: the account falls by about ${SK.b} percent. To get back to the start, you would need a gain of about ${SK.rec} percent.`],
          ['Siri kerugian boleh berlaku walaupun pada strategi yang baik. Risiko kecil membolehkan anda terus berada dalam permainan.', 'Losing streaks can happen even with a good strategy. Small risk keeps you in the game.']]),
        ptitle: 'ARITHMETIC ILLUSTRATION · COMPOUNDED ON CURRENT CAPITAL', lines: [{ t: `1% × 10 losses:  1 − 0.99¹⁰ = <span class="em">−${SK.a}%</span>`, k: 1 }, { t: `5% × 10 losses:  1 − 0.95¹⁰ = <span style="color:#ef5350">−${SK.b}%</span>`, k: 2 }, { t: `Recovery needed: 1 ÷ 0.95¹⁰ − 1 = <span style="color:#ef5350">+${SK.rec}%</span>`, k: 2, d: 3.5 }],
        side: { kicker: 'LESSON', title: 'Stay in the game', items: [{ t: 'Streaks happen to good strategies', c: C.amber, k: 3 }, { t: 'Losses compound against you', c: C.bear, k: 3, d: 2 }, { t: 'Keep risk small and constant', c: C.bull, k: 3, d: 3.5 }] }
      }),
      L.cards({
        label: 'ORDER TYPES', kicker: 'EXECUTION · ORDER TYPES', title: 'Four basic order instructions', cols: 2, h: 200, tfs: 28, bfs: 21,
        cues: Q([['Sekarang pelaksanaan. Empat arahan pesanan asas.', 'Now execution. Four basic order instructions.'],
          ['Pesanan pasaran, atau market order: dilaksanakan segera pada harga terbaik yang ada. Pantas, tetapi harga tidak dijamin.', 'A market order: executed immediately at the best available price. Fast, but the price is not guaranteed.'],
          ['Pesanan had, atau limit order: anda menetapkan harga maksimum untuk beli, atau minimum untuk jual. Harga dikawal, tetapi pesanan mungkin tidak dilaksanakan.', 'A limit order: you set the maximum price to buy, or the minimum to sell. The price is controlled, but the order may not be filled.'],
          ['Stop-loss: arahan untuk keluar apabila harga mencapai paras kerugian yang dirancang. Take profit: arahan untuk keluar pada paras sasaran.', 'A stop-loss: an instruction to exit when price reaches the planned loss level. A take profit: an instruction to exit at the target level.'],
          ['Penting: sama ada stop-loss atau take profit boleh diletakkan sebagai pesanan automatik bergantung pada platform anda. Jika tidak, anda mesti melaksanakannya sendiri dengan disiplin.', 'Important: whether a stop-loss or take profit can be placed as an automatic order depends on your platform. If not, you must execute it yourself, with discipline.'],
          ['Dan stop-loss boleh dilaksanakan pada harga yang lebih teruk jika harga gap.', 'And a stop can fill at a worse price if price gaps.']]),
        cards: [{ t: 'Market order', b: 'Fills now at the best available price · speed over price · price not guaranteed', c: C.amber, k: 1 }, { t: 'Limit order', b: 'You set the price (max to buy, min to sell) · price over speed · may not fill', c: C.elec, k: 2 }, { t: 'Stop loss', b: 'Exit at the planned loss level · can fill worse on a gap', c: C.bear, k: 3 }, { t: 'Take profit', b: 'Exit at the planned target level', c: C.bull, k: 3, d: 2.5 }],
        note: { t: 'Availability of automatic stop and take-profit orders depends on your platform — check its official documentation.', k: 4 }
      }),
      L.table({
        label: 'ORDER BOOK', kicker: 'EXECUTION · BID, ASK & THE ORDER BOOK', title: 'Reading a (fictional) order book', fs: 22,
        cues: Q([['Seterusnya, buku pesanan. Ini contoh fiksyen.', 'Next, the order book. This is a fictional example.'],
          ['Bid ialah harga yang pembeli sanggup bayar. Ask, atau offer, ialah harga yang penjual mahu. Bid terbaik di sini 1.49, ask terbaik 1.50.', 'The bid is the price buyers are willing to pay. The ask, or offer, is the price sellers want. The best bid here is 1.49, the best ask 1.50.'],
          [`Perbezaannya ialah spread: ${E.RM(OB.spread)}, iaitu satu tick dalam contoh ini. Saham yang kurang cair biasanya mempunyai spread yang lebih lebar.`, `The difference is the spread: ${E.RM(OB.spread)}, one tick in this example. Less liquid stocks usually have wider spreads.`],
          ['Kuantiti pada setiap paras menunjukkan kedalaman. Hanya 1,200 unit tersedia pada ask terbaik. Ini penting untuk pesanan yang lebih besar.', 'The quantity at each level shows depth. Only 1,200 units are available at the best ask. This matters for larger orders.']]),
        cols: ['Side', 'Price (RM)', 'Quantity (units)', 'Meaning'], colw: ['16%', '20%', '24%', '40%'], colColor: [null, '#e8b44c', null, null],
        rows: [['ASK', E.f2(asks[0][0]), fmt(asks[0][1]), 'Sellers further away'], ['ASK', E.f2(asks[1][0]), fmt(asks[1][1]), ''], ['ASK · best', E.f2(asks[2][0]), fmt(asks[2][1]), 'Lowest price sellers accept'], ['BID · best', E.f2(bids[0][0]), fmt(bids[0][1]), 'Highest price buyers pay'], ['BID', E.f2(bids[1][0]), fmt(bids[1][1]), ''], ['BID', E.f2(bids[2][0]), fmt(bids[2][1]), 'Buyers further away']],
        rowK: [[1, 3], [1, 2.5], [1, 0], [1, 1.5], [3, 0], [3, .5]],
        note: { t: `Spread = 1.50 − 1.49 = ${E.f2(OB.spread)} · FICTIONAL ORDER BOOK · NOT REAL MARKET DATA`, k: 2 }
      }),
      L.calc({
        label: 'FILLS & PARTIAL EXECUTION', kicker: 'EXECUTION · FILLS', title: 'Market vs limit order on the same book', h: 470, fs: 26, lh: 56,
        cues: Q([['Apa berlaku jika kita mahu membeli 2,000 unit dengan buku pesanan ini?', 'What happens if we want to buy 2,000 units with this order book?'],
          [`Dengan market order: 1,200 unit diisi pada 1.50, dan baki 800 unit pada 1.51. Jumlah ${RMi(OB.tot)}, purata kira-kira ${OB.avg}. Itu slippage: lebih tinggi daripada ask terbaik yang anda lihat.`, `With a market order: 1,200 units fill at 1.50, and the remaining 800 units at 1.51. The total is ${RMi(OB.tot)}, an average of about ${OB.avg}. That is slippage: higher than the best ask you saw.`],
          ['Dengan limit order pada 1.50: 1,200 unit diisi, dan 800 unit menunggu dalam barisan. Ini pelaksanaan separa, atau partial execution.', 'With a limit order at 1.50: 1,200 units fill, and 800 units wait in the queue. This is partial execution.'],
          ['Selepas setiap pesanan, semak pengesahan: kuantiti yang dilaksanakan, harga, dan baki. Jangan anggap pesanan telah diisi sepenuhnya. Sesuaikan stop-loss dengan kuantiti sebenar.', 'After every order, check the confirmation: the quantity executed, the price, and any balance. Never assume the order was fully filled. Match your stop-loss to the actual quantity.']]),
        ptitle: 'FICTIONAL ORDER BOOK · BUY 2,000 UNITS', lines: [{ t: 'Market:  1,200 × 1.50 = 1,800.00', k: 1 }, { t: `           800 × 1.51 = ${fmt(OB.f2)}.00`, k: 1, d: 2 }, { t: `         total ${fmt(OB.tot)} · avg <span style="color:#ef5350">${OB.avg}</span> → slippage`, k: 1, d: 4 }, { t: 'Limit 1.50: 1,200 filled · <span class="em">800 queued</span>', k: 2 }, { t: '         → partial execution', k: 2, d: 2 }],
        side: { kicker: 'CONFIRMATION', title: 'Always check', items: [{ t: 'Quantity executed', c: C.amber, k: 3, d: 1 }, { t: 'Executed price', c: C.amber, k: 3, d: 2 }, { t: 'Outstanding balance', c: C.amber, k: 3, d: 3 }, { t: 'Stop sized to actual fill', c: C.bear, k: 3, d: 4.5 }] }
      }),
      L.sop({
        label: 'EXECUTION CHECKLIST', kicker: 'EXECUTION · BEFORE YOU SEND', title: 'Order checklist — generic, not any broker\'s screen', cols: 2, fs: 23, h: 84,
        cues: Q([['Sebelum menghantar pesanan, gunakan senarai semak umum ini. Ia bukan skrin mana-mana broker.', 'Before sending an order, use this generic checklist. It is not any broker\'s screen.'],
          ['Satu, kod saham yang betul. Dua, beli atau jual. Tiga, jenis pesanan: market atau limit.', 'One, the correct stock code. Two, buy or sell. Three, the order type: market or limit.'],
          ['Empat, harga. Lima, kuantiti, dalam lot papan. Enam, tempoh sah pesanan, mengikut pilihan yang ditawarkan platform anda.', 'Four, the price. Five, the quantity, in board lots. Six, the order validity, according to the options your platform offers.'],
          ['Tujuh, stop-loss dan sasaran sudah ditulis. Lapan, semak skrin pengesahan sebelum menghantar, dan semak notis pelaksanaan selepas itu.', 'Seven, the stop-loss and target are already written down. Eight, review the confirmation screen before sending, and check the execution notice afterwards.']]),
        steps: [{ t: 'Correct stock code', k: 1 }, { t: 'Buy or sell', k: 1, d: 2 }, { t: 'Order type · market / limit', k: 1, d: 3.5 }, { t: 'Price', k: 2 }, { t: 'Quantity in board lots', k: 2, d: 1.5 }, { t: 'Validity · per platform options', k: 2, d: 3.5 }, { t: 'Stop & target written down', k: 3, hl: true }, { t: 'Review confirmation · check fills', k: 3, d: 3, hl: true }],
        note: { t: 'Generic checklist for education · field names and options differ between platforms.', k: 0, d: 2 }
      }),
      L.statement({
        label: 'FROM PLAN TO PLATFORM', kicker: 'FROM PLAN TO PLATFORM', fs: 54, text: 'A plan only matters<br>once it is executed correctly.',
        cues: Q([['Selepas anda mempunyai trading plan, langkah seterusnya ialah memahami bagaimana untuk melaksanakan pesanan saham melalui platform equity yang sesuai.', 'Once you have a trading plan, the next step is understanding how to execute share orders through a suitable equity platform.'],
          ['Di Malaysia, Phillip Capital Sdn Bhd menyediakan perkhidmatan dan kemudahan dagangan melalui ekosistem POEMS dan platform equity berkaitan.', 'In Malaysia, Phillip Capital Sdn Bhd provides trading services and facilities through the POEMS ecosystem and related equity platforms.'],
          ['Untuk platform, kos dan syarat akaun semasa, rujuk sumber rasmi. Dalam modul ini, TradingView digunakan untuk analisis sahaja.', 'For current platforms, costs and account terms, refer to the official sources. In this module, TradingView is used for analysis only.']]),
        subs: [{ t: 'In Malaysia: Phillip Capital Sdn Bhd · POEMS ecosystem & related equity platforms', k: 1 }, { t: 'Current platforms, costs & account terms: refer to official sources · phillip.com.my', k: 2 }, { t: 'In this module, TradingView is used for analysis only.', k: 2, d: 3 }]
      }),
      L.flow({
        label: 'POST-MARKET REVIEW', kicker: 'POST-MARKET REVIEW', title: 'After the close: review, record, refine', per: 4, bh: 140, y0: 220,
        cues: Q([['Selepas pasaran ditutup, semakan selepas pasaran.', 'After the market closes, the post-market review.'],
          ['Satu, rekod setiap dagangan dalam jurnal. Dua, bandingkan pelaksanaan dengan pelan: entry, stop, saiz dan keluar.', 'One, record every trade in the journal. Two, compare the execution with the plan: entry, stop, size and exit.'],
          ['Tiga, catat emosi dan kesilapan, contohnya FOMO, mengejar harga, atau memindahkan stop. Empat, kemas kini watchlist untuk esok.', 'Three, note emotions and mistakes, for example FOMO, chasing, or moving a stop. Four, update the watchlist for tomorrow.'],
          ['Semakan ini mengambil masa yang singkat, tetapi inilah cara anda memperbaiki proses.', 'This review takes little time, but it is how you improve your process.']]),
        steps: [{ t: 'Record trades', s: 'JOURNAL · EVERY TRADE', c: C.amber, k: 1 }, { t: 'Plan vs execution', s: 'ENTRY · STOP · SIZE · EXIT', c: C.elec, k: 1, d: 3 }, { t: 'Emotions & mistakes', s: 'FOMO · CHASING · MOVED STOP', c: C.bear, k: 2 }, { t: 'Update watchlist', s: 'READY FOR TOMORROW', c: C.bull, k: 2, d: 4 }]
      }),
      E.record({
        label: 'JOURNAL ENTRY', kicker: 'POST-MARKET REVIEW · JOURNAL', title: 'A losing trade with a good process', ptitle: 'FICTIONAL EDUCATIONAL EXAMPLE · BEFORE COSTS', ncol: 2, h: 540, lh: 80,
        cues: Q([['Contoh rekod jurnal fiksyen.', 'A fictional journal entry.'],
          [`Pelan: pullback, entry ${E.RM(J.plan)}, stop ${E.RM(J.sl)}, ${fmt(J.sh)} saham. Pesanan sebenar diisi pada ${E.RM(J.act)}, iaitu slippage satu tick.`, `The plan: a pullback, entry ${E.RM(J.plan)}, stop ${E.RM(J.sl)}, ${fmt(J.sh)} shares. The actual order filled at ${E.RM(J.act)}, one tick of slippage.`],
          [`Harga jatuh dan stop-loss dilaksanakan pada ${E.RM(J.sl)}. Kerugian ${RMi(J.loss)}, iaitu ${J.R}R sebelum kos. Slippage menambah kerugian.`, `Price fell and the stop-loss was executed at ${E.RM(J.sl)}. The loss was ${RMi(J.loss)}, which is ${J.R} R before costs. Slippage added to the loss.`],
          ['Tetapi pelan diikuti: saiz betul, stop tidak dipindahkan. Gred proses: A. Pengajaran: gunakan limit order untuk mengawal harga entry.', 'But the plan was followed: correct size, the stop was not moved. Process grade: A. The lesson: use a limit order to control the entry price.']]),
        rows: [['Stock', 'MNO (fictional)', null, 0, .5], ['Setup', 'Pullback', '#e8b44c', 1], ['Planned entry', E.RM(J.plan), null, 1, 1], ['Actual fill', `${E.RM(J.act)} · +1 tick`, '#ef5350', 1, 3], ['Stop', E.RM(J.sl), '#ef5350', 1, 2],
          ['Shares', fmt(J.sh), null, 1, 2.5], ['Result', `−${RMi(J.loss)} · −${J.R}R`, '#ef5350', 2, 1], ['Plan followed', 'Yes', '#26a69a', 3], ['Process grade', 'A', '#26a69a', 3, 1.5], ['Lesson', 'Limit order for entry', '#5b8def', 3, 3]]
      }),
      L.table({
        label: 'PROCESS VS OUTCOME', kicker: 'POST-MARKET REVIEW · GRADING', title: 'Judge the process, not one result', fs: 23,
        cues: Q([['Bagaimana menilai dagangan? Pisahkan proses daripada hasil.', 'How do you judge a trade? Separate the process from the outcome.'],
          ['Proses baik dan untung: diperoleh dengan betul. Proses baik tetapi rugi: kos menjalankan perniagaan. Ia boleh diterima.', 'Good process and a win: earned correctly. Good process but a loss: the cost of doing business. It is acceptable.'],
          ['Proses buruk tetapi untung: paling berbahaya, kerana nasib mengukuhkan tabiat buruk. Proses buruk dan rugi: betulkan segera.', 'Bad process but a win: the most dangerous, because luck reinforces bad habits. Bad process and a loss: fix it immediately.']]),
        cols: ['', 'Win', 'Loss'], colw: ['24%', '38%', '38%'], colColor: [null, '#26a69a', '#ef5350'],
        rows: [['Good process', 'Earned · repeat it', 'Cost of business · accept it'], ['Bad process', 'Dangerous · luck reinforces habits', 'Fix it immediately']],
        rowK: [[1, 0], [2, 0]]
      }),
      L.statement({
        label: 'PROCESS OVER PROFIT', kicker: 'THE PRINCIPLE', fs: 96, text: 'PROCESS<br>OVER PROFIT',
        cues: Q([['Ini prinsip utama modul ini: proses mengatasi keuntungan.', 'This is the core principle of this module: process over profit.'],
          ['Anda tidak mengawal hasil satu dagangan. Anda mengawal persediaan, saiz, pelaksanaan dan semakan.', 'You do not control the outcome of one trade. You control the preparation, the size, the execution and the review.'],
          ['Proses yang konsisten, diulang merentasi banyak dagangan, adalah satu-satunya perkara yang boleh diperbaiki.', 'A consistent process, repeated across many trades, is the only thing you can improve.']]),
        subs: [{ t: 'You control preparation, size, execution and review — not the outcome of one trade.', k: 1 }, { t: 'Screen → Review → Analyse → Watchlist → Execute → Review', k: 2 }]
      }),
      L.summary({
        title: 'Risk, execution & review — what to remember', size: 26,
        points: [{ t: 'Risk per trade: capital × chosen % (e.g. RM10,000 × 1% = RM100)', s: { t: 'Risiko setiap dagangan: modal darab peratus pilihan, contohnya RM10,000 darab 1 peratus bersamaan RM100.', en: 'Risk per trade: capital times your chosen percentage, for example RM10,000 times 1 percent equals RM100.' } },
          { t: 'Shares = RM risk ÷ risk per share · round down to board lots', s: { t: 'Bilangan saham: risiko RM dibahagi risiko sesaham, dibundarkan ke bawah kepada lot papan.', en: 'Shares equal RM risk divided by risk per share, rounded down to board lots.' } },
          { t: 'RR and win rate together decide expectancy', s: { t: 'Nisbah risk-to-reward dan kadar menang bersama-sama menentukan expectancy.', en: 'The risk-to-reward ratio and the win rate together decide expectancy.' } },
          { t: 'Check every confirmation · watch for partial fills', s: { t: 'Semak setiap pengesahan, dan awasi pelaksanaan separa.', en: 'Check every confirmation, and watch for partial fills.' } },
          { t: 'Journal daily · process over profit', s: { t: 'Tulis jurnal setiap hari. Proses mengatasi keuntungan.', en: 'Keep a journal every day. Process over profit.' } }]
      }),
      L.kc({
        qs: [{ q: 'Capital RM20,000 · risk 0.5% · entry RM2.00 · stop RM1.90. Shares?', a: 'Risk RM100 ÷ 0.10 = 1,000 shares = 10 lots (before costs).', qs: { t: 'Soalan satu. Modal RM20,000, risiko setengah peratus, entry RM2.00, stop RM1.90. Berapa saham?', en: 'Question one. Capital is RM20,000, risk is half a percent, entry RM2.00 and stop RM1.90. How many shares?' }, as: { t: 'Risiko RM100, dibahagi 0.10, bersamaan 1,000 saham, iaitu 10 lot, sebelum kos.', en: 'Risk is RM100, divided by 0.10, which equals 1,000 shares, or 10 lots, before costs.' } },
          { q: 'RR 1:2 · win rate 35%. Positive expectancy before costs?', a: 'Yes, slightly: 0.35 × 2 − 0.65 × 1 = +0.05R per trade.', qs: { t: 'Soalan dua. Nisbah 1 berbanding 2, kadar menang 35 peratus. Adakah expectancy positif sebelum kos?', en: 'Question two. A one-to-two ratio and a 35 percent win rate. Is expectancy positive before costs?' }, as: { t: 'Ya, sedikit: 0.35 darab 2, tolak 0.65 darab 1, bersamaan tambah 0.05R setiap dagangan.', en: 'Yes, slightly: 0.35 times 2, minus 0.65 times 1, equals plus 0.05 R per trade.' } },
          { q: 'You won, but you moved your stop to do it. Good trade?', a: 'No — bad process with a lucky win. Grade the process.', qs: { t: 'Soalan tiga. Anda untung, tetapi anda memindahkan stop-loss. Adakah ini dagangan yang baik?', en: 'Question three. You won, but you moved your stop to do it. Was it a good trade?' }, as: { t: 'Tidak. Proses buruk dengan kemenangan bernasib baik. Nilai prosesnya.', en: 'No. It was a bad process with a lucky win. Grade the process.' } }]
      }),
      E.map({ cur: '4.5C', say: ['Ini melengkapkan Modul 4: daripada screener, rutin hujung minggu, analisis, watchlist dan pelaksanaan, hingga semakan selepas pasaran.', 'This completes Module 4: from the screener, the weekend routine, analysis, the watchlist and execution, through to the post-market review.'] }),
      L.refs({ items: [E.REF.elder, E.REF.minervini, E.REF.bursa, E.REF.pcsb, E.REF.tvHelp] }),
      E.disclaimer({}),
      E.closing({ next: 'Module 4 complete · Pro Style & Strategy' })
    ]
  });
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
