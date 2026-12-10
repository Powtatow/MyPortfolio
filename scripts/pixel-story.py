# Builds public/assets/pixel-story.svg: Rj throws his resume, Boning fetches it, spots Dinah,
# drops it and runs to her; all three walk off and the resume stays with a 'MY RESUME' sign.
# Pure SVG + SMIL so it animates inside an <img>; the click target is a link over the img (Footer.jsx).
# Run: python scripts/pixel-story.py public/assets/pixel-story.svg
import math,sys,random
S=4;GY=152;T=24
def k(*ts): return ";".join(f"{t/T:.4f}" for t in ts)
CAMO=['#5d6a3a','#3a4526','#7a5a35','#a8925e','#1f2116'];BR='#4e2a1a';CR='#e8dcc4'
P={'A':'#6e3219','a':'#a4532a','K':'#151515','S':'#c98c5e','s':'#a56b42','E':'#1a1008','m':'#7a3e2a','w':'#e2dccd','k':'#111111','C':'#eee6d6','Q':'#1d2114','J':'#1a1c23','j':'#30333f','H':'#c9a47a','h':'#efeee8','X':'#111111','D':'#141414','T':'#b8742f','t':'#e0aa6e','V':'#f1ece3','N':'#1f2a4a','n':'#050505','P':'#e8738a','e':'#2b1a0e','r':'#e5484d'}
rHead=["....KKKKKK......","...KKKKKKKK.....","..KKKKKKKKKK....","..KKKKKKSKKK....","..KKKSSSSSSSS...","..KKSSSSSSSSS...","..KKSSSESSSES...","..KSSSSSSSSSS...","...SSSSSSSSs....","...SSSSSmmsS....","....SSSSSSS.....",".....SSSS......."]
rBody=["...YYYYYYYY.....","..YYYYwYwYYY....","..YYYYwYwYYY....","..YYYYYYYYYY....","..YYYYYYYYYYY...","..YYQQQQQQY.YY..","..YYQYYYYQY..S..","..YYYYYYYYY.....","...JJJJJJJJ.....","...JJJJJJJJ.....","...JJJjJJJJ.....","...JJJ..JJJ....."]
rA=["...JJ....JJ.....","..hH......hHH...","..XX......XXX..."];rB=["....JJ..JJ......","....JJ..JJ......","....hHH.hHH....."]
dHead=["....AAAAAA......","...AAaAAAAAA....","..AAAaAAAAAAA...","..AAAAAAAAAAAA..","..AAASSSSSSSA...","..AASSSSSSSSS...","..AASSSSSSSSS...","..AASSESSSESS...","..AASSSSSSSSs...","..AAASSSSmmSs...",".AAAAsSSSSSS....",".AAAA.sSSS......"]
dBody=[".AAA..SSSSS.....",".AASSZZZZZZSS...",".AASSZZZZZZSS...",".AAS.ZZZZZZ.S...",".AAS.ZZZZZZ.S...","..AS.ZZZZZZ.k...","...SSZZZZZZSS...",".....ZZZZZZ.....",".....ZZZZZZ.....",".....ZZZZZZ.....",".....ZZZZZZ.....",".....ZZZZZZZ...."]
dWave=[".AAA..SSSSS.SS..",".AASSZZZZZZSSS..",".AASSZZZZZZS....",".AAS.ZZZZZZ.....",".AAS.ZZZZZZ.....","..AS.ZZZZZZ.....","...SSZZZZZZ.....",".....ZZZZZZ.....",".....ZZZZZZ.....",".....ZZZZZZ.....",".....ZZZZZZ.....",".....ZZZZZZZ...."]
dS=["....ZZZZZZZZ....","....ZZZZZZZZ....","....CCS.CCS....."]
dog=["..............D...D...",".............DD..DD...",".............DDDDDD...","............DDDDDDDD..","............DTDDDTDD..","............DeDDDeDD..","...........DDDDDDTTTnn","....DDDDDDDDDTTTTTTTT.","....DDDDDDDDDDTTPPTT..","....TDNNNNNNNNVVPP....","....TTNNNNNNNNVV......",".....TNNNNNNNNNV......",".....TTTNNNNNNTT......"]
gA=[".....TT......VV.......","....TT........Vt......","....tt.........tt....."];gB=[".....TT.....VV........","......TT....tV........","......tt....tt........"]
t1=["..TT.","TDDT.","TDDD.","DDDD.",".DDDD"];t2=[".....","TT...","DDT..","DDDD.",".DDDD"]
heart=[".rr.rr.","rrrrrrr","rrrrrrr",".rrrrr.","..rrr..","...r..."]
def ov(base,top,r0):
    o=[list(s) for s in base]
    for r,row in enumerate(top):
        for i,k in enumerate(row):
            if k!='.' and o[r+r0][i]=='.': o[r+r0][i]=k
    return [''.join(a) for a in o]
