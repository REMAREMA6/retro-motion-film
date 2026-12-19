import cv2,numpy as np,json
from scipy.optimize import minimize
rd=lambda f:cv2.imread(f'all/f{f:04d}.png')[:,:,::-1].astype(int)
def om(J): R,G,B=J[...,0],J[...,1],J[...,2]; return (R<110)&(G<70)&(B>60)&(B<185)
PJ=json.load(open('pals.json'))
REF=om(rd(786));Z={'L1':(104,286,370,900),'L2':(286,506,402,900),'L3':(796,1086,300,900),'L4':(1118,1374,400,900),'L5':(1560,1815,335,900)}
out={}
base=916
for k,(a,b,c,d) in Z.items():
    m=REF[c:d,a:b].copy();m=cv2.erode(cv2.dilate(m.astype(np.uint8),np.ones((2,2))),np.ones((2,2)))
    y,x=np.nonzero(m);keep=np.random.RandomState(1).permutation(len(x))[:900];P=np.c_[x[keep]+a,y[keep]+c].astype(float);X0=(a+b)/2;out[k]={};prev=None
    for f in list(range(786,758,-2))+list(range(788,808,2)):
        if f==788: prev=None
        M=om(rd(f));M[:250]=0;
        n,L,s,_=cv2.connectedComponentsWithStats(M.astype(np.uint8),connectivity=8)
        D=cv2.distanceTransform((~M).astype(np.uint8),cv2.DIST_L2,3);D=np.minimum(D,40);D[:,:]=D
        def cost(p):
            X=X0+p[0]+(P[:,0]-X0)*p[1];Y=base+(P[:,1]-base)*p[2];xi=np.clip(X.astype(int),0,1919);yi=np.clip(Y.astype(int),0,1079);return np.minimum(D[yi,xi],25).mean()+80*max(0,.74-p[1])+80*max(0,p[1]-1.35)+80*max(0,.12-p[2])+80*max(0,p[2]-1.45)+3*abs(np.log(max(p[1],.1)))+3*abs(np.log(max(p[2],.1)))
        st=[(0,1,1)] if prev is None else [tuple(prev),(0,1,1),(prev[0]-25,prev[1],prev[2]),(prev[0]+25,prev[1],prev[2]),(prev[0],prev[1]*1.12,prev[2]),(prev[0],prev[1]*.88,prev[2]),(prev[0],prev[1],prev[2]*1.15),(prev[0],prev[1],prev[2]*.85),(prev[0]-60,prev[1],prev[2]),(prev[0]+60,prev[1],prev[2]),(0,1,.5),(0,1,1.2)]
        best=min((minimize(cost,s0,method='Nelder-Mead',options=dict(initial_simplex=np.array([s0]*4)+np.vstack([np.zeros(3),np.diag([14,.07,.07])]))) for s0 in st),key=lambda r:r.fun);prev=best.x
        out[k][f]=[round(float(best.x[0]+0),1),round(float(best.x[1]),3),round(float(best.x[2]),3),round(float(best.fun),1)]
    print(k,X0,' '.join(f"{f}:{v[0]:.0f},{v[1]:.2f},{v[2]:.2f},{v[3]}" for f,v in sorted(out[k].items())))
json.dump(out,open('big.json','w'))
