import sys;sys.path.insert(0,'tools')
from fitlet import *
from mailglyphs import MAIL
def box(x0,y0,x1,y1): return [(x0+x1)/2,(y0+y1)/2,x1-x0,0,0,y1-y0]
g=G['x8'];J=[]
for k,b in {'S':(97,107,232,427),'O':(246,130,400,423),'R':(415,133,547,405),'T':(555,158,691,407)}.items(): J.append(('SORT_'+k,g[k[0]]['c'],box(*b),238,range(192,284,2),'white'))
for k,b in {'I':(1222,170,1262,375),'T':(1275,175,1394,392),'O':(1443,163,1576,405),'U':(1588,145,1708,407),'T2':(1718,140,1837,417)}.items(): J.append(('ITOUT_'+k,g[k[0]]['c'],box(*b),238,range(196,284,2),'white'))
for k,c in MAIL.items():
    P=np.array(c[0]);lo,hi=P.min(0),P.max(0)
    J.append(('MAIL_'+k,c,box(*lo,*hi),144,range({'R':116,'E':116,'A':116,'D':116,'T':120,'H':120,'E2':120}.get(k,124),174,2),'mail'))
if __name__=='__main__':
    R=go(J);json.dump(R,open('let_s34.json','w'))
    for n,o in R.items(): print(n,' '.join(f"{f}:{v[0]:.0f},{v[1]:.0f},{v[2]:.0f},{v[5]:.0f},{v[6]:.2f}" for f,v in o.items()))
