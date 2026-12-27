/* 01 홈·피드: 실행, 스크롤, 카테고리, 새로고침, 카드 열기, 미리보기, 더보기 메뉴, 구독 피드, 로딩 */
(function(){
const {O,clamp,lerp,E,Lin,S,IO,L,T,G,rr,cir,line,shade,txt,tw,touch,press}=K,{W,c01,opt,seg,cut}=SF,{RED,BLU,P,ui,bc,V,icon,logo,vd,thumb,ava,para,pill,top,chips,CH,card,skel,feed,tabbar,player,mini,dim,sheet,rows,menu,MOREV,toast,tp,bgp}=YT,PI=Math.PI;
/* 홈 화면: sc 스크롤, hd 상단 숨김(0~1), list 카드 순서, sk 스켈레톤, chip 고른 카테고리 */
const home=o=>{o=o||{};const sc=o.sc||0,hd=o.hd==null?c01(sc/140):o.hd;bgp();feed(148+(o.pull||0),sc,{list:o.list,sk:o.sk,t:o.t,co:o.co});top({y:79-hd*96,p:o.tpp,badge:o.badge});chips(108-hd*96,o.chip==null?0:o.chip,{});ui(()=>rr(0,0,393,54,0,P().bg));if(o.mini)mini(o.mini);if(o.tab!==0)tabbar(o.sel==null?0:o.sel,{p:o.tbp})};
/* 밀어 넣기 전환: 아래 화면은 왼쪽으로 조금, 위 화면은 오른쪽에서 */
const push=(k,a,b)=>{k=K.ts(k);G(K.bk(k,110),a);dim(k*.25);if(k>0)G(K.go(k,400),()=>{shade(18,0,'rgba(0,0,0,.2)',()=>rr(0,0,393,852,0,P().bg));b()})};
/* 탭 바꾸기: 앞 화면이 비치지 않게 바탕을 먼저 깔고 새 화면이 나타남 */
const swap=(k,a,b,dark)=>{if(k<=0)return a();ui(()=>rr(-2,-2,400,860,0,dark?'#000':P().bg));G({a:.45+.55*k},b)};
/* 구독 피드 */
const SC=()=>[L('전체','All'),L('오늘','Today'),L('동영상','Videos'),T('Shorts'),L('라이브','Live'),L('게시물','Posts'),L('시청하지 않음','Unwatched')];
const subs=o=>{o=o||{};const p=P();bgp();feed(212,o.sc||0,{list:[3,0,4,1,5,2],sk:o.sk,t:o.t});ui(()=>{rr(0,0,393,212,0,p.bg);logo(14,79,p.ink);[['cast',279],['bell',320],['search',361]].forEach(q=>icon(q[0],q[1],79,24,p.ink));
 [0,1,2,3,4].forEach(i=>{const x=36+i*68;ava(i,x,130,24);txt(cut(vd(i)[1],62,11,400),x,170,11,400,p.ink,'center');if(i%2===0)cir(x+20,110,4.500,BLU)});txt(L('전체','All'),372,135,14,600,BLU,'right');
 let x=12;SC().forEach((s,i)=>{const w=tw(s,13.500,600)+22;rr(x,180,w,28,8,i===(o.chip||0)?p.sel:p.chip);txt(s,x+w/2,199,13.500,600,i===(o.chip||0)?p.selt:p.ink,'center');x+=w+8})});tabbar(o.sel==null?3:o.sel,{})};
const subsList=o=>{o=o||{};const p=P();bgp();ui(()=>{[0,1,2,3,4,5,0,1].forEach((i,j)=>{const y=168+j*62-(o.sc||0);ava(i,40,y+20,20);txt(vd(i)[1],76,y+26,15,500,p.ink);if(j%3!==2)cir(370,y+20,4.500,BLU)});rr(0,0,393,154,0,p.bg);icon('back',24,79,24,p.ink);txt(L('모든 구독','All subscriptions'),56,85,18,700,p.ink);txt(L('관련성순','Most relevant'),20,138,14,600,p.ink);icon('down',30+tw(L('관련성순','Most relevant'),14,600),133,12,p.ink);txt(L('관리','Manage'),372,138,14,600,BLU,'right')});tabbar(3,{})};
Object.assign(YT,{home,push,swap,subs,subsList});











/* 홈 피드: 한 모션. 고른 동작에 따라 이어 그림 */
V(1,'yt_home_launch','홈 피드',3.200,'로고, 상단 막대, 카테고리, 카드, 탭 막대|로고가 잠깐 보임 → 회색 카드 자리 → 영상 카드가 차례로 나타남|흰 화면과 로고|홈 피드',2,t=>{switch((K.O.opt||{})['jn_yt_home_launch']){
case 'yt_home_scroll':{const up=!opt('sd'),a=S(t,.5,.9,1),b=S(t,1.900,.9,1),c=S(t,3.200,.9,1),sc=up?300*a+380*b-140*c:0,hd=up?c01(a*1.400)-c01(c*1.300)*.999:0;home({sc,hd:clamp(hd,0,1)});[.5,1.900].forEach(s=>touch(200,lerp(640,330,E(t,s-.1,.4)),IO(t,s-.2,s+.35,.12)));touch(200,lerp(330,560,E(t,3.100,.4)),IO(t,3,3.550,.12));break}
case 'yt_chip_filter':{const m=opt('cp'),to=m==='g'?2:m==='c'?4:m==='a'?0:1,fr=m==='a'?1:0,a=.7,k=E(t,a+.05,.2),sel=[0,0,0,0,0,0,0,0],ci=i=>i?i+1:0;sel[ci(fr)]=1-k;sel[ci(to)]=Math.max(sel[ci(to)],k);const L2=to===0?[0,1,2,3,4,5]:to===1?[2,0,5,3]:to===2?[4,1,0,3]:[1,3,5,0];
 const o=t<a+.1?{list:fr===0?[0,1,2,3]:[2,0,5,3]}:{list:L2,sk:t<a+.7?1:0,t,co:j=>{const q=K.en(S,t,a+.7,j*.06,.4,1);return{a:q}}};home(Object.assign(o,{chip:sel}));tp(chips.X[ci(to)]||100,124,t,a);break}
case 'yt_home_refresh':{const pl=78*E(t,.3,.6)*(1-E(t,1.100,.35))+58*(t>1.100&&t<2?1:0)*(1-E(t,1.850,.3)),nw=t>1.900;home({pull:pl,list:nw?[3,5,1,4,0,2]:[0,1,2,3],co:j=>nw?{a:K.en(S,t,1.900,j*.06,.4,1)}:{}});const k=c01(pl/50);if(k>0)ui(()=>G({a:k,s:k,x:196,y:180},()=>{shade(8,2,'rgba(0,0,0,.2)',()=>cir(196,180,18,P().sh));if(t<1.100){const g=K.c();g.save();g.strokeStyle=RED;g.lineWidth=2.600;g.beginPath();g.arc(196,180,9,-PI/2,-PI/2+PI*1.800*c01(pl/78));g.stroke();g.restore()}else YT.spin(196,180,9,t,RED,2.600)}));touch(196,lerp(300,390,E(t,.3,.6)),IO(t,.2,1.050,.12));break}
case 'yt_card_open':{const a=.7,k=S(t,a+.05,.5,.92),s=opt('fr')==='s';const y0=s?(YT.srch?0:148):148;
 if(k<1)G({a:1-c01(k*1.400)},()=>{if(s&&YT.results)YT.results({});else home({})});if(t>a){bc.v=k>.4?'#fff':0;G({a:c01(k*3)},()=>{ui(()=>{rr(0,lerp(y0,0,k),393,lerp(221,852,k),0,P().bg);rr(0,0,393,YT.VY+2,0,'#000')});G({dy:(1-k)*500},()=>YT.pinfo({i:s?3:0,rel:1}))});const y=lerp(s?YT.RY0||170:y0,YT.VY,k),w=s?lerp(160,393,k):393,h=s?lerp(90,221,k):221,x=s?lerp(14,0,k):0;thumb(s?3:0,x,y,w,h,s?lerp(8,0,k):0,{dur:0,ph:Math.max(0,t-a-.5)});YT.ctl({i:s?3:0,k:0,pos:.003+Math.max(0,t-a-.6)*.002,ld:t>a+.3&&t<a+.9,t})}else{G({s:1-.02*press(t,a-.1),x:196,y:260},()=>{});}tp(s?90:196,s?215:260,t,a);break}
case 'yt_preview':{const a=.9,on=E(t,a,.3),pr=c01((t-a)/2.600)*.25;home({co:j=>j===0?{ph:Math.max(0,t-a)}:{}});if(on>0)ui(()=>G({a:on},()=>{[['mute',336],['cc',372]].forEach(q=>{cir(q[1],176,17,'rgba(0,0,0,.6)');YT.icon(q[0],q[1],176,19,W)});const s=YT.tfmt(YT.dsec(0)*(1-pr)),w=tw(s,12,600)+10;rr(386-w,346,w,18,4,'rgba(0,0,0,.8)');txt(s,386-w/2,360,12,600,W,'center');rr(0,366,393,3,0,'rgba(255,255,255,.35)');rr(0,366,393*pr,3,0,RED)}));touch(200,lerp(600,520,E(t,.1,.5)),IO(t,0,.55,.12));break}
case 'yt_card_more':{const m=opt('mm'),a=.6,k=S(t,a+.05,.42,1),b=1.800,ri=m==='c'?6:5,out=m?S(t,b+.15,.38,1):0,kk=m?k-out:IO(t,a+.05,3.100,.42),gone=m&&t>b+.25,g2=gone?S(t,b+.3,.45,1):0;
 home({co:(j)=>j===0&&gone?{a:0}:j>0&&gone?{dy:-(CH-124)*g2}:{}});if(gone)ui(()=>{const p=P();G({a:c01(g2*2)},()=>{rr(12,160,369,100,12,p.chip);txt(m==='c'?L('이 채널의 동영상이 추천되지 않습니다','We won’t recommend this channel'):L('관심 없음으로 표시한 동영상입니다','Video removed'),28,196,14,500,p.ink);txt(L('실행취소','Undo'),28,234,14,600,BLU);if(m!=='c')txt(L('이유 알려주기','Tell us why'),364,234,14,600,BLU,'right')})});
 menu(kk,MOREV(),{hl:[0,0,0,0,0,m==='n'?press(t,b-.1):0,m==='c'?press(t,b-.1):0]});tp(378,393,t,a);if(m)tp(160,852-MOREV().length*52-44+26+ri*52+26,t,b);break}
case 'yt_subs_feed':{const a=.7,k=E(t,a+.05,.22);YT.swap(k,()=>home({sel:0,chip:[1-k,k,0,0,0,0,0,0]}),()=>subs({sk:t<a+.5?1:0,t}));tp(chips.X[1]||96,124,t,a);break}
case 'yt_subs_list':{const a=.7,k=S(t,a+.05,.45,1),sc=opt('sb')?0:160*S(t,1.800,.7,1);push(k,()=>subs({}),()=>subsList({sc}));tp(360,135,t,a);if(!opt('sb'))touch(200,lerp(620,460,E(t,1.700,.45)),IO(t,1.600,2.200,.12));break}
case 'yt_skeleton':{const m=opt('sk');if(m==='l'){bgp();for(let j=0;j<6;j++){const y=120+j*110,p=P(),k=.55+.45*Math.sin(t*5+j*.4);ui(()=>G({a:k},()=>{rr(14,y,160,90,8,p.sk);rr(186,y+6,180,14,4,p.sk);rr(186,y+28,120,12,4,p.sk);rr(186,y+48,90,12,4,p.sk)}))}}else home({sk:1,t});break}
default:{const sp=!opt('st'),a=sp?1:0,p=P();if(sp&&t<1.150){ui(()=>{rr(-2,-2,400,860,0,p.bg);G({a:E(t,.05,.3)-E(t,.85,.25),s:lerp(.92,1,E(t,0,.5)),x:196,y:426},()=>{rr(160,412,73,51,15,RED);const g=K.c();g.fillStyle='#fff';g.beginPath();g.moveTo(189,425);g.lineTo(209,437.500);g.lineTo(189,450);g.closePath();g.fill()})});return}
 const k=E(t,a+.050,.25);G({a:k},()=>home({sk:t<a+.75?1:0,t,co:(j)=>{const q=K.en(S,t,a+.75,j*.08,.45,1);return{a:q,dy:(1-q)*16}}}));}}},K.one('jn_yt_home_launch',['yt_home_launch','yt_home_scroll','yt_chip_filter','yt_home_refresh','yt_card_open','yt_preview','yt_card_more','yt_subs_feed','yt_subs_list','yt_skeleton'],[{parts:[1.150,2.200],opts:[seg('st','시작',[['','로고 화면부터'],['s','회색 자리부터']])]},
 {opts:[]},
 {parts:[.7,1.800],opts:[seg('cp','카테고리',[['','전체 → 음악'],['g','전체 → 게임'],['c','전체 → 요리'],['a','음악 → 전체']])]},
 {parts:[.3,1.900]},
 {parts:[.7,1.500],opts:[seg('fr','어디서',[['','홈 피드'],['s','검색 결과']])]},
 {parts:[.9,2.600]},
 {parts:[.6,1.700],opts:[seg('mm','고르기',[['','메뉴만 열고 닫기'],['n','관심 없음'],['c','채널 추천 안함']])]},
 {parts:[.7,1.600]},
 {parts:[.7,1.700],opts:[seg('sb','스크롤',[['','들어온 뒤 스크롤'],['n','스크롤 없음']])]},
 {opts:[seg('sk','모양',[['','홈 카드'],['l','작은 목록 (검색·재생목록)']])]}]));
K.acts('jn_yt_home_launch',[['yt_home_launch','앱 실행 → 홈 피드 등장'],['yt_home_scroll','추천 영상 목록 스크롤'],['yt_chip_filter','카테고리 필터 바꾸기'],['yt_home_refresh','당겨서 새로고침'],['yt_card_open','영상 카드 눌러 재생 화면 열기'],['yt_preview','스크롤을 멈추면 영상 미리보기'],['yt_card_more','영상 더보기 메뉴 · 관심 없음 · 채널 추천 안함'],['yt_subs_feed','구독 피드로 전환'],['yt_subs_list','구독 채널 전체 목록'],['yt_skeleton','영상 카드 로딩 자리 (반복)']],{'yt_home_launch':{dur:3.2,parts:[1.15,2.2],box:[393,852],spec:{"el":"로고, 상단 막대, 카테고리, 카드, 탭 막대","steps":"로고가 잠깐 보임 → 회색 카드 자리 → 영상 카드가 차례로 나타남","enter":"흰 화면과 로고","hold":"","exit":"홈 피드"},rl:null,ond:0,poster:null,k:["st:,s","yl:,ui,md","ld:,n"]},
'yt_home_scroll':{dur:4.5,parts:null,box:[393,852],spec:{"el":"홈 피드, 상단 막대","steps":"위로 밀어 올림 → 카드가 지나가고 상단 막대·카테고리가 숨음 → 다시 내리면 돌아옴","enter":"맨 위","hold":"","exit":"조금 내려간 피드"},rl:null,ond:0,poster:null,k:["yl:,ui,md","ld:,n"]},
'yt_chip_filter':{dur:2.8,parts:[0.7,1.8],box:[393,852],spec:{"el":"카테고리 칩, 피드","steps":"칩을 누름 → 검은 칩으로 바뀜 → 피드가 잠깐 회색 자리로 바뀐 뒤 새 영상이 나옴","enter":"전체","hold":"","exit":"고른 카테고리"},rl:null,ond:0,poster:null,k:["cp:,g,c,a","yl:,ui,md","ld:,n"]},
'yt_home_refresh':{dur:3.2,parts:[0.3,1.9],box:[393,852],spec:{"el":"홈 피드, 로딩 원","steps":"맨 위에서 아래로 당김 → 빨간 로딩 원이 돎 → 놓으면 새 카드로 바뀜","enter":"홈 피드","hold":"","exit":"새 피드"},rl:null,ond:0,poster:null,k:["yl:,ui,md","ld:,n"]},
'yt_card_open':{dur:2.6,parts:[0.7,1.5],box:[393,852],spec:{"el":"썸네일, 카드, 재생 화면","steps":"카드를 누름 → 썸네일이 위로 올라가 재생 화면이 됨 → 아래에 제목·채널 정보가 올라옴","enter":"홈(또는 검색 결과)","hold":"","exit":"재생 화면"},rl:null,ond:0,poster:null,k:["fr:,s","yl:,ui,md","ld:,n"]},
'yt_preview':{dur:3.6,parts:[0.9,2.6],box:[393,852],spec:{"el":"첫 카드 썸네일, 음소거·자막 버튼, 남은 시간, 빨간 진행 막대","steps":"피드를 멈춤 → 썸네일이 소리 없이 재생됨 → 진행 막대가 차고 남은 시간이 줄어듦","enter":"멈춘 썸네일","hold":"","exit":"미리보기 중"},rl:null,ond:0,poster:null,k:["yl:,ui,md","ld:,n"]},
'yt_card_more':{dur:3.8,parts:[0.6,1.7],box:[393,852],spec:{"el":"카드의 점 세 개, 아래 메뉴, 안내 칸","steps":"점 세 개를 누름 → 메뉴가 올라옴 → 고르면 메뉴가 내려가고 카드 자리에 안내와 실행취소가 나옴","enter":"홈 피드","hold":"","exit":"메뉴 또는 안내 칸"},rl:null,ond:0,poster:null,k:["mm:,n,c","yl:,ui,md","ld:,n"]},
'yt_subs_feed':{dur:2.8,parts:[0.7,1.6],box:[393,852],spec:{"el":"홈 위 구독 칩, 구독 채널 줄, 구독 피드","steps":"홈 위의 구독을 누름 → 검은 칩으로 바뀜 → 채널 사진 줄과 새 동영상이 나타남","enter":"홈","hold":"","exit":"구독 피드"},rl:null,ond:0,poster:null,k:["yl:,ui,md","ld:,n"]},
'yt_subs_list':{dur:2.8,parts:[0.7,1.7],box:[393,852],spec:{"el":"채널 사진 줄, 전체 버튼, 모든 구독 목록","steps":"\"전체\"를 누름 → 목록이 오른쪽에서 밀려 들어옴 → 위로 스크롤","enter":"구독 피드","hold":"","exit":"모든 구독"},rl:null,ond:0,poster:null,k:["sb:,n","yl:,ui,md","ld:,n"]},
'yt_skeleton':{dur:2.4,parts:null,box:[393,852],spec:{"el":"회색 카드 자리","steps":"불러오는 동안 회색 자리가 깜빡임","enter":"회색 자리","hold":"","exit":"회색 자리"},rl:null,ond:0,poster:null,k:["sk:,l","yl:,ui,md","ld:,n"]}});
})();
