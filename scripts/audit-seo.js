// Audit SEO de l'écosystème K-Reau (pages françaises prérendues) : maillage interne, pages orphelines,
// cannibalisation des titres et couverture des silos thématiques. Écrit api/_seo-audit.json, lu par /gestion.
// Usage : node scripts/audit-seo.js   (après node scripts/prerender.js)
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..');
const P = path.join(R, 'pages');

// --- pages indexables (FR) ---
const fichiers = [];
(function lire(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) { if (f !== 'en') lire(p); } else if (f.endsWith('.html')) fichiers.push(p); } })(P);
const url = f => { const u = '/' + path.relative(P, f).replace(/\\/g, '/').replace(/\.html$/, ''); return u === '/index' ? '/' : u; };
const pages = {};
for (const f of fichiers) {
  const h = fs.readFileSync(f, 'utf8');
  if (/name="robots" content="[^"]*noindex/.test(h)) continue;
  const u = url(f);
  if (/^\/(404|panier|merci|gestion|avis)$/.test(u)) continue;
  const main = (h.match(/<main[^>]*>([\s\S]*?)<\/main>/) || ['', ''])[1];
  const liens = [...main.matchAll(/href="(\/[^"#?]*)/g)].map(m => m[1].replace(/\/$/, '') || '/').filter(x => !/^\/(img|api|data|assets|en)(\/|$)/.test(x) && !/\.[a-z0-9]+$/i.test(x));
  const titre = ((h.match(/<title>([^<]*)<\/title>/) || ['', ''])[1]).replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ');
  const mots = (main.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').match(/[\p{L}’'-]+/gu) || []).length;
  pages[u] = { titre, liens: [...new Set(liens)], mots, entrants: 0 };
}
// l'accueil est indexé à part (index.html à la racine)
{ const h = fs.readFileSync(path.join(R, 'index.html'), 'utf8'); const main = (h.match(/<main[^>]*>([\s\S]*?)<\/main>/) || ['', ''])[1];
  pages['/'] = { titre: (h.match(/<title>([^<]*)/) || ['', ''])[1], liens: [...new Set([...main.matchAll(/href="(\/[^"#?]*)/g)].map(m => m[1].replace(/\/$/, '') || '/'))], mots: 0, entrants: 0 }; }

// --- maillage : liens entrants depuis le contenu (hors menu et pied de page) ---
for (const [u, p] of Object.entries(pages)) for (const l of p.liens) if (pages[l] && l !== u) pages[l].entrants++;
const type = u => u === '/' ? 'accueil' : u.split('/')[1] === 'produits' ? 'produit' : u.split('/')[1] === 'guides' ? (u === '/guides' ? 'page' : 'guide') : u.split('/')[1] === 'collections' ? 'collection' : u.startsWith('/idees-cadeaux/') ? 'occasion' : 'page';
const orphelines = Object.entries(pages).filter(([u, p]) => p.entrants === 0 && !/^\/(|en|cgv|mentions-legales|confidentialite|livraison-retours)$/.test(u)).map(([u, p]) => ({ url: u, type: type(u), titre: p.titre }));
const faibles = Object.entries(pages).filter(([u, p]) => p.entrants > 0 && p.entrants < 3 && ['guide', 'collection', 'occasion'].includes(type(u))).map(([u, p]) => ({ url: u, type: type(u), entrants: p.entrants, titre: p.titre }));
const guidesSansProduit = Object.entries(pages).filter(([u, p]) => type(u) === 'guide' && !p.liens.some(l => l.startsWith('/produits/'))).map(([u]) => u);

// --- cannibalisation : titres qui visent la même requête (mots significatifs communs) ---
// mots trop génériques pour signaler une cannibalisation (présents dans presque tous les titres cadeaux)
const VIDES = new Set('le la les de des du un une et en au aux pour sur par avec votre vos nos notre ou son sa ses leur leurs qui que quoi est k-reau reau idee idees cadeau cadeaux original originale originaux originales personnalise personnalisee personnalises offrir'.split(' '));
const cles = t => new Set(t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z0-9]+/).filter(m => m.length > 2 && !VIDES.has(m)));
const cand = Object.entries(pages).filter(([u]) => ['guide', 'occasion', 'collection'].includes(type(u)) || /^\/(sur-mesure|creations|coffrets|carte-cadeau|carreaux)$/.test(u));
const cannibalisation = [];
for (let i = 0; i < cand.length; i++) for (let j = i + 1; j < cand.length; j++) {
  const ti = type(cand[i][0]), tj = type(cand[j][0]);
  // intentions différenciées : page de vente (titre qui commence par le produit) face à un guide d'information
  const vente = k => /^(Carreau|Plaque|Coffret)/.test(cand[k][1].titre);
  if ((ti === 'guide' && tj === 'occasion' && vente(j)) || (tj === 'guide' && ti === 'occasion' && vente(i))) continue;
  // pages catalogue (collections, Nos carreaux, Coffrets) : partagent forcément « carreaux décoratifs »
  const hub = (t, u) => t === 'collection' || /^\/(carreaux|coffrets)$/.test(u);
  if (hub(ti, cand[i][0]) && hub(tj, cand[j][0])) continue;
  const a = cles(cand[i][1].titre), b = cles(cand[j][1].titre); if (!a.size || !b.size) continue;
  const commun = [...a].filter(x => b.has(x)), jac = commun.length / new Set([...a, ...b]).size;
  if (jac >= 0.5 && commun.length >= 1) cannibalisation.push({ pages: [cand[i][0], cand[j][0]], titres: [cand[i][1].titre, cand[j][1].titre], communs: commun, recouvrement: Math.round(jac * 100) });
}
cannibalisation.sort((x, y) => y.recouvrement - x.recouvrement);

// --- silos thématiques : produits, collection, guides et pages d'occasion par sujet ---
const SILOS = [
  { id: 'marseille', nom: 'Marseille', re: /marseille|vieux-port|calanque|panier|frioul|chateau-d-if|vallon|goudes/ },
  { id: 'cote-bleue', nom: 'Côte Bleue', re: /cote-bleue|carry|sausset|niolon|estaque|martigues|carro/ },
  { id: 'provence', nom: 'Provence et Luberon', re: /provence|provencal|luberon|gordes|lourmarin|sorgue|aix/ },
  { id: 'cote-d-azur', nom: 'Côte d’Azur et Var', re: /cote-d-azur|tropez|nice|grimaud|embiez|porquerolles|var|bord-de-mer/ },
  { id: 'montagnes', nom: 'Montagnes et Alpes', re: /montagne|sainte-victoire|ventoux|alpes|randonn/ },
  { id: 'chateaux', nom: 'Châteaux', re: /chateau(?!-d-if)/ },
  { id: 'personnalise', nom: 'Cadeau personnalisé (maison, photo, carte)', re: /personnalis|plaque|maison|photo|sur-mesure|creations/ },
  { id: 'occasions', nom: 'Occasions (naissance, mariage, crémaillère…)', re: /naissance|bapteme|mariage|couple|cremaillere|anniversaire|valentin|grands-parents|mamie|retraite|noel|fete/ },
  { id: 'entreprise', nom: 'Cadeaux d’entreprise', re: /entreprise|cse|salaries|client|collaborateur|seminaire|agences/ }
];
const silos = SILOS.map(s => {
  const dans = Object.keys(pages).filter(u => s.re.test(u));
  const n = t => dans.filter(u => type(u) === t).length;
  const guides = n('guide') + n('occasion'), produits = n('produit');
  return { id: s.id, nom: s.nom, produits, collections: n('collection'), guides, pages: dans.length,
    etat: guides === 0 ? 'manquant' : guides < 3 ? 'faible' : 'couvert' };
});

const audit = {
  date: new Date().toISOString().slice(0, 10),
  pages: Object.keys(pages).length,
  par_type: Object.entries(Object.keys(pages).reduce((t, u) => (t[type(u)] = (t[type(u)] || 0) + 1, t), {})).map(([k, v]) => ({ type: k, nombre: v })),
  orphelines, faibles: faibles.slice(0, 30), guides_sans_produit: guidesSansProduit,
  cannibalisation: cannibalisation.slice(0, 20), silos
};
fs.writeFileSync(path.join(R, 'api/_seo-audit.json'), JSON.stringify(audit, null, 1));
console.log(`audit SEO : ${audit.pages} pages · ${orphelines.length} orphelines · ${faibles.length} peu liées · ${cannibalisation.length} paires en cannibalisation · silos faibles : ${silos.filter(s => s.etat !== 'couvert').map(s => s.nom).join(', ') || 'aucun'}`);
