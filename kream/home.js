/* HOME: 추천 신상 신발 발매정보 랭킹 럭셔리 USED 이벤트 */
(function(){
const{html,Ic,Rail,Grid,Sec,Card}=KR,{useState,useRef}=React;
const TB=[['rec','추천'],['new','신상'],['sho','신발'],['rel','발매정보'],['rank','랭킹'],['lux','럭셔리'],['used','USED'],['evt','이벤트']];
KR.homeTab='rec';KR.toHome=t=>{KR.homeTab=t;KR.N.E.length||KR.N.tab!=='home'?KR.toTab('home'):0;KR.ping()};
KR.HdI=()=>{const S=KR.S(),n=S.al.filter(a=>!a.r).length;return html`<button class='ib' aria-label='알림' onClick=${()=>KR.go('alarm')}><${Ic} n='bell'/>${n?html`<u>${n>9?'9+':n}</u>`:null}</button><button class='ib' aria-label='장바구니' onClick=${()=>KR.go('cart')}><${Ic} n='bag'/>${S.bs.length?html`<u>${S.bs.length}</u>`:null}</button>`};
KR.SBox=()=>html`<div class='sbx'><button onClick=${()=>KR.go('search')}><${Ic} n='srch' s=${18}/>브랜드, 상품, 프로필, 태그 등</button><button class='ib' aria-label='이미지 검색' onClick=${()=>KR.go('imgs')}><${Ic} n='cam' s=${21}/></button></div>`;
KR.T.home=()=>{const v=KR.homeTab,r=useRef();return html`<header class='hh'><div class='a'><${KR.Logo}/><span/><${KR.HdI}/></div><${KR.SBox}/></header><${KR.Tabs} l=${TB} v=${v} on=${k=>{KR.homeTab=k;KR.ping();if(r.current)r.current.scrollTop=0}}/><div class='sc' ref=${r}>${React.createElement(PG[v])}</div>`};
/* 위 배너: 사진 한 장과 글 */
const BN=[['s2','얇은 밑창의 시대','오니츠카 타이거와 레트로 러너','brand','Onitsuka Tiger'],['s24','블랙워치 체크 하이탑','KREAM 단독 응모 진행 중','drop','cvt'],['s10','손목 위의 기록','검수를 마친 USED 워치','used',''],['s6','데님에는 하이탑','컨버스 스타일 모아 보기','brand','Converse'],['s15','오래 쓴 가방의 멋','KREAM USED 가방','used','']];
const Ban=()=>{const[n,sn]=useState(0);return html`<div class='ban'><div class='bnr' onScroll=${e=>sn(Math.round(e.target.scrollLeft/e.target.clientWidth))}>${BN.map(b=>html`<div key=${b[0]} class='bn' onClick=${()=>b[3]==='used'?KR.toHome('used'):KR.go(b[3],b[4])}><${KR.Pic} i=${b[0]} lz=${0}/><div><b>${b[1]}</b><span>${b[2]}</span></div></div>`)}</div><i class='pgn'>${n+1} / ${BN.length}</i></div>`};
const CUT=[['정품 검수','shld',()=>KR.go('guide')],['빠른배송','truck',()=>KR.go('list',{t:'빠른배송',f:{fast:1}})],['트레이딩 카드','tag',()=>KR.go('list',{t:'트레이딩 카드',f:{c:'cd'}})],['발매 응모','cal',()=>KR.toHome('rel')],['발매가 이하','won',()=>KR.go('list',{t:'발매가 이하',f:{up:1}})],['레고·피규어','box',()=>KR.go('list',{t:'레고',f:{c:'lg'}})],['팬덤 굿즈','star',()=>KR.go('list',{t:'팬덤 굿즈',f:{c:'fd'}})],['브랜드','list',()=>KR.go('brands')],['내 물건 팔기','plus',()=>KR.go('usell')],['쿠폰','tick',()=>KR.go('coupon')]];
const Cut=()=>html`<div class='cut'>${CUT.map(c=>html`<button key=${c[0]} onClick=${c[2]}><i><${Ic} n=${c[1]} s=${24} w=${1.4}/></i>${c[0]}</button>`)}</div>`;
const more=(t,f)=>()=>KR.go('list',{t,f});
const top=(f,n=10)=>KR.find(Object.assign({rel:1},f)).slice(0,n);
KR.BrG=({l})=>html`<div class='brg'>${l.map(b=>html`<button key=${b.b} onClick=${()=>KR.go('brand',b.b)}><i style=${{background:'#f4f4f4'}}>${(KR.ofB(b.b)[0]||KR.U.find(u=>u.b===b.b))?html`<${KR.Pic} i=${(KR.ofB(b.b)[0]||KR.U.find(u=>u.b===b.b)).id}/>`:null}</i>${b.b}</button>`)}</div>`;
const PG={};
PG.rec=()=>{KR.useS();const ps=KR.posts().filter(p=>p.tg.length).slice(0,8),rl=KR.REL.filter(r=>KR.phase(r)<2).slice(0,6).map(r=>KR.p(r.p));return html`<${Ban}/><${Cut}/>
<${Sec} t='인기 상품' s='지금 가장 많이 거래되는 상품' on=${more('인기 상품',{so:'pop',rel:1})}><${Rail} l=${top({})}/><//>
<${Sec} t='오늘의 추천' s=${KR.S().me.n+' 님이 좋아할 상품'}><${Rail} l=${KR.forMe(10)}/><//>
<${Sec} t='급상승' s='최근 거래가가 오른 상품' on=${more('급상승',{so:'up',rel:1})}><${Rail} l=${top({so:'up'})} rk=1/><//>
<${Sec} t='최근 발매' s='새로 나온 상품과 곧 나올 상품' on=${()=>KR.toHome('rel')}><${Rail} l=${rl}/><//>
<${Sec} t='인기 브랜드' on=${()=>KR.go('brands')}><${KR.BrG} l=${KR.BR.slice().sort((a,b)=>b.f-a.f).slice(0,10)}/><//>
<${Sec} t='스타일 픽' s='실제로 신고 든 모습' on=${()=>KR.toTab('style')}><div class='rail'>${ps.map(p=>html`<div key=${p.id} class='stc' onClick=${()=>KR.go('post',p.id)}><${KR.Pic} i=${p.im[0]}/><span>@${KR.usr(p.u).n}</span></div>`)}</div><//>
<${Sec} t='한정판 스니커즈' s='발매가보다 비싸게 거래되는 신발' on=${more('한정판 스니커즈',{c:'sn',so:'prm'})}><${Rail} l=${top({c:'sn',so:'prm'})}/><//>
${[['cl','의류','계절에 맞는 옷'],['bg','가방','매일 드는 가방'],['ac','액세서리','모자와 소품'],['cd','트레이딩 카드','박스부터 등급 카드까지'],['fg','피규어','건담과 넨도로이드'],['lg','레고','단종된 세트까지'],['fd','팬덤 굿즈','응원봉과 앨범']].map(x=>html`<${Sec} key=${x[0]} t=${x[1]} s=${x[2]} on=${more(x[1],{c:x[0]})}><${Rail} l=${KR.find({c:x[0]}).slice(0,8)}/><//>`)}<${Foot}/>`};
const Foot=KR.Foot=()=>html`<p class='demo'>연습용 화면입니다. 시세·거래량·입찰은 이 기기 안에서 만들어지는 샘플이고 실제 거래나 결제는 이루어지지 않습니다.</p>`;
PG.new=()=>{KR.useS();const[c,sc]=useState('');return html`<${KR.Chs} l=${[['','전체'],['sn','신발'],['cl','의류'],['bg','가방'],['wt','시계'],['cd','카드'],['fg','피규어'],['fd','팬덤']]} v=${c} on=${sc}/><${Grid} l=${KR.find({so:'new',c,rel:1})} k=${c}/>`};
PG.sho=()=>{KR.useS();const[b,sb]=useState(''),bs=['Nike','Jordan','adidas','New Balance','ASICS','Converse','Vans','Puma','UGG','Salomon'];return html`<div class='brg one'>${bs.map(x=>html`<button key=${x} class=${b===x?'on':''} onClick=${()=>sb(b===x?'':x)}><i style=${{background:'#f4f4f4'}}><${KR.Pic} i=${KR.ofB(x).find(p=>p.c==='sn').id}/></i>${x}</button>`)}</div><${Grid} l=${KR.find({c:'sn',b:b?[b]:[],rel:1})} k=${b}/>`};
PG.lux=()=>{KR.useS();const[c,sc]=useState('');return html`<${KR.Chs} l=${[['','전체'],['bg','가방'],['wl','지갑'],['wt','시계'],['jw','주얼리'],['cl','의류']]} v=${c} on=${sc}/><${Grid} l=${KR.find({c:'lux',st:'all'}).filter(p=>!c||p.c===c)} k=${c}/>`};
/* 랭킹: 거래와 관심이 바뀌면 순위도 바뀐다 */
PG.rank=()=>{const S=KR.useS(),[k,sk]=useState('pop'),[x,sx]=useState('');const cat=k==='cat',br=k==='brand';
const o=br?KR.BR.map(b=>[b,KR.ofB(b.b).reduce((a,p)=>a+KR.pop(p),0)]).sort((a,b)=>b[1]-a[1]).slice(0,20):null;
return html`<${KR.Chs} l=${[['pop','인기'],['up','급상승'],['vol','거래량'],['sav','관심 급상승'],['brand','브랜드별'],['cat','카테고리별']]} v=${k} on=${v=>{sk(v);sx(v==='cat'?'sn':'')}}/>${cat?html`<${KR.Chs} l=${Object.entries(KR.CAT).filter(c=>c[0]!=='et')} v=${x} on=${sx}/>`:null}<p class='upd'>${KR.dh(S.tk)} 기준 · 새 거래가 생길 때마다 바뀝니다</p>
${br?o.map(([b],n)=>html`<div key=${b.b} class='row' onClick=${()=>KR.go('brand',b.b)}><i class='no'>${n+1}</i><div class='im'>${KR.ofB(b.b)[0]?html`<${KR.Pic} i=${KR.ofB(b.b)[0].id}/>`:null}</div><div class='tx'><h4>${b.b}</h4><p>${b.k}</p><small>관심 ${KR.k(b.f)}</small></div><${KR.Fol} b=${b.b}/></div>`):html`<${Grid} rk=1 k=${k+x} l=${(k==='sav'?KR.find({rel:1}).map(p=>[KR.savN(p)/(KR.vol(p)+400)+(S.sv.includes(p.id)?9:0),p]).sort((a,b)=>b[0]-a[0]).map(a=>a[1]):KR.find({so:cat?'pop':k,c:x,rel:1})).slice(0,50)}/>`}`};
PG.used=()=>React.createElement(KR.UsedTab);PG.rel=()=>React.createElement(KR.RelTab);
PG.evt=()=>html`<div class='ev'>${KR.EVT.map(e=>html`<article key=${e[0]} onClick=${()=>KR.go('event',e[0])}><div>${e[3].slice(0,3).map(i=>html`<${KR.Pic} key=${i} i=${i}/>`)}</div><b>${e[1]}</b><p>${e[2]}</p><small>${e[4]}</small></article>`)}</div>`;
KR.V.event=({a:[i]})=>{const S=KR.useS(),e=KR.EVT.find(x=>x[0]===i),got=(S.evt||[]).includes(i);return html`<${KR.Page} t='이벤트' f=${e[5]==='ship'?html`<button class='bt w' disabled=${got} onClick=${()=>KR.set(s=>{s.evt=(s.evt||[]).concat(i);s.cp=[{id:KR.id(),n:'첫 구매 배송비 0원 쿠폰',k:'ship',a:3000,e:Date.now()+30*864e5}].concat(s.cp)})}>${got?'받은 쿠폰입니다':'배송비 쿠폰 받기'}</button>`:e[5]==='style'?html`<button class='bt w' onClick=${()=>KR.go('write',{tag:'#겨울코디 '})}>스타일 올리고 참여하기</button>`:null}><div class='evh'><h2>${e[1]}</h2><p>${e[2]}</p><small>${e[4]}</small></div><${Grid} l=${e[3].map(KR.p)}/><//>`};
})();
