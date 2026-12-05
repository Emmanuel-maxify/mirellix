# Maps the rendered forms onto the brand blue family.
from PIL import Image
import numpy as np, glob
stops = [0, .25, .5, .72, .9, 1]
cols = np.array([[4,12,56],[10,56,180],[15,96,255],[71,200,255],[196,238,255],[255,255,255]])
for n in ['hero', 's-web', 's-brand', 's-uiux', 's-strategy', 's-content']:
    a = np.array(Image.open(f'/home/claude/mirellix-v1/public/img/{n}.webp').convert('RGBA')).astype(np.float32)
    l = a[..., :3] @ np.array([.3, .59, .11]) / 255
    lo, hi = np.percentile(l[a[..., 3] > 200], [1, 99.3]); l = np.clip((l - lo) / (hi - lo), 0, 1)
    rgb = np.dstack([np.interp(l, stops, cols[:, i]) for i in range(3)])
    Image.fromarray(np.dstack([rgb, a[..., 3]]).astype(np.uint8), 'RGBA').save(f'public/img/{n}.webp', quality=90, method=6)
