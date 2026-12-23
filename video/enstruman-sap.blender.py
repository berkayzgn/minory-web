# Minory "Çal" ekranı enstrümanları. blender -b -P enst.py -- <guitar|ukulele|bass> <çıktı.png> <genişlik> <örnek>
import bpy, sys, math
from mathutils import Vector
ID, OUT, WID, SAMP = sys.argv[sys.argv.index('--')+1:][:4]; WID=int(WID); SAMP=int(SAMP)
W,H=59.0,8.7            # sahne ölçüsü; 1 birim = 100 px (2600x1600)
NUT,BR=3.4,22.9; SC=BR-NUT
N={'guitar':6,'ukulele':4,'bass':5}[ID]
SPAN={'guitar':4.8,'ukulele':3.9,'bass':4.8}[ID]
ys=[SPAN/2-SPAN*i/(N-1) for i in range(N)]   # 0 = en üstteki tel
NH=SPAN/2+.36            # sapın yarı eni
fx=lambda f: NUT+SC*(1-2**(-f/12))
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
def P(x,y): return (x-W/2,y)

def mat(name,build,rough=.4,metal=0,coat=0,bump=None):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']
    b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    if 'Coat Weight' in b.inputs: b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.08
    build(nt,b); return m
def rgb(h):
    h=h.lstrip('#'); v=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple((c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4) for c in v)+(1,)
def flat(name,col,**k): return mat(name,lambda nt,b: b.inputs['Base Color'].__setattr__('default_value',rgb(col)),**k)
def wood(name,dark,mid,light,sx=.12,sy=3.2,pores=0,rough=.4,coat=.3,bump=.05,burst=None,figure=0):
    def build(nt,b):
        n=nt.nodes; L=nt.links.new
        tc=n.new('ShaderNodeTexCoord'); mp=n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(sx,sy,1); L(tc.outputs['Object'],mp.inputs[0])
        no=n.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=2.2; no.inputs['Detail'].default_value=9; no.inputs['Roughness'].default_value=.62; no.inputs['Distortion'].default_value=.25; L(mp.outputs[0],no.inputs['Vector'])
        r=n.new('ShaderNodeValToRGB'); e=r.color_ramp.elements; e[0].position=.3; e[0].color=rgb(dark); e[1].position=.72; e[1].color=rgb(light); x=e.new(.5); x.color=rgb(mid); L(no.outputs[0],r.inputs[0]); col=r.outputs[0]
        def mul(col,fac_out,a,bcol,lo,hi):
            rr=n.new('ShaderNodeValToRGB'); q=rr.color_ramp.elements; q[0].position=lo; q[0].color=rgb(a); q[1].position=hi; q[1].color=rgb(bcol); L(fac_out,rr.inputs[0])
            mx=n.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=1; L(col,mx.inputs[6]); L(rr.outputs[0],mx.inputs[7]); return mx.outputs[2]
        if pores:
            m2=n.new('ShaderNodeMapping'); m2.inputs['Scale'].default_value=(1.1,16,1); L(tc.outputs['Object'],m2.inputs[0])
            n2=n.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=2.4; n2.inputs['Detail'].default_value=4; L(m2.outputs[0],n2.inputs['Vector']); col=mul(col,n2.outputs[0],'#5a4a40','#ffffff',.3,.3+pores)
        if figure:
            m3=n.new('ShaderNodeMapping'); m3.inputs['Scale'].default_value=(1.5,.28,1); m3.inputs['Rotation'].default_value=(0,0,.12); L(tc.outputs['Object'],m3.inputs[0])
            n3=n.new('ShaderNodeTexNoise'); n3.inputs['Scale'].default_value=1.6; n3.inputs['Detail'].default_value=2; L(m3.outputs[0],n3.inputs['Vector']); col=mul(col,n3.outputs[0],'#a88c74','#ffffff',.35,.35+figure)
        if burst:  # kenarlara doğru koyulaşan cila
            cx,cy,rx,ry,stops=burst
            m4=n.new('ShaderNodeMapping'); m4.inputs['Location'].default_value=(-(cx-W/2)/rx,-cy/ry,0); m4.inputs['Scale'].default_value=(1/rx,1/ry,0); L(tc.outputs['Object'],m4.inputs[0])
            ln=n.new('ShaderNodeVectorMath'); ln.operation='LENGTH'; L(m4.outputs[0],ln.inputs[0])
            rr=n.new('ShaderNodeValToRGB'); q=rr.color_ramp.elements; q[0].position=stops[0][0]; q[0].color=rgb(stops[0][1]); q[1].position=stops[-1][0]; q[1].color=rgb(stops[-1][1])
            for p,cc in stops[1:-1]: z=q.new(p); z.color=rgb(cc)
            L(ln.outputs['Value'],rr.inputs[0]); mx=n.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=1; L(col,mx.inputs[6]); L(rr.outputs[0],mx.inputs[7]); col=mx.outputs[2]
        L(col,b.inputs['Base Color'])
        bp=n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=.05; L(no.outputs[0],bp.inputs['Height']); L(bp.outputs[0],b.inputs['Normal'])
    return mat(name,build,rough,0,coat)

