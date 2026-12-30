import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro("kokoro-v1.0.onnx","voices-v1.0.bin")
# text, gap after (s, final time)
L=[("In this town, everyone plays Roblox except me.",.35),
("My teacher plays it during math.",.35),
("My grandma runs a pizza shop in there.",.3),
("She fired my dad.",.55),
("Even our dog plays.",.3),
("He's level ninety.",.55),
("Then last night, the Wi-Fi went out.",.5),
("The whole town came outside.",.4),
("But they forgot how to walk. They just jumped everywhere.",.4),
("My grandma jumped over a house.",.6),
("So I taught everybody how to play tag.",.35),
("It was the best night ever.",.5),
("Then the Wi-Fi came back.",.9),
("And why don't I play?",.45),
("I'm grounded till Friday.",1.6)]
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
