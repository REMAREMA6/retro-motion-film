# per-drawing score: mean absolute colour error after a small blur (so dither phase does not count), plus structure correlation
import cv2,numpy as np,sys,json
from multiprocessing import Pool
D=sys.argv[1];step=int(sys.argv[2]) if len(sys.argv)>2 else 2
def sc(f):
    a=cv2.imread(f'all/f{f:04d}.png');b=cv2.imread(f'{D}/f{f:04d}.png')
    if b is None: return f,None
    A,B=[cv2.GaussianBlur(cv2.resize(x,(480,270),interpolation=cv2.INTER_AREA),(0,0),2).astype(float) for x in(a,b)]
    mae=np.abs(A-B).mean();ga,gb=[x.mean(2)-x.mean() for x in(A,B)];cc=(ga*gb).sum()/np.sqrt((ga**2).sum()*(gb**2).sum()+1e-9)
    bad=(np.abs(A-B).max(2)>48).mean();return f,(round(mae,2),round(float(cc),3),round(float(bad),3))
if __name__=='__main__':
    with Pool(10) as p: R=dict(p.map(sc,range(0,872,step)))
    R={k:v for k,v in R.items() if v};json.dump(R,open('score.json','w'))
    Z=[('S1',0,45),('S2',46,103),('S3',104,173),('S4',174,279),('S5',280,319),('S6',320,333),('S7',334,371),('S8',372,431),('S9',432,509),('S10',510,535),('S11',536,633),('S12',634,665),('S13',666,749),('S14',750,871)]
    for n,a,b in Z:
        v=[R[f] for f in range(a,b+1,2) if f in R]
        if v: m=np.array(v);w=[f for f in range(a,b+1,2) if f in R];print(n,len(v),'mae %.1f cc %.3f bad %.1f%%'%(m[:,0].mean(),m[:,1].mean(),m[:,2].mean()*100),'worst',sorted(((R[f][0],f) for f in w),reverse=True)[:4])
    print('all',np.array(list(R.values())).mean(0),'worst20',[f for f in sorted(R,key=lambda k:-R[k][0])[:20]])
