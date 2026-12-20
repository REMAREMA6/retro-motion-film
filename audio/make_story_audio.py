"""Sound for the 60 s story ad. Layers: Piper voices, music, foley, meme-style stingers, ambience. Music and ambience duck under the voice.
run: python audio/make_story_vo.py <voices dir>  then  python audio/make_story_audio.py   (needs numpy, scipy, ffmpeg)"""
import numpy as np, os, wave, subprocess
from scipy import signal as S
SR = 48000; DUR = 60.0; N = int(DUR * SR); R = np.random.default_rng(7); PI = np.pi
H = os.path.dirname(os.path.abspath(__file__)); O = os.path.join(H, '..', 'out'); os.makedirs(O, exist_ok=True)
t = lambda s: np.arange(int(s * SR)) / SR
noise = lambda s: R.standard_normal(int(s * SR))
lp = lambda x, fc, o=2: S.sosfilt(S.butter(o, fc, 'low', fs=SR, output='sos'), x)
hp = lambda x, fc, o=2: S.sosfilt(S.butter(o, fc, 'high', fs=SR, output='sos'), x)
bp = lambda x, lo, hi, o=2: S.sosfilt(S.butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)
note = lambda n: 440 * 2 ** ((n - 69) / 12)
def add(o, i0, y):
    y = y[:max(0, len(o) - i0)]; o[i0:i0 + len(y)] += y
def bus(): return np.zeros((N, 2))
def put(buf, ts, x, g=1., pan=0.):
    i = int(ts * SR)
    if i >= N or i < 0: return
    x = x[:N - i]; buf[i:i + len(x), 0] += x * g * np.sqrt((1 - pan) / 2) * 1.414; buf[i:i + len(x), 1] += x * g * np.sqrt((1 + pan) / 2) * 1.414
def saw(f, T): return 2 * ((f * T) % 1) - 1
def reverb(x, rt=1.2, wet=.25):
    T = t(rt); ir = lp(noise(rt), 5500) * np.exp(-T * 6.9 / rt); ir /= np.sqrt((ir ** 2).sum()) + 1e-9; y = S.fftconvolve(x, ir)[:len(x) + len(ir) - 1]
    out = np.zeros(len(y)); out[:len(x)] = x; return out + wet * y
def sweep(s, f0, f1, q=1.6, env=None, blocks=14):
    T = t(s); n = noise(s); out = np.zeros(len(T)); w = len(T) / blocks
    for k in range(blocks):
        fc = f0 * (f1 / f0) ** (k / (blocks - 1)); c = (k + .5) * w; win = np.exp(-0.5 * ((np.arange(len(T)) - c) / (w * .8)) ** 2)
        lo = max(40, fc / q); out += win * bp(n, lo, min(SR / 2 - 100, max(lo * 1.6, fc * q)))
    return out * (env if env is not None else 1)
# ---------------- instruments ----------------
def kick(): T = t(.4); ph = 2 * PI * np.cumsum(46 + 130 * np.exp(-T * 30)) / SR; return np.tanh(1.6 * np.sin(ph)) * np.exp(-T * 7) + .25 * hp(noise(.4), 2500) * np.exp(-T * 140)
def clap():
    T = t(.28); e = np.exp(-T * 22) * .55
    for d in (0, .011, .023): e += (T >= d) * np.exp(-np.clip(T - d, 0, None) * 130) * .9
    return bp(noise(.28), 1100, 6500) * e * 1.3
def hat(op=False): T = t(.3 if op else .06); return hp(noise(len(T) / SR), 7500) * np.exp(-T * (14 if op else 95)) * .5
def snare(): T = t(.25); return (bp(noise(.25), 1500, 7000) * np.exp(-T * 24) + np.sin(2 * PI * 190 * T) * np.exp(-T * 40) * .6) * .8
def bass(n, s=.3): T = t(s); f = note(n); return lp(np.tanh(1.8 * np.sin(2 * PI * f * T) + .5 * saw(f, T)), 520) * np.exp(-T * 4.5) * .8
def pluck(n, s=.32, fc=3200): T = t(s); f = note(n); return lp(saw(f, T) + .5 * saw(f * 1.006, T), fc) * np.exp(-T * 9) * .32
def pad(notes, dur, att=.7, rel=.9, fc=1500, g=.3):
    T = t(dur + rel); o = np.zeros(len(T))
    for n in notes:
        for d in (-7, 0, 7): o += saw(note(n) * 2 ** (d / 1200), T)
    e = np.minimum(T / att, 1) * np.where(T < dur, 1, np.exp(-(T - dur) * 5 / rel)); return lp(o, fc) * e * g / len(notes)
