npx esbuild main.js --bundle --outfile=b.js --log-level=warning
python3 - <<'P'
tl=open('tl.json').read()
open('i.html','w').write('<style>@font-face{font-family:Cap;src:url(cap.ttf);font-weight:100 900}body{margin:0;background:#000}canvas{position:absolute;left:0;top:0;width:1080px;height:1920px}@font-face{font-family:Mo;src:url(mont.woff2);font-weight:900}</style><canvas id=g width=1080 height=1920></canvas><canvas id=o width=1080 height=1920></canvas><script>window.TL='+tl+'</script><script src=b.js></script>')
P
