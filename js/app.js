const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ITEMS=[['🪴','Fern',20],['🧶','Yarn',15],['🌵','Cactus',20],['🕯️','Candle',25],['🖼️','Poster',30],['🕰️','Clock',35],['📚','Shelf',40],['🛋️','Sofa',60]];
const HATS=[['🎀','Bow',30],['🧢','Cap',50],['🎩','Top hat',80],['👑','Crown',150]];
const SKINS={cat:['Cat',0,'#FFE2C4'],pig:['Pig',60,'#FFB6C8'],dog:['Dog',60,'#D9A66C'],mouse:['Mouse',60,'#C9C9D1'],penguin:['Penguin',80,'#7C8DB5'],cow:['Cow',80,'#FFFFFF']};
const SLOTS=[[8,14],[44,8],[80,14],[14,62],[48,68],[80,60]];
const PAPER=['#FFFDF7','#FFE8A3','#F7C6CF','#BFE3F2','#B9D8B0'],STK=['⭐','🌸','☕','📌','💡','🐾'];
let S={pts:0,min:0,placed:[],hats:[],hat:'',skins:['cat'],skin:'cat',notes:[],folders:[{id:1,name:'General'}],fold:1,note:null};
try{Object.assign(S,JSON.parse(localStorage.getItem('mochi')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('mochi',JSON.stringify(S))}catch(e){}};

/* cat */
const ROWS=["oo.......oo","opo.....opo","obbooooobbo","obbbbbbbbbo","obbebbbebbo","obbbbnbbbbo","obbbbbbbbbo",".obbbbbbbo.",".obbbbbbbo.","..oo...oo.."];
const R=o=>ROWS.map((s,i)=>o[i]||s);
const FX={dog:R({0:'..ooooooo..',1:'oddbbbbbddo',2:'oddbbbbbddo'}),mouse:R({0:'.oo.....oo.',1:'oppo...oppo',2:'oobbbbbbboo'}),pig:R({5:'obbbpnpbbbo'}),cow:R({3:'okkbbbbbbbo',6:'obbbbbbkkbo'}),penguin:R({0:'...ooooo...',1:'.oobbbbboo.',2:'obbbbbbbbbo',6:'obbwwwwwbbo',7:'.obwwwwwbo.',8:'.obwwwwwbo.'})};
function drawCat(){let r='';(FX[S.skin]||ROWS).forEach((s,y)=>[...s].forEach((c,x)=>{const f={o:'#5A3E2B',b:SKINS[S.skin][2],p:'#F7A8B8',e:'#2b1d15',n:'#F28B82',d:'#8B5E3C',k:'#3b2a20',w:'#fff'}[c];if(f)r+=`<rect x="${x}" y="${y}" width="1" height="1" fill="${f}"/>`}));
$('#sp').innerHTML=`<svg viewBox="0 0 11 10" shape-rendering="crispEdges">${r}</svg>`;$('#hat').textContent=S.hat}
let busy=false,bt;const cat=$('#cat');
function say(t){const b=$('#bub');b.textContent=t;b.style.opacity=1;clearTimeout(bt);bt=setTimeout(()=>b.style.opacity=0,1800)}
function go(x,y){cat.style.left=x+'px';cat.style.top=y+'px'}
function roam(){if(busy||S.calm)return;go(10+Math.random()*(innerWidth-90),innerHeight-90)}
$('#sp').onclick=()=>say(['Purr~','Mew!','Let’s focus!'][Math.floor(Math.random()*3)]);
go(20,innerHeight-90);setInterval(roam,5000);addEventListener('resize',roam);

/* ui */
function hud(){$('#pts').textContent='★ '+S.pts+' points';$('#mins').textContent=S.min+' min focused'}
$$('nav button').forEach(b=>b.onclick=()=>{$$('nav button').forEach(x=>x.classList.toggle('on',x==b));$$('section').forEach(s=>s.classList.toggle('show',s.id==b.dataset.t))});
function room(){const r=S.rooms[S.room];$('#room').style.background=`linear-gradient(${r.w} 62%,${r.f} 62%)`;$('#room').innerHTML=SLOTS.map((p,i)=>`<div class="slot" style="left:${p[0]}%;top:${p[1]}%">${S.placed[i]||''}</div>`).join('')}
let shopT='f';
function shop(){const h=[];
 if(shopT=='f')ITEMS.forEach((it,i)=>h.push(`<button class="px" data-a="buy" data-i="${i}">${it[0]}<small>${it[1]} · ${it[2]}★</small></button>`));
 if(shopT=='h')HATS.forEach((it,i)=>{const o=S.hats.includes(it[0]);h.push(`<button class="px ${S.hat==it[0]?'on':''}" data-a="hat" data-i="${i}">${it[0]}<small>${it[1]} · ${o?(S.hat==it[0]?'On':'Wear'):it[2]+'★'}</small></button>`)});
 if(shopT=='k')Object.keys(SKINS).forEach(k=>{const o=S.skins.includes(k);h.push(`<button class="px ${S.skin==k?'on':''}" data-a="skin" data-i="${k}"><span style="width:36px;height:36px;border-radius:6px;border:2px solid var(--ink);background:${SKINS[k][2]}"></span><small>${SKINS[k][0]} · ${o?(S.skin==k?'On':'Use'):SKINS[k][1]+'★'}</small></button>`)});
 $('#shop').innerHTML=h.join('')}
$$('[data-s]').forEach(b=>b.onclick=()=>{shopT=b.dataset.s;$$('[data-s]').forEach(x=>x.classList.toggle('on',x==b));shop()});
$('#shop').onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a,i=b.dataset.i;
 if(a=='buy'){const it=ITEMS[i];if(busy)return;if(S.placed.length>=SLOTS.length)return say('Room is full!');if(S.pts<it[2])return say('Need '+(it[2]-S.pts)+' more ★');
  S.pts-=it[2];busy=true;hud();const r=$('#room').children[S.placed.length].getBoundingClientRect();go(r.left,r.top+20);say('On it!');
  setTimeout(()=>{S.placed.push(it[0]);beep(660,.2);room();say('Mew! Done ✨');save()},2000);setTimeout(()=>busy=false,3200)}
 if(a=='hat'){const it=HATS[i];if(!S.hats.includes(it[0])){if(S.pts<it[2])return say('Need '+(it[2]-S.pts)+' more ★');S.pts-=it[2];S.hats.push(it[0]);S.hat=it[0];say('So fancy!')}else S.hat=S.hat==it[0]?'':it[0];drawCat();hud()}
 if(a=='skin'){if(!S.skins.includes(i)){if(S.pts<SKINS[i][1])return say('Need '+(SKINS[i][1]-S.pts)+' more ★');S.pts-=SKINS[i][1];S.skins.push(i)}S.skin=i;drawCat();hud();say('New look!')}
 save();shop()};

/* timer */
let dur=25,T=null;
$$('#lens [data-m]').forEach(b=>b.onclick=()=>{if(T)return;dur=+b.dataset.m;$$('#lens [data-m]').forEach(x=>x.classList.toggle('on',x==b));show(dur*60)});
function show(s){s=Math.max(0,Math.ceil(s));$('#time').textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
function finish(done){const el=(Date.now()-T.start)/60000,m=done?dur:Math.floor(el),g=done?dur+5:m;clearInterval(T.id);T=null;S.pts+=g;S.min+=m;if(m>0){const k=dk();(S.days=S.days||{})[k]=(S.days[k]||0)+m;S.sess=(S.sess||0)+1}save();hud();stats();
 $('#start').textContent='Start focus';$('#pause').hidden=true;if(g){chime();hop()}$('#fill').style.width='0';show(dur*60);$('#msg').textContent=g?`You earned ${g} points. Spend them in the shop.`:'Session stopped. Try again when you’re ready.';say(g?'Great job! +'+g+'★':'Rest, then try again');busy=false}
$('#start').onclick=()=>{if(T)return finish(false);T={start:Date.now(),end:Date.now()+dur*60000,p:0,n:0};$('#start').textContent='Stop';$('#pause').hidden=false;$('#pause').textContent='Pause';$('#msg').textContent=cname()+' is studying with you…';
 busy=true;const r=$('#room').getBoundingClientRect();go(r.left+r.width/2-30,r.top+r.height-70);say('Focus time!');
 T.id=setInterval(()=>{if(T.p)return;const left=(T.end-Date.now())/1000;show(left);$('#fill').style.width=Math.min(100,100-left/(dur*60)*100)+'%';if(left<=0)finish(true)},500)};

/* library */
const idb=new Promise(ok=>{try{const r=indexedDB.open('mochi',1);r.onupgradeneeded=()=>r.result.createObjectStore('f',{keyPath:'id',autoIncrement:true});r.onsuccess=()=>ok(r.result);r.onerror=()=>ok(null)}catch(e){ok(null)}});
const tx=async(m,f)=>{const d=await idb;if(!d)return[];return new Promise(ok=>{try{const t=d.transaction('f',m),q=f(t.objectStore('f'));t.oncomplete=()=>ok(q.result||[]);t.onerror=()=>ok([])}catch(e){ok([])}})};
function folds(){$('#folds').innerHTML=S.folders.map(f=>`<button class="px ${f.id==S.fold?'on':''}" data-f="${f.id}">📁 ${esc(f.name)}</button>`).join('')}
$('#folds').onclick=e=>{const b=e.target.closest('button');if(b){S.fold=+b.dataset.f;save();lib()}};
$('#addf').onclick=()=>{const n=$('#fname').value.trim();if(!n)return;const id=Date.now();S.folders.push({id,name:n});S.fold=id;$('#fname').value='';save();lib()};
async function lib(){folds();const all=await tx('readonly',s=>s.getAll()),fs=all.filter(f=>f.folder==S.fold);
 $('#files').innerHTML=fs.length?fs.map(f=>`<div class="file px"><b>${/pdf/.test(f.blob.type)?'📄':/image/.test(f.blob.type)?'🖼️':'📎'}</b>${esc(f.name)}<small>${(f.size/1024).toFixed(0)} KB</small><div class="row"><button class="px" data-o="${f.id}">Open</button><button class="px" data-d="${f.id}">Delete</button></div></div>`).join(''):'<div class="card px">This shelf is empty. Add your first file above.</div>';
 window._f=all}
$('#up').onchange=async e=>{for(const f of e.target.files)await tx('readwrite',s=>s.add({folder:S.fold,name:f.name,size:f.size,blob:f}));e.target.value='';lib();say('New files!')};
$('#files').onclick=async e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.d){await tx('readwrite',s=>s.delete(+b.dataset.d));lib()}
 if(b.dataset.o){const f=window._f.find(x=>x.id==b.dataset.o),u=URL.createObjectURL(f.blob),v=$('#view');v.querySelectorAll('iframe,img,.ann').forEach(x=>x.remove());if(/pdf/.test(f.blob.type)&&window.pdfjsLib){$('#vd').onclick=()=>dl(f.name,f.blob);return openPdf(f,u)}
  const el=document.createElement(/image/.test(f.blob.type)?'img':'iframe');el.src=u;v.appendChild(el);$('#vd').onclick=()=>dl(f.name,f.blob);v.classList.add('show')}};
$('#vc').onclick=()=>$('#view').classList.remove('show');

/* notes */
function nlist(){$('#nl').innerHTML=S.notes.map(n=>`<button class="px ni ${n.id==S.note?'on':''}" data-n="${n.id}">${esc(n.t||'Untitled')}</button>`).join('')}
function cur(){return S.notes.find(n=>n.id==S.note)}
function openN(){const n=cur();$('#none').hidden=!!n;$('#edin').hidden=!n;nlist();if(!n)return;$('#nt').value=n.t;$('#body').innerHTML=n.h;pgStyle(n);$('#nf').value=n.f}
$('#pp').innerHTML=PAPER.map(c=>`<button class="px dot" data-p="${c}" style="background:${c}" aria-label="Paper color"></button>`).join('')+STK.map(s=>`<button class="px" data-k="${s}">${s}</button>`).join('');
$('#pp').onclick=e=>{const b=e.target.closest('button');if(!b)return;const n=cur();if(b.dataset.p){n.p=b.dataset.p;pgStyle(n)}
 if(b.dataset.k){$('#body').focus();document.execCommand('insertText',false,b.dataset.k);n.h=$('#body').innerHTML}save()};
$('#nf').onchange=e=>{const n=cur();n.f=e.target.value;$('#body').style.fontFamily=n.f;save()};
$('#nt').oninput=e=>{cur().t=e.target.value;nlist();save()};
$('#body').oninput=()=>{cur().h=$('#body').innerHTML;save()};
function mk(t){const n={id:Date.now(),t,h:'',p:PAPER[0],f:"'Pixelify Sans'"};S.notes.unshift(n);S.note=n.id;save();openN();return n}
$('#newn').onclick=()=>mk('');
$('#jr').onclick=()=>{const t='Journal · '+new Date().toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'}),n=S.notes.find(x=>x.t==t);if(n){S.note=n.id;openN()}else mk(t).h='<b>How am I feeling?</b><br><br><b>Today I learned:</b><br>'+'';
 if(cur())$('#body').innerHTML=cur().h};
$('#nl').onclick=e=>{const b=e.target.closest('button');if(b){S.note=+b.dataset.n;save();openN()}};
$('#deln').onclick=()=>{S.notes=S.notes.filter(n=>n.id!=S.note);S.note=null;save();openN()};

