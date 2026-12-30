import json,os,sys,time,subprocess,os
from playwright.sync_api import sync_playwright
mode=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport=dict(width=1080,height=1920)); pg.on("console",lambda m:print("LOG",m.text[:300]) if m.type=="error" else None); pg.on("pageerror",lambda e:print("ERR",e))
    pg.goto("file://"+os.getcwd()+"/i.html"); pg.evaluate("document.fonts.load('800 50px Cap')"); pg.evaluate("document.fonts.load('900 50px Mo')")
    if mode=="still":
        for t in sys.argv[2:]:
            s=time.time(); pg.evaluate(f"renderAt({t})"); pg.screenshot(path=f"st/{float(t):05.2f}.jpg",type="jpeg",quality=88); print(t,round(time.time()-s,2))
    else:
        cuts=pg.evaluate("cuts")+[99]; N=int(json.load(open("tl.json"))["dur"]*30)
        for i in map(int,sys.argv[2:]):
            out=f"sc/{i:02d}.mp4"
            if os.path.exists(out): continue
            fr=[f for f in range(N) if cuts[i]<=f/30+1e-6<cuts[i+1]]
            ff=subprocess.Popen(f"ffmpeg -y -loglevel error -f image2pipe -framerate 30 -c:v mjpeg -i - -vf scale=in_range=pc:out_range=tv,format=yuv420p -c:v libx264 -crf 18 -preset veryfast -color_range tv sc/{i:02d}.tmp.mp4".split(),stdin=subprocess.PIPE)
            s=time.time()
            for f in fr: pg.evaluate(f"renderAt({f/30+1e-5})"); ff.stdin.write(pg.screenshot(type="jpeg",quality=92))
            ff.stdin.close()
            if ff.wait()==0: os.rename(f"sc/{i:02d}.tmp.mp4",out)
            print(i,len(fr),round(time.time()-s),flush=True)
