/* terminal site: all interaction for the home page. loaded by app/(site)/page.tsx */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const EMAIL='kevinz09302009@gmail.com',RESUME='/assets/resume/resume.pdf';
const CL=['c1','c2','c3','c4','c5'];
/* every printable ASCII symbol, and a 70-step density ramp that uses them */
const SYM='!"#$%&\'()*+,-./:;<=>?@[\\]^_`{|}~';
const RL=' .\'`^",:;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$';
const isDark=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches};

/* ---------- text grid helpers ---------- */
let CW=8.4,FS=14;
function measure(){const p=document.createElement('pre');p.style.cssText='position:absolute;left:-9999px;top:0;visibility:hidden';p.textContent='M'.repeat(200);document.body.appendChild(p);CW=p.getBoundingClientRect().width/200;FS=parseFloat(getComputedStyle(p).fontSize);p.remove()}
const cwOf=el=>CW*parseFloat(getComputedStyle(el).fontSize)/FS;
const colsOf=el=>Math.max(20,Math.floor(el.clientWidth/cwOf(el)-0.02));
const tl=p=>typeof p==='string'?p:p.kids?p.kids.map(tl).join(''):p.t;
const len=l=>l.reduce((n,p)=>n+tl(p).length,0);
const sp=n=>' '.repeat(Math.max(0,n));
const fit=(s,n)=>s.length>n?s.slice(0,Math.max(0,n-1))+'~':s.padEnd(n);
function ph(p){if(typeof p==='string')return esc(p);
  const a=(p.c?` class="${p.c}"`:'')+(p.g?` data-g="${p.g}"`:'')+(p.k?` data-k="${p.k}"`:'')+(p.c&&/(^| )b( |$)/.test(p.c)?' aria-hidden="true"':'')+(p.l?` aria-label="${esc(p.l)}"`:'')+(p.x!=null?` aria-expanded="${p.x}"`:'');
  const inner=p.kids?p.kids.map(ph).join(''):esc(p.t);
  if(p.h)return `<a href="${esc(p.h)}"${a}>${inner}</a>`;
  if(p.a)return `<button type="button" data-a="${esc(p.a)}"${a}>${inner}</button>`;
  return `<span${a}>${inner}</span>`}
const html=ls=>ls.map(l=>l.map(ph).join('')).join('\n');
function runs(cells){const out=[];let cur=null;for(const {ch,c} of cells){if(cur&&cur.c===c)cur.t+=ch;else{if(cur)out.push(cur.c?{t:cur.t,c:cur.c}:cur.t);cur={t:ch,c}}}if(cur)out.push(cur.c?{t:cur.t,c:cur.c}:cur.t);return out}
const grid=(w,h)=>Array.from({length:h},()=>Array.from({length:w},()=>({ch:' ',c:''})));
function put(G,x,y,s,c){[...s].forEach((ch,k)=>{if(G[y]&&x+k>=0&&x+k<G[y].length)G[y][x+k]={ch,c}})}
function wrap(t,w){const out=[];let cur='';for(let wd of String(t).split(/\s+/)){while(wd.length>w){if(cur){out.push(cur);cur=''}out.push(wd.slice(0,w));wd=wd.slice(w)}if(!wd)continue;if(!cur)cur=wd;else if(cur.length+1+wd.length<=w)cur+=' '+wd;else{out.push(cur);cur=wd}}if(cur)out.push(cur);return out.length?out:['']}
const B=t=>({t,c:'b'});
function box(title,lines,w,o={}){
  const hz=o.hot?'=':'-',cn=o.hot?'#':'+';
  title=title?fit(title,Math.max(4,w-10-(o.r?o.r.length+3:0))).trimEnd():'';
  const head=title?[B(cn+hz+' '),{t:title,c:'tt '+(o.tc||'')},B(' ')]:[B(cn)];
  const right=o.r?[{t:' '+o.r+' ',c:o.rc||'mut'},B(hz)]:[];
  const top=[...head,B(hz.repeat(Math.max(1,w-len(head)-len(right)-1))),...right,B(cn)];
  const body=lines.map(l=>[B('| '),...l,B(sp(w-4-len(l))+' |')]);
  return [top,...body,[B(cn+hz.repeat(w-2)+cn)]];
}
function kv(k,v,w,kw,kc){return wrap(v,w-4-kw).map((s,i)=>[{t:(i?'':k).padEnd(kw),c:kc||'mut'},s])}

/* ---------- decode-in animation ---------- */
const SCR='abcdefghijklmnopqrstuvwxyz0123456789#%&*+=?',KEEP=new Set([' ','\n','+','-','|','=']);
function decode(el,dur=450){return;const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);const nodes=[];let n,total=0;
  while(n=tw.nextNode()){nodes.push({n,o:n.nodeValue,s:total});total+=n.nodeValue.length}
  if(!total)return;el._dec=1;const r=Float32Array.from({length:total},(_,i)=>(i/total)*.5+Math.random()*.5);const t0=performance.now();
  const step=now=>{const p=(now-t0)/dur;for(const {n,o,s} of nodes){if(p>=1){n.nodeValue=o;continue}let t='';for(let i=0;i<o.length;i++){const ch=o[i];t+=KEEP.has(ch)||r[s+i]<p?ch:SCR[Math.floor(Math.random()*SCR.length)]}n.nodeValue=t}if(p<1)requestAnimationFrame(step)};
  requestAnimationFrame(step)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target._seen=1;decode(e.target,e.target.matches('.rule')?280:450)}}),{threshold:.12});

/* ---------- section rules ---------- */
function rules(){$$('.rule').forEach(h=>{const w=colsOf(h);const T=h.dataset.t,R=` ${h.dataset.m} --`,L=`-- [${h.dataset.k}] `;const fill=Math.max(2,w-L.length-T.length-R.length-1);
  h.innerHTML=`<span class="b" aria-hidden="true">-- </span><span class="${h.dataset.c}" aria-hidden="true">[${esc(h.dataset.k)}]</span> <span class="tt">${esc(T)}</span><span class="b" aria-hidden="true"> ${'-'.repeat(fill)}</span><span class="mut" aria-hidden="true">${esc(R)}</span>`})}

/* ---------- name ---------- */
const RAMP=' .:-=+*#%@',GLITCH=SYM;
const N={g:null,cl:null,c:0,r:0,seed:null,inside:false,mx:0,my:0,cw:4,lh:7};
let TR=1,T0=0,raf=0;
function nBuild(){const el=$('#nm');const fs=parseFloat(getComputedStyle(el).fontSize);const cw=cwOf(el),lh=fs;const c=Math.floor(el.clientWidth/cw-.02);const W=Math.floor(c*cw);const txt='kevin zhou';
  const cv=document.createElement('canvas'),x=cv.getContext('2d',{willReadFrequently:true});x.font='600 100px Geist, sans-serif';const s=100*W*.98/x.measureText(txt).width;const H=Math.ceil(s*.8);
  cv.width=W;cv.height=H;x.font=`600 ${s}px Geist, sans-serif`;x.fillStyle='#000';x.fillText(txt,W*.005,s*.75);
  const xs=[...txt].map((_,k)=>W*.005+x.measureText(txt.slice(0,k)).width);
  const cl=Array.from({length:c},(_,xx)=>{const px=(xx+.5)*cw;let li=0;xs.forEach((v,k)=>{if(px>=v)li=k});return ''});
  const r=Math.ceil(H/lh),d=x.getImageData(0,0,W,H).data,g=new Float32Array(c*r);
  for(let y=0;y<r;y++)for(let xx=0;xx<c;xx++){let sum=0,n=0;const x0=Math.floor(xx*cw),x1=Math.floor((xx+1)*cw),y0=Math.floor(y*lh),y1=Math.min(H,Math.floor((y+1)*lh));for(let py=y0;py<y1;py++)for(let px=x0;px<x1;px++){sum+=d[(py*W+px)*4+3];n++}g[y*c+xx]=n?sum/n/255:0}
  Object.assign(N,{g,cl,c,r,cw,lh,seed:Float32Array.from({length:c*r},Math.random)});nDraw()}
function nDraw(){const {c,r,g,seed,cl}=N;if(!g)return;const rows=[];
  for(let y=0;y<r;y++){const cells=[];for(let x=0;x<c;x++){const i=y*c+x,v=g[i];let ch;
    if(TR<1&&seed[i]>TR)ch=Math.random()<.35?SYM[Math.floor(Math.random()*SYM.length)]:' ';
    else if(N.inside&&v>.05&&Math.hypot((x-N.mx)*N.cw,(y-N.my)*N.lh)<40&&Math.random()<.5)ch=GLITCH[Math.floor(Math.random()*GLITCH.length)];
    else ch=v<.12?' ':RAMP[Math.round(Math.min(1,.35+v*1.1)*9)];
    cells.push({ch,c:ch===' '?'':'tt'})}rows.push(runs(cells))}
  $('#nm').innerHTML=html(rows)}
function loop(now){raf=0;if(TR<1)TR=Math.min(1,(now-T0)/1300);nDraw();if(TR<1||N.inside)raf=requestAnimationFrame(loop)}
const kick=()=>{if(!raf)raf=requestAnimationFrame(loop)};
function nIntro(){if(reduce){TR=1;nDraw();return}TR=0;T0=performance.now();kick()}
{const el=$('#nm');el.addEventListener('pointermove',e=>{if(reduce)return;const b=el.getBoundingClientRect();N.mx=(e.clientX-b.left)/N.cw;N.my=(e.clientY-b.top)/N.lh;N.inside=true;kick()});el.addEventListener('pointerleave',()=>{N.inside=false;kick()})}

/* ---------- rotating 3D ASCII octopus ---------- */
const OC={yaw:.5,pitch:.34,vel:.45,t:0,col:0,curl:0,curlT:0,ink:[],vis:true,drag:null,W:0,H:0,asp:.55,last:0,raf:0};
const OR=".'`,:;~-_^\"!i|/\\<>+=?(){}[]*1t7#&%$@";
const STATIC=(()=>{const P=[];
  const ell=(cx,cy,cz,a,b,c,nu,nv,part,rx)=>{const cr=Math.cos(rx),sr=Math.sin(rx);for(let i=1;i<nu;i++){const u=-Math.PI/2+Math.PI*i/nu;for(let j=0;j<nv;j++){const v=2*Math.PI*j/nv;let x=a*Math.cos(u)*Math.cos(v),y=b*Math.sin(u),z=c*Math.cos(u)*Math.sin(v);let nx=x/(a*a),ny=y/(b*b),nz=z/(c*c);
    const y2=y*cr-z*sr,z2=y*sr+z*cr,ny2=ny*cr-nz*sr,nz2=ny*sr+nz*cr;const nl=Math.hypot(nx,ny2,nz2);P.push(cx+x,cy+y2,cz+z2,nx/nl,ny2/nl,nz2/nl,part)}}};
  ell(0,1.08,.12,.82,1.02,.8,44,96,3,.28);      // mantle, leaning back
  ell(0,.12,0,.66,.5,.64,30,72,0,0);        // head
  ell(.4,.36,-.5,.2,.2,.2,10,22,1,0);  // eyes, on the front sides
  ell(-.4,.36,-.5,.2,.2,.2,10,22,1,0);
  ell(.26,-.1,-.56,.08,.12,.08,8,16,0,0); // siphon bump, breaks the symmetry
  return Float32Array.from(P)})();
function armPath(i,t,NS){const a=i*Math.PI/4+Math.PI/8,dx=Math.cos(a),dz=Math.sin(a);const L=2.7*(1+.22*Math.max(0,Math.sin(.45*t-i*.785))**12);
  const curl=(1.6+.6*Math.sin(.8*t+i*1.7))*(1+OC.curl),sway=(.35+.1*Math.sin(.7*t+i))*(1+OC.curl);
  let r=.42,y=-.1,side=0;const P=[[dx*r,y,dz*r]];
  for(let k=1;k<=NS;k++){const s=k/NS,ds=L/NS;const th=-.2-1.2*Math.min(1,s*1.5)+curl*Math.max(0,s-.45)**2*6.5;
    r+=Math.cos(th)*ds;y+=Math.sin(th)*ds;side=sway*Math.sin(3*s+1.3*t+i*.785)*s;
    P.push([dx*r-dz*side,y,dz*r+dx*side])}return P}
function ocSize(){const el=$('#oc');const cw=cwOf(el),lh=parseFloat(getComputedStyle(el).fontSize)*1.08;OC.asp=cw/lh;OC.W=Math.min(110,colsOf(el));OC.H=Math.max(16,Math.round(OC.W*OC.asp*.74));OC.zb=new Float32Array(OC.W*OC.H);OC.ch=new Uint8Array(OC.W*OC.H);OC.pt=new Uint8Array(OC.W*OC.H)}
function ocRender(){const {W,H,zb,ch,pt}=OC;if(!W)return;zb.fill(0);ch.fill(32);pt.fill(0);
  const cy=Math.cos(OC.yaw),sy=Math.sin(OC.yaw),cp=Math.cos(OC.pitch),sp_=Math.sin(OC.pitch);
  const t=OC.t,breath=1+.05*Math.sin(1.1*t),bob=.08*Math.sin(.9*t);
  const Ln=Math.hypot(-.45,.7,-.55),L0=-.45/Ln,L1=.7/Ln,L2=-.55/Ln;
  const K2=9,K1=.92*W*K2/6.4,K1y=K1*OC.asp,yc=.05;
  let s_=0,k_=0;const plot=(x,y,z,nx,ny,nz,part)=>{
    const X=x*cy+z*sy,Z=-x*sy+z*cy,NX=nx*cy+nz*sy,NZ=-nx*sy+nz*cy;
    const Y2=y*cp-Z*sp_,Z2=y*sp_+Z*cp,NY2=ny*cp-NZ*sp_,NZ2=ny*sp_+NZ*cp;
    const ooz=1/(Z2+K2);const xp=Math.round(W/2+K1*ooz*X),yp=Math.round(H*.5-K1y*ooz*(Y2-yc));
    if(xp<0||xp>=W||yp<0||yp>=H)return;const o=yp*W+xp;if(ooz<=zb[o])return;zb[o]=ooz;
    const lum=Math.max(0,NX*L0+NY2*L1+NZ2*L2);
    ch[o]=part===1?64:(part===2&&ny<-.6&&s_>.15&&s_<.85&&k_%4===0?111:OR.charCodeAt(Math.min(OR.length-1,Math.floor((.08+.92*lum)*(OR.length-.5)))));pt[o]=part===1?1:0};
  const S=STATIC;for(let i=0;i<S.length;i+=7){let y=S[i+1];if(S[i+6]===3)y=1.2+(y-1.2)*breath;plot(S[i],y+bob,S[i+2],S[i+3],S[i+4],S[i+5],S[i+6])}
  const NS=48,NR=10;for(let a=0;a<8;a++){const P=armPath(a,t,NS);for(let k=0;k<=NS;k++){const s=k/NS;s_=s;k_=k;const C=P[k],C2=P[Math.min(NS,k+1)],C0=P[Math.max(0,k-1)];
      let Tx=C2[0]-C0[0],Ty=C2[1]-C0[1],Tz=C2[2]-C0[2];const tl_=Math.hypot(Tx,Ty,Tz)||1;Tx/=tl_;Ty/=tl_;Tz/=tl_;
      let Nx=-Tz,Ny=0,Nz=Tx;let nl=Math.hypot(Nx,Nz);if(nl<1e-3){Nx=1;Nz=0;nl=1}Nx/=nl;Nz/=nl;
      const Bx=Ty*Nz-Tz*Ny,By=Tz*Nx-Tx*Nz,Bz=Tx*Ny-Ty*Nx;const rad=.2*(1-s)*(1-.35*s)+.035;
      for(let m=0;m<NR;m++){const v=2*Math.PI*m/NR,cv=Math.cos(v),sv=Math.sin(v);const nx=cv*Nx+sv*Bx,ny=cv*Ny+sv*By,nz=cv*Nz+sv*Bz;plot(C[0]+rad*nx,C[1]+rad*ny+bob,C[2]+rad*nz,nx,ny,nz,2)}}}
  const body=OC.col%2?'mut':'tt';const ink=new Map();OC.ink.forEach(p=>{const x=Math.round(p.x),y=Math.round(p.y);if(x>=0&&x<W&&y>=0&&y<H)ink.set(y*W+x,p.age<3?'@':p.age<6?'%':p.age<9?'*':'.')});
  const rows=[];for(let y=0;y<H;y++){const cells=[];for(let x=0;x<W;x++){const o=y*W+x;if(ch[o]===32&&ink.has(o))cells.push({ch:ink.get(o),c:'mut'});else cells.push({ch:String.fromCharCode(ch[o]),c:ch[o]===32?'':pt[o]?'tt':body})}rows.push(runs(cells))}
  $('#oc').innerHTML=html(rows)}
