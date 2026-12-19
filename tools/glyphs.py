import json,math
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
def q(p0,p1,p2,n=6): return [((1-t)**2*p0[0]+2*t*(1-t)*p1[0]+t*t*p2[0],(1-t)**2*p0[1]+2*t*(1-t)*p1[1]+t*t*p2[1]) for t in [i/n for i in range(1,n+1)]]
def c3(a,b,c,d,n=8): return [tuple((1-t)**3*a[k]+3*t*(1-t)**2*b[k]+3*t*t*(1-t)*c[k]+t**3*d[k] for k in(0,1)) for t in [i/n for i in range(1,n+1)]]
def build(font,chars):
    gs=font.getGlyphSet();cm=font.getBestCmap();upm=font['head'].unitsPerEm;out={}
    for ch in chars:
        g=gs[cm[ord(ch)]];pen=DecomposingRecordingPen(gs);g.draw(pen);cs=[];cur=[]
        for op,a in pen.value:
            if op=='moveTo':cur=[a[0]]
            elif op=='lineTo':cur.append(a[0])
            elif op=='qCurveTo':
                pts=list(a);p0=cur[-1]
                for i in range(len(pts)-1):
                    p1=pts[i];p2=pts[i+1] if i==len(pts)-2 else ((pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2); cur+=q(p0,p1,p2);p0=p2
            elif op=='curveTo':cur+=c3(cur[-1],*a)
            elif op in('closePath','endPath'):
                if len(cur)>2:cs.append([[round(x/upm,4),round(-y/upm,4)] for x,y in cur]);cur=[]
        out[ch]=dict(w=round(g.width/upm,4),c=cs)
    return out
F={}
for nm,w in dict(x8=800,x6=600,x5=500).items():
    f=instantiateVariableFont(TTFont('inter.ttf'),dict(wght=w,slnt=0)); F[nm]=build(f,' ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789:-.%!&')
json.dump(F,open('glyphs.json','w'))
R="src/glyphs.js"
open(R,'w').write('// Letter outlines. Inter (SIL OFL) at weights 800, 600, 500, unit em, y down.\nconst GLYPHS='+json.dumps(F,separators=(',',':'))+';\n'); print({k:len(v) for k,v in F.items()})
