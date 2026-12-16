# Malay voiceover timed to the 0.75x render. Each line: (start sec in final video, latest end sec, text).
# usage: python3 -I voiceover.py build/vo   -> build/vo/voice.wav
import subprocess, sys, os, json, ssl, asyncio
import edge_tts, edge_tts.communicate as _c, edge_tts.network as _n
_ca=os.environ.get('TTS_CA_BUNDLE','/root/.ccr/ca-bundle.crt')
if os.path.exists(_ca):  # use the environment's proxy CA (verification stays on)
    _ctx=ssl.create_default_context(cafile=_ca); _c.SSL_CTX=_ctx; _n.SSL_CTX=_ctx
OUT=sys.argv[1]; os.makedirs(OUT,exist_ok=True)
VOICE='ms-MY-OsmanNeural'
L=[
 (0.6, 9.9, "Mula melabur di Bursa Malaysia, NASDAQ, Hong Kong, dan banyak lagi. Semuanya bermula dengan satu akaun ekuiti."),
 (10.4,16.9,"Pertama, buka akaun C.D.S bersama Phillip Capital, dan pilih platform dagangan anda."),
 (17.4,23.0,"POEMS MY memberi anda akses kepada lebih sepuluh pasaran global."),
 (23.5,29.1,"Nova pula, platform khusus untuk pasaran saham Amerika Syarikat sahaja."),
 (29.6,38.0,"Dengan Nova, beli saham Amerika secara pecahan, seperti NVIDIA. Brokerage fee pula, hanya sembilan puluh sembilan sen."),
 (38.4,43.5,"Cara daftar akaun dengan P.C.S.B? Tiga langkah mudah."),
 (43.8,48.0,"Langkah satu. Isi butiran anda."),
 (48.3,52.4,"Langkah dua. Sahkan identiti anda."),
 (52.7,57.0,"Langkah tiga. Akaun anda diluluskan!"),
 (57.3,63.8,"Selepas daftar, akses privilege client C.M.I: Basic, Intermediate, dan Advanced."),
 (64.0,71.3,"Buka akaun ekuiti anda hari ini, bersama Phillip Capital. Hubungi kami untuk bantuan."),
]
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
placed=[]
for i,(a,b,txt) in enumerate(L):
    f=f'{OUT}/l{i:02d}.mp3'; rate=0
    while True:
        asyncio.run(edge_tts.Communicate(txt,VOICE,rate=f'{rate:+d}%').save(f))
        d=dur(f)
        if a+d<=b or rate>=12: break
        rate+=5
    print(f'{i:02d} start {a:5.1f} dur {d:4.1f} end {a+d:5.1f}/{b} rate {rate:+d}%')
    placed.append((f,a))
inputs=sum([['-i',f] for f,_ in placed],[])
flt=''.join(f'[{k}:a]aresample=44100,pan=stereo|c0=c0|c1=c0,adelay={int(a*1000)}|{int(a*1000)}[v{k}];' for k,(_,a) in enumerate(placed))
flt+=''.join(f'[v{k}]' for k in range(len(placed)))+f'amix=inputs={len(placed)}:normalize=0,highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=150,loudnorm=I=-16:TP=-1.5:LRA=7[out]'
subprocess.run(['ffmpeg','-v','error','-y',*inputs,'-filter_complex',flt,'-map','[out]','-ar','44100',f'{OUT}/voice.wav'],check=True)
print('wrote',f'{OUT}/voice.wav')