function ocFrame(now){OC.raf=0;const dt=Math.min(.05,(now-(OC.last||now))/1000);OC.last=now;
  if(!reduce){OC.t+=dt;if(!OC.drag){OC.yaw+=OC.vel*dt;OC.vel+=(.45-OC.vel)*Math.min(1,dt*1.2)}}
  OC.curl=reduce?OC.curlT:OC.curl+(OC.curlT-OC.curl)*Math.min(1,dt*4);
  OC.ink.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vx*=.9;p.vy*=.9;p.age++});OC.ink=OC.ink.filter(p=>p.age<14);
  ocRender();if(OC.vis&&!document.hidden&&(!reduce||OC.ink.length||Math.abs(OC.curl-OC.curlT)>.01))OC.raf=requestAnimationFrame(ocFrame)}
const ocKick=()=>{if(!OC.raf){OC.last=0;OC.raf=requestAnimationFrame(ocFrame)}};
function squirt(){OC.col++;if(reduce){ocKick();return}const cx=OC.W/2,cy=OC.H*.3;for(let i=0;i<26;i++){const a=Math.random()*Math.PI*2,s=.6+Math.random()*1.6;OC.ink.push({x:cx,y:cy,vx:Math.cos(a)*s*1.8,vy:Math.sin(a)*s,age:0})}ocKick()}
{const el=$('#oc');
  el.addEventListener('pointerdown',e=>{OC.drag={x:e.clientX,y:e.clientY,yaw:OC.yaw,pitch:OC.pitch,lx:e.clientX,lt:performance.now(),moved:false};el.setPointerCapture(e.pointerId)});
  el.addEventListener('pointermove',e=>{const d=OC.drag;if(!d)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;if(Math.abs(dx)+Math.abs(dy)>4)d.moved=true;OC.yaw=d.yaw+dx*.012;OC.pitch=Math.max(-.15,Math.min(.95,d.pitch+dy*.006));const now=performance.now();OC.vel=(e.clientX-d.lx)*.012/Math.max(.008,(now-d.lt)/1000);d.lx=e.clientX;d.lt=now;if(reduce)ocKick()});
  const up=e=>{const d=OC.drag;OC.drag=null;if(d&&!d.moved)squirt();OC.vel=Math.max(-6,Math.min(6,OC.vel))};
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',()=>{OC.drag=null});
  el.addEventListener('pointerenter',()=>{OC.curlT=.6;ocKick()});el.addEventListener('pointerleave',()=>{OC.curlT=0;ocKick()});
  el.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();OC.yaw+=e.key==='ArrowLeft'?-.25:.25;OC.vel=0;ocKick()}else if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();OC.pitch=Math.max(-.15,Math.min(.95,OC.pitch+(e.key==='ArrowUp'?-.1:.1)));ocKick()}else if(e.key==='Enter'||e.key===' '){e.preventDefault();squirt()}});
  $('#inkb').addEventListener('click',squirt);
  new IntersectionObserver(es=>{OC.vis=es[0].isIntersecting;if(OC.vis)ocKick()}).observe(el);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)ocKick()})}

/* ---------- uptime ---------- */
const BORN=new Date(2009,8,30,0,29).getTime(),YR=365.2425*864e5,age=()=>((Date.now()-BORN)/YR).toFixed(reduce?4:8);
setInterval(()=>{const a=age();$$('.up').forEach(e=>e.textContent=a)},reduce?1000:60);

/* ---------- photos: ascii until hover ---------- */
function phBuild(f){const img=f.querySelector('img'),pre=f.querySelector('pre');if(!img.naturalWidth)return;
  const cw=cwOf(pre),lh=parseFloat(getComputedStyle(pre).fontSize);const c=Math.floor(pre.parentElement.clientWidth/cw-.02);const r=Math.round(c*cw/lh);
  const nw=img.naturalWidth,nh=img.naturalHeight,s=Math.min(nw,nh);const [px,py]=(img.dataset.pos||'50% 50%').split(' ').map(v=>parseFloat(v)/100);
  const cv=document.createElement('canvas');cv.width=c;cv.height=r;const x=cv.getContext('2d',{willReadFrequently:true});x.drawImage(img,(nw-s)*px,(nh-s)*py,s,s,0,0,c,r);
  const d=x.getImageData(0,0,c,r).data,g=new Float32Array(c*r);for(let i=0;i<c*r;i++)g[i]=(.299*d[i*4]+.587*d[i*4+1]+.114*d[i*4+2])/255;
  const so=Float32Array.from(g).sort(),lo=so[Math.floor(so.length*.04)],hi=so[Math.floor(so.length*.96)];for(let i=0;i<g.length;i++)g[i]=Math.min(1,Math.max(0,(g[i]-lo)/((hi-lo)||1)));
  img.style.objectPosition=img.dataset.pos||'50% 50%';f._g={g,c,r};phDraw(f);if(pre._seen&&!pre._dec)decode(pre,700)}
function phDraw(f){if(!f._g)return;const {g,c,r}=f._g,dark=isDark();let o='';for(let y=0;y<r;y++){for(let x=0;x<c;x++){const v=dark?g[y*c+x]:1-g[y*c+x];o+=RL[Math.round(v*(RL.length-1))]}o+='\n'}f.querySelector('pre').textContent=o}
$$('.ph').forEach(f=>{const img=f.querySelector('img');if(img.complete)phBuild(f);else img.addEventListener('load',()=>phBuild(f));
  const toggle=()=>{f.classList.toggle('on');f.setAttribute('aria-pressed',f.classList.contains('on'))};
  f.addEventListener('pointerenter',e=>{const b=f.getBoundingClientRect();f.style.setProperty('--x',(e.clientX-b.left)+'px');f.style.setProperty('--y',(e.clientY-b.top)+'px')});
  f.addEventListener('click',e=>{if(e.pointerType!=='mouse')toggle()});
  f.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle()}})});

/* ---------- publications ---------- */
const PAPERS=[
  {p:'6th author',v:'IEEE SANER Main Research Track',st:'(IEEE SANER Acceptance)',t:'DivProof: Lightweight Compile-Time Reasoning for Division by Zero Safety in Kotlin'},
  {p:'1st author',v:'IEEE BigData HS Symposium',t:'Beyond Model Rankings: Auditing EEG Foundation models for motor imagery',h:'https://github.com/kevzho/auditing-foundation-eeg'},
  {p:'3rd author',v:'IEEE BigData: The 2nd Workshop on AI in Big Data Analytics for Healthcare',t:'Sensitivity of Expression-Derived Domains to Analysis Choices in Three Visium Sections'},
  {p:'2nd author',v:'NeurIPS',t:'A Minimal-Pair Test Shows a Spectral Fork Diagnostic Tracks Prompt Surface Form'},
  {p:'1st author',v:'Agent Evaluation Science',t:'Did the Role Fire? Auditing the Manipulation Checks Behind Role-Prompted Multi-Agent Systems'}
];
function papersDraw(){const el=$('#papers-a');const w=colsOf(el);const tg=13,narrow=w<60,tw=narrow?w-4:w-4-tg,pre=narrow?'':sp(tg);const ls=[];
  PAPERS.forEach((p,i)=>{const g='p'+i,first=p.p.startsWith('1st'),tag={t:fit('['+p.p+']',tg),c:'c1'+(first?' tt':''),g};
    if(narrow)ls.push([tag]);
    wrap(p.v,tw).forEach((s,j)=>ls.push([narrow?'':j?pre:tag,{t:s,c:'mut',g}]));if(p.st)ls.push([pre,{t:p.st,c:'c1'}]);
    wrap(p.t+(p.h?' ->':''),tw).forEach(s=>ls.push([pre,p.h?{t:s,h:p.h,g,c:'tt'}:{t:s,g,c:'tt'}]));
    if(i<PAPERS.length-1)ls.push([])});
  el.innerHTML=html(box('',ls,w))}

/* ---------- projects ---------- */
const WORK=[
  {n:'invariantguard',y:'2026',d:'checks patches from ai coding agents for bugs, with evidence.',x:'alpha',l:[['code','https://github.com/kevzho/invariant-guard']]},
  {n:'paradox earth',y:'2026',d:'finds regions where rainfall is drifting under a flat global average, and grades its own evidence.',x:'nasa space apps 2026',l:[['paradoxearth.xyz','https://paradoxearth.xyz/'],['code','https://github.com/kevzho/paradox-earth']]},
  {n:'velvt',y:'2026',d:'my startup. a productivity tool built on vector search.',x:'microsoft for startups + nvidia inception',l:[['getvelvt.com','https://getvelvt.com/']]},
  {n:'ariel',y:'2026',d:'a rescue robot that learns to resize its legs mid-stride.',x:'hackphs 2026',l:[['code','https://github.com/kevzho/ariel'],['devpost','https://devpost.com/software/ariel-i9o8cm']]},
  {n:'multiforecast',y:'2025',d:'predicts the premier league by simulating the season.',x:'1,500+ users · try it below',l:[['live app','https://multiforecast.streamlit.app/'],['code','https://github.com/kevzho/MultiForecast']]},
  {n:'northstar',y:'2025',d:'finds stem programs for students without a college counselor.',x:'400+ students',l:[['northstar.study','https://northstar.study/']]},
  {n:'distance & devotion',y:'2026',d:"how far ncaa women's basketball fans travel to games.",x:'2nd place, iu indy dataviz',l:[['code','https://github.com/kevzho/iu-indy-2026']]}
];
function workDraw(){const els=$$('pre.wk');const multi=els.length>1&&els[0].getBoundingClientRect().top===els[1].getBoundingClientRect().top;
  const built=els.map(el=>{const p=WORK[el.dataset.i],w=colsOf(el),iw=w-4,ls=[];
    wrap(p.d,iw).forEach(s=>ls.push([s]));ls.push([]);wrap('* '+p.x,iw).forEach(s=>ls.push([{t:s,c:'c2 tt'}]));
    const lk=[];p.l.forEach(([t,h],j)=>{if(j)lk.push(' ');lk.push({t:'['+t+' ->]',h})});return {el,w,ls,lk,p}});
  const mx=Math.max(...built.map(b=>b.ls.length));
  built.forEach(b=>{const ls=b.ls.slice();if(multi)while(ls.length<mx)ls.push([]);ls.push([]);ls.push(b.lk);b.el.innerHTML=html(box(b.p.n,ls,b.w,{r:b.p.y}))})}

/* ---------- monte carlo toy ---------- */
const SIM={r:1720,h:[],n:0,sum:0,hi:0},BINS=13,B0=35;
function poi(l){const L=Math.exp(-l);let k=0,p=1;do{k++;p*=Math.random()}while(p>L);return k-1}
function season(r){let p=0;for(let m=0;m<38;m++){const o=1500+(Math.random()*2-1)*170,a=poi(1.35*Math.exp((r-o)/700)),b=poi(1.35*Math.exp((o-r)/700));p+=a>b?3:a===b?1:0}return p}
function simAdd(k){for(let i=0;i<k;i++){const p=season(SIM.r);SIM.h[Math.max(0,Math.min(BINS-1,Math.floor((p-B0)/5)))]++;SIM.n++;SIM.sum+=p;if(p>=70)SIM.hi++}}
function simRun(anim){SIM.h=new Array(BINS).fill(0);SIM.n=SIM.sum=SIM.hi=0;if(!anim||reduce){simAdd(1000);simDraw();return}const st=()=>{simAdd(40);simDraw();if(SIM.n<1000)requestAnimationFrame(st)};st()}
function simDraw(){const el=$('#sim-a');const w=colsOf(el),iw=w-4,lw=8,bw=iw-lw-6;const mx=Math.max(1,...SIM.h);
  const ctl=[{t:'[weaker]',a:'sim-',c:'tt',l:'weaker team, minus 50'},' ',{t:'[stronger]',a:'sim+',c:'tt',l:'stronger team, plus 50'},' ',{t:'[rerun]',a:'simrun',c:'tt'}];const hd=`team strength ${SIM.r}  `;
  const ls=iw>=hd.length+28?[[hd,...ctl]]:[[hd.trimEnd()],ctl];wrap('points in a 38-game season, 1,000 simulated seasons',iw).forEach(x=>ls.push([{t:x,c:'mut'}]));ls.push([]);
  SIM.h.forEach((v,i)=>{const n=Math.round(v/mx*bw);const lab=(i===0?'<40':i===BINS-1?(B0+i*5)+'+':`${B0+i*5}-${B0+i*5+4}`).padEnd(6)+'  ';ls.push([{t:lab,c:'mut'},{t:'#'.repeat(n),c:B0+i*5>=70?'c4':'c1'},v?{t:' '+v,c:'mut'}:''])});
  ls.push([]);wrap(`avg ${(SIM.sum/Math.max(1,SIM.n)).toFixed(0)} pts · 70+ pts in ${Math.round(SIM.hi/Math.max(1,SIM.n)*100)}% of seasons · toy version, not the real model`,iw).forEach(s=>ls.push([{t:s,c:'mut'}]));
  el.innerHTML=html(box('try multiforecast',ls,w,{r:'live'}))}

