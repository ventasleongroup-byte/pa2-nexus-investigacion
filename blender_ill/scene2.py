import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
N = 72
FR = range(1, N + 2)
reset(); sc = setup()
camera((0, -16, 2.3), (0, 0, 2.3), 50)
lights(key=(-4, -7, 8), strength=1000)
ground()
def ring(x, frac, mk):
    R = 1.4
    e = empty('re', (x, 0, 3.55)); e.rotation_euler = (math.pi / 2, 0, 0)
    prim('torus', 'track', (0, 0, 0), (1, 1, 1), parent=e, m=M('dark'), major_radius=R, minor_radius=0.13, major_segments=96, minor_segments=20)
    cu = bpy.data.curves.new('arc', 'CURVE'); cu.dimensions = '3D'
    sp = cu.splines.new('POLY'); n = max(8, int(160 * frac)); sp.points.add(n)
    for i in range(n + 1):
        a = frac * 2 * math.pi * i / n
        sp.points[i].co = (R * math.sin(a), R * math.cos(a), 0, 1)
    cu.bevel_depth = 0.14; cu.bevel_resolution = 10
    o = bpy.data.objects.new('arc', cu); o.data.materials.append(M(mk)); link(o, e)
    for a in (0, frac * 2 * math.pi):
        prim('uv_sphere', 'cap', (R * math.sin(a), R * math.cos(a), 0), (0.14, 0.14, 0.14), parent=e, m=M(mk))
ring(-3.6, 0.991, 'gold'); ring(3.6, 0.202, 'or')
big = Box('big', 1.5, 'or', loc=(-3.6, -0.9, 0))
sm = Box('sm', 0.8, 'am', dead=True, loc=(3.6, -0.7, 0))
sh = empty('sh', (big.w / 2, 0, big.h * 0.5), big.root)
prim('cylinder', 'arm', (0.3, 0, 0), (0.12, 0.12, 0.3), (0, math.pi / 2, 0), sh, M('or'), vertices=24)
prim('uv_sphere', 'hand', (0.62, 0, 0), (0.17, 0.17, 0.17), parent=sh, m=M('or'))
balls = [prim('uv_sphere', 'ball', (0, 0, -9), (0.2, 0.2, 0.2), m=M('sph'), segments=32, ring_count=16) for _ in range(3)]
P0 = Vector((-3.6 + 0.75 + 0.7, -0.9, 0.95)); P1 = Vector((3.6 - 0.5, -0.7, 0.5))
for f in FR:
    k0 = (f - 1) % 24; u = k0 / 24
    a = 0 if u < 0.05 else (-80 * smoothstep((u - 0.05) / 0.3) if u < 0.35 else (-80 + 105 * smoothstep((u - 0.35) / 0.15) if u < 0.5 else 25 * (1 - smoothstep((u - 0.5) / 0.25))))
    sh.rotation_euler = (0, math.radians(a), 0); sh.keyframe_insert('rotation_euler', frame=f)
    big.root.scale = (1 + 0.03 * math.sin(u * 2 * math.pi), 1, 1 - 0.03 * math.sin(u * 2 * math.pi)); big.root.keyframe_insert('scale', frame=f)
    dt = ((f - 1) - 23) % 24
    wob = 0.1 * math.exp(-dt / 4) * math.cos(dt * 0.9)
    sm.root.location.x = 3.6 + wob; sm.root.scale = (1, 1, 1 - 0.08 * math.exp(-dt / 3))
    sm.root.keyframe_insert('location', index=0, frame=f); sm.root.keyframe_insert('scale', frame=f)
    for k, b in enumerate(balls):
        t = (((f - 1) - (24 * k + 11)) % 72) / 36.0
        if t < 1:
            p = P0.lerp(P1, t); p.z += 1.7 * 4 * t * (1 - t)
            b.location = p; b.scale = (0.2, 0.2, 0.2)
        else:
            b.scale = (0.001, 0.001, 0.001)
        b.keyframe_insert('location', frame=f); b.keyframe_insert('scale', frame=f)
big.blink(FR, 1, N, 0.1); 
render(N)
