"""Source left, rebuild right, frame number on top, original sound. run: python tools/side_by_side.py (from the rebuild folder)"""
import subprocess,cv2,numpy as np
SRC,REB,OUT='reference.mp4','out/rebuild.mp4','out/side_by_side.mp4';W,B,N=1280,48,872
f='[0:v]scale=1280:720:flags=lanczos,setsar=1,format=yuv420p[a];[1:v]scale=1280:720:flags=lanczos,setsar=1,format=yuv420p[b];[a][b]hstack[p];[2:v]scale=out_color_matrix=bt709:out_range=tv,setsar=1,format=yuv420p[t];[t][p]vstack[v]'
p=subprocess.Popen(['ffmpeg','-v','error','-y','-i',SRC,'-i',REB,'-f','rawvideo','-pix_fmt','bgr24','-s',f'{2*W}x{B}','-r','24','-i','-','-filter_complex',f,'-map','[v]','-map','0:a:0','-c:a','copy','-r','24','-c:v','libx264','-preset','slow','-crf','16','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',OUT],stdin=subprocess.PIPE)
for i in range(N):
    I=np.full((B,2*W,3),18,np.uint8)
    for x,t in((20,'ORIGINAL'),(W+20,'REBUILD')): cv2.putText(I,t,(x,34),cv2.FONT_HERSHEY_SIMPLEX,1,(255,255,255),2,cv2.LINE_AA)
    for x in(W-320,2*W-320): cv2.putText(I,f'f{i:03d}  {i/24:05.2f} s',(x,34),cv2.FONT_HERSHEY_SIMPLEX,.9,(170,170,170),2,cv2.LINE_AA)
    p.stdin.write(I.tobytes())
p.stdin.close();print('ffmpeg',p.wait(),OUT)
