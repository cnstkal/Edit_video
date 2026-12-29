precision highp float;
uniform vec2 R;uniform float T;
uniform vec3 cam,look;uniform float roll,fov;
uniform vec3 hd;      // 머리 좌우·끄덕·갸웃
uniform float eyeO,wink,smile,open_,gx,gy;
uniform float jw,eyeS,lipF; // 턱 너비, 눈 크기, 입술
uniform int hs;       // 머리 모양
uniform vec3 hc,sk,lc,cl,cl2;uniform int ct;
uniform int bgk;uniform vec3 bgc;
uniform vec3 L1p,L1c,L2p,L2c,amb;uniform float acc;
uniform vec4 h1;uniform vec4 h1r;uniform vec4 h2;uniform vec4 h2r; // 손: 자리+켜짐, 회전+모양
uniform float gls;
#define S(a,b,x) smoothstep(a,b,x)
float h11(float n){return fract(sin(n*127.1)*43758.5453);}
float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h11(i),h11(i+1.),f);}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
float ell(vec3 p,vec3 r){float a=length(p/r),b=length(p/(r*r));return a*(a-1.)/b;}
float cap(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 q=p-a,d=b-a;float h=clamp(dot(q,d)/dot(d,d),0.,1.);return length(q-d*h)-mix(r1,r2,h);}
float rbx(vec3 p,vec3 b,float r){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1,0,0,0,c,s,0,-s,c);}
mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0,-s,0,1,0,s,0,c);}
mat3 rz(float a){float c=cos(a),s=sin(a);return mat3(c,s,0,-s,c,0,0,0,1);}
mat3 HM,HA,HB;
const vec3 EC=vec3(.295,-.01,.585);
vec2 eyeUV(vec3 p,float sd){vec3 v=normalize(p-vec3(EC.x*sd,EC.yz));return vec2(v.x*sd,v.y);}
// 눈 구멍: 0보다 크면 열린 곳
float eyeOp(vec2 e,float o){float u=(e.x-.02)/.70;float w=max(0.,1.-u*u);float up=(.29+.13*eyeS)*o*pow(w,.55),dn=(-.17-.05*eyeS)*o*pow(w,.7)-.02*(1.-o)*w;float tl=.015*u;return min(min(up+tl-e.y,e.y-dn-tl),.35*(1.-abs(u)));}
float lipY(float x){return -.50+smile*1.5*x*x-smile*.03;}
// 입술 자리: x 윗입술, y 아랫입술, z 벌어진 곳 (0보다 크면 안쪽)
vec3 lipM(vec3 p){float x=abs(p.x),y=p.y-lipY(x),g=open_*.055*max(0.,1.-x*x*28.);float w=.165+.06*smile;
 float u=1.-length(vec2(x/w,(y-g-.020*lipF+.012*S(.05,.0,x))/(.034*lipF)));float l=1.-length(vec2(x/(w*.86),(y+g+.026*lipF)/(.042*lipF)));
 float o=open_>.02?1.-length(vec2(x/(w*.80),y/(g+.004))):-1.;return vec3(u,l,o);}
float headD(vec3 p,out float m){vec3 q=vec3(abs(p.x),p.yz);m=1.;
 float d=ell(p-vec3(0,.28,-.12),vec3(.80,.93,.92));
 d=smin(d,ell(p-vec3(0,-.33,.06),vec3(.60*jw,.67,.62)),.36);
 d=smin(d,ell(p-vec3(0,-.80,.36),vec3(.20,.17,.20)),.42);
 d=smin(d,ell(q-vec3(.31,-.27,.45),vec3(.27,.30,.25)),.40);
 d=smax(d,-ell(q-vec3(.32,.06,.95),vec3(.25,.13,.17)),.2);
 float nz=cap(p,vec3(0,.10,.70),vec3(0,-.19,.86),.04,.05);nz=smin(nz,length(p-vec3(0,-.225,.87))-.064,.06);nz=smin(nz,ell(q-vec3(.068,-.24,.82),vec3(.046,.042,.06)),.045);
 d=smin(d,nz,.1);
 vec3 lp=lipM(p);float lb=max(lp.x,lp.y);if(p.z>.2){d-=.034*S(0.,.75,lb)*S(.9,.5,p.y+1.);d+=.010*exp(-pow((p.y-lipY(q.x))/.010,2.))*S(.24,.14,q.x)*step(open_,.02);d+=.10*S(.0,.35,lp.z);if(lb>0.)m=2.;if(lp.z>0.)m=8.;}
 // 귀
 d=smin(d,ell(q-vec3(.80,-.02,-.08),vec3(.07,.19,.12)),.05);
 return d;}
