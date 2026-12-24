/* 모션 목록 · 문구/사진 바꾸기 · 저장 (모든 모션 페이지 공용). 페이지마다 window.APP={key,root,fn,ref} 를 먼저 정한다 */
(function(){
var $=function(i){return document.getElementById(i)},el=function(t,c,s){var e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e},O=K.O,A=window.APP;
var set={size:'1080x1920',fps:'60',dark:'',lang:'ko',side:'gray',exit:false,v2:1,touch:false,edit:{},id:'',part:'',opt:{},sp:{}},store={};
try{store=JSON.parse(localStorage.getItem(A.key)||'{}');if(!store.v2)store.exit=false;store.v2=1;Object.assign(set,store)}catch(e){}
var cur=K.clips.find(function(c){return c.id===set.id})||K.clips[0],fold=cur.f,t0=0,busy=false,stop=false,view=$('cv').getContext('2d'),timer;
function keep(){try{localStorage.setItem(A.key,JSON.stringify(set))}catch(e){}}
function sync(){O.lang=set.lang;O.dark=!!set.dark;O.tbGray=set.side!=='blue';O.touch=set.touch;O.edit=set.edit;O.opt=set.opt}
function wh(){return set.size.split('x').map(Number)}
/* 저장·재생할 구간. 모션에 parts=[등장 끝,퇴장 시작]이 있고 페이지에 구간 단추가 있을 때만 나뉨 */
var SUF={'1':'-intro','2':'-hold','3':'-outro'};
function span(c){var p=c.parts,q=$('part')&&p?set.part:'',ex=q==='3'&&!c.own&&c.dur-p[1]<.2||set.exit&&q!=='1'&&q!=='2',T=K.total(c,ex);return q==='1'?{a:0,b:p[0],ex:false}:q==='2'?{a:p[0],b:p[1],ex:false}:{a:q==='3'?p[1]:0,b:T,ex:ex,s:q}}
/* 속도. 모션마다 따로 기억함 */
function spd(c){return set.sp[c.id]||1}
function secs(c){var s=span(c);return((s.b-s.a)/spd(c)).toFixed(1)+'초'}
function fname(c){return c.id+($('part')&&c.parts?SUF[set.part]||'':'')}
/* ── 미리보기 ── */
function fit(){var s=wh(),st=$('stage'),mw=st.clientWidth-32,mh=Math.min(innerHeight*(innerWidth<900?.44:.6),620),k=Math.min(mw/s[0],mh/s[1]),d=Math.min(2,devicePixelRatio||1),c=$('cv');
  c.style.width=s[0]*k+'px';c.style.height=s[1]*k+'px';c.width=Math.round(s[0]*k*d);c.height=Math.round(s[1]*k*d);st.classList.toggle('dk',O.dark||!!cur.ond)}
function loop(n){requestAnimationFrame(loop);if(busy||document.hidden)return;if(!t0)t0=n;var s=span(cur),v=spd(cur),T=(s.b-s.a)/v,t=(n-t0)/1000;if(t>T+(set.part==='2'&&cur.parts&&$('part')?0:.6)){t0=n;t=0}K.render(view,cur,s.a+Math.min(t,T)*v,{exit:s.ex})}
function pick(c){note('');cur=c;set.id=c.id;t0=0;keep();fit();info();speed();edit();[].forEach.call($('list').children,function(b){b.setAttribute('aria-pressed',b.dataset.id===c.id)})}
function info(){$('nm').textContent=cur.name;$('fn').textContent=fname(cur);$('fade').hidden=!!cur.own;if($('part'))$('part').hidden=!cur.parts;var s=cur.spec,d=[['기능 이름',cur.name+' (기능 '+String(cur.no).padStart(2,'0')+')']].concat(A.ref(cur),[['포함한 UI 요소',s.el],['모션 순서',s.steps],['시작',s.enter]],s.hold?[['유지',s.hold]]:[],[['끝',set.exit||cur.own?s.exit:'마지막 상태로 끝남'],['영상 길이',secs(cur)+(spd(cur)!==1?' ('+spd(cur)+'배 속도)':'')],['파일',A.root+'/'+K.FOLD[cur.f]+'/'+fname(cur)+'.mov · .mp4']]);
  $('spec').innerHTML='';d.forEach(function(r){var b=el('dd');if(r[2])r[2].forEach(function(u,i){if(i)b.append(' ');var a=el('a','',u[0]);a.href=u[1];a.target='_blank';a.rel='noopener';b.append(a)});else b.textContent=r[1];$('spec').append(el('dt','',r[0]),b)})}
/* ── 목록 ── */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);thumb(e.target)}})},{rootMargin:'200px'});
function thumb(cv){var c=K.clips.find(function(q){return q.id===cv.dataset.id});K.render(cv.getContext('2d'),c,c.dur*(c.poster||(c.own?.5:.62)),{})}
function list(){var l=$('list');io.disconnect();l.innerHTML='';K.clips.filter(function(c){return c.f===fold}).forEach(function(c){
    var b=el('button'),cv=el('canvas');b.type='button';b.dataset.id=cv.dataset.id=c.id;b.setAttribute('aria-pressed',c===cur);cv.width=220;cv.height=c.full?300:170;if(c.ond||O.dark)cv.className='dk';
    b.append(cv,el('span','',c.name),el('small','',secs(c)));b.onclick=function(){if(!busy){pick(c);if(innerWidth<900)$('stage').scrollIntoView({behavior:'smooth',block:'nearest'})}};l.append(b);io.observe(cv)});
  [].forEach.call($('chips').children,function(b,i){b.setAttribute('aria-pressed',i+1===fold)})}
