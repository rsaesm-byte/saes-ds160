# Escultura do Cristo Redentor para a cena do Rio. Volume contínuo (campo de distância) > malha > js/cristo.js
# pip install numpy scikit-image scipy fast-simplification ; python3 cristo.py saida.js
import numpy as np,base64,sys
from skimage.measure import marching_cubes
from scipy.ndimage import map_coordinates
import fast_simplification as fs
f=np.float32
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
mix=lambda a,b,t:a+(b-a)*t
smin=lambda a,b,k:(lambda h:mix(b,a,h)-k*h*(1-h))(np.clip(.5+.5*(b-a)/k,0,1))
smax=lambda a,b,k:-smin(-a,-b,k)
def cap(p,a,b,r0,r1=None):
    r1=r0 if r1 is None else r1;a=np.array(a,f);b=np.array(b,f);ba=b-a;q=[p[i]-a[i] for i in range(3)];h=np.clip(sum(q[i]*ba[i] for i in range(3))/(ba@ba),0,1)
    return np.sqrt(sum((q[i]-ba[i]*h)**2 for i in range(3)))-mix(r0,r1,h)
def eli(p,c,r):
    k=np.sqrt(sum(((p[i]-c[i])/r[i])**2 for i in range(3)));k2=np.sqrt(sum(((p[i]-c[i])/r[i]**2)**2 for i in range(3)))+1e-6
    return k*(k-1)/k2
def poli(x,y,P):
    P=np.array(P,f);d=np.full(x.shape,1e9,f);s=np.ones(x.shape,f);n=len(P)
    for i in range(n):
        a,b=P[i],P[i-1];e=b-a;wx,wy=x-a[0],y-a[1];h=np.clip((wx*e[0]+wy*e[1])/(e@e),0,1);d=np.minimum(d,(wx-e[0]*h)**2+(wy-e[1]*h)**2)
        c1,c2,c3=y>=a[1],y<b[1],e[0]*wy>e[1]*wx;s=np.where((c1&c2&c3)|(~c1&~c2&~c3),-s,s)
    return s*np.sqrt(d)