def camo(i,r):
    v=math.sin(i*1.3+r*0.6)+math.sin(i*0.5-r*1.1+1.7)+math.sin((i+r)*0.8+0.4)
    return 3 if v>1.3 else 0 if v>0.4 else 2 if v>-0.5 else 1 if v>-1.3 else 4
def col(k,i,r):
    if k=='Z': return BR if r%2==0 else (BR if (i+r)%3==0 else CR)
    if k=='Y': return CAMO[camo(i,r-12)]
    return P[k]
def spr(m,ox,oy,flip=False):
    out=[]
    for r,row in enumerate(m):
        L=len(row);cells=[]
        for i,k in enumerate(row):
            if k=='.': continue
            cells.append(((L-1-i) if flip else i, col(k,i,r)))
        cells.sort()
        j=0
        while j<len(cells):
            x0,c=cells[j];n=1
            while j+n<len(cells) and cells[j+n][0]==x0+n and cells[j+n][1]==c: n+=1
            out.append(f'<rect x="{ox+x0*S}" y="{oy+r*S}" width="{n*S}" height="{S}" fill="{c}"/>')
            j+=n
    return ''.join(out)
def kt(a,b):
    # visible only between a and b seconds of the loop
    if a<=0: return f'<animate attributeName="visibility" values="visible;hidden" keyTimes="0;{b/T:.4f}" dur="{T}s" calcMode="discrete" repeatCount="indefinite"/>'
    if b>=T: return f'<animate attributeName="visibility" values="hidden;visible" keyTimes="0;{a/T:.4f}" dur="{T}s" calcMode="discrete" repeatCount="indefinite"/>'
    return f'<animate attributeName="visibility" values="hidden;visible;hidden" keyTimes="0;{a/T:.4f};{b/T:.4f}" dur="{T}s" calcMode="discrete" repeatCount="indefinite"/>'
def phase(a,b,inner): return f'<g display="none">{kt(a,b).replace('attributeName="visibility"','attributeName="display"').replace('visible','inline').replace('hidden','none')}{inner}</g>' if a>0 else f'<g>{kt(a,b).replace('attributeName="visibility"','attributeName="display"').replace('visible','inline').replace('hidden','none')}{inner}</g>'
def alt(fa,fb,dur):
    return (f'<g>{fa}<animate attributeName="visibility" values="visible;hidden" dur="{dur}s" calcMode="discrete" repeatCount="indefinite"/></g>'
            f'<g visibility="hidden">{fb}<animate attributeName="visibility" values="hidden;visible" dur="{dur}s" calcMode="discrete" repeatCount="indefinite"/></g>')
def bubble(cx,y,txt):
    w=len(txt)*9+12
    return (f'<rect x="{cx-w//2}" y="{y}" width="{w}" height="18" fill="#f2f2f2"/><rect x="{cx-3}" y="{y+18}" width="6" height="4" fill="#f2f2f2"/>'
            f'<text x="{cx}" y="{y+14}" text-anchor="middle" font-family="monospace" font-weight="700" font-size="13" fill="#b91c1c">{txt}</text>')
# background
random.seed(7)
def hills(base,amp,f1,f2,ph,c,step=8):
    pts=[]
    for X in range(0,1441,step):
        h=round((base+amp*(math.sin(X*f1+ph)*0.6+math.sin(X*f2+ph*2)*0.4))/4)*4
        pts+=[f"{X},{GY-h}",f"{X+step},{GY-h}"]
    return f'<polygon points="0,{GY} {" ".join(pts)} 1448,{GY}" fill="{c}"/>'
bg=''
for i in range(46):
    X=random.randrange(0,1440,4);Y=random.randrange(6,70,4);c=random.choice(['#4a4a4a','#6a6a6a','#9a9a9a'])
    tw=f'<animate attributeName="opacity" values="1;0.2;1" dur="{random.choice([2,3,4,5])}s" begin="{random.random()*3:.1f}s" repeatCount="indefinite"/>' if i%3==0 else ''
    bg+=f'<rect x="{X}" y="{Y}" width="4" height="4" fill="{c}">{tw}</rect>'
for yy in range(-24,25,4):
    for xx in range(-24,25,4):
        if xx*xx+yy*yy<=576:
            c='#b91c1c' if (xx+8)**2+(yy-6)**2<40 or (xx-10)**2+(yy+10)**2<20 else '#e5484d'
            bg+=f'<rect x="{1180+xx}" y="{40+yy}" width="4" height="4" fill="{c}"/>'
