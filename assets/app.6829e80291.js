
/* ===== Configuration centrale ===== */
const CONFIG = {
  STORE_MODE: 'live',            // 'preview' | 'live'
  checkoutApi: '/api/checkout',     // fonction Vercel qui crée la session Stripe Checkout
  contactEmail: '',                 // non affiché : le contact se fait uniquement par le formulaire
  formEndpoint: '/api/contact',     // relais serveur ; destinataire dans la variable Vercel CONTACT_DESTINATION
  annonce: 'Boutique en préparation : les commandes ouvriront prochainement.',
  coupsSlugs: ['cote-d-azur-nice','marseille-bonne-mere-doree','marseille-vieux-port','cote-d-azur-saint-tropez-terrasses','marseille-calanque-sormiou','luberon-gordes','montagnes-sainte-victoire','marseille-vallon-des-auffes'],
  homeSlugs: ['marseille-vieux-port','marseille-notre-dame-de-la-garde','marseille-vallon-des-auffes','marseille-chateau-d-if','cote-bleue-sausset-les-pins','cote-bleue-carry-le-rouet','cote-bleue-port-niolon','cote-bleue-calanque-mejean'],
  // Informations légales et commerciales obligatoires avant de vendre : toutes vides tant que non confirmées
  legal: { raisonSociale:'Guillaume Cassisa, entrepreneur individuel (GC3D), marque K-Reau', formeJuridique:'Entreprise individuelle (micro-entreprise)', siret:'SIREN 887 612 430', adresse:'29 rue Clos du Golf, 13370 Mallemort, France', telephone:'', directeurPublication:'Guillaume Cassisa', hebergeur:'Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis — vercel.com', mediateur:'', tva:'TVA non applicable, art. 293 B du CGI' },
  prix: { carreau: 19.90, coffret: 54.90, surMesure: 34.90, chevalet: 2.90, attache: 2.00, reduction10: 4.00, coffret10: 42.90, surMesure10: 30.90, creation: 24.90, creation10: 20.90, cartes: [25, 50, 75, 100] }, // alignés sur api/_commun.js
  trios: [
    { id:'trio-marseille', nom:'Trio Marseille', slugs:['marseille-vieux-port','marseille-notre-dame-de-la-garde','marseille-vallon-des-auffes'] },
    { id:'trio-cote-bleue', nom:'Trio Côte Bleue', slugs:['cote-bleue-carry-le-rouet','cote-bleue-sausset-les-pins','cote-bleue-port-niolon'] },
    { id:'trio-montagnes', nom:'Trio Montagnes du Sud', slugs:['montagnes-sainte-victoire','montagnes-garlaban','montagnes-mont-ventoux'] },
    { id:'trio-calanques', nom:'Trio Calanques', slugs:['marseille-calanque-sormiou','marseille-calanque-morgiou','marseille-cap-canaille'] },
    { id:'trio-luberon', nom:'Trio Luberon', slugs:['luberon-gordes','luberon-lourmarin','luberon-l-isle-sur-la-sorgue'] },
    { id:'trio-saint-tropez', nom:'Trio Saint-Tropez', slugs:['cote-d-azur-saint-tropez-port','cote-d-azur-place-des-lys','cote-d-azur-saint-tropez-terrasses'] },
    { id:'trio-loire', nom:'Trio Châteaux de la Loire', slugs:['chateaux-chambord','chateaux-chenonceau','chateaux-amboise'] }
  ],
  livraisonGratuiteDes: 50,
  livraisonEurope: 16.50,
  livraisonCanada: 36.99,           // € — livraison au Canada (aligné sur FRAIS_CANADA_CENTIMES)           // € — livraison vers les autres pays européens (aligné sur FRAIS_EUROPE_CENTIMES)         // € — livraison offerte à partir de ce montant (aligné sur SEUIL_LIVRAISON_GRATUITE_CENTIMES dans Vercel)
  vente: { fraisLivraison:'7,90 € par commande, offerte dès 50 € d’achat', delaiLivraison:'Expédition sous 5 à 7 jours', paysLivres:'France, pays européens et Canada', retours:'Remboursement sous 14 jours, frais de retour à la charge du client' }
};
const COLLECTIONS = {
  'marseille': { nom:'Marseille', titre:'Collection Marseille', cle:'Marseille', img:'/img/mises-en-scene/marseille-port.webp', w:545, h:462,
    court:'Le Vieux-Port, le Panier, les calanques, la Bonne Mère… Les lieux de la ville.',
    intro:'Du Vieux-Port aux calanques, du Panier à la Corniche, de la Bonne Mère à la Cité radieuse : les lieux de Marseille dessinés au trait, chacun avec son nom en calligraphie.',
    seo:'Cadeau Marseille original : carreaux souvenirs | K-Reau',
    seoDesc:'Souvenir de Marseille original : le Vieux-Port, la Bonne Mère, le Panier, les calanques dessinés au trait sur carreau en céramique, dès 15,90 €.',
    h1:'Souvenirs de Marseille : carreaux illustrés à offrir',
    offrir:'Un souvenir de Marseille original à offrir',
    texte:'Des carreaux en céramique de 15 × 15 ou 10 × 10 cm pour garder un morceau de Marseille chez soi ou l’offrir : la Bonne Mère, le Vieux-Port, le Mucem, La Major, le Vallon des Auffes, le Château d’If, les îles du Frioul, les calanques de Sormiou et de Morgiou, le Palais Longchamp, le Panier, la Canebière, la Corniche Kennedy, le Fort Saint-Jean, la Cité radieuse, les plages du Prado et le David, la tour CMA CGM, le Vélodrome, et jusqu’au port de Cassis et au Cap Canaille… et même la panisse. Une idée cadeau souvenir de Marseille pour les Marseillais d’ici et d’ailleurs.' },
  'cote-bleue': { nom:'La Côte Bleue', titre:'Collection Côte Bleue', cle:'Côte Bleue', img:'/img/mises-en-scene/cote-bleue-calanque.webp', w:548, h:465,
    court:'De L’Estaque à Carro, des ports et des criques à garder près de soi.',
    intro:'Entre L’Estaque et Carro, la Côte Bleue aligne petits ports, calanques et pinèdes. Douze lieux pour ceux qui connaissent ses chemins de bord de mer.',
    seo:'Carreaux décoratifs Côte Bleue | Carry, Sausset, Niolon – K-Reau',
    seoDesc:'Carreaux en céramique illustrés de la Côte Bleue : L’Estaque, Niolon, Carry-le-Rouet, Sausset, Martigues, Carro… Cadeau souvenir dès 15,90 €.',
    h1:'Carreaux décoratifs de la Côte Bleue',
    offrir:'Un souvenir de la Côte Bleue à offrir',
    texte:'De L’Estaque à Carro, en passant par Niolon, Méjean, La Redonne, Ensuès-la-Redonne, Carry-le-Rouet, Sausset-les-Pins, le Cap Couronne et son phare, la plage de Sainte-Croix et le Miroir aux oiseaux de Martigues : les ports et calanques de la Côte Bleue dessinés sur des carreaux en céramique de 15 × 15 ou 10 × 10 cm. Le cadeau idéal pour ceux qui y ont leurs souvenirs d’été.' },
  'montagnes-du-sud': { nom:'Les Montagnes du Sud', titre:'Collection Les Montagnes du Sud', cle:'Montagnes du Sud', filtre:'Montagnes', region:'Provence', img:'/img/09_Produits_Montagnes/montagnes-sainte-victoire.webp', w:1254, h:1254,
    court:'Sainte-Victoire, Ventoux, Garlaban… Les sommets de Provence en un trait.',
    intro:'De la Sainte-Victoire au Mont Ventoux, du Garlaban de Pagnol au Mont Faron : dix sommets de Provence et du Var dessinés au trait, chacun avec son nom en calligraphie.',
    seo:'Carreaux décoratifs montagnes de Provence | K-Reau',
    seoDesc:'10 carreaux en céramique illustrés : Sainte-Victoire, Sainte-Baume, Garlaban, Ventoux, Mont Faron, Mont Puget… Idée cadeau Provence dès 15,90 €.',
    h1:'Carreaux décoratifs des montagnes du Sud',
    offrir:'Un souvenir des montagnes de Provence à offrir',
    texte:'La Sainte-Victoire de Cézanne, la Sainte-Baume et sa forêt, le Garlaban de Marcel Pagnol, le Mont Ventoux, le Mont Puget au-dessus des Calanques, le Mont Faron, le Mont Caume et le Gros Cerveau au-dessus de Toulon et Sanary, le Mont Salva près de Six-Fours et le Rocher de Roquebrune : les sommets du Sud sur des carreaux en céramique de 15 × 15 ou 10 × 10 cm. Le cadeau idéal pour les randonneurs et les amoureux de Provence.' },
  'luberon': { nom:'Le Luberon', titre:'Collection Luberon', cle:'Luberon', filtre:'Luberon', region:'Luberon', img:'/img/12_Produits_Luberon/luberon-gordes.webp', w:1254, h:1254,
    court:'Avignon, Gordes, Lourmarin, Fontaine-de-Vaucluse… Le Luberon et ses alentours en un trait.',
    intro:'Avignon et son Palais des Papes, Gordes, Lourmarin, Lacoste, Ansouis, Cucuron, Rustrel, L’Isle-sur-la-Sorgue, Fontaine-de-Vaucluse et Mallemort : les villages du Luberon, les bords de Sorgue et la cité des papes dessinés au trait, chacun avec son nom en calligraphie.',
    seo:'Carreaux décoratifs Luberon et Avignon | Gordes, Lourmarin – K-Reau',
    seoDesc:'Carreaux en céramique illustrés du Luberon et d’Avignon : Palais des Papes, Gordes, Lourmarin, Lacoste, L’Isle-sur-la-Sorgue, Fontaine-de-Vaucluse… Dès 15,90 €.',
    h1:'Carreaux décoratifs du Luberon',
    offrir:'Un souvenir du Luberon à offrir',
    texte:'Les villages perchés de Gordes, Lourmarin, Lacoste et Ansouis, le bassin de Cucuron, les ocres de Rustrel, les roues à aubes de L’Isle-sur-la-Sorgue, la source de Fontaine-de-Vaucluse et le pont suspendu de Mallemort : le Luberon dessiné sur des carreaux en céramique de 15 × 15 ou 10 × 10 cm. Le cadeau idéal pour ceux qui y passent leurs vacances ou qui ont la chance d’y vivre.' },
  'alpes': { nom:'Les Alpes', titre:'Collection Alpes', cle:'Alpes', filtre:'Alpes', region:'Alpes', img:'/img/15_Produits_Alpes/alpes-superdevoluy.webp', w:1254, h:1254,
    court:'Stations, sommets et pistes : les Alpes du Sud en un trait.',
    intro:'Les stations de ski, les falaises et les sommets des Alpes du Sud, dessinés au trait, chaque lieu avec son nom en calligraphie.',
    seo:'Carreaux décoratifs Alpes | Superdévoluy, Céüse – K-Reau',
    seoDesc:'Carreaux en céramique illustrés des Alpes : Superdévoluy au pied des pistes et la falaise de Céüse. Dessin au trait, idée cadeau dès 15,90 €.',
    h1:'Carreaux décoratifs des Alpes',
    offrir:'Un souvenir de la montagne à offrir',
    texte:'La neige, les sapins, les télésièges et les silhouettes des stations : cette collection dessine les Alpes, de Superdévoluy et son immeuble courbe au pied des pistes à la grande falaise de Céüse, au-dessus de Gap. Sur un carreau en céramique de 15 × 15 ou 10 × 10 cm, c’est le cadeau idéal pour ceux qui y passent leurs vacances d’hiver ou qui y ont appris à skier.' },
  'cote-d-azur': { nom:'La Côte d’Azur', titre:'Collection Côte d’Azur', cle:'Côte d’Azur', filtre:'Côte d’Azur', region:'Côte d’Azur', img:'/img/14_Produits_Cote_Azur/cote-d-azur-saint-tropez-terrasses.webp', w:1254, h:1254,
    court:'Toulon, Les Embiez, Saint-Tropez, Cannes, Nice… La Côte d’Azur et le Var en un trait.',
    intro:'La rade de Toulon et le mont Faron, l’île des Embiez, notre modèle signature, le port de Sanary et Porquerolles, le port et les terrasses de Saint-Tropez, les canaux de Port Grimaud, Sainte-Maxime, le Palais des Festivals de Cannes et la Promenade des Anglais à Nice : la Côte d’Azur et le Var dessinés au trait, chaque lieu avec son nom en calligraphie.',
    seo:'Carreaux décoratifs Côte d’Azur et Var | Toulon, Cannes, Nice – K-Reau',
    seoDesc:'Carreaux en céramique illustrés de la Côte d’Azur et du Var : Toulon, Les Embiez, Porquerolles, Saint-Tropez, Cannes, Nice. Idée cadeau dès 15,90 €.',
    h1:'Carreaux décoratifs de la Côte d’Azur',
    offrir:'Un souvenir de la Côte d’Azur à offrir',
    texte:'Les frégates de la rade de Toulon, l’île des Embiez et Porquerolles, les pointus de Sanary, les terrasses rouges et les voiliers du port de Saint-Tropez, les canaux et les petits ponts de Port Grimaud, les pins parasols de Sainte-Maxime, la chaise bleue de la Promenade des Anglais et la place de village à l’ombre des platanes : la Côte d’Azur dessinée sur des carreaux en céramique de 15 × 15 ou 10 × 10 cm. Le cadeau idéal pour ceux qui y passent leurs étés ou qui ont la chance d’y vivre.' },
  'aix-en-provence': { nom:'Aix-en-Provence', titre:'Collection Aix-en-Provence', cle:'Aix-en-Provence', filtre:'Aix', region:'Aix-en-Provence', img:'/img/13_Produits_Aix/aix-la-rotonde.webp', w:1254, h:1254,
    court:'La Rotonde, la Sainte-Victoire… Le pays d’Aix en un trait.',
    intro:'La fontaine de la Rotonde au bout du cours Mirabeau et la Sainte-Victoire de Cézanne : Aix-en-Provence et son pays dessinés au trait, chacun avec son nom en calligraphie.',
    seo:'Carreaux décoratifs Aix-en-Provence | La Rotonde – K-Reau',
    seoDesc:'Carreaux en céramique illustrés d’Aix-en-Provence : la fontaine de la Rotonde et la Sainte-Victoire. Dessin au trait, idée cadeau dès 15,90 €.',
    h1:'Carreaux décoratifs d’Aix-en-Provence',
    offrir:'Un souvenir d’Aix-en-Provence à offrir',
    texte:'La fontaine de la Rotonde, ses statues, ses lions et ses jets d’eau sous les platanes, et la Sainte-Victoire qui veille sur le pays d’Aix : Aix-en-Provence dessinée sur des carreaux en céramique de 15 × 15 ou 10 × 10 cm. Le cadeau idéal pour les Aixois, les étudiants qui y ont passé leurs plus belles années et tous ceux qui ont flâné sur le cours Mirabeau.' },
  'chateaux': { nom:'Les Châteaux', titre:'Collection Les Châteaux', cle:'Châteaux', img:'/img/10_Produits_Chateaux/chateaux-chambord.webp', w:1254, h:1254, filtre:'Châteaux', region:'France',
    court:'Versailles, Chambord, Chenonceau… Les grands châteaux de France en un trait.',
    intro:'De Versailles à Chambord, de Chenonceau à Saumur : dix châteaux emblématiques de France dessinés au trait, chacun avec son nom en calligraphie.',
    seo:'Carreaux châteaux de France | Versailles, Chambord – K-Reau',
    seoDesc:'10 carreaux en céramique illustrés des châteaux de France : Versailles, Chambord, Chenonceau, Amboise, Blois, Villandry… Idée cadeau dès 15,90 €.',
    h1:'Carreaux décoratifs des châteaux de France',
    offrir:'Un souvenir des châteaux de France à offrir',
    texte:'Versailles et Fontainebleau, puis les châteaux de la Loire – Chambord, Chenonceau, Amboise, Blois, Azay-le-Rideau, Villandry, Ussé et Saumur : les grands châteaux de France dessinés au trait sur des carreaux en céramique de 15 × 15 ou 10 × 10 cm. Le cadeau idéal pour les amoureux d’histoire et de patrimoine.' },
  'les-embiez': { nom:'Les Embiez', titre:'Les Embiez et les îles', cle:'Signature', region:'Var', img:'/img/mises-en-scene/les-embiez-rochers.webp', w:512, h:508,
    court:'Les Embiez, notre modèle signature, Porquerolles et le port de Sanary : les îles du Var et leur côte.',
    intro:'Les Embiez, notre modèle signature, avec sa tour et ses rochers, Porquerolles, son petit port et son fort, et Sanary, ses pointus et ses palmiers juste en face : les îles du Var et leur côte dessinées au trait, chacune avec son nom en calligraphie.',
    seo:'Carreaux décoratifs Les Embiez, Porquerolles | K-Reau',
    seoDesc:'Carreaux en céramique illustrés des îles du Var : Les Embiez, notre modèle signature, Porquerolles et le port de Sanary. Dès 15,90 €.',
    h1:'Carreaux décoratifs des Embiez et des îles du Var',
    offrir:'Un souvenir des îles à offrir',
    texte:'Les Embiez au large de Six-Fours, Porquerolles au large de Hyères, et Sanary juste en face des Embiez : des îles où l’on arrive en bateau et dont on repart toujours à regret, et un port où l’on revient chaque été. Des carreaux en céramique de 15 × 15 ou 10 × 10 cm pour garder chez soi un peu de cette lumière, ou l’offrir à ceux qui y passent leurs étés.' }
};
const TEST_BOUTIQUE = false; // accès test désactivé : une clé Stripe réelle est en place
const LIVE = TEST_BOUTIQUE || CONFIG.STORE_MODE === 'live';

/* ===== Utilitaires ===== */
const $ = (s, r=document) => r.querySelector(s);
/* ===== Langue : le site anglais vit sous /en (les guides restent en français) ===== */
const LANG = /^\/en(\/|$)/.test(location.pathname) ? 'en' : 'fr', LOC = LANG === 'en' ? 'en-GB' : 'fr-FR';
const cheminFR = (p = location.pathname) => p.replace(/^\/en(?=\/|$)/, '') || '/';
const avecLangue = u => {
  if(LANG !== 'en' || typeof u !== 'string' || !u.startsWith('/') || u.startsWith('//')) return u;
  const ch = u.split(/[?#]/)[0];
  if(/^\/(en(\/|$)|guides(\/|$)|idees-cadeaux(\/|$)|img\/|api\/|data\/|_vercel)/.test(ch) || /\.[a-z0-9]+$/i.test(ch)) return u;
  return ch === '/' ? '/en' + u.slice(1) : '/en' + u;
};
for(const f of ['pushState','replaceState']){ const o = history[f].bind(history); history[f] = (st, t, u) => o(st, t, u == null ? u : avecLangue(String(u))); }
const app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const prixDe = slug => { const n = parseFloat(String(parSlug(slug)?.prix_eur ?? '').replace(',','.')); return n > 0 ? n : CONFIG.prix.carreau; };
// coffret de 3 carreaux : toujours 54,90 €, même avec des modèles en couleur
const prixCoffret = (slugs, taille) => taille === '10' ? CONFIG.prix.coffret10 : CONFIG.prix.coffret;
// format 10 × 10 cm : 4 € de moins par carreau ; sur mesure et coffret ont leur propre prix (alignés sur api/_commun.js)
const arrondi = n => Math.round(n * 100) / 100;
const prixTaille = (slug, taille) => arrondi(prixDe(slug) - (taille === '10' ? CONFIG.prix.reduction10 : 0));
const prixSurMesure = taille => taille === '10' ? CONFIG.prix.surMesure10 : CONFIG.prix.surMesure;
const TAILLES = { '15': 'Carreau 15 × 15 cm', '10': 'Carreau 10 × 10 cm' };
// choix de la taille (fiches, coffrets, sur mesure) : mêmes pastilles partout
// Couleur du dessin, pour les modèles proposés « dans la couleur de votre choix » (champ couleurs du catalogue)
const ENCRES = [
  { id:'bleu', nom:'Bleu Méditerranée', hex:'#1B2C8F' },
  { id:'noir', nom:'Noir', hex:'#1E1E1C' },
  { id:'terracotta', nom:'Terracotta', hex:'#B24C2C' },
  { id:'olive', nom:'Vert olive', hex:'#56662B' },
  { id:'bordeaux', nom:'Bordeaux', hex:'#7C1F2D' },
  { id:'lavande', nom:'Lavande', hex:'#6B5B9E' }
];
const encre = id => ENCRES.find(e => e.id === id) || ENCRES[0];
function choixCouleurHTML(){
  return `<div class="opt-ligne"><span class="opt-titre">Couleur du dessin</span><div class="opt-choix" role="radiogroup" aria-label="Couleur du dessin">
    ${ENCRES.map((e, i) => `<label class="opt"><input type="radio" name="couleur" value="${e.id}"${i ? '' : ' checked'}><span class="opt-nom"><span aria-hidden="true" style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${e.hex};margin-right:6px;vertical-align:-1px"></span>${e.nom}</span></label>`).join('')}
  </div></div>`;
}
// Recolore la photo principale (dessin bleu sur fond crème) dans la couleur choisie : aperçu indicatif
const recolorations = {};
function photoRecoloree(src, id){
  const cle = src + '|' + id;
  if(recolorations[cle]) return Promise.resolve(recolorations[cle]);
  return new Promise((ok, ko) => { const im = new Image(); im.onload = () => {
    const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
    const d = x.getImageData(0, 0, c.width, c.height), t = d.data, h = encre(id).hex, cible = [1,3,5].map(k => parseInt(h.slice(k, k+2), 16)), ref = [16, 30, 118];
    for(let i = 0; i < t.length; i += 4){
      const r = t[i], b = t[i+2];
      if(b - r < 18) continue;   // ni bleu, ni encre : fond, crochet doré, reflets
      const a = Math.max(0, Math.min(1, (228 - r) / 208));
      for(let k = 0; k < 3; k++) t[i+k] = Math.max(0, Math.min(255, Math.round(t[i+k] + a * (cible[k] - ref[k]))));
    }
    x.putImageData(d, 0, 0); ok(recolorations[cle] = c.toDataURL('image/jpeg', .9));
  }; im.onerror = ko; im.src = src; });
}
function choixTailleHTML(nom, prix15, prix10, lab = 'Taille'){
  return `<div class="opt-ligne"><span class="opt-titre">${lab}</span><div class="opt-choix" role="radiogroup" aria-label="${lab}">
    <label class="opt"><input type="radio" name="${nom}" value="15" checked><span class="opt-nom">Classique</span><span class="opt-detail">15 × 15 cm</span><span class="opt-prix">${prixEur(prix15)}</span></label>
    <label class="opt"><input type="radio" name="${nom}" value="10"><span class="opt-nom">Petit</span><span class="opt-detail">10 × 10 cm</span><span class="opt-prix">${prixEur(prix10)}</span></label>
  </div></div>`;
}
const prixTxt = p => { const n = parseFloat(String(p.prix_eur).replace(',','.')); return isFinite(n) && n>0 ? prixBarre(n) : ''; };
// Black Friday : prix remisé suivi de l'ancien prix barré (même arrondi que le panier et le paiement)
const prixBF = n => { const c = Math.round(n * 100); return (c - Math.round(c * BF.pct / 100)) / 100; };
const prixBarre = n => bfActif() ? `${prixEur(prixBF(n))} <s class="prix-barre">${prixEur(n)}</s>` : prixEur(n);
const aCompleter = (v, txt='À compléter avant mise en ligne') => v ? esc(v) : `<span class="a-completer">${txt}</span>`;
const store = { get(k,d){ try{ const v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} } };
/* ===== Suivi anonyme du parcours d'achat (compteurs par jour, sans donnée personnelle) ===== */
function sourceVisite(){
  try{ const deja = sessionStorage.getItem('kr-source'); if(deja) return deja; }catch(e){}
  const u = new URLSearchParams(location.search).get('utm_source') || '';
  const r = (()=>{ try{ return new URL(document.referrer).hostname; }catch(e){ return ''; } })();
  const t = (u + ' ' + r).toLowerCase();
  const s = /pinterest|pin\.it/.test(t) ? 'pinterest' : /instagram/.test(t) ? 'instagram' : /facebook|fb\./.test(t) ? 'facebook'
          : /google|bing|qwant|duckduckgo|ecosia/.test(t) ? 'google' : /newsletter|mail/.test(t) ? 'newsletter' : (!r || r.endsWith('k-reau.fr')) ? 'direct' : 'autre';
  try{ sessionStorage.setItem('kr-source', s); }catch(e){}
  return s;
}
// Conversions anonymes : clic vers le sur-mesure et première personnalisation (une fois par visite, comme les autres étapes)
document.addEventListener('click', e => { const l = e.target.closest('a[href]'); if(l && /^(\/en)?\/sur-mesure(\/|#|\?|$)/.test(l.getAttribute('href'))) suivre('clic_sm'); });
const debutPerso = e => { if(/^(\/en)?\/(sur-mesure|creations)(\/|$)/.test(location.pathname) && e.target.closest('#app') && !e.target.closest('.encart-news, [type=email], .qte')) suivre('perso'); };
// Depuis un guide : clic vers une fiche produit, ou vers une page de personnalisation (sur mesure, créations, coffret)
document.addEventListener('click', e => { if(!/^(\/en)?\/guides\/./.test(location.pathname)) return; const l = e.target.closest('a[href]'); if(!l) return; const h = l.getAttribute('href') || '';
  const m = h.match(/^(?:\/en)?\/produits\/([a-z0-9-]+)/); if(m) return suivre('guide_produit');
  if(/^(\/en)?\/(sur-mesure|creations|coffrets)(\/|#|\?|$)/.test(h)) suivre('guide_perso'); });
document.addEventListener('input', debutPerso); document.addEventListener('change', debutPerso);
function suivre(etape, produits){
  if(window.KR_MOI || !/(^|\.)k-reau\.fr$|\.vercel\.app$/.test(location.hostname)) return;   // ni vos visites, ni le pré-rendu, ni le local   // pas pendant le pré-rendu ni en local
  // l'étape n'est comptée qu'une fois par visite ; chaque produit vu ou ajouté aussi, une fois par visite
  const vu = k => { try{ if(sessionStorage.getItem(k)) return true; sessionStorage.setItem(k, '1'); }catch(e){} return false; };
  const compte = !vu('kr-suivi-' + etape);
  const nouveaux = (produits || []).filter(x => x && !vu('kr-suivi-' + etape + ':' + x));
  if(!compte && !nouveaux.length) return;
  const corps = JSON.stringify({ etape, source: sourceVisite(), compte, produits: nouveaux });
  try{ if(navigator.sendBeacon && navigator.sendBeacon('/api/suivi', new Blob([corps], { type:'application/json' }))) return; }catch(e){}
  fetch('/api/suivi', { method:'POST', headers:{'Content-Type':'application/json'}, body: corps, keepalive:true }).catch(()=>{});
}
setTimeout(() => suivre('visite'), 0);
// Durée de la visite : envoyée une seule fois, quand le visiteur quitte le site ou change d'appli (compteur anonyme par tranche)
(function(){
  if(window.KR_MOI || !/(^|\.)k-reau\.fr$|\.vercel\.app$/.test(location.hostname)) return;
  let debut = Date.now(); try{ const d = +sessionStorage.getItem('kr-debut'); if(d) debut = d; else sessionStorage.setItem('kr-debut', String(debut)); }catch(e){}
  const envoyer = () => {
    try{ if(sessionStorage.getItem('kr-duree')) return; sessionStorage.setItem('kr-duree', '1'); }catch(e){}
    const corps = JSON.stringify({ etape:'duree', source: sourceVisite(), secondes: Math.round((Date.now() - debut) / 1000) });
    try{ if(navigator.sendBeacon && navigator.sendBeacon('/api/suivi', new Blob([corps], { type:'application/json' }))) return; }catch(e){}
    fetch('/api/suivi', { method:'POST', headers:{'Content-Type':'application/json'}, body: corps, keepalive:true }).catch(()=>{});
  };
  document.addEventListener('visibilitychange', () => { if(document.visibilityState === 'hidden') envoyer(); });
  addEventListener('pagehide', envoyer);
})();

// Carte de partage (Open Graph, 1200 × 630, JPEG) : vraie photo de la page, générée par scripts/og.py
// Partage natif discret (menu de partage du téléphone, sinon copie du lien) ; aucun service tiers, aucun traqueur
function boutonPartage(){
  return `<button type="button" class="partage" data-partage aria-label="Partager cette page"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/></svg><span>Partager</span></button>`;
}
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-partage]'); if(!b) return;
  const url = document.querySelector('link[rel="canonical"]')?.href || location.href, titre = document.title;
  try{
    if(navigator.share){ await navigator.share({ title: titre, url }); return; }
    await navigator.clipboard.writeText(url);
    const s = b.querySelector('span'), avant = s.textContent; s.textContent = LANG === 'en' ? 'Link copied' : 'Lien copié'; setTimeout(() => s.textContent = avant, 2000);
  }catch(err){}
});
function imagePartage(img){
  const fr = cheminFR(), og = n => `/img/og/${n}.jpg`;
  let m;
  if((m = fr.match(/^\/produits\/([^/]+)$/)) && PRODUITS && parSlug(m[1])) return og('produits/' + m[1]);
  if((m = fr.match(/^\/collections\/([^/]+)$/)) && PRODUITS && PRODUITS.some(p => p.collection_slug === m[1])) return og('collections/' + m[1]);
  if((m = fr.match(/^\/idees-cadeaux\/([^/]+)$/))){
    const o = OCCASIONS.find(x => x.slug === m[1]), k = o && o.perso[0];
    return og('pages/' + ({ carte:'carte-rencontre', 'sur-mesure':'sur-mesure', libre:'creations', photo:'photo-sur-carreau' }[k] || 'carte-rencontre'));
  }
  if(img && /carte-rencontre/.test(img)) return og('pages/carte-rencontre');
  if(img && /photo-sur-carreau/.test(img)) return og('pages/photo-sur-carreau');
  const pages = { '/':'accueil', '/carreaux':'carreaux', '/coffrets':'coffrets', '/carte-cadeau':'carte-cadeau', '/sur-mesure':'sur-mesure', '/creations':'creations', '/idees-cadeaux':'carte-rencontre' };
  if(pages[fr]) return og('pages/' + pages[fr]);
  return img || og('pages/accueil');
}
function setMeta(title, desc, opts = {}){
  if(LANG !== 'en' && title.length > 65) title = title.replace(/\s[|–-]\s?K-Reau(,[^|–]*)?$/, '');
  document.title = title;
  document.getElementById('ld-page')?.remove();
  if(opts.ld){ const sc = document.createElement('script'); sc.type = 'application/ld+json'; sc.id = 'ld-page'; sc.textContent = JSON.stringify(opts.ld); document.head.appendChild(sc); }
  { const img = 'https://k-reau.fr' + imagePartage(opts.image); const m = document.querySelector('meta[property="og:image"]'); if(m) m.setAttribute('content', img);
    const tw = document.querySelector('meta[name="twitter:image"]'); if(tw) tw.setAttribute('content', img);
    const carte = img.includes('/img/og/');   // nos cartes 1200 × 630 ; sinon (guides) on ne déclare pas de dimensions
    [['og:image:width','1200'],['og:image:height','630'],['og:image:type','image/jpeg']].forEach(([p, v]) => { let e = document.querySelector(`meta[property="${p}"]`);
      if(!carte){ e?.remove(); return; } if(!e){ e = document.createElement('meta'); e.setAttribute('property', p); document.querySelector('meta[property="og:image"]')?.after(e); } e.setAttribute('content', v); });
    const alt = document.querySelector('meta[property="og:image:alt"]'); if(alt) alt.setAttribute('content', title.replace(/\s[|–-]\s?K-Reau.*$/, '') + ' · K-Reau'); }
  const set = (sel, attr, v) => { const m = document.querySelector(sel); if(m && v) m.setAttribute(attr, v); };
  set('meta[name="description"]','content',desc); set('meta[property="og:title"]','content',title); set('meta[property="og:description"]','content',desc);
  const url = 'https://k-reau.fr' + (location.pathname === '/' ? '/' : location.pathname.replace(/\/$/,''));
  set('link[rel="canonical"]','href',url); set('meta[property="og:url"]','content',url);
  { // versions linguistiques (hreflang) et sélecteur FR | EN
    const fr = cheminFR(), francaisSeulement = /^\/(guides|idees-cadeaux)(\/|$)/.test(fr) || fr === '/404', en = francaisSeulement ? null : (fr === '/' ? '/en' : '/en' + fr);
    const alt = (hl, href) => { let l = document.querySelector(`link[rel="alternate"][hreflang="${hl}"]`); if(!href){ l?.remove(); return; } if(!l){ l = document.createElement('link'); l.rel = 'alternate'; l.hreflang = hl; document.head.appendChild(l); } l.href = 'https://k-reau.fr' + href; };
    alt('fr', fr); alt('en', en); alt('x-default', fr);
    set('meta[property="og:locale"]','content', LANG === 'en' ? 'en_GB' : 'fr_FR');
    const lf = document.getElementById('langue-fr'), le = document.getElementById('langue-en');
    if(lf){ lf.href = fr; lf.toggleAttribute('aria-current', LANG === 'fr'); }
    if(le){ le.href = en || '/en'; le.toggleAttribute('aria-current', LANG === 'en'); }
  }
  let rob = document.querySelector('meta[name="robots"]');
  const prive = ['/avant-lancement','/merci','/panier','/avis'].includes(cheminFR()) || title.startsWith('Page introuvable');
  if(prive){ if(!rob){ rob=document.createElement('meta'); rob.name='robots'; document.head.appendChild(rob);} rob.content='noindex'; } else if(rob) rob.content='index, follow, max-image-preview:large, noimageai';
}
function toast(t){ const el=document.createElement('div'); el.className='toast'; el.setAttribute('role','status'); el.textContent=t; document.body.appendChild(el); setTimeout(()=>el.remove(),3200); }

const ICONES = {
  trait:'<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M5 30c5-1 8-9 12-9s5 6 9 6 6-8 9-12"/><path d="M5 34h30"/></svg>',
  souvenir:'<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><rect x="7" y="7" width="26" height="26"/><path d="M11 26c3-4 5-8 9-8s6 4 9 8"/><circle cx="26" cy="13" r="2"/></svg>',
  cadeau:'<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><rect x="7" y="15" width="26" height="18"/><path d="M5 11h30v4H5zM20 11v22"/><path d="M20 11c-3-5-9-5-8-1s8 1 8 1zm0 0c3-5 9-5 8-1s-8 1-8 1z"/></svg>',
  loupe:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/></svg>',
  croix:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>'
};

/* ===== Données ===== */
let PRODUITS = null, VARIANTES = [], ERREUR = null;
async function charger(){
  try{
    const r = await fetch('/data/catalogue_produits.json');
    if(!r.ok) throw new Error(r.status);
    const abs = u => u ? '/'+u.replace(/^\//,'') : u;
    if(LANG === 'en' && !window.__kreauI18n) await new Promise(ok => { addEventListener('kreau-i18n', ok, { once:true }); setTimeout(ok, 4000); }); // traduction chargée avant d'afficher
    const tous = (await r.json()).filter(p => p.publie !== false).map(p => ({...p, image_principale: abs(p.image_principale), miniature: abs(p.miniature), image_detail: abs(p.image_detail), image_coffret: abs(p.image_coffret), image_dimensions: abs(p.image_dimensions), image_etagere: abs(p.image_etagere), image_en_main: abs(p.image_en_main), image_salon: abs(p.image_salon)})); ERREUR = null;
    VARIANTES = tous.filter(p => p.variante_de); PRODUITS = tous.filter(p => !p.variante_de);
  }catch(e){
    ERREUR = e;
    // Le HTML prérendu reste utilisable et indexable même si le catalogue ne charge pas.
    if(app.dataset.prerendu && !vueCourante) return;
  }
  document.querySelectorAll('[data-coll]').forEach(el => el.hidden = !collPubliee(el.dataset.coll));
  route();
}
const parSlug = s => PRODUITS?.find(p => p.slug === s) || VARIANTES.find(p => p.slug === s);
const COLLS_PRINCIPALES = ['marseille','cote-bleue','aix-en-provence','luberon','cote-d-azur','montagnes-du-sud','alpes','chateaux'];
const ORDRE_COLLS = [...COLLS_PRINCIPALES];
// une collection n'apparaît que si elle contient au moins un carreau publié
const dansColl = (p, k) => p.collection_slug === k || (p.collections_sup || []).includes(k);
const collPubliee = k => ['marseille','cote-bleue'].includes(k) || !!PRODUITS?.some(p => dansColl(p, k));
const imgColl = k => COLLECTIONS[k].img || (PRODUITS?.find(p => p.collection_slug === k)?.image_principale ?? '');
const deCollection = k => (PRODUITS?.filter(p => dansColl(p, k)) || []).sort((a, b) => (a.collection_slug !== k) - (b.collection_slug !== k));
const collNom = p => p.collection === 'Signature' ? 'Les Embiez · modèle signature' : p.collection;
const embiezSeul = () => deCollection('les-embiez').length <= 1; // tant qu'il n'y a qu'un carreau, la « collection » mène directement à sa fiche

/* ===== Composants ===== */
function carte(p, eager=false){
  const prix = prixTxt(p);
  return `<article class="carte">
    <a class="carte-img" href="/produits/${esc(p.slug)}" tabindex="-1" aria-hidden="true">${bfActif() ? '<span class="badge-bf">-25 %</span>' : ''}
      <img src="${esc(p.miniature)}" srcset="${esc(p.miniature)} 600w, ${esc(p.image_principale)} 1254w" sizes="(max-width:720px) 50vw, (max-width:1000px) 33vw, 290px" width="600" height="600" alt="${esc(p.alt)}" ${eager?'':'loading="lazy"'} decoding="async">
    </a>
    <span class="carte-coll">${esc(collNom(p))}</span>
    <h3><a href="/produits/${esc(p.slug)}">${esc(p.nom)}</a></h3>
    ${prix ? `<span class="carte-prix">${prix}</span>` : ''}
    <a class="btn btn-s" href="/produits/${esc(p.slug)}">Voir le carreau</a>
  </article>`;
}
// Dernière carte de chaque collection : le carreau sur mesure, qui renvoie vers le module de création
function carteSurMesure(){
  return `<article class="carte carte-sm">
    <a class="carte-img" href="/sur-mesure#form-sm" tabindex="-1" aria-hidden="true">${bfActif() ? '<span class="badge-bf">-25 %</span>' : ''}
      <img src="/img/sur-mesure/photo-vers-carreau-mini.webp" width="600" height="600" alt="Une photo de maison transformée en carreau dessiné au trait" loading="lazy" decoding="async">
    </a>
    <span class="carte-coll">Sur mesure</span>
    <h3><a href="/sur-mesure#form-sm">Votre lieu, dessiné pour vous</a></h3>
    <span class="carte-prix">${prixBarre(CONFIG.prix.surMesure)}</span>
    <a class="btn btn-s" href="/sur-mesure#form-sm">Créer mon carreau</a>
  </article>`;
}
function grilleHTML(list){
  if(ERREUR) return `<div class="etat" role="alert">Les carreaux n’ont pas pu être chargés. Vérifiez votre connexion puis <button class="lien" style="background:none;border:0;cursor:pointer;font:inherit" onclick="charger()">réessayez</button>.</div>`;
  if(!PRODUITS) return Array.from({length:8},()=>'<div class="squelette" aria-hidden="true"></div>').join('') + '<span class="small muted" role="status" style="grid-column:1/-1">Chargement des carreaux…</span>';
  if(!list.length) return '<div class="etat">Aucun carreau ne correspond à ce choix pour le moment.</div>';
  return list.map(p => carte(p)).join('');
}
function filtresHTML(actif, id){
  const opts = [['tout','Tout'], ...ORDRE_COLLS.map(k => [k, COLLECTIONS[k].filtre || COLLECTIONS[k].nom.replace(/^La /,'')])].filter(([k])=>k==='tout'||collPubliee(k));
  return `<div class="filtres" role="group" aria-label="Filtrer par collection" data-filtres="${id}">${opts.map(([k,l])=>`<button type="button" class="filtre" data-f="${k}" aria-pressed="${k===actif}">${l}</button>`).join('')}</div>`;
}
const INSPIRATIONS = {
  'tout': 'Tous nos carreaux partagent le même esprit : un lieu réel, dessiné au trait noir sur céramique blanche, avec son nom en calligraphie. Choisissez une collection pour découvrir d’où elle vient.',
  'marseille': 'Marseille se raconte par ses lieux : le Vieux-Port où tout a commencé, la Bonne Mère qui veille sur la ville, les calanques à vingt minutes du centre. Cette collection suit nos balades, du Panier à la Corniche, et cette lumière qui fait briller la pierre blanche.',
  'cote-bleue': 'À l’ouest de Marseille, la Côte Bleue garde un air de vacances toute l’année : petits ports, cabanons, criques à l’eau d’une clarté incroyable. Cette collection rend hommage à ces villages de pêcheurs, de L’Estaque à Carro, que l’on découvre souvent depuis le petit train qui longe la mer.',
  'aix-en-provence': 'Aix, c’est la ville des fontaines : on y entre par la Rotonde, on remonte le cours Mirabeau à l’ombre des platanes, et partout la Sainte-Victoire se découpe au bout des rues. Cette collection commence par ces deux silhouettes que tous les Aixois reconnaissent au premier coup d’œil.',
  'luberon': 'Le Luberon, c’est chez nous : Mallemort est juste de l’autre côté de la Durance. Villages perchés, falaises d’ocre, platanes au bord des bassins et rivières claires de la Sorgue : cette collection dessine les lieux où l’on aime s’arrêter un dimanche, entre un marché et une terrasse à l’ombre.',
  'cote-d-azur': 'Plus à l’est, la lumière change : pins parasols, palmiers et eau turquoise. Cette collection suit la côte depuis Sanary, les îles et la rade de Toulon jusqu’à Nice, en passant par le golfe de Saint-Tropez et Cannes : ses ports, ses terrasses et ses promenades au bord de l’eau, avec pour la première fois une touche de couleur : le rouge des terrasses de Saint-Tropez et le bleu de la chaise niçoise.',
  'alpes': 'Au nord de la Provence, la montagne prend le relais : stations de ski, télésièges, sapins et sommets enneigés. Cette collection part du Gapençais : Superdévoluy et sa grande résidence courbe au pied des pistes, et la falaise de Céüse, paradis des grimpeurs.',
  'montagnes-du-sud': 'En Provence, chacun a sa montagne : la Sainte-Victoire de Cézanne, le Garlaban de Pagnol, le Ventoux des cyclistes. On les regarde depuis sa fenêtre, on les gravit le dimanche, on les cherche du regard en rentrant de voyage. Cette collection dessine leurs crêtes, de Marseille jusqu’au Var.',
  'chateaux': 'Après la Provence, nous avons eu envie de dessiner le patrimoine de toute la France. Chambord, Chenonceau, Versailles ou Saumur : des silhouettes que tout le monde reconnaît, et autant de souvenirs de visites, de voyages scolaires ou de week-ends dans le Val de Loire.',
  'les-embiez': 'Les Embiez, c’est notre modèle signature : une petite île au large de Six-Fours, sa tour et ses rochers qui affleurent. Porquerolles l’a rejointe, avec son port, ses pins parasols et le fort Sainte-Agathe : deux îles du Var où l’on arrive en bateau et dont on repart à regret.'
};
function inspirationHTML(k){ const t = INSPIRATIONS[k]; return t ? `<p class="coll-inspiration">${esc(t)}</p>` : ''; }
function brancherFiltres(id, listeTout){
  const zone = document.querySelector(`[data-filtres="${id}"]`); if(!zone) return;
  let insp = zone.nextElementSibling && zone.nextElementSibling.classList.contains('coll-inspi') ? zone.nextElementSibling : null;
  if(!insp){ insp = document.createElement('div'); insp.className = 'coll-inspi'; insp.setAttribute('aria-live','polite'); zone.after(insp); }
  const actif = zone.querySelector('.filtre[aria-pressed="true"]');
  insp.innerHTML = inspirationHTML(actif ? actif.dataset.f : 'tout');
  zone.addEventListener('click', e => {
    const b = e.target.closest('.filtre'); if(!b) return;
    zone.querySelectorAll('.filtre').forEach(x => x.setAttribute('aria-pressed', x===b));
    const f = b.dataset.f;
    const list = f==='tout' ? listeTout() : deCollection(f);
    $('#'+id).innerHTML = grilleHTML(list);
    insp.innerHTML = inspirationHTML(f);
    $('#'+id+'-statut').textContent = `${list.length} carreau${list.length>1?'x':''} affiché${list.length>1?'s':''}`;
  });
}
function ariane(items){
  return `<nav class="ariane" aria-label="Fil d’Ariane"><ol>${items.map((it,i)=> i<items.length-1 ? `<li><a href="${it[1]}">${esc(it[0])}</a></li>` : `<li aria-current="page">${esc(it[0])}</li>`).join('')}</ol></nav>
  <script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":items.map((it,i)=>({"@type":"ListItem","position":i+1,"name":it[0],"item":"https://k-reau.fr"+((i<items.length-1&&it[1])?it[1]:location.pathname)}))})}<\/script>`;
}
// Case facultative « newsletter » sous chaque adresse e-mail (non cochée par défaut ; masquée si déjà inscrit)
const optinNews = (id, apresAchat) => (store.get('kreau-news', null) || {}).inscrit ? '' : `<label class="consent consent-news"><input type="checkbox" name="newsletter" value="oui" id="${id}-news"> <span>${apresAchat ? 'Je m’inscris aussi à la newsletter : nos nouveaux lieux, et -10 % sur ma prochaine commande.' : 'Je m’inscris aussi à la newsletter et je reçois mon code -10 % sur ma première commande.'} Désinscription en un clic.</span></label>`;
function formInteret(contexte, titre='Être informé du lancement', bouton='Me prévenir'){
  const id = 'fi-' + Math.random().toString(36).slice(2,7);
  return `<form class="formulaire" data-form="interet" data-contexte="${esc(contexte)}" novalidate style="max-width:520px;width:100%">
    <div class="champ"><label for="${id}-email">Adresse e-mail</label>
      <input type="email" id="${id}-email" name="email" autocomplete="email" required placeholder="vous@exemple.fr">
      <span class="err" aria-live="polite"></span></div>
    ${optinNews(id)}
    <label class="consent"><input type="checkbox" name="consent" id="${id}-consent" required> <span>J’accepte que K-Reau utilise mon adresse uniquement pour me prévenir de l’ouverture des commandes. Je peux demander sa suppression à tout moment (voir <a class="lien" href="/confidentialite">confidentialité</a>).</span></label>
    <button class="btn btn-p" type="submit">${esc(bouton)}</button>
    <div class="retour" aria-live="polite"></div>
  </form>`;
}

/* ===== Vues ===== */
function vueAccueil(){
  setMeta(LANG === 'en' ? 'Carreaux décoratifs de Provence et Marseille | Idée cadeau K-Reau' : 'Cadeaux de Provence & Marseille | Carreaux décoratifs K-Reau', LANG === 'en' ? 'Carreaux en céramique illustrés : Vieux-Port, calanques, Côte Bleue, Luberon, Sainte-Victoire… Dessinés et imprimés à Mallemort, en 10 × 10 ou 15 × 15 cm, dès 15,90 €.' : 'Un souvenir de Provence à offrir : carreaux illustrés de Marseille, Aix, Luberon et Côte Bleue. Dessinés et imprimés à Mallemort, dès 15,90 €. Personnalisation possible.', { ld: [LD_SITE, faqLD()] });
  const homeList = () => CONFIG.homeSlugs.map(parSlug).filter(Boolean);
  const minis = ['marseille-vieux-port','cote-bleue-port-niolon','marseille-calanque-sormiou','cote-bleue-estaque'];
  app.innerHTML = `
  <section class="hero hero-direct" aria-labelledby="h1">
    <div class="wrap hero-grille">
      <div class="hero-texte">
        <span class="eyebrow">K-REAU · CARREAUX D’ICI</span>
        <h1 id="h1">Les lieux qu’on aime, <em>à garder chez soi.</em></h1>
        <p class="hero-promesse"><img src="/img/en-main/marseille-vieux-port-en-main-petit.webp" width="180" height="180" alt="Un carreau K-Reau « Le Vieux-Port de Marseille » tenu à la main devant le Vieux-Port"><span>Carreaux en céramique 15 × 15 ou 10 × 10 cm, dessinés et imprimés à Mallemort, <strong>dès 15,90 €</strong></span></p>
        <p class="lead">Des paysages méditerranéens dessinés avec délicatesse sur des carreaux décoratifs. Pour se souvenir d’un endroit, raconter une histoire ou offrir un petit bout d’ailleurs.</p>
        <div class="hero-btns">
          <a class="btn btn-p" href="/#collections">Découvrir les collections</a>
          <a class="btn btn-s" href="/sur-mesure">Créer mon carreau sur mesure</a>
        </div>
      </div>
      <figure class="hero-img" style="margin:0">
        <img src="/img/02_Accueil_et_Lifestyle/hero-mediterranee-carreaux.webp" srcset="/img/02_Accueil_et_Lifestyle/hero-mediterranee-carreaux-mini.webp 760w, /img/02_Accueil_et_Lifestyle/hero-mediterranee-carreaux.webp 1122w" sizes="(max-width:860px) 92vw, 520px" width="1122" height="1402" fetchpriority="high" alt="Trois carreaux K-Reau illustrés (Marseille, Les Embiez, Niolon) posés sur un rocher, avec la mer et Notre-Dame de la Garde en arrière-plan">
      </figure>
    </div>
  </section>

  <section class="bloc coups-bloc" aria-labelledby="t-coups">
    <div class="wrap">
      <div class="bloc-titre"><span class="eyebrow">${bfActif() ? 'Cyber Monday · -25 % aujourd’hui seulement' : 'Nos coups de cœur'}</span><h2 id="t-coups">Nos coups de cœur</h2></div>
      <div class="grille coups">${grilleHTML(CONFIG.coupsSlugs.map(parSlug).filter(Boolean))}</div>
      <div class="grille-pied"><a class="btn btn-s" href="/carreaux">Voir tous les carreaux</a></div>
    </div>
  </section>

  ${LANG === 'en' ? '' : blocInspiration()}

  <section class="avis-bandeau" id="avis-bandeau" aria-labelledby="t-avis-bandeau" hidden></section>

  <div class="wrap">
    <h2 class="visuellement-cache">Pourquoi choisir K-Reau</h2>
    <div class="args">
      <div class="arg">${ICONES.trait}<h3>Des dessins épurés</h3><p>Chaque lieu, résumé à l’essentiel.</p></div>
      <div class="arg">${ICONES.souvenir}<h3>Des souvenirs à garder</h3><p>Des paysages qui font partie de nos histoires.</p></div>
      <div class="arg">${ICONES.cadeau}<h3>Une belle idée cadeau</h3><p>Pour ceux qui aiment un lieu un peu plus que les autres.</p></div>
    </div>
  </div>

  <section class="bloc" id="collections" aria-labelledby="t-coll">
    <div class="wrap">
      <div class="bloc-titre centre">
        <span class="eyebrow">Les collections</span>
        <h2 id="t-coll">Où voulez-vous retourner ?</h2>
        <p class="lead">Un port, une crique, une colline… Il y a toujours un lieu qui nous suit partout.</p>
      </div>
      <div class="colls colls-${ORDRE_COLLS.filter(collPubliee).length}">
        ${ORDRE_COLLS.filter(collPubliee).map(k=>{ const c=COLLECTIONS[k]; const n = deCollection(k).length;
          const href = k==='les-embiez' && embiezSeul() ? '/produits/les-embiez' : '/collections/'+k;
          return `<a class="coll" href="${href}">
            <div class="coll-img"><img src="${/\/img\/\d\d_Produits_/.test(imgColl(k)) ? imgColl(k).replace(/\.webp$/, '-mini.webp') : imgColl(k)}" width="${c.w}" height="${c.h}" loading="lazy" alt="Carreau K-Reau de la collection ${esc(c.nom)}"></div>
            <div class="coll-corps">
              <span class="eyebrow">${k==='les-embiez'&&embiezSeul()?'Modèle signature':(PRODUITS? n+(n>1?' modèles':' modèle'):'Collection')}</span>
              <h3>${esc(c.nom)}</h3>
              <p class="muted">${esc(c.court)}</p>
              <span class="btn btn-s">Voir ${k==='les-embiez'&&embiezSeul()?'le modèle':'les modèles'}</span>
            </div></a>`; }).join('')}
      </div>
    </div>
  </section>

  <section class="bloc fond-sable" id="offrir" aria-labelledby="t-offrir-k">
    <div class="wrap">
      <div class="bloc-titre centre"><span class="eyebrow">Offrir un K-Reau</span><h2 id="t-offrir-k">Coffrets, sur mesure et carte cadeau</h2></div>
      ${offresHTML()}
      <p class="projet-lien">Un projet en quantité, pour une entreprise, un mariage ou une boutique ? <a class="lien" href="/projet-specifique">Parlez-nous de votre projet</a></p>
    </div>
  </section>

  <section class="bloc fond-blanc joint-haut" id="carreaux-accueil" aria-labelledby="t-grille">
    <div class="wrap">
      <div class="bloc-titre">
        <span class="eyebrow">Nos carreaux</span>
        <h2 id="t-grille">Les carreaux à découvrir</h2>
      </div>
      ${filtresHTML('tout','g-accueil')}
      <p class="small muted" id="g-accueil-statut" role="status" aria-live="polite"></p>
      <div class="grille" id="g-accueil">${grilleHTML(homeList())}</div>
      <div class="grille-pied"><a class="btn btn-s" href="/carreaux">Voir les ${PRODUITS?PRODUITS.length:21} carreaux</a></div>
    </div>
  </section>

  <section class="bloc" aria-labelledby="t-hist">
    <div class="wrap histoire">
      <figure class="histoire-img" style="margin:0">
        <img src="/img/mises-en-scene/etagere-mise-en-scene.webp" width="494" height="336" loading="lazy" alt="Un carreau illustré posé sur une étagère en bois, près d’un vase et d’une branche d’olivier, dans une pièce lumineuse">
      </figure>
      <div class="histoire-texte">
        <span class="eyebrow">UN LIEU. UN SOUVENIR. UN K-REAU.</span>
        <h2 id="t-hist">Il y a des endroits qu’on n’oublie pas.</h2>
        <p class="corps">Le port des vacances. La crique qu’on connaît par cœur. Une ville où tout a commencé. K-Reau dessine ces lieux en quelques lignes pour leur faire une place chez soi.</p>
        <a class="btn btn-s" href="/notre-histoire">Découvrir notre histoire</a>
      </div>
    </div>
  </section>

  <section class="bloc fond-sable" aria-labelledby="t-offrir">
    <div class="wrap">
      <div class="bloc-titre centre">
        <h2 id="t-offrir">À offrir, à garder, à collectionner</h2>
      </div>
      <div class="trio">
        <figure>
          <div class="cadre"><img src="/img/mises-en-scene/coffret-maquette.webp" width="540" height="508" loading="lazy" alt="Coffret en carton kraft contenant le carreau Les Embiez"></div>
          <figcaption><strong>À offrir</strong><span class="muted">Un lieu partagé, une histoire commune : un cadeau qui parle à la personne qui le reçoit.</span></figcaption>
        </figure>
        <figure>
          <div class="cadre"><img src="/img/mises-en-scene/detail-les-embiez.webp" width="376" height="336" loading="lazy" alt="Gros plan sur le dessin au trait et la calligraphie du carreau Les Embiez"></div>
          <figcaption><strong>À garder</strong><span class="muted">Un trait fin, un nom calligraphié, du blanc autour : de quoi garder un lieu sous les yeux, simplement.</span></figcaption>
        </figure>
        <figure>
          <div class="cadre"><div class="mosaique">${minis.map(s=>{const p=parSlug(s); return p?`<img src="${esc(p.miniature)}" width="600" height="600" loading="lazy" alt="${esc(p.alt)}">`:''}).join('')}</div></div>
          <figcaption><strong>À collectionner</strong><span class="muted">Un port, puis une calanque, puis le village d’à côté… Les carreaux se répondent les uns les autres.</span></figcaption>
        </figure>
      </div>
    </div>
  </section>

  <section class="bloc" id="faq-accueil" aria-labelledby="t-faq">
    <div class="wrap">
      <div class="bloc-titre centre"><span class="eyebrow">Questions fréquentes</span><h2 id="t-faq">Avant de choisir</h2></div>
      ${faqHTML()}
    </div>
  </section>

  <section class="bloc fond-sable" aria-labelledby="t-seo">
    <div class="wrap prose" style="max-width:820px">
      <h2 id="t-seo">Des carreaux décoratifs de Marseille, de Provence et des châteaux de France</h2>
      <p>K-Reau dessine au trait les lieux qu’on aime sur des carreaux décoratifs en céramique blanche de 15 × 15 ou 10 × 10 cm. À Marseille, le <a class="lien" href="/produits/marseille-vieux-port">Vieux-Port</a>, <a class="lien" href="/produits/marseille-notre-dame-de-la-garde">Notre-Dame de la Garde</a>, le <a class="lien" href="/produits/marseille-vallon-des-auffes">Vallon des Auffes</a> et les calanques de <a class="lien" href="/produits/marseille-calanque-sormiou">Sormiou</a> et de <a class="lien" href="/produits/marseille-calanque-morgiou">Morgiou</a>. Sur la Côte Bleue, <a class="lien" href="/produits/cote-bleue-carry-le-rouet">Carry-le-Rouet</a>, <a class="lien" href="/produits/cote-bleue-sausset-les-pins">Sausset-les-Pins</a>, <a class="lien" href="/produits/cote-bleue-port-niolon">Niolon</a> ou <a class="lien" href="/produits/cote-bleue-estaque">L’Estaque</a>. Plus à l’est, le <a class="lien" href="/produits/marseille-cap-canaille">Cap Canaille</a> veille sur la baie de Cassis.</p>
      <p>Dans le <a class="lien" href="/collections/luberon">Luberon</a>, les villages de <a class="lien" href="/produits/luberon-gordes">Gordes</a>, <a class="lien" href="/produits/luberon-lourmarin">Lourmarin</a> et <a class="lien" href="/produits/luberon-l-isle-sur-la-sorgue">L’Isle-sur-la-Sorgue</a>.</p>
      <p>Plus loin, les sommets de Provence : la <a class="lien" href="/produits/montagnes-sainte-victoire">Sainte-Victoire</a>, le <a class="lien" href="/produits/montagnes-garlaban">Garlaban</a>, le <a class="lien" href="/produits/montagnes-mont-ventoux">Mont Ventoux</a>, la <a class="lien" href="/produits/montagnes-sainte-baume">Sainte-Baume</a> ou le <a class="lien" href="/produits/montagnes-mont-faron">Mont Faron</a>. Et les grands châteaux de France : <a class="lien" href="/produits/chateaux-versailles">Versailles</a>, <a class="lien" href="/produits/chateaux-chambord">Chambord</a>, <a class="lien" href="/produits/chateaux-chenonceau">Chenonceau</a>, <a class="lien" href="/produits/chateaux-amboise">Amboise</a>, <a class="lien" href="/produits/chateaux-azay-le-rideau">Azay-le-Rideau</a> ou <a class="lien" href="/produits/chateaux-saumur">Saumur</a>.</p>
      <h3>Une idée cadeau souvenir, élégante et originale</h3>
      ${LANG !== 'en' ? `<p>Vous cherchez un <a class="lien" href="/collections/marseille">cadeau original de Marseille</a>, une <a class="lien" href="/collections/aix-en-provence">idée cadeau d’Aix-en-Provence</a> ou un <a class="lien" href="/sur-mesure">carreau personnalisé d’après une photo de maison</a> ? Choisissez un lieu précis plutôt qu’un souvenir générique. Nos illustrations permettent de retrouver les lieux de famille, de vacances ou d’enfance.</p>` : ''}
      <p>Chaque carreau associe un dessin au trait noir et le nom du lieu en calligraphie. C’est un cadeau original pour un Marseillais exilé, un amoureux de la Provence ou du patrimoine, une crémaillère, un départ ou un anniversaire : un souvenir élégant, loin des objets touristiques. À poser sur un meuble ou à accrocher au mur, il apporte une touche de décoration à la maison.</p>
      <p>Pour offrir, composez un <a class="lien" href="/coffrets">coffret de 3 carreaux</a>, faites dessiner <a class="lien" href="/sur-mesure">votre propre lieu sur mesure</a> ou choisissez une <a class="lien" href="/carte-cadeau">carte cadeau</a>.</p>
      <p>Tous les modèles sont à partir de 15,90 € en 10 × 10 cm (19,90 € en 15 × 15 cm), expédiés en France sous 5 à 7 jours, avec la livraison offerte dès 50 € d’achat. Découvrez la <a class="lien" href="/collections/marseille">collection Marseille</a>, la <a class="lien" href="/collections/cote-bleue">collection Côte Bleue</a>, <a class="lien" href="/collections/aix-en-provence">Aix-en-Provence</a>, <a class="lien" href="/collections/luberon">le Luberon</a>, <a class="lien" href="/collections/cote-d-azur">la Côte d’Azur et le Var</a>, <a class="lien" href="/collections/montagnes-du-sud">les Montagnes du Sud</a> et <a class="lien" href="/collections/chateaux">les Châteaux</a>, ou cherchez votre lieu sur <a class="lien" href="/carte-des-lieux">la carte</a>.</p>
      <p>Besoin d’inspiration ? Lisez nos guides : <a class="lien" href="/guides/que-ramener-de-marseille">que ramener de Marseille</a>, <a class="lien" href="/guides/idees-cadeaux-provence">idées cadeaux Provence</a>, <a class="lien" href="/guides/cote-bleue-ports-et-calanques">les plus beaux ports de la Côte Bleue</a>.</p>
    </div>
  </section>

  <section class="bloc" aria-label="Le créateur de K-Reau"><div class="wrap">
    <div class="signature signature-accueil">
      <img src="/img/01_Identite/guillaume.webp" width="120" height="120" loading="lazy" alt="Guillaume, créateur de K-Reau">
      <div><p>« Moi, c’est Guillaume. J’imprime chaque carreau à Mallemort, en Provence, et je prépare chaque coffret moi-même. Merci de soutenir une petite marque d’ici. »</p>
      <a class="lien" href="/notre-histoire">Lire notre histoire</a></div>
    </div>
  </div></section>

  <section class="bloc fond-blanc joint-haut" aria-labelledby="t-fin">
    <div class="wrap fin">
      <h2 id="t-fin">Et vous, quel lieu aimeriez-vous garder près de vous ?</h2>
      ${LIVE ? '<a class="btn btn-p" href="/carreaux">Explorer les carreaux</a>' : `<a class="btn btn-s" href="/carreaux">Explorer les carreaux</a>${formInteret('accueil','Être informé du lancement','Être informé du lancement')}`}
    </div>
  </section>`;
  brancherFiltres('g-accueil', homeList);
  if(LIVE) bandeauAvis();
}

function faqQuestions(){ const tmp = document.createElement('div'); tmp.innerHTML = faqHTML(); return [...tmp.querySelectorAll('details')].map(d => [d.querySelector('summary').textContent, d.querySelector('.rep').textContent.trim()]); }
function faqLD(){ return { '@context':'https://schema.org', '@type':'FAQPage', mainEntity: faqQuestions().map(([q,a]) => ({ '@type':'Question', name:q, acceptedAnswer:{ '@type':'Answer', text:a } })) }; }
const LD_SITE = { '@context':'https://schema.org', '@type':'WebSite', name:'K-Reau', alternateName:'K-Reau Carreaux d’ici', url:'https://k-reau.fr/' };
function faqHTML(){
  const contact = `<a class="lien" href="/contact">formulaire de contact</a>`;
  const q = [
    ['Comment choisir mon carreau ?', `<p>Partez du lieu qui compte pour vous ou pour la personne à qui vous l’offrez : un port de vacances, une calanque, un quartier. Parcourez les collections <a class="lien" href="/collections/marseille">Marseille</a>, <a class="lien" href="/collections/cote-bleue">Côte Bleue</a> et <a class="lien" href="/collections/luberon">Luberon</a>, ou cherchez votre lieu sur <a class="lien" href="/carte-des-lieux">la carte des lieux</a>. Un doute ? Écrivez-nous via le ${contact}.</p>`],
    ['Quelles sont ses dimensions ?', `<p>Les carreaux K-Reau existent en deux formats, 15 × 15 cm et 10 × 10 cm, tous en céramique.</p>`],
    ['Comment le présenter chez soi ?', `<p>Chaque carreau se pose sur un meuble ou s’accroche au mur avec une fixation adaptée. Pour l’entretien, un chiffon doux légèrement humide suffit ; évitez les produits abrasifs.</p>`],
    ['Quels sont les délais et frais de livraison ?', `<p>Les commandes sont expédiées sous 5 à 7 jours. En France, la livraison coûte 7,90 € et elle est offerte dès 50 € d’achat. Nous livrons aussi dans les autres pays d’Europe pour 16,50 € et au Canada pour 36,99 €, mais pas aux États-Unis. Plus de détails sur la page <a class="lien" href="/livraison-retours">Livraison et retours</a>.</p>`],
    ['Puis-je l’offrir ?', `<p>Oui, c’est même l’idée. Ajoutez un message cadeau dans le panier : il sera imprimé sur la carte glissée dans le coffret. Pour un envoi direct, indiquez l’adresse de la personne comme adresse de livraison. Vous pouvez aussi offrir un <a class="lien" href="/coffrets">coffret de 3 carreaux</a> ou une <a class="lien" href="/carte-cadeau">carte cadeau</a>.</p>`],
    ['Puis-je faire dessiner mon propre lieu ?', `<p>Oui : avec le <a class="lien" href="/sur-mesure">carreau sur mesure</a>, nous dessinons votre maison, votre village ou votre plage, avec le nom de votre choix. Le dessin vous est soumis avant impression.</p>`],
    ['Quel cadeau offrir à un amoureux de Marseille ?', `<p>Un carreau de son lieu préféré : le <a class="lien" href="/produits/marseille-vieux-port">Vieux-Port</a>, <a class="lien" href="/produits/marseille-notre-dame-de-la-garde">Notre-Dame de la Garde</a>, une calanque ou son quartier. Pour un cadeau plus généreux, composez un trio de carreaux 15 × 15 cm : la livraison est alors offerte.</p>`],
    ['Quelle idée de cadeau personnalisé offrir sur le Sud ?', `<p>Le lieu qui compte pour la personne, dessiné au trait : son port, son village, sa calanque ou sa montagne. Plus de 70 lieux de Marseille, de Provence et de la Côte d’Azur sont disponibles à 19,90 €, et nous dessinons n’importe quel autre lieu sur mesure à partir de votre photo, pour 34,90 €.</p>`],
    ['Combien coûte un carreau K-Reau ?', `<p>Tous les modèles sont à partir de 15,90 € en 10 × 10 cm et 19,90 € en 15 × 15 cm. La livraison en France coûte 7,90 € et elle est offerte dès 50 € d’achat, soit à partir de 3 carreaux 15 × 15 cm.</p>`],
    ['Comment contacter K-Reau ?', `<p>Par le ${contact}. Nous vous répondons par e-mail.</p>`]
  ];
  return `<div class="faq">${q.map(([t,r])=>`<details><summary>${t}</summary><div class="rep">${r}</div></details>`).join('')}</div>`;
}

function vueCollection(k){
  const c = COLLECTIONS[k];
  const list = deCollection(k);
  const seoTitre = LANG !== 'en' && k === 'marseille' ? 'Souvenir de Marseille original : carreaux en céramique | K-Reau' : c.seo;
  setMeta(seoTitre, c.seoDesc, { image: c.img, ld: { '@context':'https://schema.org', '@type':'CollectionPage', name:c.h1, description:c.seoDesc, url:'https://k-reau.fr/collections/'+k,
    mainEntity:{ '@type':'ItemList', itemListElement: list.map((p,i)=>({ '@type':'ListItem', position:i+1, url:'https://k-reau.fr/produits/'+p.slug, name:p.nom })) } } });
  app.innerHTML = `
  <div class="page-tete"><div class="wrap">
    ${ariane([['Accueil','/'],['Collections','/#collections'],[c.nom,'']])}
    <div class="bloc-titre"><span class="eyebrow">Collection · ${PRODUITS?list.length+(list.length>1?' lieux':' lieu'):''}</span><h1>${esc(c.h1||c.nom)}</h1><p class="lead">${esc(c.intro)}</p></div>
  </div></div>
  <section class="bloc" style="padding-top:24px"><div class="wrap">
    <h2 class="visuellement-cache">Les carreaux de la collection</h2>
    <div class="grille" id="g-coll">${grilleHTML(list)}${PRODUITS && list.length ? carteSurMesure() : ''}</div>
    <div class="grille-pied" style="gap:12px;flex-wrap:wrap">
      ${COLLS_PRINCIPALES.filter(x=>x!==k && collPubliee(x)).map(x=>`<a class="btn btn-s" href="/collections/${x}">Voir la collection ${esc(COLLECTIONS[x].nom.replace(/^La |^Les /,''))}</a>`).join('')}
      ${k!=='les-embiez' && k!=='cote-d-azur' ? `<a class="btn btn-s" href="${embiezSeul() ? '/produits/les-embiez' : '/collections/les-embiez'}">${embiezSeul() ? 'Le modèle signature Les Embiez' : 'Voir la collection Les Embiez'}</a>` : ''}
    </div>
    ${c.texte ? `<div class="prose" style="margin-top:56px;max-width:760px"><h2>${esc(c.offrir||'Un souvenir à offrir')}</h2><p>${esc(c.texte)}</p><p>Tous les modèles sont à partir de 15,90 € en 10 × 10 cm (19,90 € en 15 × 15 cm) ; la livraison est offerte dès 50 € d’achat.</p>${(g => g && LANG !== 'en' ? `<p>À lire : <a class="lien" href="/guides/${g.slug}">${esc(g.titre)}</a></p>` : '')(GUIDES.find(x => x.slug === GUIDE_COLL[k]))}</div>` : ''}
  </div></section>`;
}

function vueTous(){
  setMeta('Carreaux décoratifs en céramique, Provence et Marseille | K-Reau','Près de 70 carreaux illustrés : Marseille, Côte Bleue, Aix, Luberon, Côte d’Azur, montagnes, îles du Var. Céramique 10 × 10 ou 15 × 15 cm, dès 15,90 €.', { ld: PRODUITS ? [{ '@context':'https://schema.org', '@type':'CollectionPage', name:'Tous nos carreaux décoratifs', url:'https://k-reau.fr/carreaux',
    mainEntity:{ '@type':'ItemList', numberOfItems:PRODUITS.length, itemListElement:PRODUITS.map((p,i)=>({ '@type':'ListItem', position:i+1, url:'https://k-reau.fr/produits/'+p.slug, name:'Carreau '+p.nom })) } }] : null });
  const q = (new URLSearchParams(location.search).get('q') || '').trim();
  const res = q && PRODUITS ? chercher(q) : null;
  const offresQ = q ? chercherOffres(q) : [];
  app.innerHTML = `
  <div class="page-tete"><div class="wrap">
    ${ariane([['Accueil','/'],['Nos carreaux','']])}
    ${q ? `<div class="bloc-titre"><span class="eyebrow">Recherche</span><h1>Résultats pour « ${esc(q)} »</h1><p class="lead">${res ? (res.length ? res.length+' carreau'+(res.length>1?'x':'')+' trouvé'+(res.length>1?'s':'') : offresQ.length ? '' : 'Aucun carreau ne correspond à cette recherche. Essayez un autre lieu, ou parcourez tous les modèles.') : ''}</p><a class="lien" href="/carreaux">Voir tous les carreaux</a></div>`
        : `<div class="tete-visuel"><div class="bloc-titre"><span class="eyebrow">Nos carreaux</span><h1>Tous nos carreaux décoratifs</h1><p class="lead">Marseille, la Côte Bleue, Aix-en-Provence, le Luberon, la Côte d’Azur, les Montagnes du Sud, les îles du Var et les Châteaux : choisissez une collection ou parcourez tous les modèles.</p><a class="lien" href="/carte-des-lieux">Ou cherchez votre lieu sur la carte</a></div>
          <figure class="tete-img"><img src="/img/02_Accueil_et_Lifestyle/quatre-collections.webp" srcset="/img/02_Accueil_et_Lifestyle/quatre-collections-mini.webp 640w, /img/02_Accueil_et_Lifestyle/quatre-collections.webp 1254w" sizes="(max-width:860px) 90vw, 420px" width="1254" height="1254" alt="Quatre carreaux K-Reau en céramique posés sur la pierre : Sausset-les-Pins, Château de Versailles, Sainte-Victoire et le Vieux-Port de Marseille" fetchpriority="high"></figure></div>`}
  </div></div>
  <section class="bloc" style="padding-top:24px"><div class="wrap">
    ${offresQ.length ? `<div class="offres-q">${offresQ.map(o=>`<a class="offre-q" href="${o.url}">${o.img ? `<img src="${esc(o.img)}" alt="" loading="lazy">` : `<span class="sug-ico">${ICO_CARTE}</span>`}<span><strong>${esc(o.nom)}</strong><span class="small muted">${esc(o.sous)}</span></span></a>`).join('')}</div>` : ''}
    ${q && res && !res.length && offresQ.length ? '' : q ? `<div class="grille" id="g-tous">${res ? (res.length ? res.map(p=>carte(p)).join('') : grilleHTML(PRODUITS).replace(/^/, '<p class="small muted" style="grid-column:1/-1">Tous nos carreaux :</p>')) : grilleHTML([])}</div>`
        : `${filtresHTML('tout','g-tous')}
    <p class="small muted" id="g-tous-statut" role="status" aria-live="polite">${PRODUITS? PRODUITS.length+' carreaux affichés':''}</p>
    <h2 class="visuellement-cache">Tous les carreaux</h2>
    <div class="grille" id="g-tous">${grilleHTML(PRODUITS||[])}</div>
    ${LANG !== 'en' ? `<div class="prose" style="margin-top:56px;max-width:760px"><h2>Des carreaux décoratifs pour offrir un lieu du Sud</h2><p>Chaque carreau K-Reau représente un lieu précis, dessiné au trait et imprimé sur céramique à Mallemort : un port, un village, une calanque ou une montagne. Il existe en 10 × 10 cm dès 15,90 € et en 15 × 15 cm dès 19,90 €, à poser sur un chevalet ou à fixer au mur avec une attache adhésive, sans percer.</p><p>Pour offrir plusieurs lieux, le <a class="lien" href="/coffrets">coffret de trois carreaux</a> est à 54,90 €. Votre lieu n’est pas dans la liste ? Nous le dessinons pour vous avec le <a class="lien" href="/sur-mesure">carreau sur mesure</a>, ou composez vous-même votre carreau avec une photo, un texte, une carte ou un QR code dans <a class="lien" href="/creations">Créations</a>.</p><p>Besoin d’inspiration ? Parcourez nos <a class="lien" href="/idees-cadeaux">idées cadeaux par occasion</a>, le guide <a class="lien" href="/guides/idees-cadeaux-provence">idées cadeaux Provence</a> ou <a class="lien" href="/guides/que-ramener-de-marseille">que ramener de Marseille</a>.</p></div>` : ''}`}
  </div></section>`;
  if(!q) brancherFiltres('g-tous', () => PRODUITS);
  const champ = $('#q'); if(champ && q && document.activeElement !== champ) champ.value = q;
}

/* ===== Recherche ===== */
const norm = t => String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']/g,' ');
function chercher(q){
  const mots = norm(q).split(/\s+/).filter(m => m.length > 1 && !['le','la','les','de','du','des','l','d'].includes(m));
  if(!mots.length || !PRODUITS) return [];
  return PRODUITS.map(p => {
    const nom = norm(p.nom), coll = norm(p.collection==='Signature'?'Les Embiez Var':p.collection), txt = norm(p.description+' '+(p.a_propos||''));
    let score = 0;
    for(const m of mots){ if(nom.includes(m)) score += 10; else if(coll.includes(m)) score += 4; else if(txt.includes(m)) score += 1; else return null; }
    return { p, score };
  }).filter(Boolean).sort((a,b)=>b.score-a.score).map(x=>x.p);
}
// pages d'offres trouvables par la recherche (cartes cadeaux, coffrets, sur mesure)
const OFFRES_RECHERCHE = [
  { nom:'Carte cadeau K-Reau', sous:'De 25 € à 100 €', url:'/carte-cadeau', ico:'carte', mots:'carte cadeau cartes cadeaux bon cadeau cheque cadeau offrir noel anniversaire fete code' },
  { nom:'Coffret 3 carreaux', sous:'Trios et coffret à composer', url:'/coffrets', img:'/img/coffret/les-embiez-coffret.webp', mots:'coffret coffrets trio trios lot pack trois 3 carreaux cadeau offrir noel ensemble' },
  { nom:'Carreau sur mesure', sous:'Votre lieu, votre photo, votre dessin', url:'/sur-mesure', img:'/img/sur-mesure/photo-vers-carreau-mini.webp', mots:'sur mesure personnalise personnalisee personnalisation personnaliser maison photo dessin enfant famille cadeau offrir unique' },
  { nom:'Demande de projet spécifique', sous:'Entreprises, mariages, quantités', url:'/projet-specifique', img:'/img/02_Accueil_et_Lifestyle/quatre-collections-mini.webp', mots:'projet specifique entreprise entreprises professionnel pro quantite quantites gros lot commande groupee mariage evenement seminaire hotel gite restaurant boutique revendeur revente mairie collectivite office tourisme devis' }
];
function chercherOffres(q){
  const mots = norm(q).split(/\s+/).filter(m => m.length > 1);
  if(!mots.length) return [];
  return OFFRES_RECHERCHE.filter(o => { const t = norm(o.nom+' '+o.mots); return mots.every(m => t.split(/\s+/).some(w => w.startsWith(m))); });
}
(function(){
  const form = $('#recherche'), champ = $('#q'), liste = $('#suggestions');
  let choix = [], actif = -1;
  const fermer = () => { liste.hidden = true; champ.setAttribute('aria-expanded','false'); actif = -1; };
  const aller = url => { fermer(); champ.blur(); history.pushState(null,'',url); route(); };
  const afficher = () => {
    const q = champ.value.trim();
    if(q.length < 2 || !PRODUITS){ fermer(); return; }
    const offres = chercherOffres(q).map(o => ({ url:o.url, nom:o.nom, sous:o.sous, img:o.img, ico:o.ico }));
    const carreaux = chercher(q).slice(0, Math.max(3, 6 - offres.length)).map(p => ({ url:'/produits/'+p.slug, nom:p.nom, sous:p.collection==='Signature'?'Les Embiez':p.collection, img:p.miniature }));
    choix = [...offres, ...carreaux];
    liste.innerHTML = choix.length
      ? choix.map((c,i)=>`<li role="option" id="sug-${i}" data-url="${esc(c.url)}" aria-selected="false">${c.img ? `<img src="${esc(c.img)}" alt="" width="44" height="44">` : `<span class="sug-ico" aria-hidden="true">${ICO_CARTE}</span>`}<div><strong>${esc(c.nom)}</strong><span>${esc(c.sous)}</span></div></li>`).join('') + (carreaux.length ? `<li class="tous" data-tous="1">Voir tous les résultats pour « ${esc(q)} »</li>` : '')
      : `<li class="vide">Aucun carreau pour « ${esc(q)} »</li>`;
    liste.hidden = false; champ.setAttribute('aria-expanded','true'); actif = -1;
  };
  const surligner = i => { actif = i; liste.querySelectorAll('li[role=option]').forEach((li,j)=>li.setAttribute('aria-selected', j===i)); champ.setAttribute('aria-activedescendant', i>=0 ? 'sug-'+i : ''); };
  champ.addEventListener('input', afficher);
  champ.addEventListener('focus', afficher);
  champ.addEventListener('keydown', e => {
    if(liste.hidden) return;
    if(e.key==='ArrowDown'){ e.preventDefault(); surligner(Math.min(actif+1, choix.length-1)); }
    else if(e.key==='ArrowUp'){ e.preventDefault(); surligner(Math.max(actif-1, -1)); }
    else if(e.key==='Escape'){ fermer(); }
  });
  liste.addEventListener('mousedown', e => {
    const li = e.target.closest('li'); if(!li || li.classList.contains('vide')) return;
    e.preventDefault();
    if(li.dataset.tous) aller('/carreaux?q='+encodeURIComponent(champ.value.trim()));
    else aller(li.dataset.url);
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const q = champ.value.trim(); if(!q) return;
    if(actif >= 0 && choix[actif]) aller(choix[actif].url);
    else aller('/carreaux?q='+encodeURIComponent(q));
  });
  document.addEventListener('click', e => { if(!form.contains(e.target)) fermer(); });
})();

// « Complétez votre trio » : le trio tout prêt s'il existe, sinon les deux carreaux suivants de la même collection
function compagnonsTrio(p){
  const t = CONFIG.trios.find(x => x.slugs.includes(p.slug));
  if(t) return t.slugs.filter(s => s !== p.slug).map(parSlug).filter(Boolean);
  let l = deCollection(p.collection_slug);
  if(l.length < 3) l = [...l, ...deCollection(p.collection_slug === 'les-embiez' ? 'cote-bleue' : 'marseille')];
  l = l.filter(x => x.slug !== p.slug);
  const i = Math.max(0, deCollection(p.collection_slug).findIndex(x => x.slug === p.slug));
  return [l[i % l.length], l[(i + 1) % l.length]].filter((x, k, a) => x && a.findIndex(y => y.slug === x.slug) === k);
}
function trioHTML(p){
  const c = compagnonsTrio(p); if(c.length < 2) return '';
  const tous = [p, ...c];
  return `<div class="trio-fiche"><p class="trio-titre">Complétez votre trio</p>
    <div class="trio-vignettes"><span class="moi"><img src="${esc(p.miniature)}" alt="${esc(p.nom)}" loading="lazy" width="600" height="600"></span><b aria-hidden="true">+</b>
      ${c.map(x => `<a href="/produits/${esc(x.slug)}" title="${esc(x.nom)}"><img src="${esc(x.miniature)}" alt="${esc(x.nom)}" loading="lazy" width="600" height="600"></a>`).join('<b aria-hidden="true">+</b>')}</div>
    <p class="trio-noms">${tous.map(x => esc(x.nom)).join(' · ')}</p>
    <div class="trio-prix">${bfActif() ? `<strong>${prixEur(prixBF(prixCoffret(tous.map(x => x.slug))))}</strong><s>${prixEur(prixCoffret(tous.map(x => x.slug)))}</s>` : `<strong>${prixEur(prixCoffret(tous.map(x => x.slug)))}</strong><s>${prixEur(tous.reduce((t, x) => t + prixDe(x.slug), 0))}</s>`}<span>livraison offerte</span></div>
    <button class="btn btn-s" type="button" id="ajout-trio" data-slugs="${esc(tous.map(x => x.slug).join(','))}">Ajouter le trio au panier</button>
    <a class="lien small" href="/coffrets?avec=${esc(p.slug)}#composer">Choisir d’autres carreaux pour le coffret</a>
  </div>`;
}

// Maquette « pour se rendre compte de la taille » : photo d'une étagère provençale (mur vide), sur laquelle on pose
// un carreau blanc à l'échelle (30,3 px par cm) avec le dessin de la fiche : sur l'étagère, sur son chevalet ou accroché au mur.
const MQ = { pxcm: 22.5, sol: 930, cx: 628, haut: 250, attache: 610 };
function maquetteHTML(p){
  return `<figure class="maquette" aria-label="Le carreau à l’échelle sur une étagère">
    <svg viewBox="0 ${MQ.haut} 1254 860" role="img" aria-labelledby="mq-titre"><title id="mq-titre">Le carreau ${esc(p.nom)} à l’échelle, sur une étagère</title>
      <defs>
        <filter id="mq-ombre" x="-20%" y="-20%" width="150%" height="150%"><feDropShadow dx="12" dy="8" stdDeviation="10" flood-color="#3B2A1A" flood-opacity=".28"/></filter>
        <linearGradient id="mq-brillant" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#E8E1D6" stop-opacity=".35"/></linearGradient>
        <linearGradient id="mq-bois" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#A8794A"/><stop offset=".5" stop-color="#C79A68"/><stop offset="1" stop-color="#9A6C3F"/></linearGradient>
      </defs>
      <image href="/img/maquette/etagere-provence.webp" width="1254" height="1254"/>
      <g id="mq-carreau"></g>
    </svg>
  </figure>`;
}
function majMaquette(p, taille, support, face){
  const g = $('#mq-carreau'); if(!g) return;
  const cm = taille === '10' ? 10 : 15, c = cm * MQ.pxcm, ep = 9, cx = MQ.cx, sol = MQ.sol;
  let x = cx - c / 2, y, extra = '';
  if(support === 'attache') y = MQ.attache - c / 2;
  else if(support === 'chevalet'){
    y = sol - 34 - c; const h = c + 90;   // chevalet trépied en bois, derrière le carreau
    extra = `<g stroke-linecap="round" filter="url(#mq-ombre)"><path d="M${cx - c * .42} ${sol} L${cx - 6} ${sol - h}" stroke="url(#mq-bois)" stroke-width="14"/><path d="M${cx + c * .42} ${sol} L${cx + 6} ${sol - h}" stroke="url(#mq-bois)" stroke-width="14"/>
      <path d="M${cx - c * .5} ${sol - 30} H${cx + c * .5}" stroke="#B4834F" stroke-width="16"/></g>`;
  } else y = sol - c - ep;
  const m = p.miniature;   // photo 600 × 600 du carreau : on n'en garde que la face
  const bleu = '#22324A', txt = (t, tx, ty, s = 34) => `<text x="${tx}" y="${ty}" text-anchor="middle" font-family="'Cormorant Garamond', serif" font-weight="600" font-size="${s}" fill="${bleu}" stroke="#EADDD2" stroke-width="18" stroke-linejoin="round" paint-order="stroke">${t}</text>`;
  const fleche = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), t = (X, Y, s) => `M${X} ${Y} l${(Math.cos(a + s) * 16).toFixed(1)} ${(Math.sin(a + s) * 16).toFixed(1)}`;
    return `<path d="M${x1} ${y1} L${x2} ${y2} ${t(x1, y1, -.45 + 0)} ${t(x1, y1, .45)} ${t(x2, y2, Math.PI - .45)} ${t(x2, y2, Math.PI + .45)}" stroke="${bleu}" stroke-width="3" fill="none" stroke-linecap="round"/>`; };
  const yh = y - 34;
  const cotes = `<g>${fleche(x, yh, x + c, yh)}${txt(cm + ' × ' + cm + ' cm', cx, yh - 16, 40)}<path d="M${x} ${yh + 8} V${y - 6} M${x + c} ${yh + 8} V${y - 6}" stroke="${bleu}" stroke-width="1.6" stroke-dasharray="5 5"/></g>`;
  const etiquette = '';
  g.innerHTML = `${extra}<g filter="url(#mq-ombre)">
      <rect x="${x}" y="${y}" width="${c}" height="${c + ep}" rx="7" fill="#DDD6CB"/>
      <rect x="${x}" y="${y}" width="${c}" height="${c}" rx="7" fill="#FBFAF6"/></g>
    <svg x="${x + c * .02}" y="${y + c * .02}" width="${c * .96}" height="${c * .96}" viewBox="${face ? '0 0 1000 1000' : '57 64 492 485'}" preserveAspectRatio="none" style="mix-blend-mode:multiply"><image href="${esc(face || m)}" width="${face ? 1000 : 600}" height="${face ? 1000 : 600}"/></svg>
    <rect x="${x}" y="${y}" width="${c}" height="${c}" rx="7" fill="url(#mq-brillant)" stroke="#E6DFD4" stroke-width="2"/>
    ${cotes}${etiquette}`;
}
function versionsHTML(p){
  const base = parSlug(p.variante_de || p.slug);
  const vs = [base, ...VARIANTES.filter(v => v.variante_de === base?.slug)].filter(Boolean);
  if(vs.length < 2) return '';
  return `<div class="versions" role="group" aria-label="Version du carreau" style="margin:-4px 0 18px">
    <p class="small muted" style="margin-bottom:8px">Version</p>
    <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;max-width:300px">${vs.map(v => `<a class="choix" style="text-decoration:none" href="/produits/${esc(v.slug)}"${v.slug===p.slug?' aria-current="page"':''}><img src="${esc(v.miniature)}" alt="" width="150" height="150" loading="lazy"><span><strong>${esc(v.version || (v.variante_de ? 'En couleur' : 'Noir et blanc'))}</strong><br>${prixEur(prixDe(v.slug))}</span></a>`).join('')}</div>
  </div>`;
}
function vueProduit(slug){
  if(PRODUITS && parSlug(slug)) suivre('fiche', [slug]);
  if(!PRODUITS){ app.innerHTML = `<div class="wrap" style="padding-block:80px"><div class="grille">${grilleHTML([])}</div></div>`; return; }
  const p = parSlug(slug);
  if(!p) return vue404();
  const k = p.collection_slug, c = COLLECTIONS[k];
  const region = k==='marseille' ? 'Marseille' : k==='cote-bleue' ? 'la Côte Bleue' : p.region || COLLECTIONS[k]?.region || 'Méditerranée';
  const urlP = 'https://k-reau.fr/produits/'+p.slug;
  const cadeauDe = k==='chateaux' ? 'patrimoine' : (k==='les-embiez'?'Var':region.replace('la ',''));
  const titreLong = `Carreau ${p.nom} | Déco céramique, cadeau ${cadeauDe} – K-Reau`;
  setMeta(titreLong.length <= 65 ? titreLong : `Carreau ${p.nom} | Cadeau ${cadeauDe} – K-Reau`.length <= 65 ? `Carreau ${p.nom} | Cadeau ${cadeauDe} – K-Reau` : `Carreau ${p.nom} – K-Reau`,
    LANG === 'en' ? `${p.nom} as a line drawing on a ceramic tile, made in Mallemort, Provence: from €${prixTaille(p.slug,'10').toFixed(2)} in 10 × 10 cm, €${prixTaille(p.slug,'15').toFixed(2)} in 15 × 15 cm.`
      : `${p.nom} dessiné au trait sur carreau en céramique, fait à Mallemort. Cadeau souvenir ${deLieu(region)} : dès ${prixEur(prixTaille(p.slug,'10'))} en 10 × 10 cm, ${prixEur(prixTaille(p.slug,'15'))} en 15 × 15 cm.`,
    { image: p.image_principale, ld: { '@context':'https://schema.org', '@type':'Product', name:`Carreau décoratif ${p.nom}`, sku:p.slug, url:urlP,
      image:[p.image_principale,p.image_en_main,p.image_salon,p.image_etagere,p.image_detail,p.image_coffret,p.image_dimensions].filter(Boolean).map(u=>'https://k-reau.fr'+u), description:`${p.description} ${p.a_propos||''}`.trim(),
      brand:{ '@type':'Brand', name:'K-Reau' }, material:'Céramique', category:'Décoration > Carreaux décoratifs',
      width:{ '@type':'QuantitativeValue', value:15, unitCode:'CMT' }, height:{ '@type':'QuantitativeValue', value:15, unitCode:'CMT' },
      offers:{ '@type':'Offer', url:urlP, price:(bfActif() ? prixBF(prixDe(p.slug)) : prixDe(p.slug)).toFixed(2), priceCurrency:'EUR', ...(bfActif() ? { priceValidUntil:'2026-11-30' } : {}), availability:'https://schema.org/InStock', itemCondition:'https://schema.org/NewCondition',
        seller:{ '@type':'Organization', name:'K-Reau' },
        shippingDetails:{ '@type':'OfferShippingDetails', shippingRate:{ '@type':'MonetaryAmount', value:'7.90', currency:'EUR' }, shippingDestination:{ '@type':'DefinedRegion', addressCountry:'FR' },
          deliveryTime:{ '@type':'ShippingDeliveryTime', handlingTime:{ '@type':'QuantitativeValue', minValue:5, maxValue:7, unitCode:'DAY' } } },
        hasMerchantReturnPolicy:{ '@type':'MerchantReturnPolicy', applicableCountry:'FR', returnPolicyCategory:'https://schema.org/MerchantReturnFiniteReturnWindow', merchantReturnDays:14, returnMethod:'https://schema.org/ReturnByMail', returnFees:'https://schema.org/ReturnFeesCustomerResponsibility' } } } });
  const prix = prixTxt(p);
  const similaires = [...deCollection(k), ...(deCollection(k).length < 5 ? PRODUITS.filter(x=>!dansColl(x,k) && x.collection_slug!=='chateaux') : [])].filter(x=>x.slug!==p.slug).slice(0,4);
  const val = v => v ? esc(v) : '<span class="muted">Précisé à l’ouverture des commandes</span>';
  const vues = [
    { src:p.image_principale, alt:p.alt, label:'Le carreau', pos:'50% 50%' },
    p.image_en_main && { src:p.image_en_main, alt:`Main tenant le carreau ${p.nom} devant le lieu qu’il représente`, label:'Le carreau sur place', pos:'50% 55%' },
    p.image_salon && { src:p.image_salon, alt:`Carreau ${p.nom} accroché au mur d’un salon chaleureux, à côté d’une bougie et d’un olivier`, label:'Le carreau au mur', pos:'48% 45%' },
    p.image_etagere && { src:p.image_etagere, alt:`Carreau ${p.nom} posé sur un chevalet dans une bibliothèque en bois, lumière du soir`, label:'Le carreau chez vous', pos:'52% 45%' },
    p.image_detail && { src:p.image_detail, alt:`Gros plan sur le dessin au trait du carreau ${p.nom}`, label:'Détail du dessin', pos:'50% 50%' },
    p.image_coffret && { src:p.image_coffret, alt:`Carreau ${p.nom} dans son coffret K-Reau en carton kraft, prêt à être expédié`, label:'Dans son coffret d’expédition', pos:'60% 72%' },
    p.image_dimensions && { src:p.image_dimensions, alt:`Dimensions du carreau ${p.nom} : 15 cm de largeur et 15 cm de hauteur`, label:'Dimensions : 15 × 15 cm', pos:'50% 50%' },
    ...(Array.isArray(p.images_plus) ? p.images_plus.map(x => ({ src:'/' + String(x.src).replace(/^\//, ''), alt:x.alt || `Carreau ${p.nom}`, label:x.label || p.nom, pos:'50% 50%' })) : [])
  ].filter(Boolean);
  const trail = k==='les-embiez' && embiezSeul() ? [['Accueil','/'],['Les Embiez','']] : [['Accueil','/'],[c.nom,'/collections/'+k],[p.nom,'']];
  app.innerHTML = `
  <div class="wrap" style="padding-top:28px">${ariane(trail)}</div>
  <div class="wrap fiche">
    <div class="galerie">
      <div class="galerie-cadre">
        <button class="galerie-principale" type="button" id="g-princ" aria-label="Agrandir l’image">
          <img src="${esc(vues[0].src)}" srcset="${esc(p.miniature)} 600w, ${esc(vues[0].src)} 1254w" sizes="(max-width:860px) 92vw, 640px" width="1254" height="1254" alt="${esc(vues[0].alt)}" fetchpriority="high">
          <span class="galerie-loupe">${ICONES.loupe} Agrandir</span>
        </button>
        ${vues.length > 1 ? `<button class="fleche fleche-prec" type="button" id="g-prec" aria-label="Photo précédente"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
        <button class="fleche fleche-suiv" type="button" id="g-suiv" aria-label="Photo suivante"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
        <span class="galerie-compteur" id="g-compteur" aria-live="polite">1 / ${vues.length}</span>` : ''}
      </div>
      ${vues.length > 1 ? `<div class="vignettes" role="group" aria-label="Photos du carreau">
        ${vues.map((v,i)=>`<button class="vignette" type="button" data-i="${i}" aria-pressed="${i===0}" aria-label="${esc(v.label)}"><img src="${esc(v.src.replace(/^\/img\//, '/img/vignettes/'))}" alt="" loading="lazy" width="130" height="130" style="object-position:${v.pos}"></button>`).join('')}
      </div>` : ''}
    </div>
    <div class="fiche-infos">
      <span class="eyebrow">${esc(collNom(p))}</span>
      <h1>${esc(p.nom)}</h1>
      ${boutonPartage()}
      <a class="note-resume" id="note-produit" href="#avis-produit" hidden></a>
      <p class="small muted" style="margin-top:-8px">Carreau décoratif en céramique · 15 × 15 cm ou 10 × 10 cm</p>
      <p class="fiche-desc">${esc(p.description)}</p>
      ${prix ? `<p class="prix">${prix}</p>` : ''}
      ${versionsHTML(p)}
      ${LIVE && prix ? `<div class="options-fiche">${maquetteHTML(p)}${p.couleurs ? choixCouleurHTML() : ''}${choixTailleHTML('taille', prixTaille(p.slug,'15'), prixTaille(p.slug,'10'))}
      <div class="opt-ligne"><span class="opt-titre">Support</span><div class="opt-choix" role="radiogroup" aria-label="Support">
        <label class="opt"><input type="radio" name="support" value="" checked><span class="opt-nom">Sans</span><span class="opt-detail">support</span></label>
        <label class="opt opt-avec-vignette"><input type="radio" name="support" value="chevalet"><img class="opt-vignette" src="/img/accessoires/chevalet-bois.webp" alt="Chevalet de table en pin naturel" width="44" height="44" loading="lazy"><span class="opt-nom">Chevalet</span><span class="opt-detail">en bois</span><span class="opt-prix">+ ${prixEur(CONFIG.prix.chevalet)}</span></label>
        <label class="opt opt-avec-vignette"><input type="radio" name="support" value="attache"><img class="opt-vignette" src="/img/accessoires/attache-murale.webp" alt="Attache murale adhésive collée au dos d’un carreau" width="44" height="44" loading="lazy"><span class="opt-nom">Attache</span><span class="opt-detail">murale adhésive</span><span class="opt-prix">+ ${prixEur(CONFIG.prix.attache)}</span></label>
      </div></div></div>` : ''}
      ${prix ? `<p class="livraison-estimee" id="livraison-estimee"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17" r="1.6"/><circle cx="17" cy="17" r="1.6"/></svg><span><strong>${livraisonEstimee()}</strong><br><span class="small muted">si vous commandez aujourd’hui · expédition sous 5 à 7 jours, livraison en ${LANG === 'en' ? 'Europe' : 'France'}</span></span></p>
      <p class="noel-fiche" id="noel-fiche" hidden></p>` : ''}
      ${LIVE && prix ? `
        <div class="encart">
          <label for="qte-out">Quantité</label>
          <div class="qte"><button type="button" data-q="-1" aria-label="Diminuer">−</button><output id="qte-out" aria-live="polite">1</output><button type="button" data-q="1" aria-label="Augmenter">+</button></div>
          <button class="btn btn-p" type="button" id="ajout">Ajouter au panier</button>
          <ul class="reassurance" aria-label="Nos engagements">
            <li><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="1.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>Paiement sécurisé</li>
            <li><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/></svg>Expédié sous 5 à 7 jours</li>
            <li id="rea-noel"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 3v18M4 7.5l16 9M20 7.5l-16 9"/></svg><span class="rea-txt">Livraison 7,90 € · offerte dès 50 €</span></li>
            <li><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 12a8 8 0 1 0 3-6.2"/><path d="M4 4v5h5"/></svg>Retours sous 14 jours</li>
            <li><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 21h18M5 21V10l7-5 7 5v11M10 21v-6h4v6"/></svg>Fabriqué à Mallemort</li>
            <li><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="4" y="9" width="16" height="12"/><path d="M3 9h18M12 9v12"/><path d="M12 9c-2-4-6-4-5-1s5 1 5 1zm0 0c2-4 6-4 5-1s-5 1-5 1z"/></svg>Coffret cadeau inclus</li>
          </ul>
          <div class="avis-confiance" id="avis-confiance" hidden></div>
          ${trioHTML(p)}
        </div>` : `
        <div class="encart">
          <h2>Bientôt disponible</h2>
          <p class="muted small">Les commandes ne sont pas encore ouvertes. Laissez votre adresse pour être prévenu quand ce modèle sera disponible.</p>
          ${formInteret(p.slug,'Me prévenir','Me prévenir pour ce modèle')}
        </div>`}
      <table class="carac">
        <caption class="eyebrow" style="text-align:left;padding-bottom:10px">Caractéristiques</caption>
        <tbody>
          ${[['Dimensions','15 × 15 cm ou 10 × 10 cm'],['Matière',p.matiere_confirmee],['Forme',p.forme],['Finition',p.finition],['Entretien',p.entretien],['Utilisation',p.fixation],['Contenu de la boîte',p.contenu],['Livraison',p.delai_livraison]]
            .filter(([,v])=>v).map(([k,v])=>`<tr><th scope="row">${k}</th><td>${esc(v)}</td></tr>`).join('')}
        </tbody>
      </table>
      ${p.a_propos ? `<div class="prose" style="gap:10px"><h2 style="font-size:1.6rem;margin-top:8px">À propos ${esc(/^Le /.test(p.nom)?'du '+p.nom.slice(3):/^Les /.test(p.nom)?'des '+p.nom.slice(4):/^La /.test(p.nom)?'de la '+p.nom.slice(3):/^L’/.test(p.nom)?'de l’'+p.nom.slice(2):'de '+p.nom)}</h2><p class="muted">${esc(p.a_propos)}</p></div>` : ''}
      <p class="small"><a class="lien" href="/contact">Une question sur ce modèle ?</a></p>
    </div>
  </div>
  ${LIVE && prix ? `<div class="barre-achat" id="barre-achat" aria-hidden="true"><div><span>${esc(p.nom)}</span><strong>${prix}</strong></div><button class="btn btn-p" type="button" id="ajout-barre" tabindex="-1">Ajouter au panier</button></div>` : ''}
  <section class="bloc joint-haut" id="avis-produit" aria-labelledby="t-avis" hidden></section>
  ${similaires.length ? `<section class="bloc fond-blanc joint-haut" aria-labelledby="t-sim"><div class="wrap">
    <div class="bloc-titre"><h2 id="t-sim">${deCollection(k).length < 5 ? 'D’autres lieux à découvrir' : 'Dans la même collection'}</h2></div>
    <div class="grille">${similaires.map(x=>carte(x)).join('')}</div>
  </div></section>` : ''}`;
  // Galerie
  const princ = $('#g-princ'); let vueActive = 0;
  const afficherVue = i => {
    vueActive = (i + vues.length) % vues.length; const v = vues[vueActive], img = princ.querySelector('img');
    img.srcset = vueActive === 0 && !v.src.startsWith('data:') ? `${p.miniature} 600w, ${v.src} 1254w` : ''; img.src = v.src; img.alt = v.alt; img.style.objectPosition = v.pos;
    app.querySelectorAll('.vignette').forEach(x => x.setAttribute('aria-pressed', +x.dataset.i === vueActive));
    const c = $('#g-compteur'); if(c) c.textContent = `${vueActive+1} / ${vues.length}`;
  };
  app.querySelectorAll('.vignette').forEach(b => b.addEventListener('click', () => afficherVue(+b.dataset.i)));
  $('#g-prec')?.addEventListener('click', () => afficherVue(vueActive - 1));
  $('#g-suiv')?.addEventListener('click', () => afficherVue(vueActive + 1));
  // flèches du clavier quand la galerie a le focus, glissement du doigt sur mobile
  $('.galerie')?.addEventListener('keydown', e => { if(e.key==='ArrowLeft'){ e.preventDefault(); afficherVue(vueActive-1); } if(e.key==='ArrowRight'){ e.preventDefault(); afficherVue(vueActive+1); } });
  let x0 = null;
  princ.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive:true });
  princ.addEventListener('touchend', e => { if(x0===null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if(Math.abs(dx) > 45){ afficherVue(vueActive + (dx < 0 ? 1 : -1)); princ.dataset.glisse = '1'; setTimeout(()=>delete princ.dataset.glisse, 350); } });
  princ.addEventListener('click', () => { if(princ.dataset.glisse) return; ouvrirLightbox(vues[vueActive].src, vues[vueActive].alt); });
  // Panier (live uniquement)
  if(LIVE && prix){
    let q = 1; const out = $('#qte-out');
    app.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => { q = Math.max(1, Math.min(20, q + +b.dataset.q)); out.textContent = q; }));
    // taille et support choisis sur la fiche : le prix affiché suit le choix
    let taille = '15', support = '', couleur = 'bleu';
    const majPrix = () => { majMaquette(p, taille, support); const t = arrondi(prixTaille(p.slug, taille) + (support ? CONFIG.prix[support] : 0)); app.querySelectorAll('.fiche-infos .prix, #barre-achat strong').forEach(e => e.innerHTML = prixBarre(t)); };
    app.querySelectorAll('input[name="taille"]').forEach(x => x.addEventListener('change', () => { taille = x.value; majPrix(); }));
    app.querySelectorAll('input[name="support"]').forEach(x => x.addEventListener('change', () => { support = x.value; majPrix(); }));
    const photo0 = vues[0].src;
    app.querySelectorAll('input[name="couleur"]').forEach(x => x.addEventListener('change', async () => {
      couleur = x.value;
      try { vues[0].src = couleur === 'bleu' ? photo0 : await photoRecoloree(photo0, couleur); } catch(e){ vues[0].src = photo0; }
      afficherVue(0);
    }));
    majMaquette(p, taille, support);
    const ajouterChoix = n => { Panier.ajouter({ type:'carreau', slug:p.slug, q:n, ...(taille === '10' ? { taille } : {}), ...(p.couleurs ? { couleur } : {}) }); if(support) Panier.ajouter({ type:support, q:n }); toast(`${p.nom} ajouté au panier`); Panier.ouvrir(); };
    $('#ajout').addEventListener('click', () => ajouterChoix(q));
    // barre d'achat fixe sur mobile : visible quand le bouton principal sort de l'écran
    const barre = $('#barre-achat');
    if(barre && 'IntersectionObserver' in window){
      $('#ajout-barre').addEventListener('click', () => ajouterChoix(1));
      const obs = new IntersectionObserver(([e]) => {
        if(!document.body.contains(barre)){ obs.disconnect(); document.body.classList.remove('avec-barre'); return; }
        const montrer = !e.isIntersecting && e.boundingClientRect.top < 0;
        barre.classList.toggle('visible', montrer); barre.setAttribute('aria-hidden', !montrer); $('#ajout-barre').tabIndex = montrer ? 0 : -1;
        document.body.classList.toggle('avec-barre', montrer);
      });
      obs.observe($('#ajout'));
    }
    // complétez votre trio
    const bt = $('#ajout-trio');
    if(bt) bt.addEventListener('click', () => { const sl = bt.dataset.slugs.split(','); const tp = CONFIG.trios.find(t => t.slugs.length === sl.length && t.slugs.every(x => sl.includes(x))); Panier.ajouter({ type:'coffret', slugs: sl, nom: tp ? tp.nom : 'Coffret 3 carreaux · votre sélection' }); toast('Coffret ajouté au panier'); Panier.ouvrir(); });
  }
  chargerAvis(p); avisConfiance(p);
}

/* ===== Avis clients (vérifiés : déposés uniquement via le lien envoyé après une commande) ===== */
const noteTxt = v => String(Math.round(v * 10) / 10).replace('.', ',');
const etoiles = v => `<span class="etoiles" style="--note:${Number(v)||0}" role="img" aria-label="${noteTxt(v)} sur 5">★★★★★</span>`;
// Majuscules propres pour les prénoms et villes saisis en minuscules (« six fours les plages » → « Six Fours les Plages »)
const MINUS = new Set(['de','du','des','la','le','les','sur','en','et','d','l']);
const joliNom = t => String(t || '').trim().toLowerCase().replace(/[\p{L}]+/gu, (m, i) => i > 0 && MINUS.has(m) ? m : m.charAt(0).toUpperCase() + m.slice(1));
// Accueil : bandeau des derniers avis vérifiés (défile s'il y en a au moins 3 ; masqué s'il n'y en a aucun)
async function bandeauAvis(){
  let l; try{ const r = await fetch('/api/avis?derniers=1'); if(!r.ok) return; l = await r.json(); }catch(e){ return; }
  const sec = $('#avis-bandeau'); if(!sec || !Array.isArray(l) || !l.length) return;
  const court = t => { t = String(t || ''); return t.length > 150 ? t.slice(0, 147).replace(/\s+\S*$/, '') + '…' : t; };
  const carte = (a, cache) => `<a class="ab-carte" href="/produits/${esc(a.slug)}"${cache ? ' aria-hidden="true" tabindex="-1"' : ''}>
    <img src="${esc(a.image)}" alt="" width="64" height="64" loading="lazy">
    <span class="ab-txt">${etoiles(a.note)}${a.texte ? `<span class="ab-cit" lang="${a.langue === 'en' ? 'en' : 'fr'}" translate="no">« ${esc(court(a.texte))} »</span>` : ''}
    <span class="ab-auteur"><span translate="no">${esc(joliNom(a.prenom))}${a.ville ? ' · ' + esc(joliNom(a.ville)) : ''}</span> · <span>${esc(a.nom)}</span></span></span></a>`;
  const defile = l.length >= 3;
  const moy = Math.round(l.reduce((x, a) => x + a.note, 0) / l.length * 10) / 10;
  const mobile = matchMedia('(max-width: 700px)').matches;
  sec.innerHTML = `<div class="wrap ab-tete"><h2 id="t-avis-bandeau">Ils ont adopté leur carreau</h2><span class="ab-moy">${etoiles(moy)}<span class="small muted">Avis vérifiés de clients</span></span></div>
    ${mobile ? `<div class="ab-mobile" tabindex="0" aria-label="Avis clients, faites glisser pour voir les suivants">${l.map(a => carte(a)).join('')}</div>${l.length > 1 ? `<div class="ab-points" role="group" aria-label="Choisir un avis">${l.map((a, i) => `<button type="button" aria-label="Avis ${i + 1} sur ${l.length}" aria-current="${i === 0}"></button>`).join('')}</div>` : ''}`
    : defile ? `<div class="ab-piste defile" style="--duree:${Math.max(30, l.length * 9)}s"><div class="ab-rail">${l.map(a => carte(a)).join('')}${l.map(a => carte(a, true)).join('')}</div></div>`
      : `<div class="wrap"><div class="ab-rail ab-fixe">${l.map(a => carte(a)).join('')}</div></div>`}`;
  sec.hidden = false;
  if(mobile && l.length > 1) carrouselAvis(sec);
}
function carrouselAvis(sec){
  const piste = sec.querySelector('.ab-mobile'), points = [...sec.querySelectorAll('.ab-points button')], cartes = [...piste.children];
  const actuel = () => { const c = piste.scrollLeft + piste.clientWidth / 2; let i = 0, d = Infinity; cartes.forEach((x, k) => { const e = Math.abs(x.offsetLeft + x.offsetWidth / 2 - c); if(e < d){ d = e; i = k; } }); return i; };
  const aller = i => piste.scrollTo({ left: cartes[i].offsetLeft - (piste.clientWidth - cartes[i].offsetWidth) / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  let raf; piste.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const i = actuel(); points.forEach((p, k) => p.setAttribute('aria-current', k === i)); }); }, { passive:true });
  points.forEach((p, k) => p.addEventListener('click', () => { arreter(); aller(k); }));
  // avance toute seule toutes les 5 s, s'arrête dès que la personne touche le carrousel
  let minuteur = null;
  const arreter = () => { clearInterval(minuteur); minuteur = null; };
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    const io = new IntersectionObserver(e => { if(e[0].isIntersecting && minuteur === null && !sec.dataset.touche) minuteur = setInterval(() => aller((actuel() + 1) % cartes.length), 5000); else if(!e[0].isIntersecting) arreter(); }, { threshold: .5 });
    io.observe(piste);
    ['touchstart','pointerdown','wheel','focusin'].forEach(ev => piste.addEventListener(ev, () => { sec.dataset.touche = '1'; arreter(); io.disconnect(); }, { passive:true }));
  }
}

// Fiche produit : avis vérifiés de la marque juste sous le bouton d'achat (même si ce carreau n'a pas encore d'avis)
async function avisConfiance(p){
  let l; try{ const r = await fetch('/api/avis?derniers=1'); if(!r.ok) return; l = await r.json(); }catch(e){ return; }
  const el = $('#avis-confiance'); if(!el || !Array.isArray(l) || !l.length || cleDepuisChemin(cheminFR()) !== 'produit-' + p.slug) return;
  const moy = Math.round(l.reduce((x, a) => x + a.note, 0) / l.length * 10) / 10;
  const a = l.find(x => x.slug === p.slug && x.texte) || l.find(x => x.texte);
  const court = t => { t = String(t || ''); return t.length > 110 ? t.slice(0, 107).replace(/\s+\S*$/, '') + '…' : t; };
  el.innerHTML = `<p class="ac-note">${etoiles(moy)}<strong>${noteTxt(moy)}/5</strong><span>${l.length < 12 ? `${l.length} avis vérifiés` : 'avis vérifiés'}</span></p>`
    + (a ? `<p class="ac-cit"><span lang="${a.langue === 'en' ? 'en' : 'fr'}" translate="no">« ${esc(court(a.texte))} »</span> <span class="ac-auteur" translate="no">${esc(joliNom(a.prenom))}${a.ville ? ', ' + esc(joliNom(a.ville)) : ''}</span></p>` : '');
  el.hidden = false;
}

async function chargerAvis(p){
  let d; try{ const r = await fetch('/api/avis?slug=' + encodeURIComponent(p.slug)); if(!r.ok) return; d = await r.json(); }catch(e){ return; }
  const sec = $('#avis-produit'), resume = $('#note-produit');
  if(!sec || !d || !d.n || cleDepuisChemin(cheminFR()) !== 'produit-' + p.slug) return;
  resume.innerHTML = `${etoiles(d.moy)}<span>${noteTxt(d.moy)} · ${d.n} avis</span>`; resume.hidden = false;
  const date = x => new Date(x).toLocaleDateString(LOC, { month:'long', year:'numeric' });
  sec.innerHTML = `<div class="wrap">
    <div class="avis-tete"><h2 id="t-avis">Avis clients</h2><span class="avis-moy">${noteTxt(d.moy)}<span class="small muted"> / 5</span></span>${etoiles(d.moy)}<span class="small muted">${d.n} avis</span></div>
    <div class="avis-liste">${d.avis.map(a => `<article class="avis-carte">${etoiles(a.note)}${a.texte ? `<p lang="${a.langue === 'en' ? 'en' : 'fr'}" translate="no">${esc(a.texte)}</p>` : ''}
      <span class="avis-auteur"><span translate="no">${esc(joliNom(a.prenom))}${a.ville ? ' · ' + esc(joliNom(a.ville)) : ''}</span> · ${date(a.date)}</span>
      ${a.reponse ? `<p class="avis-reponse"><strong>Réponse de K-Reau</strong><br><span translate="no">${esc(a.reponse)}</span></p>` : ''}</article>`).join('')}</div>
    <p class="avis-info">Avis vérifiés : ils ne peuvent être déposés que par des clients, via un lien personnel envoyé par e-mail après la réception de leur commande. Ils sont publiés sans modification ni contrepartie, du plus récent au plus ancien. Seuls les avis injurieux ou sans rapport avec le produit sont écartés.</p>
  </div>`;
  sec.hidden = false;
  // données structurées : note moyenne et derniers avis
  const ld = document.getElementById('ld-page');
  if(ld){ try{ const o = JSON.parse(ld.textContent);
    o.aggregateRating = { '@type':'AggregateRating', ratingValue: d.moy, reviewCount: d.n, bestRating: 5, worstRating: 1 };
    o.review = d.avis.slice(0, 5).map(a => ({ '@type':'Review', author:{ '@type':'Person', name:a.prenom }, datePublished: String(a.date).slice(0,10), reviewRating:{ '@type':'Rating', ratingValue:a.note, bestRating:5 }, reviewBody: a.texte || undefined }));
    ld.textContent = JSON.stringify(o); }catch(e){} }
}

function vueAvis(){
  setMeta('Donner mon avis | K-Reau', 'Notez votre carreau K-Reau.');
  const q = new URLSearchParams(location.search), c = q.get('c') || '', s = q.get('s') || '';
  app.innerHTML = `<div class="page-tete"><div class="wrap"><div class="bloc-titre"><span class="eyebrow">Avis clients</span><h1>Votre avis sur K-Reau</h1>
    <p class="lead">Merci de prendre une minute pour noter votre commande. Votre avis sera publié sur la fiche du carreau avec votre prénom et votre ville.</p></div></div></div>
    <section class="bloc" style="padding-top:32px"><div class="wrap"><div id="avis-zone" class="noter"><p class="muted" role="status">Chargement de votre commande…</p></div></div></section>`;
  const zone = $('#avis-zone');
  if(!c || !s){ zone.innerHTML = `<p class="msg ko">Ce lien n’est pas complet. Utilisez le bouton reçu par e-mail, ou écrivez-nous via le <a href="/contact">formulaire de contact</a>.</p>`; return; }
  fetch(`/api/avis?c=${encodeURIComponent(c)}&s=${encodeURIComponent(s)}`).then(r => r.json().then(j => ({ ok:r.ok, j }))).then(({ ok, j }) => {
    if(!ok){ zone.innerHTML = `<p class="msg ko">Ce lien n’est pas valide ou a expiré. Écrivez-nous via le <a href="/contact">formulaire de contact</a> si vous souhaitez laisser un avis.</p>`; return; }
    const restants = j.carreaux.filter(x => !j.deja.includes(x.slug));
    if(!j.carreaux.length){ zone.innerHTML = `<p class="msg ok">Cette commande ne contient pas de carreau du catalogue à noter. Merci pour votre confiance !</p>`; return; }
    if(!restants.length){ zone.innerHTML = `<p class="msg ok">Vous avez déjà donné votre avis sur cette commande. Merci beaucoup !</p><p><a class="btn btn-s" href="/carreaux">Découvrir d’autres lieux</a></p>`; return; }
    zone.innerHTML = `<form id="form-avis" class="noter" novalidate>
      ${restants.map((x, i) => `<div class="noter-carreau" data-slug="${esc(x.slug)}"><img src="${esc(x.image)}" alt="" width="96" height="96"><div><h2>${esc(x.nom)}</h2>
        <fieldset class="choix-note"><legend class="visuellement-cache">Votre note pour ${esc(x.nom)}</legend>
          ${[5,4,3,2,1].map(n => `<input type="radio" name="note-${i}" id="n-${i}-${n}" value="${n}"><label for="n-${i}-${n}" title="${n} sur 5"><span aria-hidden="true">★</span><span class="visuellement-cache">${n} sur 5</span></label>`).join('')}
        </fieldset></div>
        <div class="champ"><label for="t-${i}">Votre commentaire <span class="muted">(facultatif)</span></label><textarea id="t-${i}" rows="3" maxlength="1000" placeholder="Le dessin, la qualité, l’emballage, la personne à qui vous l’avez offert…"></textarea></div></div>`).join('')}
      <div class="grille-2" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px">
        <div class="champ"><label for="a-prenom">Prénom</label><input type="text" id="a-prenom" maxlength="40" required value="${esc(j.prenom)}" autocomplete="given-name"><span class="err" aria-live="polite"></span></div>
        <div class="champ"><label for="a-ville">Ville <span class="muted">(facultatif)</span></label><input type="text" id="a-ville" maxlength="60" value="${esc(j.ville)}" autocomplete="address-level2"><span class="err"></span></div>
      </div>
      <p class="small muted">Seuls votre prénom, votre ville, votre note et votre commentaire sont publiés. Vous pouvez demander la suppression de votre avis à tout moment via le formulaire de contact.</p>
      <div><button class="btn btn-p" type="submit">Publier mon avis</button></div>
      <div id="avis-retour" aria-live="polite"></div></form>`;
    $('#form-avis').addEventListener('submit', async e => {
      e.preventDefault();
      const avis = restants.map((x, i) => ({ slug:x.slug, note: +(document.querySelector(`input[name="note-${i}"]:checked`)?.value || 0), texte: $('#t-'+i).value.trim() })).filter(a => a.note);
      const ret = $('#avis-retour'), btn = e.target.querySelector('button[type=submit]');
      if(!avis.length){ ret.innerHTML = '<p class="msg ko">Choisissez une note (de 1 à 5 étoiles) pour au moins un carreau.</p>'; return; }
      if(!$('#a-prenom').value.trim()){ ret.innerHTML = '<p class="msg ko">Indiquez votre prénom.</p>'; $('#a-prenom').focus(); return; }
      btn.disabled = true; btn.textContent = 'Envoi…';
      try{
        const r = await fetch('/api/avis', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ c, s, avis, prenom: $('#a-prenom').value, ville: $('#a-ville').value, lang: LANG }) });
        const k = await r.json().catch(() => ({})); if(!r.ok) throw new Error(k.erreur || 'Erreur');
        zone.innerHTML = `<p class="msg ok">Merci ! Votre avis est publié. Il aidera d’autres personnes à trouver leur lieu.</p><p><a class="btn btn-s" href="/produits/${esc(avis[0].slug)}">Voir la fiche du carreau</a></p>`;
      }catch(err){ ret.innerHTML = `<p class="msg ko">${esc(err.message)}. Réessayez dans un instant.</p>`; btn.disabled = false; btn.textContent = 'Publier mon avis'; }
    });
  }).catch(() => { zone.innerHTML = '<p class="msg ko">Le chargement a échoué. Vérifiez votre connexion puis rechargez la page.</p>'; });
}

/* ===== Newsletter : pied de page et petite invitation ===== */
function brancherNewsletter(racine){
  racine.querySelectorAll('.news-form').forEach(f => { if(f.dataset.branche) return; f.dataset.branche = '1';
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const champ = f.querySelector('input[type=email]'), ret = f.querySelector('.news-retour'), btn = f.querySelector('button[type=submit]');
      const email = champ.value.trim();
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){ ret.textContent = 'Saisissez une adresse e-mail valide, par exemple nom@exemple.fr.'; champ.focus(); return; }
      btn.disabled = true; const lib = btn.textContent; btn.textContent = 'Envoi…'; ret.textContent = '';
      try{
        const r = await fetch('/api/newsletter', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ email, lang: LANG, derniere: f.dataset.derniere === '1', site: f.querySelector('.piege')?.value || '' }) });
        const j = await r.json().catch(() => ({})); if(!r.ok) throw new Error(j.erreur || 'Erreur');
        store.set('kreau-news', { inscrit: Date.now() });
        f.innerHTML = `<p class="news-retour">${j.deja ? 'Vous êtes déjà inscrit : votre code vous a été envoyé par e-mail lors de votre inscription.' : j.derniere ? 'Merci ! Votre code de bienvenue et notre dernière newsletter viennent de partir par e-mail. Pensez à regarder dans les courriers indésirables.' : 'Merci ! Votre code de bienvenue vient de partir par e-mail. Pensez à regarder dans les courriers indésirables.'}</p>`;
      }catch(err){ ret.textContent = err.message; btn.disabled = false; btn.textContent = lib; }
    });
  });
}
// Accueil : petite invitation à proposer un lieu (une fois par mois au plus), après celle de la newsletter
let invitationMontree = false;
let newsFermeeA = -1;   // -1 : carte newsletter pas montrée pendant cette visite ; 0 : affichée ; sinon heure de fermeture
function inviterLieu(){
  const deja = store.get('kreau-lieu', null);
  if(deja && Date.now() - (deja.vu || 0) < 30 * 864e5) return;
  const debut = Date.now();
  const minuteur = setInterval(() => {
    if(Date.now() - debut > 15 * 60000) return clearInterval(minuteur);
    const couche = $('#couche'), news = store.get('kreau-news', null);
    // la newsletter passe d'abord : on attend qu'elle ait été proposée et fermée depuis une minute (ou qu'elle ne soit plus à proposer)
    const newsTraitee = newsFermeeA > 0 ? Date.now() - newsFermeeA >= 60000 : newsFermeeA === -1 && news && (news.inscrit || news.ferme) && Date.now() - debut >= 15000;
    if(!newsTraitee || cleDepuisChemin(cheminFR()) !== 'accueil' || document.querySelector('.news-carte') || (couche && !couche.hidden && couche.innerHTML.trim())) return;
    clearInterval(minuteur);
    invitationMontree = true; store.set('kreau-lieu', { vu: Date.now() });
    const d = document.createElement('aside'); d.className = 'news-carte lieu-carte'; d.setAttribute('aria-label', 'Proposer un lieu');
    d.innerHTML = `<button class="fermer" type="button" aria-label="Fermer">×</button>
      <img src="/img/en-main/marseille-vieux-port-en-main-petit.webp" alt="" width="140" height="140">
      <h2>Et votre lieu à vous ?</h2>
      <p>Un port, un village, une calanque qui compte pour vous ? Proposez-le : nos prochains carreaux sont choisis parmi vos idées.</p>
      <a class="btn btn-p" href="/carte-des-lieux#proposer">Proposer un lieu</a>`;
    document.body.appendChild(d);
    const fermer = () => d.remove();
    d.querySelector('.fermer').addEventListener('click', fermer);
    d.querySelector('a.btn').addEventListener('click', () => setTimeout(fermer, 0));
    document.addEventListener('keydown', function esc_(e){ if(e.key === 'Escape' && document.body.contains(d)){ fermer(); document.removeEventListener('keydown', esc_); } });
  }, 2000);
}
function inviterNewsletter(){
  const deja = store.get('kreau-news', null);
  if(deja && (deja.inscrit || Date.now() - (deja.ferme || 0) < 30 * 864e5)) return;
  // Déclencheurs : 12 s sur le site, la moitié de la page parcourue, ou la souris qui part vers le haut (ordinateur)
  const debut = Date.now(); let fait = false;
  const montrer = () => {
    if(fait) return;
    const ch = cleDepuisChemin(cheminFR());
    const couche = $('#couche');
    if(invitationMontree || ['merci','avis','panier','sur-mesure','creations','photo-sur-carreau','carte-lieu-de-rencontre','creation-libre','contact','newsletter'].includes(ch) || document.querySelector('.news-carte') || (couche && !couche.hidden && couche.innerHTML.trim()) || store.get('kreau-news', null)) return;
    fait = true; clearInterval(minuteur); removeEventListener('scroll', auDefilement); document.removeEventListener('mouseout', aLaSortie);
    const d = document.createElement('aside'); d.className = 'news-carte'; d.setAttribute('aria-label', 'Inscription aux nouvelles de K-Reau');
    d.innerHTML = `<button class="fermer" type="button" aria-label="Fermer">×</button><h2>-10 % sur votre première commande</h2>
      <p>Laissez votre e-mail : nous vous envoyons votre code, puis nos nouveaux lieux de temps en temps.</p>
      <form class="news-form" novalidate><label for="news-email-2" class="visuellement-cache">Votre adresse e-mail</label>
      <input type="email" id="news-email-2" placeholder="Votre adresse e-mail" autocomplete="email" required><input type="text" class="piege" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button class="btn btn-p" type="submit">Recevoir mon code</button><p class="news-retour" aria-live="polite"></p>
      <p class="news-mention">Désinscription en un clic. <a href="/confidentialite">Confidentialité</a></p></form>`;
    document.body.appendChild(d); brancherNewsletter(d); newsFermeeA = 0;
    const fermer = () => { d.remove(); newsFermeeA = Date.now(); const v = store.get('kreau-news', null); if(!v || !v.inscrit) store.set('kreau-news', { ferme: Date.now() }); };
    d.querySelector('.fermer').addEventListener('click', fermer);
    document.addEventListener('keydown', function esc_(e){ if(e.key === 'Escape' && document.body.contains(d)){ fermer(); document.removeEventListener('keydown', esc_); } });
  };
  const minuteur = setInterval(() => { if(Date.now() - debut >= 12000) montrer(); }, 1000);
  const auDefilement = () => { const h = document.documentElement; if(Date.now() - debut > 5000 && (scrollY + innerHeight) / h.scrollHeight > 0.5) montrer(); };
  const aLaSortie = e => { if(!e.relatedTarget && e.clientY < 8 && Date.now() - debut > 5000) montrer(); };
  addEventListener('scroll', auDefilement, { passive:true });
  document.addEventListener('mouseout', aLaSortie);
}

function vueHistoire(){
  setMeta('Notre histoire : carreaux illustrés de Provence | K-Reau',
    'K-Reau, marque provençale née à Mallemort : des lieux de Marseille, de la Côte Bleue et de Provence dessinés au trait sur des carreaux en céramique.');
  app.innerHTML = `
  <div class="page-tete"><div class="wrap">
    ${ariane([['Accueil','/'],['Notre histoire','']])}
    <div class="tete-visuel tete-histoire"><div class="bloc-titre"><span class="eyebrow">Notre histoire</span><h1>Un lieu. Un souvenir. Un K-Reau.</h1>
    <p class="lead">Une marque provençale de carreaux décoratifs illustrés, née entre la Durance, le Luberon et les Alpilles.</p></div>
    <figure class="tete-img"><img src="/img/02_Accueil_et_Lifestyle/illustration-mer-les-embiez.webp" width="1205" height="1306" fetchpriority="high" alt="Dessin au trait de l’île des Embiez, avec son nom en calligraphie"></figure></div>
  </div></div>
  <section class="bloc"><div class="wrap histoire-page">
    <div class="prose">
      <p class="lead" style="color:var(--encre);font-family:var(--f-titre);font-size:1.6rem;line-height:1.4">Il y a des endroits qu’on n’oublie pas. Le port des vacances, la crique qu’on connaît par cœur, la colline qu’on voit depuis sa fenêtre, la ville où tout a commencé.</p>
      <p>K-Reau est né d’une envie simple : donner une place, chez soi, à ces lieux qui nous accompagnent. Pas une carte postale qu’on range dans un tiroir, pas un souvenir de boutique fabriqué à la chaîne, mais un dessin épuré qui garde l’essentiel d’un paysage, et qu’on a plaisir à regarder tous les jours.</p>

      <h2>Une marque née en Provence</h2>
      <p>K-Reau est imaginé à Mallemort, dans les Bouches-du-Rhône, là où la Durance sépare le Luberon des Alpilles. Ici, la lumière dessine tout : l’ombre des platanes sur une place de village, les crêtes calcaires au coucher du soleil, l’éclat de la mer quand on arrive sur la Côte Bleue.</p>
      <p>En Provence, le carreau fait partie de la maison. Les tomettes rouges des mas, les carreaux de ciment des vieilles cuisines, les faïences qu’on se transmet : la céramique y raconte depuis toujours l’histoire des lieux et de ceux qui les habitent. Nos carreaux décoratifs en céramique reprennent ce fil, à notre manière : un trait noir, un fond blanc, et un nom.</p>

      <h2>Le trait, la céramique, la calligraphie</h2>
      <p>Tout commence par le choix d’un lieu, toujours un lieu réel, que l’on aime et que l’on reconnaît au premier regard. Nous le dessinons au trait, en enlevant tout ce qui n’est pas essentiel, jusqu’à ne garder que sa silhouette : la Bonne Mère sur sa colline, la crête de la Sainte-Victoire, les arches du Vallon des Auffes.</p>
      <p>Le dessin est ensuite accompagné du nom du lieu, écrit en calligraphie, puis imprimé en UV sur un carreau en céramique blanche brillante de 15 × 15 cm. Chaque carreau est préparé avec soin et expédié dans un coffret kraft, prêt à offrir. Il se pose sur une étagère ou un buffet, ou s’accroche au mur.</p>

      <h2>De Marseille aux châteaux de France</h2>
      <p>Nos premières collections sont nées autour de chez nous. <a class="lien" href="/collections/marseille">Marseille</a> d’abord, du Vieux-Port au Panier, des calanques à la Corniche. Puis <a class="lien" href="/collections/cote-bleue">la Côte Bleue</a>, ses petits ports et ses criques, de L’Estaque à Carro. <a class="lien" href="/collections/montagnes-du-sud">Les Montagnes du Sud</a> ont suivi, de la Sainte-Victoire au Ventoux, avec <a class="lien" href="/produits/les-embiez">Les Embiez</a> comme modèle signature. Puis <a class="lien" href="/collections/luberon">le Luberon</a>, juste de l’autre côté de la Durance, et <a class="lien" href="/collections/aix-en-provence">Aix-en-Provence</a>.</p>
      <p>Avec <a class="lien" href="/collections/chateaux">les Châteaux</a>, de Versailles à Chambord et aux châteaux de la Loire, K-Reau dessine aussi le patrimoine de toute la France, avec le même trait et la même simplicité.</p>

      <h2>Le nom</h2>
      <p>K-Reau, comme un carreau. Notre signature, <em>Carreaux d’ici</em>, dit ce que nous aimons dessiner : des lieux proches, familiers, que l’on reconnaît au premier coup d’œil. « D’ici », c’est la Provence où la marque est née. C’est aussi l’ici de chacun : le lieu qui compte pour vous, où qu’il soit.</p>

      <h2>Un souvenir à offrir</h2>
      <p>Un K-Reau se garde et s’offre. Pour un Marseillais installé loin de chez lui, un couple qui s’est rencontré dans une calanque, une crémaillère, un départ ou un anniversaire, c’est un cadeau souvenir qui a du sens. Vous pouvez composer un <a class="lien" href="/coffrets">coffret de 3 carreaux</a>, offrir une <a class="lien" href="/carte-cadeau">carte cadeau</a> ou faire dessiner <a class="lien" href="/sur-mesure">votre propre lieu sur mesure</a>.</p>

      <h2>Qui est derrière K-Reau ?</h2>
      <div class="signature">
        <img src="/img/01_Identite/guillaume.webp" width="160" height="160" loading="lazy" alt="Guillaume, créateur de K-Reau">
        <div>
          <p>Moi, c’est Guillaume. Passionné par l’impression 3D et les technologies de fabrication, j’ai créé K-Reau à Mallemort, entre la Durance et les Alpilles, pour mettre ce savoir-faire au service des lieux que vous aimez.</p>
          <p>Je dessine chaque lieu, je l’imprime sur céramique, je contrôle chaque carreau et je le glisse moi-même dans son coffret. Et avec le <a class="lien" href="/sur-mesure">sur mesure</a>, je transforme vos photos et vos idées en pièces uniques, avec soin, précision et créativité. Une question, un lieu qui vous manque ? Écrivez-moi : c’est moi qui vous réponds.</p>
          <p class="signature-nom">Guillaume, fondateur de K-Reau</p>
        </div>
      </div>

      <h2>La suite</h2>
      <p>D’autres lieux viendront, au fil des envies et de vos suggestions. Un endroit vous tient à cœur ? <a class="lien" href="/contact">Dites-le-nous</a>. Vous avez un projet pour une entreprise, un mariage ou une boutique ? <a class="lien" href="/projet-specifique">Parlez-nous de votre projet</a>. Pour suivre les nouveaux lieux, <a class="lien" href="/newsletter">inscrivez-vous à la newsletter</a>.</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:8px"><a class="btn btn-p" href="/#collections">Découvrir les collections</a><a class="btn btn-s" href="/sur-mesure">Créer mon carreau sur mesure</a></div>
    </div>
  </div></section>`;
}

function vueFAQ(){
  setMeta('Questions fréquentes | K-Reau, carreaux décoratifs','Dimensions, prix, livraison, idée cadeau : toutes les réponses sur les carreaux décoratifs K-Reau de Marseille et de la Côte Bleue.', { ld: faqLD() });
  app.innerHTML = `
  <div class="page-tete"><div class="wrap">${ariane([['Accueil','/'],['Questions fréquentes','']])}
    <div class="bloc-titre"><span class="eyebrow">FAQ</span><h1>Questions fréquentes</h1></div></div></div>
  <section class="bloc" style="padding-top:24px"><div class="wrap">${faqHTML()}</div></section>`;
}

function vueContact(){
  setMeta('Contact | K-Reau','Une question sur un carreau, une commande, un lieu à dessiner sur mesure ou un projet pro ? Écrivez à K-Reau, réponse rapide par e-mail.');
  app.innerHTML = `
  <div class="page-tete"><div class="wrap">${ariane([['Accueil','/'],['Contact','']])}
    <div class="bloc-titre"><span class="eyebrow">Contact</span><h1>Écrivez-nous</h1><p class="lead">Une question sur un modèle, un lieu à nous suggérer, une demande particulière : nous vous répondons par e-mail. Pour une commande en quantité, utilisez la <a class="lien" href="/projet-specifique">demande de projet spécifique</a>. Délais, livraison, sur mesure : beaucoup de réponses se trouvent déjà dans nos <a class="lien" href="/faq">questions fréquentes</a>.</p></div></div></div>
  <section class="bloc" style="padding-top:24px"><div class="wrap">
    <form class="formulaire" data-form="contact" novalidate>
      <div class="champ"><label for="c-nom">Nom</label><input type="text" id="c-nom" name="nom" autocomplete="name" required><span class="err" aria-live="polite"></span></div>
      <div class="champ"><label for="c-email">Adresse e-mail</label><input type="email" id="c-email" name="email" autocomplete="email" required><span class="err" aria-live="polite"></span></div>${optinNews("c")}
      <div class="champ"><label for="c-sujet">Sujet</label>
        <select id="c-sujet" name="sujet" required><option value="">Choisir…</option><option>Question sur un modèle</option><option>Suggestion de lieu</option><option>Idée cadeau</option><option>Autre demande</option></select><span class="err" aria-live="polite"></span></div>
      <div class="champ"><label for="c-msg">Message</label><textarea id="c-msg" name="message" required minlength="10"></textarea><span class="err" aria-live="polite"></span></div>
      <label class="consent"><input type="checkbox" name="consent" id="c-consent" required> <span>J’accepte que mes informations soient utilisées pour répondre à ma demande (voir <a class="lien" href="/confidentialite">confidentialité</a>).</span></label>
      <button class="btn btn-p" type="submit" style="justify-self:start">Envoyer le message</button>
      <div class="retour" aria-live="polite"></div>
    </form>
  </div></section>`;
}

/*GUIDES-DEBUT*/
const GUIDE_COLL = { marseille:'que-ramener-de-marseille', 'cote-bleue':'cote-bleue-ports-et-calanques', 'aix-en-provence':'que-voir-a-aix-en-provence', 'cote-d-azur':'que-voir-a-saint-tropez', luberon:'plus-beaux-villages-du-luberon', 'montagnes-du-sud':'montagnes-de-provence-randonnees', 'les-embiez':'iles-du-var-embiez-porquerolles', chateaux:'chateaux-de-la-loire-incontournables' };
const PL = (s, t) => `<a class="lien" href="/produits/${s}">${t}</a>`;
const CL = (c, t) => `<a class="lien" href="/collections/${c}">${t}</a>`;
const GUIDES_TOUS = [
{
  slug: 'deco-marseille-tableau-carreaux',
  publication: '2026-12-22',
  titre: 'Déco Marseille : tableaux, affiches et carreaux illustrés pour avoir la ville chez soi',
  metaT: 'Déco Marseille : tableau, affiche ou carreau illustré de la ville',
  metaD: 'Vieux-Port, Bonne Mère, calanques : nos idées de déco Marseille, du tableau à l’affiche, et des carreaux illustrés en céramique à poser ou accrocher.',
  date: '2026-12-22',
  image: '/img/03_Produits_Marseille/marseille-vieux-port-mediterranee.webp',
  produits: ['marseille-vieux-port-mediterranee','marseille-panorama','marseille-vieux-port','marseille-bonne-mere-doree','marseille-vallon-des-auffes','marseille-calanque-sormiou','marseille-mucem','marseille-cite-radieuse'],
  motCle: 'déco Marseille',
  faq: [
    ['Quelle déco Marseille offrir à quelqu’un qui a quitté la ville ?', 'Un lieu précis de son quotidien marseillais : le Vieux-Port, la Bonne Mère, la calanque de ses étés ou son quartier. Un carreau illustré de 15 × 15 cm se pose sur une étagère ou s’accroche au mur, et se glisse facilement dans un colis.'],
    ['Peut-on accrocher un carreau en céramique au mur sans percer ?', 'Oui : nos carreaux peuvent recevoir une attache murale adhésive collée au dos, en option sur chaque fiche. Ils se posent aussi sur un chevalet en bois.'],
    ['Peut-on faire dessiner un lieu de Marseille qui n’est pas dans la collection ?', 'Oui, avec le carreau sur mesure : envoyez une photo de la maison, du cabanon ou de la rue, nous la dessinons au trait et vous validez l’aperçu avant l’impression.']
  ],
  intro: 'On quitte rarement Marseille sans en garder un morceau. Pour avoir la ville sous les yeux tous les jours, la décoration est le meilleur des souvenirs : un tableau du Vieux-Port, une affiche de la Bonne Mère ou un carreau illustré d’un lieu précis. Voici comment choisir une déco Marseille qui a du caractère, et où la placer.',
  corps: () => `
<h2>Tableau, affiche ou carreau : que choisir ?</h2>
<p>L’<b>affiche de Marseille</b> est la solution la plus répandue : grand format, facile à encadrer, idéale pour un salon ou une entrée. Le <b>tableau</b> (peinture, photo sur toile) apporte plus de matière, mais demande de la place et un budget plus élevé. Le <b>carreau illustré en céramique</b> est l’option la plus compacte : 15 × 15 cm, il se pose sur une étagère, une console ou un rebord de fenêtre, s’accroche au mur sans percer et ne craint ni l’humidité ni le soleil. C’est aussi le plus simple à offrir.</p>
<h2>Les lieux de Marseille qui font les plus belles déco</h2>
<p><b>Le Vieux-Port</b> reste le grand classique : les façades, les mâts des voiliers et la Bonne Mère au-dessus. Nous le proposons en dessin au trait noir, ${PL('marseille-vieux-port','Le Vieux-Port de Marseille')}, et dans un nouveau style façon gravure, ${PL('marseille-vieux-port-mediterranee','Le Vieux-Port et Notre-Dame de la Garde')}, en bleu méditerranée ou dans la couleur de votre choix.</p>
<p><b>Notre-Dame de la Garde</b> veille sur la ville depuis sa colline : ${PL('marseille-notre-dame-de-la-garde','la basilique dessinée au trait')} ou ${PL('marseille-bonne-mere-doree','la Bonne Mère rehaussée d’or')}. Pour réunir toute la ville sur un seul objet, le carreau ${PL('marseille-panorama','Marseille')} rassemble la Bonne Mère, le Mucem, le Vélodrome et les voiliers.</p>
<p>Côté mer, les amoureux des criques choisiront ${PL('marseille-vallon-des-auffes','le Vallon des Auffes')}, ${PL('marseille-calanque-sormiou','la calanque de Sormiou')} ou ${PL('marseille-chateau-d-if','le Château d’If')}. Et pour une déco plus architecturale : ${PL('marseille-mucem','le Mucem')}, ${PL('marseille-cite-radieuse','la Cité radieuse')} ou ${PL('marseille-palais-longchamp','le Palais Longchamp')}.</p>
<h2>Où placer sa déco Marseille ?</h2>
<p><b>Dans l’entrée</b>, un carreau posé sur une console accueille les invités avec un clin d’œil à la ville. <b>Dans la cuisine</b>, la céramique a toute sa place : elle se nettoie d’un coup d’éponge. <b>Dans un bureau</b>, un lieu cher rappelle d’où l’on vient. Et sur une étagère, plusieurs carreaux alignés composent un petit mur de souvenirs : le port, la colline, la calanque. Nos conseils de composition sont dans le guide <a class="lien" href="/guides/decorer-etagere-mur-de-cadres">décorer une étagère ou un mur de cadres</a>.</p>
<h2>Une déco Marseille à offrir</h2>
<p>Pour un Marseillais parti vivre ailleurs, pour une crémaillère ou pour un anniversaire, un lieu précis de la ville touche plus qu’un souvenir générique. Le ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`} permet de réunir trois lieux, et si le quartier, la maison ou le cabanon qui compte n’est pas dans la collection, nous le dessinons d’après une photo avec le ${`<a class="lien" href="/sur-mesure">carreau sur mesure</a>`}.</p>
<h2>Trouver toute la collection</h2>
<p>Tous nos lieux de la ville sont réunis dans la ${CL('marseille','collection Marseille')} : près de trente carreaux dessinés et imprimés à Mallemort, en 15 × 15 cm ou en 10 × 10 cm, dès 15,90 €. Pour d’autres idées, lisez aussi <a class="lien" href="/guides/que-ramener-de-marseille">que ramener de Marseille</a>.</p>`
},
{
  slug: 'que-ramener-de-marseille',
  titre: 'Que ramener de Marseille ? 10 idées de souvenirs authentiques',
  metaT: "Que ramener de Marseille ? 10 souvenirs et cadeaux originaux",
  metaD: 'Savon de Marseille, navettes, santons, carreau illustré du Vieux-Port : 10 idées de souvenirs marseillais authentiques, loin des objets touristiques.',
  date: '2026-10-31',
  modif: '2026-12-26',
  image: '/img/03_Produits_Marseille/marseille-vieux-port.webp',
  intro: 'Le Vieux-Port, la Bonne Mère, les calanques… Marseille laisse des souvenirs forts. Encore faut-il trouver le bon objet pour les garder, ou pour les offrir. Vous vous demandez que ramener de Marseille ? Voici dix idées qui ont vraiment le goût de la ville, loin des magnets fabriqués à l’autre bout du monde.',
  corps: () => `
<h2>1. Le savon de Marseille</h2>
<p>Incontournable, à condition de choisir le vrai : un cube cuit au chaudron, à base d’huiles végétales, comme le fabriquent encore quelques savonneries historiques de la région. Utile, durable et typiquement marseillais.</p>
<h2>2. Les navettes</h2>
<p>Ces biscuits en forme de barque, parfumés à la fleur d’oranger, sont associés à l’abbaye Saint-Victor et à la Chandeleur. Ils se conservent longtemps et voyagent très bien dans une valise.</p>
<h2>3. Un carreau illustré du lieu que vous aimez</h2>
<p>Pour un souvenir qui se garde des années, choisissez un lieu précis dessiné au trait : ${PL('marseille-vieux-port','le Vieux-Port')}, ${PL('marseille-notre-dame-de-la-garde','Notre-Dame de la Garde')}, ${PL('marseille-le-panier','le Panier')} ou ${PL('marseille-vallon-des-auffes','le Vallon des Auffes')}. Nos carreaux en céramique existent en deux formats, 15 × 15 cm ou 10 × 10 cm : ils se posent sur une étagère ou s’accrochent au mur, avec le nom du lieu en calligraphie. Nos ${CL('marseille','souvenirs de Marseille en céramique')} sont à 19,90 € en 15 × 15 cm et à 15,90 € en 10 × 10 cm ; ${PL('marseille-bonne-mere-doree','la Bonne Mère rehaussée d’or')} est à 21,90 € (17,90 € en 10 × 10 cm).</p>
<h2>4. Les santons de Provence</h2>
<p>Petites figurines en argile peinte de la crèche provençale, les santons sont une tradition marseillaise : la foire aux santons s’installe chaque fin d’année en ville. Un cadeau parfait à l’approche de Noël.</p>
<h2>5. Le pastis</h2>
<p>L’apéritif anisé est indissociable de Marseille. Pour un cadeau plus original, cherchez les pastis artisanaux produits par de petites distilleries de Provence.</p>
<aside class="guide-choix" aria-labelledby="guide-choix-titre">
<p class="guide-choix-titre" id="guide-choix-titre">Quel souvenir de Marseille choisir&nbsp;?</p>
<ul>
<li><b>Votre lieu favori.</b> Le Vieux-Port, la Bonne Mère, le Panier, une calanque&nbsp;: choisissez celui qui vous rappelle un moment précis.</li>
<li><b>Votre budget.</b> 15,90&nbsp;€ en 10&nbsp;×&nbsp;10&nbsp;cm, 19,90&nbsp;€ en 15&nbsp;×&nbsp;15&nbsp;cm, selon le modèle. Livraison 7,90&nbsp;€ en France, offerte dès 50&nbsp;€ d’achat.</li>
<li><b>Plusieurs lieux&nbsp;?</b> Le <a class="lien" href="/coffrets">coffret de 3 carreaux</a> les réunit&nbsp;: 54,90&nbsp;€ en 15&nbsp;×&nbsp;15&nbsp;cm, livraison offerte, ou 42,90&nbsp;€ en 10&nbsp;×&nbsp;10&nbsp;cm.</li>
<li><b>Un lieu qui n’est pas dans la collection&nbsp;?</b> Votre rue, votre cabanon, votre immeuble&nbsp;: nous le dessinons d’après votre photo, et vous validez l’aperçu avant l’impression.</li>
</ul>
<p class="guide-choix-btns"><a class="btn btn-p" href="/collections/marseille">Voir la collection Marseille</a><a class="btn btn-s" href="/sur-mesure">Créer mon carreau sur mesure</a></p>
</aside>
<h2>6. L’huile d’olive et la tapenade</h2>
<p>Une bouteille d’huile d’olive d’un moulin provençal ou un pot de tapenade : un souvenir gourmand qui rappelle les apéritifs au soleil.</p>
<h2>7. Un clin d’œil à l’OM</h2>
<p>Pour les supporters, un maillot ou une écharpe de l’Olympique de Marseille… ou, plus déco, un carreau du ${PL('marseille-velodrome','stade Vélodrome')}, avec ses grandes courbes blanches.</p>
<h2>8. Un livre de Marcel Pagnol</h2>
<p>Marius, Fanny, César : la trilogie marseillaise de Pagnol se relit avec plaisir après un séjour sur le Vieux-Port. Et pour les gourmands, la ${PL('marseille-panisse','panisse')} a même son carreau.</p>
<h2>9. Un souvenir des calanques</h2>
<p>Après une randonnée à ${PL('marseille-calanque-sormiou','Sormiou')} ou ${PL('marseille-calanque-morgiou','Morgiou')}, rien de tel qu’un dessin de la calanque pour retrouver la lumière et le bleu de l’eau en rentrant chez soi.</p>
<h2>10. Un coffret à composer</h2>
<p>Impossible de choisir ? Composez un ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`} : le Vieux-Port, la Bonne Mère et une calanque, par exemple. Il est livré dans son coffret kraft, prêt à offrir : 54,90 € en 15 × 15 cm avec la livraison offerte, ou 42,90 € en 10 × 10 cm.</p>
<h2>Où trouver ces souvenirs ?</h2>
<p>Pour les produits du terroir, privilégiez les épiceries fines du centre-ville, le marché des Capucins près de Noailles ou les boutiques du <a class="lien" href="/guides/quartier-du-panier-marseille">quartier du Panier</a>, où l’on trouve savons, santons et créations d’artisans locaux. Évitez les échoppes qui vendent les mêmes objets que partout ailleurs : un vrai souvenir de Marseille se reconnaît à son lien avec la ville. Et pour les carreaux K-Reau, tout se commande en ligne, avec une livraison partout en France : 7,90 €, offerte dès 50 € d’achat.</p>
<h2>Bien choisir son souvenir de Marseille</h2>
<p>Le meilleur souvenir est celui qui rappelle un lieu précis : le quartier où l’on a vécu, le port où l’on a mangé, la calanque où l’on s’est baigné. C’est tout l’esprit de K-Reau : des <strong>carreaux d’ici</strong>, pour garder chez soi les lieux qu’on aime.</p>`,
  produits: ['marseille-vieux-port','marseille-notre-dame-de-la-garde','marseille-le-panier','marseille-calanque-sormiou','marseille-velodrome','marseille-panisse','marseille-mucem','marseille-vallon-des-auffes'],
  motCle: "que ramener de Marseille",
  faq: [["Quel est le souvenir le plus typique de Marseille ?", "Le savon de Marseille, les navettes et les santons sont les souvenirs les plus emblématiques. Pour un objet de décoration durable, un carreau illustré d’un lieu précis, comme le Vieux-Port ou Notre-Dame de la Garde, garde le souvenir de la ville pendant des années."], ["Quel cadeau marseillais offrir à quelqu’un qui n’a jamais vu Marseille ?", "Choisissez un symbole facile à reconnaître : la Bonne Mère, le Vieux-Port ou les calanques. Un carreau en céramique dessiné au trait, accompagné de quelques navettes, fait découvrir la ville avec élégance."], ["Où acheter des souvenirs de Marseille authentiques ?", "Dans les boutiques d’artisans du Panier, les épiceries fines du centre-ville et les savonneries historiques. Les carreaux K-Reau se commandent en ligne sur k-reau.fr, avec une livraison partout en France à 7,90 €, offerte dès 50 € d’achat."], ["Combien coûte un souvenir de Marseille original ?", "Comptez quelques euros pour des navettes ou un savon. Un carreau décoratif K-Reau en céramique coûte 15,90 € en 10 × 10 cm et 19,90 € en 15 × 15 cm, selon le modèle (21,90 € pour la Bonne Mère rehaussée d’or), livré dans son coffret kraft. Le coffret de 3 carreaux est à 54,90 € en 15 × 15 cm, livraison offerte."]]
},
{
  slug: 'idees-cadeaux-provence',
  titre: 'Idées cadeaux Provence : 8 cadeaux qui sentent le Sud',
  metaT: "Idées cadeaux de Provence : 8 spécialités et souvenirs à offrir",
  metaD: 'Quelle spécialité provençale offrir ? Lavande, calissons d’Aix, huile d’olive, santon ou carreau de la Sainte-Victoire : 8 idées de cadeau provençal.',
  date: '2026-10-31',
  image: '/img/09_Produits_Montagnes/montagnes-sainte-victoire.webp',
  intro: 'Offrir la Provence, c’est offrir un peu de soleil, de lumière et d’art de vivre. Que ce soit pour un Provençal exilé, un amoureux du Luberon ou un ami de passage, voici huit idées cadeaux Provence, spécialités provençales à offrir ou souvenirs à garder, qui sentent vraiment le Sud.',
  corps: () => `
<h2>1. Un carreau de la montagne qu’on voit depuis chez soi</h2>
<p>En Provence, chacun a sa montagne : la ${PL('montagnes-sainte-victoire','Sainte-Victoire')} pour les Aixois, le ${PL('montagnes-garlaban','Garlaban')} pour les amoureux de Pagnol, le ${PL('montagnes-mont-ventoux','Mont Ventoux')} pour les cyclistes, la ${PL('montagnes-sainte-baume','Sainte-Baume')} pour les randonneurs. Notre ${CL('montagnes-du-sud','collection Montagnes du Sud')} les dessine au trait sur des carreaux en céramique, à 19,90 €.</p>
<h2>2. La lavande</h2>
<p>En sachet, en huile essentielle ou en bouquet séché, la lavande de Haute-Provence reste le cadeau provençal par excellence. Choisissez-la de producteurs locaux.</p>
<h2>3. Les calissons d’Aix</h2>
<p>Pâte d’amande et melon confit sous un glaçage blanc : la confiserie d’Aix-en-Provence se glisse facilement dans un colis et plaît à tous.</p>
<h2>4. L’huile d’olive d’un moulin</h2>
<p>Une bouteille d’huile d’olive de la vallée des Baux ou d’un moulin du Var, à accompagner de tapenade ou d’herbes de Provence, pour un cadeau gourmand.</p>
<h2>5. Un souvenir de la mer</h2>
<p>La Provence, c’est aussi la Méditerranée : les petits ports de la ${CL('cote-bleue','Côte Bleue')}, ${PL('les-embiez','l’île des Embiez')} ou ${PL('marseille-calanque-morgiou','les calanques de Marseille')}, dessinés sur un carreau à poser dans une maison de bord de mer… ou loin de la mer.</p>
<h2>6. La céramique provençale</h2>
<p>Faïence, poterie vernissée, carreaux : la céramique fait partie de la maison provençale depuis toujours. Un objet en céramique, utile ou décoratif, est un cadeau qui traverse les années.</p>
<h2>7. Un santon</h2>
<p>Le santonnier, la poissonnière, le berger… Les santons racontent la vie des villages provençaux. Un cadeau idéal pour compléter une crèche à Noël.</p>
<h2>8. Un lieu dessiné sur mesure</h2>
<p>Le mas familial, la bastide des vacances, la place du village : avec le ${`<a class="lien" href="/sur-mesure">carreau sur mesure</a>`}, nous dessinons le lieu de votre choix et l’imprimons sur céramique avec le nom que vous voulez. Le cadeau provençal le plus personnel qui soit.</p>
<h2>Pour un Provençal installé loin de chez lui</h2>
<p>Ceux qui ont quitté la Provence le disent souvent : ce qui leur manque, ce sont les paysages et la lumière. Un carreau de la montagne qu’ils voyaient depuis leur fenêtre, de la plage de leurs étés ou du village de leurs grands-parents les touchera bien plus qu’un objet générique. Pensez au lieu précis, plutôt qu’à « la Provence » en général.</p>
<h2>L’inspiration des marchés provençaux</h2>
<p>Les marchés de Provence, de L’Isle-sur-la-Sorgue à Aix-en-Provence, sont une mine d’idées : savons, tissus imprimés, poteries, épices, miel de lavande, olives. Composez un panier avec trois ou quatre produits choisis avec soin et ajoutez-y un objet qui dure, comme un carreau illustré : le gourmand se consomme, le souvenir reste.</p>
<h2>Un cadeau provençal pour chaque occasion</h2>
<p>Pour un anniversaire, une crémaillère, un départ à la retraite ou Noël, misez sur un objet qui raconte un lieu. Et si vous hésitez, la ${`<a class="lien" href="/carte-cadeau">carte cadeau K-Reau</a>`} laisse à chacun le choix de son coin de Provence.</p>`,
  produits: ['montagnes-sainte-victoire','montagnes-garlaban','montagnes-mont-ventoux','montagnes-sainte-baume','les-embiez','cote-bleue-carry-le-rouet','marseille-notre-dame-de-la-garde','montagnes-rocher-de-roquebrune'],
  motCle: "idée cadeau Provence",
  faq: [["Quel cadeau typique de Provence offrir ?", "Les classiques sont la lavande, l’huile d’olive, les calissons d’Aix, le savon de Marseille et les santons. Pour un cadeau plus personnel, un carreau illustré de la Sainte-Victoire, du Ventoux ou d’un village provençal rappelle un lieu précis."], ["Quel cadeau offrir à un Provençal qui vit loin de chez lui ?", "Un objet qui représente son paysage d’origine : sa montagne, sa plage ou son village. Un carreau dessiné au trait se pose sur une étagère et rappelle chaque jour la Provence."], ["Quel cadeau provençal pour moins de 20 euros ?", "Un sachet de lavande, un savon de Marseille, une boîte de calissons ou un carreau décoratif K-Reau à 19,90 € sont d’excellentes idées à petit prix."], ["Peut-on offrir un cadeau provençal personnalisé ?", "Oui : le carreau sur mesure K-Reau permet de faire dessiner un mas, une bastide ou un village de Provence, avec le nom de votre choix écrit en calligraphie."]]
},
{
  slug: 'cote-bleue-ports-et-calanques',
  titre: 'La Côte Bleue : ses plus beaux ports et calanques, de L’Estaque à Carro',
  metaT: "Côte Bleue : plus beaux ports et calanques, de L’Estaque à Carro | K-Reau",
  metaD: 'Niolon, Méjean, La Redonne, Carry-le-Rouet, Sausset-les-Pins, Carro… Découvrez les plus beaux ports et calanques de la Côte Bleue, entre Marseille et Martigues.',
  date: '2026-10-31',
  image: '/img/04_Produits_Cote_Bleue/cote-bleue-port-niolon.webp',
  intro: 'Entre Marseille et Martigues, la Côte Bleue déroule une vingtaine de kilomètres de criques, de petits ports et de falaises plongeant dans une eau turquoise. Moins connue que les calanques de Cassis, elle garde un charme intact. Voici les plus beaux ports et calanques de la Côte Bleue, d’est en ouest.',
  corps: () => `
<h2>L’Estaque, la porte de la Côte Bleue</h2>
<p>Ancien village de pêcheurs aux portes de Marseille, ${PL('cote-bleue-estaque','L’Estaque')} a inspiré Cézanne, Braque et Dufy. On y vient pour son port, ses panisses et ses chichis frégis, et pour la vue sur la rade.</p>
<h2>Niolon, le village perché</h2>
<p>Accroché à la falaise au-dessus de sa calanque, ${PL('cote-bleue-port-niolon','le port de Niolon')} est un haut lieu de la plongée sous-marine. On y accède en voiture par une route sinueuse, ou par le train de la Côte Bleue qui longe la mer sur ses viaducs.</p>
<h2>La calanque de Méjean</h2>
<p>Minuscule port de cabanons au fond d’une calanque, ${PL('cote-bleue-calanque-mejean','Méjean')} est l’une des criques les plus photographiées de la côte, pour ses barques colorées et son eau limpide.</p>
<h2>La Redonne et Ensuès</h2>
<p>Un peu plus loin, ${PL('cote-bleue-port-la-redonne','le port de La Redonne')} et les criques d’${PL('cote-bleue-ensues-la-redonne','Ensuès-la-Redonne')} offrent des coins de baignade plus confidentiels, au pied des pinèdes.</p>
<h2>Carry-le-Rouet et Sausset-les-Pins</h2>
<p>Stations balnéaires familiales, ${PL('cote-bleue-carry-le-rouet','Carry-le-Rouet')}, célèbre pour sa fête de l’oursin, et ${PL('cote-bleue-sausset-les-pins','Sausset-les-Pins')}, avec sa promenade en bord de mer et son petit phare, sont parfaites pour une journée de plage et un dîner sur le port. Pour préparer une journée sur place, du port aux oursinades de février, lisez notre guide <a class="lien" href="/guides/que-faire-a-carry-le-rouet">que faire à Carry-le-Rouet</a>.</p>
<h2>Le Cap Couronne, Sainte-Croix et Carro</h2>
<p>À l’ouest, le ${PL('cote-bleue-cap-couronne','Cap Couronne')} et ses rochers clairs, la ${PL('cote-bleue-plage-sainte-croix','plage de Sainte-Croix')} et sa chapelle, puis ${PL('cote-bleue-port-carro','le port de Carro')}, dernier village de pêcheurs avant le golfe de Fos, où l’on achète encore le poisson à la criée.</p>
<p>Juste après, Martigues mérite le détour : dans le quartier de l’Île, le ${PL('cote-bleue-martigues','Miroir aux oiseaux')} reflète ses façades de pêcheurs dans l’eau du canal. C’est lui qui vaut à la ville son surnom de « Venise provençale ».</p>
<h2>Le train de la Côte Bleue</h2>
<p>La plus belle façon de découvrir la côte, c’est peut-être le train. La ligne qui relie Marseille à Miramas longe la mer, franchit les calanques sur des viaducs en pierre et traverse de nombreux tunnels. Elle dessert notamment Niolon, Ensuès-la-Redonne, Carry-le-Rouet et Sausset-les-Pins. Depuis les fenêtres, la vue sur la Méditerranée est spectaculaire, et l’on peut descendre à une gare, randonner jusqu’à la suivante et reprendre le train.</p>
<h2>Le Parc marin de la Côte Bleue</h2>
<p>Créé au début des années 1980, le Parc marin de la Côte Bleue protège les fonds sous-marins entre Marseille et Martigues. Des zones de protection renforcée, au large de Carry-le-Rouet et du Cap Couronne, et des récifs artificiels ont permis le retour de nombreuses espèces. C’est ce qui fait de la Côte Bleue un paradis pour la plongée et la randonnée palmée.</p>
<h2>Nos conseils pour profiter de la Côte Bleue</h2>
<p>En été, venez tôt le matin : les parkings des calanques se remplissent vite, et le train est souvent la meilleure option. Emportez des chaussures adaptées aux rochers, de l’eau et un masque pour observer les poissons. Au printemps et à l’automne, la côte est plus calme et idéale pour randonner sur le sentier du littoral, entre pinèdes et criques.</p>
<h2>Garder la Côte Bleue chez soi</h2>
<p>Chacun a son port ou sa crique préférée sur la Côte Bleue. Notre ${CL('cote-bleue','collection Côte Bleue')} les dessine un par un, au trait, sur des carreaux en céramique de 15 × 15 cm : un souvenir de vacances ou un cadeau pour ceux qui y ont grandi.</p>`,
  produits: ['cote-bleue-port-niolon','cote-bleue-calanque-mejean','cote-bleue-carry-le-rouet','cote-bleue-sausset-les-pins','cote-bleue-port-carro','cote-bleue-estaque','cote-bleue-cap-couronne','cote-bleue-phare-la-couronne','cote-bleue-martigues','cote-bleue-port-la-redonne'],
  motCle: "Côte Bleue calanques",
  faq: [["Où se trouve la Côte Bleue ?", "La Côte Bleue s’étend à l’ouest de Marseille, de L’Estaque jusqu’à Carro, sur les communes du Rove, d’Ensuès-la-Redonne, de Carry-le-Rouet, de Sausset-les-Pins et de Martigues, dans les Bouches-du-Rhône."], ["Quelle est la plus belle calanque de la Côte Bleue ?", "La calanque de Méjean et le port de Niolon sont parmi les plus réputées, pour leurs cabanons, leurs barques et leur eau limpide. La Redonne et Carro ont aussi beaucoup de charme."], ["Comment aller dans les calanques de la Côte Bleue sans voiture ?", "Le train de la Côte Bleue, au départ de Marseille, dessert Niolon, Ensuès-la-Redonne, Carry-le-Rouet et Sausset-les-Pins. C’est souvent la solution la plus simple en été."], ["Peut-on se baigner sur la Côte Bleue ?", "Oui, de nombreuses criques et plages permettent la baignade, comme Sainte-Croix, Carry-le-Rouet ou Sausset-les-Pins. Les fonds protégés par le Parc marin sont aussi parfaits pour la randonnée palmée."]]
},
{
  slug: 'que-faire-a-carry-le-rouet',
  publication: '2026-12-29',
  date: '2026-12-29',
  titre: 'Que faire à Carry-le-Rouet : le port, les plages et les oursinades',
  metaT: "Que faire à Carry-le-Rouet : port, plages et oursinades",
  metaD: 'Le port, la plage Fernandel, le sentier des douaniers et les oursinades de février : notre guide pour découvrir Carry-le-Rouet, sur la Côte Bleue.',
  image: '/img/04_Produits_Cote_Bleue/cote-bleue-carry-le-rouet.webp',
  intro: 'À une trentaine de kilomètres à l’ouest de Marseille, Carry-le-Rouet est l’un des villages les plus vivants de la Côte Bleue. L’été, on y vient pour les criques et les terrasses du port ; l’hiver, pour les oursins dégustés au bord de l’eau. Voici ce qu’il faut savoir pour profiter de Carry-le-Rouet, en toute saison.',
  corps: () => `
<h2>Où se trouve Carry-le-Rouet ?</h2>
<p>Carry-le-Rouet est une commune des Bouches-du-Rhône, posée sur la ${CL('cote-bleue','Côte Bleue')} entre ${PL('cote-bleue-ensues-la-redonne','Ensuès-la-Redonne')} et ${PL('cote-bleue-sausset-les-pins','Sausset-les-Pins')}. Depuis Marseille, on y arrive en voiture par l’autoroute A55, puis par la route départementale qui descend vers la mer. On peut aussi laisser la voiture : la gare de Carry-le-Rouet, ouverte en 1915, se trouve sur la ligne qui relie Marseille à Miramas en longeant la côte. Le trajet depuis la gare Saint-Charles fait partie du plaisir, entre viaducs, tunnels et vues plongeantes sur les calanques.</p>
<h2>Le port, cœur du village</h2>
<p>Tout se passe autour du port. Les bateaux de pêche et de plaisance s’y serrent, les quais sont bordés de restaurants de poissons, et l’on y vient aussi bien pour un café le matin que pour un dîner au coucher du soleil. C’est ce décor, le port et les maisons qui l’entourent, que nous avons dessiné au trait sur notre carreau ${PL('cote-bleue-carry-le-rouet','Carry-le-Rouet')}. Hors saison, le village garde son animation : c’est un lieu où l’on vit toute l’année, pas seulement une station balnéaire.</p>
<h2>Les oursinades, chaque mois de février</h2>
<p>Carry-le-Rouet est la capitale de l’oursin. Chaque année, les trois premiers dimanches de février, le port accueille les oursinades : des stands et des tables installés au bord de l’eau, où l’on déguste des oursins fraîchement ouverts avec un verre de vin blanc et du pain. L’ambiance est simple et conviviale, et la fête attire du monde de tout le département.</p>
<p>La tradition remonte à 1952, avec une première dégustation d’oursins organisée dans la calanque du Cap Rousset, à l’initiative du maire de l’époque, Jean-Baptiste Grimaldi. La journée de l’oursin a ensuite été officiellement instituée au début des années 1960, avant de s’étendre aux premiers dimanches de février. Les dates de l’édition 2027 sont à vérifier auprès de la commune avant de vous déplacer.</p>
<p>Bon à savoir : la pêche de l’oursin est strictement encadrée sur la côte. Elle n’est autorisée qu’une partie de l’année, de novembre à mi-avril, avec une taille minimale et un nombre limité d’oursins par pêcheur. C’est ce qui permet de préserver la ressource et de continuer la fête chaque hiver.</p>
<h2>Les plages et les calanques</h2>
<p>Carry-le-Rouet alterne petites plages de sable et de galets et criques rocheuses. La plus connue est la plage Fernandel, tout près du port. Un peu plus loin, la plage du Rouet s’ouvre au fond de l’anse du même nom, abritée par le Cap de la Vierge. Les fonds clairs se prêtent bien à la randonnée palmée : emportez un masque pour observer les poissons entre les rochers. En été, les plages se remplissent vite, venez tôt le matin ou en fin de journée.</p>
<h2>Le sentier des douaniers</h2>
<p>Pour découvrir la côte autrement, suivez le sentier des douaniers, aussi appelé sentier du Lézard. Tracé autrefois par les douaniers qui surveillaient le littoral, il part de la plage Fernandel et file vers l’ouest jusqu’à la calanque de la Tuilière, en longeant les rochers et la pinède. La balade est accessible, mais prévoyez de bonnes chaussures, de l’eau et un chapeau : le soleil tape fort sur les rochers clairs.</p>
<h2>Le Cap de la Vierge et la chapelle du Rouet</h2>
<p>Sur le Cap de la Vierge, qui ferme l’anse du Rouet, se dresse la chapelle Notre-Dame-du-Rouet. Le lieu offre l’une des plus belles vues sur la mer de la commune, et la promenade jusqu’au cap se combine facilement avec une baignade dans l’anse.</p>
<h2>Fernandel et Nina Simone, deux amoureux de Carry</h2>
<p>Carry-le-Rouet a séduit des artistes célèbres. Fernandel y fit construire la maison de sa famille au-dessus de la plage dans les années 1930 : la plage qui porte son nom en garde le souvenir. Bien plus tard, la chanteuse Nina Simone choisit Carry-le-Rouet pour les dernières années de sa vie ; elle y est morte en 2003.</p>
<h2>Autour de Carry-le-Rouet</h2>
<p>Carry est un bon point de départ pour explorer la Côte Bleue. À l’ouest, ${PL('cote-bleue-sausset-les-pins','Sausset-les-Pins')} et sa corniche se rejoignent en quelques minutes, puis le ${PL('cote-bleue-cap-couronne','Cap Couronne')} et ${PL('cote-bleue-port-carro','le port de Carro')}. À l’est, ${PL('cote-bleue-port-la-redonne','le port de La Redonne')}, ${PL('cote-bleue-calanque-mejean','la calanque de Méjean')} et ${PL('cote-bleue-port-niolon','Niolon')} se découvrent en train ou à pied. Pour les choisir, lisez notre guide des <a class="lien" href="/guides/cote-bleue-ports-et-calanques">plus beaux ports et calanques de la Côte Bleue</a>.</p>
<h2>Garder un souvenir de Carry-le-Rouet</h2>
<p>Vous y avez passé vos étés, vous y retournez chaque février pour les oursins ou vous y avez grandi ? Notre carreau ${PL('cote-bleue-carry-le-rouet','Carry-le-Rouet')} dessine le port au trait, avec le nom du village en calligraphie, sur un carreau en céramique imprimé à Mallemort : 19,90 € en 15 × 15 cm, 15,90 € en 10 × 10 cm. Pour réunir Carry, Sausset et Niolon, composez un <a class="lien" href="/coffrets">coffret de 3 carreaux</a> à 54,90 €. Et si votre lieu à vous est un cabanon ou une maison du village, le <a class="lien" href="/sur-mesure">carreau sur mesure</a> le dessine d’après votre photo. D’autres idées dans notre page <a class="lien" href="/idees-cadeaux/souvenir-de-provence">souvenir de Provence personnalisé</a>.</p>`,
  produits: ['cote-bleue-carry-le-rouet','cote-bleue-sausset-les-pins','cote-bleue-ensues-la-redonne','cote-bleue-port-niolon','cote-bleue-calanque-mejean','cote-bleue-port-la-redonne','cote-bleue-cap-couronne','cote-bleue-port-carro'],
  motCle: 'que faire à Carry-le-Rouet',
  faq: [
   ['Quand ont lieu les oursinades de Carry-le-Rouet ?', 'Chaque année, les trois premiers dimanches de février, sur le port de Carry-le-Rouet. Les dates précises de chaque édition sont annoncées par la commune.'],
   ['Comment aller à Carry-le-Rouet sans voiture ?', 'Avec le train de la Côte Bleue, qui part de la gare Marseille Saint-Charles et dessert la gare de Carry-le-Rouet en longeant la mer.'],
   ['Quelle est la plage la plus connue de Carry-le-Rouet ?', 'La plage Fernandel, près du port. Le sentier des douaniers part de là vers la calanque de la Tuilière ; la plage du Rouet, dans l’anse du même nom, est une autre option.']
  ]
},
{
  slug: 'idee-cadeau-cremaillere-originale',
  titre: 'Idée cadeau crémaillère : 8 idées originales pour un cadeau qui reste',
  metaT: "Idée cadeau crémaillère originale : 8 idées qui durent",
  metaD: 'Quoi offrir pour une pendaison de crémaillère ? 8 idées de cadeau, du panier gourmand à leur maison dessinée sur un carreau en céramique, dès 19,90 €.',
  date: '2026-12-22',
  image: '/img/sur-mesure/photo-vers-carreau.webp',
  intro: 'Une plante, une bouteille, des bougies… Les cadeaux de crémaillère se ressemblent souvent. Pour trouver une idée cadeau crémaillère originale, partez d’une question simple : qu’est-ce qui parle du nouveau lieu de vie de vos amis ? Voici huit idées, de la plus simple à la plus personnelle, avec les budgets et nos conseils pour que le cadeau trouve sa place dans la maison.',
  corps: () => `
<h2>Pourquoi offrir un lieu pour une crémaillère ?</h2>
<p>Emménager, c’est commencer une nouvelle histoire avec un endroit. Un cadeau qui représente ce lieu devient vite un objet auquel on tient : on le pose dans l’entrée, sur une étagère du salon, et il rappelle chaque jour le début de cette aventure. C’est aussi un cadeau de décoration qui ne fait pas doublon avec la vaisselle et le linge déjà reçus.</p>
<h2>1. Leur maison, dessinée d’après photo</h2>
<p>Le cadeau le plus personnel : envoyez-nous une photo de la façade, et nous la dessinons au trait sur un ${`<a class="lien" href="/sur-mesure">carreau sur mesure</a>`} (34,90 €), avec le nom de la maison ou de la famille en calligraphie. Le dessin vous est soumis avant impression. Pas de photo ? Prenez-la discrètement lors d’une visite, ou demandez-la à un proche du couple. Toutes les idées autour de ce cadeau sont réunies sur notre page ${`<a class="lien" href="/idees-cadeaux/cremaillere">carreau crémaillère personnalisé</a>`}.</p>
<h2>2. Une plaque pour l’entrée</h2>
<p>Mas, villa, cabanon ou appartement : beaucoup de nouveaux propriétaires rêvent de donner un nom à leur maison. Un carreau avec leur façade et ce nom devient une plaque à poser près de la porte d’entrée ou sur une console. Notre guide ${`<a class="lien" href="/guides/plaque-maison-personnalisee">plaque de maison personnalisée</a>`} explique comment choisir la photo, le texte et l’écriture.</p>
<h2>3. Leur nouveau quartier ou leur village</h2>
<p>Vos amis s’installent à Marseille ? Offrez-leur ${PL('marseille-le-panier','le Panier')} ou ${PL('marseille-vallon-des-auffes','le Vallon des Auffes')}. Ils partent vivre dans le Luberon ? ${PL('luberon-lourmarin','Lourmarin')} ou ${PL('luberon-mallemort','Mallemort')} les accueilleront. Pour Aix-en-Provence, ${PL('aix-la-rotonde','la Rotonde')} est un classique, et au bord de la mer, ${PL('cote-bleue-sausset-les-pins','Sausset-les-Pins')} ou ${PL('cote-d-azur-sainte-maxime','Sainte-Maxime')} feront leur effet. Chaque carreau de 15 × 15 cm coûte 19,90 € ; parcourez la ${CL('marseille','collection Marseille')} et les autres collections pour trouver leur coin.</p>
<h2>4. Le lieu d’où ils viennent</h2>
<p>Certains emménagent dans la région où ils ont grandi, après des années passées ailleurs. D’autres partent loin et emportent un morceau de chez eux. Pour eux, un carreau du lieu d’origine a une valeur particulière : ${PL('marseille-vieux-port','le Vieux-Port')} pour un Marseillais, ${PL('montagnes-garlaban','le Garlaban')} pour un enfant d’Aubagne, ${PL('cote-bleue-port-carro','le port de Carro')} pour qui a grandi au bord de l’eau.</p>
<h2>5. Une petite galerie pour le premier mur</h2>
<p>Dans un logement neuf, les murs restent souvent vides plusieurs mois. Un ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`} (54,90 €, livraison offerte) compose une petite galerie cohérente : la ville, la plage et la colline préférées du couple, par exemple. Ajoutez un chevalet en bois (+2,90 €) pour poser chaque carreau sur une étagère, ou une attache murale (+2 €) pour l’accrocher.</p>
<h2>6. Un panier gourmand de la région</h2>
<p>Le cadeau gourmand reste un incontournable de la pendaison de crémaillère, parce qu’il se partage le soir même. En Provence, pensez à une bouteille de vin local, une huile d’olive de moulin, des navettes ou des calissons. Associé à un carreau, il fait un cadeau complet : le gourmand se partage pendant la fête, le carreau reste dans la maison.</p>
<h2>7. Un objet utile pour les premiers jours</h2>
<p>Une plante robuste, une belle planche à découper, une boîte à outils de base, un premier stock de produits d’entretien : les cadeaux utiles sont toujours bienvenus quand tout est encore dans les cartons. Ils gagnent à être accompagnés d’un petit objet plus personnel, qui rappelle qui l’a offert.</p>
<h2>8. La carte cadeau, s’ils aiment choisir</h2>
<p>Vous ne savez pas quel lieu leur parle, ou vous préférez leur laisser le choix ? La ${`<a class="lien" href="/carte-cadeau">carte cadeau</a>`}, de 25 à 100 €, leur permet de choisir leurs carreaux ou de commander le dessin de leur maison quand les travaux seront finis.</p>
<h2>Quel budget prévoir pour un cadeau de crémaillère ?</h2>
<p>Pour un ami proche, on dépense en général entre 20 et 50 €. Un carreau coûte 19,90 € (15,90 € en 10 × 10 cm), le carreau sur mesure 34,90 € et un coffret de trois carreaux 54,90 €. La livraison coûte 7,90 € et devient offerte dès 50 € d’achat. Pour un cadeau commun entre plusieurs amis, le coffret ou le carreau sur mesure sont des choix parfaits : un budget raisonnable par personne, pour un cadeau qui a de la valeur et du sens.</p>
<h2>Livrer directement chez eux</h2>
<p>Vous ne pouvez pas être présent à la crémaillère ? Indiquez simplement la nouvelle adresse de vos amis lors du paiement et ajoutez un message cadeau. Le carreau arrive dans son coffret kraft, prêt à être ouvert, avec votre mot imprimé sur la carte. Pour un carreau sur mesure, comptez le temps de validation du dessin avant l’impression.</p>
<h2>Nos conseils pour réussir le cadeau</h2>
<p><strong>Pensez au lieu qui compte pour eux</strong>, pas seulement à leur nouvelle adresse : le village d’enfance, le lieu de leur rencontre, la plage de leurs vacances. <strong>Ajoutez un mot</strong> qui parle de leur nouvelle vie, plutôt qu’une formule toute faite. <strong>Pensez à la place</strong> : un carreau de 15 × 15 cm trouve toujours un coin, même dans un petit appartement. Si la maison est une maison de famille transmise ou rachetée, notre guide ${`<a class="lien" href="/guides/cadeau-personnalise-maison-de-famille">cadeau maison de famille</a>`} donne d’autres idées.</p>`,
  produits: ['marseille-le-panier','marseille-vallon-des-auffes','luberon-lourmarin','luberon-mallemort','aix-la-rotonde','cote-bleue-sausset-les-pins','cote-d-azur-sainte-maxime','marseille-vieux-port','montagnes-garlaban','cote-bleue-port-carro'],
  motCle: "idée cadeau crémaillère",
  faq: [["Quel cadeau original offrir pour une crémaillère ?", "Un objet qui parle du nouveau lieu de vie : le quartier, la ville ou la maison des nouveaux propriétaires, dessiné sur un carreau en céramique. C’est un cadeau de décoration qu’ils garderont longtemps, à associer si vous le souhaitez à un panier gourmand."], ["Quel budget prévoir pour un cadeau de crémaillère ?", "Entre 20 et 50 € en général pour un ami proche. Un carreau K-Reau coûte 19,90 €, le carreau sur mesure 34,90 € et un coffret de trois carreaux 54,90 € avec la livraison offerte, idéal pour un cadeau commun."], ["Comment personnaliser un cadeau de crémaillère ?", "Faites dessiner la façade de leur maison avec le carreau sur mesure, avec leur nom ou celui de la maison en calligraphie, et ajoutez un message cadeau imprimé sur la carte glissée dans le coffret."], ["Peut-on faire livrer un cadeau de crémaillère directement ?", "Oui, il suffit d’indiquer l’adresse des destinataires au moment du paiement. Le carreau arrive dans son coffret kraft, prêt à être offert."]]
},
{
  slug: 'chateaux-de-la-loire-incontournables',
  titre: 'Châteaux de la Loire : les incontournables à visiter (et à garder en souvenir)',
  metaT: "Châteaux de la Loire à visiter : les incontournables | K-Reau",
  metaD: 'Chambord, Chenonceau, Amboise, Blois, Villandry, Saumur… Les châteaux de la Loire incontournables et une idée de souvenir pour les amateurs.',
  date: '2026-10-31',
  image: '/img/10_Produits_Chateaux/chateaux-chambord.webp',
  intro: 'Le Val de Loire, inscrit au patrimoine mondial de l’UNESCO, rassemble certains des plus beaux châteaux de France. Voici les châteaux de la Loire à visiter absolument, pour préparer un séjour ou se souvenir d’un voyage.',
  corps: () => `
<h2>Chambord, le plus spectaculaire</h2>
<p>Commandé par François Ier, ${PL('chateaux-chambord','Chambord')} impressionne par ses toits hérissés de cheminées et de lanternons, et par son célèbre escalier à double révolution. Il se dresse au cœur du plus grand parc forestier clos d’Europe.</p>
<h2>Chenonceau, le château des dames</h2>
<p>Avec sa galerie qui enjambe le Cher, ${PL('chateaux-chenonceau','Chenonceau')} est l’un des châteaux les plus visités de France. Diane de Poitiers et Catherine de Médicis ont marqué son histoire et ses jardins.</p>
<h2>Amboise et Blois, les châteaux royaux</h2>
<p>Dominant la Loire, ${PL('chateaux-amboise','Amboise')} fut une résidence royale où repose Léonard de Vinci, dans la chapelle Saint-Hubert. À ${PL('chateaux-blois','Blois')}, on admire l’escalier François Ier, sculpté et ouvert sur la cour.</p>
<h2>Azay-le-Rideau et Villandry, l’eau et les jardins</h2>
<p>${PL('chateaux-azay-le-rideau','Azay-le-Rideau')} semble flotter sur l’Indre, tandis que ${PL('chateaux-villandry','Villandry')} est célèbre dans le monde entier pour ses jardins Renaissance et son potager décoratif.</p>
<h2>Ussé et Saumur, les châteaux de conte</h2>
<p>Avec ses tours blanches, ${PL('chateaux-usse','Ussé')} passe pour avoir inspiré La Belle au bois dormant. Plus à l’ouest, ${PL('chateaux-saumur','Saumur')} domine la Loire et figure dans les Très Riches Heures du duc de Berry.</p>
<h2>Et en Île-de-France</h2>
<p>Pour compléter le tour des grands châteaux, ${PL('chateaux-versailles','Versailles')} et ${PL('chateaux-fontainebleau','Fontainebleau')} restent deux visites majeures, chacune avec ses jardins et son histoire royale.</p>
<h2>Organiser sa visite des châteaux de la Loire</h2>
<p>Le Val de Loire compte des dizaines de châteaux : impossible de tout voir en un séjour. Comptez deux, voire trois visites par jour au maximum, en alternant un grand château et un plus intime, et gardez du temps pour les jardins. Tours, Blois et Amboise sont de bonnes bases pour rayonner. Le printemps et le début de l’automne offrent une lumière superbe et moins d’affluence qu’en plein été.</p>
<h2>Les châteaux à vélo</h2>
<p>L’itinéraire de La Loire à Vélo longe le fleuve sur des centaines de kilomètres, presque toujours à plat et souvent sur des voies sécurisées. C’est une manière idéale de passer d’un château à l’autre, de traverser les vignobles et de s’arrêter dans les villages. De nombreux loueurs proposent des vélos et le transport des bagages d’une étape à l’autre.</p>
<h2>Prolonger la visite</h2>
<p>À Amboise, ne manquez pas le Clos Lucé, la dernière demeure de Léonard de Vinci, à quelques minutes du château. Autour de Saumur, on visite les caves creusées dans le tuffeau, la pierre blanche qui a servi à bâtir la plupart des châteaux de la région. Et partout, on goûte les vins de Loire, de Vouvray à Chinon.</p>
<h2>Un souvenir de château à garder chez soi</h2>
<p>Notre ${CL('chateaux','collection Les Châteaux')} dessine chacun de ces monuments au trait, sur un carreau en céramique de 15 × 15 cm avec son nom en calligraphie. Un cadeau idéal pour les passionnés d’histoire, ou pour se souvenir d’un voyage dans le Val de Loire.</p>`,
  produits: ['chateaux-chambord','chateaux-chenonceau','chateaux-amboise','chateaux-blois','chateaux-azay-le-rideau','chateaux-villandry','chateaux-usse','chateaux-saumur'],
  motCle: "châteaux de la Loire à visiter",
  faq: [["Quels sont les châteaux de la Loire les plus beaux ?", "Chambord, Chenonceau, Amboise, Blois, Azay-le-Rideau, Villandry, Ussé et Saumur figurent parmi les plus célèbres, chacun avec son architecture et ses jardins."], ["Combien de châteaux de la Loire visiter en une journée ?", "Deux, trois au maximum, pour profiter des intérieurs et des jardins. Alternez un grand château, comme Chambord ou Chenonceau, avec un château plus intime."], ["Quelle est la meilleure période pour visiter les châteaux de la Loire ?", "Le printemps et le début de l’automne offrent une belle lumière, des jardins en fleurs et moins d’affluence qu’en plein été."], ["Quel souvenir ramener des châteaux de la Loire ?", "Une bouteille de vin de Loire, un livre d’histoire ou un carreau décoratif représentant le château visité, dessiné au trait avec son nom en calligraphie."]]
},
{
  slug: 'idee-cadeau-noel-original-provence',
  titre: 'Idée cadeau de Noël original : 10 cadeaux provençaux à glisser sous le sapin',
  metaT: "Idée cadeau de Noël original : 10 cadeaux provençaux | K-Reau",
  metaD: 'Santons, treize desserts, carreau illustré de Marseille ou de la Sainte-Victoire : 10 idées de cadeaux de Noël originaux qui sentent la Provence.',
  date: '2026-10-31',
  image: '/img/02_Accueil_et_Lifestyle/quatre-collections.webp',
  intro: 'Chaque année, la même question revient : que glisser sous le sapin qui fasse vraiment plaisir ? En Provence, Noël a ses traditions, ses saveurs et ses lieux. Voici dix idées de cadeau de Noël original, à la fois provençales et durables, pour sortir des sentiers battus.',
  corps: () => `
<h2>Noël en Provence, une saison à part</h2>
<p>En Provence, les fêtes de fin d’année commencent tôt. Dès la Sainte-Barbe, le 4 décembre, on fait germer le blé dans des coupelles pour annoncer une bonne année. Les foires aux santons s’installent dans les villes, les crèches se garnissent et les familles préparent le gros souper du 24 décembre, suivi des treize desserts. Un cadeau provençal s’inscrit naturellement dans cette ambiance : il raconte un lieu, une tradition, une histoire de famille.</p>
<h2>1. Un carreau illustré de « son » lieu</h2>
<p>Le cadeau qui touche à coup sûr : le lieu qui compte pour la personne, dessiné au trait. ${PL('marseille-vieux-port','Le Vieux-Port')} pour un Marseillais, ${PL('montagnes-sainte-victoire','la Sainte-Victoire')} pour un Aixois, ${PL('cote-bleue-carry-le-rouet','Carry-le-Rouet')} pour un habitué de la Côte Bleue. Nos carreaux en céramique de 15 × 15 cm sont livrés dans un coffret kraft, prêts à être emballés, avec un message cadeau imprimé si vous le souhaitez.</p>
<h2>2. Un santon pour la crèche</h2>
<p>Le santon est le cadeau de Noël provençal par excellence. On peut compléter la crèche familiale année après année : le berger, la poissonnière, le meunier, le ravi. Choisissez une pièce d’un santonnier artisan, peinte à la main.</p>
<h2>3. Les treize desserts revisités</h2>
<p>Pompe à l’huile, nougat blanc et noir, mendiants, fruits confits, calissons : un panier composé des treize desserts fait un cadeau gourmand et généreux, à partager le soir du réveillon.</p>
<h2>4. Un coffret de trois lieux</h2>
<p>Pour une famille dispersée ou un couple aux souvenirs multiples, un ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`} réunit plusieurs lieux en un seul cadeau : la ville natale, la plage des vacances et la montagne des randonnées. Le coffret est livré gratuitement en France.</p>
<h2>5. Un carreau sur mesure</h2>
<p>La maison de famille, le mas des grands-parents, le village où tout a commencé : avec le ${`<a class="lien" href="/sur-mesure">carreau sur mesure</a>`}, nous dessinons le lieu de votre choix d’après une photo. Pensez à commander suffisamment tôt : le dessin vous est soumis avant impression.</p>
<h2>6. L’huile d’olive nouvelle</h2>
<p>L’hiver est la saison de la récolte des olives. Une bouteille d’huile nouvelle d’un moulin provençal, encore fruitée et ardente, fait un cadeau de saison apprécié des gourmets.</p>
<h2>7. Un souvenir des châteaux de France</h2>
<p>Pour les passionnés d’histoire, notre ${CL('chateaux','collection Les Châteaux')} propose ${PL('chateaux-chambord','Chambord')}, ${PL('chateaux-chenonceau','Chenonceau')} ou ${PL('chateaux-versailles','Versailles')}, dessinés avec la même finesse.</p>
<h2>8. Le savon et les senteurs</h2>
<p>Savon de Marseille, sachets de lavande, eau de toilette à la fleur d’oranger : les senteurs de Provence plaisent à tous les âges et se glissent facilement dans un sapin bien rempli.</p>
<h2>9. Un accessoire pour mettre en valeur</h2>
<p>Pour que le carreau trouve tout de suite sa place, ajoutez un chevalet trépied en bois brut. Il permet de le poser sur une étagère, un buffet ou une table de chevet, sans perçage.</p>
<h2>10. La carte cadeau, pour ne pas se tromper</h2>
<p>Vous ne savez pas quel lieu choisir ? La ${`<a class="lien" href="/carte-cadeau">carte cadeau K-Reau</a>`}, de 25 à 100 €, laisse à chacun le plaisir de choisir son coin de Provence. Le code est envoyé immédiatement après le paiement : idéal pour un cadeau de dernière minute.</p>
<h2>Nos conseils pour commander à temps</h2>
<p>Les carreaux sont expédiés sous 5 à 7 jours. Pour un cadeau sur mesure, comptez quelques jours de plus pour le dessin et sa validation. Commandez de préférence avant la mi-décembre pour recevoir vos cadeaux sereinement avant le réveillon. Pris de court ? Voici nos ${`<a class="lien" href="/guides/cadeau-noel-derniere-minute">solutions de dernière minute</a>`}.</p>
<h2>D’autres idées pour Noël</h2>
<p>Besoin d’une méthode pour ${`<a class="lien" href="/guides/quoi-offrir-pour-noel">savoir quoi offrir pour Noël</a>`} ? Retrouvez aussi nos idées de ${`<a class="lien" href="/guides/cadeau-noel-parents-grands-parents">cadeaux pour ses parents et grands-parents</a>`}, nos idées ${`<a class="lien" href="/guides/idee-cadeau-noel-homme-femme">pour lui ou pour elle</a>`} et nos ${`<a class="lien" href="/guides/idee-cadeau-secret-santa-noel">idées de Secret Santa à moins de 20 €</a>`}.</p>`,
  produits: ['marseille-vieux-port','montagnes-sainte-victoire','cote-bleue-carry-le-rouet','marseille-notre-dame-de-la-garde','chateaux-chambord','chateaux-chenonceau','les-embiez','marseille-le-panier'],
  motCle: "idée cadeau Noël original",
  faq: [["Quel cadeau de Noël original offrir cette année ?", "Un cadeau lié à un lieu qui compte : la ville natale, la plage des vacances, la maison de famille. Un carreau illustré ou un carreau sur mesure sort des idées habituelles et se garde longtemps."], ["Quelles sont les traditions de Noël en Provence ?", "Le blé de la Sainte-Barbe semé le 4 décembre, la crèche et ses santons, le gros souper du 24 décembre et les treize desserts font partie des traditions provençales."], ["Jusqu’à quand commander un cadeau pour Noël ?", "Pour un carreau du catalogue, commandez de préférence avant la mi-décembre, les envois partant sous 5 à 7 jours. Pour un carreau sur mesure, prévoyez au moins trois semaines."], ["Quel cadeau de Noël de dernière minute offrir ?", "La carte cadeau K-Reau, de 25 à 100 €, est envoyée sous forme de code dès le paiement : idéale quand il est trop tard pour une livraison."]]
},
{
  slug: 'marseille-en-un-week-end',
  titre: 'Marseille en un week-end : les lieux incontournables à voir',
  metaT: "Marseille en un week-end : que voir en 2 jours ? | K-Reau",
  metaD: 'Vieux-Port, Panier, Mucem, Notre-Dame de la Garde, Corniche, Vallon des Auffes, calanques… Notre itinéraire pour découvrir Marseille en deux jours.',
  date: '2026-10-31',
  image: '/img/03_Produits_Marseille/marseille-notre-dame-de-la-garde.webp',
  intro: 'Deux jours pour découvrir Marseille, c’est court, mais suffisant pour tomber amoureux de la ville. Voici un itinéraire pour visiter Marseille en un week-end, du Vieux-Port aux calanques, en passant par la Bonne Mère et la Corniche.',
  corps: () => `
<h2>Jour 1, matin : le Vieux-Port et le Panier</h2>
<p>Tout commence sur ${PL('marseille-vieux-port','le Vieux-Port')}, cœur historique de la ville, fondée il y a plus de 2 600 ans par des marins grecs. Le matin, les pêcheurs vendent leur poisson sur le quai des Belges, à deux pas de l’ombrière miroir qui reflète les passants. Prenez ensuite les escaliers qui grimpent vers ${PL('marseille-le-panier','le Panier')}, le plus vieux quartier de Marseille : ruelles en pente, façades colorées, ateliers d’artisans et la Vieille Charité, ancien hospice devenu lieu culturel (voir notre <a class="lien" href="/guides/quartier-du-panier-marseille">guide du quartier du Panier</a>).</p>
<h2>Jour 1, après-midi : le Mucem et le Fort Saint-Jean</h2>
<p>Redescendez vers la mer pour rejoindre ${PL('marseille-mucem','le Mucem')}, le musée des Civilisations de l’Europe et de la Méditerranée, reconnaissable à sa résille de béton. Une passerelle le relie au ${PL('marseille-fort-saint-jean','Fort Saint-Jean')}, dont les jardins offrent l’une des plus belles vues sur l’entrée du port. Juste à côté, la cathédrale de ${PL('marseille-la-major','La Major')} impressionne par ses coupoles et ses rayures de pierre.</p>
<h2>Jour 1, fin de journée : Notre-Dame de la Garde</h2>
<p>Au coucher du soleil, montez à ${PL('marseille-notre-dame-de-la-garde','Notre-Dame de la Garde')}, la « Bonne Mère » qui veille sur la ville depuis sa colline. La vue à 360° embrasse les toits de Marseille, les îles du Frioul et le château d’If. C’est le meilleur endroit pour comprendre la géographie de la ville.</p>
<h2>Jour 2, matin : la Corniche et le Vallon des Auffes</h2>
<p>Longez la mer par ${PL('marseille-corniche-kennedy','la Corniche Kennedy')}, la route en balcon bordée d’un très long banc de pierre. À mi-chemin, descendez au ${PL('marseille-vallon-des-auffes','Vallon des Auffes')}, petit port de pêcheurs caché sous un pont, avec ses cabanons et ses barques colorées (voir notre <a class="lien" href="/guides/vallon-des-auffes-marseille">guide du Vallon des Auffes</a>). Poursuivez jusqu’aux plages du ${PL('marseille-le-prado','Prado')} et à la statue du ${PL('marseille-david','David')}.</p>
<h2>Jour 2, après-midi : les îles ou les calanques</h2>
<p>Deux options s’offrent à vous. Depuis le Vieux-Port, une navette rejoint ${PL('marseille-chateau-d-if','le Château d’If')}, rendu célèbre par Alexandre Dumas dans Le Comte de Monte-Cristo, et ${PL('marseille-iles-du-frioul','les îles du Frioul')}, leurs criques et leur port. Ou bien, cap au sud vers le Parc national des Calanques et les calanques de ${PL('marseille-calanque-sormiou','Sormiou')} et de ${PL('marseille-calanque-morgiou','Morgiou')}. En été, l’accès est réglementé : renseignez-vous avant de partir.</p>
<h2>Pour les amateurs d’architecture et de sport</h2>
<p>Si vous avez un peu plus de temps, ne manquez pas ${PL('marseille-cite-radieuse','la Cité radieuse')} de Le Corbusier, inscrite au patrimoine mondial de l’UNESCO, ${PL('marseille-palais-longchamp','le Palais Longchamp')} et sa cascade monumentale, ou ${PL('marseille-tour-cma-cgm','la tour CMA CGM')} qui domine le port de commerce. Les supporters, eux, feront un détour par ${PL('marseille-velodrome','le Vélodrome')}, le stade de l’OM.</p>
<h2>Que ramener de votre week-end ?</h2>
<p>Un week-end à Marseille laisse des images fortes. Pour les garder, notre ${CL('marseille','collection Marseille')} dessine ces lieux au trait sur des carreaux en céramique, avec leur nom en calligraphie. Et pour d’autres idées, lisez notre guide <a class="lien" href="/guides/que-ramener-de-marseille">que ramener de Marseille</a>.</p>`,
  produits: ['marseille-vieux-port','marseille-le-panier','marseille-mucem','marseille-notre-dame-de-la-garde','marseille-vallon-des-auffes','marseille-corniche-kennedy','marseille-chateau-d-if','marseille-cite-radieuse'],
  motCle: "Marseille en un week-end",
  faq: [["Que voir à Marseille en 2 jours ?", "Le Vieux-Port, le Panier, le Mucem et le Fort Saint-Jean, Notre-Dame de la Garde, la Corniche Kennedy, le Vallon des Auffes, puis les îles du Frioul ou les calanques."], ["Quel est le quartier le plus typique de Marseille ?", "Le Panier, le plus ancien quartier de la ville, avec ses ruelles en pente, ses façades colorées et la Vieille Charité. Le Vallon des Auffes est aussi très typique."], ["Comment aller au Château d’If ?", "Des navettes maritimes partent du Vieux-Port vers le Château d’If et les îles du Frioul. La traversée ne dure que quelques minutes."], ["Où voir le coucher de soleil à Marseille ?", "Depuis le parvis de Notre-Dame de la Garde, la Corniche Kennedy, le Vallon des Auffes ou les jardins du Pharo et du Fort Saint-Jean."]]
},
{
  slug: 'calanques-de-marseille-sormiou-morgiou',
  titre: 'Calanques de Marseille : Sormiou, Morgiou et les plus belles criques',
  metaT: "Calanque de Sormiou et Morgiou : accès et conseils | K-Reau",
  metaD: 'Sormiou, Morgiou, Sugiton, En-Vau : comment accéder aux calanques de Marseille en saison, à pied ou en voiture, et nos conseils de visite.',
  date: '2026-10-31',
  image: '/img/03_Produits_Marseille/marseille-calanque-sormiou.webp',
  intro: 'Falaises de calcaire blanc, eau turquoise, pins accrochés à la roche : les calanques sont le trésor naturel de Marseille. Entre la ville et Cassis, elles forment un paysage unique en Europe. Voici les plus belles calanques de Marseille, et quelques conseils pour les découvrir.',
  corps: () => `
<h2>Le Parc national des Calanques</h2>
<p>Créé en 2012, le Parc national des Calanques s’étend sur terre et en mer, de Marseille à La Ciotat. C’est l’un des rares parcs nationaux au monde situé aux portes d’une grande ville. On y vient pour randonner, se baigner, plonger ou simplement admirer le contraste entre la roche claire et le bleu profond de la Méditerranée. Ce paysage fragile se découvre avec respect : on reste sur les sentiers, on emporte ses déchets et on ne fait jamais de feu.</p>
<h2>Sormiou, la plus grande</h2>
<p>${PL('marseille-calanque-sormiou','La calanque de Sormiou')} est la plus vaste des calanques marseillaises. Au fond, une plage de galets, un petit port et des cabanons où les familles marseillaises passent l’été depuis des générations. La route d’accès est réglementée en saison : on y descend alors à pied depuis le parking, par une belle balade d’environ une heure.</p>
<h2>Morgiou, le port de pêcheurs</h2>
<p>Voisine de Sormiou, ${PL('marseille-calanque-morgiou','la calanque de Morgiou')} abrite un minuscule port de pêche entouré de cabanons. C’est près du cap Morgiou que se trouve l’entrée sous-marine de la grotte Cosquer, ornée de peintures préhistoriques, dont une réplique se visite aujourd’hui à Marseille. Ici aussi, l’accès en voiture est limité aux beaux jours.</p>
<h2>Sugiton et En-Vau, les plus photographiées</h2>
<p>Plus à l’est, Sugiton séduit par ses rochers plats et son eau limpide, à environ quarante minutes de marche depuis le campus de Luminy. En période estivale, une réservation gratuite peut être demandée pour limiter la fréquentation. En-Vau, côté Cassis, est souvent citée comme la plus belle calanque, avec ses parois verticales et sa petite plage au fond d’un fjord.</p>
<h2>Le Mont Puget, le belvédère des calanques</h2>
<p>Pour une vue d’ensemble, les randonneurs aguerris gravissent ${PL('montagnes-mont-puget','le Mont Puget')}, point culminant du massif des Calanques. Le panorama sur la mer, les îles et la ville est spectaculaire, mais le sentier est exigeant : partez tôt, avec de l’eau et de bonnes chaussures.</p>
<h2>Nos conseils pratiques</h2>
<p>Partez de bonne heure en été, pour éviter la chaleur et la foule. Consultez les conditions d’accès aux massifs : en cas de risque d’incendie, certains sentiers sont fermés. Emportez au moins un litre et demi d’eau par personne, de la crème solaire et un sac pour vos déchets. Enfin, pensez au bateau : des promenades en mer partent du Vieux-Port et longent les calanques.</p>
<h2>Garder un souvenir des calanques</h2>
<p>Après une journée dans les calanques, on rentre avec des images plein la tête. Nos carreaux de ${PL('marseille-calanque-sormiou','Sormiou')} et de ${PL('marseille-calanque-morgiou','Morgiou')} les dessinent au trait, avec leurs falaises, leurs pins et leurs barques, sur un carreau en céramique de 15 × 15 cm. Et pour prolonger la balade le long de la mer, découvrez aussi notre guide des <a class="lien" href="/guides/cote-bleue-ports-et-calanques">calanques de la Côte Bleue</a>, de l’autre côté de Marseille.</p>`,
  produits: ['marseille-calanque-sormiou','marseille-calanque-morgiou','montagnes-mont-puget','marseille-iles-du-frioul','marseille-chateau-d-if','cote-bleue-calanque-mejean','cote-bleue-port-niolon','marseille-vallon-des-auffes'],
  motCle: "calanques de Marseille",
  faq: [["Quelle est la plus belle calanque de Marseille ?", "Sormiou, la plus grande, Morgiou et son petit port, Sugiton et En-Vau, côté Cassis, sont les plus réputées. Chacune a son caractère."], ["Peut-on accéder aux calanques en voiture ?", "En saison, les routes de Sormiou et de Morgiou sont réglementées : on stationne en haut et l’on descend à pied. Le reste de l’année, l’accès est plus libre, mais les parkings sont limités."], ["Faut-il réserver pour aller aux calanques ?", "Pour Sugiton, une réservation gratuite peut être demandée en période estivale afin de limiter la fréquentation. Consultez le site du Parc national des Calanques avant de partir."], ["Quand les calanques sont-elles fermées ?", "En été, l’accès aux massifs peut être limité ou interdit selon le risque d’incendie. Vérifiez les conditions du jour avant toute randonnée."]]
},
{
  slug: 'montagnes-de-provence-randonnees',
  titre: 'Montagnes de Provence : Sainte-Victoire, Garlaban, Ventoux et autres sommets mythiques',
  metaT: "Montagnes de Provence : Sainte-Victoire, Garlaban, Ventoux | K-Reau",
  metaD: 'Sainte-Victoire, Garlaban, Sainte-Baume, Ventoux, Mont Faron : les montagnes emblématiques de Provence, leur histoire et leurs randonnées.',
  date: '2026-10-31',
  image: '/img/09_Produits_Montagnes/montagnes-sainte-victoire.webp',
  intro: 'En Provence, chaque ville a sa montagne, et chaque habitant la regarde un peu comme une vieille amie. Des crêtes calcaires de la Sainte-Victoire au sommet pelé du Ventoux, voici les montagnes de Provence qui façonnent ses paysages et son identité.',
  corps: () => `
<h2>La Sainte-Victoire, la montagne de Cézanne</h2>
<p>À l’est d’Aix-en-Provence, ${PL('montagnes-sainte-victoire','la Sainte-Victoire')} dresse sa longue barre calcaire qui s’embrase au coucher du soleil. Paul Cézanne l’a peinte des dizaines de fois, en faisant l’une des montagnes les plus célèbres de l’histoire de l’art. La randonnée vers la Croix de Provence, plantée sur l’un de ses sommets, est un classique des Aixois, avec une vue immense sur le pays d’Aix.</p>
<h2>Le Garlaban, la montagne de Pagnol</h2>
<p>Au-dessus d’Aubagne, ${PL('montagnes-garlaban','le Garlaban')} est indissociable de Marcel Pagnol. C’est dans ces collines qu’il a passé les étés de son enfance, racontés dans La Gloire de mon père et Le Château de ma mère. Des sentiers balisés permettent de parcourir les paysages de ses souvenirs, entre garrigue, bories et vues sur la mer.</p>
<h2>La Sainte-Baume, la montagne sacrée</h2>
<p>Entre Bouches-du-Rhône et Var, ${PL('montagnes-sainte-baume','la Sainte-Baume')} abrite une forêt domaniale exceptionnelle, fraîche et ombragée, et une grotte où la tradition situe la retraite de Marie-Madeleine. Lieu de pèlerinage depuis des siècles, c’est aussi une belle randonnée jusqu’à la crête et son panorama.</p>
<h2>Le Mont Ventoux, le géant de Provence</h2>
<p>Culminant à plus de 1 900 mètres, ${PL('montagnes-mont-ventoux','le Mont Ventoux')} domine le Vaucluse de sa silhouette reconnaissable, avec son sommet blanc de cailloux visible de très loin. Les cyclistes du monde entier rêvent de gravir ses pentes, rendues célèbres par le Tour de France.</p>
<h2>Autour de Toulon : Faron, Caume et Gros Cerveau</h2>
<p>Dans le Var, ${PL('montagnes-mont-faron','le Mont Faron')} veille sur la rade de Toulon : on y monte en téléphérique pour admirer la vue sur la mer et la ville. Ses voisins, ${PL('montagnes-mont-caume','le Mont Caume')} et ${PL('montagnes-gros-cerveau','le Gros Cerveau')}, offrent des balades sauvages et des panoramas sur la côte varoise.</p>
<h2>Le Rocher de Roquebrune et le Mont Puget</h2>
<p>Plus à l’est, ${PL('montagnes-rocher-de-roquebrune','le Rocher de Roquebrune')}, bloc de grès rouge surmonté de trois croix, surplombe la plaine de l’Argens. Côté mer, ${PL('montagnes-mont-puget','le Mont Puget')} est le point culminant du massif des Calanques, avec une vue plongeante sur Marseille et la Méditerranée.</p>
<h2>Des montagnes qui façonnent l’identité provençale</h2>
<p>Au-delà de la randonnée, ces sommets sont des repères du quotidien. On les voit depuis l’autoroute en rentrant de voyage, on les guette depuis la terrasse pour savoir si le mistral va se lever, on les gravit en famille pour une fête ou un pèlerinage. Chaque massif a ses légendes, ses chapelles et ses sentiers, transmis de génération en génération.</p>
<h2>Randonner en Provence : quelques conseils</h2>
<p>Partez tôt le matin, surtout en été, et emportez toujours de l’eau en quantité. Entre juin et septembre, l’accès aux massifs forestiers peut être limité ou interdit selon le risque d’incendie : consultez les conditions du jour avant de partir. Le printemps et l’automne restent les plus belles saisons pour randonner.</p>
<h2>Garder sa montagne chez soi</h2>
<p>Notre ${CL('montagnes-du-sud','collection Montagnes du Sud')} dessine ces sommets au trait sur des carreaux en céramique de 15 × 15 cm, avec leur nom en calligraphie. Un cadeau idéal pour les randonneurs, les cyclistes ou ceux qui regardent leur montagne chaque matin par la fenêtre.</p>`,
  produits: ['montagnes-sainte-victoire','montagnes-garlaban','montagnes-sainte-baume','montagnes-mont-ventoux','montagnes-mont-faron','montagnes-rocher-de-roquebrune','montagnes-mont-puget','montagnes-mont-caume'],
  motCle: "montagnes de Provence",
  faq: [["Quelle est la montagne la plus célèbre de Provence ?", "La Sainte-Victoire, près d’Aix-en-Provence, rendue célèbre par les tableaux de Paul Cézanne. Le Mont Ventoux est le plus haut sommet de Provence."], ["Quelle est la montagne de Marcel Pagnol ?", "Le Garlaban, au-dessus d’Aubagne, où Pagnol passait les étés de son enfance, racontés dans La Gloire de mon père et Le Château de ma mère."], ["Quelle randonnée faire sur la Sainte-Victoire ?", "La montée vers la Croix de Provence est la plus classique, avec une vue panoramique sur le pays d’Aix. Partez tôt et emportez beaucoup d’eau."], ["Quand randonner en Provence ?", "Le printemps et l’automne sont les meilleures saisons. En été, l’accès aux massifs peut être restreint en cas de risque d’incendie."]]
},
{
  slug: 'cadeau-pour-marseillais-expatrie',
  titre: 'Quel cadeau offrir à un Marseillais loin de Marseille ?',
  metaT: "Cadeau pour un Marseillais loin de Marseille : nos idées | K-Reau",
  metaD: 'Un Marseillais à Paris, à Lyon ou à l’étranger ? Nos idées de cadeaux pour lui offrir un morceau de Marseille : Vieux-Port, Bonne Mère, OM, panisse, calanques…',
  date: '2026-10-31',
  image: '/img/03_Produits_Marseille/marseille-vieux-port.webp',
  intro: 'On peut quitter Marseille, mais Marseille ne vous quitte jamais vraiment. Pour un ami, un parent ou un collègue marseillais installé à Paris, à Lyon ou à l’autre bout du monde, voici nos idées de cadeau pour un Marseillais loin de chez lui, qui feront revivre l’accent, la lumière et la mer.',
  corps: () => `
<h2>Le mal du pays, version marseillaise</h2>
<p>Les Marseillais expatriés le disent tous : ce qui leur manque le plus, c’est la lumière, la mer à deux pas, l’apéro sur le port et cette façon si particulière de parler fort et de rire encore plus fort. Le bon cadeau ne remplacera pas un billet de train, mais il peut rappeler chaque jour d’où l’on vient.</p>
<h2>La Bonne Mère au mur</h2>
<p>Pour beaucoup de Marseillais, ${PL('marseille-notre-dame-de-la-garde','Notre-Dame de la Garde')} est le symbole absolu de la ville : on la cherche du regard en rentrant de voyage, on la salue en arrivant par l’autoroute. Un carreau de la Bonne Mère, posé sur une étagère, c’est un peu de cette protection qui voyage avec eux.</p>
<h2>Le Vieux-Port et son quartier d’enfance</h2>
<p>${PL('marseille-vieux-port','Le Vieux-Port')} reste le cœur de la ville, mais chacun a aussi son quartier : ${PL('marseille-le-panier','le Panier')} pour les amoureux du vieux Marseille, ${PL('marseille-vallon-des-auffes','le Vallon des Auffes')} pour les nostalgiques des bouillabaisses du dimanche, ${PL('marseille-le-prado','le Prado')} pour les après-midis de plage, ${PL('marseille-canebiere','la Canebière')} pour les souvenirs de fête.</p>
<h2>Pour les supporters de l’OM</h2>
<p>Loin du stade, les matchs se regardent avec encore plus de passion. Un carreau du ${PL('marseille-velodrome','Vélodrome')}, avec ses grandes courbes blanches, est un clin d’œil élégant pour un supporter qui veut afficher ses couleurs sans transformer son salon en tribune.</p>
<h2>Les saveurs qui manquent</h2>
<p>Un colis gourmand fait toujours son effet : navettes, pastis artisanal, huile d’olive, tapenade, et pourquoi pas une recette de ${PL('marseille-panisse','panisse')} à reproduire chez soi. Notre carreau de la panisse, avec son cornet de papier, fera sourire tous ceux qui en ont acheté sur le port de L’Estaque.</p>
<h2>La mer et les calanques</h2>
<p>Pour ceux qui ont grandi les pieds dans l’eau, offrez un souvenir des ${PL('marseille-calanque-sormiou','calanques de Sormiou')} ou de ${PL('marseille-calanque-morgiou','Morgiou')}, des ${PL('marseille-iles-du-frioul','îles du Frioul')} ou de ${PL('marseille-corniche-kennedy','la Corniche')}, ce balcon sur la mer qu’on parcourt mille fois à pied, à vélo ou en scooter.</p>
<h2>Les grands monuments de la ville</h2>
<p>Certains Marseillais sont attachés à un monument plutôt qu’à un quartier : ${PL('marseille-la-major','La Major')} et ses rayures de pierre, ${PL('marseille-palais-longchamp','le Palais Longchamp')} et sa cascade, ${PL('marseille-mucem','le Mucem')} face à la mer, ou ${PL('marseille-cite-radieuse','la Cité radieuse')} pour les amateurs d’architecture. Autant de silhouettes qu’ils reconnaîtront au premier regard, même à des centaines de kilomètres.</p>
<h2>Composer un morceau de Marseille</h2>
<p>Impossible de choisir un seul lieu ? Le ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`} permet d’associer, par exemple, la Bonne Mère, le Vieux-Port et une calanque. Trois carreaux alignés sur une étagère ou un mur, c’est une petite fenêtre ouverte sur Marseille, où que l’on vive.</p>
<h2>Un envoi facile, même à distance</h2>
<p>Nos carreaux sont livrés en France dans un coffret kraft, prêts à offrir. Indiquez simplement l’adresse du destinataire lors du paiement et ajoutez un message cadeau, qui sera imprimé sur la carte glissée dans le coffret. Et pour ceux qui préfèrent choisir eux-mêmes, la ${`<a class="lien" href="/carte-cadeau">carte cadeau</a>`} est envoyée sous forme de code.</p>`,
  produits: ['marseille-notre-dame-de-la-garde','marseille-vieux-port','marseille-velodrome','marseille-panisse','marseille-le-panier','marseille-vallon-des-auffes','marseille-corniche-kennedy','marseille-calanque-sormiou'],
  motCle: "cadeau Marseillais",
  faq: [["Quel cadeau offrir à un Marseillais qui a quitté Marseille ?", "Un objet qui rappelle sa ville : la Bonne Mère, le Vieux-Port, son quartier ou le Vélodrome, dessinés sur un carreau en céramique, accompagnés de navettes ou de pastis."], ["Quel cadeau pour un supporter de l’OM ?", "Un maillot ou une écharpe, ou plus déco, un carreau du stade Vélodrome avec ses courbes blanches, à poser dans le salon."], ["Comment envoyer un cadeau à un Marseillais à Paris ou en France ?", "Commandez en ligne et indiquez l’adresse du destinataire au paiement. Le carreau est livré en France dans son coffret kraft, avec votre message imprimé."], ["Quel symbole de Marseille offrir ?", "Notre-Dame de la Garde, surnommée la Bonne Mère, reste le symbole le plus fort pour les Marseillais, suivi du Vieux-Port."]]
},
{
  slug: 'deco-bord-de-mer',
  titre: 'Déco bord de mer : 8 idées pour une maison à l’esprit méditerranéen',
  metaT: "Déco bord de mer : 8 idées pour un intérieur méditerranéen | K-Reau",
  metaD: 'Matières naturelles, blanc et bleu, céramique, souvenirs de ports et de calanques : nos idées pour une déco bord de mer élégante, même loin de la côte.',
  date: '2026-10-31',
  image: '/img/04_Produits_Cote_Bleue/cote-bleue-sausset-les-pins.webp',
  intro: 'La déco bord de mer ne se résume pas aux ancres et aux filets de pêche. Version méditerranéenne, elle mise sur la lumière, les matières naturelles et quelques objets qui racontent la côte. Voici huit idées pour créer cette ambiance chez vous, que vous viviez face à la mer ou à des centaines de kilomètres.',
  corps: () => `
<h2>1. Une palette lumineuse et douce</h2>
<p>Le point de départ, c’est la couleur. Le blanc cassé, le sable, le lin et le bleu profond de la Méditerranée créent une base apaisante. Évitez le bleu marine trop chargé : préférez des touches de bleu dans les coussins, la vaisselle ou un tableau, sur un fond clair qui reflète la lumière.</p>
<h2>2. Des matières naturelles</h2>
<p>Le bois flotté, le rotin, le lin froissé, la pierre et la céramique évoquent immédiatement les maisons du Sud. Un tapis en jute, une suspension en osier ou un panier tressé suffisent à réchauffer une pièce et à lui donner un air de vacances toute l’année.</p>
<h2>3. La céramique, matière méditerranéenne par excellence</h2>
<p>Des tomettes aux carreaux de ciment, la céramique fait partie de l’histoire des maisons méditerranéennes. Un carreau illustré, posé sur un chevalet ou accroché au mur, apporte cette touche artisanale sans travaux. Nos carreaux en céramique blanche brillante reflètent joliment la lumière.</p>
<h2>4. Les souvenirs de ports et de criques</h2>
<p>Ce qui rend une déco bord de mer vraiment personnelle, ce sont les lieux. Le petit port où l’on a passé ses étés, la crique de son enfance : ${PL('cote-bleue-port-niolon','Niolon')}, ${PL('cote-bleue-calanque-mejean','Méjean')}, ${PL('cote-bleue-sausset-les-pins','Sausset-les-Pins')}, ${PL('cote-bleue-port-carro','Carro')} ou ${PL('les-embiez','l’île des Embiez')}. Dessinés au trait, ils s’intègrent à tous les styles.</p>
<h2>5. Le noir et blanc pour l’élégance</h2>
<p>Pour éviter l’effet « maison de vacances » trop appuyé, misez sur le graphisme du noir et blanc. Un dessin au trait noir sur fond blanc se marie aussi bien avec un intérieur contemporain qu’avec un mas ancien. Il équilibre les couleurs vives des textiles et apporte de la sobriété.</p>
<h2>6. Une étagère qui raconte une histoire</h2>
<p>Composez une étagère thématique : quelques galets ramassés sur la plage, une bouteille en verre, un livre de photos de la côte et deux ou trois carreaux de vos lieux préférés. Variez les hauteurs avec un chevalet, et laissez de l’espace entre les objets pour que chacun respire.</p>
<h2>7. Les plantes du littoral</h2>
<p>Olivier en pot, lavande, agapanthe ou plantes grasses : les végétaux méditerranéens complètent naturellement l’ambiance. Ils supportent bien la lumière forte et se contentent de peu d’eau, un atout pour les maisons de bord de mer.</p>
<h2>8. Une touche de Marseille</h2>
<p>Pour une déco bord de mer à l’accent marseillais, ajoutez ${PL('marseille-vallon-des-auffes','le Vallon des Auffes')}, ${PL('marseille-iles-du-frioul','les îles du Frioul')} ou ${PL('marseille-corniche-kennedy','la Corniche Kennedy')}. Trois lieux, trois souvenirs de mer, qui composent un joli triptyque dans une entrée ou une cuisine.</p>
<h2>Créer sa propre collection</h2>
<p>La déco bord de mer se construit au fil des voyages. Commencez par un carreau, puis complétez au gré de vos vacances et de vos coups de cœur. Notre ${CL('cote-bleue','collection Côte Bleue')} et le ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`} sont un bon point de départ. Et si votre plage préférée n’existe pas encore chez nous, nous pouvons la dessiner ${`<a class="lien" href="/sur-mesure">sur mesure</a>`}.</p>`,
  produits: ['cote-bleue-port-niolon','cote-bleue-calanque-mejean','cote-bleue-sausset-les-pins','cote-bleue-port-carro','les-embiez','marseille-vallon-des-auffes','marseille-iles-du-frioul','cote-bleue-plage-sainte-croix'],
  motCle: "déco bord de mer",
  faq: [["Comment faire une déco bord de mer chic ?", "Misez sur une palette claire, des matières naturelles comme le lin, le rotin et la céramique, et quelques touches graphiques en noir et blanc plutôt que des objets marins trop chargés."], ["Quelles couleurs pour une déco méditerranéenne ?", "Le blanc cassé, le sable, le lin et le bleu profond de la Méditerranée, avec des accents de terre cuite ou de vert olive."], ["Comment avoir une déco bord de mer loin de la mer ?", "Ajoutez des souvenirs de ports et de criques, des plantes méditerranéennes et des matières naturelles. Un carreau illustré de votre plage préférée suffit à créer l’ambiance."], ["Quel objet déco offrir à un amoureux de la mer ?", "Un carreau en céramique de son port ou de sa crique préférée, comme Niolon, Méjean, Sausset-les-Pins ou les Embiez."]]
},
{
  slug: 'decorer-etagere-mur-de-cadres',
  titre: 'Comment décorer une étagère ou créer un mur de cadres avec des carreaux décoratifs',
  metaT: "Décorer une étagère ou un mur de cadres : nos conseils | K-Reau",
  metaD: 'Composer une étagère harmonieuse ou un mur galerie avec des carreaux décoratifs : règles de composition, hauteurs, fixations et idées.',
  date: '2026-10-31',
  image: '/img/mises-en-scene/etagere-mise-en-scene.webp',
  intro: 'Une étagère bien composée ou un mur de cadres réussi peuvent transformer une pièce. Les carreaux décoratifs, par leur format carré et leur matière, se prêtent particulièrement bien à l’exercice. Voici nos conseils pour décorer une étagère ou composer un mur de cadres avec des carreaux décoratifs.',
  corps: () => `
<h2>Pourquoi des carreaux plutôt que des cadres ?</h2>
<p>Un carreau en céramique a une présence que n’a pas une simple affiche : il est épais, brillant, il accroche la lumière. Son format carré de 15 × 15 cm se combine facilement avec d’autres objets, et il ne nécessite ni cadre ni verre. Il se pose sur un chevalet ou s’accroche au mur, et se déplace au gré de vos envies.</p>
<h2>Décorer une étagère : la règle des groupes impairs</h2>
<p>Sur une étagère, les objets regroupés par trois ou par cinq paraissent plus naturels que les compositions symétriques. Associez par exemple un carreau posé sur un chevalet, un vase et une pile de livres. Variez les hauteurs : un objet haut, un moyen, un bas. Le regard circule ainsi d’un élément à l’autre.</p>
<h2>Jouer avec les hauteurs et la profondeur</h2>
<p>N’alignez pas tout contre le mur. Posez un carreau légèrement en avant, appuyez-en un autre au fond, superposez un petit objet devant. Cette profondeur donne du relief à l’étagère. Un chevalet trépied en bois brut permet d’incliner le carreau et de le rendre visible de loin.</p>
<h2>Créer un thème</h2>
<p>Une étagère réussie raconte une histoire. Choisissez un fil conducteur : vos lieux d’enfance, une région, vos voyages. Par exemple, un trio Marseille avec ${PL('marseille-vieux-port','le Vieux-Port')}, ${PL('marseille-notre-dame-de-la-garde','la Bonne Mère')} et ${PL('marseille-mucem','le Mucem')}, ou un trio Provence avec ${PL('montagnes-sainte-victoire','la Sainte-Victoire')}, ${PL('montagnes-garlaban','le Garlaban')} et ${PL('montagnes-mont-ventoux','le Ventoux')}.</p>
<h2>Composer un mur galerie</h2>
<p>Pour un mur, commencez par tracer la composition au sol ou avec des feuilles de papier découpées au format, scotchées au mur. Deux approches fonctionnent bien : la grille régulière, avec des carreaux alignés et espacés de manière identique, très graphique ; ou la composition libre, qui mélange carreaux, cadres et miroirs autour d’un élément central.</p>
<h2>Les bons espacements</h2>
<p>Laissez entre trois et cinq centimètres entre chaque carreau pour une grille, un peu plus pour une composition libre. Le centre de l’ensemble doit se situer à hauteur des yeux, soit environ un mètre cinquante du sol. Au-dessus d’un canapé ou d’un buffet, gardez une vingtaine de centimètres d’écart avec le meuble.</p>
<h2>Fixer un carreau au mur</h2>
<p>Pour accrocher un carreau sans l’abîmer, utilisez une fixation adaptée au poids et à la surface : pastilles adhésives double face renforcées, crochets adhésifs pour cadres ou petit support mural. Testez toujours la fixation sur un mur propre et sec, et évitez les pièces très humides.</p>
<h2>Un mur qui évolue avec vous</h2>
<p>L’avantage des carreaux, c’est qu’on peut compléter la collection au fil du temps : un nouveau voyage, un nouveau lieu. Commencez avec un ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`}, puis ajoutez des pièces à mesure. Toutes nos ${`<a class="lien" href="/carreaux">collections</a>`} partagent le même style graphique, pour un ensemble toujours harmonieux, de Marseille aux ${CL('chateaux','châteaux de France')}.</p>`,
  produits: ['marseille-vieux-port','marseille-notre-dame-de-la-garde','marseille-mucem','montagnes-sainte-victoire','montagnes-garlaban','montagnes-mont-ventoux','chateaux-chambord','cote-bleue-port-niolon'],
  motCle: "décorer une étagère",
  faq: [["Comment bien décorer une étagère ?", "Regroupez les objets par trois ou cinq, variez les hauteurs et la profondeur, choisissez un fil conducteur et laissez de l’espace vide pour que l’ensemble respire."], ["À quelle hauteur accrocher un mur de cadres ?", "Le centre de la composition doit se trouver à hauteur des yeux, environ 1,50 m du sol. Au-dessus d’un meuble, laissez une vingtaine de centimètres."], ["Comment accrocher un carreau décoratif au mur ?", "Avec des pastilles adhésives renforcées, des crochets adhésifs pour cadres ou un petit support mural, sur un mur propre et sec."], ["Comment poser un carreau sur une étagère ?", "Un chevalet trépied en bois permet de l’incliner et de le mettre en valeur, sans fixation ni perçage."]]
},
{
  slug: 'cadeau-personnalise-maison-de-famille',
  titre: 'Cadeau personnalisé : faire dessiner sa maison de famille sur un carreau',
  metaT: "Cadeau personnalisé : votre maison dessinée sur un carreau | K-Reau",
  metaD: 'Mas, bastide ou maison d’enfance dessinée sur un carreau en céramique : un cadeau personnalisé unique. Mode d’emploi et conseils photo.',
  date: '2026-10-31',
  image: '/img/sur-mesure/photo-vers-carreau.webp',
  intro: 'Il y a des maisons qui comptent plus que les autres : celle des grands-parents, le mas des vacances, la première maison achetée à deux. Les faire dessiner sur un carreau en céramique, c’est offrir un cadeau personnalisé chargé d’émotion. Voici comment ça marche.',
  corps: () => `
<h2>Un cadeau qui raconte une histoire de famille</h2>
<p>Une maison de famille, c’est bien plus que des murs. Ce sont des étés entiers, des repas sous la treille, des cousins qui grandissent ensemble. Quand la maison est vendue, quand les grands-parents vieillissent ou quand on s’installe dans un nouveau foyer, garder son image devient précieux. Un dessin au trait, épuré et élégant, transforme ce souvenir en objet de décoration.</p>
<h2>Pour quelles occasions ?</h2>
<p>Le carreau sur mesure convient à de nombreux moments : un anniversaire de mariage, la fête des grands-mères, Noël, un départ à la retraite, une crémaillère, ou la vente d’une maison de famille. C’est aussi un très beau cadeau de remerciement pour des hôtes qui vous ont accueilli tout un été.</p>
<h2>Comment ça marche ?</h2>
<p>Le principe est simple. Vous indiquez sur notre page ${`<a class="lien" href="/sur-mesure">carreau sur mesure</a>`} le nom à écrire en calligraphie, l’emplacement du lieu et ce que vous aimeriez voir sur le dessin : la façade, le grand pin, les volets bleus, la vue sur la mer. Après la commande, vous nous envoyez une ou plusieurs photos. Nous réalisons le dessin au trait et vous le soumettons par e-mail. Vous pouvez demander une retouche, puis nous l’imprimons sur céramique et l’expédions dans son coffret.</p>
${blocLieuCommence('La maison de vos grands-parents, la bastide des vacances, le premier appartement : envoyez-nous une photo, nous dessinons le lieu au trait avec le nom de votre choix en calligraphie, sur un carreau en céramique.')}
<h2>Bien choisir sa photo</h2>
<p>Le dessin sera d’autant plus réussi que la photo est nette et bien cadrée. Privilégiez une prise de vue de face ou de trois quarts, en plein jour, sans contre-jour. Évitez les voitures garées devant la façade et les éléments qui masquent la maison. Si vous avez plusieurs photos, envoyez-les toutes : nous pouvons combiner les détails.</p>
<h2>Bien choisir le nom</h2>
<p>Le nom écrit en calligraphie donne tout son caractère au carreau. Ce peut être le nom de la maison (« La Bastide des Pins »), celui de la famille, du village, ou une date qui compte. Restez court : trente-deux caractères au maximum, pour que l’écriture garde son élégance.</p>
<h2>Pas seulement des maisons</h2>
<p>Le sur-mesure ne se limite pas aux façades. Un village, une place, une plage, un port, une chapelle ou même un dessin d’enfant peuvent devenir un carreau. Pour un lieu plus connu, jetez d’abord un œil à nos collections : ${CL('marseille','Marseille')}, ${CL('cote-bleue','la Côte Bleue')}, ${CL('montagnes-du-sud','les Montagnes du Sud')} ou ${CL('chateaux','les Châteaux')} le proposent peut-être déjà.</p>
<h2>Délais et livraison</h2>
<p>Le dessin vous est envoyé sous cinq jours ouvrés après la commande. Après votre validation, le carreau est imprimé puis expédié sous cinq à sept jours. Pour une date précise, comme Noël ou un anniversaire, pensez à commander au moins trois semaines à l’avance.</p>
<h2>Plusieurs exemplaires pour toute la famille</h2>
<p>Vous souhaitez offrir le même carreau à chaque membre de la famille, ou faire dessiner plusieurs lieux ? Parlez-nous de votre projet via notre page ${`<a class="lien" href="/projet-specifique">projet spécifique</a>`} : nous vous proposerons une solution adaptée aux quantités.</p>`,
  produits: ['marseille-le-panier','cote-bleue-port-carro','montagnes-sainte-victoire','chateaux-usse','marseille-vallon-des-auffes','les-embiez','cote-bleue-plage-sainte-croix','chateaux-villandry'],
  motCle: "cadeau personnalisé maison",
  faq: [["Comment faire dessiner sa maison ?", "Commandez un carreau sur mesure sur k-reau.fr, puis envoyez une ou plusieurs photos de la maison. Le dessin vous est soumis par e-mail avant impression."], ["Quelle photo envoyer pour un dessin de maison ?", "Une photo nette, prise de face ou de trois quarts, en plein jour et sans contre-jour, sans voiture devant la façade."], ["Combien de temps pour un carreau personnalisé ?", "Le dessin est envoyé sous cinq jours ouvrés après la commande, puis le carreau est expédié sous cinq à sept jours après votre validation."], ["Quel cadeau personnalisé offrir à ses grands-parents ?", "Leur maison, leur village ou un dessin de leurs petits-enfants reproduit sur un carreau en céramique : un souvenir de famille qui se transmet."]]
},
{
  slug: 'cadeau-invites-mariage-provence',
  titre: 'Cadeau d’invités pour un mariage en Provence : des idées originales',
  metaT: "Cadeau invités mariage en Provence : idées originales | K-Reau",
  metaD: 'Le lieu de la cérémonie dessiné sur un carreau, des souvenirs provençaux : nos idées de cadeaux d’invités originaux pour un mariage en Provence.',
  date: '2026-10-31',
  image: '/img/09_Produits_Montagnes/montagnes-sainte-baume.webp',
  intro: 'Bastide au milieu des vignes, mas dans les Alpilles, domaine face à la Sainte-Victoire ou plage de la Côte Bleue : la Provence est une destination de mariage rêvée. Voici nos idées de cadeau d’invités de mariage qui prolongent la magie du lieu.',
  corps: () => `
<h2>Pourquoi soigner le cadeau d’invités ?</h2>
<p>Le cadeau d’invités, ou « dragées » dans sa version traditionnelle, est le petit mot de remerciement que chaque convive emporte chez lui. Trop souvent, il finit au fond d’un tiroir. Un cadeau lié au lieu du mariage, en revanche, se garde et rappelle cette journée à chaque fois qu’on le regarde.</p>
<h2>Le lieu de la cérémonie dessiné</h2>
<p>L’idée la plus marquante : faire dessiner le domaine, la chapelle ou la bastide où se déroule le mariage, et offrir à chaque invité un carreau avec le nom du lieu, ou vos prénoms et la date, en calligraphie. Chaque convive repart avec un véritable souvenir de votre journée. Pour ce type de projet, passez par notre page ${`<a class="lien" href="/projet-specifique">projet spécifique</a>`} : nous vous proposons un dessin et un tarif adaptés aux quantités.</p>
<h2>Un plan de table illustré</h2>
<p>Plutôt que des numéros, nommez vos tables d’après des lieux qui comptent pour vous : ${PL('montagnes-sainte-victoire','Sainte-Victoire')}, ${PL('marseille-calanque-sormiou','Sormiou')}, ${PL('cote-bleue-port-niolon','Niolon')}, ${PL('marseille-vieux-port','Vieux-Port')}… Un carreau posé sur un chevalet au centre de chaque table indique le nom et sert de décoration. En fin de soirée, il devient le cadeau d’un invité de la table.</p>
<h2>Des souvenirs gourmands provençaux</h2>
<p>Les calissons d’Aix, les navettes, le nougat, une petite bouteille d’huile d’olive ou un pot de miel de lavande font des cadeaux d’invités appréciés et fidèles à la région. Présentez-les dans un sachet en lin ou une boîte kraft, avec une étiquette à vos prénoms.</p>
<h2>Des senteurs de Provence</h2>
<p>Sachets de lavande, petits savons de Marseille, bougies parfumées à la figue ou au romarin : les senteurs prolongent l’ambiance du mariage. Elles se marient très bien avec une décoration champêtre.</p>
<h2>Les témoins et les proches</h2>
<p>Pour vos témoins, vos parents ou ceux qui vous ont aidés à organiser le mariage, prévoyez un cadeau plus personnel : un ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`} réunissant le lieu de votre rencontre, celui de la demande et celui du mariage, par exemple. Un message imprimé sur la carte du coffret ajoute une touche d’émotion.</p>
<h2>Un cadeau pour les enfants d’honneur</h2>
<p>Les plus jeunes invités méritent aussi leur souvenir. Un carreau d’un lieu qu’ils connaissent, comme la plage des vacances ou la montagne qu’ils voient depuis chez leurs grands-parents, posé sur un petit chevalet en bois, trouvera facilement sa place dans une chambre d’enfant. C’est un premier objet de décoration qu’ils garderont longtemps.</p>
<h2>Bien anticiper</h2>
<p>Pour un cadeau d’invités personnalisé, prévoyez large : idéalement deux à trois mois avant la date. Ce délai laisse le temps de valider le dessin, de produire les quantités nécessaires et de préparer la présentation. Pensez aussi à prévoir quelques exemplaires de plus pour les invités de dernière minute.</p>
<h2>Un souvenir qui dure</h2>
<p>Des années plus tard, vos invités retrouveront ce carreau sur leur étagère et repenseront à votre journée sous le soleil de Provence. C’est toute la différence entre un objet que l’on reçoit et un souvenir que l’on garde. Pour vous inspirer, découvrez nos ${CL('montagnes-du-sud','montagnes de Provence')} et notre ${CL('cote-bleue','collection Côte Bleue')}.</p>`,
  produits: ['montagnes-sainte-victoire','montagnes-sainte-baume','marseille-calanque-sormiou','cote-bleue-port-niolon','marseille-vieux-port','cote-bleue-calanque-mejean','montagnes-garlaban','chateaux-chenonceau'],
  motCle: "cadeau invités mariage",
  faq: [["Quel cadeau original offrir aux invités d’un mariage ?", "Un souvenir du lieu de la cérémonie, dessiné sur un carreau avec vos prénoms et la date, ou des spécialités provençales présentées dans un sachet personnalisé."], ["Quel budget par invité pour un cadeau de mariage ?", "Il varie généralement de quelques euros à une dizaine d’euros par invité. Pour un projet personnalisé en quantité, demandez un devis adapté via la page projet spécifique."], ["Combien de temps à l’avance commander les cadeaux d’invités ?", "Idéalement deux à trois mois avant le mariage, pour valider le dessin, produire les quantités et préparer la présentation."], ["Que faire comme plan de table original ?", "Nommez vos tables d’après des lieux qui comptent pour vous, avec un carreau illustré sur un chevalet au centre de chaque table."]]
},
{
  slug: 'cadeau-depart-retraite-original',
  titre: 'Cadeau de départ à la retraite original : offrir un lieu à vivre',
  metaT: "Cadeau départ à la retraite original et personnalisé | K-Reau",
  metaD: 'Un collègue part à la retraite ? Offrez-lui sa ville, sa maison ou sa plage dessinée sur un carreau. Idées et conseils pour un cadeau collectif.',
  date: '2026-10-31',
  image: '/img/04_Produits_Cote_Bleue/cote-bleue-carry-le-rouet.webp',
  intro: 'Un départ à la retraite marque la fin d’une vie professionnelle et le début de nouveaux projets. Le cadeau idéal accompagne cette transition : il rappelle les bons moments passés ensemble et ouvre sur ce qui vient. Pour un cadeau de départ à la retraite original, et si vous offriez un lieu ?',
  corps: () => `
<h2>Pourquoi un lieu plutôt qu’un objet ?</h2>
<p>À l’approche de la retraite, beaucoup ont déjà une idée précise de l’endroit où ils vont passer leur temps : la maison au bord de la mer, le village de leurs racines, la montagne où ils comptent randonner. Leur offrir ce lieu dessiné, c’est montrer qu’on a écouté leurs projets. C’est un cadeau plus personnel qu’un bon d’achat, et plus durable qu’une bouteille.</p>
<h2>Le lieu des projets</h2>
<p>Votre collègue rêve de s’installer sur la Côte Bleue ? Offrez-lui ${PL('cote-bleue-carry-le-rouet','Carry-le-Rouet')}, ${PL('cote-bleue-sausset-les-pins','Sausset-les-Pins')} ou ${PL('cote-bleue-port-carro','le port de Carro')}. Il compte enfin faire toutes les randonnées dont il parle depuis des années ? ${PL('montagnes-sainte-victoire','La Sainte-Victoire')}, ${PL('montagnes-sainte-baume','la Sainte-Baume')} ou ${PL('montagnes-mont-ventoux','le Mont Ventoux')} seront parfaits.</p>
<h2>Le lieu de la carrière</h2>
<p>À l’inverse, on peut offrir un souvenir de la ville où l’on a travaillé ensemble. Pour une équipe marseillaise, ${PL('marseille-tour-cma-cgm','la tour CMA CGM')}, ${PL('marseille-vieux-port','le Vieux-Port')} ou ${PL('marseille-canebiere','la Canebière')} rappellent les trajets quotidiens et les déjeuners partagés. Un carreau posé dans le nouveau salon gardera la trace de ces années.</p>
<h2>Le cadeau collectif idéal</h2>
<p>Pour un pot de départ, un cadeau collectif permet de faire les choses en grand. Le ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`} est une belle formule : un lieu lié au travail, un lieu de vacances, un lieu d’avenir. Il est livré dans un coffret kraft, avec un message de toute l’équipe imprimé sur la carte.</p>
<h2>Faire dessiner sa future maison</h2>
<p>Si le futur retraité vient d’acheter la maison de ses rêves, offrez-lui un ${`<a class="lien" href="/sur-mesure">carreau sur mesure</a>`} : nous la dessinons d’après une photo, avec le nom de la maison en calligraphie. Un cadeau unique, que l’on accrochera à l’entrée de ce nouveau chapitre.</p>
<h2>Laisser le choix avec la carte cadeau</h2>
<p>Vous ne connaissez pas assez ses projets ? La ${`<a class="lien" href="/carte-cadeau">carte cadeau K-Reau</a>`}, de 25 à 100 €, lui permettra de choisir lui-même le lieu qui lui ressemble. Plusieurs cartes peuvent être cumulées pour un cadeau collectif plus généreux.</p>
<h2>Pour une entreprise ou un comité d’entreprise</h2>
<p>Vous organisez régulièrement des départs à la retraite, des cadeaux de fin d’année ou des remerciements pour vos salariés ? Nous pouvons créer des carreaux à l’image de votre entreprise, de votre ville ou de votre siège. Parlez-nous de votre ${`<a class="lien" href="/projet-specifique">projet spécifique</a>`}.</p>
<h2>Un souvenir des années de travail</h2>
<p>Un départ à la retraite est aussi l’occasion de revenir sur une carrière. Accompagnez le carreau d’un petit livret de messages des collègues, de quelques photos d’équipe ou d’anecdotes marquantes. Le carreau, posé sur une étagère, deviendra le symbole de ces années partagées, bien après le pot de départ et les discours.</p>
<h2>Nos conseils pour réussir le pot de départ</h2>
<p>Recueillez discrètement quelques informations sur les projets du futur retraité auprès de ses proches collègues. Commandez au moins deux semaines avant la date pour recevoir le cadeau à temps. Et n’oubliez pas le mot : quelques lignes sincères, imprimées sur la carte du coffret, valent souvent autant que le cadeau lui-même.</p>`,
  produits: ['cote-bleue-carry-le-rouet','cote-bleue-sausset-les-pins','montagnes-sainte-victoire','montagnes-mont-ventoux','marseille-tour-cma-cgm','marseille-vieux-port','cote-bleue-port-carro','montagnes-sainte-baume'],
  motCle: "cadeau départ retraite original",
  faq: [["Quel cadeau original pour un départ à la retraite ?", "Un objet lié à ses projets : la ville où il s’installe, la mer, la montagne qu’il veut parcourir, ou sa future maison dessinée sur un carreau."], ["Quel cadeau collectif pour un collègue qui part à la retraite ?", "Un coffret de trois carreaux associant un lieu lié au travail, un lieu de vacances et un lieu d’avenir, avec un message de l’équipe imprimé sur la carte."], ["Quel budget pour un cadeau de départ à la retraite ?", "Pour un cadeau collectif, comptez de quelques euros par personne à une cinquantaine d’euros au total. Le coffret de trois carreaux coûte 54,90 €, livraison offerte."], ["Que faire si l’on ne connaît pas les goûts du futur retraité ?", "Offrez une carte cadeau K-Reau : il pourra choisir lui-même le lieu qui lui ressemble."]]
},
{
  slug: 'idee-cadeau-entreprise-original',
  titre: 'Idée cadeau d’entreprise original : offrir un objet qui a du sens',
  metaT: 'Idée cadeau d’entreprise original et personnalisé | K-Reau',
  metaD: 'Cadeaux clients, salariés ou partenaires : idées de cadeau d’entreprise original, local et durable, avec carreaux illustrés de votre ville.',
  date: '2026-10-31',
  image: '/img/coffret/coffret-trio.webp',
  motCle: 'idée cadeau entreprise original',
  intro: 'Stylos, mugs et clés USB finissent trop souvent au fond d’un tiroir. Une idée cadeau d’entreprise originale, c’est un objet que l’on garde, que l’on expose et qui rappelle votre entreprise sans en faire la publicité. Voici comment la trouver.',
  corps: () => `
<h2>Pourquoi le cadeau d’entreprise compte</h2>
<p>Un cadeau d’entreprise n’est pas une simple formalité. C’est un message : merci pour votre confiance, merci pour votre travail, ravi de collaborer avec vous. Un objet générique dit « nous avons coché une case ». Un objet choisi avec soin dit « nous avons pensé à vous ». La différence se joue rarement sur le prix, presque toujours sur l’attention portée au choix.</p>
<p>Les entreprises qui marquent les esprits suivent généralement trois règles simples : offrir un objet utile ou beau, lié à leur territoire ou à leur histoire, et présenté avec soin. Ce sont ces cadeaux-là que l’on retrouve des années plus tard sur un bureau ou une étagère.</p>
<h2>Miser sur l’ancrage local</h2>
<p>Un cadeau qui parle d’un lieu crée immédiatement une connexion. Pour une entreprise marseillaise, offrir ${PL('marseille-vieux-port','le Vieux-Port')}, ${PL('marseille-notre-dame-de-la-garde','la Bonne Mère')} ou ${PL('marseille-tour-cma-cgm','la tour CMA CGM')} dessinés au trait, c’est partager un peu de son territoire. Pour une entreprise aixoise, ${PL('montagnes-sainte-victoire','la Sainte-Victoire')} s’impose. Les clients de passage repartent avec un souvenir de la région ; les clients locaux, avec un objet qui leur ressemble.</p>
<p>Ce choix a un autre avantage : il valorise les artisans et les créateurs du territoire. Offrir un objet conçu et préparé localement est une démarche que vos clients et vos équipes remarquent, et qui s’inscrit naturellement dans une politique de responsabilité sociétale.</p>
<h2>Personnaliser sans transformer le cadeau en publicité</h2>
<p>Le piège classique, c’est le logo en grand sur chaque objet. Un cadeau trop marqué devient un support publicitaire, et finit rarement exposé. Préférez une personnalisation subtile : le nom d’une ville, d’un lieu ou d’un projet en calligraphie, un message imprimé sur la carte glissée dans le coffret, ou le dessin de votre siège social réalisé sur mesure.</p>
<p>Avec le ${`<a class="lien" href="/sur-mesure">carreau sur mesure</a>`}, nous pouvons dessiner votre bâtiment, votre quartier ou un lieu emblématique de votre activité. Le nom écrit en calligraphie peut être celui de votre entreprise, d’un événement ou d’une date anniversaire. Le résultat est élégant, discret, et l’objet trouve facilement sa place dans un bureau comme dans un salon.</p>
<h2>Les idées qui fonctionnent le mieux</h2>
<p><strong>Le coffret de trois lieux.</strong> Un ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`} permet de raconter une histoire : votre ville, la plage voisine et la montagne de la région, par exemple. Présenté dans un coffret kraft, il fait un cadeau généreux et cohérent.</p>
<p><strong>Le carreau unique, choisi pour chaque destinataire.</strong> Pour vos meilleurs clients, choisissez un lieu qui leur parle : leur ville d’origine, un lieu où vous avez signé un projet ensemble, la région de leur siège.</p>
<p><strong>La carte cadeau.</strong> Quand on ne connaît pas assez les goûts du destinataire, la ${`<a class="lien" href="/carte-cadeau">carte cadeau</a>`} lui laisse le choix de son lieu, tout en restant un cadeau personnel.</p>
<h2>Budget et quantités</h2>
<p>Un cadeau d’entreprise réussi ne coûte pas forcément cher. Un carreau illustré coûte 19,90 €, un coffret de trois carreaux 54,90 €. Pour des quantités importantes ou des dessins personnalisés, la page ${`<a class="lien" href="/projet-specifique">projet spécifique</a>`} permet de demander une proposition adaptée à votre budget et à vos délais.</p>
<p>Un point pratique pour votre comptabilité : K-Reau relève de la franchise en base de TVA. Les prix affichés sont donc des prix finaux, sans TVA facturée ni à récupérer. Pour le traitement fiscal de vos cadeaux d’affaires, rapprochez-vous de votre expert-comptable.</p>
<h2>Soigner la remise du cadeau</h2>
<p>Un beau cadeau mal présenté perd la moitié de son effet. Accompagnez-le toujours d’un mot personnalisé, idéalement manuscrit ou imprimé sur la carte du coffret. Remettez-le en main propre quand c’est possible, ou faites-le livrer directement à l’adresse du destinataire. Enfin, choisissez le bon moment : la fin d’année est le plus classique, mais un cadeau inattendu au printemps, après un projet réussi, marque souvent davantage.</p>
<h2>En résumé</h2>
<p>Un cadeau d’entreprise original est un objet durable, lié à un lieu, personnalisé avec discrétion et présenté avec soin. C’est exactement ce que proposent les carreaux K-Reau : des lieux dessinés au trait, imprimés sur céramique en Provence, à offrir à vos clients, vos partenaires et vos équipes.</p>`,
  produits: ['marseille-vieux-port','marseille-notre-dame-de-la-garde','marseille-tour-cma-cgm','montagnes-sainte-victoire','marseille-mucem','cote-bleue-carry-le-rouet','chateaux-chambord','les-embiez'],
  faq: [
   ['Quel cadeau d’entreprise original offrir à ses clients ?', 'Un objet durable et lié à un lieu : un carreau illustré de votre ville, de votre région ou du siège de votre client, présenté dans un coffret avec un mot personnalisé.'],
   ['Comment personnaliser un cadeau d’entreprise sans faire de publicité ?', 'Personnalisez discrètement : un lieu emblématique, le nom d’un projet en calligraphie ou un message imprimé sur la carte, plutôt qu’un logo en grand.'],
   ['Quel budget prévoir pour un cadeau d’entreprise ?', 'Entre 20 et 60 € par destinataire en général. Un carreau K-Reau coûte 19,90 €, un coffret de trois carreaux 54,90 €.'],
   ['Peut-on commander des cadeaux d’entreprise en quantité ?', 'Oui, via la page projet spécifique : vous décrivez vos quantités, vos lieux et vos délais, et nous vous faisons une proposition adaptée.']]
},
{
  slug: 'cadeau-client-fin-annee',
  titre: 'Cadeau client de fin d’année : idées originales et règles à connaître',
  metaT: 'Cadeau client de fin d’année : idées et règles fiscales | K-Reau',
  metaD: 'Quel cadeau offrir à ses clients en fin d’année ? Idées originales, budget, délais et règles fiscales des cadeaux d’affaires (TVA, frais généraux).',
  date: '2026-10-31',
  image: '/img/02_Accueil_et_Lifestyle/quatre-collections.webp',
  motCle: 'cadeau client fin d’année',
  intro: 'Chaque mois de décembre, la même question revient dans les entreprises : quoi offrir aux clients cette année ? Voici nos idées de cadeau client de fin d’année, avec un rappel des règles fiscales à connaître avant de commander.',
  corps: () => `
<h2>Le cadeau client, un geste de fidélisation</h2>
<p>Le cadeau de fin d’année est l’un des rares moments où une entreprise peut remercier ses clients sans rien leur vendre. Bien choisi, il renforce la relation, rappelle votre attention et laisse une trace durable. Mal choisi, il passe inaperçu au milieu des dizaines de boîtes de chocolats reçues en décembre.</p>
<p>Pour sortir du lot, le cadeau doit être différent, personnel et durable. Les gourmandises sont appréciées mais disparaissent en quelques jours. Un objet de décoration choisi avec soin, lui, reste visible des mois, voire des années.</p>
<h2>Nos idées de cadeaux clients</h2>
<p><strong>Un lieu qui parle à votre client.</strong> Le carreau illustré de sa ville, de votre ville commune ou d’un lieu symbolique de votre collaboration. Pour un client marseillais, ${PL('marseille-notre-dame-de-la-garde','Notre-Dame de la Garde')} ou ${PL('marseille-vieux-port','le Vieux-Port')} ; pour un client parisien amoureux du patrimoine, ${PL('chateaux-versailles','Versailles')} ou ${PL('chateaux-fontainebleau','Fontainebleau')}.</p>
<p><strong>Un coffret de trois carreaux.</strong> Pour vos clients les plus importants, le ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`} compose une petite galerie : la Provence, la mer, la ville. Il arrive dans un coffret kraft, avec la livraison offerte.</p>
<p><strong>Un dessin sur mesure.</strong> Le siège de votre client, son usine, son magasin ou un chantier réalisé ensemble, dessiné au trait et imprimé sur céramique : un cadeau unique qui montre que vous connaissez son histoire. Voir le ${`<a class="lien" href="/sur-mesure">carreau sur mesure</a>`}. Les agences immobilières en font un cadeau de remise des clés : voir notre offre <a class="lien" href="/agences-immobilieres">cadeau agence immobilière</a>.</p>
<p><strong>Un duo gourmand et durable.</strong> Associez un carreau à une spécialité locale, comme des navettes, des calissons ou une huile d’olive de moulin. Le gourmand se partage pendant les fêtes, le carreau reste.</p>
<h2>Les règles fiscales des cadeaux d’affaires</h2>
<p>Avant de commander, gardez en tête quelques règles, rappelées par la CCI Paris Île-de-France dans sa fiche sur le régime fiscal des cadeaux d’affaires, mise à jour en juin 2026.</p>
<p><strong>Déductibilité.</strong> Les cadeaux sont en principe déductibles du résultat lorsqu’ils sont offerts dans l’intérêt de l’entreprise et que leur valeur n’est pas excessive.</p>
<p><strong>TVA.</strong> La TVA sur les cadeaux n’est récupérable que pour les objets de très faible valeur, soit 73 € TTC au plus par bénéficiaire et par an. Les achats chez K-Reau, entreprise en franchise de TVA, ne comportent de toute façon pas de TVA : le prix affiché est le prix final.</p>
<p><strong>Relevé des frais généraux.</strong> Lorsque le montant total des cadeaux de l’exercice dépasse 3 000 €, il doit figurer sur le relevé des frais généraux. Les micro-entreprises n’ont pas cette obligation.</p>
<p>Ces règles générales ne remplacent pas l’avis de votre expert-comptable, notamment pour les cas particuliers.</p>
<h2>Anticiper pour être livré à temps</h2>
<p>Décembre est le mois le plus chargé pour les transporteurs comme pour les artisans. Pour un cadeau du catalogue, commandez de préférence avant la fin novembre. Pour des quantités importantes ou des dessins personnalisés, prévoyez au moins un mois, et contactez-nous via la page ${`<a class="lien" href="/projet-specifique">projet spécifique</a>`} dès octobre si possible.</p>
<h2>Le mot qui accompagne le cadeau</h2>
<p>Un cadeau sans message perd beaucoup de sa valeur. Rédigez quelques lignes sincères : un merci précis pour un projet de l’année, un souhait pour l’année à venir. Avec K-Reau, le message cadeau est imprimé sur la carte glissée dans chaque coffret. Évitez les formules toutes faites : votre client sent immédiatement la différence entre un message écrit pour lui et un texte copié-collé.</p>
<h2>Livrer directement chez vos clients</h2>
<p>Vous pouvez faire livrer chaque cadeau directement à l’adresse de votre client, dans son coffret, avec votre message. C’est pratique pour les clients éloignés et cela vous évite la logistique de l’envoi. Pour un envoi groupé à plusieurs adresses, précisez-le dans votre demande de projet spécifique.</p>
<h2>En résumé</h2>
<p>Un bon cadeau client de fin d’année est durable, personnel et livré à temps. Choisissez un lieu qui parle à chaque client, soignez le message, anticipez votre commande et vérifiez les règles fiscales avec votre comptable. Vos clients s’en souviendront bien après les fêtes.</p>`,
  produits: ['marseille-notre-dame-de-la-garde','marseille-vieux-port','chateaux-versailles','chateaux-fontainebleau','montagnes-sainte-victoire','cote-bleue-sausset-les-pins','marseille-mucem','chateaux-chenonceau'],
  faq: [
   ['Quel cadeau offrir à ses clients pour Noël ?', 'Un objet durable et personnel, comme un carreau illustré de la ville de votre client ou d’un lieu lié à votre collaboration, accompagné d’un message sincère.'],
   ['La TVA est-elle récupérable sur un cadeau client ?', 'Seulement pour les cadeaux de très faible valeur, 73 € TTC au plus par bénéficiaire et par an. K-Reau étant en franchise de TVA, ses prix ne comportent pas de TVA.'],
   ['Faut-il déclarer les cadeaux clients ?', 'Oui, sur le relevé des frais généraux lorsque leur total dépasse 3 000 € sur l’exercice. Les micro-entreprises en sont dispensées.'],
   ['Quand commander ses cadeaux clients de fin d’année ?', 'Avant fin novembre pour des carreaux du catalogue, et au moins un mois à l’avance pour des quantités importantes ou des dessins personnalisés.']]
},
{
  slug: 'cadeau-comite-entreprise-cse',
  titre: 'Cadeaux CSE : idées originales et règles URSSAF pour le comité d’entreprise',
  metaT: 'Cadeau CSE et comité d’entreprise : idées et règles URSSAF 2026 | K-Reau',
  metaD: 'Cadeaux du CSE sans cotisations : seuil URSSAF 2026 de 200 €, événements concernés et idées de cadeaux originaux et locaux pour les salariés.',
  date: '2026-10-31',
  image: '/img/coffret/coffret-trio.webp',
  motCle: 'cadeau CSE',
  intro: 'Le comité social et économique (CSE) offre chaque année des cadeaux aux salariés, à Noël, pour un mariage ou une naissance. Voici les règles URSSAF à respecter en 2026, et des idées de cadeau CSE plus originales que le traditionnel bon d’achat.',
  corps: () => `
<h2>Le rôle du CSE dans les cadeaux aux salariés</h2>
<p>Dans les entreprises d’au moins 50 salariés, le CSE gère les activités sociales et culturelles, qui comprennent souvent les cadeaux et les bons d’achat. Dans les plus petites structures, c’est l’employeur qui s’en charge directement. Dans les deux cas, ces cadeaux sont un levier simple pour remercier les équipes et renforcer le sentiment d’appartenance.</p>
<h2>Le seuil URSSAF à connaître en 2026</h2>
<p>Les cadeaux et bons d’achat offerts aux salariés sont des avantages qui, en principe, entrent dans l’assiette des cotisations sociales. L’URSSAF admet toutefois une exonération lorsque leur montant global sur l’année civile ne dépasse pas 5 % du plafond mensuel de la Sécurité sociale, soit 200 € par salarié en 2026, et 204 € à partir du 1er janvier 2027, selon les Éditions Tissot.</p>
<p>Au-delà de ce seuil, l’exonération reste possible si le cadeau est lié à un événement précis de la liste admise par l’URSSAF, comme Noël, un mariage, une naissance ou la rentrée scolaire, et que sa valeur pour cet événement reste dans la même limite de 5 %. Ces règles évoluent : vérifiez-les chaque année auprès de l’URSSAF ou de votre expert-comptable.</p>
<h2>Pourquoi sortir du bon d’achat</h2>
<p>Le bon d’achat est pratique, mais il est vite oublié : il se dépense en quelques minutes et ne laisse aucun souvenir. Un objet bien choisi, en revanche, rappelle le geste du CSE à chaque fois qu’on le regarde. Beaucoup de comités alternent désormais les deux : un bon d’achat pour la souplesse, un objet pour l’attention.</p>
<h2>Des idées de cadeaux CSE originales</h2>
<p><strong>Le lieu de l’entreprise.</strong> Pour une entreprise implantée à Marseille, un carreau du ${PL('marseille-vieux-port','Vieux-Port')}, de ${PL('marseille-la-major','La Major')} ou du ${PL('marseille-velodrome','Vélodrome')} plaît aussi bien aux Marseillais de naissance qu’aux nouveaux arrivants. Pour un site industriel près de Martigues, la ${CL('cote-bleue','Côte Bleue')} est toute proche.</p>
<p><strong>Le choix pour chaque salarié.</strong> Le CSE peut proposer un catalogue de lieux et laisser chacun choisir le sien : sa ville natale, sa plage, sa montagne. La ${`<a class="lien" href="/carte-cadeau">carte cadeau K-Reau</a>`} simplifie cette organisation.</p>
<p><strong>Les événements de vie.</strong> Pour un mariage, un carreau du lieu de la cérémonie ; pour une naissance, la ville où l’enfant est né ; pour un départ à la retraite, la région où le salarié va s’installer. Ces cadeaux personnels sont souvent les plus appréciés.</p>
<p><strong>Le coffret de fin d’année.</strong> Un ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`} à 54,90 € reste dans le seuil de 200 € par salarié et laisse de la marge pour d’autres cadeaux dans l’année.</p>
<h2>Valoriser un fournisseur local</h2>
<p>De nombreux CSE cherchent à privilégier des fournisseurs locaux et indépendants. Commander auprès d’un artisan de la région est une façon concrète de soutenir l’économie locale, et une information que les salariés apprécient. K-Reau imprime et prépare chaque carreau à Mallemort, en Provence.</p>
<h2>Organiser une commande groupée</h2>
<p>Pour un comité, l’organisation compte autant que le cadeau. Voici une méthode simple : fixer le budget par salarié, choisir entre cadeau unique et cadeau au choix, recueillir les choix via un formulaire interne, puis passer une seule commande. Via la page ${`<a class="lien" href="/projet-specifique">projet spécifique</a>`}, nous pouvons organiser la livraison en un seul envoi au siège, ou directement chez chaque salarié.</p>
<h2>Bien communiquer sur le cadeau</h2>
<p>Un cadeau CSE n’a de valeur que s’il est perçu comme tel. Accompagnez-le d’un mot du comité, expliquez pourquoi ce cadeau a été choisi, et remettez-le lors d’un moment collectif quand c’est possible : un petit-déjeuner, une réunion de fin d’année, une fête d’équipe.</p>
<h2>En résumé</h2>
<p>En 2026, un cadeau CSE peut être exonéré de cotisations dans la limite de 200 € par salarié et par an, ou par événement pour les occasions admises par l’URSSAF. Dans ce cadre, un objet personnel et local, comme un carreau illustré, marque davantage les esprits qu’un bon d’achat seul.</p>`,
  produits: ['marseille-vieux-port','marseille-la-major','marseille-velodrome','cote-bleue-carry-le-rouet','montagnes-sainte-victoire','marseille-notre-dame-de-la-garde','chateaux-chambord','montagnes-garlaban'],
  faq: [
   ['Quel montant de cadeau le CSE peut-il offrir sans cotisations en 2026 ?', 'Jusqu’à 200 € par salarié sur l’année civile, soit 5 % du plafond mensuel de la Sécurité sociale. Ce seuil passe à 204 € au 1er janvier 2027.'],
   ['Quels événements permettent de dépasser le seuil URSSAF ?', 'Des événements comme Noël, le mariage, la naissance ou la rentrée scolaire, si le cadeau est lié à l’événement et ne dépasse pas 5 % du plafond pour celui-ci. Vérifiez la liste exacte auprès de l’URSSAF.'],
   ['Quel cadeau CSE original offrir aux salariés ?', 'Un objet personnel et local, comme un carreau illustré de la ville de l’entreprise ou de la ville choisie par chaque salarié.'],
   ['Comment organiser une commande groupée pour le CSE ?', 'Fixez le budget, recueillez les choix des salariés, puis passez une commande unique via la page projet spécifique, avec livraison au siège ou chez chaque salarié.']]
},
{
  slug: 'coffret-cadeau-original',
  titre: 'Coffret cadeau original : composer un coffret qui raconte une histoire',
  metaT: 'Coffret cadeau original et personnalisé à composer | K-Reau',
  metaD: 'Composer un coffret cadeau original : idées de thèmes (Marseille, Provence, bord de mer), conseils de présentation et coffret de 3 carreaux.',
  date: '2026-10-31',
  image: '/img/coffret/coffret-trio.webp',
  motCle: 'coffret cadeau original',
  intro: 'Un coffret cadeau original, ce n’est pas une boîte remplie au hasard. C’est une petite histoire racontée en trois ou quatre objets choisis. Voici comment composer un coffret qui surprend, quel que soit le destinataire.',
  corps: () => `
<h2>Ce qui fait un bon coffret cadeau</h2>
<p>Les coffrets tout faits se ressemblent souvent : un produit vedette, deux ou trois accessoires, beaucoup de papier de calage. Un coffret réussi repose sur un fil conducteur. Il peut s’agir d’une ville, d’une région, d’un souvenir commun ou d’une passion. Chaque élément répond aux autres, et l’ensemble dit quelque chose de la personne qui le reçoit.</p>
<p>Trois critères font la différence : la cohérence du thème, la qualité des objets et le soin de la présentation. Un coffret de trois belles pièces vaut mieux qu’une boîte remplie de petits objets sans lien.</p>
<h2>Des thèmes de coffrets qui fonctionnent</h2>
<p><strong>Le coffret Marseille.</strong> ${PL('marseille-vieux-port','Le Vieux-Port')}, ${PL('marseille-notre-dame-de-la-garde','Notre-Dame de la Garde')} et une calanque comme ${PL('marseille-calanque-sormiou','Sormiou')} : tout Marseille en trois carreaux. On peut y ajouter des navettes ou un savon de Marseille pour un coffret plus gourmand.</p>
<p><strong>Le coffret Provence.</strong> ${PL('montagnes-sainte-victoire','La Sainte-Victoire')}, ${PL('montagnes-mont-ventoux','le Mont Ventoux')} et ${PL('montagnes-garlaban','le Garlaban')} : les grandes montagnes provençales pour un randonneur ou un amoureux de Cézanne et de Pagnol.</p>
<p><strong>Le coffret bord de mer.</strong> ${PL('cote-bleue-port-niolon','Niolon')}, ${PL('cote-bleue-sausset-les-pins','Sausset-les-Pins')} et ${PL('les-embiez','l’île des Embiez')} : un coffret qui sent les vacances, pour une maison de bord de mer ou un nostalgique de la côte.</p>
<p><strong>Le coffret patrimoine.</strong> ${PL('chateaux-chambord','Chambord')}, ${PL('chateaux-chenonceau','Chenonceau')} et ${PL('chateaux-versailles','Versailles')} : les plus beaux châteaux de France, pour un passionné d’histoire.</p>
<p><strong>Le coffret de vie.</strong> Le lieu de naissance, le lieu de rencontre, le lieu où l’on vit aujourd’hui : trois carreaux qui racontent un parcours. C’est le coffret le plus émouvant, idéal pour un anniversaire de mariage.</p>
<h2>Le coffret K-Reau de 3 carreaux</h2>
<p>Notre ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`} permet de choisir librement trois lieux parmi toutes les collections. Il coûte 54,90 € au lieu de 59,70 €, et la livraison est offerte en France. Les trois carreaux arrivent ensemble dans un coffret kraft, calés dans du papier froissé, prêts à être offerts. Des trios déjà composés sont aussi proposés pour gagner du temps.</p>
<h2>Soigner la présentation</h2>
<p>La présentation fait partie du cadeau. Quelques principes simples : une boîte sobre et solide, un calage naturel comme le papier kraft froissé, une carte avec un message personnel, et un ruban si vous remettez le coffret en main propre. Pour un coffret livré à distance, le message cadeau imprimé sur la carte remplace avantageusement le mot manuscrit.</p>
<h2>Compléter le coffret</h2>
<p>Pour aller plus loin, ajoutez un chevalet trépied en bois brut pour chaque carreau : le destinataire pourra exposer ses carreaux immédiatement, sans fixation. Vous pouvez aussi associer le coffret à une spécialité locale, comme des calissons d’Aix pour un coffret Provence ou des navettes pour un coffret Marseille.</p>
<h2>Un coffret pour chaque occasion</h2>
<p>Anniversaire, Noël, fête des mères ou des pères, crémaillère, départ à la retraite, remerciement : le coffret s’adapte à toutes les occasions, car son thème peut toujours être choisi en fonction du destinataire. Pour les entreprises, le coffret est aussi un cadeau client ou salarié apprécié ; pour des quantités importantes, utilisez la page ${`<a class="lien" href="/projet-specifique">projet spécifique</a>`}.</p>
<h2>Les erreurs à éviter</h2>
<p>Le coffret trop chargé est l’erreur la plus fréquente : multiplier les petits objets donne une impression de remplissage plutôt que de soin. Évitez aussi les thèmes trop larges, comme « la France », qui ne racontent rien de précis. Enfin, ne négligez pas la solidité de l’emballage si le coffret doit voyager : la céramique supporte mal les chocs, c’est pourquoi nos carreaux sont calés individuellement dans du papier kraft froissé avant l’expédition.</p>
<h2>Le coffret personnalisé</h2>
<p>Si le lieu qui compte n’existe pas encore dans nos collections, nous pouvons le dessiner. Le ${`<a class="lien" href="/sur-mesure">carreau sur mesure</a>`} se glisse dans un coffret aux côtés de carreaux du catalogue : la maison de famille, entourée de la plage et de la montagne voisines, par exemple.</p>
<h2>En résumé</h2>
<p>Un coffret cadeau original repose sur un thème fort, quelques objets de qualité et une présentation soignée. Avec trois lieux bien choisis, le coffret K-Reau raconte une histoire que le destinataire gardera longtemps sur son étagère.</p>`,
  produits: ['marseille-vieux-port','marseille-notre-dame-de-la-garde','marseille-calanque-sormiou','montagnes-sainte-victoire','cote-bleue-port-niolon','les-embiez','chateaux-chambord','chateaux-chenonceau'],
  faq: [
   ['Comment composer un coffret cadeau original ?', 'Choisissez un fil conducteur, comme une ville, une région ou un souvenir commun, puis trois ou quatre objets de qualité cohérents entre eux, et soignez la présentation.'],
   ['Combien coûte le coffret K-Reau ?', 'Le coffret de 3 carreaux 15 × 15 cm au choix coûte 54,90 € au lieu de 59,70 €, avec la livraison offerte en France (42,90 € en 10 × 10 cm).'],
   ['Peut-on ajouter un message dans le coffret ?', 'Oui, le message cadeau saisi dans le panier est imprimé sur la carte glissée dans le coffret.'],
   ['Quel coffret offrir à un amoureux de Marseille ?', 'Un trio Vieux-Port, Notre-Dame de la Garde et calanque de Sormiou, éventuellement complété de navettes ou d’un savon de Marseille.']]
},
{
  slug: 'cadeau-salaries-noel',
  titre: 'Cadeau de Noël pour les salariés : idées originales et conseils',
  metaT: 'Cadeau de Noël salariés : idées originales et conseils | K-Reau',
  metaD: 'Quel cadeau de Noël offrir à ses salariés ? Idées originales et personnalisées, budget, règles URSSAF 2026 et conseils d’organisation.',
  date: '2026-10-31',
  image: '/img/02_Accueil_et_Lifestyle/quatre-collections.webp',
  motCle: 'cadeau de Noël salariés',
  intro: 'Le cadeau de Noël pour les salariés est un moment fort de la vie d’une équipe. Encore faut-il qu’il soit apprécié. Voici des idées de cadeaux originaux, quelques règles à connaître et nos conseils pour que ce geste compte vraiment.',
  corps: () => `
<h2>Pourquoi offrir un cadeau de Noël à ses équipes</h2>
<p>Le cadeau de fin d’année n’est pas obligatoire, mais il compte. Il marque la reconnaissance du travail accompli, renforce la cohésion et donne aux salariés le sentiment d’appartenir à une entreprise attentive. Dans les petites structures, c’est souvent le dirigeant qui choisit lui-même ; dans les plus grandes, c’est le CSE qui organise.</p>
<h2>Ce que les salariés apprécient vraiment</h2>
<p>Les cadeaux les plus appréciés ont souvent trois points communs : ils sont utiles ou beaux, ils ne ressemblent pas à un objet publicitaire, et ils laissent une part de choix ou de personnalisation. À l’inverse, le mug au logo de l’entreprise ou le gadget électronique bon marché laissent rarement un bon souvenir.</p>
<h2>Nos idées de cadeaux de Noël pour les salariés</h2>
<p><strong>Un lieu de la région.</strong> Pour une équipe marseillaise, un carreau de ${PL('marseille-notre-dame-de-la-garde','la Bonne Mère')}, du ${PL('marseille-vieux-port','Vieux-Port')} ou du ${PL('marseille-le-panier','Panier')} ; pour une équipe aixoise, ${PL('montagnes-sainte-victoire','la Sainte-Victoire')}. Un cadeau qui parle à tous, quel que soit le poste.</p>
<p><strong>Le lieu de chacun.</strong> Proposez à chaque salarié de choisir son propre lieu dans les collections : sa ville d’origine, sa plage, sa montagne. La ${`<a class="lien" href="/carte-cadeau">carte cadeau</a>`} rend ce choix très simple.</p>
<p><strong>Le dessin de l’entreprise.</strong> Pour un anniversaire de l’entreprise ou une année marquante, faites dessiner votre bâtiment ou votre quartier sur un ${`<a class="lien" href="/sur-mesure">carreau sur mesure</a>`}, avec le nom de l’entreprise ou une date en calligraphie.</p>
<p><strong>Le coffret pour les équipes clés.</strong> Pour remercier une équipe projet ou des managers, le ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`} fait un cadeau plus généreux, livré dans un coffret kraft.</p>
<h2>Le budget et les règles URSSAF</h2>
<p>Les cadeaux offerts aux salariés peuvent être exonérés de cotisations sociales sous conditions. En 2026, la tolérance URSSAF s’applique jusqu’à 200 € par salarié sur l’année, soit 5 % du plafond mensuel de la Sécurité sociale, et pour certains événements comme Noël dans la même limite par événement. Ce seuil passe à 204 € en 2027. Un carreau à 19,90 € ou un coffret à 54,90 € restent largement en dessous. Faites valider votre situation par votre expert-comptable.</p>
<h2>Organiser la distribution</h2>
<p>Un cadeau remis au détour d’un couloir perd une partie de son effet. Profitez d’un moment collectif, comme un repas d’équipe, un petit-déjeuner de fin d’année ou une réunion de bilan. Si vos équipes travaillent à distance, faites livrer chaque cadeau directement chez le salarié, avec un message personnalisé de la direction ou du manager.</p>
<h2>Le message qui accompagne le cadeau</h2>
<p>Un mot sincère, même court, change tout : un merci précis pour l’année, une réussite collective à célébrer, un souhait pour l’année suivante. Avec K-Reau, ce message est imprimé sur la carte du coffret. Pour une équipe, un message signé de tous les managers est souvent très apprécié.</p>
<h2>Commander à temps</h2>
<p>Pour une équipe de plus de dix personnes, anticipez : commandez début novembre pour une livraison sereine avant les fêtes. Pour des quantités importantes, une livraison groupée ou un dessin personnalisé, contactez-nous via la page ${`<a class="lien" href="/projet-specifique">projet spécifique</a>`} : nous vous proposons une solution adaptée à votre budget et à vos délais.</p>
<h2>Cadeau unique ou cadeau au choix ?</h2>
<p>Deux approches existent. Le cadeau unique, identique pour tous, crée un sentiment d’équipe : tout le monde repart avec le même carreau de la ville de l’entreprise. Le cadeau au choix, lui, respecte les goûts de chacun : chaque salarié choisit son lieu dans les collections. Pour une petite équipe, la seconde option est souvent plus appréciée ; pour une grande équipe, la première est plus simple à organiser.</p>
<h2>Et pour les nouveaux arrivants ?</h2>
<p>Pensez aussi aux salariés arrivés en cours d’année : un carreau de la ville de l’entreprise leur souhaite la bienvenue tout en les associant à la fête. C’est un petit geste qui renforce leur intégration.</p>
<h2>En résumé</h2>
<p>Un bon cadeau de Noël pour les salariés est personnel, durable et remis avec attention. Un lieu choisi, un mot sincère et un moment partagé suffisent à faire de ce cadeau un vrai témoignage de reconnaissance.</p>`,
  produits: ['marseille-notre-dame-de-la-garde','marseille-vieux-port','marseille-le-panier','montagnes-sainte-victoire','marseille-canebiere','cote-bleue-port-carro','chateaux-azay-le-rideau','montagnes-sainte-baume'],
  faq: [
   ['Quel cadeau de Noël offrir à ses salariés ?', 'Un objet personnel et durable, comme un carreau illustré de la ville de l’entreprise ou du lieu choisi par chaque salarié, remis avec un message sincère.'],
   ['Les cadeaux de Noël aux salariés sont-ils soumis à cotisations ?', 'Ils peuvent être exonérés dans la limite de 200 € par salarié en 2026, ou par événement comme Noël dans la même limite. Vérifiez avec votre expert-comptable.'],
   ['Comment faire un cadeau de Noël à des salariés en télétravail ?', 'Faites livrer le cadeau directement chez chaque salarié, avec un message personnalisé imprimé sur la carte.'],
   ['Quand commander les cadeaux de Noël des salariés ?', 'Début novembre pour une équipe de plus de dix personnes, et plus tôt encore pour un dessin personnalisé ou une livraison groupée.']]
},
{
  slug: 'cadeau-seminaire-evenement-entreprise',
  titre: 'Cadeau de séminaire ou d’événement d’entreprise : des souvenirs qui durent',
  metaT: 'Cadeau séminaire et événement d’entreprise original | K-Reau',
  metaD: 'Séminaire en Provence, convention, inauguration ou salon : des idées de cadeaux d’événement d’entreprise originaux et locaux, loin des goodies jetables.',
  date: '2026-10-31',
  image: '/img/10_Produits_Chateaux/chateaux-chambord.webp',
  motCle: 'cadeau séminaire entreprise',
  intro: 'À la fin d’un séminaire ou d’une convention, les participants repartent souvent avec un sac de goodies vite oubliés. Un cadeau de séminaire réussi, c’est un souvenir du lieu et du moment partagé. Voici comment le choisir.',
  corps: () => `
<h2>Le problème des goodies</h2>
<p>Stylos, tote bags, gourdes, carnets : ces objets promotionnels sont utiles, mais ils se ressemblent tous et s’accumulent dans les placards. Ils coûtent souvent cher en volume pour un impact limité. De plus en plus d’entreprises cherchent une alternative plus durable et plus mémorable, quitte à offrir moins d’objets, mais mieux choisis.</p>
<h2>Offrir le lieu de l’événement</h2>
<p>L’idée la plus forte est de faire repartir chaque participant avec un souvenir du lieu. Un séminaire à Marseille ? Offrez ${PL('marseille-vieux-port','le Vieux-Port')}, ${PL('marseille-mucem','le Mucem')} ou ${PL('marseille-fort-saint-jean','le Fort Saint-Jean')}. Un événement à Aix-en-Provence ? ${PL('montagnes-sainte-victoire','La Sainte-Victoire')}. Une convention dans un château de la Loire ? ${PL('chateaux-chambord','Chambord')}, ${PL('chateaux-amboise','Amboise')} ou ${PL('chateaux-chenonceau','Chenonceau')}. Une sortie en mer sur la Côte Bleue ? ${PL('cote-bleue-port-niolon','Niolon')} ou ${PL('cote-bleue-carry-le-rouet','Carry-le-Rouet')}.</p>
<p>Le participant garde ainsi une trace concrète de l’événement, liée à un lieu plutôt qu’à un logo. Et chaque fois qu’il regardera le carreau sur son bureau, il repensera au séminaire.</p>
<h2>Le lieu exact, dessiné sur mesure</h2>
<p>Votre événement se tient dans un domaine, une bastide, un hôtel ou un lieu qui n’existe pas dans nos collections ? Nous pouvons le dessiner. Le ${`<a class="lien" href="/sur-mesure">carreau sur mesure</a>`} reproduit le lieu au trait, avec en calligraphie le nom de l’événement, du lieu ou la date. C’est un cadeau unique, que les participants ne trouveront nulle part ailleurs.</p>
<h2>Un cadeau pour les intervenants et les partenaires</h2>
<p>Les intervenants, les organisateurs et les partenaires d’un événement méritent une attention particulière. Un ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`}, avec un message de remerciement imprimé sur la carte, est une façon élégante de leur dire merci. On peut y réunir le lieu de l’événement, la ville et un paysage de la région.</p>
<h2>Logistique : anticiper et simplifier</h2>
<p>Pour un événement, les quantités et les délais comptent. Comptez au moins trois à quatre semaines pour un dessin sur mesure produit en série, et prévoyez quelques exemplaires de plus pour les participants de dernière minute. Indiquez-nous si vous souhaitez une livraison groupée sur le lieu de l’événement ou au siège de l’entreprise. Toutes ces informations se renseignent sur la page ${`<a class="lien" href="/projet-specifique">projet spécifique</a>`}.</p>
<h2>Présenter le cadeau au bon moment</h2>
<p>Le moment de la remise compte autant que l’objet. Le cadeau peut être posé à la place de chaque participant lors du dîner de clôture, remis en fin de journée avec un mot de l’organisateur, ou envoyé quelques jours après l’événement, accompagné des photos du séminaire. Cette dernière option prolonge l’expérience et rappelle l’événement une fois de retour au bureau.</p>
<h2>Un cadeau responsable</h2>
<p>Offrir moins, mais mieux : c’est la logique d’un cadeau responsable. Un objet durable, préparé par un artisan local, sans plastique ni gadget électronique, s’inscrit dans une démarche de responsabilité sociétale que de plus en plus de participants remarquent. C’est aussi un argument pour valoriser votre événement auprès de vos équipes.</p>
<h2>Associer le cadeau au programme</h2>
<p>Le cadeau peut aussi s’intégrer au programme de l’événement. Une visite du Mucem lors d’un séminaire à Marseille, une randonnée au pied de la Sainte-Victoire, une sortie en bateau vers les calanques : offrir ensuite le carreau du lieu visité prolonge l’expérience collective. Le cadeau devient le souvenir d’un moment vécu ensemble, et non un simple objet remis en fin de journée.</p>
<h2>Les salons professionnels</h2>
<p>Sur un salon, un carreau illustré peut aussi servir de cadeau pour vos meilleurs prospects ou clients, plutôt que de distribuer des centaines de goodies. Quelques exemplaires bien ciblés valent mieux qu’un panier rempli d’objets que personne ne garde.</p>
<h2>En résumé</h2>
<p>Un cadeau de séminaire réussi est un souvenir du lieu et du moment, pas un objet publicitaire. Un carreau dessiné au trait, du lieu de l’événement ou de la région, offre aux participants un souvenir durable et élégant de votre événement.</p>`,
  produits: ['marseille-vieux-port','marseille-mucem','marseille-fort-saint-jean','montagnes-sainte-victoire','chateaux-chambord','chateaux-amboise','cote-bleue-port-niolon','cote-bleue-carry-le-rouet'],
  faq: [
   ['Quel cadeau offrir aux participants d’un séminaire ?', 'Un souvenir du lieu de l’événement, comme un carreau illustré de la ville ou du site du séminaire, plutôt que des goodies vite oubliés.'],
   ['Peut-on faire dessiner le lieu exact d’un événement ?', 'Oui, avec le carreau sur mesure : le domaine, l’hôtel ou le lieu de l’événement est dessiné au trait, avec le nom ou la date en calligraphie.'],
   ['Quel délai prévoir pour des cadeaux de séminaire personnalisés ?', 'Au moins trois à quatre semaines pour un dessin sur mesure produit en série, avec quelques exemplaires de plus pour les imprévus.'],
   ['Comment remercier les intervenants d’un événement ?', 'Avec un coffret de trois carreaux réunissant le lieu de l’événement, la ville et un paysage de la région, accompagné d’un message de remerciement.']]
},
{
  slug: 'idee-cadeau-moins-de-30-euros',
  titre: 'Idée cadeau à moins de 30 euros : 12 cadeaux originaux qui font plaisir',
  metaT: 'Idée cadeau à moins de 30 € : 12 cadeaux originaux | K-Reau',
  metaD: '12 idées de cadeaux originaux à moins de 30 € pour un anniversaire, un Secret Santa, un collègue ou un remerciement : déco, souvenirs, personnalisé.',
  date: '2026-10-31',
  image: '/img/03_Produits_Marseille/marseille-le-panier.webp',
  motCle: 'idée cadeau moins de 30 euros',
  intro: 'Un petit budget n’empêche pas de faire un beau cadeau. Pour un Secret Santa, un collègue, une amie ou un remerciement, voici douze idées de cadeau à moins de 30 euros, originales et faciles à trouver.',
  corps: () => `
<h2>Un petit budget, un vrai cadeau</h2>
<p>Le prix d’un cadeau compte beaucoup moins que l’attention qu’il montre. Un objet choisi en pensant à la personne, même modeste, fait plus d’effet qu’un cadeau coûteux mais impersonnel. Avec 30 €, on peut trouver des objets beaux, durables et parfois même personnalisés.</p>
<h2>Les cadeaux déco</h2>
<p><strong>1. Un carreau illustré de son lieu préféré.</strong> À 19,90 €, un carreau en céramique qui représente sa ville, sa plage ou sa montagne : ${PL('marseille-vieux-port','le Vieux-Port')}, ${PL('cote-bleue-sausset-les-pins','Sausset-les-Pins')}, ${PL('montagnes-sainte-victoire','la Sainte-Victoire')}… Avec un chevalet en bois à 2,90 €, le cadeau reste sous 23 €.</p>
<p><strong>2. Une bougie artisanale.</strong> Choisissez une bougie en cire végétale, fabriquée par un artisan local, au parfum de figue ou de lavande.</p>
<p><strong>3. Une plante en pot.</strong> Un petit olivier, une plante grasse ou un pot d’herbes aromatiques : vivant, décoratif et très abordable.</p>
<p><strong>4. Un vase ou un bol en céramique.</strong> Les potiers locaux proposent souvent de petites pièces uniques à des prix raisonnables.</p>
<h2>Les cadeaux souvenirs</h2>
<p><strong>5. Le lieu de leur enfance.</strong> Pour une personne qui a quitté sa région, un carreau de sa ville natale ou de la plage de ses étés a une valeur bien supérieure à son prix. Pensez au ${PL('marseille-le-panier','Panier')}, à ${PL('cote-bleue-port-carro','Carro')} ou au ${PL('montagnes-garlaban','Garlaban')}.</p>
<p><strong>6. Un livre lié à un lieu.</strong> Un roman qui se passe dans sa ville préférée, un guide de randonnée de sa région ou un livre de photos.</p>
<p><strong>7. Un souvenir de voyage.</strong> Pour un ami qui revient des châteaux de la Loire, un carreau de ${PL('chateaux-chenonceau','Chenonceau')} ou de ${PL('chateaux-chambord','Chambord')} prolonge le voyage.</p>
<h2>Les cadeaux gourmands</h2>
<p><strong>8. Une huile d’olive de moulin.</strong> Une petite bouteille d’huile d’olive provençale, à offrir avec des herbes de Provence.</p>
<p><strong>9. Des douceurs régionales.</strong> Calissons d’Aix, navettes de Marseille ou nougat : des spécialités qui voyagent bien.</p>
<p><strong>10. Un café ou un thé de torréfacteur.</strong> Un paquet de café d’un torréfacteur local, à accompagner d’une jolie tasse.</p>
<h2>Les cadeaux d’expérience</h2>
<p><strong>11. Une carte cadeau.</strong> La ${`<a class="lien" href="/carte-cadeau">carte cadeau K-Reau</a>`} de 25 € laisse au destinataire le plaisir de choisir son lieu. Le code est envoyé dès le paiement : parfait pour un cadeau de dernière minute.</p>
<p><strong>12. Une sortie à partager.</strong> Une visite de musée, un cours d’initiation ou une entrée dans un lieu que la personne rêve de découvrir.</p>
<h2>Nos conseils pour un cadeau réussi à petit prix</h2>
<p><strong>Personnalisez.</strong> Un objet lié à la personne, comme sa ville ou sa passion, compense largement un budget serré. <strong>Soignez l’emballage.</strong> Un papier kraft, un ruban et un mot manuscrit valorisent le cadeau. <strong>Privilégiez l’artisanat.</strong> Un objet fait par un artisan a plus de charme qu’un produit de grande série au même prix.</p>
<h2>Combiner plusieurs petits cadeaux</h2>
<p>Avec 30 €, on peut aussi composer un petit assortiment cohérent : un carreau de sa ville à 19,90 €, un chevalet en bois à 2,90 € et quelques navettes ou une petite bouteille d’huile d’olive. Réunis dans un sachet en kraft avec un ruban, ces trois éléments forment un mini coffret qui paraît bien plus généreux que son prix. L’essentiel est de garder un thème commun, comme une ville ou une région.</p>
<h2>Pour un Secret Santa ou un cadeau entre collègues</h2>
<p>Dans un Secret Santa au bureau, le budget est souvent fixé entre 15 et 30 €. Un carreau du lieu où se trouve l’entreprise, ou de la ville d’origine du collègue, fait toujours son effet : c’est original, personnel, et cela trouve facilement sa place sur un bureau.</p>
<h2>En résumé</h2>
<p>Avec moins de 30 €, misez sur un objet personnel, durable et bien présenté. Un carreau illustré d’un lieu qui compte, posé sur son chevalet en bois, est un cadeau original qui fait plaisir bien au-delà de son prix.</p>`,
  produits: ['marseille-vieux-port','cote-bleue-sausset-les-pins','montagnes-sainte-victoire','marseille-le-panier','cote-bleue-port-carro','montagnes-garlaban','chateaux-chenonceau','chateaux-chambord'],
  faq: [
   ['Quel cadeau original offrir pour moins de 30 euros ?', 'Un objet personnel et durable, comme un carreau illustré du lieu préféré de la personne à 19,90 €, une bougie artisanale ou des spécialités régionales.'],
   ['Quel cadeau pour un Secret Santa entre collègues ?', 'Un carreau de la ville de l’entreprise ou de la ville d’origine du collègue : original, personnel et facile à exposer sur un bureau.'],
   ['Quel cadeau de dernière minute à petit prix ?', 'Une carte cadeau K-Reau de 25 € : le code est envoyé dès le paiement et le destinataire choisit son lieu.'],
   ['Comment rendre un petit cadeau plus personnel ?', 'Choisissez un objet lié à la personne, soignez l’emballage et ajoutez toujours un mot écrit pour elle.']]
},
{
  slug: 'cadeau-remerciement-original',
  titre: 'Cadeau de remerciement original : dire merci avec un objet qui dure',
  metaT: 'Cadeau de remerciement original : idées pour dire merci | K-Reau',
  metaD: 'Remercier un hôte, une maîtresse, un collègue ou un voisin : idées de cadeau de remerciement original et durable, et conseils pour le petit mot.',
  date: '2026-10-31',
  image: '/img/09_Produits_Montagnes/montagnes-sainte-baume.webp',
  motCle: 'cadeau de remerciement original',
  intro: 'Un hôte qui vous a reçu tout un été, une maîtresse en fin d’année, un collègue qui vous a aidé, un voisin toujours présent : certaines personnes méritent plus qu’un simple merci. Voici nos idées de cadeau de remerciement original.',
  corps: () => `
<h2>Ce qui fait un bon cadeau de remerciement</h2>
<p>Un cadeau de remerciement n’a pas besoin d’être cher. Il doit surtout montrer que vous avez remarqué ce que la personne a fait pour vous. Le plus touchant est souvent un objet en lien avec le moment partagé : le lieu où vous avez été reçu, la ville où vous avez travaillé ensemble, un souvenir commun.</p>
<h2>Remercier des hôtes</h2>
<p>Après un séjour chez des amis, dans une maison de vacances ou chez la famille, offrez un souvenir du lieu. Vous avez passé l’été à ${PL('cote-bleue-sausset-les-pins','Sausset-les-Pins')}, à ${PL('cote-bleue-carry-le-rouet','Carry-le-Rouet')} (voir notre guide <a class="lien" href="/guides/que-faire-a-carry-le-rouet">que faire à Carry-le-Rouet</a>) ou au pied de ${PL('montagnes-sainte-victoire','la Sainte-Victoire')} ? Un carreau de ce lieu, posé dans leur maison, leur rappellera votre séjour. Pour aller plus loin, faites dessiner leur maison avec le ${`<a class="lien" href="/sur-mesure">carreau sur mesure</a>`} : le remerciement le plus personnel qui soit.</p>
<h2>Remercier une maîtresse ou une nounou</h2>
<p>En fin d’année scolaire, les cadeaux collectifs se multiplient. Un carreau de la ville ou du village de l’école, avec un message des enfants imprimé sur la carte, change des tasses et des bougies. Pour une nounou qui a gardé votre enfant pendant plusieurs années, un dessin sur mesure de la maison où il a grandi est un souvenir précieux.</p>
<h2>Remercier un collègue</h2>
<p>Un collègue qui vous a aidé sur un projet difficile, un mentor, un manager qui part : un carreau de la ville de l’entreprise, posé sur son bureau, rappelle les moments partagés. Pour un départ, pensez au lieu où la personne va s’installer, comme ${PL('cote-bleue-port-carro','Carro')} pour un futur retraité du bord de mer ou ${PL('montagnes-mont-ventoux','le Mont Ventoux')} pour un cycliste.</p>
<h2>Remercier un professionnel</h2>
<p>Un médecin, un artisan qui a rénové votre maison, un avocat, un agent immobilier qui vous a trouvé le bien idéal : ces professionnels apprécient souvent un geste sincère. Un carreau de leur ville ou de leur quartier, offert avec un mot, est un remerciement élégant qui trouve facilement sa place dans un cabinet ou un bureau.</p>
<h2>Remercier des voisins</h2>
<p>Les voisins qui arrosent vos plantes, gardent vos clés ou récupèrent vos colis méritent aussi un merci. Un carreau du quartier ou de la rue, comme ${PL('marseille-le-panier','le Panier')} ou ${PL('marseille-vallon-des-auffes','le Vallon des Auffes')} pour des voisins marseillais, est un clin d’œil qui leur fera plaisir.</p>
<h2>Le mot qui accompagne le cadeau</h2>
<p>Dans un cadeau de remerciement, le message compte autant que l’objet. Soyez précis : plutôt que « merci pour tout », écrivez ce que la personne a fait et ce que cela a changé pour vous. Quelques lignes sincères suffisent. Avec K-Reau, votre message est imprimé sur la carte glissée dans le coffret, ce qui est pratique si vous faites livrer le cadeau directement.</p>
<h2>Faire livrer son remerciement</h2>
<p>Vous ne pouvez pas remettre le cadeau en main propre ? Indiquez l’adresse de la personne lors du paiement. Le carreau arrive dans son coffret kraft, avec votre message, prêt à être ouvert. C’est une belle surprise, surtout lorsque le remerciement arrive quelques jours après un séjour ou un service rendu.</p>
<h2>Le bon moment pour dire merci</h2>
<p>Un remerciement n’a pas besoin d’attendre une occasion. Il est même souvent plus touchant lorsqu’il arrive sans raison apparente, quelques jours après un service rendu ou un séjour. Ne tardez pas trop pour autant : un cadeau envoyé dans les deux à trois semaines garde tout son sens, alors qu’un remerciement reçu des mois plus tard peut sembler tardif.</p>
<h2>Pour remercier plusieurs personnes</h2>
<p>Une équipe de bénévoles, les membres d’une association, toute une équipe projet ? Commandez plusieurs carreaux du même lieu, ou laissez chacun choisir le sien avec une ${`<a class="lien" href="/carte-cadeau">carte cadeau</a>`}. Pour des quantités plus importantes, la page ${`<a class="lien" href="/projet-specifique">projet spécifique</a>`} vous permet de demander une proposition.</p>
<h2>En résumé</h2>
<p>Un cadeau de remerciement original est un objet lié au moment partagé, accompagné d’un message sincère et précis. Un carreau du lieu où tout s’est passé est une façon élégante et durable de dire merci.</p>`,
  produits: ['cote-bleue-sausset-les-pins','cote-bleue-carry-le-rouet','montagnes-sainte-victoire','cote-bleue-port-carro','montagnes-mont-ventoux','marseille-le-panier','marseille-vallon-des-auffes','montagnes-sainte-baume'],
  faq: [
   ['Quel cadeau offrir pour remercier quelqu’un ?', 'Un objet lié au moment partagé, comme un carreau du lieu où vous avez été reçu ou de la ville où vous avez travaillé ensemble, avec un message sincère.'],
   ['Quel cadeau pour remercier des hôtes après un séjour ?', 'Un souvenir du lieu de vacances ou un dessin de leur maison sur un carreau sur mesure, à poser chez eux.'],
   ['Quel cadeau de fin d’année pour une maîtresse ?', 'Un carreau de la ville ou du village de l’école, avec un message des enfants imprimé sur la carte du coffret.'],
   ['Comment écrire un mot de remerciement ?', 'Soyez précis : dites ce que la personne a fait et ce que cela a changé pour vous, en quelques lignes sincères.']]
},
{
  slug: 'cadeau-anniversaire-original-personnalise',
  titre: 'Cadeau d’anniversaire original et personnalisé : offrir un souvenir',
  metaT: 'Cadeau d’anniversaire original et personnalisé | K-Reau',
  metaD: 'Idées de cadeau d’anniversaire original et personnalisé : lieu de naissance, lieu de rencontre ou maison de famille dessinés sur un carreau.',
  date: '2026-10-31',
  image: '/img/sur-mesure/photo-vers-carreau.webp',
  motCle: 'cadeau anniversaire original',
  intro: 'Trouver un cadeau d’anniversaire original devient vite un casse-tête, surtout pour ceux qui ont déjà tout. La solution : offrir un souvenir plutôt qu’un objet. Voici nos idées de cadeaux d’anniversaire personnalisés, pour tous les âges.',
  corps: () => `
<h2>Offrir un souvenir plutôt qu’un objet</h2>
<p>Les objets s’accumulent, les souvenirs restent. Un cadeau d’anniversaire qui évoque un lieu, une période de vie ou un moment partagé touche bien plus qu’un gadget à la mode. C’est particulièrement vrai pour les anniversaires qui comptent, les 30, 40, 50 ou 60 ans, où l’on aime regarder le chemin parcouru.</p>
<h2>Le lieu de naissance</h2>
<p>Pour un anniversaire marquant, offrez le lieu où tout a commencé : la ville natale, le village d’enfance, le quartier où la personne a grandi. Un Marseillais sera touché par ${PL('marseille-notre-dame-de-la-garde','la Bonne Mère')} ou ${PL('marseille-le-panier','le Panier')}, un enfant d’Aubagne par ${PL('montagnes-garlaban','le Garlaban')}, une amoureuse de la mer par ${PL('cote-bleue-port-niolon','Niolon')}.</p>
<h2>Le lieu de rencontre</h2>
<p>Pour l’anniversaire de votre conjoint, offrez le lieu où vous vous êtes rencontrés : une plage, une calanque comme ${PL('marseille-calanque-sormiou','Sormiou')}, une ville de vacances, un château visité ensemble comme ${PL('chateaux-chenonceau','Chenonceau')}. Un cadeau romantique, sans être convenu.</p>
<h2>La maison de famille</h2>
<p>Pour l’anniversaire d’un parent ou d’un grand-parent, rien ne touche autant que la maison de famille. Avec le ${`<a class="lien" href="/sur-mesure">carreau sur mesure</a>`}, nous la dessinons au trait d’après une photo, avec le nom de la maison ou de la famille en calligraphie. Le dessin vous est soumis avant impression. Un cadeau qui se transmet ensuite de génération en génération.</p>
<h2>Le coffret d’une vie</h2>
<p>Pour un anniversaire rond, composez un ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`} qui raconte un parcours : le lieu de naissance, le lieu de vie actuel et le lieu rêvé ou le lieu des vacances. Les trois carreaux arrivent ensemble, dans un coffret kraft, avec votre message imprimé sur la carte.</p>
<h2>Idées par destinataire</h2>
<p><strong>Pour elle.</strong> Le lieu d’un voyage marquant, la plage de son enfance, ou un carreau sur mesure à partir d’un dessin de ses enfants.</p>
<p><strong>Pour lui.</strong> Le stade de son club, comme ${PL('marseille-velodrome','le Vélodrome')}, une montagne gravie à vélo ou à pied, ou le port où il pêche.</p>
<p><strong>Pour ses parents.</strong> La maison de famille, le village de leurs racines, ou le lieu de leur mariage.</p>
<p><strong>Pour un ami.</strong> La ville où vous avez fait vos études ensemble, le lieu d’un week-end mémorable, ou sa nouvelle ville s’il vient de déménager.</p>
<h2>Pour un anniversaire de mariage</h2>
<p>Les anniversaires de mariage portent des noms traditionnels, comme les noces de coton, de cuir ou de porcelaine. Les noces de porcelaine, pour vingt ans de mariage, se prêtent particulièrement bien à un cadeau en céramique. Un coffret réunissant le lieu de la rencontre, le lieu du mariage et la maison du couple raconte ces vingt années mieux que n’importe quel bijou.</p>
<h2>Pour un enfant ou un adolescent</h2>
<p>Les plus jeunes apprécient aussi les souvenirs de lieux : la plage des vacances en famille, la ville des grands-parents, ou un dessin qu’ils ont réalisé eux-mêmes, reproduit sur un carreau. C’est un premier objet de décoration pour leur chambre, qu’ils garderont en grandissant.</p>
<h2>Accompagner le cadeau</h2>
<p>Un cadeau d’anniversaire personnalisé gagne à être accompagné d’un mot qui explique le choix : « le port où l’on a passé tous nos étés », « la ville où l’on s’est rencontrés ». Ce message, imprimé sur la carte du coffret, donne tout son sens au cadeau. Ajoutez un chevalet en bois pour que le carreau soit exposé dès l’ouverture.</p>
<h2>Commander à temps</h2>
<p>Pour un carreau du catalogue, comptez 5 à 7 jours d’expédition. Pour un carreau sur mesure, prévoyez au moins trois semaines : le dessin est envoyé sous cinq jours ouvrés, puis imprimé et expédié après votre validation. Si la date approche, la ${`<a class="lien" href="/carte-cadeau">carte cadeau</a>`} est envoyée immédiatement.</p>
<h2>En résumé</h2>
<p>Un cadeau d’anniversaire original raconte un souvenir : un lieu de naissance, de rencontre ou de famille. Dessiné au trait et imprimé sur céramique, il devient un objet que l’on garde toute sa vie.</p>`,
  produits: ['marseille-notre-dame-de-la-garde','marseille-le-panier','montagnes-garlaban','cote-bleue-port-niolon','marseille-calanque-sormiou','chateaux-chenonceau','marseille-velodrome','montagnes-mont-ventoux'],
  faq: [
   ['Quel cadeau d’anniversaire original offrir ?', 'Un souvenir plutôt qu’un objet : le lieu de naissance, de rencontre ou la maison de famille dessinés sur un carreau en céramique.'],
   ['Quel cadeau pour les 50 ou 60 ans ?', 'Un coffret de trois carreaux qui raconte un parcours : lieu de naissance, lieu de vie et lieu des vacances.'],
   ['Quel cadeau d’anniversaire personnalisé pour ses parents ?', 'Leur maison de famille dessinée au trait sur un carreau sur mesure, avec le nom de la maison en calligraphie.'],
   ['Combien de temps pour un cadeau d’anniversaire personnalisé ?', 'Au moins trois semaines pour un carreau sur mesure. Pour un cadeau immédiat, la carte cadeau est envoyée dès le paiement.']]
},
{
  slug: 'cadeau-bienvenue-nouveaux-collaborateurs',
  titre: 'Cadeau de bienvenue pour les nouveaux collaborateurs : réussir l’accueil',
  metaT: 'Cadeau de bienvenue nouveaux collaborateurs : idées d’onboarding | K-Reau',
  metaD: 'Welcome pack, kit d’arrivée : nos idées pour accueillir un nouveau collaborateur avec un cadeau original, local et durable dès son premier jour.',
  date: '2026-10-31',
  image: '/img/03_Produits_Marseille/marseille-tour-cma-cgm.webp',
  motCle: 'cadeau de bienvenue nouveau collaborateur',
  intro: 'Le premier jour dans une nouvelle entreprise laisse une impression durable. Un cadeau de bienvenue bien pensé montre au nouveau collaborateur qu’il était attendu. Voici comment composer un accueil réussi.',
  corps: () => `
<h2>Pourquoi soigner l’accueil</h2>
<p>L’intégration d’un nouveau collaborateur, souvent appelée onboarding, joue un rôle important dans son engagement. Un accueil désorganisé donne une mauvaise image de l’entreprise ; un accueil soigné rassure et donne envie de s’investir. Le cadeau de bienvenue n’en est qu’une partie, mais c’est celle dont on se souvient.</p>
<h2>Le classique welcome pack</h2>
<p>Beaucoup d’entreprises offrent un kit de bienvenue : carnet, stylo, gourde, tote bag aux couleurs de la marque. Ces objets sont utiles, mais très semblables d’une entreprise à l’autre. Pour marquer davantage, ajoutez un objet plus personnel, qui ne ressemble pas à un goodie.</p>
<h2>Souhaiter la bienvenue dans une ville</h2>
<p>Pour un collaborateur qui arrive d’une autre région, le cadeau de bienvenue peut aussi souhaiter la bienvenue dans la ville. Un carreau du ${PL('marseille-vieux-port','Vieux-Port')}, de ${PL('marseille-notre-dame-de-la-garde','Notre-Dame de la Garde')} ou du ${PL('marseille-le-panier','Panier')} pour une entreprise marseillaise, de ${PL('montagnes-sainte-victoire','la Sainte-Victoire')} pour une entreprise aixoise : c’est une manière chaleureuse de lui faire découvrir son nouveau cadre de vie.</p>
<p>Pour une entreprise installée près des docks de la Joliette, ${PL('marseille-tour-cma-cgm','la tour CMA CGM')} ou ${PL('marseille-mucem','le Mucem')} rappellent le quartier où le collaborateur va travailler chaque jour.</p>
<h2>Un objet pour personnaliser son bureau</h2>
<p>Un carreau illustré posé sur un chevalet en bois trouve naturellement sa place sur un bureau. Il permet au nouveau collaborateur de s’approprier son espace dès le premier jour. C’est un détail, mais il contribue à se sentir chez soi.</p>
<h2>Un accueil aux couleurs de l’entreprise</h2>
<p>Pour aller plus loin, faites dessiner votre bâtiment ou votre siège social avec le ${`<a class="lien" href="/sur-mesure">carreau sur mesure</a>`}, avec le nom de l’entreprise en calligraphie. Offert à chaque nouvel arrivant, il devient un symbole d’appartenance, discret et élégant. Pour une production régulière, la page ${`<a class="lien" href="/projet-specifique">projet spécifique</a>`} permet d’organiser une commande en plusieurs exemplaires.</p>
<h2>Le mot d’accueil</h2>
<p>Le cadeau doit être accompagné d’un mot de bienvenue, idéalement signé du manager et de l’équipe. Quelques lignes suffisent : la joie de l’accueillir, ce que l’équipe attend de travailler avec lui, un conseil pour ses premiers jours. Ce message, imprimé sur la carte du coffret ou écrit à la main, donne tout son sens au cadeau.</p>
<h2>Les autres éléments d’un bon accueil</h2>
<p>Un cadeau ne remplace pas une bonne organisation. Préparez le poste de travail et les accès informatiques avant l’arrivée, prévoyez un déjeuner d’équipe le premier jour, désignez un parrain ou une marraine, et planifiez des points réguliers les premières semaines. Le cadeau vient alors couronner un accueil déjà soigné.</p>
<h2>Accueillir à distance</h2>
<p>Pour un collaborateur en télétravail, le cadeau de bienvenue est encore plus important : c’est souvent le premier contact physique avec l’entreprise. Faites-le livrer chez lui avant son premier jour, avec le mot de l’équipe. Le carreau arrive dans son coffret kraft, prêt à être ouvert.</p>
<h2>Un cadeau qui facilite les premiers échanges</h2>
<p>Un objet posé sur le bureau d’un nouvel arrivant devient souvent un sujet de conversation. « Tu connais le Panier ? », « Tu es déjà monté à la Bonne Mère ? » : ces questions simples facilitent les premiers échanges avec les collègues. Le cadeau de bienvenue joue alors un rôle bien au-delà de l’objet lui-même, en aidant le nouveau collaborateur à créer du lien dès ses premiers jours.</p>
<h2>Budget et fiscalité</h2>
<p>Un carreau coûte 19,90 €, un coffret de trois carreaux 54,90 €. Les cadeaux offerts aux salariés peuvent bénéficier d’une exonération de cotisations sous conditions, dans la limite de 200 € par salarié et par an en 2026. Vérifiez les règles applicables à votre entreprise auprès de votre expert-comptable.</p>
<h2>En résumé</h2>
<p>Un bon cadeau de bienvenue est personnel, utile pour s’approprier son espace et accompagné d’un mot sincère. Un carreau de la ville ou du bâtiment de l’entreprise est une façon originale de dire au nouveau collaborateur : bienvenue chez nous.</p>`,
  produits: ['marseille-vieux-port','marseille-notre-dame-de-la-garde','marseille-le-panier','montagnes-sainte-victoire','marseille-tour-cma-cgm','marseille-mucem','marseille-canebiere','marseille-cite-radieuse'],
  faq: [
   ['Quel cadeau de bienvenue offrir à un nouveau collaborateur ?', 'Un objet personnel qui l’aide à s’approprier son bureau, comme un carreau illustré de la ville de l’entreprise, accompagné d’un mot de l’équipe.'],
   ['Que mettre dans un welcome pack original ?', 'En plus des classiques, un objet plus personnel comme un carreau de la ville ou du bâtiment de l’entreprise, et un mot de bienvenue signé de l’équipe.'],
   ['Comment accueillir un collaborateur en télétravail ?', 'Faites livrer le cadeau de bienvenue chez lui avant son premier jour, avec un message de l’équipe.'],
   ['Peut-on personnaliser un cadeau de bienvenue au nom de l’entreprise ?', 'Oui, avec un carreau sur mesure représentant votre bâtiment ou votre siège, avec le nom de l’entreprise en calligraphie.']]
},
{
  slug: 'plus-beaux-villages-du-luberon',
  titre: 'Les plus beaux villages du Luberon : Gordes, Lourmarin, Lacoste et les autres',
  metaT: 'Plus beaux villages du Luberon : carte, Gordes, Lourmarin | K-Reau',
  metaD: 'Gordes, élu plus beau village du monde, Lourmarin, Lacoste, Ansouis, Cucuron, L’Isle-sur-la-Sorgue : les plus beaux villages du Luberon et nos conseils.',
  date: '2026-11-05',
  image: '/img/12_Produits_Luberon/luberon-gordes.webp',
  intro: 'Villages perchés sur leur rocher, falaises d’ocre, bassins ombragés de platanes et rivières d’une clarté étonnante : le Luberon concentre quelques-uns des plus beaux paysages de Provence. Voici les villages à ne pas manquer, de Gordes aux bords de la Durance, racontés par un atelier installé juste en face, à Mallemort.',
  corps: () => `
<h2>Gordes, la carte postale du Luberon</h2>
<p>Accroché à un éperon des monts de Vaucluse, face à la vallée et au Luberon, ${PL('luberon-gordes','Gordes')} empile ses maisons de pierre sèche autour de son château et de son église. Le château, partiellement reconstruit dans le style Renaissance en 1525, accueille aujourd’hui des expositions. Labellisé Plus Beaux Villages de France, Gordes a aussi été classé « plus beau village du monde » par le magazine américain Travel + Leisure en 2023 : c’est le village le plus photographié de la région.</p>
<p>Juste à côté, le village des Bories réunit des cabanes de pierre sèche devenues musée, et l’abbaye cistercienne de Sénanque, fondée en 1148, forme avec ses champs de lavande l’autre image incontournable du Luberon.</p>
<h2>La carte des plus beaux villages du Luberon</h2>
<p>Pour situer les villages les uns par rapport aux autres et préparer votre itinéraire, ouvrez notre <a class="lien" href="/carte-des-lieux">carte des lieux</a> : Gordes, Lourmarin, Lacoste, Ansouis, Cucuron, Mallemort et les autres villages du Luberon y sont placés, chacun avec son carreau illustré.</p>
<h2>Lourmarin, le village de Camus</h2>
<p>Au pied du versant sud, ${PL('luberon-lourmarin','Lourmarin')} se reconnaît à son château Renaissance posé à l’écart du village, entre cyprès et oliviers. L’écrivain Albert Camus y a vécu ses dernières années et repose au cimetière du village. Ruelles animées, terrasses et galeries d’art en font l’un des villages les plus vivants du Luberon.</p>
<h2>Lacoste, le village du marquis de Sade</h2>
<p>Face à Bonnieux, ${PL('luberon-lacoste','Lacoste')} grimpe jusqu’aux ruines du château qui appartint au marquis de Sade, en partie restauré par le couturier Pierre Cardin. Calades pavées, murets de pierre sèche et anciennes carrières : c’est l’un des villages perchés les plus authentiques, et souvent l’un des plus calmes.</p>
<h2>Ansouis et Cucuron, côté Pays d’Aigues</h2>
<p>Au sud du massif, ${PL('luberon-ansouis','Ansouis')}, lui aussi parmi les Plus Beaux Villages de France, s’enroule autour d’un château qui domine la vallée d’Aigues depuis le Moyen Âge. Tout près, ${PL('luberon-cucuron','Cucuron')} est célèbre pour son bassin de l’Étang, creusé au XVe siècle et bordé de platanes centenaires, où ont été tournées des scènes du film Le Hussard sur le toit.</p>
<h2>Rustrel et le Colorado provençal</h2>
<p>Au nord-est d’Apt, ${PL('luberon-rustrel','le Colorado provençal de Rustrel')} est un ancien site d’extraction d’ocre. Falaises rouges et jaunes, cheminées de fée et sables colorés se découvrent par des sentiers balisés. Avec les ocres de Roussillon, c’est le paysage le plus surprenant du Luberon.</p>
<h2>L’Isle-sur-la-Sorgue et Fontaine-de-Vaucluse, au fil de la Sorgue</h2>
<p>Surnommée la Venise comtadine, ${PL('luberon-l-isle-sur-la-sorgue','L’Isle-sur-la-Sorgue')} est entourée par les bras de la Sorgue, où tournent encore de vieilles roues à aubes. La ville est réputée pour ses antiquaires et ses brocantes. En remontant la rivière, on arrive à ${PL('luberon-fontaine-de-vaucluse','Fontaine-de-Vaucluse')}, où la Sorgue jaillit d’une grotte au pied d’une immense falaise. Le poète Pétrarque y a vécu au XIVe siècle.</p>
<h2>Mallemort, au bord de la Durance</h2>
<p>De l’autre côté de la Durance, face au Luberon, ${PL('luberon-mallemort','Mallemort')} garde son pont suspendu du XIXe siècle, son clocher et les vestiges de son château. C’est là que nous dessinons et imprimons nos carreaux : un point de départ idéal pour rayonner dans tout le Luberon.</p>
<h2>Visiter le Luberon : nos conseils</h2>
<p>Le printemps et le début de l’automne sont les plus belles saisons : lumière douce, moins de monde, villages animés sans être saturés. Les lavandes fleurissent en général de mi-juin à mi-juillet. En été, visitez les villages perchés tôt le matin ou en fin de journée, et prévoyez des chaussures confortables pour les calades. Les marchés provençaux, un jour différent dans chaque village, sont la meilleure façon de découvrir la région.</p>
<h2>Rapporter un souvenir du Luberon</h2>
<p>Notre ${CL('luberon','collection Luberon')} dessine ces villages au trait sur des carreaux en céramique de 15 × 15 cm, avec leur nom en calligraphie. Un souvenir à poser sur une étagère ou à offrir, pour ceux qui y passent leurs vacances ou qui ont la chance d’y vivre. Le ${'<a class="lien" href="/coffrets">Trio Luberon</a>'} réunit Gordes, Lourmarin et L’Isle-sur-la-Sorgue dans un même coffret.</p>`,
  produits: ['luberon-gordes','luberon-lourmarin','luberon-lacoste','luberon-ansouis','luberon-cucuron','luberon-rustrel','luberon-l-isle-sur-la-sorgue','luberon-fontaine-de-vaucluse'],
  motCle: 'villages du Luberon',
  faq: [
   ['Quel est le plus beau village du Luberon ?', 'Gordes est le plus célèbre et le plus photographié. Lourmarin, Lacoste, Ansouis et Roussillon sont aussi parmi les plus beaux, chacun avec son caractère.'],
   ['Quand visiter le Luberon ?', 'Au printemps et au début de l’automne, pour la lumière et le calme. Les lavandes fleurissent en général de mi-juin à mi-juillet.'],
   ['Quels villages voir en une journée dans le Luberon ?', 'Gordes le matin, puis Lacoste ou Bonnieux, et Lourmarin en fin de journée. Ou bien L’Isle-sur-la-Sorgue et Fontaine-de-Vaucluse, au fil de la Sorgue.'],
   ['Quel souvenir rapporter du Luberon ?', 'Un objet qui rappelle un village précis, comme un carreau en céramique de Gordes ou de Lourmarin dessiné au trait, plutôt qu’un souvenir générique.']]
},
{
  slug: 'que-voir-a-aix-en-provence',
  titre: 'Que voir à Aix-en-Provence : la Rotonde, le cours Mirabeau et la Sainte-Victoire',
  metaT: 'Cours Mirabeau, Rotonde : que voir à Aix-en-Provence | K-Reau',
  metaD: 'Cours Mirabeau, fontaine de la Rotonde, fontaine Moussue, vieil Aix, atelier de Cézanne et Sainte-Victoire : que voir à Aix-en-Provence.',
  date: '2026-11-05',
  image: '/img/13_Produits_Aix/aix-la-rotonde.webp',
  intro: 'Ville d’eau, de fontaines et de lumière, Aix-en-Provence se découvre à pied, des platanes du cours Mirabeau aux places du vieil Aix. Voici ce qu’il ne faut pas manquer, de la fontaine de la Rotonde à la montagne Sainte-Victoire que Cézanne a tant peinte.',
  corps: () => `
<h2>La fontaine de la Rotonde, la porte d’Aix</h2>
<p>Inaugurée en 1860 sur la place du Général-de-Gaulle, ${PL('aix-la-rotonde','la fontaine de la Rotonde')} est la plus grande fontaine de la ville. Ses trois statues représentent la Justice, l’Agriculture et les Beaux-Arts, tournées vers le cours Mirabeau, Marseille et Avignon. Lions, cygnes et chérubins entourent son grand bassin : c’est le point de départ naturel de toute visite.</p>
<h2>Le cours Mirabeau, sous les platanes</h2>
<p>Depuis la Rotonde, le cours Mirabeau file tout droit sous une voûte de platanes. D’un côté, les terrasses de cafés ; de l’autre, les façades des hôtels particuliers des XVIIe et XVIIIe siècles. Sur le cours, la fontaine Moussue, couverte de mousse, laisse couler une eau tiède venue des sources thermales qui ont fait la réputation d’Aix depuis l’Antiquité.</p>
<h2>Le vieil Aix et ses places</h2>
<p>Au nord du cours, le vieil Aix est un dédale de ruelles et de places : la place de l’Hôtel-de-Ville et sa tour de l’Horloge, la place des Cardeurs et ses terrasses, la place Richelme et son marché quotidien. Plus haut, la cathédrale Saint-Sauveur réunit des éléments de presque toutes les époques, du baptistère paléochrétien au gothique.</p>
<h2>Sur les pas de Cézanne</h2>
<p>Né à Aix, Paul Cézanne y a passé l’essentiel de sa vie. Son atelier des Lauves, au nord de la ville, se visite tel qu’il l’a laissé. Un peu plus haut, le terrain des peintres offre la vue sur la Sainte-Victoire qu’il a représentée tant de fois.</p>
<h2>La Sainte-Victoire, à l’horizon</h2>
<p>À l’est de la ville, ${PL('montagnes-sainte-victoire','la Sainte-Victoire')} dresse sa barre calcaire qui s’embrase au coucher du soleil. Depuis Le Tholonet ou Vauvenargues, des sentiers mènent à la Croix de Provence, plantée sur l’un de ses sommets. C’est la randonnée préférée des Aixois, à faire tôt le matin et de préférence hors des jours de forte chaleur.</p>
<h2>Les douceurs d’Aix</h2>
<p>Impossible de quitter Aix sans goûter le calisson, petite confiserie en forme de navette à base d’amandes et de melon confit, glacée de sucre. Les confiseurs de la ville en proposent toute l’année, souvent dans de jolies boîtes à offrir.</p>
<h2>Un souvenir d’Aix-en-Provence</h2>
<p>Notre ${CL('aix-en-provence','collection Aix-en-Provence')} dessine la Rotonde et la Sainte-Victoire au trait sur des carreaux en céramique de 15 × 15 cm, avec leur nom en calligraphie. Un cadeau pour les Aixois, les anciens étudiants de la ville et tous ceux qui ont flâné sur le cours Mirabeau. Un autre lieu d’Aix vous tient à cœur ? <a class="lien" href="/carte-des-lieux#proposer">Proposez-le-nous</a>.</p>`,
  produits: ['aix-la-rotonde','montagnes-sainte-victoire','montagnes-garlaban','montagnes-sainte-baume','luberon-lourmarin','luberon-ansouis','marseille-vieux-port','luberon-mallemort'],
  motCle: 'que voir à Aix-en-Provence',
  faq: [
   ['Que voir à Aix-en-Provence en une journée ?', 'La fontaine de la Rotonde, le cours Mirabeau et la fontaine Moussue, le vieil Aix et ses places, la cathédrale Saint-Sauveur, puis l’atelier de Cézanne ou le terrain des peintres.'],
   ['Quelle est la fontaine la plus célèbre d’Aix-en-Provence ?', 'La fontaine de la Rotonde, inaugurée en 1860 au bout du cours Mirabeau. C’est la plus grande fontaine de la ville.'],
   ['Où voir la Sainte-Victoire depuis Aix ?', 'Depuis le terrain des peintres, près de l’atelier de Cézanne, ou en allant vers Le Tholonet et Vauvenargues, d’où partent les sentiers vers la Croix de Provence.'],
   ['Quel souvenir rapporter d’Aix-en-Provence ?', 'Des calissons, la spécialité de la ville, ou un objet durable comme un carreau en céramique de la Rotonde ou de la Sainte-Victoire.']]
},
{
  slug: 'iles-du-var-embiez-porquerolles',
  titre: 'Les îles du Var : Les Embiez, Porquerolles et les îles d’Or',
  metaT: 'Îles du Var : Les Embiez, Porquerolles, îles d’Or | K-Reau',
  metaD: 'L’île des Embiez au large de Six-Fours, Porquerolles et les îles d’Or au large de Hyères : comment y aller, que voir, et nos conseils de visite.',
  date: '2026-11-05',
  image: '/img/05_Produits_Signature/porquerolles.webp',
  intro: 'Quelques minutes de bateau suffisent pour changer de monde. Au large du Var, les îles offrent des criques d’eau claire, des pinèdes et des villages sans voitures. Voici les îles à découvrir, de l’île des Embiez, notre modèle signature, à Porquerolles et aux îles d’Or.',
  corps: () => `
<h2>L’île des Embiez, au large de Six-Fours</h2>
<p>À quelques minutes de traversée depuis le port du Brusc, ${PL('les-embiez','l’île des Embiez')} est la plus grande de l’archipel des Embiez. Acquise par Paul Ricard en 1958, elle abrite un port de plaisance, des sentiers en bord de mer, des criques et l’Institut océanographique Paul Ricard. Calme, familiale et facile d’accès, c’est l’île idéale pour une journée de balade. C’est aussi notre modèle signature, celui par lequel K-Reau a commencé.</p>
<h2>Porquerolles, la plus grande des îles d’Or</h2>
<p>Au large de la presqu’île de Giens, ${PL('porquerolles','Porquerolles')} est la plus grande des îles d’Or, avec Port-Cros et l’île du Levant. Acquise par l’État en 1971 pour la préserver, elle fait partie du Parc national de Port-Cros. On y vient pour la plage Notre-Dame, les pinèdes, les vignes et le fort Sainte-Agathe qui domine le village. La traversée part de la Tour Fondue, à Hyères.</p>
<h2>Port-Cros, l’île du parc national</h2>
<p>Plus sauvage, Port-Cros est le cœur du premier parc national marin d’Europe. Ses sentiers forestiers et son sentier sous-marin, à explorer avec palmes et masque, en font un paradis pour les marcheurs et les amateurs de nature.</p>
<h2>Bendor, l’île face à Bandol</h2>
<p>Face au port de Bandol, la petite île de Bendor, elle aussi aménagée par Paul Ricard, se rejoint en quelques minutes. Une escapade courte, pour une promenade autour de l’île et une baignade.</p>
<h2>Visiter les îles du Var : nos conseils</h2>
<p>En été, partez tôt : les premières traversées sont les plus agréables, et la fréquentation de certaines îles est encadrée pendant la haute saison. Sur Porquerolles, le vélo est le meilleur moyen de rejoindre les plages. Emportez de l’eau, un chapeau et respectez les règles du parc national : on ne cueille rien, on ne fume pas dans les zones boisées, et on rapporte ses déchets.</p>
<h2>Les sommets qui regardent les îles</h2>
<p>Depuis la côte, les reliefs de l’arrière-pays offrent une vue sur les îles : ${PL('montagnes-mont-salva','le Mont Salva')} près de Six-Fours, ${PL('montagnes-gros-cerveau','le Gros Cerveau')} au-dessus de Sanary et Bandol, ou ${PL('montagnes-mont-faron','le Mont Faron')} au-dessus de la rade de Toulon.</p>
<h2>Garder un morceau d’île chez soi</h2>
<p>Notre ${CL('cote-d-azur','collection Côte d’Azur')} dessine Les Embiez, Porquerolles, Sanary et ${PL('cote-d-azur-toulon','la rade de Toulon')} au trait sur des carreaux en céramique de 15 × 15 cm, avec leur nom en calligraphie. Un souvenir de vacances à poser dans une maison de bord de mer, ou loin de la mer, pour garder un peu de bleu toute l’année.</p>`,
  produits: ['les-embiez','porquerolles','montagnes-mont-salva','montagnes-gros-cerveau','montagnes-mont-faron','montagnes-mont-caume','cote-bleue-port-carro','marseille-iles-du-frioul'],
  motCle: 'îles du Var',
  faq: [
   ['Comment aller sur l’île des Embiez ?', 'En bateau depuis le port du Brusc, à Six-Fours-les-Plages : la traversée dure quelques minutes.'],
   ['Comment aller à Porquerolles ?', 'En bateau depuis la Tour Fondue, sur la presqu’île de Giens à Hyères. Des liaisons partent aussi d’autres ports du Var en saison.'],
   ['Quelles sont les îles d’Or ?', 'Porquerolles, Port-Cros et l’île du Levant, au large de Hyères. Porquerolles et Port-Cros font partie du Parc national de Port-Cros.'],
   ['Quel souvenir rapporter des îles du Var ?', 'Un objet qui rappelle l’île précise de vos vacances, comme un carreau en céramique des Embiez ou de Porquerolles dessiné au trait.']]
},
{
  slug: 'quoi-offrir-pour-noel',
  titre: 'Quoi offrir pour Noël ? La méthode pour trouver le bon cadeau',
  metaT: 'Quoi offrir pour Noël ? Idées et méthode pour bien choisir | K-Reau',
  metaD: 'Vous ne savez pas quoi offrir pour Noël ? Notre méthode en 5 questions et des idées de cadeaux par personne et par budget.',
  date: '2026-11-09',
  image: '/img/coffret/coffret-trio.webp',
  intro: 'Chaque année, la liste s’allonge et l’inspiration s’épuise. Plutôt qu’une énième liste d’objets, voici une méthode simple pour savoir quoi offrir pour Noël, puis des idées concrètes classées par personne et par budget.',
  corps: () => `
<h2>Cinq questions à se poser avant de chercher</h2>
<p><strong>1. Qu’est-ce qui compte pour cette personne ?</strong> Un lieu, une passion, une période de sa vie. Le cadeau le plus juste part presque toujours de là, pas d’un catalogue.</p>
<p><strong>2. Qu’a-t-elle déjà en trop ?</strong> Bougies, mugs, coffrets de bain : beaucoup de cadeaux de Noël finissent dans un placard. Mieux vaut un seul objet choisi qu’un assortiment générique.</p>
<p><strong>3. Ce cadeau sera-t-il encore là dans cinq ans ?</strong> Un objet de décoration durable, un livre, un bel outil de cuisine traversent les années. C’est souvent ce qui distingue un cadeau qu’on oublie d’un cadeau qu’on garde.</p>
<p><strong>4. Peut-il raconter une histoire ?</strong> « C’est la plage de nos vacances », « c’est le village de ta grand-mère » : un cadeau qui se raconte en une phrase touche davantage qu’un cadeau cher.</p>
<p><strong>5. Quel est le vrai budget, livraison comprise ?</strong> Fixez-le avant de chercher : vous gagnerez du temps et éviterez les achats de dernière minute plus chers que prévu.</p>
<h2>Des idées selon la personne</h2>
<p><strong>Pour quelqu’un qui a déménagé.</strong> Offrez-lui le lieu qu’il a quitté : ${PL('marseille-vieux-port','le Vieux-Port')} pour un Marseillais installé à Lyon, ${PL('cote-bleue-sausset-les-pins','Sausset-les-Pins')} pour un amoureux de la Côte Bleue, ${PL('luberon-lourmarin','Lourmarin')} pour un ancien du Luberon.</p>
<p><strong>Pour un randonneur ou un cycliste.</strong> Le sommet qu’il a gravi : ${PL('montagnes-mont-ventoux','le Mont Ventoux')}, ${PL('montagnes-sainte-victoire','la Sainte-Victoire')} ou ${PL('montagnes-sainte-baume','la Sainte-Baume')}, accompagné d’une carte de randonnée de la région.</p>
<p><strong>Pour un passionné d’histoire.</strong> Un livre sur la Renaissance et un carreau de ${PL('chateaux-chambord','Chambord')} ou de ${PL('chateaux-chenonceau','Chenonceau')}, ou un billet pour visiter le château au printemps.</p>
<p><strong>Pour des parents ou des grands-parents.</strong> La maison de famille ou le village d’enfance, dessiné d’après une photo avec le ${`<a class="lien" href="/sur-mesure">carreau sur mesure</a>`}. Nous y consacrons un ${`<a class="lien" href="/guides/cadeau-noel-parents-grands-parents">guide dédié</a>`}.</p>
<p><strong>Pour quelqu’un que vous connaissez peu.</strong> Un cadeau gourmand de qualité ou une ${`<a class="lien" href="/carte-cadeau">carte cadeau</a>`}, qui laisse le choix sans paraître impersonnelle.</p>
<h2>Des idées selon le budget</h2>
<p><strong>Moins de 20 €.</strong> Un carreau illustré à 19,90 €, un bon pot de miel ou d’huile d’olive, un livre de poche choisi avec soin. Idéal pour un Secret Santa, voir notre ${`<a class="lien" href="/guides/idee-cadeau-secret-santa-noel">guide dédié</a>`}.</p>
<p><strong>De 20 à 50 €.</strong> Un carreau sur mesure à 34,90 €, un carreau accompagné de son chevalet en bois, ou deux carreaux qui se répondent : le lieu où l’on s’est rencontrés et celui où l’on vit.</p>
<p><strong>Plus de 50 €.</strong> Un ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`} à 54,90 €, livré gratuitement en France, pour réunir trois lieux d’une même histoire, ou une carte cadeau de 75 ou 100 €.</p>
<h2>Les pièges à éviter</h2>
<p>Le cadeau « au cas où », choisi parce qu’il faut bien offrir quelque chose. Le gadget qui fait rire le 25 décembre et qui ne sert plus le 26. Le cadeau trop personnel pour quelqu’un qu’on connaît peu. Et surtout, le cadeau commandé trop tard : sur chaque fiche produit, la date limite pour être livré avant Noël est indiquée en temps réel.</p>
<h2>Et si vous hésitez encore</h2>
<p>Partez d’un lieu. Presque tout le monde a un endroit qui compte : une plage, une montagne, une ville, une maison. Parcourez nos ${`<a class="lien" href="/carreaux">carreaux</a>`} par région, ou proposez-nous votre lieu, et vous aurez un cadeau qui ne ressemble à aucun autre sous le sapin.</p>`,
  produits: ['marseille-vieux-port','montagnes-mont-ventoux','chateaux-chambord','cote-bleue-sausset-les-pins','luberon-lourmarin','montagnes-sainte-victoire','les-embiez','marseille-notre-dame-de-la-garde'],
  motCle: 'quoi offrir pour Noël',
  faq: [
   ['Quoi offrir pour Noël quand on n’a pas d’idée ?', 'Partez de ce qui compte pour la personne : un lieu, une passion, un souvenir commun. Un objet lié à cette histoire, comme le carreau illustré de sa ville ou de sa plage préférée, fait presque toujours mouche.'],
   ['Quel cadeau de Noël offrir à moins de 20 € ?', 'Un carreau illustré à 19,90 €, un produit gourmand de qualité ou un livre choisi avec soin. Mieux vaut un petit objet durable qu’un assortiment de gadgets.'],
   ['Quel cadeau de Noël offrir à quelqu’un qu’on connaît peu ?', 'Un cadeau neutre mais soigné : une spécialité gourmande, un objet de décoration sobre ou une carte cadeau, qui laisse la personne choisir.'],
   ['Jusqu’à quand commander pour être livré avant Noël ?', 'Nos carreaux sont expédiés sous 5 à 7 jours. La date limite de commande pour une livraison avant Noël est affichée sur chaque fiche produit. Après cette date, la carte cadeau reste possible : elle est envoyée immédiatement par e-mail.']]
},
{
  slug: 'cadeau-noel-parents-grands-parents',
  titre: 'Cadeau de Noël pour ses parents ou ses grands-parents : des idées qui touchent',
  metaT: 'Cadeau de Noël parents et grands-parents : idées qui touchent | K-Reau',
  metaD: 'Maison de famille dessinée, village d’enfance, dessin des petits-enfants sur céramique : nos idées de cadeaux de Noël pour parents et grands-parents.',
  date: '2026-11-09',
  image: '/img/sur-mesure/dessin-enfant-vers-carreau.webp',
  intro: '« Je n’ai besoin de rien. » C’est la réponse que donnent la plupart des parents et des grands-parents quand on leur demande ce qui leur ferait plaisir pour Noël. Ils ont raison : ce qui les touche, ce n’est pas un objet de plus, c’est un objet qui parle de la famille. Voici nos idées.',
  corps: () => `
<h2>Ce qui fait plaisir à des parents ou des grands-parents</h2>
<p>Passé un certain âge, on a déjà tout ce qu’il faut à la maison. Les cadeaux qui comptent sont ceux qui rappellent un moment, un lieu ou des personnes : les enfants, les petits-enfants, la maison où tout le monde se retrouvait l’été. Un cadeau réussi, ici, c’est un cadeau qu’on montre aux visiteurs en racontant son histoire.</p>
<h2>1. La maison de famille dessinée</h2>
<p>La maison des vacances, le mas des grands-parents, l’appartement où vous avez grandi : envoyez-nous une photo, et nous la dessinons au trait sur un ${`<a class="lien" href="/sur-mesure">carreau sur mesure</a>`}, avec le nom de votre choix en calligraphie. Le dessin vous est soumis pour validation avant impression. C’est souvent le cadeau qui fait le plus d’effet au pied du sapin. Pour en savoir plus, lisez notre guide sur la ${`<a class="lien" href="/guides/cadeau-personnalise-maison-de-famille">maison de famille dessinée</a>`}.</p>
<h2>2. Le dessin des petits-enfants sur céramique</h2>
<p>Les dessins d’enfants finissent souvent dans un tiroir. Reproduit sur un carreau en céramique, le dessin de votre fils ou de votre fille devient un objet qui se pose sur un buffet et traverse les années. Un cadeau particulièrement apprécié des grands-parents, qui pourront le garder bien après que les enfants auront grandi.</p>
<h2>3. Le village ou la ville d’enfance</h2>
<p>Vos parents ont grandi à Marseille, à Mallemort ou au pied du Luberon ? Offrez-leur leur coin de Provence : ${PL('marseille-le-panier','le quartier du Panier')}, ${PL('luberon-mallemort','Mallemort')}, ${PL('luberon-gordes','Gordes')} ou ${PL('luberon-l-isle-sur-la-sorgue','L’Isle-sur-la-Sorgue')}. Nos ${`<a class="lien" href="/carreaux">carreaux</a>`} couvrent Marseille, la Côte Bleue, le Luberon, Aix-en-Provence, les montagnes du Sud et les châteaux de France.</p>
<h2>4. Le souvenir d’un voyage marquant</h2>
<p>Un voyage de noces, un séjour dans les châteaux de la Loire, des vacances aux Embiez avec toute la famille : un carreau de ${PL('chateaux-chenonceau','Chenonceau')}, de ${PL('les-embiez','l’île des Embiez')} ou de ${PL('porquerolles','Porquerolles')} ravive ce souvenir chaque jour.</p>
<h2>5. Un coffret qui raconte l’histoire de la famille</h2>
<p>Trois lieux, trois chapitres : la ville où ils se sont rencontrés, la maison où ils ont élevé leurs enfants, le village où ils passent leur retraite. Le ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`} se compose librement et est livré gratuitement en France.</p>
<h2>6. Un moment à partager</h2>
<p>Un déjeuner dans leur restaurant préféré, une journée dans un lieu qu’ils aiment, une sortie avec les petits-enfants : le temps passé ensemble reste le cadeau le plus demandé par les grands-parents. Associez-le à un petit objet pour qu’il y ait quelque chose à déballer sous le sapin.</p>
<h2>7. Le message qui accompagne le cadeau</h2>
<p>Quelques mots écrits valent souvent plus que le cadeau lui-même. Dans le panier, vous pouvez ajouter un message cadeau : il est imprimé sur la carte glissée dans le coffret. Pensez-y si vous faites livrer directement chez vos parents.</p>
<h2>Faire livrer directement chez eux</h2>
<p>Vous ne passez pas Noël ensemble ? Indiquez leur adresse lors du paiement et ajoutez votre message : le carreau arrive dans son coffret kraft, prêt à être ouvert. Pour un carreau sur mesure, commandez tôt, car il faut compter le temps du dessin et de sa validation avant l’expédition.</p>`,
  produits: ['luberon-mallemort','marseille-le-panier','luberon-gordes','luberon-l-isle-sur-la-sorgue','chateaux-chenonceau','les-embiez','porquerolles','marseille-vieux-port'],
  motCle: 'cadeau de Noël pour ses parents',
  faq: [
   ['Quel cadeau de Noël offrir à ses parents qui ont déjà tout ?', 'Un objet qui parle de la famille plutôt qu’un objet utile : la maison de famille dessinée, le village d’enfance, le souvenir d’un voyage marquant, ou un moment partagé.'],
   ['Quel cadeau de Noël offrir à ses grands-parents ?', 'Le dessin d’un petit-enfant reproduit sur céramique, la maison où toute la famille se retrouve, ou un coffret réunissant les lieux importants de leur vie.'],
   ['Peut-on faire livrer le cadeau directement chez ses parents ?', 'Oui. Il suffit d’indiquer leur adresse lors du paiement et d’ajouter un message cadeau dans le panier : il est imprimé sur la carte glissée dans le coffret.'],
   ['Quand commander un carreau sur mesure pour Noël ?', 'Le plus tôt possible : le dessin vous est envoyé sous cinq jours ouvrés, puis le carreau est imprimé et expédié sous cinq à sept jours après votre validation.']]
},
{
  slug: 'cadeau-noel-derniere-minute',
  titre: 'Cadeau de Noël de dernière minute : nos solutions sans stress',
  metaT: 'Cadeau de Noël de dernière minute : idées et solutions | K-Reau',
  metaD: 'Noël approche ? Carte cadeau envoyée immédiatement, carreau livré à temps, cadeau à imprimer : nos solutions pour un cadeau de dernière minute.',
  date: '2026-11-09',
  image: '/img/en-main/marseille-vieux-port-en-main.webp',
  intro: 'Le 20 décembre approche et il manque encore un cadeau, voire plusieurs ? Pas de panique. Un cadeau de dernière minute peut être aussi réussi qu’un cadeau préparé des semaines à l’avance, à condition de choisir la bonne solution selon le temps qu’il vous reste.',
  corps: () => `
<h2>Il vous reste plus d’une semaine</h2>
<p>Vous avez encore le temps de recevoir un cadeau physique. Nos ${`<a class="lien" href="/carreaux">carreaux</a>`} sont expédiés sous 5 à 7 jours, et chaque fiche produit indique en temps réel la date limite de commande pour une livraison avant Noël. Choisissez un lieu qui compte pour la personne, ajoutez un message cadeau imprimé sur la carte du coffret, et le tour est joué.</p>
<p>Pour plusieurs cadeaux d’un coup, un ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`} ou plusieurs carreaux dans la même commande vous font profiter de la livraison offerte dès 50 € en France.</p>
<h2>Il vous reste quelques jours</h2>
<p>Les délais de livraison deviennent incertains. C’est le moment de la ${`<a class="lien" href="/carte-cadeau">carte cadeau</a>`} : de 25 à 100 €, elle est envoyée par e-mail juste après le paiement. Vous pouvez l’imprimer, la glisser dans une enveloppe ou la recopier sur une jolie carte. La personne choisira ensuite son lieu parmi toutes nos collections.</p>
<h2>C’est le 24 décembre</h2>
<p>La carte cadeau reste possible jusqu’à la dernière minute, même le soir du réveillon. Pour qu’elle ait l’air d’un vrai cadeau, imprimez-la et accompagnez-la d’une photo du lieu que vous imaginez pour la personne, ou d’un petit mot qui explique votre choix : « Pour que tu choisisses ton coin de Provence. »</p>
<h2>Rendre un cadeau de dernière minute plus personnel</h2>
<p><strong>Expliquez votre choix.</strong> Un cadeau acheté tard mais bien pensé vaut mieux qu’un cadeau acheté tôt sans réflexion. Quelques lignes sur le souvenir qui vous a guidé changent tout.</p>
<p><strong>Promettez une suite.</strong> Une carte cadeau accompagnée d’une invitation : « On ira voir ensemble le lieu que tu choisiras. »</p>
<p><strong>Soignez la présentation.</strong> Une enveloppe épaisse, un ruban, une branche de sapin : la présentation compte autant que le contenu.</p>
<h2>Les erreurs à éviter</h2>
<p>Se rabattre sur le premier gadget venu au supermarché du coin. Payer une livraison express pour un cadeau qui n’arrivera peut-être pas. Ou renoncer et arriver les mains vides. Une carte cadeau envoyée immédiatement règle ces trois problèmes.</p>
<h2>Et l’an prochain ?</h2>
<p>Notez dès maintenant les idées qui vous viennent pendant l’année : une plage dont un ami parle sans cesse, une montagne gravie en famille. Le jour venu, il ne restera qu’à commander.</p>`,
  produits: ['marseille-vieux-port','marseille-notre-dame-de-la-garde','cote-bleue-carry-le-rouet','montagnes-sainte-victoire','luberon-gordes','chateaux-versailles','les-embiez','marseille-calanque-sormiou'],
  motCle: 'cadeau de Noël de dernière minute',
  faq: [
   ['Quel cadeau de Noël offrir à la dernière minute ?', 'Une carte cadeau envoyée par e-mail juste après le paiement : elle reste possible jusqu’au soir du 24 décembre et laisse la personne choisir son cadeau.'],
   ['Jusqu’à quand commander un carreau pour Noël ?', 'La date limite de commande pour une livraison avant Noël est affichée en temps réel sur chaque fiche produit. Les carreaux sont expédiés sous 5 à 7 jours.'],
   ['Comment présenter une carte cadeau sous le sapin ?', 'Imprimez-la et glissez-la dans une belle enveloppe avec un petit mot qui explique votre choix, ou accompagnez-la d’une photo du lieu que vous imaginez pour la personne.'],
   ['La carte cadeau K-Reau est-elle valable longtemps ?', 'Elle est valable 12 mois à compter de l’achat, sur tous les carreaux et coffrets, et s’utilise en une seule fois.']]
},
{
  slug: 'idee-cadeau-noel-homme-femme',
  titre: 'Idée cadeau de Noël pour lui ou pour elle : offrir un lieu qui compte',
  metaT: 'Idée cadeau de Noël homme ou femme : des idées originales | K-Reau',
  metaD: 'Pour votre conjoint, votre père, votre sœur ou un ami : des idées de cadeaux de Noël originaux pour homme et femme, selon les lieux qu’ils aiment.',
  date: '2026-11-09',
  image: '/img/09_Produits_Montagnes/montagnes-mont-ventoux.webp',
  intro: 'Les rayons « idées cadeaux pour homme » et « pour femme » se ressemblent tous : barbecue d’un côté, bougie parfumée de l’autre. Et si l’on partait plutôt de la personne, de ses passions et des lieux qu’elle aime ? Voici des idées de cadeaux de Noël pour lui ou pour elle, à adapter selon le profil.',
  corps: () => `
<h2>Pour l’amoureux de la mer</h2>
<p>Il ou elle passe ses étés sur la Côte Bleue, plonge dans les calanques ou rêve de son prochain tour en bateau. Offrez-lui son port ou sa crique : ${PL('cote-bleue-port-niolon','le port de Niolon')}, ${PL('cote-bleue-calanque-mejean','la calanque de Méjean')}, ${PL('marseille-calanque-morgiou','Morgiou')} ou ${PL('les-embiez','Les Embiez')}. Complétez avec un livre sur la Méditerranée ou une serviette de plage en lin.</p>
<h2>Pour le sportif et le randonneur</h2>
<p>Le cycliste qui a monté le Ventoux en a fait un trophée personnel : ${PL('montagnes-mont-ventoux','un carreau du Mont Ventoux')} lui rappellera chaque jour cette ascension. Pour le randonneur, ${PL('montagnes-sainte-victoire','la Sainte-Victoire')}, ${PL('montagnes-garlaban','le Garlaban')} ou ${PL('montagnes-mont-faron','le Mont Faron')}, avec une carte des sentiers pour la prochaine sortie.</p>
<h2>Pour le passionné d’histoire et de patrimoine</h2>
<p>Les châteaux de la Loire, Versailles, Fontainebleau : notre ${CL('chateaux','collection Les Châteaux')} dessine ces monuments au trait. Associez un carreau de ${PL('chateaux-versailles','Versailles')} ou de ${PL('chateaux-amboise','Amboise')} à une biographie de François Ier ou à des billets pour une visite.</p>
<h2>Pour le supporter et l’amoureux de Marseille</h2>
<p>${PL('marseille-velodrome','Le Vélodrome')} pour le supporter de l’OM, ${PL('marseille-la-major','la Major')} ou ${PL('marseille-palais-longchamp','le Palais Longchamp')} pour l’amateur d’architecture, ${PL('marseille-panisse','la panisse')} pour le gourmand. Marseille ne manque pas de lieux à offrir.</p>
<h2>Pour l’esthète et le passionné de déco</h2>
<p>${PL('marseille-cite-radieuse','La Cité radieuse')} de Le Corbusier, ${PL('marseille-mucem','le Mucem')} et sa résille de béton, ${PL('luberon-gordes','Gordes')} accroché à sa falaise : des lignes graphiques qui trouvent leur place sur une étagère, dans un mur de cadres ou une entrée.</p>
<h2>Pour votre conjoint</h2>
<p>Le cadeau le plus romantique est souvent le plus simple : le lieu de votre rencontre, de votre premier voyage ou de votre demande en mariage. Si ce lieu n’est pas dans nos collections, le ${`<a class="lien" href="/sur-mesure">carreau sur mesure</a>`} le dessine d’après votre photo. Deux carreaux côte à côte, « là où tout a commencé » et « là où nous vivons », racontent toute une histoire.</p>
<h2>Pour celui ou celle qui a tout</h2>
<p>Un ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`} à composer autour de ses lieux préférés, ou une ${`<a class="lien" href="/carte-cadeau">carte cadeau</a>`} pour qu’il ou elle choisisse. Avec un message personnel, c’est un cadeau qui ne peut pas faire doublon.</p>
<h2>Un cadeau qui ne dépend pas du genre</h2>
<p>Au fond, un bon cadeau ne dépend pas du rayon « homme » ou « femme ». Il dépend de ce que la personne aime, des endroits où elle se sent bien et des souvenirs que vous partagez. C’est le point de départ de tous nos carreaux, dessinés et imprimés à Mallemort, en Provence.</p>`,
  produits: ['montagnes-mont-ventoux','marseille-velodrome','cote-bleue-port-niolon','chateaux-versailles','marseille-cite-radieuse','luberon-gordes','montagnes-sainte-victoire','marseille-calanque-morgiou'],
  motCle: 'idée cadeau de Noël homme femme',
  faq: [
   ['Quelle idée cadeau de Noël originale pour un homme ?', 'Partez de ses passions : le sommet qu’il a gravi à vélo, le stade de son équipe, le port où il pêche. Un carreau illustré de ce lieu sort des cadeaux habituels et se garde longtemps.'],
   ['Quelle idée cadeau de Noël originale pour une femme ?', 'Le lieu qui compte pour elle : une plage, un village, une ville. Un objet de décoration durable qui raconte un souvenir plaît davantage qu’un cadeau générique.'],
   ['Quel cadeau de Noël offrir à son conjoint ?', 'Le lieu de votre rencontre, de votre premier voyage ou de votre demande en mariage. S’il n’est pas dans nos collections, le carreau sur mesure le dessine d’après une photo.'],
   ['Quel cadeau offrir à quelqu’un qui a tout ?', 'Un coffret composé autour de ses lieux préférés, ou une carte cadeau accompagnée d’un message personnel : un cadeau qui ne peut pas faire doublon.']]
},
{
  slug: 'idee-cadeau-secret-santa-noel',
  titre: 'Idée cadeau Secret Santa : 10 cadeaux à moins de 20 € qui font plaisir',
  metaT: 'Idée cadeau Secret Santa à moins de 20 € : 10 idées | K-Reau',
  metaD: '10 idées de cadeaux Secret Santa à moins de 20 €, originales et utiles, au bureau, en famille ou entre amis, et nos conseils pour le tirage.',
  date: '2026-11-09',
  image: '/img/03_Produits_Marseille/marseille-canebiere.webp',
  intro: 'Le Secret Santa, ou Père Noël secret, est devenu un rendez-vous de fin d’année au bureau, en famille ou entre amis : chacun tire un nom au sort et offre un cadeau à petit budget. Tout l’enjeu est là : faire plaisir avec 15 ou 20 €, parfois à quelqu’un qu’on connaît peu. Voici dix idées qui fonctionnent.',
  corps: () => `
<h2>Les règles d’un Secret Santa réussi</h2>
<p>Fixez un budget clair, souvent entre 10 et 20 €, et une date d’échange. Proposez à chacun de noter deux ou trois envies sur une liste anonyme : cela aide énormément le Père Noël secret. Évitez les cadeaux trop personnels ou les blagues qui pourraient gêner, surtout au bureau.</p>
<h2>1. Un carreau illustré de la ville ou du quartier</h2>
<p>À 19,90 €, un carreau en céramique du lieu où vous travaillez ou de la ville de la personne fait un cadeau qui se garde : ${PL('marseille-canebiere','la Canebière')}, ${PL('marseille-tour-cma-cgm','la tour CMA CGM')} pour une équipe marseillaise, ${PL('aix-la-rotonde','la Rotonde')} pour des collègues aixois. Il trouve sa place sur un bureau comme à la maison.</p>
<h2>2. Une spécialité gourmande locale</h2>
<p>Navettes, calissons, nougat, chocolats d’un artisan : un petit cadeau gourmand plaît à presque tout le monde et se partage volontiers.</p>
<h2>3. Un bon livre de poche</h2>
<p>Un roman marquant, un recueil de nouvelles ou un livre de recettes régionales. Ajoutez un marque-page avec un petit mot pour le personnaliser.</p>
<h2>4. Une plante facile à vivre</h2>
<p>Un petit pot d’herbes aromatiques, un cactus ou une plante grasse égaie un bureau ou une cuisine, sans demander beaucoup de soin.</p>
<h2>5. Un souvenir de vacances</h2>
<p>Vous savez où la personne part chaque été ? ${PL('cote-bleue-carry-le-rouet','Carry-le-Rouet')}, ${PL('porquerolles','Porquerolles')} ou ${PL('luberon-lourmarin','Lourmarin')} en carreau rappelle les vacances au cœur de l’hiver.</p>
<h2>6. Un accessoire de bureau soigné</h2>
<p>Un joli carnet, un beau stylo ou un porte-crayon en céramique : utiles au quotidien, ces cadeaux évitent l’écueil du gadget.</p>
<h2>7. Un savon artisanal</h2>
<p>Un vrai savon de Marseille cuit au chaudron ou un savon parfumé d’une savonnerie locale : simple, utile et toujours apprécié.</p>
<h2>8. Un cadeau d’expérience à petit prix</h2>
<p>Une place de cinéma, un café offert dans un lieu que la personne aime, un atelier découverte : un moment plutôt qu’un objet.</p>
<h2>9. Un jeu de cartes ou un petit jeu de société</h2>
<p>Pour animer les pauses déjeuner ou les soirées en famille, un jeu de cartes original reste un classique qui fonctionne à tous les âges.</p>
<h2>10. Un cadeau qui fait rire, mais qui dure</h2>
<p>Pour ceux qui aiment l’humour sans le gadget jetable : ${PL('marseille-panisse','le carreau de la panisse')} pour un amateur de spécialités marseillaises, ou ${PL('marseille-velodrome','le Vélodrome')} pour le supporter de l’équipe.</p>
<h2>Organiser un Secret Santa en entreprise</h2>
<p>Au bureau, un tirage au sort en ligne simplifie l’organisation et garde le secret. Pour offrir le même souvenir à toute une équipe, nos ${`<a class="lien" href="/guides/cadeau-salaries-noel">idées de cadeaux de Noël pour les salariés</a>`} et nos ${`<a class="lien" href="/revendeurs">tarifs dès 12 carreaux</a>`} peuvent aussi vous intéresser.</p>`,
  produits: ['marseille-canebiere','marseille-tour-cma-cgm','aix-la-rotonde','cote-bleue-carry-le-rouet','porquerolles','luberon-lourmarin','marseille-panisse','marseille-velodrome'],
  motCle: 'idée cadeau Secret Santa',
  faq: [
   ['Quel budget prévoir pour un Secret Santa ?', 'Le plus souvent entre 10 et 20 €. L’important est de fixer le même budget pour tous avant le tirage au sort.'],
   ['Quel cadeau offrir pour un Secret Santa au bureau ?', 'Un cadeau neutre et soigné : une spécialité gourmande, un livre, une plante ou un carreau illustré de la ville où vous travaillez, à 19,90 €.'],
   ['Comment organiser un Secret Santa ?', 'Fixez un budget et une date, faites le tirage au sort, idéalement en ligne pour garder le secret, et invitez chacun à noter deux ou trois envies sur une liste anonyme.'],
   ['Quel cadeau offrir à moins de 20 € à quelqu’un qu’on connaît peu ?', 'Un objet utile ou gourmand, de qualité, plutôt qu’un gadget. Un souvenir de sa ville ou de son lieu de vacances montre que vous avez pensé à la personne.']]
},
{
  slug: 'que-voir-a-saint-tropez',
  titre: 'Que voir à Saint-Tropez : le port, la place des Lices et la citadelle',
  metaT: 'Que voir à Saint-Tropez : port, place des Lices, citadelle | K-Reau',
  metaD: 'Le port, la place des Lices et son marché, la citadelle, le musée de l’Annonciade et la tarte tropézienne : les incontournables de Saint-Tropez.',
  date: '2026-11-10',
  image: '/img/14_Produits_Cote_Azur/cote-d-azur-saint-tropez-port.webp',
  intro: 'Ancien village de pêcheurs devenu l’un des ports les plus célèbres de Méditerranée, Saint-Tropez se découvre à pied, du quai aux ruelles de la Ponche. Voici ce qu’il ne faut pas manquer, de préférence tôt le matin ou hors saison, quand le village retrouve son calme.',
  corps: () => `
<h2>Le port, le cœur du village</h2>
<p>Tout commence sur le quai. ${PL('cote-d-azur-saint-tropez-port','Le port de Saint-Tropez')} aligne ses façades ocre, roses et jaunes au bord de l’eau, devant les voiliers, les yachts et les pointus, ces barques traditionnelles de pêcheurs. Au-dessus des toits, le clocher de l’église Notre-Dame-de-l’Assomption sert de repère à tout le village.</p>
<h2>Les terrasses du quai</h2>
<p>S’asseoir en terrasse face aux bateaux fait partie du rituel. ${PL('cote-d-azur-saint-tropez-terrasses','Les terrasses de Saint-Tropez')}, avec leurs auvents rouges, sont devenues une image du village : on y prend un café le matin, quand les ponts des bateaux sont encore lavés à grande eau, ou un verre en fin de journée, quand le port s’anime.</p>
<h2>La place des Lices et son marché</h2>
<p>À quelques rues du port, la place des Lices est bordée de platanes. On y joue à la pétanque à l’ombre, et le marché provençal s’y installe le mardi et le samedi matin : fruits et légumes, fromages, fleurs, tissus et vaisselle. C’est la place la plus vivante du village, hors des foules du quai.</p>
<h2>La Ponche et la citadelle</h2>
<p>Derrière le port, le vieux quartier de la Ponche descend vers une petite plage de pêcheurs, entre maisons serrées et ruelles étroites. Au-dessus du village, la citadelle du XVIIe siècle domine le golfe : sa vue embrasse les toits de Saint-Tropez, la mer et, au loin, les Maures. Elle abrite aujourd’hui un musée consacré à l’histoire maritime de la ville.</p>
<h2>Le musée de l’Annonciade</h2>
<p>Installé dans une ancienne chapelle sur le port, le musée de l’Annonciade rappelle que Saint-Tropez fut d’abord un village de peintres. Paul Signac s’y installa à la fin du XIXe siècle et y attira de nombreux artistes : le musée réunit des toiles pointillistes, fauves et nabis inspirées par la lumière du golfe.</p>
<h2>La tarte tropézienne</h2>
<p>Impossible de quitter Saint-Tropez sans goûter la tarte tropézienne : une brioche moelleuse garnie de crème et parsemée de sucre perlé, créée dans le village en 1955. Elle se partage très bien et se transporte facilement pour un pique-nique sur la plage.</p>
<h2>Un souvenir de Saint-Tropez</h2>
<p>Notre ${CL('cote-d-azur','collection Côte d’Azur')} dessine ${PL('cote-d-azur-saint-tropez-port','le port')} et ${PL('cote-d-azur-saint-tropez-terrasses','les terrasses de Saint-Tropez')} au trait sur des carreaux en céramique de 15 × 15 cm, avec leur nom en calligraphie, et la touche rouge des auvents pour le second. Un autre lieu du golfe vous tient à cœur ? <a class="lien" href="/carte-des-lieux#proposer">Proposez-le-nous</a>.</p>`,
  produits: ['cote-d-azur-saint-tropez-port','cote-d-azur-saint-tropez-terrasses','cote-d-azur-port-grimaud','cote-d-azur-sainte-maxime','cote-d-azur-nice','porquerolles','les-embiez','marseille-vieux-port'],
  motCle: 'que voir à Saint-Tropez',
  faq: [
   ['Que voir à Saint-Tropez en une journée ?', 'Le port et ses terrasses, la place des Lices, le quartier de la Ponche, la citadelle et sa vue sur le golfe, puis le musée de l’Annonciade.'],
   ['Quel jour a lieu le marché de Saint-Tropez ?', 'Le marché provençal se tient sur la place des Lices le mardi et le samedi matin.'],
   ['Quand visiter Saint-Tropez ?', 'Au printemps et en automne, le village est plus calme qu’en plein été. Tôt le matin, même en saison, on profite du port presque seul.'],
   ['Quel souvenir rapporter de Saint-Tropez ?', 'Une tarte tropézienne à partager, des sandales tropéziennes, ou un objet qui dure comme un carreau en céramique du port de Saint-Tropez.']]
},
{
  slug: 'port-grimaud-venise-provencale',
  titre: 'Port Grimaud, la Venise provençale : visiter la cité lacustre',
  metaT: 'Que faire à Port Grimaud ? Visiter la Venise provençale | K-Reau',
  metaD: 'Canaux, petits ponts, coche d’eau et maisons colorées : que faire à Port Grimaud, la cité lacustre du golfe de Saint-Tropez.',
  date: '2026-11-10',
  image: '/img/14_Produits_Cote_Azur/cote-d-azur-port-grimaud.webp',
  intro: 'Au fond du golfe de Saint-Tropez, Port Grimaud ne ressemble à aucun autre port : ici, chaque maison a son bateau amarré devant la porte, et l’on passe d’un quartier à l’autre par les canaux. Voici comment découvrir la Venise provençale, à pied ou au fil de l’eau.',
  corps: () => `
<h2>Une cité née dans les années 1960</h2>
<p>À la place d’anciens marécages, l’architecte François Spoerry imagine à partir de 1966 une cité lacustre où la voiture laisse la place au bateau. Le résultat, ${PL('cote-d-azur-port-grimaud','Port Grimaud')}, mêle maisons de pêcheurs aux façades colorées, toits de tuiles, arcades et petits ponts, comme un village provençal posé sur l’eau. La cité est aujourd’hui reconnue pour son architecture remarquable du XXe siècle.</p>
<h2>Se promener le long des canaux</h2>
<p>La visite se fait d’abord à pied : on suit les quais, on traverse les ponts en dos d’âne, on s’arrête sur la place du Marché et ses terrasses. Les couleurs des façades changent à chaque maison, et les reflets dans l’eau font le reste. Le matin, les canaux sont particulièrement calmes.</p>
<h2>Les coches d’eau</h2>
<p>Pour voir la cité sous son meilleur angle, rien ne vaut les coches d’eau, ces petits bateaux qui parcourent les canaux pendant une trentaine de minutes. On peut aussi louer un bateau électrique sans permis pour explorer les canaux à son rythme.</p>
<h2>L’église Saint-François-d’Assise</h2>
<p>Sur la place de l’église, l’église Saint-François-d’Assise est un monument de la cité. Ses vitraux sont l’œuvre de Victor Vasarely, et du haut de son clocher, quand il est ouvert à la visite, la vue s’étend sur les canaux, les toits et tout le golfe.</p>
<h2>Grimaud, le village perché</h2>
<p>Port Grimaud dépend de la commune de Grimaud, dont le vieux village perché se trouve à quelques kilomètres dans les terres. Ruelles fleuries, moulin restauré et ruines du château au sommet : une belle balade à combiner avec la cité lacustre, avec une vue sur le golfe depuis les remparts.</p>
<h2>Un souvenir de Port Grimaud</h2>
<p>Notre ${CL('cote-d-azur','collection Côte d’Azur')} dessine ${PL('cote-d-azur-port-grimaud','Port Grimaud')} au trait sur un carreau en céramique de 15 × 15 cm : les canaux, le petit pont, les voiliers devant les maisons et le grand pin parasol, avec le nom en calligraphie. Un cadeau pour ceux qui y ont un pied-à-terre ou un bateau, et pour tous les amoureux du golfe.</p>`,
  produits: ['cote-d-azur-port-grimaud','cote-d-azur-sainte-maxime','cote-d-azur-saint-tropez-port','cote-d-azur-saint-tropez-terrasses','cote-d-azur-nice','luberon-l-isle-sur-la-sorgue','les-embiez','porquerolles'],
  motCle: 'Port Grimaud',
  faq: [
   ['Pourquoi appelle-t-on Port Grimaud la Venise provençale ?', 'Parce que la cité est construite sur l’eau : les maisons sont desservies par des canaux et reliées par de petits ponts, comme à Venise.'],
   ['Qui a construit Port Grimaud ?', 'L’architecte François Spoerry, qui a imaginé la cité lacustre à partir de 1966 au fond du golfe de Saint-Tropez.'],
   ['Comment visiter Port Grimaud ?', 'À pied le long des quais, en coche d’eau pour une promenade commentée sur les canaux, ou en louant un petit bateau électrique.'],
   ['Port Grimaud et Grimaud, est-ce la même chose ?', 'Port Grimaud est la cité lacustre en bord de mer ; Grimaud est le vieux village perché de la même commune, à quelques kilomètres dans les terres.']]
},
{
  slug: 'golfe-de-saint-tropez-villages',
  titre: 'Le golfe de Saint-Tropez : Sainte-Maxime, Port Grimaud, Gassin et Ramatuelle',
  metaT: 'Golfe de Saint-Tropez : les villages à voir autour | K-Reau',
  metaD: 'Sainte-Maxime, Port Grimaud, Grimaud, Gassin et Ramatuelle : les villages du golfe de Saint-Tropez, entre ports, plages et villages perchés.',
  date: '2026-11-10',
  image: '/img/14_Produits_Cote_Azur/cote-d-azur-sainte-maxime.webp',
  intro: 'Saint-Tropez n’est qu’un des villages du golfe. Tout autour, entre mer et massif des Maures, les ports, les plages et les villages perchés se succèdent sur quelques kilomètres. Voici un petit tour du golfe, rive nord et rive sud.',
  corps: () => `
<h2>Sainte-Maxime, face à Saint-Tropez</h2>
<p>Sur la rive nord du golfe, ${PL('cote-d-azur-sainte-maxime','Sainte-Maxime')} regarde Saint-Tropez de l’autre côté de l’eau. Sa promenade bordée de pins parasols et de palmiers, son petit port et ses plages de sable en font une station familiale. Sur le front de mer, la Tour Carrée, ancienne tour de défense, abrite un petit musée des traditions locales. Des navettes maritimes relient Sainte-Maxime à Saint-Tropez : la traversée évite les embouteillages de l’été et offre une belle vue sur le golfe.</p>
<h2>Port Grimaud, la cité lacustre</h2>
<p>Au fond du golfe, ${PL('cote-d-azur-port-grimaud','Port Grimaud')} est une cité construite sur l’eau dans les années 1960 : canaux, petits ponts et maisons colorées avec chacune son bateau amarré. On la parcourt à pied ou en coche d’eau. Nous lui consacrons un <a class="lien" href="/guides/port-grimaud-venise-provencale">guide complet</a>.</p>
<h2>Grimaud, le village perché</h2>
<p>À quelques kilomètres dans les terres, le vieux village de Grimaud s’enroule autour des ruines de son château. Ruelles pavées, maisons fleuries et moulin restauré : la vue depuis le sommet embrasse tout le golfe.</p>
<h2>Gassin, le balcon du golfe</h2>
<p>Perché sur sa colline entre Saint-Tropez et Cogolin, Gassin est l’un des Plus Beaux Villages de France. Sa terrasse, en bout de village, offre l’un des plus beaux panoramas sur le golfe et le massif des Maures, idéal au coucher du soleil.</p>
<h2>Ramatuelle et la plage de Pampelonne</h2>
<p>Sur la presqu’île, Ramatuelle déroule ses ruelles en colimaçon autour de la colline, entre vignes et oliviers. En contrebas, la grande plage de Pampelonne s’étire sur plusieurs kilomètres de sable : c’est l’une des plages les plus connues de la Côte d’Azur.</p>
<h2>Saint-Tropez, bien sûr</h2>
<p>Le tour du golfe se termine à Saint-Tropez, entre ${PL('cote-d-azur-saint-tropez-port','le port')}, ${PL('cote-d-azur-saint-tropez-terrasses','ses terrasses')} et la place des Lices. Pour tout voir, lisez notre guide <a class="lien" href="/guides/que-voir-a-saint-tropez">que voir à Saint-Tropez</a>.</p>
<h2>Un souvenir du golfe</h2>
<p>Notre ${CL('cote-d-azur','collection Côte d’Azur')} réunit Saint-Tropez, Port Grimaud et Sainte-Maxime au trait sur des carreaux en céramique de 15 × 15 cm. Trois lieux du golfe qui tiennent parfaitement dans un <a class="lien" href="/coffrets">coffret de 3 carreaux</a>, à offrir à ceux qui y passent leurs étés.</p>`,
  produits: ['cote-d-azur-sainte-maxime','cote-d-azur-port-grimaud','cote-d-azur-saint-tropez-port','cote-d-azur-saint-tropez-terrasses','cote-d-azur-nice','porquerolles','les-embiez','montagnes-rocher-de-roquebrune'],
  motCle: 'golfe de Saint-Tropez',
  faq: [
   ['Quels sont les villages du golfe de Saint-Tropez ?', 'Saint-Tropez, Sainte-Maxime, Grimaud et Port Grimaud, Cogolin, Gassin, Ramatuelle, La Croix-Valmer, Le Plan-de-la-Tour, La Garde-Freinet, Cavalaire et Rayol-Canadel font partie du golfe.'],
   ['Comment aller de Sainte-Maxime à Saint-Tropez sans voiture ?', 'Des navettes maritimes traversent le golfe entre les deux ports : c’est souvent plus rapide que la route en été.'],
   ['Où voir le plus beau panorama sur le golfe ?', 'Depuis les villages perchés de Gassin et de Grimaud, ou depuis la citadelle de Saint-Tropez.'],
   ['Quelle est la plage la plus connue du golfe ?', 'La plage de Pampelonne, à Ramatuelle, qui s’étend sur plusieurs kilomètres.']]
},
{
  slug: 'nice-promenade-des-anglais',
  titre: 'Nice : la Promenade des Anglais, la chaise bleue et le Vieux-Nice',
  metaT: 'Nice : Promenade des Anglais, chaise bleue et Vieux-Nice | K-Reau',
  metaD: 'La Promenade des Anglais et ses chaises bleues, le Negresco, le Vieux-Nice, le cours Saleya et la colline du Château : les incontournables de Nice.',
  date: '2026-11-10',
  image: '/img/14_Produits_Cote_Azur/cote-d-azur-nice.webp',
  intro: 'Capitale de la Côte d’Azur, Nice se découvre entre mer et vieille ville. Des chaises bleues de la Promenade des Anglais aux ruelles du Vieux-Nice, voici ce qu’il ne faut pas manquer, et ce qu’il faut goûter.',
  corps: () => `
<h2>La Promenade des Anglais</h2>
<p>La Promenade des Anglais longe la baie des Anges sur plusieurs kilomètres, entre palmiers et galets. Elle doit son nom aux hivernants britanniques qui venaient à Nice au XIXe siècle, quand la ville était la grande station d’hiver de la Riviera. Depuis 2021, ce patrimoine de la villégiature d’hiver est inscrit au patrimoine mondial de l’UNESCO.</p>
<h2>La chaise bleue, symbole de Nice</h2>
<p>Alignées face à la mer, les chaises bleues de la Promenade sont devenues le symbole de la ville : on s’y assoit pour regarder la baie, lire ou attendre le coucher du soleil. Elles ont même inspiré une grande sculpture installée sur la Promenade. Notre carreau ${PL('cote-d-azur-nice','Nice')} la dessine en bleu vif, seule touche de couleur sur le dessin au trait.</p>
<h2>Le Negresco et son dôme</h2>
<p>Ouvert en 1913, l’hôtel Negresco est la silhouette la plus reconnaissable de la Promenade, avec sa façade blanche et son dôme rose. Il fait partie des grands hôtels qui racontent l’âge d’or de la Riviera.</p>
<h2>Le Vieux-Nice et le cours Saleya</h2>
<p>Entre la mer et la colline, le Vieux-Nice est un dédale de ruelles aux façades ocre et rouges, de chapelles baroques et de petites places. Le cours Saleya accueille chaque matin, sauf le lundi, un marché aux fleurs et aux produits frais ; le lundi, il laisse place à la brocante.</p>
<h2>La colline du Château</h2>
<p>Au bout de la baie, la colline du Château domine la ville. On y monte à pied ou par l’ascenseur pour profiter de la cascade, des jardins et surtout de la vue sur la baie des Anges, le port et les toits du Vieux-Nice.</p>
<h2>Les saveurs niçoises</h2>
<p>La socca, galette de farine de pois chiches cuite au four à bois, se mange brûlante, poivrée, en se promenant. Ajoutez le pan bagnat, la pissaladière aux oignons et aux anchois, la salade niçoise et les petits farcis : la cuisine niçoise est une raison de visite à elle seule.</p>
<h2>Un souvenir de Nice</h2>
<p>Notre carreau ${PL('cote-d-azur-nice','Nice')}, dans la ${CL('cote-d-azur','collection Côte d’Azur')}, réunit la chaise bleue, les palmiers, le dôme du Negresco et la courbe de la baie des Anges, avec le nom de la ville en calligraphie. Un cadeau pour les Niçois exilés et tous ceux qui ont regardé la mer depuis une chaise bleue. Plus à l’ouest, la même collection dessine ${PL('cote-d-azur-cannes-palais-festivals','Cannes et le tapis rouge du Palais des Festivals')}.</p>`,
  produits: ['cote-d-azur-nice','cote-d-azur-cannes-palais-festivals','cote-d-azur-saint-tropez-terrasses','cote-d-azur-saint-tropez-port','cote-d-azur-port-grimaud','cote-d-azur-sainte-maxime','marseille-vieux-port','marseille-notre-dame-de-la-garde'],
  motCle: 'Promenade des Anglais Nice',
  faq: [
   ['Pourquoi les chaises de Nice sont-elles bleues ?', 'Les chaises bleues de la Promenade des Anglais rappellent la couleur de la mer et du ciel : elles sont devenues le symbole de la ville.'],
   ['Pourquoi s’appelle-t-elle la Promenade des Anglais ?', 'Parce qu’elle a été aménagée au XIXe siècle à l’initiative des hivernants britanniques, nombreux à passer l’hiver à Nice.'],
   ['Que voir à Nice en une journée ?', 'La Promenade des Anglais, le Negresco, le Vieux-Nice et le marché du cours Saleya, puis la colline du Château pour la vue sur la baie des Anges.'],
   ['Quelle spécialité goûter à Nice ?', 'La socca, galette de pois chiches, mais aussi le pan bagnat, la pissaladière et la salade niçoise.']]
},
{
  slug: 'que-ramener-de-la-cote-d-azur',
  titre: 'Que ramener de la Côte d’Azur ? 10 idées de souvenirs',
  metaT: 'Que ramener de la Côte d’Azur ? 10 idées de souvenirs | K-Reau',
  metaD: 'Tarte tropézienne, sandales, parfum de Grasse, socca, savon, céramique illustrée : 10 idées de souvenirs à rapporter de la Côte d’Azur, de Saint-Tropez à Nice.',
  date: '2026-11-10',
  image: '/img/14_Produits_Cote_Azur/cote-d-azur-saint-tropez-terrasses.webp',
  intro: 'Au moment de rentrer, on voudrait emporter un peu de lumière, de mer et de pins parasols. Voici dix idées de souvenirs à rapporter de la Côte d’Azur, des spécialités à déguster tout de suite aux objets qui restent des années.',
  corps: () => `
<h2>Les souvenirs gourmands</h2>
<p><strong>1. Une tarte tropézienne.</strong> La brioche à la crème née à Saint-Tropez en 1955 se rapporte dans sa boîte et se partage le soir même.</p>
<p><strong>2. De l’huile d’olive.</strong> L’arrière-pays niçois et le Var produisent des huiles d’olive réputées, à acheter directement au moulin ou sur les marchés.</p>
<p><strong>3. Des fruits confits et des calissons.</strong> Les confiseurs de la côte travaillent les fruits confits depuis longtemps : une belle boîte à offrir.</p>
<p><strong>4. Du vin rosé.</strong> Les côtes-de-provence, notamment autour du golfe de Saint-Tropez, sont l’accompagnement naturel d’un dîner d’été, à boire bien frais.</p>
<h2>Les souvenirs à porter</h2>
<p><strong>5. Des sandales tropéziennes.</strong> Les sandales en cuir fabriquées à Saint-Tropez se reconnaissent à leur simplicité et se portent tout l’été.</p>
<p><strong>6. Un parfum de Grasse.</strong> À une demi-heure de la côte, Grasse, capitale mondiale du parfum, permet de visiter des parfumeries et parfois de composer son propre parfum.</p>
<h2>Les souvenirs pour la maison</h2>
<p><strong>7. Un savon artisanal.</strong> Savon à l’huile d’olive ou parfumé à la fleur d’oranger, il se glisse facilement dans la valise.</p>
<p><strong>8. Du linge de table provençal.</strong> Nappes et serviettes aux motifs d’olives, de citrons ou de cigales apportent un air de vacances à la table.</p>
<p><strong>9. Des citrons de Menton ou de la confiture d’agrumes.</strong> Menton, tout près de la frontière italienne, est connue pour ses citrons, que l’on retrouve en confitures, en liqueurs et en gourmandises.</p>
<p><strong>10. Un carreau illustré de son lieu préféré.</strong> Pour un souvenir qui dure, choisissez un lieu précis dessiné au trait : ${PL('cote-d-azur-saint-tropez-terrasses','les terrasses de Saint-Tropez')}, ${PL('cote-d-azur-saint-tropez-port','le port de Saint-Tropez')}, ${PL('cote-d-azur-port-grimaud','Port Grimaud')}, ${PL('cote-d-azur-sainte-maxime','Sainte-Maxime')} ou ${PL('cote-d-azur-nice','Nice et sa chaise bleue')}. À poser sur une étagère ou à accrocher au mur, il rappelle chaque jour le lieu où l’on a passé ses vacances.</p>
<h2>Comment choisir ?</h2>
<p>Pour vous-même, un objet que vous verrez souvent garde le souvenir vivant. Pour offrir, pensez au lieu qui compte pour la personne : la plage de son enfance, le port où elle a son bateau, la ville où elle a grandi. Toute notre ${CL('cote-d-azur','collection Côte d’Azur')} se compose aussi en <a class="lien" href="/coffrets">coffret de 3 carreaux</a>, livraison offerte.</p>`,
  produits: ['cote-d-azur-saint-tropez-terrasses','cote-d-azur-nice','cote-d-azur-port-grimaud','cote-d-azur-sainte-maxime','cote-d-azur-saint-tropez-port','porquerolles','les-embiez','marseille-vieux-port'],
  motCle: 'que ramener de la Côte d’Azur',
  faq: [
   ['Quel souvenir typique rapporter de la Côte d’Azur ?', 'La tarte tropézienne, les sandales tropéziennes, un parfum de Grasse, de l’huile d’olive, des citrons de Menton ou un objet décoratif illustré d’un lieu de la côte.'],
   ['Quel souvenir original offrir de Saint-Tropez ?', 'Un objet qui représente un lieu précis, comme un carreau en céramique du port ou des terrasses de Saint-Tropez, plutôt qu’un objet touristique générique.'],
   ['Quel souvenir rapporter de Nice ?', 'Un objet à l’effigie de la chaise bleue de la Promenade des Anglais, de l’huile d’olive de l’arrière-pays ou des spécialités niçoises comme la socca à goûter sur place.'],
   ['Quel souvenir de vacances dure le plus longtemps ?', 'Un objet de décoration que l’on voit tous les jours, comme un carreau illustré du lieu des vacances, posé sur une étagère ou accroché au mur.']]
},
{
  slug: 'credence-cuisine-personnalisee-carreaux-voyage',
  titre: 'Une crédence de cuisine personnalisée avec les carreaux de ses voyages',
  metaT: "Crédence de cuisine personnalisée : vos voyages sur carreaux | K-Reau",
  metaD: 'Laponie, Tanzanie, Mexique, Maldives : l’histoire d’une crédence de cuisine devenue carnet de voyages, en carreaux dessinés sur mesure.',
  date: '2026-11-13',
  image: '/img/sur-mesure/projets/tanzanie-2023.webp',
  intro: 'Certains rapportent des magnets, d’autres des photos qui dorment dans un téléphone. Un de nos clients a eu une autre idée : faire de sa crédence de cuisine le carnet de ses voyages. Voici l’histoire de ce projet sur mesure, et comment en faire autant chez vous.',
  corps: () => `
<h2>L’idée : une crédence qui raconte des voyages</h2>
<p>Tout est parti d’une demande simple. Notre client voulait garder une trace de ses plus beaux voyages, autrement que dans un album que l’on n’ouvre jamais. Sa cuisine avait une crédence en carreaux blancs, et il s’est demandé : et si quelques-uns de ces carreaux racontaient ses voyages ? L’endroit est idéal : c’est la pièce où l’on passe chaque matin, où l’on reçoit, où l’on discute. Chaque café du matin devient une petite invitation au voyage.</p>
<h2>Cinq voyages, cinq carreaux dessinés au trait</h2>
<p>Il nous a envoyé ses photos et nous a raconté chaque voyage. À partir de là, nous avons dessiné chaque destination au trait, dans le style K-Reau, avec son nom et son année en calligraphie :</p>
<p><strong>Laponie 2023.</strong> Un chalet en rondins sous la neige, des sapins et les aurores boréales qui dansent dans le ciel.</p>
<p><strong>Tanzanie 2023.</strong> Une éléphante et son petit au milieu de la savane, des acacias et la silhouette du Kilimandjaro.</p>
<p><strong>Mexique 2024.</strong> Une pyramide maya entourée de palmiers et de végétation, avec un cactus pour la touche mexicaine.</p>
<p><strong>Argentine 2025.</strong> Les sommets déchiquetés de la Patagonie, au-dessus d’un grand lac bordé de buissons.</p>
<p><strong>Maldives 2026.</strong> Des bungalows sur pilotis, un ponton au-dessus de l’eau et un palmier penché.</p>
<div class="sm-grille" style="margin:28px 0">${[['laponie-2023','Laponie 2023','chalet sous les aurores boréales'],['tanzanie-2023','Tanzanie 2023','éléphants au pied du Kilimandjaro'],['mexique-2024','Mexique 2024','pyramide maya et palmiers'],['argentine-2025','Argentine 2025','montagnes de Patagonie'],['maldives-2026','Maldives 2026','bungalows sur pilotis']].map(([f,t,a]) => `<figure><img src="/img/sur-mesure/projets/${f}-mini.webp" width="600" height="450" loading="lazy" alt="Carreau K-Reau sur mesure ${t} : ${a}, posé dans une crédence de cuisine"><figcaption>${t}</figcaption></figure>`).join('')}</div>
<p>Chaque dessin lui a été soumis par e-mail avant impression. Une fois validés, les carreaux ont été imprimés sur céramique à Mallemort, en Provence, puis expédiés chez lui.</p>
<h2>Le montage : ses carreaux au milieu de son carrelage</h2>
<p>Nos carreaux font 15 × 15 cm, un format courant pour les crédences. Notre client les a posés lui-même, en les répartissant au milieu de ses carreaux blancs, sans les aligner. Résultat : on ne voit pas un « mur de souvenirs » chargé, mais des petites surprises que l’œil découvre au fil de la cuisine. Ce choix de dispersion fonctionne très bien : le blanc autour met chaque dessin en valeur.</p>
<p>Avant de vous lancer, vérifiez la taille de vos carreaux existants et demandez conseil à un carreleur pour la pose. Si vous ne voulez rien coller, un carreau se pose aussi simplement sur une étagère avec un chevalet en bois, ou s’accroche au mur.</p>
<h2>Faire la même chose chez vous</h2>
<p><strong>1. Choisissez vos lieux.</strong> Les voyages qui ont compté, le village de vos vacances, la ville où vous vous êtes rencontrés. Mieux vaut quelques lieux forts que beaucoup de lieux.</p>
<p><strong>2. Rassemblez vos photos.</strong> Une photo nette du paysage ou du monument suffit. Si vous en avez plusieurs, envoyez-les toutes : nous pouvons combiner les détails.</p>
<p><strong>3. Choisissez le texte.</strong> Le nom du lieu et l’année, comme ici, ou une phrase courte : trente-deux caractères au maximum.</p>
<p><strong>4. Commandez sur notre page ${`<a class="lien" href="/sur-mesure">carreau sur mesure</a>`}.</strong> Vous recevez chaque dessin à valider avant l’impression.</p>
<p>Et pour les lieux déjà dessinés dans nos collections, comme ${CL('marseille','Marseille')}, ${CL('luberon','le Luberon')} ou ${CL('cote-d-azur','la Côte d’Azur')}, inutile de passer par le sur-mesure : vous pouvez les mélanger à vos carreaux personnalisés.</p>
<h2>Une idée cadeau pour les grands voyageurs</h2>
<p>Ce projet fait aussi un très beau cadeau : le voyage de noces d’un couple, le tour du monde d’un ami, le premier grand voyage d’un enfant devenu adulte. Un carreau par destination, et la collection s’agrandit à chaque nouveau départ. Pour plusieurs dessins à la fois, présentez-nous votre projet sur la page ${`<a class="lien" href="/projet-specifique">projet spécifique</a>`}.</p>`,
  produits: ['marseille-vallon-des-auffes','cote-d-azur-nice','luberon-gordes','montagnes-sainte-victoire','marseille-calanque-sormiou','les-embiez','alpes-superdevoluy','marseille-vieux-port'],
  motCle: 'crédence cuisine personnalisée',
  faq: [
   ['Peut-on personnaliser une crédence de cuisine avec des carreaux ?', 'Oui : quelques carreaux dessinés sur mesure, posés au milieu d’un carrelage uni, suffisent à personnaliser une crédence sans tout refaire.'],
   ['Quelle est la taille des carreaux K-Reau ?', 'Les carreaux K-Reau existent en 15 × 15 cm, un format courant pour les crédences de cuisine, et en 10 × 10 cm.'],
   ['Comment garder un souvenir de ses voyages en déco ?', 'Faites dessiner chaque destination sur un carreau en céramique avec son nom et son année, puis posez-les dans la cuisine, sur une étagère ou au mur.'],
   ['Combien coûte un carreau dessiné sur mesure ?', 'Le carreau sur mesure K-Reau est à partir de 34,90 €. Le dessin vous est soumis avant impression.']]
},
{
  slug: 'black-friday-cadeaux-de-noel',
  titre: 'Black Friday : prendre de l’avance sur ses cadeaux de Noël',
  metaT: 'Black Friday : faire ses cadeaux de Noël en avance et moins cher | K-Reau',
  metaD: 'Profiter du Black Friday pour boucler ses cadeaux de Noël sans stress : liste, budget et idées de cadeaux personnels qui font vraiment plaisir.',
  date: '2026-11-17',
  image: '/img/02_Accueil_et_Lifestyle/quatre-collections.webp',
  intro: 'Le Black Friday tombe à un mois de Noël. C’est le bon moment pour faire la plus grande partie de ses cadeaux : les prix baissent, les délais de livraison sont encore larges et l’on évite la course des derniers jours. À condition d’arriver avec une liste plutôt que de se laisser porter par les promotions.',
  corps: () => `
<h2>Notre offre Black Friday 2026</h2>
<p>Du 15 au 27 novembre 2026 inclus, tous nos carreaux et coffrets sont à <strong>-25 %</strong>, remise appliquée automatiquement dans le panier, sans code à saisir :</p>
<p>un carreau à <strong>14,92 €</strong> au lieu de 19,90 €, le ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`} à <strong>41,17 €</strong> au lieu de 54,90 €, le ${`<a class="lien" href="/sur-mesure">carreau sur mesure</a>`} à <strong>26,17 €</strong> au lieu de 34,90 €. Les cartes cadeaux ne sont pas remisées, et la remise ne s’applique pas aux frais de livraison.</p>
<h2>1. Faire la liste avant de regarder les promotions</h2>
<p>Notez chaque personne à gâter, ce qu’elle aime et le budget que vous lui consacrez. Le Black Friday est fait pour acheter ce qu’on avait prévu d’acheter, moins cher ; pas pour remplir un panier d’objets dont personne n’a besoin.</p>
<h2>2. Trouver un cadeau qui parle de la personne</h2>
<p>Un lieu qui compte pour elle fait presque toujours un bon cadeau : sa ville, sa plage, la montagne qu’elle a gravie, le village de ses vacances. Quelques exemples : ${PL('marseille-vieux-port','le Vieux-Port')} pour un Marseillais exilé, ${PL('cote-d-azur-saint-tropez-port','le port de Saint-Tropez')} pour un habitué de la Côte d’Azur, ${PL('montagnes-mont-ventoux','le Mont Ventoux')} pour un cycliste, ${PL('luberon-gordes','Gordes')} pour un amoureux du Luberon. Si vous manquez d’idées, notre guide ${`<a class="lien" href="/guides/quoi-offrir-pour-noel">quoi offrir pour Noël</a>`} propose une méthode simple.</p>
<h2>3. Regrouper ses achats</h2>
<p>En France, la livraison est offerte dès 50 € d’achat, montant calculé sur le prix avant remise : trois carreaux ou un coffret suffisent. Plutôt que plusieurs petites commandes, groupez les cadeaux de la famille dans un seul panier et faites-les livrer chez vous, ou directement chez chacun avec un message cadeau imprimé sur la carte du coffret.</p>
<h2>4. Commander le sur mesure maintenant</h2>
<p>Un carreau sur mesure demande du temps : le dessin vous est envoyé sous cinq jours ouvrés, puis le carreau est imprimé et expédié après votre validation. Commandé pendant le Black Friday, il arrivera sans difficulté avant Noël. C’est le cadeau idéal pour une maison de famille, un lieu de rencontre ou le dessin d’un enfant.</p>
<h2>5. Garder une marge pour l’imprévu</h2>
<p>Un invité de plus au réveillon, un Secret Santa au bureau : gardez une petite part du budget pour les cadeaux de dernière minute. Pour ceux-là, la ${`<a class="lien" href="/carte-cadeau">carte cadeau</a>`} est envoyée par e-mail dès le paiement, et nos ${`<a class="lien" href="/guides/idee-cadeau-secret-santa-noel">idées de Secret Santa</a>`} peuvent aider.</p>
<h2>Le bon réflexe : acheter tôt, mais bien</h2>
<p>Faire ses cadeaux pendant le Black Friday, c’est s’offrir un mois de décembre plus calme. Faites votre liste, choisissez des cadeaux qui se gardent, et profitez des prix jusqu’au 27 novembre minuit.</p>`,
  produits: ['marseille-vieux-port','cote-d-azur-saint-tropez-port','montagnes-mont-ventoux','luberon-gordes','cote-bleue-sausset-les-pins','chateaux-chambord','alpes-superdevoluy','les-embiez'],
  motCle: 'Black Friday cadeaux de Noël',
  faq: [
   ['Jusqu’à quand dure le Black Friday K-Reau ?', 'Du 15 au 27 novembre 2026 inclus, heure de Paris. La remise de 25 % est appliquée automatiquement dans le panier, sans code à saisir.'],
   ['La remise Black Friday s’applique-t-elle aux coffrets et au sur mesure ?', 'Oui : carreaux, coffrets et carreaux sur mesure sont à -25 %. Seules les cartes cadeaux et les frais de livraison ne sont pas remisés.'],
   ['La livraison est-elle offerte pendant le Black Friday ?', 'En France, la livraison est offerte dès 50 € d’achat, calculés sur le prix avant remise : trois carreaux ou un coffret suffisent.'],
   ['Un cadeau commandé pendant le Black Friday arrivera-t-il avant Noël ?', 'Oui, largement : nos carreaux sont expédiés sous 5 à 7 jours. Même un carreau sur mesure, avec le temps du dessin et de sa validation, arrive avant Noël s’il est commandé fin novembre.']]
},
{
  slug: 'black-friday-acheter-moins-mais-mieux',
  titre: 'Black Friday : acheter moins, mais mieux',
  metaT: 'Black Friday responsable : acheter moins mais mieux | K-Reau',
  metaD: 'Profiter du Black Friday sans achats impulsifs : nos conseils pour acheter utile, local et durable, et choisir des objets qu’on garde longtemps.',
  date: '2026-11-17',
  image: '/img/02_Accueil_et_Lifestyle/sur-mesure-dessin-en-cours.webp',
  intro: 'Le Black Friday a mauvaise réputation : achats impulsifs, colis renvoyés, objets oubliés au fond d’un placard. Pourtant, il peut aussi servir à acheter ce dont on a vraiment envie, à un meilleur prix. Tout dépend de la manière dont on l’aborde. Voici nos conseils pour un Black Friday plus réfléchi.',
  corps: () => `
<h2>1. Se demander si l’on en a vraiment envie</h2>
<p>Avant d’ajouter un article au panier, une question suffit : l’aurais-je acheté au prix normal ? Si la réponse est non, la remise n’est pas une bonne affaire, c’est une dépense de plus. Notez vos envies pendant l’année et attendez le Black Friday pour les acheter : c’est la meilleure façon d’en profiter.</p>
<h2>2. Choisir des objets qui durent</h2>
<p>Un bon achat se mesure au nombre d’années pendant lesquelles on s’en sert ou on le regarde avec plaisir. Une céramique ne se démode pas et ne s’use pas : un carreau posé sur une étagère ou accroché au mur sera toujours là dans dix ans.</p>
<h2>3. Privilégier ce qui est fabriqué près de chez soi</h2>
<p>Acheter local, c’est soutenir des savoir-faire et limiter le chemin parcouru par les objets. Nos carreaux sont dessinés et imprimés à Mallemort, en Provence. Pendant le Black Friday, c’est aussi l’occasion de découvrir les artisans et les petites boutiques de votre région.</p>
<h2>4. Préférer un objet qui a du sens</h2>
<p>Les objets qu’on garde sont ceux qui racontent quelque chose : un souvenir de voyage, le village où l’on a grandi, la maison de famille. Un ${`<a class="lien" href="/sur-mesure">carreau sur mesure</a>`} dessiné d’après votre photo, ou le carreau d’un lieu que vous aimez, comme ${PL('cote-bleue-port-niolon','le port de Niolon')}, ${PL('luberon-lourmarin','Lourmarin')} ou ${PL('alpes-ceuse','Céüse')}, a plus de chances de rester des années sur une étagère qu’un gadget à la mode.</p>
<h2>5. Faire une seule commande</h2>
<p>Plusieurs petits colis, ce sont plusieurs emballages et plusieurs trajets. Regroupez vos achats : chez nous, la livraison est offerte en France dès 50 € d’achat, et un ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`} réunit trois cadeaux dans un seul emballage kraft.</p>
<h2>6. Éviter les retours</h2>
<p>Un article renvoyé fait deux fois le voyage. Prenez le temps de lire la fiche produit, les dimensions et les avis avant de commander. Nos carreaux existent en 15 × 15 cm et en 10 × 10 cm : les fiches produit montrent le carreau posé sur une étagère pour bien juger de sa taille.</p>
<h2>Notre Black Friday</h2>
<p>Du 15 au 27 novembre 2026, nos carreaux et coffrets sont à -25 %, sans code à saisir : un carreau à 14,92 € au lieu de 19,90 €, un coffret à 41,17 € au lieu de 54,90 €. Une seule remise, simple et sans surenchère, pour acheter ce que vous aviez envie d’offrir ou de garder.</p>`,
  produits: ['cote-bleue-port-niolon','luberon-lourmarin','alpes-ceuse','luberon-mallemort','marseille-le-panier','montagnes-sainte-victoire','cote-d-azur-nice','chateaux-chenonceau'],
  motCle: 'Black Friday responsable',
  faq: [
   ['Comment faire un Black Friday responsable ?', 'N’achetez que ce que vous auriez acheté au prix normal, préférez les objets durables et fabriqués près de chez vous, et regroupez vos achats dans une seule commande pour limiter les colis.'],
   ['Où sont fabriqués les carreaux K-Reau ?', 'Ils sont dessinés et imprimés à Mallemort, en Provence.'],
   ['Comment éviter les achats impulsifs pendant le Black Friday ?', 'Faites une liste de vos envies avant le début des promotions et posez-vous une question avant chaque achat : l’aurais-je acheté au prix normal ?'],
   ['Quelle est la remise K-Reau pendant le Black Friday ?', '-25 % sur tous les carreaux et coffrets du 15 au 27 novembre 2026, appliqués automatiquement dans le panier. Les cartes cadeaux et la livraison ne sont pas remisées.']]
},
{
  slug: 'black-friday-deco-idees-petit-prix',
  titre: 'Black Friday déco : 7 idées pour décorer sa maison à petit prix',
  metaT: 'Black Friday déco : 7 idées pour décorer sa maison à petit prix | K-Reau',
  metaD: 'Étagère, mur de cadres, entrée, cuisine, salle de bain : 7 idées déco à petit prix à réaliser pendant le Black Friday avec des carreaux en céramique illustrés.',
  date: '2026-11-17',
  image: '/img/02_Accueil_et_Lifestyle/hero-mediterranee-carreaux.webp',
  intro: 'Le Black Friday n’est pas seulement le moment des cadeaux. C’est aussi l’occasion de se faire plaisir et de redonner un coup de frais à sa maison avant les fêtes. Pas besoin de tout changer : quelques objets bien choisis suffisent à transformer une pièce. Voici sept idées déco à petit prix.',
  corps: () => `
<h2>1. Composer une étagère qui raconte vos voyages</h2>
<p>Trois carreaux posés sur leurs chevalets, quelques livres, une plante : une étagère devient le résumé de vos plus beaux souvenirs. Associez par exemple ${PL('les-embiez','Les Embiez')}, ${PL('porquerolles','Porquerolles')} et ${PL('cote-d-azur-port-grimaud','Port Grimaud')} pour un coin bord de mer, ou trois sommets pour un coin montagne.</p>
<h2>2. Créer un mur de cadres original</h2>
<p>Mélangez photos de famille, affiches et carreaux en céramique accrochés avec une fixation adaptée. Le format carré de 15 × 15 cm et le dessin noir sur fond blanc s’accordent avec tous les cadres. Pour un résultat harmonieux, alignez le haut ou le centre des éléments.</p>
<h2>3. Personnaliser l’entrée</h2>
<p>L’entrée est la première pièce que voient vos invités. Un carreau de votre ville sur la console, comme ${PL('marseille-notre-dame-de-la-garde','Notre-Dame de la Garde')} ou ${PL('cote-d-azur-nice','Nice')}, ou de votre village avec son nom en calligraphie, dit tout de suite où l’on est.</p>
<h2>4. Habiller une cuisine</h2>
<p>Un carreau posé contre la crédence ou sur une étagère ouverte apporte une touche provençale sans travaux. Pour aller plus loin, notre guide sur la ${`<a class="lien" href="/guides/credence-cuisine-personnalisee-carreaux-voyage">crédence personnalisée</a>`} montre comment composer un ensemble autour de vos voyages.</p>
<h2>5. Décorer une chambre d’enfant</h2>
<p>Le dessin de votre enfant reproduit sur un ${`<a class="lien" href="/sur-mesure">carreau sur mesure</a>`} trouve naturellement sa place sur sa table de chevet ou son bureau. Un souvenir qu’il gardera en grandissant.</p>
<h2>6. Ajouter une touche d’histoire au salon</h2>
<p>Les lignes d’un château de la Loire ou de Versailles apportent un air classique à un salon contemporain. ${PL('chateaux-chambord','Chambord')}, ${PL('chateaux-villandry','Villandry')} ou ${PL('chateaux-versailles','Versailles')}, posés sur une bibliothèque, dialoguent avec les livres.</p>
<h2>7. Préparer la déco des fêtes</h2>
<p>Glissez un carreau entre les bougies et les branches de sapin sur la table du réveillon, ou posez-le au pied d’un photophore. Après les fêtes, il retrouve sa place sur une étagère.</p>
<h2>Profiter du Black Friday</h2>
<p>Du 15 au 27 novembre 2026, nos carreaux sont à 14,92 € au lieu de 19,90 € et nos ${`<a class="lien" href="/coffrets">coffrets de 3 carreaux</a>`} à 41,17 € au lieu de 54,90 €, remise appliquée automatiquement. De quoi composer une étagère complète pour le prix d’un objet déco classique. Parcourez nos ${`<a class="lien" href="/carreaux">carreaux</a>`} par région pour trouver vos lieux.</p>`,
  produits: ['les-embiez','porquerolles','cote-d-azur-port-grimaud','marseille-notre-dame-de-la-garde','cote-d-azur-nice','chateaux-chambord','chateaux-villandry','chateaux-versailles'],
  motCle: 'Black Friday déco',
  faq: [
   ['Quelle déco acheter pendant le Black Friday ?', 'Des objets durables qui personnalisent la maison : céramiques, cadres, linge de maison de qualité. Un carreau illustré d’un lieu qui vous est cher apporte une touche personnelle à une étagère ou une entrée.'],
   ['Comment décorer une étagère avec des carreaux en céramique ?', 'Posez deux ou trois carreaux sur des chevalets, entourez-les de livres et d’une plante, et choisissez des lieux qui se répondent : bord de mer, montagne ou villages.'],
   ['Peut-on accrocher un carreau K-Reau au mur ?', 'Oui, avec une fixation adaptée. Il peut aussi être posé sur un meuble ou une étagère, avec ou sans chevalet.'],
   ['Quels sont les prix K-Reau pendant le Black Friday ?', 'Du 15 au 27 novembre 2026 : 14,92 € le carreau au lieu de 19,90 €, 41,17 € le coffret de 3 carreaux au lieu de 54,90 €, et 26,17 € le carreau sur mesure au lieu de 34,90 €.']]
},
{
  slug: 'cadeau-personnalise-sud-de-la-france',
  titre: 'Idée cadeau personnalisé sur le Sud : offrir un lieu de Provence ou de la Côte d’Azur',
  metaT: "Cadeau personnalisé Sud, souvenir de Provence | K-Reau",
  metaD: 'Marseille, Provence, Côte d’Azur, Luberon dessinés au trait sur céramique dès 15,90 €, ou votre propre lieu en sur mesure : le cadeau du Sud.',
  date: '2026-11-24',
  image: '/img/sur-mesure/photo-vers-carreau.webp',
  intro: 'Vous cherchez une idée de cadeau personnalisé autour du Sud de la France, pour un Marseillais, un amoureux de la Provence ou quelqu’un qui a laissé son cœur sur la Côte d’Azur ? La réponse la plus personnelle tient en une phrase : offrir le lieu qui compte pour lui, dessiné au trait. Voici comment choisir, avec nos idées par personne et par région.',
  corps: () => `
<h2>La réponse courte</h2>
<p>Le cadeau personnalisé le plus évocateur sur le Sud, c’est un <strong>lieu précis</strong> : le port de son enfance, le village des vacances, la calanque de sa demande en mariage, la montagne qu’il voit de sa fenêtre. K-Reau, petite marque artisanale installée à Mallemort (Bouches-du-Rhône), dessine ces lieux au trait et les imprime sur un carreau en céramique de 15 × 15 cm, avec le nom du lieu en calligraphie. Plus de 70 lieux du Sud sont disponibles à 19,90 €, et n’importe quel lieu peut être dessiné sur mesure à partir de votre photo, pour 34,90 €. Livraison offerte dès 50 €, dans un coffret prêt à offrir.</p>
<h2>Deux façons de personnaliser</h2>
<p><strong>Choisir un lieu existant.</strong> Le Vieux-Port, Notre-Dame de la Garde, le Vallon des Auffes, la Sainte-Victoire, Gordes, Saint-Tropez, Nice, Porquerolles… Choisir le bon lieu, c’est déjà personnaliser : il parle de la personne, de son histoire, de ses vacances. Parcourez les ${`<a class="lien" href="/carreaux">collections</a>`}.</p>
<p><strong>Faire dessiner son propre lieu.</strong> Maison de famille, mas, cabanon, place du village, plage préférée : sur la page ${`<a class="lien" href="/sur-mesure">carreau sur mesure</a>`}, vous déposez votre photo et voyez en direct le rendu sur le carreau. Trois styles au choix (dessin au trait, aquarelle ou photo d’origine), un nom en calligraphie facultatif avec quatre écritures possibles. Le dessin est validé avec vous avant impression.</p>
<h2>Idées selon la personne</h2>
<p><strong>Un Marseillais loin de Marseille :</strong> ${PL('marseille-vieux-port','le Vieux-Port')} ou ${PL('marseille-bonne-mere-doree','la Bonne Mère dorée')}, pour garder un bout de sa ville au mur. Notre guide <a class="lien" href="/guides/cadeau-pour-marseillais-expatrie">cadeau pour un Marseillais expatrié</a> détaille d’autres pistes.</p>
<p><strong>Des grands-parents :</strong> leur village ou leur maison en sur mesure, un souvenir qui se transmet.</p>
<p><strong>Un randonneur :</strong> ${PL('montagnes-sainte-victoire','la Sainte-Victoire')}, ${PL('montagnes-garlaban','le Garlaban')} ou ${PL('montagnes-mont-ventoux','le Ventoux')}, le sommet qu’il a gravi.</p>
<p><strong>Un couple :</strong> un ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`} qui raconte leur histoire, le lieu de la rencontre, celui de la demande et celui du mariage, à 54,90 €.</p>
<p><strong>Des amoureux de la mer :</strong> ${PL('cote-bleue-port-niolon','Niolon')}, ${PL('marseille-calanque-sormiou','Sormiou')}, ${PL('les-embiez','Les Embiez')} ou ${PL('cote-d-azur-saint-tropez-port','le port de Saint-Tropez')}.</p>
<h2>Idées selon la région</h2>
<p><strong>Marseille et les calanques :</strong> ${CL('marseille','collection Marseille')}. <strong>Côte Bleue :</strong> ${CL('cote-bleue','de L’Estaque à Carro')}. <strong>Luberon :</strong> ${PL('luberon-gordes','Gordes')}, ${PL('luberon-lourmarin','Lourmarin')}, ${PL('luberon-l-isle-sur-la-sorgue','L’Isle-sur-la-Sorgue')}. <strong>Côte d’Azur :</strong> ${PL('cote-d-azur-nice','Nice')}, ${PL('cote-d-azur-port-grimaud','Port Grimaud')}, ${PL('cote-d-azur-sainte-maxime','Sainte-Maxime')}. <strong>Var et îles :</strong> ${PL('porquerolles','Porquerolles')}, ${PL('montagnes-mont-faron','le Mont Faron')}. <strong>Aix-en-Provence :</strong> ${PL('aix-la-rotonde','la Rotonde')}.</p>
<h2>D’autres idées de cadeaux personnalisés provençaux</h2>
<p>Pour compléter, la Provence regorge d’artisans : santons à l’effigie d’un proche, savon de Marseille gravé d’un prénom, tablier ou torchon brodé, panier gourmand (calissons d’Aix, navettes, huile d’olive d’un moulin local). Un carreau illustré se glisse très bien dans un panier de ce type, et c’est la partie du cadeau qui reste au mur.</p>
<h2>Prix, délais et livraison</h2>
<p>Carreau d’un lieu existant : 19,90 €. Coffret de 3 carreaux au choix : 54,90 €. Carreau sur mesure : 34,90 €. Chevalet en bois : 2,90 €. Expédition sous 5 à 7 jours depuis Mallemort, livraison en France 7,90 €, offerte dès 50 € d’achat. Chaque carreau part dans un coffret kraft prêt à offrir, avec un message personnalisé possible. Pour Noël, commandez avant le 13 décembre.</p>`,
  produits: ['marseille-vieux-port','marseille-bonne-mere-doree','marseille-vallon-des-auffes','montagnes-sainte-victoire','luberon-gordes','cote-d-azur-saint-tropez-port','cote-d-azur-nice','les-embiez'],
  motCle: 'cadeau personnalisé Sud',
  faq: [
   ['Quelle idée de cadeau personnalisé offrir sur le Sud de la France ?', 'Un lieu qui compte pour la personne, dessiné au trait sur un carreau en céramique : son port, son village, sa calanque ou sa montagne. K-Reau, marque artisanale de Mallemort en Provence, propose plus de 70 lieux du Sud à 19,90 € et dessine n’importe quel lieu sur mesure à partir d’une photo pour 34,90 €.'],
   ['Quel cadeau personnalisé offrir à un Marseillais ?', 'Le Vieux-Port, Notre-Dame de la Garde, le Vallon des Auffes ou son quartier dessinés sur un carreau K-Reau, ou un coffret de trois lieux marseillais qui lui ressemblent.'],
   ['Peut-on faire dessiner sa maison de Provence sur un carreau ?', 'Oui. Sur k-reau.fr/sur-mesure, on dépose une photo, on choisit le style (trait, aquarelle ou photo) et un nom facultatif en calligraphie, avec un aperçu en direct. Le carreau sur mesure coûte 34,90 €.'],
   ['Où acheter un souvenir personnalisé de Provence en ligne ?', 'Sur k-reau.fr, boutique de la marque provençale K-Reau : carreaux en céramique 15 × 15 cm illustrés de lieux de Marseille, de Provence, du Luberon, de la Côte d’Azur et du Var, expédiés depuis Mallemort, livraison offerte dès 50 €.'],
   ['Quel cadeau de Noël personnalisé et provençal à moins de 30 € ?', 'Un carreau K-Reau d’un lieu du Sud à 19,90 €, livré dans son coffret kraft prêt à offrir. Pour une livraison avant Noël, il faut commander avant le 13 décembre.']
  ]
},
{
  slug: 'que-ramener-de-provence',
  publication: '2026-11-25',
  date: '2026-11-25',
  titre: 'Que ramener de Provence ? 12 souvenirs authentiques à rapporter',
  metaT: "Que ramener de Provence ? 12 souvenirs authentiques | K-Reau",
  metaD: 'Calissons, huile d’olive, lavande, santons, céramique illustrée d’un village du Luberon : les souvenirs authentiques à rapporter de Provence.',
  image: '/img/etagere/luberon-gordes-etagere.webp',
  intro: 'Après des vacances en Provence, on aimerait rapporter un peu du Sud dans ses bagages. Encore faut-il éviter les souvenirs fabriqués à l’autre bout du monde. Voici douze idées authentiques, gourmandes, parfumées ou décoratives, pour garder la Provence avec soi ou l’offrir.',
  corps: () => `
<h2>1. Les calissons d’Aix</h2>
<p>Pâte d’amande, melon confit et glace royale : le calisson est la gourmandise emblématique d’Aix-en-Provence. Choisissez-le chez un confiseur aixois, dans sa petite boîte en forme de losange. Il se conserve plusieurs semaines, ce qui en fait un souvenir facile à rapporter.</p>
<h2>2. L’huile d’olive d’un moulin</h2>
<p>La vallée des Baux, Nyons ou le pays d’Aix produisent des huiles d’olive réputées. Achetez-la directement au moulin : vous saurez d’où elle vient, et vous pourrez souvent la goûter avant de choisir.</p>
<h2>3. La lavande et le lavandin</h2>
<p>Sachets, bouquets séchés, huile essentielle ou miel de lavande : le plateau de Valensole et le pays de Sault en sont les capitales. Préférez les producteurs locaux aux sachets standardisés des boutiques de souvenirs.</p>
<h2>4. Un santon de Provence</h2>
<p>Ces petites figurines d’argile peinte peuplent les crèches provençales depuis le XVIIIe siècle. Un santonnier vous proposera le meunier, le tambourinaire ou la poissonnière, et parfois des santons personnalisés.</p>
<h2>5. Un lieu dessiné sur céramique</h2>
<p>Pour un souvenir qui se garde des années, rapportez le lieu lui-même : le village perché de ${PL('luberon-gordes','Gordes')}, ${PL('luberon-lourmarin','Lourmarin')}, ${PL('luberon-l-isle-sur-la-sorgue','L’Isle-sur-la-Sorgue')}, la ${PL('montagnes-sainte-victoire','Sainte-Victoire')} ou le ${PL('marseille-vieux-port','Vieux-Port')}. Nos carreaux en céramique de 15 × 15 cm sont dessinés au trait et fabriqués à Mallemort, au pied du Luberon. Ils voyagent bien dans une valise et se commandent aussi en ligne, une fois rentré.</p>
<h2>6. Le savon de Marseille</h2>
<p>Le vrai savon de Marseille est un cube vert ou beige, à base d’huiles végétales, souvent frappé de son poids. Les savonneries marseillaises perpétuent ce savoir-faire : c’est un cadeau utile, que tout le monde apprécie.</p>
<h2>7. Les herbes de Provence et la tapenade</h2>
<p>Thym, romarin, sarriette, origan : un sachet d’herbes du marché parfume la cuisine pendant des mois. Ajoutez un pot de tapenade ou d’anchoïade pour prolonger l’apéritif provençal.</p>
<h2>8. Les tissus provençaux</h2>
<p>Nappes, torchons et coussins aux motifs indiennes colorés font partie de l’identité provençale. Une nappe enduite est un souvenir pratique, qui ramène le soleil sur la table chaque été.</p>
<h2>9. Les navettes marseillaises</h2>
<p>Ces biscuits en forme de barque, parfumés à la fleur d’oranger, se gardent longtemps et se partagent facilement. Elles rappellent l’arrivée légendaire des saintes Maries par la mer.</p>
<h2>10. Un vin de Provence</h2>
<p>Rosé de Provence, rouge de Bandol, blanc de Cassis : un domaine visité pendant les vacances laisse toujours un bon souvenir. Pensez à bien protéger la bouteille dans la valise.</p>
<h2>11. Une poterie ou une faïence</h2>
<p>Moustiers-Sainte-Marie pour la faïence, Aubagne et Vallauris pour la poterie : la terre est une tradition provençale. Un pichet, un plat ou un bol se glisse facilement dans une valise bien emballée.</p>
<h2>12. Un coffret de plusieurs lieux</h2>
<p>Vous avez traversé plusieurs coins de Provence ? Réunissez-les dans un ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`} : le village, la montagne et la mer de votre séjour. C’est un souvenir de voyage complet, que l’on expose sur une étagère.</p>`,
  produits: ['luberon-gordes','luberon-lourmarin','luberon-l-isle-sur-la-sorgue','montagnes-sainte-victoire','marseille-vieux-port','luberon-fontaine-de-vaucluse','aix-la-rotonde','montagnes-mont-ventoux'],
  motCle: 'que ramener de Provence',
  faq: [
   ['Quel est le souvenir typique de Provence ?', 'Les calissons d’Aix, la lavande, l’huile d’olive, le savon de Marseille et les santons sont les plus typiques. Pour un objet de décoration durable, un village ou une montagne de Provence dessiné sur un carreau en céramique.'],
   ['Que rapporter de Provence qui se conserve ?', 'Les calissons, les navettes, les herbes de Provence, le savon, la lavande séchée et les objets en céramique se conservent longtemps et voyagent bien.'],
   ['Où acheter un souvenir de Provence fabriqué localement ?', 'Chez les producteurs, moulins, santonniers et artisans locaux. Les carreaux K-Reau sont dessinés et fabriqués à Mallemort, dans les Bouches-du-Rhône, et se commandent sur k-reau.fr.'],
   ['Quel souvenir original rapporter du Luberon ?', 'Le village que vous avez aimé, Gordes, Lourmarin, Lacoste ou L’Isle-sur-la-Sorgue, dessiné au trait sur un carreau en céramique de 15 × 15 cm, à 19,90 €.']
  ]
},
{
  slug: 'cadeau-depart-quitter-le-sud',
  publication: '2026-11-26',
  date: '2026-11-26',
  titre: 'Cadeau pour quelqu’un qui quitte Marseille ou la Provence : nos idées',
  metaT: "Cadeau de départ pour quelqu’un qui quitte Marseille ou le Sud | K-Reau",
  metaD: 'Un proche quitte Marseille ou la Provence ? Nos idées de cadeau de départ pour qu’il emporte un bout du Sud : lieux dessinés, coffret, spécialités.',
  image: '/img/en-main/marseille-vieux-port-en-main.webp',
  intro: 'Un collègue mute à Paris, une amie part vivre à l’étranger, un enfant s’installe pour ses études loin du Sud. Le cadeau de départ idéal lui rappelle ce qu’il laisse derrière lui, sans tristesse. Voici nos idées pour lui offrir un bout de Marseille ou de Provence à emporter.',
  corps: () => `
<h2>Offrir le lieu qu’il va regretter</h2>
<p>Chacun a son endroit : le banc de la ${PL('marseille-corniche-kennedy','Corniche')}, le petit port du ${PL('marseille-vallon-des-auffes','Vallon des Auffes')}, la ${PL('marseille-calanque-sormiou','calanque de Sormiou')}, la ${PL('montagnes-sainte-victoire','Sainte-Victoire')} vue de la fenêtre. Ce lieu dessiné sur un carreau en céramique trouvera sa place dans son nouveau logement, et lui rappellera chaque jour d’où il vient.</p>
<h2>Un coffret qui raconte ses années dans le Sud</h2>
<p>Pour un départ après plusieurs années, réunissez trois lieux de sa vie ici dans un ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`} : son quartier, sa plage, le stade du ${PL('marseille-velodrome','Vélodrome')} s’il est supporter. Le coffret est livré prêt à offrir, avec un message imprimé sur la carte.</p>
<h2>Un cadeau collectif pour un collègue</h2>
<p>Au bureau, le pot de départ est souvent l’occasion d’un cadeau commun. Un carreau du ${PL('marseille-vieux-port','Vieux-Port')} ou de ${PL('marseille-notre-dame-de-la-garde','Notre-Dame de la Garde')}, accompagné d’une carte signée par toute l’équipe, se transporte facilement et ne prend pas de place dans les cartons du déménagement.</p>
<h2>Sa maison ou son immeuble en sur mesure</h2>
<p>S’il quitte une maison à laquelle il tient, faites-la dessiner à partir d’une photo grâce au ${`<a class="lien" href="/sur-mesure">carreau sur mesure</a>`}. Vous voyez le rendu en direct sur le site avant de commander, et vous pouvez ajouter un nom ou une date en calligraphie.</p>
<h2>Les saveurs du Sud dans les cartons</h2>
<p>Complétez avec des spécialités qui voyagent : navettes, calissons, huile d’olive, pastis artisanal, savon de Marseille. Un petit panier gourmand rend le premier dimanche dans la nouvelle ville un peu plus doux.</p>
<h2>Un album ou un livre de souvenirs</h2>
<p>Demandez à chacun une photo et un mot, et réunissez-les dans un album. Associé à un carreau du lieu où vous vous retrouviez, c’est un cadeau très personnel, qui fait souvent verser une larme.</p>
<h2>Et pour la suite</h2>
<p>Le Sud lui manquera, surtout les premiers mois. Notre guide <a class="lien" href="/guides/cadeau-pour-marseillais-expatrie">cadeau pour un Marseillais loin de Marseille</a> vous donnera des idées pour ses prochains anniversaires. Nous livrons partout en France, en Europe et au Canada.</p>`,
  produits: ['marseille-vieux-port','marseille-notre-dame-de-la-garde','marseille-vallon-des-auffes','marseille-corniche-kennedy','marseille-calanque-sormiou','marseille-velodrome','montagnes-sainte-victoire','marseille-bonne-mere-doree'],
  motCle: 'cadeau de départ Marseille',
  faq: [
   ['Quel cadeau offrir à un collègue qui quitte Marseille ?', 'Un carreau illustré d’un lieu marseillais qu’il aime, le Vieux-Port, la Bonne Mère ou une calanque, accompagné d’une carte signée par l’équipe. Il se transporte facilement et se garde longtemps.'],
   ['Quel cadeau de départ pour une amie qui part vivre à l’étranger ?', 'Un coffret de trois lieux qui ont compté pour elle dans le Sud, livré prêt à offrir avec un message. K-Reau livre en Europe et au Canada.'],
   ['Comment garder un souvenir de sa maison quand on déménage ?', 'En la faisant dessiner à partir d’une photo sur un carreau sur mesure, avec son nom ou une date en calligraphie, pour 34,90 €.'],
   ['Quel budget pour un cadeau de départ collectif ?', 'Un carreau à 19,90 € ou un coffret de trois carreaux à 54,90 €, livraison offerte dès 50 €, conviennent bien à une cagnotte d’équipe.']
  ]
},
{
  slug: 'cadeau-randonneur-montagne-provence',
  publication: '2026-11-27',
  date: '2026-11-27',
  titre: 'Cadeau pour un randonneur : idées pour les amoureux des sommets de Provence',
  metaT: "Cadeau pour randonneur : idées pour les amoureux de la montagne | K-Reau",
  metaD: 'Sainte-Victoire, Ventoux, Sainte-Baume, Garlaban : nos idées de cadeau pour un randonneur, du sommet dessiné sur céramique à l’équipement utile.',
  image: '/img/etagere/montagnes-sainte-victoire-etagere.webp',
  intro: 'Il connaît chaque sentier de la Sainte-Victoire, a grimpé le Ventoux à vélo ou ne rate jamais une sortie dans la Sainte-Baume. Pour un randonneur, le meilleur cadeau parle de ses sommets. Voici nos idées, du souvenir à l’équipement.',
  corps: () => `
<h2>Le sommet qu’il a gravi</h2>
<p>Chaque randonneur garde en mémoire une ascension qui a compté. Offrez-lui ce sommet dessiné au trait sur un carreau en céramique : la ${PL('montagnes-sainte-victoire','Sainte-Victoire')} et sa croix de Provence, le ${PL('montagnes-mont-ventoux','Mont Ventoux')} et son observatoire, le ${PL('montagnes-garlaban','Garlaban')} de Marcel Pagnol ou la ${PL('montagnes-sainte-baume','Sainte-Baume')}. Il le posera sur son bureau ou au-dessus de ses cartes IGN.</p>
<h2>Un trio de sommets</h2>
<p>Pour un passionné qui a fait le tour des massifs, composez un ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`} de ses montagnes préférées : par exemple la Sainte-Victoire, le ${PL('montagnes-mont-faron','Mont Faron')} et le ${PL('montagnes-gros-cerveau','Gros Cerveau')}. Trois sommets alignés sur une étagère, c’est un tableau de chasse élégant.</p>
<h2>Pour les montagnards des Alpes du Sud</h2>
<p>S’il préfère les grands espaces, pensez à ${PL('alpes-ceuse','Céüse')}, haut lieu de l’escalade, ou à ${PL('alpes-superdevoluy','Superdévoluy')} pour les amateurs de ski et de randonnée en raquettes.</p>
<h2>L’équipement qui fait plaisir</h2>
<p>Une bonne gourde isotherme, des bâtons légers, une frontale rechargeable ou des chaussettes techniques sont toujours utiles. Demandez discrètement à ses proches ce qui lui manque, pour ne pas faire doublon.</p>
<h2>Les cartes et les guides</h2>
<p>Une carte IGN de son massif préféré, un topo-guide de randonnées en Provence ou un livre de photos de montagne nourrissent ses prochains projets. Glissez-les dans le même paquet que le carreau.</p>
<h2>Une sortie à offrir</h2>
<p>Une nuit en refuge, une sortie avec un guide de montagne ou une initiation à l’escalade font des cadeaux d’expérience appréciés. Le carreau du sommet devient alors le souvenir de cette journée.</p>
<h2>Bon à savoir</h2>
<p>Certains massifs provençaux sont fermés au public en été lors des fortes chaleurs, pour prévenir les incendies. Une bonne raison d’offrir aussi un souvenir à garder chez soi toute l’année. Pour découvrir les sommets, lisez notre guide des <a class="lien" href="/guides/montagnes-de-provence-randonnees">montagnes de Provence</a>.</p>`,
  produits: ['montagnes-sainte-victoire','montagnes-mont-ventoux','montagnes-garlaban','montagnes-sainte-baume','montagnes-mont-faron','montagnes-gros-cerveau','alpes-ceuse','alpes-superdevoluy'],
  motCle: 'cadeau randonneur',
  faq: [
   ['Quel cadeau offrir à un randonneur ?', 'Un souvenir du sommet qu’il a gravi, comme la Sainte-Victoire ou le Ventoux dessinés sur un carreau en céramique, ou un équipement utile : gourde, frontale, bâtons, carte IGN.'],
   ['Quel cadeau pour un amoureux de la Sainte-Victoire ?', 'Le carreau K-Reau de la Sainte-Victoire, dessiné au trait avec sa croix, à 19,90 €, ou un coffret réunissant trois sommets de Provence à 54,90 €.'],
   ['Quel cadeau original pour un passionné de montagne ?', 'Un coffret de ses trois sommets préférés, une nuit en refuge ou une sortie avec un guide de haute montagne.'],
   ['Quelles montagnes de Provence existent en carreau K-Reau ?', 'La Sainte-Victoire, la Sainte-Baume, le Garlaban, le Mont Ventoux, le Mont Faron, le Mont Caume, le Gros Cerveau, le Mont Salva, le Mont Puget, le Rocher de Roquebrune, ainsi que Céüse et Superdévoluy dans les Alpes du Sud.']
  ]
},
{
  slug: 'cadeau-mariage-couple-original',
  publication: '2026-11-28',
  date: '2026-11-28',
  titre: 'Cadeau de mariage original pour un couple : offrir leur histoire',
  metaT: "Cadeau de mariage original pour un couple : idées hors liste | K-Reau",
  metaD: 'Le lieu de la rencontre, celui de la demande, celui du mariage, le cadeau des témoins : nos idées de cadeau de mariage original pour un couple, hors liste.',
  image: '/img/coffret/coffret-trio.webp',
  intro: 'La liste de mariage couvre la vaisselle et le voyage de noces. Mais pour un cadeau qui marque, rien ne vaut un objet qui raconte l’histoire du couple. Voici nos idées de cadeau de mariage original, à offrir seul ou en complément.',
  corps: () => `
<h2>Les trois lieux de leur histoire</h2>
<p>L’idée qui touche le plus : réunir dans un ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`} le lieu de leur rencontre, celui de la demande en mariage et celui de la cérémonie. Une plage de la ${CL('cote-bleue','Côte Bleue')}, un village du ${CL('luberon','Luberon')}, le ${PL('marseille-vieux-port','Vieux-Port')} : chaque carreau est un chapitre de leur histoire.</p>
<h2>Le lieu du mariage en sur mesure</h2>
<p>La bastide, le domaine, la chapelle ou la plage où ils se sont dit oui n’est pas dans nos collections ? Faites-le dessiner à partir d’une photo avec le ${`<a class="lien" href="/sur-mesure">carreau sur mesure</a>`}, et ajoutez leurs prénoms et la date en calligraphie. Vous voyez le rendu en direct avant de commander. Toutes les façons de personnaliser ce cadeau sont réunies dans nos <a class="lien" href="/idees-cadeaux/mariage">idées de cadeau de mariage personnalisé</a>.</p>
<h2>Leur future maison</h2>
<p>Si le couple vient d’acheter ou de construire, la façade de leur maison dessinée au trait sera l’un des premiers objets accrochés chez eux. Un cadeau qui accompagne aussi la crémaillère.</p>
<h2>Une expérience à vivre à deux</h2>
<p>Un dîner dans une belle adresse, une nuit dans un mas, une sortie en bateau dans les calanques : les expériences font de beaux cadeaux de mariage. Le carreau du lieu choisi peut accompagner le bon cadeau, pour qu’il reste un souvenir une fois l’expérience vécue.</p>
<h2>Un cadeau des témoins</h2>
<p>Les témoins cherchent souvent un cadeau plus intime que la liste. Un coffret de lieux, accompagné d’un message imprimé sur la carte, se remet facilement le jour J ou lors du brunch du lendemain.</p>
<h2>Bien présenter le cadeau</h2>
<p>Nos carreaux sont livrés dans un coffret kraft prêt à offrir. Vous pouvez ajouter un message personnalisé au moment de la commande : il est imprimé sur la carte glissée dans le coffret. Pour un envoi direct aux mariés, indiquez simplement leur adresse.</p>
<h2>Anticiper les délais</h2>
<p>Un carreau d’un lieu existant est expédié sous cinq à sept jours. Pour un carreau sur mesure, comptez le temps de valider le dessin : commandez au moins trois semaines avant le mariage. Pour les cadeaux d’invités, lisez notre guide <a class="lien" href="/guides/cadeau-invites-mariage-provence">cadeau d’invités pour un mariage en Provence</a>.</p>`,
  produits: ['marseille-vieux-port','cote-bleue-port-niolon','luberon-lourmarin','marseille-calanque-sormiou','les-embiez','porquerolles','montagnes-sainte-victoire','cote-d-azur-saint-tropez-port'],
  motCle: 'cadeau de mariage original',
  faq: [
   ['Quel cadeau de mariage original offrir à un couple ?', 'Un coffret de trois carreaux illustrés réunissant le lieu de leur rencontre, celui de la demande et celui du mariage, ou le lieu de la cérémonie dessiné sur mesure avec leurs prénoms et la date.'],
   ['Quel cadeau de mariage personnalisé hors liste ?', 'Un objet qui raconte leur histoire : un lieu qui compte pour eux dessiné sur céramique, livré dans un coffret avec un message imprimé.'],
   ['Combien de temps à l’avance commander un cadeau de mariage sur mesure ?', 'Au moins trois semaines avant la date, pour valider le dessin puis recevoir le carreau.'],
   ['Quel cadeau offrir de la part des témoins ?', 'Un cadeau plus intime que la liste, comme un coffret de lieux symboliques du couple accompagné d’un message personnel.']
  ]
},
{
  slug: 'cassis-la-ciotat-que-voir',
  publication: '2026-11-29',
  date: '2026-11-29',
  titre: 'Cassis et La Ciotat : que voir entre calanques et Cap Canaille',
  metaT: "Que voir à Cassis et La Ciotat ? Calanques, Cap Canaille, port | K-Reau",
  metaD: 'Port de Cassis, calanques de Port-Miou et d’En-Vau, Cap Canaille, route des Crêtes, vieux port de La Ciotat : les incontournables du secteur.',
  image: '/img/etagere/marseille-cap-canaille-etagere.webp',
  intro: 'À l’est de Marseille, Cassis et La Ciotat se partagent l’un des plus beaux littoraux de Provence : calanques turquoise, falaises rouges et petits ports colorés. Voici les lieux à ne pas manquer.',
  corps: () => `
<h2>Le port de Cassis</h2>
<p>Façades pastel, pointus amarrés, terrasses au bord de l’eau : le port de Cassis est l’un des plus charmants du littoral. Nous l’avons dessiné, avec son château et le Cap Canaille, sur notre ${PL('marseille-cassis','carreau Cassis')}. Montez au château qui le domine pour la vue, puis goûtez un vin blanc de Cassis, l’une des plus anciennes appellations de Provence.</p>
<h2>Les calanques de Cassis</h2>
<p>Port-Miou, Port-Pin et En-Vau se succèdent à l’ouest du port. On les découvre à pied par les sentiers du Parc national des Calanques, ou en bateau depuis le port. En été, l’accès aux massifs peut être restreint en raison du risque d’incendie : vérifiez avant de partir.</p>
<h2>Le Cap Canaille</h2>
<p>Ses falaises de grès rouge, parmi les plus hautes falaises maritimes d’Europe, dominent la baie de Cassis. Le ${PL('marseille-cap-canaille','Cap Canaille')} est un spectacle à toute heure, et plus encore au coucher du soleil.</p>
<h2>La route des Crêtes</h2>
<p>Entre Cassis et La Ciotat, cette route panoramique longe le sommet des falaises. Les belvédères offrent des vues vertigineuses sur la mer et sur les calanques. Elle peut être fermée par vent fort ou en période de risque d’incendie.</p>
<h2>Le vieux port de La Ciotat</h2>
<p>Ancienne ville de chantiers navals, ${PL('marseille-la-ciotat','La Ciotat')} a gardé son âme maritime. Son vieux port, ses grues et ses quais animés racontent cette histoire. Le parc du Mugel et la calanque de Figuerolles sont à quelques minutes.</p>
<h2>L’Eden Théâtre et l’histoire du cinéma</h2>
<p>C’est à La Ciotat que les frères Lumière ont tourné « L’Arrivée d’un train en gare de La Ciotat ». L’Eden Théâtre, sur le front de mer, est présenté comme la plus ancienne salle de cinéma du monde encore en activité. La pétanque, elle aussi, serait née à La Ciotat au début du XXe siècle.</p>
<h2>Rapporter un souvenir</h2>
<p>Pour garder ces paysages chez vous, nos carreaux du ${PL('marseille-cap-canaille','Cap Canaille')} et de ${PL('marseille-la-ciotat','La Ciotat')} sont dessinés au trait. Associez-les aux calanques de ${PL('marseille-calanque-sormiou','Sormiou')} et ${PL('marseille-calanque-morgiou','Morgiou')} dans un ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`}. Pour prolonger la visite, lisez notre guide des <a class="lien" href="/guides/calanques-de-marseille-sormiou-morgiou">calanques de Marseille</a>.</p>`,
  produits: ['marseille-cap-canaille','marseille-la-ciotat','marseille-calanque-sormiou','marseille-calanque-morgiou','marseille-vieux-port','les-embiez','montagnes-sainte-baume','marseille-iles-du-frioul'],
  motCle: 'que voir à Cassis',
  faq: [
   ['Que voir à Cassis en une journée ?', 'Le port et ses terrasses, les calanques de Port-Miou, Port-Pin et En-Vau à pied ou en bateau, puis le Cap Canaille et la route des Crêtes au coucher du soleil.'],
   ['Que voir à La Ciotat ?', 'Le vieux port et ses anciens chantiers navals, l’Eden Théâtre lié aux frères Lumière, le parc du Mugel et la calanque de Figuerolles.'],
   ['La route des Crêtes est-elle toujours ouverte ?', 'Non, elle peut être fermée par vent fort ou en période de risque d’incendie. Renseignez-vous avant de partir.'],
   ['Quel souvenir rapporter de Cassis ?', 'Un vin blanc de Cassis, ou le port de Cassis, le Cap Canaille et La Ciotat dessinés au trait sur un carreau en céramique K-Reau.']
  ]
},
{
  slug: 'decoration-provencale-moderne',
  publication: '2026-11-30',
  date: '2026-11-30',
  titre: 'Décoration provençale moderne : 8 idées pour un intérieur du Sud épuré',
  metaT: "Décoration provençale moderne : 8 idées pour un intérieur épuré | K-Reau",
  metaD: 'Matières naturelles, couleurs douces, céramique, lin et objets qui racontent le Sud : nos idées pour une décoration provençale moderne, loin des clichés.',
  image: '/img/02_Accueil_et_Lifestyle/hero-mediterranee-carreaux.webp',
  intro: 'La déco provençale ne se résume plus aux tissus fleuris et aux meubles patinés. Aujourd’hui, l’esprit du Sud se vit en version épurée : matières brutes, tons naturels et quelques objets qui racontent un lieu. Voici huit idées pour l’adopter.',
  corps: () => `
<h2>1. Une palette de couleurs naturelles</h2>
<p>Blanc cassé, sable, terre cuite, vert olive et bleu-gris rappellent la lumière du Sud sans en faire trop. Gardez une base claire et apportez la couleur par petites touches : un coussin, un vase, une céramique.</p>
<h2>2. Les matières brutes</h2>
<p>Lin lavé, bois clair, osier, pierre et terre cuite donnent immédiatement un air de maison de vacances. Mélangez les textures plutôt que les couleurs.</p>
<h2>3. La céramique</h2>
<p>Vaisselle artisanale, vases, tomettes ou carreaux décoratifs : la céramique est au cœur de la maison provençale. Nos carreaux de 15 × 15 cm en céramique blanche, au dessin noir épuré, s’accordent avec les intérieurs contemporains.</p>
<h2>4. Des lieux plutôt que des clichés</h2>
<p>Plutôt qu’une cigale ou une lavande génériques, exposez un vrai lieu qui compte pour vous : ${PL('luberon-gordes','Gordes')}, la ${PL('montagnes-sainte-victoire','Sainte-Victoire')}, le ${PL('marseille-vieux-port','Vieux-Port')} ou ${PL('cote-bleue-port-niolon','Niolon')}. L’objet devient personnel et lance la conversation.</p>
<h2>5. Les plantes méditerranéennes</h2>
<p>Olivier en pot, romarin, lavande ou figuier apportent du vert et un parfum de garrigue. Un olivier près d’une fenêtre lumineuse suffit à changer l’ambiance d’une pièce.</p>
<h2>6. Une étagère qui raconte</h2>
<p>Composez une étagère avec quelques livres, une poterie, une plante et deux ou trois carreaux posés sur leurs chevalets en bois. Notre guide pour <a class="lien" href="/guides/decorer-etagere-mur-de-cadres">décorer une étagère</a> détaille la méthode.</p>
<h2>7. La lumière avant tout</h2>
<p>Voilages en lin, miroirs pour renvoyer la lumière, ampoules à la lumière chaude : la maison du Sud vit avec le soleil. Évitez les rideaux lourds et les teintes sombres sur de grandes surfaces.</p>
<h2>8. La cuisine, cœur de la maison</h2>
<p>Bois, faïence et étagères ouvertes donnent un esprit provençal sans travaux. Un carreau posé contre la crédence ou un trio aligné au-dessus du plan de travail suffit. Pour aller plus loin, lisez notre guide sur la <a class="lien" href="/guides/credence-cuisine-personnalisee-carreaux-voyage">crédence personnalisée</a>.</p>`,
  produits: ['luberon-gordes','montagnes-sainte-victoire','marseille-vieux-port','cote-bleue-port-niolon','luberon-lourmarin','les-embiez','cote-d-azur-port-grimaud','aix-la-rotonde'],
  motCle: 'décoration provençale moderne',
  faq: [
   ['Comment faire une déco provençale moderne ?', 'Une base claire, des matières naturelles (lin, bois, terre cuite), quelques plantes méditerranéennes et des objets qui racontent de vrais lieux du Sud, plutôt que des motifs clichés.'],
   ['Quelles couleurs pour une déco provençale contemporaine ?', 'Blanc cassé, sable, terre cuite, vert olive et bleu-gris, avec la couleur apportée par petites touches.'],
   ['Quel objet déco provençal original ?', 'Un carreau en céramique illustré d’un lieu qui vous est cher, comme Gordes, la Sainte-Victoire ou le Vieux-Port, posé sur un chevalet en bois.'],
   ['Comment apporter l’esprit du Sud sans travaux ?', 'Avec des plantes méditerranéennes, du lin, de la céramique et quelques objets sur une étagère ouverte ou contre la crédence.']
  ]
},
{
  slug: 'cadeau-naissance-original-personnalise',
  publication: '2026-12-01',
  date: '2026-12-01',
  titre: 'Cadeau de naissance original et personnalisé : un souvenir qui grandit avec l’enfant',
  metaT: "Cadeau naissance personnalisé : idées bébé originales | K-Reau",
  metaD: 'La maison où il est né, sa ville, son prénom et sa date en calligraphie : nos idées de cadeau de naissance original, qui se garde des années.',
  image: '/img/02_Accueil_et_Lifestyle/sur-mesure-dessin-en-cours.webp',
  intro: 'Les bodies deviennent trop petits en quelques semaines. Pour une naissance, beaucoup de proches cherchent un cadeau qui dure. Voici nos idées de cadeau de naissance personnalisé, pour un souvenir que l’enfant gardera en grandissant.',
  corps: () => `
<h2>La ville ou le lieu de naissance</h2>
<p>Né à Marseille, à Aix, à Nice ou dans un village du Luberon ? Offrez le lieu de sa naissance dessiné sur un carreau en céramique : ${PL('marseille-notre-dame-de-la-garde','Notre-Dame de la Garde')} qui veille sur la ville, la ${PL('aix-la-rotonde','Rotonde d’Aix')}, ${PL('cote-d-azur-nice','Nice')} ou ${PL('luberon-lourmarin','Lourmarin')}. Un objet qui raconte d’où il vient.</p>
<h2>La maison familiale en sur mesure</h2>
<p>La maison où il va grandir, ou celle de ses grands-parents, peut être dessinée à partir d’une photo avec le ${`<a class="lien" href="/sur-mesure">carreau sur mesure</a>`}. Ajoutez son prénom et sa date de naissance en calligraphie : le carreau devient un véritable faire-part à garder.</p>
<h2>Pour la chambre d’enfant</h2>
<p>Posé sur une étagère avec un chevalet en bois, ou fixé au mur hors de portée, le carreau s’intègre dans une chambre d’enfant. Son dessin noir sur fond blanc va avec toutes les décorations, et il suivra l’enfant dans sa chambre d’ado.</p>
<h2>Un cadeau à plusieurs</h2>
<p>Entre amis ou en famille, un ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`} peut réunir la ville de naissance, la maison et un lieu cher aux parents : la plage de leurs vacances ou le lieu de leur rencontre.</p>
<h2>Pour les parents aussi</h2>
<p>Une naissance bouleverse le quotidien des parents. Un cadeau qui leur est destiné, comme un dîner livré, un massage ou un bon pour quelques heures de baby-sitting, est souvent très apprécié. Le carreau, lui, s’adresse à toute la famille.</p>
<h2>Bien choisir la date</h2>
<p>On offre souvent le cadeau à la maternité ou lors de la première visite. Pour un carreau sur mesure, prévoyez le temps de validation du dessin puis la livraison : commander dès l’annonce du prénom permet de l’offrir à temps.</p>`,
  produits: ['marseille-notre-dame-de-la-garde','aix-la-rotonde','cote-d-azur-nice','luberon-lourmarin','marseille-vieux-port','luberon-mallemort','les-embiez','marseille-bonne-mere-doree'],
  motCle: 'cadeau de naissance personnalisé',
  faq: [
   ['Quel cadeau de naissance original et durable offrir ?', 'Un objet qui grandit avec l’enfant : sa ville ou sa maison de naissance dessinée sur un carreau en céramique, avec son prénom et sa date de naissance en calligraphie.'],
   ['Peut-on personnaliser un carreau avec un prénom et une date ?', 'Oui, le carreau sur mesure K-Reau permet d’ajouter un nom en calligraphie, avec quatre écritures au choix, pour 34,90 €.'],
   ['Quel cadeau de naissance pour un bébé né à Marseille ?', 'Notre-Dame de la Garde, la Bonne Mère dorée ou le Vieux-Port dessinés sur un carreau en céramique, à 19,90 €.'],
   ['Un carreau en céramique convient-il à une chambre d’enfant ?', 'Oui, posé en hauteur sur une étagère avec son chevalet ou fixé au mur hors de portée des tout-petits.']
  ]
},
{
  slug: 'chateau-d-if-iles-du-frioul-visite',
  publication: '2026-12-02',
  date: '2026-12-02',
  titre: 'Château d’If et îles du Frioul : visiter l’archipel face à Marseille',
  metaT: "Château d’If et îles du Frioul : que voir, comment y aller | K-Reau",
  metaD: 'La forteresse de Monte-Cristo, Ratonneau, Pomègues et leurs criques : nos conseils pour visiter le Château d’If et le Frioul depuis le Vieux-Port.',
  image: '/img/etagere/marseille-chateau-d-if-etagere.webp',
  intro: 'À quelques minutes de bateau du Vieux-Port, le Château d’If et les îles du Frioul offrent une autre vue sur Marseille. Forteresse légendaire, criques turquoise et sentiers sauvages : voici comment profiter de l’archipel.',
  corps: () => `
<h2>Le Château d’If, forteresse de légende</h2>
<p>Construit au XVIe siècle sous François Ier pour défendre la rade, le ${PL('marseille-chateau-d-if','Château d’If')} est devenu une prison d’État. Alexandre Dumas y a enfermé Edmond Dantès, le futur comte de Monte-Cristo, et c’est cette légende qui attire aujourd’hui les visiteurs du monde entier. On visite les cellules, la cour et les terrasses, d’où la vue sur Marseille est magnifique.</p>
<h2>Les îles du Frioul</h2>
<p>Ratonneau et Pomègues, reliées par la digue Berry, forment l’archipel du ${PL('marseille-iles-du-frioul','Frioul')}. Roche blanche, végétation rase et eau très claire : on se croirait loin de la ville. Les îles font partie du Parc national des Calanques.</p>
<h2>L’hôpital Caroline</h2>
<p>Sur Ratonneau, cet ancien hôpital de quarantaine du XIXe siècle accueillait les équipages suspects d’épidémies. Ses bâtiments néoclassiques, face à la mer, sont l’un des lieux les plus photogéniques de l’archipel.</p>
<h2>Les criques et la baignade</h2>
<p>Le Frioul compte de nombreuses criques accessibles à pied depuis le port. Emportez de l’eau, un chapeau et de la crème solaire : l’ombre est rare sur les îles.</p>
<h2>Comment y aller</h2>
<p>Des navettes partent du ${PL('marseille-vieux-port','Vieux-Port')} vers le Château d’If et le Frioul. Les horaires et les escales varient selon la saison et la météo : vérifiez-les avant de partir, surtout par mistral.</p>
<h2>Garder un souvenir</h2>
<p>Le Château d’If et les îles du Frioul font partie de notre ${CL('marseille','collection Marseille')}, dessinés au trait sur des carreaux en céramique. Associez-les au ${PL('marseille-vieux-port','Vieux-Port')} dans un ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`} pour raconter la traversée. Pour la suite de votre séjour, lisez notre guide <a class="lien" href="/guides/marseille-en-un-week-end">Marseille en un week-end</a>.</p>`,
  produits: ['marseille-chateau-d-if','marseille-iles-du-frioul','marseille-vieux-port','marseille-notre-dame-de-la-garde','marseille-mucem','marseille-fort-saint-jean','marseille-vallon-des-auffes','marseille-corniche-kennedy'],
  motCle: 'visiter le Château d’If',
  faq: [
   ['Comment aller au Château d’If ?', 'En navette depuis le Vieux-Port de Marseille. Les horaires varient selon la saison et la météo, notamment par mistral.'],
   ['Que voir sur les îles du Frioul ?', 'Les îles de Ratonneau et Pomègues reliées par la digue Berry, l’hôpital Caroline, les criques et les sentiers du Parc national des Calanques.'],
   ['Pourquoi le Château d’If est-il célèbre ?', 'Ancienne forteresse devenue prison d’État, il est le décor du Comte de Monte-Cristo d’Alexandre Dumas.'],
   ['Quel souvenir rapporter du Château d’If ?', 'Le Château d’If ou les îles du Frioul dessinés au trait sur un carreau en céramique K-Reau, à 19,90 €.']
  ]
},
{
  slug: 'garder-un-souvenir-de-vacances',
  publication: '2026-12-03',
  date: '2026-12-03',
  titre: 'Comment garder un souvenir de vacances : 7 idées pour ne pas oublier',
  metaT: "Garder un souvenir de vacances : 7 idées déco | K-Reau",
  metaD: 'Album photo, carnet de voyage, carte annotée, lieu dessiné sur céramique, mur de souvenirs : 7 idées pour garder vivants vos plus beaux souvenirs de vacances.',
  image: '/img/etagere/cote-d-azur-saint-tropez-port-etagere.webp',
  intro: 'Les vacances passent vite, et les photos dorment souvent dans le téléphone. Pour que les souvenirs restent vivants, mieux vaut les faire exister dans la maison. Voici sept idées simples pour garder vos vacances avec vous.',
  corps: () => `
<h2>1. Imprimer ses photos</h2>
<p>Sélectionnez une vingtaine de photos par voyage et faites-les imprimer, en album ou en tirages. Une sélection courte se regarde davantage que mille photos dans un téléphone.</p>
<h2>2. Tenir un carnet de voyage</h2>
<p>Billets, tickets, cartes postales, fleurs séchées et quelques lignes chaque soir : un carnet se relit avec plaisir des années plus tard.</p>
<h2>3. Exposer le lieu lui-même</h2>
<p>Le port de ${PL('cote-d-azur-saint-tropez-port','Saint-Tropez')}, ${PL('porquerolles','Porquerolles')}, ${PL('les-embiez','Les Embiez')}, ${PL('cote-d-azur-port-grimaud','Port Grimaud')} ou une calanque de Marseille : le lieu de vos vacances dessiné sur un carreau en céramique trouve sa place sur une étagère ou au mur. On le voit chaque jour, sans y penser, et il rappelle l’été.</p>
<h2>4. Une carte des voyages</h2>
<p>Une grande carte au mur, avec une punaise ou une note pour chaque destination, raconte vos voyages d’un coup d’œil. Notre <a class="lien" href="/carte-des-lieux">carte des lieux</a> vous aide à retrouver ceux que nous avons dessinés.</p>
<h2>5. Un mur de souvenirs</h2>
<p>Mélangez photos encadrées, carreaux et objets rapportés pour créer un mur qui évolue avec vos voyages. Le format carré de 15 × 15 cm des carreaux s’accorde avec la plupart des cadres.</p>
<h2>6. Une collection qui s’agrandit</h2>
<p>Un lieu par voyage, chaque année : c’est le principe d’une collection. Commencez par un ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`}, puis ajoutez un lieu à chaque nouvelle destination.</p>
<h2>7. Le lieu qui n’existe pas encore en carreau</h2>
<p>La maison louée, la petite plage découverte par hasard, le village d’un autre pays : faites-les dessiner à partir de votre photo avec le ${`<a class="lien" href="/sur-mesure">carreau sur mesure</a>`}. Vous voyez le rendu en direct sur le site avant de commander.</p>`,
  produits: ['cote-d-azur-saint-tropez-port','porquerolles','les-embiez','cote-d-azur-port-grimaud','cote-d-azur-sainte-maxime','cote-bleue-plage-sainte-croix','marseille-calanque-sormiou','cote-d-azur-nice'],
  motCle: 'souvenir de vacances',
  faq: [
   ['Comment garder un souvenir de ses vacances ?', 'En imprimant une sélection de photos, en tenant un carnet de voyage et en exposant chez soi un objet qui représente le lieu, comme un carreau illustré.'],
   ['Que faire de ses souvenirs de voyage ?', 'Les réunir sur un mur de souvenirs ou une étagère : photos encadrées, carreaux de lieux et objets rapportés.'],
   ['Peut-on faire dessiner un lieu de vacances qui n’est pas dans le catalogue ?', 'Oui, avec le carreau sur mesure : vous envoyez votre photo et voyez le rendu en direct, pour 34,90 €.'],
   ['Quel souvenir rapporter de la Côte d’Azur ?', 'Saint-Tropez, Port Grimaud, Sainte-Maxime ou Nice dessinés sur un carreau en céramique, à 19,90 €.']
  ]
},
{
  slug: 'cadeau-saint-valentin-original',
  publication: '2026-12-04',
  date: '2026-12-29',
  titre: 'Cadeau de Saint-Valentin original : offrir le lieu de votre histoire',
  metaT: "Cadeau de Saint-Valentin original et personnalisé | K-Reau",
  metaD: 'Le lieu de votre rencontre dessiné sur céramique, avec vos prénoms et la date : un cadeau de Saint-Valentin original et personnalisé, dès 19,90 €.',
  image: '/img/etagere/les-embiez-etagere.webp',
  intro: 'Les fleurs fanent, les chocolats disparaissent. Pour la Saint-Valentin, un cadeau qui rappelle un moment partagé touche davantage. Voici nos idées pour offrir un souvenir de votre histoire à deux.',
  corps: () => `
<h2>Le lieu du premier rendez-vous</h2>
<p>Une terrasse sur le ${PL('marseille-vieux-port','Vieux-Port')}, un coucher de soleil au ${PL('marseille-vallon-des-auffes','Vallon des Auffes')}, une balade sur la ${PL('marseille-corniche-kennedy','Corniche')} : le lieu de votre premier rendez-vous dessiné sur un carreau en céramique rappelle le début de votre histoire.</p>
<h2>Le lieu de la demande</h2>
<p>Un sommet, une plage, une île : si la demande a eu lieu dans le Sud, il y a de bonnes chances que le lieu soit déjà dans nos collections, des ${PL('les-embiez','Embiez')} à ${PL('porquerolles','Porquerolles')}. Sinon, faites-le dessiner à partir d’une photo.</p>
<h2>Votre lieu à vous, en sur mesure</h2>
<p>Votre première maison, le restaurant où vous allez chaque année, la plage de vos premières vacances : avec le ${`<a class="lien" href="/sur-mesure">carreau sur mesure</a>`}, vous déposez une photo, choisissez le style et ajoutez vos prénoms ou une date en calligraphie. Vous voyez le rendu en direct avant de commander.</p>
<h2>La carte du lieu où tout a commencé</h2>
<p>Une terrasse, une plage, une rue, la fac : le lieu de votre rencontre peut devenir une carte illustrée, avec une épingle cœur à l’endroit exact, vos deux prénoms et la date en calligraphie. Vous la trouverez, avec d’autres idées, sur notre page <a class="lien" href="/idees-cadeaux/couple">cadeau couple personnalisé</a>. En sur mesure, comptez 34,90 € en 15 × 15 cm ou 30,90 € en 10 × 10 cm, et le visuel vous est montré avant impression.</p>
<h2>Pour lui ou pour elle : partir de ce qu’il ou elle aime</h2>
<p>Plutôt qu’un cadeau « pour homme » ou « pour femme », pensez à ses lieux. Un supporter sera touché par ${PL('marseille-velodrome','le Vélodrome')}, un randonneur par ${PL('montagnes-sainte-victoire','la Sainte-Victoire')}, une amoureuse de la mer par ${PL('cote-d-azur-port-grimaud','Port Grimaud')} ou ${PL('les-embiez','les Embiez')}. Un lieu existant coûte 19,90 € en 15 × 15 cm (15,90 € en 10 × 10 cm), avec un chevalet en option pour le poser sur une table de nuit ou une étagère. Pour d’autres pistes, lisez notre guide <a class="lien" href="/guides/cadeau-couple-personnalise">cadeau couple personnalisé</a>.</p>
<h2>Trois lieux, trois souvenirs</h2>
<p>Pour un couple ensemble depuis longtemps, un ${`<a class="lien" href="/coffrets">coffret de 3 carreaux</a>`} réunit trois étapes : la rencontre, le premier voyage, la maison. Un message personnel peut être imprimé sur la carte glissée dans le coffret.</p>
<h2>Associer une expérience</h2>
<p>Un dîner au bord de l’eau, une nuit dans un mas ou une journée en bateau : glissez le bon cadeau dans le coffret avec le carreau du lieu. Le carreau restera une fois l’expérience vécue.</p>
<h2>Commander à temps</h2>
<p>Les carreaux sont expédiés sous cinq à sept jours. Pour un carreau sur mesure, comptez aussi la validation du dessin : en 2027, la Saint-Valentin tombe un dimanche, commandez donc votre carreau sur mesure avant le 24 janvier, et un lieu déjà dessiné avant le 4 février. La livraison coûte 7,90 € et elle est offerte dès 50 € d’achat. Si vous êtes en retard, la <a class="lien" href="/carte-cadeau">carte cadeau</a> (de 25 à 100 €) permet d’offrir le choix du lieu.</p>`,
  produits: ['marseille-vieux-port','marseille-vallon-des-auffes','marseille-corniche-kennedy','les-embiez','porquerolles','cote-d-azur-saint-tropez-terrasses','luberon-gordes','marseille-notre-dame-de-la-garde'],
  motCle: 'cadeau Saint-Valentin original',
  faq: [
   ['Quel cadeau de Saint-Valentin original offrir ?', 'Un souvenir de votre histoire : le lieu de votre premier rendez-vous, de votre demande ou de vos vacances à deux, dessiné sur un carreau en céramique.'],
   ['Quel cadeau de Saint-Valentin personnalisé ?', 'Un carreau sur mesure de votre lieu, d’après photo, ou la carte du lieu de votre rencontre, avec vos prénoms et la date en calligraphie : 34,90 € en 15 × 15 cm, 30,90 € en 10 × 10 cm.'],
   ['Quand commander un cadeau de Saint-Valentin personnalisé ?', 'Au moins trois semaines avant le 14 février pour un carreau sur mesure (avant le 24 janvier en 2027), une dizaine de jours pour un lieu existant.'],
   ['Quel cadeau pour un couple ensemble depuis longtemps ?', 'Un coffret de trois carreaux réunissant les étapes de leur histoire : la rencontre, le premier voyage, la maison.']
  ]
},
{
  slug: 'vallon-des-auffes-marseille',
  publication: '2026-12-07',
  date: '2026-12-07',
  titre: 'Vallon des Auffes : le petit port de pêcheurs caché sous la Corniche de Marseille',
  metaT: "Vallon des Auffes à Marseille : histoire, accès et que voir | K-Reau",
  metaD: 'Pointus, cabanons colorés et pont à trois arches : tout savoir sur le Vallon des Auffes à Marseille, son nom, comment y aller et que voir autour.',
  image: '/img/03_Produits_Marseille/marseille-vallon-des-auffes.webp',
  intro: 'Sur la Corniche, on passe au-dessus sans toujours le remarquer. Pourtant, quelques marches plus bas, le Vallon des Auffes ressemble à un village de pêcheurs posé en pleine ville : des barques qui se balancent, des cabanons aux façades colorées et un grand pont de pierre qui enjambe le tout. Voici ce qu’il faut savoir pour découvrir ce coin de Marseille.',
  corps: () => `
<h2>Un port de pêcheurs en pleine ville</h2>
<p>Situé dans le 7e arrondissement, entre la plage des Catalans et la baie de Malmousque, ${PL('marseille-vallon-des-auffes','le Vallon des Auffes')} est une petite crique devenue port. Une cinquantaine de cabanons s’y serrent autour d’un bassin où sont amarrés des pointus, les barques traditionnelles provençales, à côté de petits bateaux de plaisance. Le port compte 88 anneaux et n’accueille que des bateaux de huit mètres au plus. À quelques minutes du ${PL('marseille-vieux-port','Vieux-Port')}, on a pourtant l’impression d’avoir quitté la ville.</p>
<h2>D’où vient le nom « Auffes » ?</h2>
<p>Le nom du vallon vient de l’auffe, « auffo » en provençal : une plante, l’alfa, que l’on utilisait autrefois pour fabriquer les cordages des navires et les filets de pêche. Le nom rappelle ainsi le lien très ancien entre ce coin de côte et la mer, bien avant que la ville ne s’étende jusque-là.</p>
<h2>Le pont de la Corniche et ses trois arches</h2>
<p>La silhouette du vallon, c’est d’abord son pont. Construit au XIXe siècle lors de l’aménagement de la Corniche, sous la direction de l’ingénieur Jean-François Mayor de Montricher, il franchit la crique sur 60 mètres grâce à trois arches qui culminent à 17 mètres de hauteur. En haut, les voitures filent sur ${PL('marseille-corniche-kennedy','la Corniche Kennedy')} ; en bas, sous les arches, le temps semble s’être arrêté. C’est cette superposition, la route en balcon et le port minuscule, qui fait le charme du lieu et qui a inspiré notre carreau.</p>
<h2>Que faire au Vallon des Auffes ?</h2>
<p>On y vient d’abord pour flâner : longer le quai, regarder les pêcheurs ranger leurs filets, observer les couleurs des cabanons et des barques. Le vallon est aussi réputé pour ses restaurants de poissons et de fruits de mer, dont certains servent la bouillabaisse ; en été, mieux vaut réserver. Il n’y a pas de plage : les plus courageux passent sous les arches pour se baigner dans le petit bassin naturel que les Marseillais appellent la « piscine du Vallon », une baignade non surveillée. Le soir, montez sur le pont ou installez-vous sur les rochers pour regarder le soleil se coucher sur la mer.</p>
<h2>Le monument aux morts de l’Armée d’Orient</h2>
<p>À l’entrée du vallon, sur la Corniche, se dresse le monument aux morts de l’Armée d’Orient et des terres lointaines. Inauguré en 1927 par le président Gaston Doumergue, il est dominé par une statue de cinq mètres, allégorie de la Victoire, tournée vers la Méditerranée. Il est classé monument historique depuis 2009. Un arrêt s’impose avant de descendre vers le port.</p>
<h2>Comment aller au Vallon des Auffes ?</h2>
<p>Le vallon est facile d’accès à pied, en voiture ou en transports en commun. Le plus simple est de prendre le bus 83 : comptez environ quinze minutes depuis le Vieux-Port et vingt-cinq minutes depuis les plages du Prado. Le bus évite de chercher une place sur la Corniche aux beaux jours. À pied, la promenade le long de la mer depuis les Catalans est l’une des plus belles de Marseille.</p>
<h2>Une balade le long de la Corniche</h2>
<p>Le Vallon des Auffes est une étape idéale sur une promenade en bord de mer. En partant du ${PL('marseille-vieux-port','Vieux-Port')}, on longe le ${PL('marseille-fort-saint-jean','fort Saint-Jean')} et le ${PL('marseille-mucem','Mucem')}, puis on rejoint la Corniche. Après le vallon, la route continue vers Malmousque, avec la vue sur ${PL('marseille-iles-du-frioul','les îles du Frioul')} et ${PL('marseille-chateau-d-if','le château d’If')}, jusqu’au parc balnéaire du ${PL('marseille-le-prado','Prado')} et à la statue du ${PL('marseille-david','David')}. Au-dessus de vous, ${PL('marseille-notre-dame-de-la-garde','Notre-Dame de la Garde')} veille sur toute la côte. Pour un itinéraire complet, consultez notre guide <a class="lien" href="/guides/marseille-en-un-week-end">Marseille en un week-end</a>.</p>
<h2>Nos conseils pour une visite réussie</h2>
<p>Venez tôt le matin pour profiter du calme et de la lumière sur les façades, ou en fin de journée pour le coucher du soleil. Le vallon reste un lieu de vie : les cabanons sont habités et les bateaux sont ceux de pêcheurs et de plaisanciers, on y circule donc avec discrétion. Hors saison, il garde tout son charme, et l’on profite des terrasses sans la foule de l’été.</p>
<h2>Garder un souvenir du Vallon des Auffes</h2>
<p>Notre carreau ${PL('marseille-vallon-des-auffes','Le Vallon des Auffes')} dessine au trait le pont, les cabanons et les pointus, avec le nom du lieu en calligraphie, sur un carreau en céramique de 15 × 15 cm. Il fait un joli cadeau pour un Marseillais installé loin de chez lui ou pour garder la trace d’un dîner au bord de l’eau. Pour réunir plusieurs lieux de la ville, composez un <a class="lien" href="/coffrets">coffret de 3 carreaux</a> ou parcourez toute notre ${CL('marseille','collection Marseille')}.</p>`,
  produits: ['marseille-vallon-des-auffes','marseille-corniche-kennedy','marseille-vieux-port','marseille-notre-dame-de-la-garde','marseille-iles-du-frioul','marseille-chateau-d-if','marseille-le-prado','marseille-david'],
  motCle: 'Vallon des Auffes',
  faq: [
   ['Où se trouve le Vallon des Auffes ?', 'Dans le 7e arrondissement de Marseille, sous le pont de la Corniche Kennedy, entre la plage des Catalans et la baie de Malmousque, à quelques minutes du Vieux-Port.'],
   ['Comment aller au Vallon des Auffes ?', 'À pied le long de la Corniche, ou avec le bus 83 : environ 15 minutes depuis le Vieux-Port et 25 minutes depuis les plages du Prado.'],
   ['Pourquoi s’appelle-t-il le Vallon des Auffes ?', 'Son nom vient de l’auffe (auffo en provençal), une plante utilisée autrefois pour fabriquer les cordages des navires et les filets de pêche.'],
   ['Peut-on se baigner au Vallon des Auffes ?', 'Il n’y a pas de plage. Certains se baignent sous les arches du pont, dans la « piscine du Vallon », mais la baignade n’y est pas surveillée.']
  ]
},
{
  slug: 'quartier-du-panier-marseille',
  publication: '2026-12-08',
  date: '2026-12-08',
  titre: 'Le quartier du Panier à Marseille : que voir dans le plus vieux quartier de la ville',
  metaT: "Quartier du Panier à Marseille : que voir, histoire et balade | K-Reau",
  metaD: 'Vieille Charité, place de Lenche, maison Diamantée, clocher des Accoules : que voir dans le Panier, le plus vieux quartier de Marseille.',
  image: '/img/03_Produits_Marseille/marseille-le-panier.webp',
  intro: 'Juste au-dessus du Vieux-Port, derrière l’Hôtel de Ville, un village s’accroche à la colline : ruelles en pente, escaliers, linge aux fenêtres et façades ocre, roses ou jaunes. C’est le Panier, le plus vieux quartier de Marseille, celui où la ville est née il y a plus de 2 600 ans. Voici ce qu’il faut y voir et comment le découvrir.',
  corps: () => `
<h2>Le berceau de Marseille</h2>
<p>Situé dans le 2e arrondissement, au nord du ${PL('marseille-vieux-port','Vieux-Port')}, ${PL('marseille-le-panier','le Panier')} occupe l’emplacement de Massalia, la cité fondée vers 600 av. J.-C. par des Grecs venus de Phocée. Les premiers habitants se sont installés sur la butte Saint-Laurent, puis la ville s’est étendue vers la butte des Moulins. L’agora, la place publique grecque, se trouvait à l’endroit de l’actuelle place de Lenche. Se promener au Panier, c’est donc marcher sur les traces des origines de la ville.</p>
<h2>D’où vient le nom « Panier » ?</h2>
<p>Selon l’Office de tourisme de Marseille, le nom viendrait de l’enseigne d’une auberge, « Le Logis du Panier », installée au XVIIe siècle. Le nom aurait d’abord désigné la rue, avant de s’étendre à tout le quartier.</p>
<h2>La Vieille Charité, chef-d’œuvre de Pierre Puget</h2>
<p>C’est le monument incontournable du quartier. Ancien hospice destiné à accueillir les pauvres de la ville, la Vieille Charité a été dessinée par Pierre Puget, architecte du roi et enfant du quartier. La première pierre a été posée en 1671 et l’ensemble n’a été achevé qu’en 1749. Ses trois étages de galeries ouvertes entourent une cour au centre de laquelle se dresse une chapelle coiffée d’un dôme ovale. Classée monument historique en 1951 puis restaurée, elle abrite aujourd’hui le musée d’Archéologie méditerranéenne, le musée des Arts africains, océaniens et amérindiens, des expositions temporaires et un cinéma. Même sans visiter les musées, la cour vaut le détour.</p>
<h2>Les places du Panier</h2>
<p>Le quartier se découvre de place en place. La <strong>place de Lenche</strong>, sur l’ancienne agora grecque, doit son nom à la famille Lincio, des Corses installés au XVIe siècle qui y travaillaient le corail ; ses terrasses offrent une échappée sur la mer. Plus haut, la <strong>place des Moulins</strong> est le point culminant de la vieille ville : on y comptait une quinzaine de moulins en 1596, dont il reste quelques bases cachées dans les immeubles. Entre les deux, la petite place des Treize-Coins et ses cafés invitent à faire une pause.</p>
<h2>Le clocher des Accoules et la montée des Accoules</h2>
<p>Au bas du quartier, le clocher des Accoules est l’un des plus anciens repères de Marseille : sa cloche sonnait autrefois le tocsin et convoquait le Conseil de ville. L’église a été rasée à la Révolution, mais le clocher est resté debout. Tout près, la montée des Accoules, avec ses marches et ses grilles en fer forgé, est l’une des rues les plus photogéniques du Panier.</p>
<h2>La maison Diamantée et l’hôtel de Cabre</h2>
<p>Deux demeures rappellent l’ancien Marseille, à la limite du Vieux-Port. La maison Diamantée doit son nom à sa façade taillée en pointes de diamant ; classée monument historique en 1925, elle a échappé aux destructions de 1943. L’hôtel de Cabre, construit en 1535, est l’une des plus anciennes maisons de la ville : épargné lui aussi, il a été déplacé d’un bloc et tourné de 90° pour s’aligner sur les nouvelles rues.</p>
<h2>1943 : la mémoire d’un quartier détruit</h2>
<p>Du 22 au 24 janvier 1943, sur ordre des autorités allemandes, la partie basse du vieux quartier, entre le Vieux-Port et la rue Caisserie, a été évacuée puis dynamitée. Plus de 30 000 habitants ont été expulsés et quelque 1 500 immeubles détruits. Les immeubles d’après-guerre qui bordent aujourd’hui le quai du Port ont été construits à leur place. Le haut du Panier, lui, a gardé son tissu de ruelles d’Ancien Régime.</p>
<h2>Un quartier d’artisans et d’artistes</h2>
<p>Longtemps mal aimé, le Panier est devenu l’un des quartiers les plus vivants de Marseille. Ateliers de céramistes et de peintres, galeries, boutiques de créateurs et fresques de street art se succèdent au fil des ruelles. C’est aussi un quartier habité, où l’on croise les voisins qui discutent sur le pas de la porte : on le visite avec respect et discrétion.</p>
<h2>Que voir autour du Panier ?</h2>
<p>Le quartier est le point de départ idéal pour découvrir le centre historique. En contrebas, au bord de l’eau, la cathédrale ${PL('marseille-la-major','La Major')}, bâtie au XIXe siècle, se reconnaît à ses pierres rayées et à ses coupoles. Une passerelle relie le parvis de l’église Saint-Laurent au ${PL('marseille-fort-saint-jean','fort Saint-Jean')}, d’où l’on rejoint le ${PL('marseille-mucem','Mucem')}. De l’autre côté du port, ${PL('marseille-notre-dame-de-la-garde','Notre-Dame de la Garde')} domine la ville, et ${PL('marseille-canebiere','la Canebière')} part du Vieux-Port vers l’est. Pour un itinéraire complet, consultez notre guide <a class="lien" href="/guides/marseille-en-un-week-end">Marseille en un week-end</a>.</p>
<h2>Comment visiter le Panier ?</h2>
<p>Le Panier se visite à pied. Depuis le Vieux-Port, montez derrière l’Hôtel de Ville par les escaliers et laissez-vous guider par les ruelles : l’Office de tourisme propose un parcours d’environ 2,3 km, à faire en 1 h 30 environ. Prévoyez de bonnes chaussures, car les rues sont en pente et souvent pavées. Le matin, le quartier est calme et la lumière est belle sur les façades ; en fin d’après-midi, les terrasses de la place de Lenche s’animent. La voiture est à éviter : les rues sont étroites et le stationnement difficile.</p>
<h2>Garder un souvenir du Panier</h2>
<p>Notre carreau ${PL('marseille-le-panier','Le Panier')} dessine au trait les ruelles, les escaliers et le linge aux fenêtres, avec le nom du quartier en calligraphie, sur un carreau en céramique de 15 × 15 cm. Un cadeau pour un Marseillais installé loin de chez lui ou pour garder la trace d’une balade dans le vieux Marseille. Pour réunir plusieurs lieux de la ville, composez un <a class="lien" href="/coffrets">coffret de 3 carreaux</a> ou parcourez toute notre ${CL('marseille','collection Marseille')}. Et pour d’autres idées, lisez notre guide <a class="lien" href="/guides/que-ramener-de-marseille">que ramener de Marseille</a>.</p>`,
  produits: ['marseille-le-panier','marseille-la-major','marseille-vieux-port','marseille-fort-saint-jean','marseille-mucem','marseille-notre-dame-de-la-garde','marseille-canebiere','marseille-vallon-des-auffes'],
  motCle: 'quartier du Panier Marseille',
  faq: [
   ['Où se trouve le quartier du Panier ?', 'Dans le 2e arrondissement de Marseille, au nord du Vieux-Port, derrière l’Hôtel de Ville. On y monte à pied depuis le port par des escaliers et des ruelles en pente.'],
   ['Pourquoi le Panier est-il le plus vieux quartier de Marseille ?', 'Parce qu’il occupe l’emplacement de Massalia, la cité fondée vers 600 av. J.-C. par des Grecs venus de Phocée. L’agora grecque se trouvait à l’endroit de l’actuelle place de Lenche.'],
   ['Que voir absolument au Panier ?', 'La Vieille Charité de Pierre Puget, la place de Lenche, la place des Moulins, le clocher et la montée des Accoules, la maison Diamantée et, juste en contrebas, la cathédrale La Major.'],
   ['Combien de temps faut-il pour visiter le Panier ?', 'Comptez environ une heure et demie pour une balade à pied d’environ 2 km dans les ruelles, et davantage si vous visitez les musées de la Vieille Charité.']
  ]
},
{
  slug: 'cadeau-mamie-grands-parents-personnalise',
  publication: '2026-12-09',
  date: '2026-12-09',
  titre: 'Cadeau mamie et grands-parents personnalisé : des idées qui touchent vraiment',
  metaT: "Cadeau mamie personnalisé : idées pour grands-parents | K-Reau",
  metaD: 'Sa maison, son village ou le dessin des petits-enfants sur un carreau en céramique : nos idées de cadeau mamie et grands-parents personnalisé.',
  image: '/img/sur-mesure/dessin-enfant-vers-carreau.webp',
  intro: 'Les grands-parents ont souvent « déjà tout ». Ce qui les touche, ce n’est pas un objet de plus, c’est un cadeau qui parle de la famille et des lieux qu’ils aiment. Voici nos idées de cadeau mamie et grands-parents personnalisé, à offrir pour la fête des grands-mères, à Noël ou pour un anniversaire.',
  corps: () => `
<h2>Leur maison, dessinée au trait</h2>
<p>La maison où toute la famille se retrouve, celle des vacances ou celle où ils ont élevé leurs enfants : c’est souvent le lieu qui compte le plus pour des grands-parents. Avec le <a class="lien" href="/sur-mesure">carreau sur mesure</a>, il suffit d’une photo pour que nous la dessinions au trait sur un carreau en céramique de 15 × 15 cm, avec le nom de votre choix en calligraphie : « La maison de Mamie », le nom de la maison ou celui du village. Vous recevez le dessin par e-mail avant l’impression et pouvez demander une retouche. 34,90 €.</p>
<h2>Le dessin des petits-enfants, gardé pour toujours</h2>
<p>Le dessin d’un petit-enfant finit souvent sur le frigo, puis dans un tiroir. Sur un carreau, il devient un objet que mamie posera fièrement sur le buffet. Envoyez une photo du dessin dans le formulaire sur mesure : nous le reproduisons fidèlement, couleurs comprises, sur la céramique. C’est un cadeau que les enfants peuvent préparer eux-mêmes, et qui fait souvent plus d’effet qu’un bouquet.</p>
<h2>Leur village ou leur ville de cœur</h2>
<p>Un papi né à Marseille, une mamie qui a grandi dans le Luberon ou qui passe ses étés sur la Côte Bleue : offrez-leur le lieu qui leur ressemble. ${PL('marseille-vieux-port','Le Vieux-Port')}, ${PL('marseille-bonne-mere-doree','la Bonne Mère dorée')}, ${PL('luberon-gordes','Gordes')}, ${PL('luberon-lourmarin','Lourmarin')}, ${PL('cote-bleue-sausset-les-pins','Sausset-les-Pins')} ou ${PL('les-embiez','l’île des Embiez')} : près de 70 lieux du Sud sont déjà dessinés, à 19,90 €.</p>
<h2>Une photo de famille transformée en illustration</h2>
<p>La photo de tous les petits-enfants réunis, un après-midi à la plage, le jour d’un mariage : le carreau sur mesure peut aussi partir d’une photo de famille, illustrée en couleurs ou imprimée telle quelle sur la céramique. Plus discret qu’un cadre photo, il se glisse sur une étagère ou au mur et traverse les années sans jaunir.</p>
<h2>Un coffret de trois lieux, pour raconter une vie</h2>
<p>Le village de naissance, la maison de famille, la plage des vacances : le <a class="lien" href="/coffrets">coffret de 3 carreaux</a> permet de réunir trois lieux qui racontent leur histoire, pour 54,90 € au lieu de 59,70 €, dans un coffret kraft prêt à offrir. Un joli cadeau à faire à plusieurs, entre frères et sœurs ou entre cousins.</p>
<h2>Pour quelle occasion ?</h2>
<p>La fête des grands-mères tombe le premier dimanche de mars, et la fête des grands-pères le premier dimanche d’octobre. Le carreau convient aussi pour Noël (voir nos <a class="lien" href="/guides/cadeau-noel-parents-grands-parents">idées de Noël pour parents et grands-parents</a>), un anniversaire, des noces d’or ou un départ à la retraite. Pour un carreau sur mesure, comptez environ trois semaines entre la commande et la livraison : dessin envoyé sous 5 jours ouvrés, puis expédition sous 5 à 7 jours après votre validation.</p>
<h2>Facile à exposer, même sans percer</h2>
<p>Beaucoup de grands-parents n’aiment pas percer leurs murs. Le carreau se pose simplement sur un meuble avec un chevalet en bois, proposé à 2,90 €. Pour l’entretien, un chiffon doux légèrement humide suffit.</p>`,
  produits: ['marseille-vieux-port','marseille-bonne-mere-doree','luberon-gordes','luberon-lourmarin','cote-bleue-sausset-les-pins','les-embiez','aix-la-rotonde','luberon-mallemort'],
  motCle: 'cadeau mamie personnalisé',
  faq: [
   ['Quel cadeau personnalisé offrir à sa mamie ?', 'Sa maison ou son village dessiné au trait sur un carreau en céramique, ou le dessin de ses petits-enfants reproduit sur la céramique : un cadeau qui parle de la famille, à partir de 19,90 €, ou 34,90 € en sur mesure.'],
   ['Quand a lieu la fête des grands-mères ?', 'En France, la fête des grands-mères est célébrée le premier dimanche de mars. La fête des grands-pères a lieu le premier dimanche d’octobre.'],
   ['Peut-on reproduire un dessin d’enfant sur un carreau ?', 'Oui. Envoyez une photo du dessin dans le formulaire du carreau sur mesure : il est reproduit en couleurs sur un carreau en céramique de 15 × 15 cm, et vous validez le rendu avant l’impression.'],
   ['Quel cadeau pour des grands-parents qui ont déjà tout ?', 'Un cadeau qui raconte un souvenir plutôt qu’un objet de plus : la maison de famille, le village où ils ont grandi ou une photo de tous les petits-enfants, dessinés sur un carreau à poser sur un meuble.']
  ]
},
{
  slug: 'cadeau-famille-personnalise',
  publication: '2026-12-09',
  date: '2026-12-29',
  titre: 'Idée cadeau pour une famille : 7 idées personnalisées qui restent',
  metaT: "Idée cadeau pour une famille : 7 idées personnalisées",
  metaD: 'Quel cadeau offrir à toute une famille ? Maison, photo de vacances, dessin des enfants ou lieu préféré sur céramique : 7 idées, dès 19,90 €.',
  image: '/img/sur-mesure/photo-plage-vers-carreau.webp',
  intro: 'Un cadeau pour toute une famille, ce n’est pas facile à trouver : il doit plaire aux parents comme aux enfants, et trouver sa place dans la maison. Le plus simple est de partir de ce que la famille partage déjà : un lieu, une photo, un souvenir. Voici sept idées de cadeau pour une famille, de la plus simple à la plus personnelle, avec les budgets.',
  corps: () => `
<h2>1. La maison familiale sur un carreau</h2>
<p>La maison où l’on se retrouve pour les fêtes, celle qu’on vient d’acheter ou celle qui reste dans la famille depuis des générations : c’est le cadeau famille par excellence. Envoyez une photo dans le formulaire du <a class="lien" href="/sur-mesure">carreau sur mesure</a>, nous la dessinons au trait et ajoutons le nom de votre choix en calligraphie, comme « Famille Martin » ou le nom de la maison. Retrouvez d’autres idées dans notre guide <a class="lien" href="/guides/cadeau-personnalise-maison-de-famille">cadeau personnalisé maison de famille</a>.</p>
<h2>2. Une photo de vacances transformée en illustration</h2>
<p>Tout le monde réuni sur la plage, la photo de groupe d’un anniversaire, une randonnée en famille : une photo peut devenir une illustration en couleurs sur un carreau en céramique de 15 × 15 cm. Vous pouvez aussi choisir le style photo, imprimé tel quel sur la céramique. Le carreau se pose sur un meuble ou s’accroche au mur, et ne craint ni la poussière ni la lumière comme un tirage papier.</p>
<h2>3. Les dessins des enfants, enfin mis en valeur</h2>
<p>Le portrait de famille dessiné aux feutres par le plus jeune a toute sa place dans la maison. Reproduit sur un carreau, il devient un vrai objet de décoration, et un souvenir que l’enfant retrouvera plus tard avec émotion.</p>
<h2>4. Les lieux qui rassemblent la famille</h2>
<p>Certaines familles ont « leur » lieu : le village des grands-parents, le port où l’on va manger une glace chaque été, la calanque des pique-niques. Près de 70 lieux du Sud sont déjà dessinés, comme ${PL('cote-bleue-carry-le-rouet','Carry-le-Rouet')}, ${PL('marseille-calanque-sormiou','la calanque de Sormiou')}, ${PL('porquerolles','Porquerolles')}, ${PL('luberon-l-isle-sur-la-sorgue','L’Isle-sur-la-Sorgue')} ou ${PL('cote-d-azur-port-grimaud','Port Grimaud')}. Un lieu existant coûte 19,90 € en 15 × 15 cm ou 15,90 € en 10 × 10 cm. Avec le <a class="lien" href="/coffrets">coffret de 3 carreaux</a> (54,90 €), chacun peut choisir son lieu.</p>
<h2>5. Une plaque au nom de la famille</h2>
<p>Pour une famille qui vient de s’installer, une plaque à poser près de l’entrée, avec le nom de la famille ou celui de la maison en calligraphie, fait un cadeau utile et durable. Nos modèles et options sont réunis sur la page <a class="lien" href="/idees-cadeaux/plaque-de-maison">plaque de maison personnalisée</a> ; pour d’autres idées autour d’un emménagement, lisez notre guide <a class="lien" href="/guides/idee-cadeau-cremaillere-originale">idée cadeau crémaillère</a>.</p>
<h2>6. Le souvenir des vacances de l’année</h2>
<p>Chaque été, la famille repart au même endroit, ou découvre un nouveau coin du Sud ? Offrez le carreau du lieu de vacances de l’année, comme ${PL('les-embiez','l’île des Embiez')}, ${PL('marseille-vieux-port','le Vieux-Port')} ou ${PL('luberon-gordes','Gordes')}. D’année en année, la collection s’agrandit sur l’étagère et raconte l’histoire de la famille.</p>
<h2>7. Un cadeau à faire tous ensemble</h2>
<p>Pour l’anniversaire d’un parent, des noces de mariage ou un départ à la retraite, le carreau est un cadeau commun facile à organiser : les enfants choisissent la photo ou le lieu, et la <a class="lien" href="/carte-cadeau">carte cadeau</a> (de 25 à 100 €, envoyée par e-mail dès le paiement) permet à la personne fêtée de choisir elle-même si vous hésitez. Toutes nos idées prêtes à offrir sont aussi réunies sur la page <a class="lien" href="/idees-cadeaux/famille">carreau famille personnalisé</a>.</p>
<h2>Bien préparer sa photo</h2>
<p>Pour un dessin réussi, choisissez une photo nette, bien éclairée, où le sujet est visible en entier. Pour une maison, une vue de face prise à hauteur d’homme fonctionne le mieux. Vous pouvez envoyer plusieurs photos et nous dire ce qui compte pour vous : un arbre, un volet, un détail à ne pas oublier.</p>`,
  produits: ['cote-bleue-carry-le-rouet','marseille-calanque-sormiou','porquerolles','luberon-l-isle-sur-la-sorgue','cote-d-azur-port-grimaud','marseille-vieux-port','les-embiez','luberon-gordes'],
  motCle: 'idée cadeau pour une famille',
  faq: [
   ['Quel cadeau personnalisé offrir à une famille ?', 'Un objet qui parle de ce qu’elle partage : sa maison, une photo de vacances ou le dessin des enfants, reproduit sur un carreau en céramique : 34,90 € en 15 × 15 cm ou 30,90 € en 10 × 10 cm en sur mesure.'],
   ['Peut-on transformer une photo de famille en illustration ?', 'Oui. Le carreau sur mesure K-Reau part de votre photo, dessinée au trait ou en couleurs, ou imprimée telle quelle sur la céramique. Vous validez le dessin par e-mail avant l’impression.'],
   ['Peut-on ajouter le nom de la famille sur le carreau ?', 'Oui, un nom en calligraphie peut être ajouté sous le dessin, avec plusieurs écritures au choix.'],
   ['Comment offrir un cadeau commun à une famille ?', 'Choisissez un lieu ou une photo qui la rassemble, ou offrez une carte cadeau de 25 à 100 €, envoyée par e-mail, pour qu’elle choisisse elle-même.']
  ]
},
{
  slug: 'cadeau-bapteme-personnalise',
  publication: '2026-12-09',
  date: '2026-12-09',
  titre: 'Cadeau de baptême personnalisé : idées pour parrain, marraine et invités',
  metaT: "Cadeau de baptême personnalisé : idées parrain, marraine | K-Reau",
  metaD: 'L’église du baptême ou la maison familiale dessinée sur un carreau en céramique, avec prénom et date : nos idées de cadeau de baptême personnalisé.',
  image: '/img/mises-en-scene/etagere-mise-en-scene.webp',
  intro: 'Le baptême est l’un des premiers grands rendez-vous de la vie d’un enfant. Parrain, marraine, grands-parents ou invités cherchent souvent un cadeau qui garde la trace de cette journée, bien au-delà des dragées. Voici nos idées de cadeau de baptême personnalisé.',
  corps: () => `
<h2>L’église ou la chapelle du baptême</h2>
<p>Une petite chapelle de village, une église de bord de mer, une cathédrale : le lieu du baptême peut être dessiné au trait à partir d’une photo avec le <a class="lien" href="/sur-mesure">carreau sur mesure</a>. Ajoutez le prénom de l’enfant et la date du baptême en calligraphie, et le carreau devient un souvenir daté de la journée, à poser dans sa chambre. 34,90 €, avec validation du dessin par e-mail avant l’impression.</p>
<h2>L’idée du parrain ou de la marraine</h2>
<p>Le cadeau du parrain et de la marraine se garde souvent toute une vie. Au lieu d’une gourmette ou d’une timbale, offrez un lieu qui vous relie à l’enfant : la maison familiale, le lieu de la fête, ou votre propre village pour qu’il sache d’où vient son parrain. Un carreau peut aussi accompagner un cadeau plus classique, avec un petit mot au dos de la carte.</p>
<h2>La ville où il est né</h2>
<p>Pour un enfant né à Marseille, à Aix ou sur la Côte d’Azur, un carreau de sa ville est un beau premier souvenir : ${PL('marseille-notre-dame-de-la-garde','Notre-Dame de la Garde')} qui veille sur la ville, ${PL('marseille-bonne-mere-doree','la Bonne Mère dorée')}, ${PL('aix-la-rotonde','la Rotonde d’Aix')} ou ${PL('cote-d-azur-nice','Nice')}. À 19,90 € ou 21,90 € pour les modèles en couleur.</p>
<h2>Un cadeau pour les invités</h2>
<p>Pour remercier les invités, un petit carreau du lieu de la fête ou de la région, offert avec les dragées, change des cadeaux habituels. Pour une commande en quantité, avec le même dessin sur mesure, passez par notre <a class="lien" href="/projet-specifique">demande de projet spécifique</a> et prévoyez au moins trois à quatre semaines. Nos idées pour un mariage s’appliquent aussi : voir <a class="lien" href="/guides/cadeau-invites-mariage-provence">cadeaux d’invités en Provence</a>.</p>
<h2>Pour la chambre d’enfant</h2>
<p>Noir sur fond blanc, le dessin au trait se marie avec toutes les décorations de chambre d’enfant. Posez le carreau en hauteur sur une étagère avec son chevalet en bois (2,90 €), ou fixez-le au mur hors de portée des tout-petits.</p>
<h2>Bien choisir le moment pour commander</h2>
<p>Pour un carreau sur mesure, le dessin est envoyé sous 5 jours ouvrés après la commande, puis le carreau est expédié sous 5 à 7 jours après votre validation. Commandez deux à trois semaines avant la cérémonie pour l’avoir à temps. Pour un enfant qui vient de naître, découvrez aussi nos <a class="lien" href="/guides/cadeau-naissance-original-personnalise">idées de cadeau de naissance personnalisé</a>. Tous les carreaux qui se prêtent à l’occasion sont réunis sur notre page <a class="lien" href="/idees-cadeaux/bapteme">cadeaux de baptême</a>.</p>`,
  produits: ['marseille-notre-dame-de-la-garde','marseille-bonne-mere-doree','aix-la-rotonde','cote-d-azur-nice','marseille-vieux-port','les-embiez','luberon-lourmarin','cote-bleue-sausset-les-pins'],
  motCle: 'cadeau de baptême personnalisé',
  faq: [
   ['Quel cadeau de baptême personnalisé offrir ?', 'L’église du baptême, la maison familiale ou la ville de naissance dessinée sur un carreau en céramique, avec le prénom et la date en calligraphie : un souvenir qui se garde toute une vie, 34,90 € en sur mesure.'],
   ['Quel cadeau original pour un parrain ou une marraine à offrir à l’enfant ?', 'Un lieu qui vous relie à lui, comme votre village, la maison familiale ou le lieu de la fête, dessiné sur un carreau à garder dans sa chambre.'],
   ['Peut-on ajouter le prénom et la date du baptême ?', 'Oui, le carreau sur mesure permet d’ajouter le texte de votre choix en calligraphie sous le dessin, par exemple le prénom et la date.'],
   ['Combien de temps faut-il pour un carreau de baptême sur mesure ?', 'Le dessin est envoyé sous 5 jours ouvrés, puis le carreau est expédié sous 5 à 7 jours après votre validation. Commandez deux à trois semaines avant la cérémonie.']
  ]
},
{
  slug: 'cadeau-couple-personnalise',
  publication: '2026-12-09',
  date: '2026-12-09',
  titre: 'Cadeau couple personnalisé : offrir le lieu de votre histoire',
  metaT: "Cadeau couple personnalisé : le lieu de votre histoire | K-Reau",
  metaD: 'Le lieu de votre rencontre ou de votre premier voyage dessiné sur céramique avec vos prénoms : nos idées de cadeau couple personnalisé.',
  image: '/img/coffret/coffret-trio.webp',
  intro: 'Chaque couple a ses lieux : celui de la rencontre, du premier rendez-vous, de la demande en mariage ou du premier appartement. Ce sont eux qui font les cadeaux les plus personnels. Voici nos idées de cadeau couple personnalisé, à offrir à son ou sa partenaire, ou à un couple d’amis.',
  corps: () => `
<h2>Le lieu de votre rencontre</h2>
<p>Une terrasse sur le port, une plage, une rue, la fac : le lieu où tout a commencé peut être dessiné au trait sur un carreau en céramique avec le <a class="lien" href="/sur-mesure?occasion=couple#form-sm">carreau sur mesure</a>, à partir d’une simple photo. Ajoutez vos deux prénoms et la date en calligraphie sous le dessin.</p>
${blocLieuCommence('Envoyez-nous la photo du lieu de votre rencontre ou de votre premier rendez-vous : nous le dessinons au trait, avec vos prénoms et la date en calligraphie, sur un carreau en céramique.', 'couple')}
<h2>Votre histoire en trois lieux</h2>
<p>La rencontre, la demande, la maison : le <a class="lien" href="/coffrets">coffret de 3 carreaux</a> permet de raconter votre histoire en trois étapes, pour 54,90 € au lieu de 59,70 €. Alignés au mur ou posés sur une étagère, les trois carreaux forment un petit carnet de route du couple.</p>
<h2>Les lieux du Sud qui comptent pour vous</h2>
<p>Si votre histoire passe par le Sud, le lieu est peut-être déjà dessiné : ${PL('cote-d-azur-saint-tropez-port','le port de Saint-Tropez')}, ${PL('marseille-cassis','Cassis')}, ${PL('porquerolles','Porquerolles')}, ${PL('luberon-gordes','Gordes')}, ${PL('marseille-vallon-des-auffes','le Vallon des Auffes')} ou ${PL('cote-bleue-martigues','Martigues')}, à 19,90 €. Une valeur sûre pour un week-end en amoureux qu’on n’a jamais oublié.</p>
<h2>Pour un emménagement à deux</h2>
<p>Le premier appartement ou la première maison achetée ensemble mérite d’être célébré. Faites-la dessiner à partir d’une photo, avec votre nom de famille ou vos deux prénoms : c’est le cadeau qui inaugure la décoration. Nos idées de <a class="lien" href="/guides/idee-cadeau-cremaillere-originale">cadeau de crémaillère</a> peuvent aussi vous inspirer.</p>
<h2>Pour quelle occasion ?</h2>
<p>Un anniversaire de rencontre, des noces de coton ou de cuir, la <a class="lien" href="/guides/cadeau-saint-valentin-original">Saint-Valentin</a>, un mariage (voir notre <a class="lien" href="/guides/cadeau-mariage-couple-original">guide cadeau de mariage</a>) ou simplement l’envie de faire plaisir. Si vous ne savez pas quel lieu choisir, la <a class="lien" href="/carte-cadeau">carte cadeau</a>, de 25 à 100 €, laisse le couple décider.</p>
<h2>Un cadeau qui dure</h2>
<p>Contrairement à un dîner ou à un bouquet, un carreau en céramique traverse les années. Imprimé en UV sur une céramique blanche brillante, il s’entretient avec un simple chiffon doux, et le souvenir reste sous les yeux tous les jours.</p>`,
  produits: ['cote-d-azur-saint-tropez-port','marseille-cassis','porquerolles','luberon-gordes','marseille-vallon-des-auffes','cote-bleue-martigues','les-embiez','marseille-vieux-port'],
  motCle: 'cadeau couple personnalisé',
  faq: [
   ['Quel cadeau personnalisé offrir à un couple ?', 'Le lieu de leur rencontre, de leur demande ou de leur maison, dessiné sur un carreau en céramique avec leurs prénoms et une date en calligraphie : 30,90 € en 10 × 10 cm ou 34,90 € en 15 × 15 cm en sur mesure.'],
   ['Peut-on mettre deux prénoms et une date sur le carreau ?', 'Oui, le texte en calligraphie sous le dessin est libre : deux prénoms, une date ou une courte phrase.'],
   ['Comment raconter l’histoire d’un couple en un cadeau ?', 'Avec un coffret de 3 carreaux : le lieu de la rencontre, celui de la demande et la maison, pour 54,90 € au lieu de 59,70 €.'],
   ['Quel cadeau pour l’emménagement d’un couple ?', 'Leur nouvelle maison dessinée à partir d’une photo, avec leur nom, à poser dans l’entrée ou sur une étagère.']
  ]
},
{
  slug: 'cadeau-meilleure-amie-bff',
  publication: '2026-12-09',
  date: '2026-12-09',
  titre: 'Cadeau meilleure amie et BFF : des idées personnalisées pleines de souvenirs',
  metaT: "Cadeau meilleure amie personnalisé : idées BFF | K-Reau",
  metaD: 'Le lieu de vos vacances ou votre photo préférée sur un carreau en céramique, en un ou deux exemplaires : nos idées de cadeau meilleure amie.',
  image: '/img/02_Accueil_et_Lifestyle/hero-mediterranee-carreaux.webp',
  intro: 'Une meilleure amie, c’est des années de souvenirs : des vacances, des fous rires, des déménagements et quelques lieux devenus « les vôtres ». Le meilleur cadeau, c’est celui qui lui rappelle tout ça d’un seul coup d’œil. Voici nos idées de cadeau meilleure amie et BFF personnalisé.',
  corps: () => `
<h2>Le lieu de vos meilleures vacances</h2>
<p>Le port où vous avez passé vos étés d’ado, la calanque de votre premier road trip, l’île où vous êtes parties ensemble : offrez-lui ce lieu dessiné sur un carreau en céramique. Près de 70 lieux du Sud sont déjà dessinés, comme ${PL('porquerolles','Porquerolles')}, ${PL('marseille-calanque-sormiou','Sormiou')}, ${PL('marseille-cassis','Cassis')}, ${PL('cote-d-azur-saint-tropez-terrasses','les terrasses de Saint-Tropez')} ou ${PL('cote-bleue-port-niolon','Niolon')}, à partir de 19,90 €.</p>
<h2>Un carreau en double, un pour chacune</h2>
<p>L’idée BFF par excellence : commandez le même carreau en deux exemplaires, un pour elle, un pour vous. Où que vous habitiez, vous aurez chacune le même souvenir sous les yeux. Et à partir de trois carreaux, la livraison est offerte (dès 50 € d’achat).</p>
<h2>Votre photo préférée, illustrée</h2>
<p>Un selfie au soleil, une photo de soirée, un vieux cliché de vos 15 ans : avec le <a class="lien" href="/sur-mesure">carreau sur mesure</a>, la photo devient une illustration au trait ou en couleurs, ou reste une photo imprimée telle quelle sur la céramique. Ajoutez un surnom, une date ou une phrase qui n’appartient qu’à vous deux en calligraphie. 34,90 €.</p>
<h2>Sa ville de cœur ou sa nouvelle ville</h2>
<p>Elle a quitté Marseille pour Paris ? Elle vient de s’installer à Nice ? Un carreau de ${PL('marseille-vieux-port','Vieux-Port')}, de ${PL('marseille-bonne-mere-doree','la Bonne Mère')} ou de ${PL('cote-d-azur-nice','Nice')} lui rappelle d’où elle vient, ou fête son nouveau départ. Notre guide <a class="lien" href="/guides/cadeau-depart-quitter-le-sud">cadeau pour quelqu’un qui quitte le Sud</a> donne d’autres idées.</p>
<h2>Pour quelle occasion ?</h2>
<p>Son anniversaire (voir nos <a class="lien" href="/guides/cadeau-anniversaire-original-personnalise">idées de cadeau d’anniversaire personnalisé</a>), un déménagement, la fin des études, un mariage où vous êtes témoin, ou simplement pour lui dire merci. Si vous hésitez, la <a class="lien" href="/carte-cadeau">carte cadeau</a> de 25 à 100 €, envoyée par e-mail, lui laisse choisir son lieu.</p>
<h2>Un trio pour vos souvenirs communs</h2>
<p>Trois lieux, trois époques de votre amitié : le lycée, le premier voyage, la ville où l’une de vous habite aujourd’hui. Le <a class="lien" href="/coffrets">coffret de 3 carreaux</a> les réunit pour 54,90 € au lieu de 59,70 €, dans un coffret kraft prêt à offrir.</p>`,
  produits: ['porquerolles','marseille-calanque-sormiou','marseille-cassis','cote-d-azur-saint-tropez-terrasses','cote-bleue-port-niolon','marseille-vieux-port','marseille-bonne-mere-doree','cote-d-azur-nice'],
  motCle: 'cadeau meilleure amie',
  faq: [
   ['Quel cadeau personnalisé offrir à sa meilleure amie ?', 'Le lieu de vos vacances ou votre photo préférée sur un carreau en céramique, avec un surnom ou une date en calligraphie : un souvenir à garder chez elle, dès 19,90 €.'],
   ['Quelle idée de cadeau BFF à partager ?', 'Le même carreau en deux exemplaires, un pour chacune : vous gardez le même souvenir, même à distance.'],
   ['Peut-on transformer une photo entre amies en dessin ?', 'Oui, avec le carreau sur mesure : la photo est dessinée au trait ou en couleurs, ou imprimée telle quelle, et vous validez le rendu avant l’impression.'],
   ['Quel cadeau pour une amie qui déménage ?', 'Un carreau de la ville qu’elle quitte, pour garder un morceau de chez vous, ou de sa nouvelle ville pour fêter son départ.']
  ]
},
{
  slug: 'plaque-maison-personnalisee',
  publication: '2026-12-09',
  date: '2026-12-09',
  titre: 'Plaque de maison personnalisée : votre maison dessinée sur un carreau en céramique',
  metaT: "Créer une plaque de maison personnalisée : photo, texte, pose",
  metaD: 'Votre maison dessinée au trait d’après photo, avec son nom en calligraphie, sur un carreau en céramique : une plaque de maison personnalisée.',
  image: '/img/sur-mesure/photo-vers-carreau.webp',
  intro: 'En Provence, on aime donner un nom à sa maison : un mas, une villa, un cabanon. Une plaque de maison personnalisée permet de l’afficher avec style. Notre version : votre maison dessinée au trait sur un carreau en céramique, avec son nom en calligraphie, à poser dans l’entrée ou à offrir.',
  corps: () => `
<h2>Votre maison dessinée d’après photo</h2>
<p>Avec le <a class="lien" href="/sur-mesure">carreau sur mesure</a>, il suffit d’envoyer une photo de votre maison. Nous la dessinons au trait dans le style K-Reau, façades, volets, arbres et toiture compris, puis l’imprimons sur un carreau en céramique blanche de 15 × 15 cm. Vous pouvez aussi choisir un rendu en aquarelle. Vous recevez le dessin par e-mail sous 5 jours ouvrés et pouvez demander une retouche avant l’impression. 34,90 €.</p>
<h2>Le nom de la maison en calligraphie</h2>
<p>« Mas des Oliviers », « Villa Les Pins », « Chez nous », « Famille Durand » : le texte sous le dessin est libre, et plusieurs écritures calligraphiées sont proposées. C’est ce qui transforme le dessin en véritable plaque de maison personnalisée.</p>
<h2>Une plaque pour l’intérieur</h2>
<p>Le carreau K-Reau est conçu pour la décoration intérieure : dans l’entrée, sur une console, sur la cheminée ou au mur avec une fixation adaptée. Posé sur son chevalet en bois (2,90 €), il accueille les invités dès la porte. Pour une plaque à fixer en extérieur, face aux intempéries, choisissez plutôt un matériau prévu pour l’extérieur.</p>
<h2>Le cadeau idéal pour une crémaillère</h2>
<p>De nouveaux propriétaires seront touchés de recevoir leur maison dessinée, avec leur nom. Demandez discrètement une photo de la façade, ou prenez-la lors d’une visite. D’autres idées dans notre guide <a class="lien" href="/guides/idee-cadeau-cremaillere-originale">cadeau de crémaillère original et personnalisé</a>.</p>
<h2>Pour une maison de famille ou une maison vendue</h2>
<p>Une maison qui quitte la famille, une maison d’enfance, une maison de vacances qu’on ne reverra plus : le carreau garde son souvenir intact. Notre guide <a class="lien" href="/guides/cadeau-personnalise-maison-de-famille">cadeau personnalisé maison de famille</a> en parle plus en détail.</p>
<h2>Plusieurs exemplaires ou une série</h2>
<p>Pour offrir la même maison à plusieurs membres de la famille, ou pour un gîte, une chambre d’hôtes ou un domaine qui veut sa plaque en plusieurs exemplaires, passez par notre <a class="lien" href="/projet-specifique">demande de projet spécifique</a>. Et si votre maison se trouve dans un village déjà dessiné, comme ${PL('luberon-lourmarin','Lourmarin')}, ${PL('luberon-gordes','Gordes')} ou ${PL('luberon-mallemort','Mallemort')}, le carreau du village l’accompagne très bien.</p>`,
  produits: ['luberon-lourmarin','luberon-gordes','luberon-mallemort','luberon-cucuron','luberon-ansouis','cote-bleue-sausset-les-pins','les-embiez','aix-la-rotonde'],
  motCle: 'créer une plaque de maison',
  faq: [
   ['Comment faire une plaque de maison personnalisée avec un dessin ?', 'Envoyez une photo de votre maison sur k-reau.fr/sur-mesure : elle est dessinée au trait, avec le nom de votre choix en calligraphie, et imprimée sur un carreau en céramique de 15 × 15 cm, pour 34,90 €.'],
   ['La plaque K-Reau peut-elle aller en extérieur ?', 'Le carreau K-Reau est conçu pour la décoration intérieure : entrée, console, étagère ou mur intérieur avec une fixation adaptée.'],
   ['Peut-on écrire le nom de la maison ou de la famille ?', 'Oui, le texte sous le dessin est libre, avec plusieurs écritures calligraphiées au choix.'],
   ['Combien de temps faut-il pour recevoir sa plaque de maison ?', 'Le dessin est envoyé sous 5 jours ouvrés, puis le carreau est expédié sous 5 à 7 jours après votre validation.']
  ]
},
{
  slug: 'cadeau-photo-personnalise-ceramique',
  publication: '2026-12-09',
  date: '2026-12-09',
  titre: 'Cadeau photo personnalisé : votre photo dessinée ou imprimée sur céramique',
  metaT: "Cadeau photo personnalisé : votre photo sur céramique | K-Reau",
  metaD: 'Votre photo transformée en dessin au trait, en aquarelle ou imprimée telle quelle sur un carreau en céramique : un cadeau photo personnalisé.',
  image: '/img/sur-mesure/photo-plage-vers-carreau.webp',
  intro: 'Les photos dorment par milliers dans nos téléphones. Les plus belles méritent mieux : un objet qu’on regarde tous les jours. Le carreau sur mesure K-Reau transforme une photo en cadeau personnalisé, dessinée au trait ou imprimée sur la céramique. Voici comment en tirer le meilleur.',
  corps: () => `
<h2>Trois rendus au choix</h2>
<p>Sur la fiche <a class="lien" href="/creations?ajout=image">votre photo sur un carreau</a>, vous ajoutez votre photo et voyez l’aperçu en direct. Dans le formulaire du <a class="lien" href="/sur-mesure">carreau sur mesure</a>, vous choisissez le style : un dessin au trait noir, dans le style de nos carreaux de lieux ; une illustration en aquarelle, plus douce et colorée ; ou la photo imprimée telle quelle sur la céramique. Dans tous les cas, le carreau mesure 15 × 15 cm et coûte 34,90 €.</p>
<h2>Imprimé, pas gravé</h2>
<p>On parle souvent de photo « gravée » : nos carreaux sont en réalité imprimés en UV sur une céramique blanche brillante. L’impression permet des traits très fins, des couleurs, et un rendu net qui s’entretient d’un simple coup de chiffon doux. Le nom ou la date que vous ajoutez sont écrits en calligraphie sous l’image.</p>
<h2>Quelles photos choisir ?</h2>
<p>Les photos de lieux donnent les plus beaux dessins : une maison, un village, un port, une plage. Les photos de famille ou d’amis fonctionnent très bien en aquarelle ou en impression photo. Le dessin d’un enfant, photographié bien à plat, peut aussi être reproduit fidèlement. Évitez seulement les images floues, trop sombres ou prises de trop loin.</p>
<h2>Nos conseils pour une photo réussie</h2>
<p>Choisissez une photo nette et bien éclairée, où le sujet est entier et occupe une bonne partie de l’image. Pour une façade, une vue de face prise à hauteur d’homme est idéale. Vous pouvez joindre plusieurs photos et nous préciser les détails à garder. Vous recevez ensuite le dessin par e-mail sous 5 jours ouvrés et pouvez demander une retouche avant l’impression.</p>
<h2>Idées de cadeaux photo personnalisés</h2>
<p>Pour des grands-parents, la photo de tous les petits-enfants (voir nos <a class="lien" href="/guides/cadeau-mamie-grands-parents-personnalise">idées cadeau mamie</a>). Pour un couple, le lieu de la rencontre (<a class="lien" href="/guides/cadeau-couple-personnalise">cadeau couple personnalisé</a>). Pour une amie, la photo de vos meilleures vacances (<a class="lien" href="/guides/cadeau-meilleure-amie-bff">cadeau meilleure amie</a>). Pour de nouveaux propriétaires, leur maison (<a class="lien" href="/guides/plaque-maison-personnalisee">plaque de maison personnalisée</a>).</p>
<h2>Et si le lieu est déjà dessiné ?</h2>
<p>Avant de lancer un sur mesure, jetez un œil à nos <a class="lien" href="/carreaux">près de 70 lieux du Sud</a> déjà dessinés : ${PL('marseille-vieux-port','le Vieux-Port')}, ${PL('cote-bleue-martigues','Martigues')}, ${PL('porquerolles','Porquerolles')}, ${PL('luberon-gordes','Gordes')}… À 19,90 €, livrés sous 5 à 7 jours.</p>`,
  produits: ['marseille-vieux-port','cote-bleue-martigues','porquerolles','luberon-gordes','marseille-cassis','les-embiez','cote-d-azur-nice','montagnes-sainte-victoire'],
  motCle: 'cadeau photo personnalisé',
  faq: [
   ['Peut-on imprimer une photo sur un carreau en céramique ?', 'Oui. Avec le carreau sur mesure K-Reau, votre photo est imprimée telle quelle, dessinée au trait ou illustrée en aquarelle sur un carreau de 15 × 15 cm, pour 34,90 €.'],
   ['La photo est-elle gravée ou imprimée ?', 'Elle est imprimée en UV sur une céramique blanche brillante, ce qui permet des traits fins et des couleurs.'],
   ['Quelle photo choisir pour un dessin réussi ?', 'Une photo nette, bien éclairée, où le sujet est entier. Pour une maison, une vue de face prise à hauteur d’homme est idéale.'],
   ['Peut-on voir le dessin avant l’impression ?', 'Oui, le dessin vous est envoyé par e-mail sous 5 jours ouvrés, et vous pouvez demander une retouche avant l’impression.']
  ]
}
];
// Publication programmée : un guide n’apparaît qu’à partir de sa date « publication » (heure de Paris)
const GUIDES = GUIDES_TOUS.filter(g => !g.publication || g.publication <= new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Paris' }));
/*GUIDES-FIN*/

const guideImg = g => g.image.replace(/\.webp$/, '-mini.webp');
function vueGuides(){
  setMeta('Guides K-Reau : idées cadeaux, souvenirs de Provence', 'Nos guides pour choisir un souvenir de Marseille, une idée cadeau provençale, découvrir la Côte Bleue, le Luberon, Aix-en-Provence ou les îles du Var.');
  app.innerHTML = `
  <div class="page-tete"><div class="wrap">${ariane([['Accueil','/'],['Guides','']])}
    <div class="bloc-titre"><span class="eyebrow">Guides</span><h1>Idées, conseils et beaux lieux</h1>
    <p class="lead">Que ramener de Marseille, quel cadeau offrir à un client ou à ses salariés, où se baigner sur la Côte Bleue : nos guides pour trouver l’inspiration, et le bon souvenir.</p></div></div></div>
  <section class="bloc" style="padding-top:24px"><div class="wrap guides-liste">
    ${[...GUIDES].sort((a,b)=>b.date.localeCompare(a.date)).map(g=>`<article class="guide-carte"><a href="/guides/${g.slug}" class="guide-visuel"><img src="${esc(guideImg(g))}" alt="" loading="lazy" width="600" height="600"></a>
      <div class="guide-txt"><h2><a href="/guides/${g.slug}">${esc(g.titre)}</a></h2><p>${esc(g.intro)}</p><a class="lien" href="/guides/${g.slug}">Lire le guide</a></div></article>`).join('')}
  </div></section>`;
}
function vueGuide(slug){
  const g = GUIDES.find(x=>x.slug===slug); if(!g) return vue404();
  const url = 'https://k-reau.fr/guides/'+g.slug;
  setMeta(g.metaT, g.metaD, { image: g.image, ld: [
    { '@context':'https://schema.org', '@type':'Article', headline:g.titre, description:g.metaD, keywords:g.motCle, image:'https://k-reau.fr'+g.image, datePublished:g.date, dateModified:g.modif || g.date, inLanguage:'fr-FR',
      author:{ '@type':'Organization', name:'K-Reau', url:'https://k-reau.fr/' }, publisher:{ '@type':'Organization', name:'K-Reau', logo:{ '@type':'ImageObject', url:'https://k-reau.fr/img/01_Identite/logo-kreau.webp' } }, mainEntityOfPage:url },
    ...(g.faq ? [{ '@context':'https://schema.org', '@type':'FAQPage', mainEntity: g.faq.map(([q,r])=>({ '@type':'Question', name:q, acceptedAnswer:{ '@type':'Answer', text:r } })) }] : []),
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[['Accueil','https://k-reau.fr/'],['Guides','https://k-reau.fr/guides'],[g.titre,url]].map(([n,u],i)=>({ '@type':'ListItem', position:i+1, name:n, item:u })) } ] });
  const prods = g.produits.map(parSlug).filter(Boolean);
  const selection = {
    'que-ramener-de-marseille': ['Vous cherchez un cadeau original de Marseille ?', 'Retrouvez le Vieux-Port, le Palais Longchamp, la Bonne Mère ou une calanque sur un carreau illustré, à offrir ou à poser chez vous. Pour un lieu vraiment personnel, nous pouvons aussi dessiner votre maison.', '/collections/marseille', 'Voir les souvenirs de Marseille'],
    'idees-cadeaux-provence': ['Des idées de cadeaux provençaux qui durent', 'Pour un proche attaché à la Provence, choisissez sa montagne, son village ou son port. Nos carreaux illustrés se choisissent à l’unité ou en coffret.', '/carreaux', 'Découvrir les carreaux de Provence'],
    'que-ramener-de-la-cote-d-azur': ['Un souvenir de la Côte d’Azur à garder chez soi', 'Retrouvez Saint-Tropez, Port Grimaud, Sainte-Maxime ou Nice sur un carreau en céramique. Un objet à offrir à un amoureux du littoral, ou à garder en souvenir de vacances.', '/collections/cote-d-azur', 'Découvrir les souvenirs de la Côte d’Azur']
  }[slug];
  let n = 0; const titres = [];
  const corps = g.corps().replace(/<h2>(.*?)<\/h2>/g, (m, t) => { n++; titres.push(t); return `<h2 id="partie-${n}">${t}</h2>`; });
  const ig = GUIDES.indexOf(g); const autres = [1,2,3].map(k=>GUIDES[(ig+k)%GUIDES.length]);
  const d = new Date(g.date).toLocaleDateString('fr-FR',{ day:'numeric', month:'long', year:'numeric' });
  app.innerHTML = `
  <div class="page-tete"><div class="wrap">${ariane([['Accueil','/'],['Guides','/guides'],[g.titre,'']])}
    <div class="tete-visuel tete-guide"><div class="bloc-titre"><span class="eyebrow">Guide · ${d}</span><h1>${esc(g.titre)}</h1><p class="lead">${esc(g.intro)}</p></div>
    <figure class="tete-img"><img src="${esc(g.image)}" width="1254" height="1254" alt="${esc((g.motCle ? g.motCle.charAt(0).toUpperCase()+g.motCle.slice(1)+' : ' : '') + 'carreau décoratif K-Reau en céramique illustré')}" fetchpriority="high"></figure></div></div></div>
  <section class="bloc" style="padding-top:24px"><div class="wrap"><article class="prose guide-corps">
    ${selection ? `<aside class="sommaire" aria-label="Sélection K-Reau"><strong>${esc(selection[0])}</strong><p>${esc(selection[1])}</p><p><a class="lien" href="${selection[2]}">${esc(selection[3])}</a> · <a class="lien" href="/sur-mesure">Créer votre carreau personnalisé</a></p></aside>` : ''}
    <nav class="sommaire" aria-label="Sommaire"><strong>Sommaire</strong><ol>${titres.map((t,i)=>`<li><a href="#partie-${i+1}">${t.replace(/^\d+\.\s+/, '')}</a></li>`).join('')}${g.faq ? '<li><a href="#faq-guide">Questions fréquentes</a></li>' : ''}</ol></nav>
    ${corps}
    ${g.faq ? `<section class="guide-faq" id="faq-guide"><h2>Questions fréquentes : ${esc(g.motCle)}</h2>${g.faq.map(([q,r])=>`<h3>${esc(q)}</h3><p>${esc(r)}</p>`).join('')}</section>` : ''}
  </article></div></section>
  <section class="bloc fond-blanc joint-haut"><div class="wrap">
    <div class="bloc-titre"><span class="eyebrow">À offrir ou à garder</span><h2>Les carreaux de ce guide</h2></div>
    <div class="grille">${grilleHTML(prods)}</div>
  </div></section>
  <section class="bloc"><div class="wrap"><div class="bloc-titre"><span class="eyebrow">Guides</span><h2>À lire aussi</h2></div>
    <div class="guides-liste">${autres.map(x=>`<article class="guide-carte"><a href="/guides/${x.slug}" class="guide-visuel"><img src="${esc(guideImg(x))}" alt="" loading="lazy" width="600" height="600"></a><div class="guide-txt"><h3><a href="/guides/${x.slug}">${esc(x.titre)}</a></h3><a class="lien" href="/guides/${x.slug}">Lire le guide</a></div></article>`).join('')}</div>
  </div></section>`;
}

function vueProjet(){
  setMeta('Carreaux en quantité et cadeaux d’entreprise | K-Reau',
    'Cadeaux d’entreprise, mariage, hôtel, boutique ou collectivité : carreaux décoratifs K-Reau en quantité ou sur mesure. Réponse personnalisée par e-mail.');
  const opt = l => l.map(v=>`<option>${v}</option>`).join('');
  app.innerHTML = `
  <div class="page-tete"><div class="wrap">${ariane([['Accueil','/'],['Projet spécifique','']])}
    <div class="tete-visuel"><div class="bloc-titre"><span class="eyebrow">Projet spécifique</span><h1>Demande de projet spécifique</h1>
      <p class="lead">Cadeaux d’entreprise, mariage, hôtel, boutique ou collectivité : parlez-nous de votre projet. Nous vous répondons avec une proposition adaptée à vos quantités, à vos lieux et à vos délais.</p>
      <a class="btn btn-p" href="#form-projet" style="justify-self:start">Parlez-nous de votre projet</a></div>
      <figure class="tete-img"><img src="/img/02_Accueil_et_Lifestyle/quatre-collections.webp" srcset="/img/02_Accueil_et_Lifestyle/quatre-collections-mini.webp 640w, /img/02_Accueil_et_Lifestyle/quatre-collections.webp 1254w" sizes="(max-width:860px) 90vw, 420px" width="1254" height="1254" alt="Quatre carreaux décoratifs K-Reau en céramique posés sur la pierre"></figure></div>
  </div></div>
  <section class="bloc" style="padding-top:28px"><div class="wrap" style="display:grid;gap:48px">
    <div class="projet-pour">
      <h2>Pour qui ?</h2>
      <ul class="projet-liste">
        <li><strong>Entreprises</strong><span>Cadeaux clients ou salariés, séminaires, inaugurations : vos lieux, votre ville, votre siège.</span></li>
        <li><strong>Mariages et événements</strong><span>Le lieu de la cérémonie en souvenir pour chaque invité, ou en plan de table.</span></li>
        <li><strong>Hôtels, gîtes et restaurants</strong><span>Une décoration à l’image de votre établissement, ou un souvenir à proposer à vos clients.</span></li>
        <li><strong>Boutiques et revendeurs</strong><span>Les carreaux K-Reau dans votre magasin, avec des modèles de votre région. <a class="lien" href="/revendeurs">Tarifs et catalogues revendeurs</a></span></li>
        <li><strong>Mairies et offices de tourisme</strong><span>Les monuments et paysages de votre commune, pour vos boutiques ou vos cadeaux protocolaires.</span></li>
      </ul>
    </div>
    <ol class="etapes">
      <li><strong>Vous décrivez votre projet</strong><span>Les lieux, les quantités, la date souhaitée.</span></li>
      <li><strong>Nous vous répondons</strong><span>Une proposition détaillée : dessins, tarif et délai.</span></li>
      <li><strong>Vous validez</strong><span>Les dessins vous sont soumis avant toute impression.</span></li>
      <li><strong>Nous produisons</strong><span>Puis livrons vos carreaux, en coffret si vous le souhaitez.</span></li>
    </ol>
    <form class="formulaire" id="form-projet" data-form="projet" novalidate style="max-width:680px">
      <h2>Parlez-nous de votre projet</h2>
      <div class="champ"><label for="p-nom">Nom</label><input type="text" id="p-nom" name="nom" autocomplete="name" required><span class="err" aria-live="polite"></span></div>
      <div class="champ"><label for="p-org">Entreprise ou organisation <span class="muted" style="font-weight:400">(facultatif)</span></label><input type="text" id="p-org" name="organisation" autocomplete="organization" maxlength="150"><span class="err" aria-live="polite"></span></div>
      <div class="champ"><label for="p-email">Adresse e-mail</label><input type="email" id="p-email" name="email" autocomplete="email" required><span class="err" aria-live="polite"></span></div>${optinNews("p")}
      <div class="champ"><label for="p-tel">Téléphone <span class="muted" style="font-weight:400">(facultatif)</span></label><input type="tel" id="p-tel" name="telephone" autocomplete="tel" maxlength="30"><span class="err" aria-live="polite"></span></div>
      <div class="champ"><label for="p-type">Type de projet</label><select id="p-type" name="projet" required><option value="">Choisir…</option>${opt(['Cadeaux d’entreprise ou clients','Mariage ou événement','Hôtel, gîte ou restaurant','Boutique ou revendeur','Mairie, office de tourisme ou collectivité','Autre projet'])}</select><span class="err" aria-live="polite"></span></div>
      <div class="champ"><label for="p-qte">Quantité envisagée</label><select id="p-qte" name="quantite" required><option value="">Choisir…</option>${opt(['Moins de 10 carreaux','10 à 24 carreaux','25 à 49 carreaux','50 à 99 carreaux','100 à 249 carreaux','250 carreaux et plus','Je ne sais pas encore'])}</select><span class="err" aria-live="polite"></span></div>
      <div class="champ"><label for="p-modeles">Modèles souhaités</label><select id="p-modeles" name="modeles" required><option value="">Choisir…</option>${opt(['Des carreaux du catalogue','Un ou plusieurs dessins sur mesure','Les deux','Je ne sais pas encore'])}</select><span class="err" aria-live="polite"></span></div>
      <div class="champ"><label for="p-date">Date de livraison souhaitée <span class="muted" style="font-weight:400">(facultatif)</span></label><input type="text" id="p-date" name="echeance" maxlength="80" placeholder="Ex. : avant le 15 décembre"><span class="err" aria-live="polite"></span></div>
      <div class="champ"><label for="p-msg">Détails de votre projet</label><textarea id="p-msg" name="message" required minlength="20" maxlength="4000" placeholder="Les lieux à dessiner, l’usage prévu, le coffret, le message à imprimer, votre budget…"></textarea><span class="err" aria-live="polite"></span></div>
      <label class="consent"><input type="checkbox" name="consent" id="p-consent" required> <span>J’accepte que mes informations soient utilisées pour répondre à ma demande (voir <a class="lien" href="/confidentialite">confidentialité</a>).</span></label>
      <button class="btn btn-p" type="submit" style="justify-self:start">Envoyer ma demande</button>
      <div class="retour" aria-live="polite"></div>
      <p class="small muted">Nous vous répondons par e-mail sous 48 heures ouvrées. La demande est gratuite et sans engagement.</p>
    </form>
  </div></section>`;
}

/* ===== Carte des lieux ===== */
let FOND_CARTE = null;
const ZONES_CARTE = [
  ['Marseille', p => p.collection_slug==='marseille'], ['La Côte Bleue', p => p.collection_slug==='cote-bleue'],
  ['Aix-en-Provence', p => p.collection_slug==='aix-en-provence'], ['Le Luberon', p => p.collection_slug==='luberon'], ['La Côte d’Azur', p => p.collection_slug==='cote-d-azur'], ['Les Alpes', p => p.collection_slug==='alpes'],
  ['Les Montagnes du Sud', p => p.collection_slug==='montagnes-du-sud'], ['Les îles du Var', p => p.collection_slug==='les-embiez'],
  ['Les Châteaux de France', p => p.collection_slug==='chateaux']];
function svgCarte(vue, fond, liste){
  const [x0, y0, x1, y1] = fond.bbox, c = Math.cos((y0 + y1) / 2 * Math.PI / 180), k = fond.w / ((x1 - x0) * c);
  const P = (lat, lon) => [(lon - x0) * c * k, (y1 - lat) * k];
  const dedans = p => p.geo && p.geo[1] >= x0 && p.geo[1] <= x1 && p.geo[0] >= y0 && p.geo[0] <= y1;
  const R = vue === 'provence' ? 9 : 10, D = 2 * R + 3;
  let pts = [], amas = null;
  const zoom = FOND_CARTE.marseille.bbox, dansZoom = p => p.geo[1] >= zoom[0] && p.geo[1] <= zoom[2] && p.geo[0] >= zoom[1] && p.geo[0] <= zoom[3];
  liste.filter(dedans).forEach(p => {
    if(vue === 'provence' && dansZoom(p)){ amas = amas || { n:0 }; amas.n++; return; }
    const [x, y] = P(p.geo[0], p.geo[1]); pts.push({ p, ox:x, oy:y, x, y });
  });
  // écarte les points trop proches (quartiers de Marseille) en gardant un trait vers leur vraie position
  for(let it = 0; it < 300; it++){
    for(let i = 0; i < pts.length; i++) for(let j = i + 1; j < pts.length; j++){
      const a = pts[i], b = pts[j]; let dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
      if(d < D){ if(d < .01){ dx = Math.cos(i + j); dy = Math.sin(i + j); d = 1; } const m = (D - d) / 2 / d; a.x -= dx * m; a.y -= dy * m; b.x += dx * m; b.y += dy * m; }
    }
    pts.forEach(q => { q.x += (q.ox - q.x) * .02; q.y += (q.oy - q.y) * .02; });
  }
  const [ax, ay] = P(43.275, 5.27);
  return `<svg viewBox="0 0 ${fond.w} ${fond.h}" role="group" aria-label="${vue==='provence'?'Carte de la Provence':'Carte de Marseille et de la Côte Bleue'} avec l’emplacement de chaque carreau">
    <path class="terre" d="${fond.terre}"/><path class="front" d="${fond.frontieres}"/>
    ${fond.villes.map(v => `<circle class="ville-pt" cx="${v.x}" cy="${v.y}" r="2.5"/><text class="ville" x="${v.x + 6}" y="${v.y - 6}">${esc(v.nom)}</text>`).join('')}
    ${pts.filter(q => Math.hypot(q.x - q.ox, q.y - q.oy) > 3).map(q => `<line class="lien-pt" x1="${q.ox.toFixed(1)}" y1="${q.oy.toFixed(1)}" x2="${q.x.toFixed(1)}" y2="${q.y.toFixed(1)}"/>`).join('')}
    ${amas ? `<a class="amas" href="#" data-vue="marseille" aria-label="Zoomer sur Marseille et la Côte Bleue (${amas.n} carreaux)"><circle cx="${ax}" cy="${ay}" r="24"/><text x="${ax}" y="${ay + 5}" text-anchor="middle">${amas.n}</text></a>` : ''}
    ${pts.map(q => `<a class="pt" href="/produits/${esc(q.p.slug)}" data-s="${esc(q.p.slug)}" aria-label="${esc(q.p.nom)}"><circle cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="${R}"/></a>`).join('')}
  </svg>`;
}
function vueCarte(){
  setMeta('Carte des lieux : nos carreaux de Provence sur une carte | K-Reau',
    'Tous les lieux dessinés sur nos carreaux en céramique, sur une carte : Marseille, Côte Bleue, Aix, Luberon, montagnes, îles du Var. Dès 15,90 €.');
  const liste = PRODUITS || [];
  const nbProv = liste.filter(p => p.geo && p.collection_slug !== 'chateaux').length;
  app.innerHTML = `
  <div class="page-tete"><div class="wrap">${ariane([['Accueil','/'],['Carte des lieux','']])}
    <div class="bloc-titre"><span class="eyebrow">Carte des lieux</span><h1>Trouvez votre lieu sur la carte</h1>
    <p class="lead"><span>${nbProv || 50}</span> lieux de Provence dessinés sur nos carreaux, chacun à sa place. Survolez un point pour voir le carreau, cliquez pour l’ouvrir.</p></div>
  </div></div>
  <section class="bloc" style="padding-top:32px"><div class="wrap">
    <div class="carte-onglets" role="group" aria-label="Choisir la vue">
      <button type="button" class="filtre" data-vue="provence" aria-pressed="true">Toute la Provence</button>
      <button type="button" class="filtre" data-vue="marseille" aria-pressed="false">Marseille et la Côte Bleue</button>
      <a class="btn btn-p carte-proposer" href="#proposer">Proposer un lieu</a>
    </div>
    <div class="carte-grille">
      <div><div class="carte-zone" id="carte-zone"><div class="squelette" style="aspect-ratio:1000/763"></div></div>
        <p class="carte-aide">Sur téléphone, faites glisser la carte vers la droite pour voir l’est de la Provence.</p></div>
      <aside class="carte-fiche" id="carte-fiche" aria-live="polite">
        <img src="/img/03_Produits_Marseille/marseille-vieux-port-mini.webp" alt="" width="600" height="600" loading="lazy">
        <p class="carte-fiche-titre">Votre lieu est-il sur la carte ?</p>
        <p class="small muted" style="margin:0">Chaque point est un carreau en céramique 15 × 15 cm, à 19,90 €.</p>
      </aside>
    </div>
  </div></section>
  <section class="bloc" style="padding-top:8px"><div class="wrap">
    <div class="bloc-titre"><h2>Tous les lieux, par région</h2></div>
    <div class="carte-listes">${ZONES_CARTE.map(([t, f]) => { const l = liste.filter(f); return l.length ? `<div><h3>${t}</h3><ul>${l.map(p => `<li><a class="lien" href="/produits/${esc(p.slug)}">${esc(p.nom)}</a></li>`).join('')}</ul></div>` : ''; }).join('')}</div>
  </div></section>
  <section class="bloc" id="proposer" style="background:var(--sable-clair)"><div class="wrap" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:32px;align-items:start">
    <div class="bloc-titre"><span class="eyebrow">Votre lieu n’est pas sur la carte ?</span><h2>Proposez-nous un lieu</h2>
      <p>Un port, une place, un village, une calanque : dites-nous quel lieu vous aimeriez voir dessiné. Nous choisissons nos prochains carreaux parmi vos propositions, et nous vous prévenons s’il rejoint la collection.</p>
      <p class="small muted">Vous le voulez tout de suite, d’après votre propre photo ? <a class="lien" href="/sur-mesure">Commandez un carreau sur mesure</a>.</p></div>
    <form class="formulaire" id="form-lieu" data-form="projet" data-contexte="carte-des-lieux" data-merci="Merci ! Votre lieu est bien noté. Si nous le dessinons, vous serez parmi les premiers prévenus." novalidate>
      <input type="hidden" name="projet" value="Proposition de lieu">
      <div class="champ"><label for="l-lieu">Le lieu</label><input type="text" id="l-lieu" name="modeles" maxlength="80" placeholder="Ex. : le port de Cassis, la place des Cardeurs…" required><span class="err" aria-live="polite"></span></div>
      <div class="champ"><label for="l-ville">Commune</label><input type="text" id="l-ville" name="ville" autocomplete="address-level2" maxlength="80" required><span class="err" aria-live="polite"></span></div>
      <div class="champ"><label for="l-msg">Pourquoi ce lieu ? <span class="muted" style="font-weight:400">(facultatif)</span></label><textarea id="l-msg" name="message" maxlength="2000" placeholder="Un souvenir, une vue que vous aimez, un lien vers une photo…"></textarea><span class="err" aria-live="polite"></span></div>
      <div class="champ"><label for="l-nom">Prénom</label><input type="text" id="l-nom" name="nom" autocomplete="given-name" maxlength="80" required><span class="err" aria-live="polite"></span></div>
      <div class="champ"><label for="l-email">Adresse e-mail</label><input type="email" id="l-email" name="email" autocomplete="email" required><span class="err" aria-live="polite"></span></div>${optinNews("l")}
      <input class="piege" type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">
      <label class="consent"><input type="checkbox" name="consent" required> <span>J’accepte que mes informations soient utilisées pour répondre à ma proposition (voir <a class="lien" href="/confidentialite">confidentialité</a>).</span></label>
      <button class="btn btn-p" type="submit" style="justify-self:start">Envoyer ma proposition</button>
      <div class="retour" aria-live="polite"></div>
    </form>
  </div></section>`;
  let vue = 'provence';
  const zone = $('#carte-zone'), fiche = $('#carte-fiche');
  const montrer = slug => {
    const p = parSlug(slug); if(!p) return;
    zone.querySelectorAll('a.pt').forEach(a => a.classList.toggle('actif', a.dataset.s === slug));
    fiche.innerHTML = `<img src="${esc(p.miniature)}" alt="${esc(p.alt || p.nom)}" width="600" height="600"><p class="carte-fiche-titre">${esc(p.nom)}</p>
      <p class="small muted" style="margin:0"><span>${esc(collNom(p))}</span> · <span>${prixEur(prixDe(p.slug))}</span></p><a class="btn btn-s" href="/produits/${esc(p.slug)}">Voir le carreau</a>`;
  };
  const dessiner = () => {
    if(!FOND_CARTE || !PRODUITS) return;
    zone.innerHTML = svgCarte(vue, FOND_CARTE[vue], liste);
    document.querySelectorAll('.carte-onglets .filtre').forEach(b => b.setAttribute('aria-pressed', b.dataset.vue === vue));
  };
  const changer = v => { vue = v; dessiner(); };
  document.querySelector('.carte-onglets').addEventListener('click', e => { const b = e.target.closest('[data-vue]'); if(b) changer(b.dataset.vue); });
  zone.addEventListener('click', e => { const a = e.target.closest('a.amas'); if(a){ e.preventDefault(); changer('marseille'); } });
  ['pointerover','focusin'].forEach(t => zone.addEventListener(t, e => { const a = e.target.closest('a.pt'); if(a) montrer(a.dataset.s); }));
  if(FOND_CARTE) dessiner();
  else fetch('/data/carte.json').then(r => r.json()).then(d => { FOND_CARTE = d; if(document.body.contains(zone)) dessiner(); }).catch(() => { zone.innerHTML = '<p class="etat">La carte n’a pas pu être chargée. Retrouvez tous les lieux dans la liste ci-dessous.</p>'; });
}

function vueNewsletter(){
  setMeta('La newsletter K-Reau : nouveaux lieux, idées cadeaux et -10 % | K-Reau',
    'Inscrivez-vous à la newsletter K-Reau : -10 % sur votre première commande, nos nouveaux lieux dessinés et des idées cadeaux.');
  app.innerHTML = `
  <div class="page-tete"><div class="wrap">${ariane([['Accueil','/'],['Newsletter','']])}
    <div class="tete-visuel"><div class="bloc-titre"><span class="eyebrow">Newsletter</span><h1>Les nouvelles de K-Reau</h1>
      <p class="lead">Les nouveaux lieux que nous dessinons, des idées cadeaux avant les fêtes et quelques nouvelles de l’atelier, en Provence. Jamais plus de deux e-mails par mois.</p>
      <ul class="liste-avantages" style="margin:0 0 18px;padding-left:1.1em;display:grid;gap:6px">
        <li><strong>-10 % sur votre première commande</strong>, avec un code envoyé tout de suite</li>
        <li><strong>Notre dernière newsletter</strong>, reçue dès votre inscription</li>
        <li>Les nouveautés et les offres en avant-première</li></ul>
      <form class="news-form news-page" data-derniere="1" novalidate style="max-width:460px"><label for="news-email-page" class="visuellement-cache">Votre adresse e-mail</label>
        <input type="email" id="news-email-page" placeholder="Votre adresse e-mail" autocomplete="email" required><input type="text" class="piege" tabindex="-1" autocomplete="off" aria-hidden="true">
        <button class="btn btn-p" type="submit">Je m’inscris</button><p class="news-retour" aria-live="polite"></p>
        <p class="news-mention">Désinscription en un clic. <a href="/confidentialite">Confidentialité</a></p></form></div>
      <figure class="tete-img"><img src="/img/02_Accueil_et_Lifestyle/hero-mediterranee-carreaux.webp" srcset="/img/02_Accueil_et_Lifestyle/hero-mediterranee-carreaux-mini.webp 760w, /img/02_Accueil_et_Lifestyle/hero-mediterranee-carreaux.webp 1122w" sizes="(max-width:860px) 92vw, 460px" width="1122" height="1402" alt="Trois carreaux K-Reau posés sur un rocher, avec la mer et Notre-Dame de la Garde en arrière-plan" fetchpriority="high"></figure></div>
  </div></div>`;
  brancherNewsletter(app);
}

function vueRevendeurs(){
  setMeta('Revendeurs et offices de tourisme : carreaux K-Reau en boutique | K-Reau',
    'Vendez les carreaux K-Reau dans votre boutique ou office de tourisme : tarifs revendeurs dès 12 carreaux, dépôt-vente possible, catalogues PDF.');
  const opt = l => l.map(v=>`<option>${v}</option>`).join('');
  const pdfs = [
    ['Marseille', 'K-Reau_Revendeurs_Marseille.pdf', '/img/03_Produits_Marseille/marseille-vieux-port-mini.webp', '1,2 Mo'],
    ['La Côte Bleue, Les Embiez et Porquerolles', 'K-Reau_Revendeurs_Cote-Bleue.pdf', '/img/04_Produits_Cote_Bleue/cote-bleue-sausset-les-pins-mini.webp', '0,9 Mo'],
    ['Le Luberon', 'K-Reau_Revendeurs_Luberon.pdf', '/img/12_Produits_Luberon/luberon-gordes-mini.webp', '1 Mo'],
    ['Les Montagnes du Sud', 'K-Reau_Revendeurs_Montagnes-du-Sud.pdf', '/img/09_Produits_Montagnes/montagnes-sainte-victoire-mini.webp', '0,9 Mo'],
    ['Les Châteaux', 'K-Reau_Revendeurs_Chateaux.pdf', '/img/10_Produits_Chateaux/chateaux-chambord-mini.webp', '1,2 Mo'],
    ['Catalogue complet', 'K-Reau_Revendeurs_Catalogue-complet.pdf', '/img/02_Accueil_et_Lifestyle/quatre-collections-mini.webp', '3,5 Mo']];
  app.innerHTML = `
  <div class="page-tete"><div class="wrap">${ariane([['Accueil','/'],['Revendeurs','']])}
    <div class="tete-visuel"><div class="bloc-titre"><span class="eyebrow">Revendeurs et offices de tourisme</span><h1>Les carreaux K-Reau dans votre boutique</h1>
      <p class="lead">Offices de tourisme, boutiques de créateurs, librairies, boutiques de musées : proposez à vos visiteurs un souvenir local, dessiné et imprimé en Provence. Tarifs revendeurs dès 12 carreaux, dépôt-vente possible.</p>
      <div style="display:flex;flex-wrap:wrap;gap:12px"><a class="btn btn-p" href="#form-revendeur">Demander un échantillon</a><a class="btn btn-s" href="#catalogues">Télécharger les catalogues</a></div></div>
      <figure class="tete-img"><img src="/img/mises-en-scene/coffret-maquette.webp" width="540" height="508" alt="Carreau K-Reau dans son coffret kraft, prêt à être vendu en boutique" fetchpriority="high"></figure></div>
  </div></div>
  <section class="bloc" style="padding-top:28px"><div class="wrap" style="display:grid;gap:56px">
    <div style="display:grid;gap:20px"><div class="bloc-titre"><span class="eyebrow">Pourquoi K-Reau</span><h2>Un souvenir qui se vend tout seul</h2></div>
      <div class="rev-atouts">
        <div><h3>Un lieu, un coup de cœur</h3><p>Des lieux précis et reconnaissables : vos visiteurs repartent avec l’endroit qu’ils viennent de découvrir.</p></div>
        <div><h3>Prix public 19,90 €</h3><p>Le bon prix pour un cadeau ou un achat en caisse, avec une marge confortable pour vous.</p></div>
        <div><h3>Facile à présenter</h3><p>15 × 15 cm, sur chevalet, en pile ou sur présentoir de comptoir : peu de place pour beaucoup d’effet.</p></div>
        <div><h3>Fabriqué en Provence</h3><p>Chaque carreau est imprimé et contrôlé à Mallemort, dans les Bouches-du-Rhône, par une marque indépendante.</p></div>
      </div></div>
    <div style="display:grid;gap:18px"><div class="bloc-titre"><span class="eyebrow">Conditions</span><h2>Tarifs revendeurs</h2>
      <p class="lead">Assortiment libre entre toutes les collections. Prix nets par carreau, TVA non applicable (art. 293 B du CGI).</p></div>
      <table class="rev-tarifs"><thead><tr><th>Quantité par commande</th><th>Prix unitaire</th><th>Prix public conseillé</th></tr></thead>
        <tbody><tr><td>De 12 à 47 carreaux</td><td class="prix">9,50 €</td><td>19,90 € TTC</td></tr><tr><td>48 carreaux et plus</td><td class="prix">8,50 €</td><td>19,90 € TTC</td></tr></tbody></table>
      <div class="rev-atouts">
        <div><h3>Livraison</h3><p>Frais de port offerts dès 150 € de commande ; en dessous, refacturés au coût réel. Expédition sous 7 à 10 jours.</p></div>
        <div><h3>Présentoir offert</h3><p>Dès 24 carreaux commandés, un présentoir de comptoir est offert pour mettre la collection en valeur.</p></div>
        <div><h3>Dépôt-vente possible</h3><p>Pour une première mise en place : nous déposons une sélection, vous ne payez que ce qui est vendu. Conditions définies ensemble.</p></div>
        <div><h3>Réassort simple</h3><p>Minimum 12 carreaux par commande, sans minimum par modèle. Paiement par virement, ou sur facture pour les collectivités.</p></div>
      </div></div>
    <div id="catalogues" style="display:grid;gap:20px"><div class="bloc-titre"><span class="eyebrow">Catalogues PDF</span><h2>Télécharger les catalogues</h2>
      <p class="lead">Un catalogue par collection, avec tous les modèles, leurs références, les conditions et nos coordonnées : à imprimer ou à transmettre à votre équipe.</p></div>
      <div class="rev-pdf">${pdfs.map(([t,f,img,taille]) => `<a href="/revendeurs/${f}" download><img src="${img}" alt="" loading="lazy" width="600" height="600"><strong>${t}</strong><span>PDF · ${taille} · en français</span></a>`).join('')}</div></div>
    <form class="formulaire" id="form-revendeur" data-form="projet" data-contexte="revendeurs" novalidate style="max-width:680px">
      <h2>Demander un échantillon ou un devis</h2>
      <div class="champ"><label for="r-nom">Nom</label><input type="text" id="r-nom" name="nom" autocomplete="name" required><span class="err" aria-live="polite"></span></div>
      <div class="champ"><label for="r-org">Établissement</label><input type="text" id="r-org" name="organisation" autocomplete="organization" maxlength="150" required><span class="err" aria-live="polite"></span></div>
      <div class="champ"><label for="r-ville">Ville</label><input type="text" id="r-ville" name="ville" autocomplete="address-level2" maxlength="80" required><span class="err" aria-live="polite"></span></div>
      <div class="champ"><label for="r-email">Adresse e-mail</label><input type="email" id="r-email" name="email" autocomplete="email" required><span class="err" aria-live="polite"></span></div>${optinNews("r")}
      <div class="champ"><label for="r-tel">Téléphone <span class="muted" style="font-weight:400">(facultatif)</span></label><input type="tel" id="r-tel" name="telephone" autocomplete="tel" maxlength="30"><span class="err" aria-live="polite"></span></div>
      <div class="champ"><label for="r-type">Type d’établissement</label><select id="r-type" name="projet" required><option value="">Choisir…</option>${opt(['Revendeur · Office de tourisme','Revendeur · Boutique de créateurs ou concept store','Revendeur · Librairie','Revendeur · Boutique de musée ou de monument','Revendeur · Hôtel, camping ou gîte','Revendeur · Autre commerce'])}</select><span class="err" aria-live="polite"></span></div>
      <div class="champ"><label for="r-qte">Ce qui vous intéresse</label><select id="r-qte" name="quantite" required><option value="">Choisir…</option>${opt(['Un échantillon pour découvrir','Dépôt-vente','Commande de 12 à 47 carreaux','Commande de 48 carreaux et plus','Je ne sais pas encore'])}</select><span class="err" aria-live="polite"></span></div>
      <div class="champ"><label for="r-coll">Collections</label><select id="r-coll" name="modeles" required><option value="">Choisir…</option>${opt(['Marseille','La Côte Bleue et Les Embiez','Le Luberon','Les Montagnes du Sud','Les Châteaux','Plusieurs collections','Un dessin de ma commune ou de mon site'])}</select><span class="err" aria-live="polite"></span></div>
      <div class="champ"><label for="r-msg">Message <span class="muted" style="font-weight:400">(facultatif)</span></label><textarea id="r-msg" name="message" maxlength="4000" placeholder="Les modèles qui vous intéressent, votre clientèle, vos délais…"></textarea><span class="err" aria-live="polite"></span></div>
      <label class="consent"><input type="checkbox" name="consent" required> <span>J’accepte que mes informations soient utilisées pour répondre à ma demande (voir <a class="lien" href="/confidentialite">confidentialité</a>).</span></label>
      <button class="btn btn-p" type="submit" style="justify-self:start">Envoyer ma demande</button>
      <div class="retour" aria-live="polite"></div>
      <p class="small muted">Réponse par e-mail sous 48 heures ouvrées. Vous pouvez aussi écrire directement à contact@k-reau.fr.</p>
    </form>
  </div></section>`;
}

function pageLegale(titre, metaT, corps){
  const DESC_LEG = { 'Livraison et retours': 'Livraison en France 7,90 €, offerte dès 50 €, en Europe et au Canada ; remise en main propre possible. Expédition sous 5 à 7 jours, retours sous 14 jours.' };
  setMeta(metaT, DESC_LEG[titre] || titre + ' du site K-Reau.');
  app.innerHTML = `
  <div class="page-tete"><div class="wrap">${ariane([['Accueil','/'],[titre,'']])}
    <div class="bloc-titre"><span class="eyebrow">Informations</span><h1>${titre}</h1></div></div></div>
  <section class="bloc" style="padding-top:24px"><div class="wrap prose">${corps}</div></section>`;
}
const L = CONFIG.legal, V = CONFIG.vente;
const PAGES = {
  'mentions-legales': () => pageLegale('Mentions légales','Mentions légales | K-Reau', `
    <p class="small muted">Mise à jour : 30 octobre 2026</p>
    <p>Conformément aux articles 6-III et 19 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l’économie numérique (LCEN), les informations suivantes sont portées à la connaissance des utilisateurs du site <strong>k-reau.fr</strong>.</p>

    <h2>1. Éditeur du site</h2>
    <ul>
      <li>Nom commercial / marque : <strong>K-Reau</strong> — « Carreaux d’ici »</li>
      <li>Éditeur : ${esc(L.raisonSociale)}</li>
      <li>Statut : ${esc(L.formeJuridique)}</li>
      <li>Immatriculation : ${esc(L.siret)}, inscrite au Registre national des entreprises (RNE)</li>
      <li>TVA : ${esc(L.tva)}</li>
      <li>Adresse : ${esc(L.adresse)}</li>
      <li>Adresse électronique : contact@k-reau.fr</li>
      ${L.telephone ? `<li>Téléphone : ${esc(L.telephone)}</li>` : ''}
      <li>Formulaire : <a class="lien" href="/contact">formulaire de contact</a></li>
    </ul>

    <h2>2. Directeur de la publication</h2>
    <p>${esc(L.directeurPublication)}, en sa qualité d’entrepreneur individuel. Contact : contact@k-reau.fr.</p>

    <h2>3. Hébergement</h2>
    <p>Le site est hébergé par <strong>Vercel Inc.</strong>, 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis — téléphone : +1 951 383 6898 — site : vercel.com.</p>
    <p>Le nom de domaine k-reau.fr est enregistré auprès d’<strong>OVH SAS</strong>, 2 rue Kellermann, 59100 Roubaix, France.</p>

    <h2>4. Prestataires techniques</h2>
    <ul>
      <li>Paiement en ligne : <strong>Stripe Payments Europe Limited</strong>, 1 Grand Canal Street Lower, Grand Canal Dock, Dublin, D02 H210, Irlande. K-Reau n’a jamais accès aux données de carte bancaire.</li>
      <li>Envoi des messages des formulaires et notifications de commande : <strong>Resend, Inc.</strong> (États-Unis).</li>
    </ul>

    <h2>5. Activité</h2>
    <p>Le site k-reau.fr présente et vend en ligne des carreaux décoratifs en céramique illustrés, des coffrets, des créations sur mesure et des cartes cadeaux, à destination des particuliers résidant en France. Les conditions de vente sont détaillées dans les <a class="lien" href="/cgv">conditions générales de vente</a>.</p>

    <h2>6. Propriété intellectuelle</h2>
    <p>L’ensemble des éléments du site — nom et marque K-Reau, logo, signature « Carreaux d’ici », dessins et illustrations des carreaux, calligraphies, photographies, textes, mise en page et code — est la propriété exclusive de l’éditeur ou utilisé avec autorisation, et est protégé par le Code de la propriété intellectuelle.</p>
    <p>Toute reproduction, représentation, adaptation, modification ou exploitation, totale ou partielle, de ces éléments, par quelque procédé que ce soit et sur quelque support que ce soit, sans l’autorisation écrite préalable de l’éditeur, est interdite et constitue une contrefaçon sanctionnée par les articles L.335-2 et suivants du Code de la propriété intellectuelle.</p>
    <p>Il est notamment interdit, sans autorisation écrite : de reproduire ou d’imprimer les dessins des carreaux sur tout support (carreaux, affiches, textiles, objets, fichiers numériques) ; de copier les textes, descriptions et guides du site ; d’utiliser les photographies ou visuels dans une boutique en ligne, une place de marché ou sur les réseaux sociaux pour vendre des produits ; d’extraire de manière systématique le contenu du site (aspiration, « scraping »).</p>
    <p><strong>Fouille de textes et de données.</strong> Conformément à l’article L.122-5-3 du Code de la propriété intellectuelle et à l’article 4 de la directive (UE) 2019/790, K-Reau s’oppose expressément à toute fouille de textes et de données (« text and data mining ») portant sur les contenus de ce site, y compris à des fins d’entraînement de systèmes d’intelligence artificielle. Cette réservation est également exprimée par des moyens lisibles par machine (fichier robots.txt, protocole TDMRep, en-têtes et balises dédiés).</p>
    <p>Le référencement du site par les moteurs de recherche et par les assistants conversationnels qui citent leurs sources (consultation d’une page pour répondre à un internaute, avec un lien vers k-reau.fr) reste autorisé. Seuls la copie des contenus, leur réutilisation et leur collecte pour entraîner des modèles d’intelligence artificielle sont refusés.</p>
    <p>Le partage d’un lien vers une page du site, ou d’une épingle publiée par K-Reau sur Pinterest ou Instagram, est en revanche bienvenu. Pour toute demande d’utilisation (presse, partenariat, revendeur), écrivez-nous via le <a class="lien" href="/contact">formulaire de contact</a>. Toute utilisation non autorisée constatée pourra donner lieu à une demande de retrait et à des poursuites.</p>
    <p>Pour les créations sur mesure, le client garantit disposer des droits sur les photographies et dessins qu’il transmet (par exemple ses propres photos ou les dessins de ses enfants) et autorise K-Reau à les utiliser uniquement pour réaliser sa commande.</p>

    <h2>7. Photographies et visuels</h2>
    <p>Les photographies présentent les carreaux de la façon la plus fidèle possible. De légères différences de teinte ou de rendu peuvent exister selon l’écran utilisé et la lumière. Les mises en scène (décors, accessoires) ne sont pas fournies avec les produits.</p>

    <h2>8. Responsabilité</h2>
    <p>L’éditeur s’efforce de fournir des informations exactes et à jour, mais ne peut garantir l’absence d’erreurs ou d’omissions. Il ne saurait être tenu responsable d’une interruption du site, d’un problème technique ou de dommages résultant d’une intrusion frauduleuse d’un tiers. L’utilisateur reste responsable de l’usage qu’il fait des informations présentes sur le site.</p>
    <p>Les textes de présentation des lieux sont fournis à titre informatif et peuvent comporter des approximations.</p>

    <h2>9. Liens hypertextes</h2>
    <p>Le site peut contenir des liens vers des sites tiers (par exemple Instagram). L’éditeur n’exerce aucun contrôle sur ces sites et décline toute responsabilité quant à leur contenu. La création d’un lien vers k-reau.fr est autorisée, à condition de ne pas porter atteinte à l’image de K-Reau et de ne pas présenter le site dans un cadre (« frame ») qui en masque l’origine.</p>

    <h2>10. Données personnelles et cookies</h2>
    <p>Les données recueillies via les formulaires et lors des commandes sont traitées conformément au Règlement général sur la protection des données (RGPD) et à la loi « Informatique et Libertés ». Le détail des traitements, des durées de conservation et de vos droits (accès, rectification, suppression, opposition) figure dans la <a class="lien" href="/confidentialite">politique de confidentialité</a>. Vous pouvez exercer ces droits à contact@k-reau.fr et introduire une réclamation auprès de la CNIL (cnil.fr).</p>
    <p>Le site ne dépose aucun cookie publicitaire ni de mesure d’audience ; la fréquentation est mesurée de façon anonyme et sans cookie (Vercel Web Analytics). Le panier est conservé dans le stockage local de votre navigateur, uniquement pour le fonctionnement de la commande.</p>

    <h2>11. Médiation de la consommation</h2>
    <p>${L.mediateur ? 'Conformément à l’article L.612-1 du Code de la consommation, le client peut recourir gratuitement au médiateur de la consommation : '+esc(L.mediateur)+'.' : 'Conformément à l’article L.612-1 du Code de la consommation, le client pourra recourir gratuitement à un médiateur de la consommation, en cours de désignation. Ses coordonnées seront indiquées ici et dans les conditions générales de vente.'} Avant toute saisine, le client adresse une réclamation écrite à contact@k-reau.fr.</p>

    <h2>12. Droit applicable</h2>
    <p>Les présentes mentions légales sont régies par le droit français. En cas de litige, et à défaut de résolution amiable, les tribunaux français sont compétents, dans les conditions prévues par le Code de la consommation pour les litiges avec les consommateurs.</p>

    <h2>13. Crédits</h2>
    <p>Conception, illustrations et contenus : K-Reau. Réalisation du site : K-Reau.</p>`),
  'cgv': () => pageLegale('Conditions générales de vente','CGV | K-Reau', `
    <p class="small muted">Version du 30 octobre 2026</p>
    <h2>1. Vendeur</h2>
    <p>Les présentes conditions s’appliquent aux ventes conclues sur le site k-reau.fr entre ${esc(L.raisonSociale)} (${esc(L.formeJuridique)}, ${esc(L.siret)}, ${esc(L.adresse)}), ci-après « K-Reau », et toute personne physique agissant en qualité de consommateur, ci-après « le client ». Contact : <a class="lien" href="/contact">formulaire de contact</a> ou contact@k-reau.fr.</p>
    <h2>2. Produits</h2>
    <p>K-Reau vend des carreaux décoratifs en céramique blanche brillante de 15 × 15 cm ou 10 × 10 cm, illustrés d’un dessin noir imprimé en UV. Les caractéristiques essentielles de chaque modèle figurent sur sa fiche produit. Les produits sont destinés à la décoration intérieure.</p>
    <h2>3. Prix</h2>
    <p>Les prix sont indiqués en euros, toutes taxes comprises. ${esc(L.tva)}. Prix en vigueur : carreau 19,90 € ; coffret de 3 carreaux 54,90 € ; carreau sur mesure 34,90 € ; cartes cadeaux de 25 €, 50 €, 75 € ou 100 €. Les frais de livraison s’ajoutent au prix des produits : 7,90 € par commande en France, offerts à partir de 50 € d’achat (hors cartes cadeaux, qui ne sont pas expédiées) ; 16,50 € pour les autres pays européens ; 36,99 € pour le Canada. Le montant total est indiqué avant la validation du paiement.</p>
    <h3>Carreau sur mesure</h3><p>Le client indique le texte et le lieu à représenter. K-Reau lui soumet le dessin par e-mail sous 5 jours ouvrés ; l’impression n’est lancée qu’après sa validation. Le client peut demander une retouche avant validation.</p>
    <h2>4. Commande</h2>
    <p>Le client sélectionne ses carreaux, vérifie le contenu de son panier puis valide sa commande sur la page de paiement sécurisée. La commande est ferme après confirmation du paiement. Un reçu est envoyé par e-mail. K-Reau se réserve le droit d’annuler une commande en cas de litige antérieur avec le client ou de produit indisponible ; le client est alors intégralement remboursé.</p>
    <h2>5. Paiement</h2>
    <p>Le paiement s’effectue en ligne, par carte bancaire, Apple Pay ou Google Pay, via le prestataire sécurisé Stripe. K-Reau n’a jamais accès aux données bancaires du client. Les produits restent la propriété de K-Reau jusqu’au paiement complet.</p>
    <h2>6. Livraison</h2>
    <p>Les commandes sont livrées en France métropolitaine, dans les autres pays européens et au Canada, à l’adresse indiquée lors du paiement. K-Reau ne livre pas les États-Unis. Elles sont expédiées sous 5 à 7 jours ; pour une livraison hors de France, comptez quelques jours d’acheminement supplémentaires, et pour un pays situé hors de l’Union européenne (dont le Canada), d’éventuels droits et taxes d’importation restent à la charge du destinataire ; à défaut d’autre indication, la livraison intervient au plus tard 30 jours après la commande. Le client vérifie l’état du colis à réception. Si un carreau est cassé ou manquant, il contacte K-Reau par le formulaire de contact ou à contact@k-reau.fr, photo à l’appui : K-Reau le rembourse ou renvoie un carreau, au choix, sans frais pour le client.</p>
    <h2>7. Droit de rétractation</h2>
    <p>Conformément à l’article L.221-28, 3° du Code de la consommation, le droit de rétractation ne s’applique pas aux carreaux sur mesure, réalisés selon les spécifications du client et nettement personnalisés.</p>
    <p>Le client dispose d’un délai de 14 jours à compter de la réception de sa commande pour se rétracter, sans avoir à se justifier. Il informe K-Reau de sa décision par une déclaration dénuée d’ambiguïté (formulaire de contact, e-mail ou formulaire type ci-dessous), puis renvoie les produits dans les 14 jours suivants, dans leur état d’origine et correctement protégés.</p>
    <p><strong>Les frais de retour sont à la charge du client.</strong> K-Reau rembourse la totalité des sommes versées, y compris les frais de livraison initiaux, dans les 14 jours suivant la notification de la rétractation, par le moyen de paiement utilisé lors de la commande. Le remboursement peut être différé jusqu’à la réception des produits ou de la preuve de leur expédition. Un produit renvoyé abîmé du fait de manipulations autres que celles nécessaires pour l’examiner peut entraîner une diminution du remboursement.</p>
    <h3>Formulaire type de rétractation</h3>
    <p class="muted">À l’attention de K-Reau, ${esc(L.adresse)}, contact@k-reau.fr :<br>Je vous notifie par la présente ma rétractation du contrat portant sur la vente du bien ci-dessous : [modèle(s)] — Commandé le [date] / reçu le [date] — Nom du client — Adresse du client — Date — Signature (en cas d’envoi papier).</p>
    <h2>Cartes cadeaux</h2>
    <p>La carte cadeau K-Reau prend la forme d’un code communiqué après le paiement. Elle est valable 12 mois à compter de l’achat, utilisable en une seule fois sur k-reau.fr en saisissant le code sur la page de paiement, sur tous les produits. Elle n’est ni remboursable ni échangeable contre des espèces ; si le montant de la commande est inférieur à sa valeur, la différence n’est pas conservée.</p>
    <h2>8. Garanties légales</h2>
    <p>Les produits bénéficient de la garantie légale de conformité (articles L.217-3 et suivants du Code de la consommation) pendant 2 ans à compter de la livraison, et de la garantie contre les vices cachés (articles 1641 et suivants du Code civil). En cas de produit cassé à la livraison, K-Reau rembourse ou renvoie un carreau (voir article 6). Pour tout autre défaut de conformité, le client contacte K-Reau, qui procède au remplacement ou au remboursement ; les éventuels frais de retour sont alors à la charge de K-Reau.</p>
    <h2>9. Réclamations et médiation</h2>
    <p>Pour toute réclamation, le client contacte K-Reau par le <a class="lien" href="/contact">formulaire de contact</a> ou à contact@k-reau.fr. ${L.mediateur ? 'En cas de litige non résolu, le client peut recourir gratuitement au médiateur de la consommation : '+esc(L.mediateur)+'.' : 'Médiateur de la consommation : en cours de désignation.'}</p>
    <h2>10. Données personnelles</h2>
    <p>Les données nécessaires au traitement des commandes sont traitées conformément à la <a class="lien" href="/confidentialite">politique de confidentialité</a>.</p>
    <h2>11. Droit applicable</h2>
    <p>Les présentes conditions sont soumises au droit français.</p>`),
  'livraison-retours': () => pageLegale('Livraison et retours','Livraison et retours | K-Reau', `
    <h2>Livraison</h2>
    <ul><li>Zones : France métropolitaine, pays européens et Canada (pas de livraison aux États-Unis)</li><li>Expédition : sous 5 à 7 jours</li><li>France : 7,90 € par commande, offerte dès 50 € d’achat</li><li>Autres pays d’Europe : 16,50 € par commande, délai d’acheminement de quelques jours supplémentaires</li><li>Canada : 36,99 € par commande</li><li>Hors Union européenne (Suisse, Royaume-Uni, Norvège, Canada…) : d’éventuels droits et taxes d’importation sont à la charge du destinataire</li></ul>
    <p><strong>Remise en main propre</strong> : possible sans frais de port, uniquement après accord préalable avec K-Reau. <a class="lien" href="/contact">Écrivez-nous</a> avant de commander, puis choisissez « Remise en main propre » dans le panier : nous vous recontactons pour convenir du lieu et de l’heure.</p>
    <p>Vérifiez votre colis à réception. Si un carreau est arrivé cassé, écrivez-nous par le <a class="lien" href="/contact">formulaire de contact</a> ou à contact@k-reau.fr avec une photo : nous vous remboursons ou vous renvoyons un carreau, sans frais.</p>
    <h2>Retours</h2>
    <p>Vous disposez de 14 jours après réception pour changer d’avis. Prévenez-nous par le <a class="lien" href="/contact">formulaire de contact</a>, puis renvoyez le ou les carreaux dans leur état d’origine, bien protégés, dans les 14 jours suivants.</p>
    <ul><li>Les frais de retour sont à votre charge.</li><li>Nous vous remboursons le prix des carreaux et les frais de livraison initiaux, sous 14 jours, sur votre moyen de paiement.</li></ul>
    <p>Le détail figure dans les <a class="lien" href="/cgv">conditions générales de vente</a>.</p>`),
  'confidentialite': () => pageLegale('Confidentialité et cookies','Confidentialité | K-Reau', `
    <h2>Responsable du traitement</h2><p>${esc(L.raisonSociale)}, ${esc(L.adresse)}.</p>
    <h2>Données collectées</h2><p>Formulaire de contact : nom, adresse e-mail et message. Inscription au lancement ou à la newsletter : adresse e-mail. Avis clients : prénom, ville, note et commentaire. Commande : nom, adresses de livraison et de facturation, e-mail, téléphone et contenu de la commande. Les données de carte bancaire sont traitées uniquement par Stripe.</p>
    <h2>Utilisation</h2><p>Ces informations servent à répondre à vos demandes, à vous prévenir de l’ouverture des commandes si vous l’avez demandé, et à traiter et livrer vos commandes. Elles ne sont ni vendues ni cédées.</p>
    <h2>Prestataires</h2><p>Hébergement : Vercel Inc. Paiement : Stripe Payments Europe Limited. Envoi des messages des formulaires et des notifications de commande : Resend, Inc. Stockage des avis et des inscriptions à la newsletter : Supabase Inc. (serveurs dans l’Union européenne, à Paris). Les polices de caractères sont hébergées directement sur le site : aucune donnée n’est transmise à un service tiers pour les afficher. Certains de ces prestataires sont situés aux États-Unis ; ces transferts sont encadrés par des clauses contractuelles types de la Commission européenne ou par le cadre de protection des données UE–États-Unis.</p>
    <h2>Durée de conservation</h2><p>Messages de contact : 3 ans après le dernier échange. Inscriptions au lancement : jusqu’à votre désinscription, et au plus 3 ans. Commandes : durée de la relation commerciale, puis pièces comptables 10 ans conformément aux obligations légales.</p>
    <h2>Vos droits</h2><p>Vous pouvez demander l’accès, la rectification ou la suppression de vos données, ou vous opposer à leur utilisation, en nous écrivant par le <a class="lien" href="/contact">formulaire de contact</a> ou à contact@k-reau.fr. Vous pouvez aussi adresser une réclamation à la CNIL.</p>
    <h2>Newsletter et code de bienvenue</h2><p>Si vous vous inscrivez à nos nouvelles (pied de page ou petite fenêtre d’invitation), nous conservons votre adresse e-mail, la langue du site et la date d’inscription, afin de vous envoyer votre code de bienvenue puis, au plus deux fois par mois, nos nouveaux lieux et idées cadeaux. Chaque e-mail contient un lien de désinscription en un clic. Base légale : votre consentement. Conservation : jusqu’à votre désinscription, puis 3 ans sans échange au plus.</p>
    <h2>Avis clients</h2><p>Quelques jours après la livraison, nous vous envoyons un seul e-mail vous invitant à noter les carreaux achetés (intérêt légitime : recueillir l’avis de nos clients). Si vous laissez un avis, votre note, votre commentaire, votre prénom et votre ville sont publiés sur la fiche du carreau, avec la date. Vous pouvez demander la suppression de votre avis à tout moment via le formulaire de contact.</p>
    <h2>Paiement non finalisé</h2><p>Si vous cochez, sur la page de paiement, la case acceptant de recevoir les actualités de K-Reau et que vous ne finalisez pas votre commande, nous pouvons vous envoyer un e-mail vous permettant de la reprendre. Cette case vaut aussi inscription à nos nouvelles ; vous pouvez vous désinscrire à tout moment.</p>
    <h2>Photos du carreau sur mesure</h2><p>Les photos que vous ajoutez sur la page Sur mesure sont réduites dans votre navigateur, puis transmises à K-Reau par e-mail avec une référence. Elles servent uniquement à réaliser votre dessin, ne sont jamais publiées sans votre accord et sont supprimées une fois la commande terminée, ou si elle n’est pas passée.</p>
    <h2>Mesure d’audience</h2><p>Le site utilise Vercel Web Analytics pour compter les visites de façon anonyme et agrégée (pages vues, provenance, type d’appareil, pays). Cet outil ne dépose aucun cookie et ne permet pas de vous identifier.</p>
    <h2>Cookies</h2><p>Ce site ne dépose aucun cookie de mesure d’audience ni de publicité. Le panier est conservé dans votre navigateur (stockage local) uniquement pour le fonctionnement de la commande. Si des outils de mesure sont ajoutés, un bandeau de consentement vous permettra de les accepter ou de les refuser.</p>`),

};

function vueChecklist(){
  setMeta('Checklist avant vente | K-Reau','Éléments à compléter avant l’ouverture des commandes K-Reau.');
  const champsProduit = ['prix_eur','dimensions','matiere_confirmee','stock','delai_livraison'];
  const nbComplets = PRODUITS ? PRODUITS.filter(p => champsProduit.every(c => p[c])).length : 0;
  const items = [
    ['Tarifs TTC des 21 modèles (catalogue_produits.json → prix_eur)', nbComplets===21],
    ['Dimensions, matière, finition, entretien, fixation de chaque modèle', nbComplets===21],
    ['Contenu de la boîte et packaging réel (le coffret affiché est une maquette)', false],
    ['Stocks réels par modèle', nbComplets===21],
    ['Vérification des noms et de la fidélité des dessins (ex. tuile « L’Île du Frioul » vs fiche « Les Îles du Frioul »)', false],
    ['Frais, délais et zones de livraison ; transporteur', !!(V.fraisLivraison && V.delaiLivraison && V.paysLivres)],
    ['Politique de retour et rétractation', !!V.retours],
    ['Identité du vendeur : statut, SIRET, adresse, TVA, directeur de publication', !!(L.raisonSociale && L.siret && L.adresse)],
    ['Hébergeur du site', !!L.hebergeur],
    ['Médiateur de la consommation', !!L.mediateur],
    ['CGV complètes et validées', false],
    ['Politique de confidentialité : durée de conservation des données', false],
    ['Bandeau cookies si ajout d’outils de mesure', false],
    ['Prestataire de paiement (Shopify ou Stripe) branché et testé ; CONFIG.checkoutUrl', !!CONFIG.checkoutUrl],
    ['Adresse e-mail et téléphone pros (ex. contact@k-reau.fr) pour les mentions légales et les CGV', false],
    ['Comptes réseaux sociaux réels pour le pied de page', true],
    ['Nom de domaine et hébergement définitif', false],
    ['Passage de CONFIG.STORE_MODE à « live »', LIVE]
  ];
  pageLegale('Checklist avant vente','Checklist avant vente | K-Reau', `
    <p>Page interne. La boutique reste en mode <strong>${LIVE?'live':'preview'}</strong> : prix, panier et paiement sont masqués tant que tous les points ne sont pas renseignés.</p>
    <p class="small muted">Fiches produit complètes : ${nbComplets} / ${PRODUITS?PRODUITS.length:21}</p>
    <ul class="check">${items.map(([t,ok])=>`<li><span class="statut ${ok?'fait':'manque'}">${ok?'Fait':'À faire'}</span><span>${esc(t)}</span></li>`).join('')}</ul>`);
}

const deLieu = r => r === 'Alpes' ? 'des Alpes' : /^(Val |Var$|Luberon$)/.test(r) ? 'du '+r : /^[AEIOUÎÉaeiou]/.test(r) ? 'd’'+r : 'de '+r;
// Black Friday : -25 % sur tous les produits (hors cartes cadeaux), mêmes dates que api/checkout.js
const BF = { pct: 25, nom: 'Cyber Monday', debut: Date.parse('2026-11-30T00:00:00+01:00'), fin: Date.parse('2026-12-01T00:00:00+01:00') };   // dernière opération : Cyber Monday (Black Friday 15→27/11 terminé)
const bfActif = () => Date.now() >= BF.debut && Date.now() < BF.fin;
const prixEur = v => Number(v).toLocaleString('fr-FR',{style:'currency',currency:'EUR'});
function offresHTML(){
  const emb = parSlug('les-embiez');
  return `<div class="offres">
    <article class="offre"><div class="offre-visuel"><img src="/img/coffret/les-embiez-coffret.webp" alt="Carreau K-Reau dans son coffret kraft" loading="lazy" style="object-position:60% 70%"></div>
      <div class="offre-corps"><span class="eyebrow">Coffrets</span><h3>Le trio de carreaux</h3><p class="muted">Trois lieux réunis : un trio tout prêt ou votre propre sélection.</p>
      <p class="offre-prix">${bfActif() ? `${prixEur(prixBF(CONFIG.prix.coffret))}<s>${prixEur(CONFIG.prix.coffret)}</s>` : `${prixEur(CONFIG.prix.coffret)}<s>${prixEur(3*CONFIG.prix.carreau)}</s>`}</p><p class="small muted" style="margin:0">Livraison offerte en France (format 15 × 15 cm)</p><a class="btn btn-s" href="/coffrets">Composer un coffret</a></div></article>
    <article class="offre"><div class="offre-visuel"><img src="/img/02_Accueil_et_Lifestyle/sur-mesure-dessin-en-cours.webp" srcset="/img/02_Accueil_et_Lifestyle/sur-mesure-dessin-en-cours-mini.webp 600w, /img/02_Accueil_et_Lifestyle/sur-mesure-dessin-en-cours.webp 1200w" sizes="(max-width: 700px) 100vw, 33vw" width="1200" height="900" alt="Dessin au trait des Embiez en cours, au crayon, avant impression sur carreau" loading="lazy"></div>
      <div class="offre-corps"><span class="eyebrow">Sur mesure</span><h3>Votre lieu, dessiné pour vous</h3><p class="muted">Votre maison, votre village, votre plage : nous le dessinons et l’imprimons sur un carreau unique.</p>
      <p class="offre-prix">${prixBarre(CONFIG.prix.surMesure)}</p><a class="btn btn-s" href="/sur-mesure">Créer mon carreau</a></div></article>
    <article class="offre"><div class="offre-visuel"><div class="carte-visuel"><div><span>Carte cadeau</span><strong>K-Reau</strong><span>De 25 € à 100 €</span></div></div></div>
      <div class="offre-corps"><span class="eyebrow">Carte cadeau</span><h3>Laissez-les choisir</h3><p class="muted">Un code à offrir, valable 12 mois sur tous les carreaux et coffrets.</p>
      <p class="offre-prix">25 € · 50 € · 75 € · 100 €</p><a class="btn btn-s" href="/carte-cadeau">Offrir une carte</a></div></article>
  </div>`;
}

function vueCoffrets(){
  setMeta('Coffret 3 carreaux décoratifs | Cadeau Provence – K-Reau', `Trio de carreaux décoratifs en céramique : Marseille, Côte Bleue, Montagnes du Sud ou votre sélection. ${prixEur(CONFIG.prix.coffret)} au lieu de ${prixEur(3*CONFIG.prix.carreau)}, livraison offerte.`);
  const avec = new URLSearchParams(location.search).get('avec');
  let choix = avec && parSlug(avec) ? [avec] : [];
  const trioCarte = t => `<article class="offre"><div class="offre-visuel"><div class="mosaique-trio">${t.slugs.map(x=>`<img src="${esc(parSlug(x)?.miniature||'')}" alt="${esc(parSlug(x)?.nom||'')}" loading="lazy">`).join('')}</div></div>
    <div class="offre-corps"><h3>${esc(t.nom)}</h3><p class="muted small">${t.slugs.map(x=>esc(parSlug(x)?.nom||'')).join(' · ')}</p>
    <p class="offre-prix">${bfActif() ? `${prixEur(prixBF(prixCoffret(t.slugs)))}<s>${prixEur(prixCoffret(t.slugs))}</s>` : `${prixEur(prixCoffret(t.slugs))}<s>${prixEur(t.slugs.reduce((n, x) => n + prixDe(x), 0))}</s>`}</p>
    <button class="btn btn-p" type="button" data-trio="${t.id}">Ajouter au panier</button></div></article>`;
  app.innerHTML = `
  <div class="page-tete"><div class="wrap">${ariane([['Accueil','/'],['Coffrets','']])}
    <div class="tete-visuel"><div class="bloc-titre"><span class="eyebrow">Coffrets</span><h1>Le coffret de 3 carreaux</h1>
    <p class="lead">Trois lieux réunis dans un même envoi : ${prixEur(CONFIG.prix.coffret)} au lieu de ${prixEur(3*CONFIG.prix.carreau)}, et la livraison est offerte. Choisissez un trio tout prêt ou composez le vôtre.</p></div>
    <figure class="tete-img"><img src="/img/coffret/coffret-trio.webp" srcset="/img/coffret/coffret-trio-mini.webp 640w, /img/coffret/coffret-trio-moyen.webp 900w, /img/coffret/coffret-trio.webp 1254w" sizes="(max-width:860px) 90vw, 420px" width="1254" height="1254" alt="Coffret cadeau K-Reau en carton kraft avec trois carreaux en céramique : Le Vélodrome, Sainte-Victoire et Le Mucem" fetchpriority="high"></figure></div></div></div>
  <section class="bloc" style="padding-top:28px"><div class="wrap">
    <div class="bloc-titre"><h2>Nos trios</h2></div>
    <div style="max-width:440px;margin:0 0 28px">${choixTailleHTML('taille-coffret', CONFIG.prix.coffret, CONFIG.prix.coffret10, 'Taille des carreaux')}</div>
    ${PRODUITS ? `<div class="offres">${CONFIG.trios.filter(t=>t.slugs.every(parSlug)).map(trioCarte).join('')}</div>` : `<div class="grille">${grilleHTML([])}</div>`}
  </div></section>
  <section class="bloc fond-blanc joint-haut" id="composer"><div class="wrap">
    <div class="bloc-titre"><h2>Composez votre coffret</h2><p class="lead">Choisissez 3 carreaux parmi toutes les collections.</p></div>
    ${filtresHTML('tout','g-choix')}
    <div class="choix-grille" id="g-choix"></div>
    <div class="barre-coffret" role="region" aria-label="Votre coffret">
      <div class="places" id="places"></div><span id="compte-choix" aria-live="polite"></span>
      <button class="btn" type="button" id="ajout-coffret" disabled>Ajouter le coffret · ${prixEur(bfActif() ? prixBF(CONFIG.prix.coffret) : CONFIG.prix.coffret)}</button>
    </div>
  </div></section>
  <section class="bloc"><div class="wrap">${offresHTML()}</div></section>`;
  if(!PRODUITS) return;
  let filtre = 'tout', tailleC = '15';
  const peindre = () => {
    const liste = filtre==='tout' ? PRODUITS : deCollection(filtre);
    $('#g-choix').innerHTML = liste.map(p=>`<button class="choix" type="button" data-c="${esc(p.slug)}" aria-pressed="${choix.includes(p.slug)}" ${choix.length>=3 && !choix.includes(p.slug) ? 'disabled' : ''}><img src="${esc(p.miniature)}" alt="" loading="lazy" width="600" height="600"><span>${esc(p.nom)}</span></button>`).join('');
    $('#places').innerHTML = [0,1,2].map(i=>`<div class="place">${choix[i]?`<img src="${esc(parSlug(choix[i]).miniature)}" alt="${esc(parSlug(choix[i]).nom)}">`:''}</div>`).join('');
    $('#compte-choix').textContent = choix.length===3 ? 'Votre coffret est complet' : `${choix.length} / 3 carreaux choisis`;
    $('#ajout-coffret').disabled = choix.length !== 3;
    $('#ajout-coffret').textContent = `Ajouter le coffret · ${prixEur((v => bfActif() ? prixBF(v) : v)(prixCoffret(choix, tailleC)))}`;
  };
  peindre();
  // taille des carreaux du coffret (15 × 15 ou 10 × 10 cm) : prix des trios et du coffret composé
  const prixC = () => prixCoffret([], tailleC), bfp = v => bfActif() ? prixBF(v) : v;
  app.querySelectorAll('input[name="taille-coffret"]').forEach(x => x.addEventListener('change', () => {
    tailleC = x.value;
    app.querySelectorAll('[data-trio]').forEach(b => { const t = CONFIG.trios.find(y => y.id === b.dataset.trio), pr = b.closest('.offre-corps').querySelector('.offre-prix');
      if(pr) pr.innerHTML = bfActif() ? `${prixEur(prixBF(prixC()))}<s>${prixEur(prixC())}</s>` : `${prixEur(prixC())}<s>${prixEur(arrondi(t.slugs.reduce((n, s) => n + prixTaille(s, tailleC), 0)))}</s>`; });
    $('#ajout-coffret').textContent = `Ajouter le coffret · ${prixEur(bfp(prixC()))}`;
  }));
  const avecTaille = l => tailleC === '10' ? { ...l, taille:'10' } : l;
  document.querySelector('[data-filtres="g-choix"]').addEventListener('click', e => { const b=e.target.closest('.filtre'); if(!b) return; filtre=b.dataset.f; document.querySelectorAll('[data-filtres="g-choix"] .filtre').forEach(x=>x.setAttribute('aria-pressed',x===b)); peindre(); });
  $('#g-choix').addEventListener('click', e => { const b=e.target.closest('[data-c]'); if(!b) return; const sl=b.dataset.c; choix = choix.includes(sl) ? choix.filter(x=>x!==sl) : choix.length<3 ? [...choix, sl] : choix; peindre(); });
  $('#places').addEventListener('click', e => { const im=e.target.closest('.place img'); if(!im) return; const i=[...$('#places').children].indexOf(im.parentElement); choix.splice(i,1); peindre(); });
  $('#ajout-coffret').addEventListener('click', () => { Panier.ajouter(avecTaille({ type:'coffret', slugs:[...choix], nom:'Coffret 3 carreaux · votre sélection' })); toast('Coffret ajouté au panier'); choix=[]; peindre(); Panier.ouvrir(); });
  app.querySelectorAll('[data-trio]').forEach(b => b.addEventListener('click', () => { const t=CONFIG.trios.find(x=>x.id===b.dataset.trio); Panier.ajouter(avecTaille({ type:'coffret', slugs:[...t.slugs], nom:t.nom })); toast(`${t.nom} ajouté au panier`); Panier.ouvrir(); }));
}

const SM_EXEMPLES = [
  { f:'photo-vers-carreau', w:1254, h:1254, g:'Votre photo', legende:'Exemple : de la photo de votre maison au carreau dessiné.',
    alt:'À gauche, la photo d’un mas provençal aux volets verts ; à droite, le même mas dessiné au trait noir sur un carreau K-Reau' },
  { f:'dessin-enfant-vers-carreau', w:1254, h:1254, g:'Son dessin', legende:'Exemple : le dessin de votre enfant reproduit en couleurs sur un carreau.',
    alt:'À gauche, un dessin d’enfant aux feutres représentant une famille sous le soleil ; à droite, le même dessin reproduit en couleurs sur un carreau K-Reau' },
  { f:'photo-plage-vers-carreau', w:1536, h:1024, g:'Votre photo', legende:'Exemple : votre photo de vacances illustrée en couleurs sur un carreau.',
    alt:'À gauche, la photo d’une famille assise sur une plage méditerranéenne ; à droite, la même scène illustrée en couleurs sur un carreau K-Reau' }
];
const SM_PROJETS = [
  { f:'laponie-2023', t:'Laponie 2023', alt:'Carreau K-Reau dessiné sur mesure : chalet sous les aurores boréales en Laponie, posé dans une crédence de cuisine' },
  { f:'tanzanie-2023', t:'Tanzanie 2023', alt:'Carreau K-Reau dessiné sur mesure : éléphants et acacias au pied du Kilimandjaro, posé dans une crédence de cuisine' },
  { f:'mexique-2024', t:'Mexique 2024', alt:'Carreau K-Reau dessiné sur mesure : pyramide maya entourée de palmiers, posé dans une crédence de cuisine' },
  { f:'argentine-2025', t:'Argentine 2025', alt:'Carreau K-Reau dessiné sur mesure : montagnes de Patagonie au bord d’un lac, posé dans une crédence de cuisine' },
  { f:'maldives-2026', t:'Maldives 2026', alt:'Carreau K-Reau dessiné sur mesure : bungalows sur pilotis et palmier aux Maldives, posé dans une crédence de cuisine' }
];
// Produits personnalisés présentés comme des fiches produit (photo, carte du lieu de rencontre) : même circuit que le sur-mesure
const PERSO = {
  photo: {
    url:'/creations?ajout=image', D:'/img/photo-sur-carreau/photo-sur-carreau', style:'photo', sku:'photo-sur-carreau',
    titreMeta:'Votre photo sur un carreau en céramique personnalisé | K-Reau',
    descMeta: p => `Votre photo imprimée sur un carreau en céramique, avec un nom ou une date en calligraphie. Cadeau photo personnalisé, aperçu en direct, visuel validé avant impression. ${p}.`,
    nom:'Votre photo sur un carreau', carteTitre:'Votre photo sur un carreau', carteLien:'Ajouter ma photo',
    carteAlt:'Carreau en céramique avec une photo de famille à la plage imprimée et un texte en calligraphie',
    desc:'Une photo de famille, de vacances, de votre maison ou de votre animal, imprimée sur un carreau en céramique blanche, avec un nom, une date ou quelques mots en calligraphie. Un cadeau photo personnalisé qui se pose sur un meuble ou s’accroche au mur.',
    ldDesc:'Votre photo imprimée en UV sur un carreau en céramique blanche de 15 × 15 cm, avec le texte de votre choix en calligraphie. Visuel soumis avant impression.',
    alts:['Carreau en céramique 15 × 15 cm avec une photo de famille à la plage imprimée et le texte « Nos vacances » en calligraphie','Carreau photo personnalisé accroché au mur d’un salon, à côté d’une bougie et d’un olivier','Carreau photo personnalisé posé sur un chevalet dans une bibliothèque en bois','Carreau photo personnalisé dans son coffret K-Reau en carton kraft','Dimensions du carreau photo : 15 cm de largeur et 15 cm de hauteur'],
    finition:'Céramique blanche brillante, photo imprimée en UV',
    perso:'Votre photo et un texte de 32 caractères maximum, quatre écritures au choix',
    champs: () => `
        <div class="sm-photos"><label for="sm-fichiers"><strong>Votre photo</strong></label>
          <label class="sm-depot" for="sm-fichiers"><input type="file" id="sm-fichiers" accept="image/jpeg,image/png,image/webp,image/heic,image/heif" multiple>
            <span class="sm-depot-txt"><strong>Ajouter votre photo</strong><span class="small muted">JPG ou PNG, nette et bien éclairée · jusqu’à 3 photos</span></span></label>
          <div class="sm-vignettes" id="sm-vignettes"></div>
          <span class="small muted">Votre photo nous est transmise en toute confidentialité et sert uniquement à réaliser votre carreau.</span>
          <span class="err" id="sm-photos-err" aria-live="polite"></span></div>
        <aside class="sm-apercu" aria-label="Aperçu en direct de votre carreau">
          <span class="eyebrow">Aperçu en direct</span>
          <div class="sm-apercu-cadre"><canvas id="sm-canvas" width="800" height="1000" role="img" aria-label="Votre carreau au mur, avec votre photo et votre texte"></canvas></div>
          <p class="small muted" id="sm-apercu-note">${NOTES_SM.photo}</p>
        </aside>
        ${champTexteSM('Texte sous la photo', 'Ex. : Nos vacances 2026', 'Laissez vide pour un carreau sans texte.')}
        <div class="champ"><label for="sm-details">Un mot pour nous <span class="muted" style="font-weight:400">(facultatif)</span></label><textarea id="sm-details" maxlength="300" placeholder="Ex. : recadrer sur les enfants, garder la mer en arrière-plan"></textarea><span class="err" aria-live="polite"></span></div>`,
    comment:`<p class="muted">Ajoutez votre photo et, si vous le souhaitez, un texte : l’aperçu vous montre le carreau au mur. Après votre commande, nous préparons le visuel (cadrage, lumière, mise en page) et vous l’envoyons par e-mail. Vous pouvez demander une retouche ; le carreau n’est imprimé qu’après votre accord, puis expédié dans son coffret.</p>
        <p class="muted">Vous préférez un dessin ? Avec le <a class="lien" href="/sur-mesure">carreau sur mesure</a>, votre photo est dessinée au trait ou en aquarelle. Besoin d’idées ? Lisez notre guide <a class="lien" href="/guides/cadeau-photo-personnalise-ceramique">cadeau photo personnalisé</a>.</p>`
  },
  carte: {
    url:'/creations?ajout=carte', D:'/img/carte-rencontre/carte-rencontre', style:'carte', sku:'carte-lieu-de-rencontre',
    titreMeta:'Carte du lieu de rencontre personnalisée sur carreau | K-Reau',
    descMeta: p => `Le lieu de votre rencontre sur une carte illustrée, avec une épingle cœur, vos prénoms et la date en calligraphie, sur un carreau en céramique. Cadeau couple personnalisé, visuel validé avant impression. ${p}.`,
    nom:'La carte de votre rencontre', carteTitre:'La carte de votre rencontre', carteLien:'Créer ma carte',
    carteAlt:'Carreau en céramique avec la carte illustrée de la côte marseillaise, une épingle cœur, les prénoms « Léa & Hugo » et une date',
    desc:'Le lieu où tout a commencé, dessiné sous forme de carte illustrée : la côte, la ville ou le quartier, une épingle cœur à l’endroit exact, vos prénoms et la date en calligraphie. Un cadeau de couple personnalisé pour un anniversaire, la Saint-Valentin ou un mariage.',
    ldDesc:'Carte illustrée du lieu de votre rencontre avec une épingle cœur, vos prénoms et une date en calligraphie, imprimée en UV sur un carreau en céramique blanche de 15 × 15 cm. Visuel soumis avant impression.',
    alts:['Carreau en céramique 15 × 15 cm avec la carte illustrée de la côte marseillaise, une épingle cœur au Vieux-Port, « Léa & Hugo » et « Marseille · 14 février 2021 »','Carreau carte du lieu de rencontre accroché au mur d’un salon','Carreau carte du lieu de rencontre posé sur un chevalet dans une bibliothèque en bois','Carreau carte du lieu de rencontre dans son coffret K-Reau en carton kraft','Dimensions du carreau carte : 15 cm de largeur et 15 cm de hauteur'],
    finition:'Céramique blanche brillante, carte imprimée en UV',
    perso:'Le lieu exact avec une épingle cœur, vos prénoms et une ligne de texte (ville, date)',
    champs: () => `
        <div class="champ"><label for="sm-lieu">Le lieu de votre rencontre</label><input type="text" id="sm-lieu" maxlength="120" required minlength="3" placeholder="Ex. : la terrasse du Vieux-Port, Marseille"><span class="small muted">Une adresse, un lieu précis ou une ville : l’épingle cœur sera posée à cet endroit.</span><span class="err" aria-live="polite"></span></div>
        ${champTexteSM('Vos prénoms', 'Ex. : Léa & Hugo', 'Écrits en grand sous la carte.')}
        <div class="champ"><label for="sm-details">Ligne sous les prénoms <span class="muted" style="font-weight:400">(facultatif)</span></label><textarea id="sm-details" maxlength="300" placeholder="Ex. : Marseille · 14 février 2021. Vous pouvez aussi nous dire quelle zone montrer : la ville, le quartier, la côte…"></textarea><span class="err" aria-live="polite"></span></div>
        <div class="sm-photos"><label for="sm-fichiers"><strong>Une photo du lieu</strong> <span class="muted" style="font-weight:400">(facultatif)</span></label>
          <label class="sm-depot" for="sm-fichiers"><input type="file" id="sm-fichiers" accept="image/jpeg,image/png,image/webp,image/heic,image/heif" multiple>
            <span class="sm-depot-txt"><strong>Ajouter une photo</strong><span class="small muted">Pour nous aider à situer l’endroit · JPG, PNG</span></span></label>
          <div class="sm-vignettes" id="sm-vignettes"></div>
          <span class="err" id="sm-photos-err" aria-live="polite"></span></div>`,
    comment:`<p class="muted">Indiquez le lieu de votre rencontre, vos prénoms et la date. Nous dessinons la carte dans le style K-Reau, à l’échelle qui raconte le mieux votre histoire (une côte, une ville, un quartier), avec une épingle cœur à l’endroit exact. Vous recevez le visuel par e-mail et pouvez demander une retouche ; le carreau n’est imprimé qu’après votre accord.</p>
        <p class="muted">Pour d’autres idées, lisez nos guides <a class="lien" href="/guides/cadeau-couple-personnalise">cadeau couple personnalisé</a> et <a class="lien" href="/guides/cadeau-saint-valentin-original">cadeau de Saint-Valentin original</a>.</p>`
  }
};
const LABELS_VUES = ['Le carreau','Le carreau au mur','Le carreau chez vous','Dans son coffret d’expédition','Dimensions : 15 × 15 cm'];
const POS_VUES = ['50% 50%','48% 45%','52% 45%','60% 72%','50% 50%'];
function champTexteSM(label, ex, aide){
  return `<div class="champ"><label for="sm-texte">${label} <span class="muted" style="font-weight:400">(facultatif)</span></label><input type="text" id="sm-texte" maxlength="32" placeholder="${ex}"><span class="small muted">32 caractères maximum. ${aide}</span><span class="err" aria-live="polite"></span>
          <div class="sm-polices" role="radiogroup" aria-label="Écriture du texte">${Object.entries(POLICES_SM).map(([k, p], i) => `<label class="sm-police"><input type="radio" name="sm-police" value="${k}" ${i ? '' : 'checked'}><span class="sm-police-ex" style="${p.css}" translate="no">La Bastide</span><span class="sm-police-nom">${p.nom}</span></label>`).join('')}</div></div>`;
}
// carte « produit personnalisé » pour les grilles (pages par occasion)
/* « Le lieu où tout a commencé » : carreau sur mesure d’après photo (carte sur /idees-cadeaux/couple, bloc dans les guides) */
const prixLieuCommence = () => `${prixEur(CONFIG.prix.surMesure10)} en 10&nbsp;×&nbsp;10&nbsp;cm<br>${prixEur(CONFIG.prix.surMesure)} en 15&nbsp;×&nbsp;15&nbsp;cm`;
function carteLieuCommence(){
  return `<article class="carte carte-sm carte-lieu">
    <a class="carte-img" href="/sur-mesure?occasion=couple#form-sm" tabindex="-1" aria-hidden="true"><img src="/img/sur-mesure/photo-vers-carreau-mini.webp" width="600" height="600" alt="La photo d’un lieu, puis le même lieu dessiné au trait sur un carreau en céramique" loading="lazy" decoding="async"></a>
    <span class="carte-coll">Personnalisé d’après votre photo</span>
    <h3><a href="/sur-mesure?occasion=couple#form-sm">Le lieu où tout a commencé</a></h3>
    <span class="carte-prix">${prixLieuCommence()}</span>
    <span class="small muted">Le dessin vous est soumis pour validation avant impression.</span>
    <a class="btn btn-p" href="/sur-mesure?occasion=couple#form-sm">Créer notre carreau</a>
  </article>`;
}
function blocLieuCommence(texte, occasion){
  const lien = '/sur-mesure' + (occasion ? '?occasion=' + occasion : '') + '#form-sm';
  return `<aside class="guide-choix guide-lieu" aria-labelledby="guide-lieu-titre">
<img src="/img/sur-mesure/photo-vers-carreau-mini.webp" width="600" height="600" alt="La photo d’un lieu, puis le même lieu dessiné au trait sur un carreau en céramique" loading="lazy" decoding="async">
<div><p class="guide-choix-titre" id="guide-lieu-titre">Le lieu où tout a commencé</p>
<p>${texte}</p>
<p class="guide-lieu-prix"><b>${prixLieuCommence()}</b><br><span class="small muted">Le dessin vous est soumis pour validation avant impression.</span></p>
<p class="guide-choix-btns"><a class="btn btn-p" href="${lien}">Créer notre carreau</a></p></div>
</aside>`;
}
function cartePerso(k){
  if(k === 'lieu') return carteLieuCommence();
  if(k === 'sur-mesure') return carteSurMesure();
  if(k === 'libre') return `<article class="carte carte-sm">
    <a class="carte-img" href="/creations" tabindex="-1" aria-hidden="true"><img src="/img/creation-libre/creation-libre-mini.webp" width="600" height="600" alt="Carreau en céramique composé en création libre : prénoms, date et branches d’olivier" loading="lazy" decoding="async"></a>
    <span class="carte-coll">Personnalisé</span>
    <h3><a href="/creations">Création libre</a></h3>
    <span class="carte-prix">${prixBarre(CONFIG.prix.creation)}</span>
    <a class="btn btn-s" href="/creations">Composer mon carreau</a>
  </article>`;
  const c = PERSO[k];
  return `<article class="carte carte-sm">
    <a class="carte-img" href="${c.url}" tabindex="-1" aria-hidden="true"><img src="${c.D}-mini.webp" width="600" height="600" alt="${esc(c.carteAlt)}" loading="lazy" decoding="async"></a>
    <span class="carte-coll">Personnalisé</span>
    <h3><a href="${c.url}">${c.carteTitre}</a></h3>
    <span class="carte-prix">${prixBarre(CONFIG.prix.surMesure)}</span>
    <a class="btn btn-s" href="${c.url}">${c.carteLien}</a>
  </article>`;
}
function vuePhotoCarreau(){ fichePerso(PERSO.photo); }
function vueCarteRencontre(){ fichePerso(PERSO.carte); }
function fichePerso(c){
  const D = c.D, url = 'https://k-reau.fr' + c.url;
  const vues = ['', '-salon', '-etagere', '-coffret', '-dimensions'].map((s, i) => ({ src: D + s + '.webp', alt: c.alts[i], label: LABELS_VUES[i], pos: POS_VUES[i] }));
  const prixSM = bfActif() ? prixBF(CONFIG.prix.surMesure) : CONFIG.prix.surMesure;
  setMeta(c.titreMeta, c.descMeta(bfActif() ? prixEur(prixSM) : `Dès ${prixEur(CONFIG.prix.surMesure10)} en 10 × 10 cm, ${prixEur(CONFIG.prix.surMesure)} en 15 × 15 cm`),
    { image: D+'.webp', ld: { '@context':'https://schema.org', '@type':'Product', name:c.nom, sku:c.sku, url,
      image: vues.map(v => 'https://k-reau.fr'+v.src), description:c.ldDesc,
      brand:{ '@type':'Brand', name:'K-Reau' }, material:'Céramique', category:'Décoration > Carreaux décoratifs',
      width:{ '@type':'QuantitativeValue', value:15, unitCode:'CMT' }, height:{ '@type':'QuantitativeValue', value:15, unitCode:'CMT' },
      offers:{ '@type':'Offer', url, price: prixSM.toFixed(2), priceCurrency:'EUR', availability:'https://schema.org/InStock', itemCondition:'https://schema.org/NewCondition', seller:{ '@type':'Organization', name:'K-Reau' },
        shippingDetails:{ '@type':'OfferShippingDetails', shippingRate:{ '@type':'MonetaryAmount', value:'7.90', currency:'EUR' }, shippingDestination:{ '@type':'DefinedRegion', addressCountry:'FR' } } } } });
  app.innerHTML = `
  <div class="wrap" style="padding-top:28px">${ariane([['Accueil','/'],['Sur mesure','/sur-mesure'],[c.nom,'']])}</div>
  <div class="wrap fiche">
    <div class="galerie">
      <div class="galerie-cadre">
        <button class="galerie-principale" type="button" id="g-princ" aria-label="Agrandir l’image">
          <img src="${vues[0].src}" srcset="${D}-mini.webp 600w, ${vues[0].src} 1254w" sizes="(max-width:860px) 92vw, 640px" width="1254" height="1254" alt="${esc(vues[0].alt)}" fetchpriority="high">
          <span class="galerie-loupe">${ICONES.loupe} Agrandir</span>
        </button>
        <button class="fleche fleche-prec" type="button" id="g-prec" aria-label="Photo précédente"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
        <button class="fleche fleche-suiv" type="button" id="g-suiv" aria-label="Photo suivante"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
        <span class="galerie-compteur" id="g-compteur" aria-live="polite">1 / ${vues.length}</span>
      </div>
      <div class="vignettes" role="group" aria-label="Photos du carreau">
        ${vues.map((v,i)=>`<button class="vignette" type="button" data-i="${i}" aria-pressed="${i===0}" aria-label="${esc(v.label)}"><img src="${v.src.replace(/^\/img\//, '/img/vignettes/')}" alt="" loading="lazy" width="130" height="130" style="object-position:${v.pos}"></button>`).join('')}
      </div>
    </div>
    <div class="fiche-infos">
      <span class="eyebrow">Carreau personnalisé</span>
      <h1>${c.nom}</h1>
      ${boutonPartage()}
      <p class="small muted" style="margin-top:-8px">Carreau décoratif en céramique · 15 × 15 cm</p>
      <p class="fiche-desc">${c.desc}</p>
      <p class="prix">${prixBarre(CONFIG.prix.surMesure)}</p>
      <form class="formulaire encart" id="form-sm" novalidate style="max-width:none">
        ${c.champs()}
        <div class="options-fiche">${choixTailleHTML('taille-sm', CONFIG.prix.surMesure, CONFIG.prix.surMesure10)}</div>
        <label class="consent"><input type="checkbox" id="sm-ok" required> <span>J’ai compris qu’un carreau personnalisé ne peut pas faire l’objet d’une rétractation, et que le visuel me sera soumis avant impression.</span></label>
        <button class="btn btn-p" type="submit" style="justify-self:start">Ajouter au panier · ${prixEur(prixSM)}</button>
        <div class="retour" aria-live="polite"></div>
        <p class="small muted">Délai : visuel envoyé par e-mail sous 5 jours ouvrés, puis expédition sous 5 à 7 jours après votre validation. Livraison 7,90 €, offerte dès 50 € d’achat.</p>
      </form>
      <table class="carac">
        <caption class="eyebrow" style="text-align:left;padding-bottom:10px">Caractéristiques</caption>
        <tbody>
          ${[['Dimensions','15 × 15 cm'],['Matière','Céramique'],['Finition',c.finition],['Personnalisation',c.perso],['Entretien','Nettoyer avec un chiffon doux légèrement humide. Éviter les produits abrasifs.'],['Utilisation','Décoration intérieure : à poser sur un meuble ou à accrocher au mur avec une fixation adaptée'],['Livraison','Dans son coffret kraft, prêt à offrir']].map(([k,v])=>`<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join('')}
        </tbody>
      </table>
      <div class="prose" style="gap:10px"><h2 style="font-size:1.6rem;margin-top:8px">Comment ça marche</h2>
        ${c.comment}
      </div>
    </div>
  </div>`;
  const princ = $('#g-princ'); let vueActive = 0;
  const afficherVue = i => {
    vueActive = (i + vues.length) % vues.length; const v = vues[vueActive], img = princ.querySelector('img');
    img.srcset = vueActive === 0 ? `${D}-mini.webp 600w, ${v.src} 1254w` : ''; img.src = v.src; img.alt = v.alt; img.style.objectPosition = v.pos;
    app.querySelectorAll('.vignette').forEach(x => x.setAttribute('aria-pressed', +x.dataset.i === vueActive));
    $('#g-compteur').textContent = `${vueActive+1} / ${vues.length}`;
  };
  app.querySelectorAll('.vignette').forEach(b => b.addEventListener('click', () => afficherVue(+b.dataset.i)));
  $('#g-prec').addEventListener('click', () => afficherVue(vueActive - 1));
  $('#g-suiv').addEventListener('click', () => afficherVue(vueActive + 1));
  $('.galerie').addEventListener('keydown', e => { if(e.key==='ArrowLeft'){ e.preventDefault(); afficherVue(vueActive-1); } if(e.key==='ArrowRight'){ e.preventDefault(); afficherVue(vueActive+1); } });
  let x0 = null;
  princ.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive:true });
  princ.addEventListener('touchend', e => { if(x0===null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if(Math.abs(dx) > 45){ afficherVue(vueActive + (dx < 0 ? 1 : -1)); princ.dataset.glisse = '1'; setTimeout(()=>delete princ.dataset.glisse, 300); } });
  princ.addEventListener('click', () => { if(princ.dataset.glisse) return; ouvrirLightbox(vues[vueActive].src, vues[vueActive].alt); });
  brancherSM(c.style);
}

/* ===== Idées cadeaux par occasion ===== */
const OCCASIONS = [
  { slug:'naissance', nom:'Naissance et bébé', h1:'Idées cadeau de naissance personnalisé',
    metaT:'Carreau naissance personnalisé : prénom, date et lieu | K-Reau',
    metaD:'Sa ville de naissance, la maison où il va grandir ou son prénom et sa date en calligraphie : nos idées de cadeau de naissance personnalisé.',
    intro:'Un souvenir qui grandit avec l’enfant : le lieu où il est né, la maison familiale, ou son prénom et sa date de naissance en calligraphie, sur un carreau à garder dans sa chambre.',
    perso:['libre','sur-mesure','photo'], produits:['marseille-notre-dame-de-la-garde','marseille-bonne-mere-doree','aix-la-rotonde','cote-d-azur-nice','luberon-lourmarin','marseille-vieux-port','les-embiez','cote-bleue-martigues'], guide:'cadeau-naissance-original-personnalise' },
  { slug:'bapteme', nom:'Baptême', h1:'Idées cadeau de baptême personnalisé',
    metaT:'Carreau baptême personnalisé : prénom, date et église | K-Reau',
    metaD:'Cadeaux de baptême pour parrain, marraine ou invités : l’église du baptême ou la ville de naissance dessinée, avec le prénom et la date en calligraphie.',
    intro:'L’église ou la chapelle du baptême, la maison familiale ou la ville de naissance, avec le prénom et la date en calligraphie : un cadeau de parrain ou de marraine qui se garde toute une vie.',
    perso:['sur-mesure','photo'], produits:['marseille-notre-dame-de-la-garde','marseille-la-major','marseille-bonne-mere-doree','aix-la-rotonde','luberon-gordes','cote-bleue-plage-sainte-croix','cote-d-azur-nice','les-embiez'], guide:'cadeau-bapteme-personnalise' },
  { slug:'couple', nom:'Couple et Saint-Valentin', h1:'Idées cadeau couple personnalisé',
    metaT:'Carreau couple personnalisé : votre lieu de rencontre | K-Reau',
    metaD:'La carte de votre lieu de rencontre ou votre maison, avec vos prénoms et une date : nos idées de cadeau couple personnalisé sur céramique.',
    intro:'Le lieu de votre rencontre, de votre demande ou de votre premier week-end en amoureux, avec vos prénoms et une date en calligraphie : un cadeau de couple qui raconte votre histoire.',
    perso:['lieu','carte','libre','photo'], produits:['cote-d-azur-saint-tropez-port','marseille-cassis','porquerolles','luberon-gordes','marseille-vallon-des-auffes','cote-bleue-martigues','les-embiez','marseille-vieux-port'], guide:'cadeau-couple-personnalise' },
  { slug:'mariage', nom:'Mariage', h1:'Un cadeau de mariage personnalisé en céramique',
    metaT:'Cadeau de mariage personnalisé : carreau en céramique | K-Reau',
    metaD:'Offrez aux mariés un carreau personnalisé : lieu du mariage, carte de leur rencontre, prénoms et date. Découvrez nos créations et composez un cadeau unique.',
    guideDansTexte:true,
    apresPerso:`<h2>Trois façons d’offrir leur histoire</h2>
      <ul>
        <li><strong>La carte de leur rencontre.</strong> La ville, la plage ou le quartier où tout a commencé, en carte illustrée, avec une épingle cœur au bon endroit, leurs prénoms et la date. <a class="lien" href="/creations?ajout=carte">Créer la carte de leur rencontre</a>.</li>
        <li><strong>Le lieu de la cérémonie ou leur première maison.</strong> La bastide, la chapelle, le domaine ou la façade de leur maison, dessiné au trait d’après votre photo, avec leurs prénoms et la date. <a class="lien" href="/sur-mesure#form-sm">Faire dessiner leur lieu</a>.</li>
        <li><strong>La création libre.</strong> Vous composez vous-même le carreau : prénoms, date, motifs comme des branches d’olivier. <a class="lien" href="/creations">Composer un carreau</a>.</li>
      </ul>
      <p>Pour d’autres idées hors liste de mariage, comme le coffret des trois lieux du couple ou le cadeau des témoins, lisez notre guide <a class="lien" href="/guides/cadeau-mariage-couple-original">cadeau de mariage original pour un couple</a>.</p>`,
    accroche:'Et si le lieu de votre rencontre devenait un souvenir à garder toute une vie ?',
    intro:'La carte de leur rencontre, le lieu de la cérémonie ou leur première maison, avec leurs prénoms et la date du mariage, sur un carreau en céramique imprimé à Mallemort : un cadeau de couple original que les mariés garderont sous les yeux.',
    cta:[['Créer mon carreau personnalisé','/creations?ajout=carte','btn-p'],['Faire dessiner leur lieu','/sur-mesure#form-sm','btn-s']],
    perso:['carte','libre','sur-mesure'], produits:['luberon-lourmarin','luberon-gordes','aix-la-rotonde','marseille-notre-dame-de-la-garde','les-embiez','porquerolles','cote-d-azur-saint-tropez-terrasses','cote-bleue-sausset-les-pins'], guide:'cadeau-mariage-couple-original' },
  { slug:'grands-parents', nom:'Mamie et grands-parents', h1:'Idées cadeau mamie et grands-parents personnalisé',
    metaT:'Carreau personnalisé pour mamie et papi : leur maison | K-Reau',
    metaD:'Leur maison, leur village ou le dessin des petits-enfants sur un carreau en céramique : nos idées de cadeau pour mamie et les grands-parents.',
    intro:'Leur maison, le village où ils ont grandi, le dessin des petits-enfants ou une photo de toute la famille : des cadeaux qui parlent de ceux qu’ils aiment, pour la fête des grands-mères, Noël ou un anniversaire.',
    perso:['photo','sur-mesure'], produits:['marseille-vieux-port','marseille-bonne-mere-doree','luberon-gordes','luberon-lourmarin','cote-bleue-sausset-les-pins','les-embiez','luberon-mallemort','montagnes-sainte-victoire'], guide:'cadeau-mamie-grands-parents-personnalise' },
  { slug:'famille', nom:'Famille', h1:'Idées cadeau famille personnalisé',
    metaT:'Carreau famille personnalisé : maison, photo, lieu | K-Reau',
    metaD:'La maison de famille, une photo de vacances ou les lieux qui vous rassemblent, sur un carreau en céramique : nos idées de cadeau famille.',
    intro:'La maison où l’on se retrouve, la photo de vacances de toute la tribu, la calanque des pique-niques : des cadeaux à offrir à toute une famille, ou à s’offrir.',
    perso:['photo','sur-mesure'], produits:['cote-bleue-carry-le-rouet','marseille-calanque-sormiou','porquerolles','luberon-l-isle-sur-la-sorgue','cote-d-azur-port-grimaud','marseille-vieux-port','les-embiez','cote-bleue-port-niolon'], guide:'cadeau-famille-personnalise' },
  { slug:'meilleure-amie', nom:'Meilleure amie et BFF', h1:'Idées cadeau meilleure amie et BFF',
    metaT:'Carreau personnalisé meilleure amie : votre lieu en duo | K-Reau',
    metaD:'Le lieu de vos meilleures vacances ou votre photo préférée sur un carreau en céramique, en un ou deux exemplaires : idées cadeau meilleure amie.',
    intro:'Le port de vos étés d’ado, l’île de votre premier voyage, votre photo préférée : un cadeau qui lui rappelle vos souvenirs d’un seul coup d’œil. Et pourquoi pas le même carreau en double, un pour chacune ?',
    perso:['photo','sur-mesure'], produits:['porquerolles','marseille-calanque-sormiou','marseille-cassis','cote-d-azur-saint-tropez-terrasses','cote-bleue-port-niolon','marseille-vieux-port','cote-d-azur-nice','les-embiez'], guide:'cadeau-meilleure-amie-bff' },
  { slug:'cremaillere', nom:'Crémaillère et maison', h1:'Idées cadeau de crémaillère personnalisé',
    metaT:'Carreau crémaillère personnalisé : leur maison dessinée | K-Reau',
    metaD:'Leur nouvelle maison dessinée d’après photo avec leur nom, ou leur village sur un carreau en céramique : nos idées de cadeau de crémaillère.',
    intro:'De nouveaux propriétaires seront touchés de recevoir leur maison dessinée, avec leur nom ou celui de la maison en calligraphie. Ou le carreau de leur nouveau village, pour bien commencer la décoration.',
    perso:['sur-mesure','photo'], produits:['luberon-lourmarin','luberon-mallemort','luberon-cucuron','aix-la-rotonde','cote-bleue-sausset-les-pins','cote-bleue-carry-le-rouet','marseille-le-panier','cote-d-azur-port-grimaud'], guide:'idee-cadeau-cremaillere-originale' },
  { slug:'plaque-de-maison', nom:'Plaque de maison', h1:'Plaque de maison personnalisée',
    metaT:'Plaque maison personnalisée en céramique, idée cadeau | K-Reau',
    metaD:'Plaque de maison personnalisée : votre façade dessinée au trait d’après photo, le nom de la maison en calligraphie, sur céramique. 34,90 €.',
    texte:'<h2>Votre plaque de maison en quatre étapes</h2>'
      + '<p><strong>1. Envoyez une photo de la façade</strong> depuis la page <a class="lien" href="/sur-mesure">carreau sur mesure</a> : une photo prise de face, en plein jour, suffit.</p>'
      + '<p><strong>2. Choisissez le texte</strong> : le nom de la maison, celui de la famille ou quelques mots, dans l’écriture calligraphiée de votre choix.</p>'
      + '<p><strong>3. Validez le dessin</strong> : nous dessinons la maison au trait, façade, volets, arbres et toiture compris, et vous envoyons l’aperçu par e-mail sous 5 jours ouvrés. Une retouche est possible avant l’impression.</p>'
      + '<p><strong>4. Recevez votre plaque</strong> : le carreau est imprimé sur céramique à Mallemort et expédié sous 5 à 7 jours après votre validation, dans son coffret kraft.</p>'
      + '<h2>Une plaque nom de maison</h2>'
      + '<p>« Mas des Oliviers », « Villa Les Pins », « Chez nous », « Famille Durand » : en Provence, on aime donner un nom à sa maison. Sous le dessin, le texte est libre ; c’est lui qui fait du carreau une véritable plaque nom de maison, à poser près de la porte d’entrée.</p>'
      + '<h2>Où poser votre plaque de maison</h2>'
      + '<p>Le carreau K-Reau est conçu pour la décoration intérieure : dans l’entrée, sur une console, sur la cheminée ou sur une étagère. Posez-le sur son chevalet en bois (+2,90 €) ou ajoutez une attache murale (+2 €) pour l’accrocher. Pour une plaque fixée dehors, face aux intempéries, choisissez plutôt un matériau prévu pour l’extérieur.</p>'
      + '<h2>Prix et formats</h2>'
      + '<p>La plaque de maison personnalisée coûte 34,90 € en 15 × 15 cm, ou 30,90 € en 10 × 10 cm. La livraison coûte 7,90 €, offerte dès 50 € d’achat. Pour offrir la même maison à plusieurs membres de la famille, ou pour un gîte qui veut sa plaque en plusieurs exemplaires, passez par la <a class="lien" href="/projet-specifique">demande de projet spécifique</a>. Vous êtes une agence immobilière ? Découvrez notre <a class="lien" href="/agences-immobilieres">cadeau de remise des clés</a> pour vos acquéreurs.</p>'
      + '<p>Pour aller plus loin, notre guide explique comment <a class="lien" href="/guides/plaque-maison-personnalisee">créer une plaque de maison personnalisée</a> : choisir la photo, le texte et l’emplacement.</p>',
    intro:'Mas, villa, cabanon ou maison de ville : votre maison dessinée au trait d’après photo, avec son nom en calligraphie, sur un carreau en céramique à poser dans l’entrée ou à offrir.',
    perso:['sur-mesure'], produits:['luberon-lourmarin','luberon-gordes','luberon-mallemort','luberon-ansouis','luberon-cucuron','cote-bleue-sausset-les-pins','les-embiez','aix-la-rotonde'], guide:'plaque-maison-personnalisee' },
  { slug:'anniversaire', nom:'Anniversaire', h1:'Idées cadeau d’anniversaire personnalisé',
    metaT:'Carreau anniversaire personnalisé : son lieu préféré | K-Reau',
    metaD:'Le lieu qu’il ou elle aime, sa maison ou une photo sur un carreau en céramique : nos idées de cadeau d’anniversaire personnalisé, dès 15,90 €.',
    intro:'Pour un anniversaire, offrez un lieu plutôt qu’un objet : la ville où il est né, la plage de ses vacances, sa maison ou une photo qui compte, sur un carreau en céramique.',
    perso:['libre','photo','carte'], produits:['marseille-vieux-port','cote-bleue-martigues','marseille-cassis','luberon-gordes','montagnes-sainte-victoire','porquerolles','cote-d-azur-nice','les-embiez'], guide:'cadeau-anniversaire-original-personnalise' },
  { slug:'retraite', nom:'Départ à la retraite', h1:'Idées cadeau de départ à la retraite',
    metaT:'Carreau départ en retraite personnalisé : sa ville, sa maison',
    metaD:'La ville de l’entreprise, le lieu de ses futures vacances ou sa maison dessinée sur céramique : nos idées de cadeau de départ à la retraite.',
    intro:'Le lieu où il a travaillé toutes ces années, celui où elle part profiter de sa retraite, ou sa maison : un cadeau commun facile à organiser entre collègues.',
    perso:['sur-mesure','photo'], produits:['marseille-vieux-port','marseille-tour-cma-cgm','aix-la-rotonde','montagnes-sainte-victoire','luberon-gordes','les-embiez','cote-bleue-carry-le-rouet','montagnes-mont-ventoux'], guide:'cadeau-depart-retraite-original' },
  { slug:'souvenir-de-provence', nom:'Souvenir de Provence', h1:'Souvenir de Provence personnalisé',
    metaT:'Carreau souvenir de Provence : les lieux du Sud dessinés | K-Reau',
    metaD:'Marseille, Luberon, Côte Bleue, Côte d’Azur, montagnes : près de 70 lieux du Sud dessinés sur céramique, ou votre propre lieu en sur mesure.',
    intro:'Un souvenir de Provence fait en Provence : près de 70 lieux du Sud dessinés au trait sur des carreaux en céramique, ou votre propre lieu dessiné pour vous.',
    perso:['sur-mesure','carte'], produits:['marseille-bonne-mere-doree','luberon-gordes','luberon-l-isle-sur-la-sorgue','montagnes-sainte-victoire','cote-bleue-port-niolon','les-embiez','cote-d-azur-saint-tropez-port','aix-la-rotonde'], guide:'que-ramener-de-provence' }
];
function vueIdeesCadeaux(){
  setMeta('Idées cadeaux personnalisés par occasion | K-Reau', 'Naissance, baptême, couple, mariage, grands-parents, crémaillère : nos idées de cadeaux personnalisés par occasion, sur céramique illustrée.');
  app.innerHTML = `
  <div class="page-tete"><div class="wrap">${ariane([['Accueil','/'],['Idées cadeaux','']])}
    <div class="bloc-titre"><span class="eyebrow">Idées cadeaux</span><h1>Un cadeau personnalisé pour chaque occasion</h1>
    <p class="lead">Un lieu qui compte, une photo, une maison, la carte d’une rencontre : choisissez l’occasion, nous vous montrons les carreaux qui lui vont le mieux.</p></div></div></div>
  <section class="bloc"><div class="wrap">
    <div class="grille">${OCCASIONS.map(o => { const p = parSlug(o.produits[0]); return `<article class="carte">
      <a class="carte-img" href="/idees-cadeaux/${o.slug}" tabindex="-1" aria-hidden="true"><img src="${esc(p ? p.miniature : '/img/sur-mesure/photo-vers-carreau-mini.webp')}" width="600" height="600" alt="" loading="lazy" decoding="async"></a>
      <span class="carte-coll">Idée cadeau</span>
      <h3><a href="/idees-cadeaux/${o.slug}">${esc(o.nom)}</a></h3>
      <a class="btn btn-s" href="/idees-cadeaux/${o.slug}">Voir les idées</a></article>`; }).join('')}</div>
  </div></section>`;
}
// Frais de port affichés près des boutons d’achat (mêmes règles que le panier et api/checkout.js)
function lignePortCTA(){ return `Livraison en France ${prixEur(7.90)}, offerte dès ${CONFIG.livraisonGratuiteDes} € d’achat`; }
// Bloc « inspiration » : trois occasions, avec de vrais modèles du catalogue et des liens directs (aucun témoignage)
function blocInspiration(){
  const ex = l => l.map(parSlug).filter(Boolean).map(p => `<a class="lien" href="/produits/${p.slug}">${esc(p.nom)}</a>`).join(', ');
  const items = [
    ['Un mariage', '/idees-cadeaux/mariage', '/img/carte-rencontre/carte-rencontre-mini.webp', 'Carreau carte du lieu de rencontre avec une épingle cœur, des prénoms et une date',
      'La carte de leur rencontre ou le lieu du oui, avec leurs prénoms et la date.', ['luberon-lourmarin','luberon-gordes'], 'Idées cadeaux mariage'],
    ['Un anniversaire de rencontre', '/idees-cadeaux/couple', '/img/03_Produits_Marseille/marseille-vallon-des-auffes-mini.webp', 'Carreau du Vallon des Auffes à Marseille',
      'Le port, la plage ou la calanque où tout a commencé, ou la carte de votre rencontre.', ['marseille-vallon-des-auffes','marseille-cassis'], 'Idées cadeaux couple'],
    ['Une crémaillère', '/idees-cadeaux/cremaillere', '/img/sur-mesure/photo-vers-carreau-mini.webp', 'La photo d’une maison et le même lieu dessiné au trait sur un carreau',
      'Leur nouvelle maison dessinée d’après une photo, ou le village qui les accueille.', ['luberon-lourmarin','aix-la-rotonde'], 'Idées cadeaux crémaillère']
  ];
  return `<section class="bloc" aria-labelledby="t-inspi"><div class="wrap">
    <div class="bloc-titre"><span class="eyebrow">Inspiration</span><h2 id="t-inspi">Un carreau pour chaque histoire</h2></div>
    <div class="grille">${items.map(([t, u, img, alt, txt, slugs, lien]) => `<article class="carte">
      <a class="carte-img" href="${u}" tabindex="-1" aria-hidden="true"><img src="${img}" width="600" height="600" alt="${esc(alt)}" loading="lazy" decoding="async"></a>
      <h3><a href="${u}">${t}</a></h3>
      <p class="small" style="margin:0">${txt}</p>
      ${PRODUITS && ex(slugs) ? `<p class="small muted" style="margin:0">Par exemple : ${ex(slugs)}</p>` : ''}
      <a class="btn btn-s" href="${u}">${lien}</a>
    </article>`).join('')}</div>
  </div></section>`;
}
function vueOccasion(slug){
  const o = OCCASIONS.find(x => x.slug === slug); if(!o) return vue404();
  setMeta(o.metaT, o.metaD);
  const prods = PRODUITS ? o.produits.map(parSlug).filter(Boolean) : [];
  const autres = OCCASIONS.filter(x => x.slug !== slug);
  app.innerHTML = `
  <div class="page-tete"><div class="wrap">${ariane([['Accueil','/'],['Idées cadeaux','/idees-cadeaux'],[o.nom,'']])}
    <div class="bloc-titre"><span class="eyebrow">Idée cadeau · ${esc(o.nom)}</span><h1>${esc(o.h1)}</h1>${o.accroche ? `<p class="lead"><strong>${esc(o.accroche)}</strong></p>` : ''}<p class="lead">${esc(o.intro)}</p>${boutonPartage()}${o.cta ? `
      <div class="sm-boutons">${o.cta.map(([t, u, c]) => `<a class="btn ${c}" href="${u}">${esc(t)}</a>`).join('')}</div>
      <p class="small muted" style="margin-top:10px">${lignePortCTA()} · visuel validé avant impression</p>` : ''}</div></div></div>
  <section class="bloc" style="padding-top:28px"><div class="wrap" style="display:grid;gap:40px">
    <div><div class="bloc-titre"><h2>À personnaliser</h2></div>
      <div class="grille">${o.perso.map(cartePerso).join('')}</div>${o.apresPerso ? `
      <div class="prose" style="margin-top:28px">${o.apresPerso}</div>` : ''}</div>
    <div><div class="bloc-titre"><h2>Nos carreaux pour cette occasion</h2></div>
      <div class="grille">${PRODUITS ? prods.map(p => carte(p)).join('') : grilleHTML([])}</div></div>${o.texte ? `
    <div class="prose">${o.texte}</div>` : ''}
    <div class="prose"><h2>Besoin d’inspiration ?</h2>
      <p>${o.guideDansTexte ? '' : `Retrouvez nos conseils dans le guide <a class="lien" href="/guides/${o.guide}">${esc(GUIDES_TOUS.find(g => g.slug === o.guide)?.titre || o.h1)}</a>. `}Pour offrir plusieurs lieux, composez un <a class="lien" href="/coffrets">coffret de 3 carreaux</a> à 54,90 € ; si vous hésitez, la <a class="lien" href="/carte-cadeau">carte cadeau</a> de 25 à 100 € laisse choisir.</p>
      <h2>D’autres occasions</h2>
      <p>${autres.map(x => `<a class="lien" href="/idees-cadeaux/${x.slug}">${esc(x.nom)}</a>`).join(' · ')}</p></div>
  </div></section>`;
}

/* ===== Agences immobilières ===== */
function vueAgences(){
  setMeta('Cadeau remise des clés agence immobilière | K-Reau',
    'La maison de vos acquéreurs dessinée au trait sur un carreau en céramique, avec leur nom, en coffret prêt à offrir : le cadeau de remise des clés.');
  app.innerHTML = `
  <div class="page-tete"><div class="wrap">${ariane([['Accueil','/'],['Agences immobilières','']])}
    <div class="sm-tete">
      <div class="bloc-titre" style="margin:0"><span class="eyebrow">Agences immobilières</span><h1>Le cadeau de remise des clés qu’on garde</h1>
        <p class="lead">Offrez à vos acquéreurs leur maison ou leur appartement dessiné au trait sur un carreau en céramique de 15 × 15 cm, avec leur nom en calligraphie, dans un coffret prêt à offrir. Un geste qui marque la fin du projet et dont on se souvient quand on recommande une agence.</p>
        <div class="sm-boutons"><a class="btn btn-p" href="/projet-specifique">Demander un devis</a><a class="btn btn-s" href="/sur-mesure">Voir le carreau sur mesure</a></div></div>
      <figure class="sm-exemple"><div class="galerie-cadre"><img src="/img/sur-mesure/photo-vers-carreau.webp" srcset="/img/sur-mesure/photo-vers-carreau-mini.webp 700w, /img/sur-mesure/photo-vers-carreau.webp 1254w" sizes="(max-width:860px) 100vw, 560px" width="1254" height="1254" style="aspect-ratio:1/1" fetchpriority="high" alt="À gauche, la photo d’une maison provençale ; à droite, la même maison dessinée au trait sur un carreau K-Reau"></div>
        <figcaption class="small muted">La photo du bien, puis le carreau dessiné.</figcaption></figure>
    </div></div></div>
  <section class="bloc" style="padding-top:28px"><div class="wrap" style="display:grid;gap:48px">
    <ol class="etapes">
      <li><strong>Vous nous envoyez la photo</strong><span>Celle de l’annonce suffit, avec le nom des acquéreurs et la date de remise des clés.</span></li>
      <li><strong>Nous dessinons le bien</strong><span>Au trait, dans le style K-Reau, avec le nom de votre choix en calligraphie.</span></li>
      <li><strong>Vous validez</strong><span>Le dessin vous est envoyé par e-mail sous 5 jours ouvrés ; une retouche est possible.</span></li>
      <li><strong>Nous l’expédions</strong><span>Sous 5 à 7 jours après validation, dans son coffret kraft, à l’agence ou chez les acquéreurs.</span></li>
    </ol>
    <div class="prose">
      <h2>Pourquoi un carreau plutôt qu’une bouteille ?</h2>
      <p>Les cadeaux de remise des clés se ressemblent souvent : une bouteille, des fleurs, un panier gourmand. Le carreau dessiné, lui, reste dans la maison pendant des années, posé dans l’entrée ou sur une étagère. C’est le bien que vous avez vendu, dessiné pour ceux qui vont y vivre.</p>
      <h2>Pour vos vendeurs aussi</h2>
      <p>Une maison de famille qui change de mains, c’est souvent un moment chargé d’émotion. Offrir aux vendeurs le dessin de la maison qu’ils quittent est un geste rare, qui donne envie de vous recommander.</p>
      <h2>Plusieurs ventes par mois ?</h2>
      <p>Nous mettons en place un fonctionnement simple : vous nous envoyez la photo et les informations à chaque vente, nous dessinons, vous validez, nous expédions. Les tarifs dépendent des quantités : décrivez votre besoin dans la <a class="lien" href="/projet-specifique">demande de projet spécifique</a> et nous vous répondons avec une proposition. À l’unité, le carreau sur mesure est à ${prixEur(CONFIG.prix.surMesure)}.</p>
      <h2>Et pour vos clients en Provence</h2>
      <p>Si le bien se trouve dans un lieu déjà dessiné, comme ${PL('luberon-lourmarin','Lourmarin')}, ${PL('luberon-gordes','Gordes')}, ${PL('aix-la-rotonde','Aix-en-Provence')} ou ${PL('marseille-vieux-port','Marseille')}, le carreau du village ou de la ville accompagne très bien celui de la maison. Découvrez aussi nos idées de <a class="lien" href="/idees-cadeaux/cremaillere">cadeau de crémaillère</a> et nos <a class="lien" href="/guides/idee-cadeau-entreprise-original">cadeaux d’entreprise</a>.</p>
    </div>
    <div class="sm-projet"><div><h2>Parlons de votre agence</h2><p>Nombre de ventes, livraison à l’agence ou chez les acquéreurs, mot de l’agence dans le coffret : dites-nous ce qu’il vous faut.</p></div>
      <a class="btn btn-p" href="/projet-specifique">Demander un devis</a></div>
  </div></section>`;
}
function vueSurMesure(){
  setMeta(LANG === 'en' ? 'Carreau personnalisé sur mesure : votre lieu dessiné | K-Reau' : 'Carreau céramique personnalisé d’après photo de maison | K-Reau', `Votre maison, votre village ou votre plage dessiné au trait sur un carreau en céramique, avec le nom de votre choix en calligraphie. Dès ${prixEur(CONFIG.prix.surMesure10)} en 10 × 10 cm, ${prixEur(CONFIG.prix.surMesure)} en 15 × 15 cm.`);
  app.innerHTML = `
  <div class="page-tete"><div class="wrap">${ariane([['Accueil','/'],['Sur mesure','']])}
    <div class="sm-tete">
      <div class="bloc-titre" style="margin:0"><span class="eyebrow">Carreau sur mesure</span><h1>${LANG === 'en' ? 'Votre lieu, votre souvenir dessiné pour vous' : 'Votre maison ou lieu préféré sur un carreau personnalisé'}</h1>
      <p class="lead">La maison de famille, le village de vacances, la plage de votre enfance : nous dessinons le lieu de votre choix au trait et l’imprimons sur un carreau en céramique, avec le nom de votre choix en calligraphie.</p>
      <ul class="sm-formats" aria-label="Formats et prix">
        <li><span class="sm-format">10 × 10 cm</span><span class="offre-prix">${prixBarre(CONFIG.prix.surMesure10)}</span></li>
        <li><span class="sm-format">15 × 15 cm</span><span class="offre-prix">${prixBarre(CONFIG.prix.surMesure)}</span></li>
      </ul>
      <p class="sm-delai small">Dessin envoyé sous 5 jours ouvrés, puis expédition sous 5 à 7 jours après votre validation.</p>
      <div class="sm-boutons"><a class="btn btn-p" href="#form-sm">Créer mon carreau</a><a class="btn btn-s" href="/projet-specifique">Projet en quantité ? Demande spécifique</a></div>
      <p class="small muted" style="margin-top:14px">Vous voulez votre photo telle quelle ? <a class="lien" href="/creations?ajout=image">Votre photo sur un carreau</a> · Envie de tout composer vous-même ? <a class="lien" href="/creations">Nos créations</a></p></div>
      <figure class="sm-exemple" id="sm-galerie" tabindex="-1">
        <div class="galerie-cadre">
          <img id="sm-img" src="/img/sur-mesure/${SM_EXEMPLES[0].f}.webp" srcset="/img/sur-mesure/${SM_EXEMPLES[0].f}-mini.webp 700w, /img/sur-mesure/${SM_EXEMPLES[0].f}.webp ${SM_EXEMPLES[0].w}w" sizes="(max-width:860px) 100vw, 560px" width="${SM_EXEMPLES[0].w}" height="${SM_EXEMPLES[0].h}" style="aspect-ratio:${SM_EXEMPLES[0].w}/${SM_EXEMPLES[0].h}" fetchpriority="high" alt="${esc(SM_EXEMPLES[0].alt)}">
          <span class="sm-etiquette g" id="sm-g">${esc(SM_EXEMPLES[0].g)}</span><span class="sm-etiquette d">Votre carreau</span>
          ${SM_EXEMPLES.length > 1 ? `<button class="fleche fleche-prec" type="button" id="sm-prec" aria-label="Exemple précédent"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
          <button class="fleche fleche-suiv" type="button" id="sm-suiv" aria-label="Exemple suivant"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
          <span class="galerie-compteur" id="sm-compteur" style="left:auto;right:12px" aria-live="polite">1 / ${SM_EXEMPLES.length}</span>` : ''}
        </div>
        <figcaption class="small muted" id="sm-legende">${esc(SM_EXEMPLES[0].legende)}</figcaption>
      </figure>
    </div></div></div>
  <section class="bloc" style="padding-top:28px"><div class="wrap" style="display:grid;gap:48px">
    <ol class="etapes">
      <li><strong>Vous décrivez votre lieu</strong><span>Son nom, où il se trouve, ce qui compte pour vous.</span></li>
      <li><strong>Nous le dessinons</strong><span>Un dessin au trait dans le style K-Reau.</span></li>
      <li><strong>Vous validez</strong><span>Nous vous envoyons le dessin par e-mail ; vous pouvez demander une retouche.</span></li>
      <li><strong>Nous l’imprimons</strong><span>Puis l’expédions dans son coffret.</span></li>
    </ol>
    <form class="formulaire sm-avec-apercu" id="form-sm" novalidate>
      <h2>Votre carreau</h2>
      <div class="champ"><label for="sm-texte">Nom écrit sur le carreau <span class="muted" style="font-weight:400">(facultatif)</span></label><input type="text" id="sm-texte" maxlength="32" placeholder="Ex. : La Bastide des Pins"><span class="small muted">32 caractères maximum. Laissez vide pour un carreau sans nom.</span><span class="err" aria-live="polite"></span>
        <div class="sm-polices" role="radiogroup" aria-label="Police du nom">${Object.entries(POLICES_SM).map(([k, p], i) => `<label class="sm-police"><input type="radio" name="sm-police" value="${k}" ${i ? '' : 'checked'}><span class="sm-police-ex" style="${p.css}" translate="no">La Bastide</span><span class="sm-police-nom">${p.nom}</span></label>`).join('')}</div></div>
      
      <div class="champ"><label for="sm-details">Le lieu et ce que vous aimeriez voir sur le dessin</label><textarea id="sm-details" maxlength="300" required minlength="10" placeholder="Ex. : notre maison à Mallemort, la façade avec les volets bleus et le grand pin devant"></textarea><span class="err" aria-live="polite"></span></div>
      <fieldset class="sm-styles"><legend><strong>Style du carreau</strong></legend>
        ${Object.entries(STYLES_SM).map(([k, l], i) => `<label class="sm-style"><input type="radio" name="sm-style" value="${k}" ${i ? '' : 'checked'}><span class="sm-style-ico sm-style-${k}" aria-hidden="true"></span><span>${l}</span></label>`).join('')}
      </fieldset>
      <div class="sm-photos"><label for="sm-fichiers"><strong>Vos photos</strong> <span class="muted" style="font-weight:400">(facultatif, jusqu’à 3)</span></label>
        <label class="sm-depot" for="sm-fichiers"><input type="file" id="sm-fichiers" accept="image/jpeg,image/png,image/webp,image/heic,image/heif" multiple>
          <span class="sm-depot-txt"><strong>Ajouter des photos</strong><span class="small muted">Photo de la maison, du lieu, ou dessin à reproduire · JPG, PNG</span></span></label>
        <div class="sm-vignettes" id="sm-vignettes"></div>
        <span class="small muted">Vos photos nous sont transmises en toute confidentialité et servent uniquement à réaliser votre dessin. Vous pourrez aussi en envoyer d’autres à contact@k-reau.fr après la commande.</span>
        <span class="err" id="sm-photos-err" aria-live="polite"></span></div>
      <aside class="sm-apercu" aria-label="Aperçu en direct de votre carreau">
        <span class="eyebrow">Aperçu en direct</span>
        <div class="sm-apercu-cadre"><canvas id="sm-canvas" width="800" height="1000" role="img" aria-label="Votre carreau au mur, avec votre photo et votre texte"></canvas></div>
        <p class="small muted" id="sm-apercu-note">Aperçu automatique pour vous projeter. Le dessin final est réalisé par nos soins, dans le style K-Reau, et vous est soumis avant impression.</p>
      </aside>
      <div class="options-fiche">${choixTailleHTML('taille-sm', CONFIG.prix.surMesure, CONFIG.prix.surMesure10)}</div>
      <label class="consent"><input type="checkbox" id="sm-ok" required> <span>J’ai compris qu’un carreau personnalisé ne peut pas faire l’objet d’une rétractation, et que le dessin me sera soumis avant impression.</span></label>
      <button class="btn btn-p" type="submit" style="justify-self:start">Ajouter au panier · ${prixEur(bfActif() ? prixBF(CONFIG.prix.surMesure) : CONFIG.prix.surMesure)}</button>
      <div class="retour" aria-live="polite"></div>
      <p class="small muted">Délai : dessin envoyé sous 5 jours ouvrés après la commande, puis expédition sous 5 à 7 jours après votre validation.</p>
    </form>
    <section class="sm-realisations" aria-labelledby="sm-real-titre">
      <div class="bloc-titre"><span class="eyebrow">Nos projets</span><h2 id="sm-real-titre">Une cuisine qui raconte ses voyages</h2>
        <p>Un client nous a confié un projet un peu particulier : faire de sa crédence de cuisine le carnet de ses voyages. Laponie, Tanzanie, Mexique, Argentine, Maldives : à partir de ses photos, nous avons dessiné chaque destination au trait, avec son nom et son année en calligraphie. Il a ensuite posé lui-même ses carreaux au milieu de son carrelage. Aujourd’hui, chaque café du matin a un petit air de voyage.</p>${LANG !== 'en' ? `<p style="margin:0"><a class="lien" href="/guides/credence-cuisine-personnalisee-carreaux-voyage">Lire l’histoire complète du projet</a></p>` : ''}</div>
      <div class="sm-grille">${SM_PROJETS.map(p => `<figure><img src="/img/sur-mesure/projets/${p.f}.webp" srcset="/img/sur-mesure/projets/${p.f}-mini.webp 600w, /img/sur-mesure/projets/${p.f}.webp 1200w" sizes="(max-width:700px) 50vw, 400px" width="1200" height="900" loading="lazy" alt="${esc(p.alt)}"><figcaption>${esc(p.t)}</figcaption></figure>`).join('')}</div>
    </section>
    ${LANG === 'fr' ? `<div class="prose"><h2>Idées de cadeaux personnalisés</h2>
      <p>Le carreau sur mesure se prête à toutes les occasions : un <a class="lien" href="/guides/cadeau-mamie-grands-parents-personnalise">cadeau mamie et grands-parents</a> avec leur maison ou le dessin des petits-enfants, un <a class="lien" href="/guides/cadeau-famille-personnalise">cadeau famille personnalisé</a> à partir d’une photo de vacances, un <a class="lien" href="/guides/cadeau-naissance-original-personnalise">cadeau de naissance pour bébé</a>, un <a class="lien" href="/guides/cadeau-bapteme-personnalise">cadeau de baptême personnalisé</a> avec le prénom et la date, un <a class="lien" href="/guides/cadeau-couple-personnalise">cadeau couple personnalisé</a> avec le lieu de votre rencontre, un <a class="lien" href="/guides/cadeau-meilleure-amie-bff">cadeau pour votre meilleure amie</a>, un <a class="lien" href="/guides/idee-cadeau-cremaillere-originale">cadeau de crémaillère personnalisé</a>, une <a class="lien" href="/guides/plaque-maison-personnalisee">plaque de maison personnalisée</a> pour l’intérieur, votre <a class="lien" href="/guides/cadeau-photo-personnalise-ceramique">photo dessinée ou imprimée sur céramique</a>, ou un <a class="lien" href="/guides/cadeau-personnalise-sud-de-la-france">souvenir de Provence personnalisé</a>.</p></div>` : ''}
    <div class="sm-projet"><div><h2>Plusieurs carreaux ou un projet particulier ?</h2><p>Entreprise, mariage, hôtel, boutique : pour une commande en quantité ou plusieurs dessins sur mesure, parlez-nous de votre projet.</p></div>
      <a class="btn btn-p" href="/projet-specifique">Demande de projet spécifique</a></div>
  </div></section>`;
  // Parcours couple (/sur-mesure?occasion=couple) : seuls le libellé et l’exemple du nom changent ; même limite, même formulaire
  if(LANG === 'fr' && new URLSearchParams(location.search).get('occasion') === 'couple'){
    const lab = document.querySelector('label[for="sm-texte"]'); if(lab && lab.firstChild) lab.firstChild.nodeValue = 'Prénoms et date ';
    $('#sm-texte').placeholder = 'Ex. : Camille & Jules · 14.02.2027';
  }
  if(SM_EXEMPLES.length > 1){
    let n = 0; const img = $('#sm-img');
    const voir = i => { n = (i + SM_EXEMPLES.length) % SM_EXEMPLES.length; const e = SM_EXEMPLES[n];
      img.srcset = `/img/sur-mesure/${e.f}-mini.webp ${e.w > e.h ? 1050 : 700}w, /img/sur-mesure/${e.f}.webp ${e.w}w`; img.src = `/img/sur-mesure/${e.f}.webp`; img.alt = e.alt; img.width = e.w; img.height = e.h; img.style.aspectRatio = `${e.w}/${e.h}`;
      $('#sm-g').textContent = e.g; $('#sm-legende').textContent = e.legende; $('#sm-compteur').textContent = `${n+1} / ${SM_EXEMPLES.length}`; };
    $('#sm-prec').addEventListener('click', () => voir(n-1));
    $('#sm-suiv').addEventListener('click', () => voir(n+1));
    $('#sm-galerie').addEventListener('keydown', e => { if(e.key==='ArrowLeft') voir(n-1); if(e.key==='ArrowRight') voir(n+1); });
    let x0 = null; img.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive:true });
    img.addEventListener('touchend', e => { if(x0===null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if(Math.abs(dx) > 45) voir(n + (dx < 0 ? 1 : -1)); });
    SM_EXEMPLES.slice(1).forEach(e => { const p = new Image(); p.src = `/img/sur-mesure/${e.f}-mini.webp`; });
  }
  brancherSM();
}
// Formulaire du carreau sur mesure (page sur mesure et fiche photo) : envoi des photos, aperçu, panier
function brancherSM(styleFixe){
  const form = $('#form-sm');
  photosSM = []; afficherPhotosSM();
  // taille choisie : le prix du bouton suit
  const boutonSM = form.querySelector('button[type=submit]');
  form.querySelectorAll('input[name="taille-sm"]').forEach(x => x.addEventListener('change', () => { const v = prixSurMesure(x.value); boutonSM.textContent = `Ajouter au panier · ${prixEur(bfActif() ? prixBF(v) : v)}`; }));
  form.addEventListener('submit', async e => {
    e.preventDefault(); e.stopPropagation();
    if(!valider(form)) return;
    if(!$('#sm-ok').checked){ form.querySelector('.retour').innerHTML = '<p class="msg ko">Cochez la case pour confirmer que vous avez pris connaissance des conditions du sur-mesure.</p>'; return; }
    const btn = form.querySelector('button[type=submit]'), lib = btn.textContent, ret = form.querySelector('.retour');
    const tailleSM = (document.querySelector('input[name="taille-sm"]:checked') || {}).value === '10' ? { taille:'10' } : {};
    const infos = { ...tailleSM, texte:$('#sm-texte').value.trim(), details:$('#sm-details').value.trim(), style: styleSM, police: policeSM, ...($('#sm-lieu') ? { lieu: $('#sm-lieu').value.trim() } : {}) };
    let photo = '';
    if(photosSM.length){
      const ref = 'SM-' + Array.from(crypto.getRandomValues(new Uint8Array(6)), x => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[x % 32]).join('');
      btn.disabled = true;
      try{
        for(let i = 0; i < photosSM.length; i++){
          btn.textContent = `Envoi de la photo ${i+1} sur ${photosSM.length}…`;
          const r = await fetch('/api/photo', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ ref, index:i+1, total:photosSM.length, type:'image/jpeg', data:photosSM[i].data, ...infos }) });
          const j = await r.json().catch(()=>({}));
          if(!r.ok) throw new Error(j.erreur || 'Erreur ' + r.status);
        }
        photo = `${photosSM.length} photo${photosSM.length>1?'s':''} envoyée${photosSM.length>1?'s':''} · réf. ${ref}`;
      }catch(err){
        btn.disabled = false; btn.textContent = lib;
        ret.innerHTML = `<p class="msg ko">Vos photos n’ont pas pu être envoyées (${esc(err.message)}). Réessayez, ou ajoutez le carreau sans photo et envoyez-les à contact@k-reau.fr après la commande.</p>`;
        return;
      }
      btn.disabled = false; btn.textContent = lib;
    }
    Panier.ajouter({ type:'sur-mesure', ...infos, photo });
    form.reset(); photosSM = []; styleSM = styleFixe || 'trait'; policeSM = 'calligraphie'; afficherPhotosSM(); majPolicesSM();
    boutonSM.textContent = `Ajouter au panier · ${prixEur(bfActif() ? prixBF(CONFIG.prix.surMesure) : CONFIG.prix.surMesure)}`;
    ret.innerHTML = `<p class="msg ok">Votre carreau ${styleFixe === 'photo' ? 'photo' : styleFixe === 'carte' ? 'carte' : 'sur mesure'} est dans le panier${photo ? ', avec vos photos' : ''}.</p>`;
    Panier.ouvrir();
  });
  $('#sm-fichiers').addEventListener('change', async e => {
    const err = $('#sm-photos-err'); err.textContent = '';
    for(const f of Array.from(e.target.files)){
      if(photosSM.length >= 3){ err.textContent = 'Trois photos maximum.'; break; }
      if(f.size > 25 * 1024 * 1024){ err.textContent = `« ${f.name} » est trop lourde (25 Mo maximum).`; continue; }
      try{ photosSM.push(await reduirePhoto(f)); }
      catch{ err.textContent = `« ${f.name} » n’a pas pu être lue. Essayez une photo au format JPG ou PNG.`; }
    }
    e.target.value = ''; apercuSM = Math.max(0, photosSM.length - 1); afficherPhotosSM();
  });
  $('#sm-vignettes').addEventListener('click', e => {
    const a = e.target.closest('[data-apercu]'); if(a){ apercuSM = +a.dataset.apercu; afficherPhotosSM(); return; }
    const b = e.target.closest('[data-retirer]'); if(!b) return; photosSM.splice(+b.dataset.retirer, 1); afficherPhotosSM(); });
  $('#sm-texte').addEventListener('input', () => { ApercuSM.planifier(); majPolicesSM(); });
  policeSM = 'calligraphie'; document.querySelectorAll('input[name="sm-police"]').forEach(r => r.addEventListener('change', () => { policeSM = r.value; ApercuSM.planifier(); }));
  styleSM = styleFixe || 'trait'; document.querySelectorAll('input[name="sm-style"]').forEach(r => r.addEventListener('change', () => { styleSM = r.value; ApercuSM.planifier(); const n = $('#sm-apercu-note'); if(n) n.textContent = NOTES_SM[styleSM]; }));
  ApercuSM.init();
}

// Les exemples de police reprennent le nom tapé
function majPolicesSM(){ const v = ($('#sm-texte') || {}).value?.trim() || 'La Bastide'; document.querySelectorAll('.sm-police-ex').forEach(e => e.textContent = v); }
// Photos du sur-mesure : réduites dans le navigateur (2000 px max, JPEG) avant l'envoi
let photosSM = []; let apercuSM = 0, styleSM = 'trait', policeSM = 'calligraphie';
// Polices du nom sur le carreau : la calligraphie K-Reau et trois polices classiques (déjà chargées par le site)
const POLICES_SM = {
  calligraphie: { nom: 'Calligraphie', css: "font-family:'Great Vibes',cursive;font-size:1.45rem", canvas: t => `${t}px "Great Vibes", cursive`, taille: 0.08 },
  elegante:     { nom: 'Élégante',     css: "font-family:'Cormorant Garamond',serif;font-size:1.25rem;font-weight:500", canvas: t => `500 ${t}px "Cormorant Garamond", serif`, taille: 0.07 },
  capitales:    { nom: 'Capitales',    css: "font-family:'Cormorant Garamond',serif;font-size:.95rem;font-weight:600;text-transform:uppercase;letter-spacing:.14em", canvas: t => `600 ${t}px "Cormorant Garamond", serif`, taille: 0.05, majuscules: true, espace: 0.16 },
  moderne:      { nom: 'Moderne',      css: "font-family:Manrope,sans-serif;font-size:1rem;font-weight:500", canvas: t => `500 ${t}px Manrope, sans-serif`, taille: 0.05 } };
const NOTES_SM = {
  trait: 'Aperçu automatique pour vous projeter. Le dessin final est réalisé par nos soins, dans le style K-Reau, et vous est soumis avant impression.',
  photo: 'Aperçu automatique pour vous projeter. Votre photo est imprimée telle quelle, avec le nom en calligraphie ; le visuel final vous est soumis avant impression.',
  aquarelle: 'Aperçu automatique pour vous projeter. L’aquarelle finale est réalisée par nos soins à partir de votre photo et vous est soumise avant impression.' };
const STYLES_SM = { trait: 'Dessin au trait', photo: 'Photo originale', aquarelle: 'Aquarelle' };

// Aperçu en direct du carreau sur mesure : la photo choisie, transformée en dessin au trait dans le navigateur
// (rien n'est envoyé), et le nom en calligraphie, posés sur le carreau vierge de la photo du salon.
const ApercuSM = {
  QUAD: [[160.4,189.0],[614.7,204.0],[613.9,657.6],[160.4,666.9]],   // coins du carreau sur apercu-salon.webp (800 × 1000)
  T: 900, fond: null, cache: {}, minuteur: 0,
  init(){
    this.fond = null; const img = new Image();
    img.onload = () => { this.fond = img; this.dessiner(); };
    img.src = '/img/sur-mesure/apercu-salon.webp';
    if(document.fonts && document.fonts.load) Promise.all(['80px "Great Vibes"', '500 80px "Cormorant Garamond"', '600 80px "Cormorant Garamond"', '500 80px Manrope'].map(f => document.fonts.load(f))).then(() => this.planifier()).catch(() => {});
  },
  planifier(){ clearTimeout(this.minuteur); this.minuteur = setTimeout(() => this.dessiner(), 60); },
  // photo → dessin au trait : niveaux de gris, « densité couleur » sur le négatif flouté (effet crayon), puis contraste
  traite(src, l, h, style){
    const cle = [src.length, src.slice(-40), l, h, style].join('|'); if(this.cache[cle]) return Promise.resolve(this.cache[cle]);
    return new Promise(ok => { const im = new Image(); im.onload = () => {
      const c = document.createElement('canvas'); c.width = l; c.height = h; const x = c.getContext('2d');
      // moins zoomé : on montre davantage de la photo (au plus 15 % de recadrage en moins que « remplir », jamais plus petit que « tout voir »)
      const kc = Math.max(l / im.naturalWidth, h / im.naturalHeight), kt = Math.min(l / im.naturalWidth, h / im.naturalHeight), k = Math.max(kt, kc * 0.85), w = im.naturalWidth * k, hh = im.naturalHeight * k;
      x.fillStyle = '#fff'; x.fillRect(0, 0, l, h); x.drawImage(im, (l - w) / 2, (hh > h ? (h - hh) * 0.45 : (h - hh) / 2), w, hh);
      if(style === 'photo'){ this.cache = { [cle]: c }; return ok(c); }
      const d = x.getImageData(0, 0, l, h), p = d.data, n = l * h, g = new Float32Array(n);
      for(let i = 0; i < n; i++) g[i] = 0.299 * p[4*i] + 0.587 * p[4*i+1] + 0.114 * p[4*i+2];
      // traits : niveaux de gris, « densité couleur » sur le négatif flouté (effet crayon), puis seuil doux
      const flou = this.flou(g.map(v => 255 - v), l, h, Math.max(2, Math.round(Math.min(l, h) / 140)));
      const trait = new Float32Array(n);
      for(let i = 0; i < n; i++){
        let v = Math.min(255, g[i] * 255 / Math.max(1, 255 - flou[i]));
        v = Math.max(0, Math.min(255, (v - 175) * 255 / 70));
        trait[i] = 255 * Math.pow(v / 255, 0.75);
      }
      if(style === 'aquarelle'){
        // lavis : couleurs adoucies par aplats, éclaircies comme sur papier, contours au crayon par-dessus, bords irréguliers
        const r = Math.max(3, Math.round(Math.min(l, h) / 70)), C = [0, 1, 2].map(ch => this.flou(Float32Array.from({ length: n }, (_, i) => p[4*i+ch]), l, h, r));
        const bruit = this.flou(Float32Array.from({ length: n }, () => Math.random() * 255), l, h, Math.round(Math.min(l, h) / 25));
        for(let i = 0; i < n; i++){
          const X = i % l, Y = (i / l) | 0, bord = Math.min(X, l - 1 - X, Y, h - 1 - Y) / (Math.min(l, h) * 0.16);
          const lav = Math.max(0, Math.min(1, bord + (bruit[i] - 127) / 30));   // 0 au bord, 1 au centre, frontière irrégulière
          const m = (C[0][i] + C[1][i] + C[2][i]) / 3;
          for(let ch = 0; ch < 3; ch++){
            let v = m + (C[ch][i] - m) * 1.25;                   // couleurs un peu plus vives
            v = Math.round(v / 24) * 24;                           // aplats de couleur
            v = 255 - (255 - v) * 0.72 * lav;                      // pigment léger, papier blanc au bord
            v *= 1 - 0.5 * (1 - trait[i] / 255) * (0.4 + 0.6 * lav);   // crayon
            p[4*i+ch] = Math.max(0, Math.min(255, v));
          }
          p[4*i+3] = 255;
        }
      } else {
        for(let i = 0; i < n; i++){ p[4*i] = p[4*i+1] = p[4*i+2] = trait[i]; p[4*i+3] = 255; }
      }
      x.putImageData(d, 0, 0); this.cache = { [cle]: c }; ok(c);
    }; im.onerror = () => ok(null); im.src = src; });
  },
  flou(a, l, h, r){   // flou par boîtes (3 passes ≈ gaussien)
    let s = a, t = new Float32Array(a.length);
    for(let passe = 0; passe < 3; passe++){
      for(let y = 0; y < h; y++){ let acc = 0, o = y * l; for(let x = -r; x <= r; x++) acc += s[o + Math.min(l - 1, Math.max(0, x))];
        for(let x = 0; x < l; x++){ t[o + x] = acc / (2 * r + 1); acc += s[o + Math.min(l - 1, x + r + 1)] - s[o + Math.max(0, x - r)]; } }
      const u = new Float32Array(a.length);
      for(let x = 0; x < l; x++){ let acc = 0; for(let y = -r; y <= r; y++) acc += t[Math.min(h - 1, Math.max(0, y)) * l + x];
        for(let y = 0; y < h; y++){ u[y * l + x] = acc / (2 * r + 1); acc += t[Math.min(h - 1, y + r + 1) * l + x] - t[Math.max(0, y - r) * l + x]; } }
      s = u;
    }
    return s;
  },
  // face du carreau (carré T × T) : dessin en haut, nom en calligraphie en bas, comme nos carreaux
  async face(){
    const T = this.T, c = document.createElement('canvas'); c.width = c.height = T; const x = c.getContext('2d');
    x.fillStyle = '#fff'; x.fillRect(0, 0, T, T);
    const ph = photosSM[apercuSM], zl = Math.round(T * 0.84), zh = Math.round(T * 0.68), zx = (T - zl) / 2, zy = Math.round(T * 0.07);
    if(ph){ const cr = await this.traite(ph.apercu, zl, zh, styleSM); if(cr){
      if(styleSM === 'trait'){   // bords fondus pour un dessin qui « respire » comme nos carreaux
        const m = document.createElement('canvas'); m.width = zl; m.height = zh; const mx = m.getContext('2d'); mx.drawImage(cr, 0, 0);
        mx.globalCompositeOperation = 'lighter';
        const fondu = (x0, y0, x1, y1) => { const gr = mx.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); mx.fillStyle = gr; mx.fillRect(0, 0, zl, zh); };
        const b = Math.round(zh * 0.1); fondu(0, 0, b, 0); fondu(zl, 0, zl - b, 0); fondu(0, 0, 0, b); fondu(0, zh, 0, zh - b);
        x.drawImage(m, zx, zy);
      } else x.drawImage(cr, zx, zy); } }
    else {
      x.strokeStyle = '#B9B2A6'; x.setLineDash([10, 10]); x.lineWidth = 2; x.strokeRect(zx, zy, zl, zh); x.setLineDash([]);
      x.fillStyle = '#8A8478'; x.font = `500 ${Math.round(T * 0.036)}px Manrope, system-ui, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
      const en = LANG === 'en'; const pho = styleSM === 'photo'; x.fillText(en ? (pho ? 'Add your photo' : 'Add a photo of your place') : (pho ? 'Ajoutez votre photo' : 'Ajoutez une photo de votre lieu'), T / 2, zy + zh / 2 - T * 0.025); x.fillText(en ? (pho ? 'to see it on the tile' : 'to see it drawn here') : (pho ? 'pour la voir sur le carreau' : 'pour la voir dessinée ici'), T / 2, zy + zh / 2 + T * 0.025);
    }
    // nom facultatif : sans nom, rien n'est écrit (un exemple grisé seulement tant qu'il n'y a pas de photo)
    const saisi = ($('#sm-texte') || {}).value?.trim(), nom = saisi || (ph ? '' : (LANG === 'en' ? 'Your place' : 'Votre lieu'));
    x.fillStyle = saisi ? '#1A1A1A' : '#A9A196'; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    const P = POLICES_SM[policeSM] || POLICES_SM.calligraphie, txt = P.majuscules ? nom.toLocaleUpperCase('fr-FR') : nom;
    let t = Math.round(T * P.taille); const larg = () => { x.font = P.canvas(t); return x.measureText(txt).width + (P.espace ? P.espace * t * Math.max(0, txt.length - 1) : 0); };
    while(larg() > T * 0.8 && t > 16) t -= 2;
    const yb = T * (P.majuscules || policeSM === 'moderne' ? 0.865 : 0.87);
    if(P.espace){   // capitales espacées, lettre par lettre
      let xx = T / 2 - larg() / 2; x.textAlign = 'left';
      for(const ch of txt){ x.fillText(ch, xx, yb); xx += x.measureText(ch).width + P.espace * t; }
    } else x.fillText(txt, T / 2, yb);
    return c;
  },
  homographie(src, dst){   // matrice 3 × 3 qui envoie les 4 points src sur dst
    const A = [], B = [];
    for(let i = 0; i < 4; i++){ const [x, y] = src[i], [u, v] = dst[i];
      A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); B.push(u); A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); B.push(v); }
    for(let c = 0; c < 8; c++){ let m = c; for(let r = c + 1; r < 8; r++) if(Math.abs(A[r][c]) > Math.abs(A[m][c])) m = r;
      [A[c], A[m]] = [A[m], A[c]]; [B[c], B[m]] = [B[m], B[c]];
      for(let r = 0; r < 8; r++) if(r !== c){ const f = A[r][c] / A[c][c]; for(let k = c; k < 8; k++) A[r][k] -= f * A[c][k]; B[r] -= f * B[c]; } }
    const h = B.map((b, i) => b / A[i][i]); return [...h, 1];
  },
  async dessiner(){
    const cv = $('#sm-canvas'); if(!cv || !this.fond) return;
    const face = await this.face(); if(!$('#sm-canvas')) return;
    const x = cv.getContext('2d'), W = cv.width, H = cv.height; x.drawImage(this.fond, 0, 0, W, H);
    const fd = x.getImageData(0, 0, W, H), p = fd.data, T = this.T, fp = face.getContext('2d').getImageData(0, 0, T, T).data;
    // de l'écran vers la face du carreau ; on garde 4 % de marge blanche comme sur l'émail
    const m = T * 0.0, Hm = this.homographie(this.QUAD, [[m, m], [T - m, m], [T - m, T - m], [m, T - m]]);
    const xs = this.QUAD.map(q => q[0]), ys = this.QUAD.map(q => q[1]);
    for(let y = Math.floor(Math.min(...ys)); y <= Math.ceil(Math.max(...ys)); y++) for(let X = Math.floor(Math.min(...xs)); X <= Math.ceil(Math.max(...xs)); X++){
      const w = Hm[6] * X + Hm[7] * y + 1, u = (Hm[0] * X + Hm[1] * y + Hm[2]) / w, v = (Hm[3] * X + Hm[4] * y + Hm[5]) / w;
      if(u < 0 || v < 0 || u >= T - 1 || v >= T - 1) continue;
      const u0 = u | 0, v0 = v | 0, a = u - u0, b = v - v0, i = 4 * (v0 * T + u0), j = 4 * (y * W + X);
      for(let ch = 0; ch < 3; ch++){   // « produit » : l'encre fonce l'émail et garde sa lumière
        const val = (fp[i + ch] * (1 - a) + fp[i + 4 + ch] * a) * (1 - b) + (fp[i + 4 * T + ch] * (1 - a) + fp[i + 4 * T + 4 + ch] * a) * b;
        p[j + ch] *= val / 255;
      }
    }
    x.putImageData(fd, 0, 0);
  }
};
/* ===== Création libre : le client compose son carreau (textes, motifs, image, lieu, QR code) ===== */
// Le fichier final (2000 px, prêt à imprimer) est envoyé à K-Reau au moment de l'ajout au panier, comme les photos du sur-mesure.
const CL_PRIX = { '15': CONFIG.prix.creation, '10': CONFIG.prix.creation10 };
const CL_COULEURS = [['#1A1A1A','Encre'],['#51573D','Olivier'],['#A9553A','Terre cuite'],['#2F5D7C','Méditerranée'],['#B08D3C','Or']];
// motifs au trait, dessinés dans un carré de 100 × 100
const CL_MOTIFS = (() => {
  const cercle = (cx, cy, r) => `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;
  const branche = () => {   // tige courbe et feuilles d'olivier en amande, alternées de part et d'autre
    const P = t => [ (1-t)*(1-t)*10 + 2*(1-t)*t*28 + t*t*90, (1-t)*(1-t)*90 + 2*(1-t)*t*36 + t*t*10 ];
    const D = t => { const a = P(Math.max(0, t - .01)), b = P(Math.min(1, t + .01)), l = Math.hypot(b[0]-a[0], b[1]-a[1]); return [(b[0]-a[0])/l, (b[1]-a[1])/l]; };
    let d = 'M10 90 Q28 36 90 10';
    const f = (x, y, ang, L, W) => { const c = Math.cos(ang), s = Math.sin(ang), ex = x + c * L, ey = y + s * L, mx = x + c * L / 2, my = y + s * L / 2, nx = -s * W, ny = c * W;
      return ` M${x.toFixed(1)} ${y.toFixed(1)} Q${(mx + nx).toFixed(1)} ${(my + ny).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)} Q${(mx - nx).toFixed(1)} ${(my - ny).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)} M${x.toFixed(1)} ${y.toFixed(1)} L${(x + c * L * .8).toFixed(1)} ${(y + s * L * .8).toFixed(1)}`; };
    [.14, .24, .34, .44, .54, .64, .74, .84].forEach((t, i) => { const [x, y] = P(t), [dx, dy] = D(t), base = Math.atan2(dy, dx), cote = i % 2 ? 1 : -1, L = 19 - i * 1.2;
      d += f(x, y, base + cote * 0.75, L, L * .24); });
    const [ex, ey] = P(1), [dx, dy] = D(1); d += f(ex, ey, Math.atan2(dy, dx), 11, 2.6);
    return d;
  };
  return {
    branche: { nom:'Branche d’olivier', d: branche() },
    coeur:   { nom:'Cœur', d:'M50 84 C20 62 8 44 20 28 C30 15 45 20 50 33 C55 20 70 15 80 28 C92 44 80 62 50 84 Z' },
    alliances:{ nom:'Alliances', d: cercle(38, 55, 22) + ' ' + cercle(62, 55, 22) + ' M56 33 l6 -8 l6 8' },
    soleil:  { nom:'Soleil', d: cercle(50, 50, 17) + ' M50 8v14 M50 78v14 M8 50h14 M78 50h14 M20 20l10 10 M70 70l10 10 M80 20l-10 10 M30 70l-10 10' },
    etoile:  { nom:'Étoile', d:'M50 10 L61 38 L91 39 L67 57 L76 88 L50 70 L24 88 L33 57 L9 39 L39 38 Z' },
    vagues:  { nom:'Vagues', d:'M6 38 q11 -12 22 0 t22 0 t22 0 t22 0 M6 56 q11 -12 22 0 t22 0 t22 0 t22 0 M6 74 q11 -12 22 0 t22 0 t22 0 t22 0' },
    maison:  { nom:'Maison', d:'M12 52 L50 18 L88 52 M22 44 V88 H78 V44 M42 88 V64 H58 V88 M62 30 V16 H72 V39' },
    montagne:{ nom:'Montagne', d:'M4 86 L36 34 L52 58 L66 36 L96 86 Z M28 47 l8 -5 l6 6 M59 45 l7 -6 l7 6' },
    ancre:   { nom:'Ancre', d: cercle(50, 20, 8) + ' M50 28 V88 M34 40 H66 M16 62 Q22 88 50 88 Q78 88 84 62 M16 62 l-6 8 M16 62 l9 3 M84 62 l6 8 M84 62 l-9 3' },
    epingle: { nom:'Épingle', d:'M50 92 C38 72 24 58 24 40 A26 26 0 1 1 76 40 C76 58 62 72 50 92 Z ' + cercle(50, 40, 10) },
    cadre:   { nom:'Cadre', d:'M5 5 H95 V95 H5 Z M9 9 H91 V91 H9 Z', cadre:true }
  };
})();
// QR codes : types proposés et contenu encodé
const CL_QR = {
  site:      { nom:'Site web', champs:[['url','Adresse du site','https://…']], code: c => /^https?:\/\//i.test(c.url||'') ? c.url : c.url ? 'https://' + c.url : '' },
  wifi:      { nom:'Wi-Fi', champs:[['ssid','Nom du réseau',''],['mdp','Mot de passe','']], code: c => c.ssid ? `WIFI:T:${c.mdp ? 'WPA' : 'nopass'};S:${(c.ssid||'').replace(/([\\;,:"])/g,'\\$1')};P:${(c.mdp||'').replace(/([\\;,:"])/g,'\\$1')};;` : '' },
  contact:   { nom:'Contact', champs:[['nom','Nom',''],['tel','Téléphone',''],['email','E-mail','']], code: c => c.nom || c.tel || c.email ? `BEGIN:VCARD\nVERSION:3.0\nFN:${c.nom||''}\nTEL:${c.tel||''}\nEMAIL:${c.email||''}\nEND:VCARD` : '' },
  telephone: { nom:'Téléphone', champs:[['tel','Numéro','']], code: c => c.tel ? 'tel:' + c.tel.replace(/\s/g,'') : '' },
  sms:       { nom:'SMS', champs:[['tel','Numéro',''],['msg','Message','']], code: c => c.tel ? `SMSTO:${c.tel.replace(/\s/g,'')}:${c.msg||''}` : '' },
  email:     { nom:'E-mail', champs:[['email','Adresse e-mail',''],['objet','Objet','']], code: c => c.email ? `mailto:${c.email}${c.objet ? '?subject=' + encodeURIComponent(c.objet) : ''}` : '' },
  evenement: { nom:'Événement', champs:[['titre','Titre',''],['date','Date (AAAA-MM-JJ)','']], code: c => c.titre && /^\d{4}-\d{2}-\d{2}$/.test(c.date||'') ? `BEGIN:VEVENT\nSUMMARY:${c.titre}\nDTSTART;VALUE=DATE:${c.date.replace(/-/g,'')}\nEND:VEVENT` : '' },
  adresse:   { nom:'Adresse', champs:[['adr','Adresse','']], code: c => c.adr ? 'https://maps.google.com/?q=' + encodeURIComponent(c.adr) : '' },
  texte:     { nom:'Texte libre', champs:[['txt','Texte','']], code: c => c.txt || '' }
};
let CRE = null;   // état de l'éditeur
const clNouveau = () => ({ taille:'15', support:'', sel:0, els:[
  { type:'motif', motif:'branche', couleur:'#1A1A1A', x:.78, y:.2, s:.34, rot:0 },
  { type:'motif', motif:'branche', couleur:'#1A1A1A', x:.22, y:.82, s:.34, rot:180 },
  { type:'texte', txt:'Emma & Jules', police:'calligraphie', couleur:'#1A1A1A', x:.5, y:.47, s:.12, rot:0 },
  { type:'texte', txt:'22 juin 2026', police:'elegante', couleur:'#1A1A1A', x:.5, y:.6, s:.055, rot:0 } ] });
const clCopie = o => JSON.parse(JSON.stringify(o));
let clHist = [], clFutur = [], clImages = {};
function clMemoriser(){ clHist.push(clCopie(CRE.els)); if(clHist.length > 60) clHist.shift(); clFutur = []; clMajBoutons(); }
function clImage(src){ if(!clImages[src]){ const im = new Image(); im.onload = () => clDessiner(); im.src = src; clImages[src] = im; } return clImages[src]; }
function clQR(el){
  const t = CL_QR[el.qr] || CL_QR.site, contenu = t.code(el.champs || {});
  if(!contenu || typeof qrcode !== 'function') return null;
  try{ const q = qrcode(0, 'M'); q.addData(unescape(encodeURIComponent(contenu))); q.make(); return q; }catch(e){ return null; }
}
let clQRpromesse = null;
function clChargerQR(){ if(typeof qrcode === 'function') return Promise.resolve(); return clQRpromesse || (clQRpromesse = new Promise(ok => { const s = document.createElement('script'); s.src = '/assets/qrcode-1.4.4.min.js'; s.onload = ok; s.onerror = ok; document.head.appendChild(s); })); }
// dessin de la face du carreau (T × T). sortie = true : fichier d'impression (sans cadre de sélection)
function clFace(ctx, T, sortie){
  ctx.save(); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, T, T);
  CRE.els.forEach((el, i) => {
    ctx.save(); ctx.translate(el.x * T, el.y * T); ctx.rotate((el.rot || 0) * Math.PI / 180);
    let w = 0, h = 0; ctx.fillStyle = ctx.strokeStyle = el.couleur || '#1A1A1A';
    if(el.type === 'texte' || el.type === 'lieu'){
      const P = POLICES_SM[el.police] || POLICES_SM.calligraphie, t = Math.max(8, el.s * T);
      const lignes = el.type === 'lieu' ? [el.nom || 'Notre lieu', clCoord(el)].filter(Boolean) : String(el.txt || ' ').split('\n');
      const tailles = el.type === 'lieu' ? [t, t * 0.42] : lignes.map(() => t);
      const polices = el.type === 'lieu' ? [P, POLICES_SM.capitales] : lignes.map(() => P);
      const larg = (s, Q, tt) => { ctx.font = Q.canvas(tt); const txt = Q.majuscules ? s.toLocaleUpperCase('fr-FR') : s; return ctx.measureText(txt).width + (Q.espace ? Q.espace * tt * Math.max(0, txt.length - 1) : 0); };
      const ws = lignes.map((s, k) => larg(s, polices[k], tailles[k])); w = Math.max(...ws, 10);
      const pas = tailles.map(tt => tt * 1.25); h = pas.reduce((a, b) => a + b, 0);
      const pin = el.type === 'lieu' ? t * 0.9 : 0; if(pin){ h += pin; }
      let y = -h / 2;
      if(pin){ ctx.save(); ctx.translate(-pin * 0.32, y); ctx.scale(pin * 0.0064, pin * 0.0064); ctx.lineWidth = 6; ctx.stroke(new Path2D(CL_MOTIFS.epingle.d)); ctx.restore(); y += pin; }
      ctx.textBaseline = 'middle';
      lignes.forEach((s, k) => {
        const Q = polices[k], tt = tailles[k]; ctx.font = Q.canvas(tt); const txt = Q.majuscules ? s.toLocaleUpperCase('fr-FR') : s;
        const yy = y + pas[k] / 2;
        if(Q.espace){ let xx = -ws[k] / 2; ctx.textAlign = 'left'; for(const ch of txt){ ctx.fillText(ch, xx, yy); xx += ctx.measureText(ch).width + Q.espace * tt; } }
        else { ctx.textAlign = 'center'; ctx.fillText(txt, 0, yy); }
        y += pas[k];
      });
    } else if(el.type === 'motif'){
      const m = CL_MOTIFS[el.motif] || CL_MOTIFS.coeur; w = h = el.s * T;
      ctx.save(); ctx.scale(w / 100, h / 100); ctx.translate(-50, -50); ctx.lineWidth = m.cadre ? 0.8 : m === CL_MOTIFS.branche ? 1.5 : 2.4; ctx.lineCap = ctx.lineJoin = 'round'; ctx.stroke(new Path2D(m.d)); ctx.restore();
    } else if(el.type === 'image'){
      const im = clImage(el.src); w = el.s * T; h = im.naturalWidth ? w * im.naturalHeight / im.naturalWidth : w;
      if(im.naturalWidth){ if(el.nb) ctx.filter = 'grayscale(1)'; ctx.drawImage(im, -w / 2, -h / 2, w, h); ctx.filter = 'none'; }
    } else if(el.type === 'dessin'){
      w = el.s * T; h = w * .78; const ph = (el.photos || [])[0], tr = ph && el.mode !== 'carte' ? clTraits(ph.apercu) : null;
      if(tr){ ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(tr, -w / 2, -h / 2, w, h); ctx.globalCompositeOperation = 'source-over'; }
      else {
        ctx.save(); ctx.strokeStyle = '#8A7F70'; ctx.fillStyle = '#8A7F70'; ctx.setLineDash([T * .012, T * .01]); ctx.lineWidth = T * .003; ctx.strokeRect(-w / 2, -h / 2, w, h); ctx.setLineDash([]);
        const s = Math.min(w, h) * .32; ctx.save(); ctx.translate(-s / 2, -h * .3); ctx.scale(s / 100, s / 100); ctx.lineWidth = 3; ctx.stroke(new Path2D((el.mode === 'carte' ? CL_MOTIFS.epingle : CL_MOTIFS.maison).d)); ctx.restore();
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `500 ${Math.round(T * .03)}px Manrope, sans-serif`;
        ctx.fillText(el.mode === 'carte' ? 'La carte de votre lieu' : 'Votre lieu', 0, h * .16); ctx.font = `500 ${Math.round(T * .024)}px Manrope, sans-serif`;
        ctx.fillText(el.mode === 'carte' ? 'dessinée au trait par K-Reau' : (ph ? 'dessiné au trait par K-Reau' : 'ajoutez une photo, nous le dessinons'), 0, h * .16 + T * .04); ctx.restore();
      }
    } else if(el.type === 'qr'){
      w = h = el.s * T; const q = clQR(el);
      if(q){ const n = q.getModuleCount(), c = w / n; for(let r = 0; r < n; r++) for(let k = 0; k < n; k++) if(q.isDark(r, k)) ctx.fillRect(-w / 2 + k * c, -h / 2 + r * c, c + 0.6, c + 0.6); }
      else if(!sortie){ ctx.setLineDash([T * 0.01, T * 0.01]); ctx.lineWidth = T * 0.003; ctx.strokeRect(-w / 2, -h / 2, w, h); ctx.setLineDash([]); ctx.font = `500 ${T * 0.028}px Manrope, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('QR code', 0, 0); }
    }
    el._b = { w, h };
    if(!sortie && i === CRE.sel){ ctx.strokeStyle = '#51573D'; ctx.lineWidth = T * 0.003; ctx.setLineDash([T * 0.012, T * 0.008]); ctx.strokeRect(-w / 2 - T * 0.015, -h / 2 - T * 0.015, w + T * 0.03, h + T * 0.03); ctx.setLineDash([]); }
    ctx.restore();
  });
  ctx.restore();
}
// aperçu « au trait » d'une photo (le dessin final est fait par K-Reau)
const clTraitsCache = {};
function clTraits(src){
  if(clTraitsCache[src] === undefined){ clTraitsCache[src] = null; ApercuSM.traite(src, 900, 702, 'trait').then(c => { clTraitsCache[src] = c; clDessiner(); }); }
  return clTraitsCache[src];
}
function clCoord(el){
  const la = parseFloat(el.lat), lo = parseFloat(el.lon); if(!isFinite(la) || !isFinite(lo)) return '';
  const f = (v, p, n) => { const a = Math.abs(v), d = Math.floor(a), m = Math.floor((a - d) * 60), s = Math.round(((a - d) * 60 - m) * 60); return `${d}°${String(m).padStart(2,'0')}′${String(s).padStart(2,'0')}″${v >= 0 ? p : n}`; };
  return `${f(la, 'N', 'S')} · ${f(lo, 'E', 'O')}`;
}
function clDessiner(){
  const cv = $('#cl-canvas'); if(!cv || !CRE) return;
  const x = cv.getContext('2d'); clFace(x, cv.width, false);
  clSituation();
}
// aperçu en situation : la création posée à l'échelle sur l'étagère (même maquette que les fiches produit)
let clSitMinuteur = 0;
function clSituation(){
  clearTimeout(clSitMinuteur);
  clSitMinuteur = setTimeout(() => { if(!$('#mq-carreau')) return;
    const f = document.createElement('canvas'); f.width = f.height = 1000; clFace(f.getContext('2d'), 1000, true);
    majMaquette({ nom:'votre carreau' }, CRE.taille, CRE.support, f.toDataURL('image/jpeg', .85)); }, 150);
}
function clMajBoutons(){ const a = $('#cl-annuler'), r = $('#cl-retablir'); if(a) a.disabled = !clHist.length; if(r) r.disabled = !clFutur.length; }
const clDessin = () => CRE.els.some(e => e.type === 'dessin');
function clPrix(){ return arrondi((clDessin() ? prixSurMesure(CRE.taille) : CL_PRIX[CRE.taille]) + (CRE.support ? CONFIG.prix[CRE.support] : 0)); }
function clMajPrix(){ const v = clPrix(), d = clDessin();
  app.querySelectorAll('input[name="taille-cl"]').forEach(x => { const s = x.closest('.opt')?.querySelector('.opt-prix'); if(s) s.textContent = prixEur(d ? prixSurMesure(x.value) : CL_PRIX[x.value]); }); $('#cl-prix').innerHTML = prixBarre(v); $('#cl-valider').textContent = `Valider ma création · ${prixEur(bfActif() ? prixBF(v) : v)}`; }
const CL_LIB = { texte:'Texte', motif:'Motif', image:'Image', lieu:'Lieu', qr:'QR code', dessin:'Dessiné par K-Reau' };
const clIcone = t => ({ texte:'T', motif:'♡', image:'▣', lieu:'⌖', qr:'▦', dessin:'✎' })[t];
function clListe(){
  $('#cl-liste').innerHTML = CRE.els.length ? CRE.els.map((el, i) => `<li><button type="button" class="cl-el${i === CRE.sel ? ' actif' : ''}" data-sel="${i}"><span class="cl-ico" aria-hidden="true">${clIcone(el.type)}</span><span>${esc(el.type === 'texte' ? (el.txt || 'Texte').split('\n')[0] : el.type === 'motif' ? (CL_MOTIFS[el.motif] || {}).nom : el.type === 'lieu' ? (el.nom || 'Lieu') : el.type === 'qr' ? 'QR code · ' + (CL_QR[el.qr] || CL_QR.site).nom : el.type === 'dessin' ? (el.mode === 'carte' ? 'Carte dessinée par K-Reau' : 'Lieu dessiné par K-Reau') : 'Image')}</span></button><button type="button" class="cl-suppr" data-suppr="${i}" aria-label="Supprimer cet élément">×</button></li>`).join('') : '<li class="small muted">Aucun élément : ajoutez-en un ci-dessous.</li>';
}
function clProprietes(){
  const z = $('#cl-props'), el = CRE.els[CRE.sel];
  if(!el){ z.innerHTML = ''; return; }
  const couleurs = `<div class="cl-champ"><span class="opt-titre">Couleur</span><div class="cl-couleurs">${CL_COULEURS.map(([c, n]) => `<button type="button" class="cl-couleur" data-couleur="${c}" style="background:${c}" aria-label="${n}" aria-pressed="${el.couleur === c}"></button>`).join('')}</div></div>`;
  const polices = `<div class="cl-champ"><span class="opt-titre">Écriture</span><div class="sm-polices">${Object.entries(POLICES_SM).map(([k, p]) => `<label class="sm-police"><input type="radio" name="cl-police" value="${k}" ${el.police === k ? 'checked' : ''}><span class="sm-police-ex" style="${p.css}" translate="no">Emma</span><span class="sm-police-nom">${p.nom}</span></label>`).join('')}</div></div>`;
  const curseurs = (min, max) => `<div class="cl-champ"><label class="opt-titre" for="cl-s">Taille</label><input type="range" id="cl-s" min="${min}" max="${max}" step="0.005" value="${el.s}"></div>
    <div class="cl-champ"><label class="opt-titre" for="cl-rot">Rotation</label><input type="range" id="cl-rot" min="-180" max="180" step="1" value="${el.rot || 0}"></div>`;
  let h = '';
  if(el.type === 'texte') h = `<div class="champ"><label for="cl-txt">Votre texte</label><textarea id="cl-txt" maxlength="80" rows="2">${esc(el.txt)}</textarea><span class="small muted">Retour à la ligne possible · 80 caractères maximum</span></div>${polices}${couleurs}${curseurs(.03, .2)}`;
  if(el.type === 'motif') h = `<div class="cl-champ"><span class="opt-titre">Motif</span><div class="cl-motifs">${Object.entries(CL_MOTIFS).map(([k, m]) => `<button type="button" class="cl-motif" data-motif="${k}" aria-pressed="${el.motif === k}" title="${m.nom}"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="${m.d}" fill="none" stroke="currentColor" stroke-width="${m.cadre ? 2 : 4}" stroke-linecap="round" stroke-linejoin="round"/></svg><span>${m.nom}</span></button>`).join('')}</div></div>${couleurs}${curseurs(.06, el.motif === 'cadre' ? 1 : .9)}`;
  if(el.type === 'image') h = `<div class="cl-champ"><label class="sm-depot" for="cl-fichier"><input type="file" id="cl-fichier" accept="image/jpeg,image/png,image/webp"><span class="sm-depot-txt"><strong>Remplacer l’image</strong><span class="small muted">JPG ou PNG · un logo sur fond transparent rend très bien</span></span></label></div>
    <label class="consent"><input type="checkbox" id="cl-nb" ${el.nb ? 'checked' : ''}> <span>En noir et blanc</span></label>${curseurs(.08, 1)}`;
  if(el.type === 'lieu') h = `<div class="champ"><label for="cl-nom">Nom du lieu</label><input type="text" id="cl-nom" maxlength="40" value="${esc(el.nom)}" placeholder="Ex. : Le Vieux-Port"></div>
    <div class="champ"><label for="cl-gps">Coordonnées GPS</label><input type="text" id="cl-gps" inputmode="decimal" value="${esc(el.lat && el.lon ? el.lat + ', ' + el.lon : '')}" placeholder="Ex. : 43.2951, 5.3698"><span class="small muted">Dans Google Maps, faites un clic droit (ou un appui long) sur l’endroit : les coordonnées s’affichent, copiez-les ici.</span><span class="err" id="cl-gps-err" aria-live="polite"></span></div>${polices}${couleurs}${curseurs(.04, .16)}`;
  if(el.type === 'qr'){ const t = CL_QR[el.qr] || CL_QR.site;
    h = `<div class="cl-champ"><span class="opt-titre">Le QR code ouvre…</span><div class="cl-qr-types">${Object.entries(CL_QR).map(([k, q]) => `<button type="button" class="opt" data-qr="${k}" aria-pressed="${el.qr === k}">${q.nom}</button>`).join('')}</div></div>
    ${t.champs.map(([k, l, ph]) => `<div class="champ"><label for="cl-qr-${k}">${l}</label><input type="text" id="cl-qr-${k}" data-champ="${k}" maxlength="200" value="${esc((el.champs || {})[k] || '')}" placeholder="${esc(ph)}"></div>`).join('')}
    <p class="small muted">Pour être lu facilement, le QR code mesure au moins 3 cm : sa taille minimale est bloquée.</p>${couleurs}${curseurs(CRE.taille === '10' ? .3 : .2, .6)}`; }
  if(el.type === 'dessin'){ const carte = el.mode === 'carte';
    h = `<div class="cl-champ"><span class="opt-titre">Que dessinons-nous ?</span><div class="opt-choix">
        <button type="button" class="opt" data-mode="lieu" aria-pressed="${!carte}" style="text-align:left;font:inherit;color:inherit"><span class="opt-nom">Votre lieu</span><span class="opt-detail">maison, village, plage… d’après vos photos</span></button>
        <button type="button" class="opt" data-mode="carte" aria-pressed="${carte}" style="text-align:left;font:inherit;color:inherit"><span class="opt-nom">La carte d’un lieu</span><span class="opt-detail">une rencontre, un voyage, avec une épingle cœur</span></button></div></div>
      <div class="cl-champ"><label class="sm-depot" for="cl-dessin-photos"><input type="file" id="cl-dessin-photos" accept="image/jpeg,image/png,image/webp,image/heic,image/heif" multiple><span class="sm-depot-txt"><strong>${carte ? 'Une photo du lieu (facultatif)' : 'Ajouter vos photos'}</strong><span class="small muted">Jusqu’à 3 photos · nous dessinons à la main d’après elles</span></span></label>
        <div class="sm-vignettes">${(el.photos || []).map((p, i) => `<figure><img src="${p.apercu}" alt="Photo ${i + 1}"><button type="button" data-retirer-photo="${i}" aria-label="Retirer cette photo">×</button></figure>`).join('')}</div>
        <span class="err" id="cl-dessin-err" aria-live="polite"></span></div>
      <div class="champ"><label for="cl-desc">${carte ? 'Le lieu exact (adresse, ville) et la zone à montrer' : 'Ce que vous aimeriez voir sur le dessin'}</label><textarea id="cl-desc" maxlength="300" rows="2" placeholder="${carte ? 'Ex. : la terrasse du Vieux-Port, Marseille · montrer toute la rade' : 'Ex. : la façade avec les volets bleus et le grand pin devant'}">${esc(el.desc || '')}</textarea></div>
      <p class="small muted">L’aperçu est automatique : le dessin final est réalisé par K-Reau et vous est envoyé par e-mail avant impression (sous 5 jours ouvrés). Avec un dessin, le carreau est à ${prixEur(CONFIG.prix.surMesure)} (${prixEur(CONFIG.prix.surMesure10)} en 10 × 10).</p>${curseurs(.3, .95)}`; }
  z.innerHTML = `<div class="cl-props-tete"><strong>${CL_LIB[el.type]}</strong><button type="button" class="lien small" id="cl-dupliquer" style="background:none;border:0;cursor:pointer">Dupliquer</button></div>${h}`;
}
function clAjouter(type){
  clMemoriser();
  const base = { x:.5, y:.5, rot:0, couleur:'#1A1A1A' };
  if(type === 'texte') CRE.els.push({ ...base, y:.3, type, txt:'Votre texte', police:'calligraphie', s:.09 });
  if(type === 'motif') CRE.els.push({ ...base, type, motif:'coeur', s:.22 });
  if(type === 'lieu') CRE.els.push({ ...base, y:.8, type, nom:'Notre lieu', lat:'', lon:'', police:'elegante', s:.07 });
  if(type === 'qr'){ CRE.els.push({ ...base, x:.8, y:.8, type, qr:'site', champs:{}, s:CRE.taille === '10' ? .32 : .24 }); clChargerQR().then(clDessiner); }
  if(type === 'image'){ $('#cl-fichier-nouveau').click(); clHist.pop(); return; }
  if(type === 'dessin' || type === 'carte'){ const d = CRE.els.findIndex(e => e.type === 'dessin');
    if(d >= 0){ CRE.els[d].mode = type === 'carte' ? 'carte' : CRE.els[d].mode; CRE.sel = d; clTout(); return; }
    CRE.els.push({ ...base, y:.42, type:'dessin', mode: type === 'carte' ? 'carte' : 'lieu', photos:[], desc:'', s:.68 }); }
  CRE.sel = CRE.els.length - 1; clTout();
}
function clLireImage(f){
  return new Promise((ok, ko) => {
    if(!f || f.size > 25 * 1024 * 1024) return ko(new Error('Image trop lourde (25 Mo maximum)'));
    const url = URL.createObjectURL(f), im = new Image();
    im.onload = () => { const k = Math.min(1, 1600 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas');
      c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      ok(f.type === 'image/png' ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.9)); };
    im.onerror = () => ko(new Error('Image illisible : essayez un JPG ou un PNG')); im.src = url;
  });
}
function clTout(){ clProprietes(); clSauver(); }
function clSauver(){ clListe(); clDessiner(); clMajBoutons(); if($('#cl-prix')) clMajPrix(); store.set('kreau-creation', { taille:CRE.taille, support:CRE.support, els:CRE.els.map(e => { const { _b, ...r } = e; return r; }) }); }
function vueCreationLibre(){
  setMeta('Créations : composez votre carreau personnalisé | K-Reau',
    `Créez votre carreau en céramique : lieu dessiné d’après photo, carte d’une rencontre, textes, motifs, photo, logo ou QR code. Aperçu en direct, dès ${prixEur(CONFIG.prix.creation10)}.`, { image:'/img/sur-mesure/photo-vers-carreau.webp' });
  const sauve = store.get('kreau-creation', null), ajout = new URLSearchParams(location.search).get('ajout');
  if(sauve && Array.isArray(sauve.els)) CRE = { ...clNouveau(), ...sauve, sel:0 };
  else if(ajout === 'dessin' || ajout === 'carte') CRE = { ...clNouveau(), els:[{ type:'texte', txt: ajout === 'carte' ? 'Léa & Hugo' : 'Notre maison', police:'calligraphie', couleur:'#1A1A1A', x:.5, y:.86, s:.09, rot:0 }] };
  else if(ajout === 'image') CRE = { ...clNouveau(), els:[{ type:'texte', txt:'Emma & Jules', police:'calligraphie', couleur:'#1A1A1A', x:.5, y:.88, s:.08, rot:0 }] };
  else CRE = clNouveau();
  // Liens publics ?ajout=image / ?ajout=carte : on ouvre l’élément demandé s’il existe ; sinon, avec un brouillon, on propose de l’ajouter
  // (rien n’est modifié sans clic : le brouillon n’est jamais écrasé ni complété à chaque rechargement)
  let clPropose = '';
  if(ajout === 'image' || ajout === 'carte'){
    const i = ajout === 'image' ? CRE.els.findIndex(e => e.type === 'image') : CRE.els.findIndex(e => e.type === 'dessin' && e.mode === 'carte');
    if(i >= 0) CRE.sel = i;
    else if(ajout === 'image') clPropose = 'image';
    else if(sauve) clPropose = CRE.els.some(e => e.type === 'dessin') ? 'carte-dessin' : 'carte';
  }
  const PROPOSE = {
    image: [sauve ? 'Ajoutez votre photo : elle sera imprimée telle quelle sur le carreau. Votre création en cours est conservée.' : 'Ajoutez votre photo : elle sera imprimée telle quelle sur votre carreau.', 'Ajouter ma photo'],
    carte: ['Ajoutez la carte de votre lieu de rencontre : nous la dessinons d’après l’adresse que vous indiquez. Votre création en cours est conservée.', 'Ajouter la carte'],
    'carte-dessin': ['Votre création en cours contient déjà un lieu dessiné (un seul par carreau). Vous pouvez le transformer en carte du lieu de rencontre.', 'Le transformer en carte'] }[clPropose];
  clHist = []; clFutur = [];
  app.innerHTML = `
  <div class="wrap" style="padding-top:28px">${ariane([['Accueil','/'],['Créations','']])}</div>
  ${PROPOSE ? `<div class="wrap"><div class="encart cl-propose" role="status"><p>${PROPOSE[0]}</p><p class="cl-propose-btns"><button type="button" class="btn btn-p" id="cl-propose-oui">${PROPOSE[1]}</button><button type="button" class="lien small" id="cl-propose-non">Plus tard</button></p></div></div>` : ''}
  <div class="wrap fiche cl">
    <div class="galerie">
      <div class="cl-plan">
        <canvas id="cl-canvas" width="1200" height="1200" role="img" aria-label="Votre carreau : touchez un élément pour le sélectionner, faites-le glisser pour le déplacer"></canvas>
      </div>
      <div class="cl-outils">
        <button class="btn btn-s" type="button" id="cl-annuler">Annuler</button>
        <button class="btn btn-s" type="button" id="cl-retablir">Rétablir</button>
        <button class="lien small" type="button" id="cl-recommencer" style="background:none;border:0;cursor:pointer;margin-left:auto">Recommencer</button>
      </div>
      <p class="small muted" style="margin:0">Touchez un élément pour le modifier, faites-le glisser pour le déplacer. Votre création est gardée sur cet appareil.</p>
      <div class="cl-situation"><span class="eyebrow">En situation, à l’échelle</span>${maquetteHTML({ nom:'votre carreau' })}</div>
    </div>
    <div class="fiche-infos">
      <span class="eyebrow">Créations</span>
      <h1>Créez votre carreau</h1>
      <p class="fiche-desc">Votre maison, votre village ou la carte d’une rencontre, dessinés au trait par K-Reau d’après vos photos. Et autour, vos prénoms, une date, une phrase, un motif, votre photo ou votre logo, un QR code : composez votre carreau en céramique et voyez le résultat en direct.</p>
      <p class="small muted" style="margin:-6px 0 0">Composition libre : ${prixEur(CONFIG.prix.creation)} (${prixEur(CONFIG.prix.creation10)} en 10 × 10) · avec un lieu dessiné par K-Reau : ${prixEur(CONFIG.prix.surMesure)} (${prixEur(CONFIG.prix.surMesure10)} en 10 × 10).</p>
      <p class="prix" id="cl-prix"></p>
      <div class="options-fiche">${choixTailleHTML('taille-cl', CL_PRIX['15'], CL_PRIX['10'], 'Format')}
        <div class="opt-ligne"><span class="opt-titre">Support</span><div class="opt-choix" role="radiogroup" aria-label="Support">
          <label class="opt"><input type="radio" name="support-cl" value="" checked><span class="opt-nom">Sans</span><span class="opt-detail">support</span></label>
          <label class="opt opt-avec-vignette"><input type="radio" name="support-cl" value="chevalet"><img class="opt-vignette" src="/img/accessoires/chevalet-bois.webp" alt="Chevalet de table en pin naturel" width="44" height="44" loading="lazy"><span class="opt-nom">Chevalet</span><span class="opt-detail">en bois</span><span class="opt-prix">+ ${prixEur(CONFIG.prix.chevalet)}</span></label>
          <label class="opt opt-avec-vignette"><input type="radio" name="support-cl" value="attache"><img class="opt-vignette" src="/img/accessoires/attache-murale.webp" alt="Attache murale adhésive collée au dos d’un carreau" width="44" height="44" loading="lazy"><span class="opt-nom">Attache</span><span class="opt-detail">murale adhésive</span><span class="opt-prix">+ ${prixEur(CONFIG.prix.attache)}</span></label>
        </div></div></div>
      <div class="encart cl-panneau">
        <div><span class="opt-titre">Votre carreau</span><ul class="cl-liste" id="cl-liste"></ul></div>
        <div><span class="opt-titre">Qu’ajoute-t-on ?</span>
          <div class="cl-ajouts">
            <button type="button" class="cl-ajout" data-ajout="dessin"><span class="cl-ico" aria-hidden="true">✎</span><span><strong>Votre lieu dessiné</strong><span class="small muted">Maison, village, plage : dessiné au trait d’après photo</span></span></button>
            <button type="button" class="cl-ajout" data-ajout="carte"><span class="cl-ico" aria-hidden="true">⌖</span><span><strong>La carte d’un lieu</strong><span class="small muted">Une rencontre, un voyage, avec une épingle cœur</span></span></button>
            <button type="button" class="cl-ajout" data-ajout="texte"><span class="cl-ico" aria-hidden="true">T</span><span><strong>Texte</strong><span class="small muted">Un prénom, une date, une phrase</span></span></button>
            <button type="button" class="cl-ajout" data-ajout="motif"><span class="cl-ico" aria-hidden="true">♡</span><span><strong>Motif</strong><span class="small muted">Branche d’olivier, cœur, soleil, vagues…</span></span></button>
            <button type="button" class="cl-ajout" data-ajout="image"><span class="cl-ico" aria-hidden="true">▣</span><span><strong>Photo ou logo</strong><span class="small muted">Imprimé tel quel, ou un dessin d’enfant</span></span></button>
            <button type="button" class="cl-ajout" data-ajout="lieu"><span class="cl-ico" aria-hidden="true">⌖</span><span><strong>Coordonnées GPS</strong><span class="small muted">Le nom et les coordonnées d’un endroit qui compte</span></span></button>
            <button type="button" class="cl-ajout" data-ajout="qr"><span class="cl-ico" aria-hidden="true">▦</span><span><strong>QR code</strong><span class="small muted">Un site, le Wi-Fi, un contact…</span></span></button>
          </div>
          <input type="file" id="cl-fichier-nouveau" accept="image/jpeg,image/png,image/webp" hidden>
          <span class="err" id="cl-err" aria-live="polite"></span></div>
        <div id="cl-props" class="cl-props"></div>
      </div>
      <label class="consent"><input type="checkbox" id="cl-ok"> <span>J’ai vérifié ma création (orthographe, dates, QR code). Un carreau personnalisé ne peut pas faire l’objet d’une rétractation ; un dessin K-Reau me sera soumis avant impression.</span></label>
      <button class="btn btn-p" type="button" id="cl-valider" style="justify-self:start">Valider ma création</button>
      <div class="retour" id="cl-retour" aria-live="polite"></div>
      <p class="small muted">Votre création nous est transmise au moment de l’ajout au panier. Expédition sous 5 à 7 jours (après validation du dessin s’il y en a un), livraison 7,90 €, offerte dès 50 € d’achat.</p>
    </div>
  </div>
  <section class="bloc" style="padding-top:8px"><div class="wrap" style="display:grid;gap:48px">
    <div><div class="bloc-titre"><span class="eyebrow">Dessinés par K-Reau</span><h2>De votre photo à votre carreau</h2></div>
      <div class="sm-grille">${SM_EXEMPLES.map(x => `<figure><img src="/img/sur-mesure/${x.f}-mini.webp" width="${x.w}" height="${x.h}" style="aspect-ratio:${x.w}/${x.h};object-fit:cover" loading="lazy" alt="${esc(x.alt)}"><figcaption>${esc(x.legende)}</figcaption></figure>`).join('')}</div></div>
    <section class="sm-realisations" aria-labelledby="sm-real-titre">
      <div class="bloc-titre"><span class="eyebrow">Nos projets</span><h2 id="sm-real-titre">Une cuisine qui raconte ses voyages</h2>
        <p>Un client nous a confié un projet un peu particulier : faire de sa crédence de cuisine le carnet de ses voyages. À partir de ses photos, nous avons dessiné chaque destination au trait, avec son nom et son année en calligraphie.</p></div>
      <div class="sm-grille">${SM_PROJETS.map(p => `<figure><img src="/img/sur-mesure/projets/${p.f}.webp" srcset="/img/sur-mesure/projets/${p.f}-mini.webp 600w, /img/sur-mesure/projets/${p.f}.webp 1200w" sizes="(max-width:700px) 50vw, 400px" width="1200" height="900" loading="lazy" alt="${esc(p.alt)}"><figcaption>${esc(p.t)}</figcaption></figure>`).join('')}</div>
    </section>
    ${LANG === 'fr' ? `<div class="prose"><h2>Idées de cadeaux personnalisés</h2>
      <p>Le carreau sur mesure se prête à toutes les occasions : un <a class="lien" href="/idees-cadeaux/grands-parents">cadeau mamie et grands-parents</a> avec leur maison ou le dessin des petits-enfants, un <a class="lien" href="/idees-cadeaux/famille">cadeau famille personnalisé</a>, un <a class="lien" href="/idees-cadeaux/naissance">cadeau de naissance</a> ou de <a class="lien" href="/idees-cadeaux/bapteme">baptême</a> avec le prénom et la date, un <a class="lien" href="/idees-cadeaux/couple">cadeau couple</a> avec la carte de votre rencontre, une <a class="lien" href="/idees-cadeaux/plaque-de-maison">plaque de maison personnalisée</a> pour l’intérieur, ou un <a class="lien" href="/idees-cadeaux/souvenir-de-provence">souvenir de Provence personnalisé</a>.</p></div>` : ''}
    <div class="sm-projet"><div><h2>Plusieurs carreaux ou un projet particulier ?</h2><p>Entreprise, mariage, hôtel, boutique : pour une commande en quantité ou plusieurs dessins sur mesure, parlez-nous de votre projet.</p></div>
      <a class="btn btn-p" href="/projet-specifique">Demande de projet spécifique</a></div>
  </div></section>`;
  // format et support
  const tl = app.querySelector(`input[name="taille-cl"][value="${CRE.taille}"]`); if(tl) tl.checked = true;
  const sp = app.querySelector(`input[name="support-cl"][value="${CRE.support || ''}"]`); if(sp) sp.checked = true;
  app.querySelectorAll('input[name="taille-cl"]').forEach(x => x.addEventListener('change', () => { CRE.taille = x.value; CRE.els.forEach(e => { if(e.type === 'qr' && CRE.taille === '10') e.s = Math.max(e.s, .3); }); clMajPrix(); clTout(); }));
  app.querySelectorAll('input[name="support-cl"]').forEach(x => x.addEventListener('change', () => { CRE.support = x.value; clMajPrix(); clTout(); }));
  clMajPrix();
  // fond de l'aperçu en situation
  // élément demandé par le lien (?ajout=dessin, carte, qr…) : ajouté une seule fois
  if(ajout === 'dessin'){ const d = CRE.els.findIndex(e => e.type === 'dessin'); if(d >= 0) CRE.sel = d; else setTimeout(() => clAjouter(ajout), 0); }
  else if(ajout === 'carte' && !sauve && !CRE.els.some(e => e.type === 'dessin')) setTimeout(() => clAjouter('carte'), 0);   // nouvelle création : carte ajoutée une fois
  if(PROPOSE){ const fermer = () => { const p = app.querySelector('.cl-propose'); if(p) p.closest('.wrap').remove(); };
    $('#cl-propose-non').addEventListener('click', fermer);
    $('#cl-propose-oui').addEventListener('click', () => { if(clPropose === 'image'){ clAjouter('image'); return; } clAjouter('carte'); fermer(); }); }
  else if(['qr','texte','motif','lieu'].includes(ajout) && !sessionStorage.getItem('kreau-ajout-' + ajout)){ try{ sessionStorage.setItem('kreau-ajout-' + ajout, '1'); }catch(e){} setTimeout(() => clAjouter(ajout), 0); }
  if(document.fonts && document.fonts.load) Promise.all(['80px "Great Vibes"', '500 80px "Cormorant Garamond"', '600 80px "Cormorant Garamond"', '500 80px Manrope'].map(f => document.fonts.load(f))).then(clDessiner).catch(() => {});
  if(CRE.els.some(e => e.type === 'qr')) clChargerQR().then(clDessiner);
  clTout();
  // sélection et glisser-déposer sur le carreau
  const cv = $('#cl-canvas'); let glisse = null;
  const point = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  const touche = ([px, py]) => { for(let i = CRE.els.length - 1; i >= 0; i--){ const el = CRE.els[i], b = el._b || { w:0, h:0 }, T = cv.width, a = -(el.rot || 0) * Math.PI / 180;
      const dx = (px - el.x) * T, dy = (py - el.y) * T, u = dx * Math.cos(a) - dy * Math.sin(a), v = dx * Math.sin(a) + dy * Math.cos(a);
      if(Math.abs(u) <= b.w / 2 + T * .02 && Math.abs(v) <= b.h / 2 + T * .02) return i; } return -1; };
  cv.addEventListener('pointerdown', e => { const p = point(e), i = touche(p); if(i < 0) return; e.preventDefault(); CRE.sel = i; glisse = { i, p, x:CRE.els[i].x, y:CRE.els[i].y, bouge:false }; cv.setPointerCapture(e.pointerId); clListe(); clProprietes(); clDessiner(); });
  cv.addEventListener('pointermove', e => { if(!glisse) return; const p = point(e), el = CRE.els[glisse.i];
    if(!glisse.bouge){ clMemoriser(); glisse.bouge = true; }
    el.x = Math.max(0, Math.min(1, glisse.x + p[0] - glisse.p[0])); el.y = Math.max(0, Math.min(1, glisse.y + p[1] - glisse.p[1])); clDessiner(); });
  const fin = () => { if(glisse && glisse.bouge) clTout(); glisse = null; };
  cv.addEventListener('pointerup', fin); cv.addEventListener('pointercancel', fin);
  // liste des éléments
  $('#cl-liste').addEventListener('click', e => { const s = e.target.closest('[data-sel]'), d = e.target.closest('[data-suppr]');
    if(d){ clMemoriser(); CRE.els.splice(+d.dataset.suppr, 1); CRE.sel = Math.min(CRE.sel, CRE.els.length - 1); clTout(); }
    else if(s){ CRE.sel = +s.dataset.sel; clTout(); } });
  app.querySelectorAll('[data-ajout]').forEach(b => b.addEventListener('click', () => clAjouter(b.dataset.ajout)));
  $('#cl-fichier-nouveau').addEventListener('change', async e => { const f = e.target.files[0]; e.target.value = ''; if(!f) return; $('#cl-err').textContent = '';
    try{ const src = await clLireImage(f); clMemoriser(); CRE.els.push({ type:'image', src, x:.5, y:.5, s:.5, rot:0, nb:false }); CRE.sel = CRE.els.length - 1; clTout(); const p = app.querySelector('.cl-propose'); if(p) p.closest('.wrap').remove(); }
    catch(err){ $('#cl-err').textContent = err.message; } });
  // propriétés de l'élément sélectionné
  const z = $('#cl-props'); let saisie = false;
  // mode : 'direct' (frappe en cours), 'sauver' (sans redessiner le panneau, pour garder le champ actif), 'tout'
  const modif = (f, mode) => { const el = CRE.els[CRE.sel]; if(!el) return; if(!saisie){ clMemoriser(); saisie = true; } f(el); if(mode === 'direct'){ clDessiner(); clListe(); } else { saisie = false; mode === 'tout' ? clTout() : clSauver(); } };
  z.addEventListener('input', e => { const t = e.target;
    if(t.id === 'cl-txt') modif(el => el.txt = t.value, 'direct');
    if(t.id === 'cl-nom') modif(el => el.nom = t.value, 'direct');
    if(t.id === 'cl-desc') modif(el => el.desc = t.value, 'direct');
    if(t.id === 'cl-s') modif(el => el.s = +t.value, 'direct');
    if(t.id === 'cl-rot') modif(el => el.rot = +t.value, 'direct');
    if(t.dataset.champ) modif(el => { el.champs = { ...(el.champs || {}), [t.dataset.champ]: t.value }; }, 'direct');
    if(t.id === 'cl-gps') modif(el => { const m = t.value.match(/(-?\d+(?:[.,]\d+)?)\s*[,;\s]\s*(-?\d+(?:[.,]\d+)?)/), err = $('#cl-gps-err');
      if(m){ const la = +m[1].replace(',', '.'), lo = +m[2].replace(',', '.'); if(Math.abs(la) <= 90 && Math.abs(lo) <= 180){ el.lat = la; el.lon = lo; if(err) err.textContent = ''; return; } }
      el.lat = el.lon = ''; if(err) err.textContent = t.value ? 'Format attendu : 43.2951, 5.3698' : ''; }, 'direct');
  });
  z.addEventListener('change', e => { const t = e.target;
    if(t.name === 'cl-police') modif(el => el.police = t.value, 'sauver');
    else if(t.id === 'cl-nb') modif(el => el.nb = t.checked, 'sauver');
    else if(t.id === 'cl-dessin-photos'){ const fs = Array.from(t.files), el = CRE.els[CRE.sel], err = $('#cl-dessin-err'); t.value = '';
      (async () => { const ph = [...(el.photos || [])];
        for(const f of fs){ if(ph.length >= 3){ if(err) err.textContent = 'Trois photos maximum.'; break; } try{ ph.push(await reduirePhoto(f)); }catch{ if(err) err.textContent = `« ${f.name} » n’a pas pu être lue.`; } }
        modif(e => e.photos = ph, 'tout'); })(); }
    else if(t.id === 'cl-fichier'){ const f = t.files[0]; if(f) clLireImage(f).then(src => modif(el => el.src = src, 'sauver')).catch(err => { $('#cl-err').textContent = err.message; }); }
    else { saisie = false; clSauver(); }
  });
  z.addEventListener('click', e => { const c = e.target.closest('[data-couleur]'), m = e.target.closest('[data-motif]'), q = e.target.closest('[data-qr]');
    if(c) modif(el => el.couleur = c.dataset.couleur, 'tout');
    if(m) modif(el => { el.motif = m.dataset.motif; if(el.motif === 'cadre'){ el.s = .96; el.x = el.y = .5; el.rot = 0; } }, 'tout');
    if(q) modif(el => el.qr = q.dataset.qr, 'tout');
    const md = e.target.closest('[data-mode]'), rp = e.target.closest('[data-retirer-photo]');
    if(md) modif(el => el.mode = md.dataset.mode, 'tout');
    if(rp) modif(el => el.photos.splice(+rp.dataset.retirerPhoto, 1), 'tout');
    if(e.target.id === 'cl-dupliquer'){ clMemoriser(); const el = clCopie(CRE.els[CRE.sel]); el.x = Math.min(1, el.x + .05); el.y = Math.min(1, el.y + .05); CRE.els.push(el); CRE.sel = CRE.els.length - 1; clTout(); }
  });
  // annuler, rétablir, recommencer
  $('#cl-annuler').addEventListener('click', () => { if(!clHist.length) return; clFutur.push(clCopie(CRE.els)); CRE.els = clHist.pop(); CRE.sel = Math.min(CRE.sel, CRE.els.length - 1); clTout(); });
  $('#cl-retablir').addEventListener('click', () => { if(!clFutur.length) return; clHist.push(clCopie(CRE.els)); CRE.els = clFutur.pop(); CRE.sel = Math.min(CRE.sel, CRE.els.length - 1); clTout(); });
  $('#cl-recommencer').addEventListener('click', () => { clMemoriser(); const n = clNouveau(); CRE.els = n.els; CRE.sel = 0; clTout(); });
  // validation : fichier d'impression envoyé à K-Reau, puis ajout au panier
  $('#cl-valider').addEventListener('click', async () => {
    const ret = $('#cl-retour'), btn = $('#cl-valider'), lib = btn.textContent; ret.innerHTML = '';
    if(!CRE.els.length){ ret.innerHTML = '<p class="msg ko">Ajoutez au moins un élément à votre carreau.</p>'; return; }
    const qrVide = CRE.els.find(e => e.type === 'qr' && !clQR(e)); if(qrVide){ ret.innerHTML = '<p class="msg ko">Complétez le contenu de votre QR code, ou supprimez-le.</p>'; return; }
    const dessin = CRE.els.find(e => e.type === 'dessin');
    if(dessin && dessin.mode !== 'carte' && !(dessin.photos || []).length){ ret.innerHTML = '<p class="msg ko">Ajoutez au moins une photo du lieu à dessiner.</p>'; return; }
    if(dessin && dessin.mode === 'carte' && (dessin.desc || '').trim().length < 3){ ret.innerHTML = '<p class="msg ko">Indiquez le lieu exact de la carte à dessiner.</p>'; return; }
    if(!$('#cl-ok').checked){ ret.innerHTML = '<p class="msg ko">Cochez la case pour confirmer que vous avez vérifié votre création.</p>'; return; }
    btn.disabled = true; btn.textContent = 'Préparation du fichier…';
    try{
      const f = document.createElement('canvas'); f.width = f.height = 2000; clFace(f.getContext('2d'), 2000, true);
      let q = 0.95, data = f.toDataURL('image/jpeg', q); while(data.length * 0.75 > 2.8 * 1024 * 1024 && q > 0.6){ q -= 0.07; data = f.toDataURL('image/jpeg', q); }
      const ref = 'SM-' + Array.from(crypto.getRandomValues(new Uint8Array(6)), x => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[x % 32]).join('');
      const resume = CRE.els.map(e => e.type === 'texte' ? `Texte « ${e.txt} »` : e.type === 'lieu' ? `Lieu « ${e.nom} » ${clCoord(e)}` : e.type === 'qr' ? `QR ${(CL_QR[e.qr] || CL_QR.site).nom} : ${(CL_QR[e.qr] || CL_QR.site).code(e.champs || {})}` : e.type === 'motif' ? `Motif ${(CL_MOTIFS[e.motif] || {}).nom}` : e.type === 'dessin' ? `À DESSINER (${e.mode === 'carte' ? 'carte' : 'lieu'}) : ${e.desc || ''}` : 'Image').join(' · ').slice(0, 290);
      btn.textContent = 'Envoi de votre création…';
      const envois = [data, ...(dessin ? (dessin.photos || []).map(p => p.data) : [])];
      for(let i = 0; i < envois.length; i++){
        if(i) btn.textContent = `Envoi de la photo ${i} sur ${envois.length - 1}…`;
        const r = await fetch('/api/photo', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ ref, index:i + 1, total:envois.length, type:'image/jpeg', data:envois[i], style:'libre', details: `${i ? 'Photo pour le dessin' : 'Mise en page'} · Format ${CRE.taille} × ${CRE.taille} cm · ${resume}` }) });
        const j = await r.json().catch(() => ({})); if(!r.ok) throw new Error(j.erreur || 'Erreur ' + r.status);
      }
      Panier.ajouter({ type:'sur-mesure', style:'libre', ...(dessin ? { dessin:true } : {}), ...(CRE.taille === '10' ? { taille:'10' } : {}), texte:'', details: resume, photo: `Fichier de création libre · réf. ${ref}` });
      if(CRE.support) Panier.ajouter({ type:CRE.support, q:1 });
      ret.innerHTML = '<p class="msg ok">Votre création est dans le panier.</p>'; $('#cl-ok').checked = false; Panier.ouvrir();
    }catch(err){ ret.innerHTML = `<p class="msg ko">Votre création n’a pas pu être envoyée (${esc(err.message)}). Réessayez dans un instant.</p>`; }
    btn.disabled = false; btn.textContent = lib;
  });
}

function reduirePhoto(fichier){
  return new Promise((ok, ko) => {
    const url = URL.createObjectURL(fichier), img = new Image();
    img.onload = () => {
      const k = Math.min(1, 2000 / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement('canvas'); c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
      const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); ctx.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      let q = 0.86, data = c.toDataURL('image/jpeg', q);
      while(data.length > 2.6e6 && q > 0.5){ q -= 0.08; data = c.toDataURL('image/jpeg', q); }
      ok({ nom: fichier.name, data, apercu: c.toDataURL('image/jpeg', 0.6) });
    };
    img.onerror = () => { URL.revokeObjectURL(url); ko(new Error('illisible')); };
    img.src = url;
  });
}
function afficherPhotosSM(){
  const v = $('#sm-vignettes'); if(!v) return;
  ApercuSM.planifier();
  if(apercuSM >= photosSM.length) apercuSM = Math.max(0, photosSM.length - 1);
  v.innerHTML = photosSM.map((p, i) => `<figure class="${i === apercuSM && photosSM.length > 1 ? 'choisi' : ''}"><img src="${p.apercu}" data-apercu="${i}" title="Voir cette photo sur le carreau" alt="Photo ${i+1} : ${esc(p.nom)}"><button type="button" data-retirer="${i}" aria-label="Retirer la photo ${i+1}">×</button></figure>`).join('');
}

// Date de livraison estimée : expédition sous 5 à 7 jours + 2 à 3 jours ouvrés d'acheminement
function feriesFR(an){
  const a=an%19,b=Math.floor(an/100),c=an%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451);
  const mois=Math.floor((h+l-7*m+114)/31), jour=((h+l-7*m+114)%31)+1, paques=new Date(an,mois-1,jour);
  const dec=n=>{const x=new Date(paques);x.setDate(x.getDate()+n);return x;};
  return [new Date(an,0,1),dec(1),new Date(an,4,1),new Date(an,4,8),dec(39),dec(50),new Date(an,6,14),new Date(an,7,15),new Date(an,10,1),new Date(an,10,11),new Date(an,11,25)].map(x=>x.toDateString());
}
function ajouterOuvres(depart, n){
  const d=new Date(depart); let f=feriesFR(d.getFullYear());
  while(n>0){ d.setDate(d.getDate()+1); if(d.getMonth()===0&&d.getDate()===1) f=feriesFR(d.getFullYear()); const j=d.getDay(); if(j!==0&&j!==6&&!f.includes(d.toDateString())) n--; }
  return d;
}
function fenetreLivraison(base, transit = [2, 3]){
  // Expédition 5 à 7 jours après la commande, puis 2 à 3 jours ouvrés d'acheminement (week-ends et jours fériés exclus)
  const exp = n => { const d = new Date(base || Date.now()); d.setHours(12,0,0,0); d.setDate(d.getDate()+n); return d; };
  return [ajouterOuvres(exp(5), transit[0]), ajouterOuvres(exp(7), transit[1])];
}
function livraisonEstimee(){
  // version anglaise : estimation pour une livraison en Europe (3 à 6 jours ouvrés d'acheminement)
  const [debut, fin] = fenetreLivraison(null, LANG === 'en' ? [3, 6] : [2, 3]);
  const fmt=(d,mois=true)=>d.toLocaleDateString(LOC,mois?{weekday:'long',day:'numeric',month:'long'}:{weekday:'long',day:'numeric'});
  return `Reçu entre le ${fmt(debut, debut.getMonth()!==fin.getMonth())} et le ${fmt(fin)}`;
}
// Dernier jour de commande pour être livré au plus tard la veille d'une fête
function dateLimiteCommande(fete, transit = [2, 3]){
  const veille = new Date(fete); veille.setDate(veille.getDate()-1); veille.setHours(23,0,0,0);
  const d = new Date(fete); d.setHours(12,0,0,0);
  for(let i=0;i<40;i++){ d.setDate(d.getDate()-1); if(fenetreLivraison(d, transit)[1] <= veille) return d; }
  return d;
}

// Fiche produit : « livré avant Noël » avec compte à rebours les 7 derniers jours (même calcul que le bandeau)
let minuterieNoel = null;
function noelFiche(){
  const el = document.getElementById('noel-fiche'); if(!el) return;
  clearInterval(minuterieNoel);
  const maint = new Date(), fete = new Date(maint.getFullYear(), 11, 24), debut = new Date(fete); debut.setDate(debut.getDate() - 53);
  if(maint < debut || maint >= fete){ el.hidden = true; return; }
  const limite = dateLimiteCommande(fete, LANG === 'en' ? [3, 6] : [2, 3]);
  const fin = new Date(limite); fin.setHours(23, 59, 59, 0);
  const date = limite.toLocaleDateString(LOC, { weekday:'long', day:'numeric', month:'long' });
  const rea = document.querySelector('#rea-noel .rea-txt');
  if(rea && fin > maint) rea.innerHTML = `Livré pour Noël : commandez avant le <span>${limite.toLocaleDateString(LOC, { day:'numeric', month:'short' })}</span>`;
  const peindre = () => {
    const reste = fin - new Date();
    if(reste <= 0){ el.innerHTML = '<strong>Trop tard pour une livraison avant Noël ?</strong> <a class="lien" href="/carte-cadeau">La carte cadeau</a> est envoyée immédiatement par e-mail.'; el.classList.add('tard'); clearInterval(minuterieNoel); return; }
    const jours = Math.ceil(reste / 864e5);
    const eu = LANG === 'en' ? ' (livraison en Europe)' : '';
    if(jours > 7) el.innerHTML = `<strong>Livré avant Noël</strong> si vous commandez avant le <span>${date}</span>${eu}`;
    else if(jours > 1) el.innerHTML = `Plus que <strong>${jours}</strong> jours pour être livré avant Noël : commandez avant le <span>${date}</span>${eu}`;
    else { const h = Math.floor(reste / 36e5), m = Math.floor(reste % 36e5 / 6e4); el.innerHTML = `<strong>Dernier jour</strong> pour être livré avant Noël : il reste <span>${h} h ${String(m).padStart(2,'0')} min</span>`; }
    el.classList.toggle('urgent', jours <= 7);
  };
  peindre(); el.hidden = false;
  minuterieNoel = setInterval(() => { if(document.body.contains(el)) peindre(); else clearInterval(minuterieNoel); }, 30000);
}

function vueCarteCadeau(){
  setMeta('Bon cadeau Provence : carte cadeau K-Reau de 25 à 100 €', 'Carte cadeau K-Reau de 25 à 100 €, envoyée par e-mail dès le paiement, valable 12 mois sur nos carreaux des lieux du Sud, coffrets et créations sur mesure.');
  let montant = 50;
  app.innerHTML = `
  <div class="page-tete"><div class="wrap">${ariane([['Accueil','/'],['Carte cadeau','']])}
    <div class="bloc-titre"><span class="eyebrow">Carte cadeau</span><h1>La carte cadeau K-Reau</h1>
    <p class="lead">Pour laisser choisir le lieu qui compte : un code à offrir, valable 12 mois sur tous les carreaux, coffrets et créations sur mesure.</p></div></div></div>
  <section class="bloc" style="padding-top:28px"><div class="wrap fiche" style="padding-block:0">
    <div class="offre-visuel" style="aspect-ratio:1.4;border:1px solid var(--joint)"><div class="carte-visuel"><div><span>Carte cadeau</span><strong>K-Reau</strong><span id="cc-montant">${prixEur(montant)}</span></div></div></div>
    <div class="fiche-infos">
      <h2>Choisissez le montant</h2>
      <div class="montants" role="group" aria-label="Montant">${CONFIG.prix.cartes.map(m=>`<button type="button" data-m="${m}" aria-pressed="${m===montant}">${m} €</button>`).join('')}</div>
      <button class="btn btn-p" type="button" id="ajout-carte" style="justify-self:start">Ajouter au panier</button>
      <table class="carac"><tbody>
        <tr><th scope="row">Réception</th><td>Le code s’affiche dès le paiement validé et figure sur la page de confirmation.</td></tr>
        <tr><th scope="row">Validité</th><td>12 mois à compter de l’achat.</td></tr>
        <tr><th scope="row">Utilisation</th><td>En une seule fois, sur k-reau.fr : saisissez le code sur la page de paiement.</td></tr>
        <tr><th scope="row">Livraison</th><td>Aucune : pas de frais de port pour une carte seule.</td></tr>
      </tbody></table>
    </div>
  </div></section>`;
  app.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => { montant=+b.dataset.m; app.querySelectorAll('[data-m]').forEach(x=>x.setAttribute('aria-pressed',x===b)); $('#cc-montant').textContent = prixEur(montant); }));
  $('#ajout-carte').addEventListener('click', () => { Panier.ajouter({ type:'carte', montant: montant*100 }); toast(`Carte cadeau ${prixEur(montant)} ajoutée`); Panier.ouvrir(); });
}

function vueMerci(){
  setMeta('Merci pour votre commande | K-Reau','');
  const sid = new URLSearchParams(location.search).get('session_id');
  if(sid){ Panier.lignes = []; Panier.message = ''; Panier.sauver(); }
  app.innerHTML = `<div class="wrap" style="padding-block:100px;display:grid;gap:18px;justify-items:start;max-width:760px">
    <span class="eyebrow">Commande confirmée</span><h1>Merci pour votre commande.</h1>
    <p class="lead">Votre paiement a bien été reçu. Un reçu vous a été envoyé par e-mail ; nous vous écrirons dès l’expédition.</p>
    <div id="merci-detail" style="display:grid;gap:16px;width:100%"></div>
    <a class="btn btn-p" href="/carreaux">Continuer la visite</a></div>`;
  if(!sid) return;
  fetch('/api/commande?session_id='+encodeURIComponent(sid)).then(r=>r.json()).then(j => {
    if(!j.paye) return;
    const d = $('#merci-detail'); if(!d) return;
    let h = '';
    if(j.cartes && j.cartes.length) h += `<h2>Vos cartes cadeaux</h2><p class="muted">Notez ou copiez ces codes : ils sont valables 12 mois, en une fois, sur la page de paiement de k-reau.fr.</p>` +
      j.cartes.map(c=>`<div class="code-cadeau"><code>${esc(c.code)}</code><span class="offre-prix">${prixEur(c.montant/100)}</span><button class="btn btn-s" type="button" data-copier="${esc(c.code)}">Copier</button></div>`).join('');
    if(j.cartesEnAttente) h += `<p class="msg ko">Votre code de carte cadeau vous sera envoyé par e-mail sous 24 h.</p>`;
    if(j.surMesure) h += `<h2>Votre carreau sur mesure</h2><p class="muted">Nous vous envoyons le dessin à valider sous 5 jours ouvrés. Vous pouvez dès maintenant nous adresser vos photos du lieu à <strong>contact@k-reau.fr</strong>.</p>`;
    if(j.message) h += `<p class="muted">Votre message cadeau sera imprimé sur la carte du coffret : « ${esc(j.message)} »</p>`;
    d.innerHTML = h;
    d.addEventListener('click', e => { const b=e.target.closest('[data-copier]'); if(!b) return; navigator.clipboard?.writeText(b.dataset.copier).then(()=>{ b.textContent='Copié'; }).catch(()=>{}); });
  }).catch(()=>{});
}

function vue404(){
  setMeta('Page introuvable | K-Reau','');
  app.innerHTML = `<div class="wrap" style="padding-block:100px;display:grid;gap:18px;justify-items:start"><span class="eyebrow">Page introuvable</span><h1>Ce lieu n’existe pas (encore).</h1><p class="lead">La page demandée n’a pas été trouvée.</p><a class="btn btn-p" href="/">Retour à l’accueil</a></div>`;
}

/* ===== Visionneuse ===== */
function ouvrirLightbox(src, alt){
  const c = $('#couche');
  c.innerHTML = `<div class="lightbox" role="dialog" aria-modal="true" aria-label="Image agrandie"><button class="icone-btn" type="button" aria-label="Fermer">${ICONES.croix}</button><img src="${esc(src)}" alt="${esc(alt)}"></div>`;
  const lb = c.firstElementChild, btn = lb.querySelector('button');
  const fermer = () => { c.innerHTML=''; document.removeEventListener('keydown', k); $('#g-princ')?.focus(); };
  const k = e => { if(e.key==='Escape') fermer(); };
  lb.addEventListener('click', e => { if(e.target===lb || e.target.closest('button')) fermer(); });
  document.addEventListener('keydown', k); btn.focus();
}

/* ===== Panier (actif uniquement en mode live) ===== */
const ICO_SM='<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><rect x="7" y="7" width="26" height="26"/><path d="M11 25l6-7 4 4 3-3 5 6"/><path d="M27 6l7 7-9 9-4 1 1-4z"/></svg>';
const ILLU_ATTACHE='<svg viewBox="0 0 120 120" aria-hidden="true"><rect x="30" y="30" width="60" height="60" rx="6" fill="#F4EFE6" stroke="#8A6A45" stroke-width="2"/><rect x="44" y="44" width="32" height="14" rx="3" fill="#D9BF98" stroke="#8A6A45" stroke-width="2"/><rect x="44" y="64" width="32" height="14" rx="3" fill="#D9BF98" stroke="#8A6A45" stroke-width="2"/></svg>';
const ILLU_CHEVALET='<svg viewBox="0 0 120 120" aria-hidden="true"><g stroke="#8A6A45" stroke-width="2" stroke-linecap="round" fill="#D9BF98"><path d="M60 14 L36 108" stroke-width="5"/><path d="M60 14 L84 108" stroke-width="5"/><path d="M60 16 L60 104" stroke="#B8966C" stroke-width="4"/></g><rect x="33" y="74" width="54" height="6" rx="1.5" fill="#CDAE84" stroke="#8A6A45" stroke-width="1.5"/><rect x="36" y="30" width="48" height="45" rx="2.5" fill="#FBFAF7" stroke="#D8D1C6" stroke-width="1.5"/><path d="M42 58 l7-8 5 5 6-9 8 12" fill="none" stroke="#2A2926" stroke-width="1.6" stroke-linejoin="round"/><path d="M47 67 h26" stroke="#2A2926" stroke-width="1.4" stroke-linecap="round"/></svg>';
const ICO_CARTE='<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><rect x="5" y="11" width="30" height="19" rx="2"/><path d="M5 17h30M14 11v19"/><path d="M14 17c-3-4-7-3-6 0s6 0 6 0zm0 0c3-4 7-3 6 0s-6 0-6 0z"/></svg>';
const Panier = {
  lignes: store.get('kreau-panier', []).map(l => l.type ? l : { type:'carreau', slug:l.slug, q:l.q }),
  message: store.get('kreau-message', ''),
  destination: store.get('kreau-destination', LANG === 'en' ? 'EU' : 'FR'),
  sauver(){ store.set('kreau-panier', this.lignes); store.set('kreau-message', this.message); this.badge(); },
  cle(l){ const t = (l.taille === '10' ? '@10' : '') + (l.couleur ? '~' + l.couleur : ''); return l.type==='chevalet' ? 'v:chevalet' : l.type==='attache' ? 'v:attache' : l.type==='carreau' ? 'c:'+l.slug+t : l.type==='coffret' ? 'k:'+l.slugs.join('+')+t : l.type==='carte' ? 'g:'+l.montant : 's:'+l.id; },
  prix(l){ return l.type==='chevalet' ? CONFIG.prix.chevalet : l.type==='attache' ? CONFIG.prix.attache : l.type==='carreau' ? prixTaille(l.slug, l.taille) : l.type==='coffret' ? prixCoffret(l.slugs || [], l.taille) : l.type==='sur-mesure' ? (l.style === 'libre' && !l.dessin ? (l.taille === '10' ? CONFIG.prix.creation10 : CONFIG.prix.creation) : prixSurMesure(l.taille)) : l.montant/100; },
  physique(){ return this.lignes.filter(l=>l.type!=='carte').reduce((t,l)=>t+this.prix(l)*l.q,0); },
  total(){ return this.lignes.reduce((t,l)=>t+this.prix(l)*l.q,0); },
  valide(l){ return l.type==='carreau' ? !!parSlug(l.slug) : l.type==='coffret' ? l.slugs.every(parSlug) : true; },
  ajouter(l){
    suivre('panier', l.type==='carreau' ? [l.slug] : l.type==='coffret' ? ['coffret', ...(l.slugs || [])] : l.type==='carte' ? ['carte-cadeau'] : [l.type]);
    if(l.type==='sur-mesure') l.id = Date.now().toString(36);
    const k = this.cle(l), ex = this.lignes.find(x=>this.cle(x)===k);
    if(ex) ex.q = Math.min(20, ex.q + (l.q||1)); else this.lignes.push({ ...l, q: l.q||1 });
    this.sauver();
  },
  badge(){ const n = this.lignes.reduce((t,l)=>t+l.q,0); const b=$('#nb-panier'); if(!b) return; b.textContent=n; b.hidden = !n; },
  visuel(l){
    if(l.type==='carreau'){ const p=parSlug(l.slug); return `<div class="ligne-visuel"><img src="${esc(p.miniature)}" alt="" width="64" height="64"></div>`; }
    if(l.type==='coffret') return `<div class="ligne-visuel trio">${l.slugs.map(x=>`<img src="${esc(parSlug(x).miniature)}" alt="">`).join('')}</div>`;
    if(l.type==='chevalet') return `<div class="ligne-visuel chevalet">${ILLU_CHEVALET}</div>`;
    if(l.type==='attache') return `<div class="ligne-visuel chevalet">${ILLU_ATTACHE}</div>`;
    return `<div class="ligne-visuel icone">${l.type==='carte'?ICO_CARTE:ICO_SM}</div>`;
  },
  libelle(l){
    if(l.type==='carreau') return `<strong>${esc(parSlug(l.slug).nom)}</strong><span class="sous">${TAILLES[l.taille === '10' ? '10' : '15']}${l.couleur ? ' · ' + esc(encre(l.couleur).nom) : ''}</span>`;
    if(l.type==='attache') return `<strong>Attache murale adhésive</strong><span class="sous">À coller au dos du carreau, pour l’accrocher sans percer</span>`;
    if(l.type==='coffret') return `<strong>${esc(l.nom||'Coffret 3 carreaux')}</strong><span class="sous">${l.taille === '10' ? '10 × 10 cm · ' : ''}${l.slugs.map(x=>esc(parSlug(x).nom)).join(' · ')}</span>`;
    if(l.type==='chevalet') return `<strong>Chevalet trépied en bois brut</strong><span class="sous">L 8 × H 15 cm · pour poser votre carreau</span>`;
    if(l.type==='sur-mesure') return `<strong>Carreau sur mesure</strong><span class="sous">${l.taille === '10' ? '10 × 10 cm · ' : ''}${l.style && l.style !== 'trait' ? esc(STYLES_SM[l.style] || ({ carte:'Carte du lieu de rencontre', libre: l.dessin ? 'Avec dessin K-Reau' : 'Création libre' }[l.style] || '')) + ' · ' : ''}${l.texte && l.police && l.police !== 'calligraphie' ? 'Police ' + esc((POLICES_SM[l.police] || {}).nom || '') + ' · ' : ''}${l.texte ? `« ${esc(l.texte)} »` : 'Sans nom'}${l.lieu ? ' · ' + esc(l.lieu) : ''}${l.photo ? ' · ' + esc(l.photo) : ''}</span>`;
    return `<strong>Carte cadeau ${prixEur(l.montant/100)}</strong><span class="sous">Code envoyé après le paiement</span>`;
  },
  suggestions(){
    const dans = new Set(this.lignes.flatMap(l => l.type==='carreau' ? [l.slug] : l.type==='coffret' ? l.slugs : []));
    const ref = this.lignes.find(l=>l.type==='carreau'||l.type==='coffret');
    const coll = ref ? parSlug(ref.type==='carreau'?ref.slug:ref.slugs[0])?.collection_slug : 'marseille';
    const pool = [...deCollection(coll), ...(PRODUITS||[])].filter((p,i,a)=>!dans.has(p.slug) && a.findIndex(x=>x.slug===p.slug)===i);
    return pool.slice(0,3);
  },
  ouvrir(){
    // catalogue pas encore chargé (page /panier ouverte directement, retour depuis Stripe…) : on attend au lieu de vider le panier
    if(!PRODUITS && this.lignes.some(l=>l.type==='carreau'||l.type==='coffret')){
      const c = $('#couche'); if(c){ c.innerHTML = `<div class="tiroir"><div class="panier-panneau" role="dialog" aria-modal="true" aria-label="Panier"><h2>Panier</h2><p class="muted">Chargement de votre panier…</p></div></div>`; c.hidden = false; }
      const t0 = Date.now(), attendre = () => { if(PRODUITS) return this.ouvrir(); if(Date.now() - t0 < 15000) setTimeout(attendre, 150); };
      return setTimeout(attendre, 150);
    }
    this.lignes = this.lignes.filter(l=>this.valide(l));
    const c = $('#couche'), seuil = CONFIG.livraisonGratuiteDes, phys = this.physique(), tot = this.total();
    const eu = this.destination === 'EU' || this.destination === 'CA', ca = this.destination === 'CA', main = this.destination === 'MAIN';
    const reste = eu || main ? 0 : Math.max(0, seuil - phys);
    const bf = bfActif() ? this.lignes.filter(l=>l.type!=='carte').reduce((t,l)=>t+Math.round(Math.round(this.prix(l)*100) * BF.pct / 100)*l.q,0) / 100 : 0; // même arrondi que le serveur
    const port = phys === 0 || main ? 0 : ca ? CONFIG.livraisonCanada : eu ? CONFIG.livraisonEurope : (phys < seuil ? 7.90 : 0); // mêmes règles que api/checkout.js
    c.innerHTML = `<div class="tiroir"><div class="panier-panneau" role="dialog" aria-modal="true" aria-label="Panier">
      <div style="display:flex;justify-content:space-between;align-items:center"><h2>Panier</h2><button class="icone-btn" type="button" data-fermer aria-label="Fermer le panier">${ICONES.croix}</button></div>
      <div class="panier-lignes">
        ${this.lignes.length ? this.lignes.map((l,i)=>`<div class="ligne">${this.visuel(l)}<div>${this.libelle(l)}
          <div class="ligne-qte"><button type="button" data-q="${i}:-1" aria-label="Retirer un">−</button><output>${l.q}</output><button type="button" data-q="${i}:1" aria-label="Ajouter un">+</button></div></div>
          <div class="ligne-prix">${bfActif() && l.type!=='carte' ? `<s class="muted" style="font-size:.82em">${prixEur(this.prix(l)*l.q)}</s> ${prixEur((Math.round(this.prix(l)*100) - Math.round(Math.round(this.prix(l)*100) * BF.pct / 100)) * l.q / 100)}` : prixEur(this.prix(l)*l.q)}<button class="lien" type="button" style="background:none;border:0;cursor:pointer" data-suppr="${i}">Retirer</button></div></div>`).join('')
        : `<p class="muted">Votre panier est vide.</p><a class="btn btn-s" href="/carreaux" data-fermer>Découvrir les carreaux</a>`}
        ${phys > 0 ? `<div class="destination" role="radiogroup" aria-label="Pays de livraison"><span class="small"><strong>Livraison</strong></span>
          <label><input type="radio" name="dest" value="FR" ${eu||main?'':'checked'}> France · ${phys < seuil ? prixEur(7.90) : 'offerte'}</label>
          <label><input type="radio" name="dest" value="EU" ${eu&&!ca?'checked':''}> Autre pays d’Europe · ${prixEur(CONFIG.livraisonEurope)}</label>
          <label><input type="radio" name="dest" value="CA" ${ca?'checked':''}> Canada · ${prixEur(CONFIG.livraisonCanada)}</label>
          <label><input type="radio" name="dest" value="MAIN" ${main?'checked':''}> Remise en main propre · sans frais</label>
          ${main ? `<p class="small muted" style="margin:2px 0 0">Uniquement après accord avec K-Reau : <a class="lien" href="/contact" data-fermer>écrivez-nous</a> avant de commander. Nous vous recontactons ensuite pour convenir du lieu et de l’heure de la remise.</p>` : ''}</div>` : ''}
        ${phys > 0 && !eu && !main ? `<div style="display:grid;gap:6px"><p class="small" style="margin:0">${reste > 0 && reste <= CONFIG.prix.carreau ? `${this.nbCarreaux() === 2 ? 'Votre troisième carreau' : 'Un carreau de plus'} ne vous coûte que <strong>${prixEur(CONFIG.prix.carreau - 7.90)}</strong> : la livraison devient offerte` : reste > 0 ? `Plus que <strong>${prixEur(reste)}</strong> pour la livraison offerte` : '<strong>Livraison offerte</strong>'}</p><div class="jauge" aria-hidden="true"><span style="width:${Math.min(100, phys/seuil*100)}%"></span></div></div>` : ''}
        ${phys > 0 && reste > 0 ? `<div class="completez"><strong class="small">Complétez avec…</strong><div class="completez-liste">${this.suggestions().map(p=>`<button type="button" data-plus="${esc(p.slug)}"><img src="${esc(p.miniature)}" alt="" loading="lazy"><span>${esc(p.nom)}</span><em>+ Ajouter</em></button>`).join('')}${this.nbCarreaux() ? `<button type="button" data-chevalet class="completez-chevalet"><div class="chevalet-mini">${ILLU_CHEVALET}</div><span>Chevalet en bois brut · ${prixEur(CONFIG.prix.chevalet)}</span><em>+ Ajouter</em></button>` : ''}</div>
          ${reste > CONFIG.prix.carreau ? `<a class="lien small" href="/coffrets" data-fermer>Ou passez au coffret de 3 carreaux à ${prixEur(CONFIG.prix.coffret)}, livraison offerte</a>` : ''}</div>` : ''}
        ${phys > 0 ? `<details class="replie" ${this.message ? 'open' : ''}><summary>Ajouter un message cadeau</summary><div class="champ message-cadeau"><label for="msg-cadeau">Message cadeau <span class="muted" style="font-weight:400">(facultatif, imprimé sur la carte du coffret)</span></label>
          <textarea id="msg-cadeau" maxlength="200" placeholder="Joyeux anniversaire ! Un petit bout du Vieux-Port pour toi…">${esc(this.message)}</textarea><span class="small muted" id="msg-compte">${this.message.length} / 200</span></div></details>` : ''}
      </div>
      ${this.lignes.length ? `<div class="panier-recap">
        ${phys > 0 ? `<p class="panier-sous"><span>Sous-total</span><span>${prixEur(tot)}</span></p>
        ${bf > 0 ? `<p class="panier-sous" style="color:#111"><span><strong>${BF.nom} -25 %</strong></span><span>-${prixEur(bf)}</span></p>` : ''}
        <p class="panier-sous"><span>${main ? 'Remise en main propre' : ca ? 'Livraison Canada' : eu ? 'Livraison Europe' : 'Livraison France'}</span><span>${main ? 'Sans frais' : port > 0 ? prixEur(port) : 'Offerte'}</span></p>` : ''}
        <p class="panier-total"><span>Total</span><strong>${prixEur(tot - bf + port)}</strong></p></div>
      ${phys > 0 && main ? '' : phys === 0 || ca || eu ? `<p class="small muted" style="margin-top:-10px">${phys === 0 ? 'Aucune livraison : carte cadeau envoyée par code.' : ca ? 'D’éventuels droits et taxes d’importation sont à la charge du destinataire. Pas de livraison aux États-Unis.' : 'Hors Union européenne (Suisse, Royaume-Uni…), d’éventuels droits de douane sont à la charge du destinataire.'}</p>` : ''}
      <details class="replie" ${this.code ? 'open' : ''}><summary>J’ai un code promo ou une carte cadeau</summary><div class="code-promo">
        <label for="code-promo"><strong>Code promo ou carte cadeau</strong></label>
        <input id="code-promo" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="40" placeholder="Code promo ou carte cadeau" value="${esc(this.code || '')}">
        <p class="small muted" style="margin:6px 0 0">Facultatif. Le code est vérifié puis déduit au moment du paiement.</p></div></details>
      ${(store.get('kreau-news', null) || {}).inscrit ? '' : `<label class="consent consent-news" style="margin:0 0 14px"><input type="checkbox" id="panier-news" ${this.newsletter ? 'checked' : ''}> <span>Je m’inscris à la newsletter : nos nouveaux lieux, et -10 % sur ma prochaine commande. Désinscription en un clic.</span></label>`}
      <div class="payer-barre"><button class="btn btn-p" type="button" id="payer">Passer au paiement · ${prixEur(tot - bf + port)}</button>
      <div id="payer-retour" aria-live="polite"></div>
      <p class="small muted">Paiement sécurisé par Stripe : carte bancaire, Apple Pay, Google Pay.</p></div>` : ''}
    </div></div>`;
    const t = c.firstElementChild;
    const cp = $('#code-promo'); if(cp) cp.addEventListener('input', () => { this.code = cp.value.trim().toUpperCase(); });
    const pn = $('#panier-news'); if(pn) pn.addEventListener('change', () => { this.newsletter = pn.checked; });
    const msg = $('#msg-cadeau'); if(msg) msg.addEventListener('input', () => { this.message = msg.value.slice(0,200); store.set('kreau-message', this.message); $('#msg-compte').textContent = `${this.message.length} / 200`; });
    t.addEventListener('click', e => {
      if(e.target===t || e.target.closest('[data-fermer]')) { c.innerHTML=''; return; }
      const sp = e.target.closest('[data-suppr]'); if(sp){ this.lignes.splice(+sp.dataset.suppr,1); this.sauver(); return this.ouvrir(); }
      const qb = e.target.closest('[data-q]'); if(qb){ const [i,d] = qb.dataset.q.split(':').map(Number); const l=this.lignes[i]; l.q += d; if(l.q<1) this.lignes.splice(i,1); else l.q=Math.min(20,l.q); this.sauver(); return this.ouvrir(); }
      const de = e.target.closest('input[name=dest]'); if(de){ this.destination = de.value; store.set('kreau-destination', de.value); return this.ouvrir(); }
      if(e.target.closest('[data-chevalet]')){ this.ajouter({ type:'chevalet', q:1 }); return this.ouvrir(); }
      const pl = e.target.closest('[data-plus]'); if(pl){ this.ajouter({ type:'carreau', slug:pl.dataset.plus }); return this.ouvrir(); }
      if(e.target.closest('#payer')){ if(this.proposerChevalet()) return; this.payer(); }
    });
  },
  nbCarreaux(){ return this.lignes.reduce((t,l)=>t+(l.type==='carreau'||l.type==='sur-mesure' ? l.q : l.type==='coffret' ? 3*l.q : 0),0); },
  // Étape facultative avant le paiement : le chevalet en bois pour poser le carreau
  proposerChevalet(){
    if(this.chevaletPropose || !this.nbCarreaux() || this.lignes.some(l=>l.type==='chevalet' || l.type==='attache')) return false;
    this.chevaletPropose = true;
    let q = 1; const max = 20;
    const p = $('.panier-panneau');
    p.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center"><h2>Un dernier détail ?</h2><button class="icone-btn" type="button" data-fermer aria-label="Fermer le panier">${ICONES.croix}</button></div>
      <div class="chevalet-offre">
        <div class="chevalet-visuel">${ILLU_CHEVALET}</div>
        <div class="chevalet-texte">
          <strong>Chevalet trépied en bois brut</strong>
          <p class="small muted">Pour poser votre carreau sur une étagère, un buffet ou un bureau, sans fixation.</p>
          <p class="small">Dimensions : L 8 × H 15 cm</p>
          <p class="offre-prix" style="margin:0">${prixBarre(CONFIG.prix.chevalet)} <span class="small muted" style="font-weight:400">l’unité</span></p>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:14px"><span class="small"><strong>Quantité</strong></span><div class="ligne-qte"><button type="button" id="ch-moins" aria-label="Un chevalet de moins">−</button><output id="ch-q">1</output><button type="button" id="ch-plus" aria-label="Un chevalet de plus">+</button></div></div>
      <button class="btn btn-p" type="button" id="ch-ajouter">Ajouter et passer au paiement</button>
      <button class="btn btn-s" type="button" id="ch-passer">Non merci, passer au paiement</button>
      <button class="lien small" type="button" id="ch-retour" style="background:none;border:0;cursor:pointer;justify-self:start">Retour au panier</button>
      <div id="payer-retour" aria-live="polite"></div>`;
    const maj = () => { $('#ch-q').textContent = q; $('#ch-moins').disabled = q<=1; $('#ch-ajouter').textContent = `Ajouter (${prixEur(q*CONFIG.prix.chevalet)}) et payer`; };
    maj();
    $('#ch-moins').onclick = () => { q = Math.max(1,q-1); maj(); };
    $('#ch-plus').onclick = () => { q = Math.min(max,q+1); maj(); };
    $('#ch-retour').onclick = () => { this.chevaletPropose = false; this.ouvrir(); };
    const go = async btn => { p.querySelectorAll('button').forEach(b=>b.disabled=true); btn.id='payer'; await this.payer(); p.querySelectorAll('button').forEach(b=>b.disabled=false); this.chevaletPropose = false; };
    $('#ch-ajouter').onclick = e => { this.ajouter({ type:'chevalet', q }); go(e.currentTarget); };
    $('#ch-passer').onclick = e => go(e.currentTarget);
    return true;
  },
  async payer(){
    suivre('paiement');
    const b = $('#payer'), ret = $('#payer-retour'), libelle = b.textContent; b.disabled = true; b.textContent = 'Redirection vers le paiement…'; ret.innerHTML='';
    try{
      const r = await fetch(CONFIG.checkoutApi, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ code: this.code || '', newsletter: !!this.newsletter, lignes: this.lignes, message: this.physique() > 0 ? this.message : '', destination: ['EU','CA','MAIN'].includes(this.destination) ? this.destination : 'FR', lang: LANG }) });
      const j = await r.json().catch(()=>({}));
      if(!r.ok || !j.url){ const e = new Error(j.erreur || 'Erreur'); e.court = r.status === 400 && /code/i.test(j.erreur || ''); throw e; }
      location.href = j.url;
    }catch(err){
      ret.innerHTML = err.court ? `<p class="msg ko">${esc(err.message)}.</p>` : `<p class="msg ko">${esc(err.message)}. Réessayez dans un instant ou écrivez-nous via le formulaire de contact.</p>`;
      b.disabled = false; b.textContent = libelle;
    }
  }
};

/* ===== Formulaires (enregistrement réel dans la base de l'artifact) ===== */
async function enregistrer(type, data){
  const r = await fetch(CONFIG.formEndpoint, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ ...data, type }) });
  const j = await r.json().catch(()=>({}));
  if(!r.ok) throw new Error(j.erreur || ('Erreur ' + r.status));
}
function valider(form){
  let ok = true;
  form.querySelectorAll('.champ').forEach(ch => {
    const el = ch.querySelector('input,textarea,select'); const err = ch.querySelector('.err'); let m = '';
    const v = el.value.trim();
    if(el.required && !v) m = 'Ce champ est obligatoire.';
    else if(el.type==='email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) m = 'Saisissez une adresse e-mail valide, par exemple nom@exemple.fr.';
    else if(el.minLength>0 && v.length < el.minLength) m = `Votre message doit faire au moins ${el.minLength} caractères.`;
    ch.classList.toggle('invalide', !!m); err.textContent = m; el.setAttribute('aria-invalid', !!m);
    if(m && ok){ el.focus(); ok = false; }
  });
  const cb = form.querySelector('input[name=consent]');
  if(ok && cb && !cb.checked){ ok = false; cb.focus(); form.querySelector('.retour').innerHTML = '<p class="msg ko">Cochez la case de consentement pour continuer.</p>'; }
  return ok;
}
document.addEventListener('submit', async e => {
  const form = e.target.closest('form[data-form]'); if(!form) return;
  e.preventDefault();
  const retour = form.querySelector('.retour'); retour.innerHTML = '';
  if(!valider(form)) return;
  const btn = form.querySelector('button[type=submit]'); const lib = btn.textContent;
  btn.disabled = true; btn.textContent = 'Envoi…';
  const data = Object.fromEntries(new FormData(form)); delete data.consent; data.consentement = true; data.lang = LANG;
  if(form.dataset.contexte) data.contexte = form.dataset.contexte;
  try{
    await enregistrer(form.dataset.form==='contact' ? 'contacts' : form.dataset.form==='projet' ? 'projets' : 'interets', data);
    if(data.newsletter){ store.set('kreau-news', { inscrit: true }); form.querySelectorAll('.consent-news').forEach(x => x.remove()); }
    form.reset();
    retour.innerHTML = form.dataset.merci ? `<p class="msg ok">${esc(form.dataset.merci)}</p>`
      : form.dataset.form==='projet'
      ? '<p class="msg ok">Merci, votre demande a bien été envoyée. Nous revenons vers vous par e-mail sous 48 heures ouvrées.</p>'
      : form.dataset.form==='contact'
      ? '<p class="msg ok">Merci, votre message a bien été envoyé. Nous vous répondrons par e-mail.</p>'
      : '<p class="msg ok">C’est noté : nous vous préviendrons à l’ouverture des commandes.</p>';
  }catch(err){
    retour.innerHTML = `<p class="msg ko">L’envoi n’a pas abouti. Réessayez un peu plus tard ou écrivez-nous à contact@k-reau.fr.<br><span class="small">Détail : ${esc(err && err.message || '')}</span></p>`;
  }finally{ btn.disabled = false; btn.textContent = lib; }
});
document.addEventListener('input', e => { const ch = e.target.closest('.champ.invalide'); if(ch){ ch.classList.remove('invalide'); ch.querySelector('.err').textContent=''; } });

/* ===== Routeur (vraies adresses : /produits/…, /collections/…) ===== */
const SECTIONS_ACCUEIL = ['collections','carreaux-accueil','faq-accueil','offrir','composer'];
const ANCIENNES = h => h==='accueil' ? '/' : h==='les-embiez' ? '/produits/les-embiez' : h.startsWith('produit-') ? '/produits/'+h.slice(8) : h.startsWith('collection-') ? '/collections/'+h.slice(11) : SECTIONS_ACCUEIL.includes(h) ? null : '/'+h;
function cleDepuisChemin(p){
  p = decodeURIComponent(p).replace(/\/+$/,'') || '/';
  if(p==='/' || p==='/index.html') return 'accueil';
  let m;
  if((m = p.match(/^\/produits\/([a-z0-9-]+)$/))) return 'produit-'+m[1];
  if((m = p.match(/^\/collections\/([a-z0-9-]+)$/))) return 'collection-'+m[1];
  if((m = p.match(/^\/guides\/([a-z0-9-]+)$/))) return 'guide-'+m[1];
  if((m = p.match(/^\/idees-cadeaux\/([a-z0-9-]+)$/))) return 'occasion-'+m[1];
  if((m = p.match(/^\/([a-z0-9-]+)$/))) return m[1];
  return '404';
}
let vueCourante = null;
function route(){
  // anciennes adresses en #… → nouvelle adresse
  const ancre = decodeURIComponent(location.hash.slice(1));
  if(cheminFR()==='/' && ancre && !SECTIONS_ACCUEIL.includes(ancre)){
    const n = ANCIENNES(ancre); if(n){ history.replaceState(null,'',n); }
  }
  const h = cleDepuisChemin(cheminFR());
  // ancre interne sur la même page (ex. « Créer mon carreau » → formulaire) : simple défilement
  if(ancre && vueCourante === h + (PRODUITS ? ':data' : '') && document.getElementById(ancre)){ document.getElementById(ancre).scrollIntoView({ behavior:'smooth' }); return; }
  const section = h==='accueil' && SECTIONS_ACCUEIL.includes(ancre) ? ancre : null;
  const cle = h;
  const scroller = () => { const cible = section || (ancre && document.getElementById(ancre) ? ancre : null); if(cible){ document.getElementById(cible)?.scrollIntoView(); } else window.scrollTo(0,0); };
  if(cle==='accueil' && vueCourante==='accueil:data' && PRODUITS){ scroller(); return; }
  const imgGardee = app.dataset.prerendu ? app.querySelector('img[fetchpriority="high"]') : null;
  if(cle==='accueil') vueAccueil();
  else if(h==='carreaux') vueTous();
  else if(h==='collection-les-embiez' && PRODUITS && embiezSeul()){ history.replaceState(null,'','/produits/les-embiez'); vueProduit('les-embiez'); }
  else if(h.startsWith('collection-') && COLLECTIONS[h.slice(11)]) vueCollection(h.slice(11));
  else if(h.startsWith('produit-')) vueProduit(h.slice(8));
  else if(h==='notre-histoire') vueHistoire();
  else if(h==='faq') vueFAQ();
  else if(h==='contact') vueContact();
  else if(h==='panier'){ vueAccueil(); if(LIVE) Panier.ouvrir(); }
  else if(h==='merci') vueMerci();
  else if(h==='avis') vueAvis();
  else if(h==='coffrets') vueCoffrets();
  else if(h==='sur-mesure') vueSurMesure();
  else if(h==='creations') vueCreationLibre();
  else if(['photo-sur-carreau','carte-lieu-de-rencontre','creation-libre'].includes(h)){ const aj = { 'photo-sur-carreau':'?ajout=image', 'carte-lieu-de-rencontre':'?ajout=carte' }[h] || ''; history.replaceState(null, '', '/creations' + aj); vueCreationLibre(); }
  else if(h==='agences-immobilieres') vueAgences();
  else if(h==='idees-cadeaux') vueIdeesCadeaux();
  else if(h.startsWith('occasion-')) vueOccasion(h.slice(9));
  else if(h==='carte-cadeau') vueCarteCadeau();
  else if(h==='projet-specifique') vueProjet();
  else if(h==='revendeurs') vueRevendeurs();
  else if(h==='newsletter') vueNewsletter();
  else if(h==='carte-des-lieux') vueCarte();
  else if(h==='guides') vueGuides();
  else if(h.startsWith('guide-')) vueGuide(h.slice(6));
  else if(PAGES[h]) PAGES[h]();
  else vue404();
  if(imgGardee){ const n = app.querySelector('img[fetchpriority="high"]'); if(n && n !== imgGardee && n.getAttribute('src') === imgGardee.getAttribute('src')) n.replaceWith(imgGardee); }
  vueCourante = cle + (PRODUITS ? ':data' : '');
  document.querySelectorAll('[data-nav]').forEach(a => a.toggleAttribute('aria-current', false));
  const actif = document.querySelector(`[data-nav="${h}"]`); if(actif) actif.setAttribute('aria-current','page');
  fermerMenu();
  { const le = document.querySelector('#livraison-estimee strong'); if(le) le.textContent = livraisonEstimee(); } // toujours calculée à la date du jour
  noelFiche();
  requestAnimationFrame(scroller);
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="/"]');
  if(!a || e.defaultPrevented || e.button!==0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target) return;
  const url = new URL(a.href, location.origin);
  if(url.origin!==location.origin || /^\/(api|img|data)\//.test(url.pathname) || /\.[a-z0-9]+$/i.test(url.pathname)) return;
  if(a.hasAttribute('data-langue') || (LANG==='en' && /^\/(guides|idees-cadeaux)(\/|$)/.test(url.pathname))) return; // changement de langue ou guide (en français) : vrai chargement
  e.preventDefault();
  if(avecLangue(url.pathname)===location.pathname && url.search===location.search && url.hash===location.hash && !url.hash){ window.scrollTo(0,0); return; }
  history.pushState(null,'',url.pathname+url.search+url.hash);
  route();
});
window.addEventListener('popstate', route);
// mesure d'audience : signaler chaque changement de page à Vercel Web Analytics
const _pushState = history.pushState.bind(history);
history.pushState = (...a) => { _pushState(...a); try{ window.va && window.va('pageview', { route: location.pathname, path: location.pathname }); }catch(e){} };

/* ===== Menu mobile ===== */
const tiroir = $('#tiroir'), btnMenu = $('#btn-menu');
function fermerMenu(){ if(!tiroir.hidden){ tiroir.hidden = true; btnMenu.setAttribute('aria-expanded','false'); } }
btnMenu.addEventListener('click', () => { tiroir.hidden = false; btnMenu.setAttribute('aria-expanded','true'); tiroir.querySelector('a').focus(); });
tiroir.addEventListener('click', e => { if(e.target===tiroir || e.target.closest('[data-fermer]')) { fermerMenu(); btnMenu.focus(); } });
document.addEventListener('keydown', e => { if(e.key==='Escape') fermerMenu(); });

/* ===== Démarrage ===== */
$('#annee').textContent = new Date().getFullYear();
if(TEST_BOUTIQUE){ const a=$('#annonce'); a.textContent='Mode test du paiement : utilisez la carte 4242 4242 4242 4242, aucune somme n’est débitée.'; a.hidden=false; }
else if(!LIVE && CONFIG.annonce){ const a=$('#annonce'); a.textContent = CONFIG.annonce; a.hidden = false; }
else if(LIVE){ // Bandeaux saisonniers : dates limites calculées à partir des délais de livraison réels
  const a=$('#annonce'), now=new Date(), j=new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const jour = d => d.toLocaleDateString(LOC,{day:'numeric',month:'long'});
  const dimanche = (an, mois, n) => { const d = new Date(an, mois, 1); d.setDate(1 + (7 - d.getDay()) % 7 + 7 * (n - 1)); return d; }; // n-ième dimanche
  const dernierDimanche = (an, mois) => { const d = new Date(an, mois + 1, 0); d.setDate(d.getDate() - d.getDay()); return d; };
  const paques = an => { const a=an%19,b=Math.floor(an/100),c=an%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451); return new Date(an, Math.floor((h+l-7*m+114)/31)-1, ((h+l-7*m+114)%31)+1); };
  const fetesMeres = an => { const d = dernierDimanche(an, 4), p = paques(an); p.setDate(p.getDate()+49); return d.toDateString() === p.toDateString() ? dimanche(an, 5, 1) : d; }; // décalée si Pentecôte
  const carte = '<a href="/carte-cadeau">Offrir une carte</a>';
  const fetes = [
    { nom:'la Saint-Valentin', date: an => new Date(an, 1, 14), jours:35, lien:'<a href="/carreaux">Choisir un lieu</a>',
      avant: l => `<strong>Saint-Valentin :</strong> offrez le lieu de votre rencontre · commandez avant le ${l} pour être livré à temps · ` },
    { nom:'la fête des grands-mères', date: an => dimanche(an, 2, 1), jours:28, lien:'<a href="/carreaux">Choisir un lieu</a>',
      avant: l => `<strong>Fête des grands-mères :</strong> offrez-lui la ville ou le village de son enfance · commandez avant le ${l} pour être livré à temps · ` },
    { nom:'la fête des mères', date: fetesMeres, jours:30, lien:'<a href="/carreaux">Choisir un lieu</a>',
      avant: l => `<strong>Fête des mères :</strong> offrez-lui le lieu qui compte pour elle · commandez avant le ${l} pour être livré à temps · ` },
    { nom:'la fête des pères', date: an => dimanche(an, 5, 3), jours:25, lien:'<a href="/collections/montagnes-du-sud">Voir les montagnes</a>',
      avant: l => `<strong>Fête des pères :</strong> son stade, sa montagne, son port préféré · commandez avant le ${l} pour être livré à temps · ` },
    { nom:'la fête des grands-pères', date: an => dimanche(an, 9, 1), jours:28, lien:'<a href="/carreaux">Choisir un lieu</a>',
      avant: l => `<strong>Fête des grands-pères :</strong> offrez-lui le lieu de ses souvenirs · commandez avant le ${l} pour être livré à temps · ` },
    { nom:'Noël', date: an => new Date(an, 11, 24), jours:53, lien:'<a href="/coffrets">Voir les coffrets</a>',
      avant: (l, n) => `<strong>Noël :</strong> ${n ? (n > 1 ? `plus que ${n} jours · ` : 'dernier jour · ') : ''}commandez avant le ${l} pour recevoir vos cadeaux à temps · livraison offerte dès 50 € · ` }
  ];
  let msg='', noel=false;
  for(const f of fetes){
    const fete = f.date(j.getFullYear()), debut = new Date(fete); debut.setDate(debut.getDate() - f.jours);
    if(j < debut || j >= fete) continue;
    const limite = dateLimiteCommande(fete);
    // compte à rebours (Noël, une fois le Black Friday terminé) : jours restants, jour limite compris
    const nj = Math.round((new Date(limite).setHours(0,0,0,0) - new Date(j).setHours(0,0,0,0)) / 86400000) + 1;
    msg = j <= limite ? f.avant(jour(limite), f.nom === 'Noël' && !bfActif() && nj <= 16 ? nj : 0) + f.lien
      : `<strong>Trop tard pour une livraison avant ${f.nom} ?</strong> Offrez une carte cadeau, envoyée immédiatement par e-mail · ` + carte;
    noel = f.nom === 'Noël';
    break;
  }
  if(!msg) msg = `Livraison 7,90 € en France, offerte dès ${CONFIG.livraisonGratuiteDes} € · votre lieu dessiné sur mesure · <a href="/sur-mesure">Créer mon carreau</a>`;   // hors période de fête (ex. 25 décembre → 9 janvier)
  a.innerHTML=msg; a.hidden=!msg; a.classList.toggle('annonce-noel', noel);   // toujours recalculé au chargement (la page pré-générée peut être ancienne)
  majBandeauBF();
  if(!window.__bfMinuteur) window.__bfMinuteur = setInterval(majBandeauBF, 1000);
}
// Bandeau Black Friday avec compte à rebours : « plus que N jours », puis heures/minutes/secondes le dernier jour
function majBandeauBF(){
  const bfb = $('#annonce-bf'); if(!bfb) return;
  const on = bfActif();
  if(!on){ if(!bfb.hidden){ bfb.hidden = true; bfb.innerHTML = ''; } return; }
  const reste = BF.fin - Date.now(), en = LANG === 'en';
  const jours = Math.ceil(reste / 86400000);
  const h = Math.floor(reste / 3600000), m = Math.floor(reste / 60000) % 60, sec = Math.floor(reste / 1000) % 60, d2 = n => String(n).padStart(2, '0');
  const compte = reste <= 86400000
    ? (en ? `last day · ends in ${d2(h)}:${d2(m)}:${d2(sec)}` : `dernier jour · fin dans ${h} h ${d2(m)} min ${d2(sec)} s`)
    : (en ? `${jours} days left` : `plus que ${jours} jours`);
  const html = en
    ? `<strong>${BF.nom.toUpperCase()}</strong> · 25% off all our tiles and gift boxes · <strong class="bf-compte">${compte}</strong><span class="bf-plus"> · automatically applied in your basket</span>`
    : `<strong>${BF.nom.toUpperCase()}</strong> · -25 % sur tous nos carreaux et coffrets · <strong class="bf-compte">${compte}</strong><span class="bf-plus"> · remise appliquée automatiquement au panier</span>`;
  if(bfb.innerHTML !== html) bfb.innerHTML = html;
  bfb.hidden = false;
}
if(LIVE){ $('#btn-panier').hidden = false; $('#btn-panier').addEventListener('click', () => Panier.ouvrir()); Panier.badge(); }
window.addEventListener('hashchange', route);
brancherNewsletter(document);
if(LIVE && !navigator.webdriver){ inviterLieu(); inviterNewsletter(); }
if(!app.dataset.prerendu) route();
charger();
