"""Shared helpers: cute cardboard box character, lighting, per-frame animation, render setup.
Run: blender -b -P scene_X.py -- <first> <last> <outdir> [samples] [scale%]
"""
import bpy, math, sys, os
from mathutils import Vector

ARGS = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
FIRST = int(ARGS[0]) if len(ARGS) > 0 else 1
LAST = int(ARGS[1]) if len(ARGS) > 1 else 1
OUT = ARGS[2] if len(ARGS) > 2 else os.path.join(os.environ.get('TEMP', '.'), 'ill_out')
SAMP = int(ARGS[3]) if len(ARGS) > 3 else 32
SCALE = int(ARGS[4]) if len(ARGS) > 4 else 100
FPS = 24


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    return bpy.context.scene


def mat(name, color, rough=0.5, metal=0.0, emit=None, strength=0.0, bump=0.0, coat=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    n = m.node_tree.nodes
    b = n['Principled BSDF']
    b.inputs['Base Color'].default_value = (*color, 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if coat:
        b.inputs['Coat Weight'].default_value = coat
        b.inputs['Coat Roughness'].default_value = 0.15
    if emit:
        b.inputs['Emission Color'].default_value = (*emit, 1)
        b.inputs['Emission Strength'].default_value = strength
    if bump:
        t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = 140; t.inputs['Detail'].default_value = 6
        bp = n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump
        m.node_tree.links.new(t.outputs['Fac'], bp.inputs['Height'])
        m.node_tree.links.new(bp.outputs['Normal'], b.inputs['Normal'])
    return m


def hexc(h):
    h = h.lstrip('#')
    r, g, b = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    f = lambda c: c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return (f(r), f(g), f(b))


def smooth(o, ang=0.6):
    bpy.context.view_layer.objects.active = o
    o.select_set(True)
    try:
        bpy.ops.object.shade_smooth_by_angle(angle=ang)
    except Exception:
        for p in o.data.polygons:
            p.use_smooth = True
    o.select_set(False)


def link(o, parent=None, m=None):
    bpy.context.scene.collection.objects.link(o)
    if parent:
        o.parent = parent
    if m is not None:
        o.data.materials.append(m)
    return o


def prim(kind, name, loc=(0, 0, 0), scale=(1, 1, 1), rot=(0, 0, 0), parent=None, m=None, bevel=0.0, **kw):
    getattr(bpy.ops.mesh, 'primitive_%s_add' % kind)(location=(0, 0, 0), **kw)
    o = bpy.context.active_object
    for c in list(o.users_collection):
        c.objects.unlink(o)
    o.name = name
    o.location = loc; o.scale = scale; o.rotation_euler = rot
    link(o, parent, m)
    if bevel:
        md = o.modifiers.new('bv', 'BEVEL'); md.width = bevel; md.segments = 4; md.limit_method = 'ANGLE'
    smooth(o)
    return o


def empty(name, loc=(0, 0, 0), parent=None):
    e = bpy.data.objects.new(name, None)
    e.location = loc
    link(e, parent)
    return e


KRAFT = '#e8895a'
MATS = {}


def M(key):
    if key not in MATS:
        d = {
            'or': lambda: mat('or', hexc('#e8873f'), 0.55, bump=0.015, coat=0.15),
            'orl': lambda: mat('orl', hexc('#f5b57a'), 0.6),
            'tape': lambda: mat('tape', hexc('#efd3a0'), 0.35, coat=0.3),
            'am': lambda: mat('am', hexc('#9a7436'), 0.8, bump=0.02),
            'st': lambda: mat('st', hexc('#6f9bb8'), 0.5, bump=0.01, coat=0.15),
            'ink': lambda: mat('ink', (0.004, 0.004, 0.005), 0.12),
            'white': lambda: mat('white', (1, 1, 1), 0.3, emit=(1, 1, 1), strength=1.5),
            'cheek': lambda: mat('cheek', hexc('#ff7f6a'), 0.7),
            'gold': lambda: mat('gold', hexc('#d2aa6a'), 0.3, 0.9),
            'steel': lambda: mat('steel', hexc('#7ea2bb'), 0.35, 0.8),
            'dark': lambda: mat('dark', hexc('#1c3144'), 0.55, 0.2),
            'glow': lambda: mat('glow', hexc('#ffd88a'), 0.4, emit=hexc('#ffc766'), strength=3.2),
            'door': lambda: mat('door', hexc('#f0b45a'), 0.5, emit=hexc('#e89a3c'), strength=0.9),
            'off': lambda: mat('off', hexc('#14202b'), 0.35, 0.2),
            'sph': lambda: mat('sph', (0.005, 0.005, 0.007), 0.06, 0.6),
            'paper': lambda: mat('paper', hexc('#eef2f4'), 0.8),
            'pencil': lambda: mat('pencil', hexc('#f2c94c'), 0.5),
        }
        MATS[key] = d[key]()
    return MATS[key]


class Box:
    """Cute cardboard box. root origin = centre of the bottom face. Front faces -Y (toward camera)."""

    def __init__(self, name, s=1.0, mk='or', dead=False, loc=(0, 0, 0), parent=None, face=True, tall=0.86):
        self.s = s
        w, d, h = s, s * 0.92, s * tall
        self.w, self.d, self.h = w, d, h
        self.root = empty(name, loc, parent)
        self.body = prim('cube', name + '_b', (0, 0, h / 2), (w / 2, d / 2, h / 2), parent=self.root, m=M(mk), bevel=0.05 * s)
        tp = prim('cube', name + '_t1', (0, 0, h + 0.004 * s), (0.09 * w, d / 2 + 0.004 * s, 0.01 * s), parent=self.root, m=M('tape'), bevel=0.004)
        tf = prim('cube', name + '_t2', (0, -d / 2 - 0.004 * s, h - 0.13 * h), (0.09 * w, 0.01 * s, 0.13 * h), parent=self.root, m=M('tape'), bevel=0.004)
        self.eyes = []
        if face:
            self.face(dead)

    def face(self, dead):
        s, w, d, h = self.s, self.w, self.d, self.h
        ey, ez, ex = -d / 2 - 0.004 * s, h * 0.54, w * 0.2
        r = max(0.05 * s, 0.07 * s)
        for k, side in enumerate((-1, 1)):
            piv = empty(self.root.name + '_ep%d' % k, (side * ex, ey, ez), self.root)
            if dead:
                for a in (45, -45):
                    prim('cube', 'x', (0, -0.004 * s, 0), (r * 1.15, 0.012 * s, 0.018 * s), (0, math.radians(a), 0), piv, M('ink'), bevel=0.003)
            else:
                prim('uv_sphere', 'eye', (0, 0, 0), (r, r * 0.45, r * 1.3), parent=piv, m=M('ink'), segments=24, ring_count=16)
                prim('uv_sphere', 'hl', (-r * 0.3, -r * 0.4, r * 0.45), (r * 0.34, r * 0.2, r * 0.34), parent=piv, m=M('white'), segments=12, ring_count=8)
                prim('uv_sphere', 'hl2', (r * 0.35, -r * 0.4, -r * 0.4), (r * 0.15, r * 0.12, r * 0.15), parent=piv, m=M('white'), segments=10, ring_count=6)
                self.eyes.append(piv)
            if not dead:
                prim('uv_sphere', 'ch', (side * w * 0.36, ey + 0.002 * s, ez - r * 1.6), (r * 0.95, r * 0.18, r * 0.55), parent=self.root, m=M('cheek'), segments=16, ring_count=8)
        # mouth
        cu = bpy.data.curves.new(self.root.name + '_m', 'CURVE'); cu.dimensions = '3D'
        sp = cu.splines.new('POLY'); n = 9; sp.points.add(n - 1)
        mz = h * 0.3
        for i in range(n):
            t = i / (n - 1) * 2 - 1
            sp.points[i].co = (t * w * 0.09, 0, ((t * t) * 0.025 * s if not dead else 0), 1)
        cu.bevel_depth = 0.012 * s; cu.bevel_resolution = 3; cu.use_fill_caps = True
        mo = bpy.data.objects.new(self.root.name + '_mouth', cu)
        mo.location = (0, ey, mz); mo.data.materials.append(M('ink'))
        link(mo, self.root)
        self.mouth = mo

    def blink(self, frames, f0, period, ph=0.0, dur=3):
        """Eyes squash on z at the given phase inside the loop (call once, keyframes every frame)."""
        for f in frames:
            t = ((f - f0) / period + ph) % 1.0
            v = 1.0
            c = 0.93
            if t > c:
                u = (t - c) / (1 - c)
                v = max(0.08, 1 - math.sin(math.pi * u) * 0.92)
            for e in self.eyes:
                e.scale = (1, 1, v)
                e.keyframe_insert('scale', index=2, frame=f)


def anim(obj, prop, frames, fn, index=-1):
    for f in frames:
        setattr(obj, prop, fn(f)) if index < 0 else None
        obj.keyframe_insert(prop, frame=f)


def setup(res=(1050, 510), bg=(0.02, 0.05, 0.08)):
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    cy = sc.cycles
    cy.device = 'CPU'; cy.samples = SAMP; cy.use_denoising = True
    try:
        cy.denoiser = 'OPENIMAGEDENOISE'
    except Exception:
        pass
    cy.max_bounces = 4; cy.glossy_bounces = 3; cy.diffuse_bounces = 2; cy.transmission_bounces = 2
    sc.render.resolution_x, sc.render.resolution_y = res
    sc.render.resolution_percentage = SCALE
    sc.render.film_transparent = True
    sc.render.image_settings.file_format = 'PNG'
    sc.render.image_settings.color_mode = 'RGBA'
    sc.render.fps = FPS
    sc.view_settings.view_transform = 'Standard'
    sc.view_settings.look = 'None'
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
    bgn = w.node_tree.nodes['Background']
    bgn.inputs['Color'].default_value = (*bg, 1); bgn.inputs['Strength'].default_value = 1.0
    return sc


def lights(key=(-4, -6, 7), strength=900):
    sc = bpy.context.scene
    def area(name, loc, energy, size, color):
        l = bpy.data.lights.new(name, 'AREA'); l.energy = energy; l.size = size; l.color = color
        o = bpy.data.objects.new(name, l); o.location = loc
        sc.collection.objects.link(o)
        t = o.constraints.new('TRACK_TO'); t.target = TARGET; t.track_axis = 'TRACK_NEGATIVE_Z'; t.up_axis = 'UP_Y'
        return o
    area('key', key, strength, 6, (1.0, 0.93, 0.84))
    area('rim', (6, 5, 6), strength * 0.7, 5, (0.55, 0.75, 1.0))
    area('fill', (6, -7, 2.5), strength * 0.3, 8, (0.85, 0.9, 1.0))


TARGET = None


def camera(loc, look, lens=50):
    global TARGET
    sc = bpy.context.scene
    TARGET = empty('target', look)
    c = bpy.data.cameras.new('cam'); c.lens = lens
    o = bpy.data.objects.new('cam', c); o.location = loc
    sc.collection.objects.link(o)
    t = o.constraints.new('TRACK_TO'); t.target = TARGET; t.track_axis = 'TRACK_NEGATIVE_Z'; t.up_axis = 'UP_Y'
    sc.camera = o
    return o


def ground(size=40):
    g = prim('plane', 'ground', (0, 0, 0), (size, size, 1), m=None, size=2)
    g.is_shadow_catcher = True
    return g


def render(frames_total):
    sc = bpy.context.scene
    sc.frame_start = 1; sc.frame_end = frames_total
    os.makedirs(OUT, exist_ok=True)
    for f in range(FIRST, LAST + 1):
        sc.frame_set(f)
        sc.render.filepath = os.path.join(OUT, 'f%03d.png' % f)
        bpy.ops.render.render(write_still=True)
        print('FRAME', f, flush=True)


FONT = None


def text3d(txt, size, loc, m, parent=None, align='CENTER', extrude=0.02, rot=(math.pi / 2, 0, 0)):
    global FONT
    if FONT is None:
        FONT = bpy.data.fonts.load('C:/Windows/Fonts/georgiab.ttf')
    cu = bpy.data.curves.new('t', 'FONT'); cu.body = txt; cu.font = FONT; cu.size = size
    cu.extrude = extrude; cu.align_x = align; cu.align_y = 'CENTER'
    o = bpy.data.objects.new('t', cu); o.location = loc; o.rotation_euler = rot
    o.data.materials.append(m)
    link(o, parent)
    return o


def limb(a, b, r, m, parent=None):
    a, b = Vector(a), Vector(b)
    d = b - a
    o = prim('cylinder', 'limb', tuple((a + b) / 2), (r, r, d.length / 2), parent=parent, m=m, vertices=24)
    o.rotation_mode = 'QUATERNION'
    o.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(d.normalized())
    return o


def smoothstep(u):
    u = max(0.0, min(1.0, u))
    return u * u * (3 - 2 * u)
