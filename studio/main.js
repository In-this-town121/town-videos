import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const W=1080,H=1920,TL=window.TL;
const R=new THREE.WebGLRenderer({canvas:document.getElementById('g'),antialias:true,preserveDrawingBuffer:true});
R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.NoToneMapping;
const o2=document.getElementById('o').getContext('2d');
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,k)=>a+(b-a)*k;
const ss=k=>{k=cl(k);return k*k*(3-2*k)},seg=(t,a,b)=>cl((t-a)/(b-a));
const back=k=>{k=cl(k);const c=2.2;return 1+(c+1)*(k-1)**3+c*(k-1)**2};
const mats={};const M=(c,o={})=>{const k=c+JSON.stringify(o);return mats[k]??=new THREE.MeshLambertMaterial({color:c,...o})};
const geo={};
function rb(w,h,d,r,c,p,x=0,y=0,z=0,o){const k=[w,h,d,r].join();geo[k]??=r?new RoundedBoxGeometry(w,h,d,3,r):new THREE.BoxGeometry(w,h,d);
 const m=new THREE.Mesh(geo[k],M(c,o));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p&&p.add(m);return m}
function sph(r,c,p,x,y,z,o){const k='s'+r;geo[k]??=new THREE.SphereGeometry(r,20,14);const m=new THREE.Mesh(geo[k],M(c,o));m.position.set(x,y,z);m.castShadow=true;p.add(m);return m}
const G=(p,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);p&&p.add(g);return g};
// ---------- faces
function drawFace(P,eyes,mouth){const key=eyes+mouth;if(P.fk===key)return;P.fk=key;const c=P.fc,S=256;c.clearRect(0,0,S,S);c.lineCap='round';c.lineWidth=11;c.strokeStyle=c.fillStyle='#2b2030';
 for(const s of[-1,1]){const x=128+s*50,y=104;c.beginPath();
  if(eyes==='closed'){c.arc(x,y,16,.1*Math.PI,.9*Math.PI);c.stroke()}
  else if(eyes==='happy'){c.arc(x,y+10,17,1.1*Math.PI,1.9*Math.PI);c.stroke()}
  else if(eyes==='wide'||eyes==='side'){c.fillStyle='#fff';c.arc(x,y,28,0,7);c.fill();c.lineWidth=6;c.stroke();c.lineWidth=11;c.fillStyle='#2b2030';c.beginPath();c.arc(x+(eyes==='side'?13:0),y,11,0,7);c.fill()}
  else if(eyes==='twitch'){c.fillStyle='#fff';const r=s>0?18:30;c.ellipse(x,y,28,r,0,0,7);c.fill();c.lineWidth=6;c.stroke();c.lineWidth=11;c.fillStyle='#2b2030';c.beginPath();c.arc(x,y,9,0,7);c.fill()}
  else if(eyes==='wink'&&s>0){c.moveTo(x-18,y);c.lineTo(x+18,y);c.stroke()}
  else {c.ellipse(x,y,14,20,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+5,y-7,5,0,7);c.fill();c.fillStyle='#2b2030'}
  if(eyes==='sad'||eyes==='twitch'){c.beginPath();c.moveTo(x-s*20,y-(eyes==='sad'?44:30));c.lineTo(x+s*20,y-(eyes==='sad'?28:48));c.stroke()}}
 c.fillStyle='rgba(240,90,90,.35)';for(const s of[-1,1]){c.beginPath();c.arc(128+s*84,150,19,0,7);c.fill()}
 c.fillStyle='#2b2030';c.beginPath();const y=172;
 if(mouth==='smile'){c.arc(128,y-22,32,.15*Math.PI,.85*Math.PI);c.stroke()}
 else if(mouth==='flat'){c.moveTo(102,y);c.lineTo(154,y);c.stroke()}
 else if(mouth==='frown'){c.arc(128,y+28,28,1.18*Math.PI,1.82*Math.PI);c.stroke()}
 else if(mouth==='o'){c.ellipse(128,y+4,16,21,0,0,7);c.fill()}
 else if(mouth==='grin'){c.fillStyle='#fff';c.beginPath();c.roundRect(84,y-20,88,36,16);c.fill();c.lineWidth=8;c.stroke();c.lineWidth=4;for(const x of[106,128,150]){c.beginPath();c.moveTo(x,y-20);c.lineTo(x,y+16);c.stroke()}}
 else if(mouth==='open'){c.moveTo(92,y-14);c.lineTo(164,y-14);c.arc(128,y-14,36,0,Math.PI);c.fill();c.fillStyle='#ef6a6a';c.beginPath();c.arc(128,y+10,14,0,7);c.fill()}
 else if(mouth==='wavy'){for(let i=0;i<=20;i++){const X=92+i*3.6;c[i?'lineTo':'moveTo'](X,y+Math.sin(i*1.1)*7)}c.stroke()}
 P.ft.needsUpdate=true}
function person(p,o){const g=G(p,o.x||0,o.y||0,o.z||0),s=o.s||1;g.scale.setScalar(s);const sk=o.skin||'#f2b48a';
 const P={g,s};P.legs=[-1,1].map(q=>{const l=G(g,q*.21,.55,0);rb(.34,.55,.4,.1,o.pants||'#3d4a7a',l,0,-.25,0);rb(.38,.18,.54,.08,o.shoe||'#fff4e0',l,0,-.46,.07);return l});
 P.body=G(g,0,.5,0);rb(.92,.9,.6,.2,o.shirt,P.body,0,.45,0);
 if(o.apron)rb(.62,.62,.06,.03,o.apron,P.body,0,.36,.3);
 if(o.hood){rb(.8,.24,.5,.11,o.hood,P.body,0,.9,-.08);rb(.4,.2,.05,.02,o.hood,P.body,0,.26,.3)}
 if(o.tie){rb(.14,.5,.05,.02,o.tie,P.body,0,.5,.31)}
 P.arms=[-1,1].map(q=>{const a=G(P.body,q*.55,.78,0);rb(.26,.66,.3,.12,o.shirt,a,0,-.27,0);sph(.16,sk,a,0,-.62,0);return a});
 P.head=G(P.body,0,.92,0);rb(1.16,1.02,1,.26,sk,P.head,0,.5,0);rb(.16,.15,.14,.05,o.nose||'#e39a70',P.head,0,.44,.52);
 const h=o.hair,ht=o.hairType;
 if(h){rb(1.24,.36,1.08,.16,h,P.head,0,.95,-.02);rb(1.24,.72,.4,.16,h,P.head,0,.62,-.36);
  if(ht==='curly')for(const[a,b,c,r]of[[-.4,1.15,.2,.24],[0,1.25,.25,.28],[.4,1.14,.18,.24],[-.2,1.2,-.25,.28],[.25,1.2,-.25,.27],[-.5,1,-.2,.24],[.52,1,-.2,.24]])sph(r,h,P.head,a,b,c);
  if(ht==='bun'){sph(.34,h,P.head,0,1.36,-.15);for(const q of[-1,1])rb(.16,.55,.6,.07,h,P.head,q*.58,.62,-.1)}
  if(ht==='side')rb(.8,.24,.4,.1,h,P.head,.2,1.14,.3)}
 if(o.stache)rb(.5,.15,.12,.05,o.stache,P.head,0,.33,.52);
 const cv=document.createElement('canvas');cv.width=cv.height=256;P.fc=cv.getContext('2d');P.ft=new THREE.CanvasTexture(cv);P.ft.colorSpace=THREE.SRGBColorSpace;
 const f=new THREE.Mesh(new THREE.PlaneGeometry(1.02,1.02),new THREE.MeshBasicMaterial({map:P.ft,transparent:true}));f.position.set(0,.46,.512);P.head.add(f);
 P.face=(e,m)=>drawFace(P,e,m);P.face('dot','smile');
 P.arm=(l,r,lz=.12,rz=.12)=>{P.arms[0].rotation.set(-l,0,-lz);P.arms[1].rotation.set(-r,0,rz)};P.arm(0,0);
 P.idle=(t,k=1)=>{P.body.scale.y=1+Math.sin(t*6)*.018*k;P.head.rotation.z=Math.sin(t*3.1)*.05*k};
 P.talk=(t,a,b,e,m='open',rest='smile')=>P.face(e,t>a&&t<b?(Math.floor(t*11)%2?m:'o'):rest);
 P.walk=(t,f=16)=>{const s=Math.sin(t*f);P.legs[0].rotation.x=s*.9;P.legs[1].rotation.x=-s*.9;P.arm(s*1.1,-s*1.1);P.body.position.y=.5+Math.abs(Math.cos(t*f))*.12};
 return P}
