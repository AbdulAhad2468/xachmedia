from pathlib import Path
import shutil
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "output" / "pdf" / "Xach-Media-Portfolio.pdf"
PUB = ROOT / "public" / "Xach-Media-Portfolio.pdf"
LOGO = ROOT / "public" / "xach-purple-logo.png"
FONT_PAIRS = [
    (Path(r"C:\Windows\Fonts\arial.ttf"), Path(r"C:\Windows\Fonts\arialbd.ttf")),
    (Path("/usr/share/fonts/truetype/liberation2/LiberationSans-Regular.ttf"), Path("/usr/share/fonts/truetype/liberation2/LiberationSans-Bold.ttf")),
    (Path("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"), Path("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf")),
]
FONT_REGULAR, FONT_BOLD = next(((regular, bold) for regular, bold in FONT_PAIRS if regular.is_file() and bold.is_file()), (None, None))
if not FONT_REGULAR:
    raise RuntimeError("Install Arial, Liberation Sans, or DejaVu Sans to build the portfolio PDF.")
pdfmetrics.registerFont(TTFont("XM", str(FONT_REGULAR)))
pdfmetrics.registerFont(TTFont("XMB", str(FONT_BOLD)))
W, H = letter
M = 48
BG = colors.HexColor("#0B0A10")
INK = colors.HexColor("#F3EDF8")
MUTED = colors.HexColor("#BDB2C8")
SOFT = colors.HexColor("#92869D")
PURPLE = colors.HexColor("#C29BFF")
LAVENDER = colors.HexColor("#DCC6F2")
LINE = colors.HexColor("#302638")
CARD = colors.HexColor("#15121A")
ALT = colors.HexColor("#19141F")
ST = {
    "body": ParagraphStyle("body", fontName="XM", fontSize=10.1, leading=16.1, textColor=MUTED, alignment=TA_LEFT),
    "small": ParagraphStyle("small", fontName="XM", fontSize=8.9, leading=13.2, textColor=MUTED, alignment=TA_LEFT),
    "tiny": ParagraphStyle("tiny", fontName="XM", fontSize=7.9, leading=11.1, textColor=SOFT, alignment=TA_LEFT),
    "card": ParagraphStyle("card", fontName="XM", fontSize=8, leading=10.7, textColor=MUTED, alignment=TA_LEFT),
    "quote": ParagraphStyle("quote", fontName="XMB", fontSize=16, leading=22, textColor=LAVENDER, alignment=TA_LEFT),
}
c = None

def para(text, x, top, width, style="body", gap=8):
    p = Paragraph(text, ST[style])
    _, h = p.wrap(width, H)
    p.drawOn(c, x, top-h)
    return top-h-gap

def rule(y, x=M, width=W-2*M, color=LINE):
    c.setStrokeColor(color); c.setLineWidth(.75); c.line(x, y, x+width, y)

def card(x, top, width, height, fill=CARD, stroke=LINE):
    c.setFillColor(fill); c.setStrokeColor(stroke); c.setLineWidth(.8)
    c.roundRect(x, top-height, width, height, 11, fill=1, stroke=1)

def eyebrow(text, x=M, y=666):
    c.setFillColor(PURPLE); c.setFont("XMB", 8); c.drawString(x, y, text.upper())

def title(text, y=622, size=29, width=500):
    s=ParagraphStyle("title", fontName="XMB", fontSize=size, leading=size*1.12, textColor=INK)
    p=Paragraph(text,s); _,h=p.wrap(width,150); p.drawOn(c,M,y-h); return y-h

