// Print an episode's narration cues as JSON (used by build_audio.py)
{ const pa = require('path'), fs = require('fs'), sl = pa.join(pa.dirname(pa.dirname(pa.resolve(process.argv[2]))), '_lib.js'); global.L = require(fs.existsSync(sl) ? sl : pa.join(__dirname, '../episodes/_lib.js')); }
const ep = require(require('path').resolve(process.argv[2]));
if (process.argv[3] === '--intro') { console.log(JSON.stringify(ep.intro ? (ep.intro.dur || 0) + (ep.intro.fade || 0) : 0)); process.exit(0); }
console.log(JSON.stringify(ep.scenes.map(s => ({ label: s.label, hold: s.hold || 0, cues: s.cues.map(c => typeof c === 'string' ? { t: c, say: c } : { t: c.t, say: c.say || c.t, en: c.en }) }))));
