/* 창 다루기: 자리 계산(혼자·타일·전체 화면·Slide Over·Exposé·스테이지 매니저), 열기·닫기·최소화·옮기기·크기 바꾸기.
   창 w={id,a,x,y,w,h,z,fs,tl,min,so,g}. 자리는 S.wins 에 저장되고 움직임은 shell.js 스프링이 맡음 */
(function(){
const{S,U}=IP,G=10,LY=IP.LY,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),W=IP.W,H=IP.H;
Object.assign(U,{home:1,wf:'',expo:0,mb:0,lm:null,lib:0,dk:0});
S.wins=(S.wins||[]).filter(w=>w&&w.a);S.geo=S.geo||{};if(S.spx==null){S.spx=.5;S.spy=.5}
const find=id=>S.wins.find(w=>w.id===id);IP.win=find;
const open=()=>S.wins.filter(w=>!w.min),ord=()=>open().filter(w=>!w.so).sort((a,b)=>a.z-b.z),mz=()=>S.wins.reduce((m,w)=>Math.max(m,w.z||0),0);
const stage=()=>S.set.mt==='stage'&&IP.land()&&W()>1000;IP.stg=stage;
const cur=()=>{const l=ord();if(!stage())return l;const g=S.sg||(l.length?l[l.length-1].g:0);return l.filter(w=>w.g===g)};IP.cur=cur;IP.topw=()=>{const l=cur();return U.home?null:l[l.length-1]||null};
/* 타일 자리: 나누는 선은 끌어서 바꿀 수 있음 */
const TL={l:()=>[0,0,S.spx,1],r:()=>[S.spx,0,1-S.spx,1],t:()=>[0,0,1,S.spy],b:()=>[0,S.spy,1,1-S.spy],tl:()=>[0,0,S.spx,S.spy],tr:()=>[S.spx,0,1-S.spx,S.spy],bl:()=>[0,S.spy,S.spx,1-S.spy],br:()=>[S.spx,S.spy,1-S.spx,1-S.spy],a3:()=>[0,0,1/3,1],b3:()=>[1/3,0,1/3,1],c3:()=>[2/3,0,1/3,1]};IP.TL=TL;
const trc=k=>{const[x,y,w,h]=TL[k](),g=6;return{x:g+x*(W()-g),y:g+y*(H()-g),w:w*(W()-g)-g,h:h*(H()-g)-g}};IP.trc=trc;
const only=a=>IP.APP[a]&&IP.APP[a].ph;
const rc=w=>{if(w.so){const h=Math.min(H()-70,900),y=(H()-h)/2+8,ww=Math.min(400,W()*.5);return{x:w.so==='r'?W()-ww-14:14,y,w:ww,h}}if(w.fs)return{x:0,y:0,w:W(),h:H()};if(w.tl)return trc(w.tl);const ww=Math.min(w.w,W()-8),h=Math.min(w.h,H()-40);return{x:cl(w.x,90-ww,W()-90),y:cl(w.y,26,H()-60),w:ww,h}};IP.rc=rc;
/* 아이콘 자리: 폴더 안 → 홈의 지금 쪽 → Dock */
const icon=a=>{const q=s=>document.querySelector(s);const e=q(`.fold .ii[data-a="${a}"]`)||U.home&&!U.lib&&q(`.hp.now [data-a="${a}"] .ii`)||q(`.dok:not(.hid) [data-a="${a}"] .ii`)||q(`.dok:not(.hid) [data-fa~="${a}"] .ii`)||U.home&&q(`.hp.now [data-fa~="${a}"] .ii`);return IP.box(e)};IP.icr=icon;
const ict=(w,r0)=>{const r=rc(w),n=Math.min(r.w,r.h),i=r0||icon(w.a);return i?{...r,x:i.x,y:i.y,s:i.w/n,o:1,r:0,m:1}:{...r,x:r.x+r.w*.06,y:r.y+r.h*.1+40,s:.88,o:0,r:0,m:0}};
/* Exposé: 모두 겹치지 않게 줄지어 */
let EX={};const expo=()=>{EX={};const l=S.wins.filter(w=>!w.so).sort((a,b)=>b.z-a.z).slice(0,12),n=l.length;if(!n)return;const rows=n<=(IP.land()?3:2)?1:n<=(IP.land()?8:6)?2:3,per=Math.ceil(n/rows),top=70,bt=H()-150,gh=(bt-top)/rows,gap=34,R=[];for(let i=0;i<n;i+=per)R.push(l.slice(i,i+per));
 R.forEach((q,j)=>{const z=q.map(w=>rc(w)),mh=Math.min(gh-70,rows===1?H()*.52:9e9),sc=z.map(r=>Math.min(mh/r.h,.62));let tw=z.reduce((a,r,i)=>a+r.w*sc[i],0)+gap*(q.length-1);const f=Math.min(1,(W()-90)/tw);tw*=f;let x=(W()-tw)/2;q.forEach((w,i)=>{const s=sc[i]*f,r=z[i];EX[w.id]={x,y:top+j*gh+36+(gh-70-r.h*s)/2,s,w:r.w,h:r.h};x+=r.w*s+gap*f})})};
IP.exr=id=>EX[id];
/* 스테이지 매니저: 지금 묶음 말고 나머지는 왼쪽에 */
const strip=()=>{const g=S.sg,seen=[],l=[...ord()].reverse();l.forEach(w=>{if(w.g!==g&&!seen.includes(w.g))seen.push(w.g)});return seen.slice(0,4)};IP.strip=strip;
const sthid=()=>cur().some(w=>w.fs||w.tl||w.x<166)&&!U.sts;IP.sthid=sthid;
const tgt=w=>{const r=rc(w);if(U.expo&&!w.so){const e=EX[w.id];return e?{...r,x:e.x,y:e.y,s:e.s,o:1,r:0,m:0}:{...r,s:.6,o:0,r:0,m:0}}
 if(w.min)return ict(w);if(w.so){return{...r,x:w.off?(w.so==='r'?W()+16:-r.w-16):r.x,s:1,o:1,r:0,m:0}}
 if(U.home)return w.id===U.hl?ict(w):{...r,x:r.x+r.w*.09,y:r.y+r.h*.09,s:.82,o:0,r:0,m:0};
 if(stage()&&w.g!==S.sg){const i=strip().indexOf(w.g),q=S.wins.filter(x=>x.g===w.g&&!x.min).sort((a,b)=>b.z-a.z),j=q.indexOf(w),s=Math.min(138/r.w,118/r.h);if(i<0)return{...r,x:-240,y:H()/2,s,o:0,r:0,m:0};return{...r,x:(sthid()?-230:26)+j*12,y:H()/2-(strip().length*168)/2+i*168+12+(118-r.h*s)/2-j*8,s,o:1,r:16,m:0}}
 return{...r,s:1,o:1,r:0,m:0}};
/* 바뀐 창만 새 자리로 */
/* 너비 갈래(c·m·l)가 바뀐 창만 안쪽을 다시 그림: 나란히 놓기·가운데 손잡이·돌리기 */
const wcf=w=>{const L=LY[w.id],k=IP.wc(rc(w).w);if(L&&L.wc!==k){const f=L.wc;L.wc=k;if(f)IP.fire('w:'+w.id)}};
IP.lay=(o={})=>{if(U.expo)expo();const all=S.wins.slice().sort((a,b)=>a.z-b.z);all.forEach((w,i)=>{const L=LY[w.id];if(!L||!L.el||L.drag)return;wcf(w);const t=tgt(w),k=JSON.stringify(t);L.fs=!!(w.fs&&!w.so);L.el.style.zIndex=w.so?85:10+i;L.el.classList.toggle('foc',U.wf===w.id&&!U.home);L.el.classList.toggle('fsw',L.fs);L.el.classList.toggle('mini',t.s<.9);L.el.style.setProperty('--st',(!w.so&&(w.fs||t.y<24))?(IP.mob()?24:28)+'px':'12px');if(L.key===k&&!L.t)return;if(L.key===k)return;L.key=k;const big=L.c.w!==t.w||L.c.h!==t.h;if(o.now)IP.put(w.id,t);else IP.go(w.id,t,o.k?o:{k:big?210:240,d:big?26:26})});cull();IP.fire('dock')};
/* 안 보이는 창은 그리지 않음 */
const cull=()=>{if(U.expo)return;const l=ord(),i=l.findLastIndex(w=>w.fs&&LY[w.id]&&!LY[w.id].t);S.wins.forEach(w=>{const L=LY[w.id];if(!L||!L.el||L.t||L.drag)return;const below=i>=0&&l.indexOf(w)>=0&&l.indexOf(w)<i&&!U.home&&(!stage()||w.g===S.sg);L.el.style.visibility=L.c.o<.02||w.min||U.home&&!w.so||below||w.so&&w.off||L.c.x<-L.c.w*L.c.s-20?'hidden':'visible'})};IP.settled=cull;
IP.onFit=()=>{for(const a in LY)LY[a].key='';IP.lay({now:1});IP.fire('ui')};
const foc=id=>{const w=id&&find(id);U.wf=w?id:'';U.app=w?w.a:''};
const wset=(f,c)=>IP.set(f,c||'wm');
/* 앞으로 가져오기 */
IP.raise=id=>{const w=find(id);if(!w)return;const chg=U.wf!==id;if(w.z<mz()||chg){w.z=mz()+1;if(stage()&&!w.so)S.sg=w.g;foc(id);IP.u({},'ui');wset(()=>{});IP.lay()}};
const refoc=()=>{const t=IP.topw();foc(t?t.id:'')};
const sizeOf=a=>{const X=IP.APP[a],g=S.geo[a],s=X.dw||[900,680];if(X.ph)return{w:402,h:Math.min(860,H()-140)};if(g)return{...g};return{w:Math.min(s[0],W()-60),h:Math.min(s[1],H()-150)}};
let nid=0;
IP.open=(a,o={})=>{const X=IP.APP[a];if(!X)return;if(U.lock){IP.after=()=>IP.open(a,o);IP.unlock();return}if(o.v)IP.set(s=>{s.nv[a]=o.v==='root'?[]:[[o.v,o.g]]},a);if(o.st){IP.WS={...(IP.WS||{}),[a]:o.st};setTimeout(()=>IP.fire(a),30)}
 let w=o.nw?null:S.wins.filter(x=>x.a===a).sort((p,q)=>q.z-p.z)[0];const wasHome=U.home,fr=o.from||icon(a),z=mz()+1,nx={sp:0,nc:0,cc:0,ban:null,mn:null,ed:0,mb:0,lib:0,expo:0,home:0,fo:'',lm:null,dk:0};
 IP.set(s=>{s.rec=[a,...s.rec.filter(x=>x!==a)].slice(0,8)},'rec');if(document.activeElement)document.activeElement.blur();
 if(w){if(wasHome&&S.set.mt==='full')S.wins.forEach(x=>{if(x!==w&&!x.so)x.z=Math.min(x.z,w.z)});const back=w.min||wasHome;w.min=0;w.off=0;if(o.tl){w.tl=o.tl;w.fs=0;w.so=0}if(o.fs){w.fs=1;w.tl=0}if(o.at&&!o.tl){w.fs=0;w.tl=0;w.so=0;Object.assign(w,pos(o.at,w))}w.z=z;if(stage()){if(o.join)w.g=S.sg;S.sg=w.g}foc(w.id);const L=LY[w.id];if(L&&back&&L.c.o<.05){IP.put(w.id,ict(w,fr));L.key=''}if(L&&wasHome&&fr&&L.c.o<.4)IP.put(w.id,ict(w,fr));U.hl='';IP.u(nx);wset(()=>{});IP.lay();return w.id}
 const g=sizeOf(a),n=cur().filter(x=>!x.fs&&!x.tl).length,x0=stage()?Math.max(190,(W()-g.w)/2+60):g.x!=null?g.x:(W()-g.w)/2,y0=g.y!=null?g.y:Math.max(44,(H()-120-g.h)/2);w={id:a+'~'+Date.now().toString(36)+nid++,a,x:x0,y:y0,w:g.w,h:g.h,z,fs:o.fs||!X.ph&&!stage()&&!o.at&&!o.nw&&g.x==null||S.set.mt==='full'&&!X.ph||W()<900&&!X.ph?1:0,tl:o.tl||0,min:0,so:0,g:stage()&&o.join&&S.sg?S.sg:Date.now()+nid};
 if(o.tl)w.fs=0;if(!w.fs&&!w.tl&&!o.at){const hit=()=>cur().some(q=>!q.fs&&!q.tl&&Math.abs(q.x-w.x)<16&&Math.abs(q.y-w.y)<16);let i=0;while(hit()&&i++<8){w.x+=38;w.y+=34;if(w.y+w.h>H()-60||w.x+w.w>W()-10){w.x=Math.max(stage()?190:20,w.x-300);w.y=48}}}
 if(o.at&&!o.tl){w.fs=0;Object.assign(w,pos(o.at,w))}w._f=fr;if(stage())S.sg=w.g;S.wins=[...S.wins,w];foc(w.id);U.hl='';IP.u(nx);wset(()=>{});IP.lay();return w.id};
const pos=(at,w)=>({x:cl(at.x-w.w/2,8,Math.max(8,W()-w.w-8)),y:cl(at.y-30,36,Math.max(36,H()-w.h-20))});
/* 창 하나가 화면에 붙었을 때(Win 이 부름) */
IP.born=(id,el,ic)=>{const w=find(id);if(!w)return;const L=LY[id]={el,ic,c:{x:0,y:0,w:0,h:0,s:1,o:0,r:0,m:0},v:{},t:null,key:''};if(w._f!==undefined){const f=w._f;delete w._f;Object.assign(L.c,ict(w,f));IP.paint(L);IP.lay()}else{Object.assign(L.c,tgt(w));IP.paint(L);IP.lay({now:1})}};
IP.gone=id=>{delete LY[id]};
IP.closew=id=>{const w=find(id);if(!w)return;if(!w.fs&&!w.tl&&!w.so&&!only(w.a))S.geo[w.a]={x:w.x,y:w.y,w:w.w,h:w.h};const L=LY[id],end=()=>{IP.flushw&&IP.flushw(id);S.wins=S.wins.filter(x=>x.id!==id);if(U.wf===id||!U.wf)refoc();if(!S.wins.some(x=>!x.min)&&!U.expo){U.home=1;U.app=''}if(!S.wins.length)U.expo=0;if(stage()&&!cur().length){const l=ord();if(l.length){S.sg=l[l.length-1].g;refoc()}}IP.u({});wset(()=>{});IP.lay()};if(document.activeElement&&L&&L.el.contains(document.activeElement))document.activeElement.blur();if(!L)return end();L.drag=1;IP.go(id,{s:L.c.s*.9,o:0,x:L.c.x+L.c.w*L.c.s*.05,y:L.c.y+L.c.h*L.c.s*.05},{k:420,d:36,fin:end})};
IP.quit=a=>S.wins.filter(w=>w.a===a).forEach(w=>IP.closew(w.id));
IP.minw=id=>{const w=find(id);if(!w)return;U.dk=1;IP.fire('dock');w.min=1;w.so=0;refoc();if(!cur().length&&!stage()){U.home=1;U.app=''}IP.u({lm:null});wset(()=>{});requestAnimationFrame(()=>IP.lay());setTimeout(()=>{IP.u({dk:0},'dock')},900)};
IP.fsw=(id,v)=>{const w=find(id);if(!w||only(w.a))return;w.fs=v==null?(w.fs?0:1):v;w.tl=0;w.so=0;w.min=0;U.home=0;U.expo=0;if(!w.fs&&S.set.mt==='full'){w.w=Math.min(w.w,W()-80);w.h=Math.min(w.h,H()-140)}IP.raise(id);wset(()=>{});IP.u({lm:null,mb:0});IP.lay()};
IP.tile=(id,k)=>{const w=find(id);if(!w)return;if(only(w.a)&&k!=='so'){IP.alert('이 앱은 크기를 바꿀 수 없음','iPhone용 앱이라 정해진 크기의 창으로만 열립니다.');return}U.home=0;U.expo=0;w.fs=0;w.min=0;w.tl=0;w.so=0;if(k==='so'){S.wins.forEach(x=>{if(x.so){x.so=0}});w.so='r';w.off=0}else if(k==='c'){w.x=(W()-w.w)/2;w.y=Math.max(40,(H()-w.h)/2-30)}else w.tl=k;if(k==='l'||k==='r'){const o=cur().filter(x=>x!==w&&(x.fs||x.tl==='l'||x.tl==='r')).pop();if(o&&!only(o.a)){o.fs=0;o.tl=k==='l'?'r':'l'}}foc(id);w.z=mz()+1;wset(()=>{});IP.u({lm:null,mb:0});IP.lay()};
/* 화면 정리: 열린 창을 개수에 맞게 나눠 놓음 */
IP.arr=()=>{const l=cur().filter(w=>!only(w.a)).reverse().slice(0,4),n=l.length,P=n===1?['']:n===2?['l','r']:n===3?['a3','b3','c3']:['tl','tr','bl','br'];S.spx=S.spy=.5;l.forEach((w,i)=>{w.so=0;w.fs=P[i]?0:1;w.tl=P[i]||0});wset(()=>{});IP.u({mb:0,lm:null});IP.lay()};
IP.home=()=>{if(document.activeElement)document.activeElement.blur();const z={sp:0,cc:0,nc:0,mb:0,lm:null,mn:null,al:null,dk:0};if(U.expo){U.hl='';IP.u({...z,expo:0,home:1,app:'',wf:'',lib:0});IP.lay();return}if(U.home){if(U.cc||U.nc||U.sp||U.fo||U.ed||U.lib)IP.u({...z,fo:'',ed:0,lib:0});else{IP.u({...z,page:0})}return}const t=IP.topw();U.hl=t?t.id:'';IP.u({...z,home:1,app:'',wf:''});requestAnimationFrame(()=>IP.lay({k:215,d:25}))};
IP.back0=()=>{if(!S.wins.some(w=>!w.min))return;U.home=0;refoc();IP.u({lib:0});IP.lay()};
IP.expose=()=>{if(document.activeElement)document.activeElement.blur();if(U.expo)return IP.expoEnd();if(!S.wins.length){IP.home();return}IP.u({expo:1,mb:0,lm:null,cc:0,nc:0,sp:0,lib:0,fo:'',ed:0,mn:null,wh:U.home});IP.lay({k:230,d:27})};
IP.expoEnd=id=>{const w=id&&find(id);if(w){w.min=0;w.off=0;w.z=mz()+1;if(stage())S.sg=w.g;U.home=0;foc(id)}else{U.home=U.wh?1:0;if(U.home)foc('');else refoc()}IP.u({expo:0});wset(()=>{});IP.lay()};
IP.mode=m=>{IP.set(s=>{s.set.mt=m},'sys');S.wins.forEach(w=>{if(m==='full'&&!only(w.a)&&!w.so){w.fs=1;w.tl=0}else if(m!=='full'&&w.fs&&W()>900){w.fs=0;w.w=Math.min(w.w,W()-120);w.h=Math.min(w.h,H()-170)}if(m==='stage'){if(!w.so&&!only(w.a)){w.tl=0;w.fs=0;w.w=Math.min(w.w,W()-260);w.h=Math.min(w.h,H()-150);w.x=Math.max(190,(W()-w.w)/2+60);w.y=Math.max(44,(H()-90-w.h)/2)}if(!w.g)w.g=Date.now()+ ++nid;if(!w.tl&&!w.fs&&w.x<190)w.x=Math.min(196,Math.max(190,W()-w.w-20))}});const t=ord().pop();if(m==='stage'&&t)S.sg=t.g;refoc();wset(()=>{});IP.u({});IP.lay()};
/* ── 창 옮기기 ── */
const zone=(x,y)=>{const e=22,l=x<e,r=x>W()-e;if(l||r)return y<H()*.2?(l?'tl':'tr'):y>H()*.8?(l?'bl':'br'):l?'l':'r';return y<9?'fs':''};
const snap=z=>{const p=document.querySelector('.snp');if(!p)return;const r=z&&(z==='fs'?{x:0,y:0,w:W(),h:H()}:trc(z));p.classList.toggle('on',!!z);if(r)p.style.cssText=`transform:translate3d(${r.x}px,${r.y}px,0);width:${r.w}px;height:${r.h}px`};IP.snapz=snap;IP.zone=zone;
IP.moveWin=(e,id)=>{const w=find(id),L=LY[id];if(!w||!L||w.fs&&S.set.mt==='full')return;const[px,py]=IP.pt(e),x0=L.c.x,y0=L.c.y,w0=L.c.w;let m=0,z='',h=[],fx=0,fy=py-y0;IP.track(e,q=>{const[x,y]=IP.pt(q);if(!m){if(Math.hypot(x-px,y-py)<5)return;m=1;L.drag=1;L.el.classList.add('mvg');fx=(px-x0)/w0;if(!w.so&&(w.tl||w.fs)){const nw=Math.min(w.w,W()-40),nh=Math.min(w.h,H()-120);w.tl=0;w.fs=0;L.fs=0;L.el.classList.remove('fsw');L.el.style.setProperty('--st','12px');fy=Math.min(fy,40);IP.go(id,{w:nw,h:nh},{k:260,d:28})}document.body.classList.add('wdr')}
  h.push([q.timeStamp,x,y]);if(h.length>6)h.shift();L.c.x=x-fx*L.c.w;L.c.y=y-fy;if(!w.so)L.c.y=Math.max(-4,L.c.y);IP.paint(L);if(!w.so&&!only(w.a)){z=zone(x,y);snap(z)}},q=>{if(!m)return;const[x,y]=IP.pt(q),a=h[0]||[q.timeStamp,x,y],dt=Math.max(16,q.timeStamp-a[0]),vx=(x-a[1])/dt;L.drag=0;L.el.classList.remove('mvg');document.body.classList.remove('wdr');snap('');L.t=null;L.key='';if(w.so){if(w.so==='r'&&(vx>.7||x>W()-60)||w.so==='l'&&(vx<-.7||x<60)){w.off=1;refoc()}else w.so=L.c.x+L.c.w/2<W()/2?'l':'r';wset(()=>{});IP.lay();return}
  if(!z&&!only(w.a)&&Math.abs(vx)>1.7)z=vx<0?'l':'r';if(z){if(z==='fs')IP.fsw(id,1);else{w.tl=z;wset(()=>{});IP.lay()}return}w.x=cl(L.c.x+vx*60,90-w.w,W()-90);w.y=cl(L.c.y,2,H()-60);wset(()=>{});IP.lay()})};
/* ── 크기 바꾸기: d 는 'e','s','se','w','n','nw'… ── */
IP.sizeWin=(e,id,d)=>{e.stopPropagation();const w=find(id),L=LY[id];if(!w||!L||only(w.a))return;const[px,py]=IP.pt(e),f0=w.fs,r=f0?{x:24,y:34,w:W()-24,h:H()-34}:{...rc(w)},mw=(IP.APP[w.a].mn||[340,320])[0],mh=(IP.APP[w.a].mn||[340,320])[1];let m=0,c='';IP.track(e,q=>{const[x,y]=IP.pt(q),dx=x-px,dy=y-py;if(!m){if(Math.hypot(dx,dy)<3)return;m=1;L.drag=1;L.t=null;L.v={};L.fs=0;w.fs=0;w.tl=0;L.el.classList.add('rsz');L.el.classList.remove('fsw')}const n={...r};if(d.includes('e'))n.w=cl(r.w+dx,mw,W()-r.x+20);if(d.includes('s'))n.h=cl(r.h+dy,mh,H()-r.y+10);if(d.includes('w')){n.w=cl(r.w-dx,mw,r.x+r.w);n.x=r.x+r.w-n.w}if(d.includes('n')){n.h=cl(r.h-dy,mh,r.y+r.h-2);n.y=r.y+r.h-n.h}Object.assign(L.c,n);L.el.style.setProperty('--st',n.y<24?'28px':'12px');IP.paint(L);const k=IP.wc(n.w);if(k!==c){c=k;Object.assign(w,n);IP.fire('w:'+id)}},()=>{if(!m)return;L.drag=0;L.key='';L.el.classList.remove('rsz');Object.assign(w,{x:L.c.x,y:L.c.y,w:L.c.w,h:L.c.h});if(w.x<30&&w.y<40&&w.x+w.w>W()-24&&w.y+w.h>H()-24){w.fs=1;w.w=W()*.7;w.h=H()*.7}wset(()=>{},'wm,w:'+id);IP.fire('w:'+id);IP.lay()})};
IP.wc=w=>w<620?'c':w<900?'m':'l';
/* 나란히 놓은 두 창 사이 선 */
IP.divs=()=>{if(U.home||U.expo||U.lock)return[];const l=cur().slice(-4),t=l.map(w=>w.fs||!w.tl?'':w.tl);const topf=l.findLastIndex(w=>w.fs),v=l.filter((w,i)=>i>topf).map(w=>w.tl).filter(Boolean),r=[];if(v.some(k=>/^(l|tl|bl)$/.test(k))&&v.some(k=>/^(r|tr|br)$/.test(k)))r.push('x');if(v.some(k=>/^(t|tl|tr)$/.test(k))&&v.some(k=>/^(b|bl|br)$/.test(k)))r.push('y');return r};
IP.divDrag=(e,d)=>{const k=d==='x'?'spx':'spy';IP.track(e,q=>{const p=IP.pt(q),v=d==='x'?p[0]/W():p[1]/H();S[k]=cl(v,.12,.88);S.wins.forEach(w=>{if(w.tl&&LY[w.id]){const r=rc(w);LY[w.id].key='';IP.put(w.id,r);wcf(w)}});IP.fire('div')},()=>{const v=S[k];if(v<.17||v>.83){const lo=v<.17,A=d==='x'?(lo?/^(l|tl|bl)$/:/^(r|tr|br)$/):(lo?/^(t|tl|tr)$/:/^(b|bl|br)$/);const l=cur(),out=l.filter(w=>w.tl&&A.test(w.tl)),st=l.filter(w=>w.tl&&!A.test(w.tl));S[k]=.5;out.forEach(w=>{w.tl=0;w.min=1});st.forEach(w=>{if(d==='x'&&/^[lr]$/.test(w.tl)||d==='y'&&/^[tb]$/.test(w.tl)){w.tl=0;w.fs=1}});refoc()}else S[k]=[1/3,.5,2/3].find(s=>Math.abs(s-v)<.045)||v;IP.set(()=>{},'wm,div');S.wins.forEach(w=>IP.fire('w:'+w.id));IP.lay()})};
})();
