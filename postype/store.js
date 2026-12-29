/* 저장과 모든 동작. 자료(data/)는 바꾸지 않고 내가 바꾼 것만 S에 둔다. 큰 그림은 IndexedDB */
(function(){
const hs=PT.hash=s=>{let v=7;for(const c of String(s))v=(v*31+c.charCodeAt(0))>>>0;v^=v>>>13;return Math.imul(v,2654435761)>>>0};
const rnd=PT.rnd=s=>{let a=hs(s);return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const H=36e5,D=24*H,KEY='edit-video-postype',ln=s=>s.trim().split('\n').map(l=>l.split('|')),id=PT.id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
/* 자료 풀기 */
PT.C={};PT.CL=ln(PT.CHR).map(a=>{const[i,n,w,d,g,bn,av,sub,add,link,col,mb,mc]=a;return PT.C[i]={id:i,n,w,d,g,bn,av,sub:+sub,add:+add,link,col,mc:+mc,mb:mb?mb.split(';').map(x=>{const[n,p,...k]=x.split(',');return{n,p:+p,k:k.join(',').split('/')}}):[]}});
PT.SR={};ln(PT.SRR).forEach(a=>{const[i,c,n,k,g,cv,d,st]=a;PT.SR[i]={id:i,c,n,k,g:g.split(','),cv,d,st}});
PT.U={};ln(PT.USR).forEach(([i,n,p])=>PT.U[i]={id:i,n,p});PT.U.me2={id:'me2',n:'책갈피',p:'nb1'};
PT.RQ=ln(PT.RQR).map(a=>{const[i,c,k,n,p,dc,dy,q,im,tg,d,st,rv]=a,[x,y]=q.split('/');return{id:i,c,k,n,p0:+p,dc:+dc,p:Math.round(p*(1-dc/100)/100)*100,dy:+dy,q:+x,mx:+y,im,tg:tg.split(','),d,st,rv:+rv}});
const BP={};let T0;
PT.RAW.split(/\n(?=@)/).forEach(x=>{x=x.trim();if(!x)return;const j=x.indexOf('\n'),a=x.slice(1,j).split('|'),[i,c,s,no,t,sb,k,tg,p,dy,v,l,cv]=a;BP[i]={id:i,c,s,no:+no,t,sb,k,tg:tg.split(','),p:+p,dy:+dy,v:+v,l:+l,cv,b:x.slice(j+1)}});
PT.BASE=Object.values(BP);
const CG={};PT.CM0.trim().split('\n').forEach((l,n)=>{const[p,u,h,k,x,r,s]=l.split('|');(CG[p]=CG[p]||[]).push({id:'k'+n,u,h:+h,l:+k,x,r,s})});
PT.CMT=ln(PT.CMR).map(a=>{const[i,c,k,u,h,l,x,r]=a;return{id:i,c,k,u,h:+h,l:+l,x,r}});
/* 처음 상태 */
const DEF=()=>{const t=Date.now();return{v:1,t0:t,auth:1,me:{n:'하루',d:'읽는 날이 더 많은 사람. 가끔 씁니다.',p:'ct3',em:'haru@postype.example'},pt:12000,ern:18400,
lg:[{t:t-3*D,x:'포인트 충전',a:10000,k:'in'},{t:t-5*D,x:'온실의 문법 4화',a:-300,k:'buy',p:'g4'},{t:t-9*D,x:'가입 축하 포인트',a:3000,k:'in'},{t:t-12*D,x:'서리별 문서고 후원',a:-1000,k:'sup'}],
buy:{g4:{t:t-5*D,p:300}},lk:{g1:t-6*D,y1:t-2*D},sv:{o1:t-4*D,e2:t-3*D},dl:{},rp:{},rd:{g4:{t:t-5*D,k:1},g1:{t:t-6*D,k:1},y1:{t:t-2*D,k:.4},s1:{t:t-7*D,k:.62}},
sb:{gh:{t:t-30*D,al:1},wk:{t:t-20*D,al:1},ca:{t:t-10*D,al:0},wr:{t:t-8*D,al:0}},mb:{},cm:{},cl:{},ce:{},my:{id:'my',n:'하루의 서랍',w:'',d:'서랍에 넣어 둔 글과 사진을 천천히 꺼냅니다.',g:'에세이',bn:'wi1',av:'ct4',col:'#4b5a66',link:'',sub:128,mb:[]},
pp:[{id:'x1',c:'my',s:'',no:0,t:'창문을 바꾸지 않기로 했다',sb:'오래된 집의 겨울',k:'에세이',tg:['일상물','에세이'],p:0,at:t-6*D,v:342,l:41,cv:'wi1',pub:1,b:'바람이 새는 창문이 있다. 바꾸는 값을 물어보았다가 그냥 두기로 했다.\n\n![wi1|아침 여덟 시의 창]\n\n틈으로 골목 소리가 들어온다. 두부 장수, 자전거, 일곱 시 반에 나가는 옆집 사람. 창문을 바꾸면 겨울은 따뜻해지겠지만 나는 일곱 시 반을 모르게 된다.\n\n담요를 하나 더 샀다.'},{id:'x2',c:'my',s:'',no:0,t:'고양이가 고른 의자',sb:'의자 셋 중 하나',k:'에세이',tg:['일상물','힐링'],p:100,at:t-2*D,v:96,l:12,cv:'ct4',pub:1,b:'의자 세 개를 두고 고양이에게 고르라고 했다. 하나는 비싸고, 하나는 예쁘고, 하나는 버리려던 것이다.\n\n$$$\n\n고양이는 상자를 골랐다. 의자가 들어 있던.\n\n![ct2|심사 위원]\n\n그래서 우리 집에는 의자가 하나 남았다. 상자 옆에.'}],
dr:[{id:'d1',c:'my',s:'',no:0,t:'서랍 정리',sb:'',k:'에세이',tg:['일상물'],p:0,cv:'',pub:0,at:t-1*D,b:'맨 아래 서랍은 열지 않은 지 오래되었다.'}],
nt:{},cq:[],vt:{},cql:{},hq:['온실','서기관'],ts:['BL','에세이','일러스트'],bt:[],bu:[],al:[],dm:[],rq:[],rs:[],rvw:[],
prem:{k:'lite',t:t-20*D},ck:0,rdset:{z:17,lh:1.95,ft:'g',bg:'w'},set:{dark:0,lang:'ko',sim:1,al:{cm:1,lk:1,sb:1,buy:1,sup:1,mb:1,post:1,rq:1,dm:1}},ad:'연습은행 000-0000'}};
const SEED=S=>{const t=S.t0;S.al=[{id:'n1',k:'post',x:'새 포스트를 올렸어요.',c:'wk',p:'y2',t:t-2*D},{id:'n2',k:'cm',u:'u11',x:'님이 회원님의 포스트에 댓글을 남겼어요.',p:'x1',t:t-3*H},{id:'n3',k:'lk',u:'u5',x:'님 외 11명이 회원님의 포스트를 좋아해요.',p:'x2',t:t-5*H},{id:'n4',k:'sb',u:'u13',x:'님이 회원님의 채널을 구독했어요.',t:t-20*H,r:1},{id:'n5',k:'buy',u:'u14',x:'님이 회원님의 포스트를 구매했어요.',p:'x2',t:t-26*H,r:1},{id:'n6',k:'post',x:'새 포스트를 올렸어요.',c:'gh',p:'g6',t:t-6*D,r:1}].sort((a,b)=>b.t-a.t);
S.cm={x1:[{id:'q1',u:'u11',t:t-3*H,l:2,x:'일곱 시 반을 모르게 된다는 말이 좋아요. 저도 창문 안 바꿀래요.'}],x2:[{id:'q2',u:'u14',t:t-24*H,l:1,x:'상자 승리 ㅋㅋㅋ'}]};
S.dm=[{id:'ca',c:'ca',un:1,m:[{me:1,x:'편지 잘 받았어요. 두 번째 잔 이야기가 좋았습니다.',t:t-30*H},{x:'읽어 주셔서 고맙습니다! 다음 달에는 군산에서 보낼게요. 우산은 챙겼어요.',t:t-22*H}]}];
S.rs=[{id:'v1',u:'u9',n:'고양이 산문 1천 자',tx:'우리 집 고양이 이야기를 써 주실 수 있을까요? 이름은 보리, 다섯 살이고 창틀을 좋아해요.',p:10000,dy:7,st:0,t:t-8*H,im:'ct1'},{id:'v2',u:'u6',n:'사진에 붙일 짧은 글',tx:'바다 사진 세 장에 한 줄씩 부탁드려요.',p:6000,dy:3,st:1,t:t-40*H,im:'se3'}];return S};
let S;try{S=JSON.parse(localStorage.getItem(KEY)||'null')}catch(_){}S=S&&S.v===1?Object.assign(DEF(),S):SEED(DEF());
let v=0;const L=new Set(),ping=PT.ping=()=>{v++;L.forEach(f=>f())},save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(_){}};
PT.S=()=>S;PT.set=f=>{f(S);save();ping()};PT.reset=()=>{S=SEED(DEF());save();ping()};PT.useS=()=>{React.useSyncExternalStore(f=>(L.add(f),()=>L.delete(f)),()=>v);return S};
/* 새 계정: 비밀번호는 받지도 저장하지도 않는다 */
PT.join=(n,ts,p)=>{const o=DEF(),t=Date.now();S=Object.assign(o,{me:{n,d:'',p:p||'',em:''},pt:3000,ern:0,ts,lg:[{t,x:'가입 축하 포인트',a:3000,k:'in'}],buy:{},lk:{},sv:{},rd:{},sb:{},pp:[],dr:[],hq:[],prem:null,my:Object.assign(o.my,{n:n+'의 채널',d:'',sub:0,bn:'',av:'',g:'에세이'}),al:[{id:id(),k:'sys',x:'포스타입에 온 걸 환영해요. 가입 축하 포인트 3,000P를 드렸어요.',t}]});save();ping()};
/* 그림 */
let db;const FC={},idb=()=>db=db||new Promise((r,j)=>{const q=indexedDB.open(KEY+'-f',1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onsuccess=()=>r(q.result);q.onerror=()=>j(q.error)}),st=(m,f)=>idb().then(d=>new Promise(r=>{const q=f(d.transaction('f',m).objectStore('f'));q.onsuccess=()=>r(q.result);q.onerror=()=>r()})).catch(()=>{});
PT.src=i=>{if(!i)return'';if(i[0]==='w'&&i[1]===':')return'../webtoon/img/'+i.slice(2)+'.webp';if(i[0]==='f'&&i[1]===':'){if(FC[i])return FC[i];if(FC[i]===undefined){FC[i]='';st('readonly',o=>o.get(i)).then(b=>{if(b){FC[i]=URL.createObjectURL(b);ping()}})}return''}return'img/'+i+'.webp'};
PT.up=(f,mx=1400)=>new Promise((r,j)=>{const u=URL.createObjectURL(f),m=new Image;m.onload=()=>{const k=Math.min(1,mx/Math.max(m.width,m.height)),c=document.createElement('canvas');c.width=m.width*k;c.height=m.height*k;c.getContext('2d').drawImage(m,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>{const i='f:'+id();FC[i]=URL.createObjectURL(b);st('readwrite',o=>o.put(b,i)).then(()=>r(i))},'image/jpeg',.86)};m.onerror=()=>j();m.src=u});
/* 글자와 시간 */
PT.k=n=>n>=1e4?(n/1e4).toFixed(1).replace('.0','')+'만':n>=1e3?(n/1e3).toFixed(1).replace('.0','')+'천':String(n);PT.n=n=>Math.round(n).toLocaleString('ko-KR');PT.P=n=>PT.n(n)+'P';
const z2=n=>String(n).padStart(2,'0');PT.day=t=>{const d=new Date(t);return`${d.getFullYear()}. ${z2(d.getMonth()+1)}. ${z2(d.getDate())}.`};PT.hm=t=>{const d=new Date(t);return`${z2(d.getHours())}:${z2(d.getMinutes())}`};
PT.ago=t=>{const m=(Date.now()-t)/6e4;return m<1?'방금 전':m<60?Math.floor(m)+'분 전':m<1440?Math.floor(m/60)+'시간 전':m<10080?Math.floor(m/1440)+'일 전':PT.day(t)};
/* 글과 채널 찾기 */
const wrap=p=>Object.assign(p,{at:p.at||S.t0-p.dy*D-(hs(p.id)%20)*H/2});PT.BASE.forEach(wrap);
PT.p=i=>BP[i]||S.pp.find(x=>x.id===i)||S.dr.find(x=>x.id===i);
PT.live=p=>p.c!=='my'||p.pub===1;PT.ch=i=>i==='my'?Object.assign({},S.my,{w:S.me.n,add:0,mc:PT.mems().length}):PT.C[i];
PT.cp=i=>i==='my'?S.pp.filter(p=>p.pub===1).sort((a,b)=>b.at-a.at):PT.BASE.filter(p=>p.c===i).sort((a,b)=>b.at-a.at);
PT.sp=i=>PT.BASE.filter(p=>p.s===i).sort((a,b)=>a.no-b.no);
PT.hid=p=>p.tg.some(t=>S.bt.includes(t))||S.bu.includes(p.c);
PT.all=()=>PT.BASE.concat(S.pp.filter(p=>p.pub===1)).filter(p=>!PT.hid(p));
PT.lk=p=>p.l+(S.lk[p.id]?1:0);PT.vw=p=>p.v+(S.rd[p.id]?1:0);PT.subs=c=>c.sub+(S.sb[c.id]?1:0);
/* 읽을 수 있는가: 0 값 없음 · 산 것 · 멤버십 · 내 글 */
PT.can=p=>p.c==='my'||p.p===0||(p.p<0?!!S.mb[p.c]:!!S.buy[p.id]||!!S.mb[p.c]&&S.mb[p.c].i>0);
PT.own=p=>!!S.buy[p.id];
/* 댓글: 준비된 것 + 갈래 글 + 내가 쓴 것 */
const CC={};PT.cms=p=>{let b=CC[p.id];if(!b){b=[];if(BP[p.id]){b=(CG[p.id]||[]).map(c=>({id:c.id,u:c.u,t:S.t0-c.h*H,l:c.l,x:c.x,w:c.r?{x:c.r,t:S.t0-c.h*H+3*H}:null}));const r=rnd(p.id),pl=(PT.CMP[p.k]||PT.CMP.에세이).slice(),us=Object.keys(PT.U).filter(u=>!b.some(c=>c.u===u)&&u!=='me2');const n=Math.min(pl.length,2+Math.floor(r()*4));for(let i=0;i<n;i++){const x=pl.splice(Math.floor(r()*pl.length),1)[0],u=us.splice(Math.floor(r()*us.length),1)[0];b.push({id:p.id+'g'+i,u,t:Math.min(S.t0-H,p.at+(2+r()*40)*H),l:Math.floor(r()*30),x})}}CC[p.id]=b}
const m=(S.cm[p.id]||[]);return b.concat(m.filter(c=>!c.par)).filter(c=>!(S.ce[c.id]&&S.ce[c.id].d)&&!S.bu.includes(c.u)).map(c=>({...c,x:S.ce[c.id]&&S.ce[c.id].x||c.x,l:c.l+(S.cl[c.id]?1:0),rs:(c.w?[{id:c.id+'w',u:'w:'+p.c,t:c.w.t,l:0,x:c.w.x}]:[]).concat(m.filter(q=>q.par===c.id)).filter(q=>!(S.ce[q.id]&&S.ce[q.id].d)).map(q=>({...q,x:S.ce[q.id]&&S.ce[q.id].x||q.x,l:(q.l||0)+(S.cl[q.id]?1:0)}))}))};
PT.cn=p=>PT.cms(p).reduce((a,c)=>a+1+c.rs.length,0);
PT.usr=u=>u==='me'?{id:'me',n:S.me.n,p:S.me.p}:u[1]===':'?{id:u,n:PT.ch(u.slice(2)).w,p:PT.ch(u.slice(2)).av,w:1}:u==='w'?{n:'',p:''}:PT.U[u]||{id:u,n:u,p:''};
/* 알림과 포인트 */
const note=PT.note=(k,o)=>{if(k!=='sys'&&!S.set.al[k])return;S.al.unshift(Object.assign({id:id(),k,t:Date.now()},o));S.al=S.al.slice(0,120)};
const pay=PT.pay=(a,x,k,o)=>{S.pt+=a;S.lg.unshift(Object.assign({t:Date.now(),x,a,k},o))};
PT.tog=(k,i)=>PT.set(s=>{s[k][i]?delete s[k][i]:s[k][i]=Date.now()});
PT.sub=i=>PT.set(s=>{s.sb[i]?delete s.sb[i]:s.sb[i]={t:Date.now(),al:1}});
PT.buy=p=>{if(PT.can(p))return 1;if(S.pt<p.p)return 0;PT.set(s=>{pay(-p.p,p.t,'buy',{p:p.id});s.buy[p.id]={t:Date.now(),p:p.p}});return 1};
PT.supp=(c,a,m)=>{if(S.pt<a)return 0;PT.set(s=>{pay(-a,PT.ch(c).n+' 후원','sup',{c});s.sup=(s.sup||[]);s.sup.unshift({c,a,m,t:Date.now()})});return 1};
PT.joinM=(c,i)=>PT.set(s=>{const P=PT.ch(c).mb[i];s.mb[c]={i,t:Date.now(),nx:Date.now()+30*D};s.lg.unshift({t:Date.now(),x:PT.ch(c).n+' 멤버십 '+P.n,a:0,w:P.p,k:'mb',c});if(!s.sb[c])s.sb[c]={t:Date.now(),al:1}});
PT.leaveM=c=>PT.set(s=>{if(s.mb[c])s.mb[c].end=!s.mb[c].end});
/* 저절로 하는 일: 답글, 내 글에 오는 반응, 리퀘스트 진행. 모두 연습용 */
const Q=[];PT.later=(ms,f)=>Q.push({at:Date.now()+ms,f});
PT.mems=()=>['u13','u5','u2'].slice(0,S.my.mb.length?Math.min(3,1+Math.floor((Date.now()-(S.my.mt||Date.now()))/4e4)):0);
PT.addC=(p,x,o)=>{const c=Object.assign({id:id(),u:'me',t:Date.now(),l:0,x},o);PT.set(s=>{(s.cm[p.id]=s.cm[p.id]||[]).push(c)});if(p.c!=='my'&&S.set.sim)PT.later(9e3,()=>PT.set(s=>{const r=PT.RPL[hs(c.id)%PT.RPL.length];(s.cm[p.id]=s.cm[p.id]||[]).push({id:id(),u:'w:'+p.c,t:Date.now(),l:0,x:r,par:c.par||c.id});note('cm',{c:p.c,x:'님이 회원님의 댓글에 답글을 남겼어요.',p:p.id})}));return c};
PT.send=(i,m)=>{PT.set(s=>{let d=s.dm.find(x=>x.id===i);if(!d)s.dm.unshift(d={id:i,c:i,m:[],un:0});d.m.push(Object.assign({me:1,t:Date.now()},m));s.dm=[d].concat(s.dm.filter(x=>x!==d))});if(S.set.sim)PT.later(5e3,()=>PT.set(s=>{const d=s.dm.find(x=>x.id===i);if(!d)return;const n=d.m.filter(x=>!x.me).length;d.m.push({x:PT.DMR[n%PT.DMR.length],t:Date.now()});if(PT.N.E.some(e=>e.k==='dm'&&e.a[0]===i))return;d.un=(d.un||0)+1;note('dm',{c:PT.C[i]?i:0,u:PT.C[i]?0:i,x:'님이 메시지를 보냈어요.',dm:i})}))};
PT.RST=['신청 완료','작업 수락','작업 중','작업물 도착','완료'];
const RQM=['신청서 잘 받았어요. 이 내용으로 시작할게요!','작업을 시작했습니다. 중간에 한 번 보여 드릴게요.','다 됐어요! 작업물을 보냈으니 확인해 주세요.'];
const rqs=()=>{const now=Date.now();S.rq.forEach(r=>{if(r.st<3&&!r.x&&now-r.at2>(r.st?14e3:9e3)){r.st++;r.at2=now;r.tm[r.st]=now;let d=S.dm.find(x=>x.id===r.c);if(!d)S.dm.unshift(d={id:r.c,c:r.c,m:[],un:0});d.m.push({x:RQM[r.st-1],t:now,...(r.st===3?{im:PT.RQ.find(q=>q.id===r.rq).im}:{})});if(!PT.N.E.some(e=>e.k==='dm'&&e.a[0]===r.c))d.un=(d.un||0)+1;note('rq',{c:r.c,x:'님의 리퀘스트가 ‘'+PT.RST[r.st]+'’ 단계가 되었어요.',rq:r.id})}})};
const mine=()=>{S.pp.forEach(p=>{if(p.pub===2&&p.rs<=Date.now()){p.pub=1;p.at=p.rs;note('sys',{x:'예약한 포스트를 발행했어요. '+p.t,p:p.id})}if(p.pub!==1)return;const g=Date.now()-p.at;if(g>9e5||p.sim>=14)return;p.sim=(p.sim||0)+1;const r=rnd(p.id+p.sim);p.v+=Math.floor(3+r()*14);const u='u'+(1+Math.floor(r()*18));const a=p.sim;
if(a%3===1){p.l++;if(a===1||a===7)note('lk',{u,x:'님이 회원님의 포스트를 좋아해요.',p:p.id})}if(a===2||a===6||a===11){const n=(S.cm[p.id]||[]).length;(S.cm[p.id]=S.cm[p.id]||[]).push({id:id(),u,t:Date.now(),l:0,x:PT.MYC[(hs(p.id)+n)%PT.MYC.length]});note('cm',{u,x:'님이 회원님의 포스트에 댓글을 남겼어요.',p:p.id})}if(a===4||a===9){S.my.sub++;note('sb',{u,x:'님이 회원님의 채널을 구독했어요.'})}if(p.p>0&&(a===3||a===8||a===12)){p.sl=(p.sl||0)+1;S.ern+=Math.round(p.p*.87);note('buy',{u,x:'님이 회원님의 포스트를 구매했어요.',p:p.id})}if(a===10){S.ern+=870;S.dn=(S.dn||0)+1000;note('sup',{u,x:'님이 회원님의 포스트에 1,000P를 후원했어요.',p:p.id})}})};
let lt=0;PT.beat=()=>{const now=Date.now();for(let i=Q.length-1;i>=0;i--)if(Q[i].at<=now)Q.splice(i,1)[0].f();if(!S.set.sim||!S.auth)return;const a=JSON.stringify([S.rq,S.pp,S.my.sub]);rqs();if(now-lt>7e3){lt=now;mine()}if(JSON.stringify([S.rq,S.pp,S.my.sub])!==a){save();ping()}};setInterval(PT.beat,1000);
/* 발행 */
PT.savD=d=>PT.set(s=>{const i=s.dr.findIndex(x=>x.id===d.id);d.at=Date.now();i<0?s.dr.unshift(d):s.dr[i]=d});
PT.publ=(d,o)=>PT.set(s=>{const old=s.pp.find(x=>x.id===d.id),p=Object.assign({c:'my',s:'',no:0,v:0,l:0,at:Date.now()},old,d,o);if(old){p.ed=Date.now();if(old.pub!==1&&p.pub===1)p.at=Date.now();s.pp=s.pp.map(x=>x.id===p.id?p:x)}else{p.at=Date.now();s.pp.unshift(p)}s.dr=s.dr.filter(x=>x.id!==d.id)});
/* 다른 창과 맞추기 */
addEventListener('storage',e=>{if(e.key===KEY&&e.newValue)try{S=JSON.parse(e.newValue);ping()}catch(_){}});
/* 찾기 */
const nz=s=>String(s).toLowerCase().replace(/\s+/g,'');
PT.find=(q,o={})=>{const z=nz(q);let l=PT.all().map(p=>{const c=PT.ch(p.c),s=PT.SR[p.s];let k=0;if(z){if(nz(p.t).includes(z))k+=5;if(s&&nz(s.n).includes(z))k+=4;if(p.tg.some(t=>nz(t).includes(z.replace('#',''))))k+=4;if(nz(c.w).includes(z)||nz(c.n).includes(z))k+=3;if(nz(p.sb).includes(z)||nz(p.k).includes(z))k+=2;if(z.length>1&&nz(PT.plain(p,1)).includes(z))k+=1}else k=1;return[k,p]}).filter(x=>x[0]);if(o.k)l=l.filter(x=>x[1].k===o.k);if(o.f==='free')l=l.filter(x=>x[1].p===0);if(o.f==='pay')l=l.filter(x=>x[1].p>0);if(o.f==='mem')l=l.filter(x=>x[1].p<0);const s=o.so||'ac';l.sort((a,b)=>s==='new'?b[1].at-a[1].at:s==='pop'?PT.lk(b[1])-PT.lk(a[1]):b[0]-a[0]||PT.lk(b[1])-PT.lk(a[1]));return l.map(x=>x[1])};
PT.findC=q=>{const z=nz(q);return PT.CL.filter(c=>nz(c.n+c.w+c.d).includes(z)&&!S.bu.includes(c.id))};
/* 본문 */
PT.plain=(p,all)=>{const b=all?p.b:p.b.split('$$$')[0];return b.replace(/!\[[^\]]*\]/g,'').replace(/^[~=\-]{3}.*$/gm,'').replace(/^(>|#|-|~|※) ?/gm,'').replace(/^:[cr]:/gm,'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/\*\*|~~|__|\/\//g,'').replace(/\n+/g,' ').trim()};
PT.imgs=p=>(p.b.split('$$$')[0].match(/!\[([^|\]]+)/g)||[]).map(x=>x.slice(2));
})();
