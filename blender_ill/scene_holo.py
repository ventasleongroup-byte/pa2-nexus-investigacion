"""Hologram header loop: a glowing check ring with orbiting control-interno icons (folders, clipboard, chart, monitor, person, document).
Usage: blender -b -P scene_holo.py -- 1 72 outdir samples scale"""
import sys, os, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
N = 72
VAR = ARGS[5] if len(ARGS) > 5 else 'A'
reset(); sc = setup(res=(1000, 430), bg=(0.0, 0.0, 0.0))
camera((0, -15, 0.2), (0, 0, 0.2), 38)
sc.cycles.max_bounces = 2; sc.cycles.transparent_max_bounces = 8

def hm(name, col, a, s):
    m = bpy.data.materials.new(name); m.use_nodes = True
    n = m.node_tree.nodes; l = m.node_tree.links
    for x in list(n): n.remove(x)
    e = n.new('ShaderNodeEmission'); e.inputs['Color'].default_value = (*col, 1); e.inputs['Strength'].default_value = s
    t = n.new('ShaderNodeBsdfTransparent'); mx = n.new('ShaderNodeMixShader'); mx.inputs['Fac'].default_value = a
    o = n.new('ShaderNodeOutputMaterial')
    l.new(t.outputs[0], mx.inputs[1]); l.new(e.outputs[0], mx.inputs[2]); l.new(mx.outputs[0], o.inputs[0])
    return m
CY = (0.25, 0.8, 1.0); WH = (0.8, 0.97, 1.0)
CORE = hm('core', WH, 0.95, 5.0); LINE = hm('line', CY, 0.85, 3.2); GLOW = hm('glow', CY, 0.10, 3.0); FILL = hm('fill', CY, 0.14, 1.6)

def bar(par, x, z, w, h, m=None, d=0.03):
    return prim('cube', 'b', (x, 0, z), (w / 2, d, h / 2), parent=par, m=m or LINE)
def ring(par, r, w=0.035, glow=True):
    for k, (m, rr) in enumerate([(LINE, w), (GLOW, w * 4)] if glow else [(LINE, w)]):
        prim('torus', 'r', (0, 0, 0), rot=(math.pi / 2, 0, 0), parent=par, m=m, major_radius=r, minor_radius=rr, major_segments=96, minor_segments=8)
def disc(par, r):
    prim('cylinder', 'd', (0, 0, 0), (r, r, 0.01), rot=(math.pi / 2, 0, 0), parent=par, m=FILL, vertices=48)
def ticks(par, r, n, ln, m=None):
    for i in range(n):
        a = 2 * math.pi * i / n
        o = prim('cube', 't', (math.cos(a) * r, 0, math.sin(a) * r), (ln / 2, 0.02, 0.02), parent=par, m=m or LINE)
        o.rotation_euler = (0, -a, 0)

root = empty('root')
spins = []
# centre: check ring
C = empty('C', (0, 0.0, 0.25), root)
ring(C, 2.0); disc(C, 1.95)
s1 = empty('s1', (0, 0, 0), C); ticks(s1, 2.25, 72, 0.18); spins.append((s1, 1))
s2 = empty('s2', (0, 0, 0), C); ticks(s2, 1.62, 12, 0.5, GLOW); spins.append((s2, -1))
if VAR == 'B':
    for (cx, cz, r) in ((-0.62, -0.12, 0.5), (0.0, 0.18, 0.72), (0.66, -0.1, 0.52)):
        prim('uv_sphere', 'cl', (cx, 0, cz), (r, 0.05, r), parent=C, m=CORE, segments=32, ring_count=16)
        prim('uv_sphere', 'cg', (cx, 0.0, cz), (r * 1.18, 0.05, r * 1.18), parent=C, m=GLOW, segments=32, ring_count=16)
    prim('cube', 'cb', (0.02, 0, -0.42), (0.95, 0.05, 0.2), parent=C, m=CORE, bevel=0.1)
    for k in range(3):
        a = prim('torus', 'wv', (0, 0.1, 0.9), rot=(math.pi / 2, 0, 0), parent=C, m=LINE, major_radius=0.2 + k * 0.17, minor_radius=0.018, major_segments=48, minor_segments=6)
