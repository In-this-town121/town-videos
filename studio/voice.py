import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro("kokoro-v1.0.onnx","voices-v1.0.bin")
# text, gap after (s, final time)
L=[("In this town, everybody gets a new job every single morning.",.3),
("You just open your front door, and there's a hat.",.4),
("Yesterday, my dentist was a plumber.",.3),
("He brought the plunger.",.55),
("My grandma got to fly an airplane.",.3),
("She parked it at the grocery store.",.5),
("Then this morning, my dad got a backpack.",.35),
("He had to go to third grade.",.35),
("He cried at drop-off.",.5),
("And my hat? I was the mayor.",.4),
("So I made one new law. No more homework!",.35),
("The whole town went crazy.",.6),
("But then my dad came home, and he was furious.",.45),
("He already finished his.",1.5)]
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
