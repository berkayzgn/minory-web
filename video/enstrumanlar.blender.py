# Minory "Çal" ekranı enstrümanları. blender -b -P enst.py -- <guitar|ukulele|bass> <çıktı.png> <genişlik> <örnek>
import bpy, sys, math
from mathutils import Vector
ID, OUT, WID, SAMP = sys.argv[sys.argv.index('--')+1:][:4]; WID=int(WID); SAMP=int(SAMP)
W,H=26.0,16.0            # sahne ölçüsü; 1 birim = 100 px (2600x1600)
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
# ---- gövde
if ID!='bass':
    cx=17.0; R=2.15 if ID=='guitar' else 1.75
    if ID=='guitar':
        top=[(13.05,1.2),(13.0,3.2),(13.25,4.7),(14.1,5.75),(15.4,6.05),(16.8,5.6),(18.0,5.15),(19.2,5.45),(20.6,6.55),(22.4,7.35),(24.6,7.45),(27,6.8),(28.6,4.6),(29.1,1.6)]
        body=wood('top','#D9A055','#EBBB78','#F6D49A',sx=.035,sy=8,rough=.26,coat=.9,bump=.02,burst=(20,0,13,9.4,[(0,'#ffffff'),(.55,'#fff4e4'),(.8,'#d9a878'),(1,'#8a5230')]))
        side=wood('side','#2E140C','#4C2416','#6B3520',rough=.3,coat=.6); bind=flat('bind','#F0E4C8',rough=.3,coat=.4)
        board=wood('board','#120C0A','#251915','#3A2820',sx=.1,sy=3,pores=.22,rough=.5,coat=.05,bump=.12); head=wood('head','#3A1A0E','#5C2E19','#7D452A',pores=.3,rough=.35,coat=.6)
        brm=wood('bridge','#1E100B','#3A2117','#54331F',pores=.25,rough=.45,coat=.1); frm=steel
    else:
        top=[(13.05,1.0),(13.05,2.7),(13.4,4.0),(14.4,4.85),(15.7,4.95),(17,4.45),(18.2,4.15),(19.4,4.5),(20.8,5.5),(22.6,6.15),(24.6,6.1),(26.8,5.4),(28.2,3.6),(28.6,1.3)]
        body=wood('top','#8A4A1E','#C07A38','#E8A85A',sx=.08,sy=2.8,pores=.3,rough=.28,coat=.8,bump=.02,figure=.5,burst=(19.5,0,12.5,8,[(0,'#ffffff'),(.6,'#f3dcc4'),(1,'#6a3a22')]))
        side=wood('side','#2A130A','#47220F','#61321A',rough=.3,coat=.6); bind=flat('bind','#EFE0BE',rough=.3,coat=.4)
        board=wood('board','#2A1710','#44281B','#5F3B29',sx=.1,sy=3,pores=.25,rough=.5,coat=.05,bump=.1); head=wood('head','#5E2D14','#8A4A22','#B06A38',pores=.3,rough=.3,coat=.7)
        brm=wood('bridge','#2A1710','#44281B','#5F3B29',pores=.25,rough=.45,coat=.1); frm=steel
    out=smoothpath(mirror(top)); hc=circle(cx,0,R)
    c=(20,0); grow=lambda q,d:[(x+d*(x-c[0])/math.hypot(x-c[0],y-c[1]),y+d*(y-c[1])/math.hypot(x-c[0],y-c[1])) for x,y in q]
    shape('side',out,-1.1,ZT-.06,side,bevel=.08)
    shape('bind',grow(out,-.1),ZT-.3,ZT-.01,bind,bevel=.05,holes=[hc])
    shape('purf',grow(out,-.22),ZT-.2,ZT-.004,black,bevel=.01,holes=[hc])
    shape('top',grow(out,-.29),ZT-.2,ZT,body,bevel=.012,holes=[hc])
    # deliğin içi
    shape('in',circle(cx,0,R+.6),-1.05,-.95,wood('in','#5a3018','#7a4626','#955c36',rough=.7,coat=0),bevel=.01)
    # rozet
    dk=flat('rd','#22100A',rough=.35,coat=.6); cr=flat('rc','#EBD9B0',rough=.35,coat=.6); rd=flat('rr','#9A3B22',rough=.35,coat=.6); gr=flat('rg','#3E5B3A',rough=.35,coat=.6)
    for a,b_,m in ((.1,.16,dk),(.2,.24,cr),(.24,.31,dk),(.69,.76,dk),(.76,.8,cr),(.84,.9,dk)): ring(cx,0,R+a,R+b_,ZT-.004,m)
    ring(cx,0,R+.31,R+.69,ZT-.006,cr)
    K=96 if ID=='guitar' else 72
    for i in range(K):
        for j,(ra,rb) in enumerate(((.33,.45),(.45,.56),(.56,.67))):
            a0=2*math.pi*(i+(.5 if j%2 else 0))/K; a1=a0+math.pi/K*1.05; m=(dk,rd if i%2 else gr,dk)[j]
            shape('t',[(cx+(R+q)*math.cos(a),(R+q)*math.sin(a)) for q,a in ((ra,a0),(rb,a0),(rb,a1),(ra,a1))],ZT,ZT+.012,m,bevel=.002)
    ring(cx,0,R-.0,R+.05,ZT-.1,dk,h=.1)
    # köprü: orta blok + kanatlar + eyer + bağlama bloğu
    bw=SPAN/2+.55
    shape('wing',rect(BR-.42,BR+.78,-bw-1.15,bw+1.15,.3),ZT,ZT+.13,brm,bevel=.06)
    shape('bl',rect(BR-.34,BR+.12,-bw,bw,.06),ZT,ZT+.42,brm,bevel=.05); shape('tie',rect(BR+.3,BR+.76,-bw,bw,.06),ZT,ZT+.36,brm,bevel=.05)
    for a in (.33,.66): shape('ti',rect(BR+a,BR+a+.07,-bw+.05,bw-.05,.02),ZT+.34,ZT+.385,bone,bevel=.012)
    shape('saddle',rect(BR-.06,BR+.07,-SPAN/2-.3,SPAN/2+.3,.04),ZT,ZT+.6,bone,bevel=.03)
    for y in ys:
        tube([(BR,y,ZT+.62),(BR+.36,y,ZT+.4),(BR+.74,y,ZT+.4),(BR+.79,y+.05,ZT+.2),(BR+.6,y+.12,ZT+.41),(BR+.4,y+.1,ZT+.41)],.024,bone)
    fend=19 if ID=='guitar' else 17
