import numpy as np,scipy.io.wavfile as w,scipy.signal as ss
sr,x=w.read('audio.wav');m=x.mean(1)/32768
hop=240;f,t,Z=ss.stft(m,sr,nperseg=2048,noverlap=2048-hop,boundary=None)
for nm,(a,b) in dict(low=(30,160),mid=(200,2000),hi=(5000,14000)).items():
    M=np.log1p(200*abs(Z[(f>=a)&(f<b)])); fl=np.r_[0,np.maximum(0,np.diff(M,axis=1)).sum(0)]; fl=np.maximum(0,fl-ss.medfilt(fl,81)); fps=sr/hop
    best=[]
    for bpm in np.arange(70,190,.1):
        P=60/bpm*fps; z=(fl*np.exp(-2j*np.pi*np.arange(len(fl))/P)).sum()/fl.sum(); z2=(fl*np.exp(-4j*np.pi*np.arange(len(fl))/P)).sum()/fl.sum(); best.append((abs(z)+.5*abs(z2),bpm,(-np.angle(z)/(2*np.pi))%1*P/fps*24))
    best.sort(reverse=True); out=[]
    for v,bp,ph in best:
        if all(abs(bp-o[1])>1.5 for o in out): out.append((v,bp,ph))
        if len(out)>6:break
    print(nm,[(round(v,3),round(bp,1),'phase f',round(ph,1)) for v,bp,ph in out])
    pk,_=ss.find_peaks(fl,height=np.percentile(fl,97),distance=20); print('  ',[round(t[p]*24,1) for p in pk])