const kid=(p,x,y,z)=>person(p,{x,y,z,s:.78,shirt:'#ff8a3c',hood:'#e86a1f',pants:'#33508f',hair:'#3a2540',hairType:'curly',skin:'#c98a5e',nose:'#b0744b',shoe:'#ffffff'});
const mom=(p,x,y,z)=>person(p,{x,y,z,s:1.02,shirt:'#1f9e94',apron:'#ffe9b8',pants:'#5a3b6b',hair:'#3a2540',hairType:'bun',skin:'#c98a5e',nose:'#b0744b'});
const dad=(p,x,y,z)=>person(p,{x,y,z,s:1.14,shirt:'#d84f57',tie:'#ffd257',pants:'#6b5a3f',hair:'#5a3a2a',hairType:'side',stache:'#5a3a2a',skin:'#dca074',nose:'#c4875c'});
// ---------- world
const FH=1.75;
function house(p,x,z,n,wall,trim,roof,o={}){const g=G(p,x,0,z),fl=[];const w=o.w||3.6,d=3.2;const lit=o.night;
 for(let i=0;i<n;i++){const f=G(g);const ox=i?((i*7919)%5-2)*.045:0;f.userData.ox=ox;const b=G(f,ox,0,0);
  rb(w,FH,d,.06,i%2?wall:(o.wall2||wall),b,0,FH/2,0);rb(w+.24,.16,d+.24,.05,trim,b,0,FH-.06,0);
  const win=(X,ww=.8)=>{rb(ww+.22,.98,.12,.04,trim,b,X,.95,d/2);const on=lit&&(i*3+Math.round(X))%4===0;rb(ww,.76,.14,.02,on?'#ffd977':(lit?'#33406e':'#9fe0ee'),b,X,.95,d/2+.02,on?{emissive:'#e0a030'}:{});rb(.07,.76,.16,0,trim,b,X,.95,d/2+.03);rb(ww+.3,.1,.26,.03,trim,b,X,.42,d/2+.06)};
  if(i===0&&!o.nodoor){rb(1.06,1.5,.14,.05,trim,b,-.75,.75,d/2);rb(.84,1.36,.16,.04,o.door||'#3f6fb5',b,-.75,.7,d/2+.02);sph(.06,'#ffd257',b,-.47,.68,d/2+.13);win(.85)}
  else{win(-.85);win(.85)}
  fl.push(f)}
 const r=G(g);const cg=geo['roof'+w]??=(()=>{const c=new THREE.ConeGeometry(w*.86,1.5,4,1);c.rotateY(Math.PI/4);c.scale(1,1,d/w);return c})();const c=new THREE.Mesh(cg,M(roof,{flatShading:true}));c.position.y=.75;c.castShadow=true;r.add(c);rb(.42,1,.42,.04,trim,r,.95,.95,0);
 return{g,r,fl,set(k){let y=0;fl.forEach((f,i)=>{const q=cl(k-i,0,i===n-1?1.3:1);f.visible=q>.02;f.position.y=y;f.scale.set(1+(q>1?(1-q)*.2:(1-q)*.25*(q>0)),Math.max(q,.02),1);y+=FH*q});r.position.y=y;r.position.x=0;return y}}}
const grow=(t,base,ts,d=.34)=>ts.reduce((n,a)=>n+back(seg(t,a,a+d)),base);
function cloud(p,x,y,z,s=1,c='#ffffff',o={emissive:'#667788'}){const g=G(p,x,y,z);g.scale.setScalar(s);for(const[a,b,r]of[[-1.3,0,.7],[-.5,.35,.95],[.5,.25,.85],[1.3,0,.6],[0,-.1,.8]]){const m=sph(r,c,g,a,b,0,o);m.castShadow=false}return g}
function tree(p,x,z,s=1,c='#3f9f63'){const g=G(p,x,0,z);g.scale.setScalar(s);rb(.32,1.2,.32,.06,'#8a5a3c',g,0,.6,0);rb(1.5,1.2,1.5,.4,c,g,0,1.7,0);rb(1.05,.9,1.05,.32,c,g,.1,2.55,0)}
function base(o={}){const s=new THREE.Scene(),n=o.night;const cv=document.createElement('canvas');cv.width=8;cv.height=512;const c=cv.getContext('2d'),g=c.createLinearGradient(0,0,0,512);const st=o.sky||(n?['#141a44','#3b3a7a','#8a5f94']:['#3fb0de','#9adcea','#fff0c9']);st.forEach((q,i)=>g.addColorStop(i/(st.length-1),q));c.fillStyle=g;c.fillRect(0,0,8,512);const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;s.background=tx;
 s.add(new THREE.HemisphereLight(n?'#8290e0':'#eaf7ff',n?'#3a3560':'#a8c890',n?1.5:2.0));
 const l=new THREE.DirectionalLight(n?'#a8b8ff':'#fff0d0',n?1.3:2.4);l.position.set(-9,16,13);l.castShadow=true;l.shadow.mapSize.set(2048,2048);const q=o.sh||14;Object.assign(l.shadow.camera,{left:-q,right:q,top:q,bottom:-q,near:1,far:70});l.shadow.bias=-.0006;l.shadow.normalBias=.03;s.add(l);s.add(l.target);s.sun=l;return s}
function ground(s,n){const m=rb(260,.4,260,0,n?'#3f6a68':'#83cc6b',s,0,-.2,0);m.castShadow=false;rb(260,.05,3.2,0,n?'#4a4a70':'#8d8a99',s,0,.01,6.2).castShadow=false;for(let i=-9;i<10;i++)rb(1.1,.03,.16,0,'#fff3cf',s,i*2.4,.05,6.2).castShadow=false;rb(260,.12,.9,0,n?'#75759a':'#e6dcc9',s,0,.05,4.1).castShadow=false}
function path(s,x,n){rb(1.1,.08,2.2,0,n?'#75759a':'#e6dcc9',s,x-.75,.03,2.7).castShadow=false}
const ours=(s,n,x=0,z=0,o={})=>house(s,x,z,n,'#ffd05a','#fff6e2','#e2524e',{wall2:'#ffc23f',...o});
const cols=[['#ef8fa6','#fff2ea','#7a4b8c'],['#7fc4e8','#fdf6e6','#355f9c'],['#a9d98a','#fff8e0','#2f7d62'],['#c7a4ea','#fff4ea','#5a3f94'],['#ff9f6e','#fff3df','#9c3f3f']];
const H_=(s,x,z,n,i,o)=>house(s,x,z,n,...cols[i%5],o);
function town(s,n){[[-10,-1,5,0],[-5,-1.5,3,1],[5,-1.5,6,2],[10,-1,4,3],[-13,-9,9,4],[-7,-10,12,2],[0,-12,7,3],[7,-10,14,0],[13,-9,8,1]].forEach(([x,z,k,i])=>H_(s,x,z,k,i,{night:n}).set(k));tree(s,-2.7,1.6,.8);tree(s,2.9,1.2,.95,'#58b56a')}
function bird(p){const g=G(p);const b=rb(.62,.6,.66,.24,'#4f7be0',g,0,.42,0);rb(.4,.36,.1,.05,'#dfe9ff',g,0,.36,.31);const be=rb(.2,.15,.3,.05,'#ffad33',g,0,.5,.44);const w=[-1,1].map(q=>{const a=G(g,q*.32,.52,0);rb(.12,.36,.46,.06,'#3659b5',a,q*.05,-.14,0);return a});for(const q of[-1,1])rb(.07,.18,.07,0,'#ffad33',g,q*.14,.08,0);
 const ey=[-1,1].map(q=>{sph(.12,'#ffffff',g,q*.17,.62,.27);return sph(.06,'#241a2e',g,q*.17,.62,.38)});const br=[-1,1].map(q=>{const m=rb(.24,.07,.07,0,'#22387a',g,q*.17,.75,.38);m.rotation.z=q*.45;return m});
 const hel=G(g,0,.74,0);const hm=new THREE.Mesh(new THREE.SphereGeometry(.42,20,10,0,7,0,Math.PI/2),M('#ffcf3a'));hel.add(hm);rb(.9,.07,.95,.03,'#ffcf3a',hel,0,.02,.06);return{g,w,br,hel}}
