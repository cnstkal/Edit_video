/* 웹캠 사람들: 얼굴·머리·옷·방·빛. face.glsl 이 그리고 bake.js 가 사진과 움직임으로 굽는다 */
var RGB=h=>[1,3,5].map(i=>Math.pow(parseInt(h.substr(i,2),16)/255,2.2));
var BASE={cam:[.2,1.1,4.1],look:[0,-.22,0],roll:0,fov:2.0,hd:[0,.05,0],eyeO:1,wink:0,smile:.25,open_:0,gx:0,gy:.02,jw:1,eyeS:.6,lipF:1,hs:0,hc:'#1a1210',sk:'#f0c3a6',lc:'#d9767a',cl:'#ffffff',cl2:'#e06a8a',ct:0,bgk:0,bgc:'#d9cfb4',L1p:[.3,1.3,4.4],L1c:[2.4,2.4,2.5],L2p:[1,3.6,1.2],L2c:[.9,.88,.8],amb:[.16,.16,.18],acc:1,h1:[0,0,0,0],h1r:[0,0,0,0],h2:[0,0,0,0],h2r:[0,0,0,0],gls:0};
/* 사람: 닉네임은 ../data.js 의 아이디와 같다 */
var FL={L1c:[2.75,2.75,2.85],L2c:[.25,.24,.22],amb:[.05,.05,.06]},DK={L1p:[.1,-.9,3.2],L1c:[.95,1.2,1.7],L2c:[.16,.14,.12],amb:[.06,.07,.10]},FU={L1p:[.4,1.9,4.2],L1c:[1.5,1.6,1.6],L2p:[.6,3.7,1.6],L2c:[2.2,2.3,2.1],amb:[.22,.24,.24]};
var MAN={jw:1.10,eyeS:.15,lipF:.8,hs:4,lc:'#b97a6a',sk:'#e2b190',man:1};
var CAST={
star:{hs:0,hc:'#17100f',cl:'#f7f7f7',cl2:'#e58aa6',ct:0,bgk:0,bgc:'#d9cfb4',eyeS:.9},
pretty:{hs:1,hc:'#54301c',cl:'#f3b7c8',cl2:'#ffffff',ct:1,bgk:1,bgc:'#e4ddcf',eyeS:1,jw:.95,lc:'#e07886'},
choco:{hs:3,hc:'#6b3c1e',cl:'#8fc6ea',cl2:'#ffffff',ct:1,bgk:3,bgc:'#c79fb6',eyeS:.8},
angel:{hs:2,hc:'#2a1a14',cl:'#ffffff',cl2:'#ffffff',ct:2,bgk:1,bgc:'#c7d6e4',eyeS:.7,jw:.97},
purple:{hs:0,hc:'#3a1c14',cl:'#a486cf',cl2:'#e9defa',ct:1,bgk:3,bgc:'#a78fce',eyeS:1,lc:'#d9668a'},
fresh:{hs:5,hc:'#8a5228',cl:'#f0a23a',cl2:'#ffffff',ct:0,bgk:1,bgc:'#e8e2a8',eyeS:.8,jw:1.03},
bunny:{hs:3,hc:'#1c1312',cl:'#ef9db6',cl2:'#ffffff',ct:2,bgk:0,bgc:'#e6c9cf',eyeS:1,jw:.98},
wolf:{...MAN,hc:'#2a1a12',cl:'#2b2f3a',cl2:'#ffffff',ct:1,bgk:2,bgc:'#333333'},
prince:{...MAN,hc:'#7a4a22',cl:'#e9e9e9',cl2:'#3a5a9a',ct:0,bgk:1,bgc:'#d7d3c6',jw:1.05,eyeS:.35},
gamer:{...MAN,hs:6,hc:'#120d0c',gls:1,cl:'#6a6f78',cl2:'#8c2f2f',ct:3,bgk:2,bgc:'#333333',jw:1.16},
rain:{hs:1,hc:'#141012',cl:'#3a3a44',cl2:'#bbbbbb',ct:2,bgk:4,bgc:'#40384e',eyeS:.7},
study:{hs:5,hc:'#150f10',gls:1,cl:'#444a5a',cl2:'#b94040',ct:3,bgk:0,bgc:'#cfd6c0',eyeS:.6},
snow:{hs:2,hc:'#4c2c1c',cl:'#bfe0ef',cl2:'#ffffff',ct:1,bgk:3,bgc:'#d8c9a8',eyeS:.9,jw:.95}};
/* 자세 */
var P={up:{cam:[.5,2.3,3.1],look:[0,-.12,0],hd:[.05,-.5,.08],roll:.06,fov:2.35},upL:{cam:[-1.2,2.5,3],look:[0,-.15,0],hd:[-.22,-.52,-.14],roll:-.14,fov:2.5},upR:{cam:[1.3,2.5,2.9],look:[.05,-.1,0],hd:[.24,-.5,.16],roll:.16,fov:2.4},near:{cam:[.1,.7,2.55],look:[0,-.05,0],hd:[.02,-.12,.06],fov:1.75},nearT:{cam:[.6,1.3,2.4],look:[0,0,.1],hd:[.12,-.3,.18],roll:.1,fov:1.75},front:{fov:2.35},side:{cam:[1.3,.7,3.6],hd:[.05,-.02,-.06],fov:2.2},low:{cam:[0,-.6,3.6],look:[0,-.2,0],hd:[0,.12,.04]}};
var V1={h1:[.86,-.55,.95,1],h1r:[-.15,-.2,-.2,0]},V2={h1:[.80,-.35,1.0,1],h1r:[-.2,-.4,-.35,0],h2:[-.84,-.40,.95,1],h2r:[.2,-.4,.35,0]},VE={h1:[.98,-.02,.8,1],h1r:[-.1,-.4,-.5,0]};
var SM={smile:.8},LA={smile:1,open_:.9},DU={smile:-.12,lipF:1.5},WK={wink:1,smile:.7},CL={eyeO:.06,smile:.6},SD={gy:-.25,eyeO:.7,smile:0},O_={open_:.7,smile:-.1,eyeO:1.1};
/* 사진: 이름 → [사람, 자세·표정·빛…, 화질] */
var Q={n:1.5,b:1.25,k:0,x:1.08},QB={n:1.9,b:1.9,k:.1},QD={n:2.1,b:.8,k:.2,x:1.12},QF={n:1.3,b:1.15,x:1.42},QG={n:1.7,b:1.3,g:1};
var SHOTS={};[['star1','star',P.upR,V1,SM,FL,QF],['star2','star',P.front,FU,Q],['star3','star',P.near,DU,DK,QD],['star4','star',P.upL,WK,QG],
['pretty1','pretty',P.upR,DU,FL,QF],['pretty2','pretty',P.nearT,WK,Q],['pretty3','pretty',P.up,V2,LA,FU,Q],['pretty4','pretty',P.side,SM,QB],
['choco1','choco',P.near,LA,FU,Q],['choco2','choco',P.upL,V1,WK,FL,QF],['choco3','choco',P.front,DU,QG],
['angel1','angel',P.up,SM,FL,QF],['angel2','angel',P.near,CL,Q],['angel3','angel',P.side,SD,DK,QD],['angel4','angel',P.upR,V1,LA,QG],
['purple1','purple',P.upL,DU,FL,QF],['purple2','purple',P.nearT,SM,QB],['purple3','purple',P.front,V2,LA,FU,Q],['purple4','purple',P.near,O_,DK,QD],
['fresh1','fresh',P.front,LA,FU,Q],['fresh2','fresh',P.upR,VE,WK,FL,QF],['fresh3','fresh',P.near,SM,QG],
['bunny1','bunny',P.up,V1,SM,FL,QF],['bunny2','bunny',P.near,DU,Q],['bunny3','bunny',P.nearT,CL,FU,QB],['bunny4','bunny',P.upL,WK,DK,QD],
['wolf1','wolf',P.upR,{smile:0},DK,QD],['wolf2','wolf',P.low,{smile:.1},Q],['wolf3','wolf',P.near,V1,SM,FL,QF],
['prince1','prince',P.up,{smile:.2},FL,QF],['prince2','prince',P.front,SM,FU,Q],['prince3','prince',P.side,SD,QB],
['gamer1','gamer',P.front,{smile:0},DK,QD],['gamer2','gamer',P.near,LA,FL,QF],
['rain1','rain',P.upL,SD,DK,QD],['rain2','rain',P.near,{smile:0,gx:.3},FL,QF],['rain3','rain',P.upR,{smile:.1},QB],
['study1','study',P.front,V1,SM,FU,Q],['study2','study',P.near,{smile:.1},DK,QD],
['snow1','snow',P.upR,SM,FL,QF],['snow2','snow',P.near,WK,V1,FU,Q],['snow3','snow',P.side,DU,QG]].forEach(a=>{SHOTS[a[0]]=Object.assign({},CAST[a[1]],...a.slice(2,-1));SHOTS[a[0]].q=a[a.length-1]});
/* 움직임 32장(4초, 이어짐): 화상채팅 상대와 내 가상 웹캠 */
var LOOPS={star:{cam:[.35,1.5,3.5],look:[0,-.2,0],...FU},pretty:{cam:[.5,1.4,3.4],look:[0,-.2,0]},choco:{cam:[-.4,1.3,3.5],look:[0,-.2,0],...FU},purple:{cam:[.2,1.2,3.4],look:[0,-.2,0]},wolf:{cam:[-.3,.9,3.5],look:[0,-.2,0],...DK,acc:1.5},prince:{cam:[.3,1.2,3.5],look:[0,-.2,0],...FU},angel:{cam:[-.3,1.4,3.4],look:[0,-.2,0]},bunny:{cam:[.3,1.5,3.4],look:[0,-.2,0],...FU}};
var FR=(p,i)=>{var o=Object.assign({},CAST[p],LOOPS[p]),t=i/32*Math.PI*2,s=Math.sin,f=[...p].reduce((a,c)=>a+c.charCodeAt(0),0)%7;o.hd=[.10*s(t+f)+.03*s(2*t),-.16+.05*s(2*t+1+f),.07*s(t+2+f)];o.look=[.03*s(t),-.2+.015*s(2*t),0];o.gx=.12*s(t+1.5+f);o.gy=-.03+.05*s(2*t+f);
var b=(i+f*3)%32;o.eyeO=b===6||b===24?.45:b===7||b===25?.04:1;o.smile=(o.man?.15:.35)+.35*Math.max(0,s(t+f));o.open_=Math.max(0,s(t*4+f))*.35*(s(t+f)>0.2?1:0);return o};
/* 따로 쓰는 자세: 가상 웹캠에서 고르는 것 (8장씩 흔들림) */
var POSE={v:{...V1,...SM},wink:{...WK},laugh:{...LA},duck:{...DU,hd:[.1,-.25,.16]},up:{cam:[.8,2.4,3],look:[0,-.1,0],hd:[.12,-.52,.12],roll:.1,smile:.3},look:{gx:.5,gy:.2,hd:[.45,-.1,-.05],smile:.1}};
var FP=(p,k,i)=>{var o=Object.assign({},CAST[p],LOOPS[p],{hd:[.03,-.18,.05]},POSE[k]),t=i/8*Math.PI*2,s=Math.sin;o.hd=[o.hd[0]+.025*s(t),o.hd[1]+.015*s(t+1),o.hd[2]+.02*s(t+2)];if(o.h1){o.h1=o.h1.slice();o.h1[0]+=.02*s(t+1);o.h1[1]+=.025*s(t);o.h1r=o.h1r.slice();o.h1r[2]+=.05*s(t)}return o};
/* 2003년 웹캠 화질. n 노이즈, b 흐림, x 노출, k 어둡게(푸르게), g 초록 기운 */
var WEB=function(src,w,h,q,seed){var c=document.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d',{willReadFrequently:true});x.filter='blur('+(q.b*w/320).toFixed(2)+'px)';x.drawImage(src,-w*.02,-h*.02,w*1.04,h*1.04);x.filter='none';var D=x.getImageData(0,0,w,h),d=D.data,N=w*h,Y=new Float32Array(N),U=new Float32Array(N),V=new Float32Array(N),r=seed||1,R=()=>(r=(r*16807)%2147483647)/2147483647-.5,i,X=q.x||1;
for(i=0;i<N;i++){var a=d[i*4]*X,b=d[i*4+1]*X,e=d[i*4+2]*X;if(q.k){a*=1-q.k*.35;e*=1+q.k*.3}if(q.g){a*=.95;b*=1.05;e*=.90}else if(!q.k){a*=1.03;b*=.96;e*=1.07}Y[i]=.3*a+.59*b+.11*e;U[i]=(e-Y[i])*.5;V[i]=(a-Y[i])*.72}
var bl=(A,n)=>{var B=new Float32Array(N);for(var y=0;y<h;y++){var s=0,m=2*n+1;for(var j=-n;j<=n;j++)s+=A[y*w+Math.min(w-1,Math.max(0,j))];for(var z=0;z<w;z++){B[y*w+z]=s/m;s+=A[y*w+Math.min(w-1,z+n+1)]-A[y*w+Math.max(0,z-n)]}}return B};U=bl(U,3);V=bl(V,3);var S=bl(Y,2);
for(i=0;i<N;i++){var l=Y[i]+(Y[i]-S[i])*.7,yy=i/w|0,xx=i%w,vg=1-.22*(Math.pow(xx/w*2-1,2)+Math.pow(yy/h*2-1,2))/2;l=l*vg;l=l<0?0:l;l=255*(1-Math.pow(1-Math.min(1,l/262),1.18))+6;var ns=(R()+R()+R())*16*q.n*(1.25-l/320)+(yy%2?.8:-.8)*q.n;l+=ns;var u=U[i]+R()*14*q.n,v=V[i]+R()*14*q.n;var hi=l>225?Math.max(0,1-(l-225)/34):1;u*=hi*.95;v*=hi*.95;d[i*4]=l+v*1.4;d[i*4+1]=l-.72*v-.35*u;d[i*4+2]=l+u*1.77}
x.putImageData(D,0,0);return c};
window.__init=function(fs){var c=document.getElementById('c'),g=c.getContext('webgl',{preserveDrawingBuffer:true}),sh=(t,s)=>{var o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.log(g.getShaderInfoLog(o));return o},P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));g.attachShader(P,sh(g.FRAGMENT_SHADER,fs));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))console.log(g.getProgramInfoLog(P));g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,'a');g.vertexAttribPointer(g.getAttribLocation(P,'a'),2,g.FLOAT,false,0,0);
var I={hs:1,ct:1,bgk:1};window.__draw=function(o,w,h){c.width=w;c.height=h;g.viewport(0,0,w,h);g.uniform2f(g.getUniformLocation(P,'R'),w,h);for(var k in BASE){var v=o[k]===undefined?BASE[k]:o[k],l=g.getUniformLocation(P,k);if(!l)continue;if(typeof v==='string')v=RGB(v);if(I[k])g.uniform1i(l,v);else if(typeof v==='number')g.uniform1f(l,v);else g['uniform'+v.length+'fv'](l,v)}g.drawArrays(g.TRIANGLES,0,3);g.finish();return c}};
window.__shot=function(i,m){var o=SHOTS[i];__draw(o,640,480);return m==='x'?c0().toDataURL('image/png'):__lg(WEB(c0(),320,240,o.q,i.charCodeAt(0)*77+i.length)).toDataURL('image/jpeg',.6)};window.__lg=function(c){HDL.draw(c.getContext('2d'),6,5,74);return c};
window.__loop=function(p,k){var n=k?8:32,s=document.createElement('canvas');s.width=320*8;s.height=240*n/8;var x=s.getContext('2d');for(var i=0;i<n;i++){__draw(k?FP(p,k,i):FR(p,i),640,480);x.drawImage(WEB(c0(),320,240,LOOPS[p].acc?{n:.5,b:1.15,k:.2}:{n:.35,b:1.1,x:1.12},7),i%8*320,(i>>3)*240)}return s.toDataURL('image/jpeg',.62)};function c0(){return document.getElementById('c')}
