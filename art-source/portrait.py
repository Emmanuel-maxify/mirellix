# Face, skin and hair are left exactly as photographed. Only the cut-out edge is tidied,
# and a second version recolours the jacket. Run: python3 portrait.py cutout.png out_dir
from PIL import Image, ImageDraw
import numpy as np, cv2, sys
SRC = sys.argv[1] if len(sys.argv) > 1 else '/mnt/user-data/uploads/1a3a1432-image.png'
OUT = sys.argv[2] if len(sys.argv) > 2 else '/home/claude/mirellix/public/img/'
a = np.array(Image.open(SRC).convert('RGBA')); rgb = a[..., :3].copy(); al = a[..., 3]
al = cv2.GaussianBlur(cv2.erode(al, np.ones((3, 3), np.uint8)), (0, 0), 0.6)
edge = (al > 0) & (cv2.erode((a[..., 3] > 250).astype(np.uint8), np.ones((7, 7), np.uint8)) == 0)
filled = cv2.inpaint(rgb, edge.astype(np.uint8) * 255, 3, cv2.INPAINT_TELEA)
fringe = edge & (rgb.mean(2) > filled.mean(2) + 16); rgb[fringe] = filled[fringe]

def poly(points):
    m = Image.new('L', (1024, 1536), 0); ImageDraw.Draw(m).polygon(points, fill=255)
    return np.array(m).astype(np.float32) / 255
jacket = np.maximum(
    poly([(-5,870),(130,780),(250,745),(322,720),(344,708),(352,748),(368,800),(420,900),(480,1010),(520,1080),(575,1200),(628,1345),(668,1450),(700,1540),(-5,1540)]),
    poly([(698,730),(716,745),(750,760),(862,780),(940,820),(1030,860),(1030,1540),(850,1540),(848,1370),(815,1200),(790,1080),(765,975),(735,880),(705,775)]))
tie = poly([(540,945),(585,895),(655,888),(678,910),(655,995),(668,1030),(690,1085),(745,1240),(795,1420),(820,1540),(700,1540),(655,1400),(600,1230),(592,1040),(600,1005)])
lum = (rgb.astype(np.float32) / 255) @ np.array([0.3, 0.59, 0.11])
dark = np.clip((0.55 - lum) / 0.2, 0, 1)
mask = cv2.GaussianBlur(jacket * (1 - tie) * dark, (0, 0), 0.8)[..., None]
stops = np.array([0, .05, .11, .18, .28, .55])
cols = np.array([[3,12,48],[8,42,128],[18,88,214],[44,130,246],[112,188,255],[225,242,255]]) / 255
suit = np.dstack([np.interp(lum, stops, cols[:, i]) for i in range(3)])
blue = (rgb / 255 * (1 - mask) + suit * mask) * 255

def save(col, name):
    full = Image.fromarray(np.dstack([np.clip(col, 0, 255).astype(np.uint8), al]), 'RGBA')
    canvas = Image.new('RGBA', (1024, 1280), (0, 0, 0, 0)); canvas.paste(full.crop((0, 0, 1024, 1240)), (0, 40))
    for w in (1024, 640): canvas.resize((w, w * 5 // 4), Image.LANCZOS).save(f'{OUT}{name}-{w}.webp', quality=92, method=6)
    return canvas
shot = save(rgb.astype(np.float32), 'portrait'); b = save(blue, 'portrait-blue')
sheet = Image.new('RGB', (2048, 1280), (10, 22, 70)); sheet.paste(shot, (0, 0), shot); sheet.paste(b, (1024, 0), b)
sheet.resize((1400, 875)).save('/home/claude/art/p4.jpg')
