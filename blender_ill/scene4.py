import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
N = 96
FR = range(1, N + 2)
reset(); sc = setup()
camera((0, -16.5, 2.2), (0, 0, 2.1), 50)
lights(key=(-4, -7, 8), strength=1000)
ground()
XS = [-3.75, -1.25, 1.25, 3.75]; HS = [0.8, 1.5, 2.2, 2.9]; W, D = 2.0, 1.8
LBL = [['Control interno', 'y confiabilidad', 'de los registros'], ['Herramientas', 'digitales para', 'los inventarios'], ['Clasificación ABC', 'y control de', 'existencias'], ['Primeros pasos', 'digitales para', 'una mype']]
for i in range(4):
    prim('cube', 'bar', (XS[i], 0, HS[i] / 2), (W / 2, D / 2, HS[i] / 2), m=M('st'), bevel=0.07)
    for k, ln in enumerate(LBL[i]):
        text3d(ln, 0.19, (XS[i], -D / 2 - 0.012, HS[i] - 0.2 - k * 0.23), M('paper'), extrude=0.012)
S = 0.8
bx = Box('hero', S, 'or', loc=(XS[0], 0.1, HS[0]))
tops = [Vector((XS[i], 0.1, HS[i])) for i in range(4)]
seg = [(8, 22, 0, 1, 0.6), (30, 44, 1, 2, 0.6), (52, 66, 2, 3, 0.6), (76, 92, 3, 0, 1.0)]
def pos(f):
    t = f - 1
    for s, e, a, b, ap in seg:
        if s <= t < e:
            u = (t - s) / (e - s)
            p = tops[a].lerp(tops[b], smoothstep(u) * 0.35 + u * 0.65)
            p.z = tops[a].z + (tops[b].z - tops[a].z) * smoothstep(u) + ap * 4 * u * (1 - u) * 1.0
            return p, 1.0
    for s, e, a, b, ap in seg:
        if t >= e and (t < s + 99) and t < (seg[seg.index((s, e, a, b, ap)) + 1][0] if seg.index((s, e, a, b, ap)) + 1 < len(seg) else N + 5):
            return tops[b], e
    return tops[0], 0
for f in FR:
    t = f - 1
    p, last = pos(f)
    bx.root.location = p
    sq = 1.0
    for s, e, a, b, ap in seg:
        if s - 6 <= t < s: sq = 1 - 0.16 * math.sin(math.pi * (t - (s - 6)) / 6 / 2)
        if e <= t < e + 6: sq = 1 - 0.2 * math.sin(math.pi * (t - e) / 6)
        if s <= t < e: sq = 1 + 0.07 * math.sin(math.pi * (t - s) / (e - s))
    bx.root.scale = (1 / math.sqrt(sq), 1 / math.sqrt(sq), sq)
    bx.root.keyframe_insert('location', frame=f); bx.root.keyframe_insert('scale', frame=f)
bx.blink(FR, 1, N, 0.3)
render(N)
