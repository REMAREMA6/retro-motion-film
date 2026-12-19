import cv2,numpy as np,json
rng=np.random.default_rng(1)
def circ(p):
    A=np.c_[2*p,np.ones(len(p))];b=(p**2).sum(1);x=np.linalg.lstsq(A,b,rcond=None)[0];return x[0],x[1],np.sqrt(max(x[2]+x[0]**2+x[1]**2,1))
def ransac(P,rmin,rmax,tol=5,cxr=(900,1020)):
    best=(0,None)
    for _ in range(4000):
        q=P[rng.choice(len(P),3,False)]
        try:c=circ(q)
        except Exception:continue
        if not(rmin<c[2]<rmax and cxr[0]<c[0]<cxr[1]):continue
        d=abs(np.hypot(P[:,0]-c[0],P[:,1]-c[1])-c[2])<tol;n=d.sum()
        if n>best[0]:best=(n,circ(P[d]))
    return best
out={}
for f in range(374,430,2):
    im=cv2.imread(f'all/f{f:04d}.png');im=cv2.blur(im,(9,9));b,g,r=[im[:,:,i].astype(float) for i in range(3)]
    # topmost pixel of the wheel in each column (below ball): green edge
    m=((g>110)&(g>b*1.15)&(r<g*.55));m[:560 if f>386 else 330]=0 if f<=386 else 0
    if f>386:m[:700]=0
    P=[]
    for x in range(0,1920,6):
        y=np.flatnonzero(m[:,x]);
        if len(y):P.append((x,y[0]))
    P=np.array(P,float)
    if len(P)<12:print(f,'few',len(P));continue
    n,c=ransac(P,300,1500);
    i=((b>120)&(b>r*2.2)&(g>b*.5)&(g<b*.95))
    Q=[]
    for x in range(400,1500,6):
        y=np.flatnonzero(i[820:,x])
        if len(y):Q.append((x,y[-1]+820))
    k=(0,None)
    if len(Q)>12 and f<388:k=ransac(np.array(Q,float),200,900)
    print(f,n,len(P),np.round(c,1) if c else None,'inner',k[0],np.round(k[1],1) if k[1] else None);out[f]=c
