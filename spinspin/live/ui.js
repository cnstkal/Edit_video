/* 공용 조각: 아이콘·사진·프로필·판·확인 창·카드 */
(function(){
const{useState,useEffect,useRef}=React,h=React.createElement,html=htm.bind(h),A=SP.A;
const Ic=({n,z,fill,c,w})=>html`<svg class=${'ic '+(c||'')} viewBox="0 0 24 24" width=${z||22} height=${z||22} aria-hidden="true" fill=${fill?'currentColor':'none'} stroke="currentColor" stroke-width=${w||1.8} stroke-linecap="round" stroke-linejoin="round"><path d=${SPP.I[n]}/></svg>`;
const Logo=({s,white})=>html`<span class=${'logo'+(white?' wh':'')} style=${{fontSize:(s||22)+'px'}}><svg viewBox="4 2 30 36" aria-hidden="true"><path d=${SPP.MARK}/></svg>pin spin</span>`;
function useSrc(k){const[,up]=useState(0),up8=k&&k.startsWith('f-')&&!SP.F[k];useEffect(()=>{if(up8)SP.getF(k).then(()=>up(x=>x+1))},[k]);return!k?'':k.startsWith('f-')?SP.F[k]||'':k}
const Pic=({s,cls,alt,onClick})=>{const u=useSrc(s);return u?html`<img class=${cls||''} src=${u} alt=${alt||''} onClick=${onClick} loading="lazy" draggable="false"/>`:html`<span class=${'noimg '+(cls||'')}></span>`};
const Anon=({z})=>html`<span class="av anon" style=${{width:z,height:z}}><svg viewBox="0 0 24 24"><path d=${SPP.ANON}/></svg></span>`;
const Av=({u,z,go})=>{const e=go&&u&&u.cr?ev=>{ev.stopPropagation();SP.go('#/c/'+u.id)}:null;return !u||!u.av?html`<span onClick=${e}><${Anon} z=${z||40}/></span>`:html`<span class=${'av'+(e?' tap':'')} style=${{width:z||40,height:z||40}} onClick=${e}><${Pic} s=${u.av} alt=${u.nick}/></span>`};
const p2=n=>String(n).padStart(2,'0');
const ago=t=>{const s=(Date.now()-t)/1000;if(s<60)return'방금';if(s<3600)return Math.floor(s/60)+'분 전';if(s<86400)return Math.floor(s/3600)+'시간 전';if(s<86400*7)return Math.floor(s/86400)+'일 전';const d=new Date(t);return d.getFullYear()+'.'+p2(d.getMonth()+1)+'.'+p2(d.getDate())};
const day=t=>{const d=new Date(t);return d.getFullYear()+'.'+p2(d.getMonth()+1)+'.'+p2(d.getDate())};
const clock=t=>{const d=new Date(t),x=d.getHours();return(x<12?'오전 ':'오후 ')+(x%12||12)+':'+p2(d.getMinutes())};
const n0=n=>Number(n||0).toLocaleString('ko-KR');
/* 길 찾기 (주소 #/…) */
let depth=(history.state||{}).d||0;
SP.go=(to,rep)=>{if(location.hash===to)return;rep?history.replaceState({d:depth},'',to):history.pushState({d:++depth},'',to);dispatchEvent(new Event('sproute'))};
SP.back=()=>{if(depth>0)history.back();else SP.go('#/home',1)};
addEventListener('popstate',()=>{depth=(history.state||{}).d||0;SP.close(true);dispatchEvent(new Event('sproute'))});
/* 판과 확인 창 */
let OV=[],ovn=0;const OL=new Set(),ovp=()=>OL.forEach(f=>f(ovn++));
SP.sheet=(render,cls)=>{OV=[...OV,{k:++ovn,render,cls}];ovp()};
SP.close=all=>{OV=all?[]:OV.slice(0,-1);ovp()};
function Over(){const[,up]=useState(0);useEffect(()=>(OL.add(up),()=>OL.delete(up)),[]);SP.useS();
 return OV.map(o=>html`<div key=${o.k} class=${'ov '+(o.cls||'')} onClick=${e=>{if(e.target===e.currentTarget)SP.close()}}><div class="box" role="dialog" aria-modal="true">${o.render()}</div></div>`)}
SP.tell=(title,body,then)=>SP.sheet(()=>html`<h4>${title}</h4>${body&&html`<p>${body}</p>`}<div class="two"><button class="btn red" onClick=${()=>{SP.close();then&&then()}}>확인</button></div>`,'dlg');
SP.ask=(title,body,yes,then)=>SP.sheet(()=>html`<h4>${title}</h4>${body&&html`<p>${body}</p>`}<div class="two"><button class="btn" onClick=${()=>SP.close()}>취소</button><button class="btn red" onClick=${()=>{SP.close();then()}}>${yes}</button></div>`,'dlg');
const Menu=({title,items})=>html`<div class="menu">${title&&html`<h4>${title}</h4>`}${items.filter(Boolean).map(([ic,n,f,red])=>html`<button key=${n} class=${red?'danger':''} onClick=${()=>{SP.close();f()}}><${Ic} n=${ic}/>${n}</button>`)}</div>`;
SP.menu=(items,title)=>SP.sheet(()=>html`<${Menu} title=${title} items=${items}/>`,'sh');
/* 신고·공유·차단 */
SP.report=(ref,kind,uid,label)=>SP.sheet(()=>html`<div class="menu"><h4>${kind} 신고 사유</h4>${['욕설·비방','성적인 내용','스팸·광고','개인정보 노출','사칭·도용','그 밖의 문제'].map(w=>html`<button key=${w} onClick=${()=>{SP.close();A.report(ref,kind,w);SP.tell('신고가 접수됐어요',kind==='사용자'?'운영 정책에 따라 확인할게요.':'신고한 내용은 내 화면에서 숨겼어요. 운영 정책에 따라 확인할게요.',()=>{if(uid&&uid!==SP.S().me&&!SP.blocked(SP.S().me,uid))SP.ask('차단도 할까요?','차단하면 서로의 질문과 메시지가 막혀요.','차단',()=>A.block(uid,label||SP.U(uid).nick))})}}>${w}</button>`)}</div>`,'sh');
const url=p=>location.href.split('#')[0]+p;
const copy=s=>(navigator.clipboard&&isSecureContext?navigator.clipboard.writeText(s):Promise.reject()).catch(()=>{const t=document.createElement('textarea');t.value=s;document.body.appendChild(t);t.select();document.execCommand('copy');t.remove()});
SP.share=(path,title)=>SP.menu([['link','링크 복사',()=>copy(url(path)).then(()=>SP.tell('링크를 복사했어요',url(path)))],
 ['share','X에 공유하기',()=>open('https://twitter.com/intent/tweet?text='+encodeURIComponent(title),'_blank','noopener')],
 navigator.share&&['send','다른 앱으로 공유',()=>navigator.share({title:'SpinSpin',text:title,url:url(path)}).catch(()=>{})]],'공유하기');
/* 뼈대 조각 */
const Top=({title,sub,left,right,cls})=>html`<header class=${'top '+(cls||'')}>${left!==undefined?left:html`<button class="ib" aria-label="뒤로" onClick=${()=>SP.back()}><${Ic} n="back" z=${24}/></button>`}<h1>${title}${sub&&html`<small>${sub}</small>`}</h1><div class="r">${right}</div></header>`;
const Tabs=({v,set,list,cls})=>html`<div class=${'tabs '+(cls||'')} role="tablist">${list.map(([k,n,c])=>html`<button key=${k} role="tab" aria-selected=${v===k} class=${v===k?'on':''} onClick=${()=>set(k)}>${n}${c?html`<i>${c}</i>`:null}</button>`)}</div>`;
const Empty=({t,children})=>html`<div class="empty"><${Anon} z=${56}/><p>${t}</p>${children}</div>`;
const Sw=({on,set,label,note})=>html`<label class="sw"><span>${label}${note&&html`<small>${note}</small>`}</span><input type="checkbox" role="switch" checked=${!!on} onChange=${e=>set(e.target.checked)}/><b></b></label>`;
/* 사진 고르기 */
const pick=async(multi)=>new Promise(res=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.multiple=!!multi;i.style.display='none';document.body.appendChild(i);i.onchange=async()=>{const out=[];for(const f of [...i.files].slice(0,4)){try{out.push(await SP.putImg(f))}catch(e){SP.tell('사진을 열 수 없어요','다른 사진을 골라 주세요.')}}i.remove();res(out)};i.click()});
const zoom=s=>SP.sheet(()=>html`<${Pic} s=${s} onClick=${()=>SP.close()}/>`,'zoom');
const Imgs=({l})=>l&&l.length?html`<div class=${'imgs n'+Math.min(l.length,4)}>${l.slice(0,4).map((s,i)=>html`<button key=${i} aria-label="사진 크게 보기" onClick=${e=>{e.stopPropagation();zoom(s)}}><${Pic} s=${s}/></button>`)}</div>`:null;
const stop=f=>e=>{e.stopPropagation();f()};
/* 좋아요·댓글·공유 줄 */
const Acts=({x,owner,path,text,more})=>{const me=SP.S().me,on=SP.has('likes',me,x.id),c=SP.cms(x.id).length;return html`<div class="acts">
 <button class=${on?'on':''} aria-pressed=${on} aria-label="좋아요" onClick=${stop(()=>A.like(x.id,owner,path,text))}><${Ic} n="heart" z=${19} fill=${on}/>${n0(SP.likeN(x))}</button>
 <button aria-label="댓글" onClick=${stop(()=>SP.go(path))}><${Ic} n="cmt" z=${19}/>${c}</button>
 <button aria-label="공유" onClick=${stop(()=>SP.share(path,text))}><${Ic} n="share" z=${19}/></button>
 <span></span><button aria-label="더 보기" onClick=${stop(more)}><${Ic} n="more" z=${20} w=${3}/></button></div>`};
/* 질문자 표시: 익명이면 누구에게도 이름이 안 보임 */
const asker=q=>q.anon?'익명':q.nick;
const delQ=q=>SP.ask('질문을 삭제할까요?',q.status==='wait'&&q.star?(SP.S().me===q.to?'답변 전이라 질문자에게 '+q.star+'스타를 돌려줘요.':'스타 요청은 취소할 수 없어 '+q.star+'스타는 돌려받지 못해요.'):'삭제하면 되돌릴 수 없어요.','삭제',()=>{A.delQ(q.id);if(location.hash==='#/q/'+q.id)SP.back()});
function qMenu(q){const me=SP.S().me,mine=q.from===me,owner=q.to===me,done=q.status==='done',path='#/q/'+q.id;
 SP.menu([done&&['link','답변 링크 복사',()=>copy(url(path)).then(()=>SP.tell('링크를 복사했어요',url(path)))],
 mine&&['lock',q.pub?'질문 비공개로 바꾸기':'질문 공개하기',()=>{A.pubQ(q.id,!q.pub)}],
 owner&&['pen',done?'답변 수정':'답변하기',()=>SP.go('#/answer/'+q.id)],
 (mine||owner)&&['trash','질문 삭제',()=>delQ(q),1],
 owner&&q.from!==me&&['ban','이 질문자 차단',()=>SP.ask('질문자를 차단할까요?','누구인지는 알 수 없고, 앞으로 이 사람의 질문과 메시지가 막혀요.','차단',()=>{A.block(q.from,q.anon?'익명 #'+SP.tag(q.from):q.nick);if(!done)A.delQ(q.id)}),1],
 !mine&&['flag','질문 신고',()=>SP.report(q.id,'질문',owner?q.from:null,q.anon?'익명 #'+SP.tag(q.from):q.nick),1],
 !mine&&!owner&&['flag','크리에이터 신고',()=>SP.report('u:'+q.to,'사용자',q.to),1]])}
const Lock=({cr,what})=>html`<div class="lock" onClick=${e=>e.stopPropagation()}><${Ic} n="lock" z=${24}/><b>멤버십 전용 ${what}</b><button class="btn red sm" onClick=${()=>SP.go('#/c/'+cr+'/member')}>멤버십 가입하기</button></div>`;
const QCard=({q,full,noHead})=>{const c=SP.U(q.to),me=SP.S().me,mine=q.from===me,done=q.status==='done',path='#/q/'+q.id,lk=SP.locked(q);
 return html`<article class=${'card qc'+(full?' full':'')} onClick=${full?null:()=>SP.go(path)}>
  ${!noHead&&html`<div class="to" onClick=${stop(()=>SP.go('#/c/'+c.id))}><${Av} u=${c} z=${22}/><b>${c.nick}</b>의 질문함</div>`}
  <div class="who">${q.anon?html`<${Anon} z=${30}/>`:html`<${Av} u=${SP.S().users[q.from]} z=${30}/>`}<b>${asker(q)}</b>${q.anon?html`<em class="tg">익명 질문</em>`:null}${mine&&html`<em class="tg mine">내 질문</em>`}${!q.pub&&html`<em class="tg"><${Ic} n="lock" z=${11}/>비공개</em>`}<span></span>${q.star?html`<em class="star">⭐ ${q.star}</em>`:null}</div>
  <p class="qt">${q.text}</p><time>${ago(q.t)} 질문</time>
  ${done?html`<div class="ans"><div class="who"><${Av} u=${c} z=${28} go=${1}/><b>${c.nick}</b>${q.a.vis!=='all'&&html`<em class="tg red">${q.a.vis==='m'?'멤버십':'나만 보기'}</em>`}<span></span><time>${ago(q.a.t)} 답변</time></div>${lk?html`<${Lock} cr=${c.id} what="답변"/>`:html`<p>${q.a.text}</p><${Imgs} l=${q.a.img?[q.a.img]:[]}/>`}</div>`
  :html`<div class="wait"><i></i>답변 대기 중이에요${q.to===me&&html`<button class="btn red sm" onClick=${stop(()=>SP.go('#/answer/'+q.id))}>답변하기</button>`}</div>`}
  <${Acts} x=${q} owner=${q.to} path=${path} text=${q.text} more=${()=>qMenu(q)}/></article>`};
const KIND={text:'글',photo:'사진',daily:'일상',notice:'공지',letter:'팬에게'};
function pMenu(p){const me=SP.S().me,own=p.by===me;SP.menu([['link','링크 복사',()=>copy(url('#/p/'+p.id)).then(()=>SP.tell('링크를 복사했어요',url('#/p/'+p.id)))],
 own&&['pen','게시물 수정',()=>SP.go('#/write/'+p.id)],own&&['trash','게시물 삭제',()=>SP.ask('게시물을 삭제할까요?','삭제하면 되돌릴 수 없어요.','삭제',()=>{A.delPost(p.id);if(location.hash==='#/p/'+p.id)SP.back()}),1],
 !own&&['flag','게시물 신고',()=>SP.report(p.id,'게시물'),1],!own&&['flag','크리에이터 신고',()=>SP.report('u:'+p.by,'사용자',p.by),1],
 !own&&['ban','크리에이터 차단',()=>SP.ask(SP.U(p.by).nick+'님을 차단할까요?','이 크리에이터의 글과 질문함이 보이지 않아요.','차단',()=>A.block(p.by,SP.U(p.by).nick)),1]])}
const PCard=({p,full})=>{const c=SP.U(p.by),lk=p.mem&&!SP.member(p.by),path='#/p/'+p.id;
 return html`<article class=${'card pc'+(full?' full':'')} onClick=${full?null:()=>SP.go(path)}>
  <div class="who"><${Av} u=${c} z=${38} go=${1}/><div><b>${c.nick}</b><time>${ago(p.t)}</time></div><span></span>${p.mem?html`<em class="tg red">멤버십</em>`:null}<em class=${'tg'+(p.kind==='notice'?' dk':'')}>${KIND[p.kind]}</em></div>
  ${lk?html`<${Lock} cr=${p.by} what="게시물"/>`:html`<p class="body">${p.text}</p><${Imgs} l=${p.imgs}/>`}
  <${Acts} x=${p} owner=${p.by} path=${path} text=${lk?c.nick+'님의 멤버십 게시물':p.text} more=${()=>pMenu(p)}/></article>`};
const Comments=({x,owner,path,locked})=>{const[t,setT]=useState(''),[an,setAn]=useState(true),S=SP.S(),list=SP.cms(x);if(locked)return null;
 const send=e=>{e.preventDefault();const v=t.trim();if(!v)return;A.comment(x,v,an&&owner!==S.me,owner,path);setT('')};
 return html`<section class="cms"><h3>댓글 ${list.length}</h3>${list.length?list.map(c=>{const u=S.users[c.by],cr=c.by===owner;return html`<div key=${c.id} class="cm">${c.nick&&u?html`<${Av} u=${u} z=${30} go=${1}/>`:html`<${Anon} z=${30}/>`}<div><b>${c.nick||'익명'}${cr&&html`<em class="tg red">크리에이터</em>`}</b><p>${c.text}</p><time>${ago(c.t)}</time></div>
  <button class="ib" aria-label="댓글 메뉴" onClick=${()=>SP.menu([(c.by===S.me||owner===S.me)&&['trash','댓글 삭제',()=>A.uncomment(c.id),1],c.by!==S.me&&['flag','댓글 신고',()=>SP.report(c.id,'댓글',c.by,c.nick||'익명 #'+SP.tag(c.by)),1],c.by!==S.me&&['ban','작성자 차단',()=>A.block(c.by,c.nick||'익명 #'+SP.tag(c.by)),1]])}><${Ic} n="more" z=${18} w=${3}/></button></div>`}):html`<p class="none">첫 댓글을 남겨 보세요</p>`}
 <form class="cin" onSubmit=${send}>${owner!==S.me&&html`<button type="button" class=${'chip'+(an?' on':'')} aria-pressed=${an} onClick=${()=>setAn(!an)}>익명</button>`}<input value=${t} onInput=${e=>setT(e.target.value)} placeholder="댓글을 남겨 주세요" maxlength="200" aria-label="댓글"/><button class="ib send" aria-label="댓글 등록" disabled=${!t.trim()}><${Ic} n="send"/></button></form></section>`};
window.UI={html,h,useState,useEffect,useRef,Ic,Logo,Pic,Av,Anon,ago,day,clock,n0,Top,Tabs,Empty,Sw,pick,zoom,Imgs,Lock,QCard,PCard,Comments,Over,KIND,qMenu,stop,url};
})();
