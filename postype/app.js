/* 틀: 아래 탭 · 겹치는 화면 · 창 */
(function(){
const{html,Ic,N}=PT,{memo}=React;
const TB=[['home','홈','home'],['find','발견','comp'],['sub','구독','subs'],['lib','보관함','lib'],['me','프로필','']];
const Sb=()=>html`<div class='stb'><b>9:41</b><i><svg width='18' height='12' viewBox='0 0 18 12' fill='currentColor'><rect y='8' width='3' height='4' rx='1'/><rect x='5' y='5.5' width='3' height='6.5' rx='1'/><rect x='10' y='3' width='3' height='9' rx='1'/><rect x='15' width='3' height='12' rx='1'/></svg><svg width='27' height='13' viewBox='0 0 27 13'><rect x='.5' y='.5' width='23' height='12' rx='4' fill='none' stroke='currentColor' opacity='.4'/><rect x='2' y='2' width='20' height='9' rx='2.6' fill='currentColor'/><path d='M25 4.5v4c1-.4 1.500-1.200 1.500-2s-.5-1.600-1.500-2z' fill='currentColor' opacity='.5'/></svg></i></div>`;
const Hold=memo(({k,a,i})=>React.createElement(PT.V[k],{a,i}),(x,y)=>x.k===y.k&&x.a===y.a);
const TabP=memo(({k})=>React.createElement(PT.T[k]),(x,y)=>!y.on);
const App=()=>{const S=PT.useS(),top=N.E.length,n=S.al.filter(x=>!x.r).length;document.documentElement.classList.toggle('dk',!!S.set.dark);
if(!S.auth)return html`<div id='app'><${PT.Join}/>${N.M.map(m=>html`<div key=${m.i} class='dm c' onClick=${e=>{if(e.target===e.currentTarget)PT.close()}}>${React.createElement(PT.D[m.k],{a:m.a})}</div>`)}<${Sb}/><i class='hi'/></div>`;
return html`<div id='app' key=${S.set.lang}>${TB.map(([k])=>N.seen[k]?html`<div key=${k} class=${'rt'+(N.tab===k?' on':'')}><${TabP} k=${k} on=${N.tab===k&&top<2}/></div>`:null)}<nav class='tab'>${TB.map(([k,t,i])=>html`<button key=${k} class=${N.tab===k?'on':''} aria-label=${t} onClick=${()=>PT.toTab(k)}>${k==='me'?html`<${PT.Av} i=${S.me.p} n=${S.me.n} z=${24}/>`:k==='home'&&N.tab===k?html`<${Ic} n='homef' s=${24}/>`:html`<${Ic} n=${i} s=${24} w=${N.tab===k?2.4:1.8}/>`}${t}</button>`)}</nav>${N.E.map((e,j)=>html`<div key=${e.i} class=${'ly'+(j<top-1?' un':'')}><${Hold} k=${e.k} a=${e.a} i=${e.i}/></div>`)}${N.M.map(m=>html`<div key=${m.i} class=${'dm'+(/^(say|ask|zoom)$/.test(m.k)?' c':'')+(m.k==='zoom'?' z':'')} onClick=${e=>{if(e.target===e.currentTarget)PT.close()}}>${React.createElement(PT.D[m.k],{a:m.a})}</div>`)}<${Sb}/><i class='hi'/></div>`};
const fit=()=>{const m=innerWidth<=600;document.body.classList.toggle('mob',m);document.documentElement.style.setProperty('--k',Math.min(1,(innerHeight-40)/900))};addEventListener('resize',fit);fit();
ReactDOM.createRoot(document.getElementById('phone')).render(html`<${App}/>`);
/* 컴퓨터에서 가로 줄을 마우스로 끌기 */
let d=null;addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;const r=e.target.closest('.rail,.chs,.tbs,.ban,.zs');if(r&&r.scrollWidth>r.clientWidth+2)d={r,x:e.clientX,s:r.scrollLeft,m:0}});
addEventListener('pointermove',e=>{if(!d)return;const x=e.clientX-d.x;if(Math.abs(x)>5&&!d.m){d.m=1;d.r.style.scrollSnapType='none'}if(d.m)d.r.scrollLeft=d.s-x});
addEventListener('pointerup',e=>{if(!d)return;const o=d;d=null;if(!o.m)return;const w=o.r.clientWidth;if(/\b(ban|zs)\b/.test(o.r.className))o.r.scrollTo({left:Math.round((o.r.scrollLeft+(e.clientX<o.x?w*.25:-w*.25))/w)*w,behavior:'smooth'});setTimeout(()=>{o.r.style.scrollSnapType=''},350);const no=x=>{x.stopPropagation();x.preventDefault()};addEventListener('click',no,true);setTimeout(()=>removeEventListener('click',no,true),40)});
})();
