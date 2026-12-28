/* 세 시대가 같이 쓰는 뼈대: 저장 값, 때(글에는 진짜 시각을 적고 보일 때 해만 그 시대로), 글·댓글·동호회·자료 다루기 */
(function(){
const X=IE,D=CHD,C=window.CH={yr:1998,YR:{pc:1998,c2:1999,web:2003}},KEY='edit-video-chollian';
X.S=X.load(KEY,D.def);X.save=()=>{try{localStorage.setItem(KEY,JSON.stringify(X.S))}catch(e){X.alert('저장할 자리가 모자라 이번에 바꾼 것은 남지 않습니다.')}};
const S=()=>X.S,sv=()=>X.save(),dt=X.dt,yr=t=>{const d=new Date(t);d.setFullYear(d.getFullYear()-new Date().getFullYear()+C.yr);return d};X.now=o=>new Date(Date.now()+(o||0));C.date=yr;X.dt=(t,f)=>dt(yr(t),f);
const day=864e5,h=s=>{let v=7;for(const c of s)v=(v*31+c.charCodeAt(0))>>>0;return v};C.h=h;
/* 게시판 열쇠: b:free 게시판, c:c0:fr 자유·mb 회원 전용·nt 공지 */
C.seed=k=>{const p=k.split(':');if(p[0]==='b')return D.BP[p[1]]||[];const c=D.CL.find(c=>c.id===p[1]);return p[2]==='nt'?[{s:c.n+' 이용 안내',u:c.o,x:c.nt+'\n\n가입하면 회원 전용 게시판과 자료실을 쓸 수 있습니다.'},{s:'새 식구를 환영합니다',u:c.o,x:'가입 인사는 자유 게시판에 남겨 주세요.\n반갑습니다!'}]:c[p[2]]||[]};
C.posts=k=>{const base=h(k)%4000+1200,L=C.seed(k),n=L.length,A=L.map((p,i)=>({id:k+'#'+i,no:base+n-i,s:p.s,u:p.u,x:p.x,t:Date.now()-(i*.7+.12+(h(p.s)%9)/20)*day,v:h(p.s)%380+24,c0:p.c||[],l:0}));(S().ps[k]||[]).forEach((p,i)=>A.push({...p,no:base+n+i+1,my:1,v:3+Math.floor((Date.now()-p.t)/2e5)}));const R=[];const top=A.filter(p=>!p.re).sort((a,b)=>b.no-a.no);const put=(p,l)=>{R.push({...p,l});A.filter(q=>q.re===p.id).sort((a,b)=>a.no-b.no).forEach(q=>put(q,l+1))};top.forEach(p=>put(p,0));return R};
C.cms=p=>[...(p.c0||[]).map((x,i)=>({u:['도우미','양양이','커피두잔','봄비','연필심'][(h(p.id)+i)%5],x,t:p.t+(i+1)*24e5})),...(S().cm[p.id]||[])];
C.write=(k,o)=>{const p={id:k+'#'+X.id(),s:o.s,x:o.x,u:S().me.id,t:Date.now(),re:o.re||''};(S().ps[k]=S().ps[k]||[]).push(p);sv();return p};C.edit=(k,id,o)=>{Object.assign(S().ps[k].find(p=>p.id===id),o);sv()};C.del=(k,id)=>{S().ps[k]=S().ps[k].filter(p=>p.id!==id);sv()};C.cmt=(p,x)=>{(S().cm[p.id]=S().cm[p.id]||[]).push({u:S().me.id,x,t:Date.now(),my:1});sv()};C.seen=id=>{S().rd[id]=(S().rd[id]||0)+1;sv()};C.vw=p=>p.v+(S().rd[p.id]||0);
C.club=id=>D.CL.find(c=>c.id===id);C.in=id=>S().jn.includes(id);C.mem=c=>c.m+(C.in(c.id)?1:0);C.join=id=>{const s=S();C.in(id)?s.jn=s.jn.filter(j=>j!==id):s.jn.push(id);sv()};C.names=c=>[...new Set([c.o,...c.fr.map(p=>p.u),...c.mb.map(p=>p.u),'봄비','연필심','새내기','도우미'])].concat(C.in(c.id)?[S().me.nk]:[]);C.nt=t=>t;
/* 자료: 샘플 파일은 그 자리에서 만든 진짜 글·그림 파일 */
C.files=k=>[...S().up.filter(f=>!k||f.k===k),...D.FL.filter(f=>!k||f.k===k)];C.kb=f=>parseInt(f.z);
C.give=f=>{S().dl=[{n:f.n,z:f.z,t:Date.now()},...S().dl].slice(0,30);sv();if(f.dt)return X.down(f.n,f.dt);if(/\.gif$/.test(f.n)){const c=document.createElement('canvas');c.width=320;c.height=200;const g=c.getContext('2d'),s=/sun/.test(f.n);for(let y=0;y<200;y+=4){const k=y/200;g.fillStyle=s?`rgb(${255-k*90},${150-k*90},${60+k*80})`:`rgb(${150+k*80},${170+k*70},${200+k*50})`;g.fillRect(0,y,320,4)}g.fillStyle=s?'#ffe14a':'#fff';if(s){for(let y=-30;y<30;y+=4)for(let x=-30;x<30;x+=4)if(x*x+y*y<850)g.fillRect(160+x,120+y,4,4)}else for(let i=0;i<150;i++)g.fillRect((i*97)%320,(i*53)%200,4,4);return X.down(f.n.replace('.gif','.png'),c.toDataURL('image/png'))}X.down(/\.txt$/.test(f.n)?f.n:f.n.replace(/\.\w+$/,'')+'_읽어보기.txt','천리안 공개자료실\r\n\r\n파일: '+f.n+'\r\n설명: '+f.d+'\r\n올린이: '+f.u+'\r\n\r\n연습용 샘플 자료입니다. 실제 프로그램은 들어 있지 않습니다.\r\n'+(D.DC[41].map(d=>'\r\n■ '+d[0]+'\r\n'+d[1].replace(/\n/g,'\r\n')).join('\r\n')))};
C.log=(m,s)=>{S().lg=[{t:Date.now(),m,s:Math.round(s)},...S().lg].slice(0,20);sv()};C.hms=s=>[s/3600,s/60%60,s%60].map(v=>X.p2(Math.floor(v))).join(':');
IE.G.ie0=IE.G.ie;
})();