function later(){clearTimeout(timer);timer=setTimeout(list,350)}
A.fn.forEach(function(n,i){var c=K.clips.filter(function(q){return q.f===i+1}),b=el('button','',n+' '+c.length);b.type='button';b.onclick=function(){if(busy)return;fold=i+1;pick(c[0]);list()};$('chips').append(b)});
/* ── 문구·사진 바꾸기 ── */
var db=new Promise(function(r){try{var q=indexedDB.open('edit-video',1);q.onupgradeneeded=function(){q.result.createObjectStore('img')};q.onsuccess=function(){r(q.result)};q.onerror=function(){r(null)}}catch(e){r(null)}});
function put(k,v){return db.then(function(d){if(!d)return;var s=d.transaction('img','readwrite').objectStore('img');v?s.put(v,k):s.delete(k)})}
/* 파일 → 캔버스. 비치는 곳이 있으면 alpha 표시 */
function load(f){return createImageBitmap(f).then(function(b){var k=Math.min(1,1600/Math.max(b.width,b.height)),c=el('canvas');c.width=Math.max(1,b.width*k);c.height=Math.max(1,b.height*k);var x=c.getContext('2d',{willReadFrequently:true});x.drawImage(b,0,0,c.width,c.height);c.alpha=/png|webp|gif/.test(f.type)&&[[0,0],[c.width-1,0],[0,c.height-1],[c.width-1,c.height-1]].some(function(p){return x.getImageData(p[0],p[1],1,1).data[3]<128});return c})}
function setImg(k,f){return load(f).then(function(c){O.img[k]=c;put(k,{b:f,n:f.name})},function(){note('이 사진은 열 수 없어요. JPG나 PNG로 다시 골라 주세요.')})}
var names={};
/* 칸이 많으면 n개만 보이고 나머지는 접어 둠 */
var open={};
function more(box,all,n,w){if(all.length<=n+1)return;var r=[].slice.call(all,n),d=el('details','more'),h=w==='문구'?el('div','texts'):d;d.append(el('summary','',w+' '+r.length+'개 더 보기'));if(h!==d)d.append(h);r.forEach(function(e){h.append(e)});d.open=!!open[w];d.ontoggle=function(){open[w]=d.open};box.append(d)}
/* 모션마다 있는 설정(시각·속도 등): 시각, 슬라이더+숫자, 고르기 */
function opts(box){function ch(){keep();sync();fit();info();t0=0;later()}
  cur.opts.forEach(function(q){var v=set.opt[q.k];if(v==null||v===''&&q.type!=='seg')v=q.v;var w=el('div','f opt1');w.append(el('span','',q.n));
    if(q.type==='time'){var i=el('input');i.type='time';i.value=v;i.setAttribute('aria-label',q.n);i.onchange=function(){if(i.value){set.opt[q.k]=i.value;ch()}};w.append(i)}
    else if(q.type==='range'){var r=el('input'),n=el('input'),d=el('div','rg'),u=Math.log(q.max/q.min),put=function(x){x=Math.min(q.max,Math.max(q.min,x));set.opt[q.k]=+x.toFixed(2);ch();return set.opt[q.k]};r.type='range';r.min=0;r.max=1000;r.value=Math.log(v/q.min)/u*1000;n.type='number';n.min=q.min;n.max=q.max;n.step=.01;n.value=v;r.setAttribute('aria-label',q.n);n.setAttribute('aria-label',q.n+' ('+q.unit+')');r.oninput=function(){n.value=put(q.min*Math.exp(u*r.value/1000))};n.onchange=function(){if(+n.value>0){n.value=put(+n.value);r.value=Math.log(n.value/q.min)/u*1000}};d.append(r,n,el('b','',q.unit));w.append(d)}
    else{var g=el('div','seg wrap');q.l.forEach(function(p){var b=el('button','',p[1]);b.type='button';b.setAttribute('aria-pressed',p[0]===v);b.onclick=function(e){e.stopPropagation();if(busy)return;set.opt[q.k]=p[0];[].forEach.call(g.children,function(x){x.setAttribute('aria-pressed',x===b)});ch()};g.append(b)});w.append(g)}
    box.append(w)})}
