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
def tick(t,g=.3):put(X,t,nz(.02,2500,8000)*np.exp(-tt(.02)*200),g)
boom(.2,1.5);thud(.26,1.2)
for q in range(6):put(X,.3+q*.09,nz(.05,1200,6000)*np.exp(-tt(.05)*60),.5)
a,b=S(1)+.1,E(1)-.2
for q in range(20):blip(a+(b-a)*q/20,60+q,.12)
pop(at(1,'forty'));boing(at(2,'I told'),.25)
sh=at(3,'tastes');pop(sh);put(X,sh+.22,sweep(300,900,.15),.35);thud(sh+.35,.8)
o=S(4)+.1;put(X,o,sweep(900,120,.28),.45);thud(o+.24,1.2);arp(o+.3,(79,84),.2)
e=at(5,'he ate');pop(e);
for q in range(4):tick(e+.1+q*.12,.8)
p=at(6,'potato');put(X,p,sweep(420,170,.35),.28);thud(p+.3,.5)
a,b=S(7)-.05,S(8)-.25
put(X,a,sweep(900,90,b-a),.3)
for q in range(16):thud(a+(b-a)*(q/16)**.7,.45)
boom(b,1.2);arp(S(8)+.05,(72,76,79,84),.22,.08);cheer(S(8),1.1,.4)
w=at(9,'who');thud(w,1);whoosh(w-.2,.25,.4)
for q in range(6):whoosh(S(10)+.25+q*.19,.17,.55)
g=at(11,'grew');boing(g-.05,.5);boom(g+.1,.9);pop(g+.2)
z=E(11)+.75;boing(z-.02,.55);boom(z+.12,.9);put(X,E(11)+.3,sweep(500,900,.12),.2)
r=np.sqrt(sosfilt(butter(1,5,fs=sr,output='sos'),V**2).clip(0));duck=1-.5*np.clip(r/.08,0,1)
mix=V*.95+Mu*.55*duck+X*.42*(1-.25*np.clip(r/.08,0,1));mix[-2400:]*=np.linspace(1,0,2400)
mix=np.tanh(mix*1.05);st=np.stack([mix,mix],1);sf.write("mix.wav",st/abs(st).max()*.95,sr)
