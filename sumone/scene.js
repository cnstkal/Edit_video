/* 공간 속 반려몽: 돌아다니고, 쉬고, 만지면 반응한다. <Scene/> 캔버스와 가만히 보여 주는 <Pet/>·<Ico/> */
(function(){
const X=SO,{html}=X,A=SOA,D=SOD,{useRef,useEffect}=React,rnd=(a,b)=>a+Math.random()*(b-a);
X.Ic=({n,s,w,on,c})=>html`<svg class="ic" width=${s||24} height=${s||24} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width=${w||1.6} stroke-linecap="round" stroke-linejoin="round"><path d=${A.I[n]}/>${n==='home'?html`<path d=${A.I.homeh} fill=${on?'currentColor':'none'} stroke-width=${on?.5:1.3}/>`:null}</svg>`;
/* 캔버스 한 칸: draw(g,t) 를 그리고, 움직이는 것만 다시 그림 */
X.Cv=({w,h,d,live,c,deps,label})=>{const r=useRef(),f=useRef();f.current=d;useEffect(()=>{const e=r.current,g=e.getContext('2d'),z=Math.min(3,Math.max(2,devicePixelRatio||1));e.width=w*z;e.height=h*z;let id=0,on=1,l=0;const go=n=>{if(!on)return;if(n-l>30&&!document.hidden){l=n;g.setTransform(z,0,0,z,0,0);g.clearRect(0,0,w,h);f.current(g,n/1e3)}if(live)id=requestAnimationFrame(go)};l=-99;go(performance.now());return()=>{on=0;cancelAnimationFrame(id)}},[w,h,live].concat(deps||[]));return html`<canvas ref=${r} class=${c||''} style=${{width:w+'px',height:h+'px'}} role=${label?'img':null} aria-label=${label||null} aria-hidden=${label?null:'true'}/>`};
X.Pet=({p,s,w,h,act,wear,y,live,at0})=>{const t0=useRef(performance.now()/1e3);return html`<${X.Cv} w=${w} h=${h} live=${live!==false} deps=${[act,p.st,p.sp,JSON.stringify(wear||{})]} d=${(g,t)=>A.pet(g,{sp:p.sp||'bunny',st:p.st,x:w/2,y:y||h-14,s:s||1,t,at:act?t-t0.current:null,act,wear:wear||{}})}/>`};
X.Ico=({k,z,w,h})=>{const i=X.kind(k);z=z||88;return html`<${X.Cv} w=${w||z} h=${h||z} deps=${[k]} d=${g=>i==='w'?A.wicon(g,k,z/2,z/2,z/108):i==='r'?A.ricon(g,k,z/2,z/2,z/104):A.bicon(g,k,0,0,w||z,h||z)}/>`};
X.Food=({k,z})=>html`<${X.Cv} w=${z||52} h=${z||52} deps=${[k]} d=${g=>A.at(g,(z||52)/2,(z||52)/2+2,0,(z||52)/62,(z||52)/62,()=>A.snack(g,k,0))}/>`;
X.Stone=({s})=>html`<${X.Cv} w=${s||22} h=${s||22} d=${g=>A.stone(g,(s||22)/2,(s||22)/2,(s||22)/36)}/>`;
X.Rx=({k,s})=>html`<${X.Cv} w=${s||34} h=${s||34} deps=${[k]} d=${g=>A.rx(g,k,(s||34)/2,(s||34)/2+1,(s||34)/27)}/>`;
/* 살아 있는 상태는 창마다 하나 */
const L=X.L={x:201,y:430,tx:201,ty:430,wt:0,act:null,at:0,say:'',st:0,dir:1,la:0};
X.doit=(a,s,o)=>{L.act=a;L.at=performance.now()/1e3;L.dur=(o&&o.d)||{love:2.6,joy:2.6,eat:3.4,play:4.2,wave:2.4,wonder:2.4,sing:4}[a]||2.5;L.fd=o&&o.fd;if(s)X.sayp(s)};X.sayp=s=>{L.say=s;L.st=performance.now()/1e3;X.hit()};
X.pk=k=>{const l=D.TK[k];return l[Math.random()*l.length|0].replace('{o}',X.nm(1-X.me))};
X.night=()=>{const h=new Date(X.now()).getHours();return h>=21||h<6};
const slp=()=>{const p=X.S.pet,h=new Date(X.now()).getHours();return p.sl||((h>=23||h<6)&&performance.now()/1e3-(L.wk||-1e3)>60)};X.slp=slp;
const Vs={x:300,tx:300,y:400};
X.Scene=({h,on,top,fr,tap,big})=>{const im=useRef(null),S=X.S,ph=X.url(S.cp.ph||'');useEffect(()=>{im.current=null;if(ph){const i=new Image();i.onload=()=>im.current=i;i.src=ph}},[ph]);const z=Math.max(1,h/530),dy=h-530*z+(fr||0),ox=201*(1-z);
 const draw=(g,t)=>{const S=X.S,p=S.pet;if(!p)return;if(p.la&&p.la.t!==L.la){if(L.la&&p.la.u!==X.me)X.doit(p.la.a==='sleep'?'love':p.la.a,'',{fd:p.la.fd});L.la=p.la.t}else if(!p.la&&!L.la)L.la=1;
  const sl=slp(),busy=L.act&&t-L.at<L.dur;let act=busy?L.act:null,dt=Math.min(.06,t-(L.lt||t));L.lt=t;if(!busy){L.act=null;if(sl)act='sleep';else if(t>L.wt){const dx=L.tx-L.x,d2=L.ty-L.y,d=Math.hypot(dx,d2);if(d<4){if(!L.rs){L.rs=1;L.wt=t+rnd(2.5,6.5);if(Math.random()<.16){X.doit(['sing','wave','wonder'][Math.random()*3|0]);L.wt=t+5}}else{L.rs=0;L.tx=rnd(p.st<2?150:112,p.st<2?252:290);L.ty=rnd(405,455)}}else{const v=p.st<2?20:38;L.x+=dx/d*v*dt;L.y+=d2/d*v*dt;L.dir=dx>0?1:-1;act='walk'}}}
  g.save();g.translate(ox,dy);g.scale(z,z);const cv=S.vis>=0&&S.col[S.vis];if(cv){if(Math.abs(Vs.tx-Vs.x)<3){if(t>(Vs.w||0)){Vs.w=t+rnd(4,9);Vs.tx=rnd(90,320)}}else Vs.x+=Math.sign(Vs.tx-Vs.x)*26*dt}
  A.room(g,{bg:S.rm.bg,it:S.rm.it,t,nt:X.night(),ph:im.current,now:X.now(),mid:g=>{if(cv){const mv=Math.abs(Vs.tx-Vs.x)>=3;A.pet(g,{sp:cv.sp,st:4,x:Vs.x,y:380,s:.52,t:t+3,sd:2,act:sl?'sleep':mv?'walk':null,dir:Math.sign(Vs.tx-Vs.x)})}const s=(p.st<2?.86:.8)*(.9+(L.y-405)/50*.14)*(big||1);L.s=s;A.pet(g,{sp:p.sp||'bunny',st:p.st,x:L.x,y:L.y,s,t,act,at:busy?t-L.at:null,dir:L.dir,wear:S.wear,fd:L.fd})}});g.restore();
  if(top)A.fade(g,0,top,'rgba(245,245,244,1)');L.dy=dy;const bx=L.x*z+ox;
  const b=L.bub;if(b){b.style.transform=`translate(${Math.max(14,Math.min(388-b.offsetWidth,bx-b.offsetWidth/2))}px,${Math.max(6,L.y*z+dy-(p.st<2?138:p.st===2?146:p.st===3?172:196)*L.s*z-b.offsetHeight)}px)`;b.style.setProperty('--ax',(bx-Math.max(14,Math.min(388-b.offsetWidth,bx-b.offsetWidth/2)))+'px')}};
 return html`<div class="scn" style=${{height:h+'px'}} onClick=${e=>{const r=e.currentTarget.getBoundingClientRect(),k=402/r.width,x=((e.clientX-r.left)*k-ox)/z,y=((e.clientY-r.top)*k-L.dy)/z;if(Math.abs(x-L.x)<80*L.s&&y<L.y+8&&y>L.y-190*L.s){if(X.unans()&&tap)return tap();X.touch()}else if(y>350&&!slp()){L.tx=Math.max(80,Math.min(322,x));L.ty=Math.max(400,Math.min(462,y));L.wt=0;L.rs=0;L.act=null}}}><${X.Cv} w=${402} h=${h} live=${on} d=${draw} label=${S.pet.nm+'이 있는 공간'}/></div>`};
X.touch=()=>{L.wk=performance.now()/1e3;X.act('love');X.doit('love',X.pk('pet'))};
/* 새 알림이 오면 배너, 시간마다 질문 확인 */
let seen=null;X.Watch=()=>{const S=X.use();X.tick(4000);useEffect(()=>{X.chk()});useEffect(()=>{const l=S.nt.filter(n=>n.u===X.me);if(!seen||seen.u!==X.me){seen={u:X.me,s:new Set(l.map(n=>n.i))};return}const f=l.filter(n=>!seen.s.has(n.i));f.forEach(n=>seen.s.add(n.i));if(f[0]&&S.pet)X.note({t:f[0].t,x:f[0].x,sys:1,ic:html`<${X.Cv} w=${40} h=${40} d=${g=>A.pet(g,{st:Math.min(S.pet.st,4),sp:S.pet.sp||'bunny',x:20,y:38,s:.25,t:1,ns:1})}/>`,f:()=>X.open1(f[0])})});
 const p=S.pet;useEffect(()=>{if(p&&p.ev>(p.sn[X.me]||0)&&!X.E.some(e=>e.k==='grow')){const i=setTimeout(()=>X.go('grow'),500);return()=>clearTimeout(i)}});return null};
X.open1=n=>{X.set(s=>{const q=s.nt.find(q=>q.i===n.i);if(q)q.rd=1});const f=n.f;if(!f)return;if(f[0]==='tab')X.toTab(f[1]);else if(f[0]==='q')X.go('q',{n:f[1]});else X.go(f[0])};
})();
