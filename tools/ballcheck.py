# outline of the ball fitted to its brightened edge, the same way and from the same start in either film
import cv2,numpy as np,json
from scipy.optimize import minimize
from multiprocessing import Pool
B=json.load(open('dump.json'))['ball']
th=np.linspace(0,2*np.pi,160,endpoint=False)
def run(f,d0='all',b=None):
    b=list(b or B[str(f)]); b=b+[0]*(5-len(b)); x,y,rx,ry,a=b[:5]
    if max(rx,ry)>330 or min(rx,ry)<25: return f,b,b,0,0,0
    R=int(max(rx,ry)*1.5); X0,Y0=int(x)-R,int(y)-R
    I=cv2.imread(f'{d0}/f{f:04d}.png').astype(np.float32)
    P=600;I=cv2.copyMakeBorder(I,P,P,P,P,cv2.BORDER_CONSTANT,value=(-1,-1,-1))
    c=I[Y0+P:Y0+2*R+P,X0+P:X0+2*R+P];ok=(c[...,0]>=0).astype(np.float32)
    g=(np.clip(c,0,255)/255)**.45; g=cv2.GaussianBlur(g,(0,0),1.2)
    d=max(2.5,.022*max(rx,ry))
    def smp(u,v): m=(u.astype(np.float32),v.astype(np.float32));return cv2.remap(g,m[0],m[1],1,borderMode=cv2.BORDER_REPLICATE)[:,0],cv2.remap(ok,m[0],m[1],0)[:,0]
    def cost(p):
        cx,cy,p1,p2,an=p;t=np.radians(an);C,S=np.cos(t),np.sin(t);ux,uy=np.cos(th),np.sin(th)
        ex,ey=p1*ux,p2*uy;nx,ny=ux/p1,uy/p2;n=np.hypot(nx,ny);nx/=n;ny/=n
        s=[]
        for k in(-d,d):
            qx,qy=ex+nx*k,ey+ny*k;u=cx+qx*C-qy*S-X0;v=cy+qx*S+qy*C-Y0;s.append(smp(u[:,None],v[:,None]))
        w=s[0][1]*s[1][1];inn,out=s[0][0],s[1][0]
        df=np.abs(inn-out).sum(1);dark=inn.max(1)
        e=np.minimum(df,.35)-.35*np.clip(dark-.52,0,1)
        if w.sum()<20:return 0
        return -(e*w).sum()/w.sum()+.0*abs(p1-rx)
    p0=np.array([x,y,rx,ry,a]);best=None
    for sc,dy in((1,0),(1.06,.05),(1.1,.08),(1.04,-.04)):
        s=np.array([x,y+dy*ry,rx*sc,ry*sc,a]);m=minimize(cost,s,method='Nelder-Mead',options=dict(initial_simplex=np.vstack([s]+[s+np.eye(5)[i]*[.06*rx,.06*ry,.07*rx,.07*ry,12][i] for i in range(5)]),maxiter=500,xatol=.05,fatol=1e-5))
        if best is None or m.fun<best.fun:best=m
    return f,b,[round(v,1) for v in best.x],-cost(p0),-best.fun,0
