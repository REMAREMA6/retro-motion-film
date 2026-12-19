import cv2,numpy as np,json,sys
from concurrent.futures import ProcessPoolExecutor
cv2.setNumThreads(1)
J=[ # name, ref, box x,y,w,h, first,last, model
('s1_comp',22,(480,320,580,480),0,38,'hom'),('s1_comp2',44,(440,460,620,320),40,46,'hom'),
('s1_rays',22,(0,0,1920,1080),0,38,'hom'),
('s2_comp',72,(560,440,640,540),46,102,'hom'),('s2_every',72,(60,240,700,380),52,98,'hom'),('s2_morn',72,(1180,280,700,330),60,98,'hom'),
('s2_clock',72,(1160,620,300,360),52,98,'sim'),('s2_bolt',72,(520,660,130,250),52,98,'sim'),('s2_envL',72,(300,790,200,160),52,96,'sim'),('s2_envR',72,(1590,700,160,150),54,96,'sim'),('s2_bolt2',72,(1440,800,170,170),52,96,'sim'),
('s2_rays',72,(0,0,1920,1080),46,100,'hom'),
('s3_bg',144,(0,560,460,260),104,172,'sim'),('s3_poles',144,(1620,560,300,240),104,170,'sim'),('s3_box',144,(680,400,620,680),104,172,'hom'),('s3_read',144,(40,60,820,500),118,172,'hom'),('s3_the',144,(840,50,320,340),124,170,'hom'),('s3_mail',144,(1140,50,740,500),126,172,'hom'),
('s3_envL',144,(210,700,240,200),120,168,'sim'),('s3_envS',144,(480,910,180,140),118,164,'sim'),('s3_envH',144,(1270,640,340,300),128,168,'sim'),
('s4_cab',240,(730,540,460,530),174,284,'hom'),('s4_sort',240,(60,90,680,480),200,284,'hom'),('s4_it',240,(1160,120,700,440),208,286,'hom'),('s4_bg',240,(0,720,1920,360),174,286,'hom'),
('s5_bar',302,(40,400,1780,320),286,322,'hom'),('s5_btn',302,(1600,420,240,200),290,322,'hom'),('s5_bg',302,(0,0,1920,400),282,320,'sim'),('s5_cloud',302,(0,0,800,440),282,314,'sim'),('s5_moon',302,(1150,160,350,250),282,320,'sim'),
('s6_bar',326,(0,260,1500,700),320,332,'hom'),
('s7_train',340,(60,0,1800,640),328,370,'hom'),('s7_train2',362,(60,0,1800,1000),356,370,'hom'),
('s8_title',394,(360,30,1180,500),384,430,'hom'),('s8_wheel',396,(440,700,1020,380),376,430,'sim'),
('s9_bg',456,(0,200,460,800),436,470,'hom'),('s9_busR',452,(1120,320,460,480),436,506,'hom'),('s9_busL',452,(460,320,420,460),436,506,'hom'),('s9_bg2',492,(0,440,900,620),476,506,'hom'),('s9_title',492,(60,0,800,480),482,506,'hom'),
('s10_bg',524,(0,0,1500,580),510,534,'sim'),('s10_coins',526,(0,740,1880,240),514,560,'sim'),
('s11_moon',586,(1400,60,400,330),528,632,'sim'),('s11_30',586,(600,0,760,360),540,632,'hom'),('s11_tok',586,(580,280,780,300),556,632,'hom'),('s11_on',586,(540,540,820,110),584,632,'hom'),('s11_coins',586,(0,600,1300,480),556,630,'hom'),('s11_rip',586,(1300,720,600,300),552,630,'hom'),
('s12_sky',648,(0,0,1920,500),634,664,'hom'),('s12_coins',648,(100,500,760,580),634,664,'hom'),('s12_rip',648,(1030,500,860,580),634,664,'hom'),
('s13_sky',690,(0,0,1920,520),666,744,'hom'),('s13_gnd',690,(0,700,1920,380),666,744,'hom'),('s13_cloud',690,(0,0,800,500),666,744,'sim'),('s13_sun',690,(1250,260,400,200),666,744,'sim'),
('s14_bg',786,(0,0,1920,1080),752,870,'hom'),('s14_sky',786,(0,0,1920,800),752,870,'sim'),('s14_gnd',786,(0,880,1920,200),752,870,'hom'),('s14_logo',830,(600,300,900,260),816,870,'sim'),
]
for i,n in enumerate('GRKBT'):
    J.append((f's14_{n}',786,[(60,330,260,700),(230,370,220,700),(740,290,360,740),(1060,370,320,680),(1500,310,320,740)][i],762,814,'hom'))
