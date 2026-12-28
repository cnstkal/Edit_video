/* 채팅 목록: 폴더, 스토리 줄, 보관함, 고정·음소거·여러 개 고르기 */
(function(){
const TG=window.TG,{html,Ic,Av,T,Badge}=TG,{useState}=React;
TG.preview=m=>{if(!m)return'';const n={photo:'🖼 사진',video:'📹 동영상',album:'🖼 앨범',file:'📎 '+(m.name||'파일'),voice:'🎤 음성 메시지',round:'⏺ 영상 메시지',sticker:(TG.PACKS&&m.s?TG.PACKS.find(p=>p.id===m.s.split(':')[0]).e[+m.s.split(':')[1]]:'')+' 스티커',gif:'GIF',loc:'📍 위치',contact:'👤 연락처',poll:'📊 '+m.q,check:'☑️ '+m.q,audio:'🎵 음악',gift:'🎁 선물',call:m.miss?'📵 부재중 통화':m.video?'📹 영상통화':'📞 음성통화'}[m.k];if(m.paid&&!m.bought)return'⭐ 유료 콘텐츠';return n?n+(m.x?' · '+m.x:''):m.x};
const inFolder=(c,f)=>{if(!f)return 1;if(f.ids.includes(c.id))return 1;if(f.no.includes(c.id))return 0;if(f.unread)return f.types.includes(c.type)&&(c.unread||c.marked);return f.types.includes(c.type)};
TG.inFolder=inFolder;
TG.chatList=(folder,arch)=>{const a=TG.A(),f=a.folders.find(x=>x.id===folder);return a.chats.filter(c=>TG.visible(c)&&!!c.arch===!!arch&&(arch||inFolder(c,f))&&(c.type!=='c'||c.joined)&&(c.msgs.length||c.type!=='u'&&c.type!=='b'||c.draft)).sort((x,y)=>(y.pin||0)-(x.pin||0)||((TG.last(y)||{}).t||0)-((TG.last(x)||{}).t||0))};
TG.unreadIn=fid=>TG.chatList(fid).filter(c=>(c.unread||c.marked)&&!c.mute).length;

const clearHistory=c=>TG.confirm('대화 내용을 모두 지울까요?',()=>TG.up(()=>{c.msgs=[];c.pins=[];c.unread=0}),'지우기',1);
TG.leaveChat=c=>{const label=c.type==='c'?(c.owner==='me'?'채널 삭제':'채널 나가기'):c.type==='g'?'그룹 나가기':c.type==='s'?'비밀대화 끝내기':'대화 삭제';
 TG.confirm(c.type==='s'?'비밀대화를 끝내면 양쪽의 내용이 모두 사라져요.':c.type==='c'&&c.owner!=='me'?'"'+c.title+'" 채널에서 나갈까요?':label+' 할까요?',()=>{TG.U.stack=TG.U.stack.filter(s=>s.id!==c.id);TG.U.wins=(TG.U.wins||[]).filter(w=>w.id!==c.id);TG.up(a=>{if(c.type==='c'&&c.owner!=='me'){c.joined=0;c.unread=0;c.pin=0}else a.chats=a.chats.filter(x=>x.id!==c.id)})},label,1)};
const pinMax=()=>TG.A().premium?10:5;
TG.togglePin=c=>{if(!c.pin&&TG.A().chats.filter(x=>x.pin&&!!x.arch===!!c.arch).length>=pinMax()){TG.alert('고정은 '+pinMax()+'개까지예요. Premium 은 10개까지 고정할 수 있어요.');return}TG.up(()=>c.pin=c.pin?0:1)};
TG.muteMenu=(c,ev)=>c.mute?TG.up(()=>c.mute=0):TG.menu(ev,[['1시간 동안',1],['8시간 동안',8],['2일 동안',48],['계속',-1]].map(([t,h])=>({ic:'bell-slash',t:'음소거: '+t,fn:()=>TG.up(()=>c.mute=h<0?1:Date.now()+h*36e5)})));
TG.toFolder=(ids,ev)=>TG.sheet('폴더에 넣기',close=>{const a=TG.A();return html`<${TG.Grp} f='설정 → 채팅 폴더에서 새 폴더를 만들 수 있어요.'>${a.folders.map(f=>{const on=ids.every(id=>f.ids.includes(id));return html`<${TG.Row} key=${f.id} ic='folder' t=${f.name} r=${on?html`<${Ic} n='check' c='blue'/>`:null} onClick=${()=>TG.up(()=>{ids.forEach(id=>{f.ids=f.ids.filter(x=>x!==id);f.no=f.no.filter(x=>x!==id);(on?f.no:f.ids).push(id)})})}/>`})}<${TG.Row} ic='folder-plus' t='새 폴더' blue onClick=${()=>{close();TG.go('folder',{id:'new',init:ids})}}/><//>`},{small:1});
TG.chatMenu=(c,ev)=>TG.menu(ev,[
 window.PCW&&{ic:'arrow-square-out',t:'새 창으로 열기',fn:()=>TG.popChat(c.id)},
 {ic:c.unread||c.marked?'checks':'chat-circle-dots',t:c.unread||c.marked?'읽음으로 표시':'읽지 않음으로 표시',fn:()=>TG.up(()=>{if(c.unread||c.marked){c.unread=0;c.marked=0;c.mention=0}else c.marked=1})},
 {ic:'push-pin',t:c.pin?'고정 해제':'고정',fn:()=>TG.togglePin(c)},
 {ic:c.mute?'bell':'bell-slash',t:c.mute?'알림 켜기':'음소거',fn:()=>TG.muteMenu(c,ev)},
 {ic:'folder-plus',t:'폴더에 넣기',fn:()=>TG.toFolder([c.id])},
 {ic:'tray',t:c.arch?'보관 해제':'보관',fn:()=>TG.up(()=>{c.arch=c.arch?0:1;c.pin=0})},
 {ic:'check-circle',t:'여러 개 선택',fn:()=>TG.ui({sel:{chats:[c.id]}})},
 c.type!=='c'&&c.type!=='g'&&{ic:'arrow-counter-clockwise',t:'대화 내용 지우기',fn:()=>clearHistory(c)},
 c.type!=='saved'&&{ic:'trash',t:c.type==='c'?'나가기':c.type==='g'?'그룹 나가기':c.type==='s'?'비밀대화 끝내기':'삭제',danger:1,fn:()=>TG.leaveChat(c)}],{peek:c.id});

const Status=({m})=>m.st==='sending'?html`<${Ic} n='clock' s=${14}/>`:m.st==='sent'?html`<${Ic} n='check' s=${15} c='grn'/>`:m.st==='read'?html`<${Ic} n='checks' s=${15} c='grn'/>`:m.st==='fail'?html`<${Ic} n='warning-circle' f s=${15} c='red'/>`:null;
TG.Status=Status;
TG.ChatRow=({c,onOpen,active,sel,compact})=>{const m=TG.last(c),ty=TG.U.typing[c.id],story=c.peer&&c.type!=='s'&&TG.storyState(c.peer);
 const who=m&&c.type==='g'&&m.k!=='sys'?(m.f==='me'?'나':TG.user(m.f).first):null;
 const media=m&&(m.k==='photo'?m.src:m.k==='video'?m.poster:m.k==='album'?m.srcs[0]:null);
 const toggle=()=>TG.ui(U=>{const s=U.sel.chats,n=s.includes(c.id)?s.filter(x=>x!==c.id):[...s,c.id];return{sel:n.length?{chats:n}:null}});
 return html`<div class=${'ch'+(active?' act':'')+(c.pin?' pinned':'')+(sel&&sel.includes(c.id)?' sel':'')} role='button' tabIndex='0' data-chat=${c.id} ...${TG.press(ev=>TG.chatMenu(c,ev))} onClick=${ev=>{if(TG.U.sel&&TG.U.sel.chats)return toggle();if(window.PCW&&(ev.ctrlKey||ev.metaKey))return TG.ui({sel:{chats:[c.id]}});onOpen(c)}} onKeyDown=${ev=>ev.key==='Enter'&&onOpen(c)}>
  ${sel?html`<span class=${'ck'+(sel.includes(c.id)?' on':'')}><${Ic} n='check' s=${14}/></span>`:null}
  <span class='cav'><${Av} c=${c} s=${compact?46:60} ring=${story} onClick=${story?ev=>{ev.stopPropagation();TG.openStories(c.peer)}:undefined}/>${c.peer&&c.type!=='b'&&TG.user(c.peer).seen===0?html`<i class='online'/>`:null}</span>
  <span class='cm'>
   <span class='c1'><b>${c.type==='s'?html`<${Ic} n='lock' f s=${14} c='grn'/>`:c.type==='g'?html`<${Ic} n='users' f s=${14}/>`:c.type==='c'?html`<${Ic} n='megaphone' f s=${14}/>`:c.type==='b'?html`<${Ic} n='game-controller' f s=${14}/>`:null}<span class=${c.type==='s'?'grn':''}>${TG.title(c)}</span><${Badge} c=${c}/>${c.mute?html`<${Ic} n='bell-slash' f s=${13} c='mut'/>`:null}</b><time>${m&&m.f==='me'?html`<${Status} m=${m}/>`:null}${m?TG.short(m.t):''}</time></span>
   <span class='c2'><span class='pv'>${ty?html`<i class='typing'>${c.type==='g'?TG.user(ty.who).first+' 님이 ':''}입력 중<u/><u/><u/></i>`:c.draft?html`<i class='red'>초안: </i>${c.draft}`:html`${who?html`<em>${who}: </em>`:null}${media?html`<${TG.Img} src=${media} class='mini'/>`:null}${m?TG.preview(m):c.type==='s'?'비밀대화를 시작했어요':'메시지가 없어요'}`}</span>
    ${c.mention?html`<i class='cnt'>@</i>`:null}${c.unread||c.marked?html`<i class=${'cnt'+(c.mute?' mute':'')}>${c.unread||' '}</i>`:c.pin?html`<${Ic} n='push-pin' f s=${16} c='mut'/>`:null}</span>
  </span></div>`};
TG.SelBar=()=>{const s=TG.U.sel&&TG.U.sel.chats;if(!s)return null;const cs=s.map(TG.chat).filter(Boolean),done=()=>TG.ui({sel:null}),all=f=>{TG.up(()=>cs.forEach(f));done()};
 return html`<div class='selbar'><button onClick=${done} aria-label='선택 끝내기'><${Ic} n='x'/></button><b>${s.length}개</b><span/>
  ${TG.H('push-pin','고정',()=>all(c=>c.pin=c.pin?0:1))}${TG.H('bell-slash','음소거',()=>all(c=>c.mute=c.mute?0:1))}${TG.H('checks','읽음',()=>all(c=>{c.unread=0;c.mention=0;c.marked=0}))}${TG.H('folder-plus','폴더',()=>{TG.toFolder(s);done()})}${TG.H('tray','보관',()=>all(c=>{c.arch=c.arch?0:1;c.pin=0}))}${TG.H('trash','삭제',()=>TG.confirm(s.length+'개 대화를 지울까요?',()=>{TG.up(a=>{a.chats=a.chats.filter(c=>!s.includes(c.id)||c.type==='saved'||(c.type==='c'&&c.owner!=='me'));a.chats.forEach(c=>{if(s.includes(c.id)&&c.type==='c'){c.joined=0;c.unread=0}})});done()},'삭제',1))}</div>`};
TG.Folders=({side})=>{const a=TG.A(),cur=TG.U.folder;if(!a.folders.length&&!side)return null;
 const items=[{id:'all',name:'전체'},...a.folders];
 const menu=(f,ev)=>f.id==='all'?TG.go('folders'):TG.menu(ev,[{ic:'pencil-simple',t:'폴더 편집',fn:()=>TG.go('folder',{id:f.id})},{ic:'checks',t:'모두 읽음',fn:()=>TG.up(()=>TG.chatList(f.id).forEach(c=>{c.unread=0;c.marked=0;c.mention=0}))},{ic:'trash',t:'폴더 삭제',danger:1,fn:()=>TG.confirm('"'+f.name+'" 폴더를 지울까요? 대화는 남아요.',()=>{TG.ui({folder:'all'});TG.up(a=>a.folders=a.folders.filter(x=>x.id!==f.id))},'삭제',1)}]);
 const FI={f_personal:'user',f_group:'users',f_channel:'megaphone',f_unread:'chat-circle-dots',f_work:'briefcase',all:'chats-circle'};
 return html`<nav class=${side?'fside':'ftabs'} aria-label='채팅 폴더'>${items.map(f=>{const n=TG.unreadIn(f.id);return html`<button key=${f.id} class=${cur===f.id?'on':''} ...${TG.press(ev=>menu(f,ev))} onClick=${()=>TG.ui({folder:f.id})}>${side?html`<${Ic} n=${FI[f.id]||'folder'} f s=${24}/>`:null}<span>${T(f.name)}</span>${n?html`<i class='cnt'>${n}</i>`:null}</button>`})}${side?html`<button onClick=${()=>TG.go('folders')}><${Ic} n='sliders-horizontal' s=${22}/><span>편집</span></button>`:null}</nav>`};
const step=d=>{const ids=['all',...TG.A().folders.map(f=>f.id)],i=ids.indexOf(TG.U.folder);TG.ui({folder:ids[(i+d+ids.length)%ids.length]})};
TG.ChatList=({arch,onOpen,active,compact,noFolders})=>{const list=TG.chatList(arch?'all':TG.U.folder,arch),all=arch?[]:TG.chatList('all',1),sel=TG.U.sel&&TG.U.sel.chats;const[x,setX]=useState(null);
 return html`<div class='chats' onTouchStart=${ev=>setX([ev.touches[0].clientX,ev.touches[0].clientY])} onTouchEnd=${ev=>{if(!x||arch||noFolders)return;const dx=ev.changedTouches[0].clientX-x[0],dy=ev.changedTouches[0].clientY-x[1];if(Math.abs(dx)>70&&Math.abs(dy)<40)step(dx<0?1:-1)}}>
  ${all.length&&TG.U.folder==='all'?html`<div class='ch arch' role='button' tabIndex='0' onClick=${()=>TG.go('archive')}><span class='cav'><span class='av' style=${{width:compact?46:60,height:compact?46:60}}><${Ic} n='tray' f s=${26}/></span></span><span class='cm'><span class='c1'><b>${T('보관된 채팅')}</b></span><span class='c2'><span class='pv'>${all.map(TG.title).join(', ')}</span>${all.some(c=>c.unread)?html`<i class='cnt mute'>${all.reduce((s,c)=>s+c.unread,0)}</i>`:null}</span></span></div>`:null}
  ${list.map(c=>html`<${TG.ChatRow} key=${c.id} c=${c} onOpen=${onOpen} active=${active===c.id} sel=${sel} compact=${compact}/>`)}
  ${!list.length?html`<${TG.Empty} e=${arch?'🗄':'📂'} t=${arch?'보관한 대화가 없어요':'이 폴더에는 대화가 없어요'}>${!arch&&TG.U.folder!=='all'?html`<${TG.Btn} kind='text' onClick=${()=>TG.go('folder',{id:TG.U.folder})}>폴더 편집<//>`:null}<//>`:null}</div>`};
TG.composeItems=()=>[{ic:'user-plus',t:T('새 메시지'),fn:()=>TG.go('newmsg')},{ic:'users',t:T('새 그룹'),fn:()=>TG.go('newgroup')},{ic:'lock',t:'새 비밀대화',fn:()=>TG.go('newmsg',{secret:1})},{ic:'megaphone',t:T('새 채널'),fn:()=>TG.go('newchannel')},{ic:'compass',t:'채널 탐색',fn:()=>TG.go('explore')}];
})();
