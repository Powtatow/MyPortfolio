# Builds public/assets/pixel-story.svg: pixel Rj walks Boning, Boning runs to Dinah,
# then all three walk off. Pure SVG + SMIL, so it animates inside an <img>.
# Run: python scripts/pixel-story.py public/assets/pixel-story.svg
import math,sys,random
S=4;GY=152;T=22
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
# Dinah (faces right) at x=120
DX=120;dt=GY-27*S
def glasses(ox,oy):
    L=(ox+4*S,oy+6*S+2);R=(ox+8*S+2,oy+6*S+2);w=3*S;h=2*S;g=''
    for gx,gy in (L,R):
        g+=f'<rect x="{gx}" y="{gy}" width="{w}" height="{h}" fill="#fff0fa" fill-opacity="0.22" stroke="#e9cfdc" stroke-width="1.5"/>'
    g+=f'<rect x="{L[0]+w}" y="{L[1]+2}" width="{R[0]-L[0]-w}" height="1.5" fill="#e9cfdc"/><rect x="{L[0]-S}" y="{L[1]+2}" width="{S}" height="1.5" fill="#e9cfdc"/>'
    return g
dStand=spr(dHead+dBody+dS,DX,dt)+glasses(DX,dt)
dWav=spr(dHead+dWave+dS,DX,dt)+glasses(DX,dt)
dA=["....ZZZZZZZZ....","....ZZZZZZZZZ...","...CCS....CCS..."];dB=[".....ZZZZZZZZ...","....ZZZZZZZZ....",".....CCSCCS....."]
def fglasses(ox,oy):
    # glasses mirrored for a left-facing sprite 16 wide
    L=(ox+16*S-4*S-3*S,oy+6*S+2);R=(ox+16*S-(8*S+2)-3*S,oy+6*S+2);w=3*S;h=2*S;g=''
    for gx,gy in (L,R):
        g+=f'<rect x="{gx}" y="{gy}" width="{w}" height="{h}" fill="#fff0fa" fill-opacity="0.22" stroke="#e9cfdc" stroke-width="1.5"/>'
    g+=f'<rect x="{R[0]+w}" y="{R[1]+2}" width="{L[0]-R[0]-w}" height="1.5" fill="#e9cfdc"/><rect x="{L[0]+w}" y="{L[1]+2}" width="{S}" height="1.5" fill="#e9cfdc"/>'
    return g
dwA=spr(dHead+dBody+dA,DX,dt,True)+fglasses(DX,dt);dwB=spr(dHead+dBody+dB,DX,dt-S,True)+fglasses(DX,dt-S)
dinah=phase(0,9.6,dStand)+phase(9.6,13.5,alt(dWav,dStand,1.0))+phase(13.5,T,alt(dwA,dwB,0.34))
dinah=(f'<g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;-600 0;-600 0" keyTimes="{k(0,13.5,19.5,T)}" dur="{T}s" repeatCount="indefinite"/>'
       f'<animate attributeName="opacity" values="0;1;1" keyTimes="{k(0,0.8,T)}" dur="{T}s" repeatCount="indefinite"/>{dinah}</g>')
# Rj group (faces left). local x=0 is his left edge.
rt=GY-27*S
rjA=spr(rHead+rBody+rA,0,rt,True);rjB=spr(rHead+rBody+rB,0,rt-S,True);rjIdle=spr(rHead+rBody+rB,0,rt,True)
hx,hy=2*S+2,rt+18*S;cx,cy=-96+9*S,(GY-15*S)+9*S
leash=f'<polyline points="{" ".join(f"{hx+(cx-hx)*k/12:.0f},{hy+(cy-hy)*k/12+math.sin(math.pi*k/12)*10:.0f}" for k in range(13))}" fill="none" stroke="#9a9a9a" stroke-width="3"/>'
cx2=-112+9*S
leash2=f'<polyline points="{" ".join(f"{hx+(cx2-hx)*k/12:.0f},{hy+(cy-hy)*k/12+math.sin(math.pi*k/12)*10:.0f}" for k in range(13))}" fill="none" stroke="#9a9a9a" stroke-width="3"/>'
spark=''.join(f'<rect x="{round(hx-24+math.cos(a)*10)}" y="{round(hy+math.sin(a)*10)}" width="3" height="3" fill="#f2f2f2"/>' for a in [i*1.05 for i in range(6)])
rj=(phase(0,7,alt(rjA,rjB,0.32))+phase(7,9,rjIdle)+phase(9,11,alt(rjA,rjB,0.18))+phase(11,13.5,rjIdle)+phase(13.5,T,alt(rjA,rjB,0.34))
    +phase(0,8,leash)+phase(13.5,T,leash2)+phase(8,8.4,spark)
    +phase(8,9,bubble(8*S,rt-30,'?!'))+phase(9,11,bubble(8*S,rt-30,'BONING!'))+phase(11.8,13.5,bubble(8*S,rt-30,'...')))
rjG=(f'<g><animateTransform attributeName="transform" type="translate" values="1460 0;560 0;560 0;300 0;300 0;-300 0;-300 0" keyTimes="{k(0,7,9,11,13.5,19.5,T)}" dur="{T}s" repeatCount="indefinite"/>{rj}</g>')
# Boning group (faces left)
gt=GY-15*S
dfA=spr(ov(dog,t1,3)+gA,0,gt,True);dfB=spr(ov(dog,t2,3)+gB,0,gt-S,True);dfIdle=spr(ov(dog,t1,3)+gA,0,gt,True)
drag=''.join(f'<rect x="{9*S+i*4}" y="{gt+9*S+round(i*1.5)}" width="3" height="3" fill="#9a9a9a"/>' for i in range(8))
hop=(f'<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -14;0 0" dur="0.55s" repeatCount="indefinite"/>{alt(dfA,dfB,0.3)}{drag}</g>')
hearts=''.join(f'<g opacity="0">{spr(heart,30+dx,gt-14)}<animateTransform attributeName="transform" type="translate" values="0 0;0 -34" dur="1.6s" begin="{b}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.6s" begin="{b}s" repeatCount="indefinite"/></g>' for dx,b in [(-12,0),(10,0.55),(0,1.1)])
dg=(phase(0,7,alt(dfA,dfB,0.32))+phase(7,8,dfIdle+bubble(11*S,gt-30,'!'))+phase(8,9.2,alt(dfA,dfB,0.16)+drag)+phase(9.2,13.5,hop)+phase(9.6,13.5,hearts)+phase(13.5,T,alt(dfA,dfB,0.34)))
dgG=(f'<g><animateTransform attributeName="transform" type="translate" values="1364 0;464 0;464 0;188 0;188 0;-412 0;-412 0" keyTimes="{k(0,7,8,9.2,13.5,19.5,T)}" dur="{T}s" repeatCount="indefinite"/>{dg}</g>')
svg=('<svg viewBox="0 0 1440 160" width="1440" height="160" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">'
 +bg+dinah+dgG+rjG+'</svg>').replace('var(--accent)','#b91c1c')
open(sys.argv[1],'w').write(svg);print(len(svg))
