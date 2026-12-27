/* 06 미니 플레이어 */
(function(){
const {O,clamp,lerp,E,Lin,S,IO,L,T,G,slot,cover,clip,rr,cir,line,grad,shade,txt,tw,ic,touch,press}=K,{mid,check,sw}=FID,{plate,ink,sub}=PH,{rbt,sheet,box,wbox,sep,mag}=MP,{W,BL,GR,RD,c01,opt,lu,seg,cut,fit,q,menu,mrow,mh,dim,hs,alert2,IOe,cbt,tp,ty,bk,KT}=SF,{pp,skip,tm}=MU0,{la,F,V,bc,X,SG,art,arts,cols,bgd,bg,dark,cbtn,ttl,ctl,spin,player,tabx,TY,tabbar,mini,page,head,row,PL,bcard,sq,home,detail,push,chip,W6,W2,PK}=MU,pgl=MU.pgl,PI=Math.PI;
const MK=()=>opt('mk')?1:0,MKO=seg('mk','모양',[['','넓은 모양'],['k','탭 막대 옆 작은 모양']]),bgo=seg('bk','배경',[['','투명'],['h','홈 화면']]);
const base=()=>{if(opt('bk')){home({sc:MK()?300:0});tabbar({k:MK()})}else bc.v='none'};
/* 미니 플레이어: 한 모션. 고른 동작에 따라 이어 그림 */
V(6,'music_mini_track','미니 플레이어',3,'미니 플레이어, 표지, 제목, 가수|다음 버튼을 누르거나 옆으로 밀면 표지와 글이 함께 밀려나고 새 곡이 들어옴|첫 번째 곡|바뀐 곡',2,t=>{switch((K.O.opt||{})['jn_music_mini_track']){
case 'music_mini_play_pause':{const k=MK(),a=.8,s=S(t,a+.050,.35,.8),x=lerp(18,76,k),w=lerp(357,236,k);base();mini({k,on:opt('mp')?s:1-s,pp:press(t,a-.1)});tp(x+w-70,lerp(738,TY,k),t,a);break}
case 'music_mini_enter_full':{const a=.7,k=S(t,a+.2,.5,.76);home({sc:220,pr:10,p:press(t,a-.15)});if(k>0)mini({i:3,a:c01(k*2),dy:(1-k)*76,load:t<a+1?t:0,on:1});tabbar({});tp(100,400,t,a);break}
default:{const m=opt('mt'),k=MK(),a=.8,b=S(t,m?1.050:a+.050,.48,.92),g=m?.35*IOe(t,.45,.6):0,v=m?Math.max(g,lerp(.35,1,b)*(t>1.050?1:0)):b,d=m==='p'?-1:1;base();mini({k,i:m==='p'?1:0,j:m==='p'?0:1,m:d*c01(v),nx:m?0:c01(b),on:1});const x=lerp(18,76,k),w=lerp(357,236,k),y=lerp(738,TY,k);if(m)touch(x+w*.45-d*110*IOe(t,.45,.6),y,IO(t,.25,1.050,.12));else tp(x+w-30,y,t,a);}}},K.one('jn_music_mini_track',['music_mini_track','music_mini_play_pause','music_mini_enter_full'],[{parts:[.7,1.700],opts:[seg('mt','방법',[['','다음 버튼'],['n','왼쪽으로 밀기 (다음)'],['p','오른쪽으로 밀기 (이전)']]),MKO,bgo]},
 {parts:[.7,1.400],opts:[seg('mp','동작',[['','일시정지'],['p','재생']]),MKO,bgo]},
 {parts:[.7,2]}]));
K.acts('jn_music_mini_track',[['music_mini_track','미니 플레이어에서 곡 바꾸기'],['music_mini_play_pause','미니 플레이어 재생·일시정지'],['music_mini_enter_full','홈에서 곡 재생 → 미니 플레이어 등장']],{'music_mini_track':{dur:3,parts:[0.7,1.7],box:[393,852],spec:{"el":"미니 플레이어, 표지, 제목, 가수","steps":"다음 버튼을 누르거나 옆으로 밀면 표지와 글이 함께 밀려나고 새 곡이 들어옴","enter":"첫 번째 곡","hold":"","exit":"바뀐 곡"},rl:null,ond:0,poster:null,k:["mt:,n,p","mk:,k","bk:,h","ly:,art,ui"]},
'music_mini_play_pause':{dur:2.4,parts:[0.7,1.4],box:[393,852],spec:{"el":"미니 플레이어, 재생 버튼","steps":"버튼을 누름 → 눌렸다 돌아오며 모양이 바뀜","enter":"바뀌기 전","hold":"","exit":"바뀐 상태"},rl:null,ond:0,poster:null,k:["mp:,p","mk:,k","bk:,h","ly:,art,ui"]},
'music_mini_enter_full':{dur:3.2,parts:[0.7,2],box:[393,852],spec:{"el":"최근 재생 표지, 미니 플레이어, 탭 막대","steps":"표지를 누름 → 미니 플레이어가 아래에서 튀어 올라옴 → 재생 중으로 바뀜","enter":"홈 화면","hold":"","exit":"미니 플레이어가 있는 홈"},rl:null,ond:0,poster:null,k:["ly:,art,ui"]}});
})();
