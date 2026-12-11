"""Build narration audio + timeline for an episode.
usage: python3 -I tools/build_audio.py episodes/ep01 [--voice ms-MY-OsmanNeural] [--rate +4%]
Outputs (episodes/<ep>/build/): narration.wav, timeline.js, timeline.json, subtitles.srt
TTS: Microsoft Edge neural voices via edge-tts (needs network). Cached per cue text.
"""
import sys, os, re, json, wave, hashlib, subprocess, asyncio, argparse, array
try:
    import certifi; certifi.where = lambda: os.environ.get('SSL_CERT_FILE', '/root/.ccr/ca-bundle.crt') if os.path.exists('/root/.ccr/ca-bundle.crt') else certifi.__file__
except Exception: pass
import edge_tts

ap = argparse.ArgumentParser(); ap.add_argument('ep'); ap.add_argument('--voice', default='en-US-ChristopherNeural'); ap.add_argument('--rate', default='+0%'); ap.add_argument('--lang', default='en')
A = ap.parse_args()
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EP = os.path.abspath(A.ep); B = os.path.join(EP, 'build'); CACHE = os.path.join(ROOT, '.tts-cache'); os.makedirs(B, exist_ok=True); os.makedirs(CACHE, exist_ok=True)
SR = 24000
GAP, SCENE_IN, SCENE_OUT = 0.38, 0.75, 0.95

def say_text(s):
    s = re.sub(r'RM\s?(\d[\d,]*)', r'\1 ringgit', s)
    if A.lang == 'ms':
        s = re.sub(r'\b(\d+)H\b', r'\1 jam', s); s = re.sub(r'\b(\d+)M\b', r'\1 minit', s)
    else:
        s = re.sub(r'\b(\d+)H\b', r'\1-hour', s); s = re.sub(r'\b(\d+)M\b', r'\1-minute', s)
        s = re.sub(r'(\d)R\b', r'\1 R', s)
    s = s.replace('HTF', 'H T F').replace('LTF', 'L T F').replace('CHoCH', 'change of character')
    return s

async def tts(text, out):
    await edge_tts.Communicate(text, A.voice, rate=A.rate).save(out)

def wav_of(text):
    h = hashlib.sha1(f'{A.voice}|{A.rate}|{text}'.encode()).hexdigest()[:16]
    mp3, wv = os.path.join(CACHE, h + '.mp3'), os.path.join(CACHE, h + '.wav')
    if not os.path.exists(wv):
        for k in range(4):
            try: asyncio.run(tts(text, mp3)); break
            except Exception as e: print('retry', k, e)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', mp3, '-ar', str(SR), '-ac', '1', '-af', 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse', wv], check=True)
    with wave.open(wv) as w: return w.readframes(w.getnframes())

scenes = json.loads(subprocess.check_output(['node', os.path.join(ROOT, 'tools/cues.js'), os.path.join(EP, 'spec.js')]))
EN = {}
if A.lang == 'en':
    f = os.path.join(EP, 'en.txt')
    if os.path.exists(f):
        for line in open(f, encoding='utf8'):
            m = re.match(r'^(S\d\d\.\d+)\s*\|\s*(.+?)\s*$', line)
            if m: EN[m.group(1)] = m.group(2)
    missing = []
    for i, sc in enumerate(scenes):
        for k, c in enumerate(sc['cues']):
            key = f'S{i+1:02d}.{k+1}'; c['say'] = c.get('en') or EN.get(key)
            if not c['say']: missing.append(key)
    if missing: sys.exit('Missing English narration for: ' + ', '.join(missing))
pcm = array.array('h'); t = 0.0; tl = []
def silence(sec):
    global t; n = int(round(sec * SR)); pcm.extend([0] * n); t += n / SR
for sc in scenes:
    st = {'start': round(t, 3), 'cues': []}; silence(SCENE_IN)
    for c in sc['cues']:
        data = array.array('h'); data.frombytes(wav_of(say_text(c['say'])))
        s0 = t; pcm.extend(data); t += len(data) / SR
        st['cues'].append({'start': round(s0, 3), 'end': round(t, 3), 'text': c['t']}); silence(GAP)
    silence(SCENE_OUT + sc['hold']); st['end'] = round(t, 3); tl.append(st)
    print(f"{sc['label']:<45} {st['end'] - st['start']:6.1f}s")
TL = {'scenes': tl, 'total': round(t, 3)}
with wave.open(os.path.join(B, 'narration.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
json.dump(TL, open(os.path.join(B, 'timeline.json'), 'w'), ensure_ascii=False, indent=1)
open(os.path.join(B, 'timeline.js'), 'w').write('window.TIMELINE=' + json.dumps(TL, ensure_ascii=False) + ';')
def ts(x): ms = int(round(x * 1000)); return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'
SPLIT = int(subprocess.check_output(['node', '-e', f"global.L=require('{ROOT}/episodes/_lib.js');const e=require('{EP}/spec.js');console.log(e.splitSubs||0)"]).decode().strip() or 0)
def split_sub(s, mx):
    if not mx or len(s) <= mx: return [s]
    parts = [x.strip() for x in re.findall(r'[^.?!:;]+[.?!:;]+["”\']?\s*|[^.?!:;]+$', s) if x.strip()]
    out = []
    for p in parts:
        if len(p) <= mx: out.append(p); continue
        cur = ''
        for c in re.split(r'(?<=,)\s+', p):
            if cur and len(cur + ' ' + c) > mx: out.append(cur); cur = c
            else: cur = (cur + ' ' + c) if cur else c
        if cur: out.append(cur)
    o2 = []
    for p in out:
        if len(p) > mx: w = p.split(' '); h = (len(w) + 1) // 2; o2 += [' '.join(w[:h]), ' '.join(w[h:])]
        else: o2.append(p)
    out = o2
    merged = []
    for p in out:
        if merged and len(merged[-1] + ' ' + p) <= mx: merged[-1] += ' ' + p
        else: merged.append(p)
    return merged
n = 0; srt = []
for s in tl:
    for c in s['cues']:
        parts = split_sub(c['text'], SPLIT); tot = sum(len(p) for p in parts); a = c['start']
        for j, p in enumerate(parts):
            b = a + (c['end'] - c['start']) * len(p) / tot; n += 1
            srt.append(f"{n}\n{ts(a)} --> {ts(b + (.3 if j == len(parts) - 1 else 0))}\n{p}\n"); a = b
open(os.path.join(B, 'subtitles.srt'), 'w').write('\n'.join(srt))
print(f'TOTAL {t:.1f}s ({t/60:.1f} min) · {n} cues')