/* ---------- now (ps) ---------- */
const NOW=[
  {pid:1201,cmd:'salt-lab',org:'uiuc',c:'',st:[2026,3],b:'leading a study on how citation labels sway ai rankings.'},
  {pid:1388,cmd:'mit-jepa',org:'mit critical data',c:'',st:[2026,5],b:'fusing heart-scan ai models and studying how they fail.',l:[['github','https://github.com/criticaldata']]},
  {pid:1404,cmd:'velvt',org:'my startup, ceo',c:'',st:[2026,3],b:'productivity startup. in microsoft for startups + nvidia inception.',l:[['getvelvt.com','https://getvelvt.com/']]},
  {pid:907,cmd:'mis',org:'tech director',c:'',st:[2025,11],b:'minorities in stem: 40+ chapters, 300k+ students reached.',l:[['minoritiesinstem.org','https://minoritiesinstem.org/']]},
  {pid:1466,cmd:'mathnasium',org:'lead instructor',c:'',b:'lead instructor at mathnasium, teaching math.'},
  {pid:1530,cmd:'self-study',org:'physics, ml, math',c:'',st:[2026,8],b:'teaching myself, in public.',l:[['repo','https://github.com/kevzho/technical-self-study']]},
  {pid:1602,cmd:'college-apps',org:'senior year',c:'',st:[2026,8],stat:'D',b:'dying. (D means stuck and can\'t be interrupted.)'}
];
let psOpen=new Set();
/* each line: [sign, key, text, link]. '@' starts a hunk. '-' = how it was a year ago, '+' = now, ' ' = unchanged */
const DIFF=[
  ['@','research'],
  ['+','salt-lab','lead at salt lab, uiuc: how citation labels sway ai rankings.'],
  ['+','mit-jepa','mit critical data: heart-scan ai models, and how they fail.','https://github.com/criticaldata'],
  ['+','agent-evals','how to evaluate ai agents: benchmarks and rl environments.'],
  ['-','divproof','submitted to ieee saner.'],
  ['+','divproof','accepted at ieee saner.'],
  ['@','building'],
  ['+','velvt','my startup, ceo. microsoft for startups + nvidia inception.','https://getvelvt.com/'],
  ['+','paradox-earth','nasa space apps 2026: rainfall trends under a flat average.','https://paradoxearth.xyz/'],
  ['-','multiforecast','1,000 users.'],
  ['+','multiforecast','1,500+ users.','https://multiforecast.streamlit.app/'],
  ['@','leading + teaching'],
  [' ','mis','tech director, minorities in stem. 40+ chapters, 300k+ students.','https://minoritiesinstem.org/'],
  ['+','mathnasium','lead instructor, teaching math.'],
  ['@','life'],
  ['-','grade','junior.'],
  ['+','grade','senior. college apps: stuck in state D.'],
  ['+','self-study','physics, ml, math, in public.','https://github.com/kevzho/technical-self-study']];
function psDraw(){const el=$('#ps-a');const w=colsOf(el),iw=w-4;const M=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
  const now=new Date(),then=new Date(now.getFullYear()-1,now.getMonth(),1),fd=d=>M[d.getMonth()]+' '+d.getFullYear();
  const nw=iw>=46?15:0,tw=iw-2-nw;let add=0,del=0;
  const ls=[[{t:'+ new since '+fd(then),c:'add'},'   ',{t:'- how it was then',c:'rem'},'   ',{t:'  no sign: unchanged',c:'mut'}]];
  DIFF.forEach(([sg,k,txt,h])=>{if(sg==='@'){ls.push([]);ls.push([{t:k,c:'hk tt'}]);return}
    if(sg==='+')add++;if(sg==='-')del++;const cls=sg==='+'?'tt add':sg==='-'?'rem del':'';
    const body=wrap(txt+(h?' ->':''),Math.max(10,tw));
    const linkify=(t,last)=>h&&last&&t.endsWith(' ->')?[{t:t.slice(0,-3),c:cls},' ',{t:'->',h}]:[{t,c:cls}];
    if(nw){body.forEach((t,n)=>ls.push([{t:n?'  ':sg+' ',c:sg==='+'?'tt add':sg==='-'?'tt rem':'mut'},{t:n?' '.repeat(nw):fit(k,nw),c:sg==='+'?'tt add':sg==='-'?'rem':'tt'},...linkify(t,n===body.length-1)]))}
    else{ls.push([{t:sg+' ',c:sg==='+'?'tt add':sg==='-'?'tt rem':'mut'},{t:k,c:sg==='+'?'tt add':sg==='-'?'rem':'tt'}]);body.forEach((t,n)=>ls.push(['  ',...linkify(t,n===body.length-1)]))}});
  el.innerHTML=html(box('what changed this year',ls,w,{r:`${add} new · ${del} changed`}))}

/* ---------- history (git log) ---------- */
const LANES=['research','build','lead','life'];
const LOG=[
  {l:1,d:'nov 2026',t:'built paradox earth, nasa space apps',s:'rainfall trends hidden under a flat global average.',h:'https://paradoxearth.xyz/',head:1},
  {l:3,d:'sep 2026',t:'college apps'},
  {l:0,d:'jun 2026',t:'joined mit critical data',s:'clinical ai and social media + ai groups.'},
  {l:1,d:'apr 2026',t:'co-founded velvt',s:'productivity startup.',h:'https://getvelvt.com/'},
  {l:0,d:'apr 2026',t:'lead at salt lab, uiuc',s:'369k citation passages.'},
  {l:0,d:'feb 2026',t:'led a 6-person brain-signal team',s:'eeg + prosthetics, nyas.'},
  {l:1,d:'2026',t:'multiforecast hit 1,000 users',s:'now 1,500+.',h:'https://multiforecast.streamlit.app/'},
  {l:2,d:'dec 2025',t:'tech director, minorities in stem',s:'40+ chapters.'},
  {l:0,d:'nov 2025',t:'google-sponsored compiler research',s:'became divproof, accepted at ieee saner.'},
  {l:2,d:'may 2025',t:'president, mu alpha theta',s:'50+ members.'},
  {l:3,d:'apr 2024',t:'got 8 chickens',s:'helped build the coop.'},
  {l:2,d:'2024',t:'taught stem at summer camp',s:'30+ kids, math + scratch.'},
  {l:3,d:'sep 2023',t:'started high school'},
  {l:1,d:'2020',t:'scratch: 350k+ views',h:'https://scratch.mit.edu/users/Ziyu3/'},
  {l:3,d:'2009',t:'born.'}
];
const LC=['mut','mut','mut','mut'];
let lf='all',logOpen=new Set([1]);
const hx=s=>{let h=2166136261;for(const ch of s){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return (h>>>0).toString(16).padStart(8,'0').slice(0,7)};
function logDraw(){const el=$('#log-a');const w=colsOf(el),iw=w-4;const last=LANES.map((_,j)=>LOG.reduce((k,e,i)=>e.l===j?i:k,-1));
  const dw=iw>=60?10:0,tw=iw-8-dw;
  const gl=(i,star,dim='')=>LANES.flatMap((_,j)=>[{t:j===star?'*':i<last[j]?'|':' ',c:(j===star?'tt':LC[j])+dim},' ']);
  const ls=[[{t:'one line per area: research · build · lead · life',c:'mut'}],[...gl(-1,-1)]];
  LOG.forEach((e,i)=>{const dim=lf!=='all'&&LANES[e.l]!==lf?' dim':'';const can=!!(e.s||e.h),open=logOpen.has(i);
    const head=[...gl(i,e.l,dim),dw?{t:fit(e.d,dw),c:'mut'+dim}:''];
    const pre=e.head?[{t:'(latest) ',c:'tt hi'+dim}]:[];
    const tws=wrap(e.t,tw-(e.head?9:0));
    tws.forEach((s,j)=>{const lead=j?[...gl(i,-1),sp(dw)]:[...head,...pre];
      const txt=can&&j===0?{a:'log:'+i,x:open,l:`${e.d}: ${e.t}`,kids:[{t:s,c:dim.trim()}]}:{t:s,c:dim.trim()};ls.push([...lead,txt])});
    if(open&&can){const ind=sp(dw);if(!dw)ls.push([...gl(i,-1),ind,{t:e.d,c:'mut'}]);
      if(e.s)wrap(e.s,tw).forEach(s=>ls.push([...gl(i,-1),ind,{t:s,c:'mut'}]));
      if(e.h)ls.push([...gl(i,-1),ind,{t:'[open ->]',h:e.h}]);ls.push([...gl(i,-1)])}});
  el.innerHTML=html(box('timeline',ls,w,{r:LOG.length+' entries'}))}
$('#lf').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;lf=b.dataset.f;$$('#lf [data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));logDraw()});

/* ---------- barbell ---------- */
const LIFTS={bench:245,squat:365,deadlift:405};let lift='deadlift',wt=405,shown=99,ldT=0;
const PL=[[45,7,2,'#','tt'],[35,5,2,'#',''],[25,5,1,'%',''],[10,3,1,'H','mut'],[5,3,1,'H','mut'],[2.5,1,1,':','mut']];
function plates(w){let s=(w-45)/2;const o=[];for(const p of PL)while(s>=p[0]-1e-9){o.push(p);s-=p[0]}return o}
function barDraw(){const el=$('#bar-a');const w=colsOf(el),iw=w-4;const all=plates(wt),ps=all.slice(0,shown);const H=7,mid=3;
  const G=grid(iw,H);const span=all.reduce((n,p)=>n+p[2]+1,0);
  const half=Math.max(4,Math.min(16,Math.floor(iw/2)-span-3));const cL=Math.floor(iw/2)-half,cR=iw-1-cL;
  for(let x=1;x<iw-1;x++)G[mid][x]={ch:(x>cL+2&&x<cR-2&&(x-cL)%2)?'-':'=',c:'mut'};
  G[mid][cL]=G[mid][cR]={ch:'|',c:'tt'};G[mid][0]=G[mid][iw-1]={ch:'o',c:'mut'};
  let xl=cL-1,xr=cR+1;for(const p of ps){const h=p[1],pw=p[2];for(let k=0;k<pw;k++)for(let y=mid-(h-1)/2;y<=mid+(h-1)/2;y++){if(xl-k>=0)G[y][xl-k]={ch:p[3],c:p[4]};if(xr+k<iw)G[y][xr+k]={ch:p[3],c:p[4]}}xl-=pw+1;xr+=pw+1}
  const ls=G.map(runs);ls.push([]);
  ls.push([{t:`${wt} lb`,c:'tt'},{t:fit(` = bar + ${all.length?all.map(p=>p[0]).join(' + '):'nothing'} a side`,iw-String(wt).length-3).trimEnd(),c:'mut'}]);
  const pr=LIFTS[lift];ls.push([{t:fit(wt>pr?`more than kevin's ${pr}. respect.`:wt===pr?`kevin's ${lift} pr.`:`${pr-wt} lb under kevin's pr.`,iw).trimEnd(),c:wt>=pr?'c2':'mut'}]);
  el.innerHTML=html(box('lifts',ls,w,{r:'@kz._lifts'}));el.setAttribute('aria-label',`${lift}: ${wt} pounds loaded`)}
function load(){clearInterval(ldT);if(reduce){shown=99;barDraw();return}shown=0;barDraw();const n=plates(wt).length;ldT=setInterval(()=>{shown++;barDraw();if(shown>=n)clearInterval(ldT)},110)}
$('#lifts').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.l){lift=b.dataset.l;wt=LIFTS[lift];$$('#lifts [data-l]').forEach(x=>x.setAttribute('aria-pressed',x===b));load()}else{wt=Math.max(45,Math.min(585,wt+ +b.dataset.d));shown=99;barDraw()}});

/* ---------- piano ---------- */
const WH=['C4','D4','E4','F4','G4','A4','B4','C5','D5','E5'],WK='asdfghjkl;',BL={0:['C#4','w'],1:['D#4','e'],3:['F#4','t'],4:['G#4','y'],5:['A#4','u'],7:['C#5','o'],8:['D#5','p']};
const KEYMAP={};WH.forEach((n,i)=>KEYMAP[WK[i]]=n);Object.values(BL).forEach(([n,k])=>KEYMAP[k]=n);
const SEMI={C:0,'C#':1,D:2,'D#':3,E:4,F:5,'F#':6,G:7,'G#':8,A:9,'A#':10,B:11};
const freq=n=>440*2**((SEMI[n.slice(0,-1)]+12*(+n.slice(-1)+1)-69)/12);
let AC=null;
function tone(f){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const t=AC.currentTime,o=AC.createOscillator(),o2=AC.createOscillator(),g=AC.createGain();o.type='triangle';o2.type='sine';o.frequency.value=f;o2.frequency.value=f*2;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.22,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+1.3);o.connect(g);o2.connect(g);g.connect(AC.destination);o.start(t);o2.start(t);o.stop(t+1.4);o2.stop(t+1.4)}catch(e){}}
function piDraw(){const el=$('#pi-a');const w=colsOf(el),iw=w-4;let kw=5,n=10;if(n*kw+1>iw)kw=4;if(n*kw+1>iw)n=Math.max(5,Math.floor((iw-1)/kw));const tw=n*kw+1,off=Math.floor((iw-tw)/2);
  const ls=[];const cellRow=row=>{const cells=[];for(let x=0;x<tw;x++){const wi=Math.floor(x/kw),wn=x%kw;let ch=' ',k=null,c='wk';
      if(row===5)ch=wn===0||x===tw-1?'+':'-';
      else if(row<3&&wn===kw-1&&BL[wi]&&wi<n-1){ch='#';k=BL[wi][0];c='bk'}
      else if(row<3&&wn<=1&&wi>0&&wi<n&&BL[wi-1]){ch='#';k=BL[wi-1][0];c='bk'}
      else if(wn===0||x===tw-1)ch='|';
      else{k=WH[wi];if(row===4&&wn===Math.floor(kw/2))ch=WK[wi]}
      cells.push([ch,k,c])}
    const parts=[sp(off)];let run=null;const flush=()=>{if(run)parts.push(run.k?{t:run.t,k:run.k,c:run.cc}:{t:run.t,c:'b'})};for(const [ch,k,c] of cells){if(run&&run.k===k&&run.cc===c)run.t+=ch;else{flush();run={t:ch,k,cc:c}}}flush();return parts};
  ls.push([sp(off),B('+'+'-'.repeat(tw-2)+'+')]);for(let r=0;r<6;r++)ls.push(cellRow(r));ls.push([]);
  ls.push([{t:'12+ years',c:'tt'},{t:fit(' · abrsm grade 8 · 3 carnegie hall invites',iw-9).trimEnd(),c:'mut'}]);
  el.innerHTML=html(box('piano',ls,w,{r:'playable'}))}
const NC=n=>'k4';
function press(n){tone(freq(n));const k=NC(n);$$(`#pi-a [data-k="${n}"]`).forEach(s=>s.classList.add('on',k));setTimeout(()=>$$(`#pi-a [data-k="${n}"]`).forEach(s=>s.classList.remove('on',k)),220)}
let armed=false;const pi=$('#pi-a');const pist=t=>$('#pist').textContent=t;
pi.addEventListener('pointerdown',e=>{const k=e.target.closest('[data-k]');if(k){e.preventDefault();press(k.dataset.k)}});
pi.addEventListener('pointerenter',()=>{armed=true;pist('keys on: a–; and w e t y u o p')});
pi.addEventListener('pointerleave',()=>{if(document.activeElement!==pi){armed=false;pist('focus or hover, then type a–;')}});
pi.addEventListener('focus',()=>{armed=true;pist('keys on: a–; and w e t y u o p')});
pi.addEventListener('blur',()=>{armed=false;pist('focus or hover, then type a–;')});
const ODE='E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4 D4 D4'.split(' ');
function ode(){ODE.forEach((n,i)=>setTimeout(()=>press(n),i*300+(i>12?120:0)))}
$('#ode').addEventListener('click',ode);

/* ---------- chickens ---------- */
const CK=Array.from({length:8},(_,i)=>({x:9+i*4,d:i%2?1:-1,hop:0,say:0,msg:'bawk',c:''}));let SEEDS=[],CKW=40,ckVis=false,ckT=0;
function ckDraw(){const el=$('#ck-a');const w=colsOf(el),iw=w-4;CKW=iw;const G=grid(iw,4);
  ['  /\\  ',' /  \\ ',' |[]| '].forEach((s,y)=>put(G,0,y,s,y?'':'c3'));
  SEEDS.forEach(s=>put(G,s,2,',','c3 tt'));
  CK.forEach(c=>{c.x=Math.max(7,Math.min(iw-4,c.x));const y=c.hop?1:2;put(G,c.x,y,c.d>0?'(o>':'<o)',c.c);if(c.say)put(G,c.x,y-1,c.msg,'tt')});
  for(let x=0;x<iw;x++)G[3][x]={ch:x>=6&&x%7===3?'"':'_',c:x>=6&&x%7===3?'c2':'mut'};
  const ls=G.map(runs);ls.push([]);ls.push([{t:'8 chickens',c:'tt'},{t:iw>=46?' · since 2024 · helped build the coop':' · since 2024',c:'mut'}]);
  el.innerHTML=html(box('the coop',ls,w,{r:'8/8 here'}))}
