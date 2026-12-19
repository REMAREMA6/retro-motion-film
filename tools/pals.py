import cv2,numpy as np,json,subprocess,sys
from scipy.optimize import minimize
from multiprocessing import Pool
P=r"src/tracks.js"
src=open(P,encoding='utf8').read()
n="const fs=require('fs');const T=new Function(fs.readFileSync(process.argv[1],'utf8')+';return T')();process.stdout.write(JSON.stringify(T.ball))"
BALL=json.loads(subprocess.run(['node','-e',n,P],capture_output=True,text=True).stdout)
def ell(x,y,r,k=40): a=np.linspace(0,2*np.pi,k,endpoint=False); return np.c_[x+r*np.cos(a),y+r*np.sin(a)]
def bez(p0,ps):
    o=[];
    for a,b,c in ps:
        t=np.linspace(0,1,12,endpoint=False)[:,None]; p=[np.array(v,float) for v in(p0,a,b,c)]
        o.append((1-t)**3*p[0]+3*(1-t)**2*t*p[1]+3*(1-t)*t*t*p[2]+t**3*p[3]); p0=c
    return np.vstack(o)
SH={'cloud':[ell(*c) for c in [(-.42,-.38,.55),(.16,-.46,.5),(.55,.06,.47),(.12,.36,.5),(-.45,.4,.52),(0,0,.6)]],
 'flower':[ell(np.sin(i/6*2*np.pi)*.6,-np.cos(i/6*2*np.pi)*.6,.41) for i in range(6)]+[ell(0,0,.62)],
 'drop':[bez((.15,-1.06),[((.32,-.84),(.6,-.5),(.72,-.32)),((1.02,.1),(1,1.0),(0,1.0)),((-1,1.0),(-1.02,.1),(-.72,-.32)),((-.6,-.5),(-.32,-.84),(-.15,-1.06)),((-.08,-1.15),(.08,-1.15),(.15,-1.06))])],
 'heart':[bez((-.2,.86),[((-.62,.52),(-.98,.2),(-1.0,-.22)),((-1.02,-.78),(-.4,-1.02),(0,-.66)),((.4,-1.02),(1.02,-.78),(1.0,-.22)),((.98,.2),(.62,.52),(.2,.86)),((.08,.96),(-.08,.96),(-.2,.86))])]}
PR={'cloud':[[634,920,444,18],[640,886,410,22],[650,884,416,22],[656,836,440,27],[658,784,464,28],[660,712,496,34],[662,612,528,40],[664,504,552,46],[666,296,636,70],[690,232,661,75],[704,232,660,78],[706,240,688,85],[708,228,712,95],[710,240,720,105],[712,256,740,115],[720,255,758,118],[740,255,758,118],[750,-100,850,90],[752,32,856,75],[754,116,848,70],[756,172,848,70],[758,196,856,68],[764,196,848,68],[766,200,828,68],[768,196,308,68],[770,192,68,68],[772,196,148,68],[774,192,180,68],[776,188,172,68],[778,184,212,68],[780,184,304,68],[782,190,296,68],[786,190,300,68],[790,210,290,68],[792,228,272,68],[794,228,272,68],[796,204,284,68],[798,200,296,68],[804,200,300,68],[806,220,320,66],[808,260,348,62],[810,328,400,58],[812,404,496,53],[814,480,620,48],[816,540,756,43],[818,584,856,38],[820,608,904,34],[822,610,913,34],[870,610,913,34]],
'flower':[[634,1052,428,18],[640,1072,428,22],[650,1076,424,24],[656,1056,440,27],[658,1028,460,28],[660,1000,488,34],[662,964,524,40],[664,940,544,52],[666,792,652,72],[690,801,665,77],[700,801,665,77],[702,844,652,80],[704,888,676,86],[706,952,680,92],[708,1036,700,100],[710,1124,712,110],[712,1196,720,120],[714,1252,720,126],[718,1312,718,130],[720,1316,717,131],[740,1316,717,131],[750,700,830,80],[752,828,828,78],[754,881,825,74],[758,915,824,70],[762,915,825,70],[764,916,344,70],[766,916,72,70],[768,915,134,70],[772,900,170,70],[776,860,300,70],[780,846,296,70],[786,949,271,70],[792,988,290,70],[796,930,285,70],[806,920,300,70],[808,933,312,68],[810,960,345,64],[812,1011,400,59],[814,1065,505,53],[816,1123,627,46],[818,1165,755,40],[820,1198,861,37],[822,1213,900,37],[824,1215,916,37],[870,1215,916,37]]}
REST={'cloud':-3,'flower':0,'drop':4,'heart':-18}
def prior(k,f):
    a=np.array(PR[k],float);return [np.interp(f,a[:,0],a[:,i]) for i in(1,2,3)]