else:
    top=[(13.7,1.6),(12.2,2.6),(10.9,3.55),(10.35,4.45),(11.0,5.1),(12.6,5.15),(14.6,4.75),(16.8,4.7),(19,5.5),(21.4,6.3),(24.2,6.35),(27,5.2),(28.7,2.4),(28.6,-1.4),(27,-4.9),(24.4,-6.6),(21.4,-6.6),(18.8,-5.5),(16.8,-4.95),(15.2,-5.2),(13.6,-5.35),(12.75,-4.7),(12.9,-3.9),(13.8,-3.1),(14.2,-2.2),(14.1,-1.2),(14.0,0)]
    body=wood('top','#B98A4A','#DDB06C','#F2CF92',sx=.07,sy=1.7,rough=.2,coat=1,bump=.0,pores=.35,burst=(20,0,10.2,7.4,[(0,'#ffd98a'),(.42,'#f5b04a'),(.66,'#a83a14'),(.86,'#2a0b07'),(1,'#0c0504')]))
    out=smoothpath(top); shape('b',out,-1.3,ZT,body,bevel=.34)
    board=wood('board','#C98F4C','#E0AC68','#EFC588',sx=.08,sy=2.2,rough=.2,coat=.9,bump=.01); head=board
    tort=mat('pg',lambda nt,b:None,rough=.12,coat=1)
    nt=tort.node_tree; n=nt.nodes; v=n.new('ShaderNodeTexNoise'); v.inputs['Scale'].default_value=1.1; v.inputs['Detail'].default_value=5; v.inputs['Distortion'].default_value=1.6; r=n.new('ShaderNodeValToRGB'); e=r.color_ramp.elements; e[0].position=.42; e[0].color=rgb('#1c0805'); e[1].position=.68; e[1].color=rgb('#9c3c17'); x=e.new(.55); x.color=rgb('#4d160a'); tc=n.new('ShaderNodeTexCoord'); nt.links.new(tc.outputs['Object'],v.inputs[0]); nt.links.new(v.outputs[0],r.inputs[0]); nt.links.new(r.outputs[0],n['Principled BSDF'].inputs['Base Color'])
    pg=smoothpath([(14.1,2.9),(16.4,3.3),(18.4,3.0),(19.6,2.0),(20.4,.2),(21.3,-1.9),(22.9,-3.3),(23.2,-4.6),(21.8,-5.1),(19.6,-4.5),(17.6,-3.9),(15.6,-3.95),(14.3,-3.3),(14.0,-1),(14.0,1)])
    shape('pw',pg,ZT,ZT+.05,flat('w','#EFE9DA',rough=.3),bevel=.015); shape('pg',[(x-.05*(x-18)/5,y*.985) for x,y in pg],ZT+.04,ZT+.085,tort,bevel=.015)
    for x,y in ((14.5,2.65),(18.2,2.75),(21.9,-4.75),(15.2,-3.65),(19.1,-4.1)): cyl(x,y,.1,ZT+.08,ZT+.13,chrome,.02)
    # P manyetik (iki parça) + J manyetik
    for y0,y1,x0 in ((-.55,SPAN/2+.55,17.2),(-SPAN/2-.55,-.6,18.15)):
        shape('pu',rect(x0,x0+1.05,y0,y1,.18),ZT+.05,ZF-.06,black,bevel=.06)
    shape('ju',rect(20.55,21.2,-SPAN/2-.5,SPAN/2+.5,.12),ZT,ZF-.06,black,bevel=.06)
    for i,y in enumerate(ys):
        x=17.72 if i<3 else 18.67
        for d in (-.27,.27): cyl(x,y+d,.13,ZF-.1,ZF-.0,steel,.03); cyl(20.87,y+d*.8,.11,ZF-.1,ZF-.0,steel,.03)
    shape('bp',rect(BR-.75,BR+1.55,-SPAN/2-.75,SPAN/2+.75,.12),ZT,ZT+.1,chrome,bevel=.04); shape('bb',rect(BR+1.35,BR+1.58,-SPAN/2-.75,SPAN/2+.75,.05),ZT,ZT+.55,chrome,bevel=.05)
    for y in ys:
        cyl(BR,y,.23,-.36,.36,chrome,.04,rot=(math.pi/2,0,0)).location.z=ZT+.33
        tube([(BR+.2,y,ZT+.3),(BR+1.4,y,ZT+.3)],.05,steel); tube([(BR,y,ZT+.58),(BR+1.4,y,ZT+.42)],.06,steel); cyl(BR+1.6,y,.13,ZT+.2,ZT+.5,brass,.03)
    for x,y in ((23.6,-3.9),(24.9,-3.5),(26.0,-2.8)): cyl(x,y,.42,ZT,ZT+.5,chrome,.08); cyl(x,y,.5,ZT,ZT+.08,chrome,.02)
    bone=flat('nut','#F1E9D6',rough=.35); frm=steel; fend=20
