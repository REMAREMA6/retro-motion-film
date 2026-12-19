"""Stand-in sound: music and effects made with numpy, narration from voice.ps1. Every time is a frame number at 24 fps.
run:  python audio/make_audio.py      writes out/stand_in_mix.wav and out/stems/"""
import numpy as np, subprocess, os, wave, tempfile, sys
H=os.path.dirname(os.path.abspath(__file__));O=os.path.join(H,'..','out');ST=os.path.join(O,'stems');os.makedirs(ST,exist_ok=True)
SR=48000;FPS=24;N=int(872/FPS*SR);BEAT=12;PHASE=4.5;rng=np.random.default_rng(1)   # 120 beats a minute: one beat every 12 frames
at=lambda f:int(f/FPS*SR)
def put(buf,f,x,g=1.0,pan=0.0):
    i=at(f);x=x[:max(0,N-i)];buf[i:i+len(x),0]+=x*g*np.sqrt((1-pan)/2)*1.414;buf[i:i+len(x),1]+=x*g*np.sqrt((1+pan)/2)*1.414
t=lambda s:np.arange(int(s*SR))/SR
def lp(x,fc): # one-pole low pass, fc may move
    a=1-np.exp(-2*np.pi*np.broadcast_to(fc,x.shape)/SR);y=np.zeros_like(x);z=0.
    for i in range(len(x)): z+=a[i]*(x[i]-z);y[i]=z
    return y
