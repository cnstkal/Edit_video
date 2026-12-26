/* 배민 홈 */
window.BMH=function(X,R,S,A,B){
const{ic,b,ib,num,im}=X,{esc,$}=R,{sec,rail,s:s_,ad,near,won}=B,{hs}=BMD,Z=B.Z;
const all=()=>BMD.S.filter(s=>near(s)&&B.opn(s)),srt=(l,f)=>l.slice().sort((a,b)=>f(b)-f(a));
const mn=q=>{const o=B.mi(q);return o&&o.m?`<button type="button" class="k-mm" data-a="mn" data-v="${q}">${im(o.m.im,'',o.m.n)}<b>${esc(o.m.n)}</b><small>${esc(o.s.n)}</small><em>${won(B.pr(o.m))}</em></button>`:''};B.mm=mn;
/* 시간에 맞춘 오늘의 발견 */
const now=()=>{const h=new Date().getHours();return h<5?['밤늦게 생각나는 한 그릇',['chicken','jokbal','japanese']]:h<11?['아침은 가볍게',['cafe','dosirak','salad']]:h<14?['점심 뭐 먹지?',['korean','chinese','dosirak']]:h<17?['오후엔 달콤하게',['cafe','bunsik']]:['저녁은 든든하게',['jjim','pizza','korean','jokbal']]};
/* 주문 기록으로 고른 종류 */
B.taste=()=>{const n={};S.od.forEach(o=>{const s=s_(o.s);if(s&&!s.mart)n[s.c]=(n[s.c]||0)+3});S.jj.forEach(q=>{const s=s_(q.i);if(s)n[s.c]=(n[s.c]||0)+1});return srt(all(),s=>(n[s.c]||0)+s.rt+hs(s.id)*2)};
const SV=[['ls','w|b','배민배달','moped','한 집만 빠르게'],['ls','w|s','가게배달','storefront','동네 맛집'],['ls','w|p','픽업','handbag','배달팁 0원'],['mt0','','장보기·쇼핑','shopping-cart','마트·편의점'],['mt','mtb','B마트','lightning','30분 안에'],['gft','','선물하기','gift','마음 한 끼'],['mt','mtp','전국특가','package','산지직송'],['clb','','배민클럽','crown-simple','무료배달']];
const live=()=>S.od.filter(o=>!o.cx&&o.st<B.end(o));
B.home=()=>{const a=ad(),L=all(),[nt,nc]=now(),re=[...new Map(S.od.filter(o=>s_(o.s)&&!s_(o.s).mart).map(o=>[o.s,o])).values()].slice(0,6),tops=srt(L.flatMap(s=>s.m.filter(m=>m.top).map(m=>[m.id,s.rv*hs(m.id+a.z)])),q=>q[1]).slice(0,10),lv=live();
return`<header class="k-h"><div>${b('adr',`<b>${esc(a.n)}</b>${ic('caret-down',16)}<small>${esc(a.a)} ${esc(a.d)}</small>`,{c:'k-adr'})}${ib('ibx','bell','알림',{bd:B.unn()||''})}${ib('ct','shopping-cart','장바구니',{bd:B.cn()||''})}</div>${b('sc',ic('magnifying-glass',21)+'가게나 메뉴를 찾아보세요',{c:'k-q'})}</header><div class="sc">
${lv.map(o=>b('os',`${im(s_(o.s).mart?B.mi(o.l[0].m).m.im:o.s)}<span><b>${B.sn(o)}</b><small>${esc(s_(o.s).n)} · ${B.eta(o)}</small></span>${ic('caret-right',18)}`,{v:o.id,c:'k-live'})).join('')}
<nav class="k-sv">${SV.map((q,i)=>b(q[0],`<i>${ic(q[3],i<2?38:28,1)}</i><b>${q[2]}</b>${i<2?`<small>${q[4]}</small>`:''}`,{v:q[1],c:i<2?'w2':''})).join('')}</nav>
<div class="k-bnr"><div class="k-bs">${BMD.BN.map(q=>`<button type="button" data-a="${q.a[0]}" data-v="${q.a[1]}">${im(q.p)}<span><b>${q.t}</b><small>${q.s}</small></span></button>`).join('')}</div><em>1 / ${BMD.BN.length}</em></div>
<nav class="k-ct">${BMD.C.map(c=>b('ls',`<i>${im(c[2])}</i>${c[1]}`,{v:'c|'+c[0]})).join('')}</nav>
${sec(`${esc(S.me.n)}님, 또 시켜 볼까요?`,'주문한 적 있는 가게예요',re.length?`<div class="k-re">${re.map(o=>{const s=s_(o.s);return`<div>${b('sh',im(o.s)+`<span><b>${esc(s.n)}</b><small>${o.l.map(q=>esc(B.mi(q.m).m.n)).join(', ')}</small><em>${near(s)?`${s.t[0]}~${s.t[1]}분`:'지금 주소로는 배달이 안 돼요'}</em></span>`,{v:o.s})}${b('ro','다시 담기',{v:o.id,c:'k-ob s',d:!near(s)})}</div>`}).join('')}</div>`:'')}
${sec('좋아하실 것 같아요','주문 기록과 찜으로 골랐어요',rail(B.taste().slice(0,8)))}
${sec('오늘의 발견',nt,rail(srt(L.filter(s=>nc.includes(s.c)),s=>hs(s.id+new Date().getDate())).slice(0,8)))}
${sec('많이 찾는 메뉴','',rail(tops.map(q=>q[0]),mn))}
${sec('요즘 인기 맛집','',rail(srt(L,s=>s.rv).slice(0,8)),['ls','rt'])}
${b('clb',`<span><b>배민클럽</b><small>${S.club?'이번 달 아낀 배달팁 '+won(S.od.filter(o=>o.way==='d').length*2500):'배달팁 없이 시켜 보세요'}</small></span>${ic('crown-simple',34,1)}`,{c:'k-clb'})}
${sec('할인 중인 가게','쿠폰을 바로 받을 수 있어요',rail(srt(L.filter(s=>s.f.k),s=>s.f.k).slice(0,8)),['ls','dc'])}
${sec('지금 빨리 오는 가게','',rail(srt(L,s=>-s.t[1]).slice(0,8)),['ls','fast'])}
${sec('혼밥하기 좋은 가게','1인분도 됩니다',rail(srt(L.filter(s=>s.f.w),s=>s.rt+hs(s.id)).slice(0,8)),['ls','solo'])}
${S.rc.length?sec('최근 본 가게','',rail(S.rc.map(s_).filter(s=>s&&!s.mart&&near(s)).slice(0,8))):''}
<p class="k-fine">가게·메뉴·리뷰는 샘플이고 결제와 배달은 데모예요. 실제 배달의민족과 이어져 있지 않아요.</p></div>`};
/* 배너 숫자와 자동 넘김 */
document.addEventListener('scroll',e=>{const t=e.target;if(t.classList&&t.classList.contains('k-bs')){const m=t.parentNode.querySelector('em');if(m)m.textContent=`${Math.round(t.scrollLeft/t.clientWidth)+1} / ${t.children.length}`}},true);
setInterval(()=>{const t=$('.root .k-bs');if(!t||R.L.length||S.tab!=='home')return;const n=(Math.round(t.scrollLeft/t.clientWidth)+1)%t.children.length;t.scrollTo({left:n*t.clientWidth,behavior:'smooth'})},4500);
/* 배민클럽 */
A.clb=()=>R.page('k-cl',e=>{const l=BMD.S.filter(s=>near(s)&&s.f.c);e.innerHTML=`${B.bar('배민클럽')}<div class="sc"><div class="k-ch0">${ic('crown-simple',46,1)}<h2>${S.club?'클럽으로 배달팁을<br>아끼고 있어요':'배달팁 걱정 없이<br>자주 시키세요'}</h2><p>${S.club?'이번 달 아낀 배달팁':'한 달 이용료 1,990원 (샘플)'}</p>${S.club?`<b>${won(S.od.filter(o=>o.way==='d').length*2500)}</b>`:''}</div><ul class="k-bn2"><li>${ic('moped',26,1)}<span><b>클럽 표시 가게 무료배달</b><small>최소주문금액만 채우면 돼요</small></span></li><li>${ic('ticket',26,1)}<span><b>매달 클럽 쿠폰</b><small>4,000원 쿠폰을 쿠폰함에서 받으세요</small></span></li><li>${ic('shopping-cart',26,1)}<span><b>장보기도 할인</b><small>B마트 특가를 먼저 볼 수 있어요</small></span></li></ul>${b('clo',S.club?'클럽 쉬기':'클럽 시작하기 (데모)',{c:S.club?'k-ob w':'k-pb w'})}${sec('클럽 무료배달 가게','',l.slice(0,8).map(s=>B.card(s)).join(''))}</div>`});
A.clo=()=>S.club?R.ask('배민클럽을 쉴까요?','무료배달이 바로 꺼져요. 데모라 요금은 없어요.',()=>{S.club=0;R.chg()},'쉬기'):(S.club=1,R.chg());
};
