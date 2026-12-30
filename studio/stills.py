import json,subprocess
t=json.load(open('tl.json'));l=t['lines'];T=[.6]+[x['s']+.72*(x['e']-x['s']) for x in l[1:]]+[t['dur']-.4]
subprocess.run(['python3','shot.py','still']+[f"{x:.2f}" for x in sorted(T)])
