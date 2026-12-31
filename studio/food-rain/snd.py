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
pop(.15)
def blip(t,m=84,g=.12):put(X,t,mar(m,.12),g)
def tap(a,b,g=.09):
    k=0
    while a<b:blip(a,[84,88,91,86][k%4],g);a+=.13;k+=1
def coin(t):put(X,t,mar(88,.15),.2);put(X,t+.07,mar(93,.35),.22)
def arp(t,ns,g=.22,d=.08):
    for i,n in enumerate(ns):put(X,t+i*d,mar(n,.5),g)
def boing(t,g=.3):put(X,t,sweep(180,620,.16),g)
def boom(t,g=.6):thud(t,g);put(X,t,nz(.6,300,5000)*np.exp(-tt(.6)*7),.5*g)
def splat(t,g=.4):put(X,t,nz(.12,200,1800)*np.exp(-tt(.12)*30),g);put(X,t,sweep(260,90,.12),g*.6)
rng=np.random.default_rng(4)
def food(a,b,n=7,g=.22):
    for q in np.arange(a,b,1/n):splat(q+rng.random()*.08,g*(.6+rng.random()*.6))
boom(.04,1.1);food(.1,E(0)+.2,9,.3);boing(at(0,'my dad'),.25)
pop(S(1)-.05);food(S(1),E(1)+.2,7,.2)
f=at(2,'We all')+.35
for q in range(5):put(X,f+q*.06,np.sin(2*np.pi*(2100+q*180)*tt(.3))*np.exp(-tt(.3)*14),.1)
for q in range(4):splat(S(3)+.15+q*.3+.2,.5)
y=at(4,'brought');put(X,y+.2,sweep(240,520,.7)*np.linspace(1,.2,int(.7*sr)),.18);pop(y)
z=at(5,'spaghetti');boom(z,.7);food(z,S(6)-.1,10,.28)
d=at(6,'find him');boom(d,.8);splat(d+.05,.7);cheer(d+.05,.5,.25)
h=at(7,'She');pop(h);arp(h+.05,(76,79),.18)
for q in range(3):splat(h+.95+q*.2 if h+.95+q*.2<S(8)-.05 else S(8)-.08,.35)
for q in range(6):
    u=tt(.14);put(X,S(8)-.15+q*.22,np.sin(2*np.pi*np.cumsum(320+900*u/.14)/sr)*np.sin(np.pi*u/.14),.09)
b=at(9,'broccoli');food(S(9)-.1,E(9)+.2,8,.25);thud(b+.1,1.2);boing(b+.1,.35)
for q in range(4):pop(S(10)-.1+.3+q*.22)
for q in np.arange(S(11)-.05,E(11)+.1,.21):thud(q,.28)
food(S(11),E(11),5,.18)
o=at(12,'right over');boom(o,1.1);whoosh(S(12)-.1,.6,.5)
for q in range(3):thud(S(13)-.1+q*.2,.35)
n=at(13,'and there');put(X,n,sweep(300,220,.3),.15)
c=at(14,'the ranch');boom(c,.8);pop(E(14)+.45)
u=tt(.7);put(X,E(14)+.55,sum(np.sin(2*np.pi*q*u) for q in(311,392,466))*np.exp(-u*4)*np.minimum(1,u*80),.06)
r=np.sqrt(sosfilt(butter(1,5,fs=sr,output='sos'),V**2).clip(0));duck=1-.5*np.clip(r/.08,0,1)
mix=V*.95+Mu*.55*duck+X*.42*(1-.25*np.clip(r/.08,0,1));mix[-2400:]*=np.linspace(1,0,2400)
mix=np.tanh(mix*1.05);st=np.stack([mix,mix],1);sf.write("mix.wav",st/abs(st).max()*.95,sr)
