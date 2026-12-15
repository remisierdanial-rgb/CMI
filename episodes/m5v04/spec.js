/* CMI · Module 5 — BEFORE YOU HIT "BUY" · VIDEO 04: Emotional Control
 * Narration: English (cue.en, spoken). Subtitles: Bahasa Malaysia (cue.t). On-screen text: English.
 * All prices/charts are HYPOTHETICAL. Every figure is recomputed below and the build fails on mismatch.
 */
(function () {
  const L = typeof module !== 'undefined' ? require('../_lib.js') : window.L;
  const chk = (c, m) => { if (!c) throw new Error('m5v04 check failed: ' + m); };
  const near = (a, b, e = 1e-6) => Math.abs(a - b) < e;
  const { card, ptxt, kv } = L;

  /* ---------------- maths (verified at load) */
  // P(at least one run of >= k consecutive losses in n independent trades), loss probability q
  const STREAK = (q, k, n) => {
    let s = new Array(k).fill(0), hit = 0; s[0] = 1;
    for (let t = 0; t < n; t++) {
      const ns = new Array(k).fill(0);
      for (let j = 0; j < k; j++) { ns[0] += s[j] * (1 - q); if (j + 1 === k) hit += s[j] * q; else ns[j + 1] += s[j] * q; }
      s = ns;
    }
    return hit;
  };
  const pc = x => (x * 100).toFixed(1) + '%';
  const ST = { w40: [5, 6, 8].map(k => pc(STREAK(.6, k, 100))), w50: [5, 6, 8].map(k => pc(STREAK(.5, k, 100))) };
  chk(ST.w40.join() === '97.6%,87.3%,49.0%', 'streaks 40% ' + ST.w40);
  chk(ST.w50.join() === '81.0%,54.6%,17.0%', 'streaks 50% ' + ST.w50);
  // hook: 1R risk, 1:2 trades. A: L L L W W = -3 + 4 = +1R. B skips the two winners = -3R
  chk(-3 + 2 * 2 === 1, 'hook A');
  // NVDA fear case
  const NF = { e: 138.5, sl: 136, tp: 143.5, chase: 149.5 };
  chk(near(NF.e - NF.sl, 2.5) && near(NF.tp - NF.e, 5) && near(NF.chase - NF.sl, 13.5), 'nvda fear');
  chk(Math.floor(100 / 2.5) === 40 && Math.floor(100 / 13.5) === 7, 'nvda shares for $100 risk');
  // TSLA FOMO case
  const TF = { plan: 265, inv: 260, chase: 300 };
  chk(TF.plan - TF.inv === 5 && TF.chase - TF.inv === 40 && near((300 - 261) / 261, .1494, 1e-3), 'tsla fomo');
  chk(Math.floor(100 / 5) === 20 && Math.floor(100 / 40) === 2, 'tsla shares for $100 risk');
  // AVGO refuse-to-exit
  const AF = { e: 303, sl: 297, now: 285 };
  chk(AF.e - AF.sl === 6 && (AF.e - AF.now) / (AF.e - AF.sl) === 3, 'avgo 3R');
  // overconfidence: 3 correlated positions at 3% vs 1%
  chk(3 * 3 === 9 && 3 * 1 === 3, 'overconfidence');
  // circuit breakers on $10,000 at 1% risk
  chk(10000 * .01 === 100 && 10000 * .03 === 300 && 10000 * .10 === 1000, 'limits');

  /* ---------------- charts */
  const NVF = L.gen(128, [[5, 140], [4, 134], [4, 140.5], [3, 137], [6, 150]], { seed: 5 });
  const TSF = L.gen(240, [[5, 268], [3, 261], [7, 301]], { seed: 9 });
  const AVF = L.gen(286, [[5, 306], [4, 298], [3, 304.5], [7, 284]], { seed: 21 });
  chk(TSF.piv[1].p === 261 && TSF.piv[2].p === 301, 'tsla pivots');

  /* bias card: rows revealed over 3 cues starting at b.k */
  function biasCard(S, C, x, b) {
    const p = card(S, x, 150, 880, 640, b.kick, b.name, S.at(b.k, -.2), b.c);
    const rows = [['DEFINITION', b.def, 0, .2], ['WHY IT HAPPENS', b.why, 0, 2], ['SCENARIO', b.scen, 1, .2], ['CONSEQUENCE', b.cons, 1, 2.2], ['THE FIX', b.fix, 2, .2]];
    rows.forEach((r, i) => {
      const fix = r[0] === 'THE FIX';
      ptxt(S, p, `<div class="mono" style="font-size:15px;letter-spacing:2px;color:${fix ? '#34d399' : '#5f6e86'}">${r[0]}</div><div class="body" style="font-size:21px;margin-top:4px;color:${fix ? '#f1f5fb' : '#d6deea'}">${r[1]}</div>`, 28, 128 + i * 100, S.at(b.k + r[2], r[3]), 824);
    });
    return p;
  }
  const biasScene = (label, kicker, title, pair, cues) => ({
    label, hold: .5, cues, build(S, C) {
      S.heading(kicker, title, S.at(0, -.3));
      biasCard(S, C, 36, pair[0]); biasCard(S, C, 1004, pair[1]);
    }
  });

  const EPISODE = Object.assign({
    id: 'm5v04', video: 'VIDEO 04', title: 'Emotional Control', short: 'Emotional Control',
    scenes: [
      /* 1 HOOK */
      {
        label: 'HOOK', hold: .6,
        cues: [
          { t: 'Dua trader menggunakan sistem yang sama, dengan setup yang sama, risiko yang sama, dan nisbah 1:2 yang sama.', en: 'Two traders use the same system. Same setups, same risk, the same one-to-two ratio.' },
          { t: 'Kedua-duanya mengalami tiga kerugian berturut-turut. Itu perkara biasa dalam mana-mana sistem.', en: 'Both suffer three losses in a row. That is normal in any system.' },
          { t: 'Trader A mengambil dua setup seterusnya seperti yang dirancang. Kedua-duanya menang, dan dia kembali positif satu R.', en: 'Trader A takes the next two setups as planned. Both win, and Trader A is back to plus one R.' },
          { t: 'Trader B takut untuk kalah lagi, lalu melangkau kedua-dua setup itu. Dia kekal pada negatif tiga R.', en: 'Trader B is afraid of losing again, and skips both setups. Trader B stays at minus three R.' },
          { t: 'Sistem yang sama. Pasaran yang sama. Perbezaannya hanyalah keputusan yang dibuat di bawah tekanan emosi.', en: 'Same system. Same market. The only difference is the decision made under emotional pressure.' }
        ],
        build(S, C) {
          const seq = (x, name, res, k, col, total, tcol) => {
            const p = card(S, x, 21, 880, 760, name, k === 2 ? 'Follows the plan' : 'Skips after losses', S.at(0, .2 + (x > 500 ? .3 : 0)), col);
            res.forEach((r, i) => {
              const at = i < 3 ? S.at(1, .3 + i * .5) : S.at(k, .4 + (i - 3) * .8);
              const c = r === 'L' ? '#ef5350' : r === 'W' ? '#26a69a' : '#5f6e86';
              const txt = r === 'L' ? '−1R' : r === 'W' ? '+2R' : 'SKIP';
              ptxt(S, p, `<div style="width:130px;height:150px;border:2px ${r === 'S' ? 'dashed' : 'solid'} ${c};border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:${c}18"><div class="mono" style="font-size:16px;color:#9aa8be">TRADE ${i + 1}</div><div style="font:800 34px Inter;color:${c};margin-top:10px">${txt}</div></div>`, 40 + i * 162, 190, at);
            });
            ptxt(S, p, `<div class="calc" style="font-size:24px;color:#9aa8be">Running total</div><div style="font:800 86px Inter;color:${tcol}">${total}</div>`, 40, 420, S.at(k, 2.4));
          };
          seq(36, 'TRADER A · HYPOTHETICAL', ['L', 'L', 'L', 'W', 'W'], 2, '#26a69a', '+1R', '#26a69a');
          seq(1004, 'TRADER B · HYPOTHETICAL', ['L', 'L', 'L', 'S', 'S'], 3, '#ef5350', '−3R', '#ef5350');
          S.el('<div class="mono" style="font-size:17px;color:#5f6e86;text-align:center;width:1848px">R = amount risked per trade · 1:2 setups · illustration only</div>', { x: 36, y: 700 }, { at: S.at(4, .2) });
        }
      },
      /* 2 INTRO */
      L.title({
        kicker: 'VIDEO 04 · MODULE 5 · BEFORE YOU HIT “BUY”', title: 'Emotional Control', tfs: 92,
        sub: 'Master your trading psychology', subY: 290,
        cues: [
          { t: 'Ini Video 4 dalam Modul 5: Emotional Control, menguasai psikologi trading anda.', en: 'This is Video 4 of Module 5: Emotional Control, mastering your trading psychology.' },
          { t: 'Kita mulakan dengan mengapa emosi mempengaruhi keputusan, dan kitaran emosi dalam setiap trade.', en: 'We start with why emotions affect decisions, and the emotional cycle inside every trade.' },
          { t: 'Kemudian lapan bias utama: takut, tamak, FOMO, revenge trading, terlalu yakin, loss aversion, confirmation bias dan anchoring.', en: 'Then eight key biases: fear, greed, FOMO, revenge trading, overconfidence, loss aversion, confirmation bias, and anchoring.' },
          { t: 'Seterusnya empat senario hipotetikal: NVDA, TSLA, AVGO, dan satu portfolio.', en: 'Next, four hypothetical scenarios: NVDA, TSLA, AVGO, and a portfolio.' },
          { t: 'Akhir sekali, pemikiran berasaskan kebarangkalian dan alat disiplin yang boleh anda gunakan setiap hari.', en: 'Finally, probability thinking, and the discipline tools you can use every day.' }
        ],
        obj: [
          { t: 'Why emotions drive trading decisions', k: 1 },
          { t: 'The emotional cycle of a trade', k: 1, d: 1.5 },
          { t: 'Eight biases · definition, scenario, fix', k: 2 },
          { t: 'NVDA · TSLA · AVGO · portfolio scenarios (hypothetical)', k: 3 },
          { t: 'Probability thinking · discipline tools', k: 4 }
        ],
        schem: { k: 0, d: .6, dur: 2.6, pts: [[0, .5], [.15, .7], [.3, .35], [.45, .6], [.6, .3], [.75, .65], [.9, .45], [1, .55]], color: '#e8b44c', panel: false, lines: [{ y: .5, x1: 0, x2: 1, c: '#5b8def', label: 'THE PLAN', k: 0, d: 2.2 }] }
      }),
      /* 3 WHY EMOTIONS */
      L.bullets({
        label: 'WHY EMOTIONS MATTER', kicker: 'WHY EMOTIONS MATTER', title: 'The plan is made calm. The decision is made under pressure.',
        cues: [
          { t: 'Mengapa emosi begitu penting dalam trading?', en: 'Why do emotions matter so much in trading?' },
          { t: 'Pelan trading biasanya dibuat ketika pasaran tutup, dalam keadaan tenang. Tetapi keputusan dibuat ketika harga bergerak dan wang sebenar berisiko.', en: 'A trading plan is usually made when the market is closed, in a calm state. But decisions are made while price is moving and real money is at risk.' },
          { t: 'Otak manusia bertindak balas terhadap kerugian kewangan seperti ancaman. Reaksi semula jadi ialah melarikan diri, atau melawan.', en: 'The human brain tends to react to financial loss like a threat. The natural reaction is to run, or to fight.' },
          { t: 'Pasaran pula penuh ketidakpastian. Tiada setup yang menjamin keputusan, jadi setiap trade membawa tekanan.', en: 'And the market is full of uncertainty. No setup guarantees an outcome, so every trade carries pressure.' },
          { t: 'Matlamatnya bukan menghapuskan emosi. Itu mustahil. Matlamatnya ialah supaya emosi tidak mengubah pelan anda.', en: 'The goal is not to eliminate emotion. That is impossible. The goal is to stop emotion from changing your plan.' }
        ],
        items: [
          { t: 'Plans are made calm — decisions are made with money moving', k: 1 },
          { t: 'Losses tend to register like a threat: run or fight', k: 2 },
          { t: 'Uncertainty is permanent — no setup guarantees an outcome', k: 3 },
          { t: 'Goal: emotion is felt, but it does not rewrite the plan', k: 4, c: '#e8b44c' }
        ],
        side: { kicker: 'TWO STATES', title: 'Calm planner vs live trader', k: 1, items: [{ t: 'Before: rules, levels, size', c: '#26a69a', k: 1, d: .5 }, { t: 'During: price, P&L, noise', c: '#ef5350', k: 1, d: 3 }, { t: 'Discipline connects the two', c: '#e8b44c', k: 4, d: 1 }], size: 24 }
      }),
      /* 4 EMOTIONAL CYCLE */
      L.flow({
        label: 'THE EMOTIONAL CYCLE', kicker: 'THE EMOTIONAL CYCLE', title: 'How one trade can shape the next', per: 4, bh: 120,
        cues: [
          { t: 'Setiap trade melalui satu kitaran emosi.', en: 'Every trade passes through an emotional cycle.' },
          { t: 'Ia bermula dengan pelan dan harapan. Kemudian entry, dan harga mula bergerak.', en: 'It starts with a plan and expectation. Then the entry, and price starts to move.' },
          { t: 'Jika harga bergerak menentang anda, takut dan harapan muncul. Inilah titik di mana ramai trader menyimpang daripada pelan.', en: 'If price moves against you, fear and hope appear. This is where many traders deviate from the plan.' },
          { t: 'Keputusannya, sama ada untung atau rugi, mencetuskan emosi baharu: lega, kecewa, marah atau terlalu yakin.', en: 'The result, profit or loss, triggers a new emotion: relief, frustration, anger, or overconfidence.' },
          { t: 'Dan emosi itu dibawa ke dalam trade seterusnya. Tanpa disiplin, kitaran ini menjadi semakin kuat.', en: 'And that emotion is carried into the next trade. Without discipline, the cycle feeds itself.' }
        ],
        steps: [
          { t: 'Plan', s: 'Levels · size · expectation', k: 1, c: '#5b8def' },
          { t: 'Entry', s: 'Money is now at risk', k: 1, d: 1.5 },
          { t: 'Price moves against', s: 'Fear · hope', k: 2, c: '#ef5350' },
          { t: 'Deviation?', s: 'Move stop · exit early · add', k: 2, d: 2, c: '#ef5350' },
          { t: 'Result', s: 'Profit or loss', k: 3 },
          { t: 'New emotion', s: 'Relief · anger · overconfidence', k: 3, d: 1.5, c: '#e8b44c' },
          { t: 'Next trade', s: 'Emotion carried forward', k: 4, c: '#e8b44c' },
          { t: 'Discipline breaks the loop', s: 'Same rules every trade', k: 4, d: 2, c: '#26a69a' }
        ]
      }),
      /* 5 FEAR & GREED */
      biasScene('FEAR & GREED', 'BIASES · 1 & 2', 'Fear and greed', [
        { k: 1, kick: '01 · FEAR', c: '#5b8def', name: 'Fear', def: 'Anxiety about losing money, or about being wrong again.', why: 'Recent losses feel larger and more likely than they are.', scen: 'After three losses, a valid setup appears. You hesitate and skip it.', cons: 'Missed winners that the system needs to recover its losses.', fix: 'Pre-define the setup. If it meets every rule, execute at planned size.' },
        { k: 4, kick: '02 · GREED', c: '#e8b44c', name: 'Greed', def: 'Wanting more than the plan allows: bigger size, further target.', why: 'Open profit feels like money you might lose if you exit.', scen: 'Price reaches Take Profit. You cancel the exit, hoping for more.', cons: 'A planned winner turns into a breakeven trade, or a loss.', fix: 'Set the target from structure before entry. Change it only by rule.' }
      ], [
        { t: 'Dua bias pertama ialah yang paling asas: takut dan tamak.', en: 'The first two biases are the most basic: fear and greed.' },
        { t: 'Takut ialah kebimbangan untuk rugi, atau untuk salah sekali lagi. Ia muncul kerana kerugian terkini terasa lebih besar dan lebih mungkin berulang.', en: 'Fear is anxiety about losing money, or about being wrong again. It appears because recent losses feel larger, and more likely to repeat.' },
        { t: 'Contohnya, selepas tiga kerugian, setup yang sah muncul, tetapi anda ragu-ragu dan melangkaunya. Akibatnya, anda terlepas trade yang menang yang diperlukan sistem.', en: 'For example, after three losses a valid setup appears, but you hesitate and skip it. The result: you miss the winners your system needs.' },
        { t: 'Penyelesaiannya: tentukan setup lebih awal. Jika ia memenuhi semua peraturan, laksanakan dengan saiz yang dirancang.', en: 'The fix: define the setup in advance. If it meets every rule, execute it at the planned size.' },
        { t: 'Tamak pula ialah keinginan untuk lebih daripada apa yang dibenarkan pelan: saiz lebih besar, atau sasaran lebih jauh.', en: 'Greed is wanting more than the plan allows: a bigger size, or a further target.' },
        { t: 'Contohnya, harga mencapai Take Profit, tetapi anda membatalkan arahan keluar dengan harapan untuk lebih. Trade yang sepatutnya menang boleh menjadi breakeven atau rugi.', en: 'For example, price reaches your Take Profit, but you cancel the exit hoping for more. A planned winner can become breakeven, or a loss.' },
        { t: 'Penyelesaiannya: tetapkan sasaran daripada struktur sebelum entry, dan ubah hanya berdasarkan peraturan.', en: 'The fix: set the target from structure before entry, and change it only by rule.' }
      ]),
      /* 6 FOMO & REVENGE */
      biasScene('FOMO & REVENGE TRADING', 'BIASES · 3 & 4', 'FOMO and revenge trading', [
        { k: 1, kick: '03 · FOMO', c: '#ef5350', name: 'Fear of missing out', def: 'Entering because price is moving, not because a setup exists.', why: 'Seeing others profit creates urgency and social pressure.', scen: 'A stock is up 15% in a week. You buy at the top of a long candle.', cons: 'Entry far from invalidation: larger risk, or a stop that is too tight.', fix: 'No setup, no trade. Wait for a pullback or a new structure.' },
        { k: 4, kick: '04 · REVENGE TRADING', c: '#ef5350', name: 'Revenge trading', def: 'Trading to win back a loss quickly, often with larger size.', why: 'A loss feels personal. Anger wants immediate repair.', scen: 'After a stop-out, you re-enter at once with double size.', cons: 'Losses compound. One bad day can damage the account.', fix: 'After a loss, pause. Apply a daily loss limit. Size never increases to recover.' }
      ], [
        { t: 'Bias ketiga dan keempat: FOMO dan revenge trading.', en: 'The third and fourth biases: FOMO, and revenge trading.' },
        { t: 'FOMO, atau takut terlepas peluang, bermaksud masuk kerana harga sedang bergerak, bukan kerana setup wujud. Ia didorong oleh melihat orang lain mendapat untung.', en: 'FOMO, the fear of missing out, means entering because price is moving, not because a setup exists. It is driven by watching others profit.' },
        { t: 'Contohnya, saham naik lima belas peratus dalam seminggu dan anda membeli di puncak candle yang panjang. Entry jauh daripada invalidation, jadi risiko menjadi besar.', en: 'For example, a stock is up fifteen percent in a week, and you buy at the top of a long candle. Entry is far from invalidation, so the risk becomes large.' },
        { t: 'Penyelesaiannya mudah: tiada setup, tiada trade. Tunggu pullback atau struktur baharu.', en: 'The fix is simple: no setup, no trade. Wait for a pullback, or a new structure.' },
        { t: 'Revenge trading ialah trading untuk mendapatkan semula kerugian dengan cepat, selalunya dengan saiz yang lebih besar. Kerugian terasa peribadi.', en: 'Revenge trading is trading to win back a loss quickly, often with larger size. The loss feels personal.' },
        { t: 'Contohnya, selepas terkena Stop Loss, anda terus masuk semula dengan saiz dua kali ganda. Kerugian boleh berganda, dan satu hari yang buruk boleh merosakkan akaun.', en: 'For example, after a stop-out you re-enter immediately with double size. Losses can compound, and one bad day can damage the account.' },
        { t: 'Penyelesaiannya: berhenti seketika selepas kerugian, gunakan had kerugian harian, dan jangan sekali-kali menambah saiz untuk menebus kerugian.', en: 'The fix: pause after a loss, use a daily loss limit, and never increase size to recover a loss.' }
      ]),
      /* 7 OVERCONFIDENCE & LOSS AVERSION */
      biasScene('OVERCONFIDENCE & LOSS AVERSION', 'BIASES · 5 & 6', 'Overconfidence and loss aversion', [
        { k: 1, kick: '05 · OVERCONFIDENCE', c: '#e8b44c', name: 'Overconfidence', def: 'Believing your recent results prove skill that the sample cannot prove.', why: 'A winning streak feels like control over the market.', scen: 'After five wins, you triple your size and skip the checklist.', cons: 'One normal loss at triple size erases several wins.', fix: 'Keep risk per trade fixed. Judge yourself on 50–100 trades, not five.' },
        { k: 4, kick: '06 · LOSS AVERSION', c: '#5b8def', name: 'Loss aversion', def: 'Losses tend to feel roughly twice as painful as equal gains feel good.', why: 'Prospect theory research: people avoid realising a loss.', scen: 'You hold losers hoping they recover, but sell winners early.', cons: 'Small wins and large losses: negative expectancy.', fix: 'Treat the stop as a planned business cost. Exit at invalidation — no debate.' }
      ], [
        { t: 'Bias kelima dan keenam: terlalu yakin, dan loss aversion.', en: 'Biases five and six: overconfidence, and loss aversion.' },
        { t: 'Terlalu yakin bermaksud mempercayai bahawa keputusan terkini membuktikan kemahiran, sedangkan sampelnya terlalu kecil. Rentetan kemenangan terasa seperti mengawal pasaran.', en: 'Overconfidence means believing recent results prove skill, when the sample is too small to prove anything. A winning streak feels like control over the market.' },
        { t: 'Contohnya, selepas lima kemenangan, anda menggandakan saiz tiga kali dan melangkau senarai semak. Satu kerugian biasa pada saiz itu boleh memadamkan beberapa kemenangan.', en: 'For example, after five wins you triple your size, and skip the checklist. One normal loss at that size can erase several wins.' },
        { t: 'Penyelesaiannya: kekalkan risiko setiap trade, dan nilai prestasi anda berdasarkan lima puluh hingga seratus trade, bukan lima.', en: 'The fix: keep risk per trade fixed, and judge your performance over fifty to one hundred trades, not five.' },
        { t: 'Loss aversion bermaksud kerugian lazimnya terasa kira-kira dua kali lebih menyakitkan berbanding keseronokan keuntungan yang sama. Ini dikaji dalam prospect theory.', en: 'Loss aversion means losses tend to feel roughly twice as painful as equal gains feel good. This is studied in prospect theory.' },
        { t: 'Akibatnya, trader memegang saham yang rugi dengan harapan ia pulih, tetapi menjual saham yang untung terlalu awal. Untung kecil, rugi besar.', en: 'As a result, traders hold losers hoping they recover, but sell winners too early. Small wins, large losses.' },
        { t: 'Penyelesaiannya: anggap Stop Loss sebagai kos perniagaan yang dirancang, dan keluar pada invalidation tanpa perdebatan.', en: 'The fix: treat the Stop Loss as a planned business cost, and exit at invalidation without debate.' }
      ]),
      /* 8 CONFIRMATION & ANCHORING */
      biasScene('CONFIRMATION BIAS & ANCHORING', 'BIASES · 7 & 8', 'Confirmation bias and anchoring', [
        { k: 1, kick: '07 · CONFIRMATION BIAS', c: '#a78bfa', name: 'Confirmation bias', def: 'Seeking information that supports your position, ignoring what does not.', why: 'Being wrong is uncomfortable; agreement feels safe.', scen: 'Your stock breaks support. You read only bullish opinions.', cons: 'Invalidation is ignored. The plan is replaced by a story.', fix: 'Before entry, write what would prove you wrong. Check it first.' },
        { k: 4, kick: '08 · ANCHORING', c: '#a78bfa', name: 'Anchoring', def: 'Fixing on a reference price that has no meaning for the market.', why: 'Your entry price or an old high feels like the “real” value.', scen: '“I will sell when it gets back to my entry price.”', cons: 'Decisions depend on your entry, not on current structure.', fix: 'Ask: would I buy this stock here, today, with this structure?' }
      ], [
        { t: 'Dua bias terakhir: confirmation bias dan anchoring.', en: 'The last two biases: confirmation bias, and anchoring.' },
        { t: 'Confirmation bias ialah mencari maklumat yang menyokong posisi anda dan mengabaikan yang bercanggah. Mengaku salah terasa tidak selesa.', en: 'Confirmation bias is seeking information that supports your position, and ignoring what contradicts it. Admitting you are wrong is uncomfortable.' },
        { t: 'Contohnya, saham anda memecahkan support, tetapi anda hanya membaca pendapat yang bullish. Invalidation diabaikan, dan pelan digantikan dengan cerita.', en: 'For example, your stock breaks support, but you only read bullish opinions. Invalidation is ignored, and the plan is replaced by a story.' },
        { t: 'Penyelesaiannya: sebelum entry, tulis apa yang akan membuktikan anda salah, dan semak perkara itu dahulu.', en: 'The fix: before entry, write down what would prove you wrong, and check that first.' },
        { t: 'Anchoring ialah berpaut pada harga rujukan yang tiada makna bagi pasaran, seperti harga entry anda atau paras tertinggi lama.', en: 'Anchoring is fixing on a reference price that means nothing to the market, such as your entry price, or an old high.' },
        { t: 'Contohnya: saya akan jual apabila harga kembali ke harga entry saya. Keputusan bergantung pada entry anda, bukan pada struktur semasa.', en: 'For example: I will sell when it gets back to my entry price. The decision depends on your entry, not on current structure.' },
        { t: 'Penyelesaiannya: tanya diri anda, adakah saya akan membeli saham ini di sini, hari ini, dengan struktur ini?', en: 'The fix: ask yourself, would I buy this stock here, today, with this structure?' }
      ]),
      /* 9 NVDA FEAR */
      {
        label: 'NVDA · FEAR AFTER LOSSES', hold: .6,
        cues: [
          { t: 'Senario pertama, NVDA, dengan harga hipotetikal. Trader ini baru mengalami tiga kerugian berturut-turut.', en: 'Scenario one: NVDA, with hypothetical prices. This trader has just taken three losses in a row.' },
          { t: 'Pelannya jelas: harga menembusi 140, kemudian membentuk higher low pada 137. Entry 138.50, Stop Loss 136, Take Profit 143.50. Nisbah 1:2.', en: 'The plan is clear: price broke 140, then formed a higher low at 137. Entry 138.50, Stop Loss 136, Take Profit 143.50. A one-to-two ratio.' },
          { t: 'Setup itu muncul. Tetapi trader ini takut kalah kali keempat, dan tidak menekan Buy.', en: 'The setup triggers. But the trader is afraid of a fourth loss, and does not hit Buy.' },
          { t: 'Harga mencapai sasaran, kemudian terus naik ke 150.', en: 'Price reaches the target, then keeps climbing towards 150.' },
          { t: 'Kini takut bertukar menjadi FOMO. Trader itu membeli pada 149.50. Invalidation logik masih di bawah 137, jadi risiko kini tiga belas setengah dolar sesaham, bukan dua setengah.', en: 'Now fear turns into FOMO. The trader buys at 149.50. The logical invalidation is still below 137, so the risk is now thirteen fifty per share, not two fifty.' },
          { t: 'Satu emosi membawa kepada emosi seterusnya. Pelan yang baik tidak berguna jika ia tidak dilaksanakan.', en: 'One emotion leads to the next. A good plan is useless if it is not executed.' }
        ],
        build(S, C) {
          const ch = S.chart({ name: 'm5v04-nvf', x: 36, y: 21, w: 1250, h: 760, candles: NVF, yMin: 126, yMax: 152, step: 5, slots: 26, title: 'NVDA · DAILY · HYPOTHETICAL — NOT HISTORICAL', titleR: 'FEAR → FOMO', at: S.at(0, -.3) });
          ch.reveal(15, S.at(0, .3), .1);
          ch.hline({ p: 140, from: 4, to: 15, c: C.amber, label: 'BROKE 140', at: S.at(1, .3), ly: -16, side: 'left' });
          ch.marker({ i: 15, p: 137, c: C.green, t: 'HL 137', pos: 'below', at: S.at(1, 1.2) });
          ch.hline({ p: NF.e, from: 15, c: C.text, label: 'PLAN ENTRY 138.50', at: S.at(1, 3), ly: -16, solid: true });
          ch.hline({ p: NF.sl, from: 15, c: C.bear, label: 'SL 136.00', at: S.at(1, 4), ly: 16 });
          ch.hline({ p: NF.tp, from: 15, c: C.green, label: 'TP 143.50 · 1:2', at: S.at(1, 5), ly: -16 });
          ch.reveal(16, S.at(2, .2), .3);
          ch.label({ i: 16, p: 134.6, t: 'SETUP TRIGGERS · SKIPPED', c: C.bear, at: S.at(2, 1.2) });
          ch.reveal(18, S.at(3, .1), .4);
          ch.reveal(NVF.length - 1, S.at(3, 2), .3);
          ch.marker({ i: 21, p: 149.5, c: C.bear, t: 'FOMO BUY 149.50', at: S.at(4, .8), dx: -40 });
          ch.measure({ i: 22, p1: 136, p2: 149.5, c: C.bear, t: 'RISK 13.50', anchor: 'start', tx: 14, at: S.at(4, 3.4) });
          const a = card(S, 1310, 21, 574, 760, 'TRADE LOG · HYPOTHETICAL', 'Fear after three losses', S.at(0, .2), '#5b8def');
          ptxt(S, a, `<div class="calc" style="font-size:24px;line-height:1.8">Trade 1  <span style="color:#ef5350">−1R</span><br>Trade 2  <span style="color:#ef5350">−1R</span><br>Trade 3  <span style="color:#ef5350">−1R</span></div>`, 28, 140, S.at(0, 1));
          ptxt(S, a, `<div class="calc" style="font-size:24px;line-height:1.8">Trade 4  <span style="color:#9aa8be">skipped</span> · would be <span style="color:#26a69a">+2R</span></div>`, 28, 290, S.at(3, 1.6));
          ptxt(S, a, kv('Planned risk / share', '$2.50', '#26a69a', 518, 22) + kv('Chase risk / share', '$13.50', '#ef5350', 518, 22) + kv('Shares for $100 risk', '40 → 7', '#e8b44c', 518, 22), 28, 400, S.at(4, 3.8));
          ptxt(S, a, `<div class="body" style="font-size:22px;color:#e8b44c;line-height:1.4">Skipping a valid setup is also a decision — and it has a cost.</div>`, 28, 580, S.at(5, .2), 518);
        }
      },
      /* 10 TSLA FOMO */
      {
        label: 'TSLA · FOMO CHASE', hold: .6,
        cues: [
          { t: 'Senario kedua: TSLA, harga hipotetikal. Saham ini membentuk higher low pada 261, dan setup pullback dirancang berhampiran 265.', en: 'Scenario two: TSLA, hypothetical prices. The stock formed a higher low at 261, and a pullback setup was planned near 265.' },
          { t: 'Trader itu tidak berada di depan skrin. Apabila dia kembali, harga sudah berada pada 300, hampir lima belas peratus di atas higher low.', en: 'The trader was away from the screen. On returning, price is already at 300, almost fifteen percent above the higher low.' },
          { t: 'Media sosial penuh dengan cerita keuntungan. Dia membeli serta-merta pada 300.', en: 'Social media is full of profit stories. The trader buys immediately at 300.' },
          { t: 'Masalahnya: invalidation yang logik masih di bawah 261. Risiko kini empat puluh dolar sesaham, berbanding lima dolar dalam pelan asal.', en: 'The problem: the logical invalidation is still below 261. Risk is now forty dollars per share, compared with five in the original plan.' },
          { t: 'Dengan risiko seratus dolar, pelan asal membenarkan dua puluh saham. Entry FOMO hanya membenarkan dua saham, atau trader itu meletakkan Stop Loss yang terlalu ketat tanpa sebab struktur.', en: 'With a hundred dollars at risk, the original plan allowed twenty shares. The FOMO entry allows just two, or the trader uses a stop that is too tight, with no structural reason.' },
          { t: 'Peluang yang terlepas bukan kerugian. Trade yang dipaksa boleh menjadi kerugian.', en: 'A missed opportunity is not a loss. A forced trade can become one.' }
        ],
        build(S, C) {
          const ch = S.chart({ name: 'm5v04-tsf', x: 36, y: 21, w: 1250, h: 760, candles: TSF, yMin: 236, yMax: 306, step: 10, slots: 20, title: 'TSLA · DAILY · HYPOTHETICAL — NOT HISTORICAL', titleR: 'FOMO', at: S.at(0, -.3) });
          ch.reveal(8, S.at(0, .3), .12);
          ch.marker({ i: 7, p: 261, c: C.green, t: 'HL 261', pos: 'below', at: S.at(0, 2) });
          ch.zone({ p1: 263, p2: 267, from: 7, to: 'end', c: C.green, label: 'PLAN ZONE ~265', lx: 'right', at: S.at(0, 3) });
          ch.hline({ p: 260, from: 7, c: C.bear, label: 'INVALIDATION < 261 · STOP 260', at: S.at(0, 4), ly: 16 });
          ch.reveal(TSF.length - 1, S.at(1, .2), .3);
          ch.marker({ i: 14, p: 300, c: C.bear, t: 'FOMO BUY 300', at: S.at(2, .6), dx: -50 });
          ch.measure({ i: 15, p1: 260, p2: 300, c: C.bear, t: 'RISK $40 / SHARE', at: S.at(3, 1.6) });
          const a = card(S, 1310, 21, 574, 760, 'COMPARE · $100 RISK', 'Plan vs chase', S.at(3, -.2), '#ef5350');
          ptxt(S, a, `<div class="mono" style="font-size:16px;color:#26a69a;letter-spacing:2px">PLAN</div>` + kv('Entry · stop', '265 · 260', null, 518, 22) + kv('Risk / share', '$5', '#26a69a', 518, 22) + kv('Shares', '20', '#26a69a', 518, 22), 28, 140, S.at(4, .2));
          ptxt(S, a, `<div class="mono" style="font-size:16px;color:#ef5350;letter-spacing:2px">FOMO</div>` + kv('Entry · stop', '300 · 260', null, 518, 22) + kv('Risk / share', '$40', '#ef5350', 518, 22) + kv('Shares', '2', '#ef5350', 518, 22), 28, 330, S.at(4, 2));
          ptxt(S, a, `<div class="body" style="font-size:22px;color:#e8b44c;line-height:1.4">A missed trade costs nothing. A forced trade can.</div>`, 28, 560, S.at(5, .2), 518);
        }
      },
      /* 11 AVGO REFUSING TO EXIT */
      {
        label: 'AVGO · REFUSING TO EXIT', hold: .6,
        cues: [
          { t: 'Senario ketiga: AVGO, harga hipotetikal. Trader membeli breakout pada 303, dengan Stop Loss pada 297. Risiko enam dolar sesaham, atau satu R.', en: 'Scenario three: AVGO, hypothetical prices. The trader buys a breakout at 303, with a Stop Loss at 297. Six dollars per share: one R.' },
          { t: 'Breakout itu gagal. Harga jatuh kembali ke dalam julat dan menghampiri Stop Loss.', en: 'The breakout fails. Price falls back inside the range, and approaches the stop.' },
          { t: 'Daripada menerima kerugian kecil, trader itu memindahkan Stop Loss ke bawah. Kemudian membatalkannya. Ini loss aversion dan anchoring pada harga entry.', en: 'Instead of accepting a small loss, the trader moves the stop lower. Then cancels it. This is loss aversion, and anchoring on the entry price.' },
          { t: 'Harga terus jatuh ke 285. Kerugian kini tiga R, dan masih terbuka.', en: 'Price keeps falling to 285. The loss is now three R, and still open.' },
          { t: 'Kerugian yang dirancang ialah satu R. Kerugian yang tidak dirancang tiada had. Keluar pada invalidation adalah satu kemahiran, bukan kegagalan.', en: 'The planned loss was one R. The unplanned loss has no limit. Exiting at invalidation is a skill, not a failure.' }
        ],
        build(S, C) {
          const ch = S.chart({ name: 'm5v04-avf', x: 36, y: 21, w: 1250, h: 760, candles: AVF, yMin: 280, yMax: 310, step: 5, slots: 29, title: 'AVGO · DAILY · HYPOTHETICAL — NOT HISTORICAL', titleR: 'NO EXIT', at: S.at(0, -.3) });
          ch.reveal(11, S.at(0, .3), .12);
          ch.hline({ p: AF.e, from: 11, c: C.text, label: 'ENTRY 303', at: S.at(0, 2.4), ly: -16, solid: true });
          ch.hline({ p: AF.sl, from: 11, c: C.bear, label: 'PLANNED STOP 297 · −1R', at: S.at(0, 3.2), ly: 16 });
          ch.reveal(15, S.at(1, .2), .35);
          ch.hline({ p: 291, from: 15, c: C.amber, label: 'STOP MOVED 291', at: S.at(2, 1), ly: 16 });
          ch.label({ i: 16, p: 306, t: 'STOP CANCELLED', c: C.bear, at: S.at(2, 3) });
          ch.reveal(AVF.length - 1, S.at(3, .1), .35);
          ch.measure({ i: 20, p1: 303, p2: 285, c: C.bear, t: '−3R · OPEN', at: S.at(3, 2) });
          const a = card(S, 1310, 21, 574, 760, 'P&L PER SHARE', 'Planned vs unplanned', S.at(0, 2), '#ef5350');
          ptxt(S, a, kv('Planned loss', '−$6 · −1R', '#e8b44c', 518, 23), 28, 150, S.at(0, 3.5));
          ptxt(S, a, kv('Stop moved to 291', '−$12 · −2R', '#ef5350', 518, 23), 28, 200, S.at(2, 1.4));
          ptxt(S, a, kv('Stop cancelled · at 285', '−$18 · −3R', '#ef5350', 518, 23), 28, 250, S.at(3, 2.4));
          ptxt(S, a, `<div class="mono" style="font-size:15px;color:#5f6e86;letter-spacing:2px">BIASES AT WORK</div><div class="body" style="font-size:22px;line-height:1.6">Loss aversion · anchoring on entry · hope</div>`, 28, 340, S.at(2, 3.8), 518);
          ptxt(S, a, `<div class="body" style="font-size:22px;color:#e8b44c;line-height:1.4">The planned loss was limited. The unplanned loss is not.</div>`, 28, 560, S.at(4, .2), 518);
        }
      },
      /* 12 PORTFOLIO OVERCONFIDENCE */
      L.calc({
        label: 'PORTFOLIO OVERCONFIDENCE', kicker: 'SCENARIO 4 · PORTFOLIO', title: 'Five wins later: three correlated positions at triple size', h: 430, fs: 27,
        ptitle: 'HYPOTHETICAL · $10,000 ACCOUNT',
        cues: [
          { t: 'Senario keempat ialah portfolio. Trader ini biasanya merisikokan satu peratus akaun bagi setiap trade.', en: 'Scenario four is a portfolio. This trader normally risks one percent of the account per trade.' },
          { t: 'Selepas lima kemenangan, dia rasa tidak boleh salah. Dia membuka tiga posisi dalam saham semikonduktor, setiap satu dengan risiko tiga peratus.', en: 'After five wins, the trader feels unbeatable, and opens three semiconductor positions, each risking three percent.' },
          { t: 'Saham-saham ini dalam sektor yang sama dan sering bergerak bersama. Jika sektor jatuh, ketiga-tiga Stop Loss mungkin terkena serentak.', en: 'These stocks are in the same sector, and often move together. If the sector falls, all three stops may be hit together.' },
          { t: 'Itu kerugian sembilan peratus dalam satu pergerakan, berbanding tiga peratus di bawah pelan biasa. Dan gap boleh menjadikannya lebih teruk.', en: 'That is a nine percent loss in one move, compared with three percent under the normal plan. And gaps can make it worse.' },
          { t: 'Terlalu yakin jarang terasa seperti risiko. Ia terasa seperti keyakinan.', en: 'Overconfidence rarely feels like risk. It feels like conviction.' }
        ],
        lines: [
          { t: 'Normal plan    1% × 3 positions = <span style="color:#26a69a">3%  ($300)</span>', k: 0, d: 1.5 },
          { t: 'After 5 wins   3% × 3 positions = <span style="color:#ef5350">9%  ($900)</span>', k: 1, d: 2 },
          { t: 'Positions      NVDA · AVGO · another semiconductor', k: 1, d: 3.5 },
          { t: 'Correlation    same sector → stops can trigger together', k: 2, d: .5 },
          { t: 'Gap risk       stop orders may fill <span class="em">below</span> the stop', k: 3, d: 2.5 }
        ],
        side: { kicker: 'THE TRAP', title: 'Conviction is not evidence', k: 4, items: [{ t: 'Five wins is a tiny sample', c: '#e8b44c', k: 4, d: .3 }, { t: 'Correlated positions act like one large position', c: '#ef5350', k: 4, d: 1 }, { t: 'Size stays fixed — win or lose', c: '#26a69a', k: 4, d: 1.8 }], size: 24 }
      }),
      /* 13 PROBABILITY THINKING */
      L.table({
        label: 'PROBABILITY THINKING', kicker: 'PROBABILITY THINKING', title: 'Losing streaks are normal — even in a good system',
        cues: [
          { t: 'Untuk mengawal emosi, anda perlu berfikir dalam kebarangkalian, bukan dalam satu trade.', en: 'To control emotion, you need to think in probabilities, not in single trades.' },
          { t: 'Jadual ini menunjukkan kebarangkalian sekurang-kurangnya satu rentetan kerugian dalam seratus trade, dengan andaian setiap trade bebas.', en: 'This table shows the probability of at least one losing streak in one hundred trades, assuming each trade is independent.' },
          { t: 'Dengan win rate empat puluh peratus, rentetan lima kerugian berlaku dalam kira-kira sembilan puluh tujuh perpuluhan enam peratus kes. Enam kerugian, lapan puluh tujuh perpuluhan tiga peratus.', en: 'With a forty percent win rate, a run of five losses happens in about ninety-seven point six percent of cases. Six losses, eighty-seven point three percent.' },
          { t: 'Malah lapan kerugian berturut-turut berlaku dalam hampir separuh kes, kira-kira empat puluh sembilan peratus.', en: 'Even eight losses in a row happens in almost half of cases: about forty-nine percent.' },
          { t: 'Dengan win rate lima puluh peratus, lima kerugian berturut-turut masih berlaku dalam kira-kira lapan puluh satu peratus kes.', en: 'With a fifty percent win rate, five losses in a row still happens in about eighty-one percent of cases.' },
          { t: 'Jadi rentetan kerugian bukan bukti sistem rosak. Ia sebahagian daripada kebarangkalian. Yang penting ialah saiz risiko supaya anda boleh terus bertahan.', en: 'So a losing streak is not proof that a system is broken. It is part of probability. What matters is sizing risk so that you survive it.' }
        ],
        cols: ['Win rate', '≥ 5 losses in a row', '≥ 6 losses in a row', '≥ 8 losses in a row'],
        colw: [360, 480, 480, 480],
        rows: [
          ['40%', ST.w40[0], ST.w40[1], ST.w40[2]],
          ['50%', ST.w50[0], ST.w50[1], ST.w50[2]]
        ],
        rowK: [[2, .3], [4, .3]],
        tag: { t: 'P(AT LEAST ONE STREAK) IN 100 INDEPENDENT TRADES · MATHEMATICAL ILLUSTRATION', k: 1, d: 1, y: 420 },
        note: { t: 'A losing streak is not proof that the system is broken. Size risk so you can survive it.', k: 5, d: .3, y: 490 }
      }),
      /* 14 DISCIPLINE TOOLS */
      L.cards({
        label: 'DISCIPLINE TOOLS', kicker: 'DISCIPLINE', title: 'Six tools that protect decisions from emotion', cols: 3, h: 250, good: true,
        cues: [
          { t: 'Disiplin bukan sifat semula jadi. Ia dibina dengan alat dan peraturan.', en: 'Discipline is not a personality trait. It is built with tools and rules.' },
          { t: 'Pertama, jurnal trading: rekod setiap trade, termasuk emosi anda. Kedua, senarai semak sebelum trade, supaya setiap entry mengikut peraturan yang sama.', en: 'One, a trading journal: record every trade, including your emotions. Two, a pre-trade checklist, so every entry follows the same rules.' },
          { t: 'Ketiga, semakan berkala, setiap minggu atau setiap dua puluh trade, untuk mencari corak kesilapan.', en: 'Three, a regular review, weekly or every twenty trades, to find patterns in your mistakes.' },
          { t: 'Keempat, had kerugian harian. Kelima, had drawdown maksimum, yang memaksa anda berhenti dan menilai semula.', en: 'Four, a daily loss limit. Five, a maximum drawdown limit, which forces you to stop and reassess.' },
          { t: 'Keenam, peraturan rentetan kerugian: selepas beberapa kerugian berturut-turut, ambil rehat sebelum trade seterusnya.', en: 'Six, a consecutive-loss rule: after several losses in a row, take a break before the next trade.' }
        ],
        cards: [
          { t: 'Trading journal', b: 'Every trade: setup, plan, result, emotion, lesson.', k: 1, c: '#26a69a' },
          { t: 'Pre-trade checklist', b: 'Same rules before every entry. No checklist, no trade.', k: 1, d: 3, c: '#26a69a' },
          { t: 'Regular review', b: 'Weekly or every 20 trades: find repeated mistakes.', k: 2, c: '#26a69a' },
          { t: 'Daily loss limit', b: 'Hit it, stop trading for the day. No exceptions.', k: 3, c: '#e8b44c' },
          { t: 'Maximum drawdown', b: 'Hit it, pause and reassess the whole plan.', k: 3, d: 2.5, c: '#e8b44c' },
          { t: 'Consecutive-loss rule', b: 'After a set number of losses in a row, take a break.', k: 4, c: '#e8b44c' }
        ]
      }),
      /* 15 CIRCUIT BREAKERS */
      L.calc({
        label: 'PERSONAL CIRCUIT BREAKERS', kicker: 'RISK LIMITS', title: 'Personal circuit breakers — set before the session', h: 470, fs: 27,
        ptitle: 'ILLUSTRATIVE THRESHOLDS · $10,000 ACCOUNT · 1% RISK PER TRADE',
        cues: [
          { t: 'Mari jadikan had ini nyata, dengan contoh akaun sepuluh ribu dolar dan risiko satu peratus setiap trade, iaitu seratus dolar.', en: 'Let us make these limits concrete: a ten-thousand-dollar account, risking one percent per trade, which is one hundred dollars.' },
          { t: 'Had kerugian harian tiga peratus bermaksud tiga ratus dolar. Selepas tiga kerugian penuh, anda berhenti untuk hari itu.', en: 'A three percent daily loss limit means three hundred dollars. After three full losses, you stop for the day.' },
          { t: 'Peraturan rentetan: selepas tiga kerugian berturut-turut, berehat dan semak jurnal sebelum trade seterusnya.', en: 'The streak rule: after three losses in a row, step away and review your journal before the next trade.' },
          { t: 'Had drawdown maksimum sepuluh peratus, atau seribu dolar daripada puncak akaun, bermaksud berhenti dan nilai semula keseluruhan pelan.', en: 'A maximum drawdown limit of ten percent, one thousand dollars from the account peak, means stop and reassess the whole plan.' },
          { t: 'Ini angka ilustrasi, bukan standard. Tentukan had anda sendiri, tetapi tentukan sebelum sesi bermula, bukan semasa anda sedang rugi.', en: 'These are illustrative numbers, not standards. Set your own limits, but set them before the session starts, not while you are losing.' }
        ],
        lines: [
          { t: 'Risk per trade     1% × $10,000  = <span class="em">$100</span>', k: 0, d: 2 },
          { t: 'Daily loss limit   3%            = <span style="color:#e8b44c">$300</span>  → stop for the day', k: 1, d: .3 },
          { t: 'Streak rule        3 losses in a row → break + journal review', k: 2, d: .3 },
          { t: 'Max drawdown       10% from peak = <span style="color:#ef5350">$1,000</span> → reassess plan', k: 3, d: .3 },
          { t: '<span style="color:#9aa8be">Gaps can make a single loss larger than $100</span>', k: 3, d: 4 },
          { t: '<span style="color:#9aa8be">Thresholds are illustrative — not standards</span>', k: 4, d: .5 }
        ],
        side: { kicker: 'WHY PRE-SET', title: 'Decide limits while calm', k: 4, items: [{ t: 'Limits set mid-loss are negotiable', c: '#ef5350', k: 4, d: 1.5 }, { t: 'Limits set in advance are rules', c: '#26a69a', k: 4, d: 3 }, { t: 'Write them down', c: '#e8b44c', k: 4, d: 4.5 }], size: 24 }
      }),
      /* 16 JOURNAL */
      L.table({
        label: 'TRADING JOURNAL', kicker: 'TRADING JOURNAL', title: 'Record the decision — not only the result',
        cues: [
          { t: 'Inilah contoh catatan jurnal untuk trade NVDA yang hipotetikal tadi.', en: 'Here is an example journal entry, for the hypothetical NVDA trade from earlier.' },
          { t: 'Rekod setup, entry, Stop Loss, Take Profit, nisbah dan saiz, semuanya sebelum trade.', en: 'Record the setup, entry, stop, target, ratio and size, all before the trade.' },
          { t: 'Kemudian rekod emosi anda pada skala satu hingga lima, dan sama ada anda mengikut pelan.', en: 'Then record your emotion on a scale of one to five, and whether you followed the plan.' },
          { t: 'Lajur terpenting ialah pengajaran. Selepas dua puluh trade, corak akan kelihatan: bila anda melanggar peraturan, dan mengapa.', en: 'The most important column is the lesson. After twenty trades, patterns appear: when you break rules, and why.' }
        ],
        cols: ['Field', 'Example entry (hypothetical)'],
        colw: [520, 1280],
        rows: [
          ['Setup', 'NVDA · break of 140 · higher low 137'],
          ['Plan', 'Entry 138.50 · SL 136.00 · TP 143.50 · 1:2'],
          ['Size', '40 shares · risk $100 (1%)'],
          ['Emotion before (1–5)', '4 · anxious after three losses'],
          ['Plan followed?', 'No · skipped the trigger'],
          ['Outcome', 'Target reached without me · later chased at 149.50'],
          ['Lesson', 'Fear after losses → skip → FOMO. Rule: valid setup = execute.']
        ],
        rowK: [[1, .3], [1, 2], [1, 3.5], [2, .3], [2, 2.5], [3, .3], [3, 2.5]], fs: 23
      }),
      /* 17 PRE-TRADE EMOTIONAL CHECK */
      L.sop({
        label: 'EMOTIONAL CHECK', kicker: 'BEFORE YOU HIT “BUY”', title: 'Six questions to ask yourself', cols: 2, fs: 24, h: 96,
        cues: [
          { t: 'Sebelum menekan Buy, tanya enam soalan ini.', en: 'Before you hit Buy, ask yourself these six questions.' },
          { t: 'Adakah saya cuba menebus kerugian? Adakah saya menemui setup ini sebelum harga bergerak, atau selepas?', en: 'Am I trying to recover a loss? Did I find this setup before price moved, or after?' },
          { t: 'Adakah invalidation saya jelas? Adakah saiz posisi mengikut pelan?', en: 'Is my invalidation clearly defined? Is my position size exactly as planned?' },
          { t: 'Adakah saya akan mengambil trade ini jika trade terakhir saya menang? Dan bolehkah saya menerima kerugian ini dengan tenang?', en: 'Would I take this trade if my last trade had been a winner? And can I accept this loss calmly?' },
          { t: 'Jika mana-mana jawapan membimbangkan anda, jangan masuk. Pasaran akan menawarkan peluang lain.', en: 'If any answer worries you, do not enter. The market will offer other opportunities.' }
        ],
        steps: [
          { t: 'Am I trying to recover a loss?', k: 1 },
          { t: 'Did I find this setup before price moved?', k: 1, d: 2 },
          { t: 'Is my invalidation clearly defined?', k: 2 },
          { t: 'Is my size exactly as planned?', k: 2, d: 2 },
          { t: 'Would I take it if my last trade had won?', k: 3 },
          { t: 'Can I accept this loss calmly?', k: 3, d: 3, hl: true, c: '#e8b44c' }
        ],
        note: { t: 'Any worrying answer → do not enter. Another opportunity will come.', k: 4, d: .5 }
      }),
      /* 18 COMMON MISTAKES */
      L.cards({
        label: 'COMMON MISTAKES', kicker: 'COMMON MISTAKES & MISCONCEPTIONS', title: 'Where emotional control breaks down', cols: 3, h: 250, bad: true,
        cues: [
          { t: 'Kesilapan biasa berkaitan emosi.', en: 'Common emotional mistakes.' },
          { t: 'Memindahkan Stop Loss ke bawah untuk mengelak kerugian, dan menambah posisi yang rugi tanpa pelan.', en: 'Moving the stop lower to avoid a loss, and adding to a losing position without a plan.' },
          { t: 'Menambah saiz selepas kemenangan atau kerugian, dan trading kerana bosan.', en: 'Increasing size after wins or losses, and trading out of boredom.' },
          { t: 'Menilai sistem berdasarkan beberapa trade sahaja, dan mempercayai bahawa trader profesional tidak mempunyai emosi. Mereka ada. Mereka cuma mempunyai peraturan.', en: 'Judging a system on a handful of trades, and believing professionals have no emotions. They do. They just have rules.' }
        ],
        cards: [
          { t: 'Moving the stop', b: 'Lowering the stop to avoid realising a loss.', k: 1 },
          { t: 'Unplanned averaging down', b: 'Adding to a loser because the price is “cheaper”.', k: 1, d: 3 },
          { t: 'Size follows mood', b: 'Bigger after wins, bigger again to recover losses.', k: 2 },
          { t: 'Boredom trades', b: 'Trading because the screen is open, not because a setup exists.', k: 2, d: 3 },
          { t: 'Judging on 5 trades', b: 'Small samples prove nothing — good or bad.', k: 3 },
          { t: '“Pros feel nothing”', b: 'Professionals feel emotion. They follow rules anyway.', k: 3, d: 3.5 }
        ]
      }),
      /* 19 KEY LESSON */
      L.statement({
        label: 'KEY LESSON', kicker: 'KEY LESSON', fs: 66,
        text: 'Professional trading is not about controlling the market. It is about <span style="color:#e8b44c">controlling your decisions.</span>',
        cues: [{ t: 'Pengajaran utama video ini:', en: 'The key lesson of this video:' }, { t: 'Trading profesional bukan tentang mengawal pasaran. Ia tentang mengawal keputusan anda.', en: 'Professional trading is not about controlling the market. It is about controlling your decisions.' }],
        subs: [{ t: 'Plan while calm · execute by rule · review with honesty.', k: 1, d: 1.5 }]
      }),
      /* 20 SUMMARY */
      L.summary({
        title: 'Emotional Control — what to remember', size: 29,
        points: [
          { t: 'Emotions are normal — the goal is that they do not rewrite the plan', s: { t: 'Emosi adalah normal. Matlamatnya ialah emosi tidak mengubah pelan anda.', en: 'Emotions are normal. The goal is that they do not rewrite your plan.' } },
          { t: 'Eight biases: fear, greed, FOMO, revenge, overconfidence, loss aversion, confirmation, anchoring', s: { t: 'Lapan bias: takut, tamak, FOMO, revenge, terlalu yakin, loss aversion, confirmation bias dan anchoring.', en: 'Eight biases: fear, greed, FOMO, revenge, overconfidence, loss aversion, confirmation bias, and anchoring.' } },
          { t: 'Losing streaks are statistically normal — size risk to survive them', s: { t: 'Rentetan kerugian adalah normal secara statistik. Saizkan risiko supaya anda boleh bertahan.', en: 'Losing streaks are statistically normal. Size your risk so you can survive them.' } },
          { t: 'Journal · checklist · review · daily loss limit · max drawdown · breaks', s: { t: 'Gunakan jurnal, senarai semak, semakan, had kerugian harian, had drawdown maksimum dan rehat.', en: 'Use a journal, a checklist, reviews, a daily loss limit, a maximum drawdown limit, and breaks.' } },
          { t: 'Set every limit before the session — never during a loss', s: { t: 'Tetapkan setiap had sebelum sesi bermula, bukan semasa anda sedang rugi.', en: 'Set every limit before the session starts, never during a loss.' } }
        ]
      }),
      L.m5series(4, [
        { t: 'Ini ialah video keempat daripada enam video dalam Modul 5.', en: 'This is the fourth of six videos in Module 5.' },
        { t: 'Seterusnya, dalam Video 5, kita pelajari position sizing secara terperinci: berapa banyak saham untuk dibeli, supaya kerugian kekal dalam had yang anda tetapkan.', en: 'Next, in Video 5, we study position sizing in detail: how many shares to buy, so that a loss stays within the limit you set.' }
      ]),
      L.m5refs([
        ['Mark Douglas — Trading in the Zone (Prentice Hall Press, 2000)', 'Probability thinking · discipline'],
        ['Alexander Elder — The New Trading for a Living (Wiley, 2014)', 'Trading psychology · record keeping'],
        ['Daniel Kahneman & Amos Tversky — Prospect Theory (Econometrica, 1979)', 'Loss aversion'],
        ['Daniel Kahneman — Thinking, Fast and Slow (2011)', 'Biases · anchoring'],
        ['Hersh Shefrin & Meir Statman — The Disposition Effect (Journal of Finance, 1985)', 'Selling winners, holding losers'],
        ['Investor.gov (U.S. SEC) — Investor education resources', 'Investor behaviour · risk']
      ]),
      L.m5close('Next: Video 05 — Position Sizing')
    ]
  }, L.M5);
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