function ckTick(){for(const c of CK){if(c.hop)c.hop--;if(c.say)c.say--;
    if(SEEDS.length){let best=SEEDS[0];for(const s of SEEDS)if(Math.abs(s-c.x-1)<Math.abs(best-c.x-1))best=s;const dx=best-(c.x+1);if(Math.abs(dx)<=1){SEEDS.splice(SEEDS.indexOf(best),1);c.say=3;c.msg='peck'}else{c.d=Math.sign(dx);c.x+=c.d}}
    else{const r=Math.random();if(r<.1)c.d*=-1;else if(r<.4)c.x+=c.d}}ckDraw()}
function ckRun(){clearInterval(ckT);if(ckVis&&!reduce)ckT=setInterval(ckTick,190)}
new IntersectionObserver(es=>{ckVis=es[0].isIntersecting;ckRun()}).observe($('#ck-a'));
$('#ck-a').addEventListener('click',e=>{const b=e.currentTarget.getBoundingClientRect();const col=Math.floor((e.clientX-b.left)/CW)-2;let hit=false;CK.forEach(c=>{if(Math.abs(c.x+1-col)<=2){c.hop=2;c.say=4;c.msg='bawk';hit=true}});if(!hit)SEEDS.push(Math.max(7,Math.min(CKW-2,col)));ckDraw()});
function scatter(){for(let i=0;i<6;i++)SEEDS.push(7+Math.floor(Math.random()*(CKW-9)));if(reduce)CK.forEach(c=>{c.say=4;c.msg='peck'});ckDraw()}
$('#feed').addEventListener('click',scatter);
$('#poke').addEventListener('click',()=>{const c=CK[Math.floor(Math.random()*CK.length)];c.hop=2;c.say=4;c.msg='bawk';ckDraw()});

/* ---------- misc ---------- */
function miscDraw(){const el=$('#misc-a');const w=colsOf(el),kw=10;const ls=[];
  [['typing','140+ wpm'],['soccer','varsity'],['reading','beloved, crime and punishment'],['books','mysteries. send recs.'],['music','nujabes, mf doom, kings of leon'],['food','sushi, always']].forEach(([k,v])=>ls.push(...kv(k,v,w,kw,'mut')));
  el.innerHTML=html(box('also',ls,w))}

/* ---------- writing ---------- */
// pieces, verbatim. add more as {t:'title',k:'poem'|'essay',body:'text'}. optional: d:'mon d', em:[lines to set in italics]
const WRITING=[
  {t:"a set of footprints",k:"poem",d:"dec 15",body:"the leather chafes\nthe insides of our thighs\nthe straps bite into\nthe hollows of our backs\n\nthe last of the conifers\nnow scattered well below us\n\nwe have already been branded\nby the burn of the cold\nour eyelashes rimmed by\nthe crust of the frost\nand our fingers lock\naround the handles of our axes\n\nand as each pick gouges the ice\nand as each step tests my footing\nwe begin to count our breaths\ninstead of our steps\n\nthen the snowpack gives out\nand we fall\ndown\ndown\ndown to the ground\ncrumpled in the snow\neyes straining at \nthe indifferent heaven\n\nfor the first time \nsince the trees disappeared\nthere is nothing in my hands\n\nbut another hand reaches for mine\nit’s trembling\nso i take it\nsweeping away the crystals\nfrom my cheeks\n\nand i wrap my fingers\naround my axe\nback into the conifers\nback into the burning cold\n\ni count my steps again\n\nthis time, as i look back\ni count only one set\nof footprints in the snow"},
  {t:"bitter melon",k:"poem",d:"nov 27",body:"i spit the crescented green\nits bitterness settling into\nthe crevices of my tongue\n\nacross the table\nmy mom fishes another crescent\nmoving her wooden chopsticks \nfrom the porcelain to my bowl\nand the few grains of jasmine rice\nbarely cover up the acrid aftertaste\n\nonly on sundays\ndo i suffer the wrath of bitter melon\n\nbut the dining chairs grow smaller\nand my feet can touch the floor\nand the milk stains disappear\nfrom the corners of my mouth\n\nonly on sundays\ndoes the bitterness return\n\nfor a period, i wondered how many sundays\nremain between now and a kitchen of my own\ntonight, there are no chopsticks\nthere is no milk\n\ni’ll cut some of those green crescents tonight\nand rinse them under the faucet\nbut they aren’t quite as bitter\nas I remember\n\nno, mom\ni never learned how to love the taste\nonly the sundays that came with it"},
  {t:"timeless window",k:"poem",d:"nov 22",body:"sometimes i feel like\ni stare through a window \nback into my past\n\nthe soulfullness in the sun\nthe poorly-drawn turkey hand\nthe cushiness in the wind\nnothing but a low hum\n\nand the brown mulch\nrises over my bare toes\nand there i see it\n\nthe guffaws of recreation\nthe incense of popsicles\nthe prickling of verdant grass\nan enveloping sensation\n\nthen through the halls\na backpack worn by a kid\nhair drenched in sweat\n\nthe keychain jingles\nthe sprinting hastens\nthe arms, flailing now\n\nand he was smiling,\nrapturous in the thrill\nof being himself"},
  {t:"oh, lavender",k:"poem",d:"dec 25",em:["oh, lavender","oh, lavender."],body:"oh, lavender\n\nhe’s slumping\nhis pitch-black coffee\nspills from a loose grip\n\nbranding his palm\nblotching his skin\nreddening his thumb\nnothing.\n\nthe scalding liquid\nonly tingles his throat\n\nyesterday?\ntoday?\ntomorrow?\nindistinguishable\nthe world, seen\nbut only\nmuddled\nincoherent\n\noh, lavender.\nhe doesn’t understand.\nthe lavender still lingers\non the sweater\nthat she once wore\n\nthe daisies and tulips\nnot withered just yet\n\nbut the empty chair\nwhere her laughter once sat\nthe room fills\nwith vacant silence\n\nhe sits at the dinner table\nhis eyes, once shallow\nnow water-well deep"}
];
let wrOpen=new Set();
function wrDraw(){const el=$('#wr-a');const w=colsOf(el),iw=w-4;const ls=[];
  if(!WRITING.length){ls.push([{t:'total 0',c:'mut'}]);ls.push([]);wrap("nothing here yet. poems and essays go up once they're good enough.",iw).forEach(x=>ls.push([x]));ls.push([]);ls.push([{t:'try: ',c:'mut'},{t:'fortune',c:'c1'},{t:' in the command line while you wait.',c:'mut'}])}
  else WRITING.forEach((p,i)=>{const open=wrOpen.has(i),lines=String(p.body).split('\n');const head=(open?'v ':'> ')+p.t,room=Math.max(0,iw-head.length),dt=p.d?' · '+p.d:'',full='  '+p.k+' · '+lines.length+' lines'+dt,meta=full.length<=room?full:'  '+p.k+dt;ls.push([{a:'wr:'+i,x:open,l:(open?'close ':'read ')+p.t,kids:[{t:head,c:'tt'}]},{t:fit(meta,room).trimEnd(),c:'mut'}]);
    if(open){ls.push([]);lines.forEach(l=>wrap(l.trim()?l:' ',iw-4).forEach(x=>ls.push(['    ',p.em&&p.em.includes(l)?{t:x,c:'it'}:x])));ls.push([])}else if(iw>40)ls.push([{t:fit('  "'+lines[0]+' ..."',iw).trimEnd(),c:'mut'+(p.em&&p.em.includes(lines[0])?' it':'')}]);if(i<WRITING.length-1)ls.push([])});
  el.innerHTML=html(box('$ ls ~/writing',ls,w,{r:WRITING.length+' poems'}))}

/* ---------- contact ---------- */
function ctDraw(){const el=$('#ct-a');const w=colsOf(el),iw=w-4,kw=11;const ls=[];
  wrap('want to build, research, or just talk? email me.',iw).forEach(s=>ls.push([{t:s,c:'tt'}]));ls.push([]);
  const row=(k,v)=>ls.push([{t:k.padEnd(kw),c:'mut'},...v]);
  if(iw>=kw+EMAIL.length+7)row('email',[{t:EMAIL,h:'mailto:'+EMAIL},' ',{t:'[copy]',a:'copy',c:'tt',l:'copy email address'}]);
  else{row('email',[]);ls.push([{t:fit(EMAIL,iw).trimEnd(),h:'mailto:'+EMAIL}]);ls.push([{t:'[copy]',a:'copy',c:'tt',l:'copy email address'}])}
  row('resume',[{t:'resume.pdf',h:RESUME}]);
  [['github','github.com/kevzho','https://github.com/kevzho'],['linkedin','in/k-zh0u','https://www.linkedin.com/in/k-zh0u/'],['leetcode','kevin_zhou33','https://leetcode.com/u/kevin_zhou33/'],['codeforces','kevin_zhou33','https://codeforces.com/profile/kevin_zhou33'],['instagram','@kev.zhou09','https://www.instagram.com/kev.zhou09/'],['lifting','@kz._lifts','https://www.instagram.com/kz._lifts/']].forEach(([k,t,h])=>row(k,[{t:fit(t,iw-kw).trimEnd(),h}]));
  el.innerHTML=html(box('$ mail kevin',ls,w,{}))}

/* ---------- footer ---------- */
function ftDraw(){}

/* ---------- copy ---------- */
async function copyEmail(){print(['copying '+EMAIL+' ...']);let ok=false;try{await navigator.clipboard.writeText(EMAIL);ok=true}catch(e){}print([ok?'copied '+EMAIL:'clipboard blocked here. address: '+EMAIL])}

/* ---------- delegated pre buttons + group hover ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('pre [data-a]');if(!b)return;const a=b.dataset.a;
  if(a==='copy')copyEmail();
  else if(a.startsWith('sim')){if(a==='sim-')SIM.r=Math.max(1350,SIM.r-50);if(a==='sim+')SIM.r=Math.min(1950,SIM.r+50);simRun(true);$(`#sim-a [data-a="${a}"]`)?.focus();const re=()=>{if(SIM.n<1000)return requestAnimationFrame(re);$(`#sim-a [data-a="${a}"]`)?.focus()};re()}
  else if(a.startsWith('ps:')){const id=+a.slice(3);psOpen.has(id)?psOpen.delete(id):psOpen.add(id);psDraw();$(`#ps-a [data-a="ps:${id}"]`)?.focus()}
  else if(a.startsWith('wr:')){const i=+a.slice(3);wrOpen.has(i)?wrOpen.delete(i):wrOpen.add(i);wrDraw();$(`#wr-a [data-a="wr:${i}"]`)?.focus()}
  else if(a.startsWith('log:')){const i=+a.slice(4);logOpen.has(i)?logOpen.delete(i):logOpen.add(i);logDraw();$(`#log-a [data-a="log:${i}"]`)?.focus()}});

/* ---------- commands drive everything: links and keys type a command, then run it ---------- */
const CDN={top:'home',work:'work',log:'now',records:'fun',writing:'writing'};
const GUIDE={
  top:[['/tour','a guided walk, one command at a time'],['/menu','every page in plain words'],['/email','copy kevin\'s email'],['/work','go to the next page']],
  work:[['/paper 2','print one paper in full'],['/sim 1800','simulate a stronger team'],['/open paradox','open a project in a new tab'],['/now','next page']],
  log:[['/changes','what changed this year'],['/timeline','kevin\'s timeline'],['/fun','next page']],
  records:[['/feed','feed the chickens'],['/lift squat','load the bar'],['/play','ode to joy on the piano'],['/writing','next page']],
  writing:[['/poem 1','print a poem'],['/fortune','a line to think about'],['/home','back home']]};
const TOUR=[
  ['/menu','every command starts with /. /menu shows every page.',/^menu$/],
  ['/work','a page name takes you there. go to work.',/^(work|cd work\/?)$/],
  ['/paper 2','/paper prints a paper. print the second one.',/^(paper 2|cat paper 2)$/],
  ['/sim 1800','/sim runs the season simulator with a team rating.',/^sim \d+$/],
  ['/now','next page: what kevin is doing now.',/^(now|cd now\/?)$/],
  ['/fun','now the fun page.',/^(fun|cd fun\/?)$/],
  ['/feed','some commands do things. feed the chickens.',/^feed$/],
  ['/help','last one: /help lists every command. you are done.',/^help$/]];
let TS=-1,typing=0;
function guideDraw(){const g=$('#guide');if(!g)return;let lb,items;
  if(TS>=0){const st=TOUR[TS];g.classList.add('tour');lb=`tour ${TS+1}/${TOUR.length}: ${esc(st[1])} type it, or click`;items=[[st[0],'run it for me']]}
  else{g.classList.remove('tour');lb='click to try';items=GUIDE[PG]||GUIDE.top}
  g.innerHTML=`<span class="lb">${lb}</span>`+items.map(([c,d])=>`<button type="button" data-run="${esc(c)}" data-d="${esc(d)}" title="${esc(descOf(c)||d)}">${esc(c)}</button>`).join('')+`<span class="ds" aria-hidden="true">${esc(dsHold=TS>=0?'':'hover a command to see what it does')}</span>`+(TS>=0?'<button type="button" data-run="/tour off" data-d="stop the tour">/tour off</button>':'');
  ci.placeholder=TS>=0?`type: ${TOUR[TS][0]}`:`type a / command (try ${items[0][0]})`}
$('#guide').addEventListener('click',e=>{const b=e.target.closest('[data-run]');if(b)runCmd(b.dataset.run)});
document.addEventListener('input',e=>{if(e.target&&e.target.id==='ci')suggest()});
function runCmd(cmd,speed){if(typing){clearInterval(typing);typing=0}const fast=speed||26;const done=()=>{typing=0;$('#cf').requestSubmit()};
  if(reduce){ci.value=cmd;done();return}let n=0;ci.value='';typing=setInterval(()=>{n++;ci.value=cmd.slice(0,n);if(n>=cmd.length){clearInterval(typing);setTimeout(done,120)}},fast)}
function tourCheck(raw){if(TS<0)return;const st=TOUR[TS];if(!st[2].test(raw))return;TS++;
  if(TS>=TOUR.length){TS=-1;setTimeout(()=>{print(['tour done. the basics:','  /home /work /now /fun /writing   go to a page','  /paper 1  /poem 1  /email  /help','the row below always suggests what to try next.']);guideDraw()},700);return}
  setTimeout(guideDraw,60)}

/* ---------- what each command does, in plain words ---------- */
const DESC={home:'go to the home page',work:'kevin\'s papers and projects',now:'what kevin is doing now, and his timeline',fun:'photos, lifts, piano, chickens',writing:'kevin\'s poems',
  about:'show the about-me',paper:'show one paper. try /paper 1 to /paper 5',poem:'show one poem. try /poem 1 to /poem 4',resume:'open kevin\'s resume',timeline:'jump to kevin\'s timeline',changes:'what changed for kevin this year',
  email:'copy kevin\'s email address',sim:'run the soccer season simulator. try /sim 1800',feed:'feed the chickens',play:'play ode to joy on the piano',lift:'load the barbell. try /lift squat',spin:'spin the octopus',ink:'make the octopus squirt ink',
  menu:'list every page',tour:'a step-by-step walk through the commands',help:'every command, with what it does',what:'explain any command. try /what feed',search:'find a word on the site. try /search kotlin',open:'open a link. try /open github',keys:'turn keyboard shortcuts on or off',theme:'switch light or dark. try /theme light',clear:'close the output box',
  donut:'a spinning 45 lb plate. it is not a donut',plate:'a spinning 45 lb plate',rain:'rain that drifts apart while the global average stays flat (paradox earth)',fortune:'a random line from kevin\'s poems',neofetch:'a quick summary of kevin',hire:'try it and see'};
