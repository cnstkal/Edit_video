/* 겹쳐 뜨는 것(창·메뉴·판·보기)과 화면 연결표 */
(function(){
const TG=window.TG,{html,Ic,Av,Img,T}=TG,{useState,useRef,useEffect,useLayoutEffect}=React;
const Dialog=({o,close})=>{const[v,setV]=useState(o.input),[ck,setCk]=useState(true);const ok=()=>{close();o.ok&&o.ok(o.input!=null?v:o.check?ck:undefined)};
 return html`<div class='dim center' onClick=${close}><div class='dlg' role='dialog' onClick=${ev=>ev.stopPropagation()}><p>${o.x}</p>${o.input!=null?html`<input class='fld' autoFocus type=${o.type||'text'} value=${v} onChange=${ev=>setV(ev.target.value)} onKeyDown=${ev=>ev.key==='Enter'&&!ev.nativeEvent.isComposing&&ok()}/>`:null}
  ${o.check?html`<label class='chk'><input type='checkbox' checked=${ck} onChange=${ev=>setCk(ev.target.checked)}/> ${o.check}</label>`:null}
  <footer>${o.ok?html`<button onClick=${close}>${T('취소')}</button>`:null}<button class=${o.danger?'red':''} autoFocus=${o.input==null} onClick=${ok}>${o.label||'확인'}</button></footer></div></div>`};
/* 메뉴: iOS 는 흐린 바탕 + 둥근 판, Android·PC 는 작은 팝업 */
const Menu=({o,close})=>{const ref=useRef();const[pos,setPos]=useState({left:-999,top:-999});
 useLayoutEffect(()=>{const el=ref.current,root=el.parentNode.getBoundingClientRect(),w=el.offsetWidth,h=el.offsetHeight;let x=o.x-root.left,y=o.y-root.top;x=Math.max(8,Math.min(x-(x>root.width/2?w-20:20),root.width-w-8));if(y+h>root.height-8)y=Math.max(8,root.height-h-8);setPos({left:x,top:y})},[]);
 const run=fn=>ev=>{close();fn(ev)};
 return html`<div class=${'dim menu'+(o.peek&&!window.PCW?' peek':'')} onPointerDown=${ev=>{if(ev.target===ev.currentTarget){ev.preventDefault();close()}}} onContextMenu=${ev=>{ev.preventDefault();close()}}><div class='mbox' ref=${ref} style=${pos}>
  ${o.react?html`<div class='rxbar'>${o.reacts.slice(0,TG.A().premium?12:8).map(e=>html`<button key=${e} onClick=${()=>{close();o.react(e)}}>${e}</button>`)}</div>`:null}
  ${o.items.length?html`<ul role='menu'>${o.items.map((i,k)=>html`<li key=${k}><button role='menuitem' class=${i.danger?'red':''} onClick=${run(i.fn)}><span>${i.t}</span><${Ic} n=${i.ic} s=${20}/></button></li>`)}</ul>`:null}</div></div>`};
const Sheet=({o,close})=>{const[y,setY]=useState(0);const st=useRef();
 return html`<div class=${'dim sheetw'+(o.small?' small':'')} onPointerDown=${ev=>{if(ev.target===ev.currentTarget)close()}}><div class=${'sheet'+(o.attach?' tall':'')} style=${y?{transform:'translateY('+y+'px)'}:null}>
  <header onPointerDown=${ev=>{if(ev.target.closest('button'))return;st.current=ev.clientY;ev.currentTarget.setPointerCapture(ev.pointerId)}} onPointerMove=${ev=>st.current!=null&&setY(Math.max(0,ev.clientY-st.current))} onPointerUp=${()=>{st.current=null;y>90?close():setY(0)}}><i/><button class='gb' aria-label='닫기' onClick=${close}><${Ic} n='x' s=${18}/></button><b>${o.title}</b></header>
  <div class='sbody'>${o.render(close)}</div></div></div>`};
/* 대화 고르기 (전달·공유·초대) */
const Chooser=({o,close})=>{const a=TG.A();const[q,setQ]=useState(''),[sel,setSel]=useState(o.init||[]);
 const L=o.users?a.users.filter(u=>u.contact&&TG.name(u.id).toLowerCase().includes(q.toLowerCase())).map(u=>({id:u.id,av:html`<${Av} id=${u.id} s=${44}/>`,t:TG.name(u.id),s:TG.seen(u)}))
  :a.chats.filter(c=>TG.visible(c)&&c.type!=='s'&&TG.canPost(c)&&!TG.blocked(c.peer)&&TG.title(c).toLowerCase().includes(q.toLowerCase())).sort((x,y)=>(y.type==='saved')-(x.type==='saved')).map(c=>({id:c.id,av:html`<${Av} c=${c} s=${44}/>`,t:TG.title(c),s:TG.sub2(c)}));
 const tap=id=>{if(o.one){close();return o.ok([id])}setSel(sel.includes(id)?sel.filter(x=>x!==id):[...sel,id])};
 return html`<div class='dim sheetw' onPointerDown=${ev=>ev.target===ev.currentTarget&&close()}><div class='sheet tall'><header><button class='gb' aria-label='닫기' onClick=${close}><${Ic} n='x' s=${18}/></button><b>${o.title}</b>${o.one?null:html`<button class='gb tx' disabled=${!sel.length&&!o.init} onClick=${()=>{close();o.ok(sel)}}>${T('완료')}</button>`}</header>
  <div class='sbody'><${TG.Search} v=${q} set=${setQ}/><${TG.Grp}>${L.map(x=>html`<${TG.Row} key=${x.id} av=${x.av} t=${x.t} s=${x.s} r=${o.one?null:html`<span class=${'ck'+(sel.includes(x.id)?' on':'')}><${Ic} n='check' s=${14}/></span>`} onClick=${()=>tap(x.id)}/>`)}<//></div></div></div>`};
/* 사진·동영상 크게 보기 */
const Viewer=({o,close})=>{const[i,setI]=useState(o.i||0),[z,setZ]=useState(1),[ui,setUi]=useState(true),[rot,setRot]=useState(0);const it=o.items[i];const st=useRef(),vr=useRef();
 const go=d=>{const n=i+d;if(n>=0&&n<o.items.length){setI(n);setZ(1);setRot(0)}};
 useEffect(()=>{const k=e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)});
 useEffect(()=>()=>{o.once&&o.once()},[]);
 return html`<div class='viewer' onPointerDown=${ev=>st.current=[ev.clientX,ev.clientY]} onPointerUp=${ev=>{if(!st.current)return;const dx=ev.clientX-st.current[0],dy=ev.clientY-st.current[1];if(Math.abs(dy)>110&&z===1)return close();if(Math.abs(dx)>60&&z===1)go(dx<0?1:-1);else if(Math.abs(dx)<6&&!ev.target.closest('button,video'))setUi(!ui)}}>
  <div class='vbody' ref=${vr} onDoubleClick=${()=>setZ(z===1?2.2:1)} onWheel=${ev=>setZ(Math.max(1,Math.min(4,z-ev.deltaY/400)))}>${it.video?html`<${TG.Vid} key=${it.src} src=${it.src} poster=${it.poster} controls autoPlay/>`:html`<${Img} key=${i} src=${it.src} style=${{transform:`scale(${z}) rotate(${rot}deg)`}}/>`}</div>
  ${ui?html`<header>${TG.H('x','닫기',close)}<b>${o.once?'한 번만 볼 수 있어요':o.items.length>1?(i+1)+' / '+o.items.length:''}</b>${o.once?html`<span/>`:TG.H('download-simple','저장',()=>TG.download(it.src))}</header>
  <footer>${it.cap?html`<p>${it.cap}</p>`:null}${o.once?null:html`<div>${TG.H('share-fat','전달',()=>TG.over('chooser',{title:'보낼 대화',ok:to=>to.forEach(t=>TG.send(t,it.video?{k:'video',src:it.src,poster:it.poster}:{k:'photo',src:it.src}))}))}${it.video?null:TG.H('arrow-clockwise','돌리기',()=>setRot(rot+90))}${it.video?null:TG.H('magnifying-glass','확대',()=>setZ(z===1?2.2:1))}${it.video?TG.H('corners-out','화면 속 화면',()=>{const v=vr.current.querySelector('video');v&&v.requestPictureInPicture&&v.requestPictureInPicture().catch(()=>{})}):null}${o.cid&&it.mid?TG.H('chat-circle','대화에서 보기',()=>{close();TG.U.jump={cid:o.cid,mid:it.mid};TG.go('chat',{id:o.cid,topic:(TG.msg(o.cid,it.mid)||{}).topic})}):null}</div>`}</footer>`:null}
  ${window.PCW&&i>0?html`<button class='varr l' aria-label='이전' onClick=${()=>go(-1)}><${Ic} n='caret-left' s=${30}/></button>`:null}${window.PCW&&i<o.items.length-1?html`<button class='varr r' aria-label='다음' onClick=${()=>go(1)}><${Ic} n='caret-right' s=${30}/></button>`:null}</div>`};
TG.openViewer=(c,m,src)=>{const L=TG.sharedMedia(c,'media').reverse().map(x=>({src:x.src,poster:x.poster,video:x.video,cap:x.m.x,mid:x.m.id}));let i=L.findIndex(x=>x.mid===m.id&&x.src===src);if(i<0)return TG.over('viewer',{items:[{src,poster:m.poster,video:m.k==='video'}]});TG.over('viewer',{items:L,i,cid:c.id})};
const simple=(title,body)=>({o,close})=>html`<${Sheet} o=${{title:typeof title==='function'?title(o):title,render:c=>body(o,c)}} close=${close}/>`;
const QR=simple('QR 코드',o=>html`<div class='qrbox'><${TG.Svg} h=${TG.qr(o.text)}/><b>${o.text}</b><small>모양만 낸 연습용 코드</small><${TG.Btn} onClick=${()=>TG.copy(o.text)}>링크 복사<//></div>`);
const Key=simple('암호화 키',o=>{const c=TG.chat(o.cid);let h=TG.hue(c.id)+11;const cells=Array.from({length:144},()=>(h=(h*31+17)%1009)%4);const col=['#d5e6f3','#2d5775','#2f99c9','#89c7e6'];return html`<div class='keyv'><div class='keyg'>${cells.map((v,i)=>html`<i key=${i} style=${{background:col[v]}}/>`)}</div><p>${TG.title(c)} 님 기기의 그림과 같으면 종단간 암호화가 확실해요. (모양만 낸 연습용)</p></div>`});
const MapV=simple('위치',o=>html`<div><${TG.Svg} class='bigmap tall' h=${TG.mapArt()}/><${TG.Grp} f='지도는 그림이에요. 실제 위치가 아니에요.'><${TG.Row} ic='map-pin' col='#ff3b30' t=${o.m.place} s=${o.m.addr||'샘플 위치'}/><${TG.Row} ic='copy' blue t='주소 복사' onClick=${()=>TG.copy(o.m.place+' '+(o.m.addr||''))}/><//></div>`);
const FileV=simple(o=>o.m.name,o=>html`<div class='filev'><div class='doc'><b>${o.m.name}</b><small>${o.m.size}</small>${o.m.src&&/\.(png|jpe?g|gif|webp)$/i.test(o.m.name)?html`<${Img} src=${o.m.src}/>`:html`<div class='lines'>${[96,88,92,60,94,82,90,45].map((w,i)=>html`<i key=${i} style=${{width:w+'%'}}/>`)}</div><p>${o.m.src?'내가 올린 파일이에요.':'샘플 파일이라 내용은 없어요.'}</p>`}</div>${o.m.src?html`<${TG.Btn} onClick=${()=>TG.download(o.m.src)}>내려받기<//>`:null}<${TG.Btn} kind='ghost' onClick=${()=>TG.send('saved',{k:'file',name:o.m.name,size:o.m.size,src:o.m.src})}>저장한 메시지에 담기<//></div>`);
const Web=simple(o=>o.url.replace(/^https?:\/\//,'').split('/')[0],o=>html`<div class='webv'><p><b>${o.url}</b></p><p>연습용 화면이라 실제 웹페이지를 열지 않아요.</p><${TG.Btn} onClick=${()=>window.open(o.url,'_blank','noopener')}>새 탭에서 열기<//><${TG.Btn} kind='ghost' onClick=${()=>TG.copy(o.url)}>주소 복사<//></div>`);
/* 게임 봇 미니 앱: 눈송이 잡기 */
const Mini=({o,close})=>{const[n,setN]=useState(0),[t,setT]=useState(15),[p,setP]=useState([50,50]);useEffect(()=>{if(t<=0)return;const i=setTimeout(()=>setT(t-1),1000);return()=>clearTimeout(i)},[t]);useEffect(()=>{if(t<=0)return;const i=setInterval(()=>setP([10+Math.random()*80,10+Math.random()*80]),800);return()=>clearInterval(i)},[t<=0]);
 return html`<${Sheet} close=${close} o=${{title:'눈송이 잡기 · 미니 앱',render:()=>html`<div class='mini'><div class='mhead'><span>점수 ${n}</span><span>${t}초</span></div><div class='field'>${t>0?html`<button style=${{left:p[0]+'%',top:p[1]+'%'}} onPointerDown=${()=>{setN(n+1);setP([10+Math.random()*80,10+Math.random()*80])}}>❄️</button>`:html`<div><b>${n}점!</b><${TG.Btn} onClick=${()=>{setN(0);setT(15)}}>다시<//><${TG.Btn} kind='ghost' onClick=${()=>{close();TG.send(o.cid,{x:'눈송이 잡기 '+n+'점!'},{noReply:1})}}>점수 보내기<//></div>`}</div></div>`}}/>`};
const MAP={dialog:Dialog,menu:Menu,sheet:Sheet,chooser:Chooser,viewer:Viewer,qr:QR,key:Key,mapv:MapV,filev:FileV,web:Web,miniapp:Mini};
TG.Overlays=()=>html`<div class='overs'>${TG.U.over.map(o=>{const C=MAP[o.n]||{call:TG.CallView,gcall:TG.GroupCall,story:TG.StoryView,camera:TG.Camera}[o.n];return C?html`<${C} key=${o.k} o=${o} close=${()=>TG.close(o.k)}/>`:null})}</div>`;

/* 화면 연결 */
TG.screen=(s,pane)=>{const k=s.k;switch(s.n){
 case 'chat':return html`<${TG.ChatView} key=${s.id+(s.topic||'')+(s.page||'')} id=${s.id} topic=${s.topic} sched=${s.page==='sched'} pane=${pane}/>`;
 case 'comments':return html`<${TG.ChatView} key=${k} id=${s.id} post=${s.post} pane=${pane}/>`;
 case 'archive':return html`<${TG.Page} key=${k} title=${TG.T('보관된 채팅')}><${TG.ChatList} arch onOpen=${c=>TG.go('chat',{id:c.id})}/><//>`;
 case 'saved':return html`<${TG.ChatView} key='saved' id='saved' pane=${pane}/>`;
 case 'mypro':return html`<${TG.Profile} key=${k} id='me'/>`;
 case 'profile':return html`<${TG.Profile} key=${k} id=${s.id} tab=${s.tab}/>`;
 case 'info':return html`<${TG.Info} key=${k} id=${s.id} tab=${s.tab}/>`;
 case 'media':return html`<${TG.MediaPage} key=${k} id=${s.id} tab=${s.tab}/>`;
 case 'priv':return html`<${TG.Priv} key=${s.key} pkey=${s.key}/>`;
 case 'search':return html`<div key=${k} class='pg'><${TG.SearchView} q=${s.q} tab=${s.tab}/></div>`;
 case 'calls':return html`<${TG.Calls} key=${k}/>`;case 'contacts':return html`<${TG.Contacts} key=${k}/>`;case 'settings':return html`<${TG.Settings} key=${k}/>`;
 default:{const M={newgroup:TG.NewGroup,newchannel:TG.NewChannel,newmsg:TG.NewMsg,invite:TG.Invite,rights:TG.Rights,admins:TG.Admins,perms:TG.Perms,manage:TG.Manage,subs:TG.Subs,cmtadmin:TG.CmtAdmin,stats:TG.Stats,explore:TG.Explore,contact:TG.ContactEdit,folders:TG.FoldersPage,folder:TG.FolderEdit,editprofile:TG.EditProfile,privacy:TG.Privacy,blocked:TG.BlockedPage,passkeys:TG.Passkeys,devices:TG.Devices,snotif:TG.SNotif,sdata:TG.SData,schat:TG.SChat,stheme:TG.STheme,sstk:TG.SStk,spower:TG.SPower,slang:TG.SLang,help:TG.Help,wall:TG.Wall,premium:TG.Premium,stars:TG.Stars,giftshop:TG.GiftShop,gifts:TG.Gifts,craft:TG.Craft,storyedit:TG.StoryEdit,storyarch:TG.StoryArchive};
  const C=M[s.n];const{n,k:_,...p}=s;return C?html`<${C} key=${k} ...${p}/>`:null}}};
/* 알림 배너와 소리 */
TG.notify=(c,m)=>{const s=TG.A().set,t=c.type==='g'?'g':c.type==='c'?'c':'u';if(!s.notif[t])return;if(s.sound&&!m.silent)TG.tone();if(!s.inapp)return;const k=TG.uid('n');TG.ui({banner:{k,cid:c.id,t:TG.title(c),x:s.preview&&c.type!=='s'?TG.preview(m):'새 메시지'}});setTimeout(()=>{if(TG.U.banner&&TG.U.banner.k===k)TG.ui({banner:null})},3500)};
TG.Banner=()=>{const b=TG.U.banner;if(!b)return null;const c=TG.chat(b.cid);return c?html`<button class='banner' onClick=${()=>{TG.U.banner=null;TG.go('chat',{id:b.cid})}}><${Av} c=${c} s=${38}/><span><b>${b.t}</b><small>${b.x}</small></span></button>`:null};
/* 테마와 설정을 뿌리에 */
TG.rootProps=extra=>{const S=TG.S,a=TG.A(),s=a?a.set:{};const dark=S.theme==='dark'||(S.theme==='auto'&&matchMedia('(prefers-color-scheme:dark)').matches);
 return{class:'tg '+extra+(dark?' dark':'')+(s.power?' power':'')+(s.loop===0?' noloop':''),style:{'--ac':(TG.ACC||[])[s.accent||0]||'#2aabee','--fs':(s.size||16)+'px','--br':(s.radius!=null?s.radius:16)+'px'}}};
})();