/* pdf annotate */
const A={doc:null,id:0,pg:1,sc:1.2,tool:'h',col:'#FFE45E',drag:null},COLS=['#FFE45E','#FF9EC4','#8EE3A0','#8EC9FF','#FFB26B'];
const aops=()=>{S.ann=S.ann||{};const a=S.ann[A.id]=S.ann[A.id]||{};return a[A.pg]=a[A.pg]||[]};
async function draw(){const p=await A.doc.getPage(A.pg),vp=p.getViewport({scale:A.sc}),pc=$('#pc'),oc=$('#oc');pc.width=oc.width=vp.width;pc.height=oc.height=vp.height;await p.render({canvasContext:pc.getContext('2d'),viewport:vp}).promise;$('#pn').textContent=A.pg+' / '+A.doc.numPages;paint()}
function paint(){const c=$('#oc'),x=c.getContext('2d'),W=c.width,H=c.height;x.clearRect(0,0,W,H);aops().concat(A.drag?[A.drag]:[]).forEach(o=>{x.fillStyle=x.strokeStyle=o.c;
 if(o.t=='h'){x.globalAlpha=.4;x.fillRect(o.x*W,o.y*H,o.w*W,o.h*H)}
 else if(o.t=='p'){x.globalAlpha=1;x.lineWidth=3;x.lineCap=x.lineJoin='round';x.beginPath();o.q.forEach((q,i)=>x[i?'lineTo':'moveTo'](q[0]*W,q[1]*H));x.stroke()}
 else{x.globalAlpha=1;x.font='bold 18px sans-serif';x.fillText(o.s,o.x*W,o.y*H)}});x.globalAlpha=1}
async function openPdf(f,u){const v=$('#view'),w=document.createElement('div');w.className='ann';
 w.innerHTML=`<div class="row">${[['h','Highlight'],['p','Pen'],['t','Text'],['e','Eraser']].map(t=>`<button class="px ${t[0]=='h'?'on':''}" data-tl="${t[0]}">${t[1]}</button>`).join('')}<button class="px" data-ac="u">Undo</button>${COLS.map(c=>`<button class="px dot" data-c="${c}" style="background:${c}" aria-label="Color"></button>`).join('')}</div><div class="row"><button class="px" data-ac="-">◀</button><span id="pn"></span><button class="px" data-ac="+">▶</button><button class="px" data-ac="z-">−</button><button class="px" data-ac="z+">+</button><button class="px" data-ac="img">Save page image</button></div><div id="stage"><div id="sw"><canvas id="pc"></canvas><canvas id="oc"></canvas></div></div>`;
 v.appendChild(w);v.classList.add('show');A.id=f.id;A.pg=1;A.tool='h';A.col=COLS[0];
 pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
 try{A.doc=await pdfjsLib.getDocument(u).promise;await draw()}catch(e){w.remove();const i=document.createElement('iframe');i.src=u;v.appendChild(i);return}
 w.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.tl){A.tool=d.tl;w.querySelectorAll('[data-tl]').forEach(x=>x.classList.toggle('on',x==b))}
  if(d.c)A.col=d.c;
  if(d.ac=='u'){aops().pop();save();paint()}
  if(d.ac=='-'&&A.pg>1){A.pg--;draw()}
  if(d.ac=='+'&&A.pg<A.doc.numPages){A.pg++;draw()}
  if(d.ac=='z-'){A.sc=Math.max(.6,A.sc-.2);draw()}
  if(d.ac=='z+'){A.sc=Math.min(3,A.sc+.2);draw()}
  if(d.ac=='img'){const c=document.createElement('canvas');c.width=$('#pc').width;c.height=$('#pc').height;const g=c.getContext('2d');g.drawImage($('#pc'),0,0);g.drawImage($('#oc'),0,0);c.toBlob(b=>dl('page-'+A.pg+'.png',b))}};
 const oc=$('#oc'),P=e=>{const r=oc.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
 oc.onpointerdown=e=>{const[x,y]=P(e),t=A.tool;oc.setPointerCapture(e.pointerId);
  if(t=='h')A.drag={t:'h',c:A.col,x,y,w:0,h:0};
  if(t=='p')A.drag={t:'p',c:A.col,q:[[x,y]]};
  if(t=='t'){const i=document.createElement('input');i.className='px';i.style.cssText=`position:absolute;left:${x*100}%;top:${y*100}%;width:160px`;$('#sw').appendChild(i);setTimeout(()=>i.focus(),60);let done=0;const ok=()=>{if(done)return;done=1;if(i.value.trim()){aops().push({t:'t',c:A.col,x,y:y+.02,s:i.value});save()}i.remove();paint()};i.onkeydown=k=>{if(k.key=='Enter')ok()};i.onblur=ok}
  if(t=='e'){const o=aops(),W=oc.width,H=oc.height;for(let k=o.length;k--;){const q=o[k],hit=q.t=='h'?x>=Math.min(q.x,q.x+q.w)&&x<=Math.max(q.x,q.x+q.w)&&y>=Math.min(q.y,q.y+q.h)&&y<=Math.max(q.y,q.y+q.h):q.t=='p'?q.q.some(p=>Math.hypot((p[0]-x)*W,(p[1]-y)*H)<10):Math.abs(x-q.x)<.15&&Math.abs(y-q.y)<.03;if(hit){o.splice(k,1);save();paint();break}}}};
 oc.onpointermove=e=>{if(!A.drag)return;const[x,y]=P(e);if(A.drag.t=='h'){A.drag.w=x-A.drag.x;A.drag.h=y-A.drag.y}else A.drag.q.push([x,y]);paint()};
 oc.onpointerup=()=>{if(A.drag){aops().push(A.drag);A.drag=null;save();paint()}}}

/* rooms */
const RM=[['Study nook',100,'#E6F2E0','#C9A27A'],['Cafe corner',200,'#F7D9C4','#B07D5B'],['Sky balcony',300,'#D6ECF8','#9CC98E'],['Reading loft',250,'#EFDDF7','#B79BE0'],['Sunny attic',350,'#FFF1B8','#E6B8A2'],['Garden room',400,'#DDE7D0','#8CC084']];
if(!S.rooms){S.rooms=[{n:'Bedroom',w:'#FBEBC9',f:'#D9A66C',p:S.placed}];S.room=0}
S.placed=S.rooms[S.room].p;
function rooms(){$('#rooms').innerHTML=S.rooms.map((r,i)=>`<button class="px ${i==S.room?'on':''}" data-r="${i}">🏠 ${esc(r.n)}</button>`).join('')+RM.filter(r=>!S.rooms.some(x=>x.n==r[0])).map(r=>`<button class="px" data-b="${r[0]}">+ ${r[0]} · ${r[1]}★</button>`).join('')}
$('#rooms').onclick=e=>{const b=e.target.closest('button');if(!b||busy)return;
 if(b.dataset.r!=null)S.room=+b.dataset.r;
 if(b.dataset.b){const r=RM.find(x=>x[0]==b.dataset.b);if(S.pts<r[1])return say('Need '+(r[1]-S.pts)+' more ★');S.pts-=r[1];S.rooms.push({n:r[0],w:r[2],f:r[3],p:[]});S.room=S.rooms.length-1;hud();say('A new room!')}
 S.placed=S.rooms[S.room].p;save();room();rooms()};
/* stats + chest */
function dk(d=new Date()){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function stats(){const D=S.days||{},arr=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);arr.push([d.toLocaleDateString(undefined,{weekday:'short'}),D[dk(d)]||0])}
 const mx=Math.max(30,...arr.map(a=>a[1]));let st=0;for(let i=0;i<400;i++){const d=new Date();d.setDate(d.getDate()-i);if(D[dk(d)])st++;else if(i>0)break}
 $('#wk').innerHTML=`<div style="display:flex;gap:8px;align-items:flex-end;height:170px">${arr.map(a=>`<div style="flex:1;text-align:center"><small>${a[1]}</small><div style="height:${a[1]/mx*120}px;min-height:2px;background:var(--coral);border:2px solid var(--ink)"></div><small>${a[0]}</small></div>`).join('')}</div>`;
 $('#sm').innerHTML=`<p>🔥 Streak: ${st} day${st==1?'':'s'}</p><p>Today: ${D[dk()]||0} min</p><p>Total: ${S.min} min across ${S.sess||0} sessions</p>`}
function chestUI(){const c=$('#chest'),d=S.chest==dk();c.disabled=d;c.textContent=d?'🎁 Back tomorrow':'🎁 Daily chest';c.style.opacity=d?.6:1}
$('#chest').onclick=()=>{if(S.chest==dk())return;const g=5+Math.floor(Math.random()*16);S.chest=dk();chime();S.pts+=g;save();hud();chestUI();say('Chest: +'+g+'★!')};
/* v2: catalog, interactive room, dressing room, templates */
const CATS=['Flowers','Posters','Table decor','Lights','Rugs','Windows','Furniture','Decor'];
const CT=[['🌻','Sunflower',25,'Flowers'],['🌼','Daisy',20,'Flowers'],['🌹','Rose',30,'Flowers'],['🪷','Water lily',35,'Flowers'],['🌷','Tulip',25,'Flowers'],['🌺','Hibiscus',30,'Flowers'],['💐','Bouquet',40,'Flowers'],['🌸','Blossom',35,'Flowers'],['🪻','Lavender',30,'Flowers'],['🌵','Cactus',20,'Flowers'],['🪴','Fern',20,'Flowers'],['🎋','Bamboo',40,'Flowers'],
['🏔️','Mountains',30,'Posters','w'],['🌅','Sunset',30,'Posters','w'],['🌊','Big wave',30,'Posters','w'],['🌌','Galaxy',35,'Posters','w'],['🎸','Rock band',40,'Posters','w'],['🎤','Pop star',40,'Posters','w'],['🎬','Movie night',40,'Posters','w'],['🦇','Bat signal (DC)',45,'Posters','w'],['⚡','Speedster (DC)',45,'Posters','w'],['🕷️','Web hero (Marvel)',45,'Posters','w'],['🛡️','Shield (Marvel)',45,'Posters','w'],['🐶','Puppy',30,'Posters','w'],['🐱','Kitten',30,'Posters','w'],['🐼','Panda',30,'Posters','w'],['🚀','Space',35,'Posters','w'],['🎮','Retro game',35,'Posters','w'],['🖼️','Framed art',30,'Posters','w'],
['☕','Coffee mug',15,'Table decor'],['🫖','Teapot',25,'Table decor'],['🧶','Yarn',15,'Table decor'],['🧸','Teddy',30,'Table decor'],['📷','Camera',35,'Table decor'],['🍪','Cookies',15,'Table decor'],['💻','Laptop',60,'Table decor'],['📻','Radio',45,'Table decor'],['🐠','Fish bowl',50,'Table decor'],['🎲','Dice',15,'Table decor'],
['🕯️','Candle',25,'Lights'],['💡','Desk lamp',30,'Lights'],['🪔','Oil lamp',35,'Lights'],['🏮','Lantern',40,'Lights'],['🌙','Moon lamp',55,'Lights'],['✨','Fairy lights',50,'Lights'],
['🟥','Ruby rug',40,'Rugs'],['🟦','Sky rug',40,'Rugs'],['🟩','Sage rug',40,'Rugs'],['🟪','Lilac rug',40,'Rugs'],['🟨','Sunny rug',40,'Rugs'],['🟧','Peach rug',40,'Rugs'],
['🪟','Wooden window',40,'Windows','w'],['🌃','Moon window',45,'Windows','w'],['🌄','Sunrise arch',45,'Windows','w'],['🏙️','City window',50,'Windows','w'],['🌳','Garden window',45,'Windows','w'],['❄️','Snow arch',45,'Windows','w'],
['🛋️','Sofa',60,'Furniture'],['🛏️','Bed',90,'Furniture'],['📚','Bookshelf',40,'Furniture'],['🪑','Chair',35,'Furniture'],['🧺','Basket',25,'Furniture'],['🎨','Easel',45,'Furniture'],
['🕰️','Wall clock',35,'Decor','w'],['🪞','Mirror',45,'Decor','w'],['🪁','Kite',25,'Decor','w'],['🪩','Disco ball',60,'Decor','w'],['🎐','Wind chime',30,'Decor','w'],['🏆','Trophy',50,'Decor'],['🎈','Balloons',20,'Decor']];
const IT=Object.fromEntries(CT.map(i=>[i[0],i]));
const SL=[[3,6,'w'],[19,6,'w'],[35,6,'w'],[51,6,'w'],[67,6,'w'],[83,6,'w'],[3,46,'f'],[22,46,'f'],[41,46,'f'],[60,46,'f'],[79,46,'f'],[10,72,'f'],[29,72,'f'],[48,72,'f'],[67,72,'f'],[84,72,'f']];
const WIN={'🪟':['','#B07D5B','☀️'],'🌃':['r','#5A3E2B','🌙'],'🌄':['a','#F2917B','🌄'],'🏙️':['','#6F82A8','🏙️'],'🌳':['r','#8CC084','🌳'],'❄️':['a','#8EC9FF','❄️']};
const RUG={'🟥':'#E57373','🟦':'#7FB5E8','🟩':'#8CC084','🟪':'#B79BE0','🟨':'#F2D06B','🟧':'#F4A261'};
const LINE={Flowers:'Smells lovely!',Posters:'Nice art!',Windows:'What a view!','Table decor':'Ooh, nice!',Rugs:'So soft!',Furniture:'Cozy~',Decor:'Shiny!'};
function fixP(p,old){const o=Array(SL.length).fill(null);if(!old)(p||[]).forEach((e,i)=>{if(IT[e]&&i<o.length)o[i]=e});else(p||[]).filter(e=>IT[e]).forEach(e=>{const z=IT[e][4]=='w'?'w':'f',i=SL.findIndex((s,k)=>s[2]==z&&!o[k]);if(i>=0)o[i]=e});return o}
S.wear=S.wear||{};if(S.hat&&!S.wear.Hats)S.wear.Hats=S.hat;S.hat='';S.outs=S.outs||[null,null,null];
if(S.zv!=2){S.rooms.forEach(r=>r.p=fixP(r.p,true));S.zv=2}S.placed=S.rooms[S.room].p;
function face(e){const it=IT[e];if(!it)return e;if(it[3]=='Posters')return `<span class="pf">${e}</span>`;if(WIN[e]){const w=WIN[e];return `<span class="wn ${w[0]}" style="border-color:${w[1]}">${w[2]}</span>`}if(RUG[e])return `<span class="rg" style="background:${RUG[e]}"></span>`;return e}
function room(){const r=S.rooms[S.room],R=$('#room');R.style.background=bg(r);R.classList.toggle('night',!!S.night);R.classList.toggle('tidy',!!S.tidy);$('#nb').textContent=S.night?'Day':'Night';$('#tb').classList.toggle('on',!!S.tidy);
 R.innerHTML=SL.map((p,i)=>{const e=S.placed[i],it=e&&IT[e];return `<div class="slot${it&&it[3]=='Lights'?' lt':''}" data-i="${i}" style="left:${p[0]}%;top:${p[1]}%">${e?face(e):''}</div>`}).join('')}
