import numpy as np, sys
from PIL import Image
def rot(ax,t):
    c,s=np.cos(t),np.sin(t)
    if ax=='x': return np.array([[1,0,0],[0,c,-s],[0,s,c]])
    if ax=='y': return np.array([[c,0,s],[0,1,0],[-s,0,c]])
    return np.array([[c,-s,0],[s,c,0],[0,0,1]])
def torus(p,c,R,r,M):
    q=(p-c)@M
    a=np.sqrt(q[:,0]**2+q[:,1]**2)-R
    return np.sqrt(a*a+q[:,2]**2)-r
def sphere(p,c,r): return np.linalg.norm(p-c,axis=1)-r
def box(p,c,h,rr,M):
    q=np.abs((p-c)@M)-np.array(h)+rr
    return np.linalg.norm(np.maximum(q,0),axis=1)+np.minimum(q.max(1),0)-rr
def make(objs):
    def f(p):
        d=np.full(len(p),1e9); m=np.zeros(len(p),int)
        for fn,mat in objs:
            e=fn(p); k=e<d; d[k]=e[k]; m[k]=mat
        return d,m
    return f
def env(d):
    x,y,z=d[:,0],d[:,1],d[:,2]
    az=np.arctan2(x,z); el=np.arcsin(np.clip(y,-1,1))
    col=np.outer(np.clip(0.5+0.5*y,0,1),[0.07,0.11,0.19])+np.array([0.008,0.012,0.022])
    def soft(a0,e0,wa,we,c,k):
        da=np.angle(np.exp(1j*(az-a0)))
        v=np.exp(-((da/wa)**8+((el-e0)/we)**8))
        return np.outer(v,c)*k
    col+=soft(-2.3,0.5,0.55,0.35,[0.85,0.93,1.0],2.4)
    col+=soft(2.0,0.1,0.14,0.9,[0.45,0.75,1.0],2.1)
    col+=soft(-1.15,-0.1,0.07,0.8,[1,1,1],1.5)
    col+=soft(0.4,1.25,1.4,0.22,[0.62,0.82,1.0],1.5)
    col+=soft(0.0,-0.75,1.6,0.12,[0.12,0.3,0.75],1.4)
    col+=soft(3.05,0.55,0.5,0.12,[0.9,0.95,1],1.2)
    return col
def normal(f,p):
    e=1e-3; n=np.zeros_like(p)
    for i in range(3):
        o=np.zeros(3);o[i]=e
        n[:,i]=f(p+o)[0]-f(p-o)[0]
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9)
def march(f,o,d,steps=110,far=20):
    t=np.zeros(len(o)); alive=np.ones(len(o),bool); hit=np.zeros(len(o),bool)
    for _ in range(steps):
        i=np.nonzero(alive)[0]
        if not len(i): break
        s,_m=f(o[i]+d[i]*t[i,None])
        h=s<6e-4; hit[i[h]]=True; alive[i[h]]=False
        t[i]+=np.maximum(s,0)*0.9
        alive[i[t[i]>far]]=False
    return hit,t
def shade(f,mats,o,d,depth=0):
    hit,t=march(f,o,d)
    col=env(d); i=np.nonzero(hit)[0]
    if len(i):
        p=o[i]+d[i]*t[i,None]; n=normal(f,p); m=f(p)[1]
        r=d[i]-2*(d[i]*n).sum(1,keepdims=True)*n
        rc=shade(f,mats,p+n*4e-3,r,depth+1) if depth<2 else env(r)
        fres=(1-np.clip(-(d[i]*n).sum(1),0,1))[:,None]**4
        c=np.zeros((len(i),3))
        for k,(kind,tint) in mats.items():
            s=m==k
            if not s.any(): continue
            if kind=='metal': c[s]=rc[s]*(np.array(tint)+(1-np.array(tint))*fres[s])
            else:
                lights=[([-0.6,0.7,-0.5],[1,1,1],0.8),([0.9,0.0,-0.2],[0.3,0.55,1],0.5)]
                base=np.full((s.sum(),3),0.03)
                for L,lc,k2 in lights:
                    L=np.array(L)/np.linalg.norm(L)
                    base+=np.outer(np.clip(n[s]@L,0,1),lc)*k2
                c[s]=base*np.array(tint)+rc[s]*(0.06+0.8*fres[s])
        col[i]=c
    return col
