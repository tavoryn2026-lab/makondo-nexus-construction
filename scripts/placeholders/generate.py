"""Generate on-brand architectural placeholder images (no photographs)."""
import sys, json, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter

CHAR = (26, 27, 30); CHAR2 = (38, 40, 44); STEEL = (190, 191, 195); ACCENT = (61, 187, 126)  # Nexus green
FONT = "/usr/share/fonts/opentype/inter/InterDisplay-Medium.otf"
MONO = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"

def base(w, h):
    im = Image.new("RGB", (w, h), CHAR)
    d = ImageDraw.Draw(im)
    # vertical gradient
    for y in range(h):
        t = y / h
        c = tuple(int(CHAR[i] + (CHAR2[i] - CHAR[i]) * (1 - t) * 0.9) for i in range(3))
        d.line([(0, y), (w, y)], fill=c)
    step = w // 30
    for x in range(0, w, step):
        d.line([(x, 0), (x, h)], fill=(44, 46, 50), width=1)
    for y in range(0, h, step):
        d.line([(0, y), (w, y)], fill=(44, 46, 50), width=1)
    return im, d

def L(d, pts, s, col=STEEL, wd=None):
    d.line([(x * s[0] + s[2], y * s[1] + s[3]) for x, y in pts], fill=col, width=wd or max(3, int(s[0] * 4)), joint="curve")

def R(d, x0, y0, x1, y1, s, col=STEEL, wd=None):
    L(d, [(x0, y0), (x1, y0), (x1, y1), (x0, y1), (x0, y0)], s, col, wd)

# Drawings on a 1000 x 600 canvas, centred.
def house(d, s):
    R(d, 250, 300, 750, 520, s); L(d, [(220, 310), (500, 140), (780, 310)], s)
    R(d, 300, 360, 400, 440, s); R(d, 600, 360, 700, 440, s); R(d, 460, 400, 540, 520, s)
    L(d, [(150, 520), (850, 520)], s, ACCENT)
def villa(d, s):
    R(d, 180, 300, 560, 520, s); R(d, 520, 220, 820, 400, s); R(d, 600, 400, 820, 520, s)
    R(d, 220, 340, 520, 470, s); L(d, [(140, 220), (860, 220)], s, ACCENT)
    L(d, [(140, 540), (880, 540)], s)
def tower(d, s):
    R(d, 380, 80, 620, 540, s)
    for y in range(120, 540, 50): L(d, [(380, y), (620, y)], s)
    for x in (440, 500, 560): L(d, [(x, 80), (x, 540)], s)
    L(d, [(250, 540), (750, 540)], s, ACCENT)
def crane(d, s):
    L(d, [(300, 560), (300, 90)], s); L(d, [(330, 560), (330, 90)], s)
    for y in range(110, 560, 40): L(d, [(300, y), (330, y + 20)], s)
    L(d, [(150, 110), (850, 110)], s, ACCENT); L(d, [(150, 140), (850, 140)], s)
    L(d, [(315, 40), (150, 110)], s); L(d, [(315, 40), (850, 110)], s)
    L(d, [(700, 140), (700, 330)], s); R(d, 660, 330, 740, 380, s, ACCENT)
    R(d, 450, 380, 820, 560, s)
def warehouse(d, s):
    L(d, [(140, 520), (140, 280), (500, 160), (860, 280), (860, 520), (140, 520)], s)
    for x in range(220, 860, 80): L(d, [(x, 520), (x, 300 - (abs(500 - x) * -0.0))], s)
    for x in (240, 400, 560, 720): R(d, x, 420, x + 100, 520, s, ACCENT)
def pipe(d, s):
    L(d, [(100, 300), (900, 300)], s); L(d, [(100, 300), (250, 520), (750, 520), (900, 300)], s)
    for cx in (330, 500, 670):
        d.ellipse([cx * s[0] + s[2] - 70 * s[0], 440 * s[1] + s[3] - 70 * s[1], cx * s[0] + s[2] + 70 * s[0], 440 * s[1] + s[3] + 70 * s[1]], outline=ACCENT, width=max(3, int(s[0] * 4)))
    L(d, [(100, 300), (100, 200), (300, 200)], s)
