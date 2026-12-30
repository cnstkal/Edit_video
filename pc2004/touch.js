/* 손가락: 두 번 톡 = 더블클릭, 길게 누르기 = 오른쪽 누르기. 폰 브라우저가 스스로 보내는 것은 막아 두 번 일어나지 않게 한다 */
(function(){
let d=null,last=null,hold=0,eat=0,tm=0;const NO='input,textarea,select,canvas,[contenteditable]',fire=(k,e)=>e.t.dispatchEvent(new MouseEvent(k,{bubbles:true,cancelable:true,clientX:e.x,clientY:e.y,button:k==='contextmenu'?2:0})),on=(k,f)=>document.addEventListener(k,f,true);
on('pointerdown',e=>{tm=e.pointerType==='touch'?1:0;clearTimeout(hold);eat=0;if(!tm)return;d={t:e.target,x:e.clientX,y:e.clientY};if(!e.isPrimary){d=null;return}if(!e.target.closest(NO))hold=setTimeout(()=>{if(!d)return;eat=1;last=null;const q=d;d=null;fire('contextmenu',q)},520)});
on('pointermove',e=>{if(d&&Math.hypot(e.clientX-d.x,e.clientY-d.y)>9){d=null;clearTimeout(hold)}});
on('pointercancel',()=>{d=null;clearTimeout(hold)});
on('pointerup',e=>{clearTimeout(hold);if(!tm||!d)return;const n=Date.now(),q=d;d=null;if(last&&n-last.n<480&&Math.hypot(last.x-q.x,last.y-q.y)<24){last=null;const t=document.elementFromPoint(q.x,q.y)||q.t;setTimeout(()=>fire('dblclick',{t,x:q.x,y:q.y}),30)}else last={n,x:q.x,y:q.y}});
on('click',e=>{if(eat&&e.isTrusted){eat=0;e.preventDefault();e.stopPropagation()}});
['dblclick','contextmenu'].forEach(k=>on(k,e=>{if(e.isTrusted&&tm){e.preventDefault();e.stopPropagation()}}));
})();
