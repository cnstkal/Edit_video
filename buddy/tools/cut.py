# 원본 화면·사용자 그림에서 아이콘을 따낸 기록. 원본 사진은 저장소에 없어서 사진 경로(U, T)를 바꿔야 다시 돌릴 수 있음
from PIL import Image,ImageFilter,ImageDraw
import sys
D='/home/user/edit_video/buddy/img/';O='./'
U='원본사진/';T='원본사진/'
im=Image.open(T+'image-43c7996c85a7e742da857a3be892b155788191f8c4a0c47f869348a6b645500c.png');print(im.mode,im.size,im.getpixel((380,170)))
g=im.convert('RGBA');bg=Image.new('RGBA',g.size,(255,255,255,255));bg.alpha_composite(g);g=bg.convert('RGB');W,H=g.size;p=g.load()
m=bytearray(W*H);st=[(x,y) for x in range(W) for y in (0,H-1)]+[(0,y) for y in range(H)]+[(W-1,y) for y in range(H)]
while st:
    x,y=st.pop()
    if 0<=x<W and 0<=y<H and not m[y*W+x] and min(p[x,y])>205:
        m[y*W+x]=1;st+=[(x+1,y),(x-1,y),(x,y+1),(x,y-1)]
a=Image.frombytes('L',(W,H),bytes(0 if v else 255 for v in m)).filter(ImageFilter.MinFilter(3));g.putalpha(a)
def out(q,n,k):
    q=q.crop(q.getbbox());s=max(q.size);o=Image.new('RGBA',(s,s),(0,0,0,0));o.paste(q,((s-q.width)//2,(s-q.height)//2));o.convert('RGBa').resize((k,k),Image.LANCZOS).convert('RGBA').save(D+n+'.png',optimize=True)
for n,x0,x1 in(('ic-font',0,320),('ic-cool',440,850),('ic-img',950,1340),('ic-clip',1470,W)):out(g.crop((x0,0,x1,H)),n,80)
out(g.crop((440,0,850,H)),'ib-mrb',112)
# 나머지: 원본 화면에서 따 보기
A=Image.open(U+'11.png').convert('RGB');B=Image.open(U+'12.png').convert('RGB');C=Image.open(U+'13.png').convert('RGB');L=Image.open(U+'10.png').convert('RGB')
X=[('buddy',A,(20,161,54,190)),('hompy',A,(20,210,54,240)),('action',A,(20,258,54,290)),('game',A,(18,309,55,341)),('music',A,(20,360,54,390)),('event',A,(20,410,54,440)),('memo',A,(20,460,54,491)),('pc',A,(20,508,54,539)),('gpad',A,(24,126,51,149)),('mapan',A,(83,126,107,148)),('talkpc',A,(192,125,218,149)),('on',A,(82,71,102,91)),('off',A,(103,231,122,249)),('fon',A,(87,181,106,199)),('foff',A,(87,215,106,232)),('play',A,(70,163,89,181)),('ppl',A,(182,165,202,180)),('home',A,(244,232,262,250)),('bubble',B,(26,60,56,85)),('letter',C,(10,21,34,45)),('disk',B,(95,276,113,294)),('key',L,(369,587,411,617))]

X+=[('cup',A,(142,126,163,149)),('mark',A,(277,198,295,216))]
TOL={'key':(26,-14),'pc':(34,-16),'music':(40,-20),'disk':(40,-20),'hompy':(50,-26),'cup':(40,-20)}
def comps(al):
    w,h=al.size;z=al.load();seen=set();R=[]
    for y in range(h):
        for x in range(w):
            if z[x,y] and (x,y) not in seen:
                st=[(x,y)];c=[]
                while st:
                    e=st.pop()
                    if e in seen or not(0<=e[0]<w and 0<=e[1]<h) or not z[e]:continue
                    seen.add(e);c.append(e);st+=[(e[0]+i,e[1]+j) for i in(-1,0,1) for j in(-1,0,1)]
                R.append(c)
    return R
F={}
for n,s,b in X:
    q=s.crop(b);w,h=q.size;z=q.load();m=set();E=[(x,y) for x in range(w) for y in(0,h-1)]+[(x,y) for y in range(h) for x in(0,w-1)]
    lum=lambda c:sum(c)/3
    med=sorted(E,key=lambda e:lum(z[e]))[len(E)//2];M=z[med];st=[(e,M) for e in E];tl,dk=TOL.get(n,(62,-34))
    while st:
        (x,y),c=st.pop()
        if 0<=x<w and 0<=y<h and (x,y) not in m:
            v=z[x,y]
            if max(abs(v[i]-M[i]) for i in range(3))<tl and lum(v)>lum(M)+dk:
                m.add((x,y));st+=[((x+1,y),v),((x-1,y),v),((x,y+1),v),((x,y-1),v)]
    al=Image.new('L',(w,h),255)
    for e in m:al.putpixel(e,0)
    R=comps(al);R.sort(key=len,reverse=True)
    for i,c in enumerate(R):
        edge=any(x<5 and y<5 for x,y in c) and len(c)<60
        if i and (len(c)<14 or edge):
            for e in c:al.putpixel(e,0)
    # 한 점만 튀어나온 잔먼지 지우기
    for _ in range(2):
        t=al.copy();u=t.load()
        for y in range(h):
            for x in range(w):
                if u[x,y] and sum(1 for i,j in((1,0),(-1,0),(0,1),(0,-1)) if 0<=x+i<w and 0<=y+j<h and u[x+i,y+j])<2:al.putpixel((x,y),0)
    if n=='key':
        for y in range(h):
            for x in range(w):
                r,g,b=z[x,y];al.putpixel((x,y),255 if r-b>95 and r-g>14 else 0)
        c=max(comps(al),key=len);al=Image.new('L',(w,h),0)
        for e in c:al.putpixel(e,255)
    q.putalpha(al);F[n]=q.crop(q.getbbox())
def sq(q,k):
    o=Image.new('RGBA',(k,k),(0,0,0,0));o.paste(q,((k-q.width)//2,(k-q.height)//2));return o
def save(q,n):q.resize((q.width*4,q.height*4),0).save(D+n+'.png',optimize=True)
for n in('buddy','hompy','action','game','music','event','memo','pc','bubble','letter'):save(sq(F[n],36),'ib-'+n)
for n in('gpad','mapan','talkpc','cup'):save(sq(F[n],28),'ib-'+n)
k=F['key'].resize((22,round(22*F['key'].height/F['key'].width)),Image.LANCZOS);save(sq(k,24),'ib-key')
for n,t in(('fon','fon'),('foff','foff'),('play','play'),('ppl','ppl'),('home','home'),('disk','disk'),('mark','mark'),('on','st-on'),('on','emo'),('off','st-off')):save(sq(F[n],20),'ic-'+t)
# 상태 얼굴: 원본 얼굴 + 작은 표시
import colorsys
def tint(H):
    q=sq(F['on'],20);z=q.load()
    for y in range(20):
        for x in range(20):
            r,g,b,a=z[x,y];h,l,s=colorsys.rgb_to_hls(r/255,g/255,b/255)
            if s>.15:r,g,b=[int(v*255) for v in colorsys.hls_to_rgb(H,l,s*.85)]
            z[x,y]=(r,g,b,a)
    return q
def heart(d):
    for y,r in((11,((11,12),(15,16))),(12,((10,17),)),(13,((10,17),)),(14,((11,16),)),(15,((12,15),)),(16,((13,14),))):
        for a,b in r:d.line((a,y+1,b,y+1),fill='#e8274f')
    d.point((11,13),fill='#ffb0c0')
Dr=ImageDraw.Draw;base=sq(F['on'],20)
q=base.copy();d=Dr(q);d.ellipse((10,10,18,18),fill='#fff',outline='#35586a');d.line((14,12,14,14),fill='#35586a');d.line((14,14,16,14),fill='#35586a');save(q,'ic-st-away')
q=tint(.03);d=Dr(q);d.ellipse((10,10,18,18),fill='#e2362a',outline='#8a1408');d.rectangle((12,14,16,14),fill='#fff');save(q,'ic-st-busy')
q=base.copy();d=Dr(q);d.line((9,16,16,9),fill='#1a5a72',width=3);d.rectangle((7,14,10,18),fill='#5ab4dc',outline='#1a5a72');d.rectangle((14,7,18,10),fill='#5ab4dc',outline='#1a5a72');save(q,'ic-st-call')
q=base.copy();d=Dr(q);d.polygon((2,13,10,15,17,13,17,18,10,19,2,18),fill='#fff',outline='#35586a');d.line((10,15,10,19),fill='#35586a');save(q,'ic-st-study')
q=base.copy();d=Dr(q);d.ellipse((8,9,16,15),fill='#fff',outline='#8a9aa0');d.pieslice((6,8,18,19),0,180,fill='#e2503a',outline='#7a1a10');save(q,'ic-st-eat')
q=tint(.93);d=Dr(q);d.line((6,9,6,12),fill='#4ab0f0',width=2);d.line((12,9,12,11),fill='#4ab0f0');save(q,'ic-st-lack')
for H,n in((.56,'boy'),(.93,'girl')):
    q=tint(H);heart(Dr(q));save(q,'ic-st-'+n)
import glob,os
L=sorted(glob.glob(D+'i[bc]-*.png'));sh=Image.new('RGB',(10*110,7*100),'#cfe6ec');d=ImageDraw.Draw(sh)
for k,f in enumerate(L):
    i=Image.open(f).convert('RGBA');i=i.resize((80,80),0 if i.width<150 else 0);sh.paste(i,(k%10*110+15,k//10*100+2),i);d.text((k%10*110+15,k//10*100+84),os.path.basename(f)[:-4],fill='#000')
sh.save(O+'try.png')
