/* 03 주간 (가로 화면) */
(function(){
const {O,clamp,lerp,E,Lin,S,IO,L,T,G,clip,rr,cir,line,grad,shade,txt,tw,ic,avatar,touch,press}=K,{mid,check,sw}=FID,{plate,ink,sub}=PH,{wbox,sep,mag}=MP,{W,GR,c01,cut,fit,q,ty,bk,tp,IOe,menu,mrow,mh:menuH,dim,alert2,KT}=SF,{RD,BL,Z,opt,la,le,lu,seg,F,V,S0,at,ND,NOW,en,mname,yname,wl,dlong,dsh,dmd,hm,span,CC4,CAL,FE,PPL,MEMO,evs,cb,ct,PC,LN,page,cov,bpl,rpl,RP,foot,CX,minf,mblk,month,mhead,wrow,mpos,erow,mlist,cell,hy,HH,evb,dbody,day,strip,num,chip,agenda,multi,year,ypos,week,WX,rot,hs,appi,fcol,wo,mof,dpick,dpos,wheel,REP,ALR,form,pick,detail,push,list,spin,cinfo,CO,CN}=CL,SY=59,up=(k,y)=>lerp(872,y==null?SY:y,k),kb=(k,l)=>{if(k>.01)lu(()=>G({dy:(1-c01(k))*350},()=>KY.kb(KT,{l:l||(en()?'en':'ko')})))};
const RB=[852,852],WB=[852,393],wk=(f)=>clip(0,0,852,393,55,f),isl=()=>K.sbar()&&lu(()=>rr(12,133,36,126,18,'#000'));
/* 주간 화면: 한 모션. 고른 동작에 따라 이어 그림 */
F(3,'calendar-month-to-week','주간 화면',RB,3,'아이폰 화면, 월간 달력, 주간 시간표|화면을 옆으로 돌림 → 월간이 옅어지고 가로 주간 시간표가 나타남 (돌아가기는 반대)|세로 월간 화면|가로 주간 화면',1,t=>{switch((K.O.opt||{})['jn_calendar-month-to-week']){
case 'calendar-week-to-day':{const x=opt('dir')==='x',k=x?S(t,.7,.7,.9):1-S(t,.7,.7,.9);rot(k,()=>day({}),()=>week({}));break}
case 'calendar-week-change':{const d=opt('wd')==='p'?-1:1,k=S(t,.7,.55,.96);wk(()=>{week({w:K.roll(t,d*k,d,1/0,-1/0,{pg:1,x:1,y:250})});isl()});touch(440-d*(170*E(t,.6,.35)-85),250,IO(t,.35,.95,.15));break}
case 'calendar-week-scroll':{const e=IOe(t,.5,.6)*.6+.4*E(t,1,1);wk(()=>{week({sc:K.roll(t,440*e,300,440,0,{y:240})});isl()});touch(440,320-190*IOe(t,.5,.6),IO(t,.3,1.050,.12));break}
case 'calendar-week-appear':{return wk(()=>{la(()=>rr(0,0,852,393,0,PC()));G({a:E(t,.1,.4)},()=>{S0.vis=[0,1,2,3,4].map(i=>c01(S(t,.5+i*.15,.45,.9)));week({})});isl()});break}
default:{const x=opt('dir')==='x',k=x?1-S(t,.7,.7,.9):S(t,.7,.7,.9);rot(k,()=>month({}),()=>week({}));}}},K.one('jn_calendar-month-to-week',['calendar-month-to-week','calendar-week-to-day','calendar-week-change','calendar-week-scroll','calendar-week-appear'],[{ly:1,parts:[.7,1.900],opts:[seg('dir','방향',[['','월간 → 주간'],['x','주간 → 월간']])]},
 {ly:1,parts:[.7,1.900],opts:[seg('dir','방향',[['','주간 → 일간'],['x','일간 → 주간']])]},
 {ly:1,parts:[.6,1.700],opts:[seg('wd','방향',[['','다음 주'],['p','이전 주']])]},
 {ly:1,parts:[.5,2.100]},
 {ly:1,parts:[1.400,2]}]));
K.acts('jn_calendar-month-to-week',[['calendar-month-to-week','월간 ↔ 주간 전환 (화면 돌리기)'],['calendar-week-to-day','주간 ↔ 일간 전환 (화면 돌리기)'],['calendar-week-change','이전 주·다음 주로 이동'],['calendar-week-scroll','주간 시간표 스크롤'],['calendar-week-appear','주간 시간표 등장']],{'calendar-month-to-week':{dur:3,parts:[0.7,1.9],box:[852,852],spec:{"el":"아이폰 화면, 월간 달력, 주간 시간표","steps":"화면을 옆으로 돌림 → 월간이 옅어지고 가로 주간 시간표가 나타남 (돌아가기는 반대)","enter":"세로 월간 화면","hold":"","exit":"가로 주간 화면"},rl:null,ond:0,poster:null,k:["dir:,x","ec:,#0a84ff,#34c759,#ffcc00,#af52de,#ff9500","ly:,grid,ev,ui"]},
'calendar-week-to-day':{dur:3,parts:[0.7,1.9],box:[852,852],spec:{"el":"아이폰 화면, 주간 시간표, 하루 시간표","steps":"화면을 세로로 돌림 → 주간이 옅어지고 하루 시간표가 나타남 (돌아가기는 반대)","enter":"가로 주간 화면","hold":"","exit":"세로 일간 화면"},rl:null,ond:0,poster:null,k:["dir:,x","ec:,#0a84ff,#34c759,#ffcc00,#af52de,#ff9500","ly:,grid,ev,ui"]},
'calendar-week-change':{dur:2.8,parts:[0.6,1.7],box:[852,393],spec:{"el":"요일과 날짜, 일정","steps":"옆으로 밀면 한 주가 통째로 넘어감","enter":"이번 주","hold":"","exit":"다음 주"},rl:null,ond:0,poster:null,k:["wd:,p","ec:,#0a84ff,#34c759,#ffcc00,#af52de,#ff9500","ly:,grid,ev,ui"]},
'calendar-week-scroll':{dur:3.2,parts:[0.5,2.1],box:[852,393],spec:{"el":"시간표, 일정 블록, 현재 시각 선","steps":"위로 밀면 오후 시간이 올라옴 → 미끄러지다 멈춤","enter":"오전 시간","hold":"","exit":"저녁 시간"},rl:null,ond:0,poster:null,k:["ec:,#0a84ff,#34c759,#ffcc00,#af52de,#ff9500","ly:,grid,ev,ui"]},
'calendar-week-appear':{dur:2.6,parts:[1.4,2],box:[852,393],spec:{"el":"요일과 날짜, 일정 블록","steps":"요일이 나타남 → 일정 블록이 하나씩 자리 잡음","enter":"빈 시간표","hold":"","exit":"주간 화면"},rl:null,ond:0,poster:null,k:["ec:,#0a84ff,#34c759,#ffcc00,#af52de,#ff9500","ly:,grid,ev,ui"]}});
})();
