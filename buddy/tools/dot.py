# 아이콘 모음 그림(4x3)을 보고 칸마다 색을 새로 찍어 도트 아이콘을 만듦
# 쓰는 법: python3 -I buddy/tools/dot.py 모음1 모음2 모음3 저장폴더 [확인용시트.png]
from PIL import Image,ImageFilter,ImageDraw
import sys,colorsys
D=sys.argv[-2] if sys.argv[-1].endswith('.png') else sys.argv[-1]
def load(f):a=Image.open(f).convert('RGBA');b=Image.new('RGBA',a.size,'white');b.alpha_composite(a);return b.convert('RGB')
SH=[load(f) for f in sys.argv[1:4]]      # 모음1(큰 것), 모음2(작은 것), 모음3(4x2: 사진·디스크·상대·시계·열쇠·클립)
im=None;W=H=0
def cut(k):
    f,k=k;im=SH[f];W,H=im.size
    c=im.crop((k%4*W//4,k//4*H//3,(k%4+1)*W//4,(k//4+1)*H//3)) if f<2 else im.crop((k%4*W//4,k//4*H//2,(k%4+1)*W//4,(k//4+1)*H//2))
    c0=c;c=Image.new('RGB',(c0.width+12,c0.height+12),'white');c.paste(c0,(6,6));w,h=c.size;p=c.load();m=set();st=[(0,0),(w-1,0),(0,h-1),(w-1,h-1)]
    while st:                                   # 진한 테두리까지만 바깥 흰색을 지움
        x,y=st.pop()
        if 0<=x<w and 0<=y<h and (x,y) not in m and min(p[x,y])>150:m.add((x,y));st+=[(x+1,y),(x-1,y),(x,y+1),(x,y-1)]
    a=Image.new('L',(w,h),255);q=a.load()
    for x,y in m:q[x,y]=0
    b=a.filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MaxFilter(5)).getbbox();return c.crop(b),a.crop(b)
def dot(k,n,box,ncol=20):
    bar=k==(1,10)                       # 글꼴 T 아래 색 막대는 테두리가 없음
    c,a=cut(k);w,h=c.size;s=max(w,h)/n;gw,gh=round(w/s),round(h/s);p=c.load();q=a.load();G={}
    lum=lambda v:(v[0]*3+v[1]*6+v[2])/10
    for y in range(gh):
        for x in range(gw):
            P=[(p[i,j],q[i,j]) for i in range(int(x*w/gw),int((x+1)*w/gw)) for j in range(int(y*h/gh),int((y+1)*h/gh))]
            I=[v for v,t in P if t]
            if len(I)<len(P)*.5:continue
            dk=[v for v in I if lum(v)<75];S=dk if len(dk)>=len(I)*.42 else [v for v in I if lum(v)>=75] or I
            S.sort(key=lum);S=S[len(S)//4:len(S)*3//4+1];G[x,y]=tuple(sum(v[i] for v in S)//len(S) for i in range(3))
    # 색 수를 줄여 도트답게
    t=Image.new('RGB',(len(G),1));t.putdata(list(G.values()));t=t.quantize(ncol,Image.MEDIANCUT,kmeans=3).convert('RGB')
    G=dict(zip(G,t.getdata()))
    o=Image.new('RGBA',(box,box),(0,0,0,0));ox,oy=(box-gw)//2,(box-gh)//2
    for (x,y),v in G.items():
        edge=any((x+i,y+j) not in G for i,j in((1,0),(-1,0),(0,1),(0,-1)))
        if edge and lum(v)>70 and not(bar and y>gh*.8):v=tuple(int(u*.38) for u in v)      # 테두리가 끊긴 칸은 진하게 이어 줌
        o.putpixel((x+ox,y+oy),v+(255,))
    return o
B=dict(buddy=0,hompy=1,action=2,game=3,music=4,event=5,memo=6,pc=7,gpad=8,mapan=9,talkpc=10,mrb=11)
R=[('ib-'+n,dot((0,k),26,28,36 if n=='action' else 20)) for n,k in B.items()]
R+=[('ib-s-'+n,dot((0,B[n]),21,22,16)) for n in('gpad','mapan','music','talkpc','mrb')]
R+=[('ib-bubble',dot((1,8),26,28)),('ib-letter',dot((1,9),26,28))]
I=dict(on=(0,15),off=(1,15),fon=(2,15),foff=(3,15),play=(4,14),ppl=(5,17),home=(6,16),mark=(7,15),font=(10,15),cool=(11,16))
F={n:dot((1,k),z,20,16) for n,(k,z) in I.items()}
for n,(k,z) in dict(img=(0,15),disk=(1,15),who=(2,17),pclk=(3,15),clip=(5,16)).items():F[n]=dot((2,k),z,20,16)
R.append(('ib-key',dot((2,4),22,24)))
R+=[('ic-'+{'on':'st-on','off':'st-off'}.get(n,n),o) for n,o in F.items()]+[('ic-emo',F['on'])]
# 작은 얼굴은 눈이 뭉개지므로 직접 찍음(두 칸짜리 눈 둘)
for n in('on','off'):
    z=F[n].load();l=[z[7,6],z[7,7]]
    for y in range(5,10):
        for x in range(4,12):
            if z[x,y][3] and max(z[x,y][:3])<95:z[x,y]=l[0]
    for x in(5,9):
        for y in(6,7):z[x,y]=(20,14,8,255)
# 상태 얼굴: 접속 얼굴 + 작은 표시
def tint(H):
    q=F['on'].copy();z=q.load()
    for y in range(20):
        for x in range(20):
            r,g,b,a=z[x,y];h,l,s=colorsys.rgb_to_hls(r/255,g/255,b/255)
            if a and s>.15:z[x,y]=tuple(int(v*255) for v in colorsys.hls_to_rgb(H,l,s*.85))+(a,)
    return q
def st(n,q,f):d=ImageDraw.Draw(q);f(d);R.append(('ic-st-'+n,q))
def away(d):d.ellipse((10,10,18,18),fill='#fff',outline='#35586a');d.line((14,12,14,14),fill='#35586a');d.line((14,14,16,14),fill='#35586a')
def busy(d):d.ellipse((10,10,18,18),fill='#e2362a',outline='#8a1408');d.rectangle((12,14,16,14),fill='#fff')
def call(d):d.line((9,16,16,9),fill='#1a5a72',width=3);d.rectangle((7,14,10,18),fill='#5ab4dc',outline='#1a5a72');d.rectangle((14,7,18,10),fill='#5ab4dc',outline='#1a5a72')
def study(d):d.polygon((2,13,10,15,17,13,17,18,10,19,2,18),fill='#fff',outline='#35586a');d.line((10,15,10,19),fill='#35586a')
def eat(d):d.ellipse((8,9,16,15),fill='#fff',outline='#8a9aa0');d.pieslice((6,8,18,19),0,180,fill='#e2503a',outline='#7a1a10')
def lack(d):d.line((7,9,7,12),fill='#4ab0f0',width=2);d.line((12,9,12,11),fill='#4ab0f0')
def heart(d):
    for y,r in((12,((11,12),(15,16))),(13,((10,17),)),(14,((10,17),)),(15,((11,16),)),(16,((12,15),)),(17,((13,14),))):
        for a,b in r:d.line((a,y,b,y),fill='#e8274f')
    d.point((11,13),fill='#ffb0c0')
c=F['on'].copy
st('away',c(),away);st('busy',tint(.02),busy);st('call',c(),call);st('study',c(),study);st('eat',c(),eat);st('lack',tint(.93),lack);st('boy',tint(.56),heart);st('girl',tint(.93),heart)
for n,o in R:o.resize((o.width*4,)*2,0).save(f'{D}/{n}.png',optimize=True)
if sys.argv[-1].endswith('.png'):
    s=Image.new('RGB',(10*130,5*130),'#dff0f2')
    for i,(n,o) in enumerate(R):z=o.resize((o.width*4,)*2,0);s.paste(z,(i%10*130+8,i//10*130+8),z)
    s.save(sys.argv[-1])
