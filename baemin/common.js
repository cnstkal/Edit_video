/* 배민 공용: 가게 칸, 주소·배달 지역, 쿠폰, 장바구니 띠, 알림 */
window.BMC=function(X,R,S,A,B){
const{ic,b,ib,num,by,im}=X,{esc,page,sheet,back,$,$$,chg,ask,keep}=R,{hs,C}=BMD;B.Z={};
const won=B.won=n=>n.toLocaleString()+'원',s_=B.s=i=>BMD.by[i],ad=B.ad=()=>S.ad.find(a=>a.on)||S.ad[0];
/* 메뉴 번호로 가게와 메뉴 찾기 */
const mi=B.mi=i=>{const s=i[0]==='g'?BMD.M.find(m=>m.m.some(q=>q.id===i)):s_(i.split('m')[0]);return s?{s,m:s.m.find(q=>q.id===i)}:null};
B.pr=m=>m.pc||m.pr;const near=B.near=s=>s.ar.includes(ad().z),dist=B.dist=s=>+(.3+hs(s.id+ad().z)*2.4).toFixed(1);
const hr=()=>new Date().getHours(),opn=B.opn=s=>!s.f.x||hr()>=6&&hr()<14,hrs=B.hrs=s=>s.f.x?'오전 6:00 ~ 오후 2:00':s.c==='cafe'?'오전 8:00 ~ 밤 12:00':'오전 10:30 ~ 새벽 2:00',tip=B.tip=s=>S.club&&s.f.c?0:s.tip;/* 한그릇 메뉴만 담으면 최소주문금액이 없음 */B.nomin=()=>S.ct.l.length&&S.ct.l.every(o=>(mi(o.m).m||{}).hg);
const jj=B.jj=(i,k)=>S[k||'jj'].some(q=>q.i===i);B.unn=()=>S.ib.filter(i=>!i.rd).length;B.cn=()=>S.ct.l.reduce((n,o)=>n+o.q,0);
B.rvn=s=>s.rv+S.rv.filter(r=>r.s===s.id).length;B.rate=s=>`<span class="k-rt">${ic('star',14,1)}<b>${s.rt.toFixed(1)}</b><em>(${num(B.rvn(s))})</em></span>`;
B.heart=(i,k,z)=>b('jj',ic('heart',z||24,jj(i,k)),{v:(k||'jj')+'|'+i,c:'k-ht '+(jj(i,k)?'on':''),l:'찜'});
B.tips=s=>tip(s)?`<span>배달팁 <b>${won(tip(s))}</b></span>`:`<b class="k-free">${S.club&&s.f.c?B.cf(13):''}배달팁 무료</b>`;
B.club=t=>`<i class="k-club">${B.cf(12)}${t||'배민클럽'}</i>`;
/* 배민클럽 깃발, 알뜰배달 표시 */
B.cf=z=>`<svg class="k-cf" width="${z||15}" height="${(z||15)*.8}" viewBox="0 0 20 16"><path d="M3.500 0H20l-3.500 16H0z" fill="#0bd7be"/><path d="M10 2.500c.7 3.500 2 4.800 5.500 5.500-3.500.7-4.800 2-5.500 5.500-.7-3.500-2-4.800-5.500-5.500C8 7.300 9.300 6 10 2.500z" fill="#fff"/></svg>`;
B.sv=z=>`<svg class="k-cf" width="${z||15}" height="${z||15}" viewBox="0 0 20 20"><circle cx="10" cy="10" r="10" fill="#2f7cf6"/><path d="M4.500 7l2.400 6.500L10 7.500l2 6L15.500 7" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
B.oc=s=>S.od.filter(o=>o.s===s.id&&!o.cx).length;
const hl=(t,q)=>{const e=esc(t),w=q&&esc(q);return w&&e.includes(w)?e.split(w).join(`<em>${w}</em>`):e},strip=s=>s.f.k?`<u>${ic('lightning',12,1)}${num(s.f.k)}원 쿠폰할인</u>`:'';
/* 가게 칸(공식 화면의 목록 모양): 왼쪽 대표 메뉴 사진, 오른쪽 정보. o.pk 픽업, o.q 파랗게 칠할 낱말 */
B.card=(s,o)=>{o=o||{};const op=opn(s),t=s.m.filter(m=>m.top),m=t[0]||s.m[0],n=B.oc(s),q=o.q||{chicken:'치킨',pizza:'피자',burger:'버거'}[s.c];return`<article class="k-c ${op?'':'off'}" data-a="sh" data-v="${s.id}${o.pk?'|p':''}" role="button" tabindex="0"><div class="k-ph">${im(m.im,'',m.n)}<p>${esc(m.n)}<b>${won(m.pr)}</b></p>${strip(s)}${op?'':`<span>준비 중<small>${hrs(s).split(' ~')[0]} 오픈</small></span>`}</div><div class="k-ci">${n?`<small class="k-rc">${ic('clock-counter-clockwise',14)}최근 ${n}번 주문한 가게</small>`:''}<header><h3>${hl(s.n,o.q)}</h3>${B.heart(s.id,0,21)}</header><p class="m0">${t.map(m=>hl(m.n,q)).join(', ')}</p><p>${B.rate(s)}<span>${o.pk?`${dist(s)}km`:`최소주문 <b>${won(s.min)}</b>`}</span></p><p class="k-g">${o.pk?`<span>${ic('person-simple-walk',15)}약 ${Math.max(10,s.t[0]-8)}분 뒤 픽업</span>`:`<span>${s.f.b?B.sv():ic('storefront',15)}약 ${s.t[0]}~${s.t[1]}분</span>${B.tips(s)}`}</p><div class="k-bg">${s.f.c?`<i>${B.cf(12)}배민클럽</i>`:''}${s.f.p?'<i>픽업가능</i>':''}${s.f.w?'<i>1인분</i>':''}${s.f.b?'':'<i>가게배달</i>'}</div></div></article>`};
/* 사진이 큰 칸(홈 추천). y 추천한 까닭 */
B.mini=(s,y)=>`<button type="button" class="k-m" data-a="sh" data-v="${s.id}"><span>${im(s.id,'',s.n)}${strip(s)}</span>${typeof y==='string'&&y?`<small class="k-rc">${y}</small>`:''}<b>${esc(s.n)}</b><small>${B.rate(s)}<i>약 ${s.t[0]}분</i></small><small>${B.tips(s)}</small></button>`;
B.rail=(l,f)=>`<div class="k-rl">${l.map(f||(q=>B.mini(q))).join('')}</div>`;
B.sec=(t,s,h,m)=>h?`<section class="k-sc"><header><h3>${t}</h3>${m?b(m[0],'전체보기'+ic('caret-right',14),{v:m[1]}):''}${s?`<p>${s}</p>`:''}</header>${h}</section>`:'';
B.no=(t,x,a)=>`<div class="k-no">${ic('fork-knife',46)}<b>${t}</b><p>${x||''}</p>${a?b(a[0],a[1],{c:'k-ob',v:a[2]||''}):''}</div>`;
B.bar=(t,o)=>{o=o||{};return`<header class="k-top">${o.nb?'':ib('back',o.x?'x':'arrow-left','뒤로')}<h1>${t}</h1><span></span>${o.r||''}${o.nc?'':ib('ct','shopping-cart','장바구니',{bd:B.cn()||''})}</header>`};
B.seg=(a,l,v)=>`<nav class="k-sg">${l.map(q=>b(a,q[1],{v:q[0],c:v===q[0]?'on':''})).join('')}</nav>`;
B.qty=(a,v,q,mn)=>`<span class="k-qt">${b(a,ic(q<=(mn||1)&&mn===0?'trash':'minus',16),{v:v+'|-1',l:'줄이기',d:mn!==0&&q<=1})}<b>${q}</b>${b(a,ic('plus',16),{v:v+'|1',l:'늘리기'})}</span>`;
/* 담은 것 */
B.lp=o=>o.u*o.q;B.sum=()=>S.ct.l.reduce((n,o)=>n+B.lp(o),0);
B.cbar=s=>{const n=B.cn();if(!n)return'';const t=B.sum(),c=s_(S.ct.s),d=B.nomin()?0:c.min-t;return`<footer class="k-cb">${d>0?`<p>${won(d)} 더 담으면 배달할 수 있어요</p>`:''}${b('ct',`<i>${n}</i>장바구니 보기<b>${won(t)}</b>`,{c:'k-pb'})}</footer>`};
B.put=(sid,o)=>{const go=()=>{S.ct.s=sid;const k=JSON.stringify([o.m,o.o,o.x||'']),f=S.ct.l.find(q=>JSON.stringify([q.m,q.o,q.x||''])===k);f?f.q+=o.q:S.ct.l.push(Object.assign({id:R.id()},o));keep()};if(S.ct.l.length&&S.ct.s!==sid)return new Promise(r=>ask('다른 가게 메뉴가 담겨 있어요',`${s_(S.ct.s).n}에서 담은 것을 비우고 새로 담을까요?`,()=>{S.ct={s:'',l:[]};go();r(1)},'비우고 담기'));go();return Promise.resolve(1)};
/* 쿠폰: 배민배달 전용 b, 장보기 전용 mt, 가게 전용 s */
B.cok=(c,s,t)=>c.got&&!c.used&&c.t>Date.now()&&t>=c.mn&&(!c.s||c.s===s.id)&&(!c.mt||s.mart)&&(c.mt||!s.mart)&&(!c.b||s.f.b);
B.gcp=s=>{if(!S.cp.some(c=>c.s===s.id))S.cp.unshift({id:R.id(),n:s.n+' 쿠폰',a:s.f.k,mn:s.min,s:s.id,got:1,t:Date.now()+7*864e5});chg()};
/* 알림 */
B.nt=(k,x,s,go,p)=>{if(S.nt[k]===0)return chg();const i={id:R.id(),k,x,s,go,t:Date.now(),rd:0};S.ib.unshift(i);chg();const e=document.createElement('button');e.type='button';e.className='k-pu';e.dataset.a='ibo';e.dataset.v=i.id;e.innerHTML=`<i>배민</i><span><b>${esc(x)}</b><small>${esc(s)}</small></span>${p?im(p):''}`;$$('.k-pu').forEach(q=>q.remove());$('#app').append(e);setTimeout(()=>e.remove(),4600)};
B.see=i=>{S.rc=[i,...S.rc.filter(x=>x!==i)].slice(0,20);keep()};
A.jj=(v,el)=>{const[k,i]=v.split('|'),j=S[k].findIndex(q=>q.i===i);j>=0?S[k].splice(j,1):S[k].unshift({i,t:Date.now()});chg()};
A.goh=()=>{S.tab='home';back(R.L.length);R.root()};
/* ── 가게 목록 ── */
const SO=[['pop','기본순'],['rt','별점순'],['rv','리뷰순'],['fast','빠른배달순'],['min','최소주문 낮은순']],FT=[['tip0','배달팁 무료'],['p','픽업 가능'],['k','할인쿠폰'],['w','1인분'],['c','배민클럽'],['fast','30분 이내'],['min','최소주문 1만원 이하'],['open','영업 중']];
B.pick=x=>{const f=x.f;let l=BMD.S.filter(s=>near(s)&&(!x.c||s.c===x.c)&&(x.w!=='b'||s.f.b)&&(x.w!=='s'||s.f.s)&&(x.w!=='p'||s.f.p)&&(!f.tip0||!tip(s))&&(!f.k||s.f.k)&&(!f.p||s.f.p)&&(!f.w||s.f.w)&&(!f.c||s.f.c)&&(!f.fast||s.t[1]<=30)&&(!f.min||s.min<=1e4)&&(!f.open||opn(s))&&(!x.q||B.hit(s,x.q)));const K={pop:s=>s.rt*2+hs(s.id+ad().z)*1.5+(s.f.c?.4:0),rt:s=>s.rt+s.rv/1e6,rv:s=>s.rv,fast:s=>-s.t[1],min:s=>-s.min}[x.s||'pop'];return l.sort((a,b)=>(opn(b)-opn(a))||K(b)-K(a))};
B.hit=(s,q)=>{const t=(s.n+' '+s.cn+' '+s.m.map(m=>m.n+' '+m.x).join(' ')).replace(/\s/g,'').toLowerCase();return q.toLowerCase().split(/\s+/).filter(Boolean).every(w=>t.includes(w)||w==='버거'&&s.c==='burger')};
B.fl=x=>`<nav class="k-fl">${b('lso',SO.find(q=>q[0]===(x.s||'pop'))[1]+ic('caret-down',12),{c:x.s&&x.s!=='pop'?'on':''})}${FT.map(q=>b('lsf',q[1],{v:q[0],c:x.f[q[0]]?'on':''})).join('')}</nav>`;
/* 홈 아래 목록과 가게 목록 화면이 같은 단추를 씀 */const cx=()=>R.L.length?B.cx:B.Z.hx,up=()=>R.L.length?R.re():R.root();
/* 주소 형식: solo | fast | dc | club | rt | w|b | w|s | w|p | c|종류 */
A.ls=v=>{const[k,c]=v.split('|'),x={f:{},w:k==='w'?c:'',c:k==='c'?c:'',s:k==='fast'?'fast':k==='rt'?'rv':''};if(k==='solo')x.f.w=1;if(k==='dc')x.f.k=1;if(k==='club')x.f.c=1;if(k==='tip0')x.f.tip0=1;
page('k-ls',e=>{B.cx=x;const l=B.pick(x);e.innerHTML=`${B.bar(k==='club'?'배민클럽은 배달팁 무료':x.w==='p'?'픽업':x.c?BMD.cat(x.c):'음식배달',{r:ib('goh','house','홈')+ib('sc','magnifying-glass','검색')})}<nav class="k-tb">${b('lsc','전체',{v:'',c:x.c?'':'on'})}${C.map(q=>b('lsc',q[1],{v:q[0],c:x.c===q[0]?'on':''})).join('')}</nav><div class="sc" data-k="${x.c}">${k==='club'?b('clb',`${B.cf(74)}<b>무제한 배달팁 무료<br>배민클럽 혜택보기</b>`,{c:'k-cbn'}):''}${B.fl(x)}${l.length?l.map(s=>B.card(s,{pk:x.w==='p'})).join(''):B.no('조건에 맞는 가게가 없어요','필터를 줄이거나 주소를 바꿔 보세요.',['lsx','필터 지우기'])}</div>${B.cbar()}`;const n=$('.k-tb .on',e);n&&n.scrollIntoView({inline:'center',block:'nearest'})})};
Object.assign(A,{lsc:c=>{B.cx.c=c;R.re()},lsf:k=>{const x=cx();x.f[k]=x.f[k]?0:1;up()},lsx:()=>{cx().f={};up()},lso:()=>{const x=cx();X.menu(SO.map(q=>['',q[1],()=>{x.s=q[0];up()},0,(x.s||'pop')===q[0]]),'정렬')}});
/* ── 배달 주소 ── */
A.adr=()=>sheet('k-ads',e=>{e.innerHTML=`<i class="gr"></i><h3>배달받을 주소</h3>${S.ad.map(a=>`<div class="${a.on?'on':''}">${b('ado',ic(a.n==='우리 집'?'house':a.n==='회사'?'briefcase':'map-pin',22,a.on)+`<span><b>${esc(a.n)}</b><small>${esc(a.a)} ${esc(a.d)}</small></span>`,{v:a.id})}${ib('adm','dots-three','더 보기',{v:a.id})}</div>`).join('')}${b('ada',ic('plus',18)+'새 주소 추가',{c:'k-ob w'})}`});
B.setad=i=>{S.ad.forEach(a=>a.on=a.id===i?1:0);keep()};
Object.assign(A,{ado:i=>{B.setad(i);back();setTimeout(()=>{R.root();R.re()},40)},adm:i=>{const a=by(S.ad,i);X.menu([['pencil-simple','고치기',()=>A.ada(i)],...(S.ad.length>1?[['trash','삭제',()=>{S.ad=S.ad.filter(q=>q!==a);if(a.on)S.ad[0].on=1;chg()},1]]:[])],a.n)},
ada:i=>{const o=i&&by(S.ad,i),d=Object.assign({n:'',g:'연남동',d:'',k:''},o||{});page('k-fm',e=>{$$('input',e).forEach(q=>d[q.name]=q.value);e.innerHTML=`${B.bar(o?'주소 고치기':'새 주소',{x:1,nc:1})}<div class="sc"><h4>동네</h4><nav class="k-ch">${BMD.DG.map(q=>b('adg',q[0],{v:q[0],c:d.g===q[0]?'on':''})).join('')}</nav><p class="k-sm">동네는 샘플 목록에서 골라요. 실제 위치를 찾지 않습니다.</p><label>주소 이름<input name="n" maxlength="10" value="${esc(d.n)}" placeholder="예: 할머니 댁"></label><label>상세 주소<input name="d" maxlength="40" value="${esc(d.d)}" placeholder="길 이름, 건물, 호수"></label><label>공동현관 출입 방법<input name="k" maxlength="30" value="${esc(d.k)}" placeholder="비밀번호나 여는 방법"></label></div><footer class="k-cb">${b('adk','저장하고 이 주소로 받기',{c:'k-pb'})}</footer>`},{up:1});A.adg=g=>{$$('.k-fm input').forEach(q=>d[q.name]=q.value);d.g=g;R.re()};A.adk=()=>{$$('.k-fm input').forEach(q=>d[q.name]=q.value.trim());if(!d.d)return R.toast('상세 주소를 적어 주세요');const g=BMD.DG.find(q=>q[0]===d.g),v={n:d.n||d.g,g:d.g,a:g[1]+' '+d.g,d:d.d,k:d.k,z:g[2]};if(o)Object.assign(o,v);else S.ad.push(Object.assign({id:R.id()},v));B.setad(o?o.id:S.ad[S.ad.length-1].id);back(R.L.some(l=>l.cls==='k-ads')?2:1);setTimeout(()=>{R.root();R.re()},40)}}});
};
