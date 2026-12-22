from pathlib import Path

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
LOGO = ROOT / "public" / "xach-purple-logo.png"
FONT_PAIRS = [
    (Path(r"C:\Windows\Fonts\arial.ttf"), Path(r"C:\Windows\Fonts\arialbd.ttf")),
    (Path("/usr/share/fonts/truetype/liberation2/LiberationSans-Regular.ttf"), Path("/usr/share/fonts/truetype/liberation2/LiberationSans-Bold.ttf")),
    (Path("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"), Path("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf")),
]
REGULAR, BOLD = next(((regular, bold) for regular, bold in FONT_PAIRS if regular.is_file() and bold.is_file()), (None, None))
if not REGULAR:
    raise RuntimeError("Install Arial, Liberation Sans, or DejaVu Sans to build the portfolio PDF.")
pdfmetrics.registerFont(TTFont("XM", str(REGULAR)))
pdfmetrics.registerFont(TTFont("XMB", str(BOLD)))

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
BODY = ParagraphStyle("body", fontName="XM", fontSize=9.6, leading=14.5, textColor=MUTED, alignment=TA_LEFT)
SMALL = ParagraphStyle("small", fontName="XM", fontSize=8.1, leading=11.4, textColor=MUTED, alignment=TA_LEFT)
TITLE = ParagraphStyle("title", fontName="XMB", fontSize=28, leading=32, textColor=INK, alignment=TA_LEFT)
c = None
PAGE_COUNT = 8


def paragraph(text, x, top, width, style=BODY, gap=8):
    block = Paragraph(text, style)
    _, height = block.wrap(width, H)
    block.drawOn(c, x, top - height)
    return top - height - gap


def page(number, label):
    c.setFillColor(BG)
    c.rect(0, 0, W, H, fill=1, stroke=0)
    c.saveState()
    for radius, alpha in [(120, .028), (92, .022), (66, .018)]:
        c.setFillColor(colors.HexColor("#9A61C4"))
        c.setFillAlpha(alpha)
        c.circle(W + 84, H - 126, radius, fill=1, stroke=0)
    c.restoreState()
    if number > 1:
        c.drawImage(str(LOGO), M, H - 63, width=31, height=31, preserveAspectRatio=True, mask="auto", anchor="c")
        c.setFillColor(INK); c.setFont("XMB", 10); c.drawString(M + 40, H - 44, "XACH MEDIA")
        c.setFillColor(SOFT); c.setFont("XM", 7.5); c.drawRightString(W - M, H - 43, label.upper())
        line(H - 75)
    line(45)
    c.setFillColor(SOFT); c.setFont("XM", 7.3)
    c.drawString(M, 29, "XACH MEDIA  |  BUILT FOR GROWTH. STRUCTURED FOR SCALE.")
    c.drawRightString(W - M, 29, f"{number:02d}  /  {PAGE_COUNT:02d}")


def line(y):
    c.setStrokeColor(LINE); c.setLineWidth(.75); c.line(M, y, W - M, y)


def heading(text, eyebrow, y=635):
    c.setFillColor(PURPLE); c.setFont("XMB", 7.5); c.drawString(M, y, eyebrow.upper())
    block = Paragraph(text, TITLE); _, height = block.wrap(W - 2 * M, 100); block.drawOn(c, M, y - 16 - height)
    return y - 29 - height


def info_card(x, top, width, height, label, title, copy, fill=CARD):
    c.setFillColor(fill); c.setStrokeColor(LINE); c.setLineWidth(.8)
    c.roundRect(x, top - height, width, height, 9, fill=1, stroke=1)
    c.setFillColor(PURPLE); c.setFont("XMB", 6.8); c.drawString(x + 15, top - 23, label.upper())
    yy = paragraph(title, x + 15, top - 34, width - 30, ParagraphStyle("label",parent=SMALL,fontName="XMB",textColor=INK,fontSize=10,leading=12), 6) if title else top - 32
    paragraph(copy, x + 15, yy, width - 30, SMALL, 0)


OUT.parent.mkdir(parents=True, exist_ok=True)
c = canvas.Canvas(str(OUT), pagesize=letter, pageCompression=1)
c.setTitle("Xach Media | Agency Portfolio")
c.setAuthor("Abdul Hadi Khan, Xach Media")
c.setSubject("Services, client collaborations, and working process")

# 1 — Cover
page(1, "Portfolio")
c.setStrokeColor(colors.HexColor("#533677"))
for i in range(14):
    c.saveState()
    c.translate(423,548)
    c.rotate(i*5-32)
    c.ellipse(-240,-64,240,64)
    c.restoreState()