function edit(){var u=K.scan(cur),box=$('edit'),tx=Object.keys(u.t),ps=Object.keys(u.p);box.innerHTML='';
  if(cur.opts)opts(box);
  if(!tx.length&&!ps.length){if(cur.opts)return;box.append(el('p','none','이 모션에는 바꿀 문구나 사진이 없어요.'));return}
  ps.forEach(function(k){var r=el('div','photo'),th=el('canvas'),d=el('div'),l=el('label','ghost',O.img[k]?'변경':'사진 넣기'),f=el('input'),im=O.img[k];th.width=th.height=112;var x=th.getContext('2d');
    if(im){var s=(im.alpha?Math.min:Math.max)(112/im.width,112/im.height);x.drawImage(im,(112-im.width*s)/2,(112-im.height*s)/2,im.width*s,im.height*s)}else{x.strokeStyle='#8b8c95';x.lineWidth=5;x.lineCap=x.lineJoin='round';x.strokeRect(30,34,52,44);x.beginPath();x.moveTo(32,74);x.lineTo(48,54);x.lineTo(58,66);x.lineTo(66,58);x.lineTo(80,74);x.stroke()}
    d.append(el('b','',u.p[k]),el('span','',im?(names[k]||'넣은 사진'):'기본 그림'));f.type='file';f.accept='image/*';f.onchange=function(){if(f.files[0]){names[k]=f.files[0].name;setImg(k,f.files[0]).then(function(){edit();list()})}};l.append(f);r.append(th,d,l);
    if(im){var b=el('button','ghost','삭제');b.type='button';b.onclick=function(){delete O.img[k];put(k);edit();list()};r.append(b)}box.append(r)});
  more(box,box.querySelectorAll('.photo'),4,'사진');
  if(ps.length>1){var m=el('label','ghost wide','사진 여러 장 한꺼번에 넣기'),fi=el('input');fi.type='file';fi.accept='image/*';fi.multiple=true;fi.onchange=function(){var fs=[].slice.call(fi.files,0,ps.length);Promise.all(fs.map(function(f,i){names[ps[i]]=f.name;return setImg(ps[i],f)})).then(function(){edit();list()})};m.append(fi);box.append(m)}
  var g=el('div','texts');tx.forEach(function(k){var i=el('input');i.value=set.edit[k]!=null?set.edit[k]:u.t[k];i.setAttribute('aria-label',u.t[k]+' 문구');i.placeholder='(비움)';i.oninput=function(){if(i.value===u.t[k])delete set.edit[k];else set.edit[k]=i.value;keep();later()};g.append(i)});box.append(g);more(box,g.children,8,'문구');
  if(tx.length){var z=el('button','ghost wide','문구 처음으로 되돌리기');z.type='button';z.onclick=function(){tx.forEach(function(k){delete set.edit[k]});keep();edit();list()};box.append(z)}}
