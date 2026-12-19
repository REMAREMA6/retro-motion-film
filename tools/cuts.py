import cv2,numpy as np
p=None;ph=None;out=[]
for f in range(872):
    im=cv2.imread(f'all/f{f:04d}.png'); s=cv2.resize(im,(192,108),interpolation=cv2.INTER_AREA)
    h=cv2.calcHist([cv2.cvtColor(s,cv2.COLOR_BGR2HSV)],[0,2],None,[16,8],[0,180,0,256]);h/=h.sum()
    if p is not None:
        out.append((f,float(np.abs(im.astype(int)-pf).mean()),float(np.abs(s.astype(int)-p).mean()),float(np.abs(h-ph).sum())))
    p=s.astype(int);ph=h;pf=im.astype(int)
np.save('diff.npy',np.array(out))
o=np.array(out)
print('lowest full diffs',[(int(a),round(b,2)) for a,b,c,d in sorted(out,key=lambda r:r[1])[:25]])
for f,a,b,c in out:
    pass
idx=[r for r in out if r[2]>18 or r[3]>0.5]
for r in idx: print(int(r[0]),*[round(v,2) for v in r[1:]])
print('per-frame small diff'); print(' '.join(f'{int(r[0])}:{r[2]:.0f}' for r in out))
