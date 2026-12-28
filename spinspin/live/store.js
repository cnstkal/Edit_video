/* 저장 값 S 와 모든 동작. 화면은 SP.useS()로 다시 그린다. 결제는 가상 */
(function(){
const KEY='edit-video-spinspin',H=36e5,D=24*H,MONTH=30*D;
const load=()=>{try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v===1)return s}catch(e){}return SPD.def()};
let S=load(),ver=0,full=0;const L=new Set(),ping=()=>{ver++;L.forEach(f=>f())};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));full=0}catch(e){full=1}};
const set=f=>{const r=f(S);save();ping();return r};
addEventListener('storage',e=>{if(e.key===KEY){const me=S.me,out=S.out;S=load();S.me=me;S.out=out;ping()}});
const id=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const me=()=>S.users[S.me],U=i=>S.users[i]||{id:i,nick:'팬',handle:i,av:''};
const has=(m,k,v)=>(S[m][k]||[]).includes(v);
const flip=(s,m,k,v)=>{const a=s[m][k]||(s[m][k]=[]),i=a.indexOf(v);i<0?a.unshift(v):a.splice(i,1);return i<0};
/* 알림: 받는 사람 설정이 꺼진 종류는 만들지 않는다 */
function noti(s,to,kind,text,sub,go){if(!s.users[to]||(to==='me'&&!s.set.noti[kind]))return;s.noti.unshift({id:id('n'),to,kind,text,sub:sub||'',go,t:Date.now(),read:0});if(s.noti.length>200)s.noti.length=200}
const tx=(s,uid,o)=>s.tx.unshift(Object.assign({id:id('t'),uid,t:Date.now()},o));
const move=(s,from,to,amt,type,msg,nick)=>{if((s.wallet[from]||0)<amt)return 0;s.wallet[from]-=amt;s.wallet[to]=(s.wallet[to]||0)+amt;tx(s,from,{type,amt:-amt,to,msg});tx(s,to,{type:type==='gift'?'recv':type,amt,from,msg,nick});return 1};
/* 차단 */
const blocked=(owner,uid)=>(S.block[owner]||[]).some(b=>b.uid===uid);
const tag=uid=>{let h=7;for(const c of uid+'spin')h=(h*31+c.charCodeAt(0))>>>0;return h.toString(36).slice(0,4).toUpperCase()};
/* 읽기 권한 */
const subOf=(fan,cr)=>S.sub.find(x=>x.fan===fan&&x.cr===cr&&x.end>Date.now());
const member=cr=>S.me===cr||!!subOf(S.me,cr);
const hidden=x=>(S.reports||[]).some(r=>r.by===S.me&&r.ref===x);
const seeQ=q=>{if(!q||q.gone||hidden(q.id))return false;const mine=q.from===S.me||q.to===S.me;if(q.status!=='done'||!q.pub||(q.a&&q.a.vis==='private'))return mine;return mine||!blocked(S.me,q.from)};
const locked=q=>q.a&&q.a.vis==='m'&&q.from!==S.me&&!member(q.to);
const seeP=p=>p&&!hidden(p.id)&&!blocked(S.me,p.by);
const answers=()=>S.q.filter(q=>q.status==='done'&&seeQ(q)).sort((a,b)=>b.a.t-a.a.t);
const posts=()=>S.posts.filter(seeP).sort((a,b)=>b.t-a.t);
const creators=()=>Object.values(S.users).filter(u=>u.cr&&!blocked(S.me,u.id));
const fans=u=>(u.fans||0)+Object.values(S.follow).filter(a=>a.includes(u.id)).length;
const likeN=x=>(x.likes||0)+Object.values(S.likes).filter(a=>a.includes(x.id)).length;
const cms=ref=>S.cm.filter(c=>c.on===ref&&!hidden(c.id)&&!blocked(S.me,c.by));
const lastAct=u=>Math.max(0,...S.posts.filter(p=>p.by===u.id).map(p=>p.t),...S.q.filter(q=>q.to===u.id&&q.a).map(q=>q.a.t));
/* ── 동작 ── */
const A={
login:i=>set(s=>{s.me=i;s.out=0}),logout:()=>set(s=>{s.out=1}),
follow:c=>set(s=>{if(flip(s,'follow',s.me,c))noti(s,c,'system',me().nick+'님이 팔로우했어요','','#/c/'+c)}),
like:(ref,owner,go,text)=>set(s=>{if(flip(s,'likes',s.me,ref)&&owner!==s.me)noti(s,owner,'like',me().nick+'님이 좋아해요',text,go)}),
comment:(ref,text,anon,owner,go)=>set(s=>{const u=me(),nick=anon?'':u.nick;s.cm.push({id:id('c'),on:ref,by:s.me,nick,text,t:Date.now()});if(owner!==s.me)noti(s,owner,'cmt',(nick||'익명')+'님의 댓글',text,go)}),
uncomment:c=>set(s=>{s.cm=s.cm.filter(x=>x.id!==c)}),
ask:o=>{if(blocked(o.to,S.me))return{err:'이 크리에이터에게는 질문을 보낼 수 없어요.'};if((S.wallet[S.me]||0)<o.star)return{err:'스타가 부족해요.'};return set(s=>{const q={id:id('q'),to:o.to,from:s.me,anon:o.anon?1:0,nick:o.anon?'':me().nick,text:o.text,pub:o.pub?1:0,star:o.star,t:Date.now(),status:'wait',likes:0};if(o.star)move(s,s.me,o.to,o.star,'ask',o.text,q.nick||'익명');s.q.unshift(q);noti(s,o.to,'question',o.star?o.star+'스타 질문이 도착했어요':o.anon?'새 익명 질문이 도착했어요':q.nick+'님의 질문',o.text,'#/studio');return{id:q.id}})},
/* 지우기: 답변 전 스타 질문은 돌려줌 */
delQ:i=>set(s=>{const q=s.q.find(x=>x.id===i);if(!q)return;if(q.status==='wait'&&q.star&&s.me===q.to&&(s.wallet[q.to]||0)>=q.star){s.wallet[q.to]-=q.star;s.wallet[q.from]=(s.wallet[q.from]||0)+q.star;tx(s,q.from,{type:'refund',amt:q.star,from:q.to});tx(s,q.to,{type:'refund',amt:-q.star,to:q.from})}s.q=s.q.filter(x=>x.id!==i)}),
pubQ:(i,v)=>set(s=>{s.q.find(x=>x.id===i).pub=v?1:0}),
answer:(i,a)=>set(s=>{const q=s.q.find(x=>x.id===i),first=q.status!=='done';q.status='done';q.a={text:a.text,img:a.img,vis:q.pub?a.vis:'private',t:q.a?q.a.t:Date.now()};if(first){noti(s,q.from,'answer',U(q.to).nick+'님이 내 질문에 답변했어요',a.text,'#/q/'+i)}}),
vis:(i,v)=>set(s=>{s.q.find(x=>x.id===i).a.vis=v}),
post:o=>set(s=>{const p=Object.assign({id:id('p'),by:s.me,t:Date.now(),likes:0},o);s.posts.unshift(p);Object.keys(s.follow).forEach(f=>{if(s.follow[f].includes(s.me)&&(!p.mem||subOf(f,s.me)))noti(s,f,'post',me().nick+'님의 새 게시물',p.text,'#/p/'+p.id)});return p.id}),
editPost:(i,o)=>set(s=>{Object.assign(s.posts.find(p=>p.id===i),o)}),
delPost:i=>set(s=>{s.posts=s.posts.filter(p=>p.id!==i)}),
charge:(n,won)=>set(s=>{s.wallet[s.me]=(s.wallet[s.me]||0)+n;tx(s,s.me,{type:'charge',amt:n,won})}),
gift:(c,n,msg,anon)=>set(s=>{if(!move(s,s.me,c,n,'gift',msg,anon?'익명':me().nick))return 0;noti(s,c,'star',(anon?'익명의 팬':me().nick)+'님이 '+n+'스타를 선물했어요',msg,'#/studio/star');return 1}),
join:c=>set(s=>{const u=s.users[c],old=subOf(s.me,c);if(old){old.cancel=0;return 1}if(blocked(c,s.me)||!move(s,s.me,c,u.price,'member','',me().nick))return 0;s.sub=s.sub.filter(x=>!(x.fan===s.me&&x.cr===c));s.sub.push({id:id('s'),fan:s.me,cr:c,start:Date.now(),end:Date.now()+MONTH,cancel:0,price:u.price});noti(s,c,'member',me().nick+'님이 멤버십에 가입했어요','','#/studio/member');noti(s,s.me,'member',u.nick+' 멤버십 가입 완료','30일 동안 전용 콘텐츠를 볼 수 있어요.','#/c/'+c);return 1}),
cancel:c=>set(s=>{const x=subOf(s.me,c);if(x){x.cancel=1;noti(s,c,'member',me().nick+'님이 멤버십 해지를 예약했어요','','#/studio/member')}}),
canDm:(fan,cr)=>{const u=U(cr);if(blocked(cr,fan))return{ok:0,why:'메시지를 보낼 수 없는 상태예요.'};if(blocked(fan,cr))return{ok:0,why:'내가 차단한 크리에이터예요.'};if(u.dm==='off')return{ok:0,why:'지금은 프라이빗 메시지를 받지 않아요.'};if(u.dm==='member'&&!subOf(fan,cr))return{ok:0,why:'멤버십 가입자만 메시지를 보낼 수 있어요.',join:1};return{ok:1}},
dm:(fan,cr,text,img)=>{const from=S.me;if(from===fan&&!A.canDm(fan,cr).ok)return 0;return set(s=>{const k=fan+'|'+cr,to=from===fan?cr:fan;(s.dm[k]||(s.dm[k]=[])).push({id:id('m'),from,text,img,t:Date.now(),read:0});noti(s,to,'dm',U(from).nick+'님의 새 메시지',text||'사진','#/dm/'+(from===fan?fan:cr));
 if(s.set.auto&&from===fan&&cr!=='me')setTimeout(()=>auto(fan,cr),2600);return 1})},
read:(fan,cr)=>{const k=fan+'|'+cr,l=S.dm[k]||[];if(l.some(m=>m.from!==S.me&&!m.read))set(s=>{s.dm[k].forEach(m=>{if(m.from!==s.me)m.read=1});s.noti.forEach(n=>{if(n.to===s.me&&n.kind==='dm'&&n.go==='#/dm/'+(s.me===fan?cr:fan))n.read=1})})},
block:(uid,label)=>set(s=>{const a=s.block[s.me]||(s.block[s.me]=[]);if(!a.some(b=>b.uid===uid))a.unshift({id:id('b'),uid,label,t:Date.now()});s.follow[s.me]=(s.follow[s.me]||[]).filter(x=>x!==uid)}),
unblock:uid=>set(s=>{s.block[s.me]=(s.block[s.me]||[]).filter(b=>b.uid!==uid)}),
report:(ref,kind,why)=>set(s=>{s.reports.push({by:s.me,ref,kind,why,t:Date.now()})}),
profile:o=>set(s=>{Object.assign(s.users[s.me],o)}),
opt:(k,v)=>set(s=>{s.set[k]=v}),notiOpt:(k,v)=>set(s=>{s.set.noti[k]=v}),
readNoti:i=>set(s=>{s.noti.forEach(n=>{if(n.to===s.me&&(!i||n.id===i))n.read=1})}),
openBox:(cat,line)=>set(s=>{const u=s.users[s.me];Object.assign(u,{cr:1,cat,line,price:30,perks:SPD.PERKS.join('\n'),dm:'member',box:u.nick+'의 질문함!',open:1,sns:u.sns||[]})}),
recent:q=>set(s=>{s.recent=[q,...s.recent.filter(x=>x!==q)].slice(0,8)}),
clearRecent:()=>set(s=>{s.recent=[]}),
reset:()=>{S=SPD.def();save();ping();db.then(d=>d&&d.transaction('f','readwrite').objectStore('f').clear())}};
function auto(fan,cr){if(S.me===cr)return;set(s=>{const k=fan+'|'+cr,l=s.dm[k];if(!l||l[l.length-1].from!==fan)return;l.forEach(m=>{if(m.from===fan)m.read=1});const t=SPD.AUTO[l.length%SPD.AUTO.length];l.push({id:id('m'),from:cr,text:t,img:'',t:Date.now(),read:0,sample:1});noti(s,fan,'dm',U(cr).nick+'님의 새 메시지',t,'#/dm/'+cr)})}
/* 기간이 끝난 멤버십: 해지 예약이 아니고 스타가 있으면 이어 가고, 아니면 끝냄 */
(function renew(){let ch=0;S.sub.forEach(x=>{if(x.done||x.end>Date.now())return;ch=1;const u=U(x.cr);if(!x.cancel&&move(S,x.fan,x.cr,x.price,'member')){x.end=Date.now()+MONTH;noti(S,x.fan,'member',u.nick+' 멤버십이 갱신됐어요',x.price+'스타','#/members')}else{x.done=1;noti(S,x.fan,'member',u.nick+' 멤버십이 끝났어요','','#/c/'+x.cr)}});if(ch)save()})();
/* 올린 사진은 IndexedDB 에. 저장 값에는 'f-…' 열쇠만 */
const F={},db=new Promise(r=>{try{const q=indexedDB.open(KEY+'-f',1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch(e){r(null)}});
const getF=k=>db.then(d=>d&&new Promise(r=>{const q=d.transaction('f').objectStore('f').get(k);q.onsuccess=()=>r(q.result&&(F[k]=q.result));q.onerror=()=>r()}));
/* 고른 사진을 긴 변 1080 으로 줄여 저장 */
const putImg=file=>new Promise((ok,no)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const k=Math.min(1,1080/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);const data=c.toDataURL('image/jpeg',.85),key=id('f-');F[key]=data;db.then(d=>{if(!d)return ok(data);const t=d.transaction('f','readwrite');t.objectStore('f').put(data,key);t.oncomplete=()=>ok(key);t.onerror=()=>ok(data)})};im.onerror=()=>{URL.revokeObjectURL(u);no()};im.src=u});
window.SP=Object.assign(window.SP||{},{A,H,D,S:()=>S,me,U,id,has,blocked,tag,subOf,member,seeQ,locked,seeP,answers,posts,creators,fans,likeN,cms,lastAct,F,getF,putImg,full:()=>full,
useS:()=>{React.useSyncExternalStore(f=>(L.add(f),()=>L.delete(f)),()=>ver);return S}});
})();
