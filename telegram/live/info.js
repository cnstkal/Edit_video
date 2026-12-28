/* 프로필(사람·나)과 그룹·채널 정보, 미디어 모음 */
(function(){
const TG=window.TG,{html,Ic,Av,Img,T,Badge}=TG,{useState}=React;
const act=(ic,label,fn)=>html`<button key=${label} onClick=${fn}><${Ic} n=${ic} f s=${22}/><span>${label}</span></button>`;
TG.trySecret=id=>{if(window.PCW&&TG.S.pcos==='win')return TG.alert('Windows 용 Telegram Desktop 은 비밀대화를 지원하지 않아요.\n비밀대화는 휴대폰 앱이나 macOS 용 Telegram 에서 시작하세요.');TG.confirm(TG.name(id)+' 님과 비밀대화를 시작할까요?\n\n· 종단간 암호화\n· 이 기기에만 저장 (다른 기기와 동기화 안 됨)\n· 자동 삭제 타이머, 전달 불가',()=>TG.go('chat',{id:TG.startSecret(id)}),'시작')};
const block=id=>{const on=TG.blocked(id);if(on)return TG.up(a=>a.blocked=a.blocked.filter(x=>x!==id));TG.confirm(TG.name(id)+' 님을 차단할까요? 메시지를 주고받거나 전화할 수 없게 돼요.',()=>TG.up(a=>a.blocked.push(id)),'차단',1)};
TG.sharedMedia=(c,tab)=>{if(!c)return[];const L=c.msgs.filter(m=>!m.sched&&!(m.paid&&!m.bought));
 return tab==='media'?L.flatMap(m=>m.k==='photo'?[{m,src:m.src}]:m.k==='video'?[{m,src:m.src,poster:m.poster,video:1}]:m.k==='album'?m.srcs.map(s=>({m,src:s})):[]).reverse()
 :tab==='file'?L.filter(m=>m.k==='file').reverse():tab==='link'?L.filter(m=>/https?:\/\//.test(m.x||'')).reverse():tab==='music'?L.filter(m=>m.k==='audio').reverse():tab==='voice'?L.filter(m=>m.k==='voice'||m.k==='round').reverse():tab==='gif'?L.filter(m=>m.k==='gif').reverse():tab==='pin'?L.filter(m=>(c.pins||[]).includes(m.id)).reverse():[]};
TG.MediaTabs=({c,tabs,init,extra})=>{const all=[...(extra||[]),...[['media','미디어'],['file','파일'],['link','링크'],['voice','음성'],['music','음악'],['gif','GIF'],['pin','고정']].filter(([k])=>TG.sharedMedia(c,k).length).map(([k,l])=>[k,l])];const[tab,setTab]=useState(init||(all[0]&&all[0][0]));
 if(!all.length)return html`<p class='pad mut center'>공유한 미디어가 아직 없어요.</p>`;const cur=all.find(t=>t[0]===tab)||all[0],list=cur[2]?null:TG.sharedMedia(c,cur[0]);
 const jump=m=>{TG.U.jump={cid:c.id,mid:m.id};TG.go('chat',{id:c.id,topic:m.topic})};
 return html`<div class='mtabs'><${TG.Seg} cls='scroll' v=${cur[0]} set=${setTab} items=${all.map(t=>[t[0],t[1]])}/>
 ${cur[2]?cur[2]():cur[0]==='media'?html`<div class='grid3'>${list.map((x,i)=>html`<button key=${i} onClick=${()=>TG.over('viewer',{items:list.map(y=>({src:y.src,poster:y.poster,video:y.video,cap:y.m.x,mid:y.m.id})),i,cid:c.id})}><${Img} src=${x.video?x.poster:x.src}/>${x.video?html`<small>▶</small>`:null}</button>`)}</div>`
 :html`<${TG.Grp}>${list.map(m=>html`<${TG.Row} key=${m.id} ic=${{file:'file',link:'link',voice:'microphone',music:'music-note',gif:'gif',pin:'push-pin'}[cur[0]]} col='#2aabee' t=${m.k==='file'?m.name:cur[0]==='link'?m.x.match(/https?:\/\/\S+/)[0]:TG.preview(m)} s=${(m.k==='file'?m.size+' · ':'')+TG.day(m.t)} onClick=${()=>cur[0]==='link'?TG.openLink(m.x.match(/https?:\/\/\S+/)[0]):jump(m)}/>`)}<//>`}</div>`};
TG.MediaPage=({id,tab})=>{const c=TG.chat(id);return html`<${TG.Page} title=${tab==='pin'?'고정된 메시지':'공유한 미디어'} sub=${TG.title(c)}><${TG.MediaTabs} c=${c} init=${tab}/><//>`};

const photoMenu=(ev,set,video)=>TG.menu(ev,[{ic:'image',t:'사진 올리기',fn:()=>TG.upload('image/*',k=>set(k))},{ic:'camera',t:'사진 찍기',fn:()=>TG.over('camera',{mode:'photo',ok:(k,v)=>v?video&&video(k):set(k)})},video&&{ic:'video-camera',t:'프로필 동영상 올리기',fn:()=>TG.upload('video/*',k=>video(k))},{ic:'squares-four',t:'샘플에서 고르기',fn:()=>TG.sheet('샘플 사진',close=>html`<div class='grid3'>${['a1','a2','a3','a5','n1','n3','n8','s1','s7'].map(n=>html`<button key=${n} onClick=${()=>{set(TG.M.F(n));close()}}><${Img} src=${TG.M.F(n)}/></button>`)}</div>`)},{ic:'trash',t:'사진 지우기',danger:1,fn:()=>{set(null);video&&video(null)}}]);
TG.photoMenu=photoMenu;

TG.Profile=({id,tab})=>{const a=TG.A(),self=id==='me',u=TG.user(id);const c=self?null:a.chats.find(c=>c.peer===id&&c.type!=='s');const[,f]=useState(0);
 const common=a.chats.filter(g=>g.type==='g'&&g.members.some(m=>m.id===id));
 const stories=a.stories.filter(s=>s.u===id&&(self||s.pinned)&&TG.canSeeStory(s));
 const gifts=self?a.gifts.filter(g=>g.shown):TG.userGifts(id);
 const msg=()=>TG.go('chat',{id:TG.openUser(id)});
 const extra=[...(u.bot?[]:[['posts','게시물',()=>html`<${TG.StoryGrid} u=${id}/>`]]),...(u.bot?[]:[['gifts','선물',()=>html`<${TG.GiftGrid} user=${id}/>`]]),...(common.length?[['groups','공통 그룹',()=>html`<${TG.Grp}>${common.map(g=>html`<${TG.Row} key=${g.id} av=${html`<${Av} c=${g} s=${42}/>`} t=${g.title} s=${g.members.length+'명'} onClick=${()=>TG.go('chat',{id:g.id})}/>`)}<//>`]]:[])];
 const track=u.music?TG.TRACKS[u.music-1]:null,on=TG.U.playing==='prof'+id;
 const hidePhone=!self&&!u.contact&&u.phone==='';
 const menu=ev=>TG.menu(ev,[!self&&{ic:'pencil-simple',t:u.contact?'연락처 수정':'연락처에 추가',fn:()=>TG.go('contact',{id})},!self&&u.contact&&{ic:'user-minus',t:'연락처 삭제',danger:1,fn:()=>TG.confirm('연락처에서 지울까요?',()=>TG.up(()=>u.contact=0),'삭제',1)},!self&&!u.bot&&{ic:'lock',t:'비밀대화 시작',fn:()=>TG.trySecret(id)},!self&&!u.bot&&{ic:'gift',t:T('선물 보내기'),fn:()=>TG.go('giftshop',{to:id})},!self&&!u.bot&&{ic:'share-network',t:'연락처 공유',fn:()=>TG.over('chooser',{title:'보낼 대화',ok:to=>to.forEach(t=>TG.send(t,{k:'contact',cid:id}))})},!self&&{ic:'warning-circle',t:TG.blocked(id)?'차단 풀기':u.bot?'봇 차단':'사용자 차단',danger:!TG.blocked(id),fn:()=>block(id)},self&&{ic:'qr',t:'내 QR 코드',fn:()=>TG.over('qr',{text:'t.me/'+(a.me.user||a.id)})},self&&{ic:'plus-circle',t:'스토리 올리기',fn:()=>TG.go('storyedit')}]);
 return html`<${TG.Page} cls='prof' title='' right=${html`${self?TG.HT(T('편집'),()=>TG.go('editprofile')):null}${TG.H('dots-three','더보기',menu)}`}>
  <div class='phead'><${Av} id=${id} s=${108} onClick=${ev=>self?photoMenu(ev,k=>TG.up(a=>{a.me.photo=k;a.me.video=null}),k=>TG.up(a=>a.me.video=k)):u.photo&&TG.over('viewer',{items:[{src:u.photo}]})}/>
   <h2>${TG.name(id)}<${Badge} id=${id}/></h2><small>${self?'온라인':TG.seen(u)}</small>
   ${track?html`<button class='pmusic' onClick=${()=>TG.play(track.src,'prof'+id)}><${Ic} n=${on?'pause':'music-note'} f s=${14}/> ${track.t} — ${track.a}</button>`:null}</div>
  <div class='pacts'>${self?html`${act('camera','사진 설정',ev=>photoMenu(ev,k=>TG.up(a=>a.me.photo=k),k=>TG.up(a=>a.me.video=k)))}${act('pencil-simple','정보 수정',()=>TG.go('editprofile'))}${act('gear',T('설정'),()=>TG.go('settings'))}`
   :u.bot?html`${act('chat-circle','메시지',msg)}${act('bell',c&&c.mute?'알림 켜기':'음소거',ev=>c?TG.muteMenu(c,ev):msg())}${act('share-network','공유',()=>TG.copy('t.me/'+u.user))}${act('warning-circle',TG.blocked(id)?'차단 풀기':'차단',()=>block(id))}`
   :html`${act('chat-circle','메시지',msg)}${act('bell',c&&c.mute?'알림 켜기':'음소거',ev=>TG.muteMenu(c||TG.chat(TG.openUser(id)),ev))}${act('phone','통화',()=>TG.startCall(id,0))}${act('video-camera','영상',()=>TG.startCall(id,1))}${act('gift','선물',()=>TG.go('giftshop',{to:id}))}`}</div>
  <${TG.Grp}>
   ${u.phone&&!hidePhone?html`<${TG.Row} t=${self&&a.priv.phone==='nobody'?u.phone+' (나만 보임)':u.phone} s='전화번호' onClick=${()=>TG.copy(u.phone)}/>`:null}
   ${u.user?html`<${TG.Row} t=${'@'+u.user} s='사용자명' r=${html`<${Ic} n='scan' c='blue'/>`} onClick=${()=>TG.over('qr',{text:'t.me/'+u.user})}/>`:null}
   ${u.bio?html`<${TG.Row} t=${u.bio} s=${u.bot?'봇 소개':'자기소개'}/>`:null}
   ${u.bd?html`<${TG.Row} t=${u.bd} s='생일'/>`:null}
   ${u.note?html`<${TG.Row} t=${u.note} s='내 메모 (나만 보임)'/>`:null}<//>
  ${u.bot?html`<${TG.Grp} h='명령어'>${TG.commands(id).map(([k,d])=>html`<${TG.Row} key=${k} t=${'/'+k} s=${d} onClick=${()=>{const cid=TG.openUser(id);TG.go('chat',{id:cid});TG.send(cid,{x:'/'+k})}}/>`)}<//>`:null}
  ${!self&&!u.bot?html`<${TG.Grp}><${TG.Row} ic='lock' t='비밀대화 시작' blue onClick=${()=>TG.trySecret(id)}/>${!u.contact?html`<${TG.Row} ic='user-plus' t='연락처에 추가' blue onClick=${()=>TG.go('contact',{id})}/>`:null}<//>`:null}
  <${TG.MediaTabs} c=${c} init=${tab} extra=${extra}/>
 <//>`};

/* 그룹·채널 정보 */
TG.Info=({id,tab})=>{const c=TG.chat(id);if(!c)return null;if(c.peer)return html`<${TG.Profile} id=${c.peer} tab=${tab}/>`;
 const adm=TG.isAdmin(c),ch=c.type==='c',me=ch?null:c.members.find(m=>m.id==='me');
 const members=()=>html`<${TG.Grp}>${adm||c.perms.invite?html`<${TG.Row} ic='user-plus' t='멤버 초대' blue onClick=${()=>TG.go('invite',{id})}/>`:null}${[...c.members].sort((a,b)=>(a.role==='owner'?0:a.role==='admin'?1:2)-(b.role==='owner'?0:b.role==='admin'?1:2)).map(m=>html`<${TG.Row} key=${m.id} av=${html`<${Av} id=${m.id} s=${42}/>`} t=${TG.name(m.id)} s=${m.id==='me'?'온라인':TG.seen(TG.user(m.id))} r=${m.role==='owner'?'소유자':m.role==='admin'?m.title||'관리자':m.muted?'제한됨':''} onClick=${()=>TG.go('profile',{id:m.id})} onMenu=${ev=>TG.memberMenu(c,m,ev)}/>${m.id!=='me'&&adm?html``:null}`)}<//>${adm?html`<p class='ft'>멤버를 길게(PC 는 오른쪽) 누르면 관리 메뉴가 나와요.</p>`:null}`;
 return html`<${TG.Page} cls='prof' title='' right=${html`${adm?TG.HT(T('편집'),()=>TG.go('manage',{id})):null}${TG.H('dots-three','더보기',ev=>TG.menu(ev,[c.link&&{ic:'link',t:'초대 링크 복사',fn:()=>TG.copy(c.link)},ch&&{ic:'share-network',t:'채널 공유',fn:()=>TG.over('chooser',{title:'보낼 대화',ok:to=>to.forEach(t=>TG.send(t,{x:c.link}))})},adm&&{ic:'chart-bar',t:'통계',fn:()=>TG.go('stats',{id})},{ic:'flag',t:'신고',fn:()=>TG.alert('신고를 접수한 것으로 표시했어요. (연습용)')},{ic:'sign-out',t:ch?(c.owner==='me'?'채널 삭제':'채널 나가기'):'그룹 나가기',danger:1,fn:()=>TG.leaveChat(c)}]))}`}>
  <div class='phead'><${Av} c=${c} s=${108} onClick=${ev=>adm?photoMenu(ev,k=>TG.up(()=>c.photo=k)):c.photo&&TG.over('viewer',{items:[{src:c.photo}]})}/><h2>${c.title}<${Badge} c=${c}/></h2><small>${TG.sub2(c)}</small></div>
  <div class='pacts'>${ch&&!c.joined?act('plus-circle','구독',()=>TG.up(()=>{c.joined=1;c.subs++})):null}${act('bell',c.mute?'알림 켜기':'음소거',ev=>TG.muteMenu(c,ev))}${ch?act('chat-circle','토론',()=>{const p=[...c.msgs].reverse().find(m=>!m.sched);p&&c.discuss?TG.go('comments',{id,post:p.id}):TG.alert('이 채널은 댓글을 받지 않아요.')}):act('broadcast','그룹 통화',()=>TG.startGroupCall(id))}${act('magnifying-glass','검색',()=>{TG.U.find=id;TG.go('chat',{id})})}${act('sign-out','나가기',()=>TG.leaveChat(c))}</div>
  <${TG.Grp}>${c.desc?html`<${TG.Row} t=${c.desc} s='설명'/>`:null}${c.link?html`<${TG.Row} t=${c.pub&&c.user?'t.me/'+c.user:c.link} s=${c.pub?'공개 링크':'초대 링크'} r=${html`<${Ic} n='scan' c='blue'/>`} onClick=${()=>TG.over('qr',{text:c.pub&&c.user?'t.me/'+c.user:c.link})}/>`:null}<//>
  ${adm?html`<${TG.Grp}>${ch?html`<${TG.Row} ic='users' col='#2aabee' t='구독자' r=${c.subs.toLocaleString()} onClick=${()=>TG.go('subs',{id})}/>`:null}<${TG.Row} ic='shield-check' col='#34c759' t='관리자' r=${ch?(c.admins||[]).length+1:c.members.filter(m=>m.role!=='member').length} onClick=${()=>TG.go('admins',{id})}/>${ch?html`<${TG.Row} ic='chart-bar' col='#af52de' t='통계' onClick=${()=>TG.go('stats',{id})}/>`:html`<${TG.Row} ic='key' col='#ff9500' t='권한' onClick=${()=>TG.go('perms',{id})}/>`}<${TG.Row} ic='gear' col='#8e8e93' t=${ch?'채널 설정':'그룹 설정'} onClick=${()=>TG.go('manage',{id})}/><//>`:null}
  <${TG.MediaTabs} c=${c} init=${tab} extra=${ch?[]:[['members','멤버',members]]}/>
 <//>`};
TG.memberMenu=(c,m,ev)=>{if(m.id==='me')return;const adm=TG.isAdmin(c),own=c.owner==='me';
 TG.menu(ev,[{ic:'user',t:'프로필 보기',fn:()=>TG.go('profile',{id:m.id})},{ic:'chat-circle',t:'메시지 보내기',fn:()=>TG.go('chat',{id:TG.openUser(m.id)})},
  own&&m.role!=='owner'&&{ic:'shield-check',t:m.role==='admin'?'관리자 권한 편집':'관리자로 지정',fn:()=>TG.go('rights',{id:c.id,uid:m.id})},
  adm&&m.role==='member'&&{ic:'microphone',t:m.muted?'제한 풀기':'메시지 제한',fn:()=>TG.up(()=>m.muted=m.muted?0:1)},
  adm&&m.role!=='owner'&&{ic:'user-minus',t:'그룹에서 내보내기',danger:1,fn:()=>TG.confirm(TG.name(m.id)+' 님을 내보낼까요?',()=>{TG.up(()=>c.members=c.members.filter(x=>x!==m));TG.sys(c.id,'내가 '+TG.name(m.id)+' 님을 내보냈어요')},'내보내기',1)},
  adm&&m.role!=='owner'&&{ic:'warning-circle',t:'차단 (다시 못 들어옴)',danger:1,fn:()=>TG.confirm(TG.name(m.id)+' 님을 그룹에서 차단할까요?',()=>{TG.up(()=>{c.members=c.members.filter(x=>x!==m);c.banned=[...(c.banned||[]),m.id]});TG.sys(c.id,'내가 '+TG.name(m.id)+' 님을 차단했어요')},'차단',1)},
  own&&m.role!=='owner'&&{ic:'crown-simple',t:'소유권 넘기기',danger:1,fn:()=>TG.confirm(TG.name(m.id)+' 님에게 그룹 소유권을 넘길까요? 되돌릴 수 없어요.',()=>{TG.up(()=>{c.members.forEach(x=>{if(x.role==='owner')x.role='admin'});m.role='owner';c.owner=m.id});TG.sys(c.id,TG.name(m.id)+' 님이 그룹 소유자가 되었어요')},'넘기기',1)}])};
})();
