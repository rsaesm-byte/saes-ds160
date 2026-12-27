# Esculpe a figura da Estátua da Liberdade por funções de distância e gera malha com oclusão embutida
import numpy as np,base64,json
from skimage.measure import marching_cubes
import fast_simplification as fsim
N=np
def smin(a,b,k):h=N.clip(.5+.5*(b-a)/k,0,1);return b*(1-h)+a*h-k*h*(1-h)
def cap(P,a,b,ra,rb):
    a=N.array(a,'f4');b=N.array(b,'f4');ba=b-a;h=N.clip(((P[0]-a[0])*ba[0]+(P[1]-a[1])*ba[1]+(P[2]-a[2])*ba[2])/(ba@ba),0,1)
    return N.sqrt((P[0]-a[0]-ba[0]*h)**2+(P[1]-a[1]-ba[1]*h)**2+(P[2]-a[2]-ba[2]*h)**2)-(ra+(rb-ra)*h)
def eli(P,c,r):
    x,y,z=[(P[i]-c[i])/r[i] for i in range(3)];k=N.sqrt(x*x+y*y+z*z)+1e-6;g=N.sqrt((x/r[0])**2+(y/r[1])**2+(z/r[2])**2)+1e-6;return k*(k-1)/g
def dobra(t,s=.62): # prega: crista larga e vale fundo
    w=N.sin(t);return N.sign(w)*N.abs(w)**s
ys=[0,.35,.9,1.6,2.3,2.75,3.1,3.55,3.95,4.2,4.42,4.6];rx=[.80,.76,.70,.655,.60,.535,.51,.56,.60,.50,.30,.17];rz=[.70,.66,.60,.55,.50,.43,.405,.42,.40,.32,.23,.16]
def sdf(x,y,z):
    P=(x,y,z);th=N.arctan2(x,z);X=N.interp(y,ys,rx).astype('f4');Z=N.interp(y,ys,rz).astype('f4')
    cz=.05*N.sin(y*.9);k=N.sqrt((x/X)**2+((z-cz)/Z)**2)+1e-6
    saia=N.clip((2.9-y)/.6,0,1);torso=N.clip((y-2.5)/.5,0,1)*N.clip((4.35-y)/.35,0,1)
    f=.052*saia*(.55+.45*N.clip((2.6-y)/2.6,0,1))*(dobra(th*9+.55*N.sin(y*1.3)+.35*N.sin(th*3))+.45*dobra(th*17+y*.8+1.3))
    # manto cruzado: pregas diagonais que caem do ombro esquerdo (x+) para o quadril direito
    diag=(-x*.62+y*.8)*13+1.1*N.sin(y*2.1+x*2);f+=.034*torso*(dobra(diag,.7)+.4*N.sin(diag*2.1+1))*N.clip(z*3+.7,.25,1)
    barra=.05*N.exp(-((y-(1.72+.55*x+.12*N.sin(th*4)))/.06)**2)*(z>-.2);corpo=(k-1)*N.minimum(X,Z)*.82-f-barra
    corpo=N.maximum(N.maximum(corpo,-y),y-4.5)
    corpo=smin(corpo,eli(P,(.2,1.75,.34),(.24,.55,.24)),.22)                       # joelho à frente
    for s in(-1,1):corpo=smin(corpo,eli(P,(s*.21,3.72,.27),(.2,.21,.17)),.13)
    corpo=smin(corpo,cap(P,(-.42,4.18,0),(.42,4.18,0),.2,.2),.16)
    # braço direito erguido, manga solta com pregas
    sl=.03*dobra((x*1.0+y*.55)*19+z*6,.7);corpo=smin(corpo,cap(P,(-.46,4.15,0),(-.80,4.86,.03),.25,.215)-sl,.12)
    corpo=smin(corpo,cap(P,(-.60,4.25,-.05),(-.66,3.70,-.12),.15,.07)-sl*.8,.16)
    d=smin(corpo,cap(P,(-.80,4.86,.03),(-.86,5.62,.09),.118,.082),.05)
    d=smin(d,eli(P,(-.862,5.76,.1),(.098,.125,.1)),.05)
    for i in range(4):d=smin(d,cap(P,(-.95,5.70+i*.048,.13),(-.79,5.705+i*.048,.2),.027,.025),.012)
    d=smin(d,cap(P,(-.78,5.66,.06),(-.80,5.80,.18),.03,.026),.02)
    # braço esquerdo com a tábua e queda do manto
    sl2=.032*dobra(y*3+(x-z)*17,.7);d=smin(d,cap(P,(.47,4.12,0),(.74,3.30,.08),.225,.2)-sl2,.13);d=smin(d,cap(P,(.74,3.30,.08),(.60,3.18,.56),.17,.105)-sl2*.6,.08)
    d=smin(d,eli(P,(.58,3.16,.66),(.085,.075,.12)),.05)
    for i in range(4):d=smin(d,cap(P,(.52+i*.043,3.12,.72),(.53+i*.043,3.2,.80),.024,.021),.012)
    qx=.70+.05*N.sin(y*3);qd=N.sqrt(((x-qx)/.19)**2+((z-.12)/.30)**2)-1;man=N.maximum(qd*.17-.035*dobra(z*26+y*1.2+x*8,.7),N.maximum(y-3.32,1.15+.45*N.abs(z-.1)-y));d=smin(d,man,.09)
    # pescoço, cabeça e rosto
    d=smin(d,cap(P,(0,4.35,-.02),(0,4.78,.03),.155,.135),.07)
    H=eli(P,(0,5.02,.03),(.232,.318,.262));H=smin(H,eli(P,(0,4.85,.105),(.155,.155,.155)),.09);H=smin(H,eli(P,(0,4.775,.185),(.062,.048,.055)),.05)
    for s in(-1,1):H=smin(H,eli(P,(s*.115,4.92,.165),(.085,.075,.08)),.06)
    H=smin(H,cap(P,(-.12,5.085,.245),(.12,5.085,.245),.034,.034),.035)
    for s in(-1,1):
        H=-smin(-H,eli(P,(s*.088,5.025,.292),(.054,.026,.044)),.02);H=smin(H,eli(P,(s*.088,5.02,.244),(.044,.026,.036)),.008);H=smin(H,cap(P,(s*.045,5.066,.262),(s*.135,5.068,.225),.008,.007),.014)
    H=smin(H,cap(P,(0,5.075,.262),(0,4.945,.318),.022,.034),.022)
    for s in(-1,1):H=smin(H,eli(P,(s*.03,4.932,.288),(.024,.018,.026)),.014)
    H=smin(H,eli(P,(0,4.873,.262),(.062,.015,.032)),.012);H=smin(H,eli(P,(0,4.842,.258),(.052,.017,.03)),.012);H=-smin(-H,eli(P,(0,4.857,.297),(.055,.005,.03)),.006)
    # cabelo ondulado repartido ao meio e coque
    oy=.011*N.sin((y+N.abs(x)*.75)*40+1.6*N.sin(z*13+y*5))+.005*N.sin((y+N.abs(x)*.4)*88+2*N.sin(z*17))
    C=eli(P,(0,5.06,-.035),(.274,.315,.275))
    C=N.maximum(C,(z-(.10+.42*N.clip(y-5.13,0,.3)))*.8)-oy;C=smin(C,eli(P,(0,4.93,-.275),(.135,.13,.12))-oy,.05)
    for s in(-1,1):C=smin(C,cap(P,(s*.17,4.88,-.10),(s*.15,4.48,-.09),.07,.05)-oy*.7,.07)
    d=smin(d,smin(H,C,.018),.03)
    for s,zz in((-1,.42),(1,.60)):d=smin(d,eli(P,(s*.28,.07,zz+.12),(.15,.10,.26)),.05)                 # pés
    return d
