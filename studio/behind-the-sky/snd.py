import numpy as np,soundfile as sf
from scipy.signal import resample_poly,butter,sosfilt
import json
TL=json.load(open('tl.json'))['lines']
def at(i,w):
    x=TL[i];return x['s']+(x['e']-x['s'])*x['text'].index(w)/len(x['text'])
sr=48000;D=int(json.load(open('tl.json'))['dur']*30)/30;N=int(D*sr);v,_=sf.read("voice.wav");v=resample_poly(v,2,1);V=np.zeros(N);V[:min(N,len(v))]=v[:N]
rng=np.random.default_rng(3);X=np.zeros(N);Mu=np.zeros(N)
def put(B,t,s,g=1):
    i=int(t*sr);n=min(len(s),N-i)
    if n>0:B[i:i+n]+=s[:n]*g
tt=lambda d:np.arange(int(d*sr))/sr
hz=lambda m:440*2**((m-69)/12)
def mar(m,d=.45):
    t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*30))*np.exp(-t*8)*np.minimum(1,t*400)
def bass(m,d=.35):
    t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*6)*np.minimum(1,t*200)
def nz(d,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=sr,output='sos'),rng.normal(size=int(d*sr)))
def sweep(a,b,d):
    t=tt(d);f=a*(b/a)**(t/d);return np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*np.minimum(1,t/d))**.5
def pop(t,k=0):
    put(X,t,sweep(170*2**(k/12),620*2**(k/12),.17),.5);u=tt(.3);put(X,t+.12,np.sin(2*np.pi*(60*u+60*(1-np.exp(-u*30))/30))*np.exp(-u*14),.9);put(X,t+.12,nz(.06,900,5000)*np.exp(-tt(.06)*60),.5)


def pop(t):put(X,t,sweep(400,900,.08),.35)
def whoosh(t,d,g=.5):s=nz(d,300,2500);put(X,t,s*np.sin(np.pi*tt(d)/d)**2,g)
def thud(t,g=1.):u=tt(.3);put(X,t,np.sin(2*np.pi*(55*u+60*(1-np.exp(-u*30))/30))*np.exp(-u*14),g);put(X,t,nz(.05,800,4000)*np.exp(-tt(.05)*60),.4*g)
def cheer(t,d,g=.5):s=nz(d,500,2600);u=tt(d);put(X,t,s*np.sin(np.pi*u/d)**.6*(1+.4*np.sin(2*np.pi*7*u)),g)
def prop(t,d,g=.25):u=tt(d);put(X,t,(np.sign(np.sin(2*np.pi*46*u))*.5+np.sin(2*np.pi*92*u))*np.minimum(1,(d-u)*8)*np.minimum(1,u*8),g)
# sound effects only: the user does not want background music
S=lambda i:TL[i]['s'];E=lambda i:TL[i]['e']
def blip(t,m=84,g=.12):put(X,t,mar(m,.12),g)
def tap(a,b,g=.09):
    k=0
    while a<b:blip(a,[84,88,91,86][k%4],g);a+=.13;k+=1
def coin(t):put(X,t,mar(88,.15),.2);put(X,t+.07,mar(93,.35),.22)
def arp(t,ns,g=.22,d=.08):
    for i,n in enumerate(ns):put(X,t+i*d,mar(n,.5),g)
def boing(t,g=.3):put(X,t,sweep(180,620,.16),g)

def bell(t,g=.4):
    u=tt(1.6);put(X,t,sum(a*np.sin(2*np.pi*f*u)*np.exp(-u*d) for f,a,d in((392,1,2.2),(784,.5,3),(1046,.35,4),(1568,.2,6)))*np.minimum(1,u*300),g*.5)
def boom(t,g=.6):whoosh(t-.3,.3,.3);thud(t,g);put(X,t,nz(.7,600,7000)*np.exp(-tt(.7)*6),.35*g)
def tick(t,g=.3):put(X,t,nz(.02,2500,8000)*np.exp(-tt(.02)*200),g)
def down(t,d=.6,g=.35):put(X,t,sweep(620,60,d),g)
thud(.05,1.3);put(X,.05,nz(.2,1500,7000)*np.exp(-tt(.2)*16),.4);thud(.4,.8)
o=at(0,'turns off');down(o,.45,.35)
whoosh(S(1)-.15,.25,.6);thud(S(1)+.02,1.2)
y=at(2,"it's you");whoosh(y-.25,.3,.5);arp(y,(72,79),.2);pop(at(2,'Holding'));thud(at(2,'Holding')+.1,.7)
sw=at(3,'swipes')
q=S(3)+.2
while q<sw-.15:tick(q,.5);q+=.16
whoosh(sw-.12,.45,1.1)
for q in(.3,.36,.42):thud(S(4)+q,1.1)
down(S(4)+.3,.7,.35)
for q in range(4):tick(S(5)+.1+q*.4,.8);tick(S(5)+.3+q*.4,.4)
pop(at(6,"You're still"));boing(at(6,"You're still"),.2)
for q in(0,.18,.36):pop(S(7)+q)
c=at(8,'clock')
for q in range(9):tick(c+.1+q*.065,.7);blip(c+.1+q*.065,72+q,.13)
bell(S(9),.75);bell(S(9)+.38,.5)
for q in(.15,.55,.95):boom(S(9)+q,.7)
cheer(S(9)+.1,1.3,.5);cheer(S(10),E(10)-S(10)+.4,.4)
for q in(.3,.9,1.5):boom(S(10)+q,.35)
for i in range(3):
    u=tt(.26);put(X,at(10,'Even')+.15+i*.33,np.sin(2*np.pi*np.cumsum(430-150*u/.26+20*np.sin(2*np.pi*12*u))/sr)*np.sin(np.pi*u/.26),.15)
lk=at(11,'looked');whoosh(lk-.05,.3,.5);thud(lk+.3,1)
arp(at(12,'behind'),(64,67),.2,.12)
d=E(12)+.3;put(X,d,sweep(130,420,.8),.16);arp(d+.15,(76,83,88,95),.16,.09)
r=np.sqrt(sosfilt(butter(1,5,fs=sr,output='sos'),V**2).clip(0));duck=1-.5*np.clip(r/.08,0,1)
mix=V*.95+Mu*.55*duck+X*.42*(1-.25*np.clip(r/.08,0,1));mix[-2400:]*=np.linspace(1,0,2400)
mix=np.tanh(mix*1.05);st=np.stack([mix,mix],1);sf.write("mix.wav",st/abs(st).max()*.95,sr)
