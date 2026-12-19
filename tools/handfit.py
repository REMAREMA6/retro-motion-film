import sys;sys.path.insert(0,'tools')
from fitlet import *
H=[[0,0],[2,0],[2,9],[3,9],[3,5],[5,5],[5,9],[6,9],[6,6],[8,6],[8,10],[9,10],[9,7],[10,7],[10,8],[11,8],[11,15],[10,15],[10,17],[9,17],[9,19],[1,19],[1,18],[0,18],[0,16],[-1,16],[-1,14],[-2,14],[-2,12],[-3,12],[-3,11],[-4,11],[-4,9],[-2,9],[-2,10],[-1,10],[-1,12],[0,12]]
HP=np.array(H,float)*[1.025,1.163]
def samp():
    s=14;pad=30;m=np.zeros((22*s+2*pad,18*s+2*pad+60),np.uint8);off=np.array([5,1])*1.0
    cv2.fillPoly(m,[np.round((HP+off)*s+pad).astype(np.int32)],1);e=cv2.erode(m,np.ones((7,7)));r=cv2.dilate(m,np.ones((19,19)))-cv2.dilate(m,np.ones((7,7)))
    g=np.random.default_rng(0)
    def pk(M,n): y,x=np.nonzero(M);i=g.choice(len(x),n,False);return (np.stack([x[i],y[i]],1)-pad)/s-off
    return pk(e,500),pk(r,500)
I_,O_=samp()
def sc(T,X):
    c,s=np.cos(X[:,3:4])*X[:,2:3],np.sin(X[:,3:4])*X[:,2:3]
    def f(P):
        x=X[:,0:1]+c*P[None,:,0]-s*P[None,:,1];y=X[:,1:2]+s*P[None,:,0]+c*P[None,:,1]
        xi=x.round().astype(int);yi=y.round().astype(int);ok=(xi>=0)&(xi<1920)&(yi>=0)&(yi<1080);v=T[yi.clip(0,1079),xi.clip(0,1919)];return (v*ok).sum(1)/np.maximum(ok.sum(1),len(P)*.35)
    return f(I_)-f(O_)
def opt(Ts,x0,w,g):
    best=np.array(x0,float)
    for T,k,it in zip(Ts,(w,.4*w,.12*w),(14,10,10)):
        sg=np.array([120,120,.12*best[2],.35])*k;bs=sc(T,best[None])[0]
        for i in range(it):
            X=best+g.normal(size=(3000,4))*sg;X[0]=best;s=sc(T,X);j=np.argsort(-s)[:30]
            if s[j[0]]>=bs: best,bs=X[j[0]],s[j[0]]
            sg=.5*sg+.5*X[j].std(0)+1e-3
    return best,float(sc(Ts[-1],best[None])[0])
def chain(a):
    name,ref,x0,fr=a;g=np.random.default_rng(1);o={};b,s=opt(mask(ref,'white'),x0,1.2,g);o[ref]=[*b,s]
    for seq in([f for f in fr if f>ref],[f for f in fr if f<ref][::-1]):
        p=b
        for f in seq:
            Ts=mask(f,'white');q,s=max((opt(Ts,p,w,g) for w in(.4,1.,2.)),key=lambda r:r[1]);o[f]=[*q,s]
            if s>.6:p=q
    return name,{f:[round(float(q[0]),1),round(float(q[1]),1),round(float(q[2]),2),round(float(np.degrees(q[3])),1),round(q[4],2)] for f,q in sorted(o.items())}
if __name__=='__main__':
    J=[('s1a',22,(1067.7,732,13.35,-.70),range(16,40,2)),('s1b',42,(945,650,13.3,-.73),range(40,50,2)),('s3a',136,(1455,855,13.5,-.25),range(118,158,2)),('s3b',160,(1450,845,13.5,-.7),range(156,162,2))]
    if len(sys.argv)>1: J=[eval(x) for x in sys.argv[1:]]
    R=json.load(open('hands.json')) if len(sys.argv)>1 else {}
    with ProcessPoolExecutor(8) as e: R.update(dict(e.map(chain,[(a,b,c,list(d)) for a,b,c,d in J])))
    json.dump(R,open('hands.json','w'))
    for k,v in R.items(): print(k,v)
