"""Title loop for the Autoria page: four ID badges (one per member colour) orbiting on a glowing ring, seen from above.
Usage: blender -b -P scene_aut_title.py -- 1 72 outdir samples scale"""
import sys, os, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
N = 72
TAU = 2 * math.pi
reset(); sc = setup(res=(1000, 360), bg=(0.0, 0.0, 0.0))
camera((0, -15, 3.6), (0, 0, -0.2), 30)
sc.cycles.max_bounces = 4
lights(key=(-5, -8, 9), strength=1500)

COLS = ['#4fc3f7', '#ffd54f', '#81c784', '#ff8a65']
SLAB = mat('slab', hexc('#26384a'), 0.28, 0.35, coat=0.3)
PALE = mat('pale', hexc('#dfe8ee'), 0.4)
ORBIT = mat('orbit', hexc('#ffffff'), 0.3, emit=hexc('#cfe9ff'), strength=1.1)

root = empty('root')
prim('torus', 'orbit', (0, 0, -1.05), (1, 1, 1), parent=root, m=ORBIT, major_radius=4.3, minor_radius=0.022, major_segments=128, minor_segments=8)
cards = []
for i, c in enumerate(COLS):
    acc = mat('acc%d' % i, hexc(c), 0.35, 0.1, emit=hexc(c), strength=0.9)
    e = empty('card%d' % i, (0, 0, 0), root)
    prim('cube', 'body', (0, 0, 0), (0.95, 0.045, 0.6), parent=e, m=SLAB, bevel=0.05)
    prim('cube', 'stripe', (0, -0.05, 0.47), (0.95, 0.012, 0.11), parent=e, m=acc, bevel=0.01)
    prim('cylinder', 'av', (-0.5, -0.05, -0.02), (0.22, 0.22, 0.02), rot=(math.pi / 2, 0, 0), parent=e, m=PALE, vertices=40)
    prim('uv_sphere', 'hd', (-0.5, -0.075, 0.04), (0.07, 0.03, 0.07), parent=e, m=SLAB, segments=16, ring_count=8)
    prim('uv_sphere', 'sh', (-0.5, -0.075, -0.1), (0.14, 0.03, 0.08), parent=e, m=SLAB, segments=16, ring_count=8)
    for k, w in enumerate((0.42, 0.3, 0.36)):
        prim('cube', 'ln', (0.2 + (w - 0.42) / 2 * 0 + 0.0, -0.05, 0.1 - k * 0.16), (w / 2 + 0.05, 0.01, 0.03), parent=e, m=acc if k == 0 else PALE, bevel=0.01)
    e.scale = (1.45, 1.45, 1.45)
    cards.append(e)
random.seed(9)
PS = []
for i in range(30):
    a = random.uniform(0, TAU); r = random.uniform(1.0, 6.0)
    o = prim('uv_sphere', 'p', (math.cos(a) * r, math.sin(a) * r * 0.6, random.uniform(-1.4, 2.0)), (random.uniform(.02, .045),) * 3, parent=root, m=ORBIT, segments=8, ring_count=6)
    PS.append((o, o.location.copy(), random.uniform(0, TAU)))

os.makedirs(OUT, exist_ok=True)
for f in range(FIRST, LAST + 1):
    t = (f - 1) / N
    for i, e in enumerate(cards):
        a = TAU * (t + i / 4)
        e.location = (math.cos(a) * 4.3, math.sin(a) * 4.3, math.sin(TAU * t * 2 + i) * 0.12)
        e.rotation_euler = (0, 0, -0.5 * math.cos(a))
    for o, p, ph in PS: o.location = (p.x, p.y, p.z + math.sin(TAU * t + ph) * 0.25)
    sc.frame_set(f); sc.render.filepath = os.path.join(OUT, 'f%03d.png' % f)
    bpy.ops.render.render(write_still=True); print('FRAME', f, flush=True)