def render(objs,mats,name,W,H,cam=7.0,fov=0.36,ss=2):
    f=make(objs); w,h=W*ss,H*ss
    out=np.zeros((h,w,4))
    for y0 in range(0,h,200):
        y1=min(h,y0+200)
        xs,ys=np.meshgrid((np.arange(w)+0.5-w/2)/h*2,-(np.arange(y0,y1)+0.5-h/2)/h*2)
        d=np.stack([xs*fov,ys*fov,np.ones_like(xs)],-1).reshape(-1,3); d/=np.linalg.norm(d,axis=1,keepdims=True)
        o=np.tile([0,0,-cam],(len(d),1)).astype(float)
        hit,t=march(f,o,d)
        c=np.zeros((len(d),3)); i=np.nonzero(hit)[0]
        if len(i): c[i]=shade(f,mats,o[i],d[i])
        c=c/(1+c*0.28); c=np.clip(c,0,1)**(1/1.9)
        out[y0:y1]=np.dstack([c.reshape(y1-y0,w,3),hit.reshape(y1-y0,w)])
    # premultiplied downsample
    pm=out.copy(); pm[...,:3]*=pm[...,3:]
    pm=pm.reshape(H,ss,W,ss,4).mean((1,3))
    pm[...,:3]/=np.maximum(pm[...,3:],1e-6)
    Image.fromarray((np.clip(pm,0,1)*255).astype(np.uint8),'RGBA').save(name,quality=88,method=6)
I=np.eye(3)
mats={0:('metal',[0.78,0.86,0.95]),1:('metal',[0.55,0.76,0.98]),2:('gloss',[0.36,0.62,0.95])}
O='/home/claude/mirellix/public/img/'
v=lambda *a:np.array(a,float)
M1=rot('y',0.55)@rot('x',-0.45)
M2=rot('x',1.25)@rot('y',0.5)
render([(lambda p:torus(p,v(0,0.05,0),1.45,0.43,M1),0),
        (lambda p:sphere(p,v(0.12,-0.02,0.1),0.66),2),
        (lambda p:torus(p,v(0,0,0),2.12,0.045,M2),1),
        (lambda p:sphere(p,v(1.55,1.5,-0.4),0.22),1)],mats,O+'hero.webp',1100,1100,cam=7.2,fov=0.36)
# service sculptures
def S(n,objs): render(objs,mats,O+f's-{n}.webp',560,560,cam=7,fov=0.3)
S('web',[(lambda p,i=i:box(p,v(-0.45+i*0.45,-0.35+i*0.35,0.5-i*0.5),[0.95,0.7,0.07],0.07,rot('y',0.5)@rot('x',-0.2)),[0,2,0][i]) for i in range(3)])
S('brand',[(lambda p:torus(p,v(-0.5,0,0),0.85,0.28,rot('y',0.7)),0),(lambda p:torus(p,v(0.55,0,0),0.85,0.28,rot('y',-0.7)@rot('x',0.5)),2)])
S('uiux',[(lambda p:box(p,v(-0.55,0.45,0),[0.6,0.6,0.3],0.18,rot('y',0.6)@rot('x',0.4)),0),(lambda p:sphere(p,v(0.75,0.25,0),0.55),2),(lambda p:torus(p,v(0.05,-0.85,0),0.6,0.2,rot('x',1.2)),1)])
S('strategy',[(lambda p,r=r,k=k:torus(p,v(0,0,0),r,0.075,rot('y',k)@rot('x',k*1.7)),m) for r,k,m in [(1.55,0.3,0),(1.15,1.0,1),(0.75,1.9,0)]]+[(lambda p:sphere(p,v(0,0,0),0.32),2)])
S('content',[(lambda p,i=i:sphere(p,v(-1.1+i*0.55,np.sin(i*1.35)*0.65,np.cos(i*2)*0.3),0.2+0.09*i),[0,1,0,1,2][i]) for i in range(5)])
