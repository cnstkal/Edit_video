/* 재생: 진짜 <audio> 하나. 대기열·셔플·반복·파형. 전역 SX (공통 도구) */
(function(){
const R=FR,{$,$$,esc,S,F,file,toast}=R,sv=(p,f,z,c)=>`<svg class="ic ${c||''}" viewBox="0 0 24 24" ${z?`style="width:${z}px;height:${z}px"`:''} aria-hidden="true"><path d="${p}" ${f?'fill="currentColor" fill-rule="evenodd"':'fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"'}/></svg>`,
 ic=(n,z,c)=>{const p=SCA.I[n]||'';return p[0]==='*'?sv(p.slice(1),1,z,c):sv(p,0,z,c)};
const X=window.SX={ic,logo:(w,c)=>`<svg viewBox="0 5.500 24 13" style="width:${w}px;height:${w*.54}px" aria-label="SoundCloud"><path fill="${c||'currentColor'}" d="${SCA.LOGO}"/></svg>`,
 t:i=>S.trk.find(t=>t.id===i),u:i=>i==='me'?Object.assign({id:'me',v:0,fo:S.me.fo,fg:S.fol.length,b:''},S.me):S.arts.find(a=>a.id===i)||{id:i,n:'(없는 사용자)',p:'n2',cv:'n2',fo:0,fg:0},pl:i=>S.pl.find(p=>p.id===i),
 img:p=>/^v\d+$/.test(p)?'../tiktok/v/'+p+'.jpg':R.img(p),
 n:v=>v>=1e6?(v/1e6).toFixed(v>=1e7?0:1).replace(/\.0$/,'')+'M':v>=1e4?(v/1e3).toFixed(v>=1e5?0:1).replace(/\.0$/,'')+'K':v>=1e3?v.toLocaleString('en'):String(v),
 du:t=>t.du||SCP[t.f][0]/t.rt,mm:s=>{s=Math.max(0,Math.floor(s||0));return(s/60|0)+':'+R.p2(s%60)},pk:t=>t.pk||SCP[t.f][1],
 ago:d=>{const m=(Date.now()-d)/6e4|0;return m<1?'just now':m<60?m+'m':m<1440?(m/60|0)+'h':m<43200?(m/1440|0)+'d':m<525600?(m/43200|0)+'mo':(m/525600|0)+'y'},
 vis:t=>t&&(!t.pv||t.a==='me')};
/* ── 소리 ── */
const au=new Audio();au.preload='auto';au.preservesPitch=au.webkitPreservesPitch=false;const q=S.q;let want=0,err=0,wantPos=q.pos||0;
const P=X.P={au,get id(){return q.l[q.i]},get tr(){return X.t(q.l[q.i])},get on(){return !au.paused&&want},get pos(){const t=P.tr;return t?(au.readyState?(au.currentTime/(t.rt||1)):wantPos):0},
 src:t=>F['dl-'+t.id]||F[t.f]||'a/'+t.f+'.mp3',
 load(pos){const t=P.tr;if(!t)return;err=0;wantPos=pos||0;au.src=P.src(t);au.load();au.playbackRate=au.defaultPlaybackRate=t.rt||1;const s=()=>{au.playbackRate=t.rt||1;if(wantPos)au.currentTime=wantPos*(t.rt||1)};au.onloadedmetadata=s;const i=S.rec.indexOf(t.id);if(want){if(i>=0)S.rec.splice(i,1);S.rec.unshift(t.id);S.rec.length>40&&(S.rec.length=40);if(!t._p){t.pc++}}
  if('mediaSession' in navigator)try{navigator.mediaSession.metadata=new MediaMetadata({title:t.t,artist:X.u(t.a).n,artwork:[{src:new URL(X.img(t.p),location.href).href}]})}catch(e){}},
 go(){want=1;const p=au.play();p&&p.catch(e=>{if(e.name==='AbortError')return;want=0;err=1;toast('이 소리를 재생할 수 없어요');P.ui()});P.ui()},
 stop(){want=0;au.pause();P.ui()},
 /* 목록에서 i 번째 틀기 */
 play(l,i,pos){l=l.filter(x=>X.vis(X.t(x)));if(!l.length)return toast('재생할 트랙이 없어요');q.l=l.slice();q.i=Math.max(0,Math.min(l.length-1,i||0));q.o=null;if(q.sh)P.mix();want=1;P.load(pos);P.go();R.keep();P.chg&&P.chg()},
 tog(){if(!P.tr)return;if(P.on)P.stop();else{want=1;if(!au.src)P.load(q.pos);P.go()}},
 step(d,auto){if(!q.l.length)return;if(auto&&q.rp===2){au.currentTime=0;return P.go()}if(d<0&&P.pos>3){P.seek(0);return}let i=q.i+d;if(i>=q.l.length){if(q.rp||!auto)i=0;else{if(S.set.ap){const t=P.tr,m=S.trk.filter(o=>o.id!==t.id&&X.vis(o)&&!q.l.includes(o.id)).sort((a,b)=>(b.g===t.g)-(a.g===t.g)||b.pc-a.pc)[0];if(m)q.l.push(m.id);else i=0}else{want=0;P.seek(0);au.pause();return P.ui()}}}if(i<0)i=q.l.length-1;q.i=i;const w=want||auto;want=w;P.load(0);if(w)P.go();else P.ui();R.keep();P.chg&&P.chg()},
 seek(s){const t=P.tr;if(!t)return;s=Math.max(0,Math.min(X.du(t)-.05,s));wantPos=s;if(!au.src)P.load(s);if(au.readyState)au.currentTime=s*(t.rt||1);q.pos=s;P.tick(1)},
 mix(){const c=q.l[q.i],o=q.l.filter((x,i)=>i!==q.i);q.o=q.l.slice();for(let i=o.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[o[i],o[j]]=[o[j],o[i]]}q.l=[c,...o];q.i=0},
 shuf(v){q.sh=v==null?(q.sh?0:1):v;if(q.sh)P.mix();else if(q.o){const c=q.l[q.i];q.l=q.o.concat(q.l.filter(x=>!q.o.includes(x)));q.i=Math.max(0,q.l.indexOf(c));q.o=null}R.keep();P.chg&&P.chg()},
 loop(){q.rp=(q.rp+1)%3;R.keep();toast(['Repeat off','Repeat all','Repeat one'][q.rp]);P.chg&&P.chg()},
 add(id,nx){if(nx)q.l.splice(q.i+1,0,id);else q.l.push(id);R.keep();toast(nx?'Playing next':'Added to Next up');P.chg&&P.chg()},
 /* 화면의 재생 표시 맞추기 */
 ui(){const on=P.on,c=P.id;$$('[data-tr]').forEach(e=>{const m=e.dataset.tr===c;e.classList.toggle('c-now',m);e.classList.toggle('c-on',m&&on)});$$('[data-pp]').forEach(b=>{const v=b.dataset.pp,m=v===''||v===c||(X.ctx&&X.ctx===v&&q.l.includes(c));const s=on&&m?'pausf':'playf';if(b.dataset.s!==s){b.dataset.s=s;b.innerHTML=ic(s,+b.dataset.z||24)}b.setAttribute('aria-label',s==='playf'?'재생':'일시 정지')});document.getElementById('app').classList.toggle('c-play',!!on);P.tick(1)},
 L:[],tick(f){const p=P.pos,t=P.tr;if(!t)return;P.L=P.L.filter(o=>o.el.isConnected);P.L.forEach(o=>o.fn(p,t,f))},watch(el,fn){P.L.push({el,fn});fn(P.pos,P.tr,1)}};
au.addEventListener('ended',()=>P.step(1,1));['play','pause'].forEach(n=>au.addEventListener(n,()=>{if(n==='pause'&&au.ended)return;want=n==='play'?1:0;P.ui()}));
let ls=0;const loop=()=>{if(P.on){P.tick();const n=Date.now();if(n-ls>2000){ls=n;q.pos=P.pos;R.keep()}}requestAnimationFrame(loop)};requestAnimationFrame(loop);addEventListener('pagehide',()=>{q.pos=P.pos});
if('mediaSession' in navigator)try{const m=navigator.mediaSession;m.setActionHandler('play',()=>P.tog());m.setActionHandler('pause',()=>P.stop());m.setActionHandler('nexttrack',()=>P.step(1));m.setActionHandler('previoustrack',()=>P.step(-1))}catch(e){}
/* ── 파형 ── o: w 막대 너비, g 사이, c [틀은 색, 남은 색], mid 가운데 자리(스크롤), rf 아래 비침 */
X.wave=(cv,t,pos,o)=>{const W=cv.clientWidth,H=cv.clientHeight,d=2;if(!W)return;if(cv.width!==W*d||cv.height!==H*d){cv.width=W*d;cv.height=H*d}const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,W,H);const k=X.pk(t),D=X.du(t),st=o.w+o.g,up=o.rf?H*.66:H,n=o.mid!=null?160:Math.floor((W+o.g)/st),f=pos/D,x0=o.mid!=null?o.mid-f*n*st:0;
 for(let i=0;i<n;i++){const x=x0+i*st;if(x<-st||x>W)continue;const v=parseInt(k[Math.floor(i/n*k.length)],36)/35,h=Math.max(2,v*(up-1)),p=(f*n-i);const dr=(y,hh,al)=>{c.globalAlpha=al;if(p>=1||p<=0){c.fillStyle=o.c[p>=1?0:1];c.fillRect(x,y,o.w,hh)}else{c.fillStyle=o.c[1];c.fillRect(x,y,o.w,hh);c.fillStyle=o.c[0];c.fillRect(x,y,o.w*p,hh)}};dr(up-h,h,1);if(o.rf)dr(up+1.5,h*.45,.45)}c.globalAlpha=1};
/* 올린 소리에서 길이와 파형 읽기 */
X.scan=async f=>{const b=await f.arrayBuffer(),C=new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,44100),a=await C.decodeAudioData(b),d=a.getChannelData(0),M=160,A=[];for(let j=0;j<M;j++){let m=0,k=0;const s=j*d.length/M|0,e=(j+1)*d.length/M|0,h=Math.max(1,(e-s)/900|0);for(let i=s;i<e;i+=h){m+=d[i]*d[i];k++}A.push(Math.sqrt(m/(k||1)))}const mx=Math.max(...A)||1;return{du:a.duration,pk:A.map(v=>Math.max(1,Math.round(35*Math.pow(v/mx,.9))).toString(36)).join('')}};
})();
