import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro("kokoro-v1.0.onnx","voices-v1.0.bin")
# text, gap after (s, final time)
L=[("Don't swipe! If you swipe, my whole town turns off!",.3),
("*I told you, don't look behind the sky!",.35),
("But behind the sky, it's you! Holding a phone.",.35),
("We only get thirty seconds. Then somebody swipes,",.12),
("and everybody drops.",.45),
("That's why nobody's ever seen midnight.",.45),
("But wait. You're still here.",.4),
("Nobody ever stays this long!",.3),
("Look at the clock!",.55),
("It's midnight!",.7),
("Everybody woke up! Even the mayor cried.",.5),
("Then the janitor looked right at you.",.45),
("*So, who's behind your sky?",1.5)]
sr=24000; T=.12; out=[np.zeros(int(T*sr))]; tl=[]
for t,g in L:
    J=t[0]=='*';t=t.lstrip('*');R=1.18 if J else 1.4
    a,_=k.create(t,voice="am_adam",speed=1.0,lang="en-us")
    i=np.where(abs(a)>.01)[0]; a=a[max(0,i[0]-400):i[-1]+1200]
    n=int(len(a)/R); a=np.interp(np.arange(n)*R,np.arange(len(a)),a)
    tl.append(dict(text=t,j=J,s=round(T,3),e=round(T+n/sr,3))); out+= [a,np.zeros(int(g*sr))]; T+=n/sr+int(g*sr)/sr
a=np.concatenate(out); sf.write("voice.wav",a/abs(a).max()*.9,sr)
json.dump(dict(lines=tl,dur=T),open("tl.json","w"),indent=0)
for x in tl: print(x)
print(T)
