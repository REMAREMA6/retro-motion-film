# rotation check on clear layers, and timing check by change energy
import sys;sys.argv=[sys.argv[0]]
sys.path.insert(0,'tools')
import cv2,numpy as np,json
from multiprocessing import Pool
V=[v for v in json.load(open('verify.json')) if v[6]>=.5 and v[1] not in('logo','rays','heart') ]
import importlib.util as u
s=u.spec_from_file_location('verify','tools/verify.py');m=u.module_from_spec(s);s.loader.exec_module(m)
def run(f):
    A=m.edge(f'all/f{f:04d}.png');B=m.edge(f'r/f{f:04d}.png');o=[]
    for sc,n,(x0,y0,x1,y1) in m.jobs[f]:
        v=[v for v in V if v[0]==sc and v[1]==n and v[2]==f]
        if not v: continue
        if n in('ball','drop','flower','moon','sun','cloud'): continue
        v=v[0];cx,cy=(x0+x1)/2,(y0+y1)/2;w,h=x1-x0,y1-y0;b=(-1,0)
        for a in np.arange(-3,3.01,.5):
            M=cv2.getRotationMatrix2D((cx,cy),-a,v[5]);M[0,2]+=w/2-cx;M[1,2]+=h/2-cy
            t=cv2.warpAffine(A,M,(w,h));P=12;x=int(cx+v[3]-w/2);y=int(cy+v[4]-h/2)
            S=B[max(0,y-P):y+h+P,max(0,x-P):x+w+P];c=int(min(w,h)*.08);t=t[c:h-c,c:w-c]
            if S.shape[0]<t.shape[0] or S.shape[1]<t.shape[1]: continue
            q=cv2.matchTemplate(S,t,cv2.TM_CCOEFF_NORMED).max()
            if q>b[0]+.0005: b=(q,a)
        o.append((sc,n,f,float(b[1]),round(float(b[0]),2)))
    return o
def en(a):
    d,f=a;p,q=[cv2.resize(cv2.imread(f'{d}/f{k:04d}.png'),(240,135),interpolation=3).astype(float) for k in(f-2,f)];return np.abs(p-q).mean()
if __name__=='__main__':
    with Pool(12) as p:
        R=[r for o in p.map(run,sorted(m.jobs)) for r in o];E={d:np.array(p.map(en,[(d,f) for f in range(2,872,2)])) for d in('all','r')}
    ang=np.array([r[3] for r in R]);print('rotation checks',len(R),'within 1 deg',(abs(ang)<=1).sum(),[r for r in R if abs(r[3])>1])
    TT={}
    for s,a,b in m.SC:
        i0,i1=max(0,a//2-1),b//2;best=[]
        for l in(-3,-2,-1,0,1,2,3):
            i=np.arange(i0,i1);i=i[(i+l>=0)&(i+l<435)];best.append((np.corrcoef(E['all'][i],E['r'][i+l])[0,1],l*2))
        print(s,'lag frames',max(best)[1],'r',round(max(best)[0],3));TT[s]=[max(best)[1],round(float(max(best)[0]),3)]
    json.dump(dict(rot=R,lag=TT),open('rot.json','w'))
