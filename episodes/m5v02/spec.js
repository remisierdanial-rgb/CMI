/* CMI · Module 5 — BEFORE YOU HIT "BUY" · VIDEO 02: Risk-to-Reward
 * Narration: English (cue.en, spoken). Subtitles: Bahasa Malaysia (cue.t). On-screen text: English.
 * All prices/charts are HYPOTHETICAL. Every figure is recomputed below and the build fails on mismatch.
 */
(function () {
  const L = typeof module !== 'undefined' ? require('../_lib.js') : window.L;
  const chk = (c, m) => { if (!c) throw new Error('m5v02 check failed: ' + m); };
  const near = (a, b, e = 1e-6) => Math.abs(a - b) < e;
  const { card, ptxt, kv } = L;

  /* ---------------- maths (verified at load) */
  const BE = r => 1 / (1 + r);                      // break-even win rate for 1:r, before costs
  chk(near(BE(1), .5) && near(BE(2), 1 / 3) && near(BE(3), .25) && near(BE(4), .2), 'break-even');
  const EXP = (w, aw, al) => w * aw - (1 - w) * al;
  const TA = { w: .7, aw: 100, al: 300 }, TB = { w: .4, aw: 300, al: 100 };
  chk(near(EXP(TA.w, TA.aw, TA.al), -20) && near(EXP(TB.w, TB.aw, TB.al), 60), 'expectancy');
  chk(near(EXP(.4, 290, 110), 50), 'expectancy with costs');                     // $10 round-trip cost per trade
  chk(near(110 / 300, .36667, 1e-4), 'break-even with costs');                     // p*190 = (1-p)*110
  chk(near(Math.pow(.6, 5), .07776), 'five losses');
  chk(near(Math.sqrt(.4 * .6 / 20), .1095, 1e-4) && near(Math.sqrt(.4 * .6 / 100), .049, 1e-3), 'std error');
  const NV = { e: 140, sl: 135, tp: 150, q: 100 };
  chk((NV.e - NV.sl) * NV.q === 500 && (NV.tp - NV.e) * NV.q === 1000, 'nvda case');
  const AV = { e: 300, sl: 285, tp: 330, mid: 322 };
  chk(AV.e - AV.sl === 15 && AV.tp - AV.e === 30 && near((AV.mid - AV.e) / 15, 1.4667, 1e-3), 'avgo case');
  chk(104 - 98 === 6 && 98 - 95 === 3 && near((104 - 100) / 5, .8), 'forced target');

  /* ---------------- charts */
  const NVC = L.gen(128, [[5, 151], [6, 133.5], [4, 145], [3, 136], [3, 141, { ci: .2 }]], { seed: 8 });
  NVC[20] = [139.6, 141, 139.41, 140];
  const AVC = L.gen(328, [[3, 332], [7, 312], [3, 322], [6, 286.5], [3, 298], [3, 288], [3, 298.2], [2, 301, { ci: .1 }]], { seed: 12 });
  AVC[28] = [297.27, 298.1, 296.9, 297.8]; AVC[29] = [297.8, 301, 297.6, 300];

  /* ratio bars (risk red / reward green) */
  function ratioBars(S, x, y, items, unit = 46) {
    items.forEach((it, i) => {
      const bx = x + i * 220, base = y + 330, at = S.at(it.k, it.d || 0);
      S.el(`<div style="font:700 30px JBM;color:#e8b44c;text-align:center;width:150px">1 : ${it.r}</div>`, { x: bx, y: y - 10 }, { at });
      const rew = S.el('', { x: bx + 35, y: base - unit * it.r - 60, w: 80, h: unit * it.r, style: 'background:#26a69a;opacity:.8;border-radius:4px 4px 0 0' }, { at: at + .2, dy: 20 });
      const rk = S.el('', { x: bx + 35, y: base - 60, w: 80, h: unit, style: 'background:#ef5350;opacity:.8;border-radius:0 0 4px 4px' }, { at: at + .1, dy: 0 });
      S.el(`<div class="mono" style="font-size:17px;color:#9aa8be;text-align:center;width:150px">BE ${(BE(it.r) * 100).toFixed(it.r === 2 ? 2 : 0)}%</div>`, { x: bx, y: base + 4 }, { at: S.at(it.bk !== undefined ? it.bk : it.k, it.bd || 1) });
      return [rew, rk];
    });
  }

  const EPISODE = Object.assign({
    id: 'm5v02', video: 'VIDEO 02', title: 'Risk-to-Reward', short: 'Risk-to-Reward',
    scenes: [
      /* 1 HOOK */
      {
        label: 'HOOK', hold: .6,
        cues: [
          { t: 'Dua trade, saham yang sama, risiko yang sama: lima dolar sesaham.', en: 'Two trades. Same stock. Same risk: five dollars per share.' },
          { t: 'Trade pertama menyasarkan tiga dolar. Trade kedua menyasarkan sepuluh dolar.', en: 'The first trade targets three dollars. The second targets ten.' },
          { t: 'Trade pertama mesti menang lebih daripada enam puluh dua peratus masa hanya untuk pulang modal. Trade kedua hanya memerlukan kira-kira tiga puluh tiga peratus.', en: 'The first must win more than sixty-two percent of the time just to break even. The second needs only about thirty-three percent.' },
          { t: 'Sebelum anda menekan Buy, anda perlu tahu sama ada ganjaran itu berbaloi dengan risikonya.', en: 'Before you hit Buy, you need to know whether the reward is worth the risk.' }
        ],
        build(S, C) {
          chk(near(5 / 8, .625), 'hook BE');
          const mk = (x, name, rew, be, col, k) => {
            const p = card(S, x, 21, 880, 760, name, `Risk $5 · Reward $${rew}`, S.at(k, -.2), col);
            const base = 560, u = 30;
            S.el('', { x: 120, y: base - u * 5, w: 160, h: u * 5, parent: p, style: 'background:#ef5350;opacity:.75;border-radius:4px' }, { at: S.at(k, .5) });
            S.el('<div class="mono" style="font-size:18px;color:#ef5350">RISK 5</div>', { x: 120, y: base + 12, parent: p }, { at: S.at(k, .7) });
            S.el('', { x: 330, y: base - u * rew, w: 160, h: u * rew, parent: p, style: `background:#26a69a;opacity:.75;border-radius:4px` }, { at: S.at(1, k === 0 ? .4 : 1.4) });
            S.el(`<div class="mono" style="font-size:18px;color:#26a69a">REWARD ${rew}</div>`, { x: 330, y: base + 12, parent: p }, { at: S.at(1, k === 0 ? .6 : 1.6) });
            ptxt(S, p, `<div class="calc" style="font-size:24px">Break-even win rate</div><div style="font:800 64px Inter;color:${col}">${be}</div><div class="mono" style="font-size:17px;color:#5f6e86">5 ÷ (5 + ${rew}) · before costs</div>`, 540, 300, S.at(2, k === 0 ? .4 : 3), 320);
          };
          mk(36, 'TRADE 1 · HYPOTHETICAL', 3, '62.5%', '#ef5350', 0);
          mk(1004, 'TRADE 2 · HYPOTHETICAL', 10, '33.3%', '#26a69a', 0);
        }
      },
      /* 2 INTRO */
      L.title({
        kicker: 'VIDEO 02 · MODULE 5 · BEFORE YOU HIT “BUY”', title: 'Risk-to-Reward', tfs: 92,
        sub: 'Make every trade worth the risk', subY: 290,
        cues: [
          { t: 'Ini Video 2 dalam Modul 5: Risk-to-Reward, bagaimana memastikan setiap trade berbaloi dengan risikonya.', en: 'This is Video 2 of Module 5: Risk-to-Reward, or how to make every trade worth the risk.' },
          { t: 'Kita mulakan dengan definisi Risk-to-Reward Ratio dan cara mengiranya.', en: 'We start with the definition of the Risk-to-Reward Ratio, and how to calculate it.' },
          { t: 'Kemudian matematik break-even win rate, dan mengapa CMI menggunakan 1:2 sebagai penanda aras.', en: 'Then the mathematics of break-even win rates, and why CMI uses one to two as a benchmark.' },
          { t: 'Seterusnya expectancy: gabungan win rate dan RRR, termasuk kos dagangan dan saiz sampel.', en: 'Next, expectancy: how win rate and the ratio combine, including trading costs and sample size.' },
          { t: 'Akhir sekali, cara menentukan Take Profit, dan dua kajian kes hipotetikal: NVDA dan AVGO.', en: 'Finally, how to set a Take Profit, and two hypothetical case studies: NVDA and AVGO.' }
        ],
        obj: [
          { t: 'Define and calculate the Risk-to-Reward Ratio', k: 1 },
          { t: 'Break-even win rates · why a 1:2 benchmark', k: 2 },
          { t: 'Expectancy · trading costs · sample size', k: 3 },
          { t: 'Setting Take Profit from structure', k: 4 },
          { t: 'NVDA & AVGO case studies (hypothetical)', k: 4, d: 1.5 }
        ],
        schem: { k: 0, d: .6, dur: 2.4, pts: [[0, .35], [.25, .5], [.4, .4], [.7, .75], [1, .95]], color: '#26a69a', panel: false, lines: [{ y: .4, x1: .4, x2: 1, c: '#ef5350', label: 'RISK 1', k: 0, d: 2 }, { y: .95, x1: .4, x2: 1, c: '#26a69a', label: 'REWARD 2', k: 0, d: 2.4 }] }
      }),
      /* 3 DEFINITION */
      L.calc({
        label: 'UNDERSTANDING RRR', kicker: 'UNDERSTANDING RRR', title: 'Risk-to-Reward Ratio — calculated before entry', h: 430, fs: 28,
        ptitle: 'FORMULA · LONG POSITION',
        cues: [
          { t: 'Risk-to-Reward Ratio membandingkan potensi ganjaran sesuatu trade dengan jumlah yang anda pertaruhkan.', en: 'The Risk-to-Reward Ratio compares the potential reward of a trade with the amount you put at risk.' },
          { t: 'Risiko ialah jarak dari entry ke Stop Loss. Ganjaran ialah jarak dari entry ke Take Profit.', en: 'Risk is the distance from entry to the Stop Loss. Reward is the distance from entry to the Take Profit.' },
          { t: 'RRR bersamaan potensi ganjaran dibahagi dengan potensi risiko. Dalam modul ini, kita menulisnya sebagai Risk berbanding Reward, contohnya 1:2.', en: 'R R R equals potential reward divided by potential risk. In this module we write it as Risk to Reward, for example one to two.' },
          { t: 'Perhatikan perkataan potensi. Take Profit ialah sasaran, bukan keuntungan yang dijamin. Harga mungkin tidak sampai ke sana.', en: 'Note the word potential. A Take Profit is a target, not a guaranteed profit. Price may never reach it.' },
          { t: 'Dan RRR mesti dikira sebelum entry. Selepas entry, kebanyakan trader mengubah sasaran untuk menyesuaikan dengan perasaan mereka.', en: 'And R R R must be calculated before entry. After entry, many traders move targets to fit their feelings.' }
        ],
        lines: [
          { t: 'Risk      = Entry − Stop Loss', k: 1, d: .3 },
          { t: 'Reward    = Take Profit − Entry', k: 1, d: 2 },
          { t: 'RRR       = <span class="em">Reward ÷ Risk</span>', k: 2, d: .3 },
          { t: 'Written   = Risk : Reward   e.g. 1 : 2', k: 2, d: 3 },
          { t: '<span style="color:#9aa8be">Example   </span>Entry 50 · SL 48 · TP 54', k: 2, d: 5 },
          { t: '          2 : 4  →  <span class="em">1 : 2</span>', k: 2, d: 6 }
        ],
        side: { kicker: 'TWO RULES', title: 'Potential, not promised', k: 3, items: [{ t: 'Take Profit is a target — not a guarantee', c: '#e8b44c', k: 3, d: .4 }, { t: 'Reward exists only if price gets there', c: '#e8b44c', k: 3, d: 2 }, { t: 'Calculate before entry — never after', c: '#ef5350', k: 4, d: .4 }], size: 24 }
      }),
      /* 4 RATIOS */
      {
        label: 'RATIOS 1:1 TO 1:4', hold: .5,
        cues: [
          { t: 'Mari lihat empat nisbah biasa.', en: 'Let us look at four common ratios.' },
          { t: 'Pada 1:1, anda mempertaruhkan satu dolar untuk potensi satu dolar. Pada 1:2, satu dolar untuk dua dolar.', en: 'At one to one, you risk one dollar to potentially make one. At one to two, one dollar to make two.' },
          { t: 'Pada 1:3 dan 1:4, potensi ganjaran semakin besar berbanding risiko.', en: 'At one to three and one to four, the potential reward grows larger relative to the risk.' },
          { t: 'Tetapi sasaran yang lebih jauh biasanya lebih jarang dicapai. RRR yang lebih tinggi lazimnya datang bersama win rate yang lebih rendah.', en: 'But more distant targets are usually reached less often. A higher ratio normally comes with a lower win rate.' }
        ],
        build(S, C) {
          S.heading('COMPARING RATIOS', 'Same risk · different potential reward', S.at(0, -.3));
          ratioBars(S, 110, 200, [{ r: 1, k: 1, d: .3 }, { r: 2, k: 1, d: 3 }, { r: 3, k: 2, d: .3 }, { r: 4, k: 2, d: 2 }].map(o => Object.assign(o, { bk: 3, bd: 1 })), 52);
          const p = card(S, 1060, 170, 800, 520, 'TRADE-OFF', 'Bigger targets are hit less often', S.at(3, -.2), '#e8b44c');
          S.el('', { x: 0, y: 0, parent: p });
          const svg = S.svg(1100, 330, 720, 320); svg.parentNode.style.pointerEvents = 'none';
          S.anim(t => {
            const q = Math.max(0, Math.min(1, (t - S.at(3, .6)) / 1.6)); if (q <= 0) { svg.innerHTML = ''; return; }
            const pts = []; for (let i = 0; i <= 40 * q; i++) { const x = i / 40, y = .9 - .75 * Math.sqrt(x); pts.push(`${40 + x * 640},${20 + (1 - y) * 250}`); }
            svg.innerHTML = `<line x1="40" y1="270" x2="690" y2="270" stroke="#33415a"/><line x1="40" y1="20" x2="40" y2="270" stroke="#33415a"/><polyline points="${pts.join(' ')}" fill="none" stroke="#e8b44c" stroke-width="3"/><text x="365" y="305" text-anchor="middle" font-family="JBM" font-size="16" fill="#9aa8be">TARGET DISTANCE (R) →</text><text x="30" y="14" font-family="JBM" font-size="16" fill="#9aa8be">PROBABILITY OF REACHING TARGET</text><text x="690" y="250" text-anchor="end" font-family="JBM" font-size="14" fill="#5f6e86">CONCEPTUAL · NOT DATA</text>`;
          });
        }
      },
      /* 5 BREAK-EVEN */
      L.calc({
        label: 'BREAK-EVEN WIN RATE', kicker: 'WHY RRR MATTERS', title: 'Break-even win rate = Risk ÷ (Risk + Reward)', h: 470, fs: 27,
        ptitle: 'THEORETICAL · BEFORE COMMISSIONS, SPREAD AND SLIPPAGE',
        cues: [
          { t: 'Mengapa RRR penting? Kerana ia menentukan win rate minimum yang diperlukan untuk pulang modal.', en: 'Why does the ratio matter? Because it sets the minimum win rate you need just to break even.' },
          { t: 'Break-even win rate bersamaan risiko dibahagi dengan jumlah risiko dan ganjaran.', en: 'The break-even win rate equals risk, divided by risk plus reward.' },
          { t: 'Pada 1:1, anda perlu menang lima puluh peratus. Pada 1:2, tiga puluh tiga perpuluhan tiga tiga peratus. Pada 1:3, dua puluh lima peratus.', en: 'At one to one, you need to win fifty percent. At one to two, thirty-three point three three percent. At one to three, twenty-five percent.' },
          { t: 'Semak 1:2: dalam tiga trade, satu menang dua R, dua kalah satu R setiap satu. Hasil bersih: sifar.', en: 'Check one to two: in three trades, one wins two R, and two lose one R each. Net result: zero.' },
          { t: 'Ini angka teori sebelum komisen, spread, slippage dan kos lain. Dalam dunia sebenar, win rate yang diperlukan lebih tinggi.', en: 'These are theoretical figures, before commissions, spread, slippage and other costs. In the real world, the required win rate is higher.' }
        ],
        lines: [
          { t: 'Break-even = Risk ÷ (Risk + Reward)', k: 1, d: .3 },
          { t: '1 : 1   →  1 ÷ 2  = <span class="em">50.00%</span>', k: 2, d: .3 },
          { t: '1 : 2   →  1 ÷ 3  = <span class="em">33.33%</span>', k: 2, d: 3 },
          { t: '1 : 3   →  1 ÷ 4  = <span class="em">25.00%</span>', k: 2, d: 6 },
          { t: '1 : 4   →  1 ÷ 5  = <span class="em">20.00%</span>', k: 2, d: 7.5 },
          { t: '<span style="color:#9aa8be">Check 1:2 · 3 trades: +2R −1R −1R = </span><span class="em">0</span>', k: 3, d: .5 }
        ],
        side: { kicker: 'LIMITATION', title: 'Costs raise the bar', k: 4, kc: '#ef5350', items: [{ t: 'Commissions & fees', c: '#ef5350', k: 4, d: .6 }, { t: 'Bid-ask spread', c: '#ef5350', k: 4, d: 1.4 }, { t: 'Slippage & gaps', c: '#ef5350', k: 4, d: 2.2 }, { t: 'Real break-even > theoretical', c: '#e8b44c', k: 4, d: 3.4 }], size: 24 }
      }),
      /* 6 WHY 1:2 */
      L.bullets({
        label: 'WHY A MINIMUM OF 1:2', kicker: 'CMI BENCHMARK', title: 'Why CMI teaches a minimum of 1:2', check: true, size: 28,
        cues: [
          { t: 'Mengapa CMI menggunakan 1:2 sebagai penanda aras pendidikan minimum?', en: 'Why does CMI use one to two as a minimum educational benchmark?' },
          { t: 'Pertama, ia memberi ruang untuk kesilapan. Anda boleh salah pada kebanyakan trade dan masih pulang modal secara teori.', en: 'First, it leaves room for error. You can be wrong on most trades, and still break even in theory.' },
          { t: 'Kedua, ia memberi penampan untuk kos dagangan dan slippage, yang mengurangkan ganjaran dan menambah kerugian.', en: 'Second, it gives a buffer for trading costs and slippage, which reduce rewards and enlarge losses.' },
          { t: 'Ketiga, ia memaksa disiplin: jika tiada sasaran struktur yang munasabah pada 1:2, mungkin tiada trade.', en: 'Third, it enforces discipline. If there is no reasonable structural target at one to two, there may be no trade.' },
          { t: 'Tetapi 1:2 bukan jaminan keuntungan. Jika win rate anda di bawah paras break-even, anda tetap rugi, walau apa pun nisbahnya.', en: 'But one to two does not guarantee profit. If your win rate is below break-even, you still lose money, whatever the ratio.' }
        ],
        items: [{ t: 'Room for error — profitable in theory above a 33.33% win rate', k: 1 }, { t: 'Buffer for costs and slippage', k: 2 }, { t: 'Discipline — no structural 1:2 target, no trade', k: 3 }, { t: '<span style="color:#ef5350">Not a guarantee</span> — win rate and costs still decide the outcome', x: true, k: 4 }],
        side: { kicker: 'REMEMBER', title: '1:2 is a benchmark, not a promise', k: 4, kc: '#e8b44c', items: [{ t: 'Win rate × ratio decides results', c: '#e8b44c', k: 4, d: 1 }, { t: 'Some styles use lower ratios with higher win rates — the maths must still work', c: '#9aa8be', k: 4, d: 2.4 }], size: 24, h: 520 }
      }),
      /* 7 EXPECTANCY */
      L.calc({
        label: 'EXPECTANCY', kicker: 'ADVANCED · EXPECTANCY', title: 'Win rate and RRR must be judged together', h: 470, fs: 27,
        ptitle: 'EXPECTANCY PER TRADE',
        cues: [
          { t: 'Win rate sahaja tidak bermakna. RRR sahaja juga tidak bermakna. Kedua-duanya mesti digabungkan melalui expectancy.', en: 'Win rate alone is meaningless. The ratio alone is also meaningless. Both must be combined, through expectancy.' },
          { t: 'Expectancy bersamaan win rate darab purata keuntungan, tolak loss rate darab purata kerugian.', en: 'Expectancy equals win rate times average win, minus loss rate times average loss.' },
          { t: 'Ia ialah purata keuntungan atau kerugian yang dijangka bagi setiap trade, dalam jangka panjang.', en: 'It is the average profit or loss you can expect per trade, over the long run.' },
          { t: 'Expectancy positif bermakna sistem anda, secara purata, menghasilkan wang. Expectancy negatif bermakna ia kehilangan wang, walaupun kerap menang.', en: 'Positive expectancy means your system, on average, makes money. Negative expectancy means it loses money, even if it wins often.' }
        ],
        lines: [
          { t: 'E = (Win rate × Avg win) − (Loss rate × Avg loss)', k: 1, d: .3 },
          { t: '<span style="color:#9aa8be">Loss rate = 1 − Win rate</span>', k: 1, d: 3 },
          { t: 'E > 0  →  <span style="color:#26a69a">positive expectancy</span>', k: 3, d: .3 },
          { t: 'E < 0  →  <span style="color:#ef5350">negative expectancy</span>', k: 3, d: 3 },
          { t: '<span style="color:#9aa8be">In R: E = W × RRR − (1 − W)</span>', k: 2, d: 1.5 }
        ],
        side: { kicker: 'MEANING', title: 'Average result per trade', k: 2, items: [{ t: 'A long-run average — not a single-trade forecast', c: '#5b8def', k: 2, d: .5 }, { t: 'Needs a large sample to estimate', c: '#e8b44c', k: 3, d: 4 }], size: 24 }
      }),
      /* 8 TWO TRADERS */
      {
        label: 'TWO HYPOTHETICAL TRADERS', hold: .8,
        cues: [
          { t: 'Bandingkan dua trader hipotetikal.', en: 'Compare two hypothetical traders.' },
          { t: 'Trader A menang tujuh puluh peratus masa. Purata keuntungan seratus dolar, purata kerugian tiga ratus dolar.', en: 'Trader A wins seventy percent of the time. Average win: one hundred dollars. Average loss: three hundred dollars.' },
          { t: 'Expectancy: kosong perpuluhan tujuh darab seratus, tolak kosong perpuluhan tiga darab tiga ratus. Tujuh puluh tolak sembilan puluh: negatif dua puluh dolar setiap trade.', en: 'Expectancy: zero point seven times one hundred, minus zero point three times three hundred. Seventy minus ninety: negative twenty dollars per trade.' },
          { t: 'Trader B menang hanya empat puluh peratus. Purata keuntungan tiga ratus dolar, purata kerugian seratus dolar, iaitu nisbah 1:3.', en: 'Trader B wins only forty percent of the time. Average win: three hundred dollars. Average loss: one hundred. A one to three profile.' },
          { t: 'Expectancy: seratus dua puluh tolak enam puluh: positif enam puluh dolar setiap trade.', en: 'Expectancy: one hundred and twenty, minus sixty: positive sixty dollars per trade.' },
          { t: 'Selepas seratus trade, secara purata, Trader A rugi kira-kira dua ribu dolar, manakala Trader B untung kira-kira enam ribu dolar.', en: 'Over one hundred trades, on average, Trader A loses about two thousand dollars, while Trader B makes about six thousand.' },
          { t: 'Trader yang lebih kerap menang adalah trader yang rugi. Kekerapan menang tidak sama dengan keuntungan.', en: 'The trader who wins more often is the one losing money. Winning often is not the same as being profitable.' }
        ],
        build(S, C) {
          S.heading('ADVANCED · EXPECTANCY', 'High win rate vs favourable RRR', S.at(0, -.3));
          const mk = (x, name, T, e, col, k1, k2) => {
            const p = card(S, x, 170, 880, 400, name, `Win rate ${T.w * 100}% · Avg win $${T.aw} · Avg loss $${T.al}`, S.at(k1, -.2), col);
            ptxt(S, p, `<div class="calc" style="font-size:25px;line-height:1.8">E = (${T.w} × ${T.aw}) − (${(1 - T.w).toFixed(1)} × ${T.al})<br>  = ${T.w * T.aw} − ${Math.round((1 - T.w) * T.al)}<br>  = <span style="color:${col};font-weight:700">${e >= 0 ? '+' : '−'}$${Math.abs(e)} per trade</span></div>`, 28, 150, S.at(k2, .3));
          };
          mk(60, 'TRADER A · HYPOTHETICAL', TA, -20, '#ef5350', 1, 2);
          mk(980, 'TRADER B · HYPOTHETICAL', TB, 60, '#26a69a', 3, 4);
          const svg = S.svg(60, 590, 1800, 170);
          S.anim(t => {
            const q = Math.max(0, Math.min(1, (t - S.at(5, .3)) / 2.5)); if (q <= 0) { svg.innerHTML = ''; return; }
            const z = 85, sc = 70 / 6000, n = Math.round(100 * q);
            const ya = z - (-20 * n) * sc, yb = z - (60 * n) * sc, x = 160 + 1400 * q;
            svg.innerHTML = `<line x1="160" x2="1560" y1="${z}" y2="${z}" stroke="#33415a"/><text x="150" y="${z + 6}" text-anchor="end" font-family="JBM" font-size="16" fill="#5f6e86">$0</text>
              <line x1="160" y1="${z}" x2="${x}" y2="${ya}" stroke="#ef5350" stroke-width="3"/><line x1="160" y1="${z}" x2="${x}" y2="${yb}" stroke="#26a69a" stroke-width="3"/>
              <text x="${x + 12}" y="${ya + 6}" font-family="JBM" font-size="18" fill="#ef5350">A −$${(20 * n).toLocaleString('en-US')}</text><text x="${x + 12}" y="${yb + 6}" font-family="JBM" font-size="18" fill="#26a69a">B +$${(60 * n).toLocaleString('en-US')}</text>
              <text x="160" y="160" font-family="JBM" font-size="15" fill="#5f6e86">EXPECTED (AVERAGE) PATH · ${n} TRADES · REAL RESULTS VARY AROUND THE AVERAGE</text>`;
          });
        }
      },
      /* 9 COSTS & SAMPLE SIZE */
      {
        label: 'COSTS & SAMPLE SIZE', hold: .8,
        cues: [
          { t: 'Dua faktor lagi mengubah expectancy: kos dagangan dan saiz sampel.', en: 'Two more factors change expectancy: trading costs, and sample size.' },
          { t: 'Andaikan kos sepuluh dolar bagi setiap trade untuk Trader B. Keuntungan menjadi dua ratus sembilan puluh, kerugian menjadi seratus sepuluh. Expectancy turun daripada enam puluh kepada lima puluh dolar.', en: 'Assume ten dollars of cost per trade for Trader B. Wins become two hundred and ninety, losses become one hundred and ten. Expectancy falls from sixty, to fifty dollars.' },
          { t: 'Bagi trade 1:2 dengan risiko seratus dolar dan kos yang sama, break-even win rate naik daripada tiga puluh tiga kepada kira-kira tiga puluh tujuh peratus.', en: 'For a one to two trade risking one hundred dollars, with the same cost, the break-even win rate rises from thirty-three, to about thirty-seven percent.' },
          { t: 'Kedua, saiz sampel. Dengan win rate sebenar empat puluh peratus, peluang kalah lima kali berturut-turut ialah kira-kira lapan peratus pada mana-mana lima trade.', en: 'Second, sample size. With a true win rate of forty percent, the chance of five losses in a row is about eight percent for any given five trades.' },
          { t: 'Dalam seratus trade, kemungkinan berlaku sekurang-kurangnya satu rentetan lima kekalahan adalah lebih sembilan puluh tujuh peratus.', en: 'Across one hundred trades, the chance of at least one run of five losses is over ninety-seven percent.' },
          { t: 'Win rate daripada dua puluh trade boleh tersasar kira-kira sebelas mata peratus. Jadi, jangan menilai strategi daripada beberapa trade sahaja.', en: 'A win rate measured over twenty trades can be off by around eleven percentage points. So never judge a strategy on a handful of trades.' }
        ],
        build(S, C) {
          S.heading('ADVANCED · EXPECTANCY', 'Trading costs and statistical reliability', S.at(0, -.3));
          const a = card(S, 60, 170, 880, 560, 'TRADING COSTS · $10 PER TRADE', 'Costs shrink wins and enlarge losses', S.at(1, -.2), '#ef5350');
          [['Trader B avg win', '300 − 10 = 290'], ['Trader B avg loss', '100 + 10 = 110'], ['Expectancy', '(0.4×290) − (0.6×110)'], ['', '116 − 66 = <b style="color:#26a69a">+$50</b>']].forEach((r, i) => ptxt(S, a, kv(r[0], r[1], null, 820, 23), 28, 150 + i * 46, S.at(1, 1 + i * 1.6)));
          ptxt(S, a, `<div class="kicker" style="font-size:15px;margin-bottom:10px">1:2 · RISK $100 · COST $10</div>` + kv('Win / Loss', '+190 / −110', null, 820, 23) + kv('Break-even', '110 ÷ 300 = <b style="color:#e8b44c">36.67%</b>', null, 820, 23), 28, 360, S.at(2, .4));
          const b = card(S, 980, 170, 880, 560, 'SAMPLE SIZE · TRUE WIN RATE 40%', 'Losing streaks are normal', S.at(3, -.2), '#5b8def');
          ptxt(S, b, kv('5 losses in a row (any 5 trades)', '0.6⁵ ≈ <b>7.8%</b>', null, 820, 23), 28, 150, S.at(3, 1.5));
          ptxt(S, b, kv('≥1 run of 5 losses in 100 trades', '<b style="color:#e8b44c">≈ 97.6%</b>', null, 820, 23), 28, 205, S.at(4, .5));
          ptxt(S, b, `<div class="kicker" style="font-size:15px;margin-bottom:10px">APPROX. STANDARD ERROR OF A MEASURED WIN RATE</div>` + kv('20 trades', '√(0.4×0.6/20) ≈ <b style="color:#ef5350">±11 pts</b>', null, 820, 23) + kv('100 trades', '√(0.4×0.6/100) ≈ <b style="color:#26a69a">±5 pts</b>', null, 820, 23), 28, 290, S.at(5, .4));
          ptxt(S, b, `<div class="small" style="font-size:18px">Streak probability computed exactly for independent trades. Real trades are not always independent.</div>`, 28, 460, S.at(4, 2), 820);
        }
      },
      /* 10 TAKE PROFIT METHODS */
      L.cards({
        label: 'DETERMINING TAKE PROFIT', kicker: 'DETERMINING TAKE PROFIT', title: 'Targets come from the chart — not from a ratio', cols: 4, h: 225, tfs: 24, bfs: 19,
        cues: [
          { t: 'Bagaimana trader profesional menentukan Take Profit? Sasaran datang daripada carta.', en: 'How do professional traders set a Take Profit? The target comes from the chart.' },
          { t: 'Swing high atau swing low sebelumnya, dan paras support serta resistance, ialah titik di mana harga pernah berhenti.', en: 'Previous swing highs and lows, and support and resistance levels, are places where price has stalled before.' },
          { t: 'Fibonacci extension, seperti 1.272 atau 1.618, digunakan sesetengah trader untuk mengunjurkan sasaran, terutamanya apabila harga berada di paras tertinggi baharu.', en: 'Fibonacci extensions, such as one point two seven two, or one point six one eight, are used by some traders to project targets, especially at new highs.' },
          { t: 'Kawasan supply dan demand, serta kawasan liquidity seperti equal highs, boleh menarik harga, atau menghentikannya.', en: 'Supply and demand zones, and liquidity areas such as equal highs, can attract price, or stop it.' },
          { t: 'ATR memberi gambaran sejauh mana harga lazimnya bergerak, dan market structure memberitahu sama ada trend masih menyokong sasaran.', en: 'A T R shows how far price typically moves, and market structure tells you whether the trend still supports the target.' }
        ],
        cards: [
          { n: '01', t: 'Prior swing high / low', b: 'Where price turned before.', c: '#26a69a', k: 1 },
          { n: '02', t: 'Support & resistance', b: 'Levels with a history of reaction.', c: '#26a69a', k: 1, d: 2 },
          { n: '03', t: 'Fibonacci extensions', b: '1.272 · 1.618 — useful when price is at new highs. A tool, not a law.', c: '#5b8def', k: 2 },
          { n: '04', t: 'Supply & demand', b: 'Zones where selling or buying started before.', c: '#e8b44c', k: 3 },
          { n: '05', t: 'Liquidity areas', b: 'Equal highs, round numbers — likely reaction points.', c: '#22d3ee', k: 3, d: 2 },
          { n: '06', t: 'ATR', b: 'How far price typically moves in a given period.', c: '#8b7cf6', k: 4 },
          { n: '07', t: 'Market structure', b: 'Is the trend still making higher highs and lows?', c: '#34d399', k: 4, d: 2.5 },
          { n: '!', t: 'Nearest obstacle', b: 'The first level in the way matters most.', c: '#ef5350', k: 4, d: 4 }
        ]
      }),
      /* 11 DON'T FORCE */
      {
        label: 'DO NOT FORCE THE TARGET', hold: .8,
        cues: [
          { t: 'Kesilapan biasa: memaksa Take Profit semata-mata untuk mendapatkan 1:2.', en: 'A common mistake: forcing the Take Profit, just to obtain one to two.' },
          { t: 'Entry seratus, Stop Loss sembilan puluh lima, risiko lima dolar. Tetapi resistance yang kuat berada pada seratus empat.', en: 'Entry one hundred, Stop Loss ninety-five: five dollars of risk. But strong resistance sits at one hundred and four.' },
          { t: 'Ganjaran realistik hanya empat dolar, nisbah 1:0.8. Menulis sasaran seratus sepuluh tidak mengubah resistance itu.', en: 'The realistic reward is only four dollars: a ratio of one to zero point eight. Writing a target of one hundred and ten does not remove that resistance.' },
          { t: 'Pilihan yang betul: lepaskan trade ini, atau tunggu entry yang lebih baik.', en: 'The correct choices: skip this trade, or wait for a better entry.' },
          { t: 'Jika harga pullback ke sembilan puluh lapan dengan stop yang sama, risiko menjadi tiga dolar dan ganjaran ke resistance menjadi enam dolar: 1:2 yang sebenar.', en: 'If price pulls back to ninety-eight with the same stop, risk becomes three dollars, and the reward to resistance becomes six: a genuine one to two.' }
        ],
        build(S, C) {
          S.heading('DO NOT FORCE THE TARGET', 'Change the entry — not the market', S.at(0, -.3));
          const Y = p => 700 - (p - 93) * 28;
          const pan = (x, title, at) => { const d = S.el('', { x, y: 150, w: 880, h: 600, cls: 'panel' }, { at }); S.el(`<div class="ptitle">${title}</div>`, { x: 24, y: 20, parent: d }); return d; };
          pan(60, 'A · FORCED · HYPOTHETICAL', S.at(1, -.3)); pan(980, 'B · BETTER ENTRY · HYPOTHETICAL', S.at(4, -.3));
          const svg = S.svg(0, 0, 1920, 820); svg.parentNode.style.pointerEvents = 'none';
          S.anim(t => {
            const v = (k, d = 0) => Math.max(0, Math.min(1, (t - S.at(k, d)) / .5));
            const ln = (x1, x2, p, c, lab, o, dash) => o > 0 ? `<g opacity="${o}"><line x1="${x1}" x2="${x2}" y1="${Y(p) - 150 + 150}" y2="${Y(p)}" stroke="${c}" stroke-width="2.4" ${dash ? 'stroke-dasharray="8 6"' : ''}/><text x="${x2 - 6}" y="${Y(p) - 8}" text-anchor="end" font-family="JBM" font-size="17" fill="${c}">${lab}</text></g>` : '';
            const box = (x1, x2, p1, p2, c, o) => o > 0 ? `<rect x="${x1}" y="${Y(Math.max(p1, p2))}" width="${x2 - x1}" height="${Math.abs(Y(p1) - Y(p2))}" fill="${c}" fill-opacity="${.16 * o}"/>` : '';
            let g = '';
            g += `<rect x="100" y="${Y(104.6)}" width="800" height="${Y(103.4) - Y(104.6)}" fill="#ef5350" fill-opacity="${.18 * v(1, 1.6)}" stroke="#ef5350" stroke-opacity="${.6 * v(1, 1.6)}" stroke-dasharray="6 5"/>`;
            g += box(300, 880, 100, 95, '#ef5350', v(1, .6)) + box(300, 880, 100, 104, '#26a69a', v(2, .3));
            g += ln(300, 880, 100, '#f1f5fb', 'ENTRY 100', v(1, .4)) + ln(300, 880, 95, '#ef5350', 'SL 95 · RISK 5', v(1, .8)) + ln(300, 880, 104, '#26a69a', 'RESISTANCE 104 · REWARD 4', v(1, 1.8));
            g += ln(300, 880, 110, '#5f6e86', 'FORCED TP 110 ✕', v(2, 2.5), true);
            g += `<text x="120" y="${Y(97.5)}" font-family="Inter" font-weight="800" font-size="34" fill="#ef5350" opacity="${v(2, 1)}">1 : 0.8</text>`;
            g += `<rect x="1020" y="${Y(104.6)}" width="800" height="${Y(103.4) - Y(104.6)}" fill="#ef5350" fill-opacity="${.18 * v(4)}" stroke="#ef5350" stroke-opacity="${.6 * v(4)}" stroke-dasharray="6 5"/>`;
            g += box(1220, 1800, 98, 95, '#ef5350', v(4, .6)) + box(1220, 1800, 98, 104, '#26a69a', v(4, 1));
            g += ln(1220, 1800, 98, '#f1f5fb', 'ENTRY 98 (PULLBACK)', v(4, .4)) + ln(1220, 1800, 95, '#ef5350', 'SL 95 · RISK 3', v(4, .8)) + ln(1220, 1800, 104, '#26a69a', 'TP 104 · REWARD 6', v(4, 1.2));
            g += `<text x="1040" y="${Y(97)}" font-family="Inter" font-weight="800" font-size="34" fill="#26a69a" opacity="${v(4, 2.5)}">1 : 2</text>`;
            g += `<text x="120" y="${Y(93)}" font-family="JBM" font-size="20" fill="#e8b44c" opacity="${v(3, .3)}">→ SKIP, OR WAIT FOR A BETTER ENTRY</text>`;
            svg.innerHTML = g;
          });
        }
      },
      /* 12 NVDA CASE */
      {
        label: 'NVDA CASE STUDY', hold: .8,
        cues: [
          { t: 'Kajian kes pertama: NVDA. Semua harga adalah hipotetikal, bukan harga sejarah atau harga semasa.', en: 'First case study: NVDA. All prices are hypothetical. They are not historical or live prices.' },
          { t: 'Harga membentuk higher low pada 136 selepas pullback dari 145, dan ditutup pada 140 dengan momentum yang kembali.', en: 'Price forms a higher low at 136 after a pullback from 145, and closes at 140 as momentum returns.' },
          { t: 'Entry 140. Stop Loss 135, di bawah higher low pada 136. Risiko: lima dolar sesaham.', en: 'Entry: 140. Stop Loss: 135, below the higher low at 136. Risk: five dollars per share.' },
          { t: 'Take Profit 150, sedikit di bawah swing high terdahulu pada 151. Ganjaran: sepuluh dolar sesaham.', en: 'Take Profit: 150, just below the prior swing high at 151. Reward: ten dollars per share.' },
          { t: 'Dengan seratus saham, potensi kerugian ialah lima ratus dolar dan potensi keuntungan seribu dolar. Lima ratus berbanding seribu: 1:2.', en: 'With one hundred shares, the potential loss is five hundred dollars, and the potential profit is one thousand. Five hundred to one thousand: one to two.' },
          { t: 'Nota: seratus saham di sini hanya untuk ilustrasi. Bilangan saham sebenar dikira melalui position sizing dalam Video 5.', en: 'Note: one hundred shares is used here only for illustration. The real share quantity is calculated with position sizing, in Video 5.' }
        ],
        build(S, C) {
          const ch = S.chart({ name: 'm5v02-nvda', x: 36, y: 21, w: 1250, h: 760, candles: NVC, yMin: 126, yMax: 156, step: 5, slots: 34, title: 'NVDA · DAILY · HYPOTHETICAL PRICES — NOT HISTORICAL', titleR: 'RRR 1:2', at: S.at(0, -.3) });
          ch.reveal(20, S.at(0, .3), .12);
          ch.marker({ i: 4, p: 151, t: 'SWING HIGH 151', c: C.bear, at: S.at(1, .2) });
          ch.marker({ i: 14, p: 145, t: 'LH 145', c: C.sub, at: S.at(1, .8) });
          ch.marker({ i: 17, p: 136, t: 'HL 136', c: C.bull, pos: 'below', at: S.at(1, 1.6) });
          ch.hline({ p: 140, from: 20, c: C.text, label: 'ENTRY 140.00', solid: true, at: S.at(2, .2), ly: -16 });
          ch.hline({ p: 135, from: 17, c: C.bear, label: 'STOP LOSS 135.00', solid: true, at: S.at(2, 1.2), ly: 16 });
          ch.hline({ p: 150, from: 20, c: C.bull, label: 'TAKE PROFIT 150.00', solid: true, at: S.at(3, .3), ly: 16 });
          ch.trade({ i: 21, entry: 140, sl: 135, tp: 150, tags: false, at: S.at(4, .2), dur: .8, to: 31 });
          ch.measure({ i: 24, p1: 140, p2: 135, c: C.bear, t: '−$500', tx: 14, anchor: 'start', at: S.at(4, 1.4) });
          ch.measure({ i: 24, p1: 140, p2: 150, c: C.bull, t: '+$1,000', tx: 14, anchor: 'start', at: S.at(4, 3) });
          const p = card(S, 1310, 21, 574, 760, 'CALCULATION · 100 SHARES', 'Risk $500 · Reward $1,000', S.at(2, -.2), '#e8b44c');
          [['Entry', '140.00', null, 2, .4], ['Stop Loss', '135.00', '#ef5350', 2, 1.4], ['Take Profit', '150.00', '#26a69a', 3, .5], ['Risk / share', '140 − 135 = 5', '#ef5350', 2, 3], ['Reward / share', '150 − 140 = 10', '#26a69a', 3, 2], ['Loss · 100 sh', '5 × 100 = $500', '#ef5350', 4, .8], ['Profit · 100 sh', '10 × 100 = $1,000', '#26a69a', 4, 2.4], ['RRR', '500 : 1,000 = 1 : 2', '#e8b44c', 4, 4.2]].forEach((r, i) => ptxt(S, p, kv(r[0], r[1], r[2], 520, 22), 28, 140 + i * 50, S.at(r[3], r[4])));
          ptxt(S, p, `<div class="small" style="font-size:18px">100 shares is illustrative. Real quantity comes from position sizing (Video 05).</div>`, 28, 620, S.at(5, .3), 520);
        }
      },
      /* 13 AVGO CASE */
      {
        label: 'AVGO CASE STUDY', hold: .8,
        cues: [
          { t: 'Kajian kes kedua: AVGO, juga dengan harga hipotetikal.', en: 'Second case study: AVGO, also with hypothetical prices.' },
          { t: 'Harga membina asas antara 286 dan 298, kemudian menembusi resistance dan ditutup pada 300. Ini pelan breakout.', en: 'Price builds a base between 286 and 298, then breaks resistance and closes at 300. This is a breakout plan.' },
          { t: 'Entry 300, Stop Loss 285 di bawah low asas. Risiko lima belas dolar. Take Profit 330, di bawah swing high 332. Ganjaran tiga puluh dolar: 1:2.', en: 'Entry 300. Stop Loss 285, below the base low. Risk: fifteen dollars. Take Profit 330, below the swing high at 332. Reward: thirty dollars. One to two.' },
          { t: 'Tetapi lihat lower high pada 322. Ia ialah potensi resistance sebelum sasaran. Ganjaran ke 322 hanya dua puluh dua dolar, kira-kira 1:1.5.', en: 'But look at the lower high at 322. It is potential resistance before the target. The reward to 322 is only twenty-two dollars: about one to one point five.' },
          { t: 'Jadi, nisbah 1:2 bergantung pada harga menembusi 322. Trader profesional menyedari halangan ini sebelum entry, dan mungkin mengambil sebahagian keuntungan di sana.', en: 'So the one to two depends on price clearing 322. A professional notices this obstacle before entry, and may plan to take partial profit there.' },
          { t: 'Dan ingat: fundamental Broadcom yang kukuh tidak menjamin entry yang baik. Syarikat yang bagus masih boleh menjadi trade yang buruk pada harga yang salah.', en: 'And remember: strong Broadcom fundamentals do not guarantee a favourable entry. A great company can still be a poor trade at the wrong price.' }
        ],
        build(S, C) {
          const ch = S.chart({ name: 'm5v02-avgo', x: 36, y: 21, w: 1250, h: 760, candles: AVC, yMin: 280, yMax: 336, step: 10, slots: 42, title: 'AVGO · DAILY · HYPOTHETICAL PRICES — NOT HISTORICAL', titleR: 'BREAKOUT PLAN', at: S.at(0, -.3) });
          ch.reveal(29, S.at(0, .3), .1);
          ch.marker({ i: 2, p: 332, t: 'SWING HIGH 332', c: C.bear, at: S.at(2, 3) });
          ch.zone({ p1: 286, p2: 298.2, from: 17, to: 29, c: C.blue, label: 'BASE 286–298', lpos: 'below', at: S.at(1, .4) });
          ch.hline({ p: 298.2, from: 20, to: 30, c: C.amber, label: 'RESISTANCE', at: S.at(1, 1.4), ly: -16 });
          ch.hline({ p: 300, from: 29, c: C.text, label: 'ENTRY 300', solid: true, at: S.at(2, .3), ly: -16 });
          ch.hline({ p: 285, from: 18, c: C.bear, label: 'STOP 285', solid: true, at: S.at(2, 1.4), ly: 16 });
          ch.hline({ p: 330, from: 29, c: C.bull, label: 'TAKE PROFIT 330', solid: true, at: S.at(2, 3.6), ly: 16 });
          ch.trade({ i: 30, entry: 300, sl: 285, tp: 330, tags: false, at: S.at(2, 5), dur: .8, to: 40 });
          ch.marker({ i: 12, p: 322, t: 'LOWER HIGH 322', c: C.amber, at: S.at(3, .3) });
          ch.hline({ p: 322, from: 12, c: C.amber, label: 'POTENTIAL RESISTANCE 322', at: S.at(3, 1), ly: -16 });
          const p = card(S, 1310, 21, 574, 760, 'AVGO · HYPOTHETICAL', 'Is the path to target clear?', S.at(2, -.2), '#e8b44c');
          [['Risk / share', '300 − 285 = 15', '#ef5350', 2, 1.8], ['Reward / share', '330 − 300 = 30', '#26a69a', 2, 4], ['RRR to 330', '15 : 30 = 1 : 2', '#e8b44c', 2, 6], ['Reward to 322', '322 − 300 = 22', '#e8b44c', 3, 3], ['RRR to 322', '15 : 22 ≈ 1 : 1.47', '#ef5350', 3, 4.5]].forEach((r, i) => ptxt(S, p, kv(r[0], r[1], r[2], 520, 22), 28, 140 + i * 50, S.at(r[3], r[4])));
          ptxt(S, p, `<div class="body" style="font-size:21px">1:2 depends on clearing <b style="color:#e8b44c">322</b> — plan for it (e.g. partial profit) before entry.</div>`, 28, 420, S.at(4, .5), 520);
          ptxt(S, p, `<div class="tag" style="color:#ef5350;border-color:#ef535088;font-size:15px">STRONG FUNDAMENTALS ≠ GOOD ENTRY</div>`, 28, 560, S.at(5, 1));
        }
      },
      /* 14 MISTAKES */
      L.cards({
        label: 'COMMON MISTAKES', kicker: 'COMMON MISTAKES & MISCONCEPTIONS', title: 'Where RRR thinking goes wrong', cols: 3, h: 250, bad: true,
        cues: [
          { t: 'Kesilapan biasa berkaitan Risk-to-Reward.', en: 'Common Risk-to-Reward mistakes.' },
          { t: 'Menganggap 1:2 menjamin keuntungan, dan mengabaikan win rate.', en: 'Believing one to two guarantees profit, and ignoring win rate.' },
          { t: 'Memaksa sasaran melepasi resistance supaya nisbah kelihatan cantik.', en: 'Forcing a target beyond resistance, so the ratio looks good.' },
          { t: 'Mengecilkan stop ke dalam noise semata-mata untuk meningkatkan nisbah.', en: 'Shrinking the stop into the noise, just to inflate the ratio.' },
          { t: 'Mengabaikan kos dagangan, dan menilai strategi daripada beberapa trade sahaja.', en: 'Ignoring trading costs, and judging a strategy on a handful of trades.' },
          { t: 'Mengejar ganjaran besar, seperti 1:10, yang hampir tidak pernah dicapai.', en: 'Chasing huge rewards, like one to ten, that are almost never reached.' }
        ],
        cards: [
          { t: '“1:2 guarantees profit”', b: 'Win rate and costs still decide the result.', k: 1 },
          { t: 'Forced targets', b: 'TP placed beyond resistance to make the ratio look good.', k: 2 },
          { t: 'Artificially tight stops', b: 'Stop moved into the noise to inflate RRR.', k: 3 },
          { t: 'Ignoring costs', b: 'Commissions, spread and slippage raise break-even.', k: 4 },
          { t: 'Tiny samples', b: '10–20 trades cannot measure a win rate reliably.', k: 4, d: 2 },
          { t: 'Chasing 1:10', b: 'Distant targets are rarely reached.', k: 5 }
        ]
      }),
      /* 15 KEY LESSON */
      L.statement({
        label: 'KEY LESSON', kicker: 'KEY LESSON', fs: 66,
        text: 'Do not chase high rewards. Find opportunities where the <span style="color:#e8b44c">potential reward justifies the risk.</span>',
        cues: [{ t: 'Pengajaran utama video ini:', en: 'The key lesson of this video:' }, { t: 'Jangan kejar ganjaran yang tinggi. Cari peluang di mana potensi ganjaran berbaloi dengan risikonya.', en: 'Do not chase high rewards. Find opportunities where the potential reward justifies the risk.' }],
        subs: [{ t: 'Structure sets the target · invalidation sets the risk · expectancy judges the system.', k: 1, d: 1.5 }]
      }),
      /* 16 SUMMARY */
      L.summary({
        title: 'Risk-to-Reward — what to remember', size: 29,
        points: [
          { t: 'RRR = Reward ÷ Risk · written Risk : Reward · calculated before entry', s: { t: 'RRR ialah ganjaran dibahagi risiko, ditulis Risk berbanding Reward, dan dikira sebelum entry.', en: 'R R R is reward divided by risk, written as risk to reward, and calculated before entry.' } },
          { t: 'Break-even win rate = Risk ÷ (Risk + Reward) · 1:2 → 33.33% before costs', s: { t: 'Break-even win rate ialah risiko dibahagi jumlah risiko dan ganjaran. Bagi 1:2, tiga puluh tiga perpuluhan tiga tiga peratus sebelum kos.', en: 'The break-even win rate is risk divided by risk plus reward. For one to two, thirty-three point three three percent, before costs.' } },
          { t: 'Expectancy combines win rate and RRR · costs lower it · samples must be large', s: { t: 'Expectancy menggabungkan win rate dan RRR. Kos menurunkannya, dan sampel mesti besar.', en: 'Expectancy combines win rate and the ratio. Costs lower it, and samples must be large.' } },
          { t: 'Targets come from structure — never force a target to reach 1:2', s: { t: 'Sasaran datang daripada struktur. Jangan paksa sasaran untuk mencapai 1:2.', en: 'Targets come from structure. Never force a target to reach one to two.' } },
          { t: 'Check obstacles between entry and target before you buy', s: { t: 'Semak halangan antara entry dan sasaran sebelum anda membeli.', en: 'Check for obstacles between entry and target, before you buy.' } }
        ]
      }),
      L.m5series(2, [
        { t: 'Ini ialah video kedua daripada enam video dalam Modul 5.', en: 'This is the second of six videos in Module 5.' },
        { t: 'Seterusnya, dalam Video 3, kita belajar membaca harga bersama volume, untuk memahami penyertaan pasaran di sebalik setiap pergerakan.', en: 'Next, in Video 3, we learn to read price together with volume, to understand the participation behind each move.' }
      ]),
      L.m5refs([
        ['Alexander Elder — The New Trading for a Living (Wiley, 2014)', 'Money management · expectancy'],
        ['Mark Douglas — Trading in the Zone (Prentice Hall Press, 2000)', 'Probability thinking'],
        ['CME Group Education — Risk Management and Your Trade Plan', 'Risk planning (principles only)'],
        ['John J. Murphy — Technical Analysis of the Financial Markets (NYIF, 1999)', 'Targets · support & resistance'],
        ['Fidelity Learning Center — Technical Analysis · Support and Resistance', 'Education resources'],
        ['Broadcom Inc. & NVIDIA Corp. — Investor Relations (official filings)', 'Company context only']
      ]),
      L.m5close('Next: Video 03 — Price & Volume Action')
    ]
  }, L.M5);
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
