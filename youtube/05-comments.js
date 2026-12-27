/* 05 댓글: 패널 열기·닫기, 스크롤, 작성·전송, 키보드, 이모티콘, 답글, 좋아요·하트, 고정, 정렬, 프로필, 더보기·신고 */
(function(){
const {O,clamp,lerp,E,Lin,S,IO,L,T,G,rr,cir,line,shade,txt,tw,touch,press}=K,{W,c01,opt,seg,cut}=SF,{RED,BLU,P,ui,bc,V,icon,vd,ava,me,wrapT,para,pill,player,PIy,dim,sheet,rows,menu,toast,tp,ty,kbd,caret,KT}=YT;
const pv=(t,o)=>{bc.v='#fff';player(Object.assign({i:0,ph:t,c:{i:0,k:0,pos:.32+t*.002}},o||{}))};
const RP=()=>[[0,T('@BlueAvenue'),L('1일 전','1 day ago'),L('감사합니다! 다음 편도 준비 중이에요','Thank you! Next one is coming'),'210'],[3,T('@minatrip'),L('20시간 전','20 hours ago'),L('저도 이 영상 매일 틀어놔요','I play this every night too'),'12']];
const SY=275,{CM,item,ih,cmOpt:CMO}=YT;
const CV=(f,id,n,d,sp,rl,fn,o)=>V(f,id,n,d,sp,rl,fn,Object.assign({},o,{opts:(o.opts||[]).concat([CMO])}));
/* 댓글 시트. o.sc 스크롤, o.ins 새 댓글(0~1), o.ro 답글 펼침(0~1), o.pin 고정, o.lk 좋아요한 댓글 */
const csheet=(k,o)=>{o=o||{};const p=P();sheet(k,o.y==null?SY:o.y,y=>{txt(K.F('댓글','Comments'),18,y+44,18,700,p.ink);txt(L('1.2천','1.2K'),26+tw(K.F('댓글','Comments'),18,700),y+44,16,400,p.sub);icon('x',368,y+38,22,p.ink);
 rr(0,y+62,393,.7,0,p.ln);
 YT.media;K.clip(0,y+63,393,Math.max(1,(o.iy==null?852-70:o.iy)-y-63),0,()=>{let Y=y+78-(o.sc||0);let list=CM().map((c,i)=>[c,i]);if(o.pin){const pi=list.findIndex(q=>q[1]===2);if(pi>0){const q=list.splice(pi,1)[0];list.unshift(q)}}
  if(o.ins>0){const nc=[-1,'@'+L('나','me'),L('방금','Just now'),o.nt||o.it||'',0,0];const h=ih(nc);K.clip(0,Y-8,393,Math.max(.1,h*E(o.ins,0,1)),0,()=>{const yy=Y;item(nc,0,yy,{me:1})});Y+=h*E(o.ins,0,1)}
  list.forEach(([c,i],j)=>{const pin=o.pin&&j===0,rp=i===0?o.ro||0:0;(csheet.hit=csheet.hit||{})[i]=item(c,0,Y,{ro:rp,pin,lk:o.lk===i?o.lkk:0,pop:o.lk===i?o.pop:0,ht:o.ht!=null&&i===1?o.ht:null,a:o.fa?o.fa(j):1,hl:o.hl&&o.hl[i]});Y+=ih(c,{pin});if(rp>0){const rh=RP().reduce((s,r)=>s+ih(r,{w:272}),0);K.clip(0,Y-12,393,rh*rp,0,()=>{let Z=Y-6;RP().forEach(r=>{item(r,36,Z,{w:272});Z+=ih(r,{w:272})})});Y+=rh*rp}})});
 const iy=o.iy==null?852-70:o.iy;rr(0,iy,393,400,0,p.sh);rr(0,iy,393,.7,0,p.ln);me(32,iy+30,14);rr(56,iy+12,o.send?280:318,36,8,p.chip);const tx=o.it||'';txt(tx?cut(tx,250,14,400):L('댓글 추가...','Add a comment...'),72,iy+35,14,400,tx?p.ink:p.sub);if(o.cr)caret(73+tw(cut(tx,250,14,400),14,400),iy+20,20,o.t||0);if(o.send)G({s:1-.1*(o.sp||0),x:362,y:iy+30},()=>{cir(362,iy+30,17,tx?BLU:p.chip);icon('send',363,iy+30,18,tx?'#fff':p.sub)})})};
const hit=i=>csheet.hit&&csheet.hit[i]||{like:[-99,0],rep:[-99,0],dots:[-99,0],face:[-99,0]};
Object.assign(YT,{csheet});
const CMM=(own)=>(own?[['pin',L('고정','Pin')],['edit',L('수정','Edit')],['trash',L('삭제','Delete')]]:[]).concat([['flag',L('신고','Report')]]);
/* 댓글: 한 모션. 고른 동작에 따라 이어 그림 */
CV(5,'yt_cmt_open','댓글',3.200,'댓글 미리보기 칸, 댓글 시트, 닫기 X|댓글 칸을 누름 → 아래에서 댓글 시트가 올라와 영상 아래를 덮음 → (닫기) X를 누르거나 아래로 끌어내림|재생 화면|댓글 시트(또는 원래 화면)',2,t=>{switch((K.O.opt||{})['jn_yt_cmt_open']){
case 'yt_cmt_scroll':{const sc=(320+Math.max(0,CM().length-8)*140)*S(t,.5,.9,1)-120*S(t,2.200,.8,1);pv(t);csheet(1,{sc});touch(200,lerp(700,420,E(t,.4,.4)),IO(t,.3,.85,.12));touch(200,lerp(420,560,E(t,2.100,.35)),IO(t,2,2.500,.12));break}
case 'yt_cmt_write':{const a=.6,k=S(t,a+.05,.42,1),s=L('밤에 보니까 더 좋네요','Even better at night'),ar=Array.from(s),b=a+.7,end=b+ar.length*.11,c=end+.4,kk=k-S(t,c+.05,.38,1),it=t>c?'':ty(s,t,b,.11),iy=lerp(852-70,KT-60,kk);pv(t);csheet(1,{iy,it,cr:kk>.5&&t<c,t,send:kk>.3,sp:press(t,c-.1),nt:s,ins:t>c?S(t,c+.1,.45,1):0,ny:0});kbd(kk,{});tp(200,852-40,t,a);tp(362,KT-30,t,c);break}
case 'yt_cmt_keyboard':{const x=opt('kb')==='x',a=.7,k0=S(t,a+.05,.42,1),k=x?1-k0:k0;pv(t);csheet(1,{iy:lerp(852-70,KT-60,k),cr:k>.5,t,send:k>.3});kbd(k,{});tp(x?196:200,x?200:812,t,a);break}
case 'yt_cmt_replies':{const c=opt('rp')==='c',a=.7,b=2.300,ro=S(t,a+.05,.42,1)-(c?S(t,b+.05,.38,1):0);pv(t);csheet(1,{ro});const h=hit(0).rep;tp(h[0],h[1],t,a);if(c)tp(h[0],h[1],t,b);break}
case 'yt_cmt_like':{const h=opt('cl')==='h',a=.8,on=t>a,pop=S(t,a,.3,.5)-S(t,a+.15,.3,1);pv(t);csheet(1,h?{ht:S(t,a,.4,.6)}:{lk:1,lkk:on?1:0,pop:on?pop:0});const q=hit(1).like;if(!h)tp(q[0],q[1],t,a);break}
case 'yt_cmt_pin':{const a=.6,b=1.600,k=S(t,a+.05,.4,1)-S(t,b+.05,.3,1),f=t>b+.2;pv(t);csheet(1,{pin:f?1:0,fa:j=>f?E(t,b+.2,.3):1,hl:f?{2:1-E(t,b+.9,.8)}:null});menu(k,CMM(1),{hl:[press(t,b-.1)]});const q=hit(2).dots;tp(q[0],q[1],t,a);tp(150,852-4*52-44+26+26,t,b);break}
case 'yt_cmt_profile':{const a=.7,k=S(t,a+.05,.45,1);YT.push(k,()=>{pv(t);csheet(1,{})},()=>{bc.v=0;if(YT.chan)YT.chan({i:2})});const q=hit(0).face;tp(q[0],q[1],t,a);break}
case 'yt_cmt_report':{const a=.6,b=1.500,k=S(t,a+.05,.4,1)-S(t,b+.05,.3,1);pv(t);csheet(1,{});menu(k,CMM(0),{hl:[press(t,b-.1)]});const q=hit(1).dots;tp(q[0],q[1],t,a);tp(150,852-52-44+26+26,t,b);break}
default:{const m=opt('co'),a=.6,b=2.200,k=S(t,a+.05,.45,1),dn=m==='d'?E(t,b,.25):0,cl=m?S(t,m==='d'?b+.2:b+.05,.35,1):0;pv(t);csheet(k-cl,{y:SY+dn*120});tp(PIy.cmt[0],PIy.cmt[1],t,a);if(m==='x')tp(368,SY+38,t,b);if(m==='d')touch(196,SY+20+dn*120+cl*300,IO(t,b-.1,b+.4,.12));}}},K.one('jn_yt_cmt_open',['yt_cmt_open','yt_cmt_scroll','yt_cmt_write','yt_cmt_keyboard','yt_cmt_replies','yt_cmt_like','yt_cmt_pin','yt_cmt_profile','yt_cmt_report'],[{parts:[.6,2],opts:[seg('co','동작',[['','열기'],['x','X로 닫기'],['d','끌어내려 닫기']])]},
 {},
 {parts:[.6,4.200]},
 {parts:[.7,1.500],opts:[seg('kb','동작',[['','올라옴'],['x','내려감 (바깥 누르기)']])]},
 {parts:[.7,1.800],opts:[seg('rp','동작',[['','펼치기'],['c','펼친 뒤 접기']])]},
 {parts:[.8,1.500],opts:[seg('cl','종류',[['','좋아요'],['h','크리에이터 하트']])]},
 {parts:[.6,2.400]},
 {parts:[.7,1.600]},
 {parts:[.6,2.300]}]));
K.acts('jn_yt_cmt_open',[['yt_cmt_open','댓글 패널 열기·닫기'],['yt_cmt_scroll','댓글 목록 스크롤'],['yt_cmt_write','댓글 쓰고 보내기'],['yt_cmt_keyboard','키보드 올라옴·내려감'],['yt_cmt_replies','답글 보기·접기'],['yt_cmt_like','댓글 좋아요 · 크리에이터 하트'],['yt_cmt_pin','댓글 고정'],['yt_cmt_profile','댓글 작성자 프로필로 이동'],['yt_cmt_report','댓글 더보기 · 신고']],{'yt_cmt_open':{dur:3.2,parts:[0.6,2],box:[393,852],spec:{"el":"댓글 미리보기 칸, 댓글 시트, 닫기 X","steps":"댓글 칸을 누름 → 아래에서 댓글 시트가 올라와 영상 아래를 덮음 → (닫기) X를 누르거나 아래로 끌어내림","enter":"재생 화면","hold":"","exit":"댓글 시트(또는 원래 화면)"},rl:null,ond:0,poster:null,k:["co:,x,d","cmts:","yl:,ui,md","ld:,n"]},
'yt_cmt_scroll':{dur:3.6,parts:null,box:[393,852],spec:{"el":"댓글 시트, 댓글 목록","steps":"목록을 위로 밀어 올림 → 댓글이 지나감 → 다시 조금 내려옴","enter":"댓글 시트 맨 위","hold":"","exit":"조금 내려간 목록"},rl:null,ond:0,poster:null,k:["cmts:","yl:,ui,md","ld:,n"]},
'yt_cmt_write':{dur:5.6,parts:[0.6,4.2],box:[393,852],spec:{"el":"댓글 입력 칸, 키보드, 보내기 버튼, 새 댓글","steps":"입력 칸을 누름 → 키보드가 올라옴 → 글 입력 → 보내기 → 키보드가 내려가고 맨 위에 새 댓글","enter":"댓글 시트","hold":"","exit":"새 댓글이 추가된 시트"},rl:null,ond:0,poster:null,k:["cmts:","yl:,ui,md","ld:,n"]},
'yt_cmt_keyboard':{dur:2.6,parts:[0.7,1.5],box:[393,852],spec:{"el":"입력 칸, 키보드","steps":"입력 칸을 누르면 키보드와 함께 입력 칸이 올라옴 / 바깥을 누르면 함께 내려감","enter":"키보드 없음(있음)","hold":"","exit":"키보드 있음(없음)"},rl:null,ond:0,poster:null,k:["kb:,x","cmts:","yl:,ui,md","ld:,n"]},
'yt_cmt_replies':{dur:3.4,parts:[0.7,1.8],box:[393,852],spec:{"el":"답글 n개 버튼, 답글 목록","steps":"\"답글 12개\"를 누름 → 아래로 답글이 펼쳐짐 → (접기) 다시 누르면 접힘","enter":"접힌 댓글","hold":"","exit":"펼친 답글"},rl:null,ond:0,poster:null,k:["rp:,c","cmts:","yl:,ui,md","ld:,n"]},
'yt_cmt_like':{dur:2.4,parts:[0.8,1.5],box:[393,852],spec:{"el":"댓글 좋아요 버튼, 숫자, 하트 표시","steps":"좋아요를 누름 → 엄지가 채워지고 숫자가 오름 / 크리에이터가 하트를 누르면 작은 프로필과 하트가 붙음","enter":"누르기 전","hold":"","exit":"누른 뒤"},rl:null,ond:0,poster:null,k:["cl:,h","cmts:","yl:,ui,md","ld:,n"]},
'yt_cmt_pin':{dur:3.4,parts:[0.6,2.4],box:[393,852],spec:{"el":"댓글 더보기, 메뉴, 고정 표시","steps":"(내 영상) 댓글의 점 세 개 → 고정 → 그 댓글이 맨 위로 올라가고 \"고정함\" 표시","enter":"댓글 시트","hold":"","exit":"고정된 댓글"},rl:null,ond:0,poster:null,k:["cmts:","yl:,ui,md","ld:,n"]},
'yt_cmt_profile':{dur:2.6,parts:[0.7,1.6],box:[393,852],spec:{"el":"댓글 프로필 사진, 채널 페이지","steps":"작성자 사진을 누름 → 그 사람 채널이 밀려 들어옴","enter":"댓글 시트","hold":"","exit":"채널 페이지"},rl:null,ond:0,poster:null,k:["cmts:","yl:,ui,md","ld:,n"]},
'yt_cmt_report':{dur:3,parts:[0.6,2.3],box:[393,852],spec:{"el":"댓글 점 세 개, 메뉴","steps":"점 세 개를 누름 → 메뉴 → 신고","enter":"댓글 시트","hold":"","exit":"신고한 뒤"},rl:null,ond:0,poster:null,k:["cmts:","yl:,ui,md","ld:,n"]}});
})();
