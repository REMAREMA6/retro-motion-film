import cv2,numpy as np,json,math
from scipy.optimize import minimize
from concurrent.futures import ProcessPoolExecutor
def eyes(f):
    im=cv2.imread(f'all/f{f:04d}.png'); mn=im.min(2); mx=im.max(2).astype(int); g=im.max(2)
    w=(mn>200).astype(np.uint8); n,l,st,c=cv2.connectedComponentsWithStats(w)
    dark=((mx<70)&((mx-mn.astype(int))<26)).astype(np.uint8)
    cand=[]
    for i in range(1,n):
        x,y,ww,hh,a=st[i]
        if a<25 or a>60000 or ww>500 or hh>400: continue
        m=(l[max(0,y-9):y+hh+9,max(0,x-9):x+ww+9]==i).astype(np.uint8)
        cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); cc=max(cs,key=len)
        hull=cv2.contourArea(cv2.convexHull(cc)); 
        if hull<15 or a/ (hull+cv2.arcLength(cc,True)*.5)<.8: continue
        k=max(3,int(min(ww,hh)*.35)); ring=cv2.dilate(m,np.ones((2*k+1,2*k+1)))-cv2.dilate(m,np.ones((5,5)))
        d=dark[max(0,y-9):y+hh+9,max(0,x-9):x+ww+9]; r=ring>0
        if r.sum()==0: continue
        dr=d[r].mean()
        if dr<.8: continue
        (cx,cy),(rw,rh),ang=cv2.minAreaRect(cc)
        if rw<rh: L,W,t=rh,rw,ang+90
        else: L,W,t=rw,rh,ang
        cand.append((c[i][0],c[i][1],a,L,W,((t+90)%180)-90,dr))
    best=None
    for i in range(len(cand)):
        for j in range(i+1,len(cand)):
            a,b=cand[i],cand[j]; r=min(a[2],b[2])/max(a[2],b[2]); D=math.hypot(a[0]-b[0],a[1]-b[1]); L=(a[3]+b[3])/2
            if r<.45 or D>L*3.2 or D<L*.25: continue
            da=abs(((a[5]-b[5]+90)%180)-90)
            if da>25: continue
            s=(a[2]+b[2])*r*a[6]*b[6]*(1-da/60)
            if best is None or s>best[0]: best=(s,a,b)
    if not best: return f,None
    a,b=sorted(best[1:],key=lambda q:q[0]); return f,[[round(float(v),1) for v in a[:6]],[round(float(v),1) for v in b[:6]]]
if __name__=='__main__':
    with ProcessPoolExecutor(24) as e: R=dict(e.map(eyes,range(0,872,2)))
    json.dump(R,open('eyes.json','w')); 
    print('missing',[f for f in R if not R[f]])
    for f in R:
        if R[f]: a,b=R[f]; print(f,round((a[0]+b[0])/2),round((a[1]+b[1])/2),'L',a[3],'W',a[4],'t',a[5],end=' | ')
