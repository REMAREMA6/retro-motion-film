// node encode.mjs [framesDir] [out.mp4] [sound] [lastFrame] : turns the drawings into a 24 fps film, each drawing held for two frames
// sound: out/stand_in_mix.wav if it exists (see audio/make_audio.py), otherwise silent. Pass any .wav, or an .mp4 to copy its soundtrack untouched
import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process';
const [dir = 'out/frames', out = 'out/rebuild.mp4', snd = 'out/stand_in_mix.wav', last = '870'] = process.argv.slice(2);
const a = ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '12', '-c:v', 'png', '-i', '-']; if (fs.existsSync(snd)) a.push('-i', snd, '-map', '0:v:0', '-map', '1:a:0', ...(snd.endsWith('.mp4') ? ['-c:a', 'copy'] : ['-c:a', 'aac', '-b:a', '256k', '-shortest']));
a.push('-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-r', '24', '-c:v', 'libx264', '-preset', 'slow', '-crf', '14', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', out);
const p = spawn('ffmpeg', a, { stdio: ['pipe', 'inherit', 'inherit'] });
for (let f = 0; f <= +last; f += 2) { const b = fs.readFileSync(path.join(dir, `f${String(f).padStart(4, '0')}.png`)); if (!p.stdin.write(b)) await new Promise(r => p.stdin.once('drain', r)); }
p.stdin.end(); p.on('close', c => console.log(c ? 'ffmpeg stopped with ' + c : 'wrote ' + out));
