// Writes docs/M2_VIDEO_INDEX.md from episodes/m2/*/spec.js + build/timeline.json
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), dir = path.join(root, 'episodes/m2');
global.window = undefined; const L = require(path.join(dir, '_lib.js'));
const fmt = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
let out = '# Modul 2 — Indeks video\n\n*Dijana oleh `node tools/m2_index.js`.*\n\n| Video | Tajuk | Durasi | Babak | Cue | Fail |\n|---|---|---|---|---|---|\n', tot = 0;
for (const v of fs.readdirSync(dir).filter(d => /^v\d+$/.test(d)).sort()) {
  const ep = require(path.join(dir, v, 'spec.js')), tl = path.join(dir, v, 'build/timeline.json');
  const dur = fs.existsSync(tl) ? JSON.parse(fs.readFileSync(tl)).total : null; if (dur) tot += dur;
  const cues = ep.scenes.reduce((a, s) => a + s.cues.length, 0);
  out += `| ${ep.video} | ${ep.title} | ${dur ? fmt(dur) : '—'} | ${ep.scenes.length} | ${cues} | \`episodes/m2/${v}/build/${v.toUpperCase()}.mp4\` |\n`;
}
out += `\n**Jumlah:** ${fmt(tot)}\n`;
fs.writeFileSync(path.join(root, 'docs/M2_VIDEO_INDEX.md'), out); console.log(out);
