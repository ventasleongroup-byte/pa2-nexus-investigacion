"""Index loops: two numbered pedestals (Subtema 1-2 or 3-4, continuing the staircase) and a box hopping between them.
Usage: blender -b -P scene_idx.py -- 1 72 outdir samples scale variant(A|B)"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
VAR = ARGS[5] if len(ARGS) > 5 else 'A'
N = 72
FR = range(1, N + 2)
reset(); sc = setup(res=(600, 450))
camera((0, -13.5, 2.6), (0, 0, 2.25), 50)
lights(key=(-4, -7, 8), strength=1000)
ground()
HS = (0.9, 1.5) if VAR == 'A' else (1.9, 2.5)
NUM = ('1', '2') if VAR == 'A' else ('3', '4')
XS = (-1.7, 1.7); W, D = 2.6, 2.2
for i in range(2):
    prim('cube', 'ped', (XS[i], 0, HS[i] / 2), (W / 2, D / 2, HS[i] / 2), m=M('st'), bevel=0.08)
    text3d(NUM[i], 1.0, (XS[i], -D / 2 - 0.015, HS[i] - 0.62), M('paper'), extrude=0.03)
S = 1.0
hero = Box('hero', S, 'or', loc=(XS[0], 0.1, HS[0]))
tops = [Vector((XS[i], 0.1, HS[i])) for i in range(2)]
seg = [(10, 26, 0, 1, 1.1), (44, 62, 1, 0, 1.3)]
def pos(t):
    for s, e, a, b, ap in seg:
        if s <= t < e:
            u = (t - s) / (e - s)
            p = tops[a].lerp(tops[b], smoothstep(u) * 0.3 + u * 0.7)
            p.z = tops[a].z + (tops[b].z - tops[a].z) * smoothstep(u) + ap * 4 * u * (1 - u)
            return p
    t = t % N
    return tops[1].copy() if 26 <= t < 44 else tops[0].copy()
for f in FR:
    t = f - 1
    hero.root.location = pos(t)
    sq = 1.0
    for s, e, a, b, ap in seg:
        if s - 6 <= t < s: sq = 1 - 0.16 * math.sin(math.pi * (t - (s - 6)) / 12)
        if e <= t < e + 6: sq = 1 - 0.2 * math.sin(math.pi * (t - e) / 6)
    if 0 <= t < 6 or t >= N - 0: pass
    hero.root.scale = (1 / math.sqrt(sq), 1 / math.sqrt(sq), sq)
    hero.root.keyframe_insert('location', frame=f); hero.root.keyframe_insert('scale', frame=f)
hero.blink(FR, 1, N, 0.4)
render(N)