def section(page, label):
    c.setFillColor(BG); c.rect(0,0,W,H,fill=1,stroke=0)
    c.saveState()
    for r,a in [(120,.028),(92,.022),(66,.018)]:
        c.setFillAlpha(a); c.setFillColor(colors.HexColor("#9A61C4")); c.circle(W+84,H-126,r,fill=1,stroke=0)
    c.restoreState()
    if page>1:
        c.drawImage(str(LOGO),M,H-63,width=31,height=31,preserveAspectRatio=True,mask="auto",anchor="c")
        c.setFillColor(INK); c.setFont("XMB",10); c.drawString(M+40,H-44,"XACH MEDIA")
        c.setFillColor(SOFT); c.setFont("XM",7.5); c.drawRightString(W-M,H-43,label.upper()); rule(H-75)
    rule(45); c.setFillColor(SOFT); c.setFont("XM",7.6)
    c.drawString(M,29,"XACH MEDIA  |  BUILT FOR GROWTH. STRUCTURED FOR SCALE.")
    c.drawRightString(W-M,29,f"{page:02d}  /  11")

def concept(x, top, width, height, name, category, rows):
    card(x,top,width,height,fill=ALT); pad=13
    art_x=x+10; art_top=top-10; art_w=width-20; art_h=137
    art_y=art_top-art_h
    fills={"NŪRA":("#EEE6DA","#B77342"),"OFFSCRIPT":("#251B2B","#B89ABF"),"XACH MEDIA":("#180F21","#C49AF3")}
    art_bg,accent=fills[name]
    c.setFillColor(colors.HexColor(art_bg)); c.roundRect(art_x,art_y,art_w,art_h,7,fill=1,stroke=0)
    c.saveState(); c.setFillColor(colors.HexColor(accent))
    if name=="NŪRA":
        c.circle(art_x+art_w*.72,art_y+art_h*.62,31,fill=1,stroke=0)
        c.setFillColor(colors.HexColor("#F7F1E8")); c.roundRect(art_x+art_w*.39,art_y+18,34,76,6,fill=1,stroke=0)
        c.setFillColor(colors.HexColor("#D7C6AE")); c.rect(art_x+art_w*.39,art_y+87,34,6,fill=1,stroke=0)
        c.setFillColor(colors.HexColor("#6B574A")); c.setFont("XMB",6.5); c.drawCentredString(art_x+art_w*.39+17,art_y+52,"NŪRA")
        c.setStrokeColor(colors.HexColor("#B8A693")); c.line(art_x+13,art_y+24,art_x+art_w*.32,art_y+24)
    elif name=="OFFSCRIPT":
        c.setStrokeColor(colors.HexColor(accent)); c.setLineWidth(1.2)
        c.line(art_x+18,art_y+art_h-24,art_x+art_w-18,art_y+24)
        c.line(art_x+27,art_y+art_h-12,art_x+art_w-27,art_y+12)
        c.setFillColor(colors.HexColor("#D8C8D7")); c.roundRect(art_x+art_w*.40,art_y+23,art_w*.22,75,9,fill=1,stroke=0)
        c.setFillColor(colors.HexColor("#876F8D")); c.circle(art_x+art_w*.51,art_y+112,10,fill=1,stroke=0)
        c.setFillColor(colors.HexColor(accent)); c.rect(art_x+14,art_y+14,art_w-28,2,fill=1,stroke=0)
    else:
        c.setStrokeColor(colors.HexColor(accent)); c.setLineWidth(2.4)
        c.line(art_x+18,art_y+24,art_x+art_w-18,art_y+art_h-24)
        c.line(art_x+18,art_y+art_h-24,art_x+art_w-18,art_y+24)
        c.setLineWidth(.7); c.ellipse(art_x+8,art_y+40,art_x+art_w-8,art_y+96,stroke=1,fill=0)
        c.setFillColor(INK); c.setFont("XMB",7); c.drawString(art_x+12,art_y+12,"BUILT FOR GROWTH")
    c.restoreState()
    y=art_y-18
    c.setFillColor(PURPLE); c.setFont("XMB",5.7); c.drawString(x+pad,y,category.upper()); y-=21
    c.setFillColor(INK); c.setFont("XMB",16); c.drawString(x+pad,y,name); y-=12
    for label,copy in rows:
        y-=5; c.setStrokeColor(LINE); c.line(x+pad,y,x+width-pad,y); y-=11
        c.setFillColor(LAVENDER); c.setFont("XMB",6.2); c.drawString(x+pad,y,label.upper()); y-=5
        y=para(copy,x+pad,y,width-2*pad,"card",1)-3

