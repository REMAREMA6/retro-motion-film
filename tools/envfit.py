import cv2,numpy as np,json
from concurrent.futures import ProcessPoolExecutor
cv2.setNumThreads(1)
D=json.load(open('seals.json'));g=np.random.default_rng(0)
# local coords: width 1 (x -.5..5), height H; seal at (sx, sy)
def pts():
    P=g.uniform(-.47,.47,(900,2));return P
BASE=g.uniform(0,1,(1400,2))
def score(I,x,y,r,p): # p: w/r, h/r, ox, oy (in r), theta
    a,h,ox,oy,t=p;w=a*r;hh=h*r;c,s=np.cos(t),np.sin(t)
    L=np.stack([(BASE[:,0]*1.36-.68)*w,(BASE[:,1]*1.56-.78)*hh],1);cx=x-(ox*c-oy*s)*r;cy=y-(ox*s+oy*c)*r
    X=(cx+L[:,0]*c-L[:,1]*s).round().astype(int);Y=(cy+L[:,0]*s+L[:,1]*c).round().astype(int);ok=(X>=0)&(X<1920)&(Y>=0)&(Y<1080)
    u=L[:,0]/w;v=L[:,1]/hh;ins=(abs(u)<.5)&(abs(v)<.5)
    sv=oy/h;su=ox/a # flap line: from (-.5,-.5) to seal to (.5,-.5)
    ly=np.where(u<su,-.5+(u+.5)/(su+.5)*(sv+.5),-.5+(.5-u)/(.5-su)*(sv+.5));ln=ins&(abs(v-ly)<.05);body=ins&(abs(v-ly)>.1)&(np.hypot(u*a-ox,v*h-oy)>1.4)&(v<.36)
    out=(~ins)&((abs(u)>.53)|(abs(v)>.53))&(abs(u)<.62)&(abs(v)<.7)
    W=I[Y.clip(0,1079),X.clip(0,1919)]
    f=lambda m:W[m&ok].mean() if (m&ok).sum()>15 else .5
    return f(body)-f(ln)*.6-f(out)*.8
def one(f):
    I=(cv2.imread(f'all/f{int(f):04d}.png').min(2)>215).astype(float);o=[];q=np.random.default_rng(2)
    for k,x,y,r in D[f]:
        if r>60: continue
        b=None
        for t0 in np.radians([-40,-20,0,20,40,60,85]):
            m=np.array([10.2,6.2,0,.1,t0]);sg=np.array([.8,.6,.4,.5,.25]);bs=score(I,x,y,r,m);bp=m
            for it in range(9):
                X=m+q.normal(size=(110,5))*sg;S=np.array([score(I,x,y,r,p) for p in X]);j=np.argsort(-S)[:14];m=X[j].mean(0);sg=X[j].std(0)+1e-3
                if S[j[0]]>bs: bs,bp=S[j[0]],X[j[0]]
            if b is None or bs>b[0]: b=(bs,bp)
        s,p=b;c,sn=np.cos(p[4]),np.sin(p[4]);o.append([k,round(x-(p[2]*c-p[3]*sn)*r,1),round(y-(p[2]*sn+p[3]*c)*r,1),round(p[0]*r,1),round(p[1]*r,1),round(float(np.degrees(p[4])),1),round(p[2]/p[0],3),round(p[3]/p[1],3),round(r,1),round(s,2),x,y])
    return f,o
if __name__=='__main__':
    with ProcessPoolExecutor(10) as e: O=dict(e.map(one,[f for f in D if D[f]]))
    json.dump(O,open('env4.json','w'))
    for f,o in O.items(): print(f,' | '.join(f"{e[0]} {e[1]:.0f},{e[2]:.0f} {e[3]:.0f}x{e[4]:.0f} {e[5]:.0f}d {e[9]}" for e in o))