// ---------- 2D
let cam=new THREE.PerspectiveCamera(42,W/H,.1,400);
const v3=new THREE.Vector3();const proj=(x,y,z)=>{v3.set(x,y,z).project(cam);return[(v3.x+1)/2*W,(1-v3.y)/2*H]};
function bubble(txt,x,y,z,k,dx=0){if(k<=0)return;const[a,b]=proj(x,y,z);const c=o2;c.save();c.font='800 54px Cap';const L=txt.split('\n'),w=Math.max(...L.map(s=>c.measureText(s).width))+76,h=L.length*64+48;c.translate(a,b);c.scale(back(k),back(k));const cx=cl(a+dx,w/2+40,W-w/2-40)-a;c.fillStyle='#fff';c.strokeStyle='#2b2030';c.lineWidth=8;c.lineJoin='round';
 c.beginPath();c.roundRect(cx-w/2,-h-50,w,h,40);c.stroke();c.beginPath();c.moveTo(-26,-56);c.lineTo(0,-4);c.lineTo(30,-56);c.stroke();c.fill();c.beginPath();c.roundRect(cx-w/2,-h-50,w,h,40);c.fill();c.fillStyle='#2b2030';c.textAlign='center';c.textBaseline='middle';L.forEach((s,i)=>c.fillText(s,cx,-h-50+24+32+i*64));c.restore()}
function badge(n,k){const c=o2;c.save();c.translate(W/2,430);c.scale(back(k)||.001,back(k)||.001);c.rotate(-.04);c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.fillStyle='#e2524e';c.strokeStyle='#fff';c.lineWidth=14;c.beginPath();c.roundRect(-250,-95,500,190,44);c.stroke();c.fill();c.fillStyle='#fff';c.font='800 120px Cap';c.fillText('LIES: '+n,0,8);c.restore()}
const chunks=[];TL.lines.forEach(l=>{const ws=l.text.split(' ');const out=[];let cur=[];ws.forEach(w=>{cur.push(w);const j=cur.join(' ');if(/[.,!?]$/.test(w)||j.length>=11||cur.length===3){out.push(j);cur=[]}});if(cur.length)out.push(cur.join(' '));
 const wt=out.map(s=>s.length+(/[.,!?]$/.test(s)?4:0));wt[wt.length-1]-=4;const sum=wt.reduce((a,b)=>a+b);let t=l.s;out.forEach((s,i)=>{const d=(l.e-l.s)*wt[i]/sum;chunks.push({s:t,e:i===out.length-1?l.e+.18:t+d,x:s.replace(/[.,]$/,'')});t+=d})});
