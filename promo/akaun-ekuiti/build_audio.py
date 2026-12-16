# Synthesised music bed + SFX for the promo, timed to the animation (numpy only).
# usage: python3 -I build_audio.py <speed> <out.wav>
import sys, re, wave, numpy as np
SPEED=float(sys.argv[1]); OUT=sys.argv[2]
SR=44100; T0=55.8; DUR=T0/SPEED+0.6; N=int(DUR*SR)
rng=np.random.default_rng(3)
L=np.zeros(N); R=np.zeros(N)
def at(t): return int(t/SPEED*SR)          # timeline seconds -> sample
def env(n,a,d):
    e=np.ones(n); na=max(1,int(a*SR)); e[:na]=np.linspace(0,1,na); return e*np.exp(-np.arange(n)/SR/d) if d else e
def add(sig,i,g=1.0,pan=0.0):
    if i>=N: return
    sig=sig[:N-i]; L[i:i+len(sig)]+=sig*g*(1-pan)**.5*1.0; R[i:i+len(sig)]+=sig*g*(1+pan)**.5*1.0
def lp(x,fc):  # FFT brick-ish lowpass with soft knee
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); X*=1/(1+(f/fc)**4); return np.fft.irfft(X,len(x))
def hp(x,fc):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); X*=1-1/(1+(f/fc)**4); return np.fft.irfft(X,len(x))
def tone(freq,dur,a=0.005,d=0.3,kind='sine'):
    n=int(dur*SR); t=np.arange(n)/SR; ph=2*np.pi*freq*t
    w=np.sin(ph) if kind=='sine' else (np.sin(ph)+0.35*np.sin(2*ph)+0.15*np.sin(3*ph))
    return w*env(n,a,d)
mid=lambda m:440*2**((m-69)/12)

# ---------------- music bed: upbeat 122 BPM, I-V-vi-IV in C ----------------
BPM=122; beat=60/BPM; bar=4*beat; s16=beat/4
prog=[[48,60,64,67,72],[43,59,62,67,71],[45,60,64,69,72],[41,60,65,69,72]]
mus=np.zeros(N); musR=np.zeros(N)
def put(buf,x,j,g):
    if 0<=j<N: buf[j:j+len(x)][:N-j]+=x[:N-j]*g
kn=int(0.3*SR); kt=np.arange(kn)/SR; KICK=np.sin(2*np.pi*np.cumsum(45+110*np.exp(-kt*35))/SR)*np.exp(-kt*11)
cn=int(0.18*SR); CLAP=hp(rng.standard_normal(cn),1500)*np.exp(-np.arange(cn)/SR*25)
hn=int(0.05*SR); HAT=hp(rng.standard_normal(hn),8000)*np.exp(-np.arange(hn)/SR*90)
on=int(0.22*SR); OHAT=hp(rng.standard_normal(on),7000)*np.exp(-np.arange(on)/SR*14)
nb=int(DUR/bar)+1
for b in range(nb):
    ch=prog[b%4]; i=int(b*bar*SR)
    # light pad underneath
    n=int(bar*SR); t=np.arange(n)/SR; e=np.minimum(1,t/0.05)*np.minimum(1,(bar-t)/0.05)
    pad=sum(np.sin(2*np.pi*mid(m)*t*(1+dt)) for m in ch[1:] for dt in (-0.003,0.003))
    put(mus,pad*e,i,0.018)
    # offbeat pumping bass (8ths on the "and")
    for k in range(4):
        bnn=int(beat/2*SR); bt=np.arange(bnn)/SR
        bs=(np.sin(2*np.pi*mid(ch[0]-12+12)*bt)+0.4*np.sin(2*np.pi*mid(ch[0])*2*bt))*env(bnn,0.004,0.12)
        put(mus,bs,i+int((k+0.5)*beat*SR),0.20)
    # 16th pluck arpeggio
    pat=[1,2,3,4,3,2,4,3,1,2,3,4,2,3,4,3]
    for k in range(16):
        if k%4==3 and b%2==0: continue
        p=tone(mid(ch[pat[k]]+12),0.25,0.002,0.07,'saw')
        put(musR,p,i+int(k*s16*SR),0.05*(1.0 if k%2==0 else 0.7))
    # drums: four-on-the-floor, claps 2&4, closed hats 16ths, open hat offbeats
    for k in range(4):
        j=i+int(k*beat*SR)
        put(mus,KICK,j,0.42)
        if k%2==1: put(mus,CLAP,j,0.10)
        put(musR,OHAT,j+int(beat/2*SR),0.035)
        for h in range(4):
            put(musR,HAT,j+int(h*s16*SR),0.03 if h%2 else 0.018)
    # snare roll + riser into every 4th bar
    if b%4==3:
        for k in range(8): put(mus,CLAP,i+int((2*beat+k*s16)*SR),0.03+0.01*k)
mus=lp(mus,6000); 
# simple reverb on music
irn=int(1.8*SR); ir=rng.standard_normal(irn)*np.exp(-np.arange(irn)/SR*3.2); ir=lp(ir,4000); ir/=np.abs(ir).sum()**.5*6
def verb(x): 
    n=len(x)+irn; F=np.fft.rfft(x,n)*np.fft.rfft(ir,n); return np.fft.irfft(F,n)[:len(x)]
