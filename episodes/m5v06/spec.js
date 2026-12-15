/* CMI · Module 5 — BEFORE YOU HIT "BUY" · VIDEO 06: Practical Equity Workshop
 * Narration: English (cue.en, spoken). Subtitles: Bahasa Malaysia (cue.t). On-screen text: English.
 * All prices/charts are HYPOTHETICAL. Every figure is recomputed below and the build fails on mismatch.
 * Brokerage reference: generic illustration only — no broker interface is reproduced.
 */
(function () {
  const L = typeof module !== 'undefined' ? require('../_lib.js') : window.L;
  const chk = (c, m) => { if (!c) throw new Error('m5v06 check failed: ' + m); };
  const near = (a, b, e = 1e-6) => Math.abs(a - b) < e;
  const { card, ptxt, kv } = L;
  const A = 10000;

  /* ---------------- charts */
  const NVW = L.gen(144, [[3, 148], [6, 135], [3, 140], [3, 133.5], [3, 139.9], [2, 135.5], [3, 142.4], [3, 138], [2, 141.4, { ci: .1 }]], { seed: 7 });
  const AVW = L.gen(284, [[5, 300], [4, 292], [4, 299.8], [3, 293], [3, 303.5], [4, 293.6]], { seed: 4 });
  const TSW = L.gen(262, [[4, 295], [3, 281], [5, 318], [3, 290], [2, 301, { ci: .1 }]], { seed: 13 });
  const V_NV = L.vols(NVW.length, 40, { 20: 2.1, 21: 2.3, 22: 1.9, 23: .6, 24: .55, 25: .5, 26: .9, 27: 1.3 }, 5);
  const V_AV = L.vols(AVW.length, 3, { 16: .75, 17: .7, 18: .65, 19: .9, 20: .95, 21: 1.8, 22: 2.1 }, 8);

  /* ---------------- maths & chart facts (verified at load) */
  const lo = (c, a, b) => Math.min(...c.slice(a, b + 1).map(x => x[2])), hi = (c, a, b) => Math.max(...c.slice(a, b + 1).map(x => x[1]));
  // NVDA: range 133.5–140, breakout, retest low 138, entry 141 on reclaim
  chk(hi(NVW, 9, 19) <= 140 && NVW[22][1] === 142.4 && lo(NVW, 23, 25) === 138 && NVW[27][2] <= 141 && NVW[27][1] >= 141, 'nvda chart');
  chk(NVW.slice(20, 23).some(c => c[3] > 140), 'nvda breakout close');
  const NV = { e: 141, sl: 137.5, tp: 148 };
  chk(near(NV.e - NV.sl, 3.5) && near(NV.tp - NV.e, 7) && near((NV.tp - NV.e) / (NV.e - NV.sl), 2), 'nvda rrr');
  chk(Math.floor(100 / 3.5) === 28 && near(28 * 3.5, 98) && 28 * 141 === 3948, 'nvda size');
  chk(Math.floor(2500 / 141) === 17 && near(17 * 3.5, 59.5) && 17 * 141 === 2397, 'nvda capital cap');
  chk(near((142.4 - 141) / 3.5, .4), 'nvda first hurdle');
  chk(V_NV[21] > 2 * 40 * .95 && V_NV[24] < 40 * .7, 'nvda volume');
  // AVGO: bought breakout 302, stop 294, stop hit
  const AVb = AVW.findIndex((c, i) => i >= 16 && c[1] >= 302);
  chk(AVb > 0 && lo(AVW, AVb, 21) > 294 && AVW[22][2] < 294, 'avgo path');
  chk(Math.floor(100 / 8) === 12 && 12 * 8 === 96 && 12 * 302 === 3624, 'avgo size');
  chk(AVW[21][3] < 300 && AVW[18][3] > 300 && AVW[20][3] > 300, 'avgo back inside range');
  // TSLA: ATR 12, stop 1.5×ATR = 18 → 282, HL 290
  chk(lo(TSW, 15, 16) > 290 && TSW[16][2] <= 300 && TSW[16][1] >= 300, 'tsla chart');
  chk(1.5 * 12 === 18 && 300 - 18 === 282 && Math.floor(100 / 18) === 5 && 5 * 18 === 90 && 5 * 300 === 1500, 'tsla size');
  chk(5 * 300 * .1 === 150 && 30 * 12 === 360 && 5 * 12 === 60, 'tsla gap & swings');
  // portfolio if all three were open together
  chk(98 + 96 + 90 === 284 && 3948 + 3624 + 1500 === 9072, 'portfolio raw');
  chk(Math.floor(2500 / 302) === 8 && 8 * 8 === 64 && 8 * 302 === 2416 && near(59.5 + 64 + 90, 213.5) && 2397 + 2416 + 1500 === 6313, 'portfolio capped');
  chk(98 + 96 === 194, 'semis risk');

  function vchart(S, o) { return S.chart(Object.assign({ vUnit: 'M SH', volH: o.volH || 120 }, o)); }

  const EPISODE = Object.assign({
    id: 'm5v06', video: 'VIDEO 06', title: 'Practical Equity Workshop', short: 'Equity Workshop',
    scenes: [
      /* 1 HOOK */
      {
        label: 'HOOK', hold: .6,
        cues: [
          { t: 'Tiga saham. Tiga masalah yang berbeza.', en: 'Three stocks. Three different problems.' },
          { t: 'NVDA: breakout dengan volume. Bagaimana anda merancang entry, Stop Loss dan sasaran?', en: 'NVDA: a breakout with volume. How do you plan the entry, the stop and the target?' },
          { t: 'AVGO: breakout yang gagal. Bagaimana anda keluar, dan mengapa anda tidak menambah posisi?', en: 'AVGO: a failed breakout. How do you exit, and why do you not average down?' },
          { t: 'TSLA: volatiliti tinggi. Bagaimana anda menyaizkan posisi supaya pergerakan biasa tidak mengawal emosi anda?', en: 'TSLA: high volatility. How do you size the position so that normal swings do not control your emotions?' },
          { t: 'Hari ini kita gabungkan semua yang telah dipelajari dalam Modul 5, langkah demi langkah, sebelum menekan Buy.', en: 'Today we combine everything from Module 5, step by step, before you hit Buy.' }
        ],
        build(S, C) {
          const items = [['NVDA', 'Breakout · momentum · volume', '#26a69a', 1], ['AVGO', 'Failed breakout · RRR · sector exposure', '#a78bfa', 2], ['TSLA', 'Volatility · emotion · sizing', '#ef5350', 3]];
          items.forEach(([s, f, c, k], i) => {
            const p = card(S, 36 + i * 628, 21, 600, 640, 'CASE ' + (i + 1) + ' · HYPOTHETICAL', '', S.at(k, -.2), c);
            ptxt(S, p, `<div style="font:800 96px Inter;color:${c}">${s}</div><div class="body" style="font-size:26px;margin-top:20px;line-height:1.4">${f}</div>`, 28, 120, S.at(k, .3), 544);
          });
          S.el('<div class="body" style="color:#e8b44c;font-size:30px;text-align:center;width:1848px">Structure → invalidation → RRR → volume → size → emotion → execution</div>', { x: 36, y: 700 }, { at: S.at(4, .5) });
        }
      },
      /* 2 INTRO */
      L.title({
        kicker: 'VIDEO 06 · MODULE 5 · BEFORE YOU HIT “BUY”', title: 'Practical Equity Workshop', tfs: 80,
        sub: 'Before you hit “Buy”', subY: 290,
        cues: [
          { t: 'Ini Video 6, video terakhir Modul 5: Bengkel Ekuiti Praktikal.', en: 'This is Video 6, the final video of Module 5: the Practical Equity Workshop.' },
          { t: 'Kita bina pelan lengkap untuk NVDA, dari struktur hingga saiz posisi.', en: 'We build a complete plan for NVDA, from structure to position size.' },
          { t: 'Kita urus breakout AVGO yang gagal, dan saizkan TSLA mengikut volatiliti.', en: 'We manage a failed breakout in AVGO, and size TSLA for its volatility.' },
          { t: 'Kemudian kita semak pendedahan portfolio, pelaksanaan arahan, dan senarai semak akhir sebelum menekan Buy. Semua harga adalah hipotetikal.', en: 'Then we check portfolio exposure, order execution, and the final checklist before you hit Buy. All prices are hypothetical.' }
        ],
        obj: [
          { t: 'NVDA · breakout, retest, full trade plan', k: 1 },
          { t: 'AVGO · failed breakout, exit, reassessment', k: 2 },
          { t: 'TSLA · ATR stop, sizing, gap and emotion', k: 2, d: 2.5 },
          { t: 'Portfolio exposure · order execution', k: 3 },
          { t: 'The final pre-trade checklist', k: 3, d: 3 }
        ],
        schem: { k: 0, d: .6, dur: 2.4, pts: [[0, .3], [.2, .55], [.35, .4], [.5, .55], [.6, .45], [.75, .75], [.85, .62], [1, .9]], color: '#26a69a', panel: false, lines: [{ y: .55, x1: .2, x2: 1, c: '#e8b44c', label: 'RESISTANCE', k: 0, d: 2 }] }
      }),
      /* 3 PROCESS */
      L.flow({
        label: 'THE WORKSHOP PROCESS', kicker: 'THE PROCESS', title: 'Eight steps — the same for every stock', per: 4, bh: 120,
        cues: [
          { t: 'Setiap kes mengikut proses yang sama, lapan langkah.', en: 'Every case follows the same eight-step process.' },
          { t: 'Baca struktur, tentukan invalidation, kemudian letakkan Stop Loss di luar paras itu.', en: 'Read the structure, define invalidation, then place the stop beyond it.' },
          { t: 'Tetapkan sasaran daripada struktur dan semak RRR. Sahkan dengan volume.', en: 'Set the target from structure, and check the ratio. Confirm with volume.' },
          { t: 'Kira saiz posisi, semak portfolio, semak emosi anda, dan hanya kemudian laksanakan.', en: 'Calculate size, check the portfolio, check your emotions, and only then execute.' }
        ],
        steps: [
          { t: '1 · Structure', s: 'Trend · levels · HH / HL', k: 1, c: '#5b8def' },
          { t: '2 · Invalidation', s: 'Where the idea is wrong', k: 1, d: 1.2, c: '#ef5350' },
          { t: '3 · Stop Loss', s: 'Beyond invalidation · ATR check', k: 1, d: 2.4, c: '#ef5350' },
          { t: '4 · Target & RRR', s: 'From structure · obstacles', k: 2, c: '#26a69a' },
          { t: '5 · Volume', s: 'Participation confirms', k: 2, d: 2.5, c: '#26a69a' },
          { t: '6 · Position size', s: 'Risk limit · capital limit', k: 3, c: '#e8b44c' },
          { t: '7 · Portfolio & emotion', s: 'Heat · correlation · state', k: 3, d: 1.6, c: '#e8b44c' },
          { t: '8 · Execute', s: 'Entry + stop together', k: 3, d: 3.2, c: '#26a69a' }
        ]
      }),
      /* 4 NVDA ANALYSIS */
      {
        label: 'NVDA · BREAKOUT & RETEST', hold: .6,
        cues: [
          { t: 'Kes pertama: NVDA, carta harian hipotetikal. Selepas penurunan dari 148, harga membentuk julat antara 133.50 dan 140.', en: 'Case one: NVDA, a hypothetical daily chart. After a decline from 148, price builds a range between 133.50 and 140.' },
          { t: 'Harga kemudian menembusi 140 dan ditutup di atasnya, dengan volume kira-kira dua kali purata. Penyertaan menyokong pergerakan itu.', en: 'Price then breaks 140 and closes above it, on roughly twice average volume. Participation supports the move.' },
          { t: 'Harga kembali menguji kawasan breakout dan membentuk higher low pada 138, dengan volume yang ringan. Penjual tidak menunjukkan kekuatan.', en: 'Price pulls back to retest the breakout area, and forms a higher low at 138, on light volume. Sellers show little strength.' },
          { t: 'Harga kemudian bergerak semula di atas 141. Inilah pencetus entry dalam pelan kita.', en: 'Price then moves back above 141. That is the entry trigger in our plan.' },
          { t: 'Perhatikan, kita tidak tahu apa yang berlaku seterusnya. Pelan dibuat tanpa melihat masa depan.', en: 'Note that we do not know what happens next. The plan is made without seeing the future.' }
        ],
        build(S, C) {
          const ch = vchart(S, { name: 'm5v06-nv', x: 36, y: 21, w: 1250, h: 760, candles: NVW, vol: V_NV, vMax: 100, yMin: 130, yMax: 150, step: 5, slots: 36, title: 'NVDA · DAILY · HYPOTHETICAL — NOT HISTORICAL', titleR: 'BREAKOUT & RETEST', at: S.at(0, -.3) });
          ch.reveal(19, S.at(0, .3), .09);
          ch.vavg({ v: 40, label: 'AVG 40M', at: S.at(0, 1.5) });
          ch.marker({ i: 2, p: 148, c: C.text, t: 'OLD HIGH 148', at: S.at(0, 1.2) });
          ch.zone({ p1: 139.6, p2: 140.4, from: 9, to: 'end', c: C.amber, label: 'RESISTANCE 140', at: S.at(0, 3) });
          ch.hline({ p: 133.5, from: 9, to: 19, c: C.text, label: 'RANGE LOW 133.50', at: S.at(0, 3.6), ly: 16, side: 'left' });
          ch.reveal(22, S.at(1, .2), .4);
          ch.vhl({ i1: 20, i2: 22, c: C.green, t: 'VOLUME ≈ 2× AVG', anchor: 'end', at: S.at(1, 2) });
          ch.reveal(25, S.at(2, .2), .4);
          ch.marker({ i: 25, p: 138, c: C.green, t: 'HL 138', pos: 'below', at: S.at(2, 1.5) });
          ch.vhl({ i1: 23, i2: 25, c: C.blue, t: 'LIGHT RETEST', dx: 8, dy: 32, at: S.at(2, 3) });
          ch.reveal(27, S.at(3, .2), .4);
          ch.hline({ p: 141, from: 25, c: C.text, label: 'TRIGGER 141.00', at: S.at(3, 1), ly: -16, solid: true });
          ch.question({ i: 28, at: S.at(4, .3) });
          const p = card(S, 1310, 21, 574, 760, 'READING THE CHART', 'What the evidence says', S.at(0, 1.5), '#26a69a');
          S.bullets([{ t: 'Range 133.50 – 140', c: C.text }, { t: 'Close above 140 · ≈ 2× volume', c: C.green }, { t: 'Retest · HL 138 · light volume', c: C.green }, { t: 'Reclaim of 141 = trigger', c: C.amber }, { t: 'Future unknown — plan anyway', c: C.sub }], 28, 150, 520, [S.at(0, 2.5), S.at(1, 2.6), S.at(2, 2), S.at(3, 1.5), S.at(4, .8)], { size: 24, parent: p });
        }
      },
      /* 5 NVDA PLAN */
      L.calc({
        label: 'NVDA · TRADE PLAN', kicker: 'NVDA · TRADE PLAN (HYPOTHETICAL)', title: 'Entry 141 · stop 137.50 · target 148 · 1:2', h: 520, fs: 26, lh: 54,
        ptitle: '$10,000 ACCOUNT · 1% RISK',
        cues: [
          { t: 'Sekarang pelan trading NVDA. Invalidation: jika harga jatuh di bawah higher low 138, idea retest ini salah.', en: 'Now the NVDA trade plan. Invalidation: if price falls below the 138 higher low, this retest idea is wrong.' },
          { t: 'Stop Loss pada 137.50, sedikit di bawah paras itu. Entry 141. Risiko tiga setengah dolar sesaham.', en: 'The stop goes at 137.50, just below that level. Entry is 141. Risk is three fifty per share.' },
          { t: 'Sasaran 148, paras tertinggi lama di mana penjual pernah aktif. Ganjaran tujuh dolar. Nisbah 1:2.', en: 'The target is 148, the old high where sellers were active before. Reward is seven dollars. A one-to-two ratio.' },
          { t: 'Halangan pertama ialah paras tertinggi breakout pada 142.40. Ia hanya satu sentuhan tanpa volume besar, jadi kita perhatikannya, tetapi pelan kekal sah.', en: 'The first hurdle is the breakout high at 142.40. It is a single touch without heavy volume, so we watch it, but the plan remains valid.' },
          { t: 'Saiz: seratus dolar dibahagi tiga setengah ialah dua puluh lapan saham. Risiko sembilan puluh lapan dolar, modal tiga ribu sembilan ratus empat puluh lapan dolar.', en: 'Size: one hundred dollars divided by three fifty is twenty-eight shares. Risk ninety-eight dollars, capital three thousand nine hundred and forty-eight.' },
          { t: 'Tetapi itu tiga puluh sembilan peratus akaun. Dengan had modal dua puluh lima peratus, saiz menjadi tujuh belas saham, risiko lima puluh sembilan dolar lima puluh sen.', en: 'But that is thirty-nine percent of the account. With a twenty-five percent capital limit, size becomes seventeen shares, and risk fifty-nine fifty.' }
        ],
        lines: [
          { t: 'Invalidation   below HL 138', k: 0, d: 2 },
          { t: 'Stop · entry   137.50 · <span class="em">141.00</span>  → risk $3.50', k: 1, d: .5 },
          { t: 'Target         148.00 (old high)  → reward $7.00  · <span style="color:#26a69a">1:2</span>', k: 2, d: .5 },
          { t: 'First hurdle   142.40 breakout high · watch', k: 3, d: .5 },
          { t: 'Risk limit     $100 ÷ 3.50 = 28.6 → <span class="em">28 sh</span> · $98 · $3,948', k: 4, d: .5 },
          { t: 'Capital limit  25% → $2,500 ÷ 141 → <span class="em">17 sh</span> · $59.50', k: 5, d: .5 },
          { t: '<span style="color:#9aa8be">Final: the smaller — 17 shares (if you use a 25% cap)</span>', k: 5, d: 4 }
        ],
        side: { kicker: 'PLAN CHECK', title: 'Every number before entry', k: 2, items: [{ t: 'Invalidation from structure ✓', c: '#26a69a', k: 2, d: 3 }, { t: 'RRR 1:2 to a structural target ✓', c: '#26a69a', k: 2, d: 4 }, { t: 'Volume confirms breakout ✓', c: '#26a69a', k: 3, d: 4 }, { t: 'Size from both limits ✓', c: '#26a69a', k: 5, d: 2 }], size: 24 }
      }),
      /* 6 AVGO FAILED BREAKOUT */
      {
        label: 'AVGO · FAILED BREAKOUT', hold: .6,
        cues: [
          { t: 'Kes kedua: AVGO, harga hipotetikal. Selepas julat di bawah 300, harga menembusi ke atas, dan trader membeli pada 302 dengan Stop Loss pada 294.', en: 'Case two: AVGO, hypothetical prices. After a range below 300, price breaks higher, and the trader buys at 302 with a stop at 294.' },
          { t: 'Saiz: seratus dolar dibahagi lapan ialah dua belas saham. Tetapi perhatikan volume breakout: di bawah purata.', en: 'Size: one hundred dollars divided by eight is twelve shares. But look at the breakout volume: below average.' },
          { t: 'Harga ditutup semula di bawah 300, kembali ke dalam julat, dan volume meningkat semasa penurunan.', en: 'Price closes back below 300, back inside the range, and volume rises on the decline.' },
          { t: 'Harga terus jatuh dan Stop Loss pada 294 dicetuskan. Kerugian kira-kira sembilan puluh enam dolar, ditambah sebarang slippage. Ini kerugian yang dirancang.', en: 'Price keeps falling and the stop at 294 is triggered. The loss is about ninety-six dollars, plus any slippage. This is a planned loss.' }
        ],
        build(S, C) {
          const ch = vchart(S, { name: 'm5v06-av', x: 36, y: 21, w: 1250, h: 760, candles: AVW, vol: V_AV, vMax: 7, yMin: 288, yMax: 308, step: 5, slots: 27, title: 'AVGO · DAILY · HYPOTHETICAL — NOT HISTORICAL', titleR: 'FAILED BREAKOUT', volH: 150, at: S.at(0, -.3) });
          ch.reveal(AVb, S.at(0, .3), .1);
          ch.vavg({ v: 3, label: 'AVG 3M', at: S.at(0, 1.5) });
          ch.zone({ p1: 299.5, p2: 300.5, from: 0, to: 'end', c: C.amber, label: 'RESISTANCE 300', lx: 'right', at: S.at(0, 1.2) });
          ch.hline({ p: 302, from: AVb, c: C.text, label: 'ENTRY 302', at: S.at(0, 3), ly: -16, solid: true });
          ch.hline({ p: 294, from: AVb, c: C.bear, label: 'STOP 294', at: S.at(0, 4), ly: 16 });
          ch.reveal(18, S.at(1, .2), .3);
          ch.vhl({ i1: 16, i2: 18, c: C.bear, t: 'BELOW-AVERAGE VOLUME', anchor: 'end', at: S.at(1, 2) });
          ch.reveal(21, S.at(2, .2), .4);
          ch.vhl({ i1: 21, i2: 21, c: C.amber, t: 'SELLING VOLUME ↑', at: S.at(2, 2.4) });
          ch.reveal(AVW.length - 1, S.at(3, .2), .3);
          ch.marker({ i: 22, p: 294, c: C.bear, t: 'STOP TRIGGERED', pos: 'below', dx: -90, at: S.at(3, 1.4) });
          const p = card(S, 1310, 21, 574, 760, 'TRADE · HYPOTHETICAL', 'Planned loss, not a disaster', S.at(0, 2), '#a78bfa');
          ptxt(S, p, kv('Entry · stop', '302 · 294', null, 518, 22) + kv('Risk / share', '$8', '#ef5350', 518, 22) + kv('Shares ($100 ÷ 8)', '12', '#e8b44c', 518, 22) + kv('Capital used', '$3,624', null, 518, 22), 28, 150, S.at(1, .6));
          ptxt(S, p, kv('Loss at stop', '≈ −$96 · −1R', '#ef5350', 518, 22), 28, 330, S.at(3, 2.2));
          ptxt(S, p, `<div class="mono" style="font-size:15px;color:#5f6e86;letter-spacing:2px">PLUS ANY SLIPPAGE</div><div class="body" style="font-size:22px;color:#e8b44c;line-height:1.4;margin-top:20px">The plan limited the damage. Now: reassess — do not react.</div>`, 28, 400, S.at(3, 3.2), 518);
        }
      },
      /* 7 AVGO DECISIONS */
      L.table({
        label: 'AVGO · DECISIONS', kicker: 'AVGO · WORKSHOP QUESTIONS', title: 'Four questions after a failed breakout',
        cues: [
          { t: 'Selepas breakout gagal, jawab empat soalan ini.', en: 'After a failed breakout, answer these four questions.' },
          { t: 'Adakah thesis masih sah? Tidak. Harga kembali ke dalam julat, ditutup di bawah 300, dan volume meningkat semasa penurunan. Bukti telah berubah.', en: 'Is the thesis still valid? No. Price is back inside the range, closed below 300, and volume rose on the decline. The evidence has changed.' },
          { t: 'Bagaimana keluar? Mengikut pelan, pada Stop Loss. Bukan dengan memindahkannya ke bawah.', en: 'How do you exit? By the plan, at the stop. Not by moving it lower.' },
          { t: 'Mengapa tidak average down? Kerana menambah posisi yang thesisnya sudah tidak sah meningkatkan risiko pada idea yang salah. Ia bukan strategi, ia harapan.', en: 'Why not average down? Because adding to a position whose thesis is invalid increases risk on an idea that is wrong. That is not a strategy. It is hope.' },
          { t: 'Bagaimana menilai semula? Tunggu struktur baharu, seperti julat yang terbentuk semula atau breakout baharu dengan volume, dan bina pelan baharu dari awal.', en: 'How do you reassess? Wait for new structure, such as a rebuilt range, or a new breakout with volume, and build a new plan from the start.' },
          { t: 'AVGO juga dalam sektor semikonduktor bersama NVDA. Jika kedua-duanya dibuka, risiko sektor perlu diukur bersama.', en: 'AVGO is also in the semiconductor sector, with NVDA. If both are open, sector risk must be measured together.' }
        ],
        cols: ['Question', 'Answer'],
        colw: [520, 1280],
        rows: [
          ['Is the thesis still valid?', 'No — back inside the range · close below 300 · volume rises on decline'],
          ['How do you exit?', 'By the plan, at the stop · never move it lower'],
          ['Why not average down?', 'Adding to an invalid thesis increases risk on a wrong idea'],
          ['How do you reassess?', 'Wait for new structure · build a new plan from zero'],
          ['Sector exposure?', 'Semiconductors with NVDA · measure combined risk']
        ],
        rowK: [[1, .5], [2, .3], [3, .3], [4, .3], [5, .3]], fs: 24
      }),
      /* 8 TSLA VOLATILITY */
      {
        label: 'TSLA · VOLATILITY', hold: .6,
        cues: [
          { t: 'Kes ketiga: TSLA, harga hipotetikal. Perhatikan saiz candle. Pergerakan harian jauh lebih besar berbanding NVDA.', en: 'Case three: TSLA, hypothetical prices. Look at the candle sizes. Daily moves are much larger than in NVDA.' },
          { t: 'Andaikan ATR ialah dua belas dolar. Harga membentuk higher low pada 290 dan bergerak semula ke 300.', en: 'Suppose the ATR is twelve dollars. Price forms a higher low at 290, and moves back up to 300.' },
          { t: 'Higher low hanya sepuluh dolar di bawah entry, kurang daripada satu ATR. Stop Loss di situ mudah terkena oleh pergerakan biasa.', en: 'The higher low is only ten dollars below entry, less than one ATR. A stop there could easily be hit by normal movement.' },
          { t: 'Jadi Stop Loss diletakkan pada satu setengah kali ATR: lapan belas dolar, pada 282, di bawah higher low dan di luar bunyi pasaran biasa.', en: 'So the stop is set at one and a half times ATR: eighteen dollars, at 282, below the higher low and outside normal noise.' }
        ],
        build(S, C) {
          const ch = S.chart({ name: 'm5v06-ts', x: 36, y: 21, w: 1250, h: 760, candles: TSW, yMin: 256, yMax: 322, step: 10, slots: 22, title: 'TSLA · DAILY · HYPOTHETICAL — NOT HISTORICAL', titleR: 'HIGH VOLATILITY', at: S.at(0, -.3) });
          ch.reveal(11, S.at(0, .3), .15);
          ch.reveal(16, S.at(1, .2), .4);
          ch.marker({ i: 14, p: 290, c: C.green, t: 'HL 290', pos: 'below', at: S.at(1, 1.5) });
          ch.hline({ p: 300, from: 14, c: C.text, label: 'ENTRY 300', at: S.at(1, 3), ly: -16, solid: true });
          ch.measure({ i: 18, p1: 300, p2: 290, c: C.amber, t: '$10 < 1 ATR', anchor: 'start', tx: 14, at: S.at(2, .8) });
          ch.hline({ p: 282, from: 14, c: C.bear, label: 'STOP 282 · 1.5 × ATR', at: S.at(3, 1.4), ly: 16 });
          ch.measure({ i: 21, p1: 300, p2: 282, c: C.bear, t: '$18', at: S.at(3, 2.4) });
          ch.question({ i: 17, at: S.at(3, 3.4) });
          const p = card(S, 1310, 21, 574, 760, 'VOLATILITY CHECK', 'ATR 12 (hypothetical)', S.at(0, 2), '#ef5350');
          S.bullets([{ t: 'Typical daily range ≈ $12', c: C.text }, { t: 'HL 290 is $10 below entry', c: C.amber }, { t: '< 1 ATR → inside normal noise', c: C.bear }, { t: 'Stop 282 = below HL + 1.5 ATR', c: C.green }, { t: 'ATR is not directional', c: C.sub }], 28, 150, 520, [S.at(0, 3), S.at(1, 2.5), S.at(2, .5), S.at(3, .8), S.at(3, 3.2)], { size: 24, parent: p });
        }
      },
      /* 9 TSLA SIZE, GAP, EMOTION */
      L.calc({
        label: 'TSLA · SIZE, GAP & EMOTION', kicker: 'TSLA · SIZING FOR VOLATILITY (HYPOTHETICAL)', title: 'Wide stop → small size → calm decisions', h: 520, fs: 26, lh: 54,
        ptitle: '$10,000 ACCOUNT · 1% RISK',
        cues: [
          { t: 'Saiz posisi TSLA: seratus dolar dibahagi lapan belas ialah lima perpuluhan lima lima. Bundarkan ke bawah: lima saham. Risiko sembilan puluh dolar, modal seribu lima ratus.', en: 'TSLA position size: one hundred divided by eighteen is five point five five. Round down: five shares. Ninety dollars of risk, fifteen hundred of capital.' },
          { t: 'Risiko gap: jika TSLA dibuka sepuluh peratus lebih rendah, kerugian pada lima saham ialah kira-kira seratus lima puluh dolar. Lebih besar daripada rancangan, tetapi masih boleh diurus.', en: 'Gap risk: if TSLA opens ten percent lower, the loss on five shares is about one hundred and fifty dollars. Larger than planned, but still manageable.' },
          { t: 'Sekarang emosi. Pergerakan harian dua belas dolar pada lima saham bermaksud turun naik kira-kira enam puluh dolar sehari. Itu normal.', en: 'Now emotion. A twelve-dollar daily move on five shares means swings of about sixty dollars a day. That is normal.' },
          { t: 'Trader yang membeli tiga puluh saham mengikut perasaan melihat turun naik tiga ratus enam puluh dolar sehari. Tekanan itu yang menyebabkan Stop Loss dipindahkan dan keputusan panik.', en: 'A trader who buys thirty shares on feel sees swings of three hundred and sixty dollars a day. That pressure is what causes moved stops and panic decisions.' },
          { t: 'Saiz yang betul bukan sahaja melindungi akaun. Ia juga melindungi keputusan anda.', en: 'The right size does not only protect the account. It protects your decisions.' }
        ],
        lines: [
          { t: 'Size          $100 ÷ $18 = 5.55 → <span class="em">5 shares</span> · risk $90 · $1,500', k: 0, d: .5 },
          { t: 'Gap −10%      5 × $30 ≈ <span style="color:#ef5350">−$150</span> · larger than plan, survivable', k: 1, d: .5 },
          { t: 'Daily swing   5 sh × $12 ≈ <span style="color:#26a69a">±$60</span>  · normal noise', k: 2, d: .5 },
          { t: 'On feel       30 sh × $12 ≈ <span style="color:#ef5350">±$360</span> · pressure', k: 3, d: .5 },
          { t: '<span style="color:#9aa8be">Right size protects the account — and the decision</span>', k: 4, d: .5 }
        ],
        side: { kicker: 'EMOTIONAL RESPONSE', title: 'Volatility tests discipline', k: 3, items: [{ t: 'Big swings feel like danger', c: '#ef5350', k: 3, d: 2 }, { t: 'Small size makes swings ordinary', c: '#26a69a', k: 3, d: 3.5 }, { t: 'Let the stop do its job', c: '#e8b44c', k: 4, d: 2 }], size: 24 }
      }),
      /* 10 PORTFOLIO EXPOSURE */
      L.table({
        label: 'PORTFOLIO EXPOSURE', kicker: 'PORTFOLIO EXPOSURE · HYPOTHETICAL', title: 'If all three positions were open at the same time',
        cues: [
          { t: 'Sekarang bayangkan ketiga-tiga posisi dibuka serentak, dengan saiz had risiko sahaja.', en: 'Now imagine all three positions open at the same time, sized by the risk limit alone.' },
          { t: 'Jumlah risiko dua ratus lapan puluh empat dolar, kira-kira dua perpuluhan lapan peratus. Itu dalam had heat biasa.', en: 'Total risk is two hundred and eighty-four dollars, about two point eight percent. That is within a typical heat limit.' },
          { t: 'Tetapi modal yang digunakan ialah sembilan ribu tujuh puluh dua dolar, lebih sembilan puluh peratus akaun. Dan dua posisi berada dalam sektor semikonduktor, dengan risiko gabungan seratus sembilan puluh empat dolar.', en: 'But capital used is nine thousand and seventy-two dollars, over ninety percent of the account. And two positions sit in semiconductors, with combined risk of one hundred and ninety-four dollars.' },
          { t: 'Dengan had modal dua puluh lima peratus bagi setiap posisi, saiz menjadi tujuh belas, lapan dan lima saham. Modal enam ribu tiga ratus tiga belas dolar, risiko dua ratus tiga belas dolar lima puluh sen.', en: 'With a twenty-five percent capital limit per position, sizes become seventeen, eight and five shares. Capital six thousand three hundred and thirteen, risk two hundred and thirteen fifty.' }
        ],
        cols: ['Stock', 'Sector', 'Risk limit only', 'Risk', 'With 25% cap', 'Risk'],
        colw: [220, 340, 360, 220, 400, 260],
        rows: [
          ['NVDA', 'Semiconductors', '28 sh · $3,948', '$98', '17 sh · $2,397', '$59.50'],
          ['AVGO', 'Semiconductors', '12 sh · $3,624', '$96', '8 sh · $2,416', '$64'],
          ['TSLA', 'Autos / EV', '5 sh · $1,500', '$90', '5 sh · $1,500', '$90'],
          ['TOTAL', '2 of 3 in semis', '$9,072 · 90.7%', '$284', '$6,313 · 63.1%', '$213.50']
        ],
        rowK: [[0, 1.5], [0, 2.2], [0, 2.9], [1, .5]], fs: 23,
        note: { t: 'Heat can look fine while concentration and sector risk are high. Check all three.', k: 3, d: 5, y: 520 }
      }),
      /* 11 EXECUTION · BROKER */
      {
        label: 'EXECUTION', hold: .8,
        cues: [
          { t: 'Setelah anda memahami pelan trading anda, langkah seterusnya ialah mengetahui cara melaksanakan arahan ekuiti melalui platform broker yang sesuai.', en: 'Once you understand your trading plan, the next step is knowing how to execute your equity order through a suitable brokerage platform.' },
          { t: 'Phillip Capital Sdn Bhd menyediakan kemudahan pelaburan ekuiti melalui platform POEMS.', en: 'Phillip Capital Sdn Bhd provides equity investment facilities through its POEMS platform.' },
          { t: 'Tiket arahan di skrin ialah ilustrasi umum, bukan antara muka POEMS. Ia menunjukkan maklumat yang lazimnya anda perlukan: simbol, arah, jenis arahan, kuantiti dan harga.', en: 'The order ticket on screen is a generic illustration, not the POEMS interface. It shows the information you typically need: symbol, side, order type, quantity and price.' },
          { t: 'Perhatikan bahawa entry dan Stop Loss dirancang bersama. Jenis arahan, waktu dagangan dan peraturan mungkin berbeza mengikut platform dan pasaran.', en: 'Notice that the entry and the stop are planned together. Order types, trading hours and rules may differ by platform and market.' },
          { t: 'Untuk maklumat tepat tentang akaun, pasaran yang ditawarkan dan jenis arahan, rujuk saluran rasmi Phillip Capital.', en: 'For accurate information on accounts, available markets and order types, refer to Phillip Capital’s official channels.' }
        ],
        build(S, C) {
          S.heading('FROM PLAN TO ORDER', 'Execution comes last — and follows the plan', S.at(0, -.3));
          S.el(`<div class="body" style="font-size:27px;line-height:1.5">Once you understand your trading plan, the next step is knowing how to execute your equity order through a suitable brokerage platform.</div>`, { x: 60, y: 170, w: 900 }, { at: S.at(0, .3) });
          S.el(`<div class="body" style="font-size:27px;line-height:1.5;color:#d6deea">Phillip Capital Sdn Bhd provides equity investment facilities through its POEMS platform.</div>`, { x: 60, y: 360, w: 900 }, { at: S.at(1, .2) });
          S.el(`<div class="small" style="font-size:22px;line-height:1.5">Order types, trading hours and rules may differ by platform and market. For accounts, available markets and order types, refer to Phillip Capital’s official channels.</div>`, { x: 60, y: 520, w: 900 }, { at: S.at(3, .5) });
          const t = S.el('', { x: 1040, y: 160, w: 820, h: 620, cls: 'panel', style: 'border-style:dashed;border-color:#5f6e86' }, { at: S.at(2, -.2) });
          ptxt(S, t, `<div class="mono" style="font-size:16px;color:#e8b44c;letter-spacing:2px">GENERIC ILLUSTRATION — NOT THE POEMS INTERFACE</div><div class="h3" style="font-size:28px;margin-top:10px">Order ticket · example fields</div>`, 30, 24, S.at(2, .1), 760);
          const rows = [['Symbol', 'NVDA'], ['Side', 'BUY'], ['Order type', 'Limit'], ['Quantity', '17 shares'], ['Limit price', '141.00']];
          rows.forEach((r, i) => ptxt(S, t, kv(r[0], r[1], i === 1 ? '#26a69a' : null, 760, 24), 30, 120 + i * 50, S.at(2, 1 + i * .4)));
          ptxt(S, t, `<div style="height:1px;width:760px;background:#33415a"></div>`, 30, 380, S.at(3, .2));
          const st = [['Protective order', 'SELL · Stop'], ['Stop price', '137.50'], ['Quantity', '17 shares']];
          st.forEach((r, i) => ptxt(S, t, kv(r[0], r[1], i === 0 ? '#ef5350' : null, 760, 24), 30, 400 + i * 50, S.at(3, .6 + i * .4)));
          ptxt(S, t, `<div class="mono" style="font-size:15px;color:#5f6e86">Hypothetical values from the NVDA plan · availability of order types varies</div>`, 30, 570, S.at(3, 2), 760);
        }
      },
      /* 12 FINAL CHECKLIST */
      L.sop({
        label: 'FINAL PRE-TRADE CHECKLIST', kicker: 'BEFORE YOU HIT “BUY”', title: 'The final pre-trade checklist', cols: 2, fs: 22, h: 70,
        cues: [
          { t: 'Dan inilah senarai semak akhir, menggabungkan keenam-enam video Modul 5.', en: 'And here is the final checklist, combining all six videos of Module 5.' },
          { t: 'Struktur jelas? Invalidation ditentukan? Stop Loss di luar invalidation dan di luar bunyi ATR?', en: 'Is the structure clear? Is invalidation defined? Is the stop beyond invalidation, and outside ATR noise?' },
          { t: 'Sasaran daripada struktur, dengan RRR yang mencukupi, dan halangan telah disemak? Adakah volume menyokong?', en: 'Is the target from structure, with an adequate ratio, and obstacles checked? Does volume support it?' },
          { t: 'Saiz dikira daripada had risiko dan had modal? Portfolio heat dan pendedahan sektor disemak? Peristiwa seperti laporan pendapatan disemak?', en: 'Is size calculated from both the risk and capital limits? Are portfolio heat and sector exposure checked? Are events such as earnings checked?' },
          { t: 'Adakah keadaan emosi anda tenang, tanpa FOMO atau keinginan untuk membalas dendam? Dan adakah arahan entry dan Stop Loss sedia untuk diletakkan bersama?', en: 'Is your emotional state calm, with no FOMO and no urge for revenge? And are the entry and stop orders ready to be placed together?' },
          { t: 'Jika semua jawapan ya, anda bersedia. Jika tidak, tunggu. Tidak mengambil trade juga satu keputusan.', en: 'If every answer is yes, you are ready. If not, wait. Not trading is also a decision.' }
        ],
        steps: [
          { t: 'Structure is clear (trend · levels)', k: 1 },
          { t: 'Invalidation defined', k: 1, d: 2 },
          { t: 'Stop beyond invalidation · outside ATR noise', k: 1, d: 3.5 },
          { t: 'Target from structure · RRR adequate · obstacles checked', k: 2 },
          { t: 'Volume supports the move', k: 2, d: 3.5 },
          { t: 'Size from risk limit AND capital limit', k: 3 },
          { t: 'Portfolio heat · sector exposure · events checked', k: 3, d: 3 },
          { t: 'Calm state · no FOMO · no revenge', k: 4 },
          { t: 'Entry and stop orders placed together', k: 4, d: 3.5 },
          { t: 'Any “no” → wait. Not trading is also a decision.', k: 5, hl: true, c: '#e8b44c' }
        ]
      }),
      /* 13 KEY LESSON */
      L.statement({
        label: 'KEY LESSON', kicker: 'MODULE 5 · KEY LESSON', fs: 70,
        text: 'Think First. Calculate Risk. <span style="color:#e8b44c">Execute with Discipline.</span>',
        cues: [{ t: 'Pengajaran utama Modul 5:', en: 'The key lesson of Module 5:' }, { t: 'Fikir dahulu. Kira risiko. Laksanakan dengan disiplin.', en: 'Think first. Calculate risk. Execute with discipline.' }],
        subs: [{ t: 'Invalidation · RRR · volume · emotion · size — every time, before you hit “Buy”.', k: 1, d: 1.5 }]
      }),
      /* 14 MODULE SUMMARY */
      L.summary({
        title: 'Module 5 — what to remember', size: 27,
        points: [
          { t: '01 Invalidation: know where you are wrong before you enter', s: { t: 'Invalidation: ketahui di mana anda salah sebelum anda masuk.', en: 'Invalidation: know where you are wrong before you enter.' } },
          { t: '02 Risk-to-Reward: targets from structure · break-even and expectancy', s: { t: 'Risk-to-Reward: sasaran daripada struktur, dengan break-even dan expectancy.', en: 'Risk-to-Reward: targets from structure, with break-even and expectancy in mind.' } },
          { t: '03 Price & Volume: participation supports — it never guarantees', s: { t: 'Harga dan volume: penyertaan menyokong, tetapi tidak pernah menjamin.', en: 'Price and volume: participation supports a move, but never guarantees it.' } },
          { t: '04 Emotional Control: rules decide · emotions are noticed', s: { t: 'Kawalan emosi: peraturan membuat keputusan, emosi hanya diperhatikan.', en: 'Emotional control: rules make the decision, emotions are only noticed.' } },
          { t: '05 & 06 Position Sizing and practice: size from risk, then execute with discipline', s: { t: 'Position sizing dan latihan: saizkan berdasarkan risiko, kemudian laksanakan dengan disiplin.', en: 'Position sizing and practice: size from risk, then execute with discipline.' } }
        ]
      }),
      L.m5series(6, [
        { t: 'Ini ialah video terakhir dalam Modul 5. Anda telah melengkapkan keseluruhan proses sebelum menekan Buy.', en: 'This is the final video of Module 5. You have completed the whole process, before you hit Buy.' }
      ]),
      L.m5refs([
        ['Investor.gov (U.S. SEC) — Types of orders · Stop and stop-limit orders', 'Order execution'],
        ['Alexander Elder — The New Trading for a Living (Wiley, 2014)', 'Risk management · discipline'],
        ['John J. Murphy — Technical Analysis of the Financial Markets (NYIF, 1999)', 'Structure · volume'],
        ['Mark Douglas — Trading in the Zone (Prentice Hall Press, 2000)', 'Probability thinking'],
        ['NVIDIA · Broadcom · Tesla — Investor Relations (official filings)', 'Company context only'],
        ['Phillip Capital Sdn Bhd — official website and customer service', 'Account & platform information']
      ]),
      L.m5close('Module 5 complete — Before You Hit “Buy”')
    ]
  }, L.M5);
  if (typeof module !== 'undefined') module.exports = EPISODE; else window.EPISODE = EPISODE;
})();