kick=lambda:(lambda T:np.sin(2*np.pi*(48*T+70*(1-np.exp(-T*28))/28*2))*np.exp(-T*9))(t(.35))
hat=lambda:np.diff(rng.standard_normal(int(.05*SR)+1))*np.exp(-t(.05)*90)*.5
clap=lambda:(lambda T:lp(np.diff(rng.standard_normal(len(T)+1)),5000)*np.exp(-T*22))(t(.18))
note=lambda n:440*2**((n-69)/12)
def pluck(n,s=.28): T=t(s);f=note(n);return (np.sign(np.sin(2*np.pi*f*T))*.5+np.sin(2*np.pi*f*T))*np.exp(-T*11)*.5
def bass(n,s=.22): T=t(s);f=note(n);return np.tanh(2*np.sin(2*np.pi*f*T)+.6*np.sin(4*np.pi*f*T))*np.exp(-T*5)*.6
def whoosh(s=.45,a=300,b=5000): T=t(s);x=rng.standard_normal(len(T));e=np.sin(np.pi*T/s)**2;return lp(x,a+(b-a)*np.sin(np.pi*T/s))*e*1.6
def pop(f0=500,s=.12): T=t(s);return np.sin(2*np.pi*f0*(T+T*T*6))*np.exp(-T*38)
def thud(s=.3): T=t(s);return np.sin(2*np.pi*70*T*(1-.5*T))*np.exp(-T*14)+lp(rng.standard_normal(len(T)),700)*np.exp(-T*40)*.8
def coin(): T=t(.35);return (np.sin(2*np.pi*988*T)*(T<.06)+np.sin(2*np.pi*1319*T)*(T>=.06))*np.exp(-T*8)*.5
def tick(): T=t(.03);return np.sin(2*np.pi*2400*T)*np.exp(-T*160)
def zap(s=.6): T=t(s);return np.sign(np.sin(2*np.pi*(90*T+3*np.sin(2*np.pi*17*T))))*np.sin(np.pi*T/s)*.3+whoosh(s,800,7000)*.4
def shimmer(s=.8): T=t(s);return sum(np.sin(2*np.pi*note(n)*T)*np.exp(-T*(3+i)) for i,n in enumerate((84,88,91,96)))*.16
def horn(): T=t(.3);return (np.sign(np.sin(2*np.pi*311*T))+np.sign(np.sin(2*np.pi*392*T)))*.14*np.minimum(1,(.3-T)*20)
mus=np.zeros((N,2));fx=np.zeros((N,2));vo=np.zeros((N,2))
CH=[(57,[69,72,76]),(53,[69,72,77]),(48,[67,72,76]),(55,[67,71,74])]   # A minor, F, C, G: one chord every two beats x2
b=0
while PHASE+b*BEAT<860:
    f=PHASE+b*BEAT;root,tri=CH[(b//4)%4];full=not(380<=f<432) and f<800
    if f>=46: put(mus,f,kick(),.85 if full else .5)
    if f>=104 and b%2: put(mus,f,clap(),.35 if full else .15)
    for h in (0,6): put(mus,f+h,hat(),.25 if f>=46 else .12,.2)
    for h,k in ((0,0),(3,12),(6,0),(9,7)): put(mus,f+h,bass(root-12+k),.42 if f>=46 else .2)
    for h,k in enumerate((0,1,2,1)): put(mus,f+h*3,pluck(tri[k]+12),.2,(-.4,.4)[h%2])
    b+=1
for n in (57,64,69,72,76): T=t(3.0);put(mus,806,np.sin(2*np.pi*note(n)*T)*np.exp(-T*1.1),.2)
# effects: frame, sound, level. The frame is the drawing on which the thing is seen to happen
E=[(38,pop(700),.7),(40,thud(),.6),(46,pop(420),.5),(52,pop(520),.5),(72,zap(.3),.7),(98,whoosh(.35),.6),(104,pop(300),.6),(112,thud(),.5),(122,pop(600),.4),(124,pop(650),.4),(152,whoosh(.9,200,6000),.7),(174,thud(),.6),(186,whoosh(.3),.5),(192,pop(450),.5),(196,pop(560),.5),(206,thud(),.4),(224,pop(480),.4),(236,pop(520),.4),(252,pop(600),.4),(264,whoosh(.7),.5),(280,whoosh(.5),.4),(310,whoosh(.4),.4),(316,pop(820),.8),(318,shimmer(),.7),(330,whoosh(.5),.7),(338,thud(),.35),(350,zap(.7),.6),(364,whoosh(.5),.6),(380,zap(.6),.8),(396,shimmer(.9),.35),(420,whoosh(.55,300,8000),.8),(434,whoosh(.35),.5),(436,thud(),.5),(444,pop(392),.5),(450,pop(392),.5),(456,pop(784),.7),(458,horn(),.6),(462,whoosh(.6,200,6000),.7),(470,pop(450),.6),(476,pop(520),.6),(482,thud(),.9),(506,whoosh(.4),.6),(510,coin(),.7),(528,coin(),.5),(532,coin(),.5),(536,thud(),.8),(538,coin(),.4),(546,pop(560),.5),(554,thud(),.6),(566,pop(600),.35),(572,pop(640),.35),(580,pop(680),.35),(600,shimmer(.7),.35),(626,whoosh(.45,200,7000),.8),(666,shimmer(1.2),.5),(706,whoosh(.5),.35),(738,whoosh(.5,200,5000),.6),(748,thud(),.6),(754,thud(),.5),(760,thud(),.7),(764,thud(),.6),(766,thud(),.6),(778,pop(392),.4),(782,pop(440),.4),(790,pop(523),.4),(794,pop(587),.4),(802,pop(659),.5),(808,whoosh(.6),.6),(818,pop(784),.6),(822,pop(500),.5),(826,shimmer(1.6),.8)]
for f,x,g in E: put(fx,f,x,g*.8)
for f in range(290,309,2): put(fx,f,tick(),.3)
# narration, each line fitted to the frames where the source line is spoken
V=[(31,59),(70,130),(136,205),(215,267),(289,313),(317,386),(439,491),(491,596)]
tmp=tempfile.mkdtemp();subprocess.run(['powershell','-NoProfile','-ExecutionPolicy','Bypass','-File',os.path.join(H,'voice.ps1'),'-Out',tmp],check=True)
for i,(a,b) in enumerate(V):
    p=os.path.join(tmp,f'v{i}.wav');q=os.path.join(tmp,f'w{i}.wav');trim='silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
    subprocess.run(['ffmpeg','-v','error','-y','-i',p,'-af',trim,'-ar',str(SR),'-ac','1',q],check=True);w=wave.open(q);d=w.getnframes()/SR;r=min(1.9,max(.6,d/((b-a)/FPS)))
    subprocess.run(['ffmpeg','-v','error','-y','-i',q,'-af',f'atempo={r:.4f}','-ar',str(SR),'-ac','1',p+'.wav'],check=True);w=wave.open(p+'.wav');x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768;put(vo,a,x/max(.05,np.abs(x).max()),.6)
env=np.abs(vo).max(1);k=int(.08*SR);env=np.convolve(env,np.ones(k)/k,'same');duck=1-.45*np.clip(env*6,0,1);mix=mus*.5*duck[:,None]+fx*.5+vo*.95
fade=np.ones(N);fade[-at(24):]=np.linspace(1,0,at(24));mix*=fade[:,None]
def save(p,x): w=wave.open(p,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(x,-1,1)*32767).astype(np.int16).tobytes());w.close()
for n,x in(('music',mus*.5),('effects',fx*.5),('voice',vo*.95)): save(os.path.join(ST,n+'.wav'),np.tanh(x))
save(os.path.join(O,'raw.wav'),np.tanh(mix*.9))
subprocess.run(['ffmpeg','-v','error','-y','-i',os.path.join(O,'raw.wav'),'-af','loudnorm=I=-16.1:TP=-3.7:LRA=4','-ar',str(SR),os.path.join(O,'stand_in_mix.wav')],check=True);os.remove(os.path.join(O,'raw.wav'))
