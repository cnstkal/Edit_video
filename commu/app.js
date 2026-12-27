/* 틀: 맨 위 서비스 고르기 줄과 화면 고르기 */
(function(){
const{html,Ic,A}=CM,{useEffect,useRef}=React;
const SV=[['qoo','더쿠'],['ins','인스티즈'],['daum','다음 카페']],TT={qoo:'더쿠',ins:'인스티즈',daum:'다음 카페'};
const App=()=>{const S=CM.useS(),r=CM.useR(),w=CM.useW(),X=CM.X[r.s],pos=useRef({}),key=location.hash,last=useRef('');
/* 뒤로 갔을 때 보던 자리 */
useEffect(()=>{const f=()=>{pos.current[location.hash]=scrollY};addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);
useEffect(()=>{if(last.current===key)return;last.current=key;const pop=window.CMPOP;window.CMPOP=0;scrollTo(0,pop?pos.current[key]||0:0);document.title=TT[r.s]+' · Edit Video'},[key]);
useEffect(()=>{document.body.className='s-'+r.s+(w?' pc':' mo')},[r.s,w]);
return html`<header class='svc'><div><nav aria-label='커뮤니티'>${SV.map(([k,n])=>html`<${A} key=${k} s=${k} to=${[]} class=${r.s===k?'on':''} aria-current=${r.s===k?'page':null}>${n}<//>`)}</nav><button onClick=${()=>S.in?CM.ask('로그아웃할까요?','내가 쓴 글과 댓글은 이 브라우저에 그대로 남습니다.','로그아웃',()=>CM.set(s=>{s.in=0})):CM.open('login')}>${S.in?html`<b>${S.me}</b> 로그아웃`:'로그인'}</button></div></header>
<div class='site'><${X} r=${r} w=${w} S=${S}/></div>${r.s==='daum'?null:html`<footer class='ft'><p>연습용으로 만든 샘플 사이트입니다. 실제 더쿠·인스티즈·다음 카페와 연결되어 있지 않고, 글과 사람은 모두 지어낸 것입니다.</p><p><a href='index.html'>모션 만들기</a><a href='phone.html'>휴대폰 크기로 보기</a><button onClick=${()=>CM.ask('처음 상태로 되돌릴까요?','내가 쓴 글, 댓글, 스크랩, 가입한 카페가 모두 지워집니다.','되돌리기',CM.reset)}>처음 상태로 되돌리기</button></p></footer>`}<${CM.Dlg}/>`};
addEventListener('popstate',()=>{window.CMPOP=1},true);
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="#/"]');if(a)setTimeout(()=>{window.CMPOP=0},0)},true);
if('scrollRestoration'in history)history.scrollRestoration='manual';
ReactDOM.createRoot(document.getElementById('root')).render(html`<${App}/>`);
})();
