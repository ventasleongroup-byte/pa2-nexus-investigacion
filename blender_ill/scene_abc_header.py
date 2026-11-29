"""Static header image for Fabio's subpage: ABC classification as three stacks of cardboard boxes (few big A, more medium B, many small C)
under a glowing Pareto curve. Usage: blender -b -P scene_abc_header.py -- 1 1 outdir samples scale  (scale 200 -> 2000x860)"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
reset(); sc = setup(res=(1000, 430), bg=(0.012, 0.03, 0.05))
sc.render.film_transparent = False
camera((0, -17.5, 2.7), (0, 0, 1.9), 40)
lights(key=(-5, -9, 8), strength=1300)

floor = mat('floor', hexc('#0c1a26'), 0.22, 0.4)
prim('plane', 'floor', (0, 0, 0), (40, 40, 1), m=floor, size=2)

def glow(name, col, s):
    return mat(name, col, 0.4, emit=col, strength=s)
GA = glow('ga', hexc('#ff8a3d'), 4.0); GB = glow('gb', hexc('#f2c14e'), 3.6); GC = glow('gc', hexc('#5fc8ff'), 3.6); GCY = glow('gcy', hexc('#7fe6ff'), 3.0)
AMB = mat('amb', hexc('#e0a43a'), 0.6, bump=0.015, coat=0.15)

def pyramid(cx, size, rows, mk, glowm, faces, label):
    # base plate with a glowing rim
    w = rows * size * 1.08 + 0.7
    prim('cylinder', 'plate', (cx, 0, 0.04), (w / 2, w / 2 * 0.55, 0.04), m=mat('pl' + label, hexc('#13293b'), 0.35, 0.5), vertices=64)
    prim('torus', 'rim', (cx, 0, 0.09), (1, 0.55, 1), m=glowm, major_radius=w / 2, minor_radius=0.035, major_segments=96, minor_segments=8)
    z0 = 0.08
    for r in range(rows):
        n = rows - r
        for i in range(n):
            x = cx + (i - (n - 1) / 2) * size * 1.08
            Box('b%s%d%d' % (label, r, i), size, mk, loc=(x, 0.0, z0 + r * size * 0.86 * 1.02), face=faces)
    # sign: a glowing letter in front of the stack
    text3d(label, 0.95, (cx * 0.703, -5.2, 0.55), glowm, extrude=0.06)

pyramid(-4.7, 1.45, 2, 'or', GA, True, 'A')     # few, big, valuable
pyramid(0.0, 0.95, 3, 'am', GB, False, 'B')     # more, medium
pyramid(4.7, 0.62, 5, 'st', GC, False, 'C')     # many, small

# Pareto curve (cumulative share) above the stacks, with markers
pts = []
for i in range(0, 41):
    t = i / 40
    pts.append((-6.9 + 13.8 * t, 1.6, 1.9 + 3.2 * (1 - (1 - t) ** 2.4)))
cu = bpy.data.curves.new('par', 'CURVE'); cu.dimensions = '3D'
sp = cu.splines.new('POLY'); sp.points.add(len(pts) - 1)
for i, p in enumerate(pts): sp.points[i].co = (*p, 1)
cu.bevel_depth = 0.035; cu.bevel_resolution = 3; cu.use_fill_caps = True
po = bpy.data.objects.new('par', cu); po.data.materials.append(GCY); link(po)
for t, m in ((0.17, GA), (0.5, GB), (0.83, GC)):
    x = -6.9 + 13.8 * t; z = 1.9 + 3.2 * (1 - (1 - t) ** 2.4)
    prim('uv_sphere', 'mk', (x, 1.6, z), (0.17,) * 3, m=m, segments=24, ring_count=12)
# thin guide posts down to the floor
for t in (0.17, 0.5, 0.83):
    x = -6.9 + 13.8 * t; z = 1.9 + 3.2 * (1 - (1 - t) ** 2.4)
    prim('cylinder', 'gp', (x, 1.6, z / 2), (0.012, 0.012, z / 2), m=GCY, vertices=8)

sc.frame_start = sc.frame_end = 1
sc.cycles.use_denoising = True
os.makedirs(OUT, exist_ok=True)
sc.frame_set(1); sc.render.filepath = os.path.join(OUT, 'abc.png')
bpy.ops.render.render(write_still=True); print('FRAME 1', flush=True)
