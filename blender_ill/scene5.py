import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
N = 96
FR = range(1, N + 2)
reset(); sc = setup()
camera((0, -14.5, 1.9), (0, 0, 1.8), 50)
lights(key=(-4, -7, 8), strength=1000)
ground()
S = 2.1
bx = Box('conf', S, 'or', loc=(-2.2, 0, 0), face=False, tall=0.86)
head = bx.root
w, d, h = bx.w, bx.d, bx.h
ey = -d / 2 - 0.004 * S; ez = h * 0.54
pupils = []
for sx in (-1, 1):
    prim('uv_sphere', 'eye', (sx * w * 0.2, ey - 0.02, ez), (0.27, 0.12, 0.34), parent=head, m=M('white'), segments=32, ring_count=16)
    p = prim('uv_sphere', 'pu', (sx * w * 0.2, ey - 0.09, ez), (0.12, 0.06, 0.15), parent=head, m=M('ink'), segments=24, ring_count=12)
    pupils.append((p, sx * w * 0.2, ez))
    prim('uv_sphere', 'hl', (sx * w * 0.2 - 0.04, ey - 0.15, ez + 0.07), (0.035, 0.02, 0.035), parent=head, m=M('white'), segments=12, ring_count=6)
    prim('uv_sphere', 'ch', (sx * w * 0.38, ey, ez - 0.28), (0.15, 0.03, 0.09), parent=head, m=M('cheek'), segments=16, ring_count=8)
# eyebrows (left raised, right lowered: confused)
prim('cube', 'br1', (-w * 0.2, ey - 0.03, ez + 0.5), (0.2, 0.025, 0.035), (0, math.radians(-14), 0), head, M('ink'), bevel=0.02)
br2 = prim('cube', 'br2', (w * 0.2, ey - 0.03, ez + 0.38), (0.2, 0.025, 0.035), (0, math.radians(16), 0), head, M('ink'), bevel=0.02)
# wavy mouth
cu = bpy.data.curves.new('mo', 'CURVE'); cu.dimensions = '3D'; sp = cu.splines.new('POLY'); sp.points.add(14)
for i in range(15):
    t = i / 14
    sp.points[i].co = ((t - 0.5) * 0.7, 0, math.sin(t * math.pi * 3) * 0.04, 1)
cu.bevel_depth = 0.022; cu.bevel_resolution = 3; cu.use_fill_caps = True
mo = bpy.data.objects.new('mouth', cu); mo.location = (0, ey - 0.01, h * 0.24); mo.data.materials.append(M('ink')); link(mo, head)
# tape on top/front already in Box; arms
OR = M('or')
shr = Vector((w / 2 + 0.05, 0, h * 0.45))
hold = Vector((3.85, -0.2, 1.6))      # hand on the clipboard edge (relative to root)
limb(shr, hold, 0.13, OR, head)
prim('uv_sphere', 'hand', tuple(hold), (0.2, 0.2, 0.2), parent=head, m=OR)
shl = Vector((-w / 2 - 0.05, 0, h * 0.45)); elb = Vector((-w / 2 - 0.75, -0.1, h * 0.8))
limb(shl, elb, 0.13, OR, head)
prim('uv_sphere', 'elb', tuple(elb), (0.15, 0.15, 0.15), parent=head, m=OR)
fore = empty('fore', tuple(elb), head)
hnd = Vector((0.85, -0.15, 0.75))
limb((0, 0, 0), hnd, 0.12, OR, fore)
prim('uv_sphere', 'hand2', tuple(hnd), (0.19, 0.19, 0.19), parent=fore, m=OR)
tip = hnd + Vector((0.42, -0.02, -0.5)) 
top = hnd + Vector((-0.3, -0.02, 0.48))
limb(top, tip, 0.045, M('pencil'), fore)
prim('cone', 'pt', tuple(tip), (0.05, 0.05, 0.11), (0, math.radians(180 - 40.5), 0), fore, M('ink'), vertices=12)
# clipboard (static)
CBX = 1.85 + 1.9 - 1.9 + 1.9
bd = empty('board', (3.1, -0.3, 1.9))
prim('cube', 'bb', (0, 0, 0), (1.45, 0.07, 1.85), parent=bd, m=M('dark'), bevel=0.06)
prim('cube', 'pp', (0, -0.075, -0.1), (1.25, 0.012, 1.55), parent=bd, m=M('paper'), bevel=0.01)
prim('cube', 'cl', (0, -0.12, 1.8), (0.5, 0.06, 0.17), parent=bd, m=M('gold'), bevel=0.04)
for i, n in enumerate(['Natali', 'Fabio', 'Marghiory', 'Franluis']):
    z = 0.85 - i * 0.62
    prim('cube', 'cb', (-0.88, -0.1, z), (0.13, 0.01, 0.13), parent=bd, m=M('dark'), bevel=0.01)
    prim('cube', 'cbi', (-0.88, -0.112, z), (0.1, 0.008, 0.1), parent=bd, m=M('paper'))
    text3d(n, 0.33, (-0.62, -0.1, z), M('dark'), parent=bd, align='LEFT', extrude=0.01)
# question marks
q1 = text3d('?', 1.0, (-0.1, -0.2, 3.5), M('gold'), extrude=0.12)
q2 = text3d('?', 0.55, (0.8, -0.2, 3.9), M('gold'), extrude=0.08)
for f in FR:
    t = (f - 1) / N; ph = 2 * math.pi * t
    head.rotation_euler = (0, math.radians(2.4 * math.sin(ph)), 0); head.keyframe_insert('rotation_euler', frame=f)
    u = ((f - 1) % N) / N
    sc_a = 0
    if 0.1 < u < 0.5:
        v = (u - 0.1) / 0.4
        sc_a = 8 * math.sin(v * math.pi * 6) * math.sin(v * math.pi)
    fore.rotation_euler = (0, math.radians(sc_a), 0); fore.keyframe_insert('rotation_euler', frame=f)
    lx = [(0.07, 0.06), (0.09, 0.0), (0.09, -0.07), (0.06, -0.1), (0.0, 0.03)]
    seg = (t * 4) % 4; i0 = int(seg); fr = smoothstep(seg - i0)
    a, b = lx[i0 % 5], lx[(i0 + 1) % 5]
    for p, px, pz in pupils:
        p.location = (px + a[0] + (b[0] - a[0]) * fr, p.location.y, pz + a[1] + (b[1] - a[1]) * fr)
        p.keyframe_insert('location', frame=f)
    for q, ph0 in ((q1, 0), (q2, 1.6)):
        q.location.z = (3.5 if q is q1 else 3.9) + 0.14 * math.sin(ph + ph0); q.rotation_euler = (math.pi / 2, 0, math.radians(8 * math.sin(ph + ph0)))
        q.keyframe_insert('location', index=2, frame=f); q.keyframe_insert('rotation_euler', frame=f)
render(N)