vec2 hand(vec3 p,mat3 M,vec4 h,vec4 r){vec3 q=M*(p-h.xyz)/.92;float ds=length(q-vec3(0,.2,0))-1.1;if(ds>.3)return vec2(ds,9.);
 float d=rbx(q-vec3(0,-.02,0),vec3(.17,.19,.035),.075);
 d=smin(d,cap(q,vec3(0,-.25,0),vec3(.0,-1.5,-.15),.14,.19),.12);
 float a=.11;
 // 검지·중지
 vec3 b1=vec3(-.12,.22,0),b2=vec3(.02,.24,0);
 d=smin(d,cap(q,b1,b1+vec3(-.13,.30,.02),.062,.057),.04);d=smin(d,cap(q,b1+vec3(-.13,.30,.02),b1+vec3(-.21,.53,.0),.057,.046),.02);
 d=smin(d,cap(q,b2,b2+vec3(.06,.34,.02),.064,.058),.04);d=smin(d,cap(q,b2+vec3(.06,.34,.02),b2+vec3(.085,.59,.0),.058,.047),.02);
 // 접은 손가락
 for(int i=0;i<2;i++){float f=float(i);vec3 b=vec3(.12+.095*f,.20-.05*f,.03);d=smin(d,cap(q,b,b+vec3(.0,.06,.12),.06,.058),.025);d=smin(d,cap(q,b+vec3(0,.06,.12),b+vec3(-.03,-.16,.15),.058,.05),.015);}
 d=smin(d,cap(q,vec3(-.17,-.12,.03),vec3(-.12,.03,.15),.066,.058),.05);d=smin(d,cap(q,vec3(-.12,.03,.15),vec3(.10,.06,.19),.056,.048),.02);
 return vec2(d*.92,3.);}
float hairD(vec3 p,vec3 wp){vec3 q=vec3(abs(p.x),p.yz);float a=atan(p.x,p.z+.15);
 float st=(n1(a*26.+n1(p.y*2.)*1.5)-.5)*.024+(n1(a*70.+p.y*1.2)-.5)*.010;
 float sh=ell(p-vec3(0,.29,-.14),hs==3?vec3(.845,.975,.965):vec3(.92,1.,1.03))-st*(hs==3?.45:1.);
 bool man=hs==4||hs==6;
 // 얼굴 창
 float fr;float jag=(n1(p.x*15.+3.)-.5)*.10+(n1(p.x*37.)-.5)*.05;
 if(hs==0)fr=.20+jag*.7-.10*q.x*q.x;                       // 일자 앞머리
 else if(hs==1)fr=.42-.42*(p.x+.35)+jag*1.6;               // 옆으로 넘긴 샤기
 else if(hs==2)fr=.78-1.5*q.x*q.x*.6-.9*q.x*.35+jag*.3;     // 가운데 가르마
 else if(hs==3)fr=.60-.30*q.x*q.x+.03*jag;                        // 올백(묶음)
 else if(hs==4)fr=.30+jag*2.4+.22*p.x;                    // 남자 샤기
 else if(hs==5)fr=.36+.42*(p.x-.30)+jag*1.4;
 else fr=.52+jag*2.;
 float wx=man?.76:.57+(hs==3?.19:0.);
 float ww=max(q.x-wx-.10*S(.3,-.9,p.y)*(man?0.:-.6)+jag*.12,p.y-fr);ww=max(ww,-(p.z-.02));
 sh=smax(sh,-ww,.05);
 if(man)sh=smax(sh,-(p.y+.45+jag+.35*S(.1,-.4,p.z)*-.8),.05);
 else if(hs!=3){vec3 op=p;float dk=S(-.15,-1.0,p.y);p=mix(p,wp,dk);q=vec3(abs(p.x),p.yz); // 긴 머리: 아래쪽은 고개를 따라가지 않고 늘어진다
  float len=(hs==5)?-1.15:-2.4;float w=.09*sin(p.y*2.6+1.)*(hs==2?1.:.35);
  vec3 s=vec3(q.x-.77-.05*S(-.2,-1.2,p.y)+w*.4,p.y-(len+.35)*.5,p.z+.12-.25*S(-.5,-1.4,p.y));
  float hl=(.35-len)*.5;float sl=rbx(s,vec3(.055,hl,.42),.10)-st*1.6;sh=smin(sh,sl*.9,.34);
  // 등 뒤
  sh=smin(sh,rbx(p-vec3(0,(len+.3)*.5,-.52),vec3(.72,hl,.16),.14)-st,.2);
  p=op;q=vec3(abs(p.x),p.yz); // 옆머리 가닥
  float k=cap(q,vec3(.56,.60,.50),vec3(.62+.03*n1(p.x*9.),-.62,.46),.045,.018);sh=smin(sh,k-st*.5,.05);
 }else{sh=smin(sh,cap(q,vec3(.60,.55,.42),vec3(.71+.03*sin(p.y*6.),-.5,.40),.03,.008),.04);
  sh=smin(sh,ell(p-vec3(.0,1.42,-.30),vec3(.36,.33,.34))-st*2.,.10);}
 return sh*.8;}
