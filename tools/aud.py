import numpy as np,scipy.io.wavfile as w,scipy.signal as ss
sr,x=w.read('audio.wav');x=x.astype(float)/32768;m=x.mean(1);print(sr,x.shape,'peak',abs(x).max())
hop=480;N=2048
f,t,Z=ss.stft(m,sr,nperseg=N,noverlap=N-hop,boundary=None);M=np.log1p(100*abs(Z))
fl=np.maximum(0,np.diff(M,axis=1)).sum(0);fl=np.r_[0,fl];t0=t
fps=sr/hop
ac=fl-ss.medfilt(fl,101);ac=ac-ac.mean()
A=np.correlate(ac,ac,'full')[len(ac)-1:]
r=[(60*fps/l,A[l]/A[0]) for l in np.arange(25,130)]
print('tempo cand',[(round(a,1),round(b,3)) for a,b in sorted(r,key=lambda q:-q[1])[:12]])
# comb search fine
best=[]
for bpm in np.arange(60,200,.05):
    P=60/bpm*fps
    v=abs((np.maximum(ac,0)*np.exp(-2j*np.pi*np.arange(len(ac))/P)).sum());best.append((v,bpm))
best.sort(reverse=True);print('comb',[(round(b,2),round(v)) for v,b in best[:25]])
pk,_=ss.find_peaks(fl,height=np.percentile(fl,92),distance=5)
print('onsets frames',[(round(t0[p]*24,1),int(fl[p])) for p in pk])
# band energy per half second
for i in range(0,37):
    s=m[int(i*sr):int((i+1)*sr)]
    if len(s)<100:break
    F=abs(np.fft.rfft(s))**2;q=np.fft.rfftfreq(len(s),1/sr)
    b=[10*np.log10(F[(q>=a)&(q<c)].sum()/len(s)**2+1e-12) for a,c in((20,120),(120,500),(500,2000),(2000,6000),(6000,16000))]
    print(i,i*24,'rms %.1f'%(10*np.log10((s**2).mean()+1e-12)),[round(v) for v in b])
