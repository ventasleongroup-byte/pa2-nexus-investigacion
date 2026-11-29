"""Natali (Contabilidad y Finanzas): platform with rising bars, a coin stack, a growth arrow and a spinning gold coin.
Usage: blender -b -P scene_aut_nat.py -- 1 72 outdir samples scale"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
N = 72
TAU = 2 * math.pi
reset(); sc = setup(res=(600, 600), bg=(0.0, 0.0, 0.0))
camera((5.6, -9.2, 5.2), (0, 0, 1.5), 36)
lights(key=(-4, -8, 9), strength=1500)

PLAT = mat('plat', hexc('#16293b'), 0.3, 0.5)
RIM = mat('rim', hexc('#4fc3f7'), 0.3, emit=hexc('#4fc3f7'), strength=2.4)
BAR = mat('bar', hexc('#4fc3f7'), 0.18, 0.2, coat=0.5)
BAR2 = mat('bar2', hexc('#2a8fc0'), 0.2, 0.2, coat=0.5)
GOLD = mat('gold', hexc('#f2c14e'), 0.16, 1.0)
ARW = mat('arw', hexc('#81c784'), 0.3, emit=hexc('#81c784'), strength=1.6)

root = empty('root')
prim('cylinder', 'plat', (0, 0, 0.1), (3.0, 3.0, 0.1), parent=root, m=PLAT, vertices=64, bevel=0.03)
prim('torus', 'rim', (0, 0, 0.21), (1, 1, 1), parent=root, m=RIM, major_radius=3.0, minor_radius=0.045, major_segments=96, minor_segments=8)
BASE = [(-1.5, 0.9, 1.0), (-0.6, 1.5, 1.9), (0.3, 2.1, 2.7), (1.2, 2.7, 3.5)]   # x, height, phase unused
bars = []
for i, (x, h, _) in enumerate(BASE):
    o = prim('cube', 'bar%d' % i, (x, 0.0, 0.2 + h / 2), (0.34, 0.34, h / 2), parent=root, m=BAR if i % 2 == 0 else BAR2, bevel=0.04)
    bars.append((o, x, h, i * 0.9))
# coin stack (front right)
for k in range(6):
    prim('cylinder', 'cs%d' % k, (1.6, -1.5, 0.2 + 0.1 + k * 0.17), (0.5, 0.5, 0.075), parent=root, m=GOLD, vertices=40, bevel=0.02)
# growth arrow segments above the bars
pts = [(-1.5, 0.0, 2.2), (-0.6, 0.0, 3.0), (0.3, 0.0, 3.6), (1.2, 0.0, 4.5)]
for a, b in zip(pts[:-1], pts[1:]):
    limb(a, b, 0.05, ARW, root)
prim('cone', 'head', (1.35, 0.0, 4.72), (0.17, 0.17, 0.3), rot=(0, math.radians(35), 0), parent=root, m=ARW, vertices=24)
# spinning coin
coin = empty('coin', (-2.1, -1.2, 1.9), root)
prim('cylinder', 'c', (0, 0, 0), (0.7, 0.7, 0.1), rot=(math.pi / 2, 0, 0), parent=coin, m=GOLD, vertices=48, bevel=0.02)
prim('torus', 'cr', (0, 0, 0), rot=(math.pi / 2, 0, 0), parent=coin, m=mat('cin', hexc('#c99a2e'), 0.3, 1.0), major_radius=0.52, minor_radius=0.035, major_segments=48, minor_segments=8)

os.makedirs(OUT, exist_ok=True)
for f in range(FIRST, LAST + 1):
    t = (f - 1) / N
    root.rotation_euler = (0, 0, math.sin(TAU * t) * 0.35)
    for o, x, h, ph in bars:
        hh = h * (1 + 0.13 * math.sin(TAU * t + ph))
        o.scale = (0.34, 0.34, hh / 2); o.location = (x, 0.0, 0.2 + hh / 2)
    coin.rotation_euler = (0, 0, TAU * t)
    coin.location = (-2.1, -1.2, 1.9 + math.sin(TAU * t) * 0.18)
    sc.frame_set(f); sc.render.filepath = os.path.join(OUT, 'f%03d.png' % f)
    bpy.ops.render.render(write_still=True); print('FRAME', f, flush=True)