float bodyD(vec3 p,out float m){m=4.;vec3 q=vec3(abs(p.x),p.yz);
 float nk=cap(p,vec3(0,-.6,-.22),vec3(0,-1.7,-.38),.33,.38);
 float tr=smin(cap(q,vec3(.0,-1.95,-.42),vec3(1.02,-2.18,-.45),.30,.27),ell(p-vec3(0,-3.0,-.35),vec3(1.15,1.35,.56)),.35);
 tr=smin(tr,cap(q,vec3(1.08,-2.22,-.45),vec3(1.35,-3.6,-.25),.27,.25),.15);
 float neckl=length((p-vec3(0,-1.62,-.05)).xy*vec2(1.,ct==1?.8:1.05))-(ct==1?.52:.46);
 float cloth=tr-.03;cloth=smax(cloth,-max(neckl,-.4-p.z),.03);
 if(ct==2){float hd=abs(length((p-vec3(0,-1.72,-.42)).xz*vec2(1.,1.1))-.56)-.10;hd=max(hd,abs(p.y+1.66+p.z*.25)-.14)-.05;cloth=smin(cloth,hd*.8,.08);}
 float d=smin(nk,tr,.22);if(cloth<d){d=cloth;m=5.;}else m=1.5;return d;}
vec3 toH(vec3 p){return HM*p;}
// 1 살, 2 입술, 3 손, 5 옷, 6 머리카락, 7 눈알, 8 이
vec2 map(vec3 p){vec3 h=toH(p);float m;float d=headD(h,m);
 for(int i=0;i<2;i++){float sd=i==0?1.:-1.;vec3 c=vec3(EC.x*sd,EC.yz);float o=eyeO*(sd>0.?1.-wink:1.);
  float b=length(h-c)-.215;if(b<.25){float lid=length(h-c)-.226;vec2 e=eyeUV(h,sd);float op=eyeOp(e,max(o,.001))*.22;if(h.z<EC.z)op=-1.;
   float hole=max(length(h-c)-.40,-op);d=smin(d,lid,.09);d=smax(d,-hole,.012);if(b<d){d=b;m=7.;}}else if(b<d){d=b;m=7.;}}
 float hr=hairD(h,p);if(hr<d){d=hr;m=6.;}
 float bm;float b=bodyD(p,bm);if(b<d){if(m==1.&&bm==1.5)d=smin(d,b,.1);d=b;m=bm;}
 if(h1.w>.5){vec2 r=hand(p,HA,h1,h1r);if(r.x<d){d=r.x;m=3.;}}
 if(h2.w>.5){vec2 r=hand(p,HB,h2,h2r);if(r.x<d){d=r.x;m=3.;}}
 if(gls>.5){vec3 g=vec3(abs(h.x)-.33,h.y-.0,h.z-.90+abs(h.x)*.22);float f=abs(rbx(vec3(g.xy,0.),vec3(.17,.10,0.),.05))-.012;f=max(f,abs(g.z)-.018);f=min(f,cap(vec3(abs(h.x),h.yz),vec3(0,.04,.93),vec3(.11,.03,.90),.013,.013));if(f<d){d=f;m=9.;}}
 return vec2(d,m);}
