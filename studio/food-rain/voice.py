import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro("kokoro-v1.0.onnx","voices-v1.0.bin")
# text, gap after (s, final time)
L=[("It rained spaghetti, and now my dad is missing!",.35),
("In this town, it rains whatever you're craving.",.3),
("So nobody owns an umbrella. We all carry forks.",.45),
("On Monday, it was pancakes.",.3),
("The mailman brought syrup.",.5),
("Then my dad wanted spaghetti.",.35),
("It took us two days to find him.",.55),
("And my grandma? She craved soup.",.35),
("We don't talk about Soup Day.",.65),
("But this morning, it rained broccoli.",.4),
("And nobody would admit it.",.5),
("So I followed the cloud, all the way across town.",.3),
("And it stopped right over my house.",.5),
("I ran inside, and there was my mom.",.45),
("She was holding the ranch.",1.6)]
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
