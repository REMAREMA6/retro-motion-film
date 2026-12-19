import sys;sys.path.insert(0,'tools')
from fitlet import *
sl=json.load(open('slots.json'));J=[]
spec=dict(signA=(338,range(328,356,2),'cream'),titleB=(394,range(384,430,2),'green'),signB=(394,range(384,430,2),'lite'),fast0=(492,range(470,506,2),'white'),fast1=(492,range(476,506,2),'white'),fast2=(492,range(482,506,2),'amber'),stat0=(586,range(536,632,2),'white'),stat1=(586,range(546,632,2),'amber'),stat2=(586,range(554,632,2),'amber'),stat3=(586,range(566,632,2),'white'))
for k,(ref,fr,kind) in spec.items():
    for ch,i,cs in sl[k]:
        P=np.concatenate([np.array(c) for c in cs]);lo,hi=P.min(0),P.max(0);c=(lo+hi)/2
        J.append((f'{k}_{i}',cs,[*c,hi[0]-lo[0],0,0,hi[1]-lo[1]],ref,list(fr),kind))
if __name__=='__main__':
    R=go(J);json.dump(R,open('let_px.json','w'))
    for n,o in R.items(): print(n,' '.join(f"{f}:{v[0]:.0f},{v[1]:.0f},{v[2]:.0f},{v[5]:.0f},{v[6]:.2f}" for f,v in o.items()))