ml=mus+musR*0.6; mr=mus+musR
ml+=verb(ml)*0.35; mr+=verb(mr)*0.35
fade=np.ones(N); fi=int(1.5*SR); fade[:fi]=np.linspace(0,1,fi); fo=int(3.0*SR); fade[-fo:]=np.linspace(1,0,fo)
MUSL=ml*fade; MUSR=mr*fade

# ---------------- SFX ----------------
def whoosh(t,g=0.18,d=0.42):
    n=int(d/SPEED*SR); x=rng.standard_normal(n); tt=np.linspace(0,1,n)
    # sweep via filtering chunks
    out=np.zeros(n); seg=n//12
    for k in range(12):
        s=x[k*seg:(k+1)*seg]; out[k*seg:(k+1)*seg]=lp(s,600+5000*np.sin(np.pi*(k+.5)/12))
    out*=np.sin(np.pi*tt)**2; add(out,at(t)-int(n*0.4),g)
def shimmer(t,g=0.11,root=76):   # highlight box
    for k,m in enumerate([root,root+7,root+12,root+16]):
        add(tone(mid(m),0.5,0.002,0.16,'saw'),at(t)+int(k*0.03/SPEED*SR),g*(1-k*0.12),pan=(-.3+.2*k))
def pop(t,g=0.12,f=880):
    n=int(0.12*SR); tt=np.arange(n)/SR; fr=f*(1+1.5*np.exp(-tt*60))
    add(np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-tt*35),at(t),g)
def click(t,g=0.06):
    n=int(0.03*SR); add(hp(rng.standard_normal(n),2500)*np.exp(-np.arange(n)/SR*180),at(t),g,pan=rng.uniform(-.3,.3))
def typing(a,b,chars):
    for k in range(chars): click(a+(b-a)*k/max(1,chars-1))
def ding(t,m=84,g=0.13):
    add(tone(mid(m),0.7,0.002,0.22)+0.4*tone(mid(m+12),0.7,0.002,0.12),at(t),g)
def success(t):
    for k,m in enumerate([72,76,79,84]): add(tone(mid(m),0.8,0.003,0.3,'saw'),at(t)+int(k*0.05/SPEED*SR),0.09)
def impact(t,g=0.5):
    n=int(1.2*SR); tt=np.arange(n)/SR; f=40+120*np.exp(-tt*18)
    b=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*3.5); nz=lp(rng.standard_normal(n),2500)*np.exp(-tt*10)*0.3
    add(b+nz,at(t),g)
def riser(a,b,g=0.06):
    n=int((b-a)/SPEED*SR); tt=np.arange(n)/n; f=300+900*tt**2
    add(np.sin(2*np.pi*np.cumsum(f)/SR)*tt**1.5,at(a),g)
def coins(t):
    for k in range(7): add(tone(mid(96+[0,4,7,12,7,12,16][k]),0.4,0.001,0.12),at(t)+int((0.35+k*0.05)/SPEED*SR),0.06,pan=(-1)**k*.4)

html=open('index.html').read()
outs=sorted({float(v) for v in re.findall(r'data-out="([\d.]+)"',html) if float(v)<99})
for t in outs: whoosh(t)
for t in (34.6+18.3-14.8, 34.6+21.6-14.8): whoosh(t,0.12)        # step swaps
for t in sorted({float(v) for v in re.findall(r'data-hl="([\d.]+)"',html)}): shimmer(t)
for t in [2.6,3.4,4.2,5.0,5.8]: whoosh(t,0.07,0.35); pop(t+0.05,0.10,660+110*[2.6,3.4,4.2,5.0,5.8].index(t))
pops=[float(v) for v in re.findall(r'data-fx="pop" data-t="([\d.]+)"',html)]
for t in pops: pop(t,0.07 if 19<t<21 else 0.10)
U=19.8
typing(U+15.9,U+16.6,13); typing(U+16.7,U+17.3,14); typing(U+17.35,U+17.8,12); pop(U+17.85,0.12,520)
riser(U+18.6,U+20.6,0.03)
ding(U+19.6,84); ding(U+20.2,88)
success(U+21.8); typing(U+22.6,U+23.3,7)
for i in range(3): ding(U+26.9+i*0.45,79+i*4)
riser(29.8,31.5,0.05); impact(31.6,0.45); coins(31.6)
impact(49.95,0.35); 
# CTA pulse heartbeat
for k in range(6): pop(U+32.6+k*1.57,0.05,440)

MG=0.14/max(np.abs(MUSL).max(),1e-9); _a=np.abs(np.stack([L,R])); SG=0.75/max(np.percentile(_a[_a>1e-3],99.5),1e-9)
L=np.tanh(L*SG)/SG; R=np.tanh(R*SG)/SG  # soft-limit big hits
L=MUSL*MG+L*SG; R=MUSR*MG+R*SG
mix=np.stack([L,R],1); peak=np.abs(mix).max(); mix=mix/peak*0.89
mix=np.tanh(mix*1.2)/np.tanh(1.2)
with wave.open(OUT,'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype('<i2').tobytes())
print('wrote',OUT,round(DUR,1),'s')