bg+=hills(56,22,0.003,0.009,1,'#101010')+hills(30,18,0.004,0.011,2,'#1c1c1c')
for tx in [420,760,1010,1330]:
    th=GY-round((30+18*(math.sin(tx*0.004+2)*0.6+math.sin(tx*0.011+4)*0.4))/4)*4
    bg+=f'<rect x="{tx+8}" y="{th-12}" width="4" height="12" fill="#262626"/><rect x="{tx}" y="{th-28}" width="20" height="16" fill="#262626"/><rect x="{tx+4}" y="{th-36}" width="12" height="8" fill="#262626"/>'
bg+=f'<rect x="0" y="{GY}" width="1440" height="8" fill="#0c0c0c"/>'+''.join(f'<rect x="{X}" y="{GY+4}" width="16" height="4" fill="#262626"/>' for X in range(20,1440,64))+f'<rect x="0" y="{GY}" width="1440" height="4" fill="var(--accent)"/>'

heart=heart
# the "resume" Rj throws is a bone (user asked for it to look like one)
paper=["pp.....pp",".ppppppq.",".pppppqq.","pq.....qq"];paperS=["p....p","pppppq","p....q"]
P.update({'p':'#f2efe6','q':'#cfc8b8','R':'#b91c1c'})
rThrow=["...YYYYYYYY.SS..","..YYYYwYwYYYS...","..YYYYwYwYYY....","..YYYYYYYYYY....","..YYYYYYYYYY....","..YYQQQQQQY.....","..YYQYYYYQY.....","..YYYYYYYYY.....","...JJJJJJJJ.....","...JJJJJJJJ.....","...JJJjJJJJ.....","...JJJ..JJJ....."]
DX=120;dt=GY-27*S;LAND=780
def glasses(ox,oy,flip=False):
    xs=[4*S,8*S+2] if not flip else [16*S-7*S,16*S-(8*S+2)-3*S];g=''
    for gx in xs: g+=f'<rect x="{ox+gx}" y="{oy+6*S+2}" width="{3*S}" height="{2*S}" fill="#fff0fa" fill-opacity="0.22" stroke="#e9cfdc" stroke-width="1.5"/>'
    a,b=sorted(xs);g+=f'<rect x="{ox+a+3*S}" y="{oy+6*S+3}" width="{b-a-3*S}" height="1.5" fill="#e9cfdc"/>'
    return g
dA=["....ZZZZZZZZ....","....ZZZZZZZZZ...","...CCS....CCS..."];dB=[".....ZZZZZZZZ...","....ZZZZZZZZ....",".....CCSCCS....."]
dStand=spr(dHead+dBody+dS,DX,dt)+glasses(DX,dt);dWav=spr(dHead+dWave+dS,DX,dt)+glasses(DX,dt)
dwA=spr(dHead+dBody+dA,DX,dt,True)+glasses(DX,dt,True);dwB=spr(dHead+dBody+dB,DX,dt-S,True)+glasses(DX,dt-S,True)
dinah=phase(0,7.2,dStand)+phase(7.2,12,alt(dWav,dStand,1.0))+phase(12,T,alt(dwA,dwB,0.34))
dinah=(f'<g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;-620 0;-620 0" keyTimes="{k(0,12,20,T)}" dur="{T}s" repeatCount="indefinite"/>'
       f'<animate attributeName="opacity" values="0;1;1" keyTimes="{k(0,0.8,T)}" dur="{T}s" repeatCount="indefinite"/>{dinah}</g>')
# resume on the ground + sign (clickable)
gy=GY-4*S;lx=LAND+14;ly=GY-92
def pill(x0,y0,cw,ch,c):
    # pixel capsule on the 4px grid: each row is trimmed by the circle at its ends
    r=ch/2;out=''
    for row in range(ch):
        dy=row+0.5-r;inset=round(r-math.sqrt(max(r*r-dy*dy,0)))
        out+=f'<rect x="{x0+inset*S}" y="{y0+row*S}" width="{(cw-2*inset)*S}" height="{S}" fill="{c}"/>'
    return out
tail=''.join(f'<rect x="{lx-(w*S)//2}" y="{ly+52+i*S}" width="{w*S}" height="{S}" fill="{c}"/>' for i,(w,c) in enumerate([(5,'#ffffff'),(3,'#ffffff'),(1,'#ffffff')]))
tail+=''.join(f'<rect x="{lx-(w*S)//2}" y="{ly+48+i*S}" width="{w*S}" height="{S}" fill="#b91c1c"/>' for i,w in enumerate([3,3,1]))
sign=(f'<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -3;0 0" dur="1.2s" repeatCount="indefinite"/>'
      f'{pill(lx-88,ly,44,13,"#ffffff")}{pill(lx-84,ly+4,42,11,"#b91c1c")}{tail}'
      f'<text x="{lx}" y="{ly+22}" text-anchor="middle" font-family="monospace" font-weight="700" font-size="19" fill="#ffffff">MY RESUME</text>'
      f'<text x="{lx}" y="{ly+41}" text-anchor="middle" font-family="monospace" font-weight="700" font-size="14" fill="#ffffff">click me &#8595;</text></g>')
