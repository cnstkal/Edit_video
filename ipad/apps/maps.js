/* 지도: 아이폰의 지도를 창 크기에 맞춤(찾기 판은 왼쪽 위에 떠 있음) */
(function(){
const{html,S,LY}=IP,{useEffect}=React,A='maps',R=()=>{const w=S.wins.find(x=>x.a===A&&!x.min),L=w&&LY[w.id];return L&&L.c.w?[L.c.w,L.c.h]:[1000,700]},V=IP.V[A].root;IP.mapW=R;IP.mapC=()=>{const w=R()[0];return w>760?w/2+180:w/2};
const Pad=()=>{const w=IP.useWin();return html`<div class=${w.c==='c'?'mapc':'mapp'}><${V} key=${w.c}/></div>`};IP.V[A].pad=()=>html`<${Pad}/>`;
})();