def sample_tile(x, top, width, height, label, headline, caption, kind):
    card(x,top,width,height,fill=ALT)
    art_x=x+9; art_top=top-9; art_w=width-18; art_h=150; art_y=art_top-art_h
    palettes={"nura":("#EEE8DF","#B7794B"),"fashion":("#251D2B","#C3A8C5"),"xach":("#1A1122","#C49AF3")}
    bg,accent=palettes[kind]
    c.setFillColor(colors.HexColor(bg)); c.roundRect(art_x,art_y,art_w,art_h,7,fill=1,stroke=0)
    c.saveState(); c.setStrokeColor(colors.HexColor(accent)); c.setFillColor(colors.HexColor(accent))
    if kind=="nura":
        c.circle(art_x+art_w*.74,art_y+art_h*.66,25,fill=1,stroke=0)
        c.setFillColor(colors.HexColor("#F8F4EE")); c.roundRect(art_x+art_w*.35,art_y+20,42,87,7,fill=1,stroke=0)
        c.setFillColor(colors.HexColor("#D5C4AE")); c.rect(art_x+art_w*.35,art_y+101,42,6,fill=1,stroke=0)
        c.setFillColor(colors.HexColor("#604C40")); c.setFont("XMB",7); c.drawCentredString(art_x+art_w*.35+21,art_y+62,"NŪRA")
    elif kind=="fashion":
        c.setLineWidth(1); c.line(art_x+12,art_y+art_h-20,art_x+art_w-12,art_y+20)
        c.line(art_x+22,art_y+art_h-11,art_x+art_w-22,art_y+12)
        c.setFillColor(colors.HexColor("#DCD0DE")); c.roundRect(art_x+art_w*.40,art_y+25,art_w*.22,74,9,fill=1,stroke=0)
        c.setFillColor(colors.HexColor("#8A728C")); c.circle(art_x+art_w*.51,art_y+111,9,fill=1,stroke=0)
    else:
        c.setLineWidth(2.1); c.line(art_x+16,art_y+24,art_x+art_w-16,art_y+art_h-24)
        c.line(art_x+16,art_y+art_h-24,art_x+art_w-16,art_y+24)
        c.setLineWidth(.8); c.ellipse(art_x+8,art_y+43,art_x+art_w-8,art_y+103,stroke=1,fill=0)
        c.setFillColor(INK); c.setFont("XMB",6.5); c.drawCentredString(art_x+art_w/2,art_y+11,"BUILT FOR GROWTH")
    c.restoreState()
    c.setFillColor(PURPLE); c.setFont("XMB",6.3); c.drawString(x+12,art_y-17,label.upper())
    yy=para(headline,x+12,art_y-31,width-24,"small",6)
    para(caption,x+12,yy,width-24,"tiny",0)

def concept_feature(top, image_path, label, headline, copy):
    height=224; width=W-2*M
    card(M,top,width,height,fill=ALT)
    x=M+20; text_width=width-270
    eyebrow(label,x,top-29)
    yy=para(headline,x,top-55,text_width,"quote",14)
    para(copy,x,yy,text_width,"small",0)
    c.drawImage(str(image_path),M+width-232,top-height+10,width=212,height=height-20,preserveAspectRatio=True,anchor="c",mask="auto")
    return top-height

def content_tile(x,top,width,height,index,label,headline,copy):
    card(x,top,width,height,fill=CARD)
    c.setFillColor(PURPLE); c.setFont("XMB",7); c.drawString(x+14,top-20,f"{index}  /  {label.upper()}")
    yy=para(headline,x+14,top-39,width-28,"small",8)
    para(copy,x+14,yy,width-28,"tiny",0)

