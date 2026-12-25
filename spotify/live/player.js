/* 스포티파이 재생기: 진짜 <audio> 하나, 대기열, 기기 전환. 전역 SP, SP.P
   모바일과 PC(또는 여러 탭)는 localStorage 로 같은 자료를 쓰고, BroadcastChannel 로 어느 화면에서 소리가 나는지 주고받음 */
(function(){
const R=FR,{$,$$,esc,S,F,A}=R,X=window.SP={PC:!!window.SPW},I=SPA.I;
X.ic=(n,z,c)=>`<svg class="ic ${c||''}" viewBox="0 0 256 256" style="width:${z||24}px;height:${z||24}px" aria-hidden="true"><path fill="currentColor" d="${I[n]||''}"/></svg>`;X.logo=(z,c)=>`<svg class="z-lg" viewBox="0 0 24 24" style="width:${z}px;height:${z}px" role="img" aria-label="Spotify"><path fill="${c||'#1ed760'}" d="${SPA.LOGO}"/></svg>`;
X.src=p=>F[p]||(/^v\d/.test(p)?'../tiktok/v/':/^x\d/.test(p)?'../pinterest/p/':'../fromm/p/')+p+'.jpg';X.im=(p,c)=>`<img class="${c||''}" src="${X.src(p)}" alt="" draggable="false" loading="lazy">`;
const by=(l,i)=>S[l].find(o=>o.id===i);X.tr=i=>i&&i[0]==='e'?by('ep',i):by('tr',i);X.ar=i=>by('ar',i);X.us=i=>i==='me'?S.me:i==='sp'?{n:'Spotify',p:''}:by('us',i)||{n:'',p:'s1'};
/* 곡·방송을 같은 모양으로: 제목, 아래 글, 커버, 길이 */
X.t=i=>{const t=X.tr(i);if(!t)return null;const e=i[0]==='e',c=by(e?'sh':'al',e?t.sh:t.al);return{id:i,ep:e,t:t.t,s:e?c.n:X.ar(t.a).n,a:t.a,al:e?'sh:'+t.sh:'al:'+t.al,an:c.n,p:t.p||c.p,du:t.du||SPD.PS[t.f][0]/t.rt,mv:t.mv,ly:t.ly||'',f:t.f,rt:t.rt,pc:t.pc||0,ds:t.ds,ago:t.ago,d:c.d,ty:c.ty}};
X.mm=s=>{s=Math.max(0,Math.floor(s||0));return(s/60|0)+':'+R.p2(s%60)};X.num=n=>Number(n||0).toLocaleString('ko-KR');
/* 색: 커버마다 정해 둔 것, 올린 사진은 평균으로 */
const cc={};X.co=p=>{if(SPD.CO[p])return SPD.CO[p];if(cc[p])return cc[p];if(F[p]){cc[p]='#444';const m=new Image();m.onload=()=>{const c=document.createElement('canvas');c.width=c.height=8;const g=c.getContext('2d');g.drawImage(m,0,0,8,8);const d=g.getImageData(0,0,64,1).data.length?g.getImageData(0,0,8,8).data:[];let r=0,q=0,b=0;for(let i=0;i<d.length;i+=4){r+=d[i];q+=d[i+1];b+=d[i+2]}const k=64*1.35;cc[p]=`rgb(${r/k|0},${q/k|0},${b/k|0})`;R.re()};m.src=F[p]}return cc[p]||'#535353'};
/* ── 재생 ── */
const au=new Audio();au.preload='auto';au.preservesPitch=au.webkitPreservesPitch=false;let want=0,start=0,cur='',tmr=0,te=0;
const ME=R.id(),NM=X.PC?'이 컴퓨터':/iPhone|Android/.test(navigator.userAgent)?'이 휴대폰':'iPhone',KD=X.PC?'pc':'ph',PE={};let act=ME,rs=null,ch=null;try{ch=new BroadcastChannel('edit-video-spotify')}catch(e){}
const post=m=>ch&&ch.postMessage(Object.assign({id:ME,nm:X.PC?'컴퓨터':'iPhone',kd:KD},m)),far=()=>act!==ME&&PE[act]?PE[act]:null;
const P=X.P={au,get now(){return S.q.now},get on(){const r=far();return r?!!(rs&&rs.on):want&&!au.paused},get pos(){if(far()&&rs)return Math.min(P.du,rs.pos+(rs.on?(Date.now()-rs.at)/1000:0));return cur===S.q.now&&au.readyState?au.currentTime/(X.t(cur)||{rt:1}).rt:S.q.pos||0},get du(){const t=X.t(S.q.now);return t?t.du:0},get far(){return far()},get tmr(){return te},
 devs:()=>[{id:ME,nm:NM,kd:KD,on:act===ME}].concat(Object.keys(PE).map(k=>({id:k,nm:PE[k].nm,kd:PE[k].kd,on:act===k}))),
 load(pos){const t=X.t(S.q.now);if(!t)return;cur=t.id;start=pos||0;S.q.pos=start;au.src=X.tr(t.id).au&&F['au-'+t.id]||'../soundcloud/a/'+t.f+'.mp3';au.volume=S.vol;const set=()=>{au.defaultPlaybackRate=au.playbackRate=t.rt;if(start)au.currentTime=start*t.rt};au.onloadedmetadata=set;au.load();
  if('mediaSession' in navigator)try{navigator.mediaSession.metadata=new MediaMetadata({title:t.t,artist:t.s,album:t.an,artwork:[{src:new URL(X.src(t.p),location.href).href}]})}catch(e){}},
 go(){if(!S.q.now)return;take();want=1;const p=au.play();p&&p.catch(e=>{if(e.name==='AbortError')return;want=0;R.toast('브라우저가 막아서 재생할 수 없어요. 한 번 더 눌러 주세요');P.ui()});P.ui()},
 stop(){want=0;au.pause();S.q.pos=P.pos;R.keep();P.ui();st()},
 log(){const t=S.q.now;if(S.set.priv||!t)return;S.hist=[{id:t,at:Date.now()}].concat(S.hist.filter((h,i)=>!(i===0&&h.id===t))).slice(0,60);const k=S.q.ctx;if(k&&X.g(k)){S.rec=[k].concat(S.rec.filter(r=>r!==k)).slice(0,20);const l=S.lb.find(l=>l.k===k);if(l)l.pl=Date.now()}},
 chg(play){R.keep();if(play){P.load(0);P.log();P.go()}else{P.load(0);P.ui()}X.onnow&&X.onnow();st()},
 play(l,i,ctx){if(!l.length)return R.toast('재생할 곡이 없어요');const q=S.q;q.o=l.slice();q.ctx=ctx||'';q.now=l[i=i||0];if(q.sh)mix();else{q.l=l.slice();q.i=i}P.chg(1)},
 tog(){if(!S.q.now)return;if(P.on)P.stop();else{if(cur!==S.q.now)P.load(S.q.pos);P.go();st()}},
 next(auto){const q=S.q,w=want||auto;if(auto&&q.rp===2){au.currentTime=0;return P.go()}if(q.up.length){q.now=q.up.shift();return P.chg(w)}if(q.i+1>=q.l.length){if(q.rp===1||(!auto&&!S.set.auto)){q.i=-1}else if(S.set.auto){const c=X.tr(q.l[q.l.length-1]);const n=S.tr.filter(t=>!q.l.includes(t.id)).sort((a,b)=>(b.a===c.a)-(a.a===c.a)||b.pc-a.pc)[0];if(n){q.l.push(n.id);q.rc=1}else q.i=-1}else{want=0;au.pause();P.seek(0);P.ui();return st()}}q.i++;q.now=q.l[q.i];P.chg(w)},
 prev(){const q=S.q;if(P.pos>3||q.i<1&&q.rp!==1)return P.seek(0);q.i=q.i<1?q.l.length-1:q.i-1;q.now=q.l[q.i];P.chg(want)},
 seek(s){s=Math.max(0,Math.min(P.du-.1,s));if(cur!==S.q.now)P.load(s);start=s;S.q.pos=s;if(au.readyState)au.currentTime=s*X.t(cur).rt;R.keep();P.tick(1);st()},
 shuf(){const q=S.q;q.sh=q.sh?0:1;if(q.sh)mix();else{const o=q.o||q.l;q.l=o.slice();q.i=Math.max(0,q.l.indexOf(q.now))}R.keep();P.ui();X.onnow&&X.onnow()},
 loop(){S.q.rp=(S.q.rp+1)%3;R.keep();P.ui()},
 vol(v){S.vol=Math.max(0,Math.min(1,v));if(S.vol)S.lv0=S.vol;au.volume=S.vol;R.keep();P.ui()},mute(){P.vol(S.vol?0:S.lv0||.8)},
 add(ids){S.q.up.push(...ids);R.keep();X.onnow&&X.onnow()},rmu(i){S.q.up.splice(i,1);R.keep();X.onnow&&X.onnow()},rml(i){S.q.l.splice(i,1);R.keep();X.onnow&&X.onnow()},clr(){S.q.up=[];R.keep();X.onnow&&X.onnow()},mvu(i,j){const u=S.q.up;if(j<0||j>=u.length)return;u.splice(j,0,u.splice(i,1)[0]);R.keep();X.onnow&&X.onnow()},jmu(i){const q=S.q,t=q.up[i];q.up.splice(0,i+1);q.now=t;P.chg(1)},jml(i){const q=S.q;q.i=i;q.now=q.l[i];P.chg(1)},
 timer(m){clearTimeout(tmr);te=0;if(m){te=Date.now()+m*6e4;tmr=setTimeout(()=>{te=0;P.stop()},m*6e4)}},
 /* 소리 나는 기기 옮기기: 자리와 재생 상태를 그대로 넘김 */
 to(id){const on=P.on,pos=P.pos;if(id===act)return;S.q.pos=pos;R.keep();if(id===ME){post({k:'quit'});act=ME;rs=null;P.load(pos);on?P.go():P.ui()}else{want=0;au.pause();act=id;rs={on,pos,at:Date.now()};post({k:'to',to:id,pos,on});P.ui()}X.onnow&&X.onnow()},
 ui(){const on=P.on,q=S.q;document.body.classList.toggle('z-on',!!on);$$('[data-tr]').forEach(e=>{e.classList.toggle('z-now',e.dataset.tr===q.now&&(!e.dataset.cx||e.dataset.cx===q.ctx))});$$('[data-pp]').forEach(b=>{const v=b.dataset.pp,m=!v||v===q.ctx||v===q.now,s=on&&m?'pause':'play';if(b.dataset.s!==s){b.dataset.s=s;b.innerHTML=X.ic(s,+b.dataset.z||24);b.setAttribute('aria-label',s==='play'?'재생하기':'일시 정지하기')}});
  $$('[data-sh]').forEach(b=>{b.classList.toggle('z-g',!!q.sh);b.setAttribute('aria-pressed',!!q.sh)});$$('[data-rp]').forEach(b=>{b.classList.toggle('z-g',!!q.rp);if(b.dataset.r!==''+q.rp){b.dataset.r=q.rp;b.innerHTML=X.ic(q.rp===2?'rep1':'rep',+b.dataset.z||24)}});$$('[data-vo]').forEach(e=>{e.style.setProperty('--v',S.vol)});$$('[data-vi]').forEach(e=>{const n=S.vol>.5?'v2':S.vol?'v1':'v0';if(e.dataset.n!==n){e.dataset.n=n;e.innerHTML=X.ic(n,+e.dataset.z||20)}});const f=far();$$('[data-far]').forEach(e=>{e.hidden=!f;e.lastElementChild.textContent=f?f.nm+'에서 듣는 중':''});P.tick(1)},
 tick(){const d=P.du,p=Math.min(d,P.pos);$$('[data-pg]').forEach(e=>{if(!e.dataset.dr)e.style.setProperty('--p',d?p/d:0)});$$('[data-ct]').forEach(e=>{const s=X.mm(p);if(e.textContent!==s)e.textContent=s});$$('[data-du]').forEach(e=>{const s=X.mm(d);if(e.textContent!==s)e.textContent=s});X.lyt&&X.lyt(d?p/d:0)}};
function mix(){const q=S.q,r=(q.o||q.l).slice(),i=r.indexOf(q.now);if(i>=0)r.splice(i,1);for(let i=r.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[r[i],r[j]]=[r[j],r[i]]}q.l=[q.now,...r];q.i=0}
function take(){if(act!==ME||Object.keys(PE).length)post({k:'take'});act=ME;rs=null}
function st(){if(act===ME)post({k:'st',on:!!(want&&!au.paused),pos:P.pos,at:Date.now()})}
if(ch)ch.onmessage=e=>{const m=e.data;if(m.id===ME)return;const nw=!PE[m.id];PE[m.id]={nm:m.nm,kd:m.kd,at:Date.now()};
 if(m.k==='bye'){delete PE[m.id];if(act===m.id){act=ME;rs=null}}else if(m.k==='take'){if(want||!au.paused){want=0;au.pause()}act=m.id;rs={on:1,pos:S.q.pos,at:Date.now()}}else if(m.k==='st'){if(m.on||act===m.id){if(act===ME&&want&&!au.paused)return;act=m.id;rs=m}}else if(m.k==='quit'){want=0;au.pause();act=m.id;rs={on:0,pos:0,at:Date.now()}}
 else if(m.k==='to'&&m.to===ME){act=ME;rs=null;setTimeout(()=>{P.load(m.pos);m.on?P.go():P.ui();X.onnow&&X.onnow()},180)}else if(m.k==='do'&&m.to===ME){/^(tog|seek)$/.test(m.f)?P[m.f](...m.a):setTimeout(()=>P[m.f](...m.a),160)}
 if(nw&&m.k!=='bye'){post({k:'hi'});st();X.ondev&&X.ondev()}if(m.k!=='hi')P.ui();if(m.k==='bye'){X.ondev&&X.ondev()}};
post({k:'hi'});setInterval(()=>{post({k:'hi'});st();let c=0;for(const k in PE)if(Date.now()-PE[k].at>(document.hidden?9e4:7e4)){delete PE[k];if(act===k)act=ME;c=1}if(c){P.ui();X.ondev&&X.ondev()}},3000);addEventListener('pagehide',()=>{S.q.pos=P.pos;post({k:'bye'})});
/* 다른 기기에서 소리가 나는 동안에는 그 기기에 시킴 */
X.do=(f,...a)=>{const r=far();if(r&&!/^(vol|mute|to|timer)$/.test(f)){if(/^(tog|next|prev|seek|play|jmu|jml)$/.test(f))return post({k:'do',to:act,f,a})}P[f](...a)};
au.addEventListener('ended',()=>P.next(1));['play','pause'].forEach(n=>au.addEventListener(n,()=>{if(n==='pause'&&au.ended)return;if(n==='pause'&&want&&!au.seeking&&document.visibilityState)want=0;P.ui();st()}));
let l1=0,l2=0;const loop=()=>{const n=Date.now();if(n-l1>120&&P.on){l1=n;P.tick();if(!far()&&n-l2>2500){l2=n;S.q.pos=P.pos;R.keep()}}requestAnimationFrame(loop)};requestAnimationFrame(loop);
if('mediaSession' in navigator)try{const m=navigator.mediaSession;m.setActionHandler('play',()=>P.tog());m.setActionHandler('pause',()=>P.stop());m.setActionHandler('nexttrack',()=>P.next());m.setActionHandler('previoustrack',()=>P.prev())}catch(e){}
addEventListener('storage',e=>{if(e.key!==FRC.key||!e.newValue)return;try{const o=S.q.now;Object.assign(S,JSON.parse(e.newValue));au.volume=S.vol;if(S.q.now!==o&&act===ME&&!want)cur='';R.re();X.onnow&&X.onnow();P.ui()}catch(x){}});
/* 진행 막대 끌기: data-pg(자리), data-vo(음량). 놓을 때 옮김 */
document.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-pg],[data-vo]');if(!b||b.dataset.ro!=null)return;e.preventDefault();e.stopPropagation();const v=b.dataset.vo!=null,f=m=>{const r=b.getBoundingClientRect(),x=Math.max(0,Math.min(1,(m.clientX-r.left)/r.width));if(v)P.vol(x);else{b.dataset.dr=1;b.style.setProperty('--p',x);const c=b.parentNode.querySelector('[data-ct]');if(c)c.textContent=X.mm(x*P.du)}return x},mv=m=>f(m),up=m=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);const x=f(m);b.classList.remove('dr');delete b.dataset.dr;if(!v)X.do('seek',x*P.du)};b.classList.add('dr');addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up);f(e)},true);
document.addEventListener('keydown',e=>{const b=e.target.closest&&e.target.closest('[data-pg],[data-vo]');if(!b||!/^Arrow/.test(e.key))return;const d=/Right|Up/.test(e.key)?1:-1;e.preventDefault();b.dataset.vo!=null?P.vol(S.vol+d*.05):X.do('seek',P.pos+d*5)});
})();