else:
    p1 = prim('cube', 'ck', (-0.5, 0, -0.3), (0.13, 0.05, 0.55), parent=C, m=CORE); p1.rotation_euler = (0, -0.75, 0)
    p2 = prim('cube', 'ck', (0.42, 0, 0.12), (0.13, 0.05, 1.05), parent=C, m=CORE); p2.rotation_euler = (0, 0.75, 0)
    for q in (p1, p2):
        g = prim('cube', 'g', q.location, (q.scale.x * 3, 0.05, q.scale.z * 1.1), parent=C, m=GLOW); g.rotation_euler = q.rotation_euler

def sat(x, y, z, r, kind, ph):
    e = empty('sat', (x, y, z), root); e.keyframe_insert('location') if False else None
    ring(e, r); disc(e, r * 0.98); ticks(e, r * 1.18, 24, 0.07)
    if kind == 'folders':
        for i, c in enumerate((-0.3, 0, 0.3)):
            bar(e, c * r, 0, 0.2 * r, 0.9 * r, CORE); bar(e, c * r, 0.28 * r, 0.14 * r, 0.05 * r, LINE)
    elif kind == 'person':
        prim('uv_sphere', 'h', (0, 0, 0.3 * r), (0.22 * r,) * 3, parent=e, m=CORE)
        prim('uv_sphere', 'b', (0, 0, -0.38 * r), (0.5 * r, 0.12 * r, 0.3 * r), parent=e, m=CORE)
    elif kind == 'clip':
        bar(e, 0, -0.05 * r, 0.9 * r, 1.15 * r, LINE); bar(e, 0, 0.55 * r, 0.4 * r, 0.16 * r, CORE)
        for i in range(3): bar(e, 0, (0.2 - i * 0.28) * r, 0.62 * r, 0.05 * r, CORE)
    elif kind == 'doc':
        bar(e, 0, 0, 0.8 * r, 1.1 * r, LINE)
        for i in range(4): bar(e, 0, (0.35 - i * 0.22) * r, 0.55 * r, 0.05 * r, CORE)
    elif kind == 'chart':
        for i, h in enumerate((0.35, 0.6, 0.85, 1.1)):
            bar(e, (-0.45 + i * 0.3) * r, (-0.5 + h / 2) * r, 0.18 * r, h * r, CORE)
        bar(e, 0, -0.55 * r, 1.2 * r, 0.04 * r, LINE)
    elif kind == 'monitor':
        bar(e, 0, 0.08 * r, 1.1 * r, 0.7 * r, LINE); bar(e, 0, -0.45 * r, 0.14 * r, 0.25 * r, CORE); bar(e, 0, -0.58 * r, 0.5 * r, 0.06 * r, CORE)
    elif kind == 'barcode':
        for i, w in enumerate((.07, .12, .05, .14, .06, .1, .05, .13, .07)):
            bar(e, (-0.55 + i * 0.13) * r, 0, w * r, 0.9 * r, CORE)
    elif kind == 'sheet':
        bar(e, 0, 0, 1.15 * r, 0.9 * r, LINE)
        for i in range(3): bar(e, 0, (0.3 - i * 0.3) * r, 1.15 * r, 0.03 * r, CORE)
        for i in range(3): bar(e, (-0.3 + i * 0.3) * r, 0, 0.03 * r, 0.9 * r, CORE)
    elif kind == 'rfid':
        prim('uv_sphere', 'dot', (-0.35 * r, 0, -0.3 * r), (0.11 * r,) * 3, parent=e, m=CORE)
        for k in range(3):
            prim('torus', 'rw', (-0.35 * r, 0, -0.3 * r), rot=(math.pi / 2, 0, 0), parent=e, m=CORE, major_radius=(0.3 + k * 0.28) * r, minor_radius=0.02 * r, major_segments=24, minor_segments=6)
    elif kind == 'chip':
        bar(e, 0, 0, 0.7 * r, 0.7 * r, LINE); bar(e, 0, 0, 0.3 * r, 0.3 * r, CORE)
        for i in range(4):
            bar(e, (-0.27 + i * 0.18) * r, 0.5 * r, 0.05 * r, 0.18 * r, CORE); bar(e, (-0.27 + i * 0.18) * r, -0.5 * r, 0.05 * r, 0.18 * r, CORE)
    elif kind == 'scanner':
        bar(e, 0, 0, 0.55 * r, 0.95 * r, LINE); bar(e, 0, 0.25 * r, 0.4 * r, 0.3 * r, CORE); bar(e, 0, -0.3 * r, 0.3 * r, 0.12 * r, CORE)
    return e, (x, y, z), ph

