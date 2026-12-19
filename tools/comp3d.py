import numpy as np, json
from scipy.optimize import least_squares
P={72:dict(mTL=(776,465),mTR=(1065,515),mBR=(1031,818),mBL=(758,738),bTR=(1180.5,525),bBR=(1158,737),cTL=(717,750),cTR=(1034,848),cBR=(1027,918),cKR=(1196,790),kFTR=(874,932),kFBR=(872,960),kBTR=(970,895),kBTL=(670,793),kBBR=(968,920)),
12:dict(mTL=(728,367),mTR=(1135,396),mBR=(1119,752),mBL=(734,698),bTR=(1190,383),bBR=(1178,625),bTL=(920,363),cTL=(687,719),cTR=(1138,787),cBR=(1135,868),cKR=(1243,676),cKRb=(1240,743),kFTL=(554,838),kFTR=(1018,920),kBTR=(1080,855),kBTL=(643,784),kFBL=(555,868),kFBR=(1017,954),kBBR=(1080,885)),
34:dict(mTL=(577,184),mTR=(1197,229),mBR=(1180,793),mBL=(591,703),bTR=(1322,208),bTL=(895,178),cTL=(518,736),cTR=(1206,847),cBR=(1203,974),kFTL=(293,916),kFBL=(296,965),kBTL=(448,833),kFTR=(993,1053),kBTR=(1108,952),kBBR=(1108,1002))}
# dims: monitor half width a (=1), height hm, depth dm, back half width bw, back top yt, back bottom yb ; base x0,x1,y0,y1,z0,z1 ; kbd x0,x1,y top front/back, bottom, z0,z1
names=['hm','dm','bw','byt','byb','cx0','cx1','cy0','cy1','cz0','cz1','kx0','kx1','ky0f','ky0b','ky1','kz0','kz1','bxo','lean','D','px','py']
d0=np.array([1.75,1.6,.75,.1,1.3,-1.15,1.15,1.78,2.15,-.3,1.8,-1.4,1.1,1.95,1.85,2.15,-1.3,-.6,0,0,7,0,0])
def pts(d):
    g=dict(zip(names,d)); 
    return dict(mTL=(-1,0,g['lean']),mTR=(1,0,g['lean']),mBR=(1,g['hm'],0),mBL=(-1,g['hm'],0),bTR=(g['bxo']+g['bw'],g['byt'],g['dm']),bTL=(g['bxo']-g['bw'],g['byt'],g['dm']),bBR=(g['bxo']+g['bw'],g['byb'],g['dm']),bBL=(g['bxo']-g['bw'],g['byb'],g['dm']),
     cTL=(g['cx0'],g['cy0'],g['cz0']),cTR=(g['cx1'],g['cy0'],g['cz0']),cBR=(g['cx1'],g['cy1'],g['cz0']),cBL=(g['cx0'],g['cy1'],g['cz0']),cKR=(g['cx1'],g['cy0'],g['cz1']),cKL=(g['cx0'],g['cy0'],g['cz1']),cKRb=(g['cx1'],g['cy1'],g['cz1']),
     kFTL=(g['kx0'],g['ky0f'],g['kz0']),kFTR=(g['kx1'],g['ky0f'],g['kz0']),kFBR=(g['kx1'],g['ky1'],g['kz0']),kFBL=(g['kx0'],g['ky1'],g['kz0']),kBTL=(g['kx0'],g['ky0b'],g['kz1']),kBTR=(g['kx1'],g['ky0b'],g['kz1']),kBBR=(g['kx1'],g['ky1'],g['kz1']))
def R(y,p,r):
    cy,sy,cp,sp,cr,sr=np.cos(y),np.sin(y),np.cos(p),np.sin(p),np.cos(r),np.sin(r)
    return np.array([[cr,-sr,0],[sr,cr,0],[0,0,1]])@np.array([[1,0,0],[0,cp,-sp],[0,sp,cp]])@np.array([[cy,0,sy],[0,1,0],[-sy,0,cy]])
def proj(X,pose,D=None,px=0,py=0): # yaw,pitch,roll,tx,ty,tz ; f = 1 unit at tz -> px 1000
    X=np.asarray(X,float)-[0,1,.6]; q=X@R(*pose[:3]).T; w=D/(D+q[:,2]); return np.c_[(q[:,0]-px)*w,(q[:,1]-py)*w]*pose[5]+[pose[3],pose[4]]
FOC=1500.
if __name__=='__main__':
    best=None;fr=list(P);n0=len(d0)
    def res(x):
        p=pts(x[:n0]);o=[]
        for i,f in enumerate(fr):
            k=list(P[f]);o.append((proj([p[n] for n in k],x[n0+6*i:n0+6*i+6],*x[n0-3:n0])-np.array([P[f][n] for n in k])).ravel())
        return np.concatenate(o+[(x[:n0]-d0)*.2])
    for y in(-.4,.4):
        for D in(3.5,5,8,14):
            z=d0.copy();z[-3]=D
            s=least_squares(res,np.concatenate([z]+[[y,.2,.05,*dict(zip(fr,[(930,640),(930,560),(890,480)]))[f],150 if f==72 else 200 if f==12 else 300] for f in fr]),loss='soft_l1',f_scale=4,max_nfev=3000)
            r=res(s.x)[:-n0];print(y,D,round(s.x[n0-3],2),round(s.cost,1),'rms',round(float(np.sqrt((r**2).mean())),2),'max',round(abs(r).max(),1))
            if best is None or s.cost<best[0]: best=(s.cost,s.x)
    c,x=best
    print({n:round(float(v),3) for n,v in zip(names,x)})
    for i,f in enumerate(fr): print(f,np.round(x[n0+6*i:n0+6*i+6],3))
    json.dump(dict(dims=dict(zip(names,map(float,x))),pose={str(f):list(map(float,x[n0+6*i:n0+6*i+6])) for i,f in enumerate(fr)}),open('comp3d.json','w'))
    p=pts(x[:n0])
    for i,f in enumerate(fr):
        for n in P[f]:
            e=proj([p[n]],x[n0+6*i:n0+6*i+6],*x[n0-3:n0])[0]-P[f][n]
            if abs(e).max()>4: print(f,n,np.round(e,1))