# ---- sap
FE=min(fx(fend)+.12,(17.0-R*.86) if ID!='bass' else 99)
shape('neck',rect(NUT-.2,FE-.05,-NH+.03,NH-.03,.05),.1 if ID!='bass' else .35,ZF-.2,head,bevel=.06)
shape('board',rect(NUT,FE,-NH,NH,.05),ZF-.24,ZF,board,bevel=.035)
for f in range(1,fend+1):
    x=fx(f)
    if x<FE-.05: tube([(x,-NH+.02,ZF+.0),(x,NH-.02,ZF+.0)],.045,frm)
dots={'guitar':[5,7,9],'ukulele':[5,7,10],'bass':[3,5,7,9,15,17,19]}[ID]; dm=black if ID=='bass' else pearl
for f in dots+[12]:
    x=(fx(f-1)+fx(f))/2; r=.17 if ID!='bass' else .2
    if x>FE: continue
    q=[0] if f!=12 else [SPAN*.3*(1 if N==6 else 1.1),-SPAN*.3*(1 if N==6 else 1.1)]
    for y in q: cyl(x,y,r,ZF-.05,ZF+.004,dm,.002)
shape('nut',rect(NUT-.24,NUT+.02,-NH,NH,.04),.3,ZF+.13,bone,bevel=.04)
# ---- baş
if ID=='guitar':
    slots=[rect(-3,2.55,s*1.35-.42,s*1.35+.42,.4,10) for s in (1,-1)]
    shape('hd',[(NUT-.2,-NH),(NUT-.2,NH),(2.7,NH+.05),(2.2,NH+.55),(-3,NH+.95),(-3,-NH-.95),(2.2,-NH-.55),(2.7,-NH-.05)],-.2,ZF-.22,head,bevel=.07,holes=slots)
    for s in (1,-1):
        for x in (1.35,-1.0): cyl(x,s*1.35,.2,-.7,.7,bone,.03,rot=(math.pi/2,0,0)).location.z=.45; tube([(x,s*2.6,.45),(x,s*4.6,.45)],.09,brass); shape('kn',rect(x-.32,x+.32,min(s*4.3,s*5.1),max(s*4.3,s*5.1),.2),.25,.65,pearl,bevel=.12)
    posts=[(-4,1.75),(-1.0,1.5),(1.35,1.2),(1.35,-1.2),(-1.0,-1.5),(-4,-1.75)]
