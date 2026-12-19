import cv2,numpy as np,sys
D=sys.argv[1]
def lab(I,t): cv2.rectangle(I,(0,0),(14+len(t)*17,34),(20,20,20),-1);cv2.putText(I,t,(6,25),0,.8,(255,255,255),2,cv2.LINE_AA);return I
def get(d,f,w): return cv2.resize(cv2.imread(f'{d}/f{f:04d}.png'),(w,w*9//16),interpolation=cv2.INTER_AREA)
def pair(f,w=960): return np.hstack([lab(get('all',f,w),f'source f{f}'),lab(get('r',f,w),f'rebuild f{f}')])
def sheet(fr,p,cols,fn):
    T=[fn(f) for f in fr]
    while len(T)%cols:T.append(np.zeros_like(T[0]))
    cv2.imwrite(p,np.vstack([np.hstack(T[i:i+cols]) for i in range(0,len(T),cols)]),[1,88])
SC=[('S01',0,45),('S02',46,103),('S03',104,173),('S04',174,279),('S05',280,319),('S06',320,333),('S07',334,371),('S08',372,431),('S09',432,509),('S10',510,535),('S11',536,633),('S12',634,665),('S13',666,749),('S14',750,871)]
for n,a,b in SC:
    m=(a+b)//2;m-=m%2;sheet([a+a%2,m,b-b%2],f'{D}/comparison/{n}_first_middle_last.jpg',1,pair)
TR=[('T01_computer_burst_f042-052',42,52),('T02_dive_through_screen_f092-108',92,108),('T03_envelope_match_f166-182',166,182),('T04_dissolve_wall_to_night_f278-292',278,292),('T05_circle_wipes_portal_f316-336',316,336),('T06_light_line_wipe_f350-364',350,364),('T07_pan_to_wheel_f362-378',362,378),('T08_title_written_by_light_f378-392',378,392),('T09_whip_to_street_f418-438',418,438),('T10_headlight_to_coin_f496-514',496,514),('T11_night_falls_f524-538',524,538),('T12_zoom_cut_to_field_f624-638',624,638),('T13_cut_to_lake_f656-670',656,670),('T14_ball_fills_lens_f736-756',736,756),('T15_melt_to_lockup_f802-828',802,828)]
for n,a,b in TR: sheet(range(a,b+1,2),f'{D}/comparison/{n}.jpg',2,lambda f:pair(f,640))
W=[int(x) for x in open('score.txt').read().split('worst20 [')[1].split(']')[0].split(',')];sheet(W,f'{D}/comparison/worst_20_frames.jpg',2,lambda f:pair(f,640))
