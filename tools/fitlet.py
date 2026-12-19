# per-letter affine fit: glyph -> source frame. params: centre x,y, matrix a,b,c,d in px per glyph-bbox unit
import cv2,numpy as np,json,sys
from concurrent.futures import ProcessPoolExecutor
G=json.load(open('glyphs.json'))
def samples(cs):
    P=np.concatenate([np.array(c,float) for c in cs]);lo,hi=P.min(0),P.max(0);ce=(lo+hi)/2;sz=hi-lo;N=200;pad=40
    def px(c): return ((np.array(c)-ce)/sz*N+N/2+pad).round().astype(np.int32)
    m=np.zeros((N+2*pad,N+2*pad),np.uint8);cv2.fillPoly(m,[px(c) for c in cs],1)
    asp=sz[0]/sz[1]; kx=max(3,int(9/ max(asp,.25)))|1; ky=19
    e=cv2.erode(m,np.ones((7,7)));r=cv2.dilate(m,np.ones((ky,kx)))-cv2.dilate(m,np.ones((max(3,ky//2)|1,max(3,kx//2)|1)))
    rng=np.random.default_rng(0)
    def pk(M,n): y,x=np.nonzero(M);i=rng.choice(len(x),min(n,len(x)),False);return (np.stack([x[i],y[i]],1)-N/2-pad)/N
    return pk(e,260),pk(r,260),ce,sz
def score(T,I,O,X):
    # X: (k,6)
    def s(P):
        x=X[:,0:1]+X[:,2:3]*P[None,:,0]+X[:,3:4]*P[None,:,1];y=X[:,1:2]+X[:,4:5]*P[None,:,0]+X[:,5:6]*P[None,:,1]
        xi=x.round().astype(int);yi=y.round().astype(int);ok=(xi>=0)&(xi<T.shape[1])&(yi>=0)&(yi<T.shape[0])
        v=T[np.clip(yi,0,T.shape[0]-1),np.clip(xi,0,T.shape[1]-1)]
        return (v*ok).sum(1)/np.maximum(ok.sum(1),len(P)*.5)
    return s(I)-s(O)
def opt(Ts,I,O,x0,rng,wide):
    best=np.array(x0,float);h=np.hypot(best[3],best[5])+1
    for T,sp,it in zip(Ts,(wide,.35*wide,.12*wide),(10,9,9)):
        sg=np.array([h*sp*.9,h*sp*.9,h*sp*.35,h*sp*.3,h*sp*.3,h*sp*.35])
        bs=score(T,I,O,best[None])[0]
        for k in range(it):
            X=best+rng.normal(size=(1500,6))*sg; X[0]=best
            # keep it sane
            sc=score(T,I,O,X); j=np.argsort(-sc)[:25]; el=X[j]; 
            if sc[j[0]]>=bs: best=el[0];bs=sc[j[0]]
            sg=.5*sg+.5*el.std(0)+1e-3; best=.5*best+.5*el.mean(0) if score(T,I,O,(.5*best+.5*el.mean(0))[None])[0]>=bs else best
    return best,float(score(Ts[-1],I,O,best[None])[0])
def mask(f,kind):
    im=cv2.imread(f'all/f{f:04d}.png').astype(int);b,g,r=im[:,:,0],im[:,:,1],im[:,:,2]
    if kind=='white': T=im.min(2)>190
    elif kind=='mail': T=(g>140)&(b>120)&(np.abs(r-g)<120)&(b>150)|((r>235)&(g>165))
    elif kind=='lite': T=(im.min(2)>120)
    elif kind=='or': T=((r>215)&(g>70)&(b<130))
    elif kind=='cream': T=(r>225)&(g>190)&(b>140)
    elif kind=='green': T=(g>120)&(r<190)
    elif kind=='amber': T=(r>225)&(g>75)&(b<150)
    elif kind=='logo': T=(g>150)&(b>215)
    T=T.astype(np.float32);return [cv2.GaussianBlur(T,(0,0),s) for s in(9,4,1.3)]
def job(a):
    name,cs,x0,ref,frames,kind=a;I,O,ce,sz=samples(cs);rng=np.random.default_rng(3);out={}
    b,s=opt(mask(ref,kind),I,O,x0,rng,.10);out[ref]=[*b,s]
    for seq in([f for f in frames if f>ref],[f for f in frames if f<ref][::-1]):
        p=b.copy();pp=None
        for f in seq:
            Ts=mask(f,kind);c=[p] if pp is None else [p,2*p-pp];R=[opt(Ts,I,O,x,rng,w) for x in c for w in(.12,.4)];q,s=max(R,key=lambda r:r[1]); out[f]=[*q,s]
            if s>.45: pp,p=p,q
            else: pp=None
    return name,out
def go(jobs):
    with ProcessPoolExecutor(24) as e: return {n:{str(f):[round(float(v),2) for v in o[f]] for f in sorted(o)} for n,o in e.map(job,jobs)}