glow=(f'<rect x="{LAND-10}" y="{gy-6}" width="{9*S+12}" height="{4*S+8}" fill="#b91c1c"><animate attributeName="opacity" values="0.15;0.6;0.15" dur="1.4s" repeatCount="indefinite"/></rect>')
ground=spr(paper,LAND-4,gy)
resume=phase(4.4,4.6,spr(paper,LAND-4,gy))+phase(5.6,T,ground)+phase(7.8,T,glow+sign)
hx0,hy0=1040+2*S+2,GY-27*S+4
fly=(f'<g display="none">{kt(3.4,4.4).replace("visibility","display").replace("visible","inline").replace("hidden","none")}<g>{spr(paperS,0,0)}'
     f'<animateMotion path="M{hx0},{hy0} Q{(hx0+LAND)//2},{hy0-110} {LAND},{gy}" keyPoints="0;0;1;1" keyTimes="{k(0,3.4,4.4,T)}" calcMode="linear" dur="{T}s" repeatCount="indefinite"/></g></g>')
# Rj (faces left)
rt=GY-27*S
rjA=spr(rHead+rBody+rA,0,rt,True);rjB=spr(rHead+rBody+rB,0,rt-S,True);rjIdle=spr(rHead+rBody+rB,0,rt,True);rjT=spr(rHead+rThrow+rB,0,rt,True)
hx,hy=2*S+2,rt+18*S;cy=(GY-15*S)+9*S
def leash(off):
    cx=off+9*S
    return f'<polyline points="{" ".join(f"{hx+(cx-hx)*j/12:.0f},{hy+(cy-hy)*j/12+math.sin(math.pi*j/12)*10:.0f}" for j in range(13))}" fill="none" stroke="#9a9a9a" stroke-width="3"/>'
rj=(phase(0,2.8,alt(rjA,rjB,0.32))+phase(2.8,3.2,rjIdle)+phase(3.2,3.8,rjT)+phase(3.8,5.6,rjIdle)+phase(5.6,9.6,alt(rjA,rjB,0.2))+phase(9.6,12,rjIdle)+phase(12,T,alt(rjA,rjB,0.34))
    +phase(0,3.0,leash(-96))+phase(12,T,leash(-112))
    +phase(3.2,4.4,bubble(8*S,rt-30,'FETCH!'))+phase(5.6,8,bubble(8*S,rt-30,'BONING!'))+phase(10,12,bubble(8*S,rt-30,'...')))
rjG=(f'<g><animateTransform attributeName="transform" type="translate" values="1460 0;1040 0;1040 0;300 0;300 0;-320 0;-320 0" keyTimes="{k(0,2.8,5.6,9.6,12,20,T)}" dur="{T}s" repeatCount="indefinite"/>{rj}</g>')
# Boning (faces left)
gt=GY-15*S
dfA=spr(ov(dog,t1,3)+gA,0,gt,True);dfB=spr(ov(dog,t2,3)+gB,0,gt-S,True);dfIdle=spr(ov(dog,t1,3)+gA,0,gt,True)
mouth=spr(paperS,-2,gt+7*S)
hop=(f'<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -14;0 0" dur="0.55s" repeatCount="indefinite"/>{alt(dfA,dfB,0.3)}</g>')
hearts=''.join(f'<g opacity="0">{spr(heart,30+o,gt-14)}<animateTransform attributeName="transform" type="translate" values="0 0;0 -34" dur="1.6s" begin="{b}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.6s" begin="{b}s" repeatCount="indefinite"/></g>' for o,b in [(-12,0),(10,0.55),(0,1.1)])
dg=(phase(0,2.8,alt(dfA,dfB,0.32))+phase(2.8,3.6,dfIdle)+phase(3.6,4.6,alt(dfA,dfB,0.15))+phase(4.6,5.6,dfIdle+mouth)+phase(5.0,5.6,bubble(11*S,gt-30,'!'))
    +phase(5.6,7.2,alt(dfA,dfB,0.13))+phase(7.2,12,hop)+phase(7.6,12,hearts)+phase(12,T,alt(dfA,dfB,0.34)))
dgG=(f'<g><animateTransform attributeName="transform" type="translate" values="1364 0;944 0;944 0;764 0;764 0;188 0;188 0;-432 0;-432 0" keyTimes="{k(0,2.8,3.6,4.6,5.6,7.2,12,20,T)}" dur="{T}s" repeatCount="indefinite"/>{dg}</g>')
svg=('<svg viewBox="0 0 1440 160" width="1440" height="160" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">'
 +bg+resume+dinah+dgG+rjG+fly+'</svg>').replace('var(--accent)','#b91c1c')
assert 'var(' not in svg
open(sys.argv[1],'w').write(svg);print(len(svg))