DESC.theme='switch between light and dark mode';DESC.light='light mode';DESC.dark='dark mode';
function setTheme(m){const r=document.documentElement;if(m==='light'||m==='dark')r.dataset.theme=m;else delete r.dataset.theme;try{localStorage.setItem('kztheme',m==='light'||m==='dark'?m:'auto')}catch(e){}themeSync()}
function themeSync(){const b=$('#thm');if(b)b.textContent=isDark()?'[ light ]':'[ dark ]';$$('.ph').forEach(f=>{try{phDraw(f)}catch(e){}})}
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',themeSync);
setTimeout(()=>{$('#thm').addEventListener('click',()=>runCmd('/theme',8));themeSync()},0);
const descOf=c=>{const k=String(c||'').replace(/^\/+/,'').split(/\s+/)[0];if(k==='theme')return isDark()?'switch to light mode':'switch to dark mode';return DESC[k]||''};
/* hovering or focusing anything that runs a command shows what it does in the row above the input */
let dsHold='';
function dsShow(t){const ds=$('#guide .ds');if(ds)ds.textContent=t?'-> '+t:dsHold}
document.addEventListener('pointerover',e=>{const b=e.target.closest&&e.target.closest('[data-run]');if(b)dsShow(descOf(b.dataset.run))});
document.addEventListener('pointerout',e=>{const b=e.target.closest&&e.target.closest('[data-run]');if(b&&!b.contains(e.relatedTarget))dsShow('')});
document.addEventListener('focusin',e=>{const b=e.target.closest&&e.target.closest('[data-run]');if(b)dsShow(descOf(b.dataset.run))});
/* while typing: matching commands, with what the first one does */
function suggest(){const v=ci.value.replace(/^\/+/,'').toLowerCase();if(!v){guideDraw();return}const w=v.split(/\s+/)[0],g=$('#guide');
  const m=Object.keys(DESC).filter(k=>k.startsWith(w)).slice(0,6);g.classList.remove('tour');
  if(!m.length){g.innerHTML=`<span class="lb">no command starts with /${esc(w)}.</span><button type="button" data-run="/help">/help</button><span class="ds">-> see every command</span>`;return}
  const exact=DESC[w];dsHold=exact?'press enter: '+DESC[w]:'-> '+DESC[m[0]];
  g.innerHTML=`<span class="lb">${exact?'':'matches'}</span>`+m.map(k=>`<button type="button" data-run="/${k}" title="${esc(DESC[k])}">/${k}</button>`).join('')+`<span class="ds">${esc(dsHold)}</span>`}

/* ---------- typed words press the egg buttons (works from any page) ---------- */
const EGG={ink:'#inkb',spin:'#spinb',bench:'#lifts [data-w=bench]',squat:'#lifts [data-w=squat]',deadlift:'#lifts [data-w=deadlift]',minus:'#lifts [data-w=minus]',plus:'#lifts [data-w=plus]',ode:'#ode',feed:'#feed',poke:'#poke',weaker:'#sim-a [data-a="sim-"]',stronger:'#sim-a [data-a="sim+"]',rerun:'#sim-a [data-a="simrun"]',copy:'#ct-a [data-a="copy"]'};
let TB='',TBt=0;
function tbShow(t){const sp=$('#sp');if(!sp)return;sp.classList.toggle('t',!!t);if(!t){spDraw();return}sp.innerHTML=t}
function typeKey(k){TB=(TB+k).slice(-10);clearTimeout(TBt);TBt=setTimeout(()=>{TB='';tbShow('')},1500);
  const w=Object.keys(EGG).find(w=>TB.endsWith(w));
  if(!w){const part=Object.keys(EGG).map(w=>{for(let n=Math.min(w.length-1,TB.length);n>0;n--)if(w.startsWith(TB.slice(-n)))return TB.slice(-n);return ''}).sort((a,b)=>b.length-a.length)[0];
    if(part){tbShow('typing <b>'+esc(part)+'</b>_');return true}tbShow('');return false}
  TB='';tbShow('pressed <b>['+w+']</b>');$('#tblive').textContent='pressed '+w;clearTimeout(TBt);TBt=setTimeout(()=>tbShow(''),1400);
  const sel=EGG[w],b=$(sel);if(!b)return true;const pg=b.closest('.pg')?.id;
  const run=()=>{const el=$(sel);if(!el)return;const box=el.closest('.g2>div,.octo,#sim-a,#ct-a')||el;const r=box.getBoundingClientRect();const vis=r.top>=50&&r.bottom<=innerHeight-60;
    const fire=()=>{const e2=$(sel);if(!e2)return;e2.classList.add('kb');setTimeout(()=>e2.classList.remove('kb'),420);e2.click()};
    if(vis)fire();else{box.scrollIntoView({block:'center',behavior:reduce?'instant':'smooth'});setTimeout(fire,reduce?0:420)}};
  if(pg&&pg!==PG)go(pg,run);else run();return true}
$('#spinb').addEventListener('click',()=>CMDS.spin());

/* ---------- command line ---------- */
const out=$('#out'),ci=$('#ci'),cx=$('#cx');let hist=[],hi=0;
let outAnim=0;const stopAnim=()=>{if(outAnim){clearInterval(outAnim);outAnim=0}out.classList.remove('anim')};
function print(lines){stopAnim();out.dataset.k='';out.hidden=false;cx.hidden=false;out.textContent=lines.join('\n');out.scrollTop=0;setTimeout(()=>window.moreSync&&moreSync(),0)}
function printH(h){stopAnim();out.dataset.k='';out.hidden=false;cx.hidden=false;out.innerHTML=h;out.scrollTop=0;moreSync()}
/* the output box scrolls with up/down; a hint shows while there is more to see */
function moreSync(){let m=$('#omore');if(!m){m=document.createElement('span');m.id='omore';m.setAttribute('aria-hidden','true');out.after(m);out.addEventListener('scroll',moreSync,{passive:true})}
  const can=!out.hidden&&out.scrollHeight>out.clientHeight+2,top=out.scrollTop<2,end=out.scrollTop+out.clientHeight>=out.scrollHeight-2;
  m.hidden=!can;if(can)m.textContent=end?'↑ scroll up · esc closes':top?'↓ more below (use ↑ ↓ to scroll)':'↑ ↓ to scroll'}
function outScroll(d){if(out.hidden||out.scrollHeight<=out.clientHeight+2)return false;
  if(d>0&&out.scrollTop+out.clientHeight>=out.scrollHeight-2)return false;if(d<0&&out.scrollTop<2)return false;
  out.scrollTop+=d*Math.round(out.clientHeight*.35);setTimeout(moreSync,60);return true}
const MENU=[['top','0','home','who kevin is, email, resume'],['work','1','work','5 papers + 7 projects'],['log','2','now','what i do now + my timeline'],['records','3','fun','photos, lifts, piano, chickens'],['writing','4','writing','4 poems']];
function menu(){printH('<span class="m">pages. click one, or press its number.</span>\n\n'+MENU.map(([id,n,name,d])=>` <span class="m">${n}</span>  <button type="button" data-run="/${CDN[id]}">${('/'+CDN[id]).padEnd(13)}</button> <span class="m">${d}</span>${id===PG?'  <span class="m">&lt;- you are here</span>':''}`).join('\n')+'\n\n<span class="m">new to terminals?</span> <button type="button" data-run="/tour">take the tour</button><span class="m">  ·  or just click anything that looks like [ this ].</span>');out.dataset.k='menu'}
function closeOut(){const om=$('#omore');if(om)om.hidden=true;stopAnim();out.hidden=true;cx.hidden=true}
function animate(fn,ms,dur){stopAnim();out.hidden=false;cx.hidden=false;out.classList.add('anim');let t=0;const step=()=>{out.textContent=fn(t);t+=ms/1000};step();if(reduce)return;const t0=Date.now();outAnim=setInterval(()=>{step();if(Date.now()-t0>dur){stopAnim();out.textContent+='\n(done. esc to close)'}},ms)}
const GLY={'4':['1.1','1.1','111','..1','..1'],'5':['111','1..','111','..1','111'],'L':['1..','1..','1..','1..','111'],'B':['11.','1.1','11.','1.1','11.']};
function stamp(x,y){/* "45" across the top of the face, "LB" across the bottom; returns true where the letters are */
  const cell=(word,cx,cy)=>{const gx=Math.floor((x-cx)/.24),gy=Math.floor((y-cy)/.24);if(gy<0||gy>4)return false;const k=Math.floor(gx/4),c=gx%4;if(gx<0||k>=word.length||c===3)return false;return GLY[word[k]][gy][c]==='1'};
  return cell('45',-.9,-1.75)||cell('LB',-.9,.6)}
function donut(t){/* kept under its old name so animate() and old links still work */
  const W=Math.min(64,Math.floor(out.clientWidth/(CW*10/FS))||64),H=22,b=new Array(W*H).fill(' '),z=new Float32Array(W*H);
  const A=t*1.3,cA=Math.cos(A),sA=Math.sin(A),T=.35,cT=Math.cos(T),sT=Math.sin(T),L=[0,.55,-.83];
  const put=(x,y,zz,nx,ny,nz,mark)=>{/* yaw then tilt */
    let X=x*cA+zz*sA,Z=-x*sA+zz*cA,Y=y;let Y2=Y*cT-Z*sT,Z2=Y*sT+Z*cT;let NX=nx*cA+nz*sA,NZ=-nx*sA+nz*cA,NY=ny;let NY2=NY*cT-NZ*sT,NZ2=NY*sT+NZ*cT;
    const D=1/(Z2+6),px=0|(W/2+W*.9*D*X),py=0|(H/2+H*1.55*D*Y2),o=px+W*py;if(py<0||py>=H||px<0||px>=W||D<=z[o])return;
    const lum=Math.min(1,.1+.62*Math.abs(NZ2)+.3*Math.max(0,-NY2)+.12*Math.max(0,NX));z[o]=D;b[o]=mark&&Math.abs(NZ2)>.35?' ':'.,-~:;=!*#$@'[Math.min(11,0|(lum*11.9))]};
  for(let r=.55;r<=2;r+=.035)for(let a=0;a<6.283;a+=.02/r){const x=r*Math.cos(a),y=r*Math.sin(a);put(x,y,.22,0,0,1,stamp(x,y));put(x,y,-.22,0,0,-1,false)}
  for(let a=0;a<6.283;a+=.012)for(let d=-.22;d<=.22;d+=.06){const c=Math.cos(a),s2=Math.sin(a);put(2*c,2*s2,d,c,s2,0,false);put(.55*c,.55*s2,d,-c,-s2,0,false)}
  let o='';for(let y=0;y<H;y++)o+=b.slice(y*W,y*W+W).join('')+'\n';
  return o+'not a donut. a 45 lb plate.\nkevin\'s 405 deadlift = the bar + 8 of these.  try /lift deadlift'}

let rainCols=null;function rain(t){const W=Math.min(88,Math.floor(out.clientWidth/(CW*10/FS))||72),H=16,half=W>>1,yr=Math.min(30,Math.floor(t*4));
  const k=yr/30,wet=1+.8*k,dry=1-.8*k;/* west gets wetter, east gets drier; their average stays 1.0 */
  if(!rainCols||rainCols.length!==W)rainCols=Array.from({length:W},(_,x)=>({x,y:-Math.random()*H,v:.5+Math.random()*.6,on:Math.random()}));
  const g=Array.from({length:H},()=>new Array(W).fill(' '));
  rainCols.forEach(c=>{const rate=(c.x<half?wet:dry)*.5;c.y+=c.v;if(c.y>H){c.y=-Math.random()*4;c.on=Math.random()}if(c.on>rate)return;
    const y=Math.floor(c.y);if(y>=0&&y<H)g[y][c.x]=c.x<half?'/':'|';if(y-1>=0&&y-1<H)g[y-1][c.x]=c.x<half?'/':'\''});
  for(let x=0;x<W;x++){g[H-1][x]=x===half?'|':'_'}
  const bar=v=>'#'.repeat(Math.round(v*10)).padEnd(18);
  return [`year ${String(1990+yr)}   ${'west'.padEnd(half-12)}east`,...g.map(r=>r.join('')),
    `west  ${bar(wet)} ${wet.toFixed(2)}x`,`east  ${bar(dry)} ${dry.toFixed(2)}x`,`world ${bar((wet+dry)/2)} ${((wet+dry)/2).toFixed(2)}x  <- flat. that's the paradox.`,'',
    'a cartoon of paradox earth: a flat global average can hide regions drifting apart.  /open paradox'].join('\n')}

const OCTO_SM=['   .-""-.  ','  / o  o \\ ','  \\  __  / ','  /|/||\\|\\ ',' / / || \\ \\'];
const LINKS={github:'https://github.com/kevzho',linkedin:'https://www.linkedin.com/in/k-zh0u/',resume:RESUME,leetcode:'https://leetcode.com/u/kevin_zhou33/',codeforces:'https://codeforces.com/profile/kevin_zhou33',instagram:'https://www.instagram.com/kev.zhou09/',lifts:'https://www.instagram.com/kz._lifts/',multiforecast:'https://multiforecast.streamlit.app/',paradox:'https://paradoxearth.xyz/','paradox-earth':'https://paradoxearth.xyz/',velvt:'https://getvelvt.com/',northstar:'https://northstar.study/',mis:'https://minoritiesinstem.org/',email:'mailto:'+EMAIL};
const FORTUNES=[
  ["we begin to count our breaths\ninstead of our steps","a set of footprints",1],
  ["for the first time \nsince the trees disappeared\nthere is nothing in my hands","a set of footprints",1],
  ["i count my steps again","a set of footprints",1],
  ["only on sundays\ndo i suffer the wrath of bitter melon","bitter melon",2],
  ["i never learned how to love the taste\nonly the sundays that came with it","bitter melon",2],
  ["but the dining chairs grow smaller\nand my feet can touch the floor","bitter melon",2],
  ["sometimes i feel like\ni stare through a window \nback into my past","timeless window",3],
  ["and he was smiling,\nrapturous in the thrill\nof being himself","timeless window",3],
  ["the end is never the end.","jl",0]];
const MAN={help:'list commands',what:'what <command>: explain it',about:'the about-me',paper:'paper <1-5>',poem:'poem <1-4>',search:'search <word>',changes:'what changed this year',timeline:'kevin\'s timeline',hire:'try it',git:'git diff | git log: what changed, and when',menu:'every page, in plain words',tour:'a guided walk through the commands (tour off to stop)',keys:'keys on | keys off: single-key shortcuts',whoami:'who is this',neofetch:'system info, octopus edition',ls:'list sections',cat:'cat about | papers | paper <1-5> | writing | poem <1-4> | resume',open:'open <github|linkedin|resume|leetcode|codeforces|instagram|lifts|multiforecast|paradox|velvt|northstar|mis|email>',cd:'cd <section>',grep:'grep <word> — search the page',theme:'theme light | dark | auto',donut:'spinning ascii donut',rain:'ascii rain',spin:'spin the octopus',ink:'octopus squirts ink',octosay:'octosay <text>',fortune:'a line to think about',top:'what kevin is running',lift:'lift bench | squat | deadlift',sim:'sim <1350-1950> — season simulator',play:'ode to joy',feed:'feed the chickens',history:'your past commands',date:'today',echo:'echo <text>',pwd:'where you are',tree:'site map',uptime:'kevin\'s uptime',ping:'ping kevin',email:'copy kevin\'s email',resume:'open the resume',writing:'poems + essays',sudo:'try: sudo hire kevin',clear:'clear output',exit:'close output'};
const go=(id,fn)=>navTo(id,fn);
/* take the visitor to a feature: switch page, scroll it to the middle of what's visible above the command bar, mark it, then act */
function spotlight(els){(Array.isArray(els)?els:[els]).filter(Boolean).forEach(el=>{el.classList.remove('spot');void el.offsetWidth;el.classList.add('spot');setTimeout(()=>el.classList.remove('spot'),1600)})}
function toFeature(page,sel,fn,mark){go(page,()=>{const el=typeof sel==='string'?$(sel):sel;if(!el){fn&&fn();return}
  const bar=$('.cmd').getBoundingClientRect().height,b=el.getBoundingClientRect(),view=innerHeight-bar,top=scrollY+b.top-Math.max(56,(view-b.height)/2);
  scrollTo({top:Math.max(0,top),behavior:reduce?'instant':'smooth'});setTimeout(()=>{spotlight(mark?mark():el);fn&&fn()},reduce?0:450)})}
