import sys
from PIL import Image,ImageDraw,ImageFont
# grid.py out frame x,y,w,h zoom step [dir]
o,f=sys.argv[1],int(sys.argv[2]); x,y,w,h=[int(v) for v in sys.argv[3].split(',')]; z=float(sys.argv[4]); st=int(sys.argv[5]); d=sys.argv[6] if len(sys.argv)>6 else 'all'
im=Image.open(f'{d}/f{f:04d}.png').convert('RGB').crop((x,y,x+w,y+h)).resize((int(w*z),int(h*z)),Image.LANCZOS)
D=ImageDraw.Draw(im,'RGBA');ft=ImageFont.truetype('C:/Windows/Fonts/consola.ttf',13)
for X in range((x+st-1)//st*st,x+w,st):
    p=(X-x)*z;D.line((p,0,p,im.height),fill=(255,0,255,110));D.rectangle((p,0,p+30,13),fill=(255,255,255,200));D.text((p+1,0),str(X),font=ft,fill=(200,0,0))
for Y in range((y+st-1)//st*st,y+h,st):
    p=(Y-y)*z;D.line((0,p,im.width,p),fill=(255,0,255,110));D.rectangle((0,p,30,p+13),fill=(255,255,255,200));D.text((1,p),str(Y),font=ft,fill=(200,0,0))
im.save(o)