$('#nb').onclick=()=>{S.night=!S.night;save();room()};
$('#tb').onclick=()=>{S.tidy=!S.tidy;say(S.tidy?'Tap an item to remove it':'Tidy off');save();room()};
$('#room').onclick=e=>{const s=e.target.closest('.slot');if(!s||busy)return;const i=+s.dataset.i,em=S.placed[i];if(!em)return;const it=IT[em];
 if(S.tidy){const g=Math.floor(it[2]/2);S.placed[i]=null;S.pts+=g;save();hud();room();say('Tidied! +'+g+'\u2605');return}
 busy=true;const r=s.getBoundingClientRect();go(r.left,r.top+20);
 setTimeout(()=>{s.classList.add('jig');if(it[3]=='Lights'){S.night=!S.night;save();room();say(S.night?'Lights on!':'Good morning!')}else if(em=='📻'){chime();say('la la la~')}else say(LINE[it[3]]||'Cozy!')},1900);setTimeout(()=>busy=false,3200)};
let fc='Flowers';
function shop(){$('#shop').innerHTML=`<div class="row" style="grid-column:1/-1">${CATS.map(c=>`<button class="px ${c==fc?'on':''}" data-c="${c}">${c}</button>`).join('')}</div>`+CT.filter(i=>i[3]==fc).map(it=>`<button class="px" data-e="${it[0]}"><span class="ic">${face(it[0])}</span><small>${it[1]} \u00b7 ${it[2]}\u2605</small></button>`).join('')}
$('#shop').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.c){fc=b.dataset.c;return shop()}
 const em=b.dataset.e,it=IT[em];if(!it||busy)return;const z=it[4]=='w'?'w':'f',i=SL.findIndex((p,k)=>p[2]==z&&!S.placed[k]);
 if(i<0)return say(z=='w'?'The walls are full!':'The floor is full!');if(S.pts<it[2])return say('Need '+(it[2]-S.pts)+' more \u2605');
 S.pts-=it[2];busy=true;hud();save();const r=$('#room').children[i].getBoundingClientRect();go(r.left,r.top+20);say('On it!');
 setTimeout(()=>{S.placed[i]=em;beep(660,.2);room();say('Mew! Done \u2728');save()},2000);setTimeout(()=>busy=false,3200)};
const WS=['Hats','Glasses','Scarves','Shoes','Held items','Back items','Collars','Faces'],WL={Hats:'Hats',Glasses:'Glasses',Scarves:'Scarves & tops',Shoes:'Shoes','Held items':'Held items','Back items':'Back items',Collars:'Collars & bells',Faces:'Faces'};
const POS=['left:22%;top:-36%;font-size:.55em','left:19%;top:28%;font-size:.5em','left:22%;top:64%;font-size:.5em','left:14%;top:94%;font-size:.42em','left:80%;top:56%;font-size:.5em','left:-24%;top:34%;font-size:.55em','left:34%;top:72%;font-size:.34em','left:35%;top:44%;font-size:.3em'];
const WD=[['🎀','Bow',30,'Hats'],['🧢','Cap',50,'Hats'],['🎩','Top hat',80,'Hats'],['👑','Crown',150,'Hats'],['🎓','Grad cap',90,'Hats'],['🎅','Santa hat',60,'Hats'],['👒','Sun hat',55,'Hats'],['🕶️','Shades',40,'Glasses'],['👓','Round specs',35,'Glasses'],['🥽','Goggles',60,'Glasses'],['🧣','Scarf',40,'Scarves'],['👔','Tie',35,'Scarves'],['🦺','Vest',45,'Scarves'],['🧥','Coat',70,'Scarves'],['👟','Sneakers',40,'Shoes'],['🥾','Boots',55,'Shoes'],['🩴','Sandals',30,'Shoes'],['☂️','Umbrella',35,'Held items'],['🍦','Ice cream',25,'Held items'],['🪄','Magic wand',70,'Held items'],['🧋','Bubble tea',30,'Held items'],['🎒','Backpack',50,'Back items'],['🪽','Wings',120,'Back items'],['🦋','Butterfly wings',80,'Back items'],['🔔','Bell',25,'Collars'],['📿','Beads',35,'Collars'],['🏅','Medal',50,'Collars'],['🥸','Mustache',45,'Faces'],['💋','Kiss mark',30,'Faces'],['🩹','Band-aid',20,'Faces'],['✨','Sparkles',40,'Faces']];
function catSvg(sk,back){let r='';(FX[sk]||ROWS).forEach((s,y)=>[...s].forEach((c,x)=>{if(back&&(c=='e'||c=='n'))c='b';const f={o:'#5A3E2B',b:SKINS[sk][2],p:'#F7A8B8',e:'#2b1d15',n:'#F28B82',d:'#8B5E3C',k:'#3b2a20',w:'#fff'}[c];if(f)r+=`<rect x="${x}" y="${y}" width="1" height="1" fill="${f}"/>`}));return `<svg viewBox="0 0 11 10" shape-rendering="crispEdges">${r}</svg>`}
function catHTML(W,sk,w,view,back){return `<div class="cw" style="width:${W}px;font-size:${W}px;transform:${view||'none'}"><div>${catSvg(sk,back)}</div>${WS.map((s,i)=>w[s]&&!(back&&(s=='Glasses'||s=='Faces'))?`<span class="o" style="${POS[i]}">${w[s]}</span>`:'').join('')}</div>`}
function drawCat(){$('#sp').innerHTML=catHTML(60,S.skin,S.wear||{});$('#hat').textContent=''}
let dm='w',dc='Hats',dv='Front',PV=null,PS=null;
const VW={Front:'',Right:'perspective(500px) rotateY(32deg)',Back:'',Left:'perspective(500px) rotateY(-32deg)'};
const dsay=t=>$('#wh').textContent=t;
function dall(){const w={...S.wear};if(PV)w[PV[3]]=PV[0];const sk=PS||S.skin;
 $('#stage2').innerHTML=catHTML(170,sk,w,VW[dv],dv=='Back');$('#lab').textContent=SKINS[sk][0]+' \u00b7 '+cname();$('#dpts').textContent='\u2605 '+S.pts;
 $('#angles').innerHTML=Object.keys(VW).map(v=>`<button class="px ${v==dv?'on':''}" data-v="${v}">${v}</button>`).join('');
 $$('[data-dm]').forEach(b=>b.classList.toggle('on',b.dataset.dm==dm));
 $('#outs').innerHTML=[0,1,2].map(i=>`<button class="px" data-o="s${i}">Save ${i+1}</button>`+(S.outs[i]?`<button class="px on" data-o="w${i}">Wear ${i+1}</button>`:'')).join('');
 if(dm=='w'){$('#wc').innerHTML=WS.map(s=>`<button class="px ${s==dc?'on':''}" data-c="${s}">${WL[s]}</button>`).join('');
  $('#wg').innerHTML=WD.filter(i=>i[3]==dc).map(it=>{const own=S.hats.includes(it[0]);return `<button class="px ${S.wear[dc]==it[0]?'on':''}${PV&&PV[0]==it[0]?' pv':''}" data-w="${it[0]}"><span class="ic">${it[0]}</span><small>${it[1]}<br>${own?'Owned':it[2]+'\u2605'}</small></button>`}).join('')}
 else{$('#wc').innerHTML='';$('#wg').innerHTML=Object.keys(SKINS).map(k=>{const own=S.skins.includes(k);return `<button class="px ${S.skin==k?'on':''}${PS==k?' pv':''}" data-k="${k}"><span style="width:44px;display:block">${catSvg(k)}</span><small>${SKINS[k][0]}<br>${own?(S.skin==k?'Wearing':'Owned'):SKINS[k][1]+'\u2605'}</small></button>`}).join('')}}
$('#dr').onclick=()=>{$('#dress').classList.add('show');dall()};
$('#dress').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.x=='c'){$('#dress').classList.remove('show');PV=PS=null}
 if(d.x=='z')S.wear={};
 if(d.x=='r'){S.wear={};WS.forEach(s=>{const o=WD.filter(i=>i[3]==s&&S.hats.includes(i[0]));if(o.length&&Math.random()<.6)S.wear[s]=o[Math.floor(Math.random()*o.length)][0]})}
 if(d.dm){dm=d.dm;PV=PS=null}
 if(d.v)dv=d.v;
 if(d.c){dc=d.c;PV=null}
 if(d.k){const k=d.k;if(S.skins.includes(k)){S.skin=k;PS=null}else if(PS==k){if(S.pts<SKINS[k][1])dsay('Need '+(SKINS[k][1]-S.pts)+' more points');else{S.pts-=SKINS[k][1];S.skins.push(k);S.skin=k;PS=null;dsay('New look!')}}else{PS=k;dsay('Tap again to buy for '+SKINS[k][1]+' points')}}
 if(d.w){const it=WD.find(x=>x[0]==d.w),s=it[3];if(S.hats.includes(it[0])){if(S.wear[s]==it[0])delete S.wear[s];else S.wear[s]=it[0];PV=null}else if(PV&&PV[0]==it[0]){if(S.pts<it[2])dsay('Need '+(it[2]-S.pts)+' more points');else{S.pts-=it[2];S.hats.push(it[0]);S.wear[s]=it[0];PV=null;dsay('Looking good!')}}else{PV=it;dsay('Tap again to buy for '+it[2]+' points')}}
 if(d.o){const i=+d.o[1];if(d.o[0]=='s'){S.outs[i]={...S.wear};dsay('Outfit '+(i+1)+' saved')}else{S.wear={};Object.entries(S.outs[i]||{}).forEach(([s,v])=>{if(S.hats.includes(v))S.wear[s]=v})}}
 save();hud();dall();drawCat()};