def shape(name,pts,z0,z1,m,bevel=.03,holes=(),smooth=None):
    """Kapalı eğriden kalınlıklı parça; pts = (x,y) listesi"""
    cu=bpy.data.curves.new(name,'CURVE'); cu.dimensions='2D'; cu.fill_mode='BOTH'
    for q in (pts,*holes):
        s=cu.splines.new('POLY'); s.points.add(len(q)-1); s.use_cyclic_u=True
        for i,(x,y) in enumerate(q): s.points[i].co=(*P(x,y),0,1)
    cu.extrude=max(.001,(z1-z0)/2-bevel); cu.bevel_depth=bevel; cu.bevel_resolution=3; cu.offset=-bevel
    o=bpy.data.objects.new(name,cu); o.location.z=(z0+z1)/2; sc.collection.objects.link(o); cu.materials.append(m); return o
def rect(x0,x1,y0,y1,r=.05,k=5):
    out=[]
    for cx,cy,a in ((x1-r,y1-r,0),(x0+r,y1-r,90),(x0+r,y0+r,180),(x1-r,y0+r,270)):
        out+=[(cx+r*math.cos(math.radians(a+90*i/k)),cy+r*math.sin(math.radians(a+90*i/k))) for i in range(k+1)]
    return out
circle=lambda cx,cy,r,n=128,ry=None:[(cx+r*math.cos(2*math.pi*i/n),cy+(ry or r)*math.sin(2*math.pi*i/n)) for i in range(n)]
def ring(cx,cy,r0,r1,z,m,h=.012): return shape('ring',circle(cx,cy,r1),z,z+h,m,bevel=.002,holes=[circle(cx,cy,r0)])
def cyl(x,y,r,z0,z1,m,bev=.03,v=48,rot=None):
    bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=z1-z0,vertices=v,location=(*P(x,y),(z0+z1)/2)); o=bpy.context.object
    if rot: o.rotation_euler=rot
    b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=3; o.data.materials.append(m); bpy.ops.object.shade_smooth(); return o
def tube(pts,r,m):
    cu=bpy.data.curves.new('t','CURVE'); cu.dimensions='3D'; s=cu.splines.new('POLY'); s.points.add(len(pts)-1)
    for i,(x,y,z) in enumerate(pts): s.points[i].co=(*P(x,y),z,1)
    cu.bevel_depth=r; cu.bevel_resolution=4; o=bpy.data.objects.new('t',cu); sc.collection.objects.link(o); cu.materials.append(m)
def smoothpath(ctrl,n=24):
    """Catmull-Rom, kapalı"""
    out=[]; L=len(ctrl)
    for i in range(L):
        a,b,c,d=(Vector(ctrl[(i+k)%L]) for k in (-1,0,1,2))
        for j in range(n):
            t=j/n; out.append(tuple(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3)))
    return out
def mirror(top): return top+[(x,-y) for x,y in reversed(top)]

