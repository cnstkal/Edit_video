/* 직접 써보기: 지금 화면만 PNG로 저장. 제작 도구 맨 위에 단추를 넣는다.
   페이지를 그대로 베껴 SVG 안에 넣고(글꼴·사진은 데이터로) 화면 자리만 잘라 그린다. 폰 틀·제작 도구·페이지 배경은 안 나옴 */
(function(){
var $=function(s,e){return(e||document).querySelector(s)},SK='http://www.w3.org/1999/xhtml',got={},busy=0;
function data(u){return got[u]||(got[u]=fetch(u).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){return new Promise(function(k,no){var f=new FileReader();f.onload=function(){k(f.result)};f.onerror=no;f.readAsDataURL(b)})}).catch(function(){delete got[u];return''}))}
var RX=/url\((['"]?)(?!data:|#)([^'")]+)\1\)/g;
async function inl(css,base){var l=[],m;RX.lastIndex=0;while(m=RX.exec(css))l.push(m[2]);var d={};await Promise.all(l.map(async function(u){try{d[u]=await data(new URL(u,base).href)}catch(e){d[u]=''}}));return css.replace(RX,function(a,q,u){return'url("'+(d[u]||'data:,')+'")'})}
/* 쓰는 스타일을 글로 모음. 글꼴은 이 페이지가 실제로 받아 쓴 것만 */
async function css(){var use={};document.fonts.forEach(function(f){if(f.status==='loaded')use[f.family.replace(/['"]/g,'')+'|'+f.weight+'|'+f.unicodeRange]=1});var out=[];
  for(var i=0;i<document.styleSheets.length;i++){var s=document.styleSheets[i],base=s.href||location.href,R=[],t;try{R=[].slice.call(s.cssRules)}catch(e){try{t=await(await fetch(s.href)).text();var c=new CSSStyleSheet();c.replaceSync(t.replace(/@import[^;]+;/g,''));R=[].slice.call(c.cssRules)}catch(e2){continue}}
    for(var j=0;j<R.length;j++){var r=R[j],x=r.cssText;if(r.type===5){var y=r.style,k=y.getPropertyValue('font-family').replace(/['"]/g,'')+'|'+(y.getPropertyValue('font-weight')||'normal').replace('normal','400')+'|',ok=Object.keys(use).some(function(q){return q.replace('|normal|','|400|').indexOf(k)===0&&(!y.getPropertyValue('unicode-range')||same(q.split('|')[2],y.getPropertyValue('unicode-range')))});if(!ok)continue;
        var w2=x.match(/url\((['"]?)([^'")]+)\1\)\s*format\(["']?woff2["']?\)/);if(w2)x=x.replace(/src:[^;]+;/,'src:'+w2[0]+';')}
      out.push(await inl(x,base))}}
  return out.join('\n').replace(/:root\b/g,'html')}
function same(a,b){var f=function(s){return s.toLowerCase().replace(/\s/g,'').replace(/u\+0*(?=\w)/g,'u+')};return f(a)===f(b)}
function stick(e){var p=getComputedStyle(e).position;if(p!=='sticky'&&p!=='-webkit-sticky')return 0;var a=e.getBoundingClientRect().top,o=e.style.position,b;e.style.position='static';b=e.getBoundingClientRect().top;e.style.position=o;return a-b}
async function copy(){var S=[].slice.call(document.body.querySelectorAll('*')),B=document.body.cloneNode(true),D=[].slice.call(B.querySelectorAll('*')),job=[],mv=new Map(),i;
  function add(e,x,y){var q=mv.get(e)||[0,0];q[0]+=x;q[1]+=y;mv.set(e,q)}
  S.forEach(function(e,n){var d=D[n],t=e.tagName;
    if(e.scrollTop||e.scrollLeft)[].forEach.call(d.children,function(c){add(c,-e.scrollLeft,-e.scrollTop)});
    var k=e.namespaceURI===SK?stick(e):0;if(k)add(d,0,k);
    if(t==='IMG'){var u=e.currentSrc||e.src;d.removeAttribute('srcset');d.removeAttribute('loading');if(u)job.push(data(u).then(function(v){v?d.setAttribute('src',v):d.removeAttribute('src')}))}
    else if(t==='CANVAS'||t==='VIDEO'){var g=document.createElement('img'),v='';try{if(t==='CANVAS')v=e.toDataURL();else if(e.videoWidth){var c=document.createElement('canvas');c.width=e.videoWidth;c.height=e.videoHeight;c.getContext('2d').drawImage(e,0,0);v=c.toDataURL('image/jpeg',.92)}else if(e.poster)job.push(data(e.poster).then(function(v){g.src=v}))}catch(x){}
      if(v)g.src=v;g.className=d.className;g.id=d.id;var z=getComputedStyle(e);g.style.cssText=d.style.cssText;['width','height','object-fit','object-position','display','position','left','top','right','bottom','border-radius','flex','margin','transform','opacity','inset','z-index'].forEach(function(p){g.style.setProperty(p,z.getPropertyValue(p))});d.replaceWith(g);var q=mv.get(d);if(q)mv.set(g,q)}
    else if(t==='INPUT'){d.setAttribute('value',e.value);e.checked?d.setAttribute('checked',''):d.removeAttribute('checked')}
    else if(t==='TEXTAREA')d.textContent=e.value;
    else if(t==='SELECT')[].forEach.call(d.options,function(o,j){j===e.selectedIndex?o.setAttribute('selected',''):o.removeAttribute('selected')});
    var st=d.getAttribute('style');if(st&&/url\(/.test(st))job.push(inl(st,location.href).then(function(v){d.setAttribute('style',v)}))});
  await Promise.all(job);mv.forEach(function(q,d){d.style.translate=q[0]+'px '+q[1]+'px'});
  [].forEach.call(B.querySelectorAll('script,iframe,audio,#isl'),function(e){e.remove()});return B}
/* 베낄 자리: 폰이면 앱 화면, PC면 창 */
function spot(){return $('#phone #app')||$('#win')||$('#app')||$('#desk')}
async function take(){
  var el=spot(),r0=el.getBoundingClientRect(),W=innerWidth,H=innerHeight,ph=!!$('#phone'),r=ph?r0:{left:Math.max(0,r0.left),top:Math.max(0,r0.top)};if(!ph){r.width=Math.min(W,r0.right)-r.left;r.height=Math.min(H,r0.bottom)-r.top}var k=ph?1179/r.width:Math.max(2,Math.min(3,devicePixelRatio||1)),B=await copy(),st=await css();
  var hs=document.documentElement,t=document.createElement('style');t.textContent=st+'\n*,*::before,*::after{animation-duration:0s!important;animation-delay:0s!important;transition:none!important;caret-color:transparent!important}*{scrollbar-width:none!important}::-webkit-scrollbar{display:none!important}'+(ph?'html,body{background:transparent!important}#phone{box-shadow:none!important;background:transparent!important}#app{border-radius:0!important;clip-path:none!important}':'');
  var h=document.createElementNS(SK,'html');[].forEach.call(hs.attributes,function(a){if(a.name!=='xmlns')h.setAttribute(a.name,a.value)});var hd=document.createElementNS(SK,'head');hd.append(t);h.append(hd,B);B.style.marginTop=(parseFloat(getComputedStyle(document.body).marginTop)||0)-scrollY+'px';
  var x=new XMLSerializer().serializeToString(h).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g,'');
  var svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'"><foreignObject x="0" y="0" width="'+W+'" height="'+H+'">'+x+'</foreignObject></svg>';
  var im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await im.decode();
  var c=document.createElement('canvas');c.width=Math.round(r.width*k);c.height=Math.round(r.height*k);var g=c.getContext('2d'),bg=[document.body,hs].map(function(e){return getComputedStyle(e).backgroundColor}).find(function(v){return !/^(transparent|rgba\(.*, 0\))$/.test(v)})||'#fff';
  /* 사파리는 글꼴·사진이 한 박자 늦게 들어와서 몇 번 다시 그림 */
  for(var i=0;i<(/^((?!chrome|android).)*safari/i.test(navigator.userAgent)?5:2);i++){g.clearRect(0,0,c.width,c.height);if(!ph){g.fillStyle=bg;g.fillRect(0,0,c.width,c.height)}g.drawImage(im,-r.left*k,-r.top*k,W*k,H*k);await new Promise(function(o){setTimeout(o,120)})}
  return new Promise(function(o,no){c.toBlob(function(b){b?o([b,c.width,c.height]):no(new Error('이미지를 만들지 못했어요'))},'image/png')})}
var CS='.shotb{display:block;width:100%;min-height:46px;margin:0 0 14px;border:0;border-radius:12px;background:#17181c;color:#fff;font:700 15px Pretendard,sans-serif;cursor:pointer}.shotb:disabled{opacity:.55}.shotv{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;background:rgba(0,0,0,.62);padding:20px;font-family:Pretendard,sans-serif}.shotv>div{display:flex;flex-direction:column;gap:12px;max-width:min(92vw,900px);max-height:92vh;background:#fff;border-radius:20px;padding:16px;box-sizing:border-box}.shotv img{min-height:0;max-width:100%;max-height:calc(92vh - 130px);object-fit:contain;border-radius:10px;border:1px solid #e3e4e8;-webkit-touch-callout:default;user-select:auto}.shotv p{margin:0;font-size:13px;color:#6b6d76;text-align:center}.shotv footer{display:flex;gap:8px}.shotv button{flex:1;min-height:46px;border:0;border-radius:12px;background:#eceef2;color:#17181c;font:700 15px Pretendard,sans-serif;cursor:pointer}.shotv button.pk{background:#17181c;color:#fff}';
function view(b,w,h){var u=URL.createObjectURL(b),d=document.createElement('div'),n=(location.pathname.split('/').slice(-2)[0]||'screen')+'-'+new Date().toTimeString().slice(0,8).replace(/:/g,'')+'.png';d.className='shotv';d.innerHTML='<div role="dialog" aria-label="화면 이미지"><img alt="저장할 화면"><p>'+w+' × '+h+(matchMedia('(pointer:coarse)').matches?' · 그림을 길게 눌러도 저장돼요':'')+'</p><footer><button type="button">닫기</button><button type="button" class="pk">저장</button></footer></div>';$('img',d).src=u;var B=d.querySelectorAll('button');
  ['click','pointerdown','touchstart','keydown'].forEach(function(e){d.addEventListener(e,function(v){v.stopPropagation()})});B[0].onclick=function(){d.remove();URL.revokeObjectURL(u)};
  B[1].onclick=async function(){var f=new File([b],n,{type:'image/png'});if(matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}var a=document.createElement('a');a.href=u;a.download=n;document.body.append(a);a.click();a.remove()};document.body.append(d);B[1].focus()}
async function go(b){if(busy)return;busy=1;b.disabled=true;var o=b.textContent;b.textContent='만드는 중…';
  /* 폰에서 제작 도구 화면이 앱을 덮고 있으면 먼저 닫음 */
  var pg=b.closest('#lay>*');if(pg){var x=$('[data-a="back"]',pg);if(x){x.click();await new Promise(function(r){setTimeout(r,650)})}}
  try{view.apply(null,await take())}catch(e){alert('화면 이미지를 만들지 못했어요. '+(e&&e.message||''))}busy=0;b.disabled=false;b.textContent=o}
function put(){[].forEach.call(document.querySelectorAll('.panel,#tool:not(:has(.panel))'),function(p){if(!p.firstChild||$('.shotb',p))return;var b=document.createElement('button'),h=p.id==='tool'&&$('header',p);b.type='button';b.className='shotb';b.textContent='화면만 이미지로 저장';b.onclick=function(e){e.stopPropagation();go(b)};h?h.after(b):p.prepend(b)})}
var wt=0;new MutationObserver(function(){if(!wt)wt=requestAnimationFrame(function(){wt=0;put()})}).observe(document.body,{childList:true,subtree:true});
var s=document.createElement('style');s.textContent=CS;document.head.append(s);put();window.SHOT={take:take};
})();
