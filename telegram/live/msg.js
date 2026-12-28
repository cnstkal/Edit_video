/* 말풍선 하나: 글·사진·동영상·파일·음성·영상 메시지·스티커·GIF·위치·연락처·투표·체크리스트·통화·선물·음악 */
(function(){
const TG=window.TG,{html,Ic,Av,Img}=TG,{useState,useRef,useEffect}=React;
/* 링크·멘션·해시태그·**굵게** */
TG.rich=x=>String(x||'').split(/(https?:\/\/\S+|@[\p{L}\p{N}_]+|#[\p{L}\p{N}_]+|\/[a-z]{2,}\b|\*\*[^*]+\*\*|__[^_]+__|\|\|[^|]+\|\|)/u).map((s,i)=>{if(!s)return null;if(i%2===0)return s;if(s[0]==='h')return html`<a key=${i} onClick=${ev=>{ev.stopPropagation();TG.openLink(s)}}>${s}</a>`;if(s[0]==='@')return html`<a key=${i} onClick=${ev=>{ev.stopPropagation();TG.mention(s.slice(1))}}>${s}</a>`;if(s[0]==='#')return html`<a key=${i} onClick=${ev=>{ev.stopPropagation();TG.go('search',{q:s,tab:'msg'})}}>${s}</a>`;if(s[0]==='/')return html`<a key=${i} onClick=${ev=>{ev.stopPropagation();const c=TG.U.cur&&TG.chat(TG.U.cur);if(c)TG.send(c.id,{x:s})}}>${s}</a>`;if(s[0]==='*')return html`<b key=${i}>${s.slice(2,-2)}</b>`;if(s[0]==='_')return html`<em key=${i}>${s.slice(2,-2)}</em>`;return html`<span key=${i} class='spoil' onClick=${ev=>{ev.stopPropagation();ev.currentTarget.classList.toggle('open')}}>${s.slice(2,-2)}</span>`});
TG.mention=n=>{const u=TG.A().users.find(u=>u.user===n||u.first===n);if(n==='나'||n===TG.A().me.user)return TG.go('profile',{id:'me'});if(u)return TG.go('profile',{id:u.id});const c=TG.A().chats.find(c=>c.user===n);if(c)return TG.go('chat',{id:c.id});TG.alert('@'+n+' 사용자를 찾을 수 없어요.')};
TG.openLink=u=>{const m=u.match(/t\.me\/\+?([\w-]+)/);if(m){const c=TG.A().chats.find(c=>c.link&&c.link.endsWith(m[1])||c.user===m[1]);if(c)return TG.go('chat',{id:c.id});const call=m[1].startsWith('call');if(call)return TG.startGroupCall(null)}TG.over('web',{url:u})};
const bars=(id,n=34)=>{let h=TG.hue(id)+3;return Array.from({length:n},(_,i)=>{h=(h*13+i*7+5)%29;return 4+h%19})};
const Voice=({m})=>{const on=TG.U.playing===m.id,p=on?TG.U.pos:0;const[tr,setTr]=useState(0);
 return html`<div class='vmsg'><button class='play' aria-label='재생' onClick=${ev=>{ev.stopPropagation();TG.play(m.src||TG.M.au(3),m.id);m.heard=1}}><${Ic} n=${on?'pause':'play'} f s=${20}/></button><div><div class='wave'>${bars(m.id).map((h,i)=>html`<i key=${i} class=${i/34<p?'on':''} style=${{height:h}}/>`)}</div><small>${TG.dur(m.dur||1)}${on?html` <button class='chip' onClick=${ev=>{ev.stopPropagation();TG.rate()}}>${TG.U.rate||1}x</button>`:null}</small></div>
  <button class='a2t' aria-label='글로 바꾸기' onClick=${ev=>{ev.stopPropagation();if(!TG.A().premium&&!m.tr){TG.confirm('음성을 글로 바꾸는 것은 Premium 기능이에요.',()=>TG.go('premium'),'Premium 보기');return}setTr(!tr)}}>→A</button></div>${tr?html`<p class='tr'>${m.tr||'(샘플) 녹음한 음성을 글로 옮긴 자리예요.'}</p>`:null}`};
const Round=({m})=>{const r=useRef();const[on,set]=useState(0);return html`<div class=${'round'+(on?' on':'')} onClick=${ev=>{ev.stopPropagation();const v=r.current&&r.current.querySelector('video');if(!v)return;if(v.paused){v.muted=false;v.play();set(1)}else{v.pause();set(0)}}} ref=${r}>${m.src?html`<${TG.Vid} src=${m.src} poster=${m.poster} loop/>`:html`<${Img} src=${m.poster}/>`}<small>${TG.dur(m.dur||5)}</small></div>`};
const Poll=({m,c})=>{const tot=m.total!=null?m.total+(m.my?1:0):m.opts.reduce((s,o)=>s+o.v.length,0),voted=m.my||m.opts.some(o=>o.v&&o.v.includes('me')),closed=m.closed;const[pick,setPick]=useState([]);
 const vote=list=>{TG.up(()=>{if(m.total!=null){m.my=list.slice()}else list.forEach(i=>m.opts[i].v.push('me'))})};
 const retract=()=>TG.up(()=>{delete m.my;m.opts.forEach(o=>o.v&&(o.v=o.v.filter(x=>x!=='me')))});
 return html`<div class='poll' onClick=${ev=>ev.stopPropagation()}><b>${m.q}</b><small>${closed?'마감된 투표':m.quiz?'퀴즈':m.anon===0?'공개 투표':'익명 투표'}${m.multi?' · 여러 개 선택':''}</small>
  ${m.opts.map((o,i)=>{const n=m.total!=null?o.n+(m.my&&m.my.includes(i)?1:0):o.v.length,pc=tot?Math.round(n/tot*100):0,mine=m.total!=null?m.my&&m.my.includes(i):o.v.includes('me');
   return voted||closed?html`<div key=${i} class=${'res'+(mine?' mine':'')+(m.quiz?(i===m.right?' ok':mine?' no':''):'')}><em>${pc}%</em><span>${o.t}${mine?' ✓':''}<i style=${{width:pc+'%'}}/></span></div>`
   :html`<button key=${i} class=${'opt'+(pick.includes(i)?' on':'')} onClick=${()=>m.multi?setPick(pick.includes(i)?pick.filter(x=>x!==i):[...pick,i]):vote([i])}><u/>${o.t}</button>`})}
  <footer>${!voted&&m.multi&&pick.length?html`<button onClick=${()=>vote(pick)}>투표하기</button>`:tot?tot.toLocaleString()+'명 참여':'아직 투표 없음'}${voted&&!closed&&!m.quiz?html` · <button onClick=${retract}>투표 취소</button>`:null}${voted&&m.anon===0?html` · <button onClick=${()=>TG.sheet('투표한 사람',()=>html`<div>${m.opts.map((o,i)=>html`<${TG.Grp} key=${i} h=${o.t}>${o.v.map(u=>html`<${TG.Row} key=${u} av=${html`<${Av} id=${u} s=${36}/>`} t=${TG.name(u)}/>`)}<//>`)}</div>`)}>결과 보기</button>`:null}</footer></div>`};
const Check=({m,c})=>{const done=m.items.filter(i=>i.done).length;
 return html`<div class='poll check' onClick=${ev=>ev.stopPropagation()}><b>${m.q}</b><small>${done}/${m.items.length} 완료${m.others?' · 누구나 표시':''}</small>
  ${m.items.map((it,i)=>html`<button key=${i} class=${'opt'+(it.done?' on done':'')} onClick=${()=>{if(!m.others&&m.f!=='me')return TG.alert('만든 사람만 표시할 수 있어요.');TG.up(()=>{it.done=it.done?0:1;it.who=it.done?'me':null})}}><u/><span>${it.t}${it.done?html`<small>${TG.name(it.who||it.by||'me')}</small>`:null}</span></button>`)}
  ${m.others||m.f==='me'?html`<footer><button onClick=${()=>TG.ask('새 항목','',v=>v&&TG.up(()=>m.items.push({t:v})))}>＋ 항목 더하기</button></footer>`:null}</div>`};
const Media=({m,c,src,poster,video})=>{const hide=(m.paid&&!m.bought)||(m.spoil&&!m.seenSp);
 return html`<div class=${'media'+(hide?' veil':'')} onClick=${ev=>{ev.stopPropagation();if(TG.U.sel)return;if(m.paid&&!m.bought){TG.confirm('⭐ '+m.paid+' Stars 를 내고 이 콘텐츠를 열까요? (연습용)',()=>{if(TG.pay(m.paid,'유료 게시물: '+TG.title(c)))TG.up(()=>m.bought=1)},'열기');return}if(hide)return TG.up(()=>m.seenSp=1);if(m.once){TG.over('viewer',{items:[{src,poster,video}],once:()=>TG.del(c.id,[m.id])});return}TG.openViewer(c,m,src)}}>
  ${video&&!hide?html`<${TG.Vid} src=${src} poster=${poster} autoPlay=${!!TG.A().set.autoVideo&&!TG.A().set.power} muted loop/>`:html`<${Img} src=${video?poster:src}/>`}
  ${video?html`<small class='dur'>${TG.dur(m.dur||10)}</small>`:null}
  ${hide?html`<span class='lockm'>${m.paid?html`<b>⭐ ${m.paid}</b>열어 보기`:m.once?'눌러서 한 번 보기':'스포일러'}</span>`:null}</div>`};
TG.Body=({m,c})=>{switch(m.k){
 case 'photo':return html`<${Media} m=${m} c=${c} src=${m.src}/>`;
 case 'video':return html`<${Media} m=${m} c=${c} src=${m.src} poster=${m.poster} video=${1}/>`;
 case 'album':return html`<div class=${'album n'+Math.min(4,m.srcs.length)}>${m.srcs.slice(0,4).map((s,i)=>html`<${Media} key=${i} m=${m} c=${c} src=${s}/>`)}</div>`;
 case 'file':return html`<div class='fil' onClick=${ev=>{ev.stopPropagation();TG.over('filev',{m})}}><span><${Ic} n='file' f s=${24}/></span><div><b>${m.name}</b><small>${m.size}</small></div></div>`;
 case 'audio':{const tr=TG.TRACKS[(m.track||1)-1],on=TG.U.playing===m.id;return html`<div class='fil' onClick=${ev=>{ev.stopPropagation();TG.play(tr.src,m.id)}}><span><${Ic} n=${on?'pause':'play'} f s=${22}/></span><div><b>${tr.t}</b><small>${tr.a}${on?' · '+Math.round(TG.U.pos*100)+'%':''}</small></div></div>`}
 case 'voice':return html`<${Voice} m=${m}/>`;
 case 'round':return html`<${Round} m=${m}/>`;
 case 'sticker':return html`<${TG.Svg} class='stk' h=${TG.sticker(m.s)} onClick=${ev=>{ev.stopPropagation();TG.packSheet(m.s.split(':')[0],m.s)}}/>`;
 case 'gif':return html`<${TG.Svg} class='gifm' h=${TG.gif(m.g)} onClick=${ev=>{ev.stopPropagation();TG.menu(ev,[{ic:'star',t:'최근 GIF 에 담기',fn:()=>TG.up(a=>a.recentG=[m.g,...a.recentG.filter(x=>x!==m.g)].slice(0,12))}])}}/>`;
 case 'loc':return html`<div class='loc' onClick=${ev=>{ev.stopPropagation();TG.over('mapv',{m})}}><${TG.Svg} h=${TG.mapArt()}/><b>${m.live?'📡 실시간 위치 · ':''}${m.place}</b><small>${m.addr||'샘플 위치'}</small></div>`;
 case 'contact':return html`<div class='cont' onClick=${ev=>ev.stopPropagation()}><${Av} id=${m.cid} s=${44}/><div><b>${TG.name(m.cid)}</b><small>${TG.user(m.cid).phone||'@'+TG.user(m.cid).user}</small></div><footer><button onClick=${()=>TG.go('chat',{id:TG.openUser(m.cid)})}>메시지</button><button onClick=${()=>TG.go('profile',{id:m.cid})}>프로필</button></footer></div>`;
 case 'poll':return html`<${Poll} m=${m} c=${c}/>`;
 case 'check':return html`<${Check} m=${m} c=${c}/>`;
 case 'call':return html`<div class='fil' onClick=${ev=>{ev.stopPropagation();TG.startCall(c.peer,m.video)}}><span class=${m.miss?'red':'grn'}><${Ic} n=${m.video?'video-camera':'phone'} f s=${22}/></span><div><b>${m.miss?'부재중 ':m.dir==='out'?'건 ':'받은 '}${m.video?'영상통화':'음성통화'}</b><small>${m.dur?TG.dur(m.dur):'눌러서 다시 걸기'}</small></div></div>`;
 case 'gift':{const g=TG.GIFTS.find(x=>x.id===m.g);return html`<div class='giftm' onClick=${ev=>{ev.stopPropagation();TG.go('gifts',{user:m.f==='me'?c.peer:'me'})}}><${TG.Svg} h=${TG.giftArt(m.g)}/><b>${m.f==='me'?'선물을 보냈어요':'선물이 도착했어요'}</b><small>${g.name} · ⭐ ${g.price}</small>${m.msg?html`<p>${m.msg}</p>`:null}<span class='chip'>프로필에서 보기</span></div>`}
 default:return null}};
TG.Kb=({m,c})=>m.kb?html`<div class='ikb'>${m.kb.map((r,i)=>html`<div key=${i}>${r.map((b,j)=>html`<button key=${j} onClick=${ev=>{ev.stopPropagation();if(b.url)TG.openLink(b.url);else if(b.cb!=='noop')TG.botButton(c,m,b.cb)}}>${b.t}</button>`)}</div>`)}</div>`:null;
})();
