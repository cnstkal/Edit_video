/* 저장과 기본 동작. 저장 칸 edit-video-telegram (모바일·PC 공유), 올린 파일은 IndexedDB edit-video-telegram-f.
   TG.S 저장 값, TG.U 화면 상태, TG.up(f) 저장 + 다시 그리기, TG.ui(o) 화면 상태만 */
(function(){
const TG=window.TG,KEY='edit-video-telegram';
const uid=p=>(p||'x')+Date.now().toString(36)+Math.random().toString(36).slice(2,6);TG.uid=uid;
const freshAccount=(o)=>{const now=Date.now(),sample=o.sample;return Object.assign({
 id:uid('a'),phone:o.phone,me:{first:o.first||'',last:o.last||'',user:o.user||'',bio:sample?'일상 기록 중 ✍️':'',photo:o.photo||null,video:null,music:sample?1:null,bd:'',emoji:''},
 users:TG.seedUsers(),chats:sample?TG.seedChats(now):[{id:'saved',type:'saved',msgs:[],unread:0,pins:[]}],
 folders:sample?TG.seedFolders():[],stories:sample?TG.seedStories(now):[],calls:sample?TG.seedCalls(now):[],
 albums:[{id:'al1',name:'여행',ids:[]}],close:['mj','hr'],blocked:[],hist:[],
 stars:sample?350:0,tx:sample?[{id:'t0',t:now-9e7,v:500,why:'Stars 충전 (연습용)'},{id:'t1',t:now-8e7,v:-150,why:'선물 보내기: 민지'}]:[],
 gifts:sample?[{id:'g1',g:'bear',from:'mj',t:now-6e7,msg:'생일 축하해!! 🎂',shown:1},{id:'g2',g:'rose',from:'hr',t:now-2e8,msg:'',shown:1},{id:'g3',g:'cake',from:'sy',t:now-3e8,msg:'1주년 고생했어요',shown:1,uniq:{n:1207,model:'딸기',bg:2,sym:'✦'}}]:[],
 cols:[],premium:sample?0:0,packs:['mong','kong'],fav:['mong:0'],recentS:[],recentG:[],recentE:['😂','❤️','👍','🔥','🥹','🎉'],
 priv:{phone:'contacts',photo:'all',seen:'all',calls:'contacts',groups:'all',forward:'all',ex:{}},
 set:{notif:{u:1,g:1,c:1},preview:1,sound:1,inapp:1,autoPhoto:1,autoVideo:1,autoFile:0,dataSaver:0,size:16,radius:16,wall:0,accent:0,enter:1,power:0,lang:'ko',loop:1,suggest:1,autoDel:0,twofa:'',passcode:'',hint:''},
 passkeys:[],sessions:[{id:'s1',dev:'iPhone 18 Pro',app:'Telegram iOS',where:'서울 (샘플)',cur:'mob'},{id:'s2',dev:'Windows PC',app:'Telegram Desktop',where:'서울 (샘플)',cur:'pc'},{id:'s3',dev:'Galaxy S26',app:'Telegram Android',where:'부산 (샘플)'},{id:'s4',dev:'Chrome · macOS',app:'Telegram Web',where:'Tokyo (sample)'}],
 todos:[{t:'회의 자료 검토',d:0},{t:'설 기차표 예매',d:0},{t:'택배 보내기',d:1}],bots:[]},{})};
TG.freshAccount=freshAccount;
const DEF=()=>({v:3,acc:[],cur:0,parked:{},os:'ios',theme:'light',pcos:'win',offline:0});
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||S.v!==3)S=DEF();
TG.S=S;TG.A=()=>TG.S.acc[TG.S.cur];
TG.U={stack:[],over:[],tab:'chats',folder:'all',auth:{step:'intro'},sel:null,typing:{},toast:''};
const subs=new Set();TG.sub=f=>(subs.add(f),()=>subs.delete(f));
let q=0;TG.emit=()=>{if(!q){q=1;queueMicrotask(()=>{q=0;subs.forEach(f=>f())})}};
TG.save=()=>{try{localStorage.setItem(KEY,JSON.stringify(TG.S))}catch(e){}};
TG.up=f=>{if(f)f(TG.A(),TG.S);TG.save();TG.emit()};
TG.ui=o=>{Object.assign(TG.U,typeof o==='function'?o(TG.U):o);TG.emit()};
addEventListener('storage',e=>{if(e.key!==KEY||!e.newValue)return;TG.S=S=JSON.parse(e.newValue);TG.emit()});

/* 조회 */
TG.user=id=>{const a=TG.A();if(id==='me')return Object.assign({id:'me',seen:0,prem:a.premium,phone:a.phone},a.me);return a.users.find(u=>u.id===id)||{id,first:'삭제된 계정',last:'',color:7}};
TG.name=id=>{const u=TG.user(id);return[u.first,u.last].filter(Boolean).join(' ')||'이름 없음'};
TG.chat=id=>TG.A().chats.find(c=>c.id===id);
TG.title=c=>!c?'':c.type==='saved'?'저장한 메시지':c.peer?TG.name(c.peer):c.title;
TG.device=()=>window.PCW?'pc':'mob';
TG.visible=c=>c.type!=='s'||c.dev===TG.device();
TG.blocked=id=>TG.A().blocked.includes(id);
TG.last=(c,topic)=>{for(let i=c.msgs.length-1;i>=0;i--){const m=c.msgs[i];if(!m.sched&&(!topic||m.topic===topic))return m}};

/* 대화방 만들기 */
TG.openUser=id=>{const a=TG.A();if(id==='me')return'saved';let c=a.chats.find(c=>c.peer===id&&c.type!=='s');if(!c){const u=TG.user(id);c={id,type:u.bot?'b':'u',peer:id,msgs:[],unread:0,pins:[],started:0};TG.up(a=>a.chats.push(c))}return c.id};
TG.startSecret=id=>{const d=TG.device();let c=TG.A().chats.find(c=>c.type==='s'&&c.peer===id&&c.dev===d);if(!c){c={id:uid('s'),type:'s',peer:id,dev:d,ttl:0,unread:0,pins:[],msgs:[{id:uid('m'),f:'',k:'sys',x:TG.name(id)+' 님과 비밀대화를 시작했어요. 종단간 암호화되며 이 기기에만 저장돼요.',t:Date.now()}]};TG.up(a=>a.chats.push(c))}return c.id};

/* 보내기. 상태: sending → sent → read, 연습용 오프라인이면 fail */
TG.REPLY={u:['ㅋㅋㅋ 진짜?','오 좋아!','잠깐만, 확인해 볼게','그래 그때 보자 🙂','헐 대박','응응','나도 그렇게 생각했어','알겠어 고마워!'],
 g:['오 좋은데요?','저도요!','ㅋㅋㅋㅋ','확인했습니다 👍','그날 가능해요','사진 더 올려 주세요~'],
 s:['알겠어. 이건 우리만 아는 걸로 🤫','읽었어','응, 지울게'],c:[]};
TG.later=(ms,f)=>setTimeout(f,TG.A().set.power?Math.min(ms,300):ms);
const find=(cid,mid)=>{const c=TG.chat(cid);return c&&c.msgs.find(m=>m.id===mid)};TG.msg=find;
TG.send=(cid,part,o)=>{o=o||{};const c=TG.chat(cid);if(!c)return;
 if(c.type==='u'||c.type==='s'||c.type==='b'){if(TG.blocked(c.peer)){TG.alert('차단한 사용자예요. 차단을 풀면 메시지를 보낼 수 있어요.');return}}
 const ttl=c.type==='s'?c.ttl:TG.A().set.autoDel||c.ttl||0;
 const m=Object.assign({id:uid('m'),f:c.type==='c'?'ch':'me',k:'text',x:'',t:Date.now(),st:TG.S.offline?'fail':'sending'},part);
 if(c.type==='c'){m.views=1;m.comments=[];m.reacts={};m.st=TG.S.offline?'fail':'sent'}
 if(o.sched){m.sched=o.sched;m.st='';m.t=o.sched}
 if(o.silent)m.silent=1;
 if(ttl&&c.type!=='s')m.exp=Date.now()+ttl*1000;
 TG.up(a=>{c.msgs.push(m);c.draft='';c.started=1;if(c.arch&&!c.mute)c.arch=0});
 if(!o.sched&&m.st!=='fail'&&c.type!=='c')TG.deliver(cid,m.id,o.noReply);
 return m};
TG.deliver=(cid,mid,noReply)=>{
 TG.later(450,()=>{const m=find(cid,mid),c=TG.chat(cid);if(!m)return;m.st=c.type==='saved'?'read':'sent';TG.up();
  if(c.type==='b'){TG.botReply(c,m);return}
  if(c.type==='saved'||noReply)return;
  const who=c.peer||((c.members||[]).filter(x=>x.id!=='me'&&!TG.user(x.id).bot)[Math.random()*Math.max(1,c.members.length-1)|0]||{}).id;if(!who||TG.blocked(who))return;
  TG.later(900,()=>{const m=find(cid,mid);if(!m)return;m.st='read';if(c.type==='s'&&c.ttl&&!m.exp)m.exp=Date.now()+c.ttl*1000;TG.U.typing[cid]={who,until:Date.now()+2200};TG.up();
   TG.later(2200,()=>{delete TG.U.typing[cid];TG.incoming(cid,who,{x:TG.REPLY[c.type][Math.random()*TG.REPLY[c.type].length|0],topic:m.topic})})})})};
TG.incoming=(cid,from,part)=>{const c=TG.chat(cid);if(!c)return;const m=Object.assign({id:uid('m'),f:from,k:'text',x:'',t:Date.now()},part);
 const open=TG.isOpen(cid);if(c.type==='s'&&c.ttl&&open)m.exp=Date.now()+c.ttl*1000;
 TG.up(()=>{c.msgs.push(m);if(!open)c.unread++});if(!c.mute&&!open&&TG.notify)TG.notify(c,m)};
TG.isOpen=cid=>TG.U.stack.some(s=>s.n==='chat'&&s.id===cid)||(TG.U.wins||[]).some(w=>w.id===cid);
TG.retry=(cid,mid)=>{const m=find(cid,mid);if(!m)return;if(TG.S.offline){TG.alert('네트워크가 끊긴 상태예요. 설정 → 데이터에서 다시 연결해 주세요.');return}m.st='sending';m.t=Date.now();TG.up();TG.deliver(cid,mid)};
TG.sys=(cid,x,extra)=>{const c=TG.chat(cid);TG.up(()=>c.msgs.push(Object.assign({id:uid('m'),f:'',k:'sys',x,t:Date.now()},extra)))};
TG.read=cid=>{const c=TG.chat(cid);if(!c)return;let ch=c.unread||c.mention||c.marked;c.unread=0;c.mention=0;c.marked=0;if(c.type==='s'&&c.ttl)c.msgs.forEach(m=>{if(!m.exp&&m.k!=='sys'&&m.f!=='me'){m.exp=Date.now()+c.ttl*1000;ch=1}});if(ch)TG.up()};
TG.del=(cid,ids,all)=>{const c=TG.chat(cid);TG.up(()=>{c.msgs=c.msgs.filter(m=>!ids.includes(m.id));c.pins=(c.pins||[]).filter(p=>!ids.includes(p))})};
TG.react=(cid,mid,e)=>{const c=TG.chat(cid),m=find(cid,mid)||c.msgs.flatMap(p=>p.comments||[]).find(x=>x.id===mid);if(!m)return;
 m.reacts=m.reacts||{};m.mine=m.mine||[];const max=TG.A().premium?3:1;
 const dec=k=>{const v=m.reacts[k];if(Array.isArray(v)){m.reacts[k]=v.filter(x=>x!=='me');if(!m.reacts[k].length)delete m.reacts[k]}else if(v!=null){m.reacts[k]=v-1;if(m.reacts[k]<=0)delete m.reacts[k]}};
 const mineNow=Object.keys(m.reacts).filter(k=>Array.isArray(m.reacts[k])?m.reacts[k].includes('me'):m.mine.includes(k));
 if(mineNow.includes(e)){dec(e);m.mine=m.mine.filter(x=>x!==e)}else{while(mineNow.length>=max){const k=mineNow.shift();dec(k);m.mine=m.mine.filter(x=>x!==k)}
  const v=m.reacts[e];if(c.type==='c')m.reacts[e]=(v||0)+1;else m.reacts[e]=[...(v||[]),'me'];m.mine.push(e)}
 TG.up()};
TG.pay=(v,why)=>{const a=TG.A();if(a.stars<v){TG.confirm('Stars가 부족해요. (필요 '+v+' ⭐ · 보유 '+a.stars+' ⭐)\n연습용 충전 화면으로 갈까요?',()=>TG.go('stars'));return false}TG.up(a=>{a.stars-=v;a.tx.unshift({id:uid('t'),t:Date.now(),v:-v,why})});return true};
TG.earn=(v,why)=>TG.up(a=>{a.stars+=v;a.tx.unshift({id:uid('t'),t:Date.now(),v,why})});

/* 예약·자동 삭제 */
setInterval(()=>{const a=TG.A&&TG.A();if(!a)return;const now=Date.now();let ch=0;
 a.chats.forEach(c=>{const n=c.msgs.length;c.msgs=c.msgs.filter(m=>!m.exp||m.exp>now);if(c.msgs.length!==n){ch=1;c.pins=(c.pins||[]).filter(p=>c.msgs.some(m=>m.id===p))}
  c.msgs.forEach(m=>{if(m.sched&&m.sched<=now){delete m.sched;m.t=now;m.st=TG.S.offline?'fail':c.type==='c'?'sent':'sending';ch=1;if(m.st==='sending')TG.deliver(c.id,m.id)}})});
 if(ch){a.chats.forEach(c=>c.msgs.sort((x,y)=>(!!x.sched-!!y.sched)||x.t-y.t));TG.up()}else if(a.chats.some(c=>c.msgs.some(m=>m.exp&&TG.isOpen(c.id))))TG.emit()},1000);

/* 올린 파일 */
let dbp;const db=()=>dbp||(dbp=new Promise((ok,no)=>{const r=indexedDB.open(KEY+'-f',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}));
const urls={};
TG.putFile=async blob=>{const k='idb:'+uid('f');try{const d=await db();await new Promise((ok,no)=>{const t=d.transaction('f','readwrite');t.objectStore('f').put(blob,k);t.oncomplete=ok;t.onerror=()=>no(t.error)})}catch(e){}urls[k]=URL.createObjectURL(blob);return k};
TG.url=async k=>{if(urls[k])return urls[k];const d=await db();const b=await new Promise(ok=>{const r=d.transaction('f').objectStore('f').get(k);r.onsuccess=()=>ok(r.result);r.onerror=()=>ok(null)});return b?(urls[k]=URL.createObjectURL(b)):''};
TG.urlNow=k=>urls[k];
TG.clearFiles=async()=>{try{const d=await db();d.transaction('f','readwrite').objectStore('f').clear()}catch(e){}Object.keys(urls).forEach(k=>delete urls[k])};

/* 계정 */
TG.login=(phone,info)=>{const i=S.acc.findIndex(a=>a.phone===phone);if(i>=0){S.cur=i}else{const p=TG.S.parked[phone];TG.S.acc.push(p||freshAccount(Object.assign({phone},info)));delete TG.S.parked[phone];TG.S.cur=TG.S.acc.length-1}
 TG.U.auth=null;TG.U.stack=[];TG.U.over=[];TG.U.tab='chats';TG.U.folder='all';TG.save();TG.emit()};
TG.switchAcc=i=>{TG.S.cur=i;TG.U.stack=[];TG.U.over=[];TG.U.folder='all';TG.U.wins=[];TG.save();TG.emit()};
TG.logout=()=>{const S=TG.S,a=S.acc[S.cur];S.parked[a.phone]=a;S.acc.splice(S.cur,1);S.cur=0;TG.U.stack=[];TG.U.over=[];TG.U.wins=[];TG.U.auth=S.acc.length?null:{step:'intro'};TG.save();TG.emit()};
TG.resetAll=()=>{localStorage.removeItem(KEY);TG.clearFiles();location.reload()};
TG.SAMPLE={phone:'+82 10-0000-0000',first:'지훈',last:'',user:'jihoon_demo',photo:'../fromm/p/s7.jpg',sample:1};
})();
