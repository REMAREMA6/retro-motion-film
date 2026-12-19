# same-layer check: find each layer's patch from the source in the rebuild, at five drawings across its move
import cv2,numpy as np,json,sys
from multiprocessing import Pool
trk=json.load(open('trk.json'));T=json.load(open('T.json'))
SC=[('S1',0,45),('S2',46,103),('S3',104,173),('S4',174,279),('S5',280,319),('S6',320,333),('S7',334,371),('S8',372,431),('S9',432,509),('S10',510,535),('S11',536,633),('S12',634,665),('S13',666,749),('S14',750,871)]
def edge(p):
    im=cv2.imread(p);im=cv2.GaussianBlur(im,(0,0),3);L=im.astype(np.float32);gx=cv2.Sobel(L,cv2.CV_32F,1,0);gy=cv2.Sobel(L,cv2.CV_32F,0,1);return np.sqrt((gx**2+gy**2).sum(2))
def pick(fr,n=5):
    fr=sorted(fr);return [fr[int(round(i))] for i in np.linspace(0,len(fr)-1,min(n,len(fr)))]
jobs={}
def add(sc,name,f,box):
    x0,y0,x1,y1=[int(v) for v in box];x0,y0=max(0,x0),max(0,y0);x1,y1=min(1920,x1),min(1080,y1)
    if x1-x0>40 and y1-y0>40: jobs.setdefault(f,[]).append((sc,name,(x0,y0,x1,y1)))
for k,v in trk.items():
    if '_bg' in k or 'sky' in k: continue
    x,y,w,h=v['box'];c=np.array([[x,y,1],[x+w,y,1],[x+w,y+h,1],[x,y+h,1]],float).T
    ok=[int(f) for f,(m,n) in v['m'].items() if n>=25 and int(f)%2==0]
    if not ok: continue
    for f in pick(ok):
        q=np.array(v['m'][str(f)][0])@c;q=q[:2]/q[2];sc=[s for s,a,b in SC if a<=f<=b][0];add(sc,k.split('_',1)[1],f,(q[0].min()-12,q[1].min()-12,q[0].max()+12,q[1].max()+12))
for s,a,b in SC:
    fr=[int(f) for f in T['ball'] if a<=int(f)<=b and T['ball'][f][2]<420]
    for f in pick(fr) if fr else []:
        x,y,rx,ry=T['ball'][str(f)][:4];add(s,'ball',f,(x-rx-16,y-ry-16,x+rx+16,y+ry+16))
for k,P in T['pals'].items():
    for s,a,b in SC[12:]:
        fr=[int(f) for f in P if a<=int(f)<=b]
        for f in pick(fr) if fr else []:
            x,y,rx,ry=P[str(f)][0][:4];add(s,k,f,(x-rx-12,y-ry-12,x+rx+12,y+ry+12))
import os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import ballcheck as bc
def box(q): t=np.radians(q[4]);return np.hypot(q[2]*np.cos(t),q[3]*np.sin(t)),np.hypot(q[2]*np.sin(t),q[3]*np.cos(t))
def ball(sc,f): # the ball has stand-in eyes, so its outline is compared instead of its picture
    st=T['ball'][str(f)];a=bc.run(f,'all',st);b=bc.run(f,D,st);p,q=a[2],b[2];(w,h),(w2,h2)=box(p),box(q);k=max(w2/w,h2/h,key=lambda z:abs(z-1))
    return sc,'ball',f,round(q[0]-p[0],1),round(q[1]-p[1],1),round(float(k),3),round(min(a[4],b[4])/.35,2),int(2*max(w,h))
def run(f):
    A=edge(f'all/f{f:04d}.png');B=edge(f'{D}/f{f:04d}.png');out=[]
    for sc,n,(x0,y0,x1,y1) in jobs[f]:
        if n=='ball' and x1-x0>84: out.append(ball(sc,f));continue
        R=40;t=A[y0:y1,x0:x1];best=(-1,)
        sx0,sy0=max(0,x0-R),max(0,y0-R);S=B[sy0:min(1080,y1+R),sx0:min(1920,x1+R)]
        for z in (.94,.96,.97,.98,.99,1,1.01,1.02,1.03,1.04,1.06):
            q=cv2.resize(t,None,fx=z,fy=z)
            if q.shape[0]>S.shape[0] or q.shape[1]>S.shape[1]: continue
            r=cv2.matchTemplate(S,q,cv2.TM_CCOEFF_NORMED);_,v,_,p=cv2.minMaxLoc(r)
            if v>best[0]+(.002 if z!=1 else 0): best=(v,z,sx0+p[0]+q.shape[1]/2-(x0+x1)/2,sy0+p[1]+q.shape[0]/2-(y0+y1)/2)
        for z in (best[1]-.0075,best[1]-.005,best[1]-.0025,best[1]+.0025,best[1]+.005,best[1]+.0075): # finer steps round the best size
            q=cv2.resize(t,None,fx=z,fy=z)
            if q.shape[0]>S.shape[0] or q.shape[1]>S.shape[1]: continue
            r=cv2.matchTemplate(S,q,cv2.TM_CCOEFF_NORMED);_,v,_,p=cv2.minMaxLoc(r)
            if v>best[0]: best=(v,round(z,4),sx0+p[0]+q.shape[1]/2-(x0+x1)/2,sy0+p[1]+q.shape[0]/2-(y0+y1)/2)
        if best[0]>-1: out.append((sc,n,f,round(best[2],1),round(best[3],1),best[1],round(float(best[0]),2),x1-x0))
    return out
D=sys.argv[1] if len(sys.argv)>1 else 'r'
if __name__=='__main__':
    with Pool(10) as p: O=[r for o in p.map(run,sorted(jobs)) for r in o]
    json.dump(O,open('verify.json','w'));g={}
    for r in O: g.setdefault((r[0],r[1]),[]).append(r)
    P=0
    for k in sorted(g,key=lambda k:(int(k[0][1:]),k[1])):
        ok=[r for r in g[k] if r[6]>=.35];bad=[r for r in ok if max(abs(r[3]),abs(r[4]))>9.6 or abs(r[5]-1)*r[7]>9.6*1.02]
        print(k,'n',len(g[k]),'clear',len(ok),'in',len(ok)-len(bad),'|',' '.join(f"f{r[2]}:{r[3]:.0f},{r[4]:.0f},x{r[5]}({r[6]})" for r in g[k]))
    ok=[r for r in O if r[6]>=.35];print('checks',len(O),'clear',len(ok),'within',sum(max(abs(r[3]),abs(r[4]))<=9.6 for r in ok),'size ok',sum(abs(r[5]-1)*r[7]<=9.8 for r in ok))