/* ── 설정 ── */
function ui(){sync();[].forEach.call(document.querySelectorAll('.seg[data-k] button'),function(b){b.type='button';b.setAttribute('aria-pressed',String(set[b.parentNode.dataset.k])===b.dataset.v)});fit();info()}
document.addEventListener('click',function(e){var b=e.target.closest('.seg[data-k] button');if(!b||busy)return;set[b.parentNode.dataset.k]=b.dataset.v;keep();ui();edit();list();t0=0});
[['oExit','exit'],['oTouch','touch']].forEach(function(p){$(p[0]).checked=set[p[1]];$(p[0]).onchange=function(){set[p[1]]=this.checked;keep();ui();list();t0=0}});
/* 속도 칸: 저장 단추 바로 아래 */
var sr=el('input'),sn=el('input'),sz=el('button','ghost','1배로');
(function(){var w=el('div','ln spd'),l=el('span','','속도'),SM=.1,SX=5,u=Math.log(SX/SM),put=function(x){x=Math.min(SX,Math.max(SM,x));x=+x.toFixed(2);if(Math.abs(x-1)<.04)x=1;if(x===1)delete set.sp[cur.id];else set.sp[cur.id]=x;keep();info();t0=0;later();return x};
  sr.type='range';sr.min=0;sr.max=1000;sr.setAttribute('aria-label','속도');sn.type='number';sn.min=SM;sn.max=SX;sn.step=.1;sn.setAttribute('aria-label','속도 (배)');sz.type='button';
  sr.oninput=function(){sn.value=put(SM*Math.exp(u*sr.value/1000))};sn.onchange=function(){if(+sn.value>0)put(+sn.value);speed()};sz.onclick=function(){put(1);speed()};
  sr.pos=function(v){return Math.log(v/SM)/u*1000};w.append(l,sr,sn,el('b','','배'),sz);var d=document.querySelector('.ed');document.querySelector('.acts').after(d);d.querySelector('summary').after($('fade'),w)})();
function speed(){var v=spd(cur);sr.value=sr.pos(v);sn.value=v}
$('again').onclick=function(){t0=0};addEventListener('resize',fit);
/* ── 저장 ── */
function note(s){$('note').textContent=s||'';$('note').hidden=!s}
function wait(){return new Promise(function(r){var c=new MessageChannel();c.port1.onmessage=r;c.port2.postMessage(0)})}
/* 그린스크린 색: 기본은 초록. 모션에 초록이 있으면 가장 겹치지 않는 색으로 바꾼다 */
var KEYS=[['초록','#00ff00',120],['분홍','#ff00ff',300],['파랑','#0000ff',240],['하늘','#00ffff',180],['노랑','#ffff00',60],['빨강','#ff0000',0]];
function key(c){var v=el('canvas'),x=v.getContext('2d',{willReadFrequently:true}),h=new Float64Array(360),n=0,i,j,d;v.width=108;v.height=Math.round(108*wh()[1]/wh()[0]);
  for(i=0;i<24;i++){K.render(x,c,K.total(c,set.exit)*(i+.5)/24,{exit:set.exit});d=x.getImageData(0,0,v.width,v.height).data;for(j=0;j<d.length;j+=4){if(d[j+3]<90)continue;n++;var r=d[j],g=d[j+1],b=d[j+2],M=Math.max(r,g,b),q=M-Math.min(r,g,b);if(M<50||q/M<.3)continue;var u=M===r?((g-b)/q+6)%6:M===g?(b-r)/q+2:(r-g)/q+4;h[Math.floor(u*60)%360]+=q/255}}
  var res=KEYS.map(function(k){var s=0;for(var a=0;a<360;a++){var e=Math.abs(a-k[2]);e=Math.min(e,360-e);if(e<48)s+=h[a]*(1-e/60)}return s/Math.max(1,n)});
  if(res[0]<.0008)return KEYS[0];return KEYS[res.indexOf(Math.min.apply(0,res))]}