elif ID=='ukulele':
    shape('hd',[(NUT-.2,-NH),(NUT-.2,NH),(2.8,NH+.05),(2.3,NH+.7),(-3,NH+1.1),(-3,-NH-1.1),(2.3,-NH-.7),(2.8,-NH-.05)],-.1,ZF-.2,head,bevel=.08)
    posts=[(-.9,1.75),(1.5,1.7),(1.5,-1.7),(-.9,-1.75)]
    for x,y in posts:
        cyl(x,y,.36,ZF-.22,ZF-.1,chrome,.04); cyl(x,y,.17,ZF-.2,ZF+.35,chrome,.05); s=1 if y>0 else -1
        tube([(x,s*3,.4),(x,s*3.9,.4)],.1,chrome); shape('kn',rect(x-.36,x+.36,min(s*3.7,s*4.5),max(s*3.7,s*4.5),.22),.15,.65,pearl,bevel=.14)
else:
    shape('hd',smoothpath([(NUT-.2,NH),(2.7,NH+.1),(2.1,NH+.75),(.6,NH+1.0),(-3,NH+1.0),(-3,-NH+.1),(0,-NH-.25),(2.0,-NH-.55),(2.8,-NH-.2),(NUT-.2,-NH),(NUT-.2,0)]),-.1,ZF-.22,head,bevel=.09)
    posts=[(1.55,2.4),(-.7,2.2),(-3,1.9),(-5,1.6),(-7,1.3)]
    for x,y in posts[:2]:
        cyl(x,y,.52,ZF-.24,ZF-.14,chrome,.03); cyl(x,y,.3,ZF-.2,ZF+.42,chrome,.05); tube([(x,3.2,.4),(x,4.6,.4)],.13,chrome); shape('kn',smoothpath([(x-.55,4.6),(x-.6,5.2),(x,5.45),(x+.6,5.2),(x+.55,4.6),(x,4.45)]),.2,.6,chrome,bevel=.12)
SW={'guitar':[.05,.044,.038,.034,.03,.026],'ukulele':[.03,.04,.035,.028],'bass':[.1,.085,.072,.06,.048]}[ID]
sm=lambda i: steel if ID=='bass' else (brass if ID=='guitar' and i<3 else bone)
for i,(x,y) in enumerate(posts): tube([(NUT-.1,ys[i],ZF+.15),(x+.1,y,ZF+.1 if ID!='guitar' else .66)],SW[i],sm(i))
# ---- kamera, ışık
cam=bpy.data.cameras.new('c'); cam.type='ORTHO'; cam.ortho_scale=W; co=bpy.data.objects.new('c',cam); co.location=(0,0,30); sc.collection.objects.link(co); sc.camera=co
def area(loc,size,e,col=(1,1,1),sy=None):
    l=bpy.data.lights.new('l','AREA'); l.shape='RECTANGLE'; l.size=size; l.size_y=sy or size; l.energy=e; l.color=col; o=bpy.data.objects.new('l',l); o.location=loc; o.rotation_euler=(-Vector(loc)).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(o)
area((-8,13,13),9,2600,(1,.96,.9)); area((10,-14,12),12,700,(.88,.93,1)); area((0,16,6),22,900,(1,1,1),2)
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.9,.93,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=.5
nt=w.node_tree; tc=nt.nodes.new('ShaderNodeTexCoord'); wv=nt.nodes.new('ShaderNodeTexWave'); wv.inputs['Scale'].default_value=1.3; wv.inputs['Distortion'].default_value=1.2; cr=nt.nodes.new('ShaderNodeValToRGB'); e=cr.color_ramp.elements; e[0].position=.25; e[0].color=(.12,.13,.16,1); e[1].position=.7; e[1].color=(1.7,1.65,1.55,1); nt.links.new(tc.outputs['Generated'],wv.inputs[0]); nt.links.new(wv.outputs[0],cr.inputs[0]); nt.links.new(cr.outputs[0],nt.nodes['Background'].inputs[0])
sc.render.engine='CYCLES'; sc.cycles.samples=SAMP; sc.cycles.use_denoising=True; sc.render.film_transparent=True
try:
    p=bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type='METAL'; p.get_devices(); [setattr(d,'use',d.type=='METAL') for d in p.devices]; sc.cycles.device='GPU'
except Exception as ex: print('gpu yok',ex)
sc.view_settings.view_transform='Standard'; sc.render.resolution_x=WID; sc.render.resolution_y=round(WID*H/W); sc.render.filepath=OUT; sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_mode='RGBA'
bpy.ops.render.render(write_still=True); print('BITTI',ID)