def lead(n, s=.45, fc=2600): T = t(s); f = note(n) * (1 + .004 * np.sin(2 * PI * 5.5 * T) * np.minimum(T * 4, 1)); ph = 2 * PI * np.cumsum(f) / SR; return lp(np.sign(np.sin(ph)) * .5 + saw(f / 2 * 2, T) * .4, fc) * np.minimum(T / .01, 1) * np.exp(-T * 3.2) * .5
def bell(f, s=2., g=.3): T = t(s); return sum(a * np.sin(2 * PI * f * r * T) * np.exp(-T * d) for r, a, d in ((1, 1, 2.2), (2.76, .5, 3.5), (5.4, .25, 5), (8.93, .12, 7))) * g
def riser(s, f0=250, f1=7000): T = t(s); e = (T / s) ** 2.2; fq = f0 * (f1 / f0) ** (T / s); ph = 2 * PI * np.cumsum(fq) / SR; return (sweep(s, f0, f1, 1.8) * .5 + .25 * np.sin(ph)) * e
def whoosh(s=.5, f0=300, f1=6000):
    T = t(s); e = np.sin(PI * T / s) ** 2; lo = sweep(s, f0 * .3, f1 * .2, 1.6) * .9; mid = sweep(s, f0, f1, 1.5) * 1.0; top = hp(noise(s), 4000) * e * .15; return (lo + mid) * e + top
def impact(s=2.4, g=1.):
    T = t(s); sub = np.sin(2 * PI * np.cumsum(38 + 60 * np.exp(-T * 9)) / SR) * np.exp(-T * 1.6); thump = lp(noise(s), 380) * np.exp(-T * 9) * .9; click = hp(noise(.05), 2000); c = np.zeros(len(T)); c[:len(click)] = click * np.exp(-t(.05) * 80) * .5
    return reverb(np.tanh(1.3 * (sub + thump) + c), 1.6, .3)[:len(T) + SR] * g
def tick(f=1800, s=.06): T = t(s); return (hp(noise(s), 2500) * np.exp(-T * 200) + np.sin(2 * PI * f * T) * np.exp(-T * 150) * .6) * .6
def popui(f0=350): T = t(.13); fq = f0 + 900 * (T / .13) ** .6; x = np.sin(2 * PI * np.cumsum(fq) / SR) * np.exp(-T * 26) * .5; k = tick(2400, .03) * .3; x[:len(k)] += k; return x
def pageflip(): T = t(.22); g = lambda c, w: np.exp(-0.5 * ((T - c) / w) ** 2); return bp(noise(.22), 1500, 7500) * (.6 * g(.05, .03) + g(.12, .05)) * 1.2
def key(): T = t(.05); return hp(noise(.05), 3000) * np.exp(-T * 300) * .6 + np.sin(2 * PI * R.uniform(120, 170) * T) * np.exp(-T * 90) * .4
def pen(): T = t(.3); e = sum(np.exp(-0.5 * ((T - c) / .035) ** 2) for c in (.06, .14, .22)); return bp(noise(.3), 2000, 6500) * e * .6
def slide(f0=450, f1=1500, s=.4): T = t(s); fq = np.linspace(f0, f1, len(T)) * (1 + .01 * np.sin(2 * PI * 8 * T)); return np.sin(2 * PI * np.cumsum(fq) / SR) * np.sin(PI * T / s) ** .5 * .35
def zapfx(s=.5): T = t(s); return np.sign(np.sin(2 * PI * np.cumsum(120 + 90 * np.sin(2 * PI * 19 * T)) / SR)) * np.sin(PI * T / s) * .25 + whoosh(s, 800, 7000) * .4
def rumble(s): T = t(s); e = np.minimum(T / 1.2, 1) * np.exp(-np.clip(T - s * .6, 0, None) * 1.3); return (lp(noise(s), 150, 3) * 3 + lp(bp(noise(s), 300, 1800) * (1 + R.standard_normal(len(T)) * .4), 1200) * .5) * e
def wind(s): T = t(s); return lp(noise(s), 700) * (.5 + .5 * lp(noise(s), .6) * 6).clip(0, 1) * .5
def crickets(s):
    T = t(s); o = np.zeros(len(T))
    for f0, ph in ((4300, 0), (4650, .17)):
        gate = ((((T + ph) % .5) < .3) & ((((T + ph) % .5) % .09) < .045)).astype(float); o += np.sin(2 * PI * f0 * T) * lp(gate, 90) * .5
    return o * .35