const HOT=/roblox|except me|math|pizza|fired|dog|ninety|wi-fi|outside|jumped|house|tag|best|grounded|friday/i;
function caption(T){const q=chunks.find(c=>T>=c.s&&T<c.e);if(!q)return;const c=o2,k=back(.55+.45*seg(T,q.s,q.s+.1));c.save();c.translate(W/2,1480);c.scale(k,k);c.font='800 104px Cap';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';const t=q.x.toUpperCase();const w=c.measureText(t).width;if(w>960)c.scale(960/w,960/w);c.lineWidth=26;c.strokeStyle='#241a2e';c.strokeText(t,0,0);c.fillStyle=HOT.test(q.x)?'#ffd83d':'#fff';c.fillText(t,0,0);c.restore()}
const C=(px,py,pz,tx,ty,tz,f=42)=>{cam.fov=f+12;cam.position.set(px,py,pz);cam.lookAt(tx,ty,tz);cam.setViewOffset(W,H,0,170,W,H)};
const shake=(t,a,m=.12,d=.4)=>{const k=t>=a?Math.max(0,1-(t-a)/d):0;cam.position.x+=Math.sin(t*90)*m*k;cam.position.y+=Math.cos(t*77)*m*k};
// ---------- shots
const S=[];const shot=(a,b,mk)=>S.push({a,b,mk});
function bedroom(night){const s=base({night,sh:7,sky:night?['#141a44','#3b3a7a']:['#5fc0ea','#d8f3fb']});s.sun.position.set(4,9,10);const w=night?'#4a5596':'#9ed8d2';rb(9,.2,8,0,night?'#5a4a72':'#d9a26c',s,0,-.1,0);
 // back wall with window hole
 rb(3,6,.2,0,w,s,-3.6,3,-3);rb(3.3,6,.2,0,w,s,3.45,3,-3);rb(4.3,1.7,.2,0,w,s,0,.85,-3);rb(4.3,2,.2,0,w,s,0,5.2,-3);for(const[x,y,a,b]of[[0,1.7,4.3,.2],[0,4.2,4.3,.2],[-2.1,3,.2,2.6],[1.8,3,.2,2.6],[-.1,3,.12,2.6]])rb(a,b,.34,.04,'#fff6e2',s,x,y,-2.95);
 rb(.2,6,8,0,w,s,-4.4,3,0);rb(.2,6,8,0,w,s,4.4,3,0);
 rb(2.9,.5,4,.1,'#b0693f',s,0,.4,.2);rb(2.9,1.7,.25,.1,'#b0693f',s,0,.95,-1.85);rb(2.7,.4,3.8,.14,'#ffffff',s,0,.75,.2);rb(1.5,.35,.8,.15,'#fff',s,0,1.05,-1.2);const bl=rb(2.86,.5,2.4,.2,'#e2524e',s,0,.86,.95);for(const[x,z]of[[-.8,.6],[.7,1.2],[0,.3],[-.5,1.7],[.9,.2]])rb(.3,.06,.3,.03,'#ffd05a',s,x,1.11,z);
 rb(1,1,.9,.06,'#5a78c9',s,-2.9,.5,-1.8);rb(.3,.5,.3,.05,'#fff6e2',s,-2.9,1.25,-1.8);rb(.7,.5,.7,.14,'#ffd977',s,-2.9,1.7,-1.8,night?{}:{emissive:'#443300'});
 rb(1.2,3,.9,.05,'#f3b354',s,3.3,1.5,-2.2);for(const y of[.8,1.7,2.6])rb(1.05,.06,.1,0,'#a8662f',s,3.3,y,-1.75);
 return s}

const l=TL.lines,B=i=>i===0?0:l[i].s-.12,END=TL.dur;
function dog(p,x,y,z,s=1,c='#e8b06a',c2='#fff1d8'){const g=G(p,x,y,z);g.scale.setScalar(s);const D={g};
 rb(.95,.85,1.25,.3,c,g,0,.62,-.25);rb(.6,.6,.2,.09,c2,g,0,.62,.34);for(const q of[-1,1]){rb(.3,.5,.34,.12,c2,g,q*.28,.24,.3);rb(.36,.4,.5,.14,c,g,q*.4,.2,-.55)}
 D.tail=G(g,0,.85,-.85);rb(.2,.65,.2,.09,c,D.tail,0,.28,0);
 D.head=G(g,0,1.1,.2);rb(1.15,.95,.9,.28,c,D.head,0,.42,0);rb(.62,.4,.5,.16,c2,D.head,0,.27,.55);rb(.26,.18,.16,.06,'#2b2030',D.head,0,.45,.79);
 D.jaw=G(D.head,0,.1,.45);rb(.46,.13,.4,.06,'#f08a8a',D.jaw,0,-.04,.12);
 D.ears=[-1,1].map(q=>{const e=G(D.head,q*.55,.75,-.05);rb(.24,.72,.46,.11,'#a8693c',e,q*.06,-.28,0);return e});
 rb(1,.16,.8,.07,'#e2524e',g,0,1.05,.05);sph(.11,'#ffd257',g,0,.98,.47);
 D.eyes=[-1,1].map(q=>{const e=G(D.head,q*.29,.58,.43);sph(.13,'#2b2030',e,0,0,0);sph(.045,'#ffffff',e,.04,.05,.11);return e});
 D.u=(t,talk)=>{D.tail.rotation.z=Math.sin(t*14)*.5;D.head.rotation.z=Math.sin(t*2.3)*.05;D.jaw.rotation.x=talk?.25+.25*Math.sin(t*38):.02};return D}
function parrot(p,x,y,z,s=1){const g=G(p,x,y,z);g.scale.setScalar(s);rb(.55,.85,.5,.22,'#2fb86a',g,0,.45,0);rb(.38,.5,.1,.05,'#ffe27a',g,0,.4,.24);const h=G(g,0,.95,0);rb(.56,.5,.52,.2,'#2fb86a',h,0,.1,0);rb(.2,.26,.26,.08,'#ff8a3c',h,0,.04,.34);for(const q of[-1,1]){sph(.09,'#ffffff',h,q*.17,.2,.22);sph(.05,'#2b2030',h,q*.17,.2,.3);rb(.1,.6,.36,.05,'#3f7fe0',g,q*.31,.45,-.03)}rb(.1,.36,.1,.04,'#f04f9a',h,0,.46,0);rb(.26,.6,.1,.04,'#3f7fe0',g,0,-.05,-.25);return{g,h}}
function bowl(p,x,y,z,s=1){const g=G(p,x,y,z);g.scale.setScalar(s);const f=G(g,0,.52,0);rb(.5,.34,.24,.11,'#ff8a2c',f,0,0,0);rb(.22,.32,.08,.03,'#ffb03c',f,-.33,0,0);rb(.2,.14,.08,.03,'#ffb03c',f,0,.2,0);for(const q of[-1,1]){sph(.075,'#ffffff',f,.14,.05,q*.12);sph(.04,'#2b2030',f,.17,.05,q*.17)}
 const w=new THREE.Mesh(new THREE.SphereGeometry(.62,24,18),new THREE.MeshLambertMaterial({color:'#8fdcf5',transparent:true,opacity:.22,depthWrite:false}));w.position.y=.55;g.add(w);const r=new THREE.Mesh(new THREE.TorusGeometry(.4,.05,8,28),M('#e8fbff'));r.rotation.x=Math.PI/2;r.position.y=1.03;g.add(r);return{g,f}}
function fw(p,x,y,z,t0,c,R0=3){const g=G(p,x,y,z),a=[];for(let i=0;i<34;i++){const u=i*2.39996,v=1-2*(i+.5)/34,r=Math.sqrt(1-v*v);const m=sph(.22,c,g,0,0,0,{emissive:c});m.castShadow=false;a.push([m,r*Math.cos(u),v,r*Math.sin(u)])}
 return t=>{const q=((t-t0)%2.1+2.1)%2.1,k=t<t0?0:q/1.3;g.visible=k>0&&k<1;const e=1-(1-cl(k))**3;for(const[m,A,b,c]of a){m.position.set(A*R0*e,b*R0*e-k*k*.9,c*R0*e);m.scale.setScalar(Math.max(.01,1.3*(1-k)))}}}
function sky(s,z=-22,y=14){const C_=['#ffd83d','#ff6f91','#7fe8ff','#b5ff8a','#ffa24a'];const f=[[-6,2,.0],[5,4,.5],[0,7,1.1],[-8,8,1.5],[8,-1,1.8]].map(([x,dy,t],i)=>fw(s,x,y+dy,z,t-2.1,C_[i],3.6));for(let i=0;i<30;i++)sph(.07,'#ffffff',s,-20+(i*17.3)%40,8+(i*11.7)%24,z-6,{emissive:'#ffffff'}).castShadow=false;return t=>f.forEach(q=>q(t))}
const street=()=>{const s=base({night:true,sh:15});s.children.forEach(o=>{if(o.isHemisphereLight){o.color.set('#ffe9dc');o.groundColor.set('#8a78a8');o.intensity=2.1}if(o.isDirectionalLight){o.color.set('#ffe2b8');o.intensity=1.8}});ground(s,true);[[-6.4,-2,3,0],[-2.1,-2,2,1],[2.3,-2,3,3],[6.7,-2,2,4]].forEach(([x,z,n,i])=>H_(s,x,z,n,i,{night:n+1}).set(n));for(let i=0;i<26;i++){const x=-9+i*.72;sph(.1,['#ffd83d','#ff6f91','#7fe8ff'][i%3],s,x,3.9-Math.abs(Math.sin(i*.52))*.35,1.2,{emissive:['#c89a10','#c03050','#3098b0'][i%3]}).castShadow=false}return{s,f:sky(s)}};
const man=(s,x,z)=>person(s,{x,z,shirt:'#e8b23a',pants:'#3f3f58',hair:'#8a5a3a',hairType:'side',skin:'#f0bd98'});
const lady=(s,x,z)=>person(s,{x,z,shirt:'#7a57c9',pants:'#2f3a66',hair:'#e8c65a',hairType:'bun',skin:'#f0bd98'});
const T0=(i,w)=>{const x=l[i];const p=x.text.indexOf(w)/x.text.length;return x.s+(x.e-x.s)*p};
const title=(a,b,k)=>{if(k<=0)return;const c=o2;c.save();c.translate(W/2,360);c.rotate(-.04);c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';for(const[t,y,z,f]of[[a,-80,128,'#ffffff'],[b,75,150,'#ffd83d']]){c.font=`800 ${z}px Cap`;c.lineWidth=34;c.strokeStyle='#241a2e';c.strokeText(t,0,y);c.fillStyle=f;c.fillText(t,0,y)}c.restore()};

function room(night=true,w='#c9576b'){const s=base({night,sh:9});s.children.forEach(o=>{if(o.isHemisphereLight){o.color.set('#ffe6cf');o.groundColor.set('#8a5a6a');o.intensity=2.2}if(o.isDirectionalLight){o.color.set('#ffe0b0');o.intensity=1.7;o.position.set(-6,11,12)}});rb(16,.2,12,0,'#c98a54',s,0,-.1,0);rb(5.5,8,.2,0,w,s,-4.85,4,-3);rb(5.5,8,.2,0,w,s,4.85,4,-3);rb(4.3,2.2,.2,0,w,s,0,1.1,-3);rb(4.3,3,.2,0,w,s,0,6.3,-3);for(const[x,y,a,b]of[[0,2.2,4.5,.2],[0,4.8,4.5,.2],[-2.15,3.5,.2,2.7],[2.15,3.5,.2,2.7],[0,3.5,.12,2.7]])rb(a,b,.34,.04,'#fff6e2',s,x,y,-2.95);rb(7,.06,4.5,.02,'#4a68b0',s,0,.02,1.6);rb(6.4,.07,3.9,.02,'#6f8ed6',s,0,.03,1.6);const f=sky(s,-20,7);return{s,f}}
const tag=(n,x,y,z,k=1)=>{if(k<=0)return;const[a,b]=proj(x,y,z);const c=o2;c.save();c.translate(a,b);c.scale(back(k),back(k));c.font='800 58px Cap';const t=String(n),w=Math.max(100,c.measureText(t).width+56);c.fillStyle=n>20?'#2f9e62':n>0?'#f0a020':'#e2524e';c.strokeStyle='#fff';c.lineWidth=9;c.beginPath();c.roundRect(-w/2,-84,w,84,42);c.stroke();c.fill();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(t,0,-39);c.restore()};
const words=(n,k=1)=>{const c=o2;c.save();c.translate(W/2,235);c.scale(back(k)||.001,back(k)||.001);c.rotate(-.03);c.fillStyle=n>0?'#f0a020':'#e2524e';c.strokeStyle='#fff';c.lineWidth=14;c.beginPath();c.roundRect(-300,-88,600,176,48);c.stroke();c.fill();c.fillStyle='#fff';c.font='800 106px Cap';c.textAlign='center';c.textBaseline='middle';c.fillText('WORDS: '+n,0,8);c.restore()};
const day=()=>{const s=base({sh:15});ground(s);[[-6.6,-2,3,0],[-2.1,-2,2,1],[2.4,-2,3,2],[6.9,-2,2,4],[-4,-10,6,3],[4,-11,7,0]].forEach(([x,z,n,i])=>H_(s,x,z,n,i).set(n));tree(s,-4.3,1,.8);tree(s,.2,.6,.7);tree(s,4.6,1,.8);cloud(s,-5,13,-18,1.8);cloud(s,6,16,-20,2);return s};
const uncle=(s,x,z)=>person(s,{x,z,s:1.1,shirt:'#3f8fd0',pants:'#6b5a3f',hair:'#6e4a2c',hairType:'side',stache:'#6e4a2c',skin:'#dca074',nose:'#c4875c'});

const granny=(s,x,z)=>person(s,{x,z,shirt:'#b06ad0',pants:'#6a4a7c',hair:'#e4e4ee',hairType:'bun',skin:'#c98a5e',nose:'#b0744b'});
const hats={chef(p){const g=G(p,0,1.12,0);rb(1.1,.4,1,.1,'#ffffff',g,0,.1,0);for(const[x,z]of[[-.3,.1],[.3,.1],[0,-.2],[0,.25]])sph(.4,'#ffffff',g,x,.55,z);return g},
 hard(p){const g=G(p,0,1.1,0);const h=new THREE.Mesh(new THREE.SphereGeometry(.72,24,12,0,7,0,Math.PI/2),M('#ffb52e'));h.castShadow=true;g.add(h);rb(1.45,.1,1.6,.05,'#ffb52e',g,0,.02,.1);rb(.2,.16,1.3,.06,'#ffd57a',g,0,.66,0);return g},
 top(p){const g=G(p,0,1.12,0);rb(1.5,.1,1.4,.05,'#2b2440',g,0,.05,0);rb(1,1,.95,.1,'#2b2440',g,0,.55,0);rb(1.04,.2,.99,.05,'#e2524e',g,0,.22,0);return g},
 pilot(p){const g=G(p,0,1.12,0);rb(1.25,.36,1.15,.14,'#2f4a8c',g,0,.16,0);rb(1.05,.08,.5,.04,'#1d2c55',g,0,.02,.62);rb(.34,.2,.08,.03,'#ffd257',g,0,.18,.6);return g}};
const pack=(p)=>{const g=G(p,0,.5,-.5);rb(.8,.9,.4,.16,'#4fb86a',g,0,0,0);rb(.55,.4,.2,.08,'#3a9654',g,0,-.15,-.22);return g};
const conf=(s,n=70)=>{const a=[];for(let i=0;i<n;i++){const m=rb(.16,.16,.03,0,['#ffd83d','#ff6f91','#7fe8ff','#b5ff8a','#ffa24a'][i%5],s,-5+(i*3.7)%10,0,-1+(i*2.3)%6);m.castShadow=false;a.push([m,(i*.73)%7,1.8+(i%5)*.35])}return t=>a.forEach(([m,o,v],i)=>{m.position.y=7.5-((t*v+o)%7.5);m.rotation.set(t*3+i,t*4+i,0)})};
const school=()=>{const s=base({sh:10});s.children.forEach(o=>{if(o.isDirectionalLight)o.position.set(-5,10,13)});rb(16,.2,16,0,'#d9a873',s,0,-.1,0);rb(16,10,.2,0,'#f0c66a',s,0,5,-2.8);rb(5,2.3,.15,.05,'#a8662f',s,0,4.2,-2.65);rb(4.6,1.9,.18,.02,'#2f6b55',s,0,4.2,-2.63);return s};
const desk=(s,x,z,k=1)=>{const g=G(s,x,0,z);g.scale.setScalar(k);rb(1.3,.12,.8,.04,'#c9824f',g,0,.85,0);for(const a of[-.5,.5])for(const b of[-.28,.28])rb(.09,.85,.09,0,'#7d8496',g,a,.42,b);return g};

// ---------- food kit
const cyl=(r1,r2,h,c,p,x=0,y=0,z=0,o)=>{const k='c'+[r1,r2,h];geo[k]??=new THREE.CylinderGeometry(r1,r2,h,24);const q=new THREE.Mesh(geo[k],M(c,o));q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;p&&p.add(q);return q};
const pancake=(p,x=0,y=0,z=0,s=1)=>{const g=G(p,x,y,z);g.scale.setScalar(s);cyl(.52,.52,.13,'#d98f3f',g);cyl(.47,.47,.15,'#f0b765',g);rb(.2,.09,.2,.03,'#fff08a',g,.05,.11,0);return g};
const broc=(p,x=0,y=0,z=0,s=1)=>{const g=G(p,x,y,z);g.scale.setScalar(s);cyl(.13,.17,.5,'#a9d36a',g,0,-.2,0);for(const[a,b,c,r]of[[0,.3,0,.32],[-.27,.14,.05,.25],[.27,.14,.05,.25],[0,.14,.26,.24],[0,.12,-.26,.24]])sph(r,'#2f9a45',g,a,b,c);return g};
const torus=(p,R0,r,c,x=0,y=0,z=0)=>{const k='t'+[R0,r];geo[k]??=new THREE.TorusGeometry(R0,r,10,24);const q=new THREE.Mesh(geo[k],M(c));q.position.set(x,y,z);q.castShadow=true;p.add(q);return q};
const donut=(p)=>{const g=G(p);torus(g,.3,.17,'#d99a55');const a=torus(g,.3,.15,'#ff8fc0',0,0,.06);return g};
const burger=(p)=>{const g=G(p);rb(.8,.26,.8,.12,'#e0a050',g,0,.26,0);rb(.86,.1,.86,.04,'#6cc24a',g,0,.1,0);rb(.8,.16,.8,.06,'#7a4528',g,0,-.02,0);rb(.8,.2,.8,.09,'#e0a050',g,0,-.2,0);return g};
const meat=(p,s=1)=>{const g=G(p);sph(.32*s,'#8a4a2c',g,0,0,0);return g};
const nood=(p,i=0)=>{const g=G(p);const k='n'+i%4;geo[k]??=(()=>{const a=[];for(let q=0;q<7;q++)a.push(new THREE.Vector3(Math.sin(q*1.5+i)*.22,q*.27-.8,Math.cos(q*1.9+i)*.18));return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(a),36,.065,8)})();const q=new THREE.Mesh(geo[k],M('#ffd977'));q.castShadow=true;g.add(q);return g};
const rain=(s,mk,n,o={})=>{const X=o.x||6,z0=o.z0??-1,z1=o.z1??3,H0=o.h||9,cx=o.cx||0,a=[];for(let i=0;i<n;i++){const g=mk(s,i);g.scale.setScalar((o.s||1)*(.85+(i%3)*.15));a.push([g,cx-X+((i*.618034+.13)%1)*2*X,z0+((i*.41421+.3)%1)*(z1-z0),(i*.7549)%1*H0,(o.v||5.5)*(.85+(i%4)*.1)])}
 return(t,dx=0)=>a.forEach(([g,x,z,p,v],i)=>{const y=H0-((t*v+p)%H0);g.position.set(x+dx,y+.1,z);g.rotation.set(t*2.2+i,i,t*1.7+i*2)})};
const litter=(s,mk,n,X=5,z0=.5,z1=5,avoid=1)=>{for(let i=0;i<n;i++){const x=-X+((i*.618+.31)%1)*2*X,z=z0+((i*.4142+.1)%1)*(z1-z0);if(Math.abs(x)<avoid&&z>2)continue;const g=mk(s,i);g.position.set(x,.14,z);g.rotation.y=i}};
const fork=(p,x=0,y=0,z=0,s=1)=>{const g=G(p,x,y,z);g.scale.setScalar(s);const c='#dfe6f0';rb(.12,1.3,.09,.04,c,g,0,.3,0);rb(.5,.14,.09,.04,c,g,0,1,0);for(const q of[-.2,0,.2])rb(.09,.5,.08,.03,c,g,q,1.28,0);return g};
const spoon=(p,x=0,y=0,z=0)=>{const g=G(p,x,y,z);rb(.11,1.3,.09,.04,'#c98a4a',g,0,.3,0);const h=sph(.28,'#c98a4a',g,0,1.1,0);h.scale.set(1,1.25,.45);return g};
const hold=(a,mk,s=1)=>{const g=mk(a,0,-.66,.1);g.rotation.x=Math.PI;g.scale.setScalar(s);return g};
const mail=(s,x,z)=>{const m=person(s,{x,z,shirt:'#4a78c9',pants:'#2f3f6e',hair:'#8a5a3a',hairType:'side',skin:'#f0bd98'});hats.pilot(m.head);const st=rb(.14,1.15,.07,.02,'#8a5a34',m.body,0,.5,.33);st.rotation.z=.65;rb(.6,.5,.25,.08,'#a8703f',m.body,.55,.05,.25);return m};
const think=(s,x,y,z,mk)=>{const g=G(s,x,y,z);cloud(g,0,0,-.3,.8);sph(.17,'#ffffff',g,-.75,-1.05,0,{emissive:'#667788'});sph(.1,'#ffffff',g,-1,-1.4,0,{emissive:'#667788'});const f=mk(g);f.position.set(0,.1,.65);return{g,f}};
// ---------- shots
const tab=(P,c='#5a6cf0',y=.5)=>{const g=G(P.body,0,y,.72);g.rotation.x=-.5;rb(.95,.68,.07,.05,c,g,0,0,0);rb(.84,.57,.03,.02,'#bff4ff',g,0,0,-.04,{emissive:'#5ab8d0'});sph(.06,'#ffffff',g,0,.0,.03);return g};
const play=(P,t,i=0)=>{P.arm(1.02+Math.sin(t*22+i)*.05,1.02-Math.sin(t*22+i)*.05,-.22,-.22);P.head.rotation.x=.2};
const wifi=(x,y,k,on)=>{if(k<=0)return;const c=o2;c.save();c.translate(x,y);c.scale(back(k),back(k));c.lineCap='round';for(const[w,q]of[[46,'#241a2e'],[24,on?'#7dff9a':'#ffffff']]){c.lineWidth=w;c.strokeStyle=c.fillStyle=q;for(const r of[55,105,155]){c.beginPath();c.arc(0,60,r,-Math.PI*.75,-Math.PI*.25);c.stroke()}c.beginPath();c.arc(0,60,w*.55+6,0,7);c.fill()}if(!on)for(const[w,q]of[[50,'#241a2e'],[28,'#ff4f5e']]){c.lineWidth=w;c.strokeStyle=q;c.beginPath();c.moveTo(-95,-95);c.lineTo(95,75);c.moveTo(95,-95);c.lineTo(-95,75);c.stroke()}c.restore()};
const pill=(txt,x,y,bg,k=1,z=76)=>{if(k<=0)return;const c=o2;c.save();c.translate(x,y);c.scale(back(k),back(k));c.font=`800 ${z}px Cap`;const w=c.measureText(txt).width+80;c.fillStyle=bg;c.strokeStyle='#fff';c.lineWidth=12;c.beginPath();c.roundRect(-w/2,-z*.8,w,z*1.6,z*.5);c.stroke();c.fill();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,0,4);c.restore()};
const screen=()=>{const c=o2;c.save();c.fillStyle='#1d1b2e';c.beginPath();c.rect(0,0,W,H);c.roundRect(44,110,W-88,H-220,70);c.fill('evenodd');c.strokeStyle='#5a6cf0';c.lineWidth=10;c.beginPath();c.roundRect(44,110,W-88,H-220,70);c.stroke();c.restore()};
const signText=(txt,x,y,z,px,col='#fff')=>{const[a,b]=proj(x,y,z);const c=o2;c.save();c.font=`800 ${px}px Cap`;c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.fillText(txt,a,b);c.restore()};
const folk=(s,ps)=>ps.map(([w,x,z])=>w(s,x,z));
const dadd=(s,x,z)=>dad(s,x,0,z),momm=(s,x,z)=>mom(s,x,0,z);
shot(0,B(1),()=>{const s=day();const P=folk(s,[[dadd,-1.95,2.5],[lady,-.75,1.7],[man,.75,1.7],[granny,1.95,2.6]]);const cs=['#5a6cf0','#ef5f8a','#36b37a','#ffb52e'];P.forEach((p,i)=>tab(p,cs[i]));const k=kid(s,0,0,3.9);return{s,u(t){P.forEach((p,i)=>{p.idle(t+i,.6);play(p,t,i);p.face('dot',i%2?'smile':'open')});k.idle(t);k.g.rotation.y=0;const v=t>T0(0,'except');k.face(v?'sad':'side','flat');k.arm(.05,.05);const z=ss(t/3);C(lerp(-.3,.1,z),2.5,lerp(12,10,z),0,lerp(3,2.55,z),1,40)},o(t){title('EVERYONE','EXCEPT ME',t<1.7?1:0)}}});
shot(B(1),B(2),()=>{const s=school();const T=person(s,{x:.9,y:0,z:-.6,s:1.1,shirt:'#4aa8b8',tie:'#ffd257',pants:'#4a4a66',hair:'#5a3a2a',hairType:'side',skin:'#dca074'});tab(T,'#ef5f8a');const ks=[[-1.7,'#ffd05a','#b5452f'],[1.7,'#7fc4e8','#e8c65a']].map(([x,c,h])=>{const p=person(s,{x,y:0,z:1.7,s:.7,shirt:c,pants:'#333a5c',hair:h,hairType:'curly'});tab(p,'#5a6cf0',.62);desk(s,x,2.35,.75);return p});const k=kid(s,0,0,2.5);desk(s,0,3.15,.8);return{s,u(t){T.idle(t);play(T,t);T.face('happy','grin');ks.forEach((p,i)=>{p.idle(t+i);play(p,t,i);p.face('happy','smile')});k.idle(t);k.arm(.1,2.7+Math.sin(t*9)*.15,.1,.1);k.face('side','flat');C(0,2.9,lerp(10.6,9.6,seg(t,B(1),B(2))),0,2.4,.5,41)},o(){signText('2 + 2 = ?',-.6,4.35,-2.5,82,'#e8fff4')}}});
const shop=()=>{const s=base({sh:10,sky:['#5a8cff','#9fd0ff','#e4f6ff']});rb(18,.4,16,0,'#7ed957',s,0,-.2,0);for(let i=0;i<7;i++)for(let q=0;q<4;q++)rb(1.25,.05,1.25,0,(i+q)%2?'#ffffff':'#ff8a7a',s,-3.75+i*1.25,.03,-1.6+q*1.25);rb(7.4,4.4,.3,.05,'#ffd98a',s,0,2.2,-2.6);rb(7.8,1.15,.5,.08,'#e2524e',s,0,4.75,-2.4);for(let i=0;i<8;i++)rb(.95,.16,1.3,.04,i%2?'#ffffff':'#e2524e',s,-3.33+i*.95,3.95,-1.9).rotation.x=.35;rb(3.9,1.05,.9,.06,'#c9824f',s,.9,.52,1.7);rb(4.1,.14,1.1,.05,'#fff2dc',s,.9,1.1,1.7);return s};
const pizza=(p,x,y,z)=>{const g=G(p,x,y,z);cyl(.62,.62,.09,'#d99a4a',g);cyl(.52,.52,.12,'#ffd257',g);for(const[a,b]of[[0,0],[.28,.1],[-.25,.18],[.05,-.3],[-.2,-.2],[.12,.33]])cyl(.11,.11,.15,'#d84f3a',g,a,0,b);return g};
shot(B(2),B(3),()=>{const s=shop();const g=granny(s,.9,.6);hats.chef(g.head);const pz=pizza(s,.9,0,.95);const st=[0,1,2].map(i=>pizza(s,2.35,1.25+i*.15,1.75));const co=[0,1,2,3].map(i=>cyl(.2,.2,.07,'#ffcf3a',s,0,0,0));co.forEach(c=>c.rotation.x=Math.PI/2);return{s,u(t){g.idle(t);const u=Math.abs(Math.sin(t*4.5));pz.position.y=2.55+u*1.3;pz.position.x=1.6;pz.rotation.set(1.1,0,t*7);g.arm(.4,2.3+u*.5,.2,.35);g.face('happy','open');co.forEach((c,i)=>{const q=(t*.9+i*.25)%1;c.position.set(-1.7+Math.sin(i*4)*.5,1.2+q*2.6,1.6);c.rotation.z=t*5+i;c.scale.setScalar(Math.sin(q*Math.PI)+.01)});C(.1,2.8,lerp(10.2,9.4,seg(t,B(2),B(3))),.1,2.6,0,42)},o(){signText('PIZZA',0,4.75,-2.1,96);screen()}}});
const fi=T0(3,'fired');
shot(B(3),B(4),()=>{const s=shop();const g=granny(s,1.35,.6);hats.chef(g.head);const d=dad(s,-1.3,0,2.5);rb(.68,.62,.06,.03,'#ffffff',d.body,0,.3,.31);const h=hats.chef(d.head);const box=G(d.body,0,.4,.75);rb(.9,.6,.6,.05,'#c98a4a',box);return{s,u(t){const q=Math.max(0,t-fi-.45);g.idle(t);g.g.rotation.y=-.6;g.face('twitch','open');g.arm(.2,1.6,.12,.0);d.idle(t);d.g.rotation.y=.35;d.face('sad',t>fi?'wavy':'frown');d.arm(1.15,1.15,-.1,-.1);d.g.position.set(-1.3-q*q*9,q*7-q*q*5,2.5);d.g.rotation.z=q*7;C(-.1,2.8,lerp(11.8,11.2,seg(t,B(3),B(4))),-.1,2.6,0,42);shake(t,fi+.45,.1)},o(t){signText('PIZZA',0,4.75,-2.1,96);bubble("YOU'RE FIRED!",1.2,3.75,.6,seg(t,fi-.1,fi+.06),-60);screen()}}});
const phones=(D)=>{const a=torus(D.head,.66,.07,'#3b3b58',0,.45,-.02);for(const q of[-1,1])rb(.18,.42,.4,.09,'#ef5f8a',D.head,q*.68,.45,.02);return a};
const doggy=()=>{const{s,f}=room(false,'#5a9ec9');f(-100);const bd=rb(3,.45,2.4,.2,'#e2524e',s,0,.22,1);rb(2.5,.2,1.9,.1,'#fff2dc',s,0,.42,1);const D=dog(s,0,.5,1,1.15);phones(D);const tb=G(s,0,.92,2.25);tb.rotation.x=-.45;rb(1.35,.95,.08,.05,'#5a6cf0',tb);sph(.08,'#ffffff',tb,0,0,.03);return{s,D,tb}};
shot(B(4),B(5),()=>{const{s,D,tb}=doggy();const k=kid(s,-2.35,0,1.6);return{s,u(t){D.u(t,false);D.head.rotation.x=.12;k.idle(t);k.g.rotation.y=.8;k.face('wide','o');k.arm(.1,.1);C(-.45,2.5,lerp(9.2,8.4,seg(t,B(4),B(5))),-.45,1.95,1,41)},o(){}}});
const nt=T0(5,'level');
shot(B(5),B(6),()=>{const{s,D,tb}=doggy();const c=conf(s,60);return{s,u(t){D.u(t,t>nt);c(t);D.head.rotation.x=.05;const v=Math.max(0,Math.sin((t-nt)*11));D.g.position.y=.5+(t>nt?v*.25:0);C(0,2.3,lerp(7.4,6.6,seg(t,B(5),B(6))),0,2.05,1,41);shake(t,nt,.08)},o(t){pill('LEVEL 90',W/2,420,'#f0a020',seg(t,nt,nt+.15),120)}}});
const wo=T0(6,'went');
shot(B(6),B(7),()=>{const{s,f}=room(true,'#5a78b9');f(-100);rb(5.4,.7,1.5,.2,'#e2705e',s,0,.45,-.2);rb(5.4,1.5,.5,.2,'#e2705e',s,0,1.1,-.9);const P=[dad(s,-1.7,.35,.2),granny(s,0,.2),mom(s,1.7,.35,.2)];P[1].g.position.y=.35;const T=P.map((p,i)=>{p.legs.forEach(l=>l.rotation.x=-1.35);return tab(p,['#5a6cf0','#ffb52e','#ef5f8a'][i])});const L=s.children.filter(o=>o.isLight),I=L.map(o=>o.intensity);return{s,u(t){const v=t>wo;P.forEach((p,i)=>{p.idle(t+i,v?.2:1);play(p,v?0:t,i);p.head.rotation.x=v?0:.2;p.face(v?'twitch':'happy',v?'wavy':'smile')});L.forEach((o,i)=>o.intensity=I[i]*(v?.72:1));C(0,2.7,lerp(10,8.8,seg(t,B(6),B(7))),0,2.2,0,42);shake(t,wo,.1)},o(t){wifi(W/2,400,seg(t,wo,wo+.15),false)}}});
const crowd=s=>folk(s,[[mail,-2.1,2.9],[lady,-1.05,1.7],[dadd,.15,2.6],[granny,1.25,1.7],[momm,2.2,2.9]]);
shot(B(7),B(8),()=>{const{s,f}=street();f(-100);const P=crowd(s);return{s,u(t){P.forEach((p,i)=>{const q=ss(seg(t,B(7)+i*.07,B(7)+.8+i*.07));const z0=[2.9,1.7,2.6,1.7,2.9][i];p.g.position.z=lerp(-.2,z0,q);if(q<1&&q>0)p.walk(t+i,13);else{p.legs.forEach(l=>l.rotation.x=0);p.body.position.y=.5;p.idle(t+i)}p.arm(q<1?.3:2.1,.2,-.35,.15);p.face(q<1?'closed':Math.floor(t*5+i)%3?'wide':'closed','o')});C(0,2.7,lerp(11.6,10.6,seg(t,B(7),B(8))),0,2.3,1,42)},o(){}}});
const ju=T0(8,'They just');
shot(B(8),B(9),()=>{const{s,f}=street();f(-100);const P=crowd(s);const k=kid(s,-.7,0,4.6);const X=[-2.1,-1.05,.15,1.25,2.2],Z=[2.9,1.7,2.6,1.7,2.9];return{s,u(t){const v=t>ju;P.forEach((p,i)=>{if(!v){const w=Math.sin(t*9+i);p.g.rotation.z=w*.16;p.legs[0].rotation.x=w*.6;p.legs[1].rotation.x=w*.6;p.arm(1.5,1.5,0,0);p.face('wide','wavy')}else{const h=Math.abs(Math.sin((t-ju)*7+i*.9));p.g.rotation.z=0;p.g.rotation.y=Math.sin(t*2+i*2)*.8;p.legs.forEach(l=>l.rotation.x=0);p.g.position.set(X[i]+Math.sin(t*2.2+i)*.3,h*1.5,Z[i]);p.arm(h>.3?2.9:.3,h>.3?2.9:.3,.1,.1);p.face('dot','flat')}});k.idle(t);k.g.rotation.y=Math.PI*.12;k.face(v?'wide':'side',v?'o':'flat');k.arm(.1,.1);C(0,2.9,lerp(11.6,10.8,seg(t,B(8),B(9))),0,2.5,1,42)},o(){}}});
const jp=T0(9,'jumped');
shot(B(9),B(10),()=>{const s=base({night:true,sh:15});s.children.forEach(o=>{if(o.isHemisphereLight){o.color.set('#ffe9dc');o.intensity=2.1}});ground(s,true);const h=ours(s,2,0,-.5,{night:true});h.set(2);H_(s,-6,-3,2,1,{night:1}).set(2);H_(s,6,-3,2,2,{night:3}).set(2);const mo=sph(1.7,'#fff3c4',s,3.4,12,-14,{emissive:'#b8a060'});mo.castShadow=false;const g=granny(s,-3,2.2);const k=kid(s,.4,0,4.4);return{s,u(t){const q=seg(t,jp-.1,jp+1.15);g.g.position.set(lerp(-3,3,q),Math.sin(q*Math.PI)*5.7,lerp(2.2,1.6,q));g.g.rotation.y=.5;const a=q>0&&q<1;g.arm(a?2.8:.4,a?2.8:.4,.35,.35);g.legs.forEach((l,i)=>l.rotation.x=a?(i?.7:-.7):0);g.face('happy',a?'open':'grin');k.idle(t);k.g.rotation.y=lerp(Math.PI-.8,Math.PI+.8,q);k.head.rotation.x=-.3;C(0,3.4,14.2,0,4.3,0,42);shake(t,jp+1.15,.16)},o(){}}});
const tg=T0(10,'how to');
shot(B(10),B(11),()=>{const{s,f}=street();f(-100);const P=crowd(s);P[2].g.position.set(1.05,0,3.3);const k=kid(s,-.75,0,3.8);return{s,u(t){const v=t>tg;P.forEach((p,i)=>{p.idle(t+i);p.face(v&&i===2?'wide':'dot',v&&i===2?'o':'smile');p.arm(.1,.1)});const q=ss(seg(t,tg-.15,tg+.05));k.g.position.x=lerp(-1.3,-.2,q);k.g.rotation.y=lerp(.2,1.05,q);k.idle(t);k.face('happy','open');k.arm(.2,lerp(.6,1.65,q),.1,0);P[2].g.rotation.y=-.3;P[2].g.rotation.z=v?-.08*Math.exp(-(t-tg)*3):0;C(0,2.6,lerp(10.4,9.4,seg(t,B(10),B(11))),0,2.4,2,41);shake(t,tg,.05)},o(t){bubble("TAG! YOU'RE IT!",-.2,2.75,3.8,seg(t,tg,tg+.15),0)}}});
shot(B(11),B(12),()=>{const{s,f:f0}=street();f0(-100);const f=sky(s,-20,8);const P=[kid(s,0,0,0),...crowd(s)];return{s,u(t){f(t);P.forEach((p,i)=>{const a=t*2.3-i*Math.PI/3;p.g.position.set(Math.cos(a)*2.3,0,2.6+Math.sin(a)*1.5);p.g.rotation.y=-a+Math.PI*.0;p.walk(t+i*.2,17);p.g.rotation.y=Math.atan2(-Math.sin(a)*2.3,Math.cos(a)*1.5);p.arm(2.4+Math.sin(t*12+i)*.3,2.4-Math.sin(t*12+i)*.3,.3,.3);p.face('happy','open')});C(0,3.6,lerp(12.2,11,seg(t,B(11),B(12))),0,2.9,1,42)},o(){}}});
const cb=T0(12,'came'),go=l[12].e+.05;
shot(B(12),B(13),()=>{const{s,f}=street();f(-100);const P=crowd(s);const k=kid(s,-.45,0,4);const X=P.map(p=>p.g.position.x),puf=P.map((p,i)=>cloud(s,X[i],.5,p.g.position.z,.01,'#e9e4f4'));return{s,u(t){const v=t>cb;P.forEach((p,i)=>{const q=Math.max(0,t-go-i*.04),d=i<2?-1:1;p.idle(t,.2);p.face('wide',v?'open':'o');p.arm(.2,v?.2:2.2);p.g.position.x=X[i]+d*q*q*60;p.g.rotation.y=q>0?d*1.4:0;if(q>0)p.walk(t,30);puf[i].visible=q>0;const u=cl(q/.5);puf[i].scale.setScalar(.01+.42*Math.sin(u*Math.PI));puf[i].position.x=X[i]+d*.4});k.idle(t);k.g.rotation.y=0;k.face(t>go+.35?'sad':'happy',t>go+.35?'flat':v?'o':'open');k.arm(t>go+.3?.05:2.2,.05);C(0,2.6,lerp(10.6,9.8,seg(t,B(12),B(13))),0,2.4,1.5,41)},o(t){wifi(W/2,380,seg(t,cb,cb+.15),true)}}});
shot(B(13),B(14),()=>{const{s,f}=street();f(-100);const k=kid(s,0,0,4);return{s,u(t){k.idle(t);k.face('side','flat');k.arm(.05,.05);k.head.rotation.y=Math.sin(t*2)*.12;C(0,2.1,lerp(8.2,7,seg(t,B(13),B(14))),0,1.9,3.5,40)},o(){}}});
const gr=T0(14,'grounded');
shot(B(14),END+1,()=>{const{s,f}=room(true,'#5a9ec9');f(-100);const m=mom(s,.95,0,.6),k=kid(s,-1.15,0,1.9);const tb=G(m.arms[1],0,-.95,.05);rb(.95,.68,.09,.05,'#5a6cf0',tb);sph(.06,'#ffffff',tb,0,0,.04);const cal=G(s,0,6,-2.8);rb(1.7,1.7,.1,.04,'#ffffff',cal);rb(1.7,.45,.12,.04,'#e2524e',cal,0,.63,.01);return{s,u(t){const v=t>l[14].e+.35;m.idle(t);m.g.rotation.y=-.25;m.face(v?'closed':'dot',v?'smile':'flat');m.arm(.7,2.85+Math.sin(t*3)*.05,-.55,.42);k.idle(t);k.g.rotation.y=v?.1:.6;const q=v?0:Math.abs(Math.sin(t*8));k.g.position.y=q*.35;k.arm(v?.05:2.7,v?.05:2.7,.1,.1);k.head.rotation.x=v?.12:-.2;k.face('sad',v?'wavy':'frown');C(0,2.6,lerp(9.6,8.4,ss(seg(t,B(14),END))),0,2.45,1,41);shake(t,gr,.05)},o(t){signText('FRI',0,5.82,-2.7,70,'#2b2030')}}});
let cur=null;
const back2=document.createElement('canvas');back2.width=W;back2.height=H;
window.renderAt=T=>{const q=S.find(x=>T>=x.a&&T<x.b)||S.at(-1);if(cur!==q){if(cur){cur.v.s.traverse(o=>{if(o.isLight&&o.shadow)o.dispose()});cur.v=null}q.v=q.mk();cur=q}
 q.v.u(T);if(q.v.bg){const c=back2.getContext('2d');c.fillStyle='#2a2a5e';c.fillRect(0,0,W,H);q.v.bg(c,T);const tx=q.v.tx??=Object.assign(new THREE.CanvasTexture(back2),{colorSpace:THREE.SRGBColorSpace});tx.needsUpdate=true;q.v.s.background=tx}
 R.render(q.v.s,cam);o2.clearRect(0,0,W,H);q.v.o(T);caption(T);return true};
window.cuts=S.map(x=>x.a);