def storyboard_frame(x, top, width, height, number, time, action, on_screen, art):
    card(x,top,width,height,fill=ALT)
    ax=x+10; ay=top-10; aw=width-20; ah=91
    c.setFillColor(colors.HexColor("#17101F")); c.roundRect(ax,ay-ah,aw,ah,5,fill=1,stroke=0)
    c.saveState(); c.setStrokeColor(colors.HexColor("#C49AF3")); c.setFillColor(colors.HexColor("#C49AF3"))
    if art=="glint":
        c.setLineWidth(1.6); c.line(ax+10,ay-ah+12,ax+aw-10,ay-12); c.line(ax+aw*.53,ay-ah+8,ax+aw*.53,ay-8)
        c.circle(ax+aw*.53,ay-ah*.52,8,fill=0,stroke=1)
    elif art=="mark":
        c.setLineWidth(2.7); c.line(ax+20,ay-ah+14,ax+aw-20,ay-14); c.line(ax+20,ay-14,ax+aw-20,ay-ah+14)
    elif art=="resolve":
        c.setLineWidth(1.2); c.ellipse(ax+12,ay-ah+22,ax+aw-12,ay-22,stroke=1,fill=0)
        c.setFont("XMB",11); c.drawCentredString(ax+aw/2,ay-ah/2-3,"XACH")
    else:
        c.setFont("XMB",6.5); c.drawCentredString(ax+aw/2,ay-ah/2+4,"BUILT FOR GROWTH.")
        c.drawCentredString(ax+aw/2,ay-ah/2-7,"STRUCTURED FOR SCALE.")
    c.restoreState()
    c.setFillColor(PURPLE); c.setFont("XMB",6.4); c.drawString(x+12,ay-ah-16,f"{number}  /  {time}")
    yy=para(action,x+12,ay-ah-28,width-24,"small",4)
    para(f"<font color='#DCC6F2'><b>ON SCREEN</b></font><br/>{on_screen}",x+12,yy,width-24,"tiny",0)

OUT.parent.mkdir(parents=True,exist_ok=True)
c=canvas.Canvas(str(OUT),pagesize=letter,pageCompression=1)
c.setTitle("Xach Media | Portfolio & Business Model")
c.setAuthor("Abdul Hadi Khan, Xach Media")
c.setSubject("Quality-first, trend-led digital growth and creative direction")

# 1 / Cover
section(1,"Portfolio & Business Model")
c.drawImage(str(LOGO),M,520,width=128,height=128,preserveAspectRatio=True,mask="auto",anchor="c")
c.setFillColor(PURPLE); c.setFont("XMB",8); c.drawRightString(W-M,665,"REMOTE-FIRST DIGITAL GROWTH STUDIO")
rule(500); eyebrow("PORTFOLIO & BUSINESS MODEL",y=458)
title("Built for Growth.<br/><font color='#C29BFF'>Structured for Scale.</font>",420,35)
y=para("Quality Over Quantity. Trend-Driven Strategy &amp; Creative.",M,322,W-2*M,"quote",20)
y=para("We bring business understanding, market research, and thoughtful creative direction together to help brands build a clearer digital presence.",M,y,475,"body",0)
card(M,183,W-2*M,74,fill=ALT)
para("<b>REMOTE-FIRST</b><br/><font color='#BDB2C8'>Working with businesses anywhere.</font>",M+18,160,214,"small",0)
para("<b>xachmedia.com</b><br/><font color='#BDB2C8'>Research first. Clear scope. Structured delivery.</font>",M+260,160,220,"small",0)
c.showPage()

