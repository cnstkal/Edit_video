/* 수정 탭: 화면을 부분마다 잘라 보여 주고 바로 아래에 그 부분의 글·사진 칸을 둔다. 없는 것(글자·사진·복사한 부분·목록 항목)도 더한다. app.js 가 EDT.init 으로 켠다 */
(function(){
var H,O=K.O,el,seq=0,M=null;/* M: 수정 탭에서 보고 있는 쪽. 't' 텍스트, 'p' 이미지, 비면 둘 다('이어서' 탭) */
function btn(s,f,c){var b=el('button',c||'ghost',s);b.type='button';b.onclick=function(){if(!H.busy())f()};return b}
/* 같은 글자를 쓰는 다른 칸도 같이 바꿈 */
function same(i){var p=i.closest('.sqw,#edit');if(p)[].forEach.call(p.querySelectorAll('input[data-k]'),function(q){if(q!==i&&q.dataset.k===i.dataset.k)q.value=i.value});clearTimeout(same.t);same.t=setTimeout(function(){pics.forEach(function(f){f()})},250)}
var pics=[];
/* 앱의 단추·메뉴·안내 글(각 앱 fixed.js 의 K.fixed)은 칸을 만들지 않음 */
function plain(u){var f=K.fixed;if(!f)return u;var t={};Object.keys(u.t).forEach(function(k){if(u.tk[k]||!f.has(k))t[k]=u.t[k]});return Object.assign({},u,{t:t,raw:u.raw.filter(function(s){return!f.has(s)})})}
/* c.form 이 있는 모션: 쓰는 사람이 바꿀 수 있는 것만 칸으로 만든다. {n 제목, l:[['text',글자,이름,영어]|['pic',열쇠,이름]], more:{k 개수 옵션, n 이름, d 처음 개수, mx 최대, p 열쇠 앞}} */
function cnt(m){return Math.min(m.mx,Math.max(1,+H.set.opt[m.k]||m.d))}
function only(c,u){if(!c.form)return u;var ok={},m=c.form.more,r=Object.assign({},u,{t:{},p:{},raw:[],emo:[]});c.form.l.forEach(function(f){ok[f[1]]=1});if(m)for(var i=0;i<cnt(m);i++)ok[m.p+i]=1;Object.keys(u.t).forEach(function(k){if(ok[k])r.t[k]=u.t[k]});Object.keys(u.p).forEach(function(k){if(ok[k])r.p[k]=u.p[k]});r.F=u.F.map(function(d){return d.filter(function(e){return !e.p||ok[e.p]})});return r}
function form(box,c){var f=c.form,d=H.sec(box,f.n),m=f.more,pic=function(k,n){if(M==='t')return;var p={};p[k]=n;H.photos(d,[k],{p:p,own:1,solo:1})};
  f.l.forEach(function(e){if(e[0]==='pic')return pic(e[1],e[2]);if(M==='p')return;var l=el('label','cmf',e[2]);l.append(H.word(e[1],O.lang==='en'?e[3]:e[1],e[2]));d.append(l)});
  if(m&&M!=='t'){var n=cnt(m),a=el('div','acts'),go=function(v){H.set.opt[m.k]=v;H.keep();H.edit();H.later()},x,y;d.append(el('h4','plh',m.n+' '+n+'개'));for(var i=0;i<n;i++)pic(m.p+i,m.n+' '+(i+1));x=btn('＋ '+m.n+' 추가',function(){go(n+1)},'main');y=btn('마지막 것 빼기',function(){var k=m.p+(n-1);if(O.img[k]){H.drop(k);H.put(k)}go(n-1)});x.disabled=n>=m.mx;y.disabled=n<2;a.append(x,y);d.append(a)}
  if(M!=='p')d.append(btn('문구 처음으로 되돌리기',function(){f.l.forEach(function(e){if(e[0]==='text')delete H.set.edit[e[1]]});K.mark();H.keep();H.edit();H.list()},'ghost wide'))}
/* ── 살핀 결과에서 부분 나누기 ── */
function split(c,u){var q=K.base(48,96,c),w=q.w,h=q.h,V={},ph=w<500;u=only(c,u);u=plain(u);
  Object.keys(u.t).forEach(function(k){V[k]=O.edit[k]!=null?O.edit[k]:u.t[k]});u.raw.concat(u.emo).forEach(function(k){V['~'+k]=k});var ks=Object.keys(V).filter(function(k){return V[k].trim()}),kn=ks.filter(function(k){return !u.tk[k]});
  var fr=u.F.map(function(d){return d.map(function(e){var b=e.b;if(b[2]<4||b[0]>w-4||b[3]<4||b[1]>h-4)return null;if(e.p)return e.p.indexOf('tk_')?{k:['p:'+e.p],b:b}:null;
      if(b[0]<-6||b[2]>w+6)return null;if(e.tk&&e.tk.length)return{k:e.tk,b:b};var s=e.s.trim(),m=kn.filter(function(k){var v=V[k].trim();return v===s});if(!m.length){m=kn.filter(function(k){var v=V[k].trim(),i=s.indexOf(v);return v.length>1&&i>=0&&!(/\d/.test(v[0])&&/[\d,.]/.test(s[i-1]||''))||s.length>1&&v.length>s.length&&v.indexOf(s)>=0});m=m.filter(function(k){return !m.some(function(j){return j!==k&&V[j].length>V[k].length&&V[j].indexOf(V[k].trim())>=0})})}return m.length?{k:m,b:b}:null}).filter(Boolean)});
  /* 장면 고르기: 아직 안 나온 칸이 많이 보이고 멈춰 있는 순간부터 */
  var done={},S=[];for(var z=0;z<7;z++){var best=null,bs=0;fr.forEach(function(d,i){var n={},st=0,o=fr[i+1]||fr[i-1];d.forEach(function(e){e.k.forEach(function(k){if(!done[k])n[k]=1});if(o&&o.some(function(g){return g.k[0]===e.k[0]&&Math.abs(g.b[1]-e.b[1])<1&&Math.abs(g.b[0]-e.b[0])<1}))st++});var v=Object.keys(n).length;if(!v)return;v+=.9*st/Math.max(1,d.length);if(v>bs){bs=v;best=i}});if(best==null)break;
    var G=[];fr[best].forEach(function(e){e={k:e.k,b:e.b.slice()};if(G.some(function(g){return g.e.some(function(r){return r.k[0]===e.k[0]&&Math.abs(r.b[0]-e.b[0])<2&&Math.abs(r.b[1]-e.b[1])<2})}))return;var b=[Math.max(0,e.b[0]),Math.max(0,e.b[1]),Math.min(w,e.b[2]),Math.min(h,e.b[3])],big=e.k[0].slice(0,2)==='p:'&&(b[3]-b[1])>h*.4&&(b[2]-b[0])>w*.5,g={b:b,e:[e],big:big};if(!big)for(var i=G.length-1;i>=0;i--){var o=G[i];if(!o.big&&b[0]<=o.b[2]+(ph?999:34)&&b[2]>=o.b[0]-(ph?999:34)&&b[1]<=o.b[3]+11&&b[3]>=o.b[1]-11){b=g.b=[Math.min(b[0],o.b[0]),Math.min(b[1],o.b[1]),Math.max(b[2],o.b[2]),Math.max(b[3],o.b[3])];g.e=o.e.concat(g.e);G.splice(i,1);i=G.length}}G.push(g)});
    G=G.filter(function(g){return g.e.some(function(e){return e.k.some(function(k){return !done[k]})})}).sort(function(a,b){return a.b[1]-b.b[1]||a.b[0]-b.b[0]});
    G.forEach(function(g){g.e.sort(function(a,b){var y=(a.b[1]+a.b[3]-b.b[1]-b.b[3])/2;return Math.abs(y)<9?a.b[0]-b.b[0]:y});g.e.forEach(function(e){e.k.forEach(function(k){done[k]=1})})});
    S.push({t:c.dur*best/36,g:G,w:w,h:h})}
  S.sort(function(a,b){return a.t-b.t});/* 한 번도 그려지지 않은 글자는 칸을 만들지 않음 */
  var sn=Object.keys(u.r),rest=ks.filter(function(k){var v=V[k].trim();return !done[k]&&sn.some(function(s){return s.indexOf(v)>=0||s.length>2&&v.indexOf(s)>=0})}),rp=Object.keys(u.p).filter(function(k){return k.indexOf('tk_')&&!done['p:'+k]});return{S:S,V:V,rest:rest,rp:rp}}
/* 장면 하나를 그려 둠 */
function shot(c,s,ctx){var W=s.w<500?786:Math.min(1800,s.w*1.6),cv=el('canvas');cv.width=W;cv.height=Math.max(60,Math.round(W*s.h/s.w));ctx(function(){var a=O.add,k=O.bare;O.add={};O.bare=true;try{K.render(cv.getContext('2d'),c,s.t,{exit:false});s.q=K.base(cv.width,cv.height,c)}finally{O.add=a;O.bare=k}});return cv}
function area(s,g){var p=s.w<500,x0=p?0:Math.max(0,g.b[0]-60),x1=p?s.w:Math.min(s.w,g.b[2]+60),v=p?10:20,y0=Math.max(0,g.b[1]-v),y1=Math.min(s.h,g.b[3]+v);return[x0,y0,x1,y1]}
function crop(cv,s,r,to){var q=s.q,k=q.s,w=Math.max(2,(r[2]-r[0])*k),h=Math.max(2,(r[3]-r[1])*k);to.width=w;to.height=h;to.getContext('2d').drawImage(cv,q.e+r[0]*k,q.f+r[1]*k,w,h,0,0,w,h)}
/* 텍스트·이미지 탭 중 보고 있는 쪽 칸만 남김. 복사할 때 쓰게 원래 칸은 g.all 에 둠 */
function half(P){P.S.forEach(function(s){s.g.forEach(function(g){g.all=[];g.e.forEach(function(e){e.k.forEach(function(k){if(g.all.indexOf(k)<0)g.all.push(k)})});if(M)g.e=g.e.filter(function(e){return(e.k[0].slice(0,2)==='p:')===(M==='p')})});s.g=s.g.filter(function(g){return g.e.length})});P.S=P.S.filter(function(s){return s.g.length});if(M==='t')P.rp=[];if(M==='p')P.rest=[];return P}
/* 부분마다 그림 + 칸. mk(열쇠,기본 글자) 가 글 칸을 만든다 */
function places(box,u,c,mk,ctx,copy){var P=half(ctx(function(){return split(c,u)})),n=0,hid=null,cnt={},one=box.querySelector('.plc');P.S.forEach(function(s){var o={};s.g.forEach(function(g){g.e.forEach(function(e){e.k.forEach(function(k){o[k]=(o[k]||0)+1})})});Object.keys(o).forEach(function(k){cnt[k]=Math.max(cnt[k]||0,o[k])})});
  var get=function(k){return k[0]==='~'?k.slice(1):u.t[k]};if(!one)pics=[];
  P.S.forEach(function(s,si){if(!s.g.length)return;var cv=shot(c,s,ctx),L=[],to=box;pics.push(function(){if(!box.isConnected)return;cv=shot(c,s,ctx);L.forEach(function(f){f(cv)});cv.width=cv.height=1});
    s.g.forEach(function(g,gi){if(n===7){hid=el('details','more');hid.append(el('summary','','다른 부분 더 보기'));box.append(hid)}to=hid||box;n++;if(!gi&&P.S.length>1)to.append(el('h4','plh',si?s.t.toFixed(1)+'초쯤 나오는 화면':'처음 나오는 화면'));
      var d=el('div','plc'),w=el('div','plv'),im=el('canvas'),r=area(s,g),F=el('div','texts'),num={},j=0,I={};w.append(im);crop(cv,s,r,im);L.push(function(v){crop(v,s,r,im)});im.style.maxHeight=(s.w<500&&r[3]-r[1]>320?340:300)+'px';
      var keys=[];g.e.forEach(function(e){e.k.forEach(function(k){if(keys.indexOf(k)<0)keys.push(k)})});
      keys.forEach(function(k){num[k]=++j;var f=el('div','plf');
        if(k.slice(0,2)==='p:'){var pk=k.slice(2);f.classList.add('ph');H.photos(f,[pk],{p:u.p,solo:1});I[k]=f.querySelector('label')}
        else{var i=mk(k,get(k));I[k]=i;f.append(i);if(i.value.length>8)f.classList.add('w');if(cnt[k]>1)f.append(el('small','','여러 곳이 같이 바뀌어요'))}F.append(f)});
      g.e.forEach(function(e){var k=e.k[0],m=el('span','plb'),b=e.b,W=r[2]-r[0],Q=r[3]-r[1],pad=3,x=Math.max(0,(b[0]-pad-r[0])/W),y=Math.max(0,(b[1]-pad-r[1])/Q);m.style.cssText='left:'+x*100+'%;top:'+y*100+'%;width:'+Math.min(1-x,(b[2]-b[0]+2*pad)/W)*100+'%;height:'+Math.min(1-y,(b[3]-b[1]+2*pad)/Q)*100+'%';m.dataset.k=k;m.setAttribute('aria-label',(k.slice(0,2)==='p:'?u.p[k.slice(2)]:P.V[k])+' 자리');if(k.slice(0,2)==='p:')m.classList.add('ph');w.append(m)});
      function lit(k){[].forEach.call(w.querySelectorAll('.plb'),function(m){m.classList.toggle('on',m.dataset.k===k)});[].forEach.call(F.children,function(f,i){f.classList.toggle('on',keys[i]===k)})}
      Object.keys(I).forEach(function(k){I[k].addEventListener('focus',function(){lit(k)});I[k].addEventListener('click',function(){lit(k)})});
      d.append(w,F);if(copy&&r[3]-r[1]<s.h*.7&&r[3]-r[1]>36)d.append(btn('＋ 이 부분 복사해서 추가',function(){copy(s,r,g.all.filter(function(k){return k.slice(0,2)!=='p:'}),g.all.filter(function(k){return k.slice(0,2)==='p:'}).map(function(k){return k.slice(2)}))},'plk'));to.append(d)});cv.width=cv.height=1});
  if(P.rest.length+P.rp.length){var o=el('details','more'),g=el('div','texts');o.append(el('summary','','잠깐 나오거나 가려진 것 '+(P.rest.length+P.rp.length)+'개'));P.rest.forEach(function(k){g.append(mk(k,get(k)))});o.append(g);if(P.rp.length)H.photos(o,P.rp,{p:u.p,solo:1});box.append(o)}
  if(!n&&!P.rest.length&&!P.rp.length)box.append(el('p','none','이 모션에는 바꿀 '+(M==='t'?'글자가':M==='p'?'사진이':'글자나 사진이')+' 없어요.'));return P}
/* ── 없는 것 추가 ── a:{id, k 'text'|'pic'|'copy', x,y 가운데 자리, z 크기, …, f 나올 때, u 사라질 때} */
function adds(){return H.set.add[H.cur().id]||[]}
function put(a){var c=H.cur(),l=H.set.add[c.id]||(H.set.add[c.id]=[]);a.id='add-'+c.id+'-'+Date.now().toString(36)+(seq++);l.push(a);save();H.edit();var e=document.getElementById(a.id);if(e)e.scrollIntoView({behavior:'smooth',block:'center'})}
function save(){H.keep();H.later();grip()}
var CC={};
function size(a){if(a.k==='text'){var z=a.z||24,L=lines(a);return[Math.max.apply(0,L.map(function(s){return K.tw(s,z,a.b?800:500)}))+(a.g?z:0),L.length*z*1.35+(a.g?z*.6:0)]}if(a.k==='pic'){var m=O.img[a.id],w=a.z||140;return[w,a.r?w:w*(m?m.height/m.width:.75)]}var k=(a.z||100)/100;return[(a.b[2]-a.b[0])*k,(a.b[3]-a.b[1])*k]}
function lines(a){return K.wrap(a.s||' ',Math.max(80,K.base(48,96,H.cur()).w-20),a.z||24,a.b?800:500)}
K.extra=function(c,t,w,h){var x=K.c();(O.add[c.id]||[]).forEach(function(a){if(a.f&&t<a.f||a.u&&t>a.u)return;var s=size(a),X=a.x-s[0]/2,Y=a.y-s[1]/2,k=a.f?K.E(t,a.f,.2):1;K.G({a:k,s:.94+.06*k,x:a.x,y:a.y},function(){
  if(a.k==='text'){var z=a.z||24;if(a.g)K.rr(X,Y,s[0],s[1],Math.min(14,z*.5),a.w?'#1c1c1e':'#fff');lines(a).forEach(function(l,i){K.txt(l,a.x,Y+(a.g?z*.3:0)+z*1.35*i+z*1.02,z,a.b?800:500,a.w?'#fff':'#17171a','center')})}
  else if(a.k==='pic'){var m=O.img[a.id];K.clip(X,Y,s[0],s[1],a.r?s[0]/2:a.q?0:10,function(){if(m)K.cover(m,X,Y,s[0],s[1]);else{K.rr(X,Y,s[0],s[1],0,'#e3e3ea');K.ic('photo',a.x,a.y,Math.min(s[0],s[1])*.4,'#9a9aa5')}})}
  else{var m=piece(c,a);if(m)K.c().drawImage(m,X,Y,s[0],s[1])}})})};
/* 복사한 부분: 원래 장면을 그 칸의 글·사진으로 한 번 그려 두고 씀 */
function piece(c,a){var vid=false,ks=Object.keys(a.p).map(function(k){var m=O.img[a.id+'-'+k]||O.img[k];if(m&&m.vid)vid=true;return m?(m.uid=m.uid||++seq):0}),key=JSON.stringify([a.t,a.b,a.e,ks,O.edit,O.opt,O.lst,O.dark,O.lang]),q=CC[a.id];if(q&&q.k===key&&!vid)return q.c;
  if(piece.on)return null;piece.on=1;var x=K.c(),e=O.edit,im=O.img,s={t:a.t,w:a.W,h:a.H},o=el('canvas');try{O.edit=Object.assign({},e,a.e);O.img=Object.assign({},im);Object.keys(a.p).forEach(function(k){var m=im[a.id+'-'+k];if(m)O.img[k]=m});K.mark();var cv;K.on(x,function(){cv=shot(c,s,function(f){return f()})});crop(cv,s,a.b,o)}finally{O.edit=e;O.img=im;K.mark();piece.on=0}CC[a.id]={k:key,c:o};return o}
function range(n,v,a,b,f,un){var w=el('div','ln spd'),r=el('input'),o=el('b','',Math.round(v*10)/10+(un||''));r.type='range';r.min=a;r.max=b;r.step=b-a>20?1:.1;r.value=v;r.setAttribute('aria-label',n);r.oninput=function(){f(+r.value);o.textContent=Math.round(r.value*10)/10+(un||'');H.keep();H.later()};w.append(el('span','',n),r,o);w.r=r;w.o=o;return w}
function chk(n,v,f){var l=el('label','ln',n),i=el('input');i.type='checkbox';i.checked=!!v;i.onchange=function(){f(i.checked);save()};l.append(i);return l}
function addUI(box,u,c){var d=H.sec(box,'없는 것 추가','원래 화면에 없는 '+(M==='p'?'사진을':'글자를')+' 올려요. 미리보기에서 끌어서 옮길 수 있어요.'),b=el('div','acts'),q=K.base(48,96,c),pl=el('label','ghost wide','사진·영상 추가'),fi=el('input');
  if(M!=='p')b.append(btn('글자 추가',function(){put({k:'text',s:'새 글자',x:q.w/2,y:q.h/2,z:Math.min(28,q.h*.3),b:1})}));fi.type='file';fi.accept='image/*,video/*';fi.onchange=function(){var f=fi.files[0];if(!f)return;put({k:'pic',x:q.w/2,y:q.h/2,z:Math.min(180,q.w*.6)});var a=adds().slice(-1)[0];H.names[a.id]=f.name;H.setImg(a.id,f).then(function(){H.edit();H.later()})};pl.style.margin=0;pl.append(fi);if(M!=='t')b.append(pl);d.append(b);
  adds().forEach(function(a,i){if(M&&(M==='p'?a.k==='text'||a.k==='copy'&&!Object.keys(a.p).length:a.k==='pic'||a.k==='copy'&&!Object.keys(a.e).length&&Object.keys(a.p).length))return;var w=el('div','addr'),h=el('div','tkh');w.id=a.id;h.append(el('b','',(i+1)+'. '+{text:'글자',pic:'사진·영상',copy:'복사한 부분'}[a.k]),btn('지우기',function(){H.set.add[c.id].splice(i,1);if(!H.set.add[c.id].length)delete H.set.add[c.id];[a.id].concat(Object.keys(a.p||{}).map(function(k){return a.id+'-'+k})).forEach(function(k){if(O.img[k]){H.drop(k);H.put(k)}});save();H.edit()}));w.append(h);
    if(a.k==='text'){var t=el('textarea');t.rows=2;t.value=a.s;t.setAttribute('aria-label','추가한 글자');t.oninput=function(){a.s=t.value;H.keep();H.later()};w.append(t)}
    else if(a.k==='pic'){var pp={};pp[a.id]='추가한 사진·영상';H.photos(w,[a.id],{p:pp,solo:1})}
    else{var v=el('canvas','cpv'),g=el('div','texts'),dr=function(){var m=piece(c,a);if(m){v.width=m.width;v.height=m.height;v.getContext('2d').drawImage(m,0,0)}};dr();w.append(v);if(M!=='p')Object.keys(a.e).forEach(function(k){var n=el('input');n.value=a.e[k];n.setAttribute('aria-label','복사한 부분 글자');n.placeholder='(비움)';n.oninput=function(){a.e[k]=n.value||' ';H.keep();H.later();clearTimeout(dr.t);dr.t=setTimeout(dr,200)};g.append(n)});w.append(g);var o={},P=Object.keys(a.p).map(function(k){o[a.id+'-'+k]=a.p[k];return a.id+'-'+k});if(P.length&&M!=='t')H.photos(w,P,{p:o,solo:1})}
    var X=range('가로 자리',a.x,0,q.w,function(z){a.x=z}),Y=range('세로 자리',a.y,0,q.h,function(z){a.y=z});a.k==='copy'?w.append(range('크기',a.z||100,30,200,function(z){a.z=z},'%')):w.append(range('크기',a.z,a.k==='text'?8:20,a.k==='text'?120:Math.round(q.w),function(z){a.z=z}));w.append(X,Y);w.mv=function(){X.r.value=a.x;Y.r.value=a.y;X.o.textContent=Math.round(a.x);Y.o.textContent=Math.round(a.y)};
    w.append(range('나올 때',a.f||0,0,c.dur,function(z){a.f=z},'초'),range('사라질 때',a.u||c.dur,.1,c.dur,function(z){a.u=z>=c.dur-.05?0:z},'초'));
    if(a.k==='text')w.append(chk('굵게',a.b,function(z){a.b=z}),chk('흰 글자',a.w,function(z){a.w=z}),chk('뒤에 상자',a.g,function(z){a.g=z}));if(a.k==='pic')w.append(chk('동그랗게',a.r,function(z){a.r=z}));d.append(w)})}
/* 목록 항목 더하고 빼기 */
function lists(box,u){Object.keys(u.l).forEach(function(k){var o=u.l[k].o,l=(H.set.lst[k]||u.l[k].d).slice(),d=H.sec(box,o.n+' 목록','순서를 바꾸거나 새 '+o.n+'을 더하면 화면 목록에 그대로 나와요. 내용은 아래 그림에서 고쳐요.'),go=function(){H.set.lst[k]=l;H.keep();H.edit();H.list()};
  l.forEach(function(i,n){var r=el('div','lsr'),t=o.t(i),up=btn('↑',function(){l.splice(n-1,0,l.splice(n,1)[0]);go()}),x=btn('빼기',function(){l.splice(n,1);go()});up.disabled=!n;x.disabled=l.length<2;up.setAttribute('aria-label',t+' 위로');x.setAttribute('aria-label',t+' 빼기');r.append(el('b','',(n+1)+'. '+t),up,x);d.append(r)});
  var a=el('div','acts');a.append(btn('새 '+o.n+' 추가',function(){var m=(H.set.lsn||0)+1;H.set.lsn=m;l.unshift('n'+m);go()},'main'));if(H.set.lst[k])a.append(btn('처음 목록으로',function(){delete H.set.lst[k];H.keep();H.edit();H.list()}));d.append(a)})}
function edit(box,u,c,m){M=m||null;if(c.form){form(box,c);grip();return}if(M!=='p')lists(box,u);var d=H.sec(box,M==='p'?'이미지':'텍스트','그림은 바뀌는 자리를 보여 줘요. 아래 칸에서 고쳐요.');
  var P=places(d,u,c,function(k,v){return H.word(k,v,'문구')},function(f){return f()},K.noAdd?null:function(s,r,ks,ps){var e={},p={},h=r[3]-r[1];ks.forEach(function(k){e[k]=P.V[k]});ps.forEach(function(k){p[k]=u.p[k]});put({k:'copy',t:s.t,b:r,W:s.w,H:s.h,e:e,p:p,x:(r[0]+r[2])/2,y:Math.min(s.h-h/2,(r[1]+r[3])/2+h),z:100,f:s.t>.4?+Math.max(0,s.t-.2).toFixed(1):0})});
  if(M!=='t')H.many(d,Object.keys(u.p).filter(function(k){return k.indexOf('tk_')}));
  if(M!=='p'&&Object.keys(P.V).length)d.append(btn('문구 처음으로 되돌리기',function(){Object.keys(P.V).forEach(function(k){delete H.set.edit[k]});K.mark();H.keep();H.edit();H.list()},'ghost wide'));
  if(!K.noAdd||adds().length)addUI(box,u,c);grip()}
/* 미리보기에서 끌어 옮기기 */
function grip(){if(!H)return;document.getElementById('cv').style.touchAction=H.tab()==='edit'&&!H.on()&&adds().length?'none':''}
function init(h){H=h;el=h.el;var cv=document.getElementById('cv'),g=null,moved=false;function at(e){var r=cv.getBoundingClientRect(),q=K.base(cv.width,cv.height,H.cur());return[((e.clientX-r.left)/r.width*cv.width-q.e)/q.s,((e.clientY-r.top)/r.height*cv.height-q.f)/q.s]}
  cv.addEventListener('pointerdown',function(e){moved=false;if(H.busy()||H.on()||H.tab()!=='edit')return;var p=at(e),t=H.time(),a=adds().slice().reverse().find(function(a){var s=size(a);return !(a.f&&t<a.f||a.u&&t>a.u)&&Math.abs(p[0]-a.x)<s[0]/2+8&&Math.abs(p[1]-a.y)<s[1]/2+8});if(!a)return;g=[a,p[0]-a.x,p[1]-a.y];moved=true;cv.setPointerCapture(e.pointerId);e.preventDefault()});
  cv.addEventListener('pointermove',function(e){if(!g)return;var p=at(e),q=K.base(48,96,H.cur());g[0].x=Math.round(K.clamp(p[0]-g[1],0,q.w));g[0].y=Math.round(K.clamp(p[1]-g[2],0,q.h));var w=document.getElementById(g[0].id);if(w&&w.mv)w.mv()});
  ['pointerup','pointercancel'].forEach(function(n){cv.addEventListener(n,function(){if(g){g=null;save()}})});cv.addEventListener('click',function(e){if(moved){moved=false;e.stopImmediatePropagation()}},true)}
window.EDT={init:init,edit:edit,places:function(){var m=M;M=null;try{return places.apply(null,arguments)}finally{M=m}},same:same,grip:grip};
})();
