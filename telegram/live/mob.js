/* 모바일 배치: iOS(떠 있는 유리 탭 + 검색 동그라미, 위 편집·작성)와 Android(2026년 아래 탭 4개, 둥근 작성 단추) */
(function(){
const TG=window.TG,{html,Ic,Av,T}=TG,{useState,useEffect,useRef}=React;
const open=c=>TG.go('chat',{id:c.id});
const storyIds=()=>TG.A().stories.some(s=>Date.now()-s.t<864e5);
const ChatsTab=()=>{const U=TG.U,ios=TG.S.os==='ios',sel=U.sel&&U.sel.chats;const edit=()=>TG.ui({sel:{chats:[]}});
 if(U.searching)return html`<div class='pg tabpg'><${TG.SearchView} onClose=${()=>TG.ui({searching:0})}/></div>`;
 return html`<div class='pg tabpg home'>
  ${sel?html`<${TG.SelBar}/>`:ios?html`<header class='hd big'><div class='hl'>${TG.HT(T('편집'),edit)}</div><div class='ht'><b>${T('채팅')}</b></div><div class='hr'>${TG.H('plus-circle','스토리 올리기',()=>TG.go('storyedit'))}${TG.H('note-pencil','새 메시지',()=>TG.go('newmsg'))}</div></header>`
  :html`<header class='hd ahd'><div class='ht'><b>Telegram${TG.A().premium?' ★':''}</b></div><div class='hr'>${TG.A().set.passcode?TG.H('lock-open','잠그기',()=>TG.ui({locked:1})):null}${TG.H('magnifying-glass','검색',()=>TG.ui({searching:1}))}${TG.H('dots-three-vertical','더보기',ev=>TG.menu(ev,[...TG.composeItems(),{ic:'bookmark-simple',t:T('저장한 메시지'),fn:()=>TG.go('saved')},{ic:'phone',t:T('통화'),fn:()=>TG.go('calls')},{ic:'folder',t:T('채팅 폴더'),fn:()=>TG.go('folders')},{ic:'check-circle',t:'여러 개 선택',fn:edit}]))}</div></header>`}
  <div class='bd'><${TG.StoryBar}/>${ios?html`<button class='srch fake' onClick=${()=>TG.ui({searching:1})}><${Ic} n='magnifying-glass' s=${17}/>${T('검색')}</button>`:null}<${TG.Folders}/><${TG.ChatList} onOpen=${open}/></div>
  ${!ios&&!sel?html`<div class='fabs'><button class='fab small' aria-label='스토리' onClick=${()=>TG.go('storyedit')}><${Ic} n='camera' f s=${20}/></button><button class='fab' aria-label='새 메시지' onClick=${()=>TG.go('newmsg')}><${Ic} n='pencil-simple' f s=${24}/></button></div>`:null}
 </div>`};
const TabBar=()=>{const U=TG.U,ios=TG.S.os==='ios';const a=TG.A();const n=a.chats.reduce((s,c)=>s+(!c.mute&&!c.arch&&TG.visible(c)&&(c.type!=='c'||c.joined)?c.unread:0),0),miss=a.calls.filter(k=>k.miss&&!k.seen).length;
 const tabs=ios?[['contacts','user-circle','연락처'],['calls','phone','통화',miss],['chats','chats-circle','채팅',n],['settings','gear','설정']]:[['chats','chat-circle','채팅',n],['contacts','user','연락처'],['settings','gear','설정'],['profile','user-circle','프로필']];
 const go=k=>{if(k==='calls')a.calls.forEach(c=>c.seen=1);TG.ui({tab:k,searching:0,sel:null});TG.save()};
 return html`<nav class='tabbar'><div>${tabs.map(([k,ic,l,b])=>html`<button key=${k} class=${U.tab===k&&!U.searching?'on':''} onClick=${()=>go(k)} ...${k==='settings'||k==='profile'?TG.press(ev=>TG.menu(ev,[...TG.S.acc.map((x,i)=>({ic:i===TG.S.cur?'check':'user',t:x.me.first+' '+x.me.last,fn:()=>TG.switchAcc(i)})),{ic:'plus',t:T('계정 추가'),fn:()=>TG.ui({auth:{step:'phone',add:1}})}])):{}}><span class='ti'>${k==='profile'||(ios&&k==='settings')?html`<${Av} id='me' s=${26}/>`:html`<${Ic} n=${ic} f=${U.tab===k} s=${25}/>`}${b?html`<i class='cnt'>${b}</i>`:null}</span><span>${T(l)}</span></button>`)}</div>${ios?html`<button class=${'fsearch'+(U.searching?' on':'')} aria-label='검색' onClick=${()=>TG.ui({tab:'chats',searching:1})}><${Ic} n='magnifying-glass' s=${25}/></button>`:null}</nav>`};
const Phone=()=>{TG.useStore();const U=TG.U;
 useEffect(()=>{const k=e=>{if(e.key==='Escape'){if(U.over.length)TG.close();else if(U.stack.length)TG.back()}};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[]);
 const root=TG.rootProps(TG.S.os==='ios'?'ios':'and');
 let body;
 if(!TG.A()||U.auth)body=html`<${TG.Auth}/>`;
 else if(U.locked&&TG.A().set.passcode)body=html`<${TG.Lock}/>`;
 else{const tab=U.tab==='contacts'?html`<${TG.Contacts} embed/>`:U.tab==='calls'?html`<${TG.Calls} embed/>`:U.tab==='settings'?html`<${TG.Settings} embed/>`:U.tab==='profile'?html`<${TG.Profile} id='me'/>`:html`<${ChatsTab}/>`;
  const top=U.stack.length-1;
  body=html`<div class='stackw' key=${TG.A().id}><div class=${'layer root'+(top>=0?' under':'')+(U.tab==='profile'?' noback':'')}>${tab}${U.sel&&U.sel.chats?null:html`<${TabBar}/>`}</div>
   ${U.stack.map((s,i)=>html`<div key=${s.k} class=${'layer push'+(i<top?' under':'')} onTouchStart=${ev=>{const t=ev.touches[0];ev.currentTarget._x=t.clientX-ev.currentTarget.getBoundingClientRect().left<26?t.clientX:null}} onTouchEnd=${ev=>{const x=ev.currentTarget._x;if(x!=null&&ev.changedTouches[0].clientX-x>80)TG.back()}}>${TG.screen(s)}</div>`)}</div>`}
 return html`<div ...${{className:root.class,style:root.style}}>${body}<${TG.Banner}/><${TG.Overlays}/></div>`};
const Outer=()=>{TG.useStore();const set=(k,v)=>{TG.up((a,S)=>S[k]=v);TG.U.stack=[];TG.U.searching=0;TG.U.tab='chats'};
 return html`<div class='outer'><aside class='tool' id='tool'><a href='index.html'>‹ 모션</a><${TG.Seg} v=${TG.S.os} set=${v=>set('os',v)} items=${[['ios','iOS'],['android','Android']]}/><${TG.Seg} v=${TG.S.theme==='dark'?'dark':'light'} set=${v=>TG.up((a,S)=>S.theme=v)} items=${[['light','밝게'],['dark','어둡게']]}/><a href='pc.html'>PC 버전 ›</a></aside>
  <div class=${'device '+(TG.S.os==='ios'?'ios':'and')}><div class='sbar'/><div class='screen'><${Phone}/></div></div></div>`};
ReactDOM.createRoot(document.getElementById('root')).render(html`<${Outer}/>`);
})();
