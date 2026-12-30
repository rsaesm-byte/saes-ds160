import numpy as np
from scipy.optimize import minimize
dt=1/120;T=np.arange(0,11,dt);C=np.array([146.,210.]);sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def ch(K,t):
    o=np.full_like(t,K[-1][1])
    for (a,x),(b,y) in list(zip(K,K[1:]))[::-1]:o=np.where(t<b,x+(y-x)*sm(a,b,t),o)
    return o
def rota(p):
    w1,w2,wm,t1,t2,v1,v2,te=p
    W=[[0,0],[t1,w1],[t2,w2],[te,wm],[te+2.0,wm],[te+4.2,0]];Vv=[[0,57.6],[2.2,v1],[te,v2],[te+1.8,v2],[te+4,58],[11,62]]
    w=ch(W,T);v=ch(Vv,T);y=np.cumsum(w)*dt;return w,v,y,np.cumsum(np.sin(y)*v)*dt,92.3+np.cumsum(np.cos(y)*v)*dt
def f(p):
    w,v,y,x,z=rota(p);te=p[-1];m=(T>te-.4)&(T<te+2.1);r=np.hypot(x-C[0],z-C[1]);c=((r[m]-26)**2).mean()*1.0+(y[-1]-3.93)**2*400
    w1,w2,wm=p[:3];c+=2e4*(max(0,w1-w2)**2+max(0,w2-wm)**2+max(0,.12-w1)**2+max(0,wm-1.15)**2)
    c+=5*max(0,25-p[6])**2+5*max(0,p[5]-60)**2+5*max(0,38-p[5])**2+200*(max(0,te-5.4)**2+max(0,3.6-te)**2)+200*(max(0,p[3]+.9-p[4])**2+max(0,p[4]+.7-te)**2+max(0,.9-p[3])**2)
    c+=3*max(0,14-r.min())**2;return c
best=None
for w1 in(.2,.35):
  for te in(4.2,4.9):
    for v1 in(45,55):
      q=minimize(f,[w1,.5,.95,1.4,2.9,v1,28,te],method='Nelder-Mead',options=dict(maxiter=6000,maxfev=6000,xatol=1e-4,fatol=1e-4))
      if best is None or q.fun<best.fun:best=q
p=best.x;print(best.fun,np.round(p,4));w,v,y,x,z=rota(p)
for t in np.arange(0,10.6,.5):i=int(t/dt);print(f"{t:4.1f} x{x[i]:7.1f} z{z[i]:7.1f} yaw{np.degrees(y[i]):6.0f} w{np.degrees(w[i]):5.0f} v{v[i]:4.0f} r{np.hypot(x[i]-C[0],z[i]-C[1]):6.1f} maraca{np.hypot(x[i]-47,z[i]-152):6.0f}")