const SECS={publications:'work',papers:'work',projects:'work',work:'work',now:'log',log:'log',fun:'records',photos:'records',contact:'top',home:'top',writing:'writing',poems:'writing'};
const CMDS={
  what:a=>{const k=String(a[0]||'').replace(/^\/+/,'');if(!k)return CMDS.help();const d=DESC[k];
    if(!d)return print([`there is no /${k}. try /help to see every command.`]);
    printH(`<button type="button" data-run="/${esc(k)}">/${esc(k)}</button>  ${esc(d)}\n\n<span class="m">click it to run it. /help lists every command.</span>`)},
  about:()=>{closeOut();toFeature('top','.about')},
  paper:a=>{const i=(+a[0]||0)-1,p=PAPERS[i];if(!p)return print(['usage: /paper 1 to /paper '+PAPERS.length]);closeOut();
    toFeature('work','#papers-a',null,()=>{const g=[...$$(`#papers-a [data-g="p${i}"]`)];return g.length?g:$('#papers-a')});
    setTimeout(()=>{const g=$(`#papers-a [data-g="p${i}"]`);if(g){const bar=$('.cmd').getBoundingClientRect().height,b=g.getBoundingClientRect();scrollTo({top:Math.max(0,scrollY+b.top-(innerHeight-bar)/3),behavior:reduce?'instant':'smooth'})}},reduce?0:900)},
  papers:()=>{closeOut();toFeature('work','#papers-a')},
  poem:a=>{const i=(+a[0]||0)-1;if(!WRITING[i])return print(['usage: /poem 1 to /poem '+WRITING.length]);closeOut();
    go('writing',()=>{wrOpen.add(i);wrDraw();const h=$(`#wr-a [data-a="wr:${i}"]`);if(h){const bar=$('.cmd').getBoundingClientRect().height;scrollTo({top:Math.max(0,scrollY+h.getBoundingClientRect().top-70),behavior:reduce?'instant':'smooth'});setTimeout(()=>spotlight(h),reduce?0:450)}})},
  search:a=>CMDS.grep(a),
  hire:()=>{toFeature('top','#ct-a');CMDS.sudo(['hire','kevin'])},
  changes:()=>{closeOut();toFeature('log','#ps-a')},
  timeline:()=>{closeOut();toFeature('log','#log-a')},
  help:()=>{const sec=(name,cs)=>[`<span class="m">${name}</span>`,...cs.map(c=>`  <button type="button" data-run="${c}">${c.padEnd(15)}</button> <span class="m">${esc(descOf(c))}</span>`)];
    printH(['<span class="m">every command starts with /. click one to run it, or type it below. add ? to any command to learn it, like /feed?</span>','',
      ...sec('pages',['/home','/work','/now','/fun','/writing']),'',
      ...sec('read',['/about','/paper 1','/poem 1','/resume','/timeline','/changes']),'',
      ...sec('do',['/email','/sim 1800','/feed','/play','/lift squat','/spin']),'',
      ...sec('help',['/menu','/tour','/what feed','/search kotlin','/theme']),'',
      ...sec('extras',['/plate','/rain','/fortune','/neofetch','/hire']),
      '','<span class="m">keys: ← → change page · 0-4 jump to a page · ↑ ↓ scroll · esc closes this box</span>'].join('\n'))},
  man:a=>print(a[0]&&MAN[a[0]]?[a[0]+' — '+MAN[a[0]]]:['usage: man <command>. try: man cat']),
  neofetch:()=>{const age_=((Date.now()-BORN)/YR).toFixed(1);const info=['kevin@kevinzhou.dev','-------------------','os:       senior year (class of \'27)','host:     pennington, nj','uptime:   '+age_+' yrs','shell:    kz-sh','research: world models (clinical), scientometrics','papers:   5 (2 first-author)','building: velvt','lifts:    405 dl / 365 sq / 245 bp','piano:    12+ yrs','contact:  '+EMAIL];print(info.map((l,i)=>(OCTO_SM[i]||'           ').padEnd(14)+l))},
  cat:a=>{const f=(a[0]||'').replace(/\.\w+$/,'');if(f==='about')print([$('.about').textContent]);else if(f==='papers'||f==='publications')print(PAPERS.map((p,i)=>`${i+1}. [${p.p}] ${p.t}\n   ${p.v}${p.st?' '+p.st:''}`));else if(f==='paper'){const p=PAPERS[(+a[1]||0)-1];print(p?[`[${p.p}] ${p.v}${p.st?' '+p.st:''}`,p.t]:['usage: cat paper <1-5>'])}else if(f==='writing'||f==='poems')print(WRITING.length?[...WRITING.map((w,i)=>`${i+1}. ${w.t}  (${w.k})`),'','read one: cat poem <1-'+WRITING.length+'>']:['~/writing is empty for now. soon.']);else if(f==='poem'){const w=WRITING[(+a[1]||0)-1];if(w)printH([esc(w.t),'-'.repeat(w.t.length),...(w.d?[w.d]:[]),'',...w.body.split('\n').map(l=>w.em&&w.em.includes(l)?`<span class="it">${esc(l)}</span>`:esc(l))].join('\n'));else print(['usage: cat poem <1-'+WRITING.length+'>'])}else if(f==='resume')print(['binary file. try: open resume']);else print(['usage: '+MAN.cat])},
  open:a=>{const u=LINKS[a[0]];if(!u)return print(['usage: open <'+Object.keys(LINKS).join('|')+'>']);print(['opening '+a[0]+' -> '+u]);if(u.startsWith('mailto:'))location.href=u;else window.open(u,'_blank','noopener')},
  theme:a=>{const m=a[0]==='light'||a[0]==='dark'||a[0]==='auto'?a[0]:(isDark()?'light':'dark');setTheme(m);print([m==='auto'?'theme: auto (follows your system).':'theme: '+m+'. switch back any time with /theme or the button at the top right.'])},
  light:()=>CMDS.theme(['light']),
  dark:()=>CMDS.theme(['dark']),
  grep:a=>{const q=a.join(' ');if(!q)return print(['usage: grep <word>']);const hits=[];$$('main section').forEach(sec=>{sec.querySelectorAll('pre, p').forEach(el=>el.textContent.split('\n').forEach(l=>{if(l.toLowerCase().includes(q))hits.push([sec.id,l.replace(/^[|+\s]+|[|+\s]+$/g,''),el])}))});if(!hits.length)return print([`no match for "${q}"`]);toFeature(hits[0][0],hits[0][2]);print([`${hits.length} match${hits.length>1?'es':''} for "${q}":`,...hits.slice(0,8).map(([id,l])=>`  ${id}: ${l}`)])},
  donut:()=>animate(donut,50,9000),plate:()=>animate(donut,50,9000),rain:()=>{rainCols=null;animate(rain,70,9000)},
  spin:()=>{toFeature('top','#oc',()=>{OC.vel=reduce?0:7;if(reduce){OC.yaw+=Math.PI}ocKick()});print(['wheee.'])},
  octosay:a=>{const t=a.join(' ')||'hi.';const w=Math.min(40,t.length);const ls=wrap(t,w);print([' '+'_'.repeat(w+2),...ls.map(l=>'< '+l.padEnd(w)+' >'),' '+'-'.repeat(w+2),'     \\',...OCTO_SM.map(l=>'      '+l)])},
  fortune:()=>{const f=FORTUNES[Math.floor(Math.random()*FORTUNES.length)];
    printH(esc(f[0]).split('\n').map(l=>'  '+l).join('\n')+'\n\n<span class="m">  - '+esc(f[1])+'</span>'+(f[2]?`   <button type="button" data-run="/poem ${f[2]}">read it: /poem ${f[2]}</button>`:'')+'\n\n<span class="m">  /fortune again for another</span>')},
  top:()=>{go('log');closeOut()},
  git:a=>{if(a[0]==='diff'||a[0]==='log'||!a[0]){go('log',()=>{const t=$(a[0]==='log'?'#log-a':'#ps-a');t&&t.scrollIntoView({block:'start',behavior:reduce?'instant':'smooth'})});closeOut()}else print(['git: \''+a[0]+'\' is not a git command here. try git diff or git log'])},
  history:()=>print(hist.length?hist.map((h,i)=>String(i+1).padStart(4)+'  '+h):['no history yet.']),
  date:()=>print([new Date().toString()]),echo:a=>print([a.join(' ')]),pwd:()=>print(['/home/kevin/'+(location.hash.slice(1)||'')]),
  tree:()=>print(['~','├── work/','│   ├── publications/   5 papers','│   └── projects/       7 + a simulator','├── log/','│   ├── now             git diff, a year apart','│   └── history','├── fun/            photos, lifts, piano, coop','├── writing/        4 poems','└── resume.pdf']),
  uptime:()=>print([`up ${((Date.now()-BORN)/864e5).toFixed(0)} days (${age()} yrs), load average: college apps`]),
  ping:()=>print(['PING kevin (inbox): 56 data bytes','64 bytes from inbox: time=whenever kevin checks','tip: email beats ping.']),
  writing:()=>{go('writing');print(['~/writing -> '+WRITING.length+' poems. cat poem <n> to read one here.'])},poems:()=>CMDS.writing(),
  hire:()=>{toFeature('top','#ct-a');CMDS.sudo(['hire','kevin'])},
  rm:()=>print(['rm: permission denied. nice try.']),vim:()=>print(['you are now stuck in vim. (kidding. press esc.)']),
  coffee:()=>print(['418: i\'m a teapot.']),hello:()=>print(['hi! type help to look around.']),hi:()=>CMDS.hello(),
  whoami:()=>print(['kevin zhou. class of 2027. pennington, nj.','research: world models in clinical settings, scientometrics.','building: velvt. tech + co-lead at minorities in stem.']),
  ls:()=>print(['publications/  projects/  now/  history/  fun/  writing/  contact/  resume.pdf  octopus']),
  ink:()=>{toFeature('top','#oc',squirt);print(['the octopus squirts ink and changes color.'])},octopus:()=>{toFeature('top','#oc',squirt);print(['i am the octopus. eight arms, one curious brain.'])},
  resume:()=>{print(['opening resume.pdf -> '+RESUME]);location.href=RESUME},
  email:()=>{toFeature('top','#ct-a');copyEmail()},
  play:()=>{toFeature('records','#pi-a',ode);print(['ode to joy, on the ascii piano.'])},
  feed:()=>{toFeature('records','#ck-a',scatter);print(['seeds down. 8 chickens incoming.'])},
  lift:a=>{if(a[0]&&!(a[0]in LIFTS))return print(['usage: lift bench | squat | deadlift']);const l=a[0]||'deadlift';lift=l;wt=LIFTS[l];$$('#lifts [data-l]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.l===l));toFeature('records','#bar-a',load);print([`loading ${l}: ${wt} lb`])},
  sim:a=>{const r=+a[0];if(r)SIM.r=Math.max(1350,Math.min(1950,Math.round(r/50)*50));toFeature('work','#sim-a',()=>simRun(true));print([`simulating 1,000 seasons at strength ${SIM.r}`])},
  sudo:a=>print(a.join(' ')==='hire kevin'?['[sudo] permission granted.','email: '+EMAIL]:['nice try.']),
  cd:a=>{if(/^[0-4]$/.test(a[0]||''))return(go(KEYS[a[0]]),closeOut());const x=(a[0]||'home').replace(/\W/g,'')||'home';const s=SECS[x]||({history:'log',writing:'writing'})[x];s?(go(s),closeOut()):print(['no such page: '+a[0]+'. try ls'])},
  menu:()=>menu(),
  tour:a=>{if(a[0]==='off'){TS=-1;guideDraw();return print(['tour stopped. type tour to start again.'])}TS=0;guideDraw();print(['guided tour: 8 commands, one at a time.','the bar below says what to type. type it yourself, or press its button.','/tour off stops it.'])},
  keys:a=>{if(a[0]==='off'||a[0]==='on'){KOFF=a[0]==='off';try{localStorage.setItem('kzkeys',a[0])}catch(e){}}print(['single-key shortcuts (0-7, arrows, typed words) are '+(KOFF?'off':'on')+'.','usage: keys on | keys off'])},
  clear:()=>closeOut(),exit:()=>{closeOut();ci.blur()}
};
$('#cf').addEventListener('submit',e=>{e.preventDefault();const raw=ci.value.trim().replace(/^\/+/,'');ci.value='';if(!raw)return;hist.push(raw);hi=hist.length;const [c,...a]=raw.toLowerCase().split(/\s+/);tourCheck(raw.toLowerCase().replace(/\s+/g,' '));guideDraw();
  if(c.endsWith('?'))return CMDS.what([c.slice(0,-1)]);if(c==='help'&&a[0])return CMDS.what(a);
  if(SECS[c])return(go(SECS[c]),closeOut());(CMDS[c]||(()=>print([`there is no /${c}. try /help to see every command.`])))(a)});
ci.addEventListener('keydown',e=>{if((e.key==='ArrowUp'||e.key==='ArrowDown')&&!ci.value.replace(/^\//,'')&&outScroll(e.key==='ArrowDown'?1:-1)){e.preventDefault();return}
  if(e.key==='ArrowUp'){if(hi>0){hi--;ci.value=hist[hi]}e.preventDefault()}else if(e.key==='ArrowDown'){if(hi<hist.length){hi++;ci.value=hist[hi]||''}e.preventDefault()}
  else if(e.key==='Tab'&&!e.shiftKey){const sl=ci.value.startsWith('/')?'/':'',v=ci.value.slice(sl.length);if(!v.trim()||/\s$/.test(v))return;const m=[...new Set([...Object.keys(CMDS),...Object.keys(SECS)])].filter(k=>k.startsWith(v));if(m.length){e.preventDefault();if(m.length===1)ci.value=sl+m[0]+' ';else print(m.map(x=>'/'+x))}}
  else if(e.key==='Escape'){closeOut();ci.blur()}});
cx.addEventListener('click',closeOut);
$('#mb').addEventListener('click',()=>{!out.hidden&&out.dataset.k==='menu'?closeOut():menu()});
out.addEventListener('click',e=>{const b=e.target.closest('[data-run]');if(b)runCmd(b.dataset.run)});
document.addEventListener('click',e=>{const b=e.target.closest('.dir [data-run]');if(b)runCmd(b.dataset.run)});
let KOFF=false;try{KOFF=localStorage.getItem('kzkeys')==='off'}catch(e){}
const KEYS={0:'top',1:'work',2:'log',3:'records',4:'writing'};
document.addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const t=e.target;if(t===ci||t.matches?.('input,textarea'))return;
  if(armed&&KEYMAP[e.key]){e.preventDefault();if(!e.repeat)press(KEYMAP[e.key]);return}
  if(e.key==='Escape'){closeOut();return}
  if(e.key==='/'){e.preventDefault();ci.focus();if(!ci.value)ci.value='/';return}
  if(t===$('#oc')&&e.key.startsWith('Arrow'))return;
  if(KOFF)return;
  if(KEYS[e.key])return runCmd('/'+CDN[KEYS[e.key]],10);
  if(/^[a-z]$/i.test(e.key)&&!e.repeat&&!armed&&typeKey(e.key.toLowerCase()))return;
  if(e.key==='ArrowUp'||e.key==='ArrowDown'){if(outScroll(e.key==='ArrowDown'?1:-1))e.preventDefault();return}
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){if(t.closest&&t.closest('#pi-a')&&t!==document.body)return;
    const fwd=e.key==='ArrowRight';
    e.preventDefault();const i=PAGES.indexOf(PG),n=Math.max(0,Math.min(PAGES.length-1,i+(fwd?1:-1)));if(n!==i)runCmd('/'+CDN[PAGES[n]],10)}});

/* ---------- background: very faint binary flowing down in columns, a little brighter near the cursor ---------- */
{const DC=document.createElement('canvas');DC.className='drift';DC.setAttribute('aria-hidden','true');document.body.prepend(DC);const dx=DC.getContext('2d');
  const FS2=11,GAP=22,S=[];let dw=0,dh=0,dpr=1,raf=0,last=0,mx=-1e4,my=-1e4,idleAt=performance.now(),lvl=.6;
  const mk=(s,top)=>{s.v=14+Math.random()*30;s.n=8+Math.floor(Math.random()*18);s.y=top?Math.random()*dh:-s.n*FS2*1.25-Math.random()*dh*.6;s.b=Array.from({length:s.n},()=>Math.random()<.5?'0':'1');s.t=0};
  const size=()=>{dpr=Math.min(2,devicePixelRatio||1);dw=innerWidth;dh=innerHeight;DC.width=dw*dpr;DC.height=dh*dpr;DC.style.width=dw+'px';DC.style.height=dh+'px';
    const cols=Math.ceil(dw/GAP);S.length=0;for(let c=0;c<cols;c++){if(Math.random()<.45)continue;const s={x:c*GAP+GAP/2};mk(s,true);S.push(s)}};
  const wake=()=>{idleAt=performance.now();if(!raf)raf=requestAnimationFrame(tick)};
  ['pointermove','keydown','wheel','touchstart','scroll'].forEach(ev=>addEventListener(ev,e=>{if(ev==='pointermove'){mx=e.clientX;my=e.clientY}wake()},{passive:true}));
  function tick(now){raf=0;if(document.hidden)return;const dt=Math.min(.05,(now-(last||now))/1000);last=now;
    const idle=now-idleAt>3500;document.body.classList.toggle('idle',idle);lvl+=((idle?1:.6)-lvl)*Math.min(1,dt*1.2);
    dx.setTransform(dpr,0,0,dpr,0,0);dx.clearRect(0,0,dw,dh);if(WASH.run){raf=requestAnimationFrame(tick);return}
    dx.fillStyle=getComputedStyle(document.body).color;dx.font=`${FS2}px "Geist Mono",monospace`;dx.textAlign='center';dx.textBaseline='top';const lh=FS2*1.25;
    for(const s of S){s.y+=s.v*dt*(.75+.5*lvl);s.t+=dt;if(s.t>.12){s.t=0;const k=Math.floor(Math.random()*s.n);s.b[k]=s.b[k]==='0'?'1':'0'}
      if(s.y-s.n*lh>dh)mk(s,false);
      for(let k=0;k<s.n;k++){const y=s.y-k*lh;if(y<-lh||y>dh)continue;
        const tail=1-k/s.n,near=Math.max(0,1-Math.hypot(s.x-mx,y-my)/110);
        /* lead digit at 17% opacity, tail fading out; the cursor lifts nearby tail digits, never past 17% */
        const a=Math.min(.17,.17*tail*(k===0?1:.7)+.1*near*tail);if(a<.004)continue;dx.globalAlpha=a;dx.fillText(s.b[k],s.x,y)}}
    dx.globalAlpha=1;raf=requestAnimationFrame(tick)}
  if(!reduce){size();addEventListener('resize',size);document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake()});raf=requestAnimationFrame(tick)}
  /* stagger the idle float so the boxes drift out of phase */
  $$('.wk,.ph,#bar-a,#pi-a,#ck-a,.octo,#sim-a,#misc-a').forEach((el,i)=>{el.style.setProperty('--fo',(-(i*1.37)%6.5).toFixed(2)+'s');el.style.setProperty('--fd',(5.6+(i*0.73)%2.4).toFixed(2)+'s')})}

