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

# ---------------- music bed: 92 BPM, Am9 - Fmaj7 - C(add9) - G6 ----------------
BPM=92*SPEED**0  # keep musical tempo; video is longer so more bars
beat=60/BPM; bar=4*beat
prog=[[57,60,64,67,71],[53,57,60,64,69],[48,55,60,64,62+12],[55,59,62,64,67]]
mus=np.zeros(N); musR=np.zeros(N)
nb=int(DUR/bar)+1
for b in range(nb):
    ch=prog[b%4]; i=int(b*bar*SR); n=int(bar*SR*1.15)
    t=np.arange(n)/SR; e=np.minimum(1,t/0.8)*np.minimum(1,np.maximum(0,(bar*1.15-t)/0.5))
    pad=sum(np.sin(2*np.pi*mid(m)*t*(1+dt))*(0.5 if k==0 else 0.33) for k,m in enumerate(ch) for dt in (-0.002,0.002))
    sl=slice(i,min(N,i+n)); mus[sl]+=(pad*e)[:sl.stop-sl.start]*0.05
    # bass
    bn=int(bar*SR); bt=np.arange(bn)/SR
    bass=np.sin(2*np.pi*mid(ch[0]-12)*bt)*env(bn,0.01,1.2)
    sl=slice(i,min(N,i+bn)); mus[sl]+=bass[:sl.stop-sl.start]*0.16
    # arpeggio plucks (8ths), from bar 1
    if b>=1:
        pat=[0,2,4,2,1,3,4,3]
        for k in range(8):
            m=ch[pat[k]]+12; j=i+int(k*beat/2*SR)
            p=tone(mid(m),0.5,0.003,0.18,'saw')
            if j<N: musR[j:j+len(p)][:N-j]+=p[:N-j]*0.045*(0.6+0.4*(k%2==0))
    # drums from bar 2: soft kick on 1&3, hat on off-beats, clap 2&4 from bar 4
    if b>=2:
        for k in range(4):
            j=i+int(k*beat*SR)
            if k%2==0:
                kn=int(0.35*SR); kt=np.arange(kn)/SR; f=50+90*np.exp(-kt*30)
                kick=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-kt*9)
                if j<N: mus[j:j+kn][:N-j]+=kick[:N-j]*0.32
            elif b>=4:
                cn=int(0.2*SR); clap=hp(rng.standard_normal(cn),1200)*np.exp(-np.arange(cn)/SR*22)
                if j<N: mus[j:j+cn][:N-j]+=clap[:N-j]*0.05
            hj=j+int(beat/2*SR); hn=int(0.06*SR); hat=hp(rng.standard_normal(hn),7000)*np.exp(-np.arange(hn)/SR*70)
            if hj<N: musR[hj:hj+hn][:N-hj]+=hat[:N-hj]*0.05
mus=lp(mus,6000); 
# simple reverb on music
irn=int(1.8*SR); ir=rng.standard_normal(irn)*np.exp(-np.arange(irn)/SR*3.2); ir=lp(ir,4000); ir/=np.abs(ir).sum()**.5*6
def verb(x): 
    n=len(x)+irn; F=np.fft.rfft(x,n)*np.fft.rfft(ir,n); return np.fft.irfft(F,n)[:len(x)]
ml=mus+musR*0.6; mr=mus+musR
ml+=verb(ml)*0.35; mr+=verb(mr)*0.35
fade=np.ones(N); fi=int(1.5*SR); fade[:fi]=np.linspace(0,1,fi); fo=int(3.0*SR); fade[-fo:]=np.linspace(1,0,fo)
L+=ml*fade; R+=mr*fade

# ---------------- SFX ----------------
def whoosh(t,g=0.18,d=0.55):
    n=int(d/SPEED*SR); x=rng.standard_normal(n); tt=np.linspace(0,1,n)
    # sweep via filtering chunks
    out=np.zeros(n); seg=n//12
    for k in range(12):
        s=x[k*seg:(k+1)*seg]; out[k*seg:(k+1)*seg]=lp(s,600+5000*np.sin(np.pi*(k+.5)/12))
    out*=np.sin(np.pi*tt)**2; add(out,at(t)-int(n*0.4),g)
def shimmer(t,g=0.11,root=76):   # highlight box
    for k,m in enumerate([root,root+7,root+12,root+16]):
        add(tone(mid(m),0.9,0.004,0.35),at(t)+int(k*0.045/SPEED*SR),g*(1-k*0.12),pan=(-.3+.2*k))
def pop(t,g=0.12,f=880):
    n=int(0.12*SR); tt=np.arange(n)/SR; fr=f*(1+1.5*np.exp(-tt*60))
    add(np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-tt*35),at(t),g)
def click(t,g=0.06):
    n=int(0.03*SR); add(hp(rng.standard_normal(n),2500)*np.exp(-np.arange(n)/SR*180),at(t),g,pan=rng.uniform(-.3,.3))
def typing(a,b,chars):
    for k in range(chars): click(a+(b-a)*k/max(1,chars-1))
def ding(t,m=84,g=0.13):
    add(tone(mid(m),1.2,0.002,0.45)+0.4*tone(mid(m+12),1.2,0.002,0.25),at(t),g)
def success(t):
    for k,m in enumerate([72,76,79,84]): add(tone(mid(m),1.4,0.004,0.6,'saw'),at(t)+int(k*0.07/SPEED*SR),0.07)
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
typing(U+15.9,U+16.6,11); typing(U+16.7,U+17.3,14); typing(U+17.35,U+17.8,12); pop(U+17.85,0.12,520)
riser(U+18.6,U+20.6,0.03)
ding(U+19.6,84); ding(U+20.2,88)
success(U+21.8); typing(U+22.6,U+23.3,7)
for i in range(3): ding(U+26.9+i*0.45,79+i*4)
riser(29.8,31.5,0.05); impact(31.6,0.45); coins(31.6)
impact(49.95,0.35); 
# CTA pulse heartbeat
for k in range(6): pop(U+32.6+k*1.57,0.05,440)

mix=np.stack([L,R],1); peak=np.abs(mix).max(); mix=mix/peak*0.89
mix=np.tanh(mix*1.2)/np.tanh(1.2)
with wave.open(OUT,'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype('<i2').tobytes())
print('wrote',OUT,round(DUR,1),'s')
