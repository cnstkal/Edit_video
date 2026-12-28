/* 프라이빗 메시지 */
(function(){
const{html,useState,useEffect,useRef,Ic,Av,Pic,clock,day,ago,Top,Empty,pick,zoom}=UI,A=SP.A;
/* 내 대화방들. 열쇠는 '팬|크리에이터' */
const rooms=()=>{const S=SP.S();return Object.entries(S.dm).map(([k,l])=>{const[fan,cr]=k.split('|');return{k,fan,cr,l,other:fan===S.me?cr:fan,last:l[l.length-1]}}).filter(r=>(r.fan===S.me||r.cr===S.me)&&r.last).sort((a,b)=>b.last.t-a.last.t)};
function List(){const S=SP.S(),l=rooms(),subs=S.sub.filter(x=>x.fan===S.me&&x.end>Date.now()&&!S.dm[S.me+'|'+x.cr]);
 return html`<${Top} title="프라이빗 메시지"/><main>
  ${l.length||subs.length?html`<div class="card list">${l.map(r=>{const u=SP.U(r.other),n=r.l.filter(m=>m.from!==S.me&&!m.read).length;return html`<button key=${r.k} class="row" onClick=${()=>SP.go('#/dm/'+r.other+(r.cr===S.me?'/c':''))}><${Av} u=${u} z=${48}/><div><b>${u.nick}${r.cr===S.me&&S.sub.some(x=>x.fan===r.fan&&x.cr===S.me&&x.end>Date.now())?html`<em class="tg red">멤버</em>`:null}</b><p>${r.last.text||'사진을 보냈어요'}</p></div><time>${ago(r.last.t)}</time>${n?html`<i class="dot">${n}</i>`:null}</button>`})}
   ${subs.map(x=>{const u=SP.U(x.cr);return html`<button key=${x.id} class="row" onClick=${()=>SP.go('#/dm/'+x.cr)}><${Av} u=${u} z=${48}/><div><b>${u.nick}</b><p>첫 메시지를 보내 보세요</p></div></button>`})}</div>`
  :html`<${Empty} t="아직 대화가 없어요"><button class="btn red" onClick=${()=>SP.go('#/explore')}>크리에이터 찾기</button></${Empty}>`}
  <p class="hint">프라이빗 메시지는 크리에이터가 정한 조건(멤버십 등)을 갖춘 팬만 보낼 수 있어요.</p></main>`}
function Room({id,as}){const S=SP.S(),asCr=as==='c'||!!S.dm[id+'|'+S.me]||!S.users[id]||!S.users[id].cr,fan=asCr?id:S.me,cr=asCr?S.me:id,u=SP.U(id),l=S.dm[fan+'|'+cr]||[],[t,setT]=useState(''),sc=useRef(),can=asCr?{ok:!SP.blocked(S.me,id),why:'내가 차단한 사용자예요.'}:A.canDm(fan,cr);
 useEffect(()=>{A.read(fan,cr);const e=sc.current;if(e)e.scrollTop=e.scrollHeight},[l.length,id]);
 const send=(text,img)=>A.dm(fan,cr,text,img||'');
 const lastMine=[...l].reverse().find(m=>m.from===S.me);let prev='';
 const menu=()=>SP.menu([u.cr&&['user','프로필 보기',()=>SP.go('#/c/'+id)],['flag','사용자 신고',()=>SP.report('u:'+id,'사용자',id),1],SP.blocked(S.me,id)?['ban','차단 해제',()=>A.unblock(id)]:['ban','차단하기',()=>SP.ask(u.nick+'님을 차단할까요?','서로 메시지를 보낼 수 없어요.','차단',()=>A.block(id,u.nick)),1]]);
 return html`<div class="room"><${Top} title=${u.nick} sub=${u.cr?'@'+u.handle:'팬'} right=${html`<button class="ib" aria-label="더 보기" onClick=${menu}><${Ic} n="more" w=${3}/></button>`}/>
  <div class="msgs" ref=${sc}><div>${l.length?l.map(m=>{const me=m.from===S.me,d=day(m.t),head=d!==prev;prev=d;return html`<${React.Fragment} key=${m.id}>${head?html`<p class="date">${d}</p>`:null}
    <div class=${'msg'+(me?' me':'')}>${!me&&html`<${Av} u=${S.users[m.from]} z=${30}/>`}<div class="bb">${m.img?html`<button class="ph" aria-label="사진 크게 보기" onClick=${()=>zoom(m.img)}><${Pic} s=${m.img}/></button>`:null}${m.text&&html`<p>${m.text}</p>`}</div>
    <small>${me&&m===lastMine?html`<b>${m.read?'읽음':'안 읽음'}</b>`:null}${clock(m.t)}</small></div></${React.Fragment}>`}):html`<p class="date">${u.nick}님과의 첫 대화예요</p>`}</div></div>
  ${can.ok?html`<form class="cin" onSubmit=${e=>{e.preventDefault();if(t.trim()){send(t.trim());setT('')}}}><button type="button" class="ib" aria-label="사진 첨부" onClick=${()=>pick().then(x=>x[0]&&send('',x[0]))}><${Ic} n="image"/></button><input value=${t} maxlength="500" placeholder="메시지 입력" aria-label="메시지" onInput=${e=>setT(e.target.value)}/><button class="ib send" aria-label="보내기" disabled=${!t.trim()}><${Ic} n="send"/></button></form>`
  :html`<div class="nodm"><${Ic} n="lock" z=${20}/><p>${can.why}</p>${can.join?html`<button class="btn red sm" onClick=${()=>SP.go('#/c/'+cr+'/member')}>멤버십 가입하기</button>`:null}</div>`}</div>`}
window.SC=Object.assign(window.SC||{},{DmList:List,Room,rooms});
})();
