import cv2,numpy as np,json,math
E=json.load(open('eyes.json'));R=json.load(open('ballfit.json'))
def go(f,seed,rmax,thr=lambda im:((im[:,:,2]>9)&(im[:,:,0]-im[:,:,2]<11)&(im.max(2)<70)),bias=0):
    im=cv2.imread(f'all/f{f:04d}.png').astype(int); b=thr(im).astype(np.uint8)
    e=E[str(f)]; wh=(im.min(2)>110).astype(np.uint8); n,l,st,c=cv2.connectedComponentsWithStats(wh)
    for i in range(1,n):
        if math.hypot(c[i][0]-seed[0],c[i][1]-seed[1])<rmax*.9 and st[i][4]<6000: b[cv2.dilate((l==i).astype(np.uint8),np.ones((9,9)))>0]=1
    b=cv2.morphologyEx(cv2.morphologyEx(b,cv2.MORPH_OPEN,np.ones((5,5),np.uint8)),cv2.MORPH_CLOSE,np.ones((9,9),np.uint8)); H,W=b.shape
    P=[]
    for a in np.arange(0,2*math.pi,math.pi/90):
        r=3;m=0;dx,dy=math.cos(a),math.sin(a)
        while r<rmax*1.6:
            x,y=int(seed[0]+dx*r),int(seed[1]+dy*r)
            if not(0<=x<W and 0<=y<H): r=None;break
            if not b[y,x]:
                m+=1
                if m>=4:break
            else:m=0
            r+=1
        if r and r<rmax*1.55 and r>rmax*.4:P.append((seed[0]+dx*(r-3),seed[1]+dy*(r-3)))
    P=np.float32(P)
    if len(P)<15:return None
    rng=np.random.default_rng(0);best=None
    for _ in range(800):
        try:(cx,cy),(d1,d2),an=cv2.fitEllipseDirect(P[rng.choice(len(P),6,False)])
        except Exception:continue
        if not(rmax*.6<d1/2<rmax*1.5 and rmax*.6<d2/2<rmax*1.5) or max(d1,d2)/min(d1,d2)>2:continue
        t=math.radians(an);q=P-np.array([cx,cy]);u=q[:,0]*math.cos(t)+q[:,1]*math.sin(t);v=-q[:,0]*math.sin(t)+q[:,1]*math.cos(t)
        i=abs(np.hypot(u/(d1/2),v/(d2/2))-1)*min(d1,d2)/2<2.2
        if best is None or i.sum()>best.sum():best=i
    if best is None or best.sum()<10:return None
    (cx,cy),(d1,d2),an=cv2.fitEllipse(P[best]);return [round(float(v),1) for v in(cx,cy,d1/2,d2/2,an,best.sum()/180)]
X={}
for f in range(366,432,2):
    e=E[str(f)]
    s=((e[0][0]+e[1][0])/2,(e[0][1]+e[1][1])/2) if e else (1754,104)
    s0=(s[0]-40,s[1]) if f>380 and f<424 else s
    X[f]=go(f,s0,88 if f>376 else 120)
for f in range(276,310,2):
    sd={276:(880,460),278:(960,400),280:(1120,356),282:(1268,351),284:(1216,360),286:(890,406),288:(565,484),290:(370,640),292:(280,590),294:(220,545),300:(184,572),302:(192,572),304:(168,568),306:(116,565),308:(20,568)}.get(f)
    if sd:X[f]=go(f,sd,112,lambda im:((im.max(2)<75)&(im.max(2)-im.min(2)<22)&(im.max(2)>12)))
for f in (526,820,822,824,826,324,326,328): X[f]=go(f,{526:(1240,515),820:(576,428),822:(552,452),824:(552,460),826:(552,448),324:(250,300),326:(560,200),328:(800,220)}[f],{324:165,326:150,328:135,526:90}.get(f,84),lambda im:((im.max(2)<75)&(im.max(2)-im.min(2)<26)&(im.max(2)>9)))
for f,v in sorted(X.items()): print(f,v)
json.dump({str(k):v for k,v in X.items()},open('ballfix.json','w'))
