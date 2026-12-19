import cv2,numpy as np
from scipy.optimize import minimize
def an(f,c0,hi,lo):
    I=cv2.GaussianBlur(cv2.imread(f'all/f{f:04d}.png'),(0,0),5).astype(float);hi=np.array(hi,float);lo=np.array(lo,float);v=hi-lo
    T=np.clip(((I-lo)@v)/(v@v),0,1)
    resid=np.abs(I-(lo+T[...,None]*v)).sum(2);ok=(resid<70).astype(np.float32);T=T.astype(np.float32)
    A=np.arange(0,360,.5)*np.pi/180
    def samp(c,r):
        x=(c[0]+np.cos(A)[:,None]*r).astype(np.float32);y=(c[1]+np.sin(A)[:,None]*r).astype(np.float32)
        return cv2.remap(T,x,y,1,borderValue=-1),cv2.remap(ok,x,y,0,borderValue=0)
    r=np.arange(420,1000,12)
    def cost(c):
        a,o=samp(c,r);w=o.sum(1);m=(a*o).sum(1)/np.maximum(w,1);return (((a-m[:,None])**2*o).sum()/o.sum())
    s=min((minimize(cost,c,method='Nelder-Mead',options=dict(initial_simplex=[c,[c[0]+30,c[1]],[c[0],c[1]+30]])) for c in c0),key=lambda s:s.fun)
    a,o=samp(s.x,r);w=o.sum(1);m=(a*o).sum(1)/np.maximum(w,1);m[w<4]=np.nan
    e=[]
    for i in range(720):
        p,q=m[i-1],m[i]
        if np.isnan(p) or np.isnan(q): continue
        if (p<.5)!=(q<.5): e.append((round(float(i/2-.5+.5*(.5-p)/(q-p)),1),'+' if q>p else '-'))
    print(f,np.round(s.x,1),round(s.fun,4),len(e),e)
P=((246,64,138),(178,42,91))
for f in(0,12,22,30,36): an(f,[(980,560),(960,540),(1000,600)],*P)
an(40,[(960,560),(980,600)],(252,252,252),(246,64,138))
for f in(42,44,46,50,60,72,84,96): an(f,[(960,560),(980,600)],*P)
