/* iOS 모션 화면: 목록 · 미리보기 · 저장 */
(function(){
var $=function(i){return document.getElementById(i)},O=K.O,KEY='edit-video-ios';
var set={fmt:'mov',size:'1080x1920',fps:'60',dark:'',lang:'ko',tbGray:'',bg:'#00ff00',exit:true,touch:false,me:O.me,you:O.you,f:1,id:K.clips[0].id};
try{Object.assign(set,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
var FN=['','기본 말풍선','탭백','메시지 효과','텍스트 효과','사진·영상','스티커·미모지','오디오·터치','메시지 관리','앱 메뉴','대화방·그룹'];
var cur=K.clips.find(function(c){return c.id===set.id})||K.clips[0],t0=0,busy=false,stop=false,view=$('cv').getContext('2d');
function keep(){try{localStorage.setItem(KEY,JSON.stringify(set))}catch(e){}}
function sync(){O.me=set.me||' ';O.you=set.you||' ';O.lang=set.lang;O.dark=!!set.dark;O.tbGray=!!set.tbGray;O.touch=set.touch}
function wh(){return set.size.split('x').map(Number)}
function opt(){return{exit:set.exit,bg:set.fmt==='mp4'?set.bg:null}}
/* ── 미리보기 ── */
function fit(){var s=wh(),st=$('stage'),mw=st.clientWidth-32,mh=Math.min(innerHeight*(innerWidth<900?.44:.6),620),k=Math.min(mw/s[0],mh/s[1]),d=Math.min(2,devicePixelRatio||1),c=$('cv');
  c.style.width=s[0]*k+'px';c.style.height=s[1]*k+'px';c.width=Math.round(s[0]*k*d);c.height=Math.round(s[1]*k*d);st.classList.toggle('dk',O.dark)}
function loop(n){requestAnimationFrame(loop);if(busy||document.hidden)return;if(!t0)t0=n;var T=K.total(cur,set.exit),t=(n-t0)/1000;if(t>T+.6){t0=n;t=0}K.render(view,cur,Math.min(t,T),opt())}
function pickClip(c){cur=c;set.id=c.id;t0=0;keep();info();[].forEach.call($('list').children,function(b){b.setAttribute('aria-pressed',b.dataset.id===c.id)})}
function ext(){return set.fmt==='mov'?'.mov':'.mp4'}
function info(){$('nm').textContent=cur.name;$('fn').textContent=cur.id+ext();var s=cur.spec,d=[['기능 이름',cur.name+' (기능 '+String(cur.no).padStart(2,'0')+')'],['참고 자료',window.REF||'요청서의 설명을 기준으로 제작 (Apple 자료와 대조 안 됨)'],['포함한 UI 요소',s.el],['모션 순서',s.steps],['등장',s.enter],['유지',s.hold],['퇴장',set.exit||cur.own?s.exit:'없음 (마지막 상태로 끝남)'],['영상 길이',K.total(cur,set.exit).toFixed(1)+'초'],['파일 형식',(set.fmt==='mov'?'MOV · ProRes 4444 · 투명 배경':'MP4 · H.264 · 그린스크린')+' · '+set.size.replace('x','×')+' · '+set.fps+'fps'],['저장 위치','iMessage_Motion/'+K.FOLD[cur.f]+'/'+cur.id+ext()]];
  $('spec').innerHTML='';d.forEach(function(r){var a=document.createElement('dt'),b=document.createElement('dd');a.textContent=r[0];b.textContent=r[1];$('spec').append(a,b)})}
/* ── 목록 ── */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);thumb(e.target)}})},{rootMargin:'200px'});
function thumb(cv){var c=K.clips.find(function(q){return q.id===cv.dataset.id});K.render(cv.getContext('2d'),c,c.dur*(c.f===4&&c.no===13?.45:c.own?.5:.62),{})}
function list(){var l=$('list');io.disconnect();l.innerHTML='';K.clips.filter(function(c){return c.f===set.f}).forEach(function(c){
    var b=document.createElement('button'),cv=document.createElement('canvas'),s=document.createElement('span'),i=document.createElement('small');b.type='button';b.dataset.id=cv.dataset.id=c.id;b.setAttribute('aria-pressed',c===cur);cv.width=220;cv.height=c.full?300:170;s.textContent=c.name;i.textContent=K.total(c,set.exit).toFixed(1)+'초';
    b.append(cv,s,i);b.onclick=function(){if(!busy){pickClip(c);if(innerWidth<900)$('stage').scrollIntoView({behavior:'smooth',block:'nearest'})}};l.append(b);io.observe(cv)});
  [].forEach.call($('chips').children,function(b,i){b.setAttribute('aria-pressed',i+1===set.f)})}