# 2 / Business model
section(2,"Why Xach Media"); eyebrow("01  /  OUR BUSINESS MODEL")
y=title("A better brief starts with a better question.",635,26)
y=para("We don’t price creativity by a preset count of posts. First, we understand the business, audience, market, and what the work should help people do.",M,y-8,W-2*M,"body",14)
card(M,y,W-2*M,89,fill=ALT); para("“Your style. Our craft. A brand built around you.”",M+20,y-19,W-2*M-40,"quote",0); y-=112
gap=14; cw=(W-2*M-gap)/2
for i,(head,copy) in enumerate([
    ("FAST FOOD & CAFES","Study what is trending in food media, recommend a customer-pulling offer, and build the creative around what could bring buyers through the door."),
    ("HIGH-TRUST BRANDS","For clinics, couture, interiors, specialty coffee, and D2C, develop editorial storytelling and trend-backed hooks that help serious buyers understand the value.")]):
    x=M+i*(cw+gap); card(x,y,cw,163,fill=CARD); c.setFillColor(PURPLE); c.setFont("XMB",7.5); c.drawString(x+16,y-23,head); para(copy,x+16,y-43,cw-32,"small",0)
y-=190; eyebrow("WORKING WITH YOUR VISION",y=y); y-=15
para("Your business sets the direction. We shape the strategy, identity, and creative around your theme and style, helping you build a recognizable presence in your industry from the ground up. Already have a Reel idea? We sharpen its hook and trend angle, then shape it into clear creative direction.",M,y,W-2*M,"body",0)
c.showPage()

# 3 / Founder and confidentiality
section(3,"Founder & Confidentiality"); eyebrow("02  /  THE STUDIO")
y=title("Personal attention. Professional discretion.",635,27)
y=para("<b>Abdul Hadi Khan</b><br/><font color='#C29BFF'>Founder &amp; CEO, Xach Media</font>",M,y-9,W-2*M,"body",18)
y=para("Xach Media is a remote-first studio led by student entrepreneur Abdul Hadi Khan. It brings an attentive, business-first process and creative work shaped around each client’s goals.",M,y,W-2*M,"body",25)
card(M,y,W-2*M,118,fill=ALT); eyebrow("CONFIDENTIALITY IS PART OF THE WORK",M+20,y-25)
para("Before founding Xach Media, Abdul served four freelance clients under strict confidentiality agreements. Their names, work, and private information are intentionally not shown here.",M+20,y-49,W-2*M-40,"body",0)
eyebrow("NO INVENTED PROOF",y=y-154)
para("This portfolio does not use fabricated testimonials, client names, campaign results, or performance statistics. The next-page concepts are original studio explorations, clearly labeled as such.",M,y-170,W-2*M,"body",14)
card(M,252,W-2*M,84); para("<b>Our standard:</b> protect client information, set a clear scope, and show only work that is ours to share.",M+18,230,W-2*M-36,"small",0)
c.showPage()

# 4 / Concepts
section(4,"Original Studio Concepts"); eyebrow("03  /  HOW WE THINK")
y=title("Original studio concepts.",635,29)
y=para("Illustrative creative direction by Xach Media. These are original concepts, not client work or performance claims.",M,y-7,W-2*M,"small",19)
gap=10; cw=(W-2*M-2*gap)/3; top=y; ch=450
items=[
 ("NŪRA","SKINCARE / SOCIAL DIRECTION",[("Business goal","Build confidence in a considered skincare routine."),("Market angle","Ingredient transparency and simple, credible education."),("Creative & offer","A calm routine-led Reel with a thoughtful starter-set invitation."),("Why beyond generic posts","Answers a real buying question instead of filling a posting quota.")]),
 ("OFFSCRIPT","FASHION & CULTURE / BRAND PRESENCE",[("Business goal","Make a distinctive point of view easy to recognize."),("Market angle","Editorial styling, cultural references, and creator-led discovery."),("Creative & offer","A signature-look sequence paired with a limited seasonal edit."),("Why beyond generic posts","A repeatable visual language gives each release a reason to follow.")]),
 ("XACH MEDIA","MOTION & REVEAL DIRECTION",[("Business goal","Introduce the studio with a memorable brand moment."),("Market angle","Short, tactile motion and a clear vertical-video reveal."),("Creative & offer","A logo reveal resolving into the studio’s core positioning."),("Why beyond generic posts","The motion carries the message instead of borrowing a generic trend.")]),
]
for i,item in enumerate(items): concept(M+i*(cw+gap),top,cw,ch,*item)
para("Each direction is a starting point for discussion; final work is researched and tailored to a real brief.",M,top-ch-18,W-2*M,"tiny",0)
c.showPage()

