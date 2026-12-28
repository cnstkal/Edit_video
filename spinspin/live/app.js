/* 조립: 주소에 맞는 화면, 아래 탭, 넓은 화면의 옆 칸 */
(function(){
const{html,useState,useEffect,Ic,Logo,Av,n0,Over}=UI,A=SP.A;
const TABS=[['home','home','홈'],['explore','search','탐색'],['ask','ask','질문'],['noti','bell','알림'],['my','user','마이']];
const OF={c:'',q:'',p:'',history:'my',edit:'my',box:'my',charge:'my',wallet:'my',members:'my',likes:'my',follows:'my',blocks:'my','noti-set':'my',settings:'my',studio:'my'};
const BARE=['write-q','answer','write','dm','edit','box','login'];
const route=()=>location.hash.replace(/^#\/?/,'').split('/').map(decodeURIComponent);
function view(r){const[a,b,c]=r;switch(a){
 case'explore':return html`<${SC.Explore} key=${b||''} cat=${b}/>`;
 case'ask':return html`<${SC.AskTab}/>`;case'noti':return html`<${SC.Noti}/>`;case'my':return html`<${SC.My}/>`;
 case'c':return html`<${SC.Creator} key=${b+(c||'')} id=${b} sub=${c}/>`;
 case'write-q':return html`<${SC.Ask} key=${b} id=${b}/>`;case'answer':return html`<${SC.Answer} key=${b} id=${b}/>`;
 case'q':return html`<${SC.QView} key=${b} id=${b}/>`;case'p':return html`<${SC.PView} key=${b} id=${b}/>`;
 case'write':return html`<${SC.Write} key=${b||''} id=${b}/>`;
 case'dm':return b?html`<${SC.Room} key=${b} id=${b} as=${c}/>`:html`<${SC.DmList}/>`;
 case'studio':return html`<${SC.Studio} tab=${b}/>`;case'history':return html`<${SC.History} kind=${b}/>`;
 case'edit':return html`<${SC.Edit}/>`;case'box':return html`<${SC.Box}/>`;case'charge':return html`<${SC.Charge}/>`;case'wallet':return html`<${SC.Wallet}/>`;case'members':return html`<${SC.Members}/>`;case'likes':return html`<${SC.Likes}/>`;case'follows':return html`<${SC.Follows}/>`;case'blocks':return html`<${SC.Blocks}/>`;case'noti-set':return html`<${SC.NotiSet}/>`;case'settings':return html`<${SC.Settings}/>`;case'login':return html`<${SC.Login}/>`;
 default:return html`<${SC.Home}/>`}}
let warned=0;
function App(){const S=SP.useS(),[r,setR]=useState(route);
 useEffect(()=>{const f=()=>setR(route());addEventListener('sproute',f);addEventListener('hashchange',f);return()=>{removeEventListener('sproute',f);removeEventListener('hashchange',f)}},[]);
 useEffect(()=>{if(SP.full()&&!warned){warned=1;SP.tell('저장 공간이 부족해요','새로 고치면 방금 바꾼 내용이 남지 않을 수 있어요.')}});
 const key=r.join('/');useEffect(()=>{const e=document.querySelector('#app .view');if(e)e.scrollTop=0},[key]);
 useEffect(()=>{document.documentElement.classList.toggle('dark',!!S.set.dark);document.querySelector('meta[name=theme-color]').content=S.set.dark?'#121214':'#ffffff'},[S.set.dark]);
 const a=r[0]||'home',login=S.out||a==='login',tab=a in OF?OF[a]:TABS.some(t=>t[0]===a)?a:'home',bare=login||BARE.includes(a),me=SP.me();
 const unread=S.noti.filter(n=>n.to===S.me&&!n.read).length,go=k=>{const h='#/'+k;if(location.hash===h){const e=document.querySelector('#app .view');e&&e.scrollTo({top:0,behavior:'smooth'})}else SP.go(h)};
 const nav=cls=>html`<nav class=${cls} aria-label="메뉴">${TABS.map(([k,ic,n])=>html`<button key=${k} class=${tab===k?'on':''} aria-current=${tab===k?'page':undefined} onClick=${()=>go(k)}><${Ic} n=${ic} z=${24} w=${tab===k?2.4:1.7}/><span>${n}</span>${k==='noti'&&unread?html`<i class="dot">${unread>99?'99+':unread}</i>`:null}</button>`)}</nav>`;
 return html`<div class="wrap">
  ${!login&&html`<aside class="side left"><${Logo} s=${26}/>${nav('snav')}<button class="btn red wide" onClick=${SC.chooser}>질문하기</button><button class="who2" onClick=${()=>SP.go('#/login')}><${Av} u=${me} z=${36}/><span><b>${me.nick}</b><small>${me.cr?'크리에이터':'팬'} 계정 · 전환</small></span></button></aside>`}
  <div id="app">${!login&&me.cr&&!bare?html`<button class="mode" onClick=${()=>SP.go('#/studio')}><b>크리에이터 모드</b> ${me.nick} · 관리 화면 ›</button>`:null}
   <div class=${'view'+(a==='dm'&&r[1]?' fix':'')}>${login?html`<${SC.Login}/>`:view(r)}</div>${!bare&&nav('tabbar')}<div id="lay"><${Over}/></div></div>
  ${!login&&html`<aside class="side right" id="tool"><div class="card wallet"><span>보유 스타</span><b>⭐ ${n0(S.wallet[S.me])}</b><button class="btn red sm" onClick=${()=>SP.go('#/charge')}>충전</button></div>
   <div class="card list"><h3>추천 크리에이터</h3>${SC.reco().concat(SC.popular()).filter((u,i,l)=>u.id!==S.me&&l.indexOf(u)===i).slice(0,4).map(u=>html`<button key=${u.id} class="row" onClick=${()=>SP.go('#/c/'+u.id)}><${Av} u=${u} z=${36}/><div><b>${u.nick}</b><p>${u.line}</p></div></button>`)}</div>
   <p class="hint">연습용 시뮬레이터 · 결제는 가상<br/><a href="index.html">모션 만들기 ›</a> · <button onClick=${SC.reset}>처음 상태로</button></p></aside>`}
 </div>`}
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App));
})();