async function make(c,mov,bg,prog){
  var s=wh(),W=s[0],H=s[1],fps=+set.fps,sp=span(c),v=spd(c),n=Math.max(1,Math.round((sp.b-sp.a)/v*fps)),cv=el('canvas'),o={exit:sp.ex,bg:bg},i;cv.width=W;cv.height=H;
  var x=cv.getContext('2d',{willReadFrequently:mov});
  if(mov){var m=new ProResMov(W,H,fps);for(i=0;i<n;i++){if(stop)throw new Error('stop');K.render(x,c,sp.a+(i+.5)/fps*v,o);m.add(x.getImageData(0,0,W,H).data);if(i%3===0){prog(i/n);await wait()}}return m.finish()}
  if(!window.VideoEncoder)throw new Error('mp4');
  var cfg={codec:'avc1.640033',width:W,height:H,bitrate:24e6,framerate:fps,latencyMode:'quality'};if(!(await VideoEncoder.isConfigSupported(cfg)).supported)throw new Error('mp4');
  var mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:W,height:H,frameRate:fps},fastStart:'in-memory'}),bad,en=new VideoEncoder({output:function(a,b){mux.addVideoChunk(a,b)},error:function(e){bad=e}});en.configure(cfg);
  try{for(i=0;i<n;i++){if(stop)throw new Error('stop');if(bad)throw bad;K.render(x,c,sp.a+(i+.5)/fps*v,o);var f=new VideoFrame(cv,{timestamp:Math.round(i*1e6/fps),duration:Math.round(1e6/fps)});en.encode(f,{keyFrame:i%fps===0});f.close();prog(i/n);do{await wait()}while(en.encodeQueueSize>6&&!bad)}
  await en.flush();if(bad)throw bad}finally{if(en.state!=='closed')en.close()}mux.finalize();return new Blob([mux.target.buffer],{type:'video/mp4'});
}
function down(b,name){var a=el('a');a.href=URL.createObjectURL(b);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},6e4)}
async function run(mov){
  if(busy)return;busy=true;await emj(JSON.stringify(K.scan(cur).t)+JSON.stringify(set.edit)+'😀');stop=false;note('');$('prog').hidden=false;$('mov').disabled=$('mp4').disabled=true;document.body.classList.add('busy');
  try{await fonts;var c=cur,k=mov?null:key(c),b=await make(c,mov,k&&k[1],function(p){$('pb').style.width=p*100+'%';$('pt').textContent='저장 중 '+Math.round(p*100)+'%'});down(b,fname(c)+(mov?'.mov':'.mp4'));
    note((mov?'투명 MOV를 저장했어요.':'MP4를 저장했어요. 배경은 '+k[0]+'색('+k[1].toUpperCase()+')'+(k===KEYS[0]?'이에요.':'이에요. 모션에 초록이 있어서 바꿨어요.'))+' ('+(b.size/1048576).toFixed(1)+'MB)')}
  catch(e){note(e.message==='stop'?'저장을 멈췄어요.':e.message==='mp4'?'이 브라우저는 MP4 저장을 지원하지 않아요. 크롬을 쓰거나 MOV로 저장해 주세요.':'저장하지 못했어요. 다시 눌러 주세요. ('+e.message+')')}
  busy=false;t0=0;$('prog').hidden=true;$('pb').style.width=0;$('mov').disabled=$('mp4').disabled=false;document.body.classList.remove('busy');
}
$('mov').onclick=function(){run(true)};$('mp4').onclick=function(){run(false)};$('stop').onclick=function(){stop=true};
/* Pretendard를 먼저 받아 둔 다음 그린다 */
var fonts=Promise.race([Promise.all([400,500,600,700,800,900].map(function(w){return document.fonts.load(w+' 17px Pretendard','가A').catch(function(){})})),new Promise(function(r){setTimeout(r,8000)})]);
/* 이모지 글꼴은 크기가 있어 뒤에서 받고, 다 받으면 다시 그린다 */
function emj(s){return K.APPLE?Promise.resolve():Promise.race([document.fonts.load('17px Emj',s||'😀').catch(function(){}),new Promise(function(r){setTimeout(r,20000)})])}
if(!K.APPLE){emj();document.fonts.addEventListener('loadingdone',function(){if(!busy)later()})}
/* 전에 넣은 사진 불러오기 */
db.then(function(d){if(!d)return;var q=d.transaction('img').objectStore('img').openCursor(),w=[];q.onsuccess=function(){var c=q.result;if(c){w.push([c.key,c.value]);c.continue()}else if(w.length)Promise.all(w.map(function(p){names[p[0]]=p[1].n;return load(p[1].b).then(function(v){O.img[p[0]]=v},function(){})})).then(function(){edit();list()})}});
ui();speed();edit();list();requestAnimationFrame(loop);fonts.then(function(){list();fit()});
window.EV={key:key};
})();
