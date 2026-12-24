/* 어떤 경우에도 화면이 확대되지 않게 막음: 두 번 터치, 두 손가락 벌리기, 입력창 누르기 */
(function(){
var d=document,V='width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover',A={passive:false,capture:true};
function vp(){var m=d.querySelector('meta[name=viewport]');if(!m){m=d.createElement('meta');m.name='viewport';d.head.appendChild(m)}if(m.content!==V)m.content=V}vp();
/* 입력 글자가 16px보다 작으면 아이폰이 저절로 확대하므로 항상 16px 이상 */
var s=d.createElement('style');s.textContent='html{-webkit-text-size-adjust:100%!important;text-size-adjust:100%!important;touch-action:pan-x pan-y!important}*,*::before,*::after{touch-action:pan-x pan-y!important}input[type=range]{touch-action:pan-y!important}input:not([type=range]):not([type=checkbox]):not([type=radio]):not([type=color]),textarea,select,[contenteditable]{font-size:max(16px,1em)!important}';d.head.appendChild(s);
var no=function(e){if(e.cancelable)e.preventDefault()};
['gesturestart','gesturechange','gestureend'].forEach(function(n){d.addEventListener(n,no,A)});
['touchstart','touchmove'].forEach(function(n){d.addEventListener(n,function(e){if(e.touches.length>1||(e.scale&&e.scale!==1))no(e)},A)});
var t=0,X=0,Y=0,mv=false;
d.addEventListener('touchstart',function(e){var q=e.touches[0];mv=false;if(q){d._x=q.clientX;d._y=q.clientY}},{passive:true,capture:true});
d.addEventListener('touchmove',function(e){var q=e.touches[0];if(q&&Math.hypot(q.clientX-d._x,q.clientY-d._y)>8)mv=true},{passive:true,capture:true});
d.addEventListener('touchend',function(e){var q=e.changedTouches[0],n=Date.now(),g=e.target;if(!q||mv)return;if(n-t<400&&Math.hypot(q.clientX-X,q.clientY-Y)<40&&e.cancelable){/* 빠르게 두 번 누름: 확대는 막고 누르기는 그대로 전달 */
  if(!g.closest('input,textarea,select,[contenteditable]')){e.preventDefault();var b=g.closest('button,a,label,summary,[data-id],[role=button]')||g;b.click()}}t=n;X=q.clientX;Y=q.clientY},A);
d.addEventListener('dblclick',no,A);
d.addEventListener('wheel',function(e){if(e.ctrlKey||e.metaKey)no(e)},A);
d.addEventListener('focusin',vp,true);
})();