def feat(g,box=None):
    m=None
    if box is not None:
        m=np.zeros(g.shape,np.uint8);x,y,w,h=box;m[y:y+h,x:x+w]=255
    s=cv2.SIFT_create(6000,contrastThreshold=.02); return s.detectAndCompute(g,m)
def est(A,B,model):
    if len(A)<6: return None,0
    if model=='hom': M,i=cv2.findHomography(A,B,cv2.RANSAC,3,maxIters=5000)
    elif model=='aff': M,i=cv2.estimateAffine2D(A,B,ransacReprojThreshold=3)
    else: M,i=cv2.estimateAffinePartial2D(A,B,ransacReprojThreshold=3)
    if M is None: return None,0
    if M.shape[0]==2: M=np.vstack([M,[0,0,1]])
    return M,int(i.sum())
def run(j):
    n,ref,box,a,b,model=j; G=lambda f:cv2.GaussianBlur(cv2.cvtColor(cv2.imread(f'all/f{f:04d}.png'),cv2.COLOR_BGR2GRAY),(0,0),1.6)
    k0,d0=feat(G(ref),box); p0=np.float32([k.pt for k in k0]); out={ref:(np.eye(3).tolist(),len(k0))}
    last={}
    for seq in (range(ref+2,b+1,2),range(ref-2,a-1,-2)):
        prev=np.eye(3); gone=0
        for f in seq:
            k,d=feat(G(f)); 
            if d is None or d0 is None or len(k)<4: continue
            p=np.float32([q.pt for q in k]); m=cv2.BFMatcher().knnMatch(d0,d,k=2)
            A=[];B=[]
            for q in m:
                if len(q)==2 and q[0].distance<.78*q[1].distance: A.append(p0[q[0].queryIdx]);B.append(p[q[0].trainIdx])
            A=np.float32(A);B=np.float32(B); M,i=est(A,B,model)
            if M is not None and i>=8 and 0.05<np.sqrt(abs(np.linalg.det(M[:2,:2])))<20: out[f]=(M.tolist(),i)
    return n,ref,box,out
if __name__=='__main__':
    sel=sys.argv[1:] ; R=json.load(open('trk.json')) if sel else {}
    with ProcessPoolExecutor(24) as e:
        for n,ref,box,o in e.map(run,[j for j in J if not sel or any(j[0].startswith(s) for s in sel)]): R[n]=dict(ref=ref,box=box,m={str(k):o[k] for k in sorted(o)})
    json.dump(R,open('trk.json','w'))
    for n,r in R.items():
        x,y,w,h=r['box'];c=np.array([x+w/2,y+h/2,1]);s=[]
        for f,(M,i) in r['m'].items():
            M=np.array(M);q=M@c;q/=q[2];e=M@(c+[10,0,0]);e/=e[2]; sc=np.hypot(*(e-q)[:2])/10; s.append(f"{f}:{q[0]:.0f},{q[1]:.0f},x{sc:.3f},{np.degrees(np.arctan2((e-q)[1],(e-q)[0])):.1f}({i})")
        print(n,r['ref'],' '.join(s))