def bird(): T = t(.35); o = np.zeros(len(T))
def birds(s):
    o = np.zeros(int(s * SR))
    for i in range(int(s * 3.5)):
        T = t(.18); f0 = R.uniform(2400, 4200); fq = f0 + 1500 * np.sin(2 * PI * R.uniform(10, 18) * T) * np.exp(-T * 6); x = np.sin(2 * PI * np.cumsum(fq) / SR) * np.sin(PI * T / .18) * .4; i0 = int(R.uniform(0, s - .3) * SR); add(o, i0, x)
    return o * .3
def sparkle(n=6, s=1.5):
    o = np.zeros(int(s * SR))
    for i in range(n): b = bell(R.choice([2093, 2637, 3136, 3951, 4699]), .9, .25); i0 = int(R.uniform(0, s - .8) * SR); add(o, i0, b)
    return o
# ---- memes (own synthesis, not samples) ----
def vineboom(): T = t(1.8); fq = 44 + 80 * np.exp(-T * 14); x = np.tanh(3.2 * np.sin(2 * PI * np.cumsum(fq) / SR)) * np.exp(-T * 2.2) + lp(noise(1.8), 500) * np.exp(-T * 26) * .8 + .2 * np.sin(2 * PI * np.cumsum(fq * 2.01) / SR) * np.exp(-T * 6); return reverb(x, .9, .22)
def airhorn():
    o = np.zeros(int(1.6 * SR))
    for st, L in ((0, .24), (.3, .24), (.6, .85)):
        T = t(L); x = np.zeros(len(T))
        for f in (466, 587, 698): fq = f * (1 + .006 * np.sin(2 * PI * 6 * T)); ph = 2 * PI * np.cumsum(fq) / SR; x += np.tanh(3 * np.sin(ph)) + .5 * np.tanh(3 * np.sin(2 * ph))
        e = np.minimum(T / .012, 1) * np.minimum((L - T) / .07, 1); y = bp(x, 380, 5500) * e * .35; i0 = int(st * SR); add(o, i0, y)
    return reverb(o, .6, .2)
def recordscratch(): T = t(.62); fq = 700 * np.exp(-T * 4.2) + 40; x = saw(1, np.cumsum(fq) / SR) * .5 + bp(noise(.62), 500, 4500) * .8; return x * (1 + .6 * np.sin(2 * PI * 16 * T)) * np.minimum(T / .01, 1) * np.exp(-np.clip(T - .35, 0, None) * 9) * .55
def sadtrombone():
    o = np.zeros(int(2.4 * SR))
    for st, L, f, last in ((0, .4, 233, 0), (.46, .4, 220, 0), (.92, .4, 208, 0), (1.38, 1.0, 196, 1)):
        T = t(L); fq = f * (1 + (.012 * np.sin(2 * PI * 6 * T) * np.minimum(T * 3, 1) if last else .003 * np.sin(2 * PI * 5 * T))) * (2 ** (-np.clip(T - .5, 0, None) * .1) if last else 1); ph = 2 * PI * np.cumsum(fq) / SR
        x = sum(np.sin(h * ph) / h ** .8 for h in range(1, 10)); x = lp(x, 1300); e = np.minimum(T / .07, 1) * np.minimum((L - T) / .06, 1) * (1 - .3 * (1 - np.sin(2 * PI * 6.5 * T)) * (1 if last else 0)); y = x * e * .22; i0 = int(st * SR); add(o, i0, y)
    return reverb(o, .6, .15)