# 5 / Skincare concept
section(5,"Concept 01 | NŪRA"); eyebrow("04  /  ORIGINAL STUDIO CONCEPT")
y=title("NŪRA | Make the routine feel clear.",635,27)
y=para("A speculative skincare concept exploring calm, ingredient-aware education. The visuals and copy are original studio work, not a client campaign.",M,y-8,W-2*M,"body",20)
bottom=concept_feature(y,ROOT/"public"/"xach-concept-nura.jpg","CAMPAIGN INTENT","Make skincare information feel calm, clear, and worth saving.","Warm neutrals, tactile product imagery, and one useful thought per post. Any ingredient details would be checked before publication.")
tile_gap=10; tile_w=(W-2*M-2*tile_gap)/3; tile_top=bottom-17; tile_h=129
content_tile(M,tile_top,tile_w,tile_h,"01","NOTICE","Start with what your skin needs.","Opening education card: invite people to name a routine goal.")
content_tile(M+tile_w+tile_gap,tile_top,tile_w,tile_h,"02","EXPLAIN","One ingredient. One clear reason.","Share plain-language context, checked before publication.")
content_tile(M+2*(tile_w+tile_gap),tile_top,tile_w,tile_h,"03","INVITE","Build a routine you can keep.","Invite a useful question or a visit to the product page.")
eyebrow("THE SEQUENCE",y=tile_top-tile_h-19)
para("Notice a need → explain one idea → invite a next step. No efficacy claim or campaign outcome is implied by this concept.",M,tile_top-tile_h-38,W-2*M,"tiny",0)
c.showPage()

# 6 / Fashion concept
section(6,"Concept 02 | OFFSCRIPT"); eyebrow("05  /  ORIGINAL STUDIO CONCEPT")
y=title("OFFSCRIPT | Give the point of view a shape.",635,26)
y=para("A speculative fashion and culture direction built around a recognizable editorial language. No real label, collection, creator, or results are implied.",M,y-8,W-2*M,"body",20)
bottom=concept_feature(y,ROOT/"public"/"xach-concept-offscript.jpg","CREATIVE INTENT","Give the point of view a shape people can recognize.","A sculptural silhouette, considered detail, and consistent crop create a distinct editorial voice without crowding the product.")
tile_gap=10; tile_w=(W-2*M-2*tile_gap)/3; tile_top=bottom-17; tile_h=129
content_tile(M,tile_top,tile_w,tile_h,"01","POINT OF VIEW","Wear the idea.","Set the visual language through shape, texture, and a short editorial line.")
content_tile(M+tile_w+tile_gap,tile_top,tile_w,tile_h,"02","STYLE","One piece. Three ways.","Show styling choices as a useful, repeatable content format.")
content_tile(M+2*(tile_w+tile_gap),tile_top,tile_w,tile_h,"03","DETAIL","A closer look.","Pair a close crop with a clear route to explore the edit.")
eyebrow("THE SEQUENCE",y=tile_top-tile_h-19)
para("Point of view → practical styling → product detail. Carry the same type, crop, and palette across the sequence.",M,tile_top-tile_h-38,W-2*M,"tiny",0)
c.showPage()