FN.slice(1).forEach(function(n,i){var b=document.createElement('button'),c=K.clips.filter(function(q){return q.f===i+1});b.type='button';b.textContent=n+' '+c.length;b.onclick=function(){if(busy)return;set.f=i+1;pickClip(c[0]);list()};$('chips').append(b)});
/* ── 설정 ── */
function ui(){sync();[].forEach.call(document.querySelectorAll('.seg button'),function(b){b.type='button';b.setAttribute('aria-pressed',String(set[b.parentNode.dataset.k])===b.dataset.v)});$('bgRow').hidden=set.fmt!=='mp4';$('save').textContent=(set.fmt==='mov'?'투명 MOV':'그린스크린 MP4')+' 저장';fit();info()}
document.addEventListener('click',function(e){var b=e.target.closest('.seg button');if(!b||busy)return;set[b.parentNode.dataset.k]=b.dataset.v;keep();ui();list();t0=0});
[['oMe','me'],['oYou','you'],['oBg','bg']].forEach(function(p){$(p[0]).value=set[p[1]];$(p[0]).oninput=function(){set[p[1]]=this.value;keep();ui();clearTimeout(list.t);list.t=setTimeout(list,300)}});
[['oExit','exit'],['oTouch','touch']].forEach(function(p){$(p[0]).checked=set[p[1]];$(p[0]).onchange=function(){set[p[1]]=this.checked;keep();ui();list();t0=0}});
function pth(){var c=$('pTh').getContext('2d'),r=K.render;r(c,{box:[100,100],dur:1,full:true,own:1,draw:function(t,w,h){K.pic(0,0,0,w,h,0)}},0,{})}
$('oPhoto').onchange=function(){var f=this.files[0],me=this;if(!f)return;createImageBitmap(f).then(function(b){var k=Math.min(1,1600/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);O.photo=c;$('pNm').textContent=f.name;$('pDel').hidden=false;pth();list();me.value=''},function(){note('이 사진은 열 수 없어요. JPG나 PNG로 다시 골라 주세요.')})};
$('pDel').onclick=function(){O.photo=null;$('pNm').textContent='기본 그림 사용 중';this.hidden=true;pth();list()};
$('again').onclick=function(){t0=0};addEventListener('resize',fit);
/* ── 저장 ── */
function note(s){$('note').textContent=s||'';$('note').hidden=!s}
function wait(){return new Promise(function(r){var c=new MessageChannel();c.port1.onmessage=r;c.port2.postMessage(0)})}
async function make(c,prog){
  var s=wh(),W=s[0],H=s[1],fps=+set.fps,n=Math.max(1,Math.round(K.total(c,set.exit)*fps)),cv=document.createElement('canvas'),o=opt(),mov=set.fmt==='mov',i;cv.width=W;cv.height=H;
  var x=cv.getContext('2d',{willReadFrequently:mov});
  if(mov){var m=new ProResMov(W,H,fps);for(i=0;i<n;i++){if(stop)throw new Error('stop');K.render(x,c,(i+.5)/fps,o);m.add(x.getImageData(0,0,W,H).data);if(i%3===0){prog(i/n);await wait()}}return m.finish()}
  if(!window.VideoEncoder)throw new Error('mp4');
  var cfg={codec:'avc1.640033',width:W,height:H,bitrate:24e6,framerate:fps,latencyMode:'quality'};if(!(await VideoEncoder.isConfigSupported(cfg)).supported)throw new Error('mp4');
  var mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:W,height:H,frameRate:fps},fastStart:'in-memory'}),bad,en=new VideoEncoder({output:function(a,b){mux.addVideoChunk(a,b)},error:function(e){bad=e}});en.configure(cfg);
  try{for(i=0;i<n;i++){if(stop)throw new Error('stop');if(bad)throw bad;K.render(x,c,(i+.5)/fps,o);var f=new VideoFrame(cv,{timestamp:Math.round(i*1e6/fps),duration:Math.round(1e6/fps)});en.encode(f,{keyFrame:i%fps===0});f.close();prog(i/n);do{await wait()}while(en.encodeQueueSize>6&&!bad)}
  await en.flush();if(bad)throw bad}finally{if(en.state!=='closed')en.close()}mux.finalize();return new Blob([mux.target.buffer],{type:'video/mp4'});
}
function down(b,name){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},6e4)}
var CT=[];for(var q=0;q<256;q++){var v=q;for(var j=0;j<8;j++)v=v&1?0xEDB88320^(v>>>1):v>>>1;CT[q]=v>>>0}
async function crc(b){var c=-1,p=0,S=1<<24;for(;p<b.size;p+=S){var u=new Uint8Array(await b.slice(p,p+S).arrayBuffer());for(var i=0;i<u.length;i++)c=CT[(c^u[i])&255]^(c>>>8)}return(c^-1)>>>0}
async function zip(fs){var P=[],C=[],off=0,cs=0;for(var f of fs){var n=new TextEncoder().encode(f[0]),k=await crc(f[1]),h=function(sig,cd){var d=new DataView(new ArrayBuffer(cd?46:30)),o=cd?2:0;d.setUint32(0,sig,true);if(cd)d.setUint16(4,20,true);d.setUint16(4+o,20,true);d.setUint16(6+o,2048,true);d.setUint16(12+o,0x5C21,true);d.setUint32(14+o,k,true);d.setUint32(18+o,f[1].size,true);d.setUint32(22+o,f[1].size,true);d.setUint16(26+o,n.length,true);if(cd)d.setUint32(42,off,true);return d};
    var l=h(0x04034b50);C.push(h(0x02014b50,1),n);cs+=46+n.length;P.push(l,n,f[1]);off+=30+n.length+f[1].size}
  var e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,fs.length,true);e.setUint16(10,fs.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);return new Blob(P.concat(C,[e]),{type:'application/zip'})}
