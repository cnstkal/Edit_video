/* 같이 쓰는 조각: htm, 아이콘, 아바타, 매체, 화면 이동, 창·메뉴·판, 줄·스위치 */
(function(){
const TG=window.TG,e=React.createElement,{useState,useEffect,useRef,useLayoutEffect}=React;
const html=TG.html=htm.bind((t,p,...c)=>{if(p&&p.class!=null){p.className=p.class;delete p.class}return e(t,p,...c)});
TG.useStore=()=>{const[,set]=useState(0);useEffect(()=>TG.sub(()=>set(n=>n+1)),[])};
/* 한국어·영어 */
const EN={'채팅':'Chats','연락처':'Contacts','설정':'Settings','프로필':'Profile','통화':'Calls','검색':'Search','전체':'All','개인':'Personal','그룹':'Groups','채널':'Channels','읽지 않음':'Unread','업무':'Work','저장한 메시지':'Saved Messages','새 메시지':'New Message','새 그룹':'New Group','새 채널':'New Channel','편집':'Edit','완료':'Done','취소':'Cancel','보내기':'Send','답장':'Reply','전달':'Forward','복사':'Copy','수정':'Edit','삭제':'Delete','고정':'Pin','선택':'Select','음소거':'Mute','보관':'Archive','보관된 채팅':'Archived Chats','메시지':'Message','개인정보 및 보안':'Privacy and Security','알림 및 소리':'Notifications and Sounds','데이터 및 저장 공간':'Data and Storage','채팅 설정':'Chat Settings','기기':'Devices','언어':'Language','테마':'Appearance','전력 절약':'Power Saving','채팅 폴더':'Chat Folders','스티커 및 이모지':'Stickers and Emoji','도움말':'Telegram FAQ','선물 보내기':'Send a Gift','내 스토리':'My Story','계정 추가':'Add Account','로그아웃':'Log Out'};
const T=TG.T=s=>{const a=TG.A();return a&&a.set.lang==='en'&&EN[s]||s};
TG.Ic=({n,s=24,f,c,st})=>{const q=window.LVI[n]||window.LVI.question;return html`<svg class=${'ic '+(c||'')} style=${st} width=${s} height=${s} viewBox='0 0 256 256' fill='currentColor' aria-hidden='true' dangerouslySetInnerHTML=${{__html:q[f?1:0].split('|').map(d=>d.startsWith('<')?d:'<path d="'+d+'"/>').join('')}}/>`};
const Ic=TG.Ic;
TG.Svg=({h,class:c,className,onClick,style})=>html`<span class=${'svgb '+(c||className||'')} style=${style} onClick=${onClick} dangerouslySetInnerHTML=${{__html:h}}/>`;
/* 파일 주소 */
TG.useSrc=src=>{const idb=src&&src.startsWith('idb:');const[u,set]=useState(idb?TG.urlNow(src)||'':src);useEffect(()=>{if(!idb){set(src);return}let on=1;TG.url(src).then(v=>on&&set(v));return()=>{on=0}},[src]);return idb?u||TG.urlNow(src)||'':src};
TG.Img=({src,class:c,className,...r})=>{const u=TG.useSrc(src);return u?html`<img src=${u} class=${c||className||''} alt='' draggable=${false} ...${r}/>`:html`<span class=${'noimg '+(c||className||'')} onClick=${r.onClick}/>`};
TG.Vid=({src,poster,class:c,className,...r})=>{const u=TG.useSrc(src),p=TG.useSrc(poster);return html`<video src=${u} poster=${p||undefined} class=${c||className||''} playsInline ...${r}/>`};
const CO=[['#72d5fd','#2a9ef1'],['#a0de7e','#54cb68'],['#e0a2f3','#d669ed'],['#ffcd6a','#ffa85c'],['#82b1ff','#665fff'],['#ff885e','#ff516a'],['#53edd6','#28c9b7'],['#b7bcc6','#8b929e']];
const hue=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h%7};TG.hue=hue;
TG.Av=({id,c,s=48,ring,onClick,photo})=>{let u=null,ph=photo,label='',col=0,glyph='';
 if(c){if(c.type==='saved'){return html`<span class='av' style=${{width:s,height:s,background:'linear-gradient(#72d5fd,#2a9ef1)'}} onClick=${onClick}><${Ic} n='bookmark-simple' f s=${s*.52}/></span>`}if(c.peer)id=c.peer;else{ph=c.photo;label=c.title;col=c.color!=null?c.color:hue(c.id);glyph=c.glyph}}
 if(id){u=TG.user(id);ph=u.photo;label=TG.name(id);col=u.color!=null?u.color:hue(id);glyph=u.glyph;if(id!=='me'&&TG.A().priv&&u.hidePhoto)ph=null}
 const vid=id==='me'&&TG.A().me.video;const q=CO[col%8];
 const inner=vid?html`<${TG.Vid} src=${vid} autoPlay muted loop/>`:ph?html`<${TG.Img} src=${ph}/>`:html`<b style=${{fontSize:s*(glyph?.5:.4)}}>${glyph||[...(label||'?').replace(/[^\p{L}\p{N} ]/gu,'').trim().split(/\s+/)].slice(0,2).map(w=>[...w][0]||'').join('')}</b>`;
 const av=html`<span class='av' style=${{width:ring?s-8:s,height:ring?s-8:s,background:`linear-gradient(${q[0]},${q[1]})`}}>${inner}</span>`;
 return ring?html`<span class=${'ring r-'+ring} style=${{width:s,height:s}} onClick=${onClick}>${av}</span>`:html`<span class='avw' onClick=${onClick}>${av}</span>`};
/* 이름 옆 표시 */
TG.Badge=({id,c})=>{const u=id?TG.user(id):c&&c.peer?TG.user(c.peer):null;return html`<i class='bdg'>${(c&&c.verified)||(u&&u.official)?html`<${Ic} n='seal-check' f s=${16} c='blue'/>`:null}${u&&u.prem?u.emoji?html`<span>${u.emoji}</span>`:html`<${Ic} n='star' f s=${14} c='blue'/>`:null}</i>`};
/* 시간 */
const pad=n=>String(n).padStart(2,'0');
TG.hm=t=>{const d=new Date(t),h=d.getHours();return(TG.A().set.lang==='en'?'':h<12?'오전 ':'오후 ')+(h%12||12)+':'+pad(d.getMinutes())};
TG.day=t=>{const d=new Date(t),n=new Date(),k=x=>new Date(x.getFullYear(),x.getMonth(),x.getDate()).getTime(),df=(k(n)-k(d))/864e5;return df===0?'오늘':df===1?'어제':df===-1?'내일':(d.getFullYear()!==n.getFullYear()?d.getFullYear()+'년 ':'')+(d.getMonth()+1)+'월 '+d.getDate()+'일'};
TG.short=t=>{const s=TG.day(t);if(s==='오늘')return TG.hm(t);const d=new Date(t);return Date.now()-t<6*864e5?'일월화수목금토'[d.getDay()]+'요일':(d.getMonth()+1)+'.'+d.getDate()+'.'};
TG.dur=s=>(s>=3600?(s/3600|0)+':'+pad(s/60%60|0):(s/60|0))+':'+pad(s%60|0);
TG.seen=u=>u.bot?'봇':u.seen===0?'온라인':u.seen==null?'최근에 접속':u.seen<60?u.seen+'분 전에 접속':u.seen<1440?(u.seen/60|0)+'시간 전에 접속':u.seen<2880?'어제 접속':u.seen<10080?(u.seen/1440|0)+'일 전에 접속':'오래전에 접속';
TG.num=n=>n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e4?(n/1e3).toFixed(1)+'K':(n||0).toLocaleString();
/* 화면 이동과 겹쳐 뜨는 것 */
TG.go=(n,p)=>{const U=TG.U,top=U.stack[U.stack.length-1],s=Object.assign({n,k:TG.uid('v')},p);U.over=U.over.filter(o=>o.n==='call'&&o.min);
 if(top&&top.n===n&&top.id===s.id&&top.topic===s.topic&&top.page===s.page)return TG.emit();
 if(TG.nav)TG.nav(s);else U.stack=[...U.stack,s];TG.emit()};
TG.back=()=>{TG.U.stack=TG.U.stack.slice(0,-1);TG.emit()};
TG.over=(n,p)=>{TG.U.over=[...TG.U.over,Object.assign({n,k:TG.uid('o')},p)];TG.emit()};
TG.close=k=>{TG.U.over=k?TG.U.over.filter(o=>o.k!==k):TG.U.over.slice(0,-1);TG.emit()};
TG.alert=x=>TG.over('dialog',{x});
TG.confirm=(x,ok,label,danger)=>TG.over('dialog',{x,ok,label,danger});
TG.ask=(title,value,ok,o)=>TG.over('dialog',Object.assign({x:title,input:value==null?'':value,ok},o));
TG.menu=(ev,items,o)=>{const r=ev&&ev.currentTarget&&ev.currentTarget.getBoundingClientRect?ev.currentTarget.getBoundingClientRect():null;const x=ev&&ev.clientX||(r?r.left:200),y=ev&&ev.clientY||(r?r.bottom:200);TG.over('menu',Object.assign({x,y,items:items.filter(Boolean)},o))};
TG.sheet=(title,render,o)=>TG.over('sheet',Object.assign({title,render},o));
TG.pick=(title,items,cur,ok)=>TG.sheet(title,close=>html`<div class='grp'>${items.map(([v,l,sub])=>html`<${TG.Row} key=${v} t=${l} s=${sub} r=${v===cur?html`<${Ic} n='check' s=${20} c='blue'/>`:null} onClick=${()=>{close();ok(v)}}/>`)}</div>`,{small:1});
/* 줄과 묶음 */
TG.Row=({ic,col,av,t,s,r,onClick,danger,blue,cls,onMenu})=>html`<div class=${'row '+(danger?'danger ':'')+(blue?'blue ':'')+(cls||'')} role='button' tabIndex='0' onClick=${onClick} onContextMenu=${onMenu?ev=>{ev.preventDefault();onMenu(ev)}:undefined} onKeyDown=${ev=>{if(ev.key==='Enter'&&onClick)onClick(ev)}}>
 ${av}${ic?html`<span class=${col?'ri tile':'ri'} style=${col?{background:col}:null}><${Ic} n=${ic} s=${col?18:23} f=${!!col}/></span>`:null}<span class='rm'><b>${t}</b>${s?html`<small>${s}</small>`:null}</span>${r!=null?html`<span class='rr'>${r}</span>`:null}</div>`;
TG.Grp=({h,f,children})=>html`<section class='sec'>${h?html`<h4>${h}</h4>`:null}<div class='grp'>${children}</div>${f?html`<p class='ft'>${f}</p>`:null}</section>`;
TG.Sw=({on})=>html`<span class=${'sw'+(on?' on':'')} aria-checked=${!!on}><i/></span>`;
TG.Tog=({t,s,v,set,ic,col})=>html`<${TG.Row} t=${t} s=${s} ic=${ic} col=${col} r=${html`<${TG.Sw} on=${v}/>`} onClick=${()=>set(v?0:1)}/>`;
TG.Seg=({items,v,set,cls})=>html`<div class=${'seg2 '+(cls||'')} role='tablist'>${items.map(([k,l,n])=>html`<button key=${k} role='tab' aria-selected=${v===k} class=${v===k?'on':''} onClick=${()=>set(k)}>${l}${n?html`<em>${n}</em>`:null}</button>`)}</div>`;
TG.Btn=({children,onClick,kind,disabled})=>html`<button class=${'btn '+(kind||'')} onClick=${onClick} disabled=${disabled}>${children}</button>`;
TG.Search=({v,set,ph,auto,onFocus})=>html`<label class='srch'><${Ic} n='magnifying-glass' s=${18}/><input value=${v} autoFocus=${auto} placeholder=${ph||T('검색')} onFocus=${onFocus} onChange=${ev=>set(ev.target.value)}/>${v?html`<button aria-label='지우기' onClick=${ev=>{ev.preventDefault();set('')}}><${Ic} n='x-circle' f s=${18}/></button>`:null}</label>`;
TG.Empty=({e,t,s,children})=>html`<div class='empty'><div class='big'>${e||'🔍'}</div><b>${t}</b>${s?html`<p>${s}</p>`:null}${children}</div>`;
/* 화면 머리와 본문 */
TG.Page=({title,sub,right,left,children,cls,footer,onTitle,noback})=>html`<div class=${'pg '+(cls||'')}>
 <header class='hd'><div class='hl'>${left||(noback?null:html`<button class='gb' aria-label='뒤로' onClick=${TG.back}><${Ic} n='caret-left' s=${22}/></button>`)}</div><div class='ht' onClick=${onTitle}><b>${title}</b>${sub?html`<small>${sub}</small>`:null}</div><div class='hr'>${right}</div></header>
 <div class='bd'>${children}</div>${footer||null}</div>`;
TG.H=(n,label,onClick,f)=>html`<button class='gb' aria-label=${label} title=${label} onClick=${onClick}><${Ic} n=${n} s=${22} f=${f}/></button>`;
TG.HT=(label,onClick,dis)=>html`<button class='gb tx' onClick=${onClick} disabled=${dis}>${label}</button>`;
/* 길게 누르기 + 오른쪽 누르기 */
TG.press=fn=>{let t,x,y,done=0;return{onPointerDown:ev=>{done=0;x=ev.clientX;y=ev.clientY;const el=ev.currentTarget,cx=x,cy=y;if(ev.button===0&&ev.pointerType!=='mouse')t=setTimeout(()=>{done=1;fn({clientX:cx,clientY:cy,currentTarget:el})},430)},onPointerMove:ev=>{if(Math.hypot(ev.clientX-x,ev.clientY-y)>8)clearTimeout(t)},onPointerUp:()=>clearTimeout(t),onPointerLeave:()=>clearTimeout(t),onPointerCancel:()=>clearTimeout(t),onContextMenu:ev=>{ev.preventDefault();clearTimeout(t);if(!done){done=1;fn(ev)}},onClickCapture:ev=>{if(done){ev.stopPropagation();ev.preventDefault();done=0}}}};
/* 파일 고르기 */
TG.file=(accept,cb,multi)=>{const i=document.createElement('input');i.type='file';i.accept=accept;i.multiple=!!multi;i.onchange=()=>{if(i.files.length)cb(multi?[...i.files]:i.files[0])};i.click()};
TG.upload=(accept,cb)=>TG.file(accept,async f=>cb(await TG.putFile(f),f));
TG.size=n=>n>1e6?(n/1e6).toFixed(1)+' MB':Math.max(1,n/1e3|0)+' KB';
TG.copy=t=>{try{navigator.clipboard.writeText(t).catch(()=>{})}catch(e){}TG.flash('복사됨')};
/* 눌린 자리 옆 잠깐 표시(복사처럼 결과가 눈에 안 보이는 일만) */
TG.flash=()=>{try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}};
let au;TG.play=(src,on)=>{if(!au)au=new Audio();if(TG.U.playing===on){au.pause();TG.ui({playing:null});return}au.src=src;au.currentTime=0;au.play().catch(()=>{});au.onended=()=>TG.ui({playing:null,pos:0});au.ontimeupdate=()=>{TG.U.pos=au.currentTime/(au.duration||1);TG.emit()};au.playbackRate=TG.U.rate||1;TG.ui({playing:on,pos:0})};
TG.rate=()=>{TG.U.rate=TG.U.rate===1.5?2:TG.U.rate===2?1:1.5;if(au)au.playbackRate=TG.U.rate;TG.emit()};
TG.stopAudio=()=>{if(au)au.pause();TG.ui({playing:null})};
})();
