/* 틀: 아래 탭 · 겹치는 화면 · 창 */
(function(){
const{html,Ic,N}=KR,{memo}=React;
const TB=[['home','HOME','home'],['style','STYLE','style'],['shop','SHOP','shop'],['save','SAVED','save'],['my','MY','user']];
const Sb=()=>html`<div class='stb'><b>9:41</b><i><svg width='18' height='12' viewBox='0 0 18 12' fill='currentColor'><rect y='8' width='3' height='4' rx='1'/><rect x='5' y='5.5' width='3' height='6.5' rx='1'/><rect x='10' y='3' width='3' height='9' rx='1'/><rect x='15' width='3' height='12' rx='1'/></svg><svg width='27' height='13' viewBox='0 0 27 13'><rect x='.5' y='.5' width='23' height='12' rx='4' fill='none' stroke='currentColor' opacity='.4'/><rect x='2' y='2' width='20' height='9' rx='2.6' fill='currentColor'/><path d='M25 4.5v4c1-.4 1.500-1.200 1.500-2s-.5-1.600-1.500-2z' fill='currentColor' opacity='.5'/></svg></i></div>`;
/* 뒤에 깔린 화면은 다시 그리지 않는다. 앞에 온 화면과 바로 아래 화면만 갱신 */
const Hold=memo(({k,a})=>React.createElement(KR.V[k],{a}),(x,y)=>x.k===y.k&&x.a===y.a);
const TabP=memo(({k})=>React.createElement(KR.T[k]),(x,y)=>!y.on);
const App=()=>{KR.useS();const top=N.E.length;return html`<div id='app'>${TB.map(([k])=>N.seen[k]?html`<div key=${k} class=${'rt'+(N.tab===k?' on':'')}><${TabP} k=${k} on=${N.tab===k}/></div>`:null)}<nav class='tab'>${TB.map(([k,t,i])=>html`<button key=${k} class=${N.tab===k?'on':''} onClick=${()=>KR.toTab(k)}><${Ic} n=${i} s=${24} f=${N.tab===k&&(k==='home'||k==='save')} w=${N.tab===k?2:1.4}/>${t}</button>`)}</nav>${N.E.map((e,j)=>html`<div key=${e.i} class=${'ly'+(j<top-1?' un':'')}><${Hold} k=${e.k} a=${e.a}/></div>`)}${N.M.map(m=>html`<div key=${m.i} class=${'dm'+(/^(say|ask|zoom)$/.test(m.k)?' c':'')} onClick=${e=>{if(e.target===e.currentTarget)KR.close()}}>${React.createElement(KR.D[m.k],{a:m.a})}</div>`)}<${Sb}/><i class='hi'/></div>`};
const fit=()=>{const m=innerWidth<=600;document.body.classList.toggle('mob',m);document.documentElement.style.setProperty('--k',Math.min(1,(innerHeight-40)/900))};addEventListener('resize',fit);fit();
ReactDOM.createRoot(document.getElementById('phone')).render(html`<${App}/>`);KR.start();
/* 컴퓨터에서 가로 줄을 마우스로 끌기 */
let d=null;addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;const r=e.target.closest('.rail,.chs,.tbs,.gs,.bnr,.cut,.brg,.ex,.phs');if(r&&r.scrollWidth>r.clientWidth+2)d={r,x:e.clientX,s:r.scrollLeft,m:0}});
addEventListener('pointermove',e=>{if(!d)return;const x=e.clientX-d.x;if(Math.abs(x)>5&&!d.m){d.m=1;d.r.style.scrollSnapType='none'}if(d.m)d.r.scrollLeft=d.s-x});
addEventListener('pointerup',e=>{if(!d)return;const o=d;d=null;if(!o.m)return;const w=o.r.clientWidth;if(/\b(gs|bnr)\b/.test(o.r.className))o.r.scrollTo({left:Math.round((o.r.scrollLeft+(e.clientX<o.x?w*.25:-w*.25))/w)*w,behavior:'smooth'});setTimeout(()=>{o.r.style.scrollSnapType=''},350);const no=x=>{x.stopPropagation();x.preventDefault()};addEventListener('click',no,true);setTimeout(()=>removeEventListener('click',no,true),40)});
})();
