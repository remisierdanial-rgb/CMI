/* CMI Equity Series · Module 4 — VIDEO 4.5B: Breakout, Pullback & ORB Execution (brief §9 C–E) */
(function () {
  const L = typeof window !== 'undefined' ? window.L : require('../_lib.js');
  const E = typeof window !== 'undefined' ? window.E : require('../_eq.js');
  const Q = E.Q, C = { bull: '#26a69a', bear: '#ef5350', amber: '#e8b44c', blue: '#5b8def', liq: '#22d3ee', poi: '#8b7cf6', green: '#34d399', elec: '#2f80ff', text: '#f1f5fb', dim: '#5f6e86' };
  const fix = k => k.map(c => [c[0], Math.max(...c), Math.min(...c), c[3]].map(E.r2));
  /* rows of [high, low, close]; open = previous close */
  const seq = (open, rows) => { let o = open; return fix(rows.map(([h, l, c]) => { const k = [o, h, l, c]; o = c; return k; })); };

  /* ---- breakout outcomes: base capped at R = 1.60 (fictional) ---- */
  const R = 1.60;
  const base = fix(E.ohlc(E.path([[0, 1.30], [8, 1.59], [12, 1.50], [16, 1.59], [20, 1.52], [24, 1.58]], 501, .008), { seed: 502 }).map(c => c.map(x => Math.min(x, R))));
  const last = base[base.length - 1][3];
  const okK = base.concat(seq(last, [[1.65, 1.58, 1.64], [1.67, 1.62, 1.66], [1.70, 1.65, 1.69], [1.72, 1.67, 1.71], [1.75, 1.70, 1.74], [1.79, 1.73, 1.78]]));
  const fbK = base.concat(seq(last, [[1.64, 1.58, 1.63], [1.64, 1.56, 1.57], [1.58, 1.52, 1.53], [1.55, 1.50, 1.51]]));
  const rtK = base.concat(seq(last, [[1.65, 1.58, 1.64], [1.65, 1.60, 1.61], [1.63, 1.60, 1.62], [1.68, 1.61, 1.67], [1.71, 1.66, 1.70]]));
  const chK = base.concat(seq(last, [[1.65, 1.58, 1.64], [1.70, 1.63, 1.69], [1.77, 1.68, 1.76], [1.77, 1.69, 1.70], [1.71, 1.64, 1.65]]));
  const bV = E.vols(base.length, 500000, 503, {}, .25), vOk = bV.concat([1300000, 900000, 800000, 700000, 750000, 800000]), vFb = bV.concat([650000, 1100000, 1000000, 800000]);
  const CH = { plan: 1.64, sl: 1.57, chase: 1.76, tgt: 1.78 };
  CH.r0 = E.r2(CH.plan - CH.sl); CH.r1 = E.r2(CH.chase - CH.sl); CH.mult = (CH.r1 / CH.r0).toFixed(2); CH.rw0 = E.r2(CH.tgt - CH.plan); CH.rw1 = E.r2(CH.tgt - CH.chase);
  E.chk(CH.r0 === .07 && CH.r1 === .19 && CH.rw1 === .02, 'chase maths');
  /* successful breakout plan */
  const BO = { entry: okK[base.length][3], sl: E.r2(R - .03) }; BO.risk = E.r2(BO.entry - BO.sl); BO.tp = E.r2(BO.entry + 2 * BO.risk);
  E.chk(E.hi(okK) >= BO.tp, 'breakout reaches 2R');

  /* ---- pullback complete example (stock MNO, fictional) ---- */
  const up = fix(E.ohlc(E.path([[0, 0.80], [10, 1.04], [14, 0.98], [18, 1.045], [30, 1.20]], 511, .01), { seed: 512 }).map(c => c.map(x => Math.min(x, 1.20))));
  const pull = seq(up[up.length - 1][3], [[1.20, 1.15, 1.16], [1.17, 1.12, 1.13], [1.14, 1.09, 1.10], [1.11, 1.07, 1.08], [1.09, 1.06, 1.07], [1.08, 1.03, 1.07], [1.09, 1.06, 1.08], [1.11, 1.07, 1.10]]);
  const out = seq(1.10, [[1.13, 1.09, 1.12], [1.16, 1.11, 1.15], [1.19, 1.14, 1.18], [1.21, 1.16, 1.17], [1.24, 1.17, 1.23], [1.27, 1.22, 1.26], [1.29, 1.25, 1.28], [1.30, 1.26, 1.27]]);
  const PK = up.concat(pull), PKo = PK.concat(out), pn = up.length, ham = pn + 5, conf = pn + 7, minorHi = E.hi(PK, pn + 4, pn + 6);
  const PB = { zone: [1.02, 1.05], entry: PK[conf][3], sl: 1.01, t1: 1.20 }; PB.risk = E.r2(PB.entry - PB.sl); PB.t2 = E.r2(PB.entry + 2 * PB.risk); PB.rr1 = ((PB.t1 - PB.entry) / PB.risk).toFixed(2);
  E.chk(PK[conf][3] > minorHi && PK[ham][2] >= PB.zone[0] && PK[ham][2] <= PB.zone[1] && PB.t2 === 1.28 && E.hi(out) >= PB.t2 && E.lo(out) > PB.sl, 'pullback example');
  const PV = E.vols(pn, 700000, 513, { 18: 1.8, 19: 1.6 }, .25).concat([600000, 520000, 450000, 400000, 350000, 380000, 500000, 950000]), PVo = PV.concat([800000, 760000, 820000, 600000, 900000, 850000, 880000, 600000]);

  /* ---- ORB: 5-minute candles from 9:00 (fictional; prior close 1.50) ---- */
  const orb = fix([[1.51, 1.54, 1.50, 1.53], [1.53, 1.55, 1.52, 1.52], [1.52, 1.53, 1.51, 1.52]]);
  const orH = E.hi(orb), orL = E.lo(orb);
  const oK = orb.concat(seq(1.52, [[1.54, 1.51, 1.53], [1.55, 1.52, 1.54], [1.57, 1.54, 1.56], [1.58, 1.55, 1.57], [1.58, 1.56, 1.57], [1.60, 1.57, 1.59], [1.61, 1.58, 1.60], [1.62, 1.59, 1.61], [1.63, 1.60, 1.62], [1.65, 1.61, 1.64]]));
  const oV = [900000, 600000, 450000, 300000, 280000, 820000, 500000, 380000, 450000, 420000, 400000, 380000, 520000];
  const ORB = { entry: oK[5][3], sl: 1.52 }; ORB.risk = E.r2(ORB.entry - ORB.sl); ORB.tp = E.r2(ORB.entry + 2 * ORB.risk);
  E.chk(orH === 1.55 && orL === 1.50 && ORB.risk === .04 && ORB.tp === 1.64 && E.hi(oK) >= ORB.tp && E.lo(oK, 6) > ORB.sl, 'ORB maths');
  const fK = orb.concat(seq(1.52, [[1.54, 1.51, 1.53], [1.57, 1.53, 1.56], [1.57, 1.53, 1.54], [1.55, 1.51, 1.52], [1.53, 1.49, 1.50], [1.51, 1.48, 1.49]]));
  const fV = [900000, 600000, 450000, 300000, 560000, 620000, 700000, 800000, 650000];
  const FL = { entry: fK[4][3], exit: fK[5][3] }; FL.loss = E.r2(FL.entry - FL.exit); FL.R = (FL.loss / ORB.risk).toFixed(2);
  const tl = (ch, C, A, k, d, n) => { for (let i = 0; i < n; i += 3) ch.label({ i, p: ch.o.yMin + (ch.o.yMax - ch.o.yMin) * .03, t: `${9 + Math.floor(i / 12)}:${String((i % 12) * 5).padStart(2, '0')}`, c: C.dim, at: A(k, d), fs: 13, fill: 'none' }); };

  const EPISODE = E.ep({
    id: 'm4_45b', video: 'VIDEO 4.5B', title: 'Breakout, Pullback & ORB Execution',
    scenes: [
      L.title({
        kicker: 'VIDEO 4.5B · MODULE 4 · PRO STYLE & STRATEGY', title: 'Breakout, Pullback<br>& ORB Execution', sub: 'Three strategies · rules · invalidation · mistakes', subY: 360,
        cues: Q([['Selamat datang ke Video 4.5B. Sekarang kita tukar watchlist menjadi pelaksanaan.', 'Welcome to Video 4.5B. Now we turn the watchlist into execution.'],
          ['Kita lalui tiga strategi: breakout, pullback, dan opening range breakout, atau ORB.', 'We go through three strategies: breakout, pullback, and the opening range breakout, or ORB.'],
          ['Untuk setiap strategi, kita tetapkan syarat, pengesahan, entry, stop-loss, sasaran, invalidation dan kesilapan biasa.', 'For each strategy, we define the conditions, confirmation, entry, stop-loss, target, invalidation and common mistakes.'],
          ['Semua contoh adalah fiksyen, dan setiap strategi boleh gagal. Matlamat kita ialah proses yang konsisten, bukan kepastian.', 'All examples are fictional, and every strategy can fail. Our goal is a consistent process, not certainty.']]),
        obj: [{ t: 'Breakout: success · false · retest · chasing', k: 1 }, { t: 'Pullback: a complete worked example', k: 1, d: 1.5 }, { t: 'ORB: the first 15 minutes', k: 1, d: 3 }, { t: 'Managing false breakouts', k: 2 }, { t: 'Choosing the right strategy', k: 3 }]
      }),
      L.sop({
        label: 'BREAKOUT · SEVEN STEPS', kicker: 'STRATEGY 1 · BREAKOUT', title: 'Seven steps of a breakout trade', cols: 2, fs: 23, h: 84,
        cues: Q([['Strategi pertama: breakout. Tujuh langkah.', 'Strategy one: the breakout. Seven steps.'],
          ['Satu, kenal pasti rintangan yang jelas daripada analisis hujung minggu. Dua, tunggu harga menembusi rintangan itu. Jangan masuk lebih awal.', 'One, identify clear resistance from your weekend analysis. Two, wait for price to break through it. Do not enter early.'],
          ['Tiga, perhatikan volume: breakout yang sihat biasanya disertai volume yang meningkat. Empat, sahkan penerimaan harga, iaitu harga ditutup dan bertahan di atas paras itu.', 'Three, watch the volume: a healthy breakout is usually accompanied by rising volume. Four, confirm price acceptance, meaning price closes and holds above the level.'],
          ['Lima, kenal pasti entry mengikut pelan. Enam, tetapkan stop-loss di bawah paras breakout. Tujuh, tentukan sasaran sebelum masuk.', 'Five, identify the entry according to the plan. Six, set the stop-loss below the breakout level. Seven, define the target before entering.']]),
        steps: [{ t: 'Identify resistance', k: 1 }, { t: 'Wait for the breakout', k: 1, d: 3 }, { t: 'Observe volume', k: 2 }, { t: 'Confirm price acceptance', k: 2, d: 3, hl: true }, { t: 'Identify the entry', k: 3 }, { t: 'Set the stop loss', k: 3, d: 2 }, { t: 'Determine the target', k: 3, d: 4 }]
      }),
      E.chart({
        label: 'BREAKOUT · SUCCESSFUL', kicker: 'BREAKOUT · WORKED EXAMPLE', title: 'A breakout with acceptance', cand: okK, vol: vOk, volH: 100, slots: okK.length + 5,
        ptitle: 'STOCK STU · DAILY · FICTIONAL ILLUSTRATION', rev: [[base.length - 1, 0, .1, .04], [base.length, 1, 0, .3], [okK.length - 1, 3, 1.5, .6]],
        side: { kicker: 'PLAN', title: 'Breakout trade', calc: [{ t: `Level   ${E.RM(R)}`, k: 0, d: 1 }, { t: `Entry   <span class="em">${E.RM(BO.entry)}</span>`, k: 1, d: 2 }, { t: `Stop    <span style="color:#ef5350">${E.RM(BO.sl)}</span>`, k: 2 }, { t: `Risk    ${E.RM(BO.risk)}`, k: 2, d: 1.5 }, { t: `Target  <span style="color:#26a69a">${E.RM(BO.tp)}</span> · 2R`, k: 2, d: 3 }], fs: 21, cy: 160, lh: 50, note: { t: 'Invalid: close back below the level.', c: '#ef5350', k: 3, y: 120 } },
        cues: Q([[`Contoh fiksyen: rintangan pada ${E.RM(R)} telah menghadkan harga beberapa kali.`, `A fictional example: resistance at ${E.RM(R)} has capped price several times.`],
          [`Candle breakout ditutup pada ${E.RM(BO.entry)}, jelas di atas rintangan, dengan volume yang tinggi. Entry mengikut pelan pada penutupan ini.`, `The breakout candle closes at ${E.RM(BO.entry)}, clearly above resistance, on high volume. The entry follows the plan at this close.`],
          [`Stop-loss di ${E.RM(BO.sl)}, sedikit di bawah paras breakout. Risiko ${E.RM(BO.risk)} sesaham, dan sasaran 2R pada ${E.RM(BO.tp)}.`, `Stop-loss at ${E.RM(BO.sl)}, just below the breakout level. Risk is ${E.RM(BO.risk)} per share, with a 2R target at ${E.RM(BO.tp)}.`],
          ['Hari-hari berikutnya, harga bertahan di atas paras dan bergerak ke sasaran. Ini satu hasil yang mungkin, bukan jaminan.', 'Over the following days, price holds above the level and moves to the target. This is one possible outcome, not a guarantee.']]),
        ann: (ch, S, C, A) => { ch.hline({ p: R, c: C.amber, label: `RESISTANCE ${E.f2(R)}`, at: A(0, .5), side: 'left', from: 0 }); ch.hline({ p: BO.entry, from: base.length - 1, c: C.text, label: `ENTRY ${E.f2(BO.entry)}`, at: A(1, 1.5), solid: true }); ch.hline({ p: BO.sl, from: base.length - 1, c: C.bear, label: `STOP ${E.f2(BO.sl)}`, at: A(2, .3), solid: true }); ch.hline({ p: BO.tp, from: base.length - 1, c: C.bull, label: `TARGET ${E.f2(BO.tp)}`, at: A(2, 2), solid: true }); }
      }),
      E.multi({
        label: 'BREAKOUT · FOUR OUTCOMES', kicker: 'BREAKOUT SCENARIOS', title: 'Successful · false · retest · chasing', h: 470,
        cues: Q([['Empat senario breakout yang perlu anda kenal. Semuanya fiksyen.', 'Four breakout scenarios you need to recognise. All are fictional.'],
          ['Breakout berjaya: harga ditutup di atas rintangan dan terus bertahan. Breakout palsu: harga menembusi, kemudian ditutup semula di bawah paras dan jatuh. Stop-loss melindungi anda.', 'A successful breakout: price closes above resistance and keeps holding. A false breakout: price breaks through, then closes back below the level and falls. The stop-loss protects you.'],
          ['Breakout retest: selepas breakout, harga kembali menguji paras lama, yang kini bertindak sebagai sokongan, dan kemudian naik semula. Sesetengah trader menunggu retest untuk entry dengan stop yang lebih rapat, tetapi retest tidak selalu berlaku.', 'A breakout retest: after the breakout, price returns to test the old level, which now acts as support, and then rises again. Some traders wait for the retest for a tighter stop, but a retest does not always happen.'],
          ['Mengejar harga: trader terlepas breakout, kemudian membeli selepas beberapa candle besar, betul-betul sebelum harga menarik balik. Lihat kesannya pada risiko.', 'Chasing price: the trader misses the breakout, then buys after several large candles, right before price pulls back. Look at the effect on risk.']]),
        panels: [{ cand: okK, vol: vOk, title: 'SUCCESSFUL', k: 1, tag: 'HOLDS ABOVE', tagc: C.bull, ann: (ch, S, C, A) => ch.hline({ p: R, c: C.amber, at: A(1, 0), from: 0 }) },
          { cand: fbK, vol: vFb, title: 'FALSE BREAKOUT', k: 1, d: 4, tag: 'CLOSES BACK BELOW', tagc: C.bear, td: 5.5, ann: (ch, S, C, A) => ch.hline({ p: R, c: C.amber, at: A(1, 4), from: 0 }) },
          { cand: rtK, title: 'RETEST', k: 2, tag: 'OLD RESISTANCE → SUPPORT', tagc: C.elec, ann: (ch, S, C, A) => { ch.hline({ p: R, c: C.amber, at: A(2, 0), from: 0 }); ch.marker({ i: base.length + 1, p: 1.60, c: C.elec, at: A(2, 3), pos: 'below' }); } },
          { cand: chK, title: 'CHASING', k: 3, tag: 'BOUGHT THE TOP', tagc: C.bear, ann: (ch, S, C, A) => { ch.hline({ p: R, c: C.amber, at: A(3, 0), from: 0 }); ch.marker({ i: base.length + 2, p: 1.76, c: C.bear, at: A(3, 3) }); } }]
      }),
      L.calc({
        label: 'CHASING · RISK MATHS', kicker: 'WHY CHASING HURTS', title: 'Same stock, much worse trade', h: 470, fs: 28, lh: 56,
        cues: Q([['Mari kira kesan mengejar harga. Contoh fiksyen.', 'Let us calculate the effect of chasing. A fictional example.'],
          [`Entry yang dirancang ${E.RM(CH.plan)}, stop ${E.RM(CH.sl)}, risiko ${E.RM(CH.r0)}. Sasaran ${E.RM(CH.tgt)}, ganjaran ${E.RM(CH.rw0)}, iaitu 2R.`, `The planned entry is ${E.RM(CH.plan)}, the stop ${E.RM(CH.sl)}, risk ${E.RM(CH.r0)}. The target is ${E.RM(CH.tgt)}, a reward of ${E.RM(CH.rw0)}, which is 2R.`],
          [`Trader yang mengejar membeli pada ${E.RM(CH.chase)} dengan stop yang sama. Risiko menjadi ${E.RM(CH.r1)}, iaitu ${CH.mult} kali ganda.`, `The chasing trader buys at ${E.RM(CH.chase)} with the same stop. Risk becomes ${E.RM(CH.r1)}, which is ${CH.mult} times larger.`],
          [`Dan baki ganjaran ke sasaran hanya ${E.RM(CH.rw1)}. Risiko ${E.RM(CH.r1)} untuk ganjaran ${E.RM(CH.rw1)} bukan dagangan yang baik, walaupun saham yang sama.`, `And the remaining reward to the target is only ${E.RM(CH.rw1)}. Risking ${E.RM(CH.r1)} to make ${E.RM(CH.rw1)} is not a good trade, even in the same stock.`],
          ['Peraturan: jika anda terlepas entry, biarkan. Tunggu setup seterusnya, seperti retest atau konsolidasi baru.', 'The rule: if you miss the entry, let it go. Wait for the next setup, such as a retest or a new consolidation.']]),
        ptitle: 'FICTIONAL EXAMPLE', lines: [{ t: `Planned  entry ${E.f2(CH.plan)} · stop ${E.f2(CH.sl)} · risk <span class="em">${E.f2(CH.r0)}</span>`, k: 1 }, { t: `         reward ${E.f2(CH.tgt)} − ${E.f2(CH.plan)} = ${E.f2(CH.rw0)} → <span style="color:#26a69a">2R</span>`, k: 1, d: 3 }, { t: `Chased   entry ${E.f2(CH.chase)} · same stop · risk <span style="color:#ef5350">${E.f2(CH.r1)}</span>`, k: 2 }, { t: `         = ${E.f2(CH.r1)} ÷ ${E.f2(CH.r0)} = <span style="color:#ef5350">${CH.mult}×</span> the risk`, k: 2, d: 2.5 }, { t: `         reward ${E.f2(CH.tgt)} − ${E.f2(CH.chase)} = <span style="color:#ef5350">${E.f2(CH.rw1)}</span>`, k: 3 }],
        side: { kicker: 'RULE', title: 'Missed it? Let it go.', items: [{ t: 'Risk up, reward down', c: C.bear, k: 3, d: 2 }, { t: 'Wait for a retest', c: C.elec, k: 4 }, { t: 'Or a new base', c: C.amber, k: 4, d: 1.5 }] }
      }),
      L.sop({
        label: 'PULLBACK · SEVEN STEPS', kicker: 'STRATEGY 2 · PULLBACK', title: 'Seven steps of a pullback trade', cols: 2, fs: 23, h: 84,
        cues: Q([['Strategi kedua: pullback. Juga tujuh langkah.', 'Strategy two: the pullback. Also seven steps.'],
          ['Satu, kenal pasti trend utama yang bullish. Dua, kenal pasti retracement. Tiga, cari zon sokongan.', 'One, identify a bullish major trend. Two, identify the retracement. Three, locate the support zone.'],
          ['Empat, perhatikan tekanan jualan: adakah ia semakin lemah? Lima, tunggu pengesahan bullish.', 'Four, observe the selling pressure: is it weakening? Five, wait for bullish confirmation.'],
          ['Enam, laksanakan berdasarkan entry yang dirancang, bukan secara spontan. Tujuh, urus invalidation: jika zon sokongan pecah, keluar mengikut pelan.', 'Six, execute based on the planned entry, not on impulse. Seven, manage invalidation: if the support zone breaks, exit according to the plan.']]),
        steps: [{ t: 'Identify a bullish major trend', k: 1 }, { t: 'Identify the retracement', k: 1, d: 2 }, { t: 'Locate support', k: 1, d: 4 }, { t: 'Observe selling pressure', k: 2 }, { t: 'Wait for bullish confirmation', k: 2, d: 2.5, hl: true }, { t: 'Execute the planned entry', k: 3 }, { t: 'Manage invalidation', k: 3, d: 3 }]
      }),
      E.chart({
        label: 'PULLBACK · THE PLAN', kicker: 'PULLBACK · COMPLETE EXAMPLE', title: 'Stock MNO — building the plan', cand: PK, vol: PV, volH: 100, slots: PKo.length + 3, extra: [PB.t2],
        ptitle: 'STOCK MNO · DAILY · FICTIONAL ILLUSTRATION', rev: [[pn - 1, 0, .1, .04], [conf, 1, 0, .5]],
        side: { kicker: 'PLAN', title: 'Written before entry', calc: [{ t: `Zone    ${E.f2(PB.zone[0])}–${E.f2(PB.zone[1])}`, k: 1, d: 1 }, { t: `Entry   <span class="em">${E.RM(PB.entry)}</span>`, k: 2 }, { t: `Stop    <span style="color:#ef5350">${E.RM(PB.sl)}</span>`, k: 3 }, { t: `Risk    ${E.RM(PB.risk)}`, k: 3, d: 1.5 }, { t: `T1      ${E.RM(PB.t1)} · ${PB.rr1}R`, k: 4 }, { t: `T2      ${E.RM(PB.t2)} · 2R`, k: 4, d: 2 }], fs: 21, cy: 160, lh: 50 },
        cues: Q([['Sekarang contoh pullback yang lengkap. Saham fiksyen MNO berada dalam uptrend yang jelas.', 'Now a complete pullback example. The fictional stock MNO is in a clear uptrend.'],
          [`Harga menarik balik ke zon sokongan ${E.RM(PB.zone[0])} hingga ${E.RM(PB.zone[1])}, iaitu kawasan breakout sebelumnya. Volume mengecil, dan candle menunjukkan penolakan di zon.`, `Price pulls back into the ${E.RM(PB.zone[0])} to ${E.RM(PB.zone[1])} support zone, the earlier breakout area. Volume shrinks, and a candle shows rejection at the zone.`],
          [`Pengesahan: candle bullish ditutup pada ${E.RM(PB.entry)}, di atas high kecil ${E.RM(minorHi)}. Ini entry yang dirancang.`, `Confirmation: a bullish candle closes at ${E.RM(PB.entry)}, above the minor high of ${E.RM(minorHi)}. This is the planned entry.`],
          [`Stop-loss di ${E.RM(PB.sl)}, di bawah zon. Risiko ${E.RM(PB.risk)} sesaham.`, `Stop-loss at ${E.RM(PB.sl)}, below the zone. Risk is ${E.RM(PB.risk)} per share.`],
          [`Sasaran pertama ialah high sebelumnya, ${E.RM(PB.t1)}, kira-kira ${PB.rr1}R. Sasaran kedua ${E.RM(PB.t2)}, iaitu 2R. Bahagian kanan carta masih tersembunyi.`, `Target one is the prior high, ${E.RM(PB.t1)}, about ${PB.rr1} R. Target two is ${E.RM(PB.t2)}, which is 2R. The right side of the chart is still hidden.`]]),
        ann: (ch, S, C, A) => { ch.zone({ p1: PB.zone[0], p2: PB.zone[1], from: 8, to: 'end', c: C.bull, label: 'SUPPORT ZONE', lpos: 'below', at: A(1, .3) }); ch.marker({ i: ham, p: PK[ham][2], c: C.bull, t: 'REJECTION', pos: 'below', at: A(1, 3), fs: 16 }); ch.hline({ p: PB.entry, from: conf - 1, c: C.text, label: `ENTRY ${E.f2(PB.entry)}`, at: A(2, 1), solid: true }); ch.hline({ p: PB.sl, from: conf - 1, c: C.bear, label: `STOP ${E.f2(PB.sl)}`, at: A(3, .3), solid: true }); ch.hline({ p: PB.t1, from: 24, c: C.bull, label: `T1 ${E.f2(PB.t1)}`, at: A(4, .3), solid: true }); ch.hline({ p: PB.t2, from: conf - 1, c: C.bull, label: `T2 ${E.f2(PB.t2)}`, at: A(4, 2), solid: true }); ch.question({ i: conf + 1, at: A(4, 3.5), t: 'OUTCOME NOT VISIBLE · PLAN FIRST' }); }
      }),
      E.chart({
        label: 'PULLBACK · THE OUTCOME', kicker: 'PULLBACK · COMPLETE EXAMPLE', title: 'Stock MNO — what happened', cand: PKo, vol: PVo, volH: 100, slots: PKo.length + 3, extra: [PB.t2],
        ptitle: 'STOCK MNO · DAILY · FICTIONAL ILLUSTRATION', rev: [[conf, 0, -1, 0], [PKo.length - 1, 1, 0, .45]],
        side: { kicker: 'RESULT', title: 'One outcome — not a promise', items: [{ t: `T1 ${E.RM(PB.t1)} reached`, c: C.bull, k: 1, d: 2 }, { t: `T2 ${E.RM(PB.t2)} reached · +2R`, c: C.bull, k: 2 }, { t: 'Stop never touched', c: C.green, k: 2, d: 1.5 }, { t: `Alternative: close < ${E.RM(PB.zone[0])} → exit at stop`, c: C.bear, k: 3 }] },
        cues: Q([['Sekarang kita dedahkan apa yang berlaku.', 'Now we reveal what happened.'],
          [`Harga bergerak naik dan mencapai sasaran pertama ${E.RM(PB.t1)}. Sesetengah trader mengambil sebahagian keuntungan di sini.`, `Price moves up and reaches target one at ${E.RM(PB.t1)}. Some traders take partial profit here.`],
          [`Kemudian harga mencapai sasaran kedua ${E.RM(PB.t2)}, iaitu 2R. Stop-loss tidak pernah disentuh.`, `Then price reaches target two at ${E.RM(PB.t2)}, which is 2R. The stop-loss was never touched.`],
          ['Ingat: setup yang sama boleh gagal. Jika harga ditutup di bawah zon sokongan, pelan memberitahu kita untuk keluar pada stop-loss, dengan kerugian satu R yang dirancang.', 'Remember: the same setup can fail. If price had closed below the support zone, the plan tells us to exit at the stop-loss, with a planned one-R loss.']]),
        ann: (ch, S, C, A) => { ch.zone({ p1: PB.zone[0], p2: PB.zone[1], from: 8, to: 'end', c: C.bull, at: A(0, -.5) }); ch.hline({ p: PB.entry, from: conf - 1, c: C.text, label: `ENTRY ${E.f2(PB.entry)}`, at: A(0, -.5), solid: true }); ch.hline({ p: PB.sl, from: conf - 1, c: C.bear, label: `STOP ${E.f2(PB.sl)}`, at: A(0, -.5), solid: true }); ch.hline({ p: PB.t2, from: conf - 1, c: C.bull, label: `T2 ${E.f2(PB.t2)}`, at: A(0, -.5), solid: true }); ch.marker({ i: conf + 5, p: PB.t1, c: C.bull, t: 'T1', at: A(1, 2), fs: 17 }); ch.marker({ i: conf + 7, p: PB.t2, c: C.bull, t: 'T2', at: A(2, 1), fs: 17 }); }
      }),
      L.bullets({
        label: 'ORB · INTRODUCTION', kicker: 'STRATEGY 3 · OPENING RANGE BREAKOUT', title: 'What is the Opening Range Breakout?',
        cues: Q([['Strategi ketiga: Opening Range Breakout, atau ORB. Ini strategi intraday.', 'Strategy three: the Opening Range Breakout, or ORB. This is an intraday strategy.'],
          ['Opening range ialah julat harga, iaitu high dan low, dalam tempoh tertentu selepas pasaran dibuka.', 'The opening range is the price range, the high and the low, over a set period after the market opens.'],
          ['Kenapa ia penting? Tempoh awal sering menunjukkan aktiviti yang tinggi, apabila pesanan semalaman dan reaksi terhadap berita dilaksanakan. Julat ini menjadi rujukan untuk hari itu.', 'Why does it matter? The early period often shows high activity, as overnight orders and reactions to news are executed. That range becomes a reference for the day.'],
          ['Dalam contoh ini, kita menggunakan 15 minit pertama. Ini parameter strategi yang dipilih, bukan peraturan pasaran. Trader lain menggunakan 5, 30 atau 60 minit.', 'In this example, we use the first 15 minutes. This is a chosen strategy parameter, not a market rule. Other traders use 5, 30 or 60 minutes.'],
          ['Breakout di atas high julat dengan volume menunjukkan pembeli menguasai. Breakout di bawah low julat menunjukkan penjual menguasai.', 'A breakout above the range high with volume suggests buyers are in control. A breakout below the range low suggests sellers are in control.']]),
        items: [{ t: 'Opening range = high & low of the first N minutes', c: C.amber, k: 1 }, { t: 'Early session concentrates orders & news reaction', c: C.elec, k: 2 }, { t: '15 minutes = a chosen parameter, not a rule', c: C.bear, k: 3 }, { t: 'Break above range high → buyers in control', c: C.bull, k: 4 }],
        side: { kicker: 'ORB · 15 MIN EXAMPLE', title: 'Key terms', items: [{ t: 'ORH · opening range high', c: C.bull, k: 1, d: 1.5 }, { t: 'ORL · opening range low', c: C.bear, k: 1, d: 2.5 }, { t: 'Window · 9:00–9:15 (example)', c: C.amber, k: 3, d: 1 }] }
      }),
      E.chart({
        label: 'ORB · WORKED EXAMPLE', kicker: 'ORB · 5-MINUTE CHART', title: 'Opening range, breakout, entry and stop', cand: oK, vol: oV, volH: 100, slots: oK.length + 5, dec: 2, extra: [1.66, 1.48],
        ptitle: 'STOCK PQR · 5-MINUTE · FICTIONAL ILLUSTRATION · FIRST 15 MIN = 3 CANDLES', rev: [[2, 0, .3, .5], [4, 2, 0, .5], [5, 3, 0, .3], [oK.length - 1, 5, 0, .4]],
        side: { kicker: 'ORB PLAN', title: 'From the range', calc: [{ t: `ORH    <span style="color:#26a69a">${E.f2(orH)}</span>`, k: 1 }, { t: `ORL    <span style="color:#ef5350">${E.f2(orL)}</span>`, k: 1, d: 1.5 }, { t: `Entry  <span class="em">${E.f2(ORB.entry)}</span> (5-min close)`, k: 3, d: 1 }, { t: `Stop   ${E.f2(ORB.sl)} · below mid`, k: 4 }, { t: `Risk   ${E.f2(ORB.risk)}`, k: 4, d: 1.5 }, { t: `Target ${E.f2(ORB.tp)} · 2R`, k: 4, d: 3 }], fs: 20, cy: 160, lh: 48 },
        cues: Q([['Contoh fiksyen pada carta 5 minit. Setiap candle ialah 5 minit, jadi tiga candle pertama ialah 15 minit pertama.', 'A fictional example on a 5-minute chart. Each candle is 5 minutes, so the first three candles are the first 15 minutes.'],
          [`Opening range high ialah high tertinggi tiga candle itu, ${E.RM(orH)}. Opening range low ialah low terendahnya, ${E.RM(orL)}.`, `The opening range high is the highest high of those three candles, ${E.RM(orH)}. The opening range low is their lowest low, ${E.RM(orL)}.`],
          ['Selepas 9:15, kita tunggu. Harga bergerak di dalam julat, dan volume mengecil.', 'After 9:15, we wait. Price moves inside the range, and volume shrinks.'],
          [`Kemudian candle 5 minit ditutup pada ${E.RM(ORB.entry)}, di atas ORH, dengan volume yang melonjak. Ini breakout yang disahkan, dan entry kita.`, `Then a 5-minute candle closes at ${E.RM(ORB.entry)}, above the ORH, with a jump in volume. This is a confirmed breakout, and our entry.`],
          [`Stop-loss di ${E.RM(ORB.sl)}, di bawah titik tengah julat. Risiko ${E.RM(ORB.risk)} sesaham, dan sasaran 2R pada ${E.RM(ORB.tp)}. Sesetengah trader meletakkan stop di bawah ORL, dengan risiko yang lebih besar.`, `Stop-loss at ${E.RM(ORB.sl)}, below the midpoint of the range. Risk is ${E.RM(ORB.risk)} per share, with a 2R target at ${E.RM(ORB.tp)}. Some traders place the stop below the ORL instead, with larger risk.`],
          ['Dalam contoh ini, harga bergerak ke sasaran. Tetapi ORB juga sering menghasilkan false breakout. Mari lihat cara mengurusnya.', 'In this example, price moves to the target. But ORB also often produces false breakouts. Let us see how to manage them.']]),
        ann: (ch, S, C, A) => { ch.candleHL({ i1: 0, i2: 2, p1: orL, p2: orH, c: C.amber, t: 'OPENING RANGE · 15 MIN', at: A(1, 0) }); ch.hline({ p: orH, c: C.bull, label: `ORH ${E.f2(orH)}`, at: A(1, .5), from: 0 }); ch.hline({ p: orL, c: C.bear, label: `ORL ${E.f2(orL)}`, at: A(1, 2), from: 0 }); ch.marker({ i: 5, p: ORB.entry, c: C.amber, t: 'BREAKOUT', pos: 'below', at: A(3, 1), fs: 16 }); ch.hline({ p: ORB.sl, c: C.bear, from: 5, label: `STOP ${E.f2(ORB.sl)}`, at: A(4, .3), solid: true }); ch.hline({ p: ORB.tp, c: C.bull, from: 5, label: `TARGET ${E.f2(ORB.tp)}`, at: A(4, 2.5), solid: true }); tl(ch, C, A, 0, .5, oK.length); }
      }),
      E.chart({
        label: 'ORB · FALSE BREAKOUT', kicker: 'ORB · MANAGING FALSE BREAKOUTS', title: 'When the opening-range breakout fails', cand: fK, vol: fV, volH: 100, slots: fK.length + 6, dec: 2, extra: [1.47],
        ptitle: 'STOCK PQR · 5-MINUTE · FICTIONAL ILLUSTRATION', rev: [[2, 0, .3, .2], [4, 1, 0, .4], [5, 2, 0, .4], [fK.length - 1, 3, 0, .5]],
        side: { kicker: 'FALSE BREAKOUT RULES', title: 'Exit fast, small loss', items: [{ t: 'Require a 5-min close above ORH', c: C.amber, k: 1 }, { t: 'Close back inside range → exit', c: C.bear, k: 2 }, { t: `Loss ${E.RM(FL.loss)} = ${FL.R}R`, c: C.bear, k: 2, d: 2.5 }, { t: 'Hard stop stays in place regardless', c: C.text, k: 3 }, { t: 'Max attempts per day (e.g. 1–2)', c: C.elec, k: 4 }] },
        cues: Q([['Contoh fiksyen false breakout dengan julat yang sama.', 'A fictional false breakout with the same range.'],
          [`Candle 5 minit ditutup di atas ORH pada ${E.RM(FL.entry)}. Syarat entry dipenuhi.`, `A 5-minute candle closes above the ORH at ${E.RM(FL.entry)}. The entry condition is met.`],
          [`Tetapi candle seterusnya ditutup semula di dalam julat pada ${E.RM(FL.exit)}. Peraturan kita: penutupan semula di dalam julat bermaksud breakout gagal, jadi kita keluar. Kerugian ${E.RM(FL.loss)}, iaitu ${FL.R}R.`, `But the next candle closes back inside the range at ${E.RM(FL.exit)}. Our rule: a close back inside the range means the breakout failed, so we exit. The loss is ${E.RM(FL.loss)}, which is ${FL.R} R.`],
          ['Harga kemudian jatuh di bawah stop asal. Keluar awal mengehadkan kerugian. Stop-loss tetap kekal sebagai perlindungan terakhir.', 'Price then falls below the original stop. Exiting early limited the loss. The hard stop-loss still stays in place as the final protection.'],
          ['Hadkan juga bilangan percubaan sehari, contohnya satu atau dua, supaya satu hari yang bising tidak menjadi beberapa kerugian berturut-turut.', 'Also limit the number of attempts per day, for example one or two, so one noisy day does not become several losses in a row.']]),
        ann: (ch, S, C, A) => { ch.candleHL({ i1: 0, i2: 2, p1: orL, p2: orH, c: C.amber, t: 'OPENING RANGE', at: A(0, .5) }); ch.hline({ p: orH, c: C.bull, label: `ORH ${E.f2(orH)}`, at: A(0, .8), from: 0 }); ch.hline({ p: orL, c: C.bear, label: `ORL ${E.f2(orL)}`, at: A(0, 1), from: 0 }); ch.hline({ p: ORB.sl, c: C.bear, from: 4, label: `STOP ${E.f2(ORB.sl)}`, at: A(1, 1), solid: true }); ch.marker({ i: 5, p: FL.exit, c: C.bear, t: 'EXIT · BACK INSIDE', pos: 'below', dx: 95, at: A(2, 2), fs: 15 }); tl(ch, C, A, 0, .5, fK.length); }
      }),
      L.table({
        label: 'ORB · RULES & CAUTIONS', kicker: 'ORB · RULES', title: 'ORB rules and Bursa-specific cautions', fs: 21,
        cues: Q([['Ringkasan peraturan ORB dan beberapa perkara khusus untuk pasaran Malaysia.', 'A summary of the ORB rules, and a few points specific to the Malaysian market.'],
          ['Entry hanya selepas penutupan candle di luar julat, dengan volume. Stop di bawah titik tengah atau ORL. Sasaran berdasarkan R, contohnya 2R.', 'Enter only after a candle closes outside the range, with volume. The stop goes below the midpoint or the ORL. The target is based on R, for example 2R.'],
          ['Invalidation: penutupan semula di dalam julat. Elakkan ORB pada saham yang kurang cair, kerana spread dan slippage boleh memakan sebahagian besar risiko yang kecil.', 'Invalidation: a close back inside the range. Avoid ORB on illiquid stocks, because the spread and slippage can eat a large part of a small risk.'],
          ['Pada hari dengan berita besar atau gap besar, julat mungkin sangat luas. Dan ingat rehat tengah hari Bursa: posisi intraday perlu dirancang merentasi rehat itu.', 'On days with big news or large gaps, the range may be very wide. And remember the Bursa lunch break: intraday positions need a plan across that break.']]),
        cols: ['Rule', 'ORB (15-minute example)'], colw: ['26%', '74%'], colColor: ['#e8b44c', null],
        rows: [['Entry', 'A 5-min close beyond the range, with a volume increase'], ['Stop', 'Below the range midpoint (tighter) or below ORL (wider)'], ['Target', 'R-multiple, e.g. 2R'], ['Invalidation', 'Close back inside the range'], ['Avoid', 'Illiquid stocks · wide spreads · very wide ranges on news days'], ['Bursa note', 'Plan for the lunch break between sessions']],
        rowK: [[1, 0], [1, 2.5], [1, 4.5], [2, 0], [2, 2.5], [3, 2.5]]
      }),
      L.table({
        label: 'CHOOSING THE STRATEGY', kicker: 'COMPARISON', title: 'Breakout vs pullback vs ORB', fs: 21,
        cues: Q([['Bagaimana memilih strategi? Ia bergantung pada keadaan saham dan masa anda.', 'How do you choose a strategy? It depends on the stock\'s condition and your time.'],
          ['Breakout sesuai untuk saham di bawah rintangan yang jelas. Pullback sesuai untuk saham dalam uptrend yang menarik balik ke sokongan.', 'Breakout suits stocks below clear resistance. Pullback suits stocks in an uptrend retracing to support.'],
          ['ORB sesuai untuk trader yang boleh memantau pasaran pada waktu pembukaan, pada saham yang cair.', 'ORB suits traders who can watch the market at the open, in liquid stocks.'],
          ['Setiap strategi ada risiko utamanya sendiri. Kuasai satu dahulu sebelum menggabungkan semuanya.', 'Each strategy has its own main risk. Master one first before combining them all.']]),
        cols: ['', 'Breakout', 'Pullback', 'ORB'], colw: ['19%', '27%', '27%', '27%'], colColor: [null, '#e8b44c', '#26a69a', '#2f80ff'],
        rows: [['Stock condition', 'Tight base below resistance', 'Uptrend retracing to support', 'Liquid stock · active open'], ['Timeframe', 'Daily / weekly', 'Daily', '5-minute · intraday'], ['Confirmation', 'Close & volume above level', 'Rejection + minor-high break', '5-min close beyond range'], ['Main risk', 'False breakout · chasing', 'Support fails', 'Noise · whipsaws'], ['Time needed', 'End-of-day review', 'End-of-day review', 'Watch the open live']],
        rowK: [[1, 0], [1, 2], [2, 0], [3, 0], [3, 2]]
      }),
      L.summary({
        title: 'Execution strategies — what to remember', size: 26,
        points: [{ t: 'Breakout: wait for acceptance · never chase', s: { t: 'Breakout: tunggu penerimaan harga, dan jangan kejar.', en: 'Breakout: wait for price acceptance, and never chase.' } },
          { t: 'Chasing multiplies risk and shrinks reward', s: { t: 'Mengejar harga menggandakan risiko dan mengecilkan ganjaran.', en: 'Chasing multiplies risk and shrinks reward.' } },
          { t: 'Pullback: trend · zone · weakening selling · confirmation', s: { t: 'Pullback: trend, zon, jualan yang melemah, dan pengesahan.', en: 'Pullback: trend, zone, weakening selling, and confirmation.' } },
          { t: 'ORB: 15 minutes is a parameter, not a rule', s: { t: 'ORB: 15 minit ialah parameter, bukan peraturan.', en: 'ORB: 15 minutes is a parameter, not a rule.' } },
          { t: 'Every strategy can fail — the stop defines the loss', s: { t: 'Setiap strategi boleh gagal, dan stop-loss menentukan kerugian.', en: 'Every strategy can fail, and the stop-loss defines the loss.' } }]
      }),
      L.kc({
        qs: [{ q: 'ORH RM2.40 · ORL RM2.30 · entry RM2.42 · stop RM2.34. 2R target?', a: 'Risk 0.08 → 2R = 0.16 → target RM2.58.', qs: { t: 'Soalan satu. ORH RM2.40, ORL RM2.30, entry RM2.42, stop RM2.34. Berapakah sasaran 2R?', en: 'Question one. The ORH is RM2.40, the ORL RM2.30, entry RM2.42 and stop RM2.34. What is the 2R target?' }, as: { t: 'Risiko 0.08, jadi 2R ialah 0.16, dan sasaran ialah RM2.58.', en: 'Risk is 0.08, so 2R is 0.16, and the target is RM2.58.' } },
          { q: 'You missed a breakout by 8%. What now?', a: 'Let it go — wait for a retest or a new base. Chasing worsens risk-to-reward.', qs: { t: 'Soalan dua. Anda terlepas breakout dan harga sudah naik 8 peratus. Apa yang perlu dibuat?', en: 'Question two. You missed a breakout, and price is already 8 percent higher. What now?' }, as: { t: 'Lepaskan. Tunggu retest atau asas baru. Mengejar harga memburukkan nisbah risk-to-reward.', en: 'Let it go. Wait for a retest or a new base. Chasing worsens the risk-to-reward ratio.' } },
          { q: 'Is the 15-minute opening range a market rule?', a: 'No — it is a chosen strategy parameter.', qs: { t: 'Soalan tiga. Adakah julat pembukaan 15 minit satu peraturan pasaran?', en: 'Question three. Is the 15-minute opening range a market rule?' }, as: { t: 'Tidak. Ia parameter strategi yang dipilih.', en: 'No. It is a chosen strategy parameter.' } }]
      }),
      E.map({ cur: '4.5B', next: '4.5C', say: ['Seterusnya, dalam Video 4.5C, video terakhir modul ini, kita lengkapkan sistem dengan pengurusan risiko, pelaksanaan pesanan, dan semakan selepas pasaran.', 'Next, in Video 4.5C, the final video of this module, we complete the system with risk management, order execution, and the post-market review.'] }),
      L.refs({ items: [E.REF.minervini, E.REF.oneil, E.REF.weinstein, E.REF.elder, E.REF.bursa] }),
      E.disclaimer({}),
      E.closing({ next: 'Next: Video 4.5C — Risk Management, Execution & Post-Market Review' })
    ]
  });
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
