import sys;sys.path.insert(0,'tools')
import numpy as np,json,cv2,comp3d as C
d=json.load(open('comp3d.json'));g=d['dims'];V=[g[n] for n in C.names];P=C.pts(V);D,px,py=g['D'],g['px'],g['py']
p34=d['pose']['34'];pj=lambda X,p=p34:C.proj(X,p,D,px,py)
def Hq(a,b): return cv2.getPerspectiveTransform(np.float32(a),np.float32(b))
def lift(quad3,pts2): # quad3 tl,tr,br,bl in 3D -> uv of 2D points at f34 -> 3D
    q=pj(quad3);H=Hq(q,[[0,0],[1,0],[1,1],[0,1]]);uv=cv2.perspectiveTransform(np.float32(pts2)[None],H)[0]
    a,b,c,e=map(np.array,quad3);
    # plane is affine in 3D only if quad is a parallelogram; solve by ray/plane otherwise
    n=np.cross(b-a,e-a);o=[]
    R=C.R(*p34[:3])
    for x,y in pts2:
        # invert projection: (x-tx)/s = (qx-px)*D/(D+qz)
        u=(x-p34[3])/p34[5];v=(y-p34[4])/p34[5]
        # q = [px+u*(D+z)/D, py+v*(D+z)/D, z] line in z ; X=R^T q + off
        f=lambda z:R.T@np.array([px+u*(D+z)/D,py+v*(D+z)/D,z])+np.array([0,1,.6])
        A,B=f(0),f(1);t=np.dot(a-A,n)/np.dot(B-A,n);o.append((A+(B-A)*t).tolist())
    return o
MF=[P['mTL'],P['mTR'],P['mBR'],P['mBL']];MS=[P['mTR'],P['bTR'],P['bBR'],P['mBR']]
CF=[P['cTL'],P['cTR'],P['cBR'],P['cBL']];KT=[P['kBTL'],P['kBTR'],P['kFTR'],P['kFTL']]
bz=P['bTL'][2]
polys=[('L',[P['cTL'],P['cTR'],P['cKR'],P['cKL']]),('K',[P['cTR'],P['cKR'],P['cKRb'],P['cBR']]),('W',CF),
 ('S',lift(CF,[(564,792),(805,832),(805,848),(564,808)])),('P',lift(CF,[(962,846),(1149,877),(1148,923),(962,891)])),
 ('L',[P['mTL'],P['bTL'],P['bTR'],P['mTR']]),('K',MS)]
for v in [[(1236,306),(1290,282),(1290,298),(1236,325)],[(1234,375),(1288,343),(1287,359),(1233,392)],[(1232,440),(1285,403),(1285,419),(1231,458)],[(1230,505),(1283,462),(1282,478),(1229,523)],[(1228,570),(1280,524),(1279,540),(1227,588)]]: polys.append(('L',lift(MS,v)))
polys+=[('W',MF),('C',lift(MF,[(734,270),(870,277),(1015,294),(1064,312),(1095,339),(1111,378),(1114,490),(1106,600),(1087,634),(1056,652),(1008,658),(875,643),(739,620),(694,602),(668,576),(652,541),(645,430),(647,336),(662,299),(688,280)])),
 ('S',lift(MF,[(639,651),(795,673),(795,686),(639,663)])),('O',lift(MF,[(1063,704),(1121,712),(1121,746),(1063,738)])),
 ('K',[P['kBTR'],P['kFTR'],P['kFBR'],P['kBBR']]),('W',[P['kFTL'],P['kFTR'],P['kFBR'],P['kFBL']]),('W',KT)]
# keys: three rows of ten read at f34: first and last key corners of each row
rows=[((455,844),(501,851),(480,871),(425,861),(1014,944),(1066,953),(1043,974),(990,964)),((416,867),(459,874),(435,893),(381,886),(981,971),(1034,980),(1009,1003),(955,993)),((371,891),(416,900),(388,918),(336,909),(948,999),(1001,1010),(976,1033),(919,1023))]
for ri,r in enumerate(rows):
    a=np.array(lift(KT,r[:4]));b=np.array(lift(KT,r[4:]))
    for i in range(10): polys.append(('O' if ri==1 and i==9 else 'K',(a+(b-a)*i/9).tolist()))
json.dump(dict(D=D,px=px,py=py,polys=[[c,[[round(float(v),4) for v in q] for q in p]] for c,p in polys]),open('comp_mesh.json','w'))
COL={'L':(237,178,183),'K':(12,11,11),'W':(253,252,252),'S':(12,11,11),'P':(246,64,136),'C':(12,11,11),'O':(5,92,235)}
def render(pose,s=1.,wh=(1920,1080),bg=None,line=False):
    im=np.zeros((int(wh[1]*s),int(wh[0]*s),3),np.uint8) if bg is None else bg; m=np.zeros(im.shape[:2],np.uint8)
    for c,p in POL:
        q=np.round(C.proj(p,pose,D,px,py)*s*16).astype(np.int32)
        if line: cv2.polylines(im,[q],True,(0,255,0),1,cv2.LINE_AA,4)
        else: cv2.fillPoly(im,[q],COL[c],cv2.LINE_AA,4); cv2.fillPoly(m,[q],255,cv2.LINE_8,4)
    return im,m
POL=[(c,np.array(p)) for c,p in polys]
if __name__=='__main__':
    for f in('72','12','34'):
        im=cv2.imread(f'all/f{int(f):04d}.png');render(d['pose'][f],1,bg=im,line=True);x,y=(560,420) if f=='72' else (500,320) if f=='12' else (260,160);w=720 if f!='34' else 1080
        cv2.imwrite(f'cm{f}.png',cv2.resize(im[y:y+w*3//4,x:x+w],(1080,810)))
