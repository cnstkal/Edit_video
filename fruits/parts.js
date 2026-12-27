/* 여러 화면이 같이 쓰는 조각과 화면 옮기기 */
(function(){
const{html,Ic,Fruit}=FF,{useState,useEffect,useRef}=React;
FF.T={};FF.P={};FF.D={};
/* 옮기기: 탭 5개 + 겹쳐 뜨는 화면(N.E) + 창(N.M) */
const N=FF.N={tab:'home',seen:{home:1},E:[],M:[]};
FF.go=(k,...a)=>{if(document.activeElement)document.activeElement.blur();N.E=N.E.concat([{k,a,i:FF.id()}]);history.pushState({n:N.E.length},'');FF.ping()};
FF.back=()=>N.E.length?history.back():0;
FF.toTab=t=>{const n=N.E.length;if(t==='sell'&&!FF.S().dr)FF.set(s=>{s.dr=FF.newDr()});if(N.tab===t&&!n){const e=document.querySelector('.rt.on .sc');if(e)e.scrollTo({top:0,behavior:'smooth'});return}N.E=[];N.tab=t;N.seen[t]=1;FF.ping()};
FF.swap=(k,...a)=>{N.E=N.E.slice(0,-1).concat([{k,a,i:FF.id()}]);FF.ping()};
FF.open=(k,a)=>{N.M=N.M.concat([{k,a,i:FF.id()}]);FF.ping()};FF.close=n=>{N.M=n==='all'?[]:N.M.slice(0,-1);FF.ping()};
FF.say=(t,x)=>FF.open('say',{t,x});FF.ask=(t,x,f,ok)=>FF.open('ask',{t,x,f,ok});
addEventListener('popstate',e=>{if(N.M.length){if(N.E.length)history.pushState({},'');return FF.close()}if(N.E.length){N.E=N.E.slice(0,Math.min(N.E.length-1,(e.state&&e.state.n)||0));FF.ping()}});
/* 사진: ph={s,z,x,y}. z가 있으면 같은 사진의 가까이 본 자리 */
FF.Pic=({p,c,fit,lz=1})=>{p=typeof p==='string'?{s:p}:p;return html`<img class=${c||''} src=${FF.src(p.s)} alt='' loading=${lz?'lazy':'eager'} decoding='async' draggable='false' style=${Object.assign({objectFit:fit||'cover'},p.z?{transform:`scale(${p.z})`,transformOrigin:`${p.x}% ${p.y}%`}:{})}/>`};
FF.Av=({s,z=44,on})=>html`<span class='av' style=${{width:z,height:z}} onClick=${on}>${s.p?html`<${FF.Pic} p=${s.p}/>`:html`<b style=${{fontSize:z*.4}}>${s.n[0].toUpperCase()}</b>`}</span>`;
FF.Heart=({i,c})=>{const on=FF.liked(i.id);return html`<button class=${'hp '+(on?'on ':'')+(c||'')} aria-label='좋아요' onClick=${e=>{e.stopPropagation();FF.like(i.id)}}><${Ic} n='heart' s=${15} f=${on}/><span>${FF.likeN(i)}</span></button>`};
FF.State=({i})=>FF.isSold(i.id)?html`<span class='sold'>SOLD</span>`:FF.isRsv(i.id)?html`<span class='rsv'>예약 중</span>`:null;
FF.Price=({i,k})=>html`<div class=${'pr '+(k||'')}>${FF.off(i)?html`<em>${FF.off(i)}%</em>`:null}<b>${FF.won(i.pr)}</b>${FF.off(i)?html`<s>${FF.won(i.or)}</s>`:null}</div>`;
FF.Card=({i,s})=>{const cd=i.cd===0?'새상품':'중고 · '+FF.CD[i.cd];return html`<article class=${'cd '+(s||'')} onClick=${()=>FF.go('item',i.id)}><div class='im'><${FF.Pic} p=${i.ph[0]}/><${FF.State} i=${i}/><${FF.Heart} i=${i}/></div><div class='br'><b>${i.b}</b><i>${i.z}</i></div><p>${i.t}</p>${s==='sm'?null:html`<span class=${'cn'+(i.cd?'':' n')}>${cd}</span>`}<${FF.Price} i=${i}/>${s==='sm'?null:html`<div class='vw'><${Ic} n='eye' s=${13} w=${1.5}/>${FF.k(i.vw)}<${Ic} n='heart' s=${12} w=${1.5}/>${FF.likeN(i)}</div>`}</article>`};
FF.Rail=({l,s='sm'})=>html`<div class='rail'>${l.map(i=>html`<${FF.Card} key=${i.id} i=${i} s=${s}/>`)}</div>`;
/* 스크롤하면 이어서 나오는 두 칸 목록 */
FF.Grid=({l,st=10,k})=>{const[n,sn]=useState(st),r=useRef();useEffect(()=>sn(st),[k]);useEffect(()=>{const e=r.current;if(!e||n>=l.length)return;const o=new IntersectionObserver(a=>{if(a[0].isIntersecting)setTimeout(()=>sn(x=>x+st),160)},{root:e.closest('.sc'),rootMargin:'300px'});o.observe(e);return()=>o.disconnect()},[n,l.length,k]);
return html`<div class='grid'>${l.slice(0,n).map(i=>html`<${FF.Card} key=${i.id} i=${i}/>`)}</div>${n<l.length?html`<div class='ld' ref=${r}><i/><i/><i/></div>`:l.length>st?html`<p class='end'>상품을 모두 봤어요</p>`:null}`};
FF.Sec=({e,t,s,on,children,c})=>html`<section class=${'sec '+(c||'')}><header onClick=${on}><div>${e?html`<small>${e}</small>`:null}<h2>${t}</h2>${s?html`<p>${s}</p>`:null}</div>${on?html`<button aria-label='더보기'><${Ic} n='next' s=${20}/></button>`:null}</header>${children}</section>`;
FF.Bar=({t,r,c,back=1})=>html`<header class=${'bar '+(c||'')}>${back?html`<button class='ib' aria-label='뒤로' onClick=${FF.back}><${Ic} n='back'/></button>`:html`<span class='ib'/>`}<h1>${t}</h1><div class='rr'>${r||html`<span class='ib'/>`}</div></header>`;
FF.Page=({t,r,children,f,c,bar})=>html`<div class=${'pg '+(c||'')}>${bar===0?null:html`<${FF.Bar} t=${t} r=${r}/>`}<div class='sc'>${children}</div>${f?html`<footer class='ft'>${f}</footer>`:null}</div>`;
FF.None=({i='box',t,x,b,on})=>html`<div class='none'><${Ic} n=${i} s=${38} w=${1.3}/><b>${t}</b>${x?html`<p>${x}</p>`:null}${b?html`<button class='bt o' onClick=${on}>${b}</button>`:null}</div>`;
FF.Row=({i,l,on,children})=>html`<div class='row' onClick=${on||(()=>FF.go('item',i.id))}><div class='im'><${FF.Pic} p=${i.ph[0]}/><${FF.State} i=${i}/></div><div class='tx'><b>${i.b}</b><p>${i.t}</p>${children||html`<${FF.Price} i=${i}/>`}</div>${l||null}</div>`;
FF.Fol=({id,b,c})=>{const S=FF.S(),on=b?S.fb.includes(b):S.fo.includes(id);if(id==='me')return null;return html`<button class=${'bt sm '+(on?'o ':'')+(c||'')} onClick=${e=>{e.stopPropagation();b?FF.fbr(b):FF.fol(id)}}>${on?'팔로잉':'팔로우'}</button>`};
FF.Dang=({s,z})=>html`<button class='dg' onClick=${e=>{e.stopPropagation();FF.say('당도란?','거래 후기와 응답 속도로 쌓이는 판매자 신뢰 점수입니다. 높을수록 달콤한 셀러예요. 이 앱의 숫자는 샘플입니다.')}}><${Fruit} v=${s.dg} s=${z||22}/><b>${s.dg}</b>%</button>`;
FF.Who=({s,x})=>html`<div class='who' onClick=${()=>FF.go('seller',s.id)}><${FF.Av} s=${s}/><div><b>${s.n}${s.v?html`<i class='vf'><${Ic} n='ok' s=${9} w=${4}/></i>`:null}${s.k==='shop'?html`<u>빈티지샵</u>`:null}</b><small>${x||`팔로워 ${FF.k(s.fo+(FF.S().fo.includes(s.id)?1:0))} · 판매 ${FF.k(s.sd)}`}</small></div><${FF.Dang} s=${s}/></div>`;
FF.Shop=({s})=>{const l=FF.ofs(s.id).slice(0,3);return html`<article class='shp' onClick=${()=>FF.go('seller',s.id)}><div class='tr'>${l.map(i=>html`<${FF.Pic} key=${i.id} p=${i.ph[0]}/>`)}</div><div class='nf'><${FF.Av} s=${s} z=${42}/><div><b>${s.n}${s.v?html`<i class='vf'><${Ic} n='ok' s=${9} w=${4}/></i>`:null}</b><small>${s.k==='shop'?s.sp+' · '+s.ar:'팔로워 '+FF.k(s.fo)}</small></div><${FF.Fol} id=${s.id}/></div></article>`};
FF.useTick=ms=>{const[,f]=useState(0);useEffect(()=>{const t=setInterval(()=>f(x=>x+1),ms);return()=>clearInterval(t)},[])};
/* 고른 파일을 작게 줄여 글자로 저장 */
FF.shrink=(f,m=720)=>new Promise(ok=>{const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{const k=Math.min(1,m/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.72))};i.onerror=()=>ok(null);i.src=u});
FF.pickPh=(n,f)=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.multiple=n>1;i.onchange=async()=>{const o=[];for(const x of[...i.files].slice(0,n)){const d=await FF.shrink(x);if(d)o.push(d)}if(o.length)f(o);else if(i.files.length)FF.say('사진을 읽지 못했어요','다른 사진을 골라 주세요.')};i.click()};
})();
