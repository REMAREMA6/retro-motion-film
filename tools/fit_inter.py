import sys;sys.path.insert(0,'tools')
from fitlet import *
def box(x0,y0,x1,y1): return [(x0+x1)/2,(y0+y1)/2,x1-x0,0,0,y1-y0]
g=G['x8'];J=[]
B={'E':(85,265,200,573),'V':(205,265,337,550),'E2':(340,290,450,555),'R':(458,285,565,533),'Y':(568,305,706,533)}
for k,b in B.items(): J.append(('EVERY_'+k,g[k[0]]['c'],box(*b),72,range(46,102,2),'white'))
B={'M':(1222,342,1335,507),'O':(1344,328,1430,502),'R':(1442,335,1516,515),'N':(1528,312,1615,505),'I':(1623,328,1646,523),'N2':(1658,318,1742,525),'G':(1752,315,1840,535)}
for k,b in B.items(): J.append(('MORN_'+k,g[k[0]]['c'],box(*b),72,range(52,102,2),'white'))
if __name__=='__main__':
    R=go(J);json.dump(R,open('let_s2.json','w'))
    for n,o in R.items(): print(n,' '.join(f"{f}:{v[0]:.0f},{v[1]:.0f},{v[2]:.0f},{v[5]:.0f},{v[6]:.2f}" for f,v in o.items()))
