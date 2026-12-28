/* 연락처, 새 메시지, 통화 기록, 통합 검색, 채팅 폴더 */
(function(){
const TG=window.TG,{html,Ic,Av,Img,T,Badge}=TG,{useState}=React;
const contacts=(q,sort)=>TG.A().users.filter(u=>u.contact&&(TG.name(u.id)+' '+u.user+' '+u.phone.replace(/\D/g,'')+u.phone).toLowerCase().includes(q.toLowerCase())).sort((a,b)=>sort==='name'?TG.name(a.id).localeCompare(TG.name(b.id),'ko'):(a.seen||0)-(b.seen||0));
TG.Contacts=({embed})=>{const[q,setQ]=useState(''),[sort,setSort]=useState('seen');const L=contacts(q,sort);
 const found=q.length>2?TG.A().users.filter(u=>!u.contact&&u.user&&(u.user.toLowerCase().includes(q.replace('@','').toLowerCase())||u.phone.replace(/\D/g,'').includes(q.replace(/\D/g,'')||'x'))):[];
 const row=u=>html`<${TG.Row} key=${u.id} av=${html`<${Av} id=${u.id} s=${46} ring=${TG.storyState(u.id)} onClick=${TG.storyState(u.id)?ev=>{ev.stopPropagation();TG.openStories(u.id)}:undefined}/>`} t=${html`${TG.name(u.id)}<${Badge} id=${u.id}/>`} s=${u.contact?TG.seen(u):'@'+u.user} onClick=${()=>TG.go('chat',{id:TG.openUser(u.id)})} onMenu=${ev=>TG.menu(ev,[{ic:'user',t:'프로필',fn:()=>TG.go('profile',{id:u.id})},{ic:'phone',t:'음성통화',fn:()=>TG.startCall(u.id,0)},{ic:'pencil-simple',t:u.contact?'연락처 수정':'연락처에 추가',fn:()=>TG.go('contact',{id:u.id})},u.contact&&{ic:'trash',t:'연락처 삭제',danger:1,fn:()=>TG.confirm(TG.name(u.id)+' 님을 연락처에서 지울까요?',()=>TG.up(()=>u.contact=0),'삭제',1)}])}/>`;
 return html`<${TG.Page} title=${T('연락처')} noback=${embed} cls=${embed?'tabpg':''} left=${embed?TG.HT(sort==='name'?'최근순':'이름순',()=>setSort(sort==='name'?'seen':'name')):null} right=${TG.H('plus','새 연락처',()=>TG.go('contact',{}))}>
  <${TG.Search} v=${q} set=${setQ} ph='이름·사용자명·전화번호'/>
  <${TG.Grp}><${TG.Row} ic='user-plus' blue t='새 연락처' onClick=${()=>TG.go('contact',{})}/><${TG.Row} ic='phone' blue t='최근 통화' onClick=${()=>TG.go('calls')}/><${TG.Row} ic='paper-plane-tilt' blue t='친구 초대' onClick=${()=>TG.over('chooser',{title:'초대 링크 보낼 대화',ok:to=>to.forEach(t=>TG.send(t,{x:'텔레그램에서 이야기해요! https://t.me/'+(TG.A().me.user||'telegram')}))})}/><//>
  <${TG.Grp} h=${sort==='name'?'이름순':'마지막 접속순'}>${L.map(row)}<//>
  ${found.length?html`<${TG.Grp} h='전체 검색 결과'>${found.map(row)}<//>`:null}
  ${q&&!L.length&&!found.length?html`<${TG.Empty} t='검색 결과가 없어요'/>`:null}<//>`};
TG.ContactEdit=({id})=>{const u=id?TG.user(id):{};const[first,setF]=useState(u.first||''),[last,setL]=useState(u.last||''),[phone,setP]=useState(u.phone||'+82 '),[note,setN]=useState(u.note||'');
 const save=()=>{if(!first.trim())return TG.alert('이름을 적어 주세요.');const d=phone.replace(/\D/g,'');if(!id&&d.length<8)return TG.alert('전화번호를 확인해 주세요.');
  TG.up(a=>{let x=id?a.users.find(u=>u.id===id):a.users.find(u=>u.phone.replace(/\D/g,'')===d);if(!x){x={id:TG.uid('u'),user:'',bio:'',photo:null,seen:null};a.users.push(x)}Object.assign(x,{first:first.trim(),last:last.trim(),phone,note,contact:1})});TG.back()};
 return html`<${TG.Page} title=${id&&u.contact?'연락처 수정':'새 연락처'} right=${TG.HT(T('완료'),save,!first.trim())}>
  <${TG.Grp}><input class='fld' autoFocus value=${first} placeholder='이름' onChange=${ev=>setF(ev.target.value)}/><input class='fld' value=${last} placeholder='성 (선택)' onChange=${ev=>setL(ev.target.value)}/><//>
  <${TG.Grp}><input class='fld' type='tel' value=${phone} disabled=${!!id&&!!u.phone} onChange=${ev=>setP(ev.target.value)}/><//><${TG.Grp} h='메모' f='메모는 나만 볼 수 있어요.'><input class='fld' value=${note} placeholder='예: 동아리에서 만남' onChange=${ev=>setN(ev.target.value)}/><//>
  ${id&&u.contact?html`<${TG.Grp}><${TG.Row} danger t='연락처 삭제' onClick=${()=>TG.confirm('연락처에서 지울까요?',()=>{TG.up(a=>a.users.find(x=>x.id===id).contact=0);TG.back()},'삭제',1)}/><//>`:null}<//>`};
TG.NewMsg=({secret})=>{const[q,setQ]=useState('');const L=contacts(q,'name');
 return html`<${TG.Page} title=${secret?'새 비밀대화':T('새 메시지')}><${TG.Search} v=${q} set=${setQ} auto=${window.PCW} ph='이름 검색'/>
  ${secret?null:html`<${TG.Grp}>${TG.composeItems().slice(1).map(i=>html`<${TG.Row} key=${i.t} ic=${i.ic} blue t=${i.t} onClick=${()=>{TG.back();i.fn()}}/>`)}<//>`}
  <${TG.Grp} h=${T('연락처')}>${L.map(u=>html`<${TG.Row} key=${u.id} av=${html`<${Av} id=${u.id} s=${44}/>`} t=${TG.name(u.id)} s=${TG.seen(u)} onClick=${()=>{TG.back();secret?TG.trySecret(u.id):TG.go('chat',{id:TG.openUser(u.id)})}}/>`)}<//><//>`};

TG.Calls=({embed})=>{const a=TG.A();const[tab,setTab]=useState('all'),[edit,setEdit]=useState(0);const L=a.calls.filter(k=>tab==='all'||k.miss);
 return html`<${TG.Page} title=${T('통화')} noback=${embed} cls=${embed?'tabpg':''} left=${embed?TG.HT(edit?T('완료'):T('편집'),()=>setEdit(!edit)):null} right=${TG.H('phone','새 통화',()=>TG.sheet('누구에게 걸까요?',close=>html`<${TG.Grp}>${contacts('','seen').map(u=>html`<${TG.Row} key=${u.id} av=${html`<${Av} id=${u.id} s=${40}/>`} t=${TG.name(u.id)} r=${html`<span class='cbtns'>${TG.H('phone','음성',ev=>{ev.stopPropagation();close();TG.startCall(u.id,0)})}${TG.H('video-camera','영상',ev=>{ev.stopPropagation();close();TG.startCall(u.id,1)})}</span>`}/>`)}<//>`))}>
  <${TG.Seg} cls='pad' v=${tab} set=${setTab} items=${[['all','전체'],['miss','부재중']]}/>
  <${TG.Grp}><${TG.Row} ic='link' blue t='통화 링크 만들기' onClick=${()=>TG.startGroupCall(null)}/><${TG.Row} ic='phone' blue t='수신 전화 시험 (음성)' s='친구에게서 걸려 오는 화면' onClick=${()=>TG.startCall('mj',0,1)}/><${TG.Row} ic='video-camera' blue t='수신 영상통화 시험' onClick=${()=>TG.startCall('hr',1,1)}/><//>
  <${TG.Grp} h='최근 통화'>${L.map(k=>html`<${TG.Row} key=${k.id} av=${html`${edit?html`<button class='minus' onClick=${ev=>{ev.stopPropagation();TG.up(a=>a.calls=a.calls.filter(x=>x!==k))}}>−</button>`:null}<${Av} id=${k.u} s=${44}/>`} t=${html`<span class=${k.miss?'red':''}>${TG.name(k.u)}</span>`} s=${html`<${Ic} n=${k.video?'video-camera':'phone'} s=${13}/> ${k.miss?'부재중':k.dir==='out'?'건 통화':'받은 통화'}${k.dur?' ('+TG.dur(k.dur)+')':''}`} r=${html`${TG.short(k.t)} ${TG.H('info','프로필',ev=>{ev.stopPropagation();TG.go('profile',{id:k.u})})}`} onClick=${()=>TG.startCall(k.u,k.video)}/>`)}${!L.length?html`<p class='pad mut center'>통화 기록이 없어요.</p>`:null}<//>
  ${L.length?html`<${TG.Grp}><${TG.Row} danger t='통화 기록 모두 지우기' onClick=${()=>TG.confirm('통화 기록을 모두 지울까요?',()=>TG.up(a=>a.calls=[]),'지우기',1)}/><//>`:null}<//>`};

/* 통합 검색 */
const TABS=[['chat','채팅'],['ch','채널'],['post','게시물'],['media','미디어'],['link','링크'],['file','파일'],['music','음악'],['voice','음성'],['group','그룹'],['msg','메시지']];
TG.SearchView=({q:init,tab:it,onClose,pane})=>{const[q,setQ]=useState(init||''),[tab,setTab]=useState(it||'chat');const a=TG.A(),s=q.trim().toLowerCase();
 const hit=x=>String(x||'').toLowerCase().includes(s);
 const save=()=>{if(s)TG.up(a=>a.hist=[q.trim(),...a.hist.filter(x=>x!==q.trim())].slice(0,10))};
 const open=(cid,m)=>{save();if(m){TG.U.jump={cid,mid:m.id}}TG.go('chat',{id:cid,topic:m&&m.topic});onClose&&onClose()};
 const mine=a.chats.filter(c=>TG.visible(c)&&(c.type!=='c'||c.joined));
 const msgs=f=>mine.flatMap(c=>c.msgs.filter(m=>!m.sched&&m.k!=='sys'&&!(m.paid&&!m.bought)&&f(m)).map(m=>({c,m}))).sort((x,y)=>y.m.t-x.m.t).slice(0,60);
 const mrow=({c,m})=>html`<${TG.Row} key=${c.id+m.id} av=${html`<${Av} c=${c} s=${44}/>`} t=${TG.title(c)} s=${(m.f==='me'?'나: ':c.type==='g'?TG.user(m.f).first+': ':'')+TG.preview(m)} r=${TG.short(m.t)} onClick=${()=>open(c.id,m)}/>`;
 const crow=c=>html`<${TG.Row} key=${c.id} av=${html`<${Av} c=${c} s=${44}/>`} t=${TG.title(c)} s=${TG.sub2(c)} onClick=${()=>open(c.id)}/>`;
 const none=html`<${TG.Empty} t=${s?'검색 결과가 없어요':'검색어를 입력하세요'}/>`;
 let body;
 if(tab==='chat'){const L=s?mine.filter(c=>hit(TG.title(c))||hit(c.user)):[];const global=s?a.users.filter(u=>(hit(TG.name(u.id))||hit(u.user))&&!L.some(c=>c.peer===u.id)):[];
  body=s?html`${L.length?html`<${TG.Grp} h='내 대화'>${L.map(crow)}<//>`:null}${global.length?html`<${TG.Grp} h='전체 검색 (사람·봇)'>${global.map(u=>html`<${TG.Row} key=${u.id} av=${html`<${Av} id=${u.id} s=${44}/>`} t=${TG.name(u.id)} s=${u.user?'@'+u.user:u.phone} onClick=${()=>{save();TG.go(u.contact?'chat':'profile',{id:u.contact?TG.openUser(u.id):u.id});onClose&&onClose()}}/>`)}<//>`:null}${msgs(m=>hit(m.x)).length?html`<${TG.Grp} h='메시지'>${msgs(m=>hit(m.x)).slice(0,15).map(mrow)}<//>`:null}${!L.length&&!global.length&&!msgs(m=>hit(m.x)).length?none:null}`
  :html`<div class='recent'>${mine.filter(c=>c.peer&&c.type!=='s').slice(0,10).map(c=>html`<button key=${c.id} onClick=${()=>open(c.id)}><${Av} c=${c} s=${54}/><span>${TG.user(c.peer).first}</span></button>`)}</div>
   ${a.hist.length?html`<${TG.Grp} h=${html`검색 기록 <button class='chip' onClick=${()=>TG.up(a=>a.hist=[])}>모두 지우기</button>`}>${a.hist.map(h=>html`<${TG.Row} key=${h} ic='clock-counter-clockwise' t=${h} r=${html`<button aria-label='지우기' onClick=${ev=>{ev.stopPropagation();TG.up(a=>a.hist=a.hist.filter(x=>x!==h))}}><${Ic} n='x' s=${14}/></button>`} onClick=${()=>setQ(h)}/>`)}<//>`:null}
   <${TG.Grp}><${TG.Row} ic='compass' blue t='채널 탐색' onClick=${()=>TG.go('explore')}/><//>`}
 else if(tab==='ch'||tab==='group'){const t=tab==='ch'?'c':'g';const L=a.chats.filter(c=>c.type===t&&(t==='g'||c.pub||c.joined)&&(!s||hit(c.title)||hit(c.user)||hit(c.desc)));body=L.length?html`<${TG.Grp}>${L.map(crow)}<//>`:none}
 else if(tab==='post'){const L=a.chats.filter(c=>c.type==='c'&&c.pub).flatMap(c=>c.msgs.filter(m=>m.k!=='sys'&&!m.sched&&s&&hit(m.x)).map(m=>({c,m})));body=L.length?html`<${TG.Grp} f='공개 채널의 게시물만 찾아요. #해시태그 도 돼요.'>${L.map(mrow)}<//>`:none}
 else if(tab==='msg'){const L=msgs(m=>!s||hit(m.x));body=L.length?html`<${TG.Grp}>${L.map(mrow)}<//>`:none}
 else if(tab==='media'){const L=mine.flatMap(c=>TG.sharedMedia(c,'media').map(x=>({...x,c}))).filter(x=>!s||hit(x.m.x)||hit(TG.title(x.c))).slice(0,60);body=L.length?html`<div class='grid3'>${L.map((x,i)=>html`<button key=${i} onClick=${()=>TG.over('viewer',{items:L.map(y=>({src:y.src,poster:y.poster,video:y.video,cap:y.m.x})),i})}><${Img} src=${x.video?x.poster:x.src}/></button>`)}</div>`:none}
 else{const f={link:m=>/https?:\/\//.test(m.x||''),file:m=>m.k==='file',music:m=>m.k==='audio',voice:m=>m.k==='voice'||m.k==='round'}[tab];const L=msgs(m=>f(m)&&(!s||hit(m.x)||hit(m.name)||(m.track&&hit(TG.TRACKS[m.track-1].t))));body=L.length?html`<${TG.Grp}>${L.map(mrow)}<//>`:none}
 return html`<div class='searchv'><div class='shead'>${pane?null:html`<${TG.Search} v=${q} set=${setQ} auto ph=${T('검색')}/>`}${pane?html`<${TG.Search} v=${q} set=${setQ} auto ph=${T('검색')}/>`:null}<button class='gb' aria-label='검색 닫기' onClick=${()=>onClose?onClose():TG.back()}><${Ic} n='x' s=${20}/></button></div>
  <${TG.Seg} cls='scroll pad' v=${tab} set=${setTab} items=${TABS}/><div class='bd' onClickCapture=${()=>{}}>${body}</div></div>`};

/* 채팅 폴더 */
TG.FoldersPage=()=>{const a=TG.A();const move=(i,d)=>TG.up(a=>{const j=i+d;if(j<0||j>=a.folders.length)return;[a.folders[i],a.folders[j]]=[a.folders[j],a.folders[i]]});
 const rec=[['개인',['u','s'],'f_personal'],['그룹',['g'],'f_group'],['채널',['c'],'f_channel'],['읽지 않음',['u','g','c','b','s'],'f_unread'],['업무',[],'f_work']].filter(r=>!a.folders.some(f=>f.name===r[0]));
 return html`<${TG.Page} title=${T('채팅 폴더')}><div class='hero'>📁<p>폴더를 만들어 대화를 나눠 보세요.</p></div>
  <${TG.Grp} h='내 폴더'><${TG.Row} ic='folder-plus' blue t='새 폴더 만들기' onClick=${()=>{if(a.folders.length>=(a.premium?30:10))return TG.alert('폴더는 '+(a.premium?30:10)+'개까지예요.');TG.go('folder',{id:'new'})}}/>${a.folders.map((f,i)=>html`<${TG.Row} key=${f.id} ic='folder' t=${f.name} s=${TG.chatList(f.id).length+'개 대화'} r=${html`<span class='cbtns'>${TG.H('caret-up','위로',ev=>{ev.stopPropagation();move(i,-1)})}${TG.H('caret-down','아래로',ev=>{ev.stopPropagation();move(i,1)})}</span>`} onClick=${()=>TG.go('folder',{id:f.id})}/>`)}<//>
  ${rec.length?html`<${TG.Grp} h='추천 폴더'>${rec.map(([n,types,id])=>html`<${TG.Row} key=${n} t=${n} r=${html`<span class='chip blue'>추가</span>`} onClick=${()=>TG.up(a=>a.folders.push({id,name:n,types,unread:n==='읽지 않음'?1:0,ids:[],no:[]}))}/>`)}<//>`:null}<//>`};
TG.FolderEdit=({id,init})=>{const a=TG.A(),f=a.folders.find(x=>x.id===id);const[name,setN]=useState(f?f.name:''),[types,setT]=useState(f?f.types:[]),[ids,setI]=useState(f?f.ids:init||[]),[no,setNo]=useState(f?f.no:[]),[unread,setU]=useState(f?f.unread||0:0),[q,setQ]=useState('');
 const save=()=>{const v={name:name.trim(),types,ids,no,unread};TG.up(a=>{if(f)Object.assign(f,v);else a.folders.push({id:TG.uid('f'),...v})});TG.back()};
 const L=a.chats.filter(c=>TG.visible(c)&&(c.type!=='c'||c.joined)&&TG.title(c).toLowerCase().includes(q.toLowerCase()));
 const has=c=>TG.inFolder(c,{types,ids,no,unread});const tog=c=>{if(has(c)){setI(ids.filter(x=>x!==c.id));setNo([...no,c.id])}else{setNo(no.filter(x=>x!==c.id));setI([...ids,c.id])}};
 return html`<${TG.Page} title=${f?'폴더 편집':'새 폴더'} right=${TG.HT(T('완료'),save,!name.trim()||(!types.length&&!ids.length))}>
  <${TG.Grp} h='폴더 이름'><input class='fld' value=${name} maxLength='12' placeholder='예: 팬덤' onChange=${ev=>setN(ev.target.value)}/><//>
  <${TG.Grp} h='종류로 담기'>${[['u','개인 대화'],['g','그룹'],['c','채널'],['b','봇'],['s','비밀대화']].map(([k,l])=>html`<${TG.Tog} key=${k} t=${l} v=${types.includes(k)} set=${v=>setT(v?[...types,k]:types.filter(x=>x!==k))}/>`)}<${TG.Tog} t='읽지 않은 대화만' v=${unread} set=${setU}/><//>
  <${TG.Search} v=${q} set=${setQ} ph='대화 검색'/><${TG.Grp} h='대화별로 넣고 빼기'>${L.map(c=>html`<${TG.Row} key=${c.id} av=${html`<${Av} c=${c} s=${38}/>`} t=${TG.title(c)} r=${html`<span class=${'ck'+(has(c)?' on':'')}><${Ic} n='check' s=${14}/></span>`} onClick=${()=>tog(c)}/>`)}<//>
  ${f?html`<${TG.Grp}><${TG.Row} danger t='폴더 삭제' onClick=${()=>TG.confirm('폴더를 지울까요?',()=>{TG.ui({folder:'all'});TG.up(a=>a.folders=a.folders.filter(x=>x!==f));TG.back()},'삭제',1)}/><//>`:null}<//>`};
})();
