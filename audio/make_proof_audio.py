"""Sound for the proof scene: 7 s, same instruments as make_audio.py, cues on the drawings where things happen. run: python audio/make_proof_audio.py"""
import os,subprocess
H=os.path.dirname(os.path.abspath(__file__));src=open(os.path.join(H,'make_audio.py'),encoding='utf8').read().split("mus=np.zeros")[0].replace('__file__','_F')
_F=os.path.join(H,'make_audio.py');exec(src)
N=int(168/FPS*SR);mus=np.zeros((N,2));fx=np.zeros((N,2));CH=[(57,[69,72,76]),(53,[69,72,77]),(48,[67,72,76]),(55,[67,71,74])]
for b in range(14): # a beat every 12 frames, bass and drums come in with the hero
    f=b*12+4;root,tri=CH[(b//4)%4]
    if f>=16: put(mus,f,kick(),.8)
    if b%2 and f>80: put(mus,f,clap(),.3)
    for h in (0,6): put(mus,f+h,hat(),.2,.2)
    for h,k in ((0,0),(3,12),(6,0),(9,7)): put(mus,f+h,bass(root-12+k),.4 if f>=16 else .18)
    for h,k in enumerate((0,1,2,1)): put(mus,f+h*3,pluck(tri[k]+12),.2,(-.4,.4)[h%2])
E=[(10,coin(),.9),(12,pop(420),.6),(16,pop(450),.6),(20,thud(),.6),(22,pop(560),.6),(66,pop(500),.5),(68,whoosh(.8,200,6000),.9),(92,thud(),.9),(98,thud(),.9),(106,pop(520),.5),(110,pop(600),.6),(124,shimmer(1.0),.6)]+[(118+i*4,pop(392*2**(i/6)),.45) for i in range(6)]
for f,x,g in E: put(fx,f,x,g*.8)
m=np.tanh(mus*.5+fx*.55);m[-at(10):]*=np.linspace(1,0,at(10))[:,None]
r=os.path.join(O,'proof_raw.wav');w=wave.open(r,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(m,-1,1)*32767).astype(np.int16).tobytes());w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i',r,'-af','loudnorm=I=-16.1:TP=-3.7:LRA=4','-ar',str(SR),os.path.join(O,'proof.wav')],check=True);os.remove(r)
