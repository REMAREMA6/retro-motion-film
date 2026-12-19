import sys
from PIL import Image,ImageDraw,ImageFont
# sheet.py out cols width f1,f2,... or a-b[-step]  [crop x,y,w,h]
out,cols,w,spec=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
crop=[int(v) for v in sys.argv[5].split(',')] if len(sys.argv)>5 else None
d=sys.argv[6] if len(sys.argv)>6 else 'all'
fr=[]
for p in spec.split(','):
    if '-' in p:
        q=[int(v) for v in p.split('-')]; fr+=range(q[0],q[1]+1,q[2] if len(q)>2 else 1)
    else: fr.append(int(p))
ft=ImageFont.truetype('C:/Windows/Fonts/consola.ttf',20)
ims=[]
for f in fr:
    im=Image.open(f'{d}/f{f:04d}.png').convert('RGB')
    if crop: im=im.crop((crop[0],crop[1],crop[0]+crop[2],crop[1]+crop[3]))
    h=round(im.height*w/im.width); im=im.resize((w,h),Image.LANCZOS)
    ImageDraw.Draw(im).rectangle((0,0,52,20),fill='white'); ImageDraw.Draw(im).text((2,0),str(f),font=ft,fill='red'); ims.append(im)
rows=-(-len(ims)//cols); S=Image.new('RGB',(cols*(w+4),rows*(h+4)),(255,0,255))
for i,im in enumerate(ims): S.paste(im,((i%cols)*(w+4),(i//cols)*(h+4)))
S.save(out)
