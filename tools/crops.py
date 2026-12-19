import cv2,numpy as np,sys
# crops.py out x,y,w,h step cols outw dir frames...
out,r,step,cols,ow,d=sys.argv[1:7];x,y,w,h=map(int,r.split(','));step=int(step);cols=int(cols);z=int(ow)/w;T=[]
for f in sys.argv[7:]:
    I=cv2.imread(f'{d}/f{int(f):04d}.png')[y:y+h,x:x+w];J=cv2.resize(I,None,fx=z,fy=z,interpolation=cv2.INTER_AREA if z<1 else cv2.INTER_CUBIC)
    if step:
        for v in range((x//step+1)*step,x+w,step):
            p=int((v-x)*z);cv2.line(J,(p,0),(p,J.shape[0]),(255,0,255),1);cv2.putText(J,str(v),(p+1,J.shape[0]-3),0,.38,(0,0,255),1)
        for v in range((y//step+1)*step,y+h,step):
            p=int((v-y)*z);cv2.line(J,(0,p),(J.shape[1],p),(255,0,255),1);cv2.putText(J,str(v),(1,p-1),0,.38,(0,0,255),1)
    cv2.rectangle(J,(0,0),(44,18),(255,255,255),-1);cv2.putText(J,f,(3,14),0,.5,(0,0,200),2);T.append(J)
while len(T)%cols:T.append(np.zeros_like(T[0]))
cv2.imwrite(out,np.vstack([np.hstack(T[i:i+cols]) for i in range(0,len(T),cols)]))
