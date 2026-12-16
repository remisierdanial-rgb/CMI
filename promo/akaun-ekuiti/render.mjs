// Render promo/akaun-ekuiti/index.html -> MP4 (1080x1920, 30fps)
// usage: node promo/akaun-ekuiti/render.mjs [--speed 0.75] [--music build/sound.wav] [--stills 1,5,10 --out dir]
// audio: python3 -I build_audio.py 0.75 build/sound.wav  (run inside this folder)
import { createRequire } from 'module'; import { spawn } from 'child_process';
import path from 'path'; import fs from 'fs'; import { fileURLToPath } from 'url';
const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const DIR = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2), opt = k => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : null; };
const fps = 30, speed = +(opt('speed') || 1), browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
page.on('pageerror', e => { console.error('PAGE ERROR', e.message); process.exit(1); });
await page.goto('file://' + path.join(DIR, 'index.html') + '?capture=1');
await page.waitForFunction(() => window.__ready === true);
const total = await page.evaluate(() => window.__total);
if (opt('stills')) {
  const out = opt('out'); fs.mkdirSync(out, { recursive: true });
  for (const s of opt('stills').split(',')) { await page.evaluate(t => window.__render(t), +s); await page.screenshot({ path: path.join(out, `t${s}.png`) }); }
  await browser.close(); process.exit(0);
}
const out = opt('outfile') || path.join(DIR, 'build', 'CMI_Buka_Akaun_Ekuiti_PhillipCapital.mp4'); fs.mkdirSync(path.dirname(out), { recursive: true });
const music = opt('music');
const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-',
  ...(music ? ['-i', music, '-c:a', 'aac', '-b:a', '160k', '-shortest'] : []),
  '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
const N = Math.round(total / speed * fps);
for (let f = 0; f < N; f++) {
  await page.evaluate(t => window.__render(t), f / fps * speed);
  const buf = await page.screenshot({ type: 'jpeg', quality: 93 });
  if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  if (f % 150 === 0) console.log(`frame ${f}/${N}`);
}
ff.stdin.end(); const code = await new Promise(r => ff.on('close', r)); await browser.close();
console.log(code === 0 ? 'wrote ' + out : 'ffmpeg failed');