vec3 nrm(vec3 p,float e){vec2 k=vec2(1,-1);return normalize(k.xyy*map(p+k.xyy*e).x+k.yyx*map(p+k.yyx*e).x+k.yxy*map(p+k.yxy*e).x+k.xxx*map(p+k.xxx*e).x);}
float shd(vec3 p,vec3 l,float mx){float r=1.,t=.05;for(int i=0;i<26;i++){float d=map(p+l*t).x;r=min(r,7.*d/t);t+=clamp(d,.03,.25);if(r<.01||t>mx)break;}return clamp(r,0.,1.);}
float ao(vec3 p,vec3 n){float a=0.,s=1.;for(int i=1;i<5;i++){float h=.05*float(i)*float(i)*.6+.02;a+=(h-map(p+n*h).x)*s;s*=.7;}return clamp(1.-1.4*a,0.,1.);}
vec3 bgCol(vec3 ro,vec3 rd,out vec3 pos){float t=(-3.6-ro.z)/rd.z;if(rd.z>=-.02)t=60.;vec3 p=ro+rd*t;vec3 c=bgc;vec2 u=p.xy;
 float yy=(ro.y+4.5)/-rd.y; // 바닥
 float top=(3.9-ro.y)/rd.y;
 if(rd.y>0.&&top<t){p=ro+rd*top;pos=p;c=vec3(.75,.74,.70)*(.92+.08*S(.0,.03,abs(fract(p.x*.45)-.5)));float lb=max(abs(p.x-.6)-1.1,abs(p.z+.6)-.55);return lb<0.?vec3(3.5):c;}
 pos=p;
 if(bgk==0){ // 꽃무늬 벽지 방 + 선반
  vec2 g=u*1.35;vec2 id=floor(g),f=fract(g)-.5;f+=(vec2(h21(id),h21(id+7.))-.5)*.35;float r=length(f),an=atan(f.y,f.x);c=mix(c,c*vec3(1.05,.72,.72),S(.02,-.01,r-.13-.05*cos(an*5.)));c*=.97+.05*step(.5,fract(u.x*1.35));
  if(abs(u.x+2.9)<1.05){float s=u.y-.55;if(abs(s)<.05)c=vec3(.42,.27,.15);else if(s>.05&&s<.75){float b=floor(u.x*7.);if(s<.45+.28*h11(b))c=.25+.65*vec3(h11(b+1.),h11(b+2.),h11(b+3.));}}
  if(abs(u.x-2.75)<.75&&abs(u.y-.9)<1.05){vec2 v=vec2(u.x-2.75,u.y-.9);c=vec3(.88);if(max(abs(v.x)/.68,abs(v.y)/.98)<1.){c=mix(vec3(.25,.45,.8),vec3(.95,.6,.7),S(-1.,1.,v.y));c=mix(c,vec3(.1,.08,.09),S(.02,0.,length(v-vec2(0,.25))-.32));c=mix(c,vec3(.95,.78,.68),S(.02,0.,length((v-vec2(0,.15))*vec2(1.15,1.))-.22));c=mix(c,vec3(.9,.9,.95),S(.02,0.,max(abs(v.x)-.42,v.y+.12)));}}
 }else if(bgk==1){ // 흰 벽과 문
  c=bgc*(.96+.05*ns(u*3.));if(u.x>1.3&&u.x<3.4){c=vec3(.62,.42,.25)*(.85+.2*ns(vec2(u.x*22.,u.y*1.2)));float e=min(u.x-1.3,3.4-u.x);if(e<.13)c=vec3(.45,.28,.16);if(max(abs(u.x-2.35)-.62,abs(u.y-1.2)-.95)<0.&&max(abs(u.x-2.35)-.56,abs(u.y-1.2)-.89)>0.)c*=.6;if(length(u-vec2(1.62,-1.))<.1)c=vec3(.85,.75,.4);}
  if(u.x<-1.7&&u.y>.3&&u.y<2.3&&u.x>-3.6){c=vec3(.93);if(u.y>1.95)c=vec3(.8,.2,.2);else{vec2 g=vec2((u.x+3.6)*3.6,(u.y-.35)*3.6);vec2 f=fract(g);if(max(abs(f.x-.5),abs(f.y-.5))<.22&&ns(floor(g)*3.)>.2)c=vec3(.35);}}
 }else if(bgk==2){ // PC방: 어두운 칸막이와 모니터
  c=vec3(.05,.055,.075);float b=mod(u.x+1.4,2.6)-1.3;if(u.y<.2&&u.y>.05)c=vec3(.16,.13,.10);vec2 v=vec2(b,u.y-.85);float s=max(abs(v.x)-.62,abs(v.y)-.47);if(s<.1)c=vec3(.33,.32,.28);if(s<0.){float i=floor((u.x+1.4)/2.6);c=mix(vec3(.10,.35,.75),vec3(.15,.55,.25),step(.5,h11(i+4.)))*1.5;c+=.7*S(.6,.8,ns(v*7.+i*9.));}
 }else if(bgk==3){ // 커튼
  float w=sin(u.x*7.+sin(u.y*.7)*.6);c=bgc*(.62+.38*w*w*.8+.1*ns(u*vec2(12.,1.)));if(abs(u.y-3.1)<.08)c=vec3(.5,.35,.2);
 }else{ // 노래방·불 끈 방
  c=bgc*(.25+.15*ns(u*2.));float l=length(u-vec2(-2.2,1.5));c+=vec3(.9,.45,.15)*exp(-l*l*1.6)*.9;}
 return c;}
