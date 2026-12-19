# flat colour check: 48 px blocks that are flat in BOTH films at the same place (after averaging out dots), compared channel by channel
import cv2,numpy as np,json
from multiprocessing import Pool
SC=[('S1',0,45),('S2',46,103),('S3',104,173),('S4',174,279),('S5',280,319),('S6',320,333),('S7',334,371),('S8',372,431),('S9',432,509),('S10',510,535),('S11',536,633),('S12',634,665),('S13',666,749),('S14',750,871)]
def run(f):
    A,B=[cv2.imread(f'{d}/f{f:04d}.png').astype(np.float32) for d in('all','r')];o=[]
    for y in range(0,1056,24):
        for x in range(0,1896,24):
            a,b=A[y:y+24,x:x+24],B[y:y+24,x:x+24]
            if a.std((0,1)).max()<5 and b.std((0,1)).max()<5: o.append(np.abs(np.median(a,(0,1))-np.median(b,(0,1))).max())
    return f,o
if __name__=='__main__':
    with Pool(10) as p: R=dict(p.map(run,range(0,872,4)))
    out={}
    for n,a,b in SC:
        v=np.array([q for f in range(a-a%4,b+1,4) if f>=a for q in R[f]]);out[n]=[len(v),round(float((v<=8).mean()),3),float(np.median(v))];print(n,out[n])
    json.dump(out,open('colour.json','w'))
