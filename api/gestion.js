// Espace de gestion des commandes (page /gestion) : liste des commandes Stripe avec leur détail,
// et suivi de préparation (à faire, en préparation, envoyé, livré, annulé) enregistré en base.
// Accès par code : variable d'environnement KREAU_GESTION_CODE (jamais dans la page).
const crypto = require('crypto');
const { stripe, payee, base, origineAutorisee, PRODUITS } = require('./_commun');
const { lire } = require('./rapport');

const STATUTS = ['a-faire', 'en-preparation', 'envoye', 'livre', 'annule'];
const echecs = new Map();   // tentatives de code erronées par adresse IP (10 par quart d'heure)
const ip = req => String(req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'inconnue';
function bloque(req) { const t = (echecs.get(ip(req)) || []).filter(x => Date.now() - x < 15 * 60000); echecs.set(ip(req), t); return t.length >= 10; }
function echec(req) { const t = echecs.get(ip(req)) || []; t.push(Date.now()); echecs.set(ip(req), t); if (echecs.size > 5000) echecs.clear(); }
function codeOk(code) {
  const attendu = process.env.KREAU_GESTION_CODE || '';
  if (attendu.length < 8) return false;
  const a = crypto.createHash('sha256').update(String(code || '')).digest(), b = crypto.createHash('sha256').update(attendu).digest();
  return crypto.timingSafeEqual(a, b);
}

async function commandes(jours) {
  const depuis = Math.floor(Date.now() / 1000) - jours * 86400;
  const liste = []; let apres;
  for (let i = 0; i < 10; i++) {
    // frais Stripe réels : paiement → transaction de solde (4 niveaux d'extension au maximum)
    const p = { limit: 100, status: 'complete', created: { gte: depuis }, expand: ['data.line_items', 'data.payment_intent.latest_charge.balance_transaction'] };
    if (apres) p.starting_after = apres;
    const r = await stripe('GET', 'checkout/sessions', p);
    liste.push(...r.data.filter(payee));
    if (!r.has_more || !r.data.length) break;
    apres = r.data[r.data.length - 1].id;
  }
  return liste.map(s => {
    const c = lire(s);
    // composition des coffrets, retrouvée dans le résumé du panier (coffret(slug+slug+slug)x1)
    const coffrets = [...String((s.metadata || {}).panier || '').matchAll(/coffret\(([^)]+)\)x(\d+)/g)].map(m => m[1].split('+').map(x => (PRODUITS[x] || {}).nom || x));
    let k = 0;
    for (const a of c.articles) {
      if (a.type === 'coffret' && coffrets[k]) { a.modeles = coffrets[k++]; a.detail = a.modeles.join(' · '); }
      if (a.type === 'sur-mesure' && !a.detail) a.detail = c.surMesure;
    }
    const liv = s.shipping_details || {};
    const pi = s.payment_intent && typeof s.payment_intent === 'object' ? s.payment_intent : null;
    const bt = pi && pi.latest_charge && typeof pi.latest_charge === 'object' ? pi.latest_charge.balance_transaction : null;
    const n = t => c.articles.filter(a => a.type === t).reduce((x, a) => x + a.q, 0);
    return { ...c, mainPropre: (s.metadata || {}).livraison === 'main propre', pays: (liv.address || {}).country || '', livraison: (s.shipping_cost && s.shipping_cost.amount_total) || 0,
      frais: bt && typeof bt === 'object' ? bt.fee || 0 : 0,
      nb: { carreaux: n('carreau') + 3 * n('coffret') + n('sur-mesure'), coffrets: n('coffret'), surMesure: n('sur-mesure'), chevalets: n('accessoire'), cartes: n('carte') },
      colis: c.adresse.length > 0 && c.articles.some(a => a.type !== 'carte') };
  });
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  // GET accepté uniquement pour renvoyer un récap de commande à K-Reau (lien direct, protégé par le code)
  const recapGet = req.method === 'GET' && req.query && ['recap', 'avis'].includes(req.query.action);
  if (req.method !== 'POST' && !recapGet) { res.setHeader('Allow', 'POST'); return res.status(405).json({ erreur: 'Méthode non autorisée' }); }
  if (!recapGet && !origineAutorisee(req)) return res.status(403).json({ erreur: 'Requête refusée' });
  if (!process.env.KREAU_GESTION_CODE) return res.status(503).json({ erreur: 'Espace de gestion non configuré' });
  if (bloque(req)) return res.status(429).json({ erreur: 'Trop de tentatives, réessayez dans 15 minutes' });
  let d = recapGet ? { ...req.query } : req.body;
  if (typeof d === 'string') { try { d = JSON.parse(d); } catch { d = {}; } }
  d = d && typeof d === 'object' ? d : {};
  if (!codeOk(d.code)) { echec(req); return res.status(401).json({ erreur: 'Code incorrect' }); }

  try {
    if (d.action === 'maj') {
      const id = String(d.session_id || '');
      if (!/^cs_(live|test)_[A-Za-z0-9]+$/.test(id)) return res.status(400).json({ erreur: 'Commande inconnue' });
      const statut = STATUTS.includes(d.statut) ? d.statut : 'a-faire';
      await base('commande_maj', { session_id: id, statut, suivi: String(d.suivi || '').slice(0, 120), note: String(d.note || '').slice(0, 1000) });
      return res.status(200).json({ ok: true });
    }
    // Ventes en boutiques partenaires (dépôt-vente…) : saisies à la main depuis /gestion
    if (d.action === 'boutiques') return res.status(200).json(await base('boutiques_tout', {}));
    if (d.action === 'boutique') {
      const b = d.boutique || {}; if (!String(b.nom || '').trim()) return res.status(400).json({ erreur: 'Nom de la boutique obligatoire' });
      const prix = String(b.prix_depot ?? '').replace(',', '.');
      await base('boutique_enregistrer', { ...b, nom: String(b.nom).trim(), prix_depot: isFinite(parseFloat(prix)) ? String(parseFloat(prix)) : '' });
      return res.status(200).json(await base('boutiques_tout', {}));
    }
    if (d.action === 'vente_boutique') {
      const v = d.vente || {}, q = parseInt(v.quantite, 10), m = Math.round(parseFloat(String(v.montant).replace(',', '.')) * 100);
      if (!v.boutique_id || !/^\d{4}-\d{2}-\d{2}$/.test(String(v.jour || '')) || !(q > 0) || !(m >= 0)) return res.status(400).json({ erreur: 'Vente incomplète' });
      await base('vente_boutique_ajout', { boutique_id: String(v.boutique_id), jour: v.jour, quantite: q, montant_centimes: m, modeles: String(v.modeles || ''), note: String(v.note || '') });
      return res.status(200).json(await base('boutiques_tout', {}));
    }
    if (d.action === 'vente_boutique_suppr') {
      await base('vente_boutique_suppr', { id: String(parseInt(d.id, 10)) });
      return res.status(200).json(await base('boutiques_tout', {}));
    }
    if (d.action === 'ca') {   // chiffre d'affaires de l'année en cours et de la même période l'an dernier (montants payés, port compris)
      const an = new Date().getFullYear(), maint = Math.floor(Date.now() / 1000);
      const fenetre = async (de, a) => {
        const out = []; let apres;
        for (let i = 0; i < 20; i++) {
          const p = { limit: 100, status: 'complete', created: { gte: de, lte: a } }; if (apres) p.starting_after = apres;
          const r = await stripe('GET', 'checkout/sessions', p);
          out.push(...r.data.filter(payee).map(x => ({ id: x.id, t: x.created * 1000, total: x.amount_total || 0 })));
          if (!r.has_more || !r.data.length) break; apres = r.data[r.data.length - 1].id;
        }
        return out;
      };
      const debut = y => Math.floor(Date.UTC(y, 0, 1) / 1000) - 8 * 86400;   // marge : une semaine peut commencer en décembre
      const [actuel, n1] = await Promise.all([fenetre(debut(an), maint), fenetre(debut(an - 1), maint - 365 * 86400 + 2 * 86400)]);
      return res.status(200).json({ actuel, n1 });
    }
    if (d.action === 'avis') {   // demande d'avis envoyée tout de suite (commande remise en main propre, ou livrée plus tôt que prévu)
      let s; const id = String(d.session_id || '');
      if (/^cs_(live|test)_[A-Za-z0-9]+$/.test(id)) s = await stripe('GET', `checkout/sessions/${id}`);
      else {
        const q = String(d.recherche || '').trim().toLowerCase(); if (q.length < 3) return res.status(400).json({ erreur: 'Commande inconnue' });
        const r = await stripe('GET', 'checkout/sessions', { limit: 100, status: 'complete', created: { gte: Math.floor(Date.now() / 1000) - 60 * 86400 } });
        s = r.data.filter(payee).find(x => JSON.stringify([x.customer_details, x.shipping_details]).toLowerCase().includes(q));
      }
      if (!s || !payee(s)) return res.status(404).json({ erreur: 'Commande introuvable' });
      const email = s.customer_details && s.customer_details.email; if (!email) return res.status(400).json({ erreur: 'Pas d’e-mail client' });
      const r = await base('envoi_reserver', { type: 'avis', ref: s.id, email });
      if (!r.reserve) return res.status(200).json({ ok: false, deja: true, erreur: 'Demande d’avis déjà envoyée pour cette commande' });
      const { mailAvis } = require('./cron'); const { envoyerClient } = require('./_commun');
      const en = (s.metadata || {}).lang === 'en';
      const ok = await envoyerClient(email, en ? 'How do you like your K-Reau tile?' : 'Alors, ce carreau K-Reau ?', mailAvis(s, en, { enMain: d.main !== '0' && d.main !== false }));
      if (!ok) { try { await base('envoi_annuler', { type: 'avis', ref: s.id }); } catch {} }
      return res.status(ok ? 200 : 502).json({ ok, email, commande: s.id.slice(-8).toUpperCase() });
    }
    if (d.action === 'recap') {   // renvoie à K-Reau l'e-mail « Nouvelle commande » (avec le détail des coffrets)
      let s;
      const id = String(d.session_id || '');
      if (/^cs_(live|test)_[A-Za-z0-9]+$/.test(id)) s = await stripe('GET', `checkout/sessions/${id}`, { 'expand[]': 'line_items' });
      else {
        const q = String(d.recherche || '').trim().toLowerCase(); if (q.length < 3) return res.status(400).json({ erreur: 'Commande inconnue' });
        const r = await stripe('GET', 'checkout/sessions', { limit: 100, status: 'complete', created: { gte: Math.floor(Date.now() / 1000) - 60 * 86400 }, expand: ['data.line_items'] });
        s = r.data.filter(payee).find(x => JSON.stringify([x.customer_details, x.shipping_details]).toLowerCase().includes(q));
      }
      if (!s || !payee(s)) return res.status(404).json({ erreur: 'Commande introuvable' });
      const { htmlCommande, codesRemises } = require('./commande');
      if (!(s.metadata || {}).code && s.total_details && s.total_details.amount_discount) s.metadata = { ...(s.metadata || {}), remises: await codesRemises(s) };
      const { envoyerMail, euros } = require('./_commun');
      const ok = await envoyerMail(`K-Reau · Récap commande ${euros(s.amount_total)} · ${(s.customer_details && (s.customer_details.name || s.customer_details.email)) || ''}`, htmlCommande(s, { recap: true }), s.customer_details && s.customer_details.email);
      return res.status(ok ? 200 : 502).json({ ok, commande: s.id.slice(-8).toUpperCase() });
    }
    if (d.action === 'seo') {   // rapports hebdomadaires de l'agent SEO (fichier api/_seo-rapports.json, mis à jour par l'agent)
      let rapports = [];
      try { rapports = require('./_seo-rapports.json'); } catch (e) { console.error('gestion seo', e.message); }
      rapports = (Array.isArray(rapports) ? rapports : []).slice().sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 26);
      let visibilite = [];   // chiffres bruts de chaque semaine (api/_seo-visibilite.json), la note est calculée dans la page
      try { visibilite = require('./_seo-visibilite.json'); } catch (e) { console.error('gestion visibilite', e.message); }
      visibilite = (Array.isArray(visibilite) ? visibilite : []).slice().sort((a, b) => String(a.semaine).localeCompare(String(b.semaine))).slice(-26);
      let audit = null, roadmap = null;   // audit de l'écosystème (scripts/audit-seo.js) et plan de production noté
      try { audit = require('./_seo-audit.json'); } catch (e) {}
      try { roadmap = require('./_seo-roadmap.json'); } catch (e) {}
      return res.status(200).json({ rapports, visibilite, audit, roadmap });
    }
    if (d.action === 'abonnes') {   // liste des inscrits à la newsletter (page Gestion uniquement, derrière le code)
      const liste = await base('abonnes_detail', {});
      return res.status(200).json({ abonnes: liste || [] });
    }
    if (d.action === 'couts') {
      if (d.valeur && typeof d.valeur === 'object') {
        const v = {}; for (const k of ['carreau', 'chevalet', 'coffret', 'emballage', 'envoiFrance', 'envoiEtranger', 'urssaf', 'surMesure']) { const x = parseFloat(String(d.valeur[k] ?? '').replace(',', '.')); if (isFinite(x) && x >= 0 && x < 1000) v[k] = Math.round(x * 100) / 100; }
        await base('reglages_maj', { cle: 'couts', valeur: v });
        return res.status(200).json({ couts: v });
      }
      return res.status(200).json({ couts: await base('reglages_lire', { cle: 'couts' }) });
    }
    const jours = Math.max(7, Math.min(400, parseInt(d.jours, 10) || 90));
    const cmds = await commandes(jours);
    let suivis = {};
    try { suivis = cmds.length ? await base('commandes_statuts', { ids: cmds.map(c => c.id) }) : {}; } catch (e) { console.error('gestion base', e.message); }
    let couts = {};
    try { couts = await base('reglages_lire', { cle: 'couts' }); } catch (e) { console.error('gestion couts', e.message); }
    let abonnes = null;
    try { abonnes = await base('abonnes_stats', {}); } catch (e) { console.error('gestion abonnes', e.message); }
    let parcours = [];
    try { parcours = await base('parcours_stats', { jours: 31 }); } catch (e) { console.error('gestion parcours', e.message); }
    let durees = [];
    try { durees = await base('durees_stats', { jours: 31 }); } catch (e) { console.error('gestion durées', e.message); }
    let parcoursProduits = [];
    try { parcoursProduits = (await base('parcours_produits_stats', { jours: 31 }) || []).map(x => ({ ...x, nom: (PRODUITS[x.slug] || {}).nom || ({ coffret: 'Coffret de 3', 'sur-mesure': 'Carreau sur mesure', chevalet: 'Chevalet', 'carte-cadeau': 'Carte cadeau' })[x.slug] || x.slug })); } catch (e) { console.error('gestion parcours produits', e.message); }
    return res.status(200).json({ couts, abonnes, parcours, parcoursProduits, durees, commandes: cmds.map(c => ({ ...c, suivi: suivis[c.id] || { statut: 'a-faire', suivi: '', note: '' } })) });
  } catch (e) {
    console.error('gestion', e.message);
    return res.status(502).json({ erreur: 'Service indisponible pour le moment' });
  }
};
