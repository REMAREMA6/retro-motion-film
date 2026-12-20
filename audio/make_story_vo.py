"""Voices for the story ad, synthesised with Piper. Narrator: en_US-ryan-high. Ball: en_US-amy-medium (pitched down in the mix).
run: python audio/make_story_vo.py <dir with the two unpacked voice folders> """
import sys, os, wave
from piper import PiperVoice, SynthesisConfig
V = sys.argv[1] if len(sys.argv) > 1 else '/tmp/voices'; O = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'out', 'vo'); os.makedirs(O, exist_ok=True)
def load(n): d = os.path.join(V, n); return PiperVoice.load(os.path.join(d, n.replace('vits-piper-', '') + '.onnx'), config_path=os.path.join(d, n.replace('vits-piper-', '') + '.onnx.json'))
ryan, amy = load('vits-piper-en_US-ryan-high'), load('vits-piper-en_US-amy-medium')
LINES = [('n1', 'ryan', "It was a Tuesday night when Ball had the idea."), ('n2', 'ryan', "A big one."), ('b1', 'amy', "Tomorrow."), ('n3', 'ryan', "Then, next week."), ('b2', 'amy', "Someday."),
 ('n4', 'ryan', "Meanwhile... everyone else was launching."), ('n5', 'ryan', "Months passed. The idea gathered dust."), ('n6', 'ryan', "Then, one ordinary Tuesday, Ball got tired of someday."), ('b3', 'amy', "Okay. Today."),
 ('n7', 'ryan', "He opened Launchly."), ('n8a', 'ryan', "Picked a layout."), ('n8b', 'ryan', "Dropped in his words."), ('n8c', 'ryan', "Clicked once."), ('n9', 'ryan', "And just like that... it was live."),
 ('n10a', 'ryan', "By dinner, a hundred people had visited."), ('n10b', 'ryan', "By Friday, ten thousand."), ('n11', 'ryan', "Turns out, someday was just a day."), ('n12', 'ryan', "Ship it today.")]
for k, who, text in LINES:
    v = ryan if who == 'ryan' else amy; cfg = SynthesisConfig(length_scale=1.08 if who == 'ryan' else 1.0, noise_scale=.6, noise_w_scale=.7)
    with wave.open(os.path.join(O, k + '.wav'), 'wb') as w: v.synthesize_wav(text, w, syn_config=cfg)
    with wave.open(os.path.join(O, k + '.wav')) as w: print(k, round(w.getnframes() / w.getframerate(), 2), 's')
