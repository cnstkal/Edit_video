# 아이콘 모음 그림(4x3)을 보고 칸마다 색을 새로 찍어 도트 아이콘을 만듦
# 쓰는 법: python3 -I buddy/tools/dot.py 모음그림 저장폴더 [확인용시트.png]
from PIL import Image,ImageFilter
import sys
_a=Image.open(sys.argv[1]).convert('RGBA');im=Image.new('RGBA',_a.size,'white');im.alpha_composite(_a);im=im.convert('RGB');D=sys.argv[2];W,H=im.size
N=['buddy','hompy','action','game','music','event','memo','pc','gpad','mapan','talkpc','mrb']
def cut(k):
    c=im.crop((k%4*W//4,k//4*H//3,(k%4+1)*W//4,(k//4+1)*H//3));w,h=c.size;p=c.load();m=set();st=[(0,0),(w-1,0),(0,h-1),(w-1,h-1)]
    while st:                                   # 진한 테두리까지만 바깥 흰색을 지움
        x,y=st.pop()
        if 0<=x<w and 0<=y<h and (x,y) not in m and min(p[x,y])>150:m.add((x,y));st+=[(x+1,y),(x-1,y),(x,y+1),(x,y-1)]
    a=Image.new('L',(w,h),255);q=a.load()
    for x,y in m:q[x,y]=0
    b=a.filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MaxFilter(5)).getbbox();return c.crop(b),a.crop(b)
def dot(k,n,box,ncol=20):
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
        if edge and lum(v)>70:v=tuple(int(u*.38) for u in v)      # 테두리가 끊긴 칸은 진하게 이어 줌
        o.putpixel((x+ox,y+oy),v+(255,))
    return o
R=[(n,dot(k,33,36,40 if n=='action' else 20)) for k,n in enumerate(N)]+[('s-'+n,dot(k,24,26,16)) for k,n in enumerate(N) if n in('gpad','mapan','music','talkpc','mrb')]
for n,o in R:o.resize((o.width*4,)*2,0).save(f'{D}/ib-{n}.png',optimize=True)
if len(sys.argv)>3:
    s=Image.new('RGB',(6*220,3*230),'#8ec9cb')
    for i,(n,o) in enumerate(R):z=o.resize((o.width*6,)*2,0);s.paste(z,(i%6*220+2,i//6*230+2),z)
    s.save(sys.argv[3])