const F=["'Pixelify Sans'",'Georgia,serif',"'Comic Sans MS',cursive",'ui-monospace,monospace'];
const TP=[['✏️','Blank page','A clean page for anything',0,0,'plain',''],
['🎓','Lecture notes','Course, key ideas, details, questions',3,1,'lined','<b>Course:</b> <br><b>Date:</b> <br><br><b>Key ideas</b><br>• <br><br><b>Details</b><br>• <br><br><b>Questions for later</b><br>• <br><br><b>Summary</b><br>'],
['📐','Cornell notes','Cues, notes and a summary',3,1,'grid','<b>Topic:</b> <br><br><b>Cues / questions</b><br>• <br><br><b>Notes</b><br>• <br><br><b>Summary in 2 lines</b><br>'],
['📚','Study session','What I learned and what is fuzzy',4,0,'dotted','<b>Topic:</b> <br><br><b>What I learned</b><br>• <br><br><b>Still confused about</b><br>• <br><br><b>Next step</b><br>'],
['🌙','Daily journal','Mood, gratitude, plan for tomorrow',1,2,'lined','<b>Mood today:</b> <br><br><b>What happened</b><br><br><br><b>Grateful for</b><br>• <br><br><b>Plan for tomorrow</b><br>• '],
['💭','Personal thoughts','A free space for feelings',2,2,'plain','<b>What is on my mind</b><br><br><br><b>How I feel</b><br><br><br><b>One small win</b><br>'],
['🌱','Personal learning','Skill, goals, resources, practice',4,1,'dotted','<b>Skill:</b> <br><b>Why I want it:</b> <br><br><b>Resources</b><br>• <br><br><b>Practice log</b><br>• <br><br><b>Reflection</b><br>'],
['🔬','Lab report','Hypothesis to conclusion',3,3,'grid','<b>Aim:</b> <br><b>Hypothesis:</b> <br><br><b>Method</b><br>1. <br><br><b>Observations</b><br>• <br><br><b>Conclusion</b><br>'],
['✅','To-do list','A simple checklist for the day',0,0,'lined','<b>Today</b><br>☐ <br>☐ <br>☐ <br><br><b>Later</b><br>☐ <br>☐ '],
['📅','Weekly planner','Plan Monday to Sunday',1,0,'grid','<b>Mon</b><br>• <br><b>Tue</b><br>• <br><b>Wed</b><br>• <br><b>Thu</b><br>• <br><b>Fri</b><br>• <br><b>Sat</b><br>• <br><b>Sun</b><br>• '],
['🗂️','Project planner','Goal, milestones, deadline',3,3,'plain','<b>Goal:</b> <br><b>Deadline:</b> <br><br><b>Milestones</b><br>☐ <br>☐ <br>☐ <br><br><b>Notes</b><br>'],
['📝','Exam revision','Topics, formulas, weak spots',2,1,'lined','<b>Subject:</b> <br><b>Exam date:</b> <br><br><b>Topics</b><br>☐ <br>☐ <br><br><b>Formulas</b><br>• <br><br><b>Weak spots</b><br>• '],
['🔖','Link or book saver','Save a site, article or book',4,0,'plain','<b>Title:</b> <br><b>Link:</b> <br><br><b>Key takeaways</b><br>• <br><br><b>Why it matters</b><br>'],
['💡','Fact of the day','Collect one fact a day',1,2,'dotted','<b>Today I learned</b><br><br><br><b>Source</b><br><br><b>Related ideas</b><br>• ']];
function pgStyle(n){const B=$('#body');B.style.backgroundColor=n.p;B.style.fontFamily=n.f;B.className='px ps-'+(n.s||'plain');$$('#ps button').forEach(b=>b.classList.toggle('on',b.dataset.s==(n.s||'plain')))}
$('#ps').innerHTML=['plain','lined','grid','dotted'].map(s=>`<button class="px" data-s="${s}">${s[0].toUpperCase()+s.slice(1)}</button>`).join('');
$('#ps').onclick=e=>{const b=e.target.closest('button');if(!b||!cur())return;cur().s=b.dataset.s;pgStyle(cur());save()};
$('#tg').innerHTML=TP.map((t,i)=>`<button class="px" data-t="${i}"><span>${t[0]}</span><b style="font-size:16px">${t[1]}</b><small>${t[2]}</small></button>`).join('');
$('#newn').onclick=()=>$('#tpl').classList.add('show');
$('#tpl').onclick=e=>{if(e.target.closest('[data-x="c"]')||e.target.id=='tpl')$('#tpl').classList.remove('show');const b=e.target.closest('[data-t]');if(!b)return;const t=TP[+b.dataset.t],n=mk(t[1]=='Daily journal'?'Journal \u00b7 '+new Date().toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'}):t[1]=='Blank page'?'':t[1]);n.h=t[6];n.p=PAPER[t[3]];n.f=F[t[4]];n.s=t[5];save();openN();$('#tpl').classList.remove('show')};

/* moods + paint */
const WALLS=['#FBEBC9','#F7D9C4','#E6F2E0','#D6ECF8','#EFDDF7','#FFF1B8','#F9CFD6','#DDE7D0'],FLRS=['#D9A66C','#B07D5B','#9CC98E','#C9A27A','#E8D3B5','#A9B8D9','#E6B8A2'],FL=['wood','tile','carpet'];
function bg(r){const f=r.f,t=r.t||'wood',l=t=='wood'?`repeating-linear-gradient(90deg,transparent 0 38px,#5A3E2B33 38px 40px),${f}`:t=='tile'?`repeating-conic-gradient(${f} 0 25%,#ffffff55 0 50%) 0 0/40px 40px`:`radial-gradient(#ffffff66 1.5px,transparent 1.5px) 0 0/10px 10px,${f}`;return `linear-gradient(${r.w} 62%,transparent 62%),${l}`}
const nx=(a,c)=>a[(a.indexOf(c)+1)%a.length]||a[0];
$('#pb').onclick=()=>{const r=S.rooms[S.room];r.w=nx(WALLS,r.w);save();room()};
$('#fb').onclick=()=>{const r=S.rooms[S.room];r.f=nx(FLRS,r.f);save();room()};
$('#ft').onclick=()=>{const r=S.rooms[S.room];r.t=nx(FL,r.t||'wood');save();room()};
function streak(){const D=S.days||{};let st=0;for(let i=0;i<400;i++){const d=new Date();d.setDate(d.getDate()-i);if(D[dk(d)])st++;else if(i>0)break}return st}
let lastAct=Date.now(),nap=false;
['pointerdown','keydown'].forEach(ev=>addEventListener(ev,()=>{lastAct=Date.now();if(nap){nap=false;cat.classList.remove('nap');say('Mew! I am awake')}}));
function hop(){cat.classList.add('hop');setTimeout(()=>cat.classList.remove('hop'),1300)}
function mood(){const h=new Date().getHours();return nap?'nap':(h>=22||h<6)?'sleepy':streak()>=3?'happy':'calm'}
function roam(){if(busy||S.calm||nap)return;if(mood()=='sleepy'&&Math.random()<.6)return;go(10+Math.random()*(innerWidth-90),innerHeight-90)}
setInterval(()=>{if(!nap&&!busy&&!T&&Date.now()-lastAct>120000){nap=true;cat.classList.add('nap');say('Zzz...')}else if(!nap&&mood()=='sleepy'&&Math.random()<.2)say('Yawn...')},15000);
if(S.night===undefined){const h=new Date().getHours();S.night=h>=19||h<6}
setTimeout(()=>{const h=new Date().getHours(),st=streak();say(st>=3?'🔥 '+st+'-day streak! Keep going!':(h<6||h>=22)?'Yawn... late night?':h<12?'Good morning!':h<18?'Hi hi!':'Good evening!');if(st>=3)hop()},900);

/* profile */
const AV=['🙂','😎','🤓','🦊','🐻','🐸','🌟','📚'],PERS=['Playful','Sleepy','Curious','Brave','Cuddly','Foodie'],TITLES=['Sleepy Seedling','Curious Kitten','Focus Cadet','Study Sprinter','Deep Worker','Scholar','Sage','Legend'];
const so=(o,k,n)=>{const r={};k.forEach(x=>r[x]=String((o&&o[x])||'').slice(0,n));return r},okd=d=>/^\d{4}-\d{2}-\d{2}$/.test(d);
function cleanProf(p){const r=so(p,['name','email','field','avatar','joined'],60);if(!AV.includes(r.avatar))r.avatar=AV[0];if(!okd(r.joined))r.joined=dk();return r}
function cleanMochi(m){const r=so(m,['name','bday','food','pers','bio'],120);r.name=r.name.slice(0,20)||'Mochi';r.food=r.food.slice(0,40);if(!okd(r.bday))r.bday='';if(!PERS.includes(r.pers))r.pers='';return r}
S.prof=cleanProf(S.prof);S.mochi=cleanMochi(S.mochi);
const cname=()=>S.mochi.name||'Mochi';
const mt=()=>cname()+' is feeling '+({nap:'sleepy and napping',sleepy:'sleepy',happy:'cheerful',calm:'relaxed'}[mood()])+'.';
const ACH=[['🌱','First session',()=>(S.sess||0)>0],['🔥','3-day streak',()=>streak()>=3],['🏅','7-day streak',()=>streak()>=7],['⏱️','10 hours focused',()=>S.min>=600],['🏠','Second room',()=>S.rooms.length>1],['🪑','10 items placed',()=>S.rooms.reduce((a,r)=>a+r.p.filter(Boolean).length,0)>=10],['👗','5 clothes owned',()=>S.hats.length>=5],['🐾','3 skins',()=>S.skins.length>=3],['📝','10 notes',()=>S.notes.length>=10],['🖍️','First PDF marking',()=>Object.values(S.ann||{}).some(p=>Object.values(p).some(a=>a.length))],['💾','Saved a backup',()=>!!S.bk]];
async function renderProfile(){const p=S.prof,m=S.mochi;
 $('#avs').innerHTML=AV.map(a=>`<button class="px ${a==p.avatar?'on':''}" data-av="${a}" style="font-size:24px">${a}</button>`).join('');
 $('#pn1').value=p.name;$('#pe').value=p.email;$('#pf').value=p.field;
 const days=Math.max(0,Math.round((Date.now()-new Date(p.joined+'T00:00:00'))/864e5));$('#pj').textContent='Studying here since '+p.joined+' ('+days+' days)';
 $('#pc2').innerHTML=catHTML(70,S.skin,S.wear||{});$('#cn').value=m.name;$('#cb').value=m.bday;$('#cf').value=m.food;$('#cbio').value=m.bio;
 $('#pers').innerHTML=PERS.map(x=>`<button class="px ${x==m.pers?'on':''}" data-pe="${x}">${x}</button>`).join('');$('#pmood').textContent=mt();
 const L=1+Math.floor(Math.sqrt(S.min/15)),lo=15*(L-1)**2,hi=15*L*L;
 $('#lv').innerHTML=`<b>Level ${L} \u00b7 ${TITLES[Math.min(L-1,TITLES.length-1)]}</b><div class="bar"><i style="width:${Math.min(100,(S.min-lo)/(hi-lo)*100)}%"></i></div><small>${hi-S.min} more focused minutes to level ${L+1}</small>`;
 const fs=(await tx('readonly',s=>s.getAll())).length,placed=S.rooms.reduce((a,r)=>a+r.p.filter(Boolean).length,0);
 const st=[['\u2605',S.pts,'Points'],['⏱️',S.min,'Focus minutes'],['🎯',S.sess||0,'Sessions'],['🔥',streak(),'Day streak'],['📝',S.notes.length,'Notes'],['📄',fs,'Files'],['🏠',S.rooms.length,'Rooms'],['🪑',placed,'Items placed'],['👗',S.hats.length,'Clothes owned'],['🐾',S.skins.length,'Skins'],['🧶',S.knit||0,'Things knitted']];
 $('#pst').innerHTML=st.map(s=>`<div class="px" style="padding:8px;text-align:center"><div style="font-size:24px">${s[0]}</div><b>${s[1]}</b><br><small>${s[2]}</small></div>`).join('');
 const un=ACH.map(a=>a[2]());$('#ac').textContent=un.filter(Boolean).length+' of '+ACH.length+' unlocked';
 $('#ag').innerHTML=ACH.map((a,i)=>`<div class="px" style="padding:8px;text-align:center;opacity:${un[i]?1:.4}"><div style="font-size:26px">${un[i]?a[0]:'🔒'}</div><small>${a[1]}</small></div>`).join('')}
$('#me').oninput=e=>{const M={pn1:['prof','name'],pe:['prof','email'],pf:['prof','field'],cn:['mochi','name'],cb:['mochi','bday'],cf:['mochi','food'],cbio:['mochi','bio']}[e.target.id];if(!M)return;S[M[0]][M[1]]=e.target.value;save();$('#pmood').textContent=mt()};
$('#me').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.av)S.prof.avatar=b.dataset.av;if(b.dataset.pe)S.mochi.pers=S.mochi.pers==b.dataset.pe?'':b.dataset.pe;save();renderProfile()};
document.querySelector('[data-t="me"]').addEventListener('click',renderProfile);
setTimeout(renderProfile,0);
setTimeout(()=>{const b=S.mochi.bday;if(b&&b.slice(5)==dk().slice(5)){say('🎂 It is '+cname()+'\u2019s birthday!');hop()}},3500);

