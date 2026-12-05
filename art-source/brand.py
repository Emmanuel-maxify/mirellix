# Mirellix identity boards and social share image. Run from the project folder.
from playwright.sync_api import sync_playwright
from PIL import Image
import base64, io
def data(p, t): return f'data:{t};base64,' + base64.b64encode(open(p, 'rb').read()).decode()
NM = 'node_modules/@fontsource-variable/'
F = ''.join(f"@font-face{{font-family:{n};src:url({data(NM+p,'font/woff2')});font-weight:100 900;font-stretch:62% 125%}}" for n, p in [('A', 'archivo/files/archivo-latin-wdth-normal.woff2'), ('G', 'geist/files/geist-latin-wght-normal.woff2')])
css = F + "*{margin:0;padding:0;box-sizing:border-box}body{overflow:hidden;font-family:G;position:relative}div,img,p,h1,h2{position:absolute}h1,h2,.d{font-family:A;font-stretch:118%;font-weight:800;letter-spacing:-.03em;line-height:.96;text-transform:uppercase}"
def mark(s, a='#fff', b='#47c8ff'): return f"<svg width='{s}' height='{s}' viewBox='0 0 40 40'><path d='M4 35V5l15 15v14l-8-8v9Z' fill='{a}'/><path d='M36 35V5L21 20v14l8-8v9Z' fill='{b}'/></svg>"
hero = data('public/img/hero.webp', 'image/webp'); me = data('public/img/portrait-blue-1024.webp', 'image/webp')
bg = "background:radial-gradient(900px 700px at 80% 10%,rgba(15,91,255,.85),transparent 68%),#050a1f;color:#f2f7ff"
one = f"<body style='width:1600px;height:1100px;{bg}'><img src='{hero}' style='right:-60px;top:-30px;width:900px'><div style='left:90px;top:80px'>{mark(90)}</div><h1 style='left:90px;bottom:80px;font-size:176px'>Look as<br>good as<br>you are.</h1></body>"
tiles = [(40,40,750,620,'#0f5bff','#fff',f"<div style='left:170px;top:110px'>{mark(400,'#fff','#8fe0ff')}</div>"),
 (810,40,750,300,'#050a1f','#47c8ff',"<h2 style='left:40px;top:110px;font-size:93px'>Mirellix</h2>"),
 (810,360,240,300,'#47c8ff','#050a1f',"<p style='left:22px;bottom:22px;font-size:20px'>#47C8FF</p>"),
 (1070,360,240,300,'#0f5bff','#fff',"<p style='left:22px;bottom:22px;font-size:20px'>#0F5BFF</p>"),
 (1330,360,230,300,'#0b1744','#fff',"<p style='left:22px;bottom:22px;font-size:20px'>#0B1744</p>"),
 (40,680,1520,380,'#fff','#050a1f',"<h2 style='left:50px;top:70px;font-size:160px;text-transform:none'>Aa Bb Cc 123</h2><p style='left:56px;bottom:60px;font-size:30px'>Archivo, set wide, for headlines. Geist for reading.</p>")]
two = "<body style='width:1600px;height:1100px;background:#dce8ff'>" + ''.join(f"<div style='left:{x}px;top:{y}px;width:{w}px;height:{h}px;background:{c};color:{f};overflow:hidden'>{t}</div>" for x,y,w,h,c,f,t in tiles) + "</body>"
og = f"<body style='width:1200px;height:630px;{bg}'><div style='right:40px;top:60px;width:470px;height:640px;border-radius:300px 300px 0 0;background:linear-gradient(#47c8ff,#0f5bff 55%,#07185c)'></div><img src='{me}' style='right:20px;bottom:0;width:510px'><div style='left:64px;top:52px;display:flex;gap:14px;align-items:center;width:400px;height:50px'>{mark(46)}<span class=d style='font-size:30px;text-transform:none'>Mirellix</span></div><h1 style='left:64px;bottom:70px;font-size:92px'>Look as<br>good as<br>you are.</h1></body>"
with sync_playwright() as p:
    b = p.chromium.launch()
    for html, name, size in [(one, 'mirellix-1', (1600, 1100)), (two, 'mirellix-2', (1600, 1100)), (og, 'og', (1200, 630))]:
        pg = b.new_page(viewport={'width': size[0], 'height': size[1]}); pg.set_content(f'<!doctype html><meta charset=utf-8><style>{css}</style>{html}'); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(300)
        im = Image.open(io.BytesIO(pg.screenshot())).convert('RGB')
        if name == 'og': im.save('public/og.jpg', quality=88)
        else:
            for w in (1600, 800): im.resize((w, w * 11 // 16), Image.LANCZOS).save(f'public/img/work/{name}-{w}.webp', quality=82, method=6)
        pg.close()
    b.close()
