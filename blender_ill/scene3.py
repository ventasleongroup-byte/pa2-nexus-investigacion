import sys, os, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
N = 72
FR = range(1, N + 2)
reset(); sc = setup()
camera((0, -18, 2.7), (0, 0, 2.7), 50)
lights(key=(-5, -7, 8), strength=1000)
ground()
BX, BW, BD, BH = 2.7, 4.0, 1.8, 5.25
prim('cube', 'bld', (BX, 0, BH / 2), (BW / 2, BD / 2, BH / 2), m=M('dark'), bevel=0.06)
prim('cube', 'roof', (BX, 0, BH + 0.06), (BW / 2 + 0.1, BD / 2 + 0.1, 0.07), m=M('steel'), bevel=0.03)
prim('cube', 'door', (BX, -BD / 2 - 0.01, 0.4), (0.3, 0.02, 0.4), m=M('door'))
FY = -BD / 2 - 0.02
wins = []
for i in range(100):
    r, c = divmod(i, 10)
    x = BX - 1.7 + c * 0.378 + 0.17; z = BH - 0.55 - r * 0.4
    full = i < 86; half = i == 86
    prim('cube', 'w', (x, FY, z), (0.12, 0.012, 0.14), m=M('off'))
    if full or half:
        wd = 0.12 if full else 0.06
        ox = x if full else x - 0.06
        o = prim('cube', 'wl', (ox, FY - 0.012, z), (wd, 0.012, 0.14), m=M('glow'))
        wins.append((i, o, (wd, 0.012, 0.14)))
for i, o, sc0 in wins:
    on = 4 + i * 0.5
    for f, v in ((1, 0), (on - 0.01, 0), (on + 3, 1), (62, 1), (68, 0), (N + 1, 0)):
        o.scale = tuple(s * max(v, 0.001) for s in sc0); o.keyframe_insert('scale', frame=int(f) if f == 1 or f > 60 else f)
# pixel-art boxes
def pixbox(s=0.62):
    r = empty('pw', (0, 0, 0))
    prim('cube', 'pb', (0, 0, s * 0.43), (s / 2, s / 2, s * 0.43), parent=r, m=M('or'))
    prim('cube', 'pt', (0, 0, s * 0.87), (s * 0.09, s / 2 + 0.002, 0.01), parent=r, m=M('tape'))
    for sx in (-1, 1):
        prim('cube', 'pe', (sx * s * 0.2, -s / 2 - 0.01, s * 0.5), (s * 0.07, 0.012, s * 0.07), parent=r, m=M('ink'))
    return r
walk = [pixbox() for _ in range(4)]
A = Vector((-1.2, -1.9, 0)); Bp = Vector((BX, -BD / 2 - 0.25, 0))
for f in FR:
    for j, w in enumerate(walk):
        u = (((f - 1) / N) + j / 4.0) % 1.0
        p = A.lerp(Bp, u)
        p.z = abs(math.sin(u * math.pi * 16)) * 0.09
        sc = smoothstep(u / 0.06) * (1 - smoothstep((u - 0.9) / 0.1)) 
        w.location = p; w.scale = (max(sc, 0.001),) * 3
        w.keyframe_insert('location', frame=f); w.keyframe_insert('scale', frame=f)
render(N)