/* v3: pixel skins and sprites, drawer, dial, music, no-scroll home */
const lk=document.createElement('link');lk.rel='stylesheet';lk.href='https://fonts.googleapis.com/css2?family=VT323&display=swap';document.head.appendChild(lk);
const BR=['............','............','..oooooooo..','.ommmmmmmmo.','.ommmmmmmmo.','.omemmmmemo.','.opmmnnmmpo.','.ommmmmmmmo.','..oooooooo..','..ommmmmmo..','.ommllllmmo.','.ommllllmmo.','..oo....oo..'];
const OV={cat:{0:'.oo......oo.',1:'.opmo..ompo.'},pig:{0:'.oo......oo.',1:'.opo....opo.',6:'.opmnnnnmpo.'},dog:{1:'.dd......dd.',2:'ddoooooooodd',3:'ddmmmmmmmmdd',4:'ddmmmmmmmmdd'},mouse:{0:'.ooo....ooo.',1:'oppo....oppo',2:'oppooooooppo'},bunny:{0:'..oo....oo..',1:'..opo..opo..'},hamster:{1:'..oo....oo..',2:'.oooooooooo.'},penguin:{9:'..ollllllo..',10:'.ollllllllo.',11:'.ollllllllo.',12:'..nn....nn..'},frog:{0:'..oo....oo..',1:'.oeeo..oeeo.',2:'.ommoooommo.',5:'.ommmmmmmmo.',6:'.opmmmmmmpo.',7:'.omoooooomo.'},duck:{1:'.....oo.....',6:'.opmnnnnmpo.',12:'..nn....nn..'},cow:{0:'.oo......oo.',1:'.omo....omo.',3:'.oddmmmmmmo.',6:'.opmnnnnmpo.'},panda:{0:'.dd......dd.',1:'.dd......dd.',5:'.oddemmeddo.',10:'.oddllllddo.',12:'..dd....dd..'},fox:{0:'.oo......oo.',1:'.odo....odo.',6:'.opllnnllpo.',7:'.ollllllllo.'}};
const PL={cat:{m:'#FFD9A8',l:'#FFF3E0',n:'#F28B82'},pig:{m:'#FFB3C7',l:'#FFD6E0',n:'#F58AA8'},dog:{m:'#E0B07C',l:'#F5E1C3',n:'#3b2a20',d:'#8B5E3C'},mouse:{m:'#CFCADF',l:'#F1EEF8',n:'#F28B82'},bunny:{m:'#FFF3F3',l:'#FFFFFF',n:'#F28B82'},hamster:{m:'#EDC48E',l:'#FFF1DC',n:'#F28B82'},penguin:{m:'#3F4B6E',l:'#FFFFFF',n:'#F4A261'},frog:{m:'#8FD18A',l:'#D6F2C9',n:'#F28B82'},duck:{m:'#FFE066',l:'#FFF3B0',n:'#F4A261'},cow:{m:'#FFFFFF',l:'#F3F3F3',n:'#F7A8B8',d:'#3b2a20'},panda:{m:'#FFFFFF',l:'#FFFFFF',d:'#3b2a20',e:'#FFFFFF'},fox:{m:'#F4A261',l:'#FFFFFF',n:'#3b2a20',d:'#5A3E2B'}};
Object.assign(SKINS,{cat:['Mochi Cat',0],pig:['Pig',80],dog:['Puppy',80],mouse:['Mouse',90],bunny:['Bunny',90],hamster:['Hamster',90],penguin:['Penguin',100],frog:['Frog',100],duck:['Duck',100],cow:['Cow',120],panda:['Panda',120],fox:['Fox',120]});
function catSvg(sk,back){const o=OV[sk]||{},P={o:'#5A3E2B',e:'#2b1d15',p:'#F7A8B8',...PL[sk]};let r='';BR.forEach((s,y)=>[...(o[y]||s)].forEach((c,x)=>{if(back&&(c=='e'||c=='n'))c='m';const f=P[c];if(f)r+=`<rect x='${x}' y='${y}' width='1' height='1' fill='${f}'/>`}));return `<svg viewBox='0 0 12 13' shape-rendering='crispEdges'>${r}</svg>`}
const PC={k:'#5A3E2B',w:'#FFFFFF',y:'#FFD54A',o:'#F4A261',r:'#E5565B',R:'#B83B45',p:'#F7A8B8',g:'#6FBF73',G:'#3F8F55',b:'#7FB5E8',B:'#4F7FC0',v:'#B79BE0',V:'#8F6FD0',n:'#A9744F',N:'#7A4E2D',t:'#E8C79A',s:'#C9C9D1',S:'#8E8E9A',l:'#FFE9A8'};
const PXS={};const def=(k,rows)=>PXS[k]=rows.split('|');
function pxi(e,z){const g=PXS[e];if(!g)return `<span>${e}</span>`;let r='';g.forEach((s,y)=>[...s].forEach((c,x)=>{if(PC[c])r+=`<rect x='${x}' y='${y}' width='1' height='1' fill='${PC[c]}'/>`}));return `<svg viewBox='0 0 ${g[0].length} ${g.length}' width='${z||'1em'}' height='${z||'1em'}' shape-rendering='crispEdges' style='display:inline-block'>${r}</svg>`}
def('🌻','..y.y.y..|.yyyyyyy.|yyynnnyyy|yynnNnnyy|yyynnnyyy|.yyyyyyy.|..y.G.y..|...GGG...|..g.G.g..');
def('🌼','..w.w.w..|.wwwwwww.|wwwyyywww|wwwyyywww|.wwwwwww.|..w.w.w..|....G....|..g.G....|...gG....');
def('🌹','...rrr...|..rRrRr..|..rrRrr..|..rRrrR..|...rrr...|....G....|..g.G....|..gGG....|....G....');
def('🌷','...p.p...|..ppppp..|..ppRpp..|..ppppp..|...ppp...|....G....|..g.G.g..|...gGg...|....G....');
def('🪷','....p....|...ppp...|.pppwppp.|ppwwwwwpp|bgggggggb|.bbbbbbb.');
def('🪻','....v....|...vvv...|...vVv...|..vvvvv..|...vvv...|....v....|....G....|...gG....|....G....');
def('🌵','....g....|...ggg...|.g.ggg...|.ggggg.g.|.g.ggg.g.|...ggg.g.|...ggg.g.|...gggg..|..nnnnn..');
def('🪴','..g...g..|.gGg.gGg.|..gGgGg..|...gGg...|..nnnnnn.|..nNNNNn.|...nNNn..');
def('tbl','kkkkkkkkkk|kttttttttk|kNNNNNNNNk|.k......k.|.k......k.|.k......k.|.k......k.|.k......k.');
def('tb2','..kkkkkk..|.kttttttk.|kttttttttk|.kNNNNNNk.|...kNNk...|...kNNk...|...kNNk...|..kkkkkk..');
def('🛋️','..kkkkkk..|.kBBBBBBk.|kkBBBBBBkk|kBkBBBBkBk|kBBBBBBBBk|kBBBBBBBBk|.kkkkkkkk.|..k....k..');
def('🛏️','kk........|kkkkkkkkkk|kwwkvvvvvk|kwwkvvvvvk|kkkkkkkkkk|nkkkkkkkkn|n........n|n........n');
def('📚','kkkkkkkkkk|krbygrbvyk|krbygrbvyk|kkkkkkkkkk|kvrgbyrbgk|kvrgbyrbgk|kkkkkkkkkk|k........k');
def('🪑','kk......|kn......|kn......|knnnnnnn|knnnnnnn|kk.....k|k......k|k......k');
def('💡','..kkkkk..|.kyyyyyk.|.kyyyyyk.|..kyyyk..|...kkk...|....k....|....k....|..kkkkk..');
def('🕯️','...o...|..oyo..|...y...|..kwk..|..kwk..|..kwk..|.kkkkk.');
def('🏮','...kk...|..kkkk..|.krrrrk.|krrllrrk|krrllrrk|.krrrrk.|..kkkk..|...kk...');
def('☕','..w.w...|...w.w..|.kkkkkk.|.kttttkk|.kttttkk|.kttttk.|.kkkkkk.');
def('💻','kkkkkkkk|kbbbbbbk|kbbbbbbk|kbbbbbbk|kkkkkkkk|ssssssss|sSSSSSSs');
def('🕰️','..kkkk..|.kwwwwk.|kwwkwwwk|kwwkwwwk|kwwkkkwk|kwwwwwwk|.kwwwwk.|..kkkk..');
def('🪞','.kkkkkk.|kbwwbbbk|kbwbbbbk|kbbbbbbk|kbbbbwbk|kbbbbbbk|.kkkkkk.');
def('yarn','..rrrr..|.rrRrrr.|rrRrrRrr|rRrrrrRr|rrrRrrrr|.rrrrRr.|..rrrr..|.....Rr.');PXS['🧶']=PXS.yarn;
def('🎀','rr...rr|rrr.rrr|rrrkrrr|rrr.rrr|rr...rr');
def('🧢','..bbbbb..|.bbbbbbb.|bbbbbbbbb|kkkkkkkkk');
def('🎩','..kkkkk..|..kkkkk..|..krkrk..|..kkkkk..|kkkkkkkkk');
def('👑','y...y...y|yy.yyy.yy|yyyyyyyyy|yryyyyyry|yyyyyyyyy');
def('🎓','....k....|..kkkkk..|kkkkkkkkk|..kkkkk..|..kkkkk.y|.......y.');
def('🎅','......ww|.....rrw|...rrrr.|..rrrrr.|.rrrrrrr|wwwwwwww');
def('👒','..yyyy..|.yyyyyy.|.yyrryy.|yyyyyyyy');
def('🕶️','kkkkkkkkk|kkkk.kkkk|.kk...kk.');
def('👓','.kkk.kkk.|k...k...k|.kkk.kkk.');
def('🥽','kkkkkkkkk|kbbbkbbbk|kbbbkbbbk|kkkkkkkkk');
def('🧣','rrrrrrrrr|rwrwrwrwr|rrrrrrrrr|.....rrr.|.....rwr.');
def('👟','.....wwww|....wwwww|wwwwwwwww|rrrrrrrrr|kkkkkkkkk');
def('🥾','..nnn....|..nnn....|..nnn....|nnnnnnn..|nnnnnnnn.|kkkkkkkk.');
def('🎒','.kkkkk.|kBBBBBk|kBkkkBk|kBBBBBk|kBBBBBk|.kkkkk.');
def('🔔','..yy..|.yyyy.|yyyyyy|yyyyyy|yyyyyy|kkkkkk|..yy..');
CT.push(['tbl','Table',50,'Furniture'],['tb2','Round table',55,'Furniture']);IT.tbl=CT[CT.length-2];IT.tb2=CT[CT.length-1];
const _fc=face;face=e=>PXS[e]?pxi(e,'36px'):_fc(e);
function catHTML(W,sk,w,view,back){return `<div class='cw' style='width:${W}px;font-size:${W}px;transform:${view||'none'}'><div>${catSvg(sk,back)}</div>${WS.map((s,i)=>w[s]&&!(back&&(s=='Glasses'||s=='Faces'))?`<span class='o' style='${POS[i]}'>${pxi(w[s])}</span>`:'').join('')}</div>`}
const _da=dall;dall=function(){_da();$$('#wg .ic').forEach(s=>{const e=s.textContent;if(PXS[e])s.innerHTML=pxi(e,'34px')})};
/* drawer */
const hd=document.querySelector('header'),nv=document.querySelector('nav');nv.id='nv';
const hb=document.createElement('button');hb.className='px';hb.id='hb';hb.setAttribute('aria-label','Menu');hb.innerHTML='<i></i><i></i><i></i>';hd.prepend(hb);
const scr=document.createElement('div');scr.id='scrim';document.body.appendChild(scr);
const np=document.createElement('div');np.id='navp';np.innerHTML="<span id='nav-av'></span><b id='nav-nm'></b>";nv.prepend(np);
const mu=document.createElement('button');mu.className='px';mu.id='mus';
const ns=document.createElement('div');ns.className='row';ns.append($('#snd'),$('#mot'),mu,$('#mins'));nv.append(ns);
function navp(){$('#nav-av').textContent=S.prof.avatar;$('#nav-nm').textContent=S.prof.name||'Study friend'}
const closeNav=()=>{nv.classList.remove('open');scr.classList.remove('show')};
hb.onclick=()=>{navp();nv.classList.add('open');scr.classList.add('show')};scr.onclick=closeNav;
nv.addEventListener('click',e=>{if(e.target.closest('button[data-t]'))closeNav()});np.onclick=()=>document.querySelector('[data-t="me"]').click();
/* no-scroll home: shop as a bottom sheet, tools in one row */
const c1=$('#room').closest('.card'),c2=$('#time').closest('.card'),c3=$('#shop').closest('.card'),tr=$('#nb').parentNode;
const tsm=tr.querySelector('small');if(tsm)tsm.remove();
$('#dr').textContent='Dress';tr.prepend($('#dr'));
const sb=document.createElement('button');sb.className='px go';sb.id='sb';sb.textContent='Shop';tr.prepend(sb);
const sm=document.createElement('div');sm.id='shopm';sm.className='px';sm.innerHTML="<div class='row' style='justify-content:space-between'><b>Shop</b><button class='px' data-x='c'>Close</button></div>";sm.appendChild($('#shop'));document.body.appendChild(sm);c3.remove();
sb.onclick=()=>sm.classList.toggle('show');sm.onclick=e=>{if(e.target.closest('[data-x="c"]'))sm.classList.remove('show')};
const fg=document.createElement('div');fg.id='fgrid';c1.before(fg);fg.append(c1,c2);
$$('#lens [data-m]').forEach(b=>b.remove());$('#fill').parentNode.style.display='none';
/* analog dial: drag around the ring, 1 to 120 minutes */
const DC=2*Math.PI*80,dEl=document.createElement('div');dEl.id='dial';dEl.tabIndex=0;dEl.setAttribute('role','slider');dEl.setAttribute('aria-label','Focus minutes');dEl.setAttribute('aria-valuemin','1');dEl.setAttribute('aria-valuemax','120');
let tk='';for(let i=0;i<12;i++){const a=i*Math.PI/6;tk+=`<line x1='${100+92*Math.sin(a)}' y1='${100-92*Math.cos(a)}' x2='${100+100*Math.sin(a)}' y2='${100-100*Math.cos(a)}' stroke='#5A3E2B' stroke-width='3'/>`}
dEl.innerHTML=`<svg viewBox='0 0 200 200'>${tk}<circle cx='100' cy='100' r='80' fill='none' stroke='#E8D3B5' stroke-width='16'/><circle id='dpr' cx='100' cy='100' r='80' fill='none' stroke='#F2917B' stroke-width='16' transform='rotate(-90 100 100)'/><circle id='dk' r='11' fill='#fff' stroke='#5A3E2B' stroke-width='4'/></svg><div id='time'>25:00</div><div id='dl'>minutes</div>`;
$('#time').replaceWith(dEl);$('#dpr').setAttribute('stroke-dasharray',DC);
function show(s){s=Math.max(0,Math.ceil(s));$('#time').textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');const f=Math.min(1,s/7200);$('#dpr').style.strokeDashoffset=DC*(1-f);const a=2*Math.PI*f-Math.PI/2;$('#dk').setAttribute('cx',100+80*Math.cos(a));$('#dk').setAttribute('cy',100+80*Math.sin(a));dEl.setAttribute('aria-valuenow',Math.round(s/60))}
let dragging=false;
function setDur(e){if(T)return;const r=dEl.getBoundingClientRect();let a=Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)+Math.PI/2;if(a<0)a+=2*Math.PI;const raw=a/(2*Math.PI)*120;let m=Math.round(raw/5)*5;if(raw<2.5)m=dur>60?120:1;dur=Math.max(1,Math.min(120,m));show(dur*60)}
dEl.onpointerdown=e=>{dragging=true;dEl.setPointerCapture(e.pointerId);setDur(e)};dEl.onpointermove=e=>{if(dragging)setDur(e)};dEl.onpointerup=()=>dragging=false;
dEl.onkeydown=e=>{if(T)return;if(e.key=='ArrowRight'||e.key=='ArrowUp')dur=Math.min(120,dur+5);else if(e.key=='ArrowLeft'||e.key=='ArrowDown')dur=Math.max(1,dur-5);else return;show(dur*60)};
show(dur*60);
/* Focus Friend inspired: Mochi knits while you focus, gets sad if you stop */
const yr=document.createElement('div');yr.id='yarn';yr.hidden=true;yr.innerHTML=pxi('yarn','26px');cat.appendChild(yr);
setInterval(()=>{yr.hidden=!T;document.title=T&&!T.p?$('#time').textContent+' \u00b7 Mochi Nook':'Mochi Nook'},1000);
const f0=finish;finish=function(done){const was=T,d=dur;f0(done);if(!was)return;if(done){const k=['scarf','pair of socks','pair of mittens','tiny beanie'][Math.floor(Math.random()*4)];S.knit=(S.knit||0)+1;$('#msg').textContent=cname()+' finished knitting a '+k+'! +'+(d+5)+' points.'}else say(cname()+' got a little sad...')};
/* soft sleepy background tune */
let MA,mg,mt0,mi=0;const musicOn=()=>S.music!==false,CH=[[220,261.6,329.6],[174.6,220,261.6],[261.6,329.6,392],[196,246.9,293.7]],ME=[440,523.3,659.3,587.3,392,440,523.3,349.2];
function nt(f,t,d,ty,v){const o=MA.createOscillator(),g=MA.createGain();o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.5);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g);g.connect(mg);o.start(t);o.stop(t+d+.1)}
function music(){if(MA||!musicOn())return;try{MA=new(window.AudioContext||webkitAudioContext)();mg=MA.createGain();mg.gain.value=.05;mg.connect(MA.destination);mt0=MA.currentTime+.1;setInterval(()=>{while(mt0<MA.currentTime+2){if(musicOn()){CH[mi%4].forEach(f=>nt(f/2,mt0,4.4,'sine',.5));if(Math.random()<.75)nt(ME[Math.floor(Math.random()*8)]*(Math.random()<.5?1:.5),mt0+1+Math.random()*2,2.4,'triangle',.35)}mi++;mt0+=4}},500)}catch(e){MA=null}}
function musLab(){mu.textContent=musicOn()?'Music: on':'Music: off'}
mu.onclick=()=>{S.music=!musicOn();save();if(mg)mg.gain.value=musicOn()?.05:0;musLab()};musLab();
['pointerdown','keydown'].forEach(ev=>addEventListener(ev,music));
navp();

