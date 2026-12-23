// Production document per Module 3 video, built from spec + timeline. usage: node tools/prod_doc_m3.js 02 03 ...
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..'); global.L = require('../episodes/_lib.js');
const M = 'Murphy, *Technical Analysis of the Financial Markets*', N = 'Nison, *Japanese Candlestick Charting Techniques*', G = 'Grimes, *The Art and Science of Technical Analysis*', D = 'Rhea, *The Dow Theory*', W = 'Wyckoff, rangka kitaran pasaran', X = 'Edwards & Magee, *Technical Analysis of Stock Trends*';
// t: [topic, regex on scene label]
const META = {
  '02': { obj: ['Membaca open, high, low, close, badan dan sumbu.', 'Mengenal pasti corak candlestick biasa.', 'Meletakkan corak dalam konteks dan menunggu confirmation.', 'Menentukan invalidation sebelum bertindak.'], t: null, r: [[N, 'Asal-usul, anatomi dan corak candlestick'], [M, 'Candlestick dan konteks trend'], [G, 'Had corak, kebarangkalian']] },
  '03': { obj: ['Menyatakan asal-usul "peraturan" TA dengan tepat.', 'Menerangkan tiga prinsip klasik dan hadnya.', 'Menggunakan prinsip pengajaran keempat: struktur dan confirmation.'], t: [['Asal-usul sejarah', /WHERE THE RULES/], ['Pasaran mendiskaun maklumat', /RULE 1/], ['Harga bergerak dalam trend', /RULE 2/], ['Sejarah cenderung berulang', /RULE 3/], ['Prinsip pengajaran tambahan: Market Structure and Confirmation Matter', /RULE 4/], ['Keempat-empat peraturan pada satu carta', /TOGETHER/], ['Salah guna biasa', /MISUSES/]], r: [[D, 'Peraturan 1 dan 2'], [M, 'Tiga premis TA'], [G, 'Had corak, kebarangkalian']] },
  '04': { obj: ['Mengenal pasti swing yang bermakna, HH, HL, LH dan LL.', 'Membezakan continuation, kelemahan dan potensi reversal.', 'Menggunakan empat fasa pasaran sebagai rangka tafsiran.'], t: [['Swing High / Swing Low, swing bermakna', /SWING HIGH/], ['HH, HL, LH, LL', /HH · HL/], ['Uptrend, downtrend, sideways', /UPTREND · DOWN/], ['Pullback dan retracement', /PULLBACK/], ['Breakout dan breakdown', /BREAKOUT AND BREAKDOWN/], ['Continuation, kelemahan, potensi reversal', /CONTINUATION, WEAK/], ['Kitaran Wyckoff', /MARKET CYCLE/], ['Accumulation, Markup, Distribution, Markdown', /PHASE \d/], ['Range bukan label automatik', /NOT A LABEL/], ['Breakout palsu, struktur kabur', /AMBIGUITY/], ['Timeframe berbeza', /TIMEFRAMES/]], r: [[W, 'Empat fasa pasaran'], [M, 'Konsep asas trend'], [D, 'Definisi trend'], [G, 'Struktur pasaran']] },
  '05': { obj: ['Menerangkan enam peringkat pembentukan uptrend.', 'Menggunakan Setup A (breakout) dan Setup B (pullback).', 'Membina pelan penuh dengan risk reward.', 'Membezakan amaran awal dan struktur yang rosak.'], t: [['Enam peringkat uptrend', /DEVELOPS/], ['Impulse vs pullback', /IMPULSE/], ['Struktur bullish', /IDENTIFYING/], ['Pullback ke potential support', /INTO POTENTIAL/], ['Tidak semua pullback ialah HL', /NOT EVERY/], ['Confirmation vs anticipation', /ANTICIPATION/], ['Setup A: breakout, pelan, risiko', /SETUP A ·/], ['Setup B: pullback, pelan, masuk terlalu awal', /SETUP B ·/], ['SL dan structural invalidation', /STRUCTURAL INV/], ['Risk reward dan lokasi', /RISK REWARD/], ['Pelan tujuh langkah', /COMPLETE TRADE PLAN/], ['Amaran awal vs perubahan disahkan', /WEAKENS/]], r: [[M, 'Trend, support, breakout'], [G, 'Pullback, breakout, pengurusan dagangan'], [D, 'Trend melalui high dan low']] },
  '06': { obj: ['Menerangkan impulse dan consolidation.', 'Mengenal pasti tujuh continuation pattern.', 'Mengenali kegagalan dan menetapkan invalidation.'], t: [['Impulse dan consolidation', /IMPULSE/], ['Sebab harga berhenti seketika', /WHY PRICE/], ['Bull Flag', /BULL FLAG/], ['Bear Flag', /BEAR FLAG/], ['Bullish Pennant', /BULLISH P/], ['Bearish Pennant', /BEARISH P/], ['Ascending Triangle', /ASCENDING/], ['Descending Triangle', /DESCENDING/], ['Cup and Handle', /CUP/], ['Volume', /VOLUME/], ['False breakout dan kegagalan', /FAILURES/], ['Konteks', /CONTEXT/], ['Pengurusan risiko', /RISK PLAN/]], r: [[X, 'Flag, pennant, triangle'], [M, 'Corak continuation, volume'], [G, 'Konsolidasi dalam trend, kegagalan']] },
  '07': { obj: ['Membina Double Top dan Double Bottom langkah demi langkah.', 'Membezakan potential dan confirmed reversal.', 'Mengira measured move, SL, target dan risk reward.'], t: [['Reversal memerlukan trend terdahulu', /WHAT IS A REV/], ['Double Top: pembentukan', /DOUBLE TOP F/], ['Kenapa selepas uptrend', /WHY AFTER/], ['Puncak tidak semestinya sama', /PEAKS NEED/], ['Confirmation neckline', /· CONFIRMATION/], ['False breakdown', /FALSE BREAKDOWN/], ['Double Bottom: pembentukan', /DOUBLE BOTTOM F/], ['Lembah tidak semestinya sama', /TROUGHS/], ['False breakout', /FALSE BREAKOUT/], ['Pengiraan risiko A dan B', /RISK CALC/], ['Perbandingan dan look-alikes', /COMPARED|LOOK-ALIKES/], ['Measured move (projeksi teori)', /MEASURED/]], r: [[X, 'Double top, double bottom, neckline'], [M, 'Corak reversal, teknik pengukuran'], [G, 'Corak yang gagal, risiko']] },
  '08': { obj: ['Melukis zon mendatar dan dinamik.', 'Memahami breakout, retest dan role reversal sebagai kemungkinan.', 'Menggunakan lima setup dengan confirmation dan invalidation.', 'Membina pelan dagangan di sekitar zon.'], t: [['Definisi', /WHAT ARE/], ['Sebab harga bertindak balas', /WHY PRICE/], ['Zon, bukan harga tepat', /ZONES, NOT/], ['Horizontal S/R', /HORIZONTAL/], ['Trendline', /TRENDLINES/], ['Moving Average', /MOVING AVERAGE/], ['Multi-timeframe', /MULTI-TIMEFRAME/], ['Breakout, retest, role reversal', /ROLE REVERSAL/], ['Liquidity dan price rejection', /LIQUIDITY/], ['Volume', /VOLUME/], ['S/R dalam continuation dan reversal', /CONTINUATION AND/], ['Setup A–E', /SETUP [A-E] ·/], ['Pelan dagangan', /TRADING PLAN/]], r: [[M, 'Support, resistance, trendline, moving average'], [X, 'Zon, role reversal, breakout'], [G, 'Kebarangkalian, kegagalan, risiko']] } };