dobra=lambda t:np.abs(np.sin(t))**.85   # gomo redondo com vinco fundo
Y=[0,4,8,12,16,19,21.5,23.4,24.6,25.4,26.2,27.4];RX=[4.0,3.8,3.66,3.62,3.7,3.8,3.9,3.75,3.0,1.95,1.2,.9];RZ=[3.1,2.9,2.75,2.7,2.7,2.65,2.5,2.2,1.8,1.45,1.15,.8]
def corpo(p):
    x,y,z=p;rx=np.interp(y,Y,RX).astype(f);rz=np.interp(y,Y,RZ).astype(f);zz=z-.12*np.sin(y*.12)
    # tronco
    k=np.sqrt((x/rx)**2+(zz/rz)**2);d=(k-1)*np.minimum(rx,rz)*.93;d=np.maximum(d,-y);d=np.maximum(d,y-27)
    a=np.arctan2(x/rx,zz/rz)
    # barra do manto: na frente desce do quadril direito para o joelho esquerdo; atrás, da axila direita ao joelho
    u=sm(-3.9,3.9,x);ye=mix(mix(20.,8.6,u),mix(13.8,8.4,u),sm(-1.4,1.4,z))+.25*np.sin(a*9)+.22*np.sin(a*4+1)
    man=sm(-.10,.22,y-ye)
    # túnica: pregas verticais fundas
    tun=(.30*dobra(a*13+.10*np.sin(y*.5))+.05*np.sin(a*39+y*.2)-.30)*(1-man)*(1-.35*sm(10,14,y))
    # manto: na frente, dobras em leque a partir do ombro esquerdo; atrás, diagonais
    ph=np.arctan2(y-26.2,x-4.6);r=np.hypot(y-26.2,x-4.6);lq=(dobra(ph*9.5+.5*np.sin(r*.35))*.30+dobra(ph*19+r*.12+1)*.10)*sm(1.5,7,r)
    n=(14*x+8*y)/16.1;ds=dobra(n*1.05+.35*np.sin(y*.3))*.26+dobra(n*2.3+1)*.08
    fr=sm(-.7,.7,z);m=mix(ds,lq,fr)
    # gola em U
    rg=np.hypot(x*1.12,(y-27.6)*.92);go=sm(5.6,4.4,rg)*fr;m=mix(m,dobra(rg*2.6+.15*x)*.26-.20*sm(2.6,1.2,rg),go)
    inc=tun+man*(.34+m-.14)
    # pano que cai do ombro esquerdo, com a ponta em zigue-zague
    yb=6.9+.55*np.abs(((x*1.05)%1.)-.5)*2;pn=sm(1.25,1.60,x)*sm(yb-.05,yb+.22,y)*(1-sm(23.2,24.6,y))*sm(.0,.7,z);inc=inc*(1-.55*pn)+pn*(.42+.24*dobra((x-1.4)*3.3+.12*np.sin(y*.6)))
    # pregas juntas no quadril direito
    hp=np.exp(-((x+3.5)/1.0)**2-((y-14.6)/2.3)**2)*sm(-1.6,.6,z);inc=inc+hp*(.34+.22*np.sin(y*3.4+x*1.2))
    d=d-inc
    # mangas largas
    X=np.abs(x);s=np.sign(x);P=[(1.6,25.3),(4,24.95),(8,24.75),(11.5,25.05),(11.3,23.9),(10.6,22.4),(9.7,21.0),(8.8,20.0),(7.4,20.2),(5.9,19.8),(4.7,18.9),(3.6,17.4),(1.6,16.4)]
    d2=poli(X,y,P);hz=mix(.42,1.30,sm(17.5,23.8,y))*mix(1.25,.92,sm(3,11,X));zc=.05
    q=np.arctan2(27.2-y,X-.2);fo=(dobra(q*11+.35*np.sin(X*.6))*.24+dobra(q*23+X*.2)*.07)*sm(2.6,5.2,X)*sm(25.2,23.6,y)
    ab=np.abs(z-zc)-hz;ma=smax(d2+.10,ab,.75)-fo
    # boca da manga: oca, com o punho saindo de dentro
    oc=smax(smax(d2+.42,np.abs(z-zc)-hz+.30,.25),-(poli(X,y,[(20,30),(10.55,30),(10.35,24),(9.6,22.2),(8.3,20.2),(8,15),(20,15)])*-1+0),.15)
    om=cap((X,y,z),(2.2,23.6,0),(9.6,23.95,.05),1.28,1.0);ma=smin(ma,om,.45)
    ma=smax(ma,-oc,.10);d=smin(d,ma,.70)
    # antebraço e mãos abertas, palma para a frente
    A=(X,y,z);h=cap(A,(8.6,24.05,.05),(11.9,24.35,.12),.62,.50);h=smin(h,eli(A,(12.35,24.42,.16),(.95,.66,.34)),.25)
    for i,(yy,L) in enumerate([(24.88,1.42),(24.58,1.66),(24.27,1.60),(23.98,1.28)]):h=smin(h,cap(A,(12.8,yy-.02,.17),(12.8+L,yy+.16-.07*i,.30),.185,.135),.07)
    h=smin(h,cap(A,(12.0,24.85,.30),(12.75,25.42,.52),.20,.14),.14);return smin(d,h,.10)
