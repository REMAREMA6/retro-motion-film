import json
R=json.load(open('hands.json'))
def put(k,d):
    for f,v in d.items(): R[k][str(f)]=v
put('s1',{40:[1000,715,13.2,-50,0,0],42:[925,650,13.2,-47,0,0],48:[1455,1010,13,-5,0,0]})
put('s3',{118:[1540,1058,11.2,-16,0,0],156:[1518,946,12,0,0,0]})
put('s4B',{210:[730,1012,9.4,44,1,0],212:[690,1072,9.4,48,1,0]})
put('s4OL',{216:[325,1028,9.6,42,1,0]});put('s4OR',{218:[1596,1058,9.6,-41,0,0]})
put('s4L3',{260:[596,1052,9.8,41,1,0]});put('s4R3',{260:[1362,1068,9.6,-41,0,0]})
put('s5',{318:[1118,722,21.5,-8,0,0]})
H=dict(s1=R['s1'],s3=R['s3'],s5=R['s5'])
B,P,O='BL[3]','PU[5]','OR[2]'
s4=[]
for k,c in (('s4OL',O),('s4B',B),('s4OR',O),('s4P',P),('s4B2',B),('s4P2',P),('s4L3',O),('s4R3',P)): s4.append((k,c,R[k]))
env={}
E=json.load(open('env4.json'))
miss={222:[['O',416,950,163,110,9]],224:[['O',1516,952,162,108,-8]],206:[['B',752,930,158,108,-14]],250:[['O',283,705,202,136,-17],['P',96,716,192,130,-20]],
 252:[['P',1612,724,216,146,12],['B',1806,752,206,138,17],['B',692,1054,164,110,-8]],254:[['P',112,1066,192,132,-6]],256:[['P',111,1048,192,132,-8],['B',1834,1066,208,138,4]],
 260:[['P',108,962,192,132,-12],['B',1828,1016,206,138,10]],262:[['P',107,944,192,132,-12],['B',1826,934,206,138,15]],264:[['P',105,938,192,131,-12],['B',1824,898,206,138,17]],258:[],248:[]}
SZ={'226':[['O',752,560,134,92,-2]]}
for f in range(176,286,2):
    l=[[e[0],*[round(v,1) for v in e[1:6]],e[6],e[7]] for e in E.get(str(f),[])]
    for m in miss.get(f,[])+SZ.get(str(f),[]): l.append([*m,0,.03])
    if l: env[f]=l
j=lambda v:json.dumps(v,separators=(',',':'))
W="src/hands.js"
with open(W,'w') as o:
    o.write("// Pointing hand, one pose per drawing: fingertip x, y, grid step u (px), rotation (deg), mirrored 0/1, fit score (0 = read by eye).\n'use strict';\nconst HANDS = {\n")
    for k,v in H.items(): o.write(f" {k}: {{\n"+''.join(f"  {f}: {j(p)},\n" for f,p in sorted(v.items(),key=lambda t:int(t[0])))+" },\n")
    o.write(" s4: [\n"+''.join(f"  {{ who: '{k}', cuff: {c}, at: {{ {', '.join(f'{f}: {j(p)}' for f,p in sorted(v.items(),key=lambda t:int(t[0])))} }} }},\n" for k,c,v in s4)+" ],\n};\n")
    o.write("// Scene 4 envelopes: seal colour, centre x, y, width, height, rotation, seal offset from centre (share of width, height)\nconst MAIL4 = {\n"+''.join(f" {f}: {j(v)},\n" for f,v in env.items())+"};\n")