def near(I,c,t): return (np.abs(I-np.array(c)).max(2)<=t)
def mask(I,k):
    R,G,B=I[...,0],I[...,1],I[...,2]
    if k=='cloud': return (R>8)&(R<34)&(G>40)&(G<142)&(B>195)&(B<252)&(R+6<G)&~near(I,(23,133,244),3)&~near(I,(21,23,200),8)
    if k=='drop': return (R>185)&(R<252)&(G>70)&(G<142)&(B>14)&(B<60)
    if k=='flower': return (R>3)&(R<22)&(G>108)&(G<214)&(B>90)&(B<172)&~near(I,(13,145,124),2)&~near(I,(14,206,165),3)
    return (R>140)&(G<32)&(B>22)&(B<85)
def ras(k,p,x0,y0,z,w,h):
    cx,cy,sx,sy,r=p;c,s=np.cos(np.radians(r)),np.sin(np.radians(r));m=np.zeros((h,w),np.uint8)
    for q in SH[k]:
        u=q*[sx,sy];v=np.c_[u[:,0]*c-u[:,1]*s+cx-x0,u[:,0]*s+u[:,1]*c+cy-y0]*z
        cv2.fillPoly(m,[np.round(v*16).astype(np.int32)],1,shift=4)
    return m
def run(k):
    out={};prev=None;last=np.array({'cloud':(920,444,18,18,0),'flower':(1052,428,18,18,0),'drop':(968,440,18,18,0),'heart':(1100,430,18,18,0)}[k],float)
    for f in range(634,872,2):
        I=cv2.imread(f'all/f{f:04d}.png')[:,:,::-1].astype(int);m=mask(I,k).astype(np.uint8)
        if k in('cloud','flower'):
            J=I.astype(np.uint8);q0=prior(k,f);e=np.ones((5,5) if q0[2]>45 else (3,3),np.uint8);yy,xx=np.mgrid[0:1080,0:1920];m=m&(np.hypot(xx-q0[0],yy-q0[1])<1.35*q0[2]+26);rg=(cv2.dilate(J,e).astype(int)-cv2.erode(J,e)).max(2)
            m=(m>0)&(rg<(30 if q0[2]>45 else 44));m=m.astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_OPEN,e);m=cv2.dilate(m,e);m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((9,9) if q0[2]>45 else (5,5),np.uint8))
        else:
            m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((7,7),np.uint8))
        n,L,st,ce=cv2.connectedComponentsWithStats(m)
        if n<2: prev=None;continue
        pv=prev if prev is not None else last;sc=[st[i,4]/(1+(np.hypot(*(ce[i]-pv[:2]))/(40+pv[2]))**2) for i in range(1,n)]
        i=1+int(np.argmax(sc))
        if f in(822,824,826) and prev is not None: prev=np.array([*prev[:4],REST[k]])
        if st[i,4]<60: prev=None;continue
        x,y,w,h=st[i,:4];M=(L==i).astype(np.uint8)
        # join parts split by the eyes
        pad=int(max(w,h)*.35)+6;x0,y0,x1,y1=max(0,x-pad),max(0,y-pad),min(1920,x+w+pad),min(1080,y+h+pad)
        sub=m[y0:y1,x0:x1].copy();n2,L2,s2,_=cv2.connectedComponentsWithStats(sub)
        for j in range(1,n2):
            if s2[j,4]<.03*st[i,4]: sub[L2==j]=0
        if k=='cloud' : sub=M[y0:y1,x0:x1]
        ig=np.zeros_like(sub)
        if str(f) in BALL: b=BALL[str(f)];cv2.ellipse(ig,(int(b[0]-x0),int(b[1]-y0)),(int(b[2]+4),int(b[3]+4)),b[4],0,360,1,-1)
        W=I[y0:y1,x0:x1].min(2)>236
        hull=np.zeros_like(sub);pts=cv2.findNonZero(sub);cv2.fillConvexPoly(hull,cv2.convexHull(pts),1)
        wh=(W&(hull>0)&(ig==0)).astype(np.uint8);wh=cv2.morphologyEx(wh,cv2.MORPH_OPEN,np.ones((3,3),np.uint8)) if w>60 else wh
        if f<822 : full=((sub>0)|((wh>0))).astype(np.uint8)
        else: full=sub|wh
        full=cv2.morphologyEx(full,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8))
        z=min(1,70/max(w,h));s=lambda a:cv2.resize(a.astype(np.float32),None,fx=z,fy=z,interpolation=cv2.INTER_AREA)>.5
        A,G=s(full),s(ig);H_,W_=A.shape;ok=~G
        def cost(p):
            if min(p[2],p[3])<3: return 2
            q=ras(k,p,x0,y0,z,W_,H_)>0;return 1-((q&A&ok).sum()+1)/(((q|A)&ok).sum()+1)
        c0=(x+w/2,y+h/2);r0=max(w,h)/2;best=None
        rots=[0] if prev is None else [prev[4]]
        rots=rots+([a for a in range(-150,181,30)] if k in('drop','heart','cloud') and (f>=740 or prev is None) else [rots[0]+15,rots[0]-15,rots[0]+30])
        for a in rots:
            r=minimize(cost,[*c0,r0,r0,a],method='Nelder-Mead',options=dict(initial_simplex=np.array([[*c0,r0,r0,a]]+[[*c0,r0,r0,a]]*5)+np.vstack([np.zeros(5),np.diag([r0*.15,r0*.15,r0*.2,-r0*.2,14])]),maxiter=260,xatol=.05,fatol=1e-4))
            d=r.fun+(.0006*abs(a-rots[0]) if prev is not None else .0004*abs(a))
            if best is None or d<best[0]: best=(d,r.x,r.fun)
        p=best[1]
        # eyes
        ey=[];q=ras(k,[p[0],p[1],p[2],p[3],p[4]],x0,y0,1,x1-x0,y1-y0);wh2=((I[y0:y1,x0:x1].min(2)>200)&(q>0)&(ig==0)).astype(np.uint8)
        n3,L3,s3,c3=cv2.connectedComponentsWithStats(wh2);ar=p[2]*p[3]*3.1
        for j in np.argsort(-s3[1:,4])[:2]+1 if n3>1 else []:
            if s3[j,4]<max(6,.012*ar) or s3[j,4]>.12*ar: continue
            yy,xx=np.nonzero(L3==j);C=np.cov(np.c_[xx,yy].T)+np.eye(2)/12;e,v=np.linalg.eigh(C);t=np.degrees(np.arctan2(v[1,1],v[0,1]))
            if t>90:t-=180
            if t<=-90:t+=180
            Lh=4*np.sqrt(e[1])*.93;ey.append([round(float(xx.mean()+x0+.5),1),round(float(yy.mean()+y0+.5),1),round(float(Lh),1),round(float(len(xx)/Lh*1.07),1),round(float(t),1)])
        ey.sort()
        out[f]=[[round(float(v),1) for v in p]+[round(1-float(best[2]),3)],ey];prev=p;last=p
    return k,out
if __name__=='__main__':
    with Pool(4) as p: R=dict(p.map(run,list(SH)))
    json.dump(R,open('pals.json','w'))
    for k in R: 
        q=[v[0][5] for v in R[k].values()];print(k,len(q),'IoU med',np.median(q),'min',min(q),[f for f,v in R[k].items() if v[0][5]<.88])