h=.0165;gx=N.arange(-1.35,1.25,h,dtype='f4');gy=N.arange(-.06,6.0,h,dtype='f4');gz=N.arange(-1.0,1.12,h,dtype='f4')
V=N.empty((len(gx),len(gy),len(gz)),'f4')
for i in range(0,len(gx),16):
    X,Y,Z=N.meshgrid(gx[i:i+16],gy,gz,indexing='ij');V[i:i+16]=sdf(X,Y,Z)
v,f,_,_=marching_cubes(V,0,spacing=(h,h,h));v=v+[gx[0],gy[0],gz[0]];print(len(v),len(f))
v=v.astype('f4');v,f=fsim.simplify(v,f.astype('i4'),target_count=52000);print(len(v),len(f))
e=.006;g=N.stack([sdf(*(v+N.eye(3,dtype='f4')[i]*e).T)-sdf(*(v-N.eye(3,dtype='f4')[i]*e).T) for i in range(3)],1);n=g/(N.linalg.norm(g,axis=1,keepdims=True)+1e-9)
ao=N.zeros(len(v));
for d,w in((.03,1.1),(.07,.8),(.15,.55),(.32,.35)):ao+=w*N.clip(d-sdf(*(v+n*d).astype('f4').T),0,d)/d
ao=N.clip(1-ao*.5,.15,1)
a,b,c=v[f[:,0]],v[f[:,1]],v[f[:,2]];fl=(N.cross(b-a,c-a)*(n[f[:,0]])).sum(1)<0;f=f[:,::-1] if fl.mean()>.5 else f;f=N.ascontiguousarray(f)
B=lambda x:base64.b64encode(x.tobytes()).decode();assert len(v)<65536
open('app/js/estatua.js','w').write('/* Escultura gerada para este projeto (src/estatua.py) */\nwindow.ESTATUA={p:"%s",n:"%s",i:"%s"};'%(B(N.round(v*4000).astype('<i2')),B(N.concatenate([N.round(n*127),N.round(ao*127)[:,None]],1).astype('i1')),B(f.astype('<u2'))))
import os;print(os.path.getsize('app/js/estatua.js'))