/* v4: all-pixel icons, paired shoes, piano lullaby */
var PXF={};
function pxi(e,z){if(PXF&&PXF[e])return PXF[e](z);const g=PXS[e];if(!g)return `<span>${e}</span>`;let r='';g.forEach((s,y)=>[...s].forEach((c,x)=>{if(PC[c])r+=`<rect x='${x}' y='${y}' width='1' height='1' fill='${PC[c]}'/>`}));return `<svg viewBox='0 0 ${g[0].length} ${g.length}' width='${z||'1em'}' height='${z||'1em'}' shape-rendering='crispEdges' style='display:inline-block'>${r}</svg>`}
const pst=(k,s)=>def(k,'kkkkkkkk|'+s.split('/').map(r=>'k'+r+'k').join('|')+'|kkkkkkkk');
pst('🏔️','bbwbbb/bwwsbb/bwssGb/bssGGG/GGGGGG/GGGGGG');pst('🌅','oooooo/ooyyoo/oyyyyo/rrrrrr/BBBBBB/BBBBBB');pst('🌊','bbbbbb/bbbwwb/bbwbbw/bwbbbb/BBBBBB/BBBBBB');pst('🌌','VVwVVV/VVVVwV/wVVVVV/VVVvVV/VwVVVw/VVVVVV');pst('🎸','rrrrrN/rrrrNr/rrrNrr/roNrrr/ooorrr/ooorrr');pst('🎤','ppsspp/ppsspp/pppSpp/pppSpp/pppSpp/ppSSSp');pst('🎬','kwkwkw/wkwkwk/kkkkkk/kssssk/kssssk/kkkkkk');pst('🦇','ykyyky/kkkkkk/kkkkkk/ykkkky/yykkyy/yyykyy');pst('⚡','rrrryr/rrryrr/rryyrr/rrryrr/rryrrr/ryrrrr');pst('🕷️','wrrrrw/rwrrwr/rrwwrr/rrwwrr/rwrrwr/wrrrrw');pst('🛡️','BrrrrB/rwwwwr/rwBBwr/rwwwwr/BrwwrB/BBrrBB');pst('🐶','nlllln/nnnnnn/nknnkn/nnnNnn/nnkknn/lnnnnl');pst('🐱','oppppo/oooooo/okooko/ooopoo/oowwoo/poooop');pst('🐼','kkggkk/gwwwwg/wkwwkw/wwkkww/gwwwwg/ggkkgg');pst('🚀','VVVrVV/VVwwVV/VVwbVV/VVwwVV/VrwwrV/VVyyVV');pst('🎮','bbbbbb/kkkkkk/kwkkrk/wwwkkr/kwkkrk/kkkkkk');pst('🖼️','bbbbyb/bbbbbb/bGbbbb/GGGbbb/gggggg/gggggg');
const SP=`
💐 ..p.r.y..|.pppryyy.|..ppryy..|...pGy...|....G....|...gGg...|..wwwww..
🌸 .pp.pp...|pppwppp..|ppwywwp..|pppwppp..|.pp.pp...|...G.....|..gG.....
🌺 .rr.rr...|rrrrrrr..|rrryyrr..|rrrrrrr..|.rr.rr...|...G.....|..gG.....
🎋 ..g..g...|..G..G.g.|..g..g.G.|..G..G.g.|..g..g.G.|..G..G.g.|.nnnnnnn.
🫖 ...kk....|.kkkkkk..|kppppppkk|kppppppk.|kppppppk.|.kkkkkk..
🧸 .nn..nn.|nnnnnnnn|nknnnnkn|nnnllnnn|.nnnnnn.|nnnnnnnn|nn.nn.nn
📷 ..kkk...|kkkkkkkk|kskkkksk|kskbbksk|kskbbksk|kkkkkkkk
🍪 .nnnn.|nknnkn|nnnnnn|nknnnn|.nnnn.
📻 .k......|kkkkkkkk|ksssSrsk|kskkskSk|ksssSssk|kkkkkkkk
🐠 ..kkkk..|.kbbbbk.|kbbooobk|kboobbbk|.kbbbbk.|..kkkk..
🎲 kkkkkk|kwwwwk|kwkwwk|kwwwwk|kwwkwk|kkkkkk
🪔 ...y....|..yoy...|...k....|.kkkkkk.|kppppppk|.kkkkkk.
🌙 ..yyy...|.yyy....|yyy.....|yyy.....|.yyy....|..yyy...|..kkkk..|.kkkkkk.
✨ ...y...|..yyy..|yyywyyy|..yyy..|...y...
🪟 nnnnnnnn|nbbnnbbn|nbbnnbbn|nnnnnnnn|nbbnnbbn|nbbnnbbn|nnnnnnnn
🌃 ..kkkk..|.kVVVVk.|kVVyVVVk|kVyyVVVk|kVVVVwVk|.kVVVVk.|..kkkk..
🌄 ..kkkk..|.kooook.|kooyyook|koyyyyok|krrrrrrk|kGGGGGGk|kkkkkkkk
🏙️ kkkkkkkk|kbbbbbbk|kbbSbbbk|kbSSbSbk|kSSSSSSk|kSySSySk|kkkkkkkk
🌳 ..kkkk..|.kbbbbk.|kbbgGbbk|kbgggGbk|kbbnnbbk|.kGGGGk.|..kkkk..
❄️ ..kkkk..|.kbbwbk.|kbwbbbwk|kbbbwbbk|kwbbbbbk|kwwwwwwk|kkkkkkkk
🧺 ..kkkk..|.k....k.|kkkkkkkk|kntntntk|ktntntnk|kntntntk|.kkkkkk.
🎨 kkkkkkk|kwwrwwk|kwyywbk|kwwwwwk|kkkkkkk|..k.k..|.k...k.|k.....k
🪁 ...r...|..rrr..|.rrwrr.|rrwwwrr|.rrwrr.|..rrr..|...r...|....b..
🪩 ...k...|.swsws.|swSwsws|swsSwsw|.swsws.|..sss..
🎐 kkkkkkk|.k.k.k.|.b.b.b.|.b.w.b.|.b...b.|...b...
🏆 y.yyy.y|yyyyyyy|.yyyyy.|..yyy..|...y...|..kkk..|.kkkkk.
🎈 .rr.bb.|rrrrbbb|rrrrbbb|.rr.bb.|..k.k..|...k...
👔 .kkk.|..r..|..rr.|.rrr.|..r..
🦺 gg.....gg|ggg...ggg|gggg.gggg|ggwg.gwgg|.ggg.ggg.
🧥 kRRRRRRRk|RrRrRrRrR|rRrRrRrRr|RrRrRrRrR|rRrRrRrRr
hood vvvvvvvvv|vvVvvvVvv|vvvvvvvvv|vvVVVVVvv|vvVVVVVvv
swt bbbbbbbbb|bwbwbwbwb|bbbbbbbbb|bwbwbwbwb|bbbbbbbbb
tee wwwwwwwww|wwwwyywww|wwwyyyyww|wwwwyywww|wwwwwwwww
🩴 ..bb...|.bbbb..|tttttt.|tttttt.
slip ..pppp..|.pppppp.|pwwwwwpp|pppppppp
sock rrrr..|wwww..|wwww..|wwwwww|wwwwww
☂️ ..rrr..|.rrwrr.|rrwrrwr|...k...|...k...|...k...|..kk...
🍦 .ppp.|ppppp|.ttt.|..t..|..t..
🪄 ......y|.....y.|....k..|...k...|..k....|.k.....
🧋 ..kk..|.kkkk.|kwwwwk|ktttnk|knnttk|kkkkkk
🪽 ..wwwwww|.wwwwwww|wwwwwwww|.wwwwwww|..wwwwww|...www..
🦋 vv....vv|vVv..vVv|vvvvvvvv|vVv..vVv|vv....vv
📿 v......v|.v....v.|..vvvv..|...rr...
🏅 rr..bb|.rrbb.|..yy..|.yyyy.|.yyyy.|..yy..
🥸 kk...kk|kkkkkkk|.kkkkk.
💋 .rr.rr.|rrrrrrr|.rrrrr.|..rrr..
🩹 ttttttt|tt.k.tt|ttttttt
🎁 .rr.rr.|rrrkrrr|kkkkkkk|bbbkbbb|bbbkbbb|bbbkbbb|kkkkkkk
🔊 ...k....|..kk..k.|kkkk.k.k|kkkk.k.k|..kk..k.|...k....
🔇 ...k....|..kk....|kkkk.r.r|kkkk..r.|..kk.r.r|...k....
🏠 ...r...|..rrr..|.rrrrr.|rrrrrrr|.wwwww.|.wkwww.|.wkwww.
🔒 ..kkk..|.k...k.|.k...k.|kkkkkkk|kyyyyyk|kyykyyk|kkkkkkk
🔥 ...r...|..rr...|.rrro..|.rooor.|rooyoor|rooyoor|.rooor.|..rrr..
⏱️ ..kkk..|.k.k.k.|k..k..k|k..kk.k|k.....k|.k...k.|..kkk..
🎯 ..kkk..|.krrrk.|krwwwrk|krwrwrk|krwwwrk|.krrrk.|..kkk..
📄 kkkkk..|kwwwkk.|kwwwwwk|kwkkkwk|kwwwwwk|kwkkwwk|kkkkkkk
📝 kkkkkkk|kwwwwwk|kwkkkwk|kwwwwwk|kwkkwwk|kwwwwwk|kkkkkkk
🖍️ ....rrr|...rrrk|..rrrk.|.rrrk..|.yyk...|yyk....
💾 kkkkkk.|ksssskk|ksssssk|kkkkkkk|kwwwwwk|kwkwwwk|kkkkkkk
🌱 ..g.g..|.ggGg..|..gG...|..N....|..N....
🐾 .k.k.k.|.k.k.k.|..kkk..|.kkkkk.|..kkk..
★ ...y...|...y...|yyyyyyy|.yyyyy.|..yyy..|.yy.yy.|yy...yy
☀️ y.yyy.y|.yyyyy.|yyyyyyy|.yyyyy.|y.yyy.y
👗 ..p.p..|.ppppp.|..ppp..|.ppppp.|ppppppp|ppppppp
`;
SP.trim().split('\n').forEach(l=>{const i=l.indexOf(' ');def(l.slice(0,i),l.slice(i+1))});PXS['🌟']=PXS['★'];
const RC={'🟥':['A','#E57373'],'🟦':['C','#7FB5E8'],'🟩':['D','#8CC084'],'🟪':['E','#B79BE0'],'🟨':['F','#F2D06B'],'🟧':['H','#F4A261']};
Object.entries(RC).forEach(([k,[l,c]])=>{PC[l]=c;def(k,'.kkkkkkkk.|kLLwLLwLLk|kLwLLLLwLk|kLLwLLwLLk|.kkkkkkkk.'.replace(/L/g,l))});
const av=sk=>z=>catSvg(sk).replace('<svg',`<svg width='${z||'1em'}' height='${z||'1em'}' style='display:inline-block'`);
PXF['🙂']=av('cat');PXF['😎']=av('dog');PXF['🤓']=av('panda');PXF['🦊']=av('fox');PXF['🐻']=av('hamster');PXF['🐸']=av('frog');
WD.push(['hood','Hoodie',65,'Scarves'],['swt','Knit sweater',60,'Scarves'],['tee','Star tee',45,'Scarves'],['slip','Slippers',35,'Shoes'],['sock','Socks',25,'Shoes']);
POS[2]='left:19%;top:60%;font-size:.62em';POS[3]='left:8%;top:96%;font-size:.3em';
function catHTML(W,sk,w,view,back){return `<div class='cw' style='width:${W}px;font-size:${W}px;transform:${view||'none'}'><div>${catSvg(sk,back)}</div>${WS.map((s,i)=>{const e=w[s];if(!e||(back&&(s=='Glasses'||s=='Faces')))return '';if(s=='Shoes')return `<span class='o' style='${POS[i]}'>${pxi(e)}</span><span class='o' style='left:58%;top:96%;font-size:.3em;transform:scaleX(-1)'>${pxi(e)}</span>`;return `<span class='o' style='${POS[i]}'>${pxi(e)}</span>`}).join('')}</div>`}
/* turn every remaining emoji that has a sprite into pixel art, everywhere but inside notes */
const EK=[...Object.keys(PXS),...Object.keys(PXF)].filter(k=>k.charCodeAt(0)>127).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),EG=new RegExp('('+EK+')','g'),E1=new RegExp(EK);
function pxz(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),ns=[];let n;while(n=w.nextNode()){const p=n.parentElement;if(p&&!p.closest('svg,script,style,textarea,input,[contenteditable],#view')&&E1.test(n.nodeValue))ns.push(n)}
 ns.forEach(n=>{const f=document.createDocumentFragment();n.nodeValue.split(EG).forEach((p,i)=>{if(i%2){const s=document.createElement('span');s.style.cssText='display:inline-block;vertical-align:-.15em';s.innerHTML=pxi(p,'1.1em');f.append(s)}else if(p)f.append(p)});n.replaceWith(f)})}
