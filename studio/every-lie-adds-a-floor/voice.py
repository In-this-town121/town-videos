import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro("kokoro-v1.0.onnx","voices-v1.0.bin")
# text, gap after (s, final time)
L=[("My house just hit the moon!",.35),
("In this town, every lie adds a floor. And we had forty-three.",.35),
("So I tried the opposite. I told the truth.",.35),
("I told my neighbor her meatloaf tastes like a shoe.",.35),
("One floor gone!",.4),
("Then my dad admitted he ate my Halloween candy.",.35),
("And my mom said my drawing looks like a potato.",.35),
("Down, down, down!",.8),
("Finally! One floor left.",.45),
("Then my mom asked, who broke the moon?",.4),
("Our dog shook his head.",.5),
("And the dog house grew a floor.",1.7)]
sr=24000; T=.12; out=[np.zeros(int(T*sr))]; tl=[]
for t,g in L:
    a,_=k.create(t,voice="am_adam",speed=1.0,lang="en-us")
    i=np.where(abs(a)>.01)[0]; a=a[max(0,i[0]-400):i[-1]+1200]
    n=int(len(a)/1.4); a=np.interp(np.arange(n)*1.4,np.arange(len(a)),a)
    tl.append(dict(text=t,s=round(T,3),e=round(T+n/sr,3))); out+= [a,np.zeros(int(g*sr))]; T+=n/sr+int(g*sr)/sr
a=np.concatenate(out); sf.write("voice.wav",a/abs(a).max()*.9,sr)
json.dump(dict(lines=tl,dur=T),open("tl.json","w"),indent=0)
for x in tl: print(x)
print(T)