def kaching(): T = t(1.0); ring = bell(2093, 1.0, .35) + bell(3136, 1.0, .25) + bell(4186, 1.0, .12); chunk = lp(noise(1.0), 1800) * np.exp(-T * 55) * .7 + np.sin(2 * PI * 170 * T) * np.exp(-T * 45) * .5; return ring * np.minimum(T / .004, 1) + chunk
def cheer(s=4.5):
    T = t(s); e = np.minimum(T / .9, 1) * np.exp(-np.clip(T - s * .45, 0, None) * 1.1); base = bp(noise(s), 350, 3600) * (.55 + .45 * lp(noise(s), 14) * 4).clip(0, 1.6) * e; o = base * 1.1
    for _ in range(110):
        c = R.uniform(0, s * .85); k = bp(noise(.05), 1600, 5200) * np.exp(-t(.05) * 110) * R.uniform(.2, .7) * e[min(int(c * SR), len(e) - 1)]; i0 = int(c * SR); add(o, i0, k)
    for _ in range(5): c = R.uniform(.3, 1.6); w = slide(R.uniform(450, 700), R.uniform(800, 1100), .5) * .5 * e[int(c * SR)]; i0 = int(c * SR); add(o, i0, w)
    return o * .8
# ---------------- voices ----------------
def loadvo(k, pitch=1.0):
    with wave.open(os.path.join(O, 'vo', k + '.wav')) as w: x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(float) / 32768; sr = w.getframerate()
    x = S.resample_poly(x, 320, 147) if sr == 22050 else x
    if pitch != 1.0: x = S.resample_poly(x, int(100 / pitch), 100)
    x = hp(x, 80); x = x + .35 * bp(x, 2500, 6000); x /= np.abs(x).max() + 1e-9
    env = lp(np.abs(x), 18); x = x * (.55 / np.maximum(env, .08)) ** .35  # gentle levelling
    x = np.tanh(1.2 * x / np.abs(x).max()); return reverb(x, .55, .1) * .95
VO = [('n1', 1.0), ('n2', 4.3), ('b1', 7.0), ('n3', 8.6), ('b2', 10.6), ('n4', 13.6), ('n5', 18.6), ('n6', 22.55), ('b3', None), ('n7', 28.5), ('n8a', 30.9), ('n8b', 32.9), ('n8c', 35.15), ('n9', 40.6), ('n10a', 44.2), ('n10b', 47.6), ('n11', 50.5), ('n12', 55.0)]
vo = bus(); vox = {}
for k, ts in VO:
    p = os.path.join(O, 'vo', k + '.wav')
    if not os.path.exists(p): print('missing', k); continue
    x = loadvo(k, .86 if k.startswith('b') else 1.0); vox[k] = x
    if ts is None: # Ball: land the second word ("Today") on the hit at 26.3 s
        e = lp(np.abs(x), 30); gap = np.where(e < .02 * e.max())[0]; gap = gap[(gap > .25 * SR)]; on = (gap[-1] / SR if len(gap) else .8); ts = 26.3 - on - .02
    put(vo, ts, x, 1.0, 0)