# 7 / Xach Media motion concept
section(7,"Concept 03 | Xach Media"); eyebrow("06  /  MOTION STUDY")
y=title("A brand reveal with a clear ending.",635,28)
y=para("A speculative short-form storyboard for Xach Media. Four simple beats carry the viewer from curiosity to the studio name and its positioning.",M,y-8,W-2*M,"body",18)
frame_gap=12; frame_w=(W-2*M-frame_gap)/2; frame_h=226; frame_top=y
storyboard_frame(M,frame_top,frame_w,frame_h,"01","0.0–1.2s","Open on a dark field; let a precise glint begin the movement.","A single light crosses the frame.","glint")
storyboard_frame(M+frame_w+frame_gap,frame_top,frame_w,frame_h,"02","1.2–2.6s","Let the metallic mark resolve through a clean, controlled reveal.","No extra copy yet.","mark")
storyboard_frame(M,frame_top-frame_h-12,frame_w,frame_h,"03","2.6–4.2s","Bring the brand name into focus and settle the motion.","Xach Media.","resolve")
storyboard_frame(M+frame_w+frame_gap,frame_top-frame_h-12,frame_w,frame_h,"04","4.2–6.0s","Finish on the studio promise and a calm final hold.","Built for Growth. Structured for Scale.","end")
c.showPage()

# 8 / Standalone plan
section(8,"Next-Month Growth Plan"); eyebrow("07  /  STANDALONE SERVICE")
y=title("Next-Month Growth Plan",635,29)
y=para("A strategy PDF for brands that want thoughtful direction before committing to full execution. Built around your business, audience, current trends, Reel concepts, and customer-focused offers.",M,y-7,W-2*M,"body",22)
gap=14; cw=(W-2*M-gap)/2
plans=[("STANDARD DELIVERY","27 days","Deep research and quality analysis for a tailored next-month plan. Best when there is time to understand the business, review the market, and develop clear direction.","STANDARD RATE"),("URGENT / RUSH DELIVERY","3 days","Priority turnaround for brands that need a plan sooner. Availability is confirmed before booking; a higher rush fee applies.","HIGHER RUSH FEE")]
for i,(label,days,copy,fee) in enumerate(plans):
    x=M+i*(cw+gap); card(x,y,cw,249,fill=ALT if i else CARD); c.setFillColor(PURPLE); c.setFont("XMB",7.1); c.drawString(x+18,y-25,label)
    c.setFillColor(INK); c.setFont("XMB",29); c.drawString(x+18,y-66,days); para(copy,x+18,y-91,cw-36,"small",0)
    c.setFillColor(LAVENDER); c.setFont("XMB",7.5); c.drawString(x+18,y-223,fee)
y-=280; eyebrow("WHAT THE PLAN CAN INCLUDE",y=y)
for i,item in enumerate(["Business and audience research","Current market and trend review","Reel hooks and creative concepts","Customer-pulling offer direction","A clear next-month content plan"]):
    yy=y-25-i*25; c.setFillColor(PURPLE); c.circle(M+4,yy+3,2.3,fill=1,stroke=0); c.setFillColor(MUTED); c.setFont("XM",9.6); c.drawString(M+16,yy,item)
card(M,112,W-2*M,47,fill=ALT); para("Investment and availability are confirmed with you before work starts.",M+16,94,W-2*M-32,"small",0)
c.showPage()

# 6 / Process and payment terms
section(9,"Process & Terms"); eyebrow("08  /  HOW WORKING TOGETHER STARTS")
y=title("Thoughtful work. Clear steps.",635,29)-16
steps=[("01","Discovery","We understand your business, current ideas, goals, audience, and intended scope."),("02","Quality analysis & trend research","We study the business and relevant market shifts before deciding what is worth making."),("03","Creative direction & execution","We shape the research into tailored concepts and agreed creative deliverables."),("04","Refinement for stronger reach","We review, refine, and deliver with clear approvals. Specific reach or sales outcomes are not guaranteed.")]
for n,head,copy in steps:
    card(M,y,W-2*M,73,fill=CARD); c.setFillColor(PURPLE); c.setFont("XMB",10); c.drawString(M+18,y-23,n)
    c.setFillColor(INK); c.setFont("XMB",11); c.drawString(M+55,y-23,head); para(copy,M+55,y-37,W-2*M-74,"tiny",0); y-=85
