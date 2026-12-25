# 아이콘 모음 그림(4x3)을 보고 칸마다 색을 새로 찍어 도트 아이콘을 만듦
# 쓰는 법: python3 -I buddy/tools/dot.py 모음1~모음6 저장폴더 [확인용시트.png]
from PIL import Image,ImageFilter,ImageDraw
import sys,colorsys
D=sys.argv[-2] if sys.argv[-1].endswith('.png') else sys.argv[-1]
def load(f):a=Image.open(f).convert('RGBA');b=Image.new('RGBA',a.size,'white');b.alpha_composite(a);return b.convert('RGB')
SH=[load(f) for f in sys.argv[1:7]]      # 모음1(큰 것), 모음2(작은 것), 모음3(4x2: 사진·디스크·상대·시계·열쇠·클립), 모음4(친구추가…), 모음5(애니쪽지…), 모음6(상태 얼굴)
im=None;W=H=0
def cut(k):
    f,k=k;im=SH[f];W,H=im.size
    c=im.crop((k%4*W//4,k//4*H//3,(k%4+1)*W//4,(k//4+1)*H//3)) if f!=2 else im.crop((k%4*W//4,k//4*H//2,(k%4+1)*W//4,(k//4+1)*H//2))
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
for i,n in enumerate('add find chat info conf note sms talk file box trash star'.split()):R.append(('ic-'+n,dot((3,i),16,20,14)))
for i,n in enumerate('ani avatar bell clock door game lock manage memo music pen share'.split()):R.append(('ic-'+n,dot((4,i),16,20,14)))
# 상태 얼굴: 얼굴 크기가 접속 얼굴과 비슷하도록 표시까지 17칸. 눈은 두 칸씩 직접 찍음
for i,n in enumerate('away busy call study eat lack boy girl'.split()):
    o=dot((5,i),15 if n=='lack' else 17,20,18);R.append(('ic-st-'+n,o))
for i,n in((8,'cam'),(9,'mic')):R.append(('ic-'+n,dot((5,i),16,20,12)))
for n,o in R:o.resize((o.width*4,)*2,0).save(f'{D}/{n}.png',optimize=True)
if sys.argv[-1].endswith('.png'):
    s=Image.new('RGB',(10*130,5*130),'#dff0f2')
    for i,(n,o) in enumerate(R):z=o.resize((o.width*4,)*2,0);s.paste(z,(i%10*130+8,i//10*130+8),z)
    s.save(sys.argv[-1])
