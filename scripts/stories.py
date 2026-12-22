"""Visuels de story Instagram 1080×1920 (portrait plein cadre) pour chaque produit.
Usage : python3 scripts/stories.py [slug ...]   (sans argument : seulement les produits qui n'en ont pas)
        python3 scripts/stories.py --tous        (tout régénérer)
Sortie : img/instagram/stories/<slug>.jpg
- fond uni (mur clair) : le mur de la photo principale est prolongé en haut et en bas, carreau entier ;
- fond texturé (sable, ombres) : recadrage portrait de la photo de salon, carreau entier."""
import sys, os, json, cv2, numpy as np
from PIL import Image
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
OUT=os.path.join(R,'img/instagram/stories'); os.makedirs(OUT,exist_ok=True)
def load(p): return cv2.cvtColor(np.array(Image.open(os.path.join(R,p)).convert('RGB')),cv2.COLOR_RGB2BGR)
def mur(img):
    h,w=img.shape[:2]; H2=int(w*16/9); pad=(H2-h)//2
    f=img.astype(np.float32); F=90
    top=cv2.GaussianBlur(f[2:10].mean(0,keepdims=True),(0,0),sigmaX=40)
    bot=cv2.GaussianBlur(f[-10:-2].mean(0,keepdims=True),(0,0),sigmaX=40)
    hp=f[:60]-cv2.GaussianBlur(f[:60],(0,0),6); sd=min(float(hp.std()),1.2)
    c=np.zeros((H2,w,3),np.float32); c[:pad+F]=top; c[pad+h-F:]=bot
    n=cv2.GaussianBlur(np.random.default_rng(3).normal(0,1,(H2,w)).astype(np.float32),(0,0),0.8); n*=sd/max(n.std(),1e-3)
    c+=n[...,None]
    al=np.ones(h,np.float32); r=np.linspace(0,1,F); al[:F]=r; al[-F:]=r[::-1]
    c[pad:pad+h]=c[pad:pad+h]*(1-al[:,None,None])+f*al[:,None,None]
    return np.clip(c,0,255).astype(np.uint8)
def story(p):
    img=load(p['image_principale']); f=img.astype(np.float32)
    v=float(np.std(np.vstack([f[:40],f[-40:]]).mean(2)))
    sal=p.get('image_salon')
    if v>16 and sal and os.path.exists(os.path.join(R,sal)):
        s=load(sal); h,w=s.shape[:2]; cw=int(h*9/16); x0=max(0,min(w-cw,545*w//1122-cw//2))
        c=cv2.resize(s[:,x0:x0+cw],(1080,1920),interpolation=cv2.INTER_CUBIC)
    else:
        c=cv2.resize(mur(img),(1080,1920),interpolation=cv2.INTER_AREA)
    dst=os.path.join(OUT,p['slug']+'.jpg'); cv2.imwrite(dst,c,[cv2.IMWRITE_JPEG_QUALITY,90]); return dst
if __name__=='__main__':
    ps=json.load(open(os.path.join(R,'data/catalogue_produits.json')))
    a=sys.argv[1:]
    for p in ps:
        if (a==['--tous']) or (p['slug'] in a) or (not a and not os.path.exists(os.path.join(OUT,p['slug']+'.jpg'))):
            print(story(p))
