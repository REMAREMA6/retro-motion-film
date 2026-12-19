import cv2,numpy as np,json,math
from concurrent.futures import ProcessPoolExecutor
E=json.load(open('eyes.json'))
seed={46:(916,344),92:(992,272),172:(888,880),250:(964,448),280:(1120,356),300:(184,572),302:(192,572),304:(168,568),306:(116,568),308:(28,568),322:(20,400),430:(1744,100),504:(1872,264),516:(8,470),622:(1280,884),624:(1208,828),626:(1132,836),628:(1056,880),630:(1000,812),632:(964,760),634:(944,744),636:(932,712),638:(928,692),640:(928,704),642:(928,740),644:(936,688),646:(948,640),648:(960,624),650:(968,632),652:(976,600),654:(980,556),656:(984,532),658:(972,520),660:(944,516),662:(892,508),664:(820,484),666:(620,292),668:(616,380),670:(616,472),672:(612,580),674:(612,656),704:(668,652),706:(712,656),708:(764,668),710:(820,648),712:(868,676),744:(960,440),750:(1000,430),820:(576,428),822:(552,452),824:(552,460),826:(552,448)}
for f in range(676,703,2): seed[f]=(612,628)
for f in range(828,872,2): seed[f]=(552,452)
none={40,42,44,174,176,178,180,182,310,312,314,316,318,320,506,508,510,512,514,746,748}
def fit(f):
    if f in none: return f,None
    im=cv2.imread(f'all/f{f:04d}.png').astype(int); H,W=im.shape[:2]
    e=E[str(f)]
    if f in seed: s=seed[f]; e=None if e and math.hypot((e[0][0]+e[1][0])/2-s[0],(e[0][1]+e[1][1])/2-s[1])>250 else e
    else: s=((e[0][0]+e[1][0])/2,(e[0][1]+e[1][1])/2)
    mx=im.max(2);mn=im.min(2);ch=mx-mn
    ball=((mx<72)&(ch<24)&(mx>7)).astype(np.uint8)
    if 380<=f<=430: ball=((mx<60)&(ch<15)&(mx>10)).astype(np.uint8)
    wh=(mn>150).astype(np.uint8)
    n,l,st,c=cv2.connectedComponentsWithStats(wh)
    if e:
        for q in e:
            i=l[min(H-1,int(q[1])),min(W-1,int(q[0]))]
            if i: ball[cv2.dilate((l==i).astype(np.uint8),np.ones((9,9)))>0]=1
    ball=cv2.morphologyEx(ball,cv2.MORPH_OPEN,np.ones((5,5),np.uint8)); ball=cv2.morphologyEx(ball,cv2.MORPH_CLOSE,np.ones((7,7),np.uint8))
    best=None
    def run(s):
        P=[]
        for a in np.arange(0,2*math.pi,math.pi/90):
            dx,dy=math.cos(a),math.sin(a); r=2; miss=0
            while r<1100:
                x,y=int(s[0]+dx*r),int(s[1]+dy*r)
                if not(0<=x<W and 0<=y<H): r=None;break
                if not ball[y,x]:
                    miss+=1
                    if miss>=4: break
                else: miss=0
                r+=1
            if r and r<1100 and r>8: P.append((s[0]+dx*(r-3),s[1]+dy*(r-3)))
        P=np.array(P,np.float32)
        if len(P)<12: return None
        rng=np.random.default_rng(1);b=None
        for _ in range(600):
            S=P[rng.choice(len(P),6,False)]
            try: (cx,cy),(d1,d2),an=cv2.fitEllipseDirect(S)
            except Exception: continue
            if min(d1,d2)<14 or max(d1,d2)/min(d1,d2)>2.6 or max(d1,d2)>2400: continue
            t=math.radians(an);q=P-np.array([cx,cy]);u=q[:,0]*math.cos(t)+q[:,1]*math.sin(t);v=-q[:,0]*math.sin(t)+q[:,1]*math.cos(t)
            rr=np.hypot(u/(d1/2),v/(d2/2)); er=abs(rr-1)*min(d1,d2)/2
            inl=er<2.0; sc=inl.sum()-0.6*(rr<.9).sum()*0
            if b is None or sc>b[0]: b=(sc,inl)
        if b is None or b[1].sum()<8: return None
        el=cv2.fitEllipse(P[b[1]]); return el,b[1].sum()/180
    r=run(s)
    if r is None: return f,None
    r2=run(r[0][0]) if (0<=r[0][0][0]<W and 0<=r[0][0][1]<H) else None
    if r2 and r2[1]>=r[1]: r=r2
    (cx,cy),(d1,d2),an=r[0]; return f,[round(float(v),1) for v in(cx,cy,d1/2,d2/2,an,r[1])]
if __name__=='__main__':
    with ProcessPoolExecutor(24) as ex: R=dict(ex.map(fit,range(0,872,2)))
    json.dump(R,open('ballfit.json','w'))
    for f in R: 
        if f>=46: print(f,R[f] and ' '.join(str(round(v,1)) for v in R[f]),end=' | ')
