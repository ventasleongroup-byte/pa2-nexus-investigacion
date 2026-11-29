"""Marghiory (Administracion y Gestion del Talento Humano): platform with a ring of people linked to a central hub, heads bobbing in a wave.
Usage: blender -b -P scene_aut_mar.py -- 1 72 outdir samples scale"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
N = 72
TAU = 2 * math.pi
reset(); sc = setup(res=(600, 600), bg=(0.0, 0.0, 0.0))
camera((5.6, -9.2, 5.2), (0, 0, 1.5), 36)
lights(key=(-4, -8, 9), strength=1500)

PLAT = mat('plat', hexc('#16293b'), 0.3, 0.5)
RIM = mat('rim', hexc('#ff8a65'), 0.3, emit=hexc('#ff8a65'), strength=2.4)
HUB = mat('hub', hexc('#ffd54f'), 0.2, 0.6, emit=hexc('#ffd54f'), strength=1.2)
LINK = mat('link', hexc('#ffffff'), 0.3, emit=hexc('#ffe9d8'), strength=1.4)
SKIN = mat('skin', hexc('#f1d3bd'), 0.45)
COLS = ['#4fc3f7', '#ffd54f', '#81c784', '#ff8a65', '#b39ddb']

root = empty('root')
prim('cylinder', 'plat', (0, 0, 0.1), (3.0, 3.0, 0.1), parent=root, m=PLAT, vertices=64, bevel=0.03)
prim('torus', 'rim', (0, 0, 0.21), (1, 1, 1), parent=root, m=RIM, major_radius=3.0, minor_radius=0.045, major_segments=96, minor_segments=8)
hub = empty('hub', (0, 0, 2.7), root)
prim('uv_sphere', 'core', (0, 0, 0), (0.5, 0.5, 0.5), parent=hub, m=HUB, segments=32, ring_count=16)
for r, tilt in ((0.85, 0.0), (1.1, 1.0)):
    prim('torus', 'orb', (0, 0, 0), rot=(tilt, 0.4, 0), parent=hub, m=LINK, major_radius=r, minor_radius=0.025, major_segments=64, minor_segments=6)
people = []
for i in range(5):
    a = TAU * i / 5
    x, y = math.cos(a) * 2.25, math.sin(a) * 2.25
    cm = mat('p%d' % i, hexc(COLS[i]), 0.3, 0.1, coat=0.4)
    e = empty('pp%d' % i, (x, y, 0.2), root)
    prim('uv_sphere', 'h', (0, 0, 0.92), (0.28, 0.28, 0.28), parent=e, m=SKIN, segments=32, ring_count=16)
    prim('uv_sphere', 'b', (0, 0, 0.42), (0.4, 0.34, 0.5), parent=e, m=cm, segments=32, ring_count=16)
    limb((x, y, 0.2 + 1.2), (0, 0, 2.7), 0.018, LINK, root)
    people.append((e, x, y, i))

os.makedirs(OUT, exist_ok=True)
for f in range(FIRST, LAST + 1):
    t = (f - 1) / N
    root.rotation_euler = (0, 0, TAU * t * 0.5 * 0 + math.sin(TAU * t) * 0.3)
    hub.rotation_euler = (0, 0, TAU * t)
    hub.scale = (1 + 0.06 * math.sin(TAU * t * 2),) * 3
    for e, x, y, i in people:
        w = max(0.0, math.sin(TAU * t - i * TAU / 5))
        e.location = (x, y, 0.2 + w * 0.12)
    sc.frame_set(f); sc.render.filepath = os.path.join(OUT, 'f%03d.png' % f)
    bpy.ops.render.render(write_still=True); print('FRAME', f, flush=True)
