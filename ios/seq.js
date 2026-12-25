/* 이어 붙이기의 셈과 그리기. 화면(이어서 탭)은 seq-ui.js.
   set.join 켜짐, set.seq=[{id, o:{고르기 값}, e:{이 칸만의 문구}, d:재생 시간(초), k:넘어가는 방법, f:넘어가는 시간, p:[누르는 자리]}], set.trim false 면 멈춘 시간을 그대로 둠, set.fing false 면 손가락 숨김
   넘어가는 방법 k: ''자동 same그대로 push옆으로 pop뒤로 up위로 down아래로 scroll스크롤 page위로 넘기기 sheet아래 판 zoom누른 곳에서 tab탭 바꾸기 soft겹치기 cut바로 */
(function(){
var O=K.O,H,S,P=null,cache={},mem={},el=function(t,c,s){var e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e},c01=function(v){return Math.max(0,Math.min(1,v))},lerp=K.lerp,sm=function(u){u=c01(u);return u*u*(3-2*u)};
function clip(id){return K.clips.find(function(c){return c.id===id})}
function on(){return !!(H&&S.join&&S.seq.length)}
/* 그 칸의 값(고르기·문구·길이)으로 바꿔 놓고 f 를 부름 */
function as(it,f){var o=O.opt,e=O.edit,c=clip(it.id),tc=O.touch,ln=S.len[c.id],own=it.e&&Object.keys(it.e).length,n=Object.assign({},S.opt);(c.opts||[]).forEach(function(q){if(it.o[q.k]==null)delete n[q.k];else n[q.k]=it.o[q.k]});O.opt=n;if(S.fing!==false)O.touch=true;if(it.d)delete S.len[c.id];if(own){O.edit=Object.assign({},S.edit,it.e);K.mark()}
  try{return f(c)}finally{O.opt=o;O.touch=tc;if(ln!=null)S.len[c.id]=ln;if(own){O.edit=e;K.mark()}}}
/* 화면이 놓인 자리: 폰 화면, PC 창, 없으면 부품 */
function rect(c){var b=c.box;if(c.full)return null;if(b[0]===393&&b[1]===852)return[0,0,393,852,55];var w=K.WIN;return w&&b[0]===w[2]+40?w:null}
/* 두 모션이 같은 자리에 같은 크기로 놓이는지 */
function alike(a,b){var p=rect(a),q=rect(b);return p||q?!!p&&!!q&&p[2]===q[2]:!a.full===!b.full&&a.box[0]===b.box[0]&&a.box[1]===b.box[1]}
function isPhone(c){var r=rect(c);return !!r&&r[2]===393}
/* 장면을 작게 찍어 둠: 밝기와 채워진 정도 */
function shrink(d,w,h){var n=(w>>1)*(h>>1),a=new Uint8Array(n*2),j=0;for(var y=0;y<h;y+=2)for(var x=0;x<w;x+=2){var i=(y*w+x)*4;a[j++]=(d[i]*3+d[i+1]*6+d[i+2])/10;a[j++]=d[i+3]}return a}
function dif(p,q){var n=0,m=0;for(var j=0;j<p.length;j+=2){if(p[j+1]<40&&q[j+1]<40)continue;m++;if(Math.abs(p[j]-q[j])>16||Math.abs(p[j+1]-q[j+1])>60)n++}return m?n/m:0}
function cov(p){var n=0;for(var j=1;j<p.length;j+=2)if(p[j]>200)n++;return n}
/* 바탕이 아닌 것이 얼마나 있는지 */
function full(p){var h={},n=0,m=0,b=0,j;for(j=0;j<p.length;j+=2)if(p[j+1]>200){var v=p[j]>>3;m++;h[v]=(h[v]||0)+1;if(h[v]>n){n=h[v];b=v}}return m?1-n/m:0}
function luma(p){var s=0,n=0;for(var j=0;j<p.length;j+=2)if(p[j+1]>200){s+=p[j];n++}return n?s/n:128}
/* 처음과 끝에 멈춰 있는 시간을 찾고, 장면마다 작은 사진을 남김 */
function look(it,fresh){var c=clip(it.id),k=it.id+JSON.stringify([it.o,it.e||0]),g=JSON.stringify([S.edit,S.lang,it.d?0:S.len[it.id],O.still,O.dark,O.nobar,O.bare,O.fit]),r=cache[k];if(r&&(r.g===g||!fresh)){if(r.g!==g){clearTimeout(look.w);look.w=setTimeout(function(){if(on()&&!H.busy()){P=null;plan(1);window.SEQ.changed()}},900)}return r}
  return cache[k]=as(it,function(){var pc=!isPhone(c)&&!!rect(c),W=pc?192:108,Q=pc?120:192,v=el('canvas'),x=v.getContext('2d',{willReadFrequently:true}),x0=H.xt(c),T=c.dur+x0,n=Math.min(60,Math.max(24,Math.ceil(T*9))),F=[],Z=[],i,a=0,b=n,p0=null,p1=null;v.width=W;v.height=Q;K.mq=function(X,Y){var q=[X,Y];if(!i)p0=q;p1=q;return true};
    try{for(i=0;i<=n;i++){K.render(x,c,T*i/n,{exit:false,x:x0});var d=x.getImageData(0,0,W,Q).data;F.push(d);Z.push(shrink(d,W,Q))}}finally{K.mq=null}
    var same=function(p,q){for(var j=0;j<p.length;j++)if(Math.abs(p[j]-q[j])>10)return false;return true};while(a<n&&same(F[a],F[0]))a++;while(b>0&&same(F[b],F[n]))b--;
    return{g:g,T:T,n:n,Z:Z,W:W,Q:Q,p0:p0,p1:p1,a:a>=n?0:Math.max(0,T*(a-1)/n-.12),b:a>=n?T:Math.min(T,T*(b+1)/n+.5)}})}
/* 그 순간 화면에 있는 글자와 자리(모션 좌표) */
function words(g,t){return as(g.it,function(c){var v=el('canvas'),m;v.width=540;v.height=960;m=K.base(540,960,c);return K.hits(c,v.getContext('2d',{willReadFrequently:true}),t,{exit:false,x:g.x}).map(function(h){return{s:h[0].trim(),x:((h[1]+h[3])/2-m.e)/m.s,y:((h[2]+h[4])/2-m.f)/m.s,w:(h[3]-h[1])/m.s}})})}
/* 누르는 자리: 뒤 화면 제목과 같은 글자가 앞 화면에 있으면 거기, 없으면 가운데에서 가장 가까운 글자 */
function spot(p,g){var r=rect(p.c),A=words(p,p.b).filter(function(w){return w.x>r[0]+8&&w.x<r[0]+r[2]-8&&w.y>r[1]+r[3]*.07&&w.y<r[1]+r[3]*.95&&w.s.length>1}),B=words(g,g.a).filter(function(w){return w.y<r[1]+r[3]*.2&&w.s.length>1&&!/^[\d:.,\s]+$/.test(w.s)}),best=null,s=0;
  A.forEach(function(w){B.forEach(function(q){if((w.s===q.s||q.s.length>2&&w.s.indexOf(q.s)>=0)&&w.y>r[1]+r[3]*.14&&q.s.length>s){s=q.s.length;best=w}})});
  if(!best){var d=1e9;A.forEach(function(w){var k=Math.hypot(w.x-r[0]-r[2]*.5,(w.y-r[1]-r[3]*.52)*.8);if(k<d&&w.y>r[1]+r[3]*.18&&w.y<r[1]+r[3]*.88){d=k;best=w}})}
  return best?[Math.max(r[0]+30,Math.min(r[0]+r[2]-30,best.x)),best.y]:[r[0]+r[2]/2,r[1]+r[3]*.5]}
/* 아래 탭 줄: 아이콘 자리가 같으면 어느 탭이 새로 켜졌는지 돌려줌 */
function icons(f){var B={},x,y,v,C=[],o=null,gap=9,z=0;for(y=768;y<822;y+=3){var h={},n=0;for(x=40;x<354;x+=3){v=f(x,y)>>3;h[v]=(h[v]||0)+1;if(h[v]>n){n=h[v];B[y]=v*8+4}}}
  for(x=16;x<378;x+=3){var k=0,m=0;for(y=768;y<822;y+=3){v=Math.abs(f(x,y)-B[y]);if(v>45)k++;m+=v}if(k){if(!o||gap>4){o={a:x,m:0,n:0};C.push(o)}o.b=x;o.m+=m;o.n+=k;gap=0}else gap++;z++}return C.filter(function(q){return q.n>6&&q.b-q.a<70}).map(function(q){q.c=(q.a+q.b)/2;return q})}
function tabs(a,b){var A=icons(a),B=icons(b),hit=0,best=.12,at=-1;if(A.length<4||B.length<4||A.length>6||B.length>6)return null;var sa=0,sb=0;B.forEach(function(q){var p=A.find(function(e){return Math.abs(e.c-q.c)<15});if(p){q.p=p;hit++;sa+=p.m;sb+=q.m}});if(hit<4||hit<Math.max(A.length,B.length)*.75)return null;B.forEach(function(q){if(!q.p)return;var d=q.m/sb-q.p.m/sa;d=d/(q.p.m/sa);if(d>best){best=d;at=q.c}});return{at:at}}
/* 두 칸 사이를 어떻게 이을지 */
function joint(p,g){var A=p.r,B=g.r,ri=rect(p.c),rj=rect(g.c),key=[p.it.id,JSON.stringify([p.it.o,p.it.e,p.it.d]),A.g,g.it.id,JSON.stringify([g.it.o,g.it.e,g.it.d]),B.g].join('|');if(mem[key])return mem[key];var z={k:'soft'};
  if(!alike(p.c,g.c)||A.W!==B.W)return mem[key]=z;
  var ai=function(t){return Math.round(c01(t/A.T)*A.n)},bi=function(t){return Math.round(c01(t/B.T)*B.n)},e=p.it.d?A.n:ai(p.b),s=bi(g.a),ma=Math.max.apply(0,A.Z.map(cov)),mb=Math.max.apply(0,B.Z.map(cov));
  if(ri&&!p.it.d)while(e>A.n*.5&&cov(A.Z[e])<ma*.93)e--;if(ri&&!g.it.d)while(s<B.n*.45&&cov(B.Z[s])<mb*.93)s++;
  if(e!==ai(p.b)&&!p.it.d)z.b=A.T*e/A.n;if(s!==bi(g.a))z.a=B.T*s/B.n;
  if(dif(A.Z[e],B.Z[s])<.05){z.k='same';return mem[key]=z}
  /* 앞 모션의 뒤쪽·뒤 모션의 앞쪽에서 서로 같은 순간을 찾음 */
  if(!p.it.d&&!g.it.d){var best=1,I=-1,J=-1,i,j;for(i=e;i>=Math.max(A.n*.45,e-A.n*.42);i--)for(j=s;j<=s+B.n*.25;j+=1){var d=dif(A.Z[i],B.Z[j]);if(d<.035){d+=(e-i)/A.n*.2+(j-s)/B.n*.3;if(d<best){best=d;I=i;J=j}}}if(I>=0){z.k='same';z.b=Math.min(A.T,A.T*I/A.n+.05);z.a=B.T*J/B.n;return mem[key]=z}}
  if(!ri||ri[2]!==393)return mem[key]=z;
  var la=luma(A.Z[e]),lb=luma(B.Z[s]),ga=big(p,z.b!=null?z.b:p.b),gb=big(g,z.a!=null?z.a:g.a),pa=panel(ga),pb=panel(gb),top=function(f){return[f(14,75),f(379,75),f(100,70),f(300,70)]},cap=function(f){return[f(60,9),f(330,9)]},gl=big(g,Math.min(g.b,(z.a!=null?z.a:g.a)+.9)),ca=cap(ga),cb=cap(gl),b=tabs(ga,gb)||tabs(ga,gl),ni=function(f){var n=icons(f).length;return n>3&&n<7},ta=top(ga),tb=top(gb),all=function(q,f){return q.every(f)},sh;
  if(!!pa!==!!pb){z.k='sheet';z.sh=[pa||pb,!!pa]}else if(pa&&pb)z.k='soft';
  else if(!b&&ni(gl)&&!ni(ga)&&!all(ca,function(v){return v<70}))z.k='pop';
  else if(sh=shift(ga,gb)){z.k='scroll';z.sy=sh}
  else if(b&&b.at<0){z.k=[ta,tb].every(function(q){return all(q,function(v){return v>12&&v<244})})?'page':'soft'}
  else if(!b&&all(ca,function(v){return v<70})&&all(cb,function(v){return v>200}))z.k='down';else if(!b&&all(ca,function(v){return v>200})&&all(cb,function(v){return v<70}))z.k='zoom';
  else if(b){z.k='tab';z.p=[b.at,796]}
  else if(full(A.Z[0])>.12&&dif(B.Z[s],A.Z[0])<.06)z.k='pop';else if(la-lb>75)z.k='zoom';else if(lb-la>75)z.k='down';else z.k='push';return mem[key]=z}
/* 두 화면을 자세히 견줌: 밝기만, 모션 좌표로 읽음 */
function big(g,t){return as(g.it,function(c){var v=el('canvas'),x=v.getContext('2d',{willReadFrequently:true}),m,d,a,i;v.width=540;v.height=960;m=K.base(540,960,c);K.render(x,c,t,{exit:false,x:g.x});d=x.getImageData(0,0,540,960).data;a=new Uint8Array(540*960);for(i=0;i<a.length;i++)a[i]=(d[i*4]*3+d[i*4+1]*6+d[i*4+2])/10;return function(X,Y){return a[Math.round(m.f+Y*m.s)*540+Math.round(m.e+X*m.s)]}})}
/* 같은 화면을 얼마나 스크롤했는지. 바탕이 아닌 곳만 셈 */
function shift(a,b){var h={},bg=255,n=0,x,y,v;for(y=120;y<750;y+=14)for(x=14;x<380;x+=14){v=a(x,y);h[v]=(h[v]||0)+1;if(h[v]>n){n=h[v];bg=v}}
  var sc=function(q,st){var m=0,k=0,u,w;for(var y=Math.max(120,120+q);y<Math.min(740,740+q);y+=st)for(var x=14;x<380;x+=6){u=a(x,y);w=b(x,y-q);if(Math.abs(u-bg)<12&&Math.abs(w-bg)<12)continue;m++;if(Math.abs(u-w)<14)k++}return m>300/st*6?k/m:0},z=sc(0,9),best=0,at=0,q;for(q=-440;q<=440;q+=3){var c=sc(q,9);if(c>best){best=c;at=q}}for(var o=at,i=-3;i<4;i++){var e=sc(o+i,4);if(!i)best=Math.max(best,e);if(e>best){best=e;at=o+i}}return best>.8&&best>z+.12&&Math.abs(at)>10?at:0}
/* 뒤가 어두워지고 아래 판이 올라와 있으면 판 윗자리 */
function panel(a){var t=a(14,75),u=a(379,75);if(t<85||t>195||Math.abs(t-u)>14&&a(196,62)>200)return 0;for(var y=70;y<700;y+=2)if([50,150,196,250,340].every(function(x){return a(x,y)>236&&a(x,y+6)>236})&&a(196,y-8)<215)return y;return 0}
var FT={scroll:.6,page:.5,sheet:.5,same:.18,push:.55,pop:.6,up:.6,down:.55,zoom:.6,tab:.22,soft:.3,cut:0};
/* 순서표: 칸마다 시작 시각 at, 모션 안의 구간 a~b, 속도 v, 길이 T, 앞에서 넘어오는 시간 f, 그동안 멈춰 있는 시간 lag */
function plan(fresh){if(P&&!fresh)return P;var t=0,N=S.seq.length,L=S.seq.map(function(it,i){return as(it,function(c){if(it.d&&c.hold===undefined||S.len[c.id]&&c.hold===undefined)K.scan(c);var r=look(it,fresh),x=H.xt(c),z=i===N-1,ex=z&&!!S.exit&&!c.own;return{it:it,c:c,r:r,x:x,ex:ex,v:H.spd(c),a:S.trim===false||S.len[c.id]?0:r.a,b:ex?K.total(c,true,x):S.trim===false||S.len[c.id]?c.dur+x:z?Math.min(r.T,r.b+.5):r.b}})});
  L.forEach(function(g,i){if(!i)return;var p=L[i-1],z=joint(p,g);g.k=g.it.k||(S.cut==='c'?'cut':z.k);g.auto=z.k;g.sh=z.sh;g.sy=z.sy;if(g.k==='scroll'&&!z.sy||g.k==='sheet'&&!z.sh)g.k=z.k;if(z.b!=null&&!p.it.d&&z.b>p.a+.4)p.b=z.b;if(z.a!=null&&z.a<g.b-.4)g.a=z.a;g.tp=null;
    if(g.k==='push'||g.k==='zoom'||g.k==='up'||g.k==='tab'||g.k==='soft'&&K.WIN&&rect(p.c)&&rect(g.c))g.tp=g.it.p||(g.k==='tab'&&z.p!=null?z.p||null:rect(p.c)?z.q||(z.q=spot(p,g)):null)});
  L.forEach(function(g){if(g.b-g.a<.5){g.a=0;g.b=g.c.dur+g.x}var n=(g.b-g.a)/g.v;g.nat=n;if(g.it.d){if(g.it.d>n||g.c.free){var q=Math.max(-g.c.dur*.6,(g.it.d-n)*g.v);g.x+=q;g.b+=q}else g.v*=n/g.it.d}g.T=(g.b-g.a)/g.v});
  /* 이어지는 동안 화면 자리가 튀지 않게 모두 같은 자리로 */
  var hi=0;if(O.bare)L.forEach(function(g){H.aim(g.c);hi+=g.c.vp?1:-1});L.forEach(function(g){g.vp=O.fit?null:hi>0?1:0});
  L.forEach(function(g,i){g.f=i?Math.min(g.it.f!=null&&g.k!=='cut'&&g.k!=='same'?g.it.f:g.k==='soft'&&K.WIN&&rect(g.c)?.2:FT[g.k],1.5):0;g.lag=g.k&&!/^(same|cut|soft)$/.test(g.k)?g.f*.65:0;g.at=i?t:0;g.T+=g.lag;t=g.at+g.T;g.end=t+(L[i+1]?0:0)});
  /* 마우스 자리: 없는 모션은 앞의 자리를 그대로 */
  if(K.WIN){var c=null;L.forEach(function(g){g.c0=g.r.p0||c;g.c1=g.r.p1||g.c0;c=g.c1});c=null;for(var i=N-1;i>=0;i--){if(!L[i].c0)L[i].c0=c;if(!L[i].c1)L[i].c1=c;c=L[i].c0}}
  return P={L:L,T:t}}
function idx(t){var L=plan().L,i=L.length-1;while(i>0&&t<L[i].at)i--;return i}
var A1,B1,rec=null;
function one(x,g,t,bg,key){as(g.it,function(c){rec=null;if(K.WIN&&rect(c))K.mq=function(X,Y,k){rec=[X,Y,k];return true};try{K.render(x,c,g.a+Math.max(0,Math.min(g.T-g.lag,t-g.at-g.lag))*g.v,{exit:g.ex,x:g.x,bg:bg,key:key,vp:g.vp})}finally{K.mq=null}g.now=rec;g.hide=O.opt.mc==='n'})}
/* 다 그린 위에 마우스 하나만 이어서 */
function pointer(x,i,t){if(!K.ptr||!K.WIN)return;var L=plan().L,g=L[i],n=L[i+1],r=rect(g.c);if(!r||g.hide||!(g.now||g.c1))return;var pos=g.now||(t<g.at+.1?g.c0:g.c1).concat(0),k=pos[2]||0,p=L[i-1],mix=function(a,b,u){u=sm(u);return[lerp(a[0],b[0],u),lerp(a[1],b[1],u)]},off=function(q){return q&&[q[0]-r[0],q[1]-r[1]]};
  if(i&&p.c1&&rect(p.c)&&g.k!=='cut'){var s=off(g.tp)||mix(p.c1,g.c0||p.c1,.4),d=g.tp?.5:.35;if(t<g.at+d)pos=mix(s,pos,(t-g.at)/d);k=Math.max(k,g.tp?c01(1-(t-g.at)/.14):0)}
  if(n&&n.c0&&rect(n.c)&&n.k!=='cut'){var e=off(n.tp)||mix(g.c1||pos,n.c0,.4),w=n.tp?.5:.25;if(t>n.at-w){pos=mix(pos,e,(t-n.at+w)/w);if(n.tp)k=Math.max(k,c01(1-(n.at-t)/.1))}}
  var m=K.base(x.canvas.width,x.canvas.height,g.c,g.vp);K.on(x,function(){x.save();x.setTransform(m.s,0,0,m.s,m.e+r[0]*m.s,m.f+r[1]*m.s);K.ptr(pos[0],pos[1],k);x.restore()})}
/* 손가락: 누르기 전부터 뗀 뒤까지. 뒤로 가기는 화면과 같이 움직임 */
function finger(x,i,t){if(S.fing===false)return;var L=plan().L;[L[i],L[i+1]].forEach(function(g,j){if(!g||!g.f)return;var c=L[i+j-1]&&L[i+j-1].c;if(!c||!isPhone(c)||!isPhone(g.c))return;var u=t-g.at,X,Y,a=0,s=1,f=g.f;
    if(g.k==='pop'){if(u<-.25||u>f*.8)return;X=10+300*nav('pop',c01(u/f));Y=470-18*c01(u/f);a=c01((u+.25)/.15)*c01((f*.8-u)/.12)}
    else if(g.k==='down'){if(u<-.25||u>f*.7)return;X=200;Y=300+420*nav('down',c01(u/f));a=c01((u+.25)/.15)*c01((f*.7-u)/.12)}
    else if(g.k==='scroll'||g.k==='page'||g.k==='sheet'){if(g.k==='sheet'&&!g.sh[1]||u<-.25||u>f*.62)return;var q=g.k==='scroll'?-g.sy:g.k==='page'?-460:430,y0=g.k==='scroll'?(q<0?640:300):g.k==='page'?660:g.sh[0]+22,v=c01(u/f/.62);X=205+6*v;Y=Math.max(110,Math.min(790,y0+q*(.35*v+.65*nav(g.k,v))));a=c01((u+.25)/.15)*c01((f*.62-u)/.12)}
    else{if(!g.tp||u<-.38||u>.16)return;X=g.tp[0];Y=g.tp[1];a=c01((u+.38)/.16)*c01((.16-u)/.14);s=u<-.1?1.18:1.18-.26*c01((u+.1)/.08)+.2*c01(u/.16)}
    var m=K.base(x.canvas.width,x.canvas.height,g.c,g.vp);x.save();x.setTransform(m.s,0,0,m.s,m.e,m.f);x.globalAlpha=a*.62;x.beginPath();x.arc(X,Y,21*s,0,7);x.fillStyle='rgba(130,132,142,.8)';x.fill();x.lineWidth=2;x.strokeStyle='rgba(255,255,255,.95)';x.stroke();x.restore()})}
/* 넘어가는 빠르기: 아이폰처럼 빠르게 출발해 부드럽게 멈춤. 손가락을 따라가는 것은 천천히 출발 */
function nav(k,u){if(k==='scroll'||k==='page'||k==='sheet'){var j=Math.min(1,u*1.05);return j<.3?j*j*1.9:nav('push',(j-.3)/.7)*.829+.171}if(k==='pop'||k==='down')return u*u*u*(u*(u*6-15)+10);var w=8.5,f=function(v){return 1-(1+w*v)*Math.exp(-w*v)};return f(u)/f(1)}
function buf(q,w,h){if(q.canvas.width!==w||q.canvas.height!==h){q.canvas.width=w;q.canvas.height=h}return q}
function path(x,X,Y,w,h,r){x.beginPath();x.roundRect(X,Y,w,h,Math.max(0,r))}
/* t초 장면 */
function draw(x,t,bg){var L=plan().L,i=idx(t),g=L[i];scene(x,t,bg,L,i,g);pointer(x,i,t);finger(x,i,t)}
function scene(x,t,bg,L,i,g){var u=g.f?(t-g.at)/g.f:1;if(u>=1)return one(x,g,t,bg);var p=L[i-1],w=x.canvas.width,h=x.canvas.height,R=rect(g.c),Rp=rect(p.c),ok=alike(g.c,p.c),k=ok&&!R&&!/^(same|soft)$/.test(g.k)?'soft':g.k;A1=buf(A1||el('canvas').getContext('2d'),w,h);B1=buf(B1||el('canvas').getContext('2d'),w,h);
  var m=K.base(w,h,g.c,g.vp),ba=null,bb=null,sb=R&&ok&&isPhone(g.c)&&!/^(same|soft|sheet)$/.test(k),hook=function(f){return function(c){var q=K.c(),z=q.getTransform();if(q.globalAlpha<.99||Math.abs(z.a-m.s)>m.s*.004||Math.abs(z.e-m.e)>m.s*2||Math.abs(z.f-m.f)>m.s*2)return false;f(c);return true}};
  try{if(sb)K.bq=hook(function(c){ba=[c]});one(A1,p,t,null,!!bg);if(sb)K.bq=hook(function(c){bb=[c]});one(B1,g,t,null,!!bg)}finally{K.bq=null}
  var a=A1.canvas,b=B1.canvas;x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.clearRect(0,0,w,h);
  if(!ok&&k!=='same'){/* 부품: 앞은 줄어들며 사라지고 뒤는 커지며 나타남 */var o=sm(u/.55),n=nav('push',c01((u-.3)/.7)),put=function(v,al,s){x.globalAlpha=al;x.drawImage(v,w/2*(1-s),h/2*(1-s),w*s,h*s)};put(a,1-o,1-.05*o);put(b,c01(n*1.4),.93+.07*n)}
  else if(k==='same'||k==='soft'||k==='tab'){var q=sm(u);x.globalAlpha=1-q;x.drawImage(a,0,0);x.globalAlpha=q;x.globalCompositeOperation='lighter';x.drawImage(b,0,0)}
  else{var X=m.e+R[0]*m.s,Y=m.f+R[1]*m.s,W=R[2]*m.s,Q=R[3]*m.s,rad=O.bare&&isPhone(g.c)?0:R[4]*m.s,v=nav(k,u),dimm=function(al){x.fillStyle='rgba(0,0,0,'+al.toFixed(3)+')';x.fillRect(X,Y,W,Q)},lay=function(c,dx,dy){x.drawImage(c,dx,dy)},edge=function(f){x.save();x.shadowColor='rgba(0,0,0,.28)';x.shadowBlur=26*m.s;f();x.restore()};
    x.save();path(x,X,Y,W,Q,rad);x.clip();
    if(k==='push'){lay(a,-W*.3*v,0);dimm(.12*v);edge(function(){lay(b,W*(1-v),0)})}
    else if(k==='pop'){lay(b,-W*.3*(1-v),0);dimm(.12*(1-v));edge(function(){lay(a,W*v,0)})}
    else if(k==='up'){lay(a,0,0);dimm(.3*v);edge(function(){lay(b,0,Q*(1-v))})}
    else if(k==='scroll'||k==='page'){/* 내용은 한 장처럼 같이 움직이고, 위아래 막대는 제자리에서 바뀜 */var d=k==='page'?Q:g.sy*m.s,q=sm(u),bh=k==='page'?84*m.s:92*m.s,th=k==='page'?0:112*m.s,strip=function(y,h){if(!h)return;x.save();path(x,X,y,W,h,0);x.clip();x.clearRect(X,y,W,h);x.globalAlpha=1-q;x.drawImage(a,0,0);x.globalAlpha=q;x.globalCompositeOperation='lighter';x.drawImage(b,0,0);x.restore()};x.fillStyle=k==='page'?'#000':'rgba(0,0,0,0)';if(k==='page')x.fillRect(X,Y,W,Q);
      if(k==='scroll'){lay(b,0,d*(1-v));x.save();path(x,X,d>0?Y-d*v:Y-d*v,W,Q,0);x.clip();x.globalAlpha=1-c01((u-.35)/.5);lay(a,0,-d*v);x.restore();x.save();x.globalCompositeOperation='destination-over';lay(b,0,0);x.restore();strip(Y,th)}else{lay(a,0,-d*v);lay(b,0,d*(1-v))}strip(Y+Q-bh,bh)}
    else if(k==='sheet'){var o=g.sh[1],w1=o?1-v:v,sy=Y+g.sh[0]*m.s,F=o?a:b,bk=o?b:a;lay(bk,0,0);x.save();x.globalAlpha=w1;path(x,X,Y,W,sy-Y+30*m.s,0);x.clip();lay(F,0,0);x.restore();dimm(.4*w1*(1-w1));var hh=Y+Q-sy,dy=hh*(1-w1);x.save();x.shadowColor='rgba(0,0,0,.18)';x.shadowBlur=20*m.s;path(x,X,sy+dy,W,hh+60*m.s,36*m.s);x.fillStyle='#fff';x.fill();x.restore();x.save();path(x,X,sy+dy,W,hh+60*m.s,36*m.s);x.clip();lay(F,0,dy);x.restore()}
    else if(k==='down'){lay(b,0,0);dimm(.3*(1-v));edge(function(){lay(a,0,Q*v)})}
    else{var tp=g.tp||[R[0]+R[2]/2,R[1]+R[3]/2],w0=W*.5,h0=Q*.16,cx=m.e+tp[0]*m.s,cy=m.f+tp[1]*m.s,x1=lerp(Math.max(X+8*m.s,Math.min(X+W-w0-8*m.s,cx-w0/2)),X,v),y1=lerp(cy-h0/2,Y,v),w1=lerp(w0,W,v),h1=lerp(h0,Q,v),s=w1/W;dimm(0);lay(a,0,0);dimm(.35*v);x.save();x.globalAlpha=c01(u*6);path(x,x1,y1,w1,h1,lerp(22*m.s,rad,v));x.save();x.shadowColor='rgba(0,0,0,.3)';x.shadowBlur=30*m.s*(1-v*.8);x.fillStyle='#888';x.fill();x.restore();x.clip();x.drawImage(b,X,Y,W,Q,x1,y1,w1,Q*s);x.restore()}
    x.restore()}
  x.globalAlpha=1;x.globalCompositeOperation='source-over';
  /* 시간·아일랜드·신호는 화면이 넘어가도 제자리 */
  if((ba||bb)&&window.PH){var c=u>.45?bb||ba:ba||bb,al=ba&&bb?1:bb?sm(u):1-sm(u);as((c===bb?g:p).it,function(){K.on(x,function(){x.save();x.setTransform(m.s,0,0,m.s,m.e,m.f);x.globalAlpha=al;PH.bar(c[0]);x.restore()})})}
  if(bg){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='destination-over';x.fillStyle=bg;x.fillRect(0,0,w,h)}x.restore()}
window.SEQ={boot:function(h){H=h;S=h.set;S.seq=(Array.isArray(S.seq)?S.seq:[]).filter(function(q){return q&&clip(q.id)}).map(function(q){q.o=q.o||{};return q})},clip:clip,on:on,join:function(){return !!(H&&S.join)},plan:plan,draw:draw,idx:idx,as:as,rect:rect,alike:alike,dirty:function(){P=null},changed:function(){}};
})();
