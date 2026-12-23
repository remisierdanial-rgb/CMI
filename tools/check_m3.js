// Generic checks for Equity Module 3 videos 02–08 + each spec's own structural assertions.  usage: node tools/check_m3.js 02 03 ...
global.L = require('../episodes/_lib.js'); const fs = require('fs'); let bad = 0;
for (const n of process.argv.slice(2)) { const f = __dirname + `/../episodes/m3v${n}/spec.js`, ep = require(f); let c = 0, w = 0;
  const ok = (m, v, x = '') => { c++; if (!v) { bad++; console.log(`[FAIL] v${n} ${m} ${x}`); } };
  ep.checks().forEach(q => ok(...q));
  ep.scenes.forEach((s, i) => s.cues.forEach((q, k) => { ok(`cue S${i + 1}.${k + 1} bilingual`, q.t && q.en); ok(`cue S${i + 1}.${k + 1} fits two lines`, q.t.length <= 150, q.t.length); ok(`cue S${i + 1}.${k + 1} spoken numbers`, !/\d/.test(q.en || ''), q.en); w += (q.en || '').split(' ').length; }));
  ok('only CMI is named', !/remisier|danial|MSTA|CFTe|\bCMT\b|phillip|poems|PCSB/i.test(fs.readFileSync(f, 'utf8')));
  ok('no promises / fabricated rates', !/\d+\s?% (win|success|accuracy)|guaranteed profit/i.test(fs.readFileSync(f, 'utf8')));
  console.log(`v${n}: ${c} checks, ${ep.scenes.length} scenes, ${ep.scenes.reduce((a, s) => a + s.cues.length, 0)} cues, ${w} words, ~${(w / 142).toFixed(1)} min`); }
process.exit(bad ? 1 : 0);