steel=flat('steel','#D9DBE0',rough=.22,metal=1); chrome=flat('chrome','#E4E6EA',rough=.08,metal=1); brass=flat('brass','#D8B46A',rough=.25,metal=1)
bone=flat('bone','#F1E9D6',rough=.35,coat=.3); black=flat('black','#0E0D10',rough=.3,coat=.5); pearl=flat('pearl','#EDEAE2',rough=.18,coat=1)
hole=flat('hole','#0A0605',rough=1)
ZB=0; ZT=.62        # gövde üstü
ZF=1.02             # klavye üstü
# ---- yalnız sap (solo): 17 perde, uzun; uygulamada yana kayar
if ID=='guitar': board=wood('board','#120C0A','#2A1C17','#46312A',sx=.07,sy=1.3,pores=.22,rough=.42,coat=.12,bump=.1); head=wood('head','#3A1A0E','#5C2E19','#7D452A',pores=.3,rough=.35,coat=.6); dm=pearl
elif ID=='ukulele': board=wood('board','#3A2117','#5C3826','#7E5138',sx=.07,sy=1.3,pores=.25,rough=.42,coat=.12,bump=.1); head=wood('head','#5E2D14','#8A4A22','#B06A38',pores=.3,rough=.3,coat=.7); dm=pearl
elif ID=='bass': board=wood('board','#C98F4C','#E0AC68','#EFC588',sx=.06,sy=1.1,rough=.2,coat=.9,bump=.01); head=board; dm=black
N0=1.5; fs=lambda f: N0+(W-N0)*(1-2**(-f/12))/(1-2**(-17/12))
shape('head',rect(-1,N0,-H/2+.1,H/2-.1,.1),.1,ZF-.2,head,bevel=.08)
shape('board',rect(N0-.1,W+1,-H/2+.04,H/2-.04,.12),0,ZF,board,bevel=.1)
for f in range(1,18): tube([(fs(f),-H/2+.08,ZF),(fs(f),H/2-.08,ZF)],.085,steel)
for f in {'guitar':[3,5,7,9,15],'ukulele':[3,5,7,10,15],'bass':[3,5,7,9,15]}[ID]+[12]:
    x=(fs(f-1)+fs(f))/2
    for y in ([0] if f!=12 else [H/N*(2 if N==6 else 1.5 if N==5 else 1),-H/N*(2 if N==6 else 1.5 if N==5 else 1)]): cyl(x,y,.27,ZF-.05,ZF+.004,dm,.002)
shape('nut',rect(N0-.3,N0+.02,-H/2+.04,H/2-.04,.05),.3,ZF+.16,bone,bevel=.06)
# ---- kamera, ışık
cam=bpy.data.cameras.new('c'); cam.type='ORTHO'; cam.ortho_scale=W; co=bpy.data.objects.new('c',cam); co.location=(0,0,30); sc.collection.objects.link(co); sc.camera=co
def area(loc,size,e,col=(1,1,1),sy=None):
    l=bpy.data.lights.new('l','AREA'); l.shape='RECTANGLE'; l.size=size; l.size_y=sy or size; l.energy=e; l.color=col; o=bpy.data.objects.new('l',l); o.location=loc; o.rotation_euler=(-Vector(loc)).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(o)
def sun(rot,e,col=(1,1,1),ang=.35):
    l=bpy.data.lights.new('s','SUN'); l.energy=e; l.angle=ang; l.color=col; o=bpy.data.objects.new('s',l); o.rotation_euler=rot; sc.collection.objects.link(o)
sun((-.75,-.35,0),2.6,(1,.96,.9)); sun((.8,.4,0),.7,(.88,.93,1))   # uzun sapın iki ucu da aynı aydınlıkta kalsın
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.9,.93,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=.5
nt=w.node_tree; tc=nt.nodes.new('ShaderNodeTexCoord'); wv=nt.nodes.new('ShaderNodeTexWave'); wv.inputs['Scale'].default_value=1.3; wv.inputs['Distortion'].default_value=1.2; cr=nt.nodes.new('ShaderNodeValToRGB'); e=cr.color_ramp.elements; e[0].position=.25; e[0].color=(.12,.13,.16,1); e[1].position=.7; e[1].color=(1.7,1.65,1.55,1); nt.links.new(tc.outputs['Generated'],wv.inputs[0]); nt.links.new(wv.outputs[0],cr.inputs[0]); nt.links.new(cr.outputs[0],nt.nodes['Background'].inputs[0])
sc.render.engine='CYCLES'; sc.cycles.samples=SAMP; sc.cycles.use_denoising=True; sc.render.film_transparent=True
try:
    p=bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type='METAL'; p.get_devices(); [setattr(d,'use',d.type=='METAL') for d in p.devices]; sc.cycles.device='GPU'
except Exception as ex: print('gpu yok',ex)
sc.view_settings.view_transform='Standard'; sc.render.resolution_x=WID; sc.render.resolution_y=round(WID*H/W); sc.render.filepath=OUT; sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_mode='RGBA'
bpy.ops.render.render(write_still=True); print('BITTI',ID)