# fix the two split lines of n8 if the merged file is used
# ---------------- music ----------------
mus = bus(); CH = [(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [60, 64, 69]), (41, [60, 65, 69])]  # C G Am F
def groove(t0, t1, bpm, chords, kick_on=True, clap_on=True, hats=1, arp=True, bass_on=True, leadm=False, seed=0):
    beat = 60 / bpm; k = 0
    while t0 + k * beat < t1 - 1e-6:
        ts = t0 + k * beat; bar = int(k // 4); root, tri = chords[bar % len(chords)]
        if kick_on: put(mus, ts, kick(), .8)
        if clap_on and k % 2: put(mus, ts, clap(), .32)
        if hats: 
            put(mus, ts + beat / 2, hat(), .2, .25)
            if hats > 1: put(mus, ts + beat / 4, hat(), .1, -.25); put(mus, ts + 3 * beat / 4, hat(), .1, .25)
        if bass_on: put(mus, ts, bass(root), .55); put(mus, ts + beat * .75, bass(root + 12), .35)
        if arp:
            for h in range(2): put(mus, ts + h * beat / 2, pluck(tri[(k * 2 + h) % 3] + 12), .22, (-.4, .4)[h % 2])
        if leadm and k % 2 == 0: put(mus, ts, lead(tri[(k // 2) % 3] + 24, beat * 1.8), .3, .1)
        k += 1
# A: night, sparse
for i, (a, b, c) in enumerate(((0, 6.5, [45, 52, 57, 60]), (6.5, 10.6, [41, 48, 52, 57]), (10.6, 13.6, [45, 52, 57]))): put(mus, a, pad(c, b - a, 1.0, 1.2, 1100, .5), .55 if i < 2 else .35, -.1)
for i in range(14): put(mus, 2.6 + i * .8, pluck([69, 72, 76, 72][i % 4] - (0 if i < 8 else 5), .5, 2200), .16 * (1 if i < 8 else .7), (-.3, .3)[i % 2])
put(mus, 4.6, bell(1568, 1.6, .3), .5, .2); put(mus, 4.6, bell(2093, 1.2, .2), .4, -.2)
# C: meanwhile, cheeky groove 128 bpm (A minor feel), until the dust scene
groove(13.1, 18.4, 128, [(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [55, 60, 64]), (43, [55, 59, 62])], kick_on=False, hats=1)
for k in range(10): put(mus, 13.1 + k * .46875 * 2 + .46875, kick(), .45)
# D: dust, lonely
for i, n in enumerate((69, 64, 60, 57, 64, 60)): put(mus, 18.6 + i * .6, pluck(n, .7, 1800), .2, (-.3, .3)[i % 2])
put(mus, 18.5, pad([45, 52], 3.3, 1.0, .5, 700, .4), .4)
# E: hype from the scratch
groove(22.5, 35.8, 120, CH, hats=1, arp=True)
for i in range(8): put(mus, 28.5 + i * .5 - 28.5 + 28.5, hat(), 0)  # placeholder keeps grid explicit
put(mus, 34.4, snare(), .0)
for i, d in enumerate(np.linspace(0, 1.4, 12)): put(mus, 34.4 + d, snare(), .15 + .25 * i / 12)
put(mus, 34.4, riser(1.5, 300, 8000), .6)
# F: after the click: riser, countdown, drop
put(mus, 36.3, riser(3.1, 200, 9000), .7)
for i, ts in enumerate((38.6, 38.85, 39.1)): put(mus, ts, tick(1200 + 500 * i, .06), 1.1)
groove(39.5, 49.0, 120, CH, hats=2, arp=True, leadm=True)
put(mus, 41.6, pad([60, 64, 67, 72], 3.5, .05, 1.0, 2400, .6), .6)
# H/I: outro warm, then logo
groove(49.0, 50.0, 120, CH, hats=1, clap_on=False, arp=False)
for i, (r, tri) in enumerate(CH[:2]): put(mus, 50.0 + i * 2, pad([r + 12] + tri, 2.0, .5, .8, 1800, .6), .6)
for i, n in enumerate((72, 76, 79, 84, 79, 76, 72, 67)): put(mus, 50.2 + i * .5, bell(note(n), 1.6, .2), .35, (-.4, .4)[i % 2])
put(mus, 54.4, pad([48, 55, 60, 64, 67, 72], 4.5, .1, 1.2, 2600, .8), .8); put(mus, 54.4, bass(36, 2.0), .6)
for i, n in enumerate((84, 88, 91, 96)): put(mus, 54.5 + i * .12, bell(note(n), 2.2, .22), .5, (-.5, .5)[i % 2])
# ---------------- foley + stingers ----------------
sfx = bus()
for i in range(7): put(sfx, .4 + i * .8, tick(1800 if i % 2 == 0 else 1100), .35)            # clock in the night room
for i in range(14): put(sfx, 6.6 + i * .12 + (i // 7) * .5, pageflip(), .22 + .05 * (i % 3), R.uniform(-.5, .5))  # pages falling past tomorrow
for ts in (7.0, 8.6, 10.6): put(sfx, ts, popui(300), .8)
put(sfx, 8.33, pen(), .8); put(sfx, 10.4, pen(), .7)
put(sfx, 11.45, sadtrombone(), .9)                                                         # meme: sad trombone on "someday"
put(sfx, 13.0, whoosh(.6, 300, 7000), .9); put(sfx, 13.1, popui(420), .8)
for d in (0, 10, 4, 14, 2, 20, 36): put(sfx, 13.0 + d / 24, whoosh(1.1, 200, 5000), .28, R.uniform(-.7, .7))
put(sfx, 15.5, airhorn(), .8); put(sfx, 15.5, vineboom(), .9)                              # meme: air horn + boom on "SHIPPED"
put(sfx, 18.4, whoosh(.5, 1200, 150), .7)
for i in range(7): put(sfx, 18.5 + i * .33, pageflip(), .09)
put(sfx, 18.6 + 0, lp(noise(3.3), 400) * .05, 1)
put(sfx, 19.4, crickets(2.7), .7, .1)                                                      # meme: awkward crickets
put(sfx, 22.0, recordscratch(), 1.0)                                                       # meme: record scratch
put(sfx, 23.2, popui(320), .7); put(sfx, 23.6, popui(400), .7); put(sfx, 24.7, pen(), .8)
put(sfx, 23.4, slide(500, 1600, .35), .6)
for i in range(9): put(sfx, 24.5 + i * .09, tick(R.uniform(900, 2200), .03) * (R.random() > .4), .5)  # bulb flicker buzz
put(sfx, 25.0, bell(1568, 1.4, .3), .6); put(sfx, 25.9, riser(.4, 800, 6000), .6)
put(sfx, 26.3, impact(2.4), 1.0); put(sfx, 26.3, whoosh(.5, 200, 5000), .8)
put(sfx, 28.75, popui(380), .6); put(sfx, 29.33, whoosh(.5, 200, 3000), .7)
for ts in (31.0, 31.17, 32.83, 32.9, 32.97, 34.33): put(sfx, ts, popui(300 + R.uniform(0, 160)), .6)
for ts in (30.8, 32.8, 34.75): put(sfx, ts, popui(500), .7)
for ts in np.arange(31.5, 34.1, .09): put(sfx, ts, key(), .5 * R.uniform(.6, 1), R.uniform(-.3, .3))
put(sfx, 35.8, lp(noise(.2), 200) * 0, 0)
put(sfx, 36.0, tick(2600, .03), 1.1); put(sfx, 36.07, tick(2000, .03), .8); put(sfx, 36.1, bell(2093, 1.0, .3), .7); put(sfx, 36.1, sparkle(5, 1.4), .6)
put(sfx, 37.85, whoosh(.55, 300, 6000), .8)
put(sfx, 39.4, zapfx(.8), .9); put(sfx, 39.4, impact(2.2), .9); put(sfx, 39.4, rumble(5.0), 1.0); put(sfx, 39.7, whoosh(2.4, 150, 4000), .6)
put(sfx, 41.6, impact(2.0), .9); put(sfx, 41.6, sparkle(8, 2.0), .7)
for i, ts in enumerate(np.arange(44.5, 46.45, .1)): put(sfx, ts, tick(1500 + 25 * i, .04), .5)
put(sfx, 46.55, kaching(), .8)                                                             # meme: cash register
for i, ts in enumerate(np.arange(47.6, 48.9, .08)): put(sfx, ts, tick(1700 + 40 * i, .04), .5)
put(sfx, 48.95, kaching(), .9); put(sfx, 49.0, cheer(5.0), .9); put(sfx, 49.15, sparkle(12, 2.5), .7)  # crowd
put(sfx, 53.55, whoosh(.5, 300, 6000), .8)
put(sfx, 54.5, impact(2.8, .8), .9); put(sfx, 54.5, bell(2093, 2.5, .35), .6)
for i in range(14): put(sfx, 55.17 + i * 2 / 24, tick(2000 + 60 * i, .03), .4)
put(sfx, 56.2, sparkle(7, 3.0), .6)
amb = bus(); put(amb, 0, lp(noise(13.6), 260) * .18, 1); put(amb, 0, hp(lp(noise(13.6), 900), 120) * .02, 1)
put(amb, 18.4, wind(3.8), .8); put(amb, 38.4, wind(3.0), .5); put(amb, 41.0, wind(8), .5); put(amb, 50.3, birds(4.2), .8)
# ---------------- mix ----------------
mono = vo.mean(axis=1); env = lp(np.abs(mono), 7); env /= np.percentile(env[env > 1e-4], 92); env = np.clip(lp(env, 6), 0, 1)
duck = lambda amt: (1 - amt * env)[:, None]
m = vo * 1.0 + mus * .5 * duck(.5) + sfx * .72 * duck(.18) + amb * .6 * duck(.6)
m = np.tanh(m * .9); m[-int(.5 * SR):] *= np.linspace(1, 0, int(.5 * SR))[:, None]
r = os.path.join(O, 'story_raw.wav')
with wave.open(r, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(m, -1, 1) * 32767).astype(np.int16).tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', r, '-af', 'loudnorm=I=-15:TP=-1.5:LRA=9', '-ar', str(SR), os.path.join(O, 'story.wav')], check=True); os.remove(r); print('wrote out/story.wav')
