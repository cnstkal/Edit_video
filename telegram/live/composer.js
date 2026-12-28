/* 입력칸: 답장·수정, 멘션·봇 명령 고르기, 이모지·스티커·GIF 판, 첨부, 음성·영상 메시지, 예약·조용히 보내기 */
(function(){
const TG=window.TG,{html,Ic,Av,Img,T}=TG,{useState,useRef,useEffect}=React;
const EMO=[['표정','😀 😃 😄 😁 😆 😅 🤣 😂 🙂 😉 😊 😇 🥰 😍 🤩 😘 😋 😜 🤪 🤗 🤭 🤔 🤐 😐 😏 😒 🙄 😬 😌 😔 😪 😴 😷 🤒 🥵 🥶 🥴 🤯 🤠 🥳 😎 🤓 😕 😟 🙁 😮 😯 😲 😳 🥺 🥹 😨 😰 😢 😭 😱 😖 😣 😞 😤 😡 🤬 😈 💀'],['손·사람','👋 🤚 ✋ 👌 🤌 🤏 ✌️ 🤞 🫰 🤟 🤘 🤙 👈 👉 👆 👇 👍 👎 ✊ 👊 👏 🙌 🫶 👐 🤝 🙏 💪 👀 🧑 👶 👧 👦 👩 👨 🧓 🙋 🙇 🤦 🤷'],['동물·자연','🐶 🐱 🐭 🐹 🐰 🦊 🐻 🐼 🐨 🐯 🦁 🐮 🐷 🐸 🐵 🐔 🐧 🐦 🐤 🦆 🦉 🐺 🐴 🦄 🐝 🦋 🐢 🐍 🐙 🐬 🐳 🌵 🎄 🌲 🌳 🌷 🌹 🌻 🌸 🍀 🍁 🌙 ⭐ 🔥 ❄️ ☀️ 🌧 🌈'],['음식','🍏 🍎 🍊 🍋 🍌 🍉 🍇 🍓 🍒 🍑 🥝 🍅 🥑 🌽 🥕 🍞 🥐 🧀 🍳 🥞 🍗 🍔 🍟 🍕 🌭 🥪 🌮 🍜 🍲 🍣 🍱 🍚 🍙 🍦 🍰 🎂 🍫 🍩 🍪 ☕ 🍵 🧋 🍺 🍻 🥂 🍷'],['활동·사물','⚽ 🏀 🏈 ⚾ 🎾 🏐 🎱 🏓 🏸 🥊 ⛳ 🎣 🏂 🏋️ 🚴 🎮 🎲 🎯 🎳 🎤 🎧 🎸 🎹 🎬 🎨 🚗 🚌 🚲 ✈️ 🚀 🏠 🏫 ⌚ 📱 💻 📷 💡 📚 ✏️ 📌 📎 🎁 🎈 🎉 🎊 💌'],['기호','❤️ 🧡 💛 💚 💙 💜 🖤 🤍 💔 ❣️ 💕 💞 💓 💗 💖 💘 💝 ✅ ❌ ❓ ❗ 💯 🔔 🔕 🎵 ♻️ ⚠️ 🚫 🔒 🔓 ➕ ➖ ✨ 💥 💫 💦 💨 🕐 🆗 🆕']];
const KEY={'웃':'😀 😂 🤣 🙂 😄','하트':'❤️ 🧡 💛 💚 💙 💜 💕 🥰 😍','사랑':'❤️ 🥰 😘 😍','눈물':'😢 😭 🥹','화':'😡 🤬 😤','좋':'👍 👌 💯 🥰','박수':'👏','축하':'🎉 🎊 🥳 🎂','불':'🔥','별':'⭐ ✨ 🤩','개':'🐶','강아지':'🐶','고양이':'🐱','커피':'☕','케이크':'🎂 🍰','음악':'🎵 🎧 🎤','눈':'❄️ ⛄ 👀','잠':'😴 😪 🌙','밥':'🍚 🍜 🍙','비':'🌧','선물':'🎁','인사':'👋 🙇','기도':'🙏'};
TG.EMO=EMO;
TG.packSheet=(pid,sent)=>{const p=TG.PACKS.find(x=>x.id===pid);TG.sheet(p.name,()=>{const a=TG.A(),has=a.packs.includes(pid);return html`<div class='pack'><div class='stks'>${p.e.map((e,i)=>html`<${TG.Svg} key=${i} h=${TG.sticker(pid+':'+i)} onClick=${ev=>{const s=pid+':'+i;TG.menu(ev,[{ic:'star',t:a.fav.includes(s)?'즐겨찾기 해제':'즐겨찾기에 담기',fn:()=>TG.up(a=>a.fav=a.fav.includes(s)?a.fav.filter(x=>x!==s):[s,...a.fav])}])}}/>`)}</div>
  <${TG.Btn} kind=${has?'ghost':''} onClick=${()=>{if(!has&&p.prem&&!a.premium){TG.confirm('이 스티커 팩은 Premium 전용이에요.',()=>TG.go('premium'),'Premium 보기');return}TG.up(a=>a.packs=has?a.packs.filter(x=>x!==pid):[...a.packs,pid])}}>${has?'팩 빼기':'스티커 팩 더하기'}<//></div>`})};
const usePick=(k,v)=>TG.up(a=>a[k]=[v,...a[k].filter(x=>x!==v)].slice(0,24));
TG.Panel=({onEmoji,onSticker,onGif,only,onDelete})=>{const a=TG.A();const[tab,setTab]=useState(only||TG.U.panelTab||'emoji'),[q,setQ]=useState('');const t=v=>{TG.U.panelTab=v;setTab(v);setQ('')};
 const hit=q?Object.entries(KEY).filter(([k])=>k.includes(q)||q.includes(k)).flatMap(([,v])=>v.split(' ')):null;
 const stk=(s,key)=>html`<${TG.Svg} key=${key||s} h=${TG.sticker(s)} onClick=${()=>{const p=TG.PACKS.find(x=>x.id===s.split(':')[0]);if(p.prem&&!a.premium)return TG.confirm('Premium 스티커예요.',()=>TG.go('premium'),'Premium 보기');usePick('recentS',s);onSticker(s)}}/>`;
 return html`<div class='panel2'>
  <div class='pscroll'><${TG.Search} v=${q} set=${setQ} ph=${tab==='emoji'?'이모지 검색':tab==='sticker'?'스티커 검색 (이모지·팩 이름)':'GIF 검색'}/>
  ${tab==='emoji'?html`${hit?html`<div class='emos'>${[...new Set(hit)].map(e=>html`<button key=${e} onClick=${()=>{usePick('recentE',e);onEmoji(e)}}>${e}</button>`)}${!hit.length?html`<p class='pad'>찾는 이모지가 없어요.</p>`:null}</div>`:html`
    <h5>최근 사용</h5><div class='emos'>${a.recentE.map(e=>html`<button key=${e} onClick=${()=>onEmoji(e)}>${e}</button>`)}</div>
    <h5>커스텀 이모지 ${a.premium?'':html`<button class='chip' onClick=${()=>TG.go('premium')}>Premium</button>`}</h5><div class='emos cus'>${TG.CEMOJI.map(s=>html`<${TG.Svg} key=${s} h=${TG.sticker(s)} onClick=${()=>{if(!a.premium)return TG.confirm('커스텀 이모지는 Premium 기능이에요.',()=>TG.go('premium'),'Premium 보기');onSticker(s)}}/>`)}</div>
    ${EMO.map(([n,l])=>html`<h5 key=${n}>${n}</h5><div key=${n+'l'} class='emos'>${l.split(' ').map(e=>html`<button key=${e} onClick=${()=>{usePick('recentE',e);onEmoji(e)}}>${e}</button>`)}</div>`)}`}`
  :tab==='sticker'?q?html`<div class='stks'>${TG.PACKS.flatMap(p=>p.e.map((e,i)=>({s:p.id+':'+i,e,n:p.name}))).filter(x=>x.e.includes(q)||x.n.includes(q)).map(x=>stk(x.s))}</div>`:html`
    ${a.fav.length?html`<h5>★ 즐겨찾기</h5><div class='stks'>${a.fav.map(s=>stk(s))}</div>`:null}
    ${a.recentS.length?html`<h5>최근 사용</h5><div class='stks'>${a.recentS.slice(0,8).map(s=>stk(s))}</div>`:null}
    ${TG.PACKS.filter(p=>a.packs.includes(p.id)).map(p=>html`<h5 key=${p.id} onClick=${()=>TG.packSheet(p.id)}>${p.name} ›</h5><div key=${p.id+'l'} class='stks'>${p.e.map((e,i)=>stk(p.id+':'+i))}</div>`)}
    <h5>인기 스티커 팩</h5>${TG.PACKS.filter(p=>!a.packs.includes(p.id)).map(p=>html`<div key=${p.id} class='trend' onClick=${()=>TG.packSheet(p.id)}><b>${p.name}</b><span class='chip'>보기</span><div>${[0,1,2,3].map(i=>html`<${TG.Svg} key=${i} h=${TG.sticker(p.id+':'+i)}/>`)}</div></div>`)}`
  :html`${!q&&a.recentG.length?html`<h5>최근 사용</h5><div class='gifs'>${a.recentG.map(g=>html`<${TG.Svg} key=${g} h=${TG.gif(g)} onClick=${()=>onGif(g)}/>`)}</div>`:null}<h5>${q?'검색 결과':'인기 GIF'}</h5><div class='gifs'>${TG.GIFS.filter(g=>!q||g.tags.includes(q)).map(g=>html`<${TG.Svg} key=${g.id} h=${TG.gif(g.id)} onClick=${()=>{usePick('recentG',g.id);onGif(g.id)}}/>`)}</div>`}
  </div>
  ${only?null:html`<div class='ptabs'><${TG.Seg} v=${tab} set=${t} items=${[['gif','GIF'],['sticker','스티커'],['emoji','이모지']]}/>${onDelete?TG.H('backspace','지우기',onDelete):null}</div>`}</div>`};

/* 예약 시각 고르기 */
TG.schedule=cb=>TG.sheet('메시지 예약',close=>{const at=ms=>{close();cb(Date.now()+ms)};const h9=new Date();h9.setDate(h9.getDate()+1);h9.setHours(9,0,0,0);const z=x=>String(x).padStart(2,'0'),d=new Date(Date.now()+36e5);
 return html`<${TG.Grp} f='예약한 메시지는 이 화면이 열려 있을 때 정해진 시각에 보내져요.'><${TG.Row} ic='clock' t='10초 뒤 (시험)' onClick=${()=>at(1e4)}/><${TG.Row} ic='clock' t='1시간 뒤' onClick=${()=>at(36e5)}/><${TG.Row} ic='sun' t='내일 오전 9시' onClick=${()=>at(h9-Date.now())}/><label class='row'><span class='rm'><b>직접 고르기</b></span><input type='datetime-local' defaultValue=${d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())+'T'+z(d.getHours())+':'+z(d.getMinutes())} onChange=${ev=>{const t=new Date(ev.target.value)-Date.now();if(t>0)ev.target.dataset.v=t}}/></label><${TG.Row} blue t='고른 시각에 예약' onClick=${ev=>{const i=ev.currentTarget.parentNode.querySelector('input');const t=new Date(i.value)-Date.now();if(t>0)at(t);else TG.alert('앞으로의 시각을 골라 주세요.')}}/><//>`},{small:1});

TG.sendFiles=async(cid,files,topic)=>{const imgs=[];for(const f of files){const k=await TG.putFile(f);if(f.type.startsWith('image/'))imgs.push(k);else if(f.type.startsWith('video/'))TG.send(cid,{k:'video',src:k,dur:10,topic});else TG.send(cid,{k:'file',name:f.name,size:TG.size(f.size),src:k,topic})}
 if(imgs.length===1)TG.send(cid,{k:'photo',src:imgs[0],topic});else if(imgs.length)TG.send(cid,{k:'album',srcs:imgs,topic})};
const attach=(c,topic,done,ev)=>TG.sheet('첨부',close=>html`<${Attach} c=${c} topic=${topic} close=${()=>{close();done()}}/>`,{attach:1,x:ev.clientX,y:ev.clientY});
const GAL=['1','3','5','7','9','11','13','14','16','17'];
const Attach=({c,topic,close})=>{const[tab,setTab]=useState('gal'),[pick,setPick]=useState([]),[cap,setCap]=useState(''),[opt,setOpt]=useState('');const a=TG.A();
 const send=(part)=>{TG.send(c.id,Object.assign({topic},part));close()};
 const can=c.type!=='g'||TG.isAdmin(c)||c.perms.media;
 const gal=[...GAL.map(n=>TG.M.X(n)),'v1','v4','v6'];
 const sendGal=()=>{const ph=pick.filter(x=>x[0]!=='v'),vd=pick.filter(x=>x[0]==='v');const o=opt==='once'?{once:1,spoil:1}:opt==='spoil'?{spoil:1}:{};vd.forEach(v=>send(Object.assign({k:'video',src:TG.M.V(v[1])+'.mp4',poster:TG.M.V(v[1])+'.jpg',dur:12,x:ph.length?'':cap},o)));if(ph.length===1)send(Object.assign({k:'photo',src:ph[0],x:cap},o));else if(ph.length)send(Object.assign({k:'album',srcs:ph,x:cap},o))};
 const tabs=[['gal','image','갤러리'],['file','file','파일'],['loc','map-pin','위치'],['contact','user','연락처'],c.type!=='u'&&c.type!=='s'&&['poll','chart-bar-horizontal','투표'],(c.type==='g'||c.type==='c'||c.type==='saved')&&['check','list-checks','체크리스트'],['music','music-note','음악'],c.type==='u'&&['gift','gift','선물']].filter(Boolean);
 if(!can)return html`<${TG.Empty} e='🚫' t='이 그룹은 미디어를 보낼 수 없어요'/>`;
 return html`<div class='attach'><div class='abody'>
  ${tab==='gal'?html`<div class='gal'><button class='cam' onClick=${()=>{close();TG.over('camera',{mode:'photo',ok:(k,video)=>TG.send(c.id,video?{k:'video',src:k,dur:6,topic}:{k:'photo',src:k,topic})})}}><${Ic} n='camera' f s=${30}/>카메라</button><button class='cam' onClick=${()=>TG.file('image/*,video/*',f=>{close();TG.sendFiles(c.id,f,topic)},1)}><${Ic} n='upload' s=${30}/>내 파일</button>
    ${gal.map(g=>{const i=pick.indexOf(g);return html`<button key=${g} class=${i>=0?'on':''} onClick=${()=>setPick(i>=0?pick.filter(x=>x!==g):[...pick,g])}><${Img} src=${g[0]==='v'?TG.M.V(g[1])+'.jpg':g}/>${g[0]==='v'?html`<small>0:12</small>`:null}<em>${i>=0?i+1:''}</em></button>`})}</div>`
  :tab==='file'?html`<${TG.Grp}><${TG.Row} ic='upload' col='#2aabee' t='기기에서 파일 고르기' onClick=${()=>TG.file('*/*',f=>{close();TG.sendFiles(c.id,f,topic)},1)}/>${[['회의록_1228.docx','36 KB'],['여행_일정표.pdf','412 KB'],['playlist.txt','2 KB'],['design_v2.zip','8.4 MB']].map(([n,s])=>html`<${TG.Row} key=${n} ic='file' col='#8e8e93' t=${n} s=${s+' · 샘플 파일'} onClick=${()=>send({k:'file',name:n,size:s})}/>`)}<//>`
  :tab==='loc'?html`<div><${TG.Svg} class='bigmap' h=${TG.mapArt()}/><${TG.Grp} f='실제 위치를 읽지 않아요. 모두 샘플 위치예요.'><${TG.Row} ic='navigation-arrow' col='#2aabee' t='내 현재 위치 보내기' s='서울 성동구 (샘플)' onClick=${()=>send({k:'loc',place:'내 위치',addr:'서울 성동구 (샘플)'})}/><${TG.Row} ic='broadcast' col='#34c759' t='실시간 위치 공유' s='15분 동안 (연습용)' onClick=${()=>send({k:'loc',place:'이동 중',addr:'15분 동안 공유 (샘플)',live:1})}/>${['성수 카페거리','올림픽공원','서울역'].map(p=>html`<${TG.Row} key=${p} ic='map-pin' col='#ff9500' t=${p} onClick=${()=>send({k:'loc',place:p})}/>`)}<//></div>`
  :tab==='contact'?html`<${TG.Grp}>${a.users.filter(u=>u.contact).map(u=>html`<${TG.Row} key=${u.id} av=${html`<${Av} id=${u.id} s=${40}/>`} t=${TG.name(u.id)} s=${u.phone} onClick=${()=>send({k:'contact',cid:u.id})}/>`)}<//>`
  :tab==='poll'?html`<${TG.PollForm} c=${c} send=${send}/>`
  :tab==='check'?html`<${TG.CheckForm} c=${c} send=${send}/>`
  :tab==='music'?html`<${TG.Grp} f='직접 만든 샘플 음원이에요.'>${TG.TRACKS.map(t=>html`<${TG.Row} key=${t.id} ic='music-note' col='#ff2d55' t=${t.t} s=${t.a} onClick=${()=>send({k:'audio',track:t.id})}/>`)}<//>`
  :html`<${TG.Grp}><${TG.Row} ic='gift' col='#ff9500' t='선물 상점 열기' onClick=${()=>{close();TG.go('giftshop',{to:c.peer})}}/><//>`}
  </div>
  ${tab==='gal'&&pick.length?html`<div class='capbar'><button class='chip' onClick=${()=>TG.pick('보내기 방식',[['','그대로'],['spoil','스포일러로 가리기'],['once','한 번만 보기']],opt,setOpt)}>${opt==='once'?'1️⃣':opt==='spoil'?'🌫':'⋯'}</button><input value=${cap} placeholder='설명 추가…' onChange=${ev=>setCap(ev.target.value)}/><button class='sendb' aria-label='보내기' onClick=${sendGal}><${Ic} n='arrow-up' s=${20}/><em>${pick.length}</em></button></div>`
  :html`<nav class='atabs'>${tabs.map(([k,i,l])=>html`<button key=${k} class=${tab===k?'on':''} onClick=${()=>setTab(k)}><${Ic} n=${i} f=${tab===k} s=${22}/><span>${l}</span></button>`)}</nav>`}</div>`};
TG.PollForm=({send,c})=>{const[q,setQ]=useState(''),[o,setO]=useState(['','']),[multi,setM]=useState(0),[anon,setA]=useState(1),[quiz,setZ]=useState(0),[right,setR]=useState(0);const ok=q.trim()&&o.filter(x=>x.trim()).length>=2;
 return html`<div><${TG.Grp} h='질문'><input class='fld' value=${q} placeholder='무엇을 물어볼까요?' onChange=${ev=>setQ(ev.target.value)}/><//><${TG.Grp} h=${quiz?'선택지 (정답에 표시)':'선택지'}>${o.map((v,i)=>html`<div key=${i} class='frow'>${quiz?html`<button class=${'ck'+(right===i?' on':'')} onClick=${()=>setR(i)} aria-label='정답'><${Ic} n='check' s=${14}/></button>`:null}<input class='fld' value=${v} placeholder=${'선택지 '+(i+1)} onChange=${ev=>{const n=o.slice();n[i]=ev.target.value;if(i===n.length-1&&ev.target.value&&n.length<10)n.push('');setO(n)}}/></div>`)}<//>
 <${TG.Grp}>${c.type!=='c'?html`<${TG.Tog} t='익명 투표' v=${anon} set=${setA}/>`:null}<${TG.Tog} t='여러 개 선택' v=${multi} set=${v=>{setM(v);if(v)setZ(0)}}/><${TG.Tog} t='퀴즈 모드' v=${quiz} set=${v=>{setZ(v);if(v)setM(0)}}/><//>
 <${TG.Btn} disabled=${!ok} onClick=${()=>{const opts=o.filter(x=>x.trim());send(c.type==='c'?{k:'poll',q,opts:opts.map(t=>({t,n:0})),total:0,multi,quiz,right}:{k:'poll',q,opts:opts.map(t=>({t,v:[]})),multi,quiz,right,anon})}}>투표 보내기<//></div>`};
TG.CheckForm=({send})=>{const[q,setQ]=useState(''),[o,setO]=useState(['']),[oth,setOth]=useState(1);const items=o.filter(x=>x.trim());
 return html`<div><${TG.Grp} h='제목'><input class='fld' value=${q} placeholder='할 일 목록 이름' onChange=${ev=>setQ(ev.target.value)}/><//><${TG.Grp} h='항목'>${o.map((v,i)=>html`<input key=${i} class='fld' value=${v} placeholder='항목' onChange=${ev=>{const n=o.slice();n[i]=ev.target.value;if(i===n.length-1&&ev.target.value)n.push('');setO(n)}}/>`)}<//><${TG.Grp}><${TG.Tog} t='다른 사람도 표시·추가' v=${oth} set=${setOth}/><//><${TG.Btn} disabled=${!q.trim()||!items.length} onClick=${()=>send({k:'check',q,items:items.map(t=>({t})),others:oth})}>체크리스트 보내기<//></div>`};

TG.Composer=({c,topic,post,reply,setReply,edit,setEdit,lastMine})=>{
 const[v,setV]=useState(c.draft&&!post?c.draft:''),[panel,setPanel]=useState(false),[rec,setRec]=useState(null),[mode,setMode]=useState('mic'),[tick,setTick]=useState(0);const ta=useRef(),R=useRef({});const vr=useRef(v);vr.current=v;
 useEffect(()=>{if(edit){setV(edit.x||'');ta.current&&ta.current.focus()}},[edit]);
 useEffect(()=>{if(reply&&ta.current)ta.current.focus()},[reply]);
 useEffect(()=>()=>{const d=vr.current;if(!post&&d!==(c.draft||'')){c.draft=d;TG.save();TG.emit()}},[]);
 useEffect(()=>{const el=ta.current;if(el){el.style.height='auto';el.style.height=Math.min(120,el.scrollHeight)+'px'}},[v]);
 useEffect(()=>{if(!rec)return;const i=setInterval(()=>setTick(n=>n+1),200);return()=>clearInterval(i)},[!!rec]);
 const slow=c.slow&&!TG.isAdmin(c);
 const send=o=>{const x=vr.current.trim();if(!x)return;
  if(edit){TG.up(()=>{edit.x=x;edit.edited=1});setEdit(null);setV('');return}
  if(post){TG.up(()=>post.comments.push({id:TG.uid('c'),f:'me',x,t:Date.now(),reply:reply&&reply!==post?reply.id:null}));setReply(null);setV('');return}
  if(slow&&c.slowAt>Date.now())return TG.alert('슬로 모드: '+Math.ceil((c.slowAt-Date.now())/1000)+'초 뒤에 보낼 수 있어요.');
  if(slow)c.slowAt=Date.now()+c.slow*1000;
  if(x.length>4096)return TG.alert('메시지는 4096자까지예요.');
  setV('');vr.current='';TG.send(c.id,Object.assign({x,topic,reply:reply&&reply.id},/(^|\s)@나(\s|$)/.test(x)?{men:1}:{}),o);setReply(null)};
 const sendMenu=ev=>{if(!v.trim()||edit||post)return;TG.menu(ev,[{ic:'bell-slash',t:'소리 없이 보내기',fn:()=>send({silent:1})},c.type!=='s'&&{ic:'calendar',t:c.type==='saved'?'알림 예약':'예약 보내기',fn:()=>TG.schedule(t=>send({sched:t}))},c.type==='u'&&TG.user(c.peer).seen!==0&&{ic:'clock',t:'온라인일 때 보내기',fn:()=>send({sched:Date.now()+2e4})}])};
 const stop=cancel=>{const r=rec;if(!r)return;setRec(null);const dur=Math.max(1,Math.round((Date.now()-r.t)/1000)),X=R.current;
  const done=async()=>{X.stream&&X.stream.getTracks().forEach(t=>t.stop());X.stream=null;if(cancel)return;let src=null;if(X.chunks&&X.chunks.length)src=await TG.putFile(new Blob(X.chunks,{type:X.mr.mimeType}));
   TG.send(c.id,r.mode==='mic'?{k:'voice',dur,src,topic,reply:reply&&reply.id}:{k:'round',dur,src:src||TG.M.V(2)+'.mp4',poster:TG.M.V(2)+'.jpg',topic,reply:reply&&reply.id});setReply(null)};
  if(X.mr&&X.mr.state!=='inactive'){X.mr.onstop=done;X.mr.stop()}else done()};
 const start=async()=>{if(c.type==='g'&&!TG.isAdmin(c)&&!c.perms.media)return TG.alert('이 그룹은 미디어를 보낼 수 없어요.');setRec({t:Date.now(),mode});R.current={chunks:[]};
  try{const s=await navigator.mediaDevices.getUserMedia(mode==='mic'?{audio:true}:{audio:true,video:{facingMode:'user',width:360,height:360}});const X=R.current;X.stream=s;X.mr=new MediaRecorder(s);X.mr.ondataavailable=e=>e.data.size&&X.chunks.push(e.data);X.mr.start(250);setTick(n=>n+1)}catch(e){R.current.sample=1;setTick(n=>n+1)}};
 const cmds=(c.type==='b')&&/^\/\w*$/.test(v)?TG.commands(c.peer).filter(x=>('/'+x[0]).startsWith(v)):null;
 const at=c.type==='g'&&v.match(/@([\p{L}\p{N}_]*)$/u);
 const ment=at?c.members.filter(m=>m.id!=='me').map(m=>TG.user(m.id)).filter(u=>(u.user+u.first).toLowerCase().includes(at[1].toLowerCase())):null;
 const ins=e=>{const el=ta.current,s=el?el.selectionStart:v.length,n=v.slice(0,s)+e+v.slice(s);setV(n)};
 const bot=c.type==='b';
 return html`<footer class='comp'>
  ${cmds&&cmds.length?html`<div class='pop'>${cmds.map(([k,d])=>html`<button key=${k} onClick=${()=>{setV('');TG.send(c.id,{x:'/'+k})}}><b>/${k}</b><span>${d}</span></button>`)}</div>`:null}
  ${ment&&ment.length?html`<div class='pop'>${ment.map(u=>html`<button key=${u.id} onClick=${()=>{setV(v.slice(0,at.index)+'@'+(u.user||u.first)+' ');ta.current.focus()}}><${Av} id=${u.id} s=${28}/><b>${TG.name(u.id)}</b><span>${u.user?'@'+u.user:''}</span></button>`)}</div>`:null}
  ${reply||edit?html`<div class='repbar'><${Ic} n=${edit?'pencil-simple':'arrow-bend-up-left'} c='blue' s=${22}/><div><b>${edit?'메시지 수정':(reply.f==='me'?'나':reply.f==='ch'?c.title:TG.name(reply.f))+' 님에게 답장'}</b><span>${TG.preview(edit||reply)}</span></div><button aria-label='취소' onClick=${()=>{if(edit){setEdit(null);setV('')}else setReply(null)}}><${Ic} n='x' s=${18}/></button></div>`:null}
  ${rec?html`<div class='cin rec'>${rec.mode==='cam'?html`<div class='recround'>${R.current.stream?html`<video autoPlay muted playsInline ref=${el=>{if(el&&el.srcObject!==R.current.stream)el.srcObject=R.current.stream}}/>`:html`<${TG.Vid} src=${TG.M.V(2)+'.mp4'} autoPlay muted loop/>`}</div>`:null}<i class='dot'/><b>${TG.dur((Date.now()-rec.t)/1000)}</b><span>${R.current.sample?'마이크를 쓸 수 없어 샘플로 녹음해요':'녹음 중'}</span><button onClick=${()=>stop(1)}>취소</button><button class='sendb' aria-label='보내기' onClick=${()=>stop(0)}><${Ic} n='arrow-up' s=${22}/></button></div>`
  :html`<div class='cin'>
   ${post?null:bot?html`<button class='menubtn' onClick=${()=>setV(v?'':'/')}><${Ic} n='list' s=${18}/> 메뉴</button>`:html`<button class='gb' aria-label='첨부' onClick=${ev=>attach(c,topic,()=>setPanel(false),ev)}><${Ic} n='paperclip' s=${23}/></button>`}
   <div class='ibox'><textarea ref=${ta} rows='1' value=${v} placeholder=${post?'댓글':c.type==='c'?(c.mute?'조용히 게시':'게시하기'):c.type==='s'?'비밀 메시지':T('메시지')} onFocus=${()=>setPanel(false)} onChange=${ev=>setV(ev.target.value)}
     onPaste=${ev=>{const f=[...ev.clipboardData.files];if(f.length){ev.preventDefault();TG.sendFiles(c.id,f,topic)}}}
     onKeyDown=${ev=>{if(ev.nativeEvent.isComposing)return;if(ev.key==='Enter'&&!ev.shiftKey&&window.PCW&&TG.A().set.enter){ev.preventDefault();send()}else if(ev.key==='Enter'&&(ev.ctrlKey||ev.metaKey)){ev.preventDefault();send()}else if(ev.key==='ArrowUp'&&!v&&window.PCW){const m=lastMine();if(m){ev.preventDefault();setEdit(m)}}else if(ev.key==='Escape'&&(edit||reply)){ev.stopPropagation();setEdit(null);setReply(null);if(edit)setV('')}}}/>
    ${c.type==='s'&&c.ttl?html`<button class='chip' onClick=${()=>TG.ttlPick(c)}>⏱ ${c.ttl<60?c.ttl+'초':c.ttl/60+'분'}</button>`:null}
    <button class='gb' aria-label='스티커·이모지' onClick=${()=>{setPanel(!panel);if(!panel&&ta.current)ta.current.blur()}}><${Ic} n=${panel?'keyboard':'smiley-sticker'} s=${23}/></button></div>
   ${v.trim()||edit||post?html`<button class='sendb' aria-label='보내기' ...${TG.press(sendMenu)} onClick=${()=>send()}><${Ic} n=${edit?'check':'arrow-up'} s=${22}/></button>`
    :html`<button class='gb mic' aria-label=${mode==='mic'?'음성 메시지':'영상 메시지'} title='누르면 녹음, 오른쪽 누르기·길게 누르기로 음성/영상 바꾸기' ...${TG.press(()=>setMode(mode==='mic'?'cam':'mic'))} onClick=${start}><${Ic} n=${mode==='mic'?'microphone':'camera'} s=${24}/></button>`}
  </div>`}
  ${panel&&!rec?html`<${TG.Panel} onEmoji=${ins} onDelete=${()=>setV([...v].slice(0,-1).join(''))} onSticker=${s=>{if(post)return;TG.send(c.id,{k:'sticker',s,topic,reply:reply&&reply.id});setReply(null);setPanel(false)}} onGif=${g=>{if(post)return;TG.send(c.id,{k:'gif',g,topic,reply:reply&&reply.id});setReply(null);setPanel(false)}}/>`:null}
 </footer>`};
TG.ttlPick=c=>TG.pick('자동 삭제',(c.type==='s'?[[0,'끄기'],[5,'5초'],[15,'15초'],[60,'1분'],[3600,'1시간'],[86400,'1일'],[604800,'1주']]:[[0,'끄기'],[86400,'1일 뒤'],[604800,'1주 뒤'],[2592000,'1달 뒤']]),c.ttl||0,v=>{TG.up(()=>c.ttl=v);TG.sys(c.id,v?'자동 삭제 타이머를 '+(v<60?v+'초':v<3600?v/60+'분':v<86400?v/3600+'시간':v/86400+'일')+'로 설정했어요':'자동 삭제 타이머를 껐어요')});
})();
