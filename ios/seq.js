/* 이어 붙이기: 고른 모션을 순서대로 한 영상으로. app.js 가 SEQ.init(h) 으로 켠다. set.join 켜짐, set.seq=[{id,o:{고르기 값}}], set.cut '' 부드럽게|'c' 바로, set.trim false 면 멈춘 시간을 그대로 둠 */
(function(){
var O=K.O,H,S,sel=-1,P=null,box,rows,bar,sw,live=-1,cache={},wait,el=function(t,c,s){var e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e},btn=function(s,a,f,c){var b=el('button',c||'ghost',s);b.type='button';b.setAttribute('aria-label',a);b.onclick=function(){if(!H.busy())f()};return b};
function clip(id){return K.clips.find(function(c){return c.id===id})}
function on(){return !!(H&&S.join&&S.seq.length)}
function snap(c){var o={};(c.opts||[]).forEach(function(q){if(S.opt[q.k]!=null)o[q.k]=S.opt[q.k]});return o}
/* 그 칸의 고르기 값으로 바꿔 놓고 f 를 부름 */
function as(it,f){var o=O.opt,c=clip(it.id),n=Object.assign({},S.opt);(c.opts||[]).forEach(function(q){if(it.o[q.k]==null)delete n[q.k];else n[q.k]=it.o[q.k]});O.opt=n;try{return f(c)}finally{O.opt=o}}
/* 처음과 끝에 멈춰 있는 시간을 찾아 줄임 */
function still(it,fresh){var c=clip(it.id),k=it.id+JSON.stringify(it.o),g=JSON.stringify([S.edit,S.lang,S.len[it.id],O.still]),r=cache[k];if(r&&(r.g===g||!fresh)){if(r.g!==g){clearTimeout(wait);wait=setTimeout(function(){if(on()&&!H.busy()){plan(1);head()}},900)}return r}
  return cache[k]=as(it,function(){var v=el('canvas'),x=v.getContext('2d',{willReadFrequently:true}),x0=H.xt(c),T=c.dur+x0,n=Math.min(60,Math.max(24,Math.ceil(T*9))),F=[],i,a=0,b=n;v.width=108;v.height=192;for(i=0;i<=n;i++){K.render(x,c,T*i/n,{exit:false,x:x0});F.push(x.getImageData(0,0,108,192).data)}
    var same=function(p,q){for(var j=0;j<p.length;j++)if(Math.abs(p[j]-q[j])>10)return false;return true};while(a<n&&same(F[a],F[0]))a++;while(b>0&&same(F[b],F[n]))b--;return{g:g,a:a>=n?0:Math.max(0,T*(a-1)/n-.35),b:a>=n?T:Math.min(T,T*(b+1)/n+.6)}})}
/* 순서표: 칸마다 시작 시각 at, 모션 안의 구간 a~b, 속도 v, 길이 d */
function plan(fresh){if(P&&!fresh)return P;var X=S.cut==='c'?0:.25,t=0,L=S.seq.map(function(it,i){return as(it,function(c){if(S.len[c.id]&&c.hold===undefined)K.scan(c);var x=H.xt(c),z=i===S.seq.length-1,ex=z&&!!S.exit&&!c.own,T=c.dur+x,r=S.trim===false||S.len[c.id]?{a:0,b:T}:still(it,fresh),b=ex?K.total(c,true,x):z?Math.min(T,r.b+.5):r.b,v=H.spd(c);if(b-r.a<.7)r={a:0,b:b=T};return{it:it,c:c,a:r.a,b:b,x:x,ex:ex,v:v,T:(b-r.a)/v}})});
  /* 이어지는 동안 화면 자리가 튀지 않게 모두 같은 자리로 */
  var hi=0;if(O.bare)L.forEach(function(g){H.aim(g.c);hi+=g.c.vp?1:-1});L.forEach(function(g){g.vp=O.fit?null:hi>0?1:0});
  L.forEach(function(g,i){g.f=i?Math.min(X,g.T/3,L[i-1].T/3):0;g.at=t-g.f;t=g.at+g.T});return P={L:L,T:t}}
function idx(t){var L=plan().L,i=L.length-1;while(i>0&&t<L[i].at)i--;return i}
var A1,B1;
function one(x,g,t,bg){as(g.it,function(c){K.render(x,c,g.a+Math.min(g.T,Math.max(0,t-g.at))*g.v,{exit:g.ex,x:g.x,bg:bg,vp:g.vp})})}
/* t초 장면. 넘어가는 동안은 두 장면을 섞음 */
function draw(x,t,bg){var L=plan().L,i=idx(t),g=L[i],k=g.f?(t-g.at)/g.f:1;if(k>=1)return one(x,g,t,bg);k=k*k*(3-2*k);var w=x.canvas.width,h=x.canvas.height;A1=A1||el('canvas').getContext('2d');B1=B1||el('canvas').getContext('2d');[A1,B1].forEach(function(q){if(q.canvas.width!==w||q.canvas.height!==h){q.canvas.width=w;q.canvas.height=h}});one(A1,L[i-1],t);one(B1,g,t);
  x.save();x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,w,h);x.globalAlpha=1-k;x.drawImage(A1.canvas,0,0);x.globalAlpha=k;x.globalCompositeOperation='lighter';x.drawImage(B1.canvas,0,0);if(bg){x.globalAlpha=1;x.globalCompositeOperation='destination-over';x.fillStyle=bg;x.fillRect(0,0,w,h)}x.restore()}
/* ── 화면 ── */
function dirty(){P=null}
function save(){dirty();H.keep()}
function pickup(){var it=S.seq[sel],c=H.cur();if(S.join&&it&&it.id===c.id){it.o=snap(c);dirty()}}
function go(i){sel=i;var it=S.seq[i];if(it){var c=clip(it.id);(c.opts||[]).forEach(function(q){if(it.o[q.k]==null)delete S.opt[q.k];else S.opt[q.k]=it.o[q.k]});H.pick(c)}else H.pick(H.cur());tray();H.jump(i>0&&S.seq[i]?Math.max(0,plan().L[i].at-.4):0)}
function add(c){S.seq.push({id:c.id,o:snap(c)});save();go(S.seq.length-1)}
/* 위쪽 칸이 늘어나도 누른 목록 자리는 그대로 */
function tap(c){var i=S.seq.map(function(q){return q.id}).lastIndexOf(c.id),l=document.getElementById('list'),y=l.getBoundingClientRect().top;if(i<0)add(c);else cutout(i);scrollBy(0,l.getBoundingClientRect().top-y)}
function cutout(i){S.seq.splice(i,1);save();go(Math.min(i,S.seq.length-1))}
function move(i,d){var q=S.seq.splice(i,1)[0];S.seq.splice(i+d,0,q);save();go(i+d)}
function marks(l){[].forEach.call(l.children,function(b){var n=[];if(S.join)S.seq.forEach(function(q,i){if(q.id===b.dataset.id)n.push(i+1)});var o=b.querySelector('.num');if(o)o.remove();if(n.length)b.append(el('i','num',n.join('·')));if(S.join)b.setAttribute('aria-pressed',!!n.length)})}
function head(){if(!S.join)return;var n=S.seq.length;bar.firstChild.textContent=n?n+'개 · '+plan().T.toFixed(1)+'초':'이을 모션을 눌러 주세요';bar.lastChild.disabled=!n;H.info()}
function tray(){sw.checked=!!S.join;box.classList.toggle('on',!!S.join);bar.hidden=!S.join;rows.innerHTML='';live=-1;H.marks();if(!S.join)return;var n=S.seq.length;
  S.seq.forEach(function(it,i){var c=clip(it.id),r=el('div','sqr'),t=el('div','sqh'),b=btn('',c.name+' 고르기',function(){go(i)},'sqn');b.append(el('i','num',i+1),el('span','',c.name));t.append(b);var u=btn('↑','위로',function(){move(i,-1)}),d=btn('↓','아래로',function(){move(i,1)});u.disabled=!i;d.disabled=i===n-1;t.append(u,d,btn('×','빼기',function(){cutout(i)}));r.append(t);
    if(i===sel){r.classList.add('pk1');var w=el('div','sqo');if(c.opts&&H.cur()===c)H.opts(w,1);var a=el('div','acts');a.append(btn('한 번 더 넣기','한 번 더 넣기',function(){S.seq.splice(i+1,0,{id:it.id,o:Object.assign({},it.o)});save();go(i+1)}),btn('문구·사진 바꾸기','문구·사진 바꾸기',function(){H.tab('edit')}));w.append(a);r.append(w)}rows.append(r)});
  if(n){var g=el('div','seg');[['','부드럽게 넘기기'],['c','바로 넘기기']].forEach(function(p){var b=btn(p[1],p[1],function(){S.cut=p[0];save();tray();H.jump(0)},' ');b.setAttribute('aria-pressed',(S.cut||'')===p[0]);g.append(b)});
    var l=el('label','ln','멈춰 있는 시간 줄이기'),k=el('input');k.type='checkbox';k.checked=S.trim!==false;k.onchange=function(){S.trim=k.checked;save();tray();H.jump(0)};l.append(k);rows.append(g,l,btn('모두 빼기','모두 빼기',function(){if(confirm('고른 모션을 모두 뺄까요?')){S.seq=[];save();go(-1)}},'ghost wide'))}
  head()}
/* 지금 나오는 칸 표시 */
function now(t){var i=idx(t);if(i!==live){live=i;[].forEach.call(rows.querySelectorAll('.sqr'),function(r,j){r.classList.toggle('nw1',j===i)})}}
function init(h,at){H=h;S=h.set;S.seq=(Array.isArray(S.seq)?S.seq:[]).filter(function(q){return q&&clip(q.id)}).map(function(q){return{id:q.id,o:q.o||{}}});box=el('div','opt seqb');var l=el('label','ln seqt'),t=el('span');t.append(el('b','','여러 모션 이어 붙이기'),el('small','','고른 순서대로 영상 하나가 돼요'));sw=el('input');sw.type='checkbox';sw.onchange=function(){if(H.busy()){sw.checked=!!S.join;return}S.join=sw.checked;sel=S.seq.length-1;save();S.join&&S.seq.length?go(0):go(-1);H.ui();H.list()};l.append(t,sw);rows=el('div','sqs');box.append(l,rows);
  bar=el('div','seqbar');bar.append(el('b'),btn('이어서 보기','이어서 보기',function(){H.jump(0);H.stage()},'main'));at.prepend(box);at.append(bar);if(S.join)sel=S.seq.findIndex(function(q){return q.id===H.cur().id});tray()}
window.SEQ={init:init,on:on,join:function(){return !!(H&&S.join)},tap:tap,plan:plan,draw:draw,dirty:dirty,pickup:pickup,marks:marks,head:head,now:now,as:as,start:function(){return sel>0&&on()&&plan().L[sel]?Math.max(0,plan().L[sel].at-.4):0},
 /* 그린스크린 색을 고를 때 */ n:function(){return plan().T}};
})();
