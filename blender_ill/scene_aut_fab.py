"""Fabio (Ingenieria Industrial): platform with a conveyor belt carrying boxes in a seamless loop, a spinning gear and a pallet stack.
Usage: blender -b -P scene_aut_fab.py -- 1 72 outdir samples scale"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
N = 72
TAU = 2 * math.pi
reset(); sc = setup(res=(600, 600), bg=(0.0, 0.0, 0.0))
camera((5.6, -9.2, 5.2), (0, 0, 1.2), 36)
lights(key=(-4, -8, 9), strength=1500)

PLAT = mat('plat', hexc('#16293b'), 0.3, 0.5)
RIM = mat('rim', hexc('#81c784'), 0.3, emit=hexc('#81c784'), strength=2.4)
BELT = mat('belt', hexc('#26384a'), 0.5, 0.2)
ROLL = mat('roll', hexc('#7ea2bb'), 0.3, 0.9)
KRAFT = mat('kraft', hexc('#e8873f'), 0.55, bump=0.015, coat=0.15)
KRAFT2 = mat('kraft2', hexc('#9a7436'), 0.8, bump=0.02)
TAPE = mat('tape', hexc('#efd3a0'), 0.35)
GEAR = mat('gear', hexc('#81c784'), 0.25, 0.8)
PAL = mat('pal', hexc('#c99a5b'), 0.8)

root = empty('root')
prim('cylinder', 'plat', (0, 0, 0.1), (3.0, 3.0, 0.1), parent=root, m=PLAT, vertices=64, bevel=0.03)
prim('torus', 'rim', (0, 0, 0.21), (1, 1, 1), parent=root, m=RIM, major_radius=3.0, minor_radius=0.045, major_segments=96, minor_segments=8)
# conveyor along X
prim('cube', 'belt', (0, 0.4, 0.62), (2.7, 0.55, 0.12), parent=root, m=BELT, bevel=0.04)
for sx in (-2.5, -1.25, 0, 1.25, 2.5):
    for sy in (-0.1, 0.9):
        prim('cube', 'leg', (sx, sy, 0.38), (0.07, 0.07, 0.2), parent=root, m=ROLL, bevel=0.01)
for k in range(11):
    prim('cylinder', 'rl', (-2.5 + k * 0.5, 0.4, 0.76), (0.1, 0.52, 0.1), rot=(math.pi / 2, 0, 0), parent=root, m=ROLL, vertices=16)
SP = 1.4; NB = 4; L = SP * NB
boxes = []
for i in range(NB):
    s = 0.62 + (0.1 if i % 2 else 0.0)
    e = empty('bx%d' % i, (0, 0.4, 0.82), root)
    prim('cube', 'b', (0, 0, s * 0.4), (s / 2, s * 0.46, s * 0.4), parent=e, m=KRAFT if i % 2 == 0 else KRAFT2, bevel=0.03)
    prim('cube', 't', (0, 0, s * 0.8 + 0.004), (s * 0.09, s * 0.46, 0.01), parent=e, m=TAPE)
    boxes.append((e, i))
# pallet stack
prim('cube', 'pal', (1.8, -1.5, 0.3), (0.7, 0.55, 0.1), parent=root, m=PAL, bevel=0.02)
for lvl in range(3):
    for k in (-0.34, 0.34):
        prim('cube', 'ps', (1.8 + k, -1.5, 0.62 + lvl * 0.5), (0.32, 0.5, 0.24), parent=root, m=KRAFT if (lvl + (k > 0)) % 2 else KRAFT2, bevel=0.03)
# gear
g = empty('gear', (-0.6, -2.0, 1.7), root)
prim('cylinder', 'g', (0, 0, 0), (0.8, 0.8, 0.15), rot=(math.pi / 2, 0, 0), parent=g, m=GEAR, vertices=48, bevel=0.02)
prim('cylinder', 'hole', (0, -0.1, 0), (0.26, 0.26, 0.05), rot=(math.pi / 2, 0, 0), parent=g, m=PLAT, vertices=24)
for i in range(10):
    a = TAU * i / 10
    o = prim('cube', 't', (math.cos(a) * 0.8, 0, math.sin(a) * 0.8), (0.14, 0.15, 0.14), parent=g, m=GEAR, bevel=0.02)
    o.rotation_euler = (0, -a, 0)

os.makedirs(OUT, exist_ok=True)
for f in range(FIRST, LAST + 1):
    t = (f - 1) / N
    root.rotation_euler = (0, 0, math.sin(TAU * t) * 0.3)
    for e, i in boxes:
        x = ((i * SP + t * SP) % L) - L / 2
        e.location = (x * 0.96, 0.4, 0.82)
        edge = max(0.0, min(1.0, (L / 2 - abs(x)) / 0.5))
        e.scale = (edge,) * 3 if edge < 1 else (1, 1, 1)
    g.rotation_euler = (0, TAU * t, 0)
    sc.frame_set(f); sc.render.filepath = os.path.join(OUT, 'f%03d.png' % f)
    bpy.ops.render.render(write_still=True); print('FRAME', f, flush=True)
