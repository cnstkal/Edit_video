/* 질문 보내기 · 답변 남기기 · 질문/게시물 보기 · 게시물 쓰기 · 질문 탭 */
(function(){
const{html,useState,useEffect,Ic,Av,Anon,Pic,n0,ago,Top,Tabs,Empty,Sw,QCard,PCard,Comments,pick,KIND}=UI,A=SP.A;
const gone=t=>html`<${Top} title=""/><main><${Empty} t=${t}/></main>`;
const Txt=({v,set,max,ph,rows})=>html`<div class="ta"><textarea value=${v} maxlength=${max} rows=${rows||6} placeholder=${ph} aria-label=${ph} onInput=${e=>set(e.target.value)}></textarea><small>${v.length}/${max}</small></div>`;
const leave=dirty=>dirty?SP.ask('작성을 그만할까요?','쓰던 내용은 저장되지 않아요.','그만하기',SP.back):SP.back();
const Head=({title,ok,label,dirty,on})=>html`<${Top} left=${html`<button class="tb" onClick=${()=>leave(dirty)}>취소</button>`} title=${title} right=${html`<button class="tb red" disabled=${!ok} onClick=${on}>${label}</button>`}/>`;
function Ask({id}){const S=SP.S(),u=S.users[id],[t,setT]=useState(''),[an,setAn]=useState(true),[pub,setPub]=useState(true),[star,setStar]=useState(0),[done,setDone]=useState(null),have=S.wallet[S.me]||0;
 if(!u||!u.cr||id===S.me)return gone('질문을 보낼 수 없어요');
 if(done){const q=S.q.find(x=>x.id===done);return html`<main class="done"><div class="okmark"><${Ic} n="check" z=${38} w=${3}/></div><h2>질문을 보냈어요</h2><p>${u.nick}님이 답변하면 알림으로 알려 드릴게요.</p>
   ${q&&html`<${QCard} q=${q}/>`}<button class="btn red wide" onClick=${()=>SP.go('#/q/'+done,1)}>보낸 질문 확인하기</button><button class="btn wide" onClick=${()=>SP.go('#/c/'+id,1)}>${u.nick}님 질문함으로</button>
   <button class="demo" onClick=${()=>{A.login(id);SP.go('#/answer/'+done,1)}}>연습: ${u.nick} 계정으로 바꿔 답변해 보기 ›</button></main>`}
 const send=()=>{if(star>have)return SP.ask('스타가 부족해요','충전하러 갈까요?','충전하기',()=>SP.go('#/charge'));const r=A.ask({to:id,text:t.trim(),anon:an,pub,star});r.err?SP.tell('보낼 수 없어요',r.err):setDone(r.id)};
 if(!u.open)return gone('지금은 질문함이 닫혀 있어요');
 return html`<${Head} title="질문 남기기" ok=${t.trim()} dirty=${t.trim()} label="보내기" on=${send}/><main class="form">
  <div class="to2"><${Av} u=${u} z=${40}/><div><b>${u.box}</b><small>${an?'익명으로 보내요. 크리에이터에게도 내가 누구인지 보이지 않아요.':SP.me().nick+' 닉네임이 함께 보내져요.'}</small></div></div>
  <${Txt} v=${t} set=${setT} max=${500} ph="궁금한 것을 편하게 적어 주세요" rows=${8}/>
  <div class="card opts"><${Sw} on=${an} set=${setAn} label="익명 질문" note="닉네임과 프로필을 숨겨요"/><${Sw} on=${pub} set=${setPub} label="질문 공개" note=${pub?'답변이 달리면 다른 팬도 볼 수 있어요':'나와 크리에이터만 볼 수 있어요'}/>
   <div class="starpick"><span>스타 요청 <small>보유 ⭐ ${n0(have)}</small></span><div>${[0,5,10,20,50].map(v=>html`<button key=${v} class=${'chip'+(star===v?' on':'')} aria-pressed=${star===v} onClick=${()=>setStar(v)}>${v?'⭐ '+v:'없음'}</button>`)}</div><small>스타를 붙인 질문은 크리에이터에게 먼저 보여요. 보낸 뒤에는 취소할 수 없고, 크리에이터가 답변 전에 지우면 돌려받아요.</small></div></div>
  <p class="hint">욕설·비방·개인정보를 담은 질문은 차단될 수 있어요.</p></main>`}
function Answer({id}){const S=SP.S(),q=S.q.find(x=>x.id===id),ok=q&&q.to===S.me,a=ok&&q.a||{},[t,setT]=useState(a.text||''),[img,setImg]=useState(a.img||''),[kind,setK]=useState(a.img?'img':'plain'),[vis,setVis]=useState(a.vis||'all'),[more,setMore]=useState(false);
 if(!ok)return gone('답변할 수 있는 질문이 없어요');
 const up=()=>{const first=q.status!=='done';A.answer(id,{text:t.trim(),img:kind==='img'?img:'',vis});SP.go('#/q/'+id,1);SP.tell(first?'답변을 공개했어요':'답변을 고쳤어요',!q.pub||vis==='private'?'질문한 팬에게만 보여요.':vis==='m'?'멤버십 가입자와 질문한 팬이 볼 수 있어요.':'모두가 볼 수 있어요.')};
 return html`<${Head} title="답변 남기기" ok=${t.trim()||(kind==='img'&&img)} dirty=${t.trim()!==(a.text||'')} label="등록" on=${up}/><main class="form">
  <button class="quote" onClick=${()=>setMore(!more)}><${Anon} z=${24}/><span class=${more?'':'one'}>${q.text}</span>${q.star?html`<em class="star">⭐ ${q.star}</em>`:null}</button>
  <${Tabs} cls="pill left" v=${kind} set=${setK} list=${[['plain','그냥'],['img','그림'],['long','글']]}/>
  ${kind==='img'&&html`<button class="drop" onClick=${()=>pick().then(l=>l[0]&&setImg(l[0]))}>${img?html`<${Pic} s=${img}/>`:html`<span>이미지 올리기</span><i><${Ic} n="image"/></i>`}</button>${img&&html`<button class="btn sm" onClick=${()=>setImg('')}>사진 빼기</button>`}`}
  <${Txt} v=${t} set=${setT} max=${kind==='long'?3000:500} rows=${kind==='long'?14:5} ph=${kind==='long'?'긴 글로 답변해 보세요':'답변을 적어 주세요'}/>
  ${q.pub?html`<div class="card opts"><p class="lb">답변 공개 범위</p><div class="seg">${[['all','전체 공개'],['m','멤버십 전용'],['private','질문자만']].map(([k,n])=>html`<button key=${k} class=${vis===k?'on':''} aria-pressed=${vis===k} onClick=${()=>setVis(k)}>${n}</button>`)}</div></div>`:html`<p class="hint">비공개 질문이라 답변은 질문한 팬에게만 보여요.</p>`}</main>`}
function QView({id}){const S=SP.S(),q=S.q.find(x=>x.id===id);
 if(!q||!SP.seeQ(q))return gone('삭제됐거나 볼 수 없는 질문이에요');
 const owner=q.to===S.me,mine=q.from===S.me;
 return html`<${Top} title=${q.status==='done'?'답변':'질문'}/><main><${QCard} q=${q} full=${1}/>
  ${mine&&html`<div class="card opts"><${Sw} on=${q.pub} set=${v=>A.pubQ(q.id,v)} label="질문 공개" note=${q.pub?'답변이 달리면 다른 팬도 볼 수 있어요':'나와 크리에이터만 볼 수 있어요'}/>${q.status==='wait'&&html`<button class="demo" onClick=${()=>{A.login(q.to);SP.go('#/answer/'+q.id)}}>연습: ${SP.U(q.to).nick} 계정으로 바꿔 답변해 보기 ›</button>`}</div>`}
  ${owner&&html`<div class="card opts">${q.status==='done'&&q.pub?html`<p class="lb">답변 공개 범위</p><div class="seg">${[['all','전체 공개'],['m','멤버십 전용'],['private','질문자만']].map(([k,n])=>html`<button key=${k} class=${q.a.vis===k?'on':''} onClick=${()=>A.vis(q.id,k)}>${n}</button>`)}</div>`:null}<button class="btn red wide" onClick=${()=>SP.go('#/answer/'+q.id)}>${q.status==='done'?'답변 수정':'답변하기'}</button></div>`}
  <${Comments} x=${q.id} owner=${q.to} path=${'#/q/'+q.id} locked=${SP.locked(q)}/></main>`}
function PView({id}){const S=SP.S(),p=S.posts.find(x=>x.id===id);
 if(!p||!SP.seeP(p))return gone('삭제됐거나 볼 수 없는 게시물이에요');
 return html`<${Top} title="게시물"/><main><${PCard} p=${p} full=${1}/><${Comments} x=${p.id} owner=${p.by} path=${'#/p/'+p.id} locked=${p.mem&&!SP.member(p.by)}/></main>`}
function Write({id}){const S=SP.S(),old=id&&S.posts.find(p=>p.id===id&&p.by===S.me),[kind,setK]=useState(old?old.kind:'daily'),[t,setT]=useState(old?old.text:''),[imgs,setI]=useState(old?old.imgs:[]),[mem,setM]=useState(old?!!old.mem:false);
 if(!SP.me().cr||(id&&!old))return gone('크리에이터만 게시물을 쓸 수 있어요');
 const up=()=>{const o={kind,text:t.trim(),imgs,mem:mem?1:0};if(old){A.editPost(id,o);SP.back()}else{const nid=A.post(o);SP.go('#/p/'+nid,1)}};
 return html`<${Head} title=${old?'게시물 수정':'게시물 작성'} ok=${t.trim()||imgs.length} dirty=${!old&&(t.trim()||imgs.length)} label="게시" on=${up}/><main class="form">
  <div class="cats">${Object.entries(KIND).map(([k,n])=>html`<button key=${k} class=${'chip'+(kind===k?' on':'')} aria-pressed=${kind===k} onClick=${()=>setK(k)}>${n}</button>`)}</div>
  <${Txt} v=${t} set=${setT} max=${2000} rows=${8} ph=${kind==='notice'?'팬들에게 알릴 내용을 적어 주세요':kind==='letter'?'팬들에게 전하고 싶은 말을 적어 주세요':'오늘의 이야기를 들려주세요'}/>
  <div class="thumbs">${imgs.map((s,i)=>html`<span key=${s+i}><${Pic} s=${s}/><button aria-label="사진 빼기" onClick=${()=>setI(imgs.filter((_,j)=>j!==i))}><${Ic} n="x" z=${13}/></button></span>`)}${imgs.length<4&&html`<button class="add" onClick=${()=>pick(1).then(l=>setI([...imgs,...l].slice(0,4)))}><${Ic} n="image"/><small>${imgs.length}/4</small></button>`}</div>
  <div class="card opts"><${Sw} on=${mem} set=${setM} label="멤버십 전용" note="멤버십 가입자만 볼 수 있어요"/></div></main>`}
const chooser=()=>SP.menu(SP.creators().filter(u=>u.id!==SP.S().me&&u.open).map(u=>['ask',u.nick+' @'+u.handle,()=>SP.go('#/write-q/'+u.id)]),'누구에게 질문할까요?');
let tabK='';
function AskTab(){const S=SP.S(),me=SP.me(),[box,setBox]=useState(tabK||(me.cr?'in':'out')),[st,setSt]=useState('all');
 const set=v=>setBox(tabK=v),inn=box==='in'&&me.cr,all=S.q.filter(q=>inn?q.to===S.me:q.from===S.me).filter(SP.seeQ).sort((a,b)=>(inn&&a.status==='wait'&&b.status==='wait'?b.star-a.star:0)||b.t-a.t),l=all.filter(q=>st==='all'||q.status===st),c=k=>all.filter(q=>q.status===k).length;
 return html`<${Top} left=${null} title="질문" right=${html`<button class="tb red" onClick=${chooser}>질문 보내기</button>`}/><main>
  ${me.cr?html`<${Tabs} cls="line" v=${box} set=${set} list=${[['in','받은 질문'],['out','보낸 질문']]}/>`:null}
  <div class="cats">${[['all','전체 '+all.length],['wait','답변 대기 '+c('wait')],['done','답변 완료 '+c('done')]].map(([k,n])=>html`<button key=${k} class=${'chip'+(st===k?' on':'')} aria-pressed=${st===k} onClick=${()=>setSt(k)}>${n}</button>`)}</div>
  ${l.length?html`<div class="feed">${l.map(q=>html`<${QCard} key=${q.id} q=${q} noHead=${inn}/>`)}</div>`:html`<${Empty} t=${inn?'받은 질문이 없어요':'보낸 질문이 없어요'}>${!inn&&html`<button class="btn red" onClick=${chooser}>첫 질문 보내기</button>`}</${Empty}>`}</main>`}
window.SC=Object.assign(window.SC||{},{Ask,Answer,QView,PView,Write,AskTab,chooser,Txt,Head});
})();
