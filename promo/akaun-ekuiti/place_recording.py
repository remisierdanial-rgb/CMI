# Place a single-take voiceover recording onto the video timeline.
# usage: python3 -I place_recording.py <recording> <segs.json> <out.wav> [place.json]
#   place.json: [[video_start_sec, tempo], ...] per line (default: PLACE below)
#   segs.json: [[start,end],...] seconds in the recording, one per script line (see SKRIP_VOICEOVER.md)
import json, subprocess, sys
REC, SEGS, OUT = sys.argv[1:4]
segs = json.load(open(SEGS))
# (video start sec, tempo) per line; tempo>1 speeds a line up slightly to fit its scene
PLACE = [(0.6,1),(10.4,1),(17.4,1),(23.5,1),(29.4,1),(39.1,1),(43.8,1),(48.3,1),(52.7,1.08),(58.1,1),(64.5,1)]
if len(sys.argv)>4: PLACE=[tuple(p) for p in json.load(open(sys.argv[4]))]
parts=[]; flt=[]
for k,((a,b),(t,tempo)) in enumerate(zip(segs,PLACE)):
    a=max(0,a-0.06); b=b+0.12
    chain=f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,aresample=44100,pan=stereo|c0=0.5*c0+0.5*c1|c1=0.5*c0+0.5*c1"
    if tempo!=1: chain+=f",atempo={tempo}"
    chain+=f",afade=t=in:d=0.03,areverse,afade=t=in:d=0.08,areverse,adelay={int(t*1000)}|{int(t*1000)}[v{k}]"
    flt.append(chain)
flt="; ".join(flt)+"; "+"".join(f"[v{k}]" for k in range(len(segs)))+f"amix=inputs={len(segs)}:normalize=0,afftdn=nf=-45,highpass=f=80,lowpass=f=12000,acompressor=threshold=-20dB:ratio=3:attack=5:release=150,loudnorm=I=-21:TP=-3:LRA=7[out]"
subprocess.run(['ffmpeg','-v','error','-y','-i',REC,'-filter_complex',flt,'-map','[out]','-ar','44100',OUT],check=True)
print('wrote',OUT)