c.drawImage(str(LOGO), 326, 458, 180, 180, mask="auto")
c.setFillColor(PURPLE)
c.setFont("XMB",10)
c.drawString(M,720,"AGENCY PORTFOLIO     /     PAKISTAN")
c.setFillColor(INK)
c.setFont("XMB",63)
c.drawString(M,336,"Xach Media")
paragraph("Built for Growth.<br/><font color='#C29BFF'>Structured for Scale.</font>", M, 302, 500, TITLE)
paragraph("Social media management, content planning and Reel production for businesses in Pakistan and abroad.", M, 192, 400, ParagraphStyle("lead",parent=BODY,fontSize=14,leading=20))
c.setFont("XMB",10)
c.drawString(M,92,"Abdul Hadi Khan   /   Founder & CEO")
c.linkURL("https://www.xachmedia.com/",(0,0,W,H))
c.showPage()

page(2, "Services & Expertise")
y = heading("A clear scope.<br/><font color='#C29BFF'>Work built around your business.</font>", "Services & Expertise")
services = [
    ("Business Digitalization", "Help traditional and offline businesses establish a useful online presence. Platforms are selected for the business; wider scope increases pricing."),
    ("7-Day Research & Content Planning", "Research the business, niche, and current trends, then deliver the upcoming content plan in a project file."),
    ("Reel Production & Editing", "Create and edit short-form videos around the theme and sample agreed during research."),
    ("SEO", "Search support scoped to the business goals and agreed deliverables."),
    ("Paid Ads", "Campaign support with responsibilities, budget arrangements, and scope agreed in writing."),
    ("Social Media Management", "Ongoing planning and publishing support across the platforms agreed for the business."),
]
gap = 12; width = (W - 2 * M - 2 * gap) / 3; height = 176
for index, (name, copy) in enumerate(services):
    col, row = index % 3, index // 3
    info_card(M + col * (width + gap), y - row * (height + gap), width, height, f"{index + 1:02d} / SERVICE", name, copy, ALT if index % 2 else CARD)
card_bottom = y - 2 * (height + gap) - 6
paragraph("<b>No fixed platform list.</b> Channels, deliverables, timing, and investment are confirmed before work begins.", M, card_bottom - 12, W - 2 * M, SMALL, 0)
c.showPage()

# 3 — Client collaborations
def project(number, name, category, logo, width, height, brief, role, client, slug):
    page(number, "Current clients")
    heading(name, category, 665)
    c.setFillColor(colors.HexColor("#090D10"))
    c.roundRect(M,397,W-2*M,188,12,stroke=0,fill=1)
    c.drawImage(str(ROOT/"public"/logo),(W-width)/2,491-height/2,width,height,mask="auto")
    for index,(label,copy) in enumerate([("THE BRIEF",brief),("XACH MEDIA",role),("CLIENT TEAM",client)]):
        y = 350-index*78
        line(y+18)
        c.setFont("XMB",9)
        c.setFillColor(PURPLE)
        c.drawString(M,y,label)
        paragraph(copy,M+126,y+10,381,ParagraphStyle("detail",parent=BODY,fontSize=12,leading=17))
    c.setFillColor(LAVENDER)
    c.setFont("XMB",11)
    c.drawString(M,94,"View this project on xachmedia.com  >")
    c.linkURL("https://www.xachmedia.com/work/"+slug,(M,80,W-M,116))
    c.showPage()

project(3,"Clean Wheels PK","Automotive content planning / Karachi","clean-wheels-pk.png",144,144,
        "Clean Wheels PK buys, restores and resells cars. Every car comes in with a different story to tell.",
        "For each new car, we research content ideas and put them into a PDF the workshop team can use when filming.",
        "Clean Wheels PK records the restoration and edits the final video.",
        "clean-wheels-pk-content-planning")
project(4,"Grid &amp; Logic","Social content production","grid-and-logic.png",288,82,
        "Grid &amp; Logic already has a content plan. The team needs a creative partner to bring its ideas to life.",
        "We turn the topics the team supplies into finished social posts and Reels.",
        "Grid &amp; Logic chooses what to cover and plans its own content in-house.",
        "grid-and-logic-social-content")

page(5, "Process & Team")
y = heading("Research first.<br/><font color='#C29BFF'>Structured execution next.</font>", "How Work Moves")
steps = [
    ("01 / DISCOVERY", "Understand the business, goals, audience, and responsibilities."),
    ("02 / 7-DAY RESEARCH", "Study the business and trends; deliver the upcoming content plan as a project file. No editing or uploading during research."),
    ("03 / 30-DAY EXECUTION", "Create and edit the agreed content, then deliver it in the agreed schedule and format."),
    ("04 / REVIEW & NEXT CYCLE", "Review approvals and revisions, then agree on the next cycle and scope."),
]
step_top = y - 6
for label, copy in steps:
    info_card(M, step_top, W - 2 * M, 73, label, "", copy)
    step_top -= 84
