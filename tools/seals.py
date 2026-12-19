import cv2,numpy as np,json
C={'O':(5,92,235),'P':(246,64,138),'B':(244,133,23)}
O={}
for f in range(174,290,2):
    I=cv2.imread(f'all/f{f:04d}.png');o=[]
    for k,c in C.items():
        m=(np.abs(I.astype(int)-c).sum(2)<75).astype(np.uint8)
        n,l,s,ce=cv2.connectedComponentsWithStats(m)
        for i in range(1,n):
            x,y,w,h,a=s[i]
            if a<250 or a>9000 or max(w,h)/min(w,h)>1.45: continue
            r=np.sqrt(a/np.pi)
            if a/(np.pi*w*h/4)<.9 or a/(np.pi*w*h/4)>1.12: continue
            # envelope orientation: white region around the seal
            R=int(r*6);x0,y0=max(0,int(ce[i][0])-R),max(0,int(ce[i][1])-R);P=I[y0:y0+2*R,x0:x0+2*R];W=(P.min(2)>225).astype(np.uint8)
            o.append([k,round(ce[i][0]),round(ce[i][1]),round(r,1)])
    O[f]=o
json.dump(O,open('seals.json','w'))
for f,o in O.items(): print(f,' '.join(f"{k}{x},{y},{r}" for k,x,y,r in o))
