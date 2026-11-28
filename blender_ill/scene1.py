import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
N = 72
FR = range(1, N + 2)
reset(); sc = setup()
camera((0, -14, 2.3), (0, 0, 2.3), 50)
lights()
ground()
PV, L, H = 3.9, 3.0, 1.7
prim('cylinder', 'post', (0, 0.0, PV / 2), (0.09, 0.09, PV / 2), m=M('steel'), vertices=32)
prim('cylinder', 'base', (0, 0, 0.07), (1.1, 1.1, 0.07), m=M('steel'), bevel=0.03, vertices=48)
beam = empty('beam', (0, 0, PV))
prim('cube', 'bar', (0, 0, 0), (L + 0.25, 0.09, 0.09), parent=beam, m=M('gold'), bevel=0.04)
prim('uv_sphere', 'hub', (0, -0.1, PV), (0.22, 0.22, 0.22), m=M('gold'))
th = lambda f: math.radians(-8 + 2.2 * math.sin(2 * math.pi * (f - 1) / N))
def make_pan(side, boxes):
    end = empty('end', (side * L, 0, 0), beam)
    ctr = empty('ctr', (0, 0, 0), end)
    for sg in (-1, 1):
        a = math.atan(1.1 / H)
        prim('cylinder', 'str', (sg * 0.55, 0, -H / 2), (0.014, 0.014, math.hypot(1.1, H) / 2), (0, -sg * a, 0), ctr, M('steel'), vertices=8)
    prim('cone', 'dish', (0, 0, -H - 0.15), (1, 1, 1), parent=ctr, m=M('dark'), bevel=0.03, vertices=64, radius1=0.8, radius2=1.28, depth=0.3)
    prim('torus', 'rim', (0, 0, -H), (1, 1, 1), parent=ctr, m=M('steel'), major_radius=1.28, minor_radius=0.045)
    prim('uv_sphere', 'ring', (0, 0, 0), (0.07, 0.07, 0.07), parent=ctr, m=M('gold'))
    bl = []
    for (x, y, z, s, mk, face, k) in boxes:
        b = Box('bx', s, mk, loc=(x, y, -H + z), parent=ctr, face=face)
        bl.append((b, -H + z, k))
    return ctr, bl
big = [(-0.68, 0, 0.02, .62, 'or', True, 0), (0, 0, 0.02, .62, 'or', True, 1), (0.68, 0, 0.02, .62, 'or', True, 2),
       (-0.34, 0, 0.55, .62, 'or', True, 3), (0.34, 0, 0.55, .62, 'or', True, 4), (0, 0, 1.08, .62, 'or', True, 5),
       (-0.4, 0.6, 0.02, .62, 'or', False, 6), (0.4, 0.6, 0.02, .62, 'or', False, 7), (0, 0.6, 0.55, .62, 'or', False, 8)]
small = [(-0.36, 0, 0.02, .5, 'st', True, 9), (0.36, 0, 0.02, .5, 'st', True, 10), (0, 0.55, 0.02, .5, 'st', False, 11)]
cl, bl1 = make_pan(-1, big)
cr, bl2 = make_pan(1, small)
for f in FR:
    beam.rotation_euler = (0, th(f), 0); beam.keyframe_insert('rotation_euler', frame=f)
    for c in (cl, cr):
        c.rotation_euler = (0, -th(f), 0); c.keyframe_insert('rotation_euler', frame=f)
    for b, z0, k in bl1 + bl2:
        ph = 2 * math.pi * ((f - 1) / N + k / 12.0)
        b.root.location.z = z0 + 0.018 * math.sin(ph)
        b.root.rotation_euler = (0, 0, 0.03 * math.sin(ph + 1))
        b.root.keyframe_insert('location', index=2, frame=f); b.root.keyframe_insert('rotation_euler', index=2, frame=f)
    pass
for i, (b, z0, k) in enumerate(bl1 + bl2):
    b.blink(FR, 1, N, ph=(k * 0.37) % 1.0)
render(N)