const mm = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
for (const n of process.argv.slice(2)) {
  const ep = require(`../episodes/m3v${n}/spec.js`), tl = JSON.parse(fs.readFileSync(path.join(R, `episodes/m3v${n}/build/timeline.json`))), m = META[n], sc = ep.scenes;
  const find = re => sc.map((s, i) => re.test(s.label) ? i + 1 : 0).filter(Boolean);
  const no = re => { const f = find(re); if (!f.length) throw new Error(`${n}: no scene for ${re}`); return f.join(', '); };
  const topics = m.t ? m.t.map(([a, re]) => `| ${a} | ${no(re)} |`) : sc.map((s, i) => `| ${s.label} | ${i + 1} |`).slice(2, -5);
  fs.writeFileSync(path.join(R, `docs/M3_VIDEO${n}_PRODUCTION.md`), `# Modul 3 · Video ${n} — ${ep.title}: Dokumen Produksi

| Perkara | Butiran |
|---|---|
| A. Tajuk | ${ep.title} |
| C. Durasi | ${mm(tl.total)} · ${sc.length} babak · ${sc.reduce((a, s) => a + s.cues.length, 0)} cue |
| Audio | English, \`en-US-ChristopherNeural\` |
| Teks di skrin | English sahaja. Bahasa Melayu hanya pada sari kata |
| Skrip penuh (D, E) | \`episodes/m3v${n}/STORYBOARD.md\` (masa, narasi English, sari kata BM) |
| Kod visual (F, G, H) | \`episodes/m3v${n}/spec.js\` |

## B. Objektif pembelajaran
${m.obj.map((o, i) => `${i + 1}. ${o}`).join('\n')}

## Liputan topik
| Topik | Babak |
|---|---|
${topics.join('\n')}

## F–I. Grafik, teks dan peralihan
- Pembukaan logo CMI 3 saat, kemudian cross-fade ke babak pertama.
- Candle dibina satu demi satu; label dan garis muncul selaras dengan narasi; peralihan babak 0.35 saat.

## J. Reka bentuk bunyi
Suara sahaja, tanpa muzik atau kesan bunyi, seperti video rujukan.

## K, L. Rumusan dan penafian
Babak ${no(/^SUMMARY/)} (rumusan) dan babak ${no(/^DISCLAIMER/)} (penafian).

## M. Rujukan
| Sumber | Digunakan untuk |
|---|---|
${m.r.map(r => `| ${r[0]} | ${r[1]} |`).join('\n')}

Rujukan ditulis daripada pengetahuan umum tentang buku-buku tersebut; edisi dan nombor halaman belum disemak.

## Semakan
\`node tools/check_m3.js ${n}\` — carta, harga dalam narasi dan nisbah risk reward dikira semula daripada candle yang dipaparkan. Semua carta ialah ilustrasi hipotetikal.
`); console.log('doc', n, mm(tl.total)); }