async function run(cs,all){
  if(busy)return;busy=true;stop=false;note('');$('prog').hidden=false;$('save').disabled=$('zip').disabled=true;$('stop').focus({preventScroll:true});document.body.classList.add('busy');var out=[],size=0;
  try{await fonts;for(var i=0;i<cs.length;i++){var c=cs[i],b=await make(c,function(p){var a=(i+p)/cs.length;$('pb').style.width=a*100+'%';$('pt').textContent=(all?(i+1)+'/'+cs.length+' · ':'')+c.name+' '+Math.round(p*100)+'%'});size+=b.size;if(size>3.9e9)throw new Error('big');out.push(['iMessage_Motion/'+K.FOLD[c.f]+'/'+c.id+ext(),b])}
    if(all){$('pt').textContent='ZIP으로 묶는 중';down(await zip(out),'iMessage_Motion_'+K.FOLD[cs[0].f]+'.zip')}else down(out[0][1],cs[0].id+ext());note((all?cs.length+'개 영상을':'영상을')+' 저장했어요. ('+(size/1048576).toFixed(1)+'MB)')}
  catch(e){note(e.message==='stop'?'저장을 멈췄어요.':e.message==='mp4'?'이 브라우저는 MP4 저장을 지원하지 않아요. 크롬을 쓰거나 투명 MOV로 저장해 주세요.':e.message==='big'?'한 번에 담기엔 용량이 너무 커요. 30fps로 바꾸거나 하나씩 저장해 주세요.':'저장하지 못했어요. 다시 눌러 주세요. ('+e.message+')')}
  busy=false;t0=0;$('prog').hidden=true;$('pb').style.width=0;$('save').disabled=$('zip').disabled=false;document.body.classList.remove('busy');
}
$('save').onclick=function(){run([cur])};$('zip').onclick=function(){run(K.clips.filter(function(c){return c.f===set.f}),true)};$('stop').onclick=function(){stop=true};
/* 애플 기기는 시스템 글꼴을 쓰고, 그 밖에는 Pretendard를 먼저 받아 둔다 */
var fonts=/Mac|iPhone|iPad/.test(navigator.userAgent)?Promise.resolve():Promise.race([Promise.all([400,500,600,700,800,900].map(function(w){return document.fonts.load(w+' 17px Pretendard','가A').catch(function(){})})),new Promise(function(r){setTimeout(r,8000)})]);
set.f=cur.f;ui();list();pth();requestAnimationFrame(loop);fonts.then(function(){list();fit()});
})();