const sm=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t)};

/* ---------- ASCII content choreography: characters come together / come apart on scroll ---------- */
const FXC=document.createElement('canvas');FXC.className='fx';FXC.setAttribute('aria-hidden','true');document.body.appendChild(FXC);const fx=FXC.getContext('2d');let DPR=1;
const WPROBE=document.createElement('span');WPROBE.className='c1';WPROBE.hidden=true;document.body.appendChild(WPROBE);
const WSC=document.createElement('canvas');WSC.className='fx wash';WSC.setAttribute('aria-hidden','true');document.body.appendChild(WSC);const wx=WSC.getContext('2d');let washDirty=true;
function fxSize(){DPR=Math.min(2,devicePixelRatio||1);for(const c of [FXC,WSC]){c.width=Math.round(innerWidth*DPR);c.height=Math.round(innerHeight*DPR);c.style.width=innerWidth+'px';c.style.height=innerHeight+'px'}washDirty=true}
/* ---------- section-to-section ASCII wash (overlay only, takes no page space) ----------
   as a section's top edge travels up the screen, a wave of characters sweeps bottom->top,
   a little faster than the scroll: dense leading edge, sparse trail that thins out. */
const WRAMP=' .:-=+*#%@';
/* time-based: when a section's top edge crosses the trigger line (58% of the viewport) while
   scrolling, one wave sweeps across the screen in ~650ms and clears. newest crossing wins;
   nothing plays on load. scroll position never holds it on screen. */
