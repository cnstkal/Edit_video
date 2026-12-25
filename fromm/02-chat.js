/* 02 채팅하기(보낼 것을 골라 차례대로, ios/talk.js), 들어가기·새 메시지, 메뉴, 복사 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,grad,tw,wrap,touch,roll}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{W,PK,GY,TX,SB,OR,PL,V,F,bg,hom,hit,pr,seq,AP,tr,up,push,over,q,ib,mark,word,app,por,av,ph,vid,AR,MY,btn,pill,title,top,nav,day,toast,cur,splash,arow,list,LS,crow,chats,DM,szh,bub,voice,room,vbar,pp,prof,TK,tcard,shop,mytk,done,AL,alarms}=FO,D=(p,o)=>Object.assign({parts:p},o);
const pick=(t,o)=>room(Object.assign({t},o)),J=(L,m)=>L.concat(m),TX1=()=>T('오늘은 푹 쉬어!!🥺'),NEW=()=>T('오늘 진짜 행복했어 김프롬 덕분이야');
const R=K.talk.row;
K.talk(V,2,'talk','채팅하기','말풍선, 사진, 동영상, 음성, 인용 답장, 입력칸, 키보드, 남은 답장 횟수|정한 순서대로 하나씩 오고 감. 내 글은 치고 보내며 남은 횟수가 줄고, 아티가 보내면 다시 3회|대화방|나눈 대화',2,{you:'아티',DM,room,list:p=>chats({r:{0:{p}}}),B:766,up:60,sx:352,sy:33,ly:160,tm:'18:22',time:m=>{m=(m%1440+1440)%1440;const h=Math.floor(m/60);return(h<12?'AM ':'PM ')+(h%12||12)+':'+String(m%60).padStart(2,'0')},tre:/^(AM|PM) \d/,def:()=>[R('a1','a','x','나 지금 카페 왔는데'),R('a2','a','p',null,{n:1}),R('a3','me','x','나도 행복했어💚'),R('a4','a','q','이 말 너무 좋다🫶')],hit,pr,hint:'내 답장은 아티 메시지 하나에 3번까지예요. 내가 사진·동영상·음성·인용 답장을 보내는 화면은 실제 앱에서 확인하지 못해 아티 쪽 모양에 맞춰 그렸어요.'});
K.mix(V,2,'open','채팅방 들어가기·새 메시지 도착','채팅 목록, 안 읽은 숫자, 대화방|줄을 누르면 대화방이 옆에서 들어오거나, 새 메시지가 온 줄이 맨 위로 올라옴|채팅 목록|대화방·새 메시지',2,['lo','동작'],[
 ['','들어가기',2.600,[.6,1.600],t=>{const x=false,a=.7,k=x?1-S(t,a,.42,1):S(t,a,.42,1);push(k,()=>chats({r:{0:{p:x?0:pr(t,a),n:x?'':null}},nv:x?{n:1}:null}),()=>room({pb:x?pr(t,a):0}));x?hit(30,80,t,a):hit(180,160,t,a)}],
 ['x','나가기',2.600,[.6,1.600],t=>{const x=true,a=.7,k=x?1-S(t,a,.42,1):S(t,a,.42,1);push(k,()=>chats({r:{0:{p:x?0:pr(t,a),n:x?'':null}},nv:x?{n:1}:null}),()=>room({pb:x?pr(t,a):0}));x?hit(30,80,t,a):hit(180,160,t,a)}],
 ['n','새 메시지 도착',3.200,[.8,2.200],t=>{const a=.9,k=S(t,a,.5,.88),j=t>a;chats({r:{0:{dy:78*k},1:{dy:78*k},2:{dy:-156*k,s:j?T('김프롬 뭐 해? 나 지금 연습 끝!'):null,tm:j?T('방금'):null,n:j?'1':'',k:S(t,a+.2,.35,.5)}},nv:{n:j?4:3,nk:j?1+.25*Math.max(0,1-(t-a)/.3):1}})}]]);
K.mix(V,2,'menu','대화방 메뉴·배경 바꾸기','사진 모음, 알림, 애칭, 대화방 바탕|메뉴 판이 오른쪽에서 들어오거나, 대화방 바탕이 부드럽게 바뀜|대화방|메뉴 판·새 바탕',3,['mn','동작'],[
 ['','메뉴 열기',2.600,[1.300,2.200],t=>{const a=.6,k=S(t,a,.42,1),ap=seq(t,a+.12,.05);room({pm:pr(t,a)});if(k>.002){lb(()=>rr(0,0,393,852,0,`rgba(0,0,0,${(.36*c01(k)).toFixed(3)})`));G({dx:315*(1-k)},()=>{lb(()=>rr(78,0,320,852,0,W));AP(ap,0,()=>{av(0,235.500,122,36);tm(AR()[0][0],235.500,186,19,600,TX);tm(AR()[0][1]+' · ♥ '+AR()[0][3],235.500,208,13.500,400,SB)});const R=(i,y,s,e)=>AP(ap,i,()=>{tl(s,98,y+5.500,16,400,TX);e&&tr(e,350,y+5,14.500,400,SB);if(i!==3&&i!==5)lu(()=>q('chev',365,y,16,'#c9c9cf'))});R(1,252,T('사진·동영상'),'12');AP(ap,2,()=>[0,1,2].forEach(i=>ph(i,98+i*93,278,88,88,9)));R(3,396,T('메시지 알림'));AP(ap,3,()=>lu(()=>{rr(323,381,50,30,15,PK);cir(358,396,13,W)}));R(4,450,T('애칭'),MY());R(5,504,T('배경색'));AP(ap,5,()=>lu(()=>['#ffffff','#fff0f3','#eef3fb'].forEach((c,i)=>{if(!i)cir(285+i*37,504,17.500,null,PK,2);cir(285+i*37,504,14,c,'#dcdce2',1)})));R(6,558,T('아티 프로필'))})}hit(363,80,t,a)}],
 ['b','배경 바꾸기',3.600,[.8,2.700],t=>{const C=[[255,255,255],[255,240,243],[238,243,251]],p=E(t,.9,.35)+E(t,2.200,.35),i=Math.min(1,Math.floor(p)),f=p-i;room({bg:`rgb(${C[i].map((v,j)=>Math.round(lerp(v,C[i+1][j],f))).join(',')})`})}]]);
V(2,'copy','메시지 복사',2.800,'말풍선, 복사 단추, 알림 글|길게 누르면 복사 단추가 튀어나오고 누르면 알림이 나옴|대화방|복사 알림',2,t=>{const a=1.200,b=1.900,k=S(t,a,.3,.7)*(1-E(t,b+.05,.15)),R=room({}),y=(R[4]||620)-30;if(k>0)G({a:c01(k*1.500),s:.8+.2*k,x:104,y},()=>K.shade(18,4,'rgba(0,0,0,.16)',()=>lb(()=>rr(64,y-22,86,44,12,W))));if(k>0)G({a:c01(k*1.500)},()=>{ib('copy',86,y,17);tl(T('복사'),101,y+5.500,15,400,TX)});toast(IO(t,b+.1,2.900,.35),T('복사했어요'));touch(140,y+58,IO(t,a-.5,a+.1,.12));hit(107,y,t,b)},D([1.100,2.500]));
/* 예전에 따로 있던 모션: 이어서 목록에 들어 있으면 이 모션의 같은 내용으로 바꿈 */
const MV=(talk,o)=>['fr-chat-talk',Object.assign({talk},o)];
Object.assign(K.MOVE,{
 'fr-chat-bubble':o=>MV([o.m==='me'?R('b1','me','x','오늘은 푹 쉬어!!🥺'):R('b1','a','x','오늘 진짜 행복했어 김프롬 덕분이야')],{tty:'x'}),
 'fr-chat-burst':()=>MV([R('b1','a','x','김프롬!!'),R('b2','a','x','나 지금 카페 왔는데'),R('b3','a','x','여기 라테가 진짜 맛있어'),R('b4','a','p',null,{n:1})]),
 'fr-chat-send':()=>MV([R('b1','me','x','나도 행복했어💚')]),
 'fr-chat-new':()=>['fr-chat-open',{lo:'n'}],
 'fr-chat-open':o=>o.dir==='x'?['fr-chat-open',{lo:'x'}]:null,
 'fr-media-photo':()=>MV([R('b1','a','x','이거 봐 봐'),R('b2','a','p',null,{n:1})]),
 'fr-chat-voice':()=>MV([R('b2','a','d',null,{d:6})]),
 'fr-media-view':o=>o.dir==='x'?['fr-media-view',{vw:'x'}]:null,
 'fr-media-swipe':()=>['fr-media-view',{vw:'s'}],
 'fr-media-control':()=>['fr-media-video',{vd:'c'}],
 'fr-chat-limit':()=>MV([R('b1','me','x','고마워'),R('b2','me','x','오늘 최고였어'),R('b3','me','x','잘 자!'),R('b4','a','x','김프롬도 잘 자~')],{tty:'x'}),
 'fr-chat-quote':()=>MV([R('b1','a','q','이 말 너무 좋다🫶')]),
 'fr-chat-bg':()=>['fr-chat-menu',{mn:'b'}],
 'fr-media-zoom':()=>['fr-media-view',{vw:'z'}],
});
})();
