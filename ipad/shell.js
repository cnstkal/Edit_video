/* 화면 크기·기기 틀·움직임(스프링). 화면 좌표는 13형 iPad Pro 1376×1032(세로 1032×1376), 틀 1466×1122 */
(function(){
const{S,U,html,I}=IP,{useEffect,useRef}=React;
let K=1,WW=1376,HH=1032;IP.k=()=>K;IP.W=()=>WW;IP.H=()=>HH;IP.mob=()=>document.body.classList.contains('mob');IP.land=()=>WW>HH;
const R=15,DK=345;/* 매직 키보드가 화면 아래로 보이는 높이 */
const fit=()=>{const b=document.body,r=document.documentElement.style,iw=innerWidth,ih=innerHeight,touch=matchMedia('(pointer:coarse)').matches,m=Math.min(iw,ih)<560||touch&&iw<1400;b.classList.toggle('mob',m);
 if(m){const vh=ih,mn=Math.min(iw,vh);K=mn/Math.max(744,Math.min(1032,mn));WW=Math.round(iw/K);HH=Math.round(vh/K)}else{const L=S.set.or!=='p',k0=!!S.set.mk&&L;WW=L?1376:1032;HH=L?1032:1376;const fw=WW+90,fh=HH+90+(k0?DK:0);K=Math.min(1,(iw-(S.set.pcl?40:90))/fw,(ih-78-14)/fh)}
 b.classList.toggle('por',HH>WW);b.classList.toggle('mkb',!!S.set.mk&&HH<WW&&!m);r.setProperty('--k',K);r.setProperty('--W',WW+'px');r.setProperty('--H',HH+'px');IP.onFit&&IP.onFit()};
IP.fit=fit;let ft=0;addEventListener('resize',()=>{cancelAnimationFrame(ft);ft=requestAnimationFrame(fit)});
/* 돌리기: 틀을 90도 돌렸다가 새 방향으로 놓음 */
let rb=0;IP.rotate=()=>{if(rb)return;if(S.set.rot){IP.alert('화면 방향이 고정되어 있음','제어 센터나 설정에서 화면 방향 고정을 끄면 돌릴 수 있습니다.');return}if(IP.mob()){IP.alert('기기를 직접 돌려 주세요','폰과 태블릿에서는 기기를 돌리면 화면도 함께 돌아갑니다.');return}
 rb=1;const e=document.getElementById('pad'),to=S.set.or==='p'?'l':'p',d=to==='p'?-90:90;const k0=K;if(S.set.rm){IP.set(s=>{s.set.or=to},'sys');fit();rb=0;return}e.style.transition='transform .46s cubic-bezier(.5,0,.3,1)';e.style.transform=`scale(${K*.86}) rotate(${d}deg)`;const A=document.getElementById('app');A.style.transition='filter .3s';A.style.filter='blur(14px) brightness(.8)';
 setTimeout(()=>{IP.set(s=>{s.set.or=to},'sys');fit();e.style.transition='none';e.style.transform=`scale(${K*.9})`;requestAnimationFrame(()=>requestAnimationFrame(()=>{e.style.transition='transform .3s cubic-bezier(.2,.9,.3,1)';e.style.transform='';A.style.filter='';setTimeout(()=>{e.style.transition=A.style.transition='';A.style.filter='';rb=0},320)}))},440)};
/* ── 스프링 ── c 지금 값, v 속도, t 목표(있는 열쇠만 움직임) */
const LY=IP.LY={};let run=0,last=0;const EPS={s:.0008,o:.01,r:.1,m:.003};
IP.paint=L=>{const c=L.c,e=L.el;if(!e)return;const f=L.fs&&c.m<.01&&c.s>.999,rd=f&&IP.mob()?0:L.rd==null?28:L.rd,n=Math.min(c.w,c.h),cw=c.w+(n-c.w)*c.m,ch=c.h+(n-c.h)*c.m,r=rd+(n*.235-rd)*c.m;
 if(L.pw!==c.w){e.style.width=c.w+'px';L.pw=c.w}if(L.ph!==c.h){e.style.height=c.h+'px';L.ph=c.h}
 e.style.transform=`translate3d(${c.x}px,${c.y}px,0)`+(c.r?` perspective(900px) rotateY(${c.r}deg)`:'')+(c.s!==1?` scale(${c.s})`:'');
 e.style.clipPath=c.m>.002?`inset(0 ${Math.max(0,c.w-cw)}px ${Math.max(0,c.h-ch)}px 0 round ${r}px)`:'none';e.style.borderRadius=rd+'px';e.style.opacity=c.o;e.style.boxShadow=c.m>.002?'none':'';if(L.ic){L.ic.style.opacity=c.m<.02?0:Math.min(1,Math.max(0,(c.m-.35)/.4));L.ic.style.width=L.ic.style.height=n+'px'}L.pt&&L.pt(c)};
const step=t=>{const dt=Math.min(.034,(t-last)/1000||.016);last=t;let on=0;for(const a in LY){const L=LY[a];if(!L.t)continue;let mv=0;const ks=Object.keys(L.t);for(let q=0;q<2;q++)ks.forEach(k=>{const d=L.c[k]-L.t[k];L.v[k]=(L.v[k]||0)+(-L.k*d-L.d*(L.v[k]||0))*dt/2;L.c[k]+=L.v[k]*dt/2});ks.forEach(k=>{const e=EPS[k]||.25;if(Math.abs(L.c[k]-L.t[k])>e||Math.abs(L.v[k])>e*24)mv=1});if(!mv){Object.assign(L.c,L.t);L.t=null;IP.paint(L);const f=L.fin;L.fin=null;f&&f()}else{IP.paint(L);on=1}}if(on)requestAnimationFrame(step);else{run=0;IP.settled&&IP.settled()}};
IP.go=(a,t,o={})=>{const L=LY[a];if(!L||!L.el)return;L.k=o.k||250;L.d=o.d||27;L.t={...t};L.fin=o.fin||null;L.el.style.visibility='visible';if(S.set.rm){Object.assign(L.c,L.t);L.t=null;IP.paint(L);const f=L.fin;L.fin=null;f&&f();IP.settled&&IP.settled();return}if(!run){run=1;last=performance.now();requestAnimationFrame(step)}};
IP.put=(a,c)=>{const L=LY[a];if(!L)return;L.t=null;L.v={};Object.assign(L.c,c);IP.paint(L)};
/* 화면 좌표 */
IP.pt=e=>{const A=document.getElementById('app').getBoundingClientRect();return[(e.clientX-A.left)/K,(e.clientY-A.top)/K]};IP.box=q=>{if(!q)return null;const A=document.getElementById('app').getBoundingClientRect(),r=q.getBoundingClientRect();return r.width?{x:(r.left-A.left)/K,y:(r.top-A.top)/K,w:r.width/K,h:r.height/K,el:q}:null};
IP.dkOn=()=>{const t=S.set;if(!t.auto)return !!t.dark;const h=new Date().getHours();return h>=18||h<6};
/* ── 틀 ── 버튼 자리는 공식 사진 기준: 윗변 왼쪽 음량, 왼쪽 위 전원, 윗변 가운데 Pencil 자리 */
IP.pen=v=>{IP.set(s=>{s.set.pcl=v},'sys');fit();if(v)IP.u({pcs:Date.now()});setTimeout(()=>{if(U.pcs&&Date.now()-U.pcs>2600)IP.u({pcs:0})},2800)};
IP.keyb=v=>{IP.set(s=>{s.set.mk=v},'sys');fit();IP.fire('kb');IP.KB&&IP.KB.re&&IP.KB.re()};
const Pen=()=>html`<div class='apn' aria-hidden='true'><i/><b/><u/></div>`;
IP.Frame=({children})=>{IP.use('sys');const t=S.set,b=(c,l,f)=>html`<button class=${'hw '+c} aria-label=${l} title=${l} onClick=${f}/>`;return html`<div class='wrap'><div class='box0'><div id='pad'>${b('pw','전원 버튼',()=>IP.side())}${b('vu','음량 크게',()=>IP.vol(1/16))}${b('vd','음량 작게',()=>IP.vol(-1/16))}<i class='lens'/>${t.pcl?html`<button class='pnd' aria-label='Apple Pencil 떼기' title='Apple Pencil 떼기' onClick=${()=>IP.pen(0)}><${Pen}/></button>`:null}<div id='app'>${children}</div></div>${IP.Deck?html`<${IP.Deck}/>`:null}</div></div>`};
IP.Bar0=()=>{IP.use('sys');const t=S.set;return html`<div class='tools'><button onClick=${()=>IP.rotate()} title='화면 돌리기'><${I} n='rotate-cw' s=${18}/><span>돌리기</span></button><button class=${t.pcl?'':'on'} aria-pressed=${!t.pcl} onClick=${()=>IP.pen(t.pcl?0:1)} title='Apple Pencil 들기'><${I} n='square-pen' s=${18}/><span>Pencil ${t.pcl?'들기':'붙이기'}</span></button><button class=${t.mk?'on':''} aria-pressed=${!!t.mk} onClick=${()=>IP.keyb(t.mk?0:1)} title='Magic Keyboard'><${I} n='keyboard' s=${18}/><span>키보드 ${t.mk?'분리':'연결'}</span></button></div>`};
/* ── 음량 표시·전원 ── */
let ht=0;IP.vol=d=>{IP.set(s=>{s.set.vol=Math.max(0,Math.min(1,Math.round((s.set.vol+d)*16)/16))},'sys');IP.mus&&IP.mus.vol();clearTimeout(ht);IP.u({hud:1});ht=setTimeout(()=>IP.u({hud:0}),1500)};
IP.Hud=()=>{IP.use('ui,sys');return html`<div class=${'hud gl3'+(U.hud?' on':'')} aria-hidden='true'><${I} n=${S.set.vol?'volume-2':'volume-x'} s=${17}/><i><u style=${{width:S.set.vol*100+'%'}}/></i></div>`};
IP.side=()=>{if(U.off){IP.u({off:0});return}IP.snd('iphone-lock',.7);IP.lockNow(1)};
IP.lockNow=off=>{if(document.activeElement)document.activeElement.blur();IP.u({lock:1,off:off?1:0,cc:0,nc:0,sp:0,lcu:0,mn:null,al:null,ban:null,ed:0,fo:'',mb:0,lib:0,expo:0,lm:null});IP.lay&&IP.lay()};
/* 집중 모드·벨소리 바뀜은 상태 줄 가운데에 잠깐 */
let it=0;IP.isl=(i,t,c,f)=>{clearTimeout(it);IP.u({isl:{i,t,c,f}});it=setTimeout(()=>IP.u({isl:null}),1700)};
IP.Isl=()=>{IP.use('ui,sys');const x=U.isl,p=U.pcs;return html`${x?html`<div class='sti gl3'><${I} n=${x.i} s=${16} f=${x.f} c=${x.c}/><b>${x.t}</b></div>`:null}${p?html`<div class='sti gl3 pcs' key=${p}><i class='pmi'/><b>Apple Pencil Pro</b><span>${S.set.pb}%</span><em><u style=${{width:S.set.pb+'%'}}/></em></div>`:null}`};
/* ── 알림 배너 ── */
IP.Banner=()=>{IP.use('ui');const b=U.ban,rf=useRef();useEffect(()=>{if(!b)return;const t=setTimeout(()=>IP.u({ban:null}),5200);return()=>clearTimeout(t)},[b&&b.k]);if(!b)return null;const dn=e=>{const y0=e.clientY;let y=0,m=0;IP.track(e,z=>{y=(z.clientY-y0)/K;if(Math.abs(y)>5)m=1;rf.current.style.transform=`translateY(${y<0?y:y*.3}px)`},()=>{if(!m){IP.u({ban:null});IP.openNt(b)}else if(y<-18)IP.u({ban:null});else rf.current.style.transform=''})};return html`<div class='ban gl3 tn' key=${b.k} ref=${rf} role='status' onPointerDown=${dn}><${IP.AI} a=${b.a} s=${42}/><div><b>${b.t}</b><p>${b.b}</p></div><small>지금</small></div>`};
IP.openNt=n=>{const g=n.v;IP.set(s=>{s.nt=s.nt.filter(q=>q.id!==n.id)},'sys');IP.open(n.a,n.a==='msg'&&g?{v:'room',g:{id:g}}:{})};
})();
