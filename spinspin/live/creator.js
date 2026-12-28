/* 크리에이터 프로필 · 선물 · 멤버십 */
(function(){
const{html,useState,Ic,Av,Pic,n0,day,Tabs,Empty,QCard,PCard,Top,Sw,stop}=UI,A=SP.A;
function Gift({c}){const S=SP.S(),u=SP.U(c),have=S.wallet[S.me]||0,[n,setN]=useState(10),[msg,setM]=useState(''),[an,setAn]=useState(false),amt=Math.floor(Number(n))||0;
 const send=()=>{if(amt<1)return;if(have<amt)return SP.ask('스타가 부족해요','충전하러 갈까요?','충전하기',()=>{SP.close();SP.go('#/charge')});SP.close();A.gift(c,amt,msg.trim(),an);SP.tell('선물을 보냈어요','⭐ '+amt+'스타가 '+u.nick+'님에게 전달됐어요.')};
 return html`<div class="gift"><h4>${u.nick}님에게 선물하기</h4><p class="have">보유 스타 <b>⭐ ${n0(have)}</b><button onClick=${()=>{SP.close();SP.go('#/charge')}}>충전하기</button></p>
  <div class="grid3">${[1,5,10,30,50,100].map(v=>html`<button key=${v} class=${amt===v?'on':''} aria-pressed=${amt===v} onClick=${()=>setN(v)}>⭐ ${v}</button>`)}</div>
  <label class="field">직접 입력<input type="number" inputmode="numeric" min="1" max="100000" value=${n} onInput=${e=>setN(e.target.value)}/></label>
  <label class="field">후원 메시지<input value=${msg} maxlength="100" placeholder="응원의 말을 남겨 주세요" onInput=${e=>setM(e.target.value)}/></label>
  <${Sw} on=${an} set=${setAn} label="익명으로 선물하기"/>
  <button class="btn red wide" disabled=${amt<1} onClick=${send}>⭐ ${amt}스타 선물하기</button><p class="hint">선물한 스타는 취소할 수 없어요.</p></div>`}
SP.gift=c=>SP.sheet(()=>html`<${Gift} c=${c}/>`,'sh');
function join(u){const S=SP.S(),have=S.wallet[S.me]||0;if(have<u.price)return SP.ask('스타가 부족해요','멤버십은 '+u.price+'스타예요. 지금 '+have+'스타가 있어요.','충전하기',()=>SP.go('#/charge'));
 SP.ask(u.nick+' 멤버십에 가입할까요?','30일마다 ⭐ '+u.price+'스타가 자동으로 사용돼요. 언제든 해지할 수 있어요. (가상 결제)','가입하기',()=>{A.join(u.id)?SP.tell('멤버십에 가입했어요','전용 콘텐츠와 프라이빗 메시지가 열렸어요.'):SP.tell('가입할 수 없어요','이 크리에이터의 멤버십에는 가입할 수 없어요.')})}
const cancel=c=>{const x=SP.subOf(SP.S().me,c);SP.ask('멤버십을 해지할까요?',day(x.end)+'까지는 계속 이용할 수 있고, 다음 결제는 되지 않아요.','해지하기',()=>A.cancel(c))};
function Member({u}){const S=SP.S(),me=S.me===u.id,x=!me&&SP.subOf(S.me,u.id);
 return html`<div class="member"><div class="card mcard"><em>MEMBERSHIP</em><h3>${u.nick} 멤버십</h3><p class="price">⭐ <b>${u.price}</b> / 30일</p><ul>${u.perks.split('\n').filter(Boolean).map(p=>html`<li key=${p}><${Ic} n="check" z=${16} w=${2.6}/>${p}</li>`)}</ul>
  ${me?html`<button class="btn wide" onClick=${()=>SP.go('#/studio/member')}>멤버십 관리</button>`:x?html`<div class="state"><b>${x.cancel?'해지 예약됨':'구독 중'}</b><span>${day(x.start)} ~ ${day(x.end)}</span><small>${x.cancel?'기간이 끝나면 자동으로 종료돼요.':'다음 결제일 '+day(x.end)}</small></div>
   <div class="two">${x.cancel?html`<button class="btn red" onClick=${()=>A.join(u.id)}>해지 취소</button>`:html`<button class="btn" onClick=${()=>cancel(u.id)}>해지하기</button>`}<button class="btn dk" onClick=${()=>SP.go('#/dm/'+u.id)}>메시지 보내기</button></div>`:html`<button class="btn red wide" onClick=${()=>join(u)}>가입하기</button>`}</div></div>`}
let last={};
function Creator({id,sub}){const S=SP.S(),u=S.users[id],[tab,setT]=useState(sub==='member'?'member':last[id]||'board'),set=t=>setT(last[id]=t),[pf,setPf]=useState('all');
 if(!u||!u.cr)return html`<${Top} title="프로필"/><main><${Empty} t="없는 크리에이터예요"/></main>`;
 const me=S.me===id,follow=SP.has('follow',S.me,id),block=SP.blocked(S.me,id),ans=SP.answers().filter(q=>q.to===id),mineQ=S.q.filter(q=>q.to===id&&q.from===S.me&&q.status==='wait'),ps=SP.posts().filter(p=>p.by===id),x=SP.subOf(S.me,id);
 const list=ps.filter(p=>pf==='all'||(pf==='mem'?p.mem:pf==='photo'?p.imgs.length:p.kind===pf)),starred=ans.filter(q=>q.star);
 const menu=()=>SP.menu([['share','프로필 공유',()=>SP.share('#/c/'+id,u.nick+'의 질문함')],me&&['pen','프로필 수정',()=>SP.go('#/edit')],!me&&['flag','사용자 신고',()=>SP.report('u:'+id,'사용자',id),1],!me&&(block?['ban','차단 해제',()=>A.unblock(id)]:['ban','차단하기',()=>SP.ask(u.nick+'님을 차단할까요?','이 크리에이터의 글과 질문함이 보이지 않고 메시지도 막혀요.','차단',()=>A.block(id,u.nick)),1])]);
 return html`<div class="prof"><div class="cover"><${Pic} s=${u.bg}/><${Top} cls="float" title=${u.nick} sub=${'@'+u.handle} right=${html`<button class="rb" aria-label="공유" onClick=${()=>SP.share('#/c/'+id,u.nick+'의 질문함')}><${Ic} n="share" z=${18}/></button><button class="rb" aria-label="더 보기" onClick=${menu}><${Ic} n="more" z=${18} w=${3}/></button>`}/></div>
 <main><div class="card pbox"><${Av} u=${u} z=${92}/><h2>${u.box}${x&&html`<em class="badge"><${Ic} n="crown" z=${13} fill=${1}/>멤버</em>`}</h2><p class="spin"><b>${u.cat||'일상'}</b>에서 스핀중!</p><p class="bio">${u.bio}</p>
  <div class="sns">${(u.sns||[]).map(s=>html`<button key=${s} onClick=${()=>SP.tell(s,'연습용 크리에이터라 실제 SNS로 연결되지 않아요.')}><${Ic} n="link" z=${13}/>${s}</button>`)}</div>
  <p class="count">팔로워 <b>${n0(SP.fans(u))}</b> · 답변 <b>${ans.length}</b> · 게시물 <b>${ps.length}</b></p>
  ${block?html`<button class="btn wide" onClick=${()=>A.unblock(id)}>차단 해제</button>`:me?html`<div class="two"><button class="btn red" onClick=${()=>SP.go('#/studio')}>받은 질문 보기</button><button class="btn" onClick=${()=>SP.go('#/write')}>게시물 작성</button></div>`:html`
   <div class="two"><button class="btn red" disabled=${!u.open} onClick=${()=>SP.go('#/write-q/'+id)}><${Ic} n="ask" z=${19}/>${u.open?'질문하기':'질문 마감'}</button><button class="btn" onClick=${()=>SP.gift(id)}><${Ic} n="gift" z=${19}/>선물하기</button></div>
   <div class="three"><button class=${'btn sm'+(follow?' on':' dk')} aria-pressed=${follow} onClick=${()=>A.follow(id)}>${follow?'팔로잉':'팔로우'}</button><button class="btn sm" onClick=${()=>set('member')}>${x?'구독 관리':'멤버십 가입'}</button><button class="btn sm" onClick=${()=>SP.go('#/dm/'+id)}>메시지</button></div>`}</div>
  <${Tabs} cls="pill" v=${tab} set=${set} list=${[['board','보드'],['ans','답변'],['post','포스트'],['member','멤버십']]}/>
  ${tab==='board'&&html`
   ${mineQ.length?html`<section class="sec"><h2>답변을 기다리는 내 질문 ${mineQ.length}</h2>${mineQ.map(q=>html`<${QCard} key=${q.id} q=${q} noHead=${1}/>`)}</section>`:null}
   <section class="sec"><h2>답변된 스타 요청${starred.length?html`<button onClick=${()=>set('ans')}>모두 보기</button>`:null}</h2>${starred.length?html`<div class="hs stars">${starred.map(q=>html`<button key=${q.id} class="card" onClick=${()=>SP.go('#/q/'+q.id)}><div class="who"><${UI.Anon} z=${24}/><b>${q.anon?'익명':q.nick}</b><em class="star">⭐ ${q.star}</em></div><p>${q.text}</p><div class="mini"><${Av} u=${u} z=${24}/><span>${SP.locked(q)?'멤버십 전용 답변':q.a.text}</span></div></button>`)}</div>`:html`<div class="card none">아직 답변된 스타 요청이 없어요</div>`}</section>
   <section class="sec"><h2>크리에이터 정보</h2><div class="card info"><p>분야<b>${u.cat||'일상'}</b></p><p>시작한 날<b>${day(u.day)}</b></p><p>질문함<b>${u.open?'열림':'닫힘'}</b></p><p>멤버십<b>⭐ ${u.price} / 30일</b></p></div></section>
   <section class="sec"><h2>최근 답변${ans.length>2?html`<button onClick=${()=>set('ans')}>모두 보기</button>`:null}</h2>${ans.length?ans.slice(0,2).map(q=>html`<${QCard} key=${q.id} q=${q} noHead=${1}/>`):html`<div class="card none">아직 답변이 없어요</div>`}</section>
   <section class="sec"><h2>최근 게시물${ps.length>2?html`<button onClick=${()=>set('post')}>모두 보기</button>`:null}</h2>${ps.length?ps.slice(0,2).map(p=>html`<${PCard} key=${p.id} p=${p}/>`):html`<div class="card none">아직 게시물이 없어요</div>`}</section>`}
  ${tab==='ans'&&(ans.length||mineQ.length?html`<div class="feed">${[...mineQ,...ans].map(q=>html`<${QCard} key=${q.id} q=${q} noHead=${1}/>`)}</div>`:html`<${Empty} t="아직 답변이 없어요"/>`)}
  ${tab==='post'&&html`<div class="cats">${[['all','전체'],['notice','공지'],['daily','일상'],['photo','사진'],['letter','팬에게'],['mem','멤버십']].map(([k,n])=>html`<button key=${k} class=${'chip'+(pf===k?' on':'')} aria-pressed=${pf===k} onClick=${()=>setPf(k)}>${n}</button>`)}</div>${list.length?html`<div class="feed">${list.map(p=>html`<${PCard} key=${p.id} p=${p}/>`)}</div>`:html`<${Empty} t="게시물이 없어요"/>`}`}
  ${tab==='member'&&html`<${Member} u=${u}/>${ps.some(p=>p.mem)?html`<section class="sec"><h2>구독 전용 콘텐츠</h2>${ps.filter(p=>p.mem).map(p=>html`<${PCard} key=${p.id} p=${p}/>`)}</section>`:null}`}
 </main></div>`}
window.SC=Object.assign(window.SC||{},{Creator,cancelMember:cancel,join});
})();
