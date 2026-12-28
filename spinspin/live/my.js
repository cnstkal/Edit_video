/* 알림 · 마이 · 프로필 수정 · 스타 · 멤버십 · 좋아요 · 팔로우 · 차단 · 설정 · 로그인 */
(function(){
const{html,useState,Ic,Logo,Av,Anon,Pic,n0,ago,day,Top,Tabs,Empty,Sw,QCard,PCard,pick}=UI,A=SP.A,{Head,Txt}=SC;
const NI={answer:'ask',post:'pen',like:'heart',cmt:'cmt',star:'star',member:'crown',dm:'mail',question:'ask',system:'bell'};
const GRP={qa:['answer','question'],news:['post','like','cmt','system'],money:['star','member'],dm:['dm']};
function Noti(){const S=SP.S(),[f,setF]=useState('all'),all=S.noti.filter(n=>n.to===S.me),l=all.filter(n=>f==='all'||GRP[f].includes(n.kind)).sort((a,b)=>b.t-a.t);
 return html`<${Top} left=${null} title="알림" right=${html`<button class="tb" disabled=${!all.some(n=>!n.read)} onClick=${()=>A.readNoti()}>모두 읽음</button>`}/><main>
  <div class="cats">${[['all','전체'],['qa','질문·답변'],['news','소식'],['money','후원·멤버십'],['dm','메시지']].map(([k,n])=>html`<button key=${k} class=${'chip'+(f===k?' on':'')} aria-pressed=${f===k} onClick=${()=>setF(k)}>${n}</button>`)}</div>
  ${l.length?l.map(n=>html`<button key=${n.id} class=${'noti'+(n.read?'':' new')} onClick=${()=>{A.readNoti(n.id);SP.go(n.go)}}><i class=${'k-'+n.kind}><${Ic} n=${NI[n.kind]} z=${18}/></i><div><b>${n.text}</b>${n.sub&&html`<p>${n.sub}</p>`}<time>${ago(n.t)}</time></div></button>`):html`<${Empty} t="알림이 없어요"/>`}</main>`}
const Item=({ic,n,to,v,on,red})=>html`<button class=${'item'+(red?' danger':'')} onClick=${on||(()=>SP.go(to))}><${Ic} n=${ic} z=${20}/><span>${n}</span><em>${v}</em><${Ic} n="right" z=${15}/></button>`;
const logout=()=>SP.ask('로그아웃할까요?','저장한 내용은 이 브라우저에 그대로 남아요.','로그아웃',()=>{A.logout();SP.go('#/home',1)});
function My(){const S=SP.S(),me=SP.me(),subs=S.sub.filter(x=>x.fan===S.me&&x.end>Date.now()).length,mq=S.q.filter(q=>q.from===S.me).length,ma=S.q.filter(q=>q.to===S.me&&q.status==='done').length;
 return html`<${Top} left=${null} title="마이" right=${html`<button class="ib" aria-label="설정" onClick=${()=>SP.go('#/settings')}><${Ic} n="set"/></button>`}/><main>
  <div class="card me"><${Av} u=${me} z=${64}/><div><b>${me.nick}${me.cr?html`<em class="tg red">크리에이터</em>`:null}</b><small>@${me.handle}</small><p>${me.bio}</p></div><button class="fbtn" onClick=${()=>SP.go('#/edit')}>프로필 수정</button></div>
  <div class="card wallet"><span>보유 스타</span><b>⭐ ${n0(S.wallet[S.me])}</b><button class="btn red sm" onClick=${()=>SP.go('#/charge')}>충전하기</button></div>
  ${me.cr?html`<div class="card menu2"><${Item} ic="chart" n="크리에이터 관리" to="#/studio" v=${S.q.filter(q=>q.to===S.me&&q.status==='wait').length+'개 대기'}/><${Item} ic="user" n="내 질문함 보기" to=${'#/c/'+S.me}/><${Item} ic="pen" n="게시물 작성" to="#/write"/></div>`:html`<div class="card menu2"><${Item} ic="plus" n="내 리퀘박스 만들기" to="#/box"/></div>`}
  <div class="card menu2"><${Item} ic="ask" n="내 질문 내역" to="#/history/q" v=${mq}/>${me.cr?html`<${Item} ic="pen" n="내 답변 내역" to="#/history/a" v=${ma}/>`:null}<${Item} ic="heart" n="좋아요한 콘텐츠" to="#/likes" v=${(S.likes[S.me]||[]).length}/><${Item} ic="user" n="팔로우 목록" to="#/follows" v=${(S.follow[S.me]||[]).length}/></div>
  <div class="card menu2"><${Item} ic="star" n="후원 내역" to="#/wallet"/><${Item} ic="crown" n="멤버십 목록" to="#/members" v=${subs}/><${Item} ic="mail" n="프라이빗 메시지" to="#/dm"/></div>
  <div class="card menu2"><${Item} ic="bell" n="알림 설정" to="#/noti-set"/><${Item} ic="ban" n="차단 목록" to="#/blocks" v=${(S.block[S.me]||[]).length}/><${Item} ic="set" n="설정" to="#/settings"/><${Item} ic="user" n="계정 전환" on=${()=>SP.go('#/login')}/><${Item} ic="out" n="로그아웃" on=${logout} red=${1}/></div></main>`}
function Edit(){const me=SP.me(),[f,setF]=useState({nick:me.nick,handle:me.handle,bio:me.bio||'',av:me.av,bg:me.bg,line:me.line||'',sns:(me.sns||[]).join(', ')}),up=k=>v=>setF(o=>({...o,[k]:v}));
 const save=()=>{const handle=f.handle.trim().toLowerCase().replace(/[^a-z0-9_.]/g,'');if(!f.nick.trim()||!handle)return SP.tell('닉네임과 계정 ID를 확인해 주세요','계정 ID는 영문·숫자·_ . 만 쓸 수 있어요.');if(Object.values(SP.S().users).some(u=>u.id!==me.id&&u.handle===handle))return SP.tell('이미 있는 계정 ID예요');A.profile({...f,nick:f.nick.trim(),handle,box:me.cr&&me.box===me.nick+'의 질문함!'?f.nick.trim()+'의 질문함!':me.box,sns:f.sns.split(',').map(s=>s.trim()).filter(Boolean)});SP.back()};
 const In=(k,n,max)=>html`<label class="field">${n}<input value=${f[k]} maxlength=${max} onInput=${e=>up(k)(e.target.value)}/></label>`;
 return html`<${Head} title="프로필 수정" ok=${1} label="저장" on=${save}/><main class="form">
  ${me.cr?html`<button class="bgpick" onClick=${()=>pick().then(l=>l[0]&&up('bg')(l[0]))}><${Pic} s=${f.bg}/><span>배경 바꾸기</span></button>`:null}
  <button class="avpick" onClick=${()=>pick().then(l=>l[0]&&up('av')(l[0]))}><${Av} u=${{...me,av:f.av}} z=${92}/><span>프로필 사진 변경</span></button>
  ${In('nick','닉네임',20)}${In('handle','계정 ID',20)}${In('bio','자기소개',200)}${me.cr?html`${In('line','한 줄 소개',40)}${In('sns','SNS (쉼표로 구분)',120)}`:null}</main>`}
function Box(){const me=SP.me(),[cat,setC]=useState(SPD.CATS[0]),[line,setL]=useState('궁금한거 편하게 질문하세요.');
 if(me.cr)return html`<${Top} title="리퀘박스"/><main><${Empty} t="이미 리퀘박스가 있어요"><button class="btn red" onClick=${()=>SP.go('#/c/'+me.id)}>보러 가기</button></${Empty}></main>`;
 return html`<${Head} title="리퀘박스 만들기" ok=${line.trim()} label="만들기" on=${()=>{A.openBox(cat,line.trim());SP.go('#/c/'+me.id,1)}}/><main class="form"><p class="hint">${me.nick}님의 질문함을 열면 팬들의 질문을 받고 게시물을 올릴 수 있어요.</p><p class="lb">카테고리</p><div class="cats">${SPD.CATS.map(c=>html`<button key=${c} class=${'chip'+(cat===c?' on':'')} onClick=${()=>setC(c)}>${c}</button>`)}</div><${Txt} v=${line} set=${setL} max=${40} rows=${2} ph="한 줄 소개"/></main>`}
const won=n=>'₩'+n0(n);
function Charge(){const S=SP.S();return html`<${Top} title="스타 충전"/><main><div class="card wallet"><span>보유 스타</span><b>⭐ ${n0(S.wallet[S.me])}</b></div>
  <div class="card list">${SPD.PACKS.map(([n,w])=>html`<div key=${n} class="pack"><b>⭐ ${n}스타</b><button class="btn red sm" onClick=${()=>SP.ask('⭐ '+n+'스타를 충전할까요?','연습용 가상 충전이에요. 실제로 '+won(w)+'이 결제되지 않아요.','충전하기',()=>{A.charge(n,w);SP.tell('충전했어요','⭐ '+n+'스타가 더해졌어요.')})}>${won(w)}</button></div>`)}</div>
  <p class="hint">실제 결제 없이 가상 스타만 충전됩니다. 가격 표시는 앱스토어 앱 내 구입 표기예요. 기본 값은 1스타 = 100원이고 스토어에 따라 다를 수 있어요. 직접 충전하고 쓰지 않은 스타만 환불받을 수 있어요.</p><button class="btn wide" onClick=${()=>SP.go('#/wallet')}>충전·후원 내역 보기</button></main>`}
const TX={charge:'스타 충전',gift:'스타 선물',recv:'선물 받음',member:'멤버십',ask:'스타 요청',refund:'스타 환불'};
function Wallet(){const S=SP.S(),[f,setF]=useState('all'),l=S.tx.filter(t=>t.uid===S.me&&(f==='all'||(f==='charge'?t.type==='charge':f==='sent'?t.amt<0:t.amt>0&&t.type!=='charge'))).sort((a,b)=>b.t-a.t);
 return html`<${Top} title="후원 내역" right=${html`<button class="tb red" onClick=${()=>SP.go('#/charge')}>충전</button>`}/><main><div class="card wallet"><span>보유 스타</span><b>⭐ ${n0(S.wallet[S.me])}</b></div>
  <${Tabs} cls="line" v=${f} set=${setF} list=${[['all','전체'],['charge','충전 내역'],['sent','선물·사용'],['got','받은 내역']]}/>
  ${l.length?html`<div class="card list">${l.map(t=>{const o=t.to||t.from;return html`<div key=${t.id} class="txr"><div><b>${TX[t.type]||t.type}${o?' · '+(t.type==='recv'?t.nick||SP.U(o).nick:t.amt>0&&(t.type==='member'||t.type==='ask')?t.nick||'팬':SP.U(o).nick):''}</b>${t.msg&&html`<p>“${t.msg}”</p>`}<time>${day(t.t)}${t.won?' · '+won(t.won)+' (가상)':''}</time></div><em class=${t.amt>0?'plus':''}>${t.amt>0?'+':''}${n0(t.amt)} ⭐</em></div>`})}</div>`:html`<${Empty} t="내역이 없어요"/>`}</main>`}
function Members(){const S=SP.S(),l=S.sub.filter(x=>x.fan===S.me).sort((a,b)=>b.start-a.start);
 return html`<${Top} title="멤버십 목록"/><main>${l.length?l.map(x=>{const u=SP.U(x.cr),on=x.end>Date.now();return html`<div key=${x.id} class="card msub"><div class="who" onClick=${()=>SP.go('#/c/'+x.cr+'/member')}><${Av} u=${u} z=${44}/><div><b>${u.nick}</b><time>${day(x.start)} ~ ${day(x.end)}</time></div><span></span><em class=${'tg'+(on&&!x.cancel?' red':'')}>${!on?'종료':x.cancel?'해지 예약':'구독 중'}</em></div>
  <div class="two">${!on?html`<button class="btn red" onClick=${()=>SC.join(u)}>다시 가입</button>`:x.cancel?html`<button class="btn red" onClick=${()=>A.join(x.cr)}>해지 취소</button>`:html`<button class="btn" onClick=${()=>SC.cancelMember(x.cr)}>해지하기</button>`}<button class="btn" onClick=${()=>SP.go('#/c/'+x.cr+'/member')}>구독 관리</button></div></div>`}):html`<${Empty} t="가입한 멤버십이 없어요"><button class="btn red" onClick=${()=>SP.go('#/explore')}>크리에이터 찾기</button></${Empty}>`}</main>`}
function Likes(){const S=SP.S(),ids=S.likes[S.me]||[],l=ids.map(i=>[S.q.find(q=>q.id===i),S.posts.find(p=>p.id===i)]).map(([q,p])=>q&&SP.seeQ(q)?html`<${QCard} key=${q.id} q=${q}/>`:p&&SP.seeP(p)?html`<${PCard} key=${p.id} p=${p}/>`:null).filter(Boolean);
 return html`<${Top} title="좋아요한 콘텐츠"/><main>${l.length?html`<div class="feed">${l}</div>`:html`<${Empty} t="좋아요한 콘텐츠가 없어요"/>`}</main>`}
function Follows(){const S=SP.S(),l=(S.follow[S.me]||[]).map(SP.U).filter(u=>u.cr);
 return html`<${Top} title="팔로우 목록"/><main>${l.length?html`<div class="card list">${l.map(u=>html`<${SC.Row} key=${u.id} u=${u}/>`)}</div>`:html`<${Empty} t="팔로우한 크리에이터가 없어요"/>`}</main>`}
function History({kind}){const S=SP.S(),a=kind==='a',l=S.q.filter(q=>a?q.to===S.me&&q.status==='done':q.from===S.me).sort((x,y)=>y.t-x.t);
 return html`<${Top} title=${a?'내 답변 내역':'내 질문 내역'}/><main>${l.length?html`<div class="feed">${l.map(q=>html`<${QCard} key=${q.id} q=${q}/>`)}</div>`:html`<${Empty} t="아직 내역이 없어요"/>`}</main>`}
const Blocks=()=>{const S=SP.S(),l=S.block[S.me]||[];return html`<${Top} title="차단 목록"/><main>${l.length?html`<div class="card list">${l.map(b=>html`<div key=${b.id} class="row">${S.users[b.uid]&&!b.label.startsWith('익명 #')?html`<${Av} u=${S.users[b.uid]} z=${40}/>`:html`<${Anon} z=${40}/>`}<div><b>${b.label}</b><p>${day(b.t)} 차단</p></div><button class="fbtn on" onClick=${()=>A.unblock(b.uid)}>차단 해제</button></div>`)}</div>`:html`<${Empty} t="차단한 사용자가 없어요"/>`}<p class="hint">익명 질문자는 누구인지 드러나지 않고 번호로만 표시돼요.</p></main>`};
const NS=[['answer','새 질문 답변'],['question','새 질문 (크리에이터)'],['post','크리에이터 새 게시물'],['like','좋아요'],['cmt','댓글'],['star','후원'],['member','멤버십'],['dm','프라이빗 메시지'],['system','시스템·팔로우']];
function NotiSet(){const S=SP.S();return html`<${Top} title="알림 설정"/><main><div class="card opts">${NS.map(([k,n])=>html`<${Sw} key=${k} on=${S.set.noti[k]} set=${v=>A.notiOpt(k,v?1:0)} label=${n}/>`)}</div><p class="hint">끈 종류는 앞으로 ‘나’ 팬 계정에 쌓이지 않아요.</p></main>`}
const reset=()=>SP.ask('처음 상태로 되돌릴까요?','내가 보낸 질문, 게시물, 올린 사진이 모두 지워져요.','되돌리기',()=>{A.reset();SP.go('#/home',1)});
function Settings(){const S=SP.S();return html`<${Top} title="설정"/><main><div class="card opts"><${Sw} on=${S.set.dark} set=${v=>A.opt('dark',v?1:0)} label="다크 모드"/><${Sw} on=${S.set.auto} set=${v=>A.opt('auto',v?1:0)} label="샘플 크리에이터 자동 답장" note="프라이빗 메시지에 준비된 문장으로 답해요"/></div>
  <div class="card menu2"><${Item} ic="bell" n="알림 설정" to="#/noti-set"/><${Item} ic="ban" n="차단 목록" to="#/blocks"/><${Item} ic="flag" n="이용약관" on=${()=>open('https://spin-spin.com/more/policy','_blank','noopener')}/><${Item} ic="trash" n="처음 상태로" on=${reset} red=${1}/></div>
  <p class="hint">스핀스핀을 참고한 연습용 시뮬레이터예요. 사람·글은 모두 지어낸 것이고 결제는 실제가 아니에요.</p></main>`}
function Login(){const S=SP.S(),go=i=>{A.login(i);SP.go('#/home',1)},crs=Object.values(S.users).filter(u=>u.cr);
 return html`<main class="login"><${Logo} s=${40}/><p>크리에이터와 팬덤을 연결하는 익명 Q&A</p>
  <button class="btn red wide" onClick=${()=>go('me')}>팬으로 시작하기<small>${S.users.me.nick}</small></button>
  <h2>크리에이터 계정으로 로그인</h2><div class="card list">${crs.map(u=>html`<button key=${u.id} class="row" onClick=${()=>go(u.id)}><${Av} u=${u} z=${40}/><div><b>${u.nick}<small>@${u.handle}</small></b><p>답변 대기 ${S.q.filter(q=>q.to===u.id&&q.status==='wait').length}개</p></div></button>`)}</div>
  <p class="hint">연습용 로그인이라 비밀번호를 받지 않아요.</p></main>`}
Object.assign(SC,{Noti,My,Edit,Box,Charge,Wallet,Members,Likes,Follows,History,Blocks,NotiSet,Settings,Login,reset});
})();
