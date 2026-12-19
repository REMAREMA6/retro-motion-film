import json,numpy as np,os
L=lambda n:json.load(open(n)) if os.path.exists(n) else {}
bf,bx,ey,trk=L('ballfit.json'),L('ballfix.json'),L('eyes.json'),L('trk.json')
OUT="src/tracks.js"
ball={int(k):v[:5] for k,v in bf.items() if v}
ball.update({int(k):v[:5] for k,v in bx.items() if v and (276<=int(k)<=294 or 300<=int(k)<=308 or int(k) in(378,526) or 382<=int(k)<=428 or 820<=int(k)<=826)})
for f,(x,y,a,*b) in {172:(888,925,432),280:(1118,357,121),322:(-100,440,165),324:(250,300,165,190),326:(561,205,157),328:(800,215,133,130),370:(1025,236,128),372:(1020,170,125,122),374:(995,155,118),376:(974,180,117),378:(958,247,138,81),380:(957,238,104,113),430:(1745,65,175),744:(960,430,780,820),746:(960,540,1600),748:(960,540,1600),750:(1026,430,894),504:(1969,263,127),516:(-20,470,100)}.items(): ball[f]=[x,y,a,b[0] if b else a,0]
ball[250]=[(a+b)/2 for a,b in zip(ball[248],ball[252])]
for f in list(range(0,46,2))+list(range(174,184,2))+list(range(310,322,2))+list(range(506,516,2)): ball.pop(f,None)
eyes={int(k):[[e[0],e[1],e[3],e[4],e[5]] for e in v] for k,v in ey.items() if v}
def sh(f0,f1): # reuse offsets from the ball, scaled
    b0,b1=ball[f0],ball[f1];eyes[f1]=[[b1[0]+(e[0]-b0[0])*b1[2]/b0[2],b1[1]+(e[1]-b0[1])*b1[3]/b0[3],e[2]*b1[3]/b0[3],e[3]*b1[2]/b0[2],e[4]] for e in eyes[f0]]
for f in(300,302,304,306): sh(298,f)
eyes[280]=[[1124,378,56,22,10],[1128,420,56,22,10]]
def pair(cx,cy,L,W,t,gap): return [[cx-gap/2,cy+2,L,W,t],[cx+gap/2,cy-2,L,W,t]]
eyes[92]=pair(1004,292,40,14,84,32)
d0=ball[830];
for f,(x,y) in {820:(592,420),822:(576,448),824:(580,452),826:(584,428),828:(596,428)}.items(): eyes[f]=pair(x,y,34,13,76,32)
if 248 in eyes and 252 in eyes: eyes[250]=[[(a+b)/2 for a,b in zip(p,q)] for p,q in zip(eyes[248],eyes[252])]
lets={}
for n in('let_s2.json','let_s34.json','let_px.json'): lets.update(L(n))
rnd=lambda v,n=1:[round(float(x),n) for x in v]
T=dict(ball={f:rnd(ball[f]) for f in sorted(ball)},eyes={f:[rnd(e) for e in eyes[f]] for f in sorted(eyes)},
 comp={int(k):rnd(v[0],4) for k,v in L('comp_pose.json').items()},rays={int(k):v[:3] for k,v in L('rays.json').items() if v},
 let={n:{f:v for f,v in o.items()} for n,o in lets.items()},
 m={n:{f:[float('%.5g'%x) for r in m for x in r] for f,(m,i) in r['m'].items()} for n,r in trk.items()},mesh=L('comp_mesh.json'))
T.update(L('extra.json'))
with open(OUT,'w') as fo:
    fo.write("// Motion data: one value per drawing (even frames), measured on the source frames and then used as keyframes here.\n// ball: centre x, y, radius x, y, angle. eyes: two of x, y, length, width, tilt. comp: yaw, pitch, roll, x, y, scale.\n// rays: centre x, y, rotation. let: letter centre x, y and box axes a, b, c, d, then fit score. m: camera/object matrices against a reference frame.\n'use strict';\nconst T = {\n")
    for k,v in T.items():
        fo.write(f" {k}: {{\n")
        for a,b in v.items(): fo.write(f"  {json.dumps(str(a)) if not str(a).isdigit() else a}: {json.dumps(b,separators=(',',':'))},\n")
        fo.write(" },\n")
    fo.write("};\n")
print(os.path.getsize(OUT)//1024,'KB'); json.dump(dict(ball=ball,eyes=eyes),open('ball_clean.json','w'))