def cabeca(p):
    x,y0,z0=p;t=.13;y=25.6+(y0-25.6)*np.cos(t)+(z0)*np.sin(t);z=(z0)*np.cos(t)-(y0-25.6)*np.sin(t);X=np.abs(x);p=(x,y,z);A=(X,y,z)
    a=np.arctan2(x,z);ra=np.hypot(x,z)
    ros=smin(eli(p,(0,28.05,.22),(1.02,1.62,1.22)),eli(p,(0,26.95,.62),(.72,.92,.80)),.35)
    ros=smin(ros,cap(A,(0,28.42,1.38),(.66,28.36,1.10),.13,.12),.14)            # sobrancelhas
    ros=smax(ros,-eli(A,(.40,28.06,1.50),(.27,.17,.22)),.12)                       # órbitas
    ros=smin(ros,eli(A,(.40,28.05,1.17),(.21,.13,.15)),.03)                        # pálpebras
    ros=smin(ros,cap(p,(0,28.35,1.40),(0,27.62,1.70),.10,.165),.10);ros=smin(ros,cap(A,(0,27.58,1.56),(.15,27.60,1.45),.11,.09),.06)
    ros=smin(ros,cap(A,(.62,27.75,.95),(.55,27.5,1.0),.2),.3)
    ros=smin(ros,cap(A,(.02,27.32,1.50),(.50,27.02,1.18),.13,.10),.06)            # bigode
    ros=smin(ros,cap(A,(0,27.08,1.44),(.17,27.09,1.38),.075),.04)
    ba=smin(eli(p,(0,26.55,.88),(.66,.92,.62)),cap(A,(.17,26.4,1.0),(.20,25.72,1.02),.34,.16),.2)-.045*np.sin(x*15+np.sin(y*3)*1.2)*sm(27.2,26.6,y);ros=smin(ros,ba,.12)
    # cabelo repartido ao meio, em ondas até os ombros
    on=.075*np.sin(a*17+np.sin(y*2.1+X*2)*1.5)+.04*np.sin(a*33+y*1.4)
    ca=eli(p,(0,28.22,-.10),(1.38,1.74,1.42));ca=smin(ca,eli(p,(0,26.6,-.62),(1.42,2.0,.95)),.4);ca=smin(ca,cap(A,(1.10,28.1,.25),(1.22,25.7,.36),.40,.44),.35)
    ca=smax(ca,-eli(p,(0,27.55,1.62),(.93,1.72,1.35)),.14)+.02*np.exp(-(X/.06)**2)*(y>29)-on*sm(29.9,29.2,y)*(1-.92*sm(.35,.95,z)*sm(27.6,28.4,y))
    return smin(ros,ca,.05)
def malha(fn,lo,hi,h,alvo):
    ax=[np.arange(lo[i],hi[i],h,dtype=f) for i in range(3)];nx=len(ax[0]);V=np.empty([len(a) for a in ax],f)
    for i in range(0,nx,24):V[i:i+24]=fn(np.meshgrid(ax[0][i:i+24],ax[1],ax[2],indexing='ij'))
    v,t,_,_=marching_cubes(V,0);t=t[:,::-1];v2,t2=fs.simplify(v.astype(f),t.astype(np.int32),target_reduction=1-alvo/len(t),agg=7)
    g=np.gradient(V);am=lambda G,q:map_coordinates(G,q.T,order=1,mode='nearest');n=np.stack([am(c,v2) for c in g],1);n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9
    # sombra nas dobras: quanto espaço livre há à frente de cada ponto
    oc=np.ones(len(v2))
    for D,w in((.35,.5),(.9,.35),(2.0,.25)):oc-=w*np.clip(1-am(V,v2+n*D/h)/D,0,1)
    fc=np.cross(v2[t2[:,1]]-v2[t2[:,0]],v2[t2[:,2]]-v2[t2[:,0]]);s=np.sum((fc*n[t2[:,0]]).sum(1));t2=t2 if s>0 else t2[:,::-1]
    return v2*h+np.array(lo,f),t2,n,np.clip(oc,0,1)
a=malha(corpo,(-15.2,-.3,-4.6),(15.2,27.2,4.8),.13,17000);b=malha(cabeca,(-2.6,24.4,-2.6),(2.6,30.6,2.9),.055,6500)
v=np.concatenate([a[0],b[0]]);t=np.concatenate([a[1],b[1]+len(a[0])]);n=np.concatenate([a[2],b[2]]);o=np.concatenate([a[3],b[3]]);print(len(v),len(t),v.min(0),v.max(0))
e=lambda A:base64.b64encode(A.tobytes()).decode();N=np.concatenate([np.round(n*127),np.round(o[:,None]*127)],1).astype(np.int8)
open(sys.argv[1],'w').write('/* Escultura gerada para este projeto (src/cristo.py) */\nwindow.CRISTO={p:"%s",n:"%s",i:"%s"};'%(e(np.round(v*1000).astype(np.int16)),e(N),e(t.astype(np.uint16))))
