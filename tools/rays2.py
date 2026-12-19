import cv2,numpy as np,json
from scipy.optimize import minimize
from concurrent.futures import ProcessPoolExecutor
cv2.setNumThreads(1)
PU=((246,64,138),(178,42,91))
def one(f):
    hi,lo=[np.array(v,float) for v in(((252,252,252),PU[0]) if f==40 else PU)];v=hi-lo
    I=cv2.GaussianBlur(cv2.resize(cv2.imread(f'all/f{f:04d}.png'),(480,270),interpolation=cv2.INTER_AREA),(0,0),1.2).astype(float)
    T=np.clip(((I-lo)@v)/(v@v),0,1);ok=np.abs(I-(lo+T[...,None]*v)).sum(2)<60
    y,x=np.nonzero(ok);t=T[ok];x=x*4+2;y=y*4+2
    k=np.hypot(x-960,y-560)>260;x,y,t=x[k],y[k],t[k]
    if len(x)<2500: return f,None
    def cost(p):
        a=np.degrees(np.arctan2(y-p[1],x-p[0]))-p[2];r=np.hypot(x-p[0],y-p[1])
        d=np.abs((a%24)-6);d=np.minimum(d,24-d) # 0 at centre of bright wedge (phase..phase+12)
        e=(6-d)*np.pi/180*r/8;return np.abs(np.clip(e+.5,0,1)-t).mean()
    b=min((minimize(cost,(cx,cy,ph),method='Nelder-Mead',options=dict(initial_simplex=[(cx,cy,ph),(cx+25,cy,ph),(cx,cy+25,ph),(cx,cy,ph+3)],maxiter=200)) for ph in range(0,24,4) for cx,cy in((960,560),(960,490)[:2])),key=lambda s:s.fun)
    return f,[round(float(v),2) for v in(b.x[0],b.x[1],b.x[2]%24)]+[round(float(b.fun),4)]
if __name__=='__main__':
    with ProcessPoolExecutor(20) as e: O=dict(e.map(one,range(0,104,2)))
    json.dump(O,open('rays.json','w'));print(O)