new MutationObserver(ms=>{ms.forEach(m=>{m.addedNodes.forEach(a=>{if(a.nodeType==1)pxz(a);else if(a.nodeType==3&&a.parentElement)pxz(a.parentElement)});if(m.type=='characterData'&&m.target.parentElement)pxz(m.target.parentElement)})}).observe(document.body,{childList:true,subtree:true,characterData:true});
pxz(document.body);
/* soft piano lullaby */
const mf=m=>440*Math.pow(2,(m-69)/12),BEAT=1.2,CHORDS=[[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59]],MEL=[[[0,76],[1,79],[2,76],[3,74]],[[0,72],[1,76],[2,72],[3,69]],[[0,69],[1,72],[2,76],[3,74]],[[0,74],[1,71],[2,67]],[[0,79],[1.5,76],[2,74]],[[0,76],[1.5,72],[3,69]],[[0,72],[1,76],[2,81],[3,79]],[[0,74],[2,67]]];
let pb;
function pn(m,t,d,v){const f=mf(m),g=MA.createGain(),g2=MA.createGain(),o=MA.createOscillator(),o2=MA.createOscillator();o.type='triangle';o2.type='sine';o.frequency.value=f;o2.frequency.value=f*2;g2.gain.value=.25;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);o2.connect(g2);g2.connect(g);g.connect(pb);o.start(t);o2.start(t);o.stop(t+d+.1);o2.stop(t+d+.1)}
function bar(t,i){CHORDS[i%4].forEach((m,k)=>pn(m,t+k*BEAT,3.2,k==0?.34:.2));(MEL[i%8]||[]).forEach(([b,m])=>pn(m,t+b*BEAT+.02,2.6,.3))}
function music(){if(MA){if(MA.state=='suspended')MA.resume();return}if(!musicOn())return;try{MA=new(window.AudioContext||webkitAudioContext)();mg=MA.createGain();mg.gain.value=.6;mg.connect(MA.destination);pb=MA.createBiquadFilter();pb.type='lowpass';pb.frequency.value=2400;pb.connect(mg);const dly=MA.createDelay(),fb=MA.createGain();dly.delayTime.value=.45;fb.gain.value=.33;pb.connect(dly);dly.connect(fb);fb.connect(dly);dly.connect(mg);MA.resume();mt0=MA.currentTime+.2;mi=0;setInterval(()=>{if(!MA)return;if(MA.state=='suspended')MA.resume();while(mt0<MA.currentTime+1.5){if(musicOn())bar(mt0,mi);mi++;mt0+=4*BEAT}},400)}catch(e){MA=null}}
mu.onclick=()=>{S.music=!musicOn();save();if(mg)mg.gain.value=musicOn()?.6:0;musLab();if(musicOn())music()};

/* v5: friends, study rooms and leaderboard (uses db, room and user when the page is shared) */
const FR={db:null,room:null,uid:null,rows:[],tab:'week',only:false,err:'',sess:null,code:'',un:null};
S.fav=Array.isArray(S.fav)?S.fav.filter(x=>typeof x=='string').slice(0,100):[];S.circle=!!S.circle;
const frS=document.createElement('section');frS.id='fr';
frS.innerHTML=`<div class='card px'><h2>Study circle</h2><p id='fst'></p><div class='row'><button class='px go' id='fj'>Join the leaderboard</button></div><small>Joining shares your name, character, level and focus minutes with everyone who can open this page. Your email is never shared.</small><p id='fer' style='color:#B83B45'></p></div>
<div class='card px'><h2>Study together</h2><p>1. Send your friends the link to this app.<br>2. Everyone sets a name in Profile and joins the leaderboard.<br>3. Start a study room and send the code. Their characters walk into your room and you focus together.</p><div class='row'><button class='px go' id='fs'>Start a study room</button><input class='px' id='fc' placeholder='Room code' maxlength='12'><button class='px' id='fo'>Join</button><button class='px' id='fl' hidden>Leave room</button></div><p id='fcode'></p><div id='frp'></div></div>
<div class='card px'><h2>Leaderboard</h2><div class='row' id='frt'><button class='px' data-lt='today'>Today</button><button class='px on' data-lt='week'>This week</button><button class='px' data-lt='all'>All time</button><button class='px' id='fo2'>Friends only</button></div><div id='frb'></div><small id='fe2'></small></div>`;
document.querySelector('main').appendChild(frS);
const frBtn=document.createElement('button');frBtn.className='px';frBtn.dataset.t='fr';frBtn.textContent='Friends';nv.insertBefore(frBtn,document.querySelector('[data-t="me"]'));
frBtn.onclick=()=>{$$('nav button').forEach(x=>x.classList.toggle('on',x==frBtn));$$('section').forEach(s=>s.classList.toggle('show',s.id=='fr'));frRender()};
const gl=document.createElement('div');gl.id='guests';c1.style.position='relative';c1.appendChild(gl);
function placeG(){const r=$('#room');gl.style.top=(r.offsetTop+r.offsetHeight*.58)+'px';gl.style.height=(r.offsetHeight*.38)+'px'}
addEventListener('resize',placeG);setTimeout(placeG,300);
const fmt=m=>m<60?m+'m':Math.floor(m/60)+'h '+m%60+'m';
const nm=(v,m)=>Math.max(0,Math.min(m,Math.floor(+v||0)));
function bRow(d){d=d||{};const days={};if(d.days&&typeof d.days=='object')Object.keys(d.days).slice(0,14).forEach(k=>{if(okd(k))days[k]=nm(d.days[k],1440)});return{n:String(d.n||'Friend').slice(0,20),sk:SKINS[d.sk]?d.sk:'cat',m:nm(d.m,1e6),lv:nm(d.lv,999),st:nm(d.st,9999),days}}
function cleanWear(w){return Object.fromEntries(Object.entries(w&&typeof w=='object'?w:{}).filter(([k,v])=>WD.some(h=>h[0]==v&&h[3]==k)).slice(0,8))}
function pres(o){o=o||{};return{n:String(o.n||'Friend').slice(0,20),sk:SKINS[o.sk]?o.sk:'cat',w:cleanWear(o.w),f:o.f?1:0,te:nm(o.te,9e15)}}
function score(r,t){if(t=='all')return r.m;if(t=='today')return r.days[dk()]||0;let s=0;for(let i=0;i<7;i++){const d=new Date();d.setDate(d.getDate()-i);s+=r.days[dk(d)]||0}return s}
function frStatus(){const on=FR.db&&FR.uid;$('#fst').textContent=on?(S.circle?'You are on the leaderboard as '+(S.prof.name||'Friend')+'.':'You are not on the leaderboard yet.'):'Connecting to your study circle... If this stays here, check your internet connection and the Supabase setup in the README.';$('#fj').textContent=S.circle?'Leave the leaderboard':'Join the leaderboard';$('#fer').textContent=FR.err}
function frRender(){frStatus();const box=$('#frb'),me=FR.uid;$$('[data-lt]').forEach(b=>b.classList.toggle('on',b.dataset.lt==FR.tab));$('#fo2').classList.toggle('on',FR.only);
 const rows=FR.rows.map(r=>({...r,s:score(r,FR.tab)})).filter(r=>!FR.only||S.fav.includes(r.id)||r.id==me).sort((a,b)=>b.s-a.s||b.m-a.m);box.innerHTML='';
 rows.slice(0,50).forEach((r,i)=>{const el=document.createElement('div');el.className='px frow'+(r.id==me?' me':'');el.innerHTML="<b class='rk'></b><span class='hd'></span><div class='nm'><b></b><small></small></div><b class='sc'></b>";
  el.querySelector('.rk').textContent=i+1;el.querySelector('.hd').innerHTML=av(r.sk)('30px');el.querySelector('.nm b').textContent=r.n+(r.id==me?' (you)':'');el.querySelector('small').textContent='Level '+r.lv+' \u00b7 '+r.st+' day streak';el.querySelector('.sc').textContent=fmt(r.s);
  if(r.id!=me){const b=document.createElement('button');b.className='px';b.dataset.f=r.id;b.textContent=S.fav.includes(r.id)?'\u2605':'\u2606';el.appendChild(b)}box.appendChild(el)});
 $('#fe2').textContent=rows.length?'':(FR.db?'Nobody has joined yet. Be the first!':'')}
let pbT=0;
function pushBoard(){clearTimeout(pbT);pbT=setTimeout(async()=>{if(!S.circle||!FR.db||!FR.uid)return;const days={},D=S.days||{};for(let i=0;i<14;i++){const d=new Date();d.setDate(d.getDate()-i);const k=dk(d);if(D[k])days[k]=D[k]}
 try{await FR.db.doc('board/'+FR.uid).set({n:(S.prof.name||'Friend').slice(0,20),sk:S.skin,m:S.min,lv:1+Math.floor(Math.sqrt(S.min/15)),st:streak(),days,u:Date.now()});FR.err=''}catch(e){FR.err='Could not save to the leaderboard ('+(e&&e.code||'error')+').'}frRender()},1500)}
let lastP='';
function sendPres(force){if(!FR.sess)return;const live=T&&!T.p,p={n:(S.prof.name||'Friend').slice(0,20),sk:S.skin,w:S.wear||{},f:live?1:0,te:live?T.end:0},j=JSON.stringify(p);if(!force&&j==lastP)return;lastP=j;FR.sess.presence(p).catch(()=>{})}
function peersRender(full){const L=$('#frp');if(!FR.sess){L.textContent='';gl.innerHTML='';return}
 const ps=FR.sess.peers().filter(p=>!p.isMe&&p.kind=='viewer');L.innerHTML='';
 if(!ps.length){const s=document.createElement('small');s.textContent='Waiting for friends to join room '+FR.code.toUpperCase()+'...';L.appendChild(s)}
 ps.slice(0,8).forEach(p=>{const d=pres(p.presence),el=document.createElement('div');el.className='px frow';el.innerHTML="<span class='hd'></span><div class='nm'><b></b><small></small></div>";el.querySelector('.hd').innerHTML=av(d.sk)('30px');el.querySelector('b').textContent=d.n;
  const left=d.f?Math.max(0,Math.ceil((d.te-Date.now())/1000)):0;el.querySelector('small').textContent=d.f&&left>0?'Focusing, '+Math.floor(left/60)+'m '+left%60+'s left':'Here, taking a break';
  if(d.f&&left>60&&!T){const b=document.createElement('button');b.className='px go';b.textContent='Focus with them';b.onclick=()=>{dur=Math.max(1,Math.min(120,Math.ceil(left/60)));show(dur*60);$('#start').click();document.querySelector('[data-t="focus"]').click()};el.appendChild(b)}
  const c=document.createElement('button');c.className='px';c.textContent='Cheer';c.onclick=()=>{FR.sess.emit('cheer',{n:(S.prof.name||'A friend').slice(0,20)}).catch(()=>{});say('Cheered '+d.n+'!')};el.appendChild(c);L.appendChild(el)});
 if(full){gl.innerHTML='';ps.slice(0,6).forEach((p,i)=>{const d=pres(p.presence),el=document.createElement('div');el.className='gc';el.style.left=(6+((i*23+9)%72))+'%';el.innerHTML=catHTML(40,d.sk,d.w)+"<div class='gn'></div>";el.querySelector('.gn').textContent=d.n+(d.f?' (focusing)':'');gl.appendChild(el)});placeG()}}
async function joinSess(code){if(!FR.room)return FR.err='Study rooms are not connected yet.',frRender();code=String(code||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,12);if(code.length<4)return FR.err='Enter a code with at least 4 letters or numbers.',frRender();
 if(FR.sess){try{await FR.sess.leave()}catch(e){}if(FR.un)FR.un();FR.sess=null}
 try{const r=await FR.room.join('sr-'+code);FR.sess=r;FR.code=code;FR.err='';FR.un=r.onPeers(()=>peersRender(true));r.on('cheer',m=>{say(String(m.data&&m.data.n||'A friend').slice(0,20)+' is cheering you on!');hop()});sendPres(true);$('#fl').hidden=false;$('#fcode').textContent='You are in room '+code.toUpperCase()+'. Send this code to your friends.';peersRender(true)}
 catch(e){FR.err='Could not open that room ('+(e&&e.code||'error')+').'}frRender()}
async function leaveSess(){if(FR.sess){try{await FR.sess.leave()}catch(e){}if(FR.un)FR.un();FR.sess=null}$('#fl').hidden=true;$('#fcode').textContent='';peersRender(true)}
frS.onclick=async e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.lt){FR.tab=b.dataset.lt;frRender()}
 if(b.id=='fo2'){FR.only=!FR.only;frRender()}
 if(b.dataset.f){const i=S.fav.indexOf(b.dataset.f);if(i<0)S.fav.push(b.dataset.f);else S.fav.splice(i,1);save();frRender()}
 if(b.id=='fs'){const a='abcdefghjkmnpqrstuvwxyz23456789';let c='';for(let i=0;i<5;i++)c+=a[Math.floor(Math.random()*a.length)];$('#fc').value=c.toUpperCase();joinSess(c)}
 if(b.id=='fo')joinSess($('#fc').value);
 if(b.id=='fl')leaveSess();
 if(b.id=='fj'){if(!FR.db||!FR.uid){FR.err='Not connected yet. Check your internet connection and the Supabase setup in the README.';return frRender()}if(!S.prof.name){FR.err='Set your name in the Profile tab first.';return frRender()}S.circle=!S.circle;save();if(S.circle)pushBoard();else{try{await FR.db.doc('board/'+FR.uid).delete()}catch(x){}}frRender()}};
setInterval(()=>{sendPres();if(FR.sess&&frS.classList.contains('show'))peersRender(false)},2000);
const f1=finish;finish=function(d){f1(d);pushBoard();sendPres(true)};
$('#dress').addEventListener('click',e=>{if(e.target.closest('[data-x="c"]'))pushBoard()});
$('#me').addEventListener('input',e=>{if(e.target.id=='pn1')pushBoard()});
async function frInit(){try{if(!window.claude||!claude.use){FR.err='Friends are switched off. Add your Supabase details in js/config.js (see the README).';frRender();return}const [db,rm,us]=await Promise.all([claude.use('db'),claude.use('room'),claude.use('user')]);FR.db=db;FR.room=rm;if(us)FR.uid=await us.id();frStatus();
 if(FR.db&&FR.uid){FR.db.collection('board').onSnapshot(s=>{FR.rows=s.docs.map(d=>({id:d.id,...bRow(d.data())}));frRender()},e=>{FR.err='Leaderboard unavailable ('+(e&&e.code||'error')+').';frRender()});if(S.circle)pushBoard()}}catch(e){FR.err='Could not reach the friends service. Check the Supabase setup in the README.';frRender()}}
frRender();frInit();

