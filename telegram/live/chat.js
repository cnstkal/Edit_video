/* 대화방: 머리, 고정 메시지, 말풍선 줄, 길게 누르기 메뉴, 선택, 방 안 검색, 주제(Topics), 댓글 */
(function(){
const TG=window.TG,{html,Ic,Av,Img,T,Badge}=TG,{useState,useRef,useEffect,useLayoutEffect}=React;
const REACT=['❤️','👍','🔥','🎉','😂','😮','😢','👏','🤔','💯','🥰','⭐'];
const owner=c=>c.owner==='me'||(c.members||[]).some(m=>m.id==='me'&&m.role!=='member');TG.isAdmin=owner;
TG.canPost=c=>{if(c.type==='c')return c.joined&&(owner(c)||c.mine);if(c.type==='g'){const me=(c.members||[]).find(m=>m.id==='me');if(me&&me.muted)return false;return owner(c)||c.perms.send}return true};
TG.sub2=c=>{if(c.type==='saved')return'';if(c.type==='g'){const on=c.members.filter(m=>m.id==='me'||TG.user(m.id).seen===0).length;return c.members.length+'명 · '+on+'명 온라인'}if(c.type==='c')return'구독자 '+c.subs.toLocaleString()+'명';if(c.type==='b')return'봇';if(TG.blocked(c.peer))return'차단한 사용자';const u=TG.user(c.peer);return TG.A().priv.seen==='nobody'&&u.seen!==0?'최근에 접속':TG.seen(u)};

/* 메시지 메뉴 */
const who=m=>m.f==='me'?TG.name('me'):m.f==='ch'?'채널':TG.name(m.f);
TG.forward=(cid,ids,hide)=>{const c=TG.chat(cid);if(c.type==='s')return TG.alert('비밀대화의 메시지는 전달할 수 없어요.');const msgs=c.msgs.filter(m=>ids.includes(m.id));
 TG.over('chooser',{title:'전달할 대화',ok:to=>{to.forEach(t=>msgs.forEach(m=>{const{id,t:_,st,reacts,mine,comments,views,reply,pin,topic,exp,sched,f,...rest}=m;TG.send(t,Object.assign({},rest,{fwd:hide?'':m.fwd||(c.type==='c'?c.title:who(m))}),{noReply:1})}));TG.ui({sel:null});if(to.length===1)TG.go('chat',{id:to[0]})}})};
const delAsk=(c,ids)=>{const mineAll=ids.every(i=>{const m=TG.msg(c.id,i);return m&&m.f==='me'});const all=c.type!=='saved'&&c.type!=='c'&&(c.type!=='g'||mineAll||owner(c));
 TG.over('dialog',{x:ids.length>1?ids.length+'개의 메시지를 지울까요?':'이 메시지를 지울까요?',label:'삭제',danger:1,check:all&&c.type!=='s'?(c.type==='g'?'모두에게서 삭제':'상대방에게서도 삭제'):null,ok:()=>{TG.del(c.id,ids);TG.ui({sel:null})}})};
TG.pinMsg=(c,m)=>{if((c.type==='g'&&!c.perms.pin&&!owner(c))||(c.type==='c'&&!owner(c)))return TG.alert('고정 권한이 없어요.');const on=!c.pins.includes(m.id);TG.up(()=>{c.pins=on?[...c.pins,m.id]:c.pins.filter(x=>x!==m.id);m.pin=on?1:0});if(on&&c.type==='g')TG.sys(c.id,'내가 「'+TG.preview(m).slice(0,20)+'」 메시지를 고정했어요',{topic:m.topic})};
TG.msgMenu=(c,m,ev,ctx)=>{const mine=m.f==='me'||(c.type==='c'&&owner(c)),media=m.k==='photo'||m.k==='video';
 TG.menu(ev,[
  m.st==='fail'&&{ic:'arrow-clockwise',t:'다시 보내기',fn:()=>TG.retry(c.id,m.id)},
  m.sched&&{ic:'paper-plane-tilt',t:'지금 보내기',fn:()=>{TG.up(()=>m.sched=Date.now())}},
  m.sched&&{ic:'calendar',t:'예약 시각 바꾸기',fn:()=>TG.schedule(t=>TG.up(()=>{m.sched=t;m.t=t}))},
  TG.canPost(c)&&!m.sched&&{ic:'arrow-bend-up-left',t:T('답장'),fn:()=>ctx.reply(m)},
  c.type!=='s'&&!m.sched&&!m.paid&&{ic:'share-fat',t:T('전달'),fn:()=>TG.forward(c.id,[m.id])},
  m.x&&{ic:'copy',t:T('복사'),fn:()=>TG.copy(m.x)},
  mine&&(m.x||m.k==='text')&&!m.fwd&&{ic:'pencil-simple',t:T('수정'),fn:()=>ctx.edit(m)},
  !m.sched&&c.type!=='s'&&{ic:'push-pin',t:c.pins.includes(m.id)?'고정 해제':T('고정'),fn:()=>TG.pinMsg(c,m)},
  m.x&&c.type!=='s'&&{ic:'translate',t:m.tl?'원문 보기':'번역',fn:()=>TG.up(()=>m.tl=m.tl?0:1)},
  c.type!=='saved'&&c.type!=='s'&&!m.sched&&{ic:'bookmark-simple',t:'저장한 메시지에 담기',fn:()=>TG.send('saved',Object.assign({},m,{id:TG.uid('m'),f:'me',t:Date.now(),fwd:who(m),reacts:{},st:'read',reply:null,pin:0,topic:null}),{noReply:1})},
  media&&c.type!=='s'&&{ic:'download-simple',t:'저장하기',fn:()=>TG.download(m.src)},
  c.type==='c'&&{ic:'link',t:'게시물 링크 복사',fn:()=>TG.copy(c.link+'/'+c.msgs.indexOf(m))},
  c.type==='c'&&owner(c)&&{ic:'chart-bar',t:'통계',fn:()=>TG.go('stats',{id:c.id,post:m.id})},
  c.type==='g'&&m.f==='me'&&{ic:'eye',t:'읽은 사람',fn:()=>TG.sheet('읽은 사람',()=>html`<${TG.Grp}>${c.members.filter(x=>x.id!=='me').slice(0,m.st==='read'?99:0).map(x=>html`<${TG.Row} key=${x.id} av=${html`<${Av} id=${x.id} s=${36}/>`} t=${TG.name(x.id)}/>`)}${m.st!=='read'?html`<p class='pad'>아직 읽은 사람이 없어요.</p>`:null}<//>`,{small:1})},
  c.type==='g'&&m.f!=='me'&&owner(c)&&{ic:'user-minus',t:'이 사용자 차단·내보내기',danger:1,fn:()=>TG.confirm(TG.name(m.f)+' 님을 내보낼까요?',()=>{TG.up(()=>{c.members=c.members.filter(x=>x.id!==m.f);c.banned=[...(c.banned||[]),m.f]});TG.sys(c.id,'내가 '+TG.name(m.f)+' 님을 내보냈어요')},'내보내기',1)},
  m.f!=='me'&&c.type!=='s'&&{ic:'flag',t:'신고',fn:()=>TG.pick('신고 사유',[['spam','스팸'],['abuse','욕설·괴롭힘'],['fake','사칭'],['etc','기타']],'',()=>TG.alert('신고를 접수한 것으로 표시했어요. (연습용)'))},
  {ic:'check-circle',t:T('선택'),fn:()=>TG.ui({sel:{cid:c.id,ids:[m.id]}})},
  {ic:'trash',t:T('삭제'),danger:1,fn:()=>delAsk(c,[m.id])}],{react:m.sched||c.type==='saved'?null:e=>TG.react(c.id,m.id,e),reacts:REACT,peek:m.id,bubble:ev.currentTarget&&ev.currentTarget.outerHTML})};
TG.download=async src=>{const u=src.startsWith('idb:')?await TG.url(src):src;const a=document.createElement('a');a.href=u;a.download=src.split('/').pop().replace(/[^\w.-]/g,'')||'telegram';a.click()};

const TL={'안녕':'Hello','고마워':'Thanks'};
const Bubble=({c,m,prev,next,ctx,sel,comments})=>{
 if(m.k==='sys')return html`<div class='sys' data-m=${m.id}><span>${m.x}</span></div>`;
 const out=m.f==='me',g=c.type==='g'||comments,first=!prev||prev.f!==m.f||prev.k==='sys',last=!next||next.f!==m.f||next.k==='sys';
 const bare=(m.k==='sticker'||m.k==='round'||m.k==='gif')&&!m.reply&&!m.fwd,big=!m.k||m.k==='text';
 const only=big&&/^(\p{Extended_Pictographic}|\uFE0F|\u200D){1,6}$/u.test(m.x||'')&&[...new Intl.Segmenter().segment(m.x)].length<=3;
 const rep=m.reply&&c.msgs.find(x=>x.id===m.reply);const rx=Object.entries(m.reacts||{});
 const toggle=()=>TG.ui(U=>{const s=U.sel.ids,n=s.includes(m.id)?s.filter(x=>x!==m.id):[...s,m.id];return{sel:n.length?{cid:c.id,ids:n}:null}});
 const exp=m.exp?Math.max(0,Math.ceil((m.exp-Date.now())/1000)):0;
 const jump=id=>TG.jump(id);
 const meta=html`<span class='meta'>${m.exp?html`<i class='ttl'>⏱${exp>99?TG.dur(exp):exp}</i>`:null}${m.silent?html`<${Ic} n='bell-slash' s=${12}/>`:null}${c.type==='c'&&!comments?html`<${Ic} n='eye' s=${13}/> ${TG.num(m.views)} ${c.sign&&out?TG.name('me')+' ':''}`:null}${c.pins&&c.pins.includes(m.id)?html`<${Ic} n='push-pin' f s=${12}/>`:null}${m.edited?'수정됨 ':''}${TG.hm(m.t)}${out?html`<${TG.Status} m=${m}/>`:null}</span>`;
 return html`<div class=${'mr '+(out?'out':'in')+(first?' first':'')+(last?' last':'')+(sel?' selmode':'')+(sel&&sel.includes(m.id)?' picked':'')} data-m=${m.id} onClick=${sel?toggle:undefined}>
  ${sel?html`<span class=${'ck'+(sel.includes(m.id)?' on':'')}><${Ic} n='check' s=${14}/></span>`:null}
  ${g&&!out?html`<span class='mav'>${last?html`<${Av} id=${m.f} s=${34} onClick=${()=>TG.go('profile',{id:m.f})}/>`:null}</span>`:null}
  <div class='mwrap'>
   <div class=${'bub'+(bare||only?' bare':'')+(m.k&&m.k!=='text'?' k-'+m.k:'')+(only?' jumbo':'')+(c.type==='c'&&!comments?' post':'')} ...${sel?{}:TG.press(ev=>TG.msgMenu(c,m,ev,ctx))} onDoubleClick=${()=>!sel&&c.type!=='saved'&&TG.react(c.id,m.id,'❤️')}>
    ${g&&!out&&first&&!bare?html`<b class=${'nm h'+TG.hue(m.f)} onClick=${()=>TG.go('profile',{id:m.f})}>${TG.name(m.f)}<${Badge} id=${m.f}/>${c.members&&(c.members.find(x=>x.id===m.f)||{}).role==='admin'?html`<small>관리자</small>`:c.owner===m.f?html`<small>소유자</small>`:null}</b>`:null}
    ${c.type==='c'&&!comments?html`<b class='nm h4'>${c.title}</b>`:null}
    ${m.fwd?html`<div class='fwd'>전달된 메시지<br/><b>${m.fwd}</b></div>`:null}
    ${rep?html`<div class='rep' onClick=${ev=>{ev.stopPropagation();jump(rep.id)}}>${rep.k==='photo'?html`<${Img} src=${rep.src}/>`:null}<div><b>${who(rep)}</b><span>${TG.preview(rep)}</span></div></div>`:m.reply?html`<div class='rep'><div><span>삭제된 메시지</span></div></div>`:null}
    ${m.story?html`<div class='rep'><${Img} src=${m.story}/><div><b>스토리 답장</b></div></div>`:null}
    <${TG.Body} m=${m} c=${c}/>
    ${m.x&&m.k!=='poll'&&m.k!=='check'?html`<div class='tx'>${m.tl?html`<span class='tl'>${TL[m.x]||'(샘플 번역) '+m.x}</span>`:TG.rich(m.x)}</div>`:null}
    ${m.x&&/https?:\/\//.test(m.x)&&m.k==='text'?html`<div class='prevw' onClick=${()=>TG.openLink(m.x.match(/https?:\/\/\S+/)[0])}><b>${m.x.match(/https?:\/\/([^/\s]+)/)[1]}</b><span>링크 미리보기 (샘플)</span></div>`:null}
    ${m.ai?html`<button class='ai' onClick=${ev=>{ev.stopPropagation();TG.up(()=>m.aiOpen=m.aiOpen?0:1)}}><${Ic} n='sparkle' f s=${14}/> ${m.aiOpen?'요약 접기':'AI 요약 (샘플)'}</button>${m.aiOpen?html`<p class='tr'>${m.ai}</p>`:null}`:null}
    ${rx.length?html`<div class='rxs'>${rx.map(([e,v])=>{const n=Array.isArray(v)?v.length:v,mn=Array.isArray(v)?v.includes('me'):(m.mine||[]).includes(e);return html`<button key=${e} class=${mn?'mine':''} onClick=${ev=>{ev.stopPropagation();TG.react(c.id,m.id,e)}}>${e} ${Array.isArray(v)&&n<4?v.map(u=>html`<${Av} key=${u} id=${u} s=${18}/>`):html`<span>${TG.num(n)}</span>`}</button>`})}${m.stars?html`<button class='star mine'>⭐ ${m.stars}</button>`:null}</div>`:null}
    ${meta}
    ${c.type==='c'&&!comments&&c.discuss?html`<button class='cmbar' onClick=${ev=>{ev.stopPropagation();TG.go('comments',{id:c.id,post:m.id})}}><${Ic} n='chat-circle' s=${19}/><span>${m.comments.length?'댓글 '+m.comments.length+'개':'댓글 남기기'}</span><${Ic} n='caret-right' s=${16}/></button>`:null}
   </div>
   <${TG.Kb} m=${m} c=${c}/>
  </div>
  ${m.st==='fail'?html`<button class='failbtn' aria-label='다시 보내기' onClick=${()=>TG.retry(c.id,m.id)}><${Ic} n='warning-circle' f s=${22}/></button>`:null}
  ${c.type==='c'&&!comments&&!sel?html`<span class='side'><button aria-label='전달' onClick=${()=>TG.forward(c.id,[m.id])}><${Ic} n='share-fat' f s=${18}/></button><button aria-label='Stars 반응' onClick=${()=>TG.ask('⭐ Stars 로 응원하기 (연습용)','10',v=>{const n=Math.floor(+v);if(n>0&&TG.pay(n,'채널 후원: '+c.title))TG.up(()=>{m.stars=(m.stars||0)+n})},{type:'number'})}><${Ic} n='star' f s=${18}/></button></span>`:null}
 </div>`};
TG.Bubble=Bubble;
TG.jump=id=>{const el=document.querySelector('[data-m="'+id+'"]');if(el){el.scrollIntoView({block:'center',behavior:'smooth'});el.classList.add('flash');setTimeout(()=>el.classList.remove('flash'),1300)}};

const Topics=({c,back})=>html`<${TG.Page} title=${c.title} sub=${'주제 '+c.topics.length+'개'} onTitle=${()=>TG.go('info',{id:c.id})} left=${back} right=${html`${TG.H('plus','새 주제',()=>TG.editTopic(c))}${TG.H('info','그룹 정보',()=>TG.go('info',{id:c.id}))}`}>
 <div class='chats'>${c.topics.map(tp=>{const m=TG.last(c,tp.id);return html`<div key=${tp.id} class='ch' role='button' tabIndex='0' onClick=${()=>TG.go('chat',{id:c.id,topic:tp.id})} ...${TG.press(ev=>TG.menu(ev,[{ic:'pencil-simple',t:'주제 편집',fn:()=>TG.editTopic(c,tp)},{ic:'trash',t:'주제 삭제',danger:1,fn:()=>TG.confirm('"'+tp.name+'" 주제와 대화를 지울까요?',()=>TG.up(()=>{c.topics=c.topics.filter(x=>x!==tp);c.msgs=c.msgs.filter(x=>x.topic!==tp.id)}),'삭제',1)}]))}><span class='cav'><span class=${'tpi h'+TG.hue(tp.id)}>${tp.icon}</span></span><span class='cm'><span class='c1'><b><span>${tp.name}</span>${tp.closed?html`<${Ic} n='lock' s=${13}/>`:null}</b><time>${m?TG.short(m.t):''}</time></span><span class='c2'><span class='pv'>${m?html`<em>${m.f==='me'?'나':m.f?TG.user(m.f).first:''}: </em>${TG.preview(m)}`:'메시지가 없어요'}</span></span></span></div>`})}</div><//>`;
TG.editTopic=(c,tp)=>TG.ask(tp?'주제 이름':'새 주제 이름',tp?tp.name:'',v=>{if(!v)return;TG.up(()=>{if(tp)tp.name=v;else c.topics.push({id:TG.uid('tp'),name:v,icon:['💬','🎯','🎮','🍜','🎬','✈️'][c.topics.length%6]})})});

TG.ChatView=({id,topic,post,sched,back,pane})=>{
 const c=TG.chat(id);const ref=useRef(),atEnd=useRef(true);const[reply,setReply]=useState(null),[edit,setEdit]=useState(null),[find,setFind]=useState(null),[fi,setFi]=useState(0),[pinI,setPinI]=useState(0),[down,setDown]=useState(false),[drop,setDrop]=useState(false);
 const sel=TG.U.sel&&TG.U.sel.cid===id?TG.U.sel.ids:null;
 const postMsg=post&&c&&c.msgs.find(m=>m.id===post);
 const msgs=!c?[]:post?(postMsg?postMsg.comments:[]):c.msgs.filter(m=>(sched?m.sched:!m.sched)&&(!topic||m.topic===topic));
 const count=msgs.length,typ=c&&TG.U.typing[id];
 useEffect(()=>{if(c){TG.U.cur=id;if(!post)TG.read(id)}},[id,count]);
 useLayoutEffect(()=>{const el=ref.current;if(el&&(atEnd.current||(msgs[count-1]||{}).f==='me'))el.scrollTop=el.scrollHeight},[id,topic,count,!!typ,!!reply]);
 useEffect(()=>{const el=ref.current;if(!el)return;const fit=()=>{if(atEnd.current)el.scrollTop=el.scrollHeight};el.addEventListener('load',fit,true);const ro=new ResizeObserver(fit);ro.observe(el);const t=setTimeout(fit,120);return()=>{el.removeEventListener('load',fit,true);ro.disconnect();clearTimeout(t)}},[id,topic]);
 useEffect(()=>{const j=TG.U.jump;if(j&&j.cid===id){TG.U.jump=null;setTimeout(()=>TG.jump(j.mid),120)}});
 useEffect(()=>{if(TG.U.find===id){TG.U.find=null;setFind('')}});
 if(!c)return html`<${TG.Page} title=''><${TG.Empty} e='💬' t='삭제된 대화예요'/><//>`;
 if(!TG.visible(c))return html`<${TG.Page} title='비밀대화' left=${back}><${TG.Empty} e='🔒' t='이 기기에는 없는 대화예요' s='비밀대화는 시작한 기기에만 저장되고 다른 기기와 동기화되지 않아요.'/><//>`;
 if(c.type==='g'&&c.topics&&!topic&&!find&&!sched)return html`<${Topics} c=${c} back=${back}/>`;
 const tp=topic&&c.topics.find(t=>t.id===topic);
 const results=find?msgs.filter(m=>m.x&&m.x.toLowerCase().includes(find.toLowerCase())).reverse():[];
 const go=d=>{if(!results.length)return;const n=(fi+d+results.length)%results.length;setFi(n);TG.jump(results[n].id)};
 const ctx={reply:m=>{setReply(m);setEdit(null)},edit:m=>{setEdit(m);setReply(null)}};
 const pins=(c.pins||[]).map(p=>c.msgs.find(m=>m.id===p)).filter(m=>m&&(!topic||m.topic===topic)),pin=pins.length?pins[pins.length-1-pinI%pins.length]:null;
 const nsched=c.msgs.filter(m=>m.sched).length;
 const menu=ev=>TG.menu(ev,[
  {ic:'magnifying-glass',t:T('검색'),fn:()=>setFind('')},
  {ic:'info',t:'정보 보기',fn:()=>TG.go('info',{id})},
  (c.type==='u')&&{ic:'phone',t:'음성통화',fn:()=>TG.startCall(c.peer,0)},
  (c.type==='u')&&{ic:'video-camera',t:'영상통화',fn:()=>TG.startCall(c.peer,1)},
  c.type==='u'&&{ic:'lock',t:'비밀대화 시작',fn:()=>TG.trySecret(c.peer)},
  c.type==='s'&&{ic:'timer',t:'자동 삭제 타이머',fn:()=>TG.ttlPick(c)},
  c.type==='s'&&{ic:'key',t:'암호화 키 보기',fn:()=>TG.over('key',{cid:id})},
  c.type==='s'&&{ic:'camera',t:'스크린샷 알림 시험',fn:()=>TG.sys(id,TG.title(c)+' 님이 스크린샷을 찍었어요!')},
  (c.type==='u'||c.type==='g')&&{ic:'timer',t:'메시지 자동 삭제',fn:()=>TG.ttlPick(c)},
  (c.type==='u'||c.type==='g')&&{ic:'image',t:'배경화면 바꾸기',fn:()=>TG.go('wall',{id})},
  c.type==='u'&&{ic:'gift',t:T('선물 보내기'),fn:()=>TG.go('giftshop',{to:c.peer})},
  nsched&&{ic:'calendar',t:'예약 메시지 ('+nsched+')',fn:()=>TG.go('chat',{id,topic,page:'sched'})},
  {ic:c.mute?'bell':'bell-slash',t:c.mute?'알림 켜기':'음소거',fn:()=>TG.muteMenu(c,ev)},
  c.type!=='c'&&{ic:'arrow-counter-clockwise',t:'대화 내용 지우기',fn:()=>TG.confirm('대화 내용을 모두 지울까요?',()=>TG.up(()=>{c.msgs=[];c.pins=[]}),'지우기',1)},
  c.type!=='saved'&&{ic:'sign-out',t:c.type==='c'?'채널 나가기':c.type==='g'?'그룹 나가기':c.type==='s'?'비밀대화 끝내기':'대화 삭제',danger:1,fn:()=>TG.leaveChat(c)}]);
 const title=sched?'예약 메시지':post?'댓글':tp?tp.icon+' '+tp.name:TG.title(c);
 const sub=sched?TG.title(c):post?msgs.length+'개':tp?c.title:typ?html`<span class='blue'>${c.type==='g'?TG.user(typ.who).first+' 님이 ':''}입력 중…</span>`:c.type==='u'&&TG.user(c.peer).seen===0&&!TG.blocked(c.peer)?html`<span class='blue'>온라인</span>`:TG.sub2(c);
 const info=()=>!sched&&!post&&(c.type==='saved'?TG.go('media',{id}):TG.go('info',{id,topic}));
 const wall=c.wall!=null?c.wall:TG.A().set.wall;
 const needStart=c.type==='b'&&!c.started,joinBar=c.type==='c'&&!c.joined;
 let day='';
 return html`<div class=${'pg conv '+(c.type==='s'?'secret':'')+(c.type==='c'?' channel':'')} onDragOver=${ev=>{ev.preventDefault();setDrop(true)}} onDragLeave=${ev=>{if(!ev.currentTarget.contains(ev.relatedTarget))setDrop(false)}} onDrop=${ev=>{ev.preventDefault();setDrop(false);if(TG.canPost(c)&&ev.dataTransfer.files.length)TG.sendFiles(id,[...ev.dataTransfer.files],topic)}}>
  <div class=${'wall w'+wall}/>
  <header class='hd'>${sel?html`<div class='hl'><button class='gb' aria-label='취소' onClick=${()=>TG.ui({sel:null})}><${Ic} n='x'/></button></div><div class='ht'><b>${sel.length}개 선택</b></div><div class='hr'/>`
  :html`<div class='hl'>${back!==undefined?back:html`<button class='gb' aria-label='뒤로' onClick=${TG.back}><${Ic} n='caret-left' s=${22}/></button>`}</div>
   ${TG.U.os==='ios'||TG.S.os==='ios'&&!pane?null:html`<span class='hav' onClick=${info}><${Av} c=${c} s=${40}/></span>`}
   <div class='ht' onClick=${info} role='button'><b>${c.type==='s'?html`<${Ic} n='lock' f s=${14} c='grn'/>`:null}${title}${!post&&!tp?html`<${Badge} c=${c}/>`:null}${c.mute?html`<${Ic} n='bell-slash' f s=${12} c='mut'/>`:null}</b><small>${sub}</small></div>
   <div class='hr'>${c.type==='u'&&!sched&&(pane||TG.S.os!=='ios')?TG.H('phone','음성통화',()=>TG.startCall(c.peer,0)):null}${c.type==='u'&&!sched&&pane?TG.H('video-camera','영상통화',()=>TG.startCall(c.peer,1)):null}${c.type==='g'&&!sched?TG.H('broadcast','그룹 통화',()=>TG.startGroupCall(id)):null}${pane?TG.H('magnifying-glass','검색',()=>setFind('')):null}${pane?TG.H('sidebar','정보',()=>TG.ui({info:!TG.U.info})):null}
    ${TG.S.os==='ios'&&!pane?html`<span class='hav' role='button' aria-label='메뉴' tabIndex='0' ...${TG.press(menu)} onClick=${info}><${Av} c=${c} s=${38}/></span>`:null}${sched||post?null:TG.H('dots-three-vertical','더보기',menu)}</div>`}</header>
  ${find!=null?html`<div class='findbar'><${TG.Search} v=${find} set=${v=>{setFind(v);setFi(0)}} auto ph='이 대화에서 검색'/><span>${find?results.length?(fi+1)+'/'+results.length:'없음':''}</span>${TG.H('caret-up','이전 결과',()=>go(1))}${TG.H('caret-down','다음 결과',()=>go(-1))}${TG.HT('닫기',()=>setFind(null))}</div>`:null}
  ${TG.U.playing&&c.msgs.some(m=>m.id===TG.U.playing)?html`<div class='playbar'>${TG.H('pause','멈춤',TG.stopAudio,1)}<span onClick=${()=>TG.jump(TG.U.playing)}>재생 중</span><button class='chip' onClick=${TG.rate}>${TG.U.rate||1}x</button></div>`:null}
  ${pin&&!sched&&!post?html`<div class='pinbar' onClick=${()=>{TG.jump(pin.id);setPinI(pinI+1)}}><i/><div><b>고정된 메시지${pins.length>1?' #'+(pins.length-pinI%pins.length):''}</b><span>${TG.preview(pin)}</span></div><button aria-label='고정 목록' onClick=${ev=>{ev.stopPropagation();TG.go('media',{id,tab:'pin'})}}><${Ic} n='list' s=${20}/></button><button aria-label='고정 해제' onClick=${ev=>{ev.stopPropagation();TG.pinMsg(c,pin)}}><${Ic} n='x' s=${16}/></button></div>`:null}
  <div class='msgs' ref=${ref} onScroll=${ev=>{const el=ev.currentTarget,far=el.scrollHeight-el.scrollTop-el.clientHeight;atEnd.current=far<80;setDown(far>320)}}>
   <div class='grow'/>
   ${c.type==='s'&&!sched?html`<div class='secbox'><${Ic} n='lock' f s=${26}/><b>비밀대화</b><ul><li>종단간 암호화</li><li>서버에 흔적을 남기지 않음</li><li>자동 삭제 타이머</li><li>전달 불가</li></ul><small>이 기기에만 저장돼요. 일반(클라우드) 채팅은 모든 기기에서 이어집니다.</small></div>`:null}
   ${c.type==='b'&&!c.started?html`<div class='secbox'><${Av} c=${c} s=${64}/><b>${TG.title(c)}</b><small>${TG.user(c.peer).bio}</small></div>`:null}
   ${post&&postMsg?html`<${Bubble} c=${c} m=${postMsg} ctx=${ctx}/><div class='sys'><span>${msgs.length?'댓글 시작':'첫 댓글을 남겨 보세요'}</span></div>`:null}
   ${!count&&!post&&c.type!=='b'&&c.type!=='s'?html`<div class='secbox'>${sched?html`<small>예약한 메시지가 없어요.</small>`:c.type==='saved'?html`<b>나만의 저장 공간</b><small>메시지를 여기에 전달하면 모든 기기에서 볼 수 있어요.</small>`:html`<b>아직 메시지가 없어요</b><${TG.Svg} class='stk' h=${TG.sticker('mong:0')} onClick=${()=>TG.send(id,{k:'sticker',s:'mong:0',topic})}/><small>스티커를 눌러 인사해 보세요</small>`}</div>`:null}
   ${msgs.map((m,i)=>{const d=TG.day(m.t),nd=d!==day;day=d;const el=post?html`<${Comment} key=${m.id} m=${m} postMsg=${postMsg} ctx=${ctx}/>`:html`<${Bubble} key=${m.id} c=${c} m=${m} prev=${msgs[i-1]} next=${msgs[i+1]} ctx=${ctx} sel=${sel}/>`;return nd?[html`<div key=${'d'+m.id} class='sys day'><span>${sched?d+' 예약':d}</span></div>`,el]:el})}
   ${typ&&c.type!=='g'?html`<div class='mr in'><div class='mwrap'><div class='bub typingb'><u/><u/><u/></div></div></div>`:null}
  </div>
  ${down?html`<button class='godown' aria-label='맨 아래로' onClick=${()=>{ref.current.scrollTo({top:9e6,behavior:'smooth'})}}><${Ic} n='caret-down' s=${22}/></button>`:null}
  ${sel?html`<footer class='selfoot'><button class='red' onClick=${()=>delAsk(c,sel)}><${Ic} n='trash'/>삭제</button><button onClick=${()=>TG.copy(msgs.filter(m=>sel.includes(m.id)).map(m=>m.x).filter(Boolean).join('\n'))}><${Ic} n='copy'/>복사</button><button onClick=${()=>TG.forward(id,sel)} disabled=${c.type==='s'}><${Ic} n='share-fat'/>전달</button></footer>`
  :sched?null:joinBar?html`<footer class='bigfoot'><button onClick=${()=>{TG.up(()=>{c.joined=1;c.subs++})}}>채널 구독하기</button></footer>`
  :needStart?html`<footer class='bigfoot'><button onClick=${()=>TG.send(id,{x:'/start'})}>시작</button></footer>`
  :TG.blocked(c.peer)?html`<footer class='bigfoot'><button onClick=${()=>TG.up(a=>a.blocked=a.blocked.filter(x=>x!==c.peer))}>${c.type==='b'?'봇 차단 풀기':'차단 풀기'}</button></footer>`
  :!TG.canPost(c)&&!post?html`<footer class='bigfoot'>${c.type==='c'?html`<button onClick=${()=>TG.up(()=>c.mute=c.mute?0:1)}>${c.mute?'알림 켜기':'알림 끄기'}</button>`:html`<span>이 그룹에서는 메시지를 보낼 수 없어요.</span>`}</footer>`
  :tp&&tp.closed?html`<footer class='bigfoot'><span>닫힌 주제예요.</span></footer>`
  :html`<${TG.Composer} key=${id+(topic||'')+(post||'')} c=${c} topic=${topic} post=${postMsg} reply=${reply} setReply=${setReply} edit=${edit} setEdit=${setEdit} lastMine=${()=>[...msgs].reverse().find(m=>m.f==='me'&&m.k==='text')}/>`}
  ${drop?html`<div class='dropz'><${Ic} n='upload' s=${40}/><b>여기에 놓아 파일 보내기</b></div>`:null}
 </div>`};
const Comment=({m,postMsg,ctx})=>{const out=m.f==='me';return html`<div class=${'mr first last '+(out?'out':'in')} data-m=${m.id}>${out?null:html`<span class='mav'><${Av} id=${m.f} s=${34}/></span>`}<div class='mwrap'><div class='bub' ...${TG.press(ev=>TG.menu(ev,[{ic:'arrow-bend-up-left',t:'답글',fn:()=>ctx.reply(m)},{ic:'copy',t:'복사',fn:()=>TG.copy(m.x)},{ic:'trash',t:'삭제',danger:1,fn:()=>TG.confirm('댓글을 지울까요?',()=>TG.up(()=>postMsg.comments=postMsg.comments.filter(x=>x!==m)),'삭제',1)}]))}>${out?null:html`<b class=${'nm h'+TG.hue(m.f)}>${TG.name(m.f)}</b>`}${m.reply?html`<div class='rep'><div><b>${TG.name((postMsg.comments.find(x=>x.id===m.reply)||{}).f||'me')}</b><span>${(postMsg.comments.find(x=>x.id===m.reply)||{}).x}</span></div></div>`:null}<div class='tx'>${TG.rich(m.x)}</div><span class='meta'>${TG.hm(m.t)}</span></div></div></div>`};
})();