info_card(M, step_top - 6, W - 2 * M, 91, "DEDICATED TEAM OPTION", "1–5 specialists", "Depending on scope and investment, a dedicated team can focus on one business, with an exclusive on-site option at one location.", ALT)
c.showPage()

# 5 — Policies: payment and planning
page(6, "Policies / Payment & Planning")
y = heading("Clear terms.<br/><font color='#C29BFF'>Shared expectations.</font>", "Policies / 01")
policy_one = [
    ("Payment split: 40% / 60%", "A 40% advance is due before work or the contract starts. The remaining 60% is due on completion or per the signed contract."),
    ("Account ownership and access", "Client accounts are 100% owned by the client. Xach Media retains login access until the remaining 60% is cleared."),
    ("Overdue payment", "Missed payments may pause delivery and prevent future bookings."),
    ("Initial cycle and contract length", "The initial cycle is 37 days: seven days of research and 30 days of execution. There is no fixed minimum contract length; the agreed length is written into the contract."),
    ("Seven-day research and pricing", "Research delivers a project file with the upcoming content plan. No editing or uploading takes place. Standalone research is priced by business size; it is included at no extra charge with a Reel or monthly package. The 40% advance still applies."),
    ("Client cooperation and footage", "Clients share their theme, goals, and key information. Raw-footage deadlines are set per business in the contract. Late footage may cause delays or missed posting slots for which Xach Media is not responsible."),
]
for index, (label, copy) in enumerate(policy_one):
    col, row = index % 2, index // 2
    info_card(M + col * ((W - 2 * M) / 2 + 7), y - row * 147, (W - 2 * M - 14) / 2, 132, f"{index + 1:02d} / POLICY", label, copy, ALT if index % 2 else CARD)
c.showPage()

# 6 — Policies: delivery and protections
page(7, "Policies / Delivery & Protection")
y = heading("Careful delivery.<br/><font color='#C29BFF'>Clear boundaries.</font>", "Policies / 02")
policy_two = [
    ("Approvals and revisions", "A mandatory 24-hour approval window applies to scheduled or bulk content. Each edit includes up to three minor revisions based on the research theme and sample."),
    ("Cancellations and pauses", "The 40% advance is non-refundable if the client cancels. Mid-contract pauses must be agreed before signing; otherwise, the daily fee stated in the contract applies."),
    ("Platforms and extra services", "There is no fixed platform list; pricing reflects platform count and scope. SEO, paid ads, additional platforms, and out-of-scope work must be agreed before signing and require extra payment or a separate contract."),
    ("Dedicated team", "A team of 1–5 specialists, including an exclusive on-site option at one location, may be agreed for suitable goals, scope, and investment."),
    ("English and mutual NDA", "All content and captions are in English. A mutual NDA protects both parties and remains active after the contract ends."),
    ("No guaranteed results", "Xach Media does not guarantee specific sales, revenue, or reach. We commit to structured planning, timely delivery, and our best effort."),
]
for index, (label, copy) in enumerate(policy_two):
    col, row = index % 2, index // 2
    info_card(M + col * ((W - 2 * M) / 2 + 7), y - row * 147, (W - 2 * M - 14) / 2, 132, f"{index + 7:02d} / POLICY", label, copy, ALT if index % 2 else CARD)
c.showPage()

# 7 — Contact
page(8, "Contact Xach Media")
c.drawImage(str(LOGO), M, 513, width=106, height=106, preserveAspectRatio=True, mask="auto", anchor="c")
y = heading("Start with a<br/><font color='#C29BFF'>clear conversation.</font>", "Contact Xach Media", 458)
y = paragraph("Tell us about your business and what you would like to achieve. We’ll discuss a suitable scope, timeline, and next step.", M, y - 8, W - 2 * M, BODY, 24)
contacts = [
    ("WEBSITE", "xachmedia.com", "https://www.xachmedia.com/"),
    ("EMAIL", "xachmedia@gmail.com", "mailto:xachmedia@gmail.com"),
    ("CALL / WHATSAPP", "+92 3453186700", "https://wa.me/923453186700"),
]
for label, value, url in contacts:
    line(y + 12)
    c.setFillColor(SOFT); c.setFont("XMB", 7.3); c.drawString(M, y - 5, label)
    c.setFillColor(LAVENDER); c.setFont("XM", 11); c.drawString(M + 164, y - 6, value)
    c.linkURL(url, (M + 158, y - 12, W - M, y + 2), relative=0, thickness=0)
    y -= 38
c.setFillColor(PURPLE); c.setFont("XMB", 8); c.drawString(M, y - 10, "REMOTE TEAM  |  REPLIES WITHIN 24 HOURS")
c.save()