/* v6: four tunes, tap Music in the menu to switch */
var TR={piano:'Piano lullaby',box:'Music box',lofi:'Lo-fi chill',pad:'Dream pads and rain'},TL=['piano','box','lofi','pad'],BP={piano:1.2,box:1,lofi:.8,pad:1.6};
const BOX=[[[0,84],[1,81],[2,79],[3,76]],[[0,79],[1,76],[2,74],[3,72]],[[0,76],[1,79],[2,81],[3,79]],[[0,74],[1.5,76],[2,72]]],LCH=[[50,57,60,64],[43,53,59,64],[48,55,59,62],[45,55,59,64]],LM=[74,77,79,81,84],PDC=[[48,55,59,64],[45,52,57,60],[41,48,53,57],[43,50,55,59]];
let nb=null,rainSrc=null;
function noiseBuf(){if(nb)return nb;const b=MA.createBuffer(1,MA.sampleRate*2,MA.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return nb=b}
function rain(on){if(!MA)return;if(on&&!rainSrc){const s=MA.createBufferSource(),f=MA.createBiquadFilter(),g=MA.createGain();s.buffer=noiseBuf();s.loop=true;f.type='bandpass';f.frequency.value=1400;f.Q.value=.4;g.gain.value=.1;s.connect(f);f.connect(g);g.connect(mg);s.start();rainSrc=s}else if(!on&&rainSrc){try{rainSrc.stop()}catch(e){}rainSrc=null}}
function vn(m,t,d,v,att,ty,det){const f=mf(m),g=MA.createGain();[0,det||0].forEach(c=>{const o=MA.createOscillator();o.type=ty;o.frequency.value=f;o.detune.value=c;o.connect(g);o.start(t);o.stop(t+d+.1)});g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+att);g.gain.exponentialRampToValueAtTime(.0001,t+d);g.connect(pb)}
function kick(t){const o=MA.createOscillator(),g=MA.createGain();o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(45,t+.2);g.gain.setValueAtTime(.35,t);g.gain.exponentialRampToValueAtTime(.001,t+.25);o.connect(g);g.connect(mg);o.start(t);o.stop(t+.3)}
function hat(t,v){const s=MA.createBufferSource(),f=MA.createBiquadFilter(),g=MA.createGain();s.buffer=noiseBuf();f.type='highpass';f.frequency.value=7000;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.06);s.connect(f);f.connect(g);g.connect(mg);s.start(t);s.stop(t+.08)}
var STY={
 piano:(t,i)=>bar(t,i),
 box:(t,i)=>{pn([48,45,41,43][i%4],t,2.8,.16);BOX[i%4].forEach(([k,m])=>pn(m,t+k*BP.box,1.8,.2))},
 lofi:(t,i)=>{const b=BP.lofi;LCH[i%4].forEach((m,k)=>vn(m,t+k*.035,3.4,.1,.02,'triangle',6));kick(t);kick(t+2*b);kick(t+2.75*b);for(let k=0;k<8;k++)hat(t+k*b/2,k%2?.04:.08);if(Math.random()<.8)vn(LM[Math.floor(Math.random()*5)],t+(1+Math.floor(Math.random()*3))*b,1.6,.12,.01,'sine',0)},
 pad:(t,i)=>PDC[i%4].forEach(m=>vn(m,t,7,.1,1.6,'sine',7))};
function trk(){return S.track&&STY&&STY[S.track]?S.track:'piano'}
function musLab(){mu.textContent='Music: '+(musicOn()?(TR?TR[trk()]:'on'):'off')}
function music(){if(MA){if(MA.state=='suspended')MA.resume();return}if(!musicOn())return;try{MA=new(window.AudioContext||webkitAudioContext)();mg=MA.createGain();mg.gain.value=.6;mg.connect(MA.destination);pb=MA.createBiquadFilter();pb.type='lowpass';pb.frequency.value=2400;pb.connect(mg);const dly=MA.createDelay(),fb=MA.createGain();dly.delayTime.value=.45;fb.gain.value=.33;pb.connect(dly);dly.connect(fb);fb.connect(dly);dly.connect(mg);MA.resume();mt0=MA.currentTime+.2;mi=0;
 setInterval(()=>{if(!MA)return;if(MA.state=='suspended')MA.resume();const k=trk();rain(musicOn()&&k=='pad');while(mt0<MA.currentTime+1.5){if(musicOn())STY[k](mt0,mi);mi++;mt0+=4*BP[k]}},400)}catch(e){MA=null}}
mu.onclick=()=>{const O=[...TL,'off'],c=musicOn()?TL.indexOf(trk()):4,n=O[(c+1)%5];if(n=='off'){S.music=false}else{S.music=true;S.track=n}save();if(mg)mg.gain.value=musicOn()?.6:0;if(MA&&musicOn())mt0=MA.currentTime+.2;musLab();if(musicOn())music()};
musLab();

/* v7: colour themes, background patterns and final polish */
const THM={cozy:['Cozy cream','#F2917B'],mint:['Minty meadow','#6FBF8F'],sky:['Sky blue','#5FA8E0'],lavender:['Lavender dream','#9F85D6'],butter:['Buttercup','#E9B13E'],blossom:['Blossom pink','#E58AA3'],ocean:['Ocean teal','#2FA6A6'],night:['Night cozy','#F2B36B']},PATS=['dots','grid','checks','stripes','plain'];
const th=document.createElement('div');th.id='thm';th.innerHTML="<small>Colors</small><div class='row' id='thc'></div><small>Background</small><div class='row' id='thp'></div>";nv.insertBefore(th,ns);
$('#thc').innerHTML=Object.keys(THM).map(k=>`<button class='px sw' data-th='${k}' title='${THM[k][0]}' aria-label='${THM[k][0]}' style='background:${THM[k][1]}'></button>`).join('');
$('#thp').innerHTML=PATS.map(p=>`<button class='px' data-pt='${p}'>${p[0].toUpperCase()+p.slice(1)}</button>`).join('');
function applyTheme(){const r=document.documentElement,t=THM[S.theme]?S.theme:'cozy',p=PATS.includes(S.pat)?S.pat:'dots';r.dataset.theme=t;r.dataset.pat=p;$$('[data-th]').forEach(b=>b.classList.toggle('on',b.dataset.th==t));$$('[data-pt]').forEach(b=>b.classList.toggle('on',b.dataset.pt==p))}
th.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.th)S.theme=b.dataset.th;if(b.dataset.pt)S.pat=b.dataset.pt;save();applyTheme()};
applyTheme();
dEl.onpointercancel=()=>dragging=false;
addEventListener('keydown',e=>{if(e.key!='Escape')return;closeNav();sm.classList.remove('show');$('#dress').classList.remove('show');$('#tpl').classList.remove('show');$('#view').classList.remove('show')});
let awayAt=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)awayAt=Date.now();else if(T&&awayAt&&Date.now()-awayAt>60000)say(cname()+' missed you!')});
if(!S.seen){S.seen=1;save();setTimeout(()=>say('Hi! Tap the menu for Library, Notes and more.'),2800)}

/* downloads + backup */
let DL,PEND=null;
async function dl(name,data){try{DL=DL||await claude.use('downloads')}catch(e){}
 if(!DL){try{const b=data instanceof Blob?data:new Blob([data]),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);say('Saved!')}catch(e){say('Saving is not available here')}return}
 try{await DL.save({filename:name,data});say('Saved!')}catch(e){say(e&&e.code=='declined'?'No problem':e&&e.code=='rejected_extension'?'Can\u2019t save this file type':'Couldn\u2019t save')}}
const b64=f=>new Promise(ok=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=()=>ok('');r.readAsDataURL(f)});
function toBlob(u){try{const m=/^data:([^;,]*)(;base64)?,([\s\S]*)$/.exec(u);if(!m)return null;const bin=atob(m[3]),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return new Blob([a],{type:m[1]})}catch(e){return null}}
const clean=h=>window.DOMPurify?DOMPurify.sanitize(String(h||''),{ALLOWED_TAGS:['b','i','u','br','div','span','p'],ALLOWED_ATTR:[]}):esc(new DOMParser().parseFromString(String(h||''),'text/html').body.textContent);
const okc=c=>/^#[0-9a-f]{3,8}$/i.test(c);
function applyS(d){const base={pts:0,min:0,placed:[],hats:[],hat:'',skins:['cat'],skin:'cat',notes:[],folders:[{id:1,name:'General'}],fold:1,note:null},ar=a=>Array.isArray(a)?a:[];
 Object.keys(S).forEach(k=>delete S[k]);Object.assign(S,base,d);S.pts=+S.pts||0;S.min=+S.min||0;
 S.notes=ar(S.notes).map(n=>({id:n.id,t:String(n.t||''),h:clean(n.h),p:okc(n.p)?n.p:PAPER[0],f:String(n.f||"'Pixelify Sans'"),s:['plain','lined','grid','dotted'].includes(n.s)?n.s:'plain'}));
 if(!S.notes.some(n=>n.id==S.note))S.note=null;
 S.folders=ar(S.folders).map(f=>({id:f.id,name:String(f.name||'Folder')}));if(!S.folders.length)S.folders=[{id:1,name:'General'}];if(!S.folders.some(f=>f.id==S.fold))S.fold=S.folders[0].id;
 if(!Array.isArray(S.rooms)||!S.rooms.length){S.rooms=[{n:'Bedroom',w:'#FBEBC9',f:'#D9A66C',p:ar(S.placed)}];S.room=0}
 S.rooms=S.rooms.map(r=>({n:String(r.n||'Room'),w:okc(r.w)?r.w:'#FBEBC9',f:okc(r.f)?r.f:'#D9A66C',t:['wood','tile','carpet'].includes(r.t)?r.t:'wood',p:fixP(r.p,S.zv!=2)}));S.zv=2;
 if(!S.rooms[S.room])S.room=0;S.placed=S.rooms[S.room].p;
 S.skins=ar(S.skins).filter(k=>SKINS[k]);if(!S.skins.includes('cat'))S.skins.push('cat');if(!SKINS[S.skin])S.skin='cat';
 S.hats=ar(S.hats).filter(x=>WD.some(h=>h[0]==x));if(S.hat&&!S.hats.includes(S.hat))S.hat='';
 S.wear=Object.fromEntries(Object.entries(S.wear&&typeof S.wear=='object'?S.wear:{}).filter(([k,v])=>WD.some(h=>h[0]==v&&h[3]==k)&&S.hats.includes(v)));if(S.hat&&!S.wear.Hats&&S.hats.includes(S.hat))S.wear.Hats=S.hat;S.hat='';S.outs=(Array.isArray(S.outs)?S.outs:[]).slice(0,3).map(o=>o&&typeof o=='object'?o:null);while(S.outs.length<3)S.outs.push(null);
S.days=S.days&&typeof S.days=='object'?S.days:{};S.prof=cleanProf(S.prof);S.mochi=cleanMochi(S.mochi);S.ann=S.ann&&typeof S.ann=='object'?S.ann:{}}
$('#bk').onclick=async()=>{const m=$('#bkmsg');m.textContent='Packing your backup\u2026';const all=await tx('readonly',s=>s.getAll()),files=[];
 for(const f of all)files.push({folder:f.folder,name:f.name,size:f.size,type:f.blob.type,data:await b64(f.blob)});
 await dl('mochi-nook-backup-'+dk()+'.json',JSON.stringify({app:'mochi-nook',v:1,at:new Date().toISOString(),S,files}));
 S.bk=1;save();m.textContent='Backup holds '+S.notes.length+' notes and '+files.length+' files.'};
$('#rin').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const m=$('#bkmsg');
 try{const d=JSON.parse(await f.text());if(d.app!='mochi-nook'||d.v!==1||!d.S||typeof d.S!='object')throw 0;PEND=d;
  m.textContent='Found a backup with '+(Array.isArray(d.S.notes)?d.S.notes.length:0)+' notes, '+(Array.isArray(d.files)?d.files.length:0)+' files and '+(+d.S.pts||0)+' points. Restoring replaces what is here now.';$('#rgo').hidden=$('#rno').hidden=false}
 catch(x){m.textContent='That does not look like a Mochi Nook backup.'}};
$('#rno').onclick=()=>{PEND=null;$('#rgo').hidden=$('#rno').hidden=true;$('#bkmsg').textContent='Restore cancelled.'};
$('#rgo').onclick=async()=>{const d=PEND,m=$('#bkmsg');if(!d)return;if(T)return say('Finish your session first');PEND=null;$('#rgo').hidden=$('#rno').hidden=true;m.textContent='Restoring\u2026';
 await tx('readwrite',s=>s.clear());let n=0;
 for(const f of Array.isArray(d.files)?d.files:[]){const b=toBlob(f.data);if(b){await tx('readwrite',s=>s.add({folder:f.folder,name:String(f.name||'file'),size:b.size,blob:b}));n++}}
 applyS(d.S);save();applyTheme();drawCat();hud();rooms();room();shop();lib();openN();stats();chestUI();tog();m.textContent='Restored '+S.notes.length+' notes and '+n+' files.';say('Welcome back!')};

/* sound, calm, pause */
let AC;
function beep(f=880,d=.08,t=0){if(S.snd===false)return;try{AC=AC||new(window.AudioContext||webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime+t;o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.04,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g);g.connect(AC.destination);o.start(s);o.stop(s+d)}catch(e){}}
function chime(){[523,659,784,1047].forEach((f,i)=>beep(f,.16,i*.12))}
document.addEventListener('click',e=>{if(e.target.closest('button'))beep(880,.05)});
if(S.calm===undefined)S.calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function tog(){$('#snd').textContent=S.snd===false?'🔇':'🔊';$('#snd').setAttribute('aria-label',S.snd===false?'Sound off':'Sound on');$('#mot').textContent=S.calm?'Calm: on':'Calm: off';document.body.classList.toggle('calm',!!S.calm)}
$('#snd').onclick=()=>{S.snd=S.snd===false;save();tog()};
$('#mot').onclick=()=>{S.calm=!S.calm;save();tog()};
$('#pause').onclick=()=>{if(!T)return;if(T.p){T.end=Date.now()+T.p;T.start+=Date.now()-T.ps;T.p=0;$('#pause').textContent='Pause'}else{if(T.n>=2)return say('No more pauses');T.n++;T.p=T.end-Date.now();T.ps=Date.now();$('#pause').textContent='Resume'}};
tog();
drawCat();hud();rooms();room();shop();lib();openN();stats();chestUI();
