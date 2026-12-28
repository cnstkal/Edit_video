/* 스토리: 목록 줄, 보기(진행 막대·반응·답장·조회자), 편집(글·스티커·GIF·음악·위치·멘션·링크·공개 범위), 보관함·앨범, 카메라 */
(function(){
const TG=window.TG,{html,Ic,Av,Img,T}=TG,{useState,useRef,useEffect}=React;
const DAY=864e5,live=s=>Date.now()-s.t<(s.life||24)*36e5;
const PRIV=[['all','모두'],['contacts','내 연락처'],['close','친한 친구'],['selected','선택한 사용자'],['except','일부 제외']];
TG.canSeeStory=s=>s.u==='me'||!TG.blocked(s.u);
TG.activeStories=u=>TG.A().stories.filter(s=>s.u===u&&live(s)&&TG.canSeeStory(s)).sort((a,b)=>a.t-b.t);
TG.storyState=u=>{const L=TG.activeStories(u);if(!L.length)return'';return L.some(s=>!s.seen)?(L.some(s=>s.privacy==='close'&&!s.seen)?'close':'new'):'seen'};
const authors=()=>{const a=TG.A(),ids=[...new Set(a.stories.filter(s=>live(s)&&s.u!=='me'&&TG.canSeeStory(s)&&!(a.hidden||[]).includes(s.u)).map(s=>s.u))];return ids.sort((x,y)=>(TG.storyState(x)==='seen')-(TG.storyState(y)==='seen'))};
TG.openStories=u=>{const order=u==='me'?['me']:[u,...authors().filter(x=>x!==u)];const list=order.flatMap(x=>TG.activeStories(x));if(!list.length)return;const first=list.findIndex(s=>!s.seen);TG.over('story',{ids:list.map(s=>s.id),i:u==='me'||first<0||list[first].u!==u?0:first})};
TG.StoryBar=()=>{const mine=TG.activeStories('me'),ids=authors();
 return html`<div class='sbar'>
  <button onClick=${()=>mine.length?TG.openStories('me'):TG.go('storyedit')}><span class='swrap'><${Av} id='me' s=${58} ring=${mine.length?'seen':''}/><i class='add' onClick=${ev=>{ev.stopPropagation();TG.go('storyedit')}}><${Ic} n='plus' s=${12}/></i></span><span>${T('내 스토리')}</span></button>
  ${ids.map(u=>html`<button key=${u} ...${TG.press(ev=>TG.menu(ev,[{ic:'chat-circle',t:'메시지 보내기',fn:()=>TG.go('chat',{id:TG.openUser(u)})},{ic:'user',t:'프로필 보기',fn:()=>TG.go('profile',{id:u})},{ic:'eye-slash',t:'스토리 숨기기',fn:()=>TG.up(a=>a.hidden=[...(a.hidden||[]),u])}]))} onClick=${()=>TG.openStories(u)}><${Av} id=${u} s=${62} ring=${TG.storyState(u)}/><span class=${TG.storyState(u)==='seen'?'mut':''}>${TG.user(u).first}</span></button>`)}</div>`};
const Els=({els,onDown,onDel})=>(els||[]).map((el,i)=>html`<div key=${i} class=${'sel-el e-'+el.k} style=${{left:el.x+'%',top:el.y+'%'}} onPointerDown=${onDown&&(ev=>onDown(i,ev))} onDoubleClick=${onDel&&(()=>onDel(i))} onClick=${ev=>{if(onDown)return;ev.stopPropagation();if(el.k==='link')TG.openLink('https://'+el.v.replace(/^https?:\/\//,''));else if(el.k==='men')TG.mention(el.v);else if(el.k==='loc')TG.over('mapv',{m:{place:el.v}})}}>
 ${el.k==='sticker'?html`<${TG.Svg} h=${TG.sticker(el.v)}/>`:el.k==='gif'?html`<${TG.Svg} h=${TG.gif(el.v)}/>`:el.k==='loc'?'📍 '+el.v:el.k==='link'?'🔗 '+el.v:el.k==='men'?'@'+el.v:el.k==='music'?'🎵 '+TG.TRACKS[el.v-1].t:el.v}</div>`);
TG.StoryView=({o,close})=>{const a=TG.A();const[i,setI]=useState(o.i),[p,setP]=useState(0),[paused,setPause]=useState(false),[x,setX]=useState(''),[mute,setMute]=useState(false),[fly,setFly]=useState('');
 const id=o.ids[i],s=a.stories.find(z=>z.id===id);const vr=useRef();
 const next=()=>{if(i+1<o.ids.length){setI(i+1);setP(0)}else close()},prev=()=>{if(i>0){setI(i-1);setP(0)}else setP(0)};
 useEffect(()=>{if(s&&!s.seen&&s.u!=='me')TG.up(()=>{s.seen=1;if(!a.stealth)s.views=[...(s.views||[]),{u:'me'}]})},[id]);
 const hold=paused||!!x||TG.U.over[TG.U.over.length-1]!==o;
 useEffect(()=>{if(hold)return;const t=setInterval(()=>setP(v=>v+100/((s&&s.kind==='video'?10:6)*20)),50);return()=>clearInterval(t)},[hold,id]);
 useEffect(()=>{if(p>=100)next()},[p]);
 useEffect(()=>{const v=vr.current&&vr.current.querySelector('video');if(v){hold?v.pause():v.play().catch(()=>{})}},[hold,id]);
 useEffect(()=>{if(s&&s.music&&!mute){TG.play(TG.TRACKS[s.music-1].src,'story'+id);return TG.stopAudio}},[id,mute]);
 useEffect(()=>{const k=e=>{if(e.target.tagName==='INPUT')return;if(e.key==='ArrowRight')next();if(e.key==='ArrowLeft')prev()};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)});
 if(!s){setTimeout(close);return null}
 const mine=s.u==='me',mineL=a.stories.filter(z=>o.ids.includes(z.id)&&z.u===s.u),idx=mineL.findIndex(z=>z.id===id);
 const reply=()=>{if(!x.trim())return;const cid=TG.openUser(s.u);TG.send(cid,{x:x.trim(),story:s.poster||s.src});setX('');setFly('✓ 보냄');setTimeout(()=>setFly(''),900)};
 const react=e=>{TG.up(()=>s.my=s.my===e?null:e);setFly(e);setTimeout(()=>setFly(''),900);if(s.my)TG.send(TG.openUser(s.u),{x:e,story:s.poster||s.src},{noReply:1})};
 const views=()=>TG.sheet('조회한 사람 '+(s.views||[]).length+'명',()=>html`<${TG.Grp}>${(s.views||[]).map(v=>html`<${TG.Row} key=${v.u} av=${html`<${Av} id=${v.u} s=${40}/>`} t=${TG.name(v.u)} r=${v.r||''} onClick=${()=>TG.go('profile',{id:v.u})}/>`)}${!(s.views||[]).length?html`<p class='pad mut'>아직 본 사람이 없어요.</p>`:null}<//>`);
 const menu=ev=>TG.menu(ev,mine?[{ic:s.pinned?'eye-slash':'bookmark-simple',t:s.pinned?'프로필에서 내리기':'프로필에 올리기',fn:()=>TG.up(()=>s.pinned=s.pinned?0:1)},{ic:'folder-plus',t:'앨범에 담기',fn:()=>TG.pick('앨범',a.albums.map(al=>[al.id,al.name+(al.ids.includes(id)?' ✓':'')]),'',v=>TG.up(a=>{const al=a.albums.find(q=>q.id===v);al.ids=al.ids.includes(id)?al.ids.filter(q=>q!==id):[...al.ids,id];s.pinned=1}))},{ic:'lock',t:'공개 범위 바꾸기',fn:()=>TG.pick('누가 볼 수 있나요',PRIV,s.privacy,v=>TG.up(()=>s.privacy=v))},{ic:'download-simple',t:'저장',fn:()=>TG.download(s.src)},{ic:'trash',t:'삭제',danger:1,fn:()=>TG.confirm('스토리를 지울까요?',()=>{close();TG.up(a=>a.stories=a.stories.filter(z=>z!==s))},'삭제',1)}]
  :[{ic:'paper-plane-tilt',t:'공유',fn:()=>TG.over('chooser',{title:'공유할 대화',ok:to=>to.forEach(t=>TG.send(t,{k:s.kind==='video'?'video':'photo',src:s.src,poster:s.poster,x:TG.name(s.u)+' 님의 스토리',story:null}))})},{ic:'eye-slash',t:'익명으로 보기 (Premium)',fn:()=>{if(!a.premium)return TG.go('premium');TG.up(a=>a.stealth=a.stealth?0:1);TG.alert(a.stealth?'익명 보기를 켰어요. 이제 조회 목록에 남지 않아요.':'익명 보기를 껐어요.')}},{ic:'bell-slash',t:'이 사람 스토리 숨기기',fn:()=>{close();TG.up(a=>a.hidden=[...(a.hidden||[]),s.u])}},{ic:'flag',t:'신고',fn:()=>TG.alert('신고를 접수한 것으로 표시했어요. (연습용)')}]);
 return html`<div class='story'><div class='sframe'>
  <div class='sbars'>${mineL.map((z,k)=>html`<i key=${z.id}><u style=${{width:k<idx?'100%':k===idx?Math.min(100,p)+'%':0}}/></i>`)}</div>
  <header><${Av} id=${s.u} s=${36}/><div onClick=${()=>{close();TG.go('profile',{id:s.u})}}><b>${mine?T('내 스토리'):TG.name(s.u)}</b><small>${TG.short(s.t)}${s.privacy!=='all'?' · '+PRIV.find(q=>q[0]===s.privacy)[1]:''}</small></div>
   ${s.music||s.kind==='video'?TG.H(mute?'speaker-slash':'speaker-high','소리',()=>{setMute(!mute);const v=vr.current.querySelector('video');if(v)v.muted=mute?false:true}):null}${TG.H(paused?'play':'pause','일시정지',()=>setPause(!paused),1)}${TG.H('dots-three','더보기',menu)}${TG.H('x','닫기',close)}</header>
  <div class='smedia' ref=${vr} onPointerDown=${ev=>{vr.t=Date.now();vr.y=ev.clientY;setPause(true)}} onPointerUp=${ev=>{setPause(false);const dy=ev.clientY-vr.y;if(dy>90)return close();if(dy<-90&&mine)return views();if(Date.now()-vr.t>250)return;const r=ev.currentTarget.getBoundingClientRect();ev.clientX-r.left<r.width*.3?prev():next()}}>
   ${s.kind==='video'?html`<${TG.Vid} key=${id} src=${s.src} poster=${s.poster} autoPlay loop/>`:s.kind==='text'?html`<div class='stext' style=${{background:s.bg}}>${s.cap}</div>`:html`<${Img} key=${id} src=${s.src} style=${{filter:s.filter}}/>`}
   <${Els} els=${s.els}/>${s.music?html`<div class='sel-el e-music' style=${{left:'50%',top:'10%'}}>🎵 ${TG.TRACKS[s.music-1].t} — ${TG.TRACKS[s.music-1].a}</div>`:null}${s.cap&&s.kind!=='text'?html`<p class='scap'>${TG.rich(s.cap)}</p>`:null}</div>
  ${fly?html`<div class='fly'>${fly}</div>`:null}
  <footer>${mine?html`<button class='viewers' onClick=${views}>${(s.views||[]).slice(0,3).map(v=>html`<${Av} key=${v.u} id=${v.u} s=${26}/>`)}<span>👁 ${(s.views||[]).length} · ❤️ ${(s.views||[]).filter(v=>v.r).length}</span></button>`
   :html`<input value=${x} placeholder='비공개 답장…' onChange=${ev=>setX(ev.target.value)} onKeyDown=${ev=>ev.key==='Enter'&&!ev.nativeEvent.isComposing&&reply()}/>${x?html`<button aria-label='보내기' onClick=${reply}><${Ic} n='paper-plane-tilt' f/></button>`:html`<button aria-label='반응' onClick=${ev=>TG.menu(ev,[],{react:react,reacts:['❤️','🔥','😍','😂','😮','😢','👏','🎉']})}>${s.my||html`<${Ic} n='heart' s=${28}/>`}</button>`}`}</footer>
 </div></div>`};

/* 카메라 (없으면 샘플 화면) */
TG.Camera=({o,close})=>{const ref=useRef(),R=useRef({});const[face,setFace]=useState('user'),[ok,setOk]=useState(null),[mode,setMode]=useState(o.mode||'photo'),[rec,setRec]=useState(false),[n,setN]=useState(0);
 useEffect(()=>{let s,off=0;navigator.mediaDevices?navigator.mediaDevices.getUserMedia({video:{facingMode:face},audio:false}).then(x=>{if(off)return x.getTracks().forEach(t=>t.stop());s=x;R.current.s=x;ref.current.srcObject=x;setOk(true)}).catch(()=>setOk(false)):setOk(false);return()=>{off=1;s&&s.getTracks().forEach(t=>t.stop())}},[face]);
 const sample=()=>TG.M.X(['2','6','8','12','16'][n%5]);
 const done=(src,video)=>{close();o.ok(src,video)};
 const shoot=()=>{if(mode==='photo'){if(!ok)return done(sample());const v=ref.current,c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;const g=c.getContext('2d');if(face==='user'){g.translate(c.width,0);g.scale(-1,1)}g.drawImage(v,0,0);c.toBlob(async b=>done(await TG.putFile(b)),'image/jpeg',.9);return}
  if(!ok)return done(TG.M.V(1+n%8)+'.mp4',1);if(!rec){R.current.c=[];const m=R.current.mr=new MediaRecorder(R.current.s);m.ondataavailable=e=>R.current.c.push(e.data);m.onstop=async()=>done(await TG.putFile(new Blob(R.current.c,{type:m.mimeType})),1);m.start();setRec(true)}else R.current.mr.stop()};
 return html`<div class='camv'>
  <header>${TG.H('x','닫기',close)}<span>${ok===false?'카메라를 쓸 수 없어 샘플 화면이에요':''}</span>${TG.H('camera-rotate','전환',()=>{setFace(face==='user'?'environment':'user');setN(n+1)})}</header>
  <div class='cview'><video ref=${ref} autoPlay muted playsInline style=${{display:ok?'':'none',transform:face==='user'?'scaleX(-1)':''}}/>${ok===false?html`<${Img} src=${sample()}/>`:null}</div>
  <footer><button class='gal1' onClick=${()=>TG.upload('image/*,video/*',(k,f)=>done(k,f.type.startsWith('video')?1:0))}><${Ic} n='images'/></button><button class=${'shutter'+(mode==='video'?' v':'')+(rec?' rec':'')} aria-label='촬영' onClick=${shoot}/><button class='gal1' onClick=${()=>setN(n+1)} aria-label='다른 샘플'><${Ic} n='shuffle'/></button></footer>
  <${TG.Seg} v=${mode} set=${setMode} items=${[['video','동영상'],['photo','사진']]}/></div>`};

/* 편집하고 올리기 */
const BG=['linear-gradient(160deg,#5b8cff,#8e5bff)','linear-gradient(160deg,#ff8a5b,#ff4d8d)','linear-gradient(160deg,#2bd9a5,#1f7a8c)','#111'];
const FIL=[['','원본'],['grayscale(1)','흑백'],['sepia(.6)','필름'],['saturate(1.6) contrast(1.1)','선명'],['brightness(1.15) hue-rotate(-12deg)','따뜻']];
TG.StoryEdit=()=>{const a=TG.A();const[media,setMedia]=useState(null),[cap,setCap]=useState(''),[els,setEls]=useState([]),[music,setMusic]=useState(null),[priv,setPriv]=useState('all'),[who,setWho]=useState([]),[pin,setPin]=useState(1),[life,setLife]=useState(24),[fil,setFil]=useState(''),[allow,setAllow]=useState(1);
 const box=useRef();
 const add=(k,v)=>setEls(e=>[...e,{k,v,x:50,y:30+e.length*9%50}]);
 const drag=(i,ev)=>{ev.preventDefault();const r=box.current.getBoundingClientRect();const mv=e=>setEls(L=>L.map((el,k)=>k===i?{...el,x:Math.max(5,Math.min(95,(e.clientX-r.left)/r.width*100)),y:Math.max(5,Math.min(95,(e.clientY-r.top)/r.height*100))}:el));const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};addEventListener('pointermove',mv);addEventListener('pointerup',up)};
 const post=()=>{const video=media.kind==='video';if(!a.premium&&a.stories.filter(s=>s.u==='me'&&Date.now()-s.t<DAY).length>=3)return TG.confirm('오늘은 스토리를 3개까지 올릴 수 있어요. Premium 은 더 많이 올릴 수 있어요.',()=>TG.go('premium'),'Premium 보기');
  const id=TG.uid('s');TG.up(a=>a.stories.push({id,u:'me',t:Date.now(),kind:media.kind,src:media.src,poster:media.poster,bg:media.bg,cap,els,music,privacy:priv,who,pinned:pin,life,filter:fil,allow,views:[],seen:1}));TG.back();
  setTimeout(()=>TG.up(a=>{const s=a.stories.find(s=>s.id===id);if(s)s.views=(priv==='close'?a.close:priv==='selected'?who:['mj','hr','jh','sy'].filter(u=>priv!=='except'||!who.includes(u))).slice(0,4).map((u,i)=>({u,r:i<2?['❤️','🔥'][i]:undefined}))}),3000)};
 const pickWho=v=>TG.over('chooser',{title:v==='close'?'친한 친구':v==='except'?'제외할 사람':'볼 수 있는 사람',users:1,init:v==='close'?a.close:who,ok:L=>{if(v==='close')TG.up(a=>a.close=L);else setWho(L)}});
 if(!media)return html`<${TG.Page} title='새 스토리'><${TG.Grp}>
   <${TG.Row} ic='camera' col='#ff2d55' t='카메라로 찍기' s='사진·동영상' onClick=${()=>TG.over('camera',{ok:(src,v)=>setMedia({kind:v?'video':'photo',src})})}/>
   <${TG.Row} ic='upload' col='#2aabee' t='내 사진·동영상 올리기' onClick=${()=>TG.upload('image/*,video/*',(src,f)=>setMedia({kind:f.type.startsWith('video')?'video':'photo',src}))}/>
   <${TG.Row} ic='text-t' col='#af52de' t='글 스토리' onClick=${()=>setMedia({kind:'text',bg:BG[0],src:null})}/><//>
  <${TG.Grp} h='샘플에서 고르기'><div class='grid3'>${['1','4','6','10','13','15'].map(n=>html`<button key=${n} onClick=${()=>setMedia({kind:'photo',src:TG.M.X(n)})}><${Img} src=${TG.M.X(n)}/></button>`)}${[1,5,7].map(n=>html`<button key=${'v'+n} onClick=${()=>setMedia({kind:'video',src:TG.M.V(n)+'.mp4',poster:TG.M.V(n)+'.jpg'})}><${Img} src=${TG.M.V(n)+'.jpg'}/><small>▶</small></button>`)}</div><//><//>`;
 const tool=(ic,l,fn)=>html`<button onClick=${fn} title=${l}><${Ic} n=${ic} s=${22}/><span>${l}</span></button>`;
 return html`<div class='pg sedit'><header class='hd'><div class='hl'>${TG.H('caret-left','다시 고르기',()=>setMedia(null))}</div><div class='ht'><b>스토리 편집</b></div><div class='hr'>${TG.HT('올리기',post,media.kind==='text'&&!cap.trim())}</div></header>
  <div class='bd'><div class='canvas' ref=${box}>${media.kind==='video'?html`<${TG.Vid} src=${media.src} poster=${media.poster} autoPlay muted loop/>`:media.kind==='text'?html`<div class='stext' style=${{background:media.bg}}><textarea value=${cap} autoFocus placeholder='글을 입력하세요' onChange=${ev=>setCap(ev.target.value)}/></div>`:html`<${Img} src=${media.src} style=${{filter:fil}}/>`}<${Els} els=${els} onDown=${drag} onDel=${i=>setEls(els.filter((_,k)=>k!==i))}/>${music?html`<div class='sel-el e-music' style=${{left:'50%',top:'8%'}}>🎵 ${TG.TRACKS[music-1].t}</div>`:null}</div>
  ${els.length?html`<p class='ft center'>끌어서 옮기고, 두 번 눌러 지워요.</p>`:null}
  <div class='stools'>
   ${tool('text-t','글',()=>TG.ask('넣을 글','',v=>v&&add('text',v)))}
   ${tool('smiley-sticker','스티커',()=>TG.sheet('스티커',close=>html`<${TG.Panel} only='sticker' onSticker=${s=>{add('sticker',s);close()}}/>`))}
   ${tool('gif','GIF',()=>TG.sheet('GIF',close=>html`<${TG.Panel} only='gif' onGif=${g=>{add('gif',g);close()}}/>`))}
   ${tool('music-note','음악',()=>TG.pick('음악',[[null,'없음'],...TG.TRACKS.map(t=>[t.id,t.t,t.a])],music,setMusic))}
   ${tool('map-pin','위치',()=>TG.pick('위치 태그',['성수동','올림픽공원','한강공원','서울역'].map(x=>[x,x]),'',v=>add('loc',v)))}
   ${tool('at','멘션',()=>TG.pick('멘션',a.users.filter(u=>u.contact).map(u=>[u.user||u.first,TG.name(u.id)]),'',v=>add('men',v)))}
   ${tool('link','링크',()=>{if(!a.premium)return TG.confirm('스토리 링크는 Premium 기능이에요.',()=>TG.go('premium'),'Premium 보기');TG.ask('링크 주소','https://',v=>v&&add('link',v.replace(/^https?:\/\//,'')))})}
   ${media.kind==='photo'?tool('palette','필터',()=>TG.pick('필터',FIL,fil,setFil)):media.kind==='text'?tool('palette','배경',()=>setMedia({...media,bg:BG[(BG.indexOf(media.bg)+1)%BG.length]})):null}</div>
  ${media.kind!=='text'?html`<${TG.Grp}><input class='fld' value=${cap} placeholder='설명 추가…' onChange=${ev=>setCap(ev.target.value)}/><//>`:null}
  <${TG.Grp} h='누가 볼 수 있나요'>${PRIV.map(([v,l])=>html`<${TG.Row} key=${v} t=${l} s=${v==='close'?a.close.length+'명':(v==='selected'||v==='except')&&priv===v?who.length+'명':null} r=${priv===v?html`<${Ic} n='check' c='blue'/>`:null} onClick=${()=>{setPriv(v);if(v==='close'||v==='selected'||v==='except')pickWho(v)}}/>`)}<//>
  <${TG.Grp}><${TG.Tog} t='프로필에 남기기' s='끄면 시간이 지나면 보관함에만 남아요' v=${pin} set=${setPin}/><${TG.Tog} t='공유·캡처 허용' v=${allow} set=${setAllow}/><${TG.Row} t='보이는 시간' r=${life+'시간'} onClick=${()=>TG.pick('보이는 시간',[[6,'6시간'],[12,'12시간'],[24,'24시간'],[48,'48시간']],life,v=>{if(v!==24&&!a.premium)return TG.confirm('시간 바꾸기는 Premium 기능이에요.',()=>TG.go('premium'),'Premium 보기');setLife(v)})}/><//></div></div>`};
/* 프로필·보관함 */
TG.StoryGrid=({u})=>{const a=TG.A(),self=u==='me';const[al,setAl]=useState('all');const L=a.stories.filter(s=>s.u===u&&(s.pinned||(!self&&live(s)))&&(al==='all'||(a.albums.find(q=>q.id===al)||{ids:[]}).ids.includes(s.id))).sort((x,y)=>y.t-x.t);
 const open=i=>TG.over('story',{ids:L.map(s=>s.id),i});
 return html`<div>${self?html`<div class='chips'>${[{id:'all',name:'모두'},...a.albums].map(x=>html`<button key=${x.id} class=${al===x.id?'on':''} onClick=${()=>setAl(x.id)}>${x.name}</button>`)}<button onClick=${()=>TG.ask('새 앨범 이름','',v=>v&&TG.up(a=>a.albums.push({id:TG.uid('al'),name:v,ids:[]})))}>＋ 앨범</button></div>`:null}
  <div class='grid3 tall'>${L.map((s,i)=>html`<button key=${s.id} onClick=${()=>open(i)}>${s.kind==='text'?html`<span class='stext' style=${{background:s.bg}}>${s.cap}</span>`:html`<${Img} src=${s.kind==='video'?s.poster||s.src:s.src}/>`}<small>👁 ${(s.views||[]).length}</small></button>`)}</div>
  ${!L.length?html`<p class='pad mut center'>${self?'프로필에 올린 스토리가 없어요. 스토리 메뉴의 「프로필에 올리기」를 눌러 보세요.':'게시물이 없어요.'}</p>`:null}
  ${self?html`<${TG.Grp}><${TG.Row} ic='plus-circle' blue t='스토리 올리기' onClick=${()=>TG.go('storyedit')}/><${TG.Row} ic='tray' blue t='스토리 보관함' onClick=${()=>TG.go('storyarch')}/><//>`:null}</div>`};
TG.StoryArchive=()=>{const L=TG.A().stories.filter(s=>s.u==='me').sort((a,b)=>b.t-a.t),hid=TG.A().hidden||[];
 return html`<${TG.Page} title='스토리 보관함'><p class='ft'>올린 스토리는 나에게만 보이는 보관함에 남아요.</p><div class='grid3 tall'>${L.map((s,i)=>html`<button key=${s.id} onClick=${()=>TG.over('story',{ids:L.map(s=>s.id),i})}>${s.kind==='text'?html`<span class='stext' style=${{background:s.bg}}>${s.cap}</span>`:html`<${Img} src=${s.kind==='video'?s.poster||s.src:s.src}/>`}<small>${TG.day(s.t)}</small></button>`)}</div>
  ${hid.length?html`<${TG.Grp} h='숨긴 스토리'>${hid.map(u=>html`<${TG.Row} key=${u} av=${html`<${Av} id=${u} s=${38}/>`} t=${TG.name(u)} r='다시 보기' onClick=${()=>TG.up(a=>a.hidden=a.hidden.filter(x=>x!==u))}/>`)}<//>`:null}<//>`};
})();
