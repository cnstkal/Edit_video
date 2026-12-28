/* 홈 · 탐색 */
(function(){
const{html,useState,Ic,Logo,Av,Pic,ago,n0,Tabs,Empty,QCard,PCard,Top,stop}=UI,A=SP.A;
const recent=u=>{const t=SP.lastAct(u);return t?ago(t)+' 활동':'새로 열었어요'};
const Follow=({u,sm})=>{const me=SP.S().me,on=SP.has('follow',me,u.id);return me===u.id?null:html`<button class=${'fbtn'+(on?' on':'')} aria-pressed=${on} onClick=${stop(()=>A.follow(u.id))}>${on?'팔로잉':'팔로우'}</button>`};
const Row=({u,rank})=>html`<div class="row" role="link" tabindex="0" onClick=${()=>SP.go('#/c/'+u.id)} onKeyDown=${e=>e.key==='Enter'&&SP.go('#/c/'+u.id)}>${rank?html`<b class="rank">${rank}</b>`:null}<${Av} u=${u} z=${48}/><div><b>${u.nick}<small>@${u.handle}</small></b><p>${u.line}</p><small>${u.cat} · 팔로워 ${n0(SP.fans(u))} · ${recent(u)}</small></div><${Follow} u=${u}/></div>`;
const popular=()=>SP.creators().sort((a,b)=>SP.fans(b)-SP.fans(a));
const newest=()=>SP.creators().sort((a,b)=>b.day-a.day);
/* 추천: 팔로우 안 한 곳 중 내 팔로우와 분야가 가깝고 최근에 움직인 곳 */
const reco=()=>{const me=SP.S().me,f=SP.S().follow[me]||[],cats=f.map(i=>SP.U(i).cat);return SP.creators().filter(u=>u.id!==me&&!f.includes(u.id)).sort((a,b)=>(cats.includes(b.cat)-cats.includes(a.cat))||SP.lastAct(b)-SP.lastAct(a))};
const Sec=({t,more,children})=>html`<section class="sec"><h2>${t}${more&&html`<button onClick=${more}>모두보기</button>`}</h2>${children}</section>`;
const Cats=({v,set})=>html`<div class="cats">${['전체',...SPD.CATS].map(c=>html`<button key=${c} class=${'chip'+(v===c?' on':'')} aria-pressed=${v===c} onClick=${()=>set(c)}>${c}</button>`)}</div>`;
let feedTab='ans';
function Home(){const S=SP.S(),me=SP.me(),[tab,setT]=useState(feedTab),set=t=>setT(feedTab=t);
 const f=(S.follow[S.me]||[]).map(SP.U).filter(u=>u.cr&&!SP.blocked(S.me,u.id)).sort((a,b)=>SP.lastAct(b)-SP.lastAct(a));
 const news=[...SP.posts().filter(p=>f.some(u=>u.id===p.by)).map(p=>({t:p.t,u:SP.U(p.by),x:p.mem&&!SP.member(p.by)?'멤버십 게시물을 올렸어요':p.text,go:'#/p/'+p.id,k:'새 게시물'})),...SP.answers().filter(q=>f.some(u=>u.id===q.to)).map(q=>({t:q.a.t,u:SP.U(q.to),x:q.text,go:'#/q/'+q.id,k:'새 답변'}))].sort((a,b)=>b.t-a.t).slice(0,3);
 const unread=S.noti.filter(n=>n.to===S.me&&n.kind==='dm'&&!n.read).length;
 const ans=SP.answers().slice(0,12),asked=SP.answers().slice().sort((a,b)=>b.t-a.t).slice(0,12),hot=[...SP.answers().map(x=>({x,q:1})),...SP.posts().map(x=>({x}))].sort((a,b)=>SP.likeN(b.x)-SP.likeN(a.x)).slice(0,10);
 return html`<${Top} left=${html`<${Logo} s=${22}/>`} title="" cls="home" right=${html`<button class="ib" aria-label="검색" onClick=${()=>SP.go('#/explore')}><${Ic} n="search"/></button><button class="ib" aria-label="프라이빗 메시지" onClick=${()=>SP.go('#/dm')}><${Ic} n="mail"/>${unread?html`<i class="dot">${unread}</i>`:null}</button>`}/>
 <main>
  <button class="hero" onClick=${()=>SP.go(me.cr?'#/studio':'#/box')}><span class="key">💗</span><b>${me.cr?'내 질문함이 열려 있어요':'너 내 친구가 돼라!'}</b><small>${me.cr?'도착한 질문에 답변해 보세요.':'내 팔로워와 가까워지기 프로젝트\n지금 스핀스핀 리퀘박스를 만들어보세요.'}</small></button>
  <${Cats} v="전체" set=${c=>SP.go('#/explore/'+c)}/>
  <${Sec} t="관심 크리에이터 업데이트" more=${f.length?()=>SP.go('#/follows'):null}>
   ${f.length?html`<div class="hs ring">${f.map(u=>html`<button key=${u.id} onClick=${()=>SP.go('#/c/'+u.id)}><span class=${Date.now()-SP.lastAct(u)<SP.D?'new':''}><${Av} u=${u} z=${56}/></span><small>${u.nick}</small></button>`)}</div>
   <div class="card list">${news.map(n=>html`<button key=${n.go} class="upd" onClick=${()=>SP.go(n.go)}><${Av} u=${n.u} z=${34}/><div><b>${n.u.nick} <em>${n.k}</em></b><p>${n.x}</p></div><time>${ago(n.t)}</time></button>`)}</div>`
   :html`<div class="card none">크리에이터를 팔로우하면 새 소식이 여기에 모여요.</div>`}</${Sec}>
  <${Sec} t="추천 크리에이터" more=${()=>SP.go('#/explore')}><div class="hs cards">${reco().concat(popular()).filter((u,i,l)=>u.id!==S.me&&l.indexOf(u)===i).slice(0,6).map(u=>html`<div key=${u.id} class="card ccard" onClick=${()=>SP.go('#/c/'+u.id)}><${Pic} s=${u.bg} cls="cv"/><${Av} u=${u} z=${54}/><b>${u.nick}</b><p>${u.line}</p><small>${recent(u)}</small><${Follow} u=${u}/></div>`)}</div></${Sec}>
  <${Sec} t="인기 크리에이터" more=${()=>SP.go('#/explore')}><div class="card list">${popular().slice(0,4).map((u,i)=>html`<${Row} key=${u.id} u=${u} rank=${i+1}/>`)}</div></${Sec}>
  <${Tabs} cls="line" v=${tab} set=${set} list=${[['ans','새로 올라온 답변'],['ask','최신 질문'],['hot','인기 콘텐츠']]}/>
  <div class="feed">${(tab==='hot'?hot.map(({x,q})=>q?html`<${QCard} key=${x.id} q=${x}/>`:html`<${PCard} key=${x.id} p=${x}/>`):(tab==='ans'?ans:asked).map(q=>html`<${QCard} key=${q.id} q=${q}/>`))}</div>
 </main>`}
let kept={q:'',cat:'전체',sort:'rec'};
function Explore({cat}){const S=SP.S(),[st,setSt]=useState(()=>cat?{...kept,cat}:kept),set=o=>setSt(kept={...st,...o}),q=st.q.trim().toLowerCase().replace(/^@/,'');
 let l=st.sort==='pop'?popular():st.sort==='new'?newest():reco().concat(popular()).filter((u,i,a)=>a.indexOf(u)===i);
 if(st.cat!=='전체')l=l.filter(u=>u.cat===st.cat);if(q)l=l.filter(u=>(u.nick+' '+u.handle).toLowerCase().includes(q));
 return html`<${Top} left=${null} title="둘러보기"/><main>
  <form class="search" onSubmit=${e=>{e.preventDefault();if(q){A.recent(st.q.trim());document.activeElement.blur()}}}><${Ic} n="search" z=${19}/><input value=${st.q} onInput=${e=>set({q:e.target.value})} placeholder="닉네임 또는 계정 ID 검색" aria-label="크리에이터 검색"/>${st.q&&html`<button type="button" class="ib" aria-label="지우기" onClick=${()=>set({q:''})}><${Ic} n="x" z=${16}/></button>`}</form>
  ${!q&&S.recent.length?html`<div class="recent"><span>최근 검색</span>${S.recent.map(r=>html`<button key=${r} class="chip" onClick=${()=>set({q:r})}>${r}</button>`)}<button class="clr" onClick=${A.clearRecent}>지우기</button></div>`:null}
  <${Cats} v=${st.cat} set=${c=>set({cat:c})}/>
  <${Tabs} cls="line" v=${st.sort} set=${s=>set({sort:s})} list=${[['rec','추천'],['pop','인기'],['new','신규']]}/>
  ${l.length?html`<div class="card list" onClick=${()=>{if(q)A.recent(st.q.trim())}}>${l.map((u,i)=>html`<${Row} key=${u.id} u=${u} rank=${st.sort==='pop'&&!q?i+1:0}/>`)}</div>`:html`<${Empty} t="검색 결과가 없어요"/>`}
 </main>`}
window.SC=Object.assign(window.SC||{},{Home,Explore,Row,Follow,Sec,popular,reco});
})();
