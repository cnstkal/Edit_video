/* 03 미니 플레이어: 축소·등장, 밀어 닫기, 재생·일시정지, 닫기, 다시 확대, 탭 이동 중 재생 유지, 영상 바뀜 */
(function(){
const {O,clamp,lerp,E,Lin,S,IO,L,T,G,rr,cir,line,shade,txt,tw,touch,press}=K,{W,c01,opt,seg,cut}=SF,{RED,BLU,P,ui,bc,V,icon,vd,thumb,vframe,ctl,pinfo,MW,MH,MX,MY,mini,tabbar,tp}=YT;
/* k 0: 재생 화면, 1: 미니 플레이어 */
const shr=(t,k,o)=>{o=o||{};const i=o.i||0,p=P();YT.home({sel:o.sel||0,tab:1});const q=c01(k),x=lerp(0,MX,q),y=lerp(YT.VY,MY,k),w=lerp(393,MW,q),h=w*221/393,b=lerp(852,y+h,c01(k*1.5)),r=12*q;
 ui(()=>{G({a:1-c01(k*1.150)},()=>rr(0,0,393,y+2,0,'#000'));if(k<.67)rr(x,y,w,Math.max(h,b-y),r,p.bg)});
 if(k<.67)K.clip(x,y,w,Math.max(h,b-y),r,()=>ui(()=>G({a:1-c01(k*1.600),s:w/393,x,y:y+h},()=>G({dx:x},()=>pinfo({i,y:y+h,rel:1})))));
 ui(()=>{if(q>.05)shade(18*q,5,'rgba(0,0,0,.35)',()=>rr(x,y,w,h,r,'#000'))});vframe({i,x,y,w,h,r,ph:t});if(k>.8)mini({i,ph:t,pos:.32,dx:x-MX,dy:y-MY,u:c01((k-.8)/.2)});if(k<.08)ctl({i,k:o.ck||0,pos:.32});bc.v=k<.4?'#fff':0;if(k>.5)G({a:c01((k-.5)*3)},()=>tabbar(o.sel||0,{}))};
/* 미니 플레이어: 한 모션. 고른 동작에 따라 이어 그림 */
V(3,'yt_mini_enter','미니 플레이어',2.800,'영상, 미니 플레이어, 홈 화면|영상을 아래로 내림(또는 화살표) → 영상이 작아지며 오른쪽 아래에 떠 있는 작은 창이 됨 → 뒤로 홈 화면이 보임|재생 화면|미니 플레이어가 있는 홈',2,t=>{switch((K.O.opt||{})['jn_yt_mini_enter']){
case 'yt_mini_swipe':{const l=opt('ms')==='l',sg=l?-1:1,far=l?-(MX+MW+30):393-MX+30,a=.6,d=E(t,a,.4),f=S(t,a+.4,.4,1),bk=opt('mb')==='b'?S(t,2.050,.45,1):0,dx=(sg*110*d+(far-sg*110)*f)*(1-bk);YT.home({});mini({i:0,ph:t,pos:.3+t*.002,dx,hd:sg,hk:c01((f-.55)/.45)*(1-c01(bk*3))});tabbar(0,{});touch(MX+MW/2+sg*110*d,MY+MH/2,IO(t,a-.1,a+.45,.12));if(opt('mb')==='b')tp(l?14:380,MY+MH/2,t,2);break}
case 'yt_mini_play_pause':{const r=opt('mp')==='p',a=.7,s=E(t,a+.05,.2),st=r?t<a:t>a;YT.home({});mini({i:0,ph:st?Math.min(t,a):t,pp:r?1-s:s,ppp:press(t,a-.1),pos:.32});tabbar(0,{});tp(191,659,t,a);break}
case 'yt_mini_close':{const a=.7,k=S(t,a+.05,.35,1);YT.home({});mini({i:0,ph:Math.min(t,a),xp:press(t,a-.1),s:1-.2*k,a:1-k});tabbar(0,{});tp(359,659,t,a);break}
case 'yt_mini_expand':{const sw=opt('mx')==='u',a=.7,k=sw?E(t,a,.25)*.25+S(t,a+.25,.45,1)*.75:S(t,a+.05,.5,1);shr(t,1-k,{});if(sw)touch(196,lerp(715,330,E(t,a-.1,.45)),IO(t,a-.2,a+.35,.12));else tp(275,715,t,a);break}
case 'yt_mini_tabs':{const a=.8,b=2.300,s=t<a+.05?0:t<b+.05?1:2,sel=[0,3,4][s];if(s===0)YT.home({tab:0});else if(s===1)YT.subs({sel:3});else if(YT.you)YT.you({});mini({i:0,ph:t,pos:.3+t*.01});tabbar(sel,{p:[0,0,0,0,press(t,b-.1)]});tp(YT.chips.X[1]||96,124,t,a);tp(YT.TX(4),793,t,b);break}
case 'yt_mini_change':{const a=.9,k=E(t,a,.35);YT.home({});ui(()=>{});mini({i:k>.5?2:0,ph:t,j:2,jk:k,pos:k>.5?.01+(t-a)*.01:.99,a:1});tabbar(0,{});break}
default:{const m=opt('me'),a=.7;if(m==='u'){const k=S(t,a,.45,.9);YT.home({});if(k>0)G({dy:(1-k)*240},()=>mini({i:0,ph:t,pos:.02+t*.002}));tabbar(0,{});tp(196,260,t,a-.1);return}
 const d=m==='b'?S(t,a+.05,.5,1):m?0:E(t,a,.25)*.25+S(t,a+.25,.45,1)*.75;shr(t,d,{ck:m==='b'?1-E(t,a+.1,.1):0});if(m==='b')tp(24,78,t,a);else touch(196,lerp(160,560,E(t,a-.1,.45)),IO(t,a-.2,a+.35,.12));}}},K.one('jn_yt_mini_enter',['yt_mini_enter','yt_mini_swipe','yt_mini_play_pause','yt_mini_close','yt_mini_expand','yt_mini_tabs','yt_mini_change'],[{parts:[.7,1.700],opts:[seg('me','방법',[['','영상을 아래로 밀기'],['b','아래 화살표 버튼'],['u','미니 플레이어가 아래에서 올라옴']])]},
 {parts:[.6,1.600],opts:[seg('ms','방향',[['','오른쪽'],['l','왼쪽']]),seg('mb','끝',[['','숨기기까지'],['b','다시 꺼내기']])]},
 {parts:[.7,1.400],opts:[seg('mp','동작',[['','일시정지'],['p','재생']])]},
 {parts:[.7,1.200]},
 {parts:[.7,1.600],opts:[seg('mx','방법',[['','누르기'],['u','위로 밀기']])]},
 {parts:[.8,3.300]},
 {parts:[.9,1.600]}]));
K.acts('jn_yt_mini_enter',[['yt_mini_enter','재생 화면 → 미니 플레이어로 축소'],['yt_mini_swipe','미니 플레이어 옆으로 숨기기'],['yt_mini_play_pause','미니 플레이어 재생·일시정지'],['yt_mini_close','미니 플레이어 닫기 버튼'],['yt_mini_expand','미니 플레이어 다시 크게 (전체 재생 화면 복귀)'],['yt_mini_tabs','다른 탭으로 가도 미니 플레이어 재생 유지'],['yt_mini_change','미니 플레이어 영상 바뀜']],{'yt_mini_enter':{dur:2.8,parts:[0.7,1.7],box:[393,852],spec:{"el":"영상, 미니 플레이어, 홈 화면","steps":"영상을 아래로 내림(또는 화살표) → 영상이 작아지며 오른쪽 아래에 떠 있는 작은 창이 됨 → 뒤로 홈 화면이 보임","enter":"재생 화면","hold":"","exit":"미니 플레이어가 있는 홈"},rl:null,ond:0,poster:null,k:["me:,b,u","yl:,ui,md","ld:,n"]},
'yt_mini_swipe':{dur:3.2,parts:[0.6,1.6],box:[393,852],spec:{"el":"미니 플레이어, 옆 손잡이","steps":"작은 창을 옆으로 끌면 손을 따라 움직임 → 놓으면 화면 옆으로 숨고 손잡이만 남음 → (다시 꺼내기) 손잡이를 누르면 돌아옴","enter":"미니 플레이어","hold":"","exit":"손잡이만 보이는 홈(또는 다시 나온 미니 플레이어)"},rl:null,ond:0,poster:null,k:["ms:,l","mb:,b","yl:,ui,md","ld:,n"]},
'yt_mini_play_pause':{dur:2.2,parts:[0.7,1.4],box:[393,852],spec:{"el":"미니 플레이어, 재생 버튼","steps":"버튼을 누름 → 눌렸다 돌아오며 모양이 바뀜, 영상이 멈춤(또는 재생)","enter":"재생 중(멈춤)","hold":"","exit":"바뀐 상태"},rl:null,ond:0,poster:null,k:["mp:,p","yl:,ui,md","ld:,n"]},
'yt_mini_close':{dur:2.2,parts:[0.7,1.2],box:[393,852],spec:{"el":"미니 플레이어, 닫기(X)","steps":"오른쪽 위 X를 누름 → 미니 플레이어가 작아지며 사라짐","enter":"미니 플레이어","hold":"","exit":"홈"},rl:null,ond:0,poster:null,k:["yl:,ui,md","ld:,n"]},
'yt_mini_expand':{dur:2.6,parts:[0.7,1.6],box:[393,852],spec:{"el":"미니 플레이어, 영상, 재생 화면","steps":"미니 플레이어를 누름(또는 위로 밂) → 영상이 커지며 위로 올라가 재생 화면이 됨","enter":"미니 플레이어가 있는 홈","hold":"","exit":"재생 화면"},rl:null,ond:0,poster:null,k:["mx:,u","yl:,ui,md","ld:,n"]},
'yt_mini_tabs':{dur:4.2,parts:[0.8,3.3],box:[393,852],spec:{"el":"홈 위 구독 칩, 탭 막대, 미니 플레이어","steps":"구독 → 내 페이지를 차례로 누름 → 화면은 바뀌어도 미니 플레이어는 그 자리에서 계속 재생됨","enter":"홈 + 미니","hold":"","exit":"내 페이지 + 미니"},rl:null,ond:0,poster:null,k:["yl:,ui,md","ld:,n"]},
'yt_mini_change':{dur:2.6,parts:[0.9,1.6],box:[393,852],spec:{"el":"미니 플레이어 영상","steps":"영상이 끝나거나 다음 곡으로 넘어감 → 영상이 겹쳐 바뀌고 진행 줄이 처음부터 다시 참","enter":"첫 영상","hold":"","exit":"다음 영상"},rl:null,ond:0,poster:null,k:["yl:,ui,md","ld:,n"]}});
})();
