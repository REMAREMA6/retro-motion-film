import cv2,numpy as np,sys
from collections import Counter
for f in [22,72,144,240,302,326,340,362,394,452,492,524,586,648,690,730,786,840]:
    im=cv2.imread(f'all/f{f:04d}.png')[:,:,::-1]
    # flat-ness: keep pixels whose 3x3 range is small
    g=im.astype(int); r=cv2.dilate(im,np.ones((3,3)))-cv2.erode(im,np.ones((3,3))); m=r.max(2)<10
    p=im[m]; q=(p//10); c=Counter(map(tuple,q[::3])); out=[];used=[]
    for k,n in c.most_common(400):
        if any(sum(abs(a-b) for a,b in zip(k,u))<=3 for u in used): continue
        used.append(k); mm=p[(q==k).all(1)].mean(0); out.append('#%02x%02x%02x %.1f%%'%(*[int(round(v)) for v in mm],100*n*3/ (1920*1080)));
        if len(out)>=16: break
    print(f,f'flat {100*m.mean():.0f}%',' '.join(out))
# pixel grid size: autocorr of horizontal gradient positions mod n
for f in [302,326,340,394,452,492,524,586,648,690,786,840]:
    g=cv2.cvtColor(cv2.imread(f'all/f{f:04d}.png'),cv2.COLOR_BGR2GRAY).astype(float)
    dx=np.abs(np.diff(g,axis=1)).sum(0); dy=np.abs(np.diff(g,axis=0)).sum(1); res=[]
    for n in (2,3,4,5,6,8,10,12):
        a=[dx[i::n].mean() for i in range(n)];b=[dy[i::n].mean() for i in range(n)]
        res.append(f'{n}:{max(a)/np.mean(a):.2f}@{int(np.argmax(a))}/{max(b)/np.mean(b):.2f}@{int(np.argmax(b))}')
    print(f,' '.join(res))
