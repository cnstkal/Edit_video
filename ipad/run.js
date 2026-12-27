/* 화면 조립(iphone/app.js 가 불러 씀). 갈래마다 따로 그려서 한 곳이 바뀌어도 나머지는 다시 그리지 않음 */
(function(){
const{S,U,html}=IP,{useEffect}=React,TopF=IP.Top;
const Sty=()=>{IP.use('sys');const t=S.set;useEffect(()=>{const A=document.getElementById('app'),c=A.classList;c.toggle('idk',t.is==='dark');c.toggle('itn',t.is==='tint');c.toggle('icl',t.is==='clear');A.style.setProperty('--ih',t.ih)});return null};
const Bg=()=>{IP.use('sys');return html`<${IP.Wall} k=${S.wall.h}/><div class='wall wb hwb'>${html`<${IP.Wall} k=${S.wall.h}/>`}</div>`};
IP.App=P=>()=>html`<${IP.Frame}><${P.Cls}/><${Sty}/><${Bg}/><${IP.Home}/><${IP.Expo}/><${IP.Wins}/><${IP.Divs}/><${IP.LibW}/><${IP.Dock}/><${IP.Spot}/><${IP.Lock}/><${IP.NC}/><${IP.CC}/><${IP.Gal}/>${IP.Call?html`<${IP.Call}/>`:null}<${P.Ring}/><${P.Pass}/><${IP.Kb}/><${IP.Banner}/><${IP.Stat}/><${IP.MBar}/><${IP.Isl}/><${IP.Touch}/><${IP.Hud}/><${TopF}/><${IP.Bar}/><${IP.LayM}/><${IP.Swi}/><${IP.Sqz}/><${IP.Menu}/><${IP.Alert}/><${P.Dim}/><${P.Off}/><${IP.Ptr}/></${IP.Frame}>`;
if(!S.setup){S.setup=1;S.set.mk=0}
IP.kitEnd&&IP.kitEnd();
const T=document.getElementById('tools');if(T)ReactDOM.createRoot(T).render(html`<${IP.Bar0}/>`);
/* 폰·태블릿에서는 브라우저 자체의 안쪽 손짓을 막음 */
window.__ip=IP;
})();