void main(){vec2 uv=(gl_FragCoord.xy*2.-R)/R.y;
 HM=rz(-hd.z)*rx(-hd.y)*ry(-hd.x);HA=rz(-h1r.z)*rx(-h1r.y)*ry(-h1r.x);HB=rz(-h2r.z)*rx(-h2r.y)*ry(-h2r.x);
 vec3 f=normalize(look-cam),r=normalize(cross(f,vec3(0,1,0)));r=normalize(r*cos(roll)+cross(r,f)*sin(roll));vec3 u=cross(r,f);
 vec3 rd=normalize(f*fov+uv.x*r+uv.y*u);float t=1.,m=0.,d;bool hit=false;
 for(int i=0;i<130;i++){vec2 s=map(cam+rd*t);d=s.x;m=s.y;if(d<.0025*t*.4){hit=true;break;}t+=d*.75;if(t>9.)break;}
 vec3 col;vec3 p=cam+rd*t;
 if(!hit){vec3 bp;vec3 al=bgCol(cam,rd,bp);float d1=length(L1p-bp),d2=length(L2p-bp);col=al*(amb*1.3+L1c*1.1/(1.+d1*d1*.14)*.8+L2c*.9/(1.+d2*d2*.10)*.8);if(bgk==2)col+=al*al*.6;
  // 사람 그림자가 벽에 붙는 느낌
 }else{vec3 n=nrm(p,m==6.?.006:.004);vec3 h=toH(p);vec3 al=sk;float sp=.10,gl=18.,sss=.0;
  if(m<3.5){sss=1.;
   if(m==1.){vec2 q=vec2(abs(h.x),h.y);if(h.y>.1)al=mix(al,hc*1.3,.75*S(hs==3?.13:.05,.0,hairD(h,p)));
    // 볼터치
    al=mix(al,al*vec3(1.05,.74,.72),.45*exp(-dot((q-vec2(.42,-.25))*vec2(3.2,4.),(q-vec2(.42,-.25))*vec2(3.2,4.)))*S(.2,.5,h.z));
    al=mix(al,al*vec3(1.,.82,.79),.3*exp(-dot(vec2(h.x,h.y+.24)*7.,vec2(h.x,h.y+.24)*7.)));
    // 눈썹
    float ex=q.x,by=.285+.045*S(.12,.42,ex)-.09*S(.42,.62,ex);float bw=.027*S(.11,.22,ex)*S(.62,.44,ex);float b=S(bw+.016,bw-.012,abs(h.y-by))*step(.35,h.z)*step(.001,bw);al=mix(al,hc*1.5+.05,b*.72*(.7+.3*n1(h.x*90.+h.y*40.)));
    for(int i=0;i<2;i++){float sd=i==0?1.:-1.;if(h.x*sd<0.)continue;float o=eyeO*(sd>0.?1.-wink:1.);vec3 c=vec3(EC.x*sd,EC.yz);float dd=length(h-c);if(dd<.33&&h.z>EC.z){vec2 e=eyeUV(h,sd);float op=eyeOp(e,max(o,.001));float u=(e.x-.02)/.70;
      float upl=S(-.085,-.01,op)*S(-.12,.03,e.y+.10*(1.-o))*S(1.25,.9,abs(u));al=mix(al,vec3(.035,.025,.03),upl*.93);
      al=mix(al,al*vec3(.86,.66,.62),.55*S(-.30,-.06,op)*S(0.,.2,e.y)*(1.-upl));
      al=mix(al,al*vec3(.72,.55,.52),.6*S(.03,.0,abs(op+.15))*S(.1,.2,e.y)); // 쌍꺼풀
      al=mix(al,al*vec3(.75,.55,.5),.5*S(-.05,-.0,op)*step(e.y,0.));}}
    // 콧구멍·입꼬리
    al*=1.-.75*S(.026,.010,length((vec3(q.x,h.yz)-vec3(.042,-.275,.87))*vec3(1.,1.5,.35)));
   }
   if(m==2.){al=lc;sp=.35;gl=30.;float cr=abs(h.y+.49-smile*1.5*h.x*h.x+smile*.03);if(open_<.02)al*=1.-.65*S(.018,.002,cr);}
   if(m==3.){al=sk*vec3(1.,.95,.93);}
  }else if(m==5.){al=cl;sp=.02;float s=0.;if(ct==0)s=step(.5,fract(p.y*3.2+.1*sin(p.x*3.)));if(ct==1)s=S(.02,0.,abs(length(vec2(p.x,p.y+2.75))-.0)-.34);if(ct==3)s=step(.86,fract(p.x*3.))+step(.86,fract(p.y*3.));al=mix(cl,cl2,clamp(s,0.,1.));al*=.88+.18*ns(p.xy*vec2(3.,5.)+p.z*4.);}
  else if(m==6.){al=hc*(.85+.3*n1(atan(h.x,h.z+.15)*60.+h.y));sp=.0;}
  else if(m==7.){float sd=sign(h.x);vec3 c=vec3(EC.x*sd,EC.yz),v=normalize(h-c);vec3 g=normalize(vec3(gx-sd*.04,gy,1.));float a=length(v-g*dot(v,g));if(dot(v,g)<0.)a=9.;al=vec3(.90,.86,.86);al=mix(al,vec3(.02),S(.53,.48,a));al=mix(al,vec3(.07,.035,.022)*(1.+.8*n1(atan(v.y,v.x)*20.)),S(.48,.42,a));al=mix(al,vec3(.012),S(.30,.24,a));vec2 e=eyeUV(h,sd);float o=eyeO*(sd>0.?1.-wink:1.);al*=mix(.35,1.,S(.0,.16,eyeOp(e,o)-(e.y<0.?-.1:0.)));sp=.9;gl=260.;}
  else if(m==8.){vec3 q=lipM(h);float y=h.y-lipY(abs(h.x));al=y>-.012*open_-.01?vec3(.90,.88,.82)*(.75+.25*S(.0,.3,q.z)):vec3(.30,.07,.07);}
  else if(m==9.){al=vec3(.03);sp=.5;gl=40.;}
  float a=ao(p,n);vec3 v=-rd;col=al*amb*(.55+.45*n.y)*a;
  for(int i=0;i<2;i++){vec3 lp=i==0?L1p:L2p,lc_=i==0?L1c:L2c;vec3 l=lp-p;float D=length(l);l/=D;float nl=dot(n,l);float w=max(nl,0.);float sh=nl>0.?shd(p+n*.02,l,min(D,4.5)):0.;
   vec3 df=vec3(w*sh);if(sss>.5)df=mix(df,vec3(1.,.42,.28)*max(0.,(nl+.35)/1.35),.22)+vec3(.05,.012,.005)*sh;
   vec3 hv=normalize(l+v);float s=pow(max(dot(n,hv),0.),gl)*sp*sh;
   if(m==6.){vec3 tg=normalize(HA[0]*0.+vec3(0,1,0)*HM-n*dot(vec3(0,1,0)*HM,n));float th=dot(tg,hv);float sn=sqrt(max(0.,1.-th*th));s=(pow(sn,90.)*.13+pow(sn,14.)*.03)*(.45+hc.r*1.6)*(sh*.8+.2)*(.5+n1(atan(h.x,h.z+.15)*60.));}
   float at=1.8/(1.+D*D*.16);col+=(al*df+s)*lc_*at*mix(.6,1.,a);}
  if(gls>.5&&m!=6.){vec3 g=vec3(abs(h.x)-.33,h.y,h.z);if(rbx(vec3(g.xy,0.),vec3(.17,.10,0.),.04)<0.&&h.z>.5)col+=.05;}
 }
 gl_FragColor=vec4(pow(clamp(1.-exp(-col*acc),0.,1.),vec3(1./2.1)),1.);}