/* ---------- pages: one section per page, hash routes (#papers, #work, ...) ---------- */
const PAGES=['top','work','log','records','writing'];
const PNAME={top:'home',work:'work',log:'now',records:'fun',writing:'writing'};
let PG=null;
const nlSet=t=>{const nl=$('#nl');if(nl)nl.textContent=t||''};
[].forEach(a=>{const f=()=>nlSet(a.dataset.n+' <-');a.addEventListener('pointerenter',f);a.addEventListener('focus',f);a.addEventListener('pointerleave',()=>nlSet());a.addEventListener('blur',()=>nlSet())});
const OLDPG={papers:'work',now:'log',contact:'top'};
const pageOf=h=>{h=String(h||'').replace(/^#/,'');h=OLDPG[h]||h;return PAGES.includes(h)?h:'top'};
function pagers(){PAGES.forEach((id,i)=>{const el=document.getElementById(id),box=id==='top'?el:el.querySelector('.wrap');let pg=box.querySelector(':scope>.pager');if(!pg){pg=document.createElement('nav');pg.className='pager';pg.setAttribute('aria-label','pages');if(id==='top')pg.style.gridColumn='1/-1';box.appendChild(pg)}
  const pv=PAGES[i-1],nx=PAGES[i+1]||'top';const L=pv?`<a href="#${pv}"><span>&lt;-</span> back: ${PNAME[pv]}</a>`:'<span></span>',Rr=`<a href="#${nx}">next: ${PNAME[nx]} <span>-&gt;</span></a>`;pg.innerHTML=L+Rr})}
function spDraw(){const i=Math.max(0,PAGES.indexOf(PG));$('#sp').textContent=`[${'#'.repeat(i+1)}${'-'.repeat(PAGES.length-1-i)}] ${i+1}/${PAGES.length}`}
function show(id){PG=id;PAGES.forEach(p=>{const el=document.getElementById(p);const on=p===id;el.classList.toggle('off',!on);el.toggleAttribute('inert',!on)});
  $('#cwd').textContent=id==='top'?'~':'~/'+PSDIR[id];
  $$('.tabs a').forEach(a=>a.getAttribute('href')==='#'+id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  {const ta=$('.tabs a[aria-current=page]'),tb=$('.tabs');if(ta&&tb.scrollWidth>tb.clientWidth)tb.scrollLeft=Math.max(0,ta.offsetLeft-tb.clientWidth/2+ta.offsetWidth/2)}
  $$('.dir a[href^="#"]').forEach(a=>a.getAttribute('href')==='#'+id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  
  scrollTo({top:0,behavior:'instant'});lastSY=0;spDraw();
  document.title=id==='top'?'kevin zhou':PNAME[id]+' · kevin zhou';
  if(document.activeElement!==ci){const h=id==='top'?$('#top h1'):$('#'+id+' h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}
  $$('.ax').forEach(el=>{el._snapH=null;el._force=0;el._enter=0;el._held=0;if(el._m){el.style.opacity='';el._m=0}});
  if(typeof ocKick==='function'&&id==='top')ocKick();guideDraw()}
const PSDIR={work:'work',log:'now',records:'fun',writing:'writing'};
let psT=0;
function psType(id){clearInterval(psT);const el=document.querySelector('#'+id+' .ps1');if(!el)return;const c=el.dataset.c;
  const dir=id==='top'?'':'/'+PSDIR[id];const draw=n=>{el.innerHTML='kevin@kevinzhou.dev <a href="#top" class="home">~</a>'+dir+' % <b>'+esc(c.slice(0,n))+'</b><span class="k" aria-hidden="true"></span>'};
  if(reduce){draw(c.length);return}let n=0;draw(0);psT=setInterval(()=>{n++;draw(n);if(n>=c.length)clearInterval(psT)},32)}
function enterAnim(){psType(PG);if(reduce)return;const now=performance.now();$$('#'+PG+' .ax').forEach(el=>{const b=el.getBoundingClientRect();if(b.top<innerHeight&&b.bottom>0)el._enter=now+Math.max(0,b.top)/innerHeight*160});onScroll()}
function navTo(id,fn){id=pageOf(id);if(id===PG&&!WASH.run){if(fn)fn();else scrollTo({top:0,behavior:reduce?'instant':'smooth'});return}WASH.after=fn||null;if(location.hash.slice(1)!==id)history.pushState(null,'','#'+id);transition(id)}
if('scrollRestoration' in history)history.scrollRestoration='manual';
addEventListener('popstate',()=>transition(pageOf(location.hash)));
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;const h=a.getAttribute('href').slice(1);if(!PAGES.includes(h))return;e.preventDefault();runCmd('/'+CDN[h],14)});

/* overlay transition: a wavy ASCII front covers the whole screen, the page swaps underneath,
   then the trailing edge sweeps on and reveals the new page. ~850ms, pointer-events none. */
const WASH={run:null,raf:0};
function transition(id){if(id===PG&&!WASH.run)return;
  if(reduce||PG===null){show(id);enterAnim();const f=WASH.after;WASH.after=null;if(f)f();return}
  const now=performance.now(),R_=WASH.run;
  if(R_&&!R_.swapped){R_.id=id;return}
  if(R_&&R_.swapped){WASH.run={t0:now-430,id,dn:PAGES.indexOf(id)>=PAGES.indexOf(PG),swapped:false,seed:PAGES.indexOf(id)};return}
  WASH.run={t0:now,id,dn:PAGES.indexOf(id)>=PAGES.indexOf(PG),swapped:false,seed:PAGES.indexOf(id)};if(!WASH.raf)WASH.raf=requestAnimationFrame(washTick)}
const easeIO=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
function washTick(now){WASH.raf=0;const R_=WASH.run,vh=innerHeight,W=innerWidth;wx.setTransform(DPR,0,0,DPR,0,0);wx.clearRect(0,0,W,vh);
  if(!R_)return;const DUR=860,p=(now-R_.t0)/DUR;
  if(!R_.swapped&&p>=.5){R_.swapped=true;show(R_.id);R_.enterAt=now}
  if(R_.enterAt&&!R_.entered&&now-R_.enterAt>60){R_.entered=true;enterAnim();const f=WASH.after;WASH.after=null;if(f)setTimeout(f,260)}
  if(p>=1){WASH.run=null;return}
  const fs=W<640?10:12,lh=Math.round(fs*1.2),cw=fs*.6,cols=Math.ceil(W/cw)+1,rows=Math.ceil(vh/lh)+1;
  const paper=getComputedStyle(document.body).backgroundColor,ink=getComputedStyle(document.body).color,blue=getComputedStyle(WPROBE).color;
  wx.font=`400 ${fs}px ${getComputedStyle($('pre')).fontFamily}`;wx.textBaseline='top';
  // lead edge travels 0->1 over p in [0,.5]; trail edge over p in [.56,1]. measured in screen fractions along the travel direction.
  const pad=5,L=easeIO(Math.min(1,p/.5)),T=p<.56?0:easeIO((p-.56)/.44),span=rows+pad*2,sd=R_.seed;
  for(let c=0;c<cols;c++){const wv=Math.sin(c*.05+sd*1.3)*2.2+Math.sin(c*.17-sd)*.9;
    const lead=span*L-pad+wv,trail=span*T-pad+wv*.8; // rows from the starting edge
    const r0=Math.max(0,Math.floor(trail-6)),r1=Math.min(rows,Math.ceil(lead));
    for(let k=r0;k<r1;k++){const r=R_.dn?rows-1-k:k,y=r*lh,x=c*cw;
      const dl=lead-k,dt=k-trail,n=hsh(c,r,sd*31+(Math.floor(p*24)));
      if(dt<0){ // just behind the trailing edge: sparse dissolving bits over the new page
        if(n>(-dt)/6*.9+.08)continue;wx.globalAlpha=.55*(1+dt/6);wx.fillStyle=ink;wx.fillText(SYM[Math.floor(n*977)%SYM.length],x,y);continue}
      wx.globalAlpha=1;wx.fillStyle=paper;wx.fillRect(Math.floor(x),y,Math.ceil(cw)+1,lh);
      let g,a;
      if(dl<2.2||dt<1.6){g=7+Math.floor(n*3);a=.95}            // dense edges
      else{if(n>.34)continue;g=1+Math.floor(n*12);a=.32+n}        // quiet ascii field inside the cover
      wx.globalAlpha=a;wx.fillStyle=(dl<1.2&&n>.6)?blue:ink;wx.fillText(WRAMP[Math.min(9,g)],x,y)}}
  wx.globalAlpha=1;WASH.raf=requestAnimationFrame(washTick)}
const hsh=(a,b,c)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(c|0,1274126177);h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967296};
const NOISE=SYM;const cl01=v=>v<0?0:v>1?1:v;const eo=t=>1-(1-t)**3;
function axSnap(el){const h=el.innerHTML;if(el._snapH===h&&el._snap)return el._snap;el._snapH=h;
  const cs=getComputedStyle(el),fs=parseFloat(cs.fontSize),lhv=parseFloat(cs.lineHeight),lh=isNaN(lhv)?fs*1.3:lhv,cw=cwOf(el);const cells=[];let row=0,col=0,maxc=0;
  const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;const cache=new Map();
  while(n=tw.nextNode()){const pe=n.parentElement;let st=cache.get(pe);if(!st){const c=getComputedStyle(pe);st=[c.color,+c.fontWeight>=600,parseFloat(c.opacity)||1];cache.set(pe,st)}
    for(const ch of n.nodeValue){if(ch==='\n'){row++;col=0;continue}if(ch!==' '&&ch!==' ')cells.push({c:col,r:row,ch,col:st[0],b:st[1],r1:hsh(col,row,1),r2:hsh(col,row,2),r3:hsh(col,row,3),bd:'+-|=#'.includes(ch)});col++;if(col>maxc)maxc=col}}
  fx.font=`400 ${fs}px ${cs.fontFamily}`;const m=fx.measureText('Mg|'),asc=m.fontBoundingBoxAscent||fs*.8,dsc=m.fontBoundingBoxDescent||fs*.2;
  const S={cells,cols:Math.max(1,maxc),rows:row+1,fs,lh,cw,ff:cs.fontFamily,base:(lh-(asc+dsc))/2+asc,lines:el.querySelector('*')?null:el.textContent.split('\n'),color:cs.color,gx:Math.min(12,maxc)};
  const cx=S.cols/2,cy=S.rows/2;cells.forEach(c=>{c.k=(Math.atan2((c.r-cy)*2,c.c-cx)+Math.PI)/(Math.PI*2)});el._snap=S;return S}
const NZ=c=>NOISE[Math.floor(c.r1*NOISE.length)];
const FX_IN={
  assemble:(c,t,S)=>{const u=eo(cl01((t-c.r3*.45)/.55));if(u<=0)return null;const sx=c.c+(c.r1-.5)*S.cols*.9,sy=c.r+(c.r2-.5)*Math.max(10,S.rows*2.2);return [sx+(c.c-sx)*u,sy+(c.r-sy)*u,u>.88?c.ch:NZ(c),.2+.8*u]},
  trace:(c,t,S)=>{if(c.bd&&(c.r===0||c.r===S.rows-1||c.c===0||c.c>=S.cols-1)){if(t*1.7<c.k)return null;return [c.c,c.r,c.ch,1]}const th=.5+c.r3*.42;if(t<th-.12)return null;return [c.c,c.r,t<th?NZ(c):c.ch,t<th?.55:1]},
  typeout:(c,t,S)=>{const head=(t*1.12*(S.rows+2)-c.r)*Math.max(6,S.cols*.3);if(c.c>head)return null;return [c.c,c.r,c.c>head-1.2?'█':c.ch,1]},
  grow:(c,t,S)=>{if(c.c<S.gx||(c.bd&&c.c>=S.cols-1)||c.r===0||c.r===S.rows-1)return t>.02?[c.c,c.r,c.ch,1]:null;const u=eo(cl01(t*1.5-c.r/Math.max(1,S.rows)*.55));if(u<=0)return null;return [S.gx+(c.c-S.gx)*u,c.r,c.ch,u]},
  shuffle:(c,t,S)=>{const u=eo(cl01((t-c.r/Math.max(1,S.rows)*.35)/.65));if(u<=0)return null;const sx=c.r1*S.cols;return [sx+(c.c-sx)*u,c.r,u>.85?c.ch:NZ(c),.3+.7*u]},
  drop:(c,t,S)=>{const d=c.r/Math.max(1,S.rows)*.6,u=cl01((t-d)/.4);if(u<=0)return null;const b=u<.7?(u/.7)**2:1-Math.sin((u-.7)/.3*Math.PI)*.12;return [c.c,c.r-(1-b)*1.6,c.ch,Math.min(1,u*1.6)]},
  converge:(c,t,S)=>{if(t<.03)return null;const u=cl01((t-c.r3*.5)/.5);return [c.c,c.r+(1-eo(u))*Math.sin(c.c*.35+c.r*.2)*5,u>=1?c.ch:NZ(c),.25+.75*t]},
  rain:(c,t,S)=>{const d=hsh(c.c,7,7)*.5,u=cl01((t-d)/.5);if(u<=0)return null;return [c.c,c.r-(1-u)*(1-u)*(S.rows+14),u>.97?c.ch:(c.r1<.5?c.ch:NZ(c)),.35+.65*u]},
  spiral:(c,t,S)=>{const u=eo(cl01((t-c.r3*.3)/.7));if(u<=0)return null;const cx=S.cols/2,cy=S.rows/2,dx=c.c-cx,dy=(c.r-cy)*2,a=Math.atan2(dy,dx)+(1-u)*3.6,rad=Math.hypot(dx,dy)*u+(1-u)*S.cols*.75;return [cx+Math.cos(a)*rad,cy+Math.sin(a)*rad/2,u>.9?c.ch:NZ(c),u]}
};
const FX_OUT={
  gravity:(c,t,S)=>{const d=(1-c.r/Math.max(1,S.rows))*.5+c.r3*.15,u=cl01((t-d)/.42);if(u>=1)return null;return [c.c+(c.r1-.5)*u*8,c.r+u*u*(S.rows*.9+6),c.ch,1-u]},
  shatter:(c,t,S)=>{const u=t**1.3,cx=S.cols/2,cy=S.rows/2;if(u>=1)return null;return [c.c+(c.c-cx)*u*2.2+(c.r1-.5)*u*26,c.r+(c.r-cy)*u*4+(c.r2-.5)*u*16,u>.45?NZ(c):c.ch,1-u]},
  wipe:(c,t,S)=>{const u=cl01((t-c.r/Math.max(1,S.rows)*.5)/.5);if(u>=1)return null;return [c.c-u*u*(S.cols+10),c.r,c.ch,1-u]},
  dissolve:(c,t,S)=>{const lv=t*1.35-c.r3*.35;if(lv>=1)return null;return [c.c,c.r,lv<.15?c.ch:'%+:. '[Math.min(4,Math.floor(lv*5))],1]},
  melt:(c,t,S)=>{const sp=.4+hsh(c.c,3,3)*1.6;const u=t*t*sp;if(t>=1)return null;return [c.c,c.r+u*(S.rows+10),u>.3?NZ(c):c.ch,1-cl01((t-.5)*2)]},
  none:()=>null,
  wind:(c,t,S)=>{const u=cl01(t*1.2-c.r1*.2);if(u>=1)return null;return [c.c+u*u*S.cols*(.6+c.r2),c.r+Math.sin(c.c*.3+t*9)*u*3,u>.4?NZ(c):c.ch,1-u]}
};
const ROW_IN={scan:(r,t,S)=>{const head=t*(S.rows+4);if(r>head)return null;return [0,0,r>head-2?1:.85]}};
const ROW_OUT={slice:(r,t,S)=>{const u=cl01(t*1.3-(r%5)*.06);if(u>=1)return null;return [(r%2?1:-1)*u*u*S.cols*.9,0,1-u]}};
let axRaf=0;
let fxDirty=true;
function axFrame(){const now=performance.now();let forcing=false;const vh=innerHeight,W=innerWidth,navB=$('.win').getBoundingClientRect().bottom,atEnd=scrollY>=document.documentElement.scrollHeight-vh-4;let live=false;fx.setTransform(DPR,0,0,DPR,0,0);if(fxDirty){fx.clearRect(0,0,W,vh);fxDirty=false}
  $$('.ax').forEach(el=>{const pg=el._pg||(el._pg=el.closest('.pg'));const b=el.getBoundingClientRect();if((pg&&pg.classList.contains('off'))||b.bottom<0||b.top>vh||!b.width){el._held=0;if(el._m){el.style.opacity='';el._m=0;el._force=0}return}
    const stag=el.matches('pre.wk')?(+el.dataset.i||0)*.05:0;
    let inT=atEnd?1:cl01(((vh*.97-b.top)/(vh*.42)-stag)/.8);if(el._force)inT=Math.max(inT,cl01((now-el._force)/320));if(el._held)inT=1;if(el._enter){const e_=cl01((now-el._enter)/620);if(e_>=1){el._enter=0;el._held=1;inT=1}else{inT=e_;forcing=true}}const ob=Math.min(vh*.12,b.height*.3),oline=navB+ob,outT=el.dataset.out==='none'?0:cl01((oline-b.bottom)/(ob+navB*.6));let f=null,t=0,out=false;
    if(outT>0){f=FX_OUT[el.dataset.out]||ROW_OUT[el.dataset.out];t=outT;out=true}else if(inT<1){f=FX_IN[el.dataset.in]||ROW_IN[el.dataset.in];t=inT}
    if(!f){if(el._m){el.style.opacity='';el._m=0;el._force=0}return}
    if(!el._m){el.style.opacity='0';el._m=1}live=true;fxDirty=true;if(!out&&(el._force||el._enter))forcing=true;
    const S=axSnap(el);const ox=b.left,oy=b.top+S.base;let lastF='',lastC='',lastA=-1;
    fx.textBaseline='alphabetic';fx.save();fx.beginPath();fx.rect(b.left-4,Math.max(navB,b.top-S.lh*.3),b.width+8,b.height+S.lh*.6);fx.clip();
    const rowFx=(ROW_IN[el.dataset.in]===f||ROW_OUT[el.dataset.out]===f);
    if(rowFx&&S.lines){fx.font=`400 ${S.fs}px ${S.ff}`;fx.fillStyle=S.color;S.lines.forEach((ln,r)=>{const o=f(r,t,S);if(!o)return;fx.globalAlpha=o[2];fx.fillText(ln,ox+o[0]*S.cw,oy+(r+o[1])*S.lh)});fx.restore();fx.globalAlpha=1;return}
    for(const c of S.cells){const r=f(c,t,S);if(!r)continue;const [x,y,ch,a]=r;const px=ox+x*S.cw,py=oy+y*S.lh;if(py<-20||py>vh+20||px<-20||px>W+20)continue;
      const F=`${c.b?600:400} ${S.fs}px ${S.ff}`;if(F!==lastF){fx.font=F;lastF=F}if(c.col!==lastC){fx.fillStyle=c.col;lastC=c.col}const aa=Math.round(a*10)/10;if(aa!==lastA){fx.globalAlpha=aa;lastA=aa}fx.fillText(ch,px,py)}
    fx.restore();fx.globalAlpha=1});
  axLive=live;if(forcing&&!axRaf)axRaf=requestAnimationFrame(()=>{axRaf=0;axFrame()})}
let idleT=0;addEventListener('scroll',()=>{clearTimeout(idleT);idleT=setTimeout(()=>{if(reduce)return;const t=performance.now();$$('.ax').forEach(el=>{if(el._m&&!el._force){const b=el.getBoundingClientRect();if(b.top<innerHeight&&b.bottom>innerHeight*.3)el._force=t}});axFrame()},170)},{passive:true});
let axLive=false;{const mo_=new MutationObserver(()=>{if(axLive&&!axRaf&&!reduce)axRaf=requestAnimationFrame(()=>{axRaf=0;axFrame()})});$$('.ax').forEach(el=>mo_.observe(el,{childList:true,subtree:true,characterData:true}))}

/* ---------- scroll: titles turn, boxes tilt in, octopus spins, progress ---------- */
let lastSY=scrollY,sTick=0;
function onScroll(){sTick=0;const vh=innerHeight;
  if(!reduce){axFrame();
    const dy=scrollY-lastSY;if(OC.vis&&Math.abs(dy)>0){OC.vel=Math.max(-7,Math.min(7,OC.vel+dy*.006));ocKick()}}
  lastSY=scrollY;
  spDraw()}
addEventListener('scroll',()=>{if(!sTick)sTick=requestAnimationFrame(onScroll)},{passive:true});

/* ---------- boot ---------- */
function renderAll(){fxSize();wrDraw();rules();nBuild();ocSize();ocRender();$$('.ph').forEach(phBuild);papersDraw();workDraw();simDraw();psDraw();logDraw();barDraw();piDraw();ckDraw();miscDraw();ctDraw();ftDraw()}
pagers();show(pageOf(location.hash));new ResizeObserver(()=>{document.body.style.paddingBottom=($(".cmd").offsetHeight+16)+"px"}).observe($(".cmd"));measure();simRun(false);renderAll();ocKick();onScroll();
/* boot screen: once per session, any key or click skips */
(()=>{let seen=false;try{seen=sessionStorage.getItem('kzboot')==='1';sessionStorage.setItem('kzboot','1')}catch(e){}
  if(seen||reduce)return;const b=document.createElement('pre');b.id='boot';b.setAttribute('aria-hidden','true');document.body.appendChild(b);
  const L=[['kz-bios v17.2 (c) 2009','mut'],['',''],['checking memory ......... 17 yrs','ok'],['mounting /papers ........ 5 found','ok'],['mounting /projects ...... 7 found','ok'],['loading octopus.ko ...... 8 arms','ok'],['starting piano daemon ... 12+ yrs','ok'],['feeding chickens ........ 8/8','ok'],['',''],['welcome. click anywhere to start','mut']];
  let i=0,done=false;const draw=()=>{b.innerHTML=L.slice(0,i).map(([t,c])=>c==='ok'?'<span class="ok">[ ok ]</span> '+t:'<span class="mut">'+t+'</span>').join('\n')+'<span class="mut">_</span>'};
  const end=()=>{if(done)return;done=true;clearInterval(T);b.classList.add('out');setTimeout(()=>b.remove(),400);removeEventListener('keydown',onKey,true);psType(PG)};
  const onKey=e=>{e.preventDefault();e.stopPropagation();end()};
  const T=setInterval(()=>{i++;draw();if(i>=L.length){clearInterval(T);setTimeout(end,550)}},110);draw();
  b.addEventListener('click',end);addEventListener('keydown',onKey,true)})();
(()=>{let seen=false;try{seen=sessionStorage.getItem('kztip')==='1';sessionStorage.setItem('kztip','1')}catch(e){}if(seen)return;
  setTimeout(()=>{if(!out.hidden)return;printH('<span class="m">hi. this site works like a terminal, but you never have to type.</span>\n<button type="button" data-run="/menu">see all pages</button>   <button type="button" data-run="/tour">take the tour</button>   <span class="m">or use the [ next -> ] links at the bottom of each page.</span>')},2600)})();
/* last login = your previous visit (stored on this device only), window size in the title */
(()=>{const f=d=>{const D=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],z=n=>String(n).padStart(2,'0');return `${D[d.getDay()]} ${M[d.getMonth()]} ${d.getDate()} ${z(d.getHours())}:${z(d.getMinutes())}:${z(d.getSeconds())}`};
  let prev=null;try{prev=localStorage.getItem('kzlast');localStorage.setItem('kzlast',String(Date.now()))}catch(e){}
  $('#lastlog').textContent=prev?`Last login: ${f(new Date(+prev))} on ttys00${1+(+prev%8)}`:`Last login: ${f(new Date())} on console  (first visit. welcome.)`;
  const dims=()=>{$('#dims').textContent=`${Math.floor(innerWidth/CW)}\u00d7${Math.floor(innerHeight/(FS*1.3))}`};dims();addEventListener('resize',dims)})();
$('#tplus').addEventListener('click',()=>menu());
document.fonts.ready.then(()=>{measure();renderAll();nIntro();ocKick();onScroll();enterAnim();
  [...$$('.rule'),...$$('.ph pre'),'#papers-a',...$$('pre.wk'),'#sim-a','#ps-a','#log-a','#bar-a','#pi-a','#misc-a','#ct-a'].forEach(x=>io.observe(typeof x==='string'?$(x):x))});
let rz=0,lastW=document.body.clientWidth;addEventListener('resize',()=>{fxSize();if(!reduce)onScroll()});const ro=new ResizeObserver(()=>{const bw=document.body.clientWidth;if(bw===lastW)return;lastW=bw;clearTimeout(rz);rz=setTimeout(()=>{measure();renderAll();onScroll()},120)});ro.observe(document.body);
const redrawPh=()=>{$$('.ph').forEach(phDraw);$$('.ax').forEach(e=>e._snapH=null);onScroll()};
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',redrawPh);
const mo=new MutationObserver(redrawPh);mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
}
