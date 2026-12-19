import cv2,numpy as np,sys
# cmp.py out cols width frames... : source left, rebuild right
S='./'
out,cols,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);T=[]
for f in sys.argv[4:]:
    f=int(f);a=cv2.imread(S+f'all/f{f:04d}.png');b=cv2.imread(S+f'r/f{f:04d}.png')
    if b is None: b=np.zeros_like(a)
    h=w*9//16;p=np.hstack([cv2.resize(a,(w,h),interpolation=cv2.INTER_AREA),cv2.resize(b,(w,h),interpolation=cv2.INTER_AREA)]);cv2.rectangle(p,(0,0),(60,22),(255,255,255),-1);cv2.putText(p,str(f),(4,17),0,.6,(0,0,220),2);T.append(p)
while len(T)%cols: T.append(np.zeros_like(T[0]))
cv2.imwrite(S+out,np.vstack([np.hstack(T[i:i+cols]) for i in range(0,len(T),cols)]))
