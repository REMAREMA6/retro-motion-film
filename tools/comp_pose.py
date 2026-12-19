import sys;sys.path.insert(0,'tools')
from comp_mesh import *
from scipy.optimize import minimize
from concurrent.futures import ProcessPoolExecutor
cv2.setNumThreads(1)
S=.5;SC=np.array([.04,.04,.02,12,12,6])
def cost(p,I,W):
    im,m=render(p,S)
    if m.sum()==0: return 1
    a=m>0;dd=np.minimum(np.abs(im.astype(np.int16)-I).sum(2),200)/200.
    r=cv2.dilate(m,np.ones((7,7),np.uint8))>0;r&=~a
    return (dd[a].sum()+W[r].sum()*2)/a.sum()
def load(f):
    I=cv2.resize(cv2.imread(f'all/f{f:04d}.png'),None,fx=S,fy=S,interpolation=cv2.INTER_AREA).astype(np.int16)
    return I,(I.min(2)>225).astype(float)
def fit(p,I,W,k=1.):
    p=np.array(p)
    for q in(k,k*.3): 
        sx=np.vstack([p]+[p+np.eye(6)[i]*SC*q*(1 if p[5]<400 else p[5]/250) for i in range(6)])
        r=minimize(cost,p,args=(I,W),method='Nelder-Mead',options=dict(initial_simplex=sx,maxfev=260,xatol=1e-3,fatol=1e-5));p=r.x
    return p,r.fun
def chain(a):
    start,frames=a;p=np.array(d['pose'][str(start)]);pp=None;o={}
    for f in frames:
        I,W=load(f);c=[p] if pp is None else [p,2*p-pp];R=[fit(x,I,W,k) for x in c for k in(1.,3.)]
        q,e=min(R,key=lambda r:r[1]);o[f]=(q.tolist(),float(e));pp,p=(p if f!=frames[0] else None),q
    return o
if __name__=='__main__':
    J=[(12,list(range(12,-1,-2))),(12,list(range(14,40,2))),(34,list(range(34,38,2))),(72,list(range(72,44,-2))),(72,list(range(74,104,2)))]
    O={}
    with ProcessPoolExecutor(5) as e:
        for o in e.map(chain,J):
            for f,(q,c) in o.items():
                if f not in O or c<O[f][1]: O[f]=(q,c)
    json.dump({str(f):O[f] for f in sorted(O)},open('comp_pose.json','w'))
    for f in sorted(O): print(f,np.round(O[f][0],3),round(O[f][1],3))