def plan(d, s):
    R(d, 200, 100, 800, 520, s); L(d, [(200, 300), (520, 300), (520, 520)], s); L(d, [(520, 220), (800, 220)], s)
    L(d, [(360, 100), (360, 300)], s); L(d, [(650, 220), (650, 520)], s)
    L(d, [(200, 560), (800, 560)], s, ACCENT); L(d, [(200, 550), (200, 570)], s, ACCENT); L(d, [(800, 550), (800, 570)], s, ACCENT)
    L(d, [(840, 100), (840, 520)], s, ACCENT)
def interior(d, s):
    L(d, [(100, 520), (350, 360), (650, 360), (900, 520)], s); L(d, [(350, 360), (350, 100)], s); L(d, [(650, 360), (650, 100)], s)
    L(d, [(350, 100), (100, 40)], s); L(d, [(650, 100), (900, 40)], s)
    for x in (400, 500, 600): L(d, [(x, 150), (x, 330)], s)
    R(d, 380, 140, 620, 330, s, ACCENT)
    L(d, [(220, 470), (420, 400), (580, 400), (780, 470)], s)
def frame(d, s):
    for x in (220, 400, 580, 760): L(d, [(x, 540), (x, 140)], s)
    for y in (140, 270, 400): L(d, [(180, y), (800, y)], s)
    L(d, [(220, 540), (400, 400)], s, ACCENT); L(d, [(580, 400), (760, 540)], s, ACCENT)
    L(d, [(120, 540), (880, 540)], s)
def earth(d, s):
    L(d, [(80, 520), (300, 520), (380, 440), (620, 440), (700, 360), (920, 360)], s)
    L(d, [(420, 440), (420, 370), (560, 370), (560, 440)], s, ACCENT)
    L(d, [(560, 380), (680, 250), (780, 300)], s, ACCENT); L(d, [(780, 300), (800, 360)], s, ACCENT)
    for x in range(100, 300, 40): L(d, [(x, 540), (x + 20, 560)], s)

def portrait(d, s):
    cx = 500
    d.ellipse([(cx - 95) * s[0] + s[2], 120 * s[1] + s[3], (cx + 95) * s[0] + s[2], 330 * s[1] + s[3]], outline=STEEL, width=max(3, int(s[0] * 4)))
    L(d, [(260, 560), (290, 440), (400, 380), (600, 380), (710, 440), (740, 560)], s)
    L(d, [(200, 560), (800, 560)], s, ACCENT)
def document(d, s):
    R(d, 260, 60, 640, 560, s)
    for y in range(140, 520, 40): L(d, [(290, y), (610, y)], s)
    for x in (380, 450, 530): L(d, [(x, 120), (x, 520)], s)
    R(d, 530, 300, 610, 340, s, ACCENT)
    R(d, 560, 140, 860, 460, s); L(d, [(600, 200), (820, 200)], s, ACCENT)
    for y in (250, 290, 330, 370, 410): L(d, [(600, y), (820, y)], s)
DRAW = dict(portrait=portrait, document=document, house=house, villa=villa, tower=tower, crane=crane, warehouse=warehouse, pipe=pipe, plan=plan, interior=interior, frame=frame, earth=earth)

def make(path, w, h, kind, label):
    im, d = base(w, h)
    sc = min(w / 1000, h / 600) * 0.74
    ox = (w - 1000 * sc) / 2; oy = (h - 600 * sc) / 2 - h * 0.04
    DRAW[kind](d, (sc, sc, ox, oy))
    m = int(w * 0.04)
    f1 = ImageFont.truetype(MONO, max(14, int(w / 95)))
    f2 = ImageFont.truetype(FONT, max(18, int(w / 55)))
    d.rectangle([m, h - m - int(w / 40) - int(w / 95) * 3, m + int(w / 220), h - m], fill=ACCENT)
    d.text((m + int(w / 70), h - m - int(w / 40) - int(w / 95) * 3), "IMAGE PLACEHOLDER", font=f1, fill=ACCENT)
    d.text((m + int(w / 70), h - m - int(w / 40) - int(w / 95)), label, font=f2, fill=(230, 230, 232))
    im.save(path, "JPEG", quality=82, optimize=True, progressive=True)

if __name__ == "__main__":
    for spec in json.load(open(sys.argv[1])):
        make(**spec)