if VAR == 'B':
    SATS = [sat(-5.2, 1.2, 1.5, 0.95, 'sheet', 0), sat(-5.7, -0.6, -0.4, 0.8, 'chip', 1.3), sat(-3.9, 0.4, -1.5, 0.9, 'barcode', 2.5),
            sat(5.0, 1.0, 1.4, 0.9, 'rfid', 3.2), sat(5.7, -0.8, -0.3, 0.85, 'scanner', 4.4), sat(3.6, 0.3, -1.6, 1.0, 'chart', 5.6)]
else:
    SATS = [sat(-5.2, 1.2, 1.5, 0.95, 'folders', 0), sat(-5.7, -0.6, -0.4, 0.75, 'person', 1.3), sat(-3.9, 0.4, -1.5, 0.9, 'clip', 2.5),
            sat(5.0, 1.0, 1.4, 0.9, 'doc', 3.2), sat(5.7, -0.8, -0.3, 0.85, 'chart', 4.4), sat(3.6, 0.3, -1.6, 1.0, 'monitor', 5.6)]
# connection lines from the centre to each icon
for e, p, ph in SATS:
    d0 = Vector(p) - Vector((0, 0, 0.25)); a = Vector((0, 0, 0.25)) + d0.normalized() * 2.4; b = Vector(p) - d0.normalized() * 1.0; l = limb(tuple(a), tuple(b), 0.012, LINE, parent=root)
# drifting particles
random.seed(4)
PS = []
for i in range(46):
    x, y, z = random.uniform(-7, 7), random.uniform(-3, 4), random.uniform(-2.4, 2.6)
    o = prim('uv_sphere', 'p', (x, y, z), (random.uniform(.03, .08),) * 3, parent=root, m=CORE if i % 3 else LINE, segments=8, ring_count=6)
    PS.append((o, (x, y, z), random.uniform(0, 6.28), random.uniform(.15, .45)))

TAU = 2 * math.pi
for f in range(FIRST, LAST + 1):
    t = (f - 1) / N
    root.rotation_euler = (0, 0, math.sin(TAU * t) * 0.20)
    root.location = (0, 0, 0)
    for e, k in spins: e.rotation_euler = (0, -TAU * t * k, 0)
    for e, p, ph in SATS: e.location = (p[0], p[1], p[2] + math.sin(TAU * t + ph) * 0.18)
    for o, p, ph, a in PS: o.location = (p[0], p[1], p[2] + math.sin(TAU * t + ph) * a)
    C.scale = (1 + 0.012 * math.sin(TAU * t * 2),) * 3
    bpy.context.view_layer.update()
    for o in bpy.data.objects: pass
    sc.frame_set(f)
    for obj in (root, C, *[e for e, _ in spins], *[e for e, _, _ in SATS], *[o for o, _, _, _ in PS]):
        for prop in ('location', 'rotation_euler', 'scale'):
            obj.keyframe_insert(prop, frame=f)
sc.frame_start = 1; sc.frame_end = N
os.makedirs(OUT, exist_ok=True)
for f in range(FIRST, LAST + 1):
    sc.frame_set(f); sc.render.filepath = os.path.join(OUT, 'f%03d.png' % f)
    bpy.ops.render.render(write_still=True); print('FRAME', f, flush=True)
