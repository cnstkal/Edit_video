/* 여러 화면이 같이 쓰는 조각과 화면 옮기기 */
(function(){
const html=KR.html=htm.bind(React.createElement),{useState,useEffect,useRef}=React;
KR.T={};KR.V={};KR.D={};
const Ic=KR.Ic=({n,s=24,w=1.6,f,c})=>html`<svg class=${'ic '+(c||'')} width=${s} height=${s} viewBox='0 0 24 24' fill=${f?'currentColor':'none'} stroke='currentColor' strokeWidth=${w} strokeLinecap='round' strokeLinejoin='round'><path d=${KR.IC[n]}/></svg>`;
KR.Logo=({h=17})=>html`<svg height=${h} width=${h*5.2} viewBox='0 0 104 20' fill='currentColor' aria-label='KREAM'><path fillRule='evenodd' d=${KR.LG}/></svg>`;
KR.Bolt=()=>html`<span class='fst'><svg width='9' height='9' viewBox='4 1 16 22' fill='currentColor'><path d=${KR.BOLT}/></svg>빠른배송 <em>내일 도착 예정</em></span>`;
/* 옮기기: 탭 5개 + 겹쳐 뜨는 화면(N.E) + 창(N.M) */
const N=KR.N={tab:'home',seen:{home:1},E:[],M:[]};
KR.go=(k,...a)=>{if(document.activeElement)document.activeElement.blur();N.M=[];N.E=N.E.concat([{k,a,i:KR.id()}]);history.pushState({n:N.E.length},'');KR.ping()};
KR.back=()=>N.E.length?history.back():0;
KR.toTab=t=>{const n=N.E.length;if(N.tab===t&&!n){const e=document.querySelector('.rt.on .sc');if(e)e.scrollTo({top:0,behavior:'smooth'});return}N.E=[];N.M=[];N.tab=t;N.seen[t]=1;KR.ping()};
KR.swap=(k,...a)=>{N.M=[];N.E=N.E.slice(0,-1).concat([{k,a,i:KR.id()}]);KR.ping()};
KR.open=(k,a)=>{N.M=N.M.concat([{k,a,i:KR.id()}]);KR.ping()};KR.close=()=>{N.M=N.M.slice(0,-1);KR.ping()};
KR.say=(t,x)=>KR.open('say',{t,x});KR.ask2=(t,x,f,ok)=>KR.open('ask',{t,x,f,ok});
addEventListener('popstate',e=>{if(N.M.length){if(N.E.length)history.pushState({n:N.E.length},'');return KR.close()}if(N.E.length){N.E=N.E.slice(0,Math.min(N.E.length-1,(e.state&&e.state.n)||0));KR.ping()}});
KR.useTick=ms=>{const[,f]=useState(0);useEffect(()=>{const t=setInterval(()=>f(x=>x+1),ms);return()=>clearInterval(t)},[])};
/* 사진 */
KR.Pic=({i,r,c,lz=1})=>html`<img class=${c||''} src=${KR.src(i,r)} alt='' loading=${lz?'lazy':'eager'} decoding='async' draggable='false'/>`;
const BG=['#f4f4f4','#f3f2ee','#eef1f4','#f1f3ee','#f4f0f0'];KR.bg=p=>p.col==='화이트'||p.col==='베이지'?'#ebebeb':BG[KR.hash(p.id)%5];
KR.Im=({p,c,children,lz})=>html`<div class=${'im '+(c||'')+(/^(data|blob)/.test(p.im||'')?' fu':'')} style=${{background:KR.bg(p)}}><${KR.Pic} i=${p.im||p.id} lz=${lz}/>${children}</div>`;
KR.Av=({u,z=36,on})=>html`<span class='av' style=${{width:z,height:z,fontSize:z*.4,background:'hsl('+KR.hash(u.id)%360+' 14% 78%)'}} onClick=${on}>${u.p?html`<${KR.Pic} i=${u.p}/>`:u.n[0].toUpperCase()}</span>`;
KR.Mark=({p,s=20})=>{const on=KR.S().sv.includes(p.id);return html`<button class='mk' aria-label='관심' onClick=${e=>{e.stopPropagation();on||p.u||p.sz.length<2?KR.fav(p.id):KR.open('savez',p)}}><${Ic} n='save' s=${s} f=${on} w=${1.5}/></button>`};
KR.Pr=({p})=>KR.soon(p)?html`<b>${p.rel?KR.won(p.rel):'-'}</b><small>발매가</small>`:html`<b>${KR.won(KR.price(p))}</b><small>${p.u?'판매가':'즉시 구매가'}</small>`;
/* 상품 칸: 흰 바탕 사진, 브랜드·이름 한 줄 옆에 북마크, 값, 거래·리뷰, 초록 빠른배송 */
KR.rvs=p=>Math.round((KR.hash(p.id+'r')%60+12)/40*Math.sqrt(p.vol||9)*9);
KR.Card=({p,rk,s})=>html`<article class=${'cd '+(s||'')} onClick=${()=>KR.go(p.u?'used':'item',p.id)}><${KR.Im} p=${p}>${rk?html`<i class='rk'>${rk}</i>`:null}<//><div class='nmk'><div><h4>${p.b}</h4><p>${p.k}</p></div><${KR.Mark} p=${p} s=${19}/></div><b class='prc'>${KR.soon(p)?(p.rel?KR.won(p.rel):'-'):KR.won(KR.price(p))}</b>${p.u?html`<small class='trd'>${KR.UG?KR.UG(p.g):p.g}</small><i class='ubd'>USED</i>`:html`${KR.soon(p)?html`<small class='trd'>발매가</small>`:p.vol?html`<small class='trd'>거래 ${KR.k(KR.vol(p))} · 리뷰 ${KR.k(KR.rvs(p))}</small>`:null}${KR.soon(p)?html`<span class='fst g'>${KR.md(p.at)} 발매</span>`:KR.has(p,'f')?html`<${KR.Bolt}/>`:null}`}</article>`;
KR.Rail=({l,rk})=>html`<div class='rail'>${l.map((p,n)=>html`<${KR.Card} key=${p.id} p=${p} s='sm' rk=${rk?n+1:0}/>`)}</div>`;
KR.Grid=({l,rk,st=12,k})=>{const[n,sn]=useState(st),r=useRef();useEffect(()=>sn(st),[k]);useEffect(()=>{const e=r.current;if(!e||n>=l.length)return;const o=new IntersectionObserver(a=>{if(a[0].isIntersecting)sn(x=>x+st)},{root:e.closest('.sc'),rootMargin:'500px'});o.observe(e);return()=>o.disconnect()},[n,l.length,k]);return html`<div class='grid'>${l.slice(0,n).map((p,j)=>html`<${KR.Card} key=${p.id} p=${p} rk=${rk?j+1:0}/>`)}</div>${n<l.length?html`<div ref=${r} style=${{height:40}}/>`:null}`};
KR.Row=({p,on,r,children})=>html`<div class='row' onClick=${on||(()=>KR.go(p.u?'used':'item',p.id))}><${KR.Im} p=${p}/><div class='tx'><h4>${p.b}</h4><p>${p.k}</p>${children}</div>${r}</div>`;
KR.Sec=({t,s,on,children})=>html`<section class='sec'><header><div><h2>${t}</h2>${s?html`<small>${s}</small>`:null}</div>${on?html`<button onClick=${on}>더보기</button>`:null}</header>${children}</section>`;
KR.Bar=({t,r,sub})=>html`<header class='bar'><button class='ib' aria-label='뒤로' onClick=${KR.back}><${Ic} n='back'/></button><h1>${t}${sub?html`<small>${sub}</small>`:null}</h1><div class='rr'>${r||html`<span class='ib'/>`}</div></header>`;
KR.Page=({t,r,sub,f,c,top,children})=>html`<div class=${'pg '+(c||'')}><${KR.Bar} t=${t} r=${r} sub=${sub}/>${top}<div class='sc'>${children}</div>${f?html`<footer class='ft'>${f}</footer>`:null}</div>`;
KR.None=({t,x,b,on})=>html`<div class='none'><p>${t}</p>${x?html`<small>${x}</small>`:null}${b?html`<button class='bt o sm' onClick=${on}>${b}</button>`:null}</div>`;
KR.Tabs=({l,v,on,c})=>html`<nav class=${'tbs '+(c||'')}>${l.map(x=>html`<button key=${x[0]} class=${x[0]===v?'on':''} onClick=${()=>on(x[0])}>${x[1]}</button>`)}</nav>`;
KR.Chs=({l,v,on})=>html`<div class='chs'>${l.map(x=>html`<button key=${x[0]} class=${'ch'+((Array.isArray(v)?v.includes(x[0]):x[0]===v)?' on':'')} onClick=${()=>on(x[0])}>${x[1]}</button>`)}</div>`;
KR.KV=({l})=>html`<dl class='kv'>${l.filter(Boolean).map(x=>html`<div key=${x[0]} class=${x[2]||''}><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`)}</dl>`;
KR.Tg=({on,f})=>html`<button class=${'tg'+(on?' on':'')} aria-pressed=${!!on} onClick=${f}><i/></button>`;
KR.Fol=({b,u})=>{const S=KR.S(),on=b?S.fb.includes(b):S.fu.includes(u);return u==='me'?null:html`<button class=${'bt xs'+(on?' o':'')} onClick=${e=>{e.stopPropagation();b?KR.tog('fb',b):KR.tog('fu',u)}}>${on?'팔로잉':'팔로우'}</button>`};
KR.Seg=({l,v,on})=>html`<div class='seg'>${l.map(x=>html`<button key=${x[0]} class=${x[0]===v?'on':''} onClick=${()=>on(x[0])}>${x[1]}</button>`)}</div>`;
/* 시세 변동 글 */
KR.Chg=({c})=>html`<em class=${'cg '+(c.d>0?'u':c.d<0?'d':'')}>${c.d?`${c.d>0?'▲':'▼'} ${Math.abs(c.d).toLocaleString('ko-KR')}원 (${c.d>0?'+':'-'}${Math.abs(c.r).toFixed(1)}%)`:'- 0원 (0%)'}</em>`;
/* 고른 사진은 작게 줄여 글자로 저장 */
const shr=(f,m)=>new Promise(ok=>{const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{const k=Math.min(1,m/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.72))};i.onerror=()=>ok(null);i.src=u});
KR.pick=(n,f)=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.multiple=n>1;i.onchange=async()=>{const o=[];for(const x of[...i.files].slice(0,n)){const d=await shr(x,640);if(d)o.push(d)}if(o.length)f(o);else if(i.files.length)KR.say('사진을 읽지 못했습니다','다른 사진을 골라 주세요.')};i.click()};
/* 창 */
KR.D.say=({a})=>html`<div class='dlg'><b>${a.t}</b><p>${a.x}</p><button class='bt' onClick=${KR.close}>확인</button></div>`;
KR.D.ask=({a})=>html`<div class='dlg'><b>${a.t}</b><p>${a.x}</p><div class='two'><button class='bt o' onClick=${KR.close}>닫기</button><button class='bt' onClick=${()=>{KR.close();a.f()}}>${a.ok||'확인'}</button></div></div>`;
KR.Sh=({t,children,c})=>html`<div class=${'sh '+(c||'')}><header><h2>${t}</h2><button class='ib' aria-label='닫기' onClick=${KR.close}><${Ic} n='x' s=${22}/></button></header>${children}</div>`;
KR.D.menu=({a})=>html`<${KR.Sh} t=${a.t||'더보기'}><div class='mn'>${a.l.map(x=>html`<button key=${x[0]} onClick=${()=>{KR.close();x[1]()}}>${x[0]}</button>`)}</div><//>`;
KR.D.pick=({a})=>html`<${KR.Sh} t=${a.t}><div class='mn'>${a.l.map(x=>html`<button key=${x[0]} class=${x[0]===a.v?'on':''} onClick=${()=>{KR.close();a.f(x[0])}}>${x[1]}${x[0]===a.v?html`<${Ic} n='ok' s=${18}/>`:null}</button>`)}</div><//>`;
KR.D.share=({a})=>{const u='https://kream.example/'+a.u,[d,sd]=useState(0);return html`<${KR.Sh} t='공유하기'><div class='shr'><p>${a.t}</p><code>${u}</code><button class='bt' onClick=${()=>{(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).catch(()=>{});sd(1)}}>${d?'주소를 복사함':'주소 복사'}</button>${navigator.share?html`<button class='bt o' onClick=${()=>navigator.share({title:a.t,url:u}).catch(()=>{})}>다른 앱으로 보내기</button>`:null}</div><//>`};
/* 관심 상품은 사이즈를 골라 저장한다 */
KR.D.savez=({a:p})=>{const S=KR.useS(),v=S.svz[p.id];return html`<${KR.Sh} t='관심 상품 저장'><${KR.Row} p=${p} on=${()=>{}}/><div class='zs'>${p.sz.map(z=>html`<button key=${z} class=${v===z?'on':''} onClick=${()=>{KR.set(s=>{s.svz[p.id]=z});if(!S.sv.includes(p.id))KR.fav(p.id);KR.close()}}><b>${z}</b><small>${KR.soon(p)?'발매 예정':KR.won(KR.ask(p,z))}</small></button>`)}</div><//>`};
})();