card(M,y-4,W-2*M,66,fill=colors.HexColor("#21172B"),stroke=colors.HexColor("#725394"))
para("<b>40% advance before work starts</b><br/><font color='#BDB2C8'>Remaining 60% on delivery, as set out in your signed agreement.</font>",M+18,y-25,W-2*M-36,"small",0)
c.showPage()

# 7 / Free first step
section(10,"Three Free Ideas"); eyebrow("09  /  A SIMPLE FIRST STEP")
y=title("Get 3 Free Trend & Growth Ideas",635,27)
y=para("Share your business name, page or website, and the goal you are working toward. Xach Media will share three tailored ideas within 24 hours, with zero obligation to book further work.",M,y-10,W-2*M,"body",24)
ideas=[("TREND ANGLE","A timely content angle that makes sense for your audience and category."),("OFFER IDEA","A customer-focused promotion or invitation shaped to your business."),("REEL CONCEPT","A short-form video hook and direction to consider before deciding what comes next.")]
cw=(W-2*M-24)/3
for i,(label,copy) in enumerate(ideas):
    x=M+i*(cw+12); card(x,y,cw,145,fill=ALT); c.setFillColor(PURPLE); c.setFont("XMB",7.3); c.drawString(x+15,y-24,label); para(copy,x+15,y-46,cw-30,"small",0)
y-=178; eyebrow("SEND THREE DETAILS",y=y)
for i,item in enumerate(["Your business name","Your page or website","One goal you want to move toward"]):
    yy=y-26-i*25; c.setFillColor(PURPLE); c.circle(M+4,yy+3,2.2,fill=1,stroke=0); c.setFillColor(MUTED); c.setFont("XM",10); c.drawString(M+17,yy,item)
card(M,152,W-2*M,72,fill=colors.HexColor("#21172B"),stroke=colors.HexColor("#725394"))
para("<b>Remote team | Replies within 24 hours</b><br/><font color='#BDB2C8'>No obligation. Just a useful starting point for your next decision.</font>",M+18,130,W-2*M-36,"small",0)
c.showPage()

# 8 / Contact
section(11,"Contact Xach Media")
c.drawImage(str(LOGO),M,530,width=115,height=115,preserveAspectRatio=True,mask="auto",anchor="c")
eyebrow("10  /  START A CONVERSATION",y=480)
y=title("Good work begins with a clear conversation.",448,30)
y=para("Share your business, your goals, and the idea you would like to explore. We will discuss the right scope, timing, and next step with you.",M,y-8,W-2*M,"body",26)
rule(y); y-=28
contacts=[("WEBSITE","xachmedia.com","https://www.xachmedia.com/"),("LINKEDIN | XACH MEDIA","linkedin.com/company/xachmedia","https://www.linkedin.com/company/xachmedia"),("LINKEDIN | ABDUL HADI KHAN","linkedin.com/in/abdul-hadi-khan-/","https://www.linkedin.com/in/abdul-hadi-khan-/"),("EMAIL","xachmedia@gmail.com","mailto:xachmedia@gmail.com"),("CALL / WHATSAPP","+92 345 3186700","https://wa.me/923453186700")]
for label,value,url in contacts:
    c.setFillColor(SOFT); c.setFont("XMB",7.2); c.drawString(M,y,label); c.setFillColor(LAVENDER); c.setFont("XM",10.7); c.drawString(M+164,y-1,value)
    c.linkURL(url,(M+160,y-7,W-M,y+12),relative=0,thickness=0); y-=31
card(M,y-3,W-2*M,64,fill=ALT)
para("<b>Remote team | Replies within 24 hours.</b><br/><font color='#BDB2C8'>40% advance before work starts | remaining 60% on delivery.</font>",M+18,y-25,W-2*M-36,"small",0)
c.save(); shutil.copy2(OUT,PUB)
print(f"Created {OUT}")
print(f"Hosted copy {PUB}")
