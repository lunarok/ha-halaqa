import math,sys
def arc(cx,cy,r,a0,a1):
    p=lambda a:(cx+r*math.cos(math.radians(a-90)),cy+r*math.sin(math.radians(a-90)))
    x0,y0=p(a0);x1,y1=p(a1);large=1 if a1-a0>180 else 0
    return f"M{x0:.1f},{y0:.1f} A{r},{r} 0 {large} 1 {x1:.1f},{y1:.1f}"
def star(cx,cy,r):
    pts=[]
    for k in range(16):
        a=math.radians(k*22.5-90); rr=r if k%2==0 else r*0.72
        pts.append(f"{cx+rr*math.cos(a):.1f},{cy+rr*math.sin(a):.1f}")
    return " ".join(pts)
def svg(green,green2,track,gold,page,line):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <!-- Halaqa icon: open mushaf on a rehal inside a progress ring (khatm). GPL-3.0 -->
  <circle cx="256" cy="256" r="218" fill="none" stroke="{track}" stroke-width="34"/>
  <path d="{arc(256,256,218,0,285)}" fill="none" stroke="{gold}" stroke-width="34" stroke-linecap="round"/>
  <g fill="{gold}"><rect x="225" y="109" width="62" height="62" rx="4"/><rect x="225" y="109" width="62" height="62" rx="4" transform="rotate(45 256 140)"/></g>
  <circle cx="256" cy="140" r="15" fill="{page}" stroke="{green}" stroke-width="6"/>
  <g stroke="{green}" stroke-width="30" stroke-linecap="round">
    <line x1="176" y1="292" x2="326" y2="418"/>
    <line x1="336" y1="292" x2="186" y2="418"/>
  </g>
  <path d="M256,322 C218,290 162,280 100,286 L100,226 L116,222 L116,270 C170,266 222,278 256,304 C290,278 342,266 396,270 L396,222 L412,226 L412,286 C350,280 294,290 256,322 Z" fill="{green2}"/>
  <path d="M256,304 C222,276 170,264 116,270 L116,214 C170,206 224,218 256,248 Z" fill="{page}" stroke="{gold}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M256,304 C290,276 342,264 396,270 L396,214 C342,206 288,218 256,248 Z" fill="{page}" stroke="{gold}" stroke-width="6" stroke-linejoin="round"/>
  <g fill="none" stroke="{line}" stroke-width="7" stroke-linecap="round" opacity=".85">
    <path d="M136,232 C170,228 206,236 236,256"/>
    <path d="M136,252 C170,248 206,256 236,276"/>
    <path d="M376,232 C342,228 306,236 276,256"/>
    <path d="M376,252 C342,248 306,256 276,276"/>
  </g>
</svg>
'''
open("icon.svg","w").write(svg("#0E6B4C","#0E6B4C","#0E6B4C","#D9A520","#FFF7E3","#0E6B4C"))
open("dark_icon.svg","w").write(svg("#2FA374","#2FA374","#2FA374","#E8B93A","#FFF7E3","#0E6B4C"))
