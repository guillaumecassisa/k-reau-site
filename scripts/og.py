"""Images de partage Open Graph 1200 × 630 (JPEG) à partir des vraies photos du site.
Usage : python3 scripts/og.py            (ne crée que les images manquantes)
        python3 scripts/og.py --tous     (régénère tout)
Sortie : img/og/produits/<slug>.jpg, img/og/collections/<cle>.jpg, img/og/pages/<nom>.jpg
- photo sur fond uni : le fond est prolongé à gauche et à droite, le carreau reste entier ;
- photo sur fond texturé : la photo, entière, est posée sur une version floutée d'elle-même ;
- collections : trois modèles de la collection côte à côte sur le fond du site."""
import os, sys, json, re, cv2, numpy as np
from PIL import Image

R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
W, H = 1200, 630
FOND = (240, 245, 247)  # --ceramique #F7F5F0 en BGR
TOUS = '--tous' in sys.argv

def load(p):
    p = p.lstrip('/')
    return cv2.cvtColor(np.array(Image.open(os.path.join(R, p)).convert('RGB')), cv2.COLOR_RGB2BGR)

def save(img, dst):
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    cv2.imwrite(dst, img, [cv2.IMWRITE_JPEG_QUALITY, 86, cv2.IMWRITE_JPEG_PROGRESSIVE, 1])

def uni(img):
    f = img.astype(np.float32)
    return float(np.std(np.hstack([f[:, :30], f[:, -30:]]).mean(2))) < 16

def centre(img):
    h, w = img.shape[:2]
    s = min(H / h, (W * 0.9) / w)
    im = cv2.resize(img, (round(w * s), round(h * s)), interpolation=cv2.INTER_AREA)
    ih, iw = im.shape[:2]
    if uni(img) and ih == H:
        f = im.astype(np.float32)
        g = cv2.GaussianBlur(f[:, 2:10].mean(1, keepdims=True), (0, 0), sigmaX=1, sigmaY=30)
        d = cv2.GaussianBlur(f[:, -10:-2].mean(1, keepdims=True), (0, 0), sigmaX=1, sigmaY=30)
        x0 = (W - iw) // 2
        c = np.empty((H, W, 3), np.float32)
        c[:, :x0 + 60] = g; c[:, x0 + iw - 60:] = d
        bruit = cv2.GaussianBlur(np.random.default_rng(3).normal(0, 1, (H, W)).astype(np.float32), (0, 0), 0.8)
        c += (bruit * (1.0 / max(bruit.std(), 1e-3)))[..., None]
        al = np.ones(iw, np.float32); r = np.linspace(0, 1, 60); al[:60] = r; al[-60:] = r[::-1]
        c[:, x0:x0 + iw] = c[:, x0:x0 + iw] * (1 - al[None, :, None]) + f * al[None, :, None]
        return np.clip(c, 0, 255).astype(np.uint8)
    sc = max(W / w, H / h)
    bg = cv2.resize(img, (round(w * sc), round(h * sc)), interpolation=cv2.INTER_AREA)
    by, bx = (bg.shape[0] - H) // 2, (bg.shape[1] - W) // 2
    bg = bg[by:by + H, bx:bx + W]
    bg = cv2.GaussianBlur(cv2.resize(bg, (W // 4, H // 4)), (0, 0), 6)
    bg = cv2.resize(bg, (W, H), interpolation=cv2.INTER_LINEAR)
    bg = cv2.addWeighted(bg, 0.82, np.full_like(bg, 255), 0.18, 0)
    y0, x0 = (H - ih) // 2, (W - iw) // 2
    bg[y0:y0 + ih, x0:x0 + iw] = im
    return bg

def trio(imgs):
    c = np.full((H, W, 3), FOND, np.uint8)
    t, gap = 340, 34
    x = (W - (3 * t + 2 * gap)) // 2
    for im in imgs[:3]:
        im = cv2.resize(im, (t, t), interpolation=cv2.INTER_AREA)
        c[(H - t) // 2:(H - t) // 2 + t, x:x + t] = im
        x += t + gap
    return c

def faire(dst, fn):
    if TOUS or not os.path.exists(dst):
        save(fn(), dst); print(os.path.relpath(dst, R))

if __name__ == '__main__':
    ps = json.load(open(os.path.join(R, 'data/catalogue_produits.json')))
    par = {p['slug']: p for p in ps}
    og = os.path.join(R, 'img/og')
    for p in ps:
        faire(f'{og}/produits/{p["slug"]}.jpg', lambda p=p: centre(load(p['image_principale'])))
    colls = {}
    for p in ps:
        colls.setdefault(p.get('collection_slug') or '', []).append(p['slug'])
    for k, l in colls.items():
        if k:
            faire(f'{og}/collections/{k}.jpg', lambda l=l: trio([load(par[s]['image_principale']) for s in l[:3]]))
    app = open(os.path.join(R, 'app.html'), encoding='utf-8').read()
    coups = re.search(r"coupsSlugs\s*:\s*\[([^\]]*)\]", app)
    coups = [s for s in re.findall(r"'([^']+)'", coups.group(1)) if s in par] if coups else ps[:3]
    pages = {
        'accueil': lambda: centre(load('img/02_Accueil_et_Lifestyle/hero-mediterranee-carreaux.webp')),
        'carreaux': lambda: trio([load(par[s]['image_principale']) for s in coups[:3]]),
        'coffrets': lambda: centre(load('img/coffret/coffret-trio.webp')),
        'carte-cadeau': lambda: centre(load('img/coffret/coffret-trio.webp')),
        'sur-mesure': lambda: centre(load('img/sur-mesure/photo-vers-carreau.webp')),
        'creations': lambda: centre(load('img/creation-libre/creation-libre.webp')),
        'carte-rencontre': lambda: centre(load('img/carte-rencontre/carte-rencontre.webp')),
        'photo-sur-carreau': lambda: centre(load('img/photo-sur-carreau/photo-sur-carreau.webp')),
    }
    for k, fn in pages.items():
        faire(f'{og}/pages/{k}.jpg', fn)
