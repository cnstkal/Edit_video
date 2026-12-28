/* 통화: 1:1 음성·영상(발신·수신·연결·기록), 그룹 통화. 실제 연결은 없는 가상 화면 */
(function(){
const TG=window.TG,{html,Ic,Av,Img,T}=TG,{useState,useRef,useEffect}=React;
TG.startCall=(uid,video,incoming)=>{if(TG.blocked(uid))return TG.alert('차단한 사용자에게는 전화할 수 없어요.');if(TG.user(uid).bot)return TG.alert('봇에게는 전화할 수 없어요.');if(TG.U.over.some(o=>o.n==='call'||o.n==='gcall'))return TG.alert('이미 통화 중이에요.');TG.over('call',{uid,video:!!video,incoming:!!incoming})};
TG.startGroupCall=cid=>{if(TG.U.over.some(o=>o.n==='call'||o.n==='gcall'))return TG.alert('이미 통화 중이에요.');TG.over('gcall',{cid})};
const useCam=(on,face)=>{const[s,set]=useState(null);useEffect(()=>{if(!on||!navigator.mediaDevices){set(null);return}let x,off=0;navigator.mediaDevices.getUserMedia({video:{facingMode:face}}).then(v=>{if(off)return v.getTracks().forEach(t=>t.stop());x=v;set(v)}).catch(()=>set(null));return()=>{off=1;x&&x.getTracks().forEach(t=>t.stop());set(null)}},[on,face]);return s};
const Self=({stream,face,share})=>stream?html`<video autoPlay muted playsInline style=${{transform:face==='user'&&!share?'scaleX(-1)':''}} ref=${el=>{if(el&&el.srcObject!==stream)el.srcObject=stream}}/>`:html`<div class='nocam'><${Av} id='me' s=${56}/><small>샘플 화면</small></div>`;
const cbtn=(ic,label,fn,cls)=>html`<div class='cb'><button class=${cls||''} aria-label=${label} onClick=${fn}><${Ic} n=${ic} f s=${26}/></button><span>${label}</span></div>`;
const EMOJI=[['🐳','🎸','🍋','🚀'],['🦊','⛄','🎁','🌵'],['🍩','🔑','🐝','⚓'],['🎈','🦉','🍉','💎']];
TG.CallView=({o,close})=>{const[st,setSt]=useState(o.incoming?'ring-in':'request'),[mute,setMute]=useState(false),[spk,setSpk]=useState(o.video),[cam,setCam]=useState(o.video),[face,setFace]=useState('user'),[t,setT]=useState(0),[rate,setRate]=useState(0),[stars,setStars]=useState(0),[peerCam]=useState(o.video);
 const u=TG.user(o.uid),stream=useCam(cam&&st!=='ended'&&st!=='ring-in',face),log=useRef(0);
 useEffect(()=>{const steps={request:['ringing',900],ringing:['connecting',2600],connecting:['live',1200]};const n=steps[st];if(!n)return;const i=setTimeout(()=>setSt(n[0]),n[1]);return()=>clearTimeout(i)},[st]);
 useEffect(()=>{if(st!=='live')return;const i=setInterval(()=>setT(x=>x+1),1000);return()=>clearInterval(i)},[st]);
 useEffect(()=>{if(st!=='ring-in')return;const i=setTimeout(()=>end(1),20000);return()=>clearTimeout(i)},[st]);
 const record=miss=>{if(log.current)return;log.current=1;const video=cam||o.video,dir=o.incoming?'in':'out';TG.up(a=>a.calls.unshift({id:TG.uid('k'),u:o.uid,dir,video:video?1:0,t:Date.now(),dur:t,miss:miss?1:0}));const cid=TG.openUser(o.uid),c=TG.chat(cid);TG.up(()=>c.msgs.push({id:TG.uid('m'),f:dir==='out'?'me':o.uid,k:'call',x:'',dir,video:video?1:0,dur:t,miss:miss?1:0,t:Date.now(),st:'read'}))};
 const end=miss=>{record(miss);if(st==='live'){setSt('ended');setRate(-1)}else close()};
 const label={request:'요청 중…',ringing:'신호 가는 중…',connecting:'암호화 키 교환 중…','ring-in':(o.video?'영상통화':'음성통화')+' 수신 중…',live:TG.dur(t),ended:'통화 종료 · '+TG.dur(t)}[st];
 const keys=EMOJI[TG.hue(o.uid)%4];
 if(o.min)return html`<button class='callpill' onClick=${()=>{o.min=0;TG.emit()}}>📞 ${TG.name(o.uid)} · ${label} — 돌아가기</button>`;
 if(st==='ended')return html`<div class='call'><div class='cbg'/><${Av} id=${o.uid} s=${120}/><h2>${TG.name(o.uid)}</h2><p>${label}</p><div class='rate'><b>통화 품질은 어땠나요?</b><div>${[1,2,3,4,5].map(n=>html`<button key=${n} aria-label=${n+'점'} class=${stars>=n?'on':''} onClick=${()=>setStars(n)}>★</button>`)}</div></div><div class='crow'><button class='btn' onClick=${close}>${stars?'평가 보내기':'닫기'}</button></div></div>`;
 return html`<div class=${'call'+(o.video||cam?' video':'')}><div class='cbg'/>
  ${peerCam&&st==='live'?html`<div class='peer'><${TG.Vid} src=${TG.M.V(1+TG.hue(o.uid)%8)+'.mp4'} autoPlay muted loop/><small>샘플 영상</small></div>`:null}
  <header>${TG.H('caret-left','작게',()=>{o.min=1;TG.emit()})}<span class='chip'>🔒 종단간 암호화</span>${st==='live'?html`<button class='keys' onClick=${()=>TG.alert('이 이모지 '+keys.join(' ')+' 가 상대 화면과 같으면 통화가 안전하게 암호화된 거예요.')}>${keys.join('')}</button>`:html`<span/>`}</header>
  <div class='who'><${Av} id=${o.uid} s=${peerCam&&st==='live'?44:132}/><h2>${TG.name(o.uid)}</h2><p>${label}</p>${mute&&st==='live'?html`<small>내 마이크가 꺼져 있어요</small>`:null}</div>
  ${cam&&st!=='ring-in'?html`<div class=${'self'+(st==='live'&&peerCam?' pip':'')}><${Self} stream=${stream} face=${face}/></div>`:null}
  <div class='crow'>${st==='ring-in'?html`${cbtn('phone-disconnect','거절',()=>end(1),'end')}${cbtn('chat-circle','메시지',()=>{end(1);TG.go('chat',{id:TG.openUser(o.uid)})})}${cbtn('phone','받기',()=>setSt('connecting'),'acc')}`
   :html`${cam?cbtn('camera-rotate','전환',()=>setFace(face==='user'?'environment':'user')):cbtn(spk?'speaker-high':'speaker-low','스피커',()=>setSpk(!spk),spk?'on':'')}${cbtn('video-camera',cam?'카메라 끄기':'카메라',()=>setCam(!cam),cam?'on':'')}${cbtn(mute?'microphone':'microphone',mute?'음소거 해제':'음소거',()=>setMute(!mute),mute?'on':'')}${cbtn('phone-disconnect','종료',()=>end(st==='live'?0:1),'end')}`}</div></div>`};

TG.GroupCall=({o,close})=>{const c=o.cid&&TG.chat(o.cid);const init=c&&c.members?c.members.filter(m=>m.id!=='me').slice(0,6).map(m=>m.id):[];
 const[ppl,setP]=useState(init.slice(0,3)),[spk,setSpk]=useState(null),[mute,setMute]=useState(true),[cam,setCam]=useState(false),[share,setShare]=useState(null),[fly,setFly]=useState([]),[t,setT]=useState(0),[muted,setMuted]=useState({});
 const stream=useCam(cam,'user');const link=useRef('https://t.me/call/'+Math.random().toString(36).slice(2,10));
 useEffect(()=>{const i=setInterval(()=>{setT(x=>x+1);setP(p=>{const rest=init.filter(x=>!p.includes(x));if(rest.length&&Math.random()<.3)return[...p,rest[0]];setSpk(p.length&&Math.random()<.75?p[Math.random()*p.length|0]:null);return p})},1000);return()=>clearInterval(i)},[]);
 useEffect(()=>()=>{share&&share.getTracks&&share.getTracks().forEach(x=>x.stop())},[share]);
 const react=e=>{const k=TG.uid('r');setFly(f=>[...f,{k,e,x:10+Math.random()*80}]);setTimeout(()=>setFly(f=>f.filter(x=>x.k!==k)),2200)};
 const doShare=async()=>{if(share){setShare(null);return}try{const s=await navigator.mediaDevices.getDisplayMedia({video:true});s.getVideoTracks()[0].onended=()=>setShare(null);setShare(s)}catch(e){setShare('sample')}};
 const invite=()=>TG.over('chooser',{title:'통화에 초대',users:1,ok:L=>{setP(p=>[...new Set([...p,...L])])}});
 const leave=()=>{if(c&&TG.isAdmin(c))return TG.pick('통화',[['leave','나가기'],['end','모두의 통화 끝내기']],'',v=>{close();if(v==='end')TG.sys(o.cid,'그룹 통화가 끝났어요 ('+TG.dur(t)+')')});close()};
 if(o.min)return html`<button class='callpill' onClick=${()=>{o.min=0;TG.emit()}}>🎙 ${c?c.title:'통화'} · ${ppl.length+1}명 — 돌아가기</button>`;
 return html`<div class='call group'><div class='cbg'/><header>${TG.H('caret-left','작게',()=>{o.min=1;TG.emit()})}<div><b>${c?c.title:'링크 통화'}</b><small>${ppl.length+1}명 · ${TG.dur(t)}</small></div>${TG.H('user-plus','초대',invite)}</header>
  <div class='gtiles'>${share?html`<div class='tile wide'>${share==='sample'?html`<div class='share'>🖥<b>화면 공유 중 (샘플 화면)</b></div>`:html`<${Self} stream=${share} share=${1}/>`}<span>내 화면</span></div>`:null}${cam?html`<div class='tile'><${Self} stream=${stream} face='user'/><span>나</span></div>`:null}</div>
  <div class='plist'><button class='row' onClick=${()=>TG.copy(link.current)}><span class='ri'><${Ic} n='link'/></span><span class='rm'><b>통화 링크 복사</b><small>${link.current}</small></span></button>
   <div class='row'><${Av} id='me' s=${40}/><span class='rm'><b>${TG.name('me')} (나)</b><small>${mute?'음소거':'말하는 중'}</small></span><span class='rr'><${Ic} n=${mute?'microphone':'microphone'} f c=${mute?'red':'grn'}/></span></div>
   ${ppl.map(id=>html`<button key=${id} class=${'row'+(spk===id&&!muted[id]?' speaking':'')} onClick=${ev=>TG.menu(ev,[{ic:'speaker-slash',t:muted[id]?'소리 켜기':'음소거',fn:()=>setMuted({...muted,[id]:!muted[id]})},{ic:'user',t:'프로필',fn:()=>{o.min=1;TG.go('profile',{id})}},{ic:'user-minus',t:'통화에서 내보내기',danger:1,fn:()=>setP(ppl.filter(x=>x!==id))}])}><${Av} id=${id} s=${40}/><span class='rm'><b>${TG.name(id)}</b><small>${muted[id]?'음소거':spk===id?'말하는 중':'듣는 중'}</small></span><span class='rr'><${Ic} n='microphone' f c=${muted[id]?'red':spk===id?'grn':'mut'}/></span></button>`)}</div>
  <div class='reacts'>${['❤️','👍','🔥','😂','👏','🎉'].map(e=>html`<button key=${e} onClick=${()=>react(e)}>${e}</button>`)}</div>
  ${fly.map(f=>html`<i key=${f.k} class='floaty' style=${{left:f.x+'%'}}>${f.e}</i>`)}
  <div class='crow'>${cbtn('video-camera','카메라',()=>setCam(!cam),cam?'on':'')}${cbtn('screencast',share?'공유 중지':'화면 공유',doShare,share?'on':'')}${cbtn('microphone',mute?'음소거 중':'말하기',()=>setMute(!mute),'big '+(mute?'muted':'live'))}${cbtn('phone-disconnect','나가기',leave,'end')}</div></div>`};
})();
