/* PC 배치 (Telegram Desktop): 창 틀, 폴더 사이드바, 채팅 목록, 대화, 정보 칸, 새 창(떠 있는 창), 단축키 */
(function(){
const TG=window.TG,{html,Ic,Av,T}=TG,{useState,useEffect,useRef}=React;
/* 화면 이동: 대화는 가운데 칸, 나머지는 창으로 */
TG.nav=s=>{const U=TG.U;U.menuOpen=0;if(['chat','comments','saved'].includes(s.n)){U.main=[s.n==='comments'?(U.main||[])[0]:null,s].filter(Boolean);U.stack=s.n==='chat'?[s]:[{n:'chat',id:s.id||s.n}];U.modal=[];U.searching=0}
 else U.modal=[...(U.modal||[]),s]};
TG.back=()=>{const U=TG.U;if(U.modal&&U.modal.length)U.modal=U.modal.slice(0,-1);else if(U.main&&U.main.length>1)U.main=U.main.slice(0,-1);else{U.main=[];U.stack=[]}TG.emit()};
const openChat=c=>TG.go('chat',{id:c.id});
TG.popChat=id=>{const w=TG.U.wins||[];if(!w.some(x=>x.id===id))TG.ui({wins:[...w,{id,x:120+w.length*40,y:70+w.length*34}].slice(-3)})};
const Win=({w})=>{const[p,setP]=useState([w.x,w.y]);const drag=ev=>{if(ev.target.closest('button'))return;const s=[ev.clientX-p[0],ev.clientY-p[1]];const mv=e=>setP([Math.max(-200,e.clientX-s[0]),Math.max(0,e.clientY-s[1])]);const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};addEventListener('pointermove',mv);addEventListener('pointerup',up)};
 const c=TG.chat(w.id);if(!c)return null;
 return html`<div class='pwin' style=${{left:p[0],top:p[1]}}><div class='ptitle' onPointerDown=${drag}><b>${TG.title(c)}</b><button aria-label='창 닫기' onClick=${()=>TG.ui({wins:TG.U.wins.filter(x=>x.id!==w.id)})}>✕</button></div><${TG.ChatView} id=${w.id} back=${null} pane=${1}/></div>`};
const mainMenu=close=>{const a=TG.A();const item=(ic,l,fn,col)=>html`<button key=${l} onClick=${()=>{close();fn()}}><${Ic} n=${ic} s=${22}/><span>${l}</span></button>`;
 return html`<div class='dim drawer' onPointerDown=${ev=>ev.target===ev.currentTarget&&close()}><div class='dw'>
  <div class='dwh'><${Av} id='me' s=${54}/><b>${TG.name('me')}</b><small>${a.phone}</small></div>
  <div class='dwacc'>${TG.S.acc.map((x,i)=>i===TG.S.cur?null:item('user-switch',x.me.first+' '+x.me.last,()=>TG.switchAcc(i)))}${item('plus',T('계정 추가'),()=>TG.ui({auth:{step:'qr',add:1}}))}</div>
  ${item('user-circle','내 프로필',()=>TG.go('mypro'))}${item('gift','선물 보내기',()=>TG.go('giftshop',{}))}${item('wallet','내 Stars · ⭐'+a.stars,()=>TG.go('stars'))}${item('users','새 그룹',()=>TG.go('newgroup'))}${item('megaphone','새 채널',()=>TG.go('newchannel'))}${item('user','연락처',()=>TG.go('contacts'))}${item('phone','통화',()=>TG.go('calls'))}${item('compass','채널 탐색',()=>TG.go('explore'))}${item('bookmark-simple','저장한 메시지',()=>TG.go('saved'))}${item('plus-circle','내 스토리 올리기',()=>TG.go('storyedit'))}${item('gear','설정',()=>TG.go('settings'))}
  <button onClick=${()=>TG.up((a,S)=>S.theme=S.theme==='dark'?'light':'dark')}><${Ic} n='moon' s=${22}/><span>야간 모드</span><${TG.Sw} on=${TG.S.theme==='dark'}/></button>
  <small class='ver'>Telegram Desktop 시뮬레이터</small></div></div>`};
const Info=({s})=>{const c=TG.chat(s.id);if(!c||c.type==='saved')return null;return html`<aside class='rinfo'><button class='gb close' aria-label='정보 닫기' onClick=${()=>TG.ui({info:0})}><${Ic} n='x' s=${18}/></button>${c.peer?html`<${TG.Profile} key=${c.peer} id=${c.peer}/>`:html`<${TG.Info} key=${c.id} id=${c.id}/>`}</aside>`};
const Desktop=()=>{TG.useStore();const U=TG.U;const[menu,setMenu]=useState(false),[w,setW]=useState(380),[q,setQ]=useState(null);const frame=useRef();const[width,setWidth]=useState(innerWidth);
 useEffect(()=>{const r=()=>setWidth(frame.current?frame.current.clientWidth:innerWidth);const ro=new ResizeObserver(r);frame.current&&ro.observe(frame.current);r();return()=>ro.disconnect()},[]);
 const cur=(U.main||[])[U.main?U.main.length-1:0];
 useEffect(()=>{const k=e=>{const U=TG.U,m=e.ctrlKey||e.metaKey,cur=(U.main||[])[U.main?U.main.length-1:0];if(!TG.A()||U.auth)return;
   if(e.key==='Escape'){if(U.over.length)TG.close();else if(U.modal&&U.modal.length)TG.back();else if(U.sel)TG.ui({sel:null});else if(U.searching)TG.ui({searching:0});else if(U.info)TG.ui({info:0});else if(cur)TG.back();return}
   if(m&&e.key.toLowerCase()==='k'){e.preventDefault();TG.ui({searching:1})}
   else if(m&&e.key.toLowerCase()==='f'&&cur){e.preventDefault();TG.U.find=cur.id||cur.n;TG.emit()}
   else if(e.altKey&&e.key.toLowerCase()==='n'){e.preventDefault();TG.go('newmsg')}
   else if(m&&e.key===','){e.preventDefault();TG.go('settings')}
   else if(m&&e.key==='0'){e.preventDefault();TG.go('saved')}
   else if(m&&/^[1-9]$/.test(e.key)){e.preventDefault();const ids=['all',...TG.A().folders.map(f=>f.id)];if(ids[e.key-1])TG.ui({folder:ids[e.key-1]})}
   else if(m&&e.key.toLowerCase()==='l'&&TG.A().set.passcode){e.preventDefault();TG.ui({locked:1})}
   else if((e.altKey||m)&&(e.key==='ArrowDown'||e.key==='ArrowUp')){e.preventDefault();const L=TG.chatList(U.folder);if(!L.length)return;let i=L.findIndex(c=>cur&&c.id===cur.id);i=(i+(e.key==='ArrowDown'?1:-1)+L.length)%L.length;openChat(L[i])}};
  addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[]);
 const root=TG.rootProps('pc '+TG.S.pcos);
 if(!TG.A()||U.auth)return html`<div ref=${frame} ...${{className:root.class,style:root.style}}><${TG.Auth}/><${TG.Overlays}/></div>`;
 if(U.locked&&TG.A().set.passcode)return html`<div ref=${frame} ...${{className:root.class,style:root.style}}><${TG.Lock}/></div>`;
 const narrow=width<640,compact=!narrow&&width<900,info=U.info&&cur&&cur.n==='chat'&&width>=1000,overlayInfo=U.info&&cur&&width<1000;
 const listW=narrow?'100%':compact?76:w;
 const drag=ev=>{const s=ev.clientX-w;const mv=e=>setW(Math.max(260,Math.min(520,e.clientX-s)));const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};addEventListener('pointermove',mv);addEventListener('pointerup',up)};
 const modal=(U.modal||[])[(U.modal||[]).length-1];
 return html`<div ref=${frame} ...${{className:root.class+(narrow?' narrow':'')+(compact?' compact':''),style:root.style}} key=${TG.A().id} onContextMenu=${ev=>{if(!ev.target.closest('input,textarea'))ev.preventDefault()}} onDragOver=${ev=>ev.preventDefault()} onDrop=${ev=>ev.preventDefault()}>
  ${narrow?null:html`<aside class='rail'><button class='burger' aria-label='메뉴' onClick=${()=>setMenu(true)}><${Ic} n='list' s=${24}/></button><${TG.Folders} side/></aside>`}
  ${narrow&&cur?null:html`<section class='list' style=${{width:listW}}>
   ${U.sel&&U.sel.chats?html`<${TG.SelBar}/>`:html`<div class='lhead'>${narrow||compact?html`<button class='gb' aria-label='메뉴' onClick=${()=>setMenu(true)}><${Ic} n='list'/></button>`:null}${compact?null:html`<label class='srch' onClick=${()=>TG.ui({searching:1})}><${Ic} n='magnifying-glass' s=${17}/><input readOnly value='' placeholder=${T('검색')+' (Ctrl+K)'} onFocus=${()=>TG.ui({searching:1})}/></label><button class='gb' aria-label='새 메시지' onClick=${ev=>TG.menu(ev,TG.composeItems())}><${Ic} n='pencil-simple' s=${20}/></button>`}${TG.A().set.passcode&&!compact?TG.H('lock-open','잠그기 (Ctrl+L)',()=>TG.ui({locked:1})):null}</div>`}
   ${U.searching&&!compact?html`<${TG.SearchView} pane=${1} onClose=${()=>TG.ui({searching:0})}/>`:html`<div class='lbody'>${compact?null:html`<${TG.StoryBar}/>`}${narrow?html`<${TG.Folders}/>`:null}<${TG.ChatList} onOpen=${openChat} active=${cur&&cur.id} compact=${compact}/></div>`}
  </section>`}
  ${!narrow&&!compact?html`<div class='split' onPointerDown=${drag}/>`:null}
  ${narrow&&!cur?null:html`<main class='main'>${cur?html`<div class='mpane' key=${(cur.id||cur.n)+(cur.topic||'')+(cur.post||'')+(cur.page||'')}>${TG.screen(cur,1)}</div>`:html`<div class='wall w'><span/></div><div class='pick'>대화를 골라 메시지를 시작하세요</div>`}</main>`}
  ${info||overlayInfo?html`<${Info} s=${cur}/>`:null}
  ${(U.wins||[]).map(x=>html`<${Win} key=${x.id} w=${x}/>`)}
  ${modal?html`<div class='dim center mdl' onPointerDown=${ev=>{if(ev.target===ev.currentTarget){U.modal=[];TG.emit()}}}><div class='pmodal' key=${modal.k}>${U.modal.length===1?html`<button class='mclose gb' aria-label='창 닫기' onClick=${()=>{U.modal=[];TG.emit()}}><${Ic} n='x' s=${18}/></button>`:null}<div class=${'mcontent'+(U.modal.length===1?' first':'')}>${TG.screen(modal,1)}</div></div></div>`:null}
  ${menu?mainMenu(()=>setMenu(false)):null}<${TG.Banner}/><${TG.Overlays}/></div>`};
const Outer=()=>{TG.useStore();const mac=TG.S.pcos==='mac';
 return html`<div class=${'desk '+TG.S.pcos+(TG.U.max?' max':'')}><aside class='tool' id='tool'><a href='index.html'>‹ 모션</a><${TG.Seg} v=${TG.S.pcos} set=${v=>TG.up((a,S)=>S.pcos=v)} items=${[['win','Windows'],['mac','macOS']]}/><a href='live.html'>모바일 버전 ›</a><button onClick=${()=>TG.alert('단축키\n\nCtrl+K 검색 · Ctrl+F 대화 안 검색\nCtrl(Alt)+↑↓ 대화 이동 · Ctrl+1~9 폴더\nAlt+N 새 메시지 · Ctrl+0 저장한 메시지\nCtrl+, 설정 · Ctrl+L 잠금 · Esc 닫기\n↑ 마지막 메시지 수정 · Enter 보내기 · Shift+Enter 줄 바꿈')}>단축키</button></aside>
  <div class='window'><div class='titlebar'>${mac?html`<span class='lights'><button aria-label='닫기' onClick=${()=>{TG.U.main=[];TG.U.stack=[];TG.U.wins=[];TG.emit()}}/><button aria-label='최소화' onClick=${()=>TG.ui({mini:1})}/><button aria-label='확대' onClick=${()=>TG.ui({max:!TG.U.max})}/></span>`:null}<b>Telegram${TG.S.offline?' · 연결 중…':''}</b>${mac?null:html`<span class='wbtn'><button aria-label='최소화' onClick=${()=>TG.ui({mini:1})}>—</button><button aria-label='최대화' onClick=${()=>TG.ui({max:!TG.U.max})}>▢</button><button aria-label='닫기' onClick=${()=>TG.ui({mini:1})}>✕</button></span>`}</div>
   <div class='wbody' style=${{display:TG.U.mini?'none':''}}><${Desktop}/></div></div>
  ${TG.U.mini?html`<button class='taskicon' onClick=${()=>TG.ui({mini:0})}>${TG.PLANE}<span>Telegram 다시 열기</span></button>`:null}</div>`};
ReactDOM.createRoot(document.getElementById('root')).render(html`<${Outer}/>`);
})();
