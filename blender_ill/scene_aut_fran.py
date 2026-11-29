"""Franluis (Ingenieria de Sistemas): platform with server racks (blinking LEDs), a floating cloud and two meshing gears.
Usage: blender -b -P scene_aut_fran.py -- 1 72 outdir samples scale"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
N = 72
TAU = 2 * math.pi
reset(); sc = setup(res=(600, 600), bg=(0.0, 0.0, 0.0))
camera((5.6, -9.2, 5.2), (0, 0, 1.7), 36)
lights(key=(-4, -8, 9), strength=1500)

PLAT = mat('plat', hexc('#16293b'), 0.3, 0.5)
RIM = mat('rim', hexc('#ffd54f'), 0.3, emit=hexc('#ffd54f'), strength=2.4)
RACK = mat('rack', hexc('#26384a'), 0.3, 0.5, coat=0.3)
RACK2 = mat('rack2', hexc('#314a62'), 0.3, 0.5, coat=0.3)
LED = mat('led', hexc('#81c784'), 0.3, emit=hexc('#81c784'), strength=4.0)
LED2 = mat('led2', hexc('#4fc3f7'), 0.3, emit=hexc('#4fc3f7'), strength=4.0)
CLOUD = mat('cloud', hexc('#f3f7fa'), 0.35, coat=0.3)
GEAR = mat('gear', hexc('#ffd54f'), 0.25, 0.8)
GEAR2 = mat('gear2', hexc('#e0a43a'), 0.3, 0.8)

root = empty('root')
prim('cylinder', 'plat', (0, 0, 0.1), (3.0, 3.0, 0.1), parent=root, m=PLAT, vertices=64, bevel=0.03)
prim('torus', 'rim', (0, 0, 0.21), (1, 1, 1), parent=root, m=RIM, major_radius=3.0, minor_radius=0.045, major_segments=96, minor_segments=8)
leds = []
for r, (x, h) in enumerate(((-1.5, 2.0), (-0.5, 2.7), (0.5, 1.6))):
    prim('cube', 'rk%d' % r, (x, 0.2, 0.2 + h / 2), (0.42, 0.55, h / 2), parent=root, m=RACK if r % 2 == 0 else RACK2, bevel=0.04)
    n = int(h / 0.32)
    for k in range(n):
        for j, dx in enumerate((-0.2, 0.0, 0.2)):
            o = prim('cube', 'l', (x + dx, -0.36, 0.45 + k * 0.32), (0.05, 0.02, 0.05), parent=root, m=LED if (j + k) % 2 == 0 else LED2, bevel=0.01)
            leds.append((o, (x + dx, -0.36, 0.45 + k * 0.32), j + k * 3 + r))
def gear(name, loc, rad, teeth, m):
    e = empty(name, loc, root)
    prim('cylinder', 'g', (0, 0, 0), (rad, rad, 0.14), rot=(math.pi / 2, 0, 0), parent=e, m=m, vertices=48, bevel=0.02)
    prim('cylinder', 'hole', (0, -0.1, 0), (rad * 0.3, rad * 0.3, 0.05), rot=(math.pi / 2, 0, 0), parent=e, m=PLAT, vertices=24)
    for i in range(teeth):
        a = TAU * i / teeth
        o = prim('cube', 't', (math.cos(a) * rad, 0, math.sin(a) * rad), (0.13, 0.14, 0.13), parent=e, m=m, bevel=0.02)
        o.rotation_euler = (0, -a, 0)
    return e
g1 = gear('g1', (1.55, -0.9, 1.0), 0.72, 10, GEAR)
g2 = gear('g2', (1.55 + 0.72 + 0.62 + 0.1, -0.9, 1.0 + 0.0), 0.55, 8, GEAR2)
g2.location = (2.55, -0.9, 1.0)
g1.location = (1.1, -0.9, 1.0)
cloud = empty('cloud', (-0.2, 0.0, 3.9), root)
for (cx, cz, r) in ((-0.7, -0.1, 0.5), (0.0, 0.2, 0.72), (0.75, -0.1, 0.52), (0.0, -0.22, 0.6)):
    prim('uv_sphere', 'cl', (cx, 0, cz), (r, r * 0.9, r), parent=cloud, m=CLOUD, segments=32, ring_count=16)
arrows = []
for k in range(3):
    o = prim('cone', 'up', (-0.7 + k * 0.7, 0.0, 2.7), (0.12, 0.12, 0.28), parent=root, m=LED2, vertices=16)
    arrows.append((o, -0.7 + k * 0.7, k))

os.makedirs(OUT, exist_ok=True)
for f in range(FIRST, LAST + 1):
    t = (f - 1) / N
    root.rotation_euler = (0, 0, math.sin(TAU * t) * 0.3)
    g1.rotation_euler = (0, TAU * t * 1, 0)
    g2.rotation_euler = (0, -TAU * t * 1.25 + 0.3, 0)
    cloud.location = (-0.2, 0.0, 3.9 + math.sin(TAU * t) * 0.15)
    for o, p, ph in leds:
        on = math.sin(TAU * t * 2 + ph) > -0.2
        o.scale = (0.05, 0.02, 0.05) if on else (0.01, 0.02, 0.01)
    for o, x, k in arrows:
        u = (t * 2 + k / 3) % 1.0
        o.location = (x, 0.0, 2.9 + u * 0.6); o.scale = (0.12, 0.12, 0.28 * (1 - abs(2 * u - 1) * 0.9))
    sc.frame_set(f); sc.render.filepath = os.path.join(OUT, 'f%03d.png' % f)
    bpy.ops.render.render(write_still=True); print('FRAME', f, flush=True)
