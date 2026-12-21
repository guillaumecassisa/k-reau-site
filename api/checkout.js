// Création d'une session de paiement Stripe Checkout à partir du panier.
// Le navigateur n'envoie que des choix (modèles, quantités, textes) ; les prix sont fixés côté serveur.
const { PRIX, PRODUITS, prixCarreau, prixCoffret, stripe, euros, texte, origineAutorisee, tropDeRequetes, ORIGINE_SITE, base } = require('./_commun');
// Codes « carreaux offerts » : listés dans la variable Vercel KREAU_CODES_CARREAUX (séparés par des virgules).
// Ils offrent un carreau à l'unité et un accessoire (chevalet) du panier, ainsi que la livraison ; pas les coffrets, le sur mesure ni les cartes cadeaux.
// Utilisables une seule fois : le code est marqué comme utilisé en base au paiement de la commande (api/commande.js).
const codesCarreaux = () => String(process.env.KREAU_CODES_CARREAUX || '').toUpperCase().split(',').map(x => x.trim()).filter(Boolean);
// Pays européens livrés (hors France) au tarif Europe
// Codes « commande offerte » : listés dans les variables Vercel KREAU_CODES_OFFERTS et KREAU_CODES_OFFERTS_2 (séparés par des virgules).
// Chacun devient à sa première utilisation un code Stripe à 100 %, utilisable une seule fois ; la livraison est alors offerte aussi.
const COUPON_OFFERT = 'COMMANDE-OFFERTE-100';
async function codePromo(code) {
  const liste = await stripe('GET', 'promotion_codes', { code, limit: 1 });
  let p = liste.data && liste.data[0];
  const offerts = [process.env.KREAU_CODES_OFFERTS, process.env.KREAU_CODES_OFFERTS_2].filter(Boolean).join(',').toUpperCase().split(',').map(x => x.trim()).filter(Boolean);
  if (!p && offerts.includes(code)) {
    try { await stripe('GET', `coupons/${COUPON_OFFERT}`); }
    catch (e) { if (e.statut !== 404) throw e; await stripe('POST', 'coupons', { id: COUPON_OFFERT, percent_off: 100, duration: 'once', name: 'Commande offerte' }); }
    p = await stripe('POST', 'promotion_codes', { coupon: COUPON_OFFERT, code, max_redemptions: 1, metadata: { offert: '1' } });
  }
  return p || null;
}

// Black Friday : -25 % sur tous les produits (hors cartes cadeaux) du 15 au 27 novembre 2026 inclus, heure de Paris.
// Sans autre code ni carte cadeau dans le panier, le code Stripe BLACKFRIDAY25 est appliqué automatiquement ;
// sinon (une seule remise possible par paiement Stripe), les 25 % sont déduits directement du prix des produits.
const BF = { code: 'BLACKFRIDAY25', coupon: 'BLACK-FRIDAY-2026', pct: 25, nom: 'Cyber Monday',
  debut: Date.parse('2026-11-30T00:00:00+01:00'), fin: Date.parse('2026-12-01T00:00:00+01:00') };   // Cyber Monday 30/11 (Black Friday 15→27/11 terminé)
const bfActif = () => Date.now() >= BF.debut && Date.now() < BF.fin;
async function codeBlackFriday() {
  let p = await codePromo(BF.code);
  if (p) return p;
  try { await stripe('GET', `coupons/${BF.coupon}`); }
  catch (e) { if (e.statut !== 404) throw e;
    await stripe('POST', 'coupons', { id: BF.coupon, percent_off: BF.pct, duration: 'once', name: 'Black Friday -25 %', redeem_by: Math.floor(BF.fin / 1000) }); }
  return stripe('POST', 'promotion_codes', { coupon: BF.coupon, code: BF.code, expires_at: Math.floor(BF.fin / 1000), metadata: { black_friday: '1' } });
}

const PAYS_EUROPE = ['DE','AT','BE','BG','CY','HR','DK','ES','EE','FI','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','CZ','RO','SK','SI','SE',
  'MC','AD','CH','GB','NO','IS','LI','SM','VA'];

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ erreur: 'Méthode non autorisée' }); }
  if (!origineAutorisee(req)) return res.status(403).json({ erreur: 'Requête refusée' });
  if (tropDeRequetes(req, 20, 10 * 60 * 1000)) return res.status(429).json({ erreur: 'Trop de tentatives, réessayez dans quelques minutes' });
  if (process.env.BOUTIQUE_OUVERTE !== 'true') return res.status(503).json({ erreur: 'Les commandes ne sont pas encore ouvertes' });
  if (!process.env.STRIPE_SECRET_KEY) return res.status(503).json({ erreur: 'Paiement non configuré' });

  let corps = req.body;
  if (typeof corps === 'string') { try { corps = JSON.parse(corps); } catch { corps = {}; } }
  const lignes = Array.isArray(corps && corps.lignes) ? corps.lignes.slice(0, 30) : [];
  const q = l => Math.max(1, Math.min(20, parseInt(l.q, 10) || 1));
  const hote = String(req.headers['x-forwarded-host'] || req.headers.host || '');
  const origine = /^(www\.)?k-reau\.fr$/.test(hote) || /^k-reau-[a-z0-9-]+\.vercel\.app$/.test(hote) ? `https://${hote}` : ORIGINE_SITE;
  const image = slug => `${origine}/${PRODUITS[slug].image_principale.replace(/^\//, '')}`;

  const items = []; const resume = []; const cartes = []; let physique = 0; let surMesure = 0; const smDetails = [];
  for (const l of lignes) {
    const type = l.type || 'carreau';
    const petit = l.taille === '10';   // format 10 × 10 cm (le 15 × 15 cm reste le format par défaut)
    const T10 = petit ? ' · 10 × 10 cm' : '';
    if (type === 'carreau' && PRODUITS[l.slug]) {
      const pu = prixCarreau(l.slug) - (petit ? PRIX.reduction10 : 0);
      // couleur du dessin au choix pour certains modèles (champ couleurs du catalogue) ; bleu par défaut
      const ENCRES = { bleu: 'Bleu Méditerranée', noir: 'Noir', terracotta: 'Terracotta', olive: 'Vert olive', bordeaux: 'Bordeaux', lavande: 'Lavande' };
      const enc = PRODUITS[l.slug].couleurs ? ' · dessin ' + (ENCRES[l.couleur] || ENCRES.bleu) : '';
      items.push({ quantity: q(l), price_data: { currency: 'eur', unit_amount: pu, product_data: { name: `Carreau K-Reau · ${PRODUITS[l.slug].nom}${T10}${enc}`, images: [image(l.slug)] } } });
      physique += pu * q(l); resume.push(`${l.slug}${petit ? '@10' : ''}x${q(l)}`);
    } else if (type === 'coffret' && Array.isArray(l.slugs) && l.slugs.length === 3 && l.slugs.every(s => PRODUITS[s])) {
      const noms = l.slugs.map(s => PRODUITS[s].nom);
      const pc = petit ? PRIX.coffret10 : prixCoffret(l.slugs);
      items.push({ quantity: q(l), price_data: { currency: 'eur', unit_amount: pc, product_data: {
        name: `Coffret 3 carreaux K-Reau${l.nom ? ' · ' + texte(l.nom, 40) : ''}${T10}`, description: noms.join(' · '), images: l.slugs.map(image) } } });
      physique += pc * q(l); resume.push(`coffret(${l.slugs.join('+')})x${q(l)}${petit ? '@10' : ''}`);
    } else if (type === 'sur-mesure') {   // le nom en calligraphie est facultatif
      surMesure++;
      const style = { trait: 'Dessin au trait', photo: 'Photo originale', aquarelle: 'Aquarelle', carte: 'Carte du lieu de rencontre', libre: 'Création libre (fichier prêt à imprimer)' }[l.style] || 'Dessin au trait';
      const police = { calligraphie: 'Calligraphie', elegante: 'Élégante', capitales: 'Capitales', moderne: 'Moderne' }[l.police] || 'Calligraphie';
      const desc = `Style : ${style} · ${texte(l.texte, 40) ? `Texte : « ${texte(l.texte, 40)} » (police ${police})` : 'Sans nom'}${l.lieu ? ' · Lieu : ' + texte(l.lieu, 120) : ''}${l.details ? ' · ' + texte(l.details, 300) : ''}${l.photo ? ' · Photo : ' + texte(l.photo, 200) : ''}`;
      const libre = l.style === 'libre', dessin = libre && l.dessin === true;   // avec un lieu dessiné par K-Reau : prix du sur mesure
      const ps = libre && !dessin ? (petit ? PRIX.creation10 : PRIX.creation) : petit ? PRIX.surMesure10 : PRIX.surMesure;
      items.push({ quantity: q(l), price_data: { currency: 'eur', unit_amount: ps, product_data: { name: `Carreau K-Reau sur mesure${dessin ? ' · avec dessin K-Reau' : libre ? ' · création libre' : ''}${T10}`, description: desc.slice(0, 480) } } });
      physique += ps * q(l); resume.push(`sur-mesure(${texte(l.texte, 40) || 'sans nom'})x${q(l)}`);
      smDetails.push(desc);
    } else if (type === 'attache') {
      items.push({ quantity: q(l), price_data: { currency: 'eur', unit_amount: PRIX.attache, product_data: { name: 'Attache murale adhésive', description: 'À coller au dos du carreau, pour l’accrocher sans percer' } } });
      physique += PRIX.attache * q(l); resume.push(`attache x${q(l)}`);
    } else if (type === 'chevalet') {
      items.push({ quantity: q(l), price_data: { currency: 'eur', unit_amount: PRIX.chevalet, product_data: { name: 'Chevalet trépied en bois brut', description: 'Support pour carreau · L 8 × H 15 cm' } } });
      physique += PRIX.chevalet * q(l); resume.push(`chevalet x${q(l)}`);
    } else if (type === 'carte' && PRIX.cartes.includes(parseInt(l.montant, 10))) {
      const m = parseInt(l.montant, 10);
      items.push({ quantity: q(l), price_data: { currency: 'eur', unit_amount: m, product_data: { name: `Carte cadeau K-Reau ${euros(m)}`, description: 'Code envoyé après le paiement, valable 12 mois sur k-reau.fr' } } });
      for (let i = 0; i < q(l); i++) cartes.push(m);
      resume.push(`carte${m / 100}x${q(l)}`);
    }
  }
  if (!items.length) return res.status(400).json({ erreur: 'Panier vide' });

  // Code saisi sur le site (facultatif) : vérifié ici ; sinon, les codes restent saisissables sur la page Stripe
  let code = String(corps.code || '').trim().toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 40);
  const bf = bfActif();
  if (bf && code === BF.code) code = '';   // le code Black Friday est de toute façon appliqué automatiquement
  let promo = null, offert = false, bfAuto = false, codeCarreaux = '';
  if (bf) {
    // -25 % appliqué directement sur le prix des produits : les frais de port ne sont jamais remisés
    if (!bfAuto) {
      // remise directement sur le prix des produits : laisse la place à une carte cadeau ou un autre code, et épargne les cartes cadeaux
      for (const it of items) {
        const nom = it.price_data.product_data.name;
        if (/^Carte cadeau/.test(nom)) continue;
        const ua = it.price_data.unit_amount; it.price_data.unit_amount = ua - Math.round(ua * BF.pct / 100);
        if (/^Carreau K-Reau · |^Chevalet|^Attache/.test(nom)) it.price_data.product_data.description = `Prix ${BF.nom} -25 %`;
      }
    }
  }
  let carreauxOfferts = 0;   // montant des carreaux à l'unité offerts par un code « carreaux »
  if (code && codesCarreaux().includes(code)) {
    let deja = false;
    try { deja = (await base('envoi_existe', { type: 'code_carreaux', ref: code })).existe; } catch (e) { console.error('Code carreaux', e.message); return res.status(502).json({ erreur: 'Le code n’a pas pu être vérifié' }); }
    if (deja) return res.status(400).json({ erreur: corps.lang === 'en' ? 'This code has already been used or has expired' : 'Ce code a déjà été utilisé ou a expiré' });
    // un seul carreau à l'unité (le plus cher du panier) et un seul accessoire (chevalet)
    const plusCher = re => Math.max(0, ...items.filter(it => re.test(it.price_data.product_data.name)).map(it => it.price_data.unit_amount));
    carreauxOfferts = plusCher(/^Carreau K-Reau · /) + plusCher(/^Chevalet|^Attache/);
    if (!carreauxOfferts) return res.status(400).json({ erreur: corps.lang === 'en' ? 'This code applies to one single tile and one accessory: add a tile to your basket' : 'Ce code s’applique à un carreau à l’unité et un accessoire (pas aux coffrets) : ajoutez un carreau à votre panier' });
    codeCarreaux = code; code = '';
  }
  if (code) {
    try { promo = await codePromo(code); } catch (e) { console.error('Code promo', e.message); return res.status(502).json({ erreur: 'Le code n’a pas pu être vérifié' }); }
    if (!promo) return res.status(400).json({ erreur: corps.lang === 'en' ? 'Unknown code' : 'Code inconnu' });
    if (!promo.active) return res.status(400).json({ erreur: corps.lang === 'en' ? 'This code has already been used or has expired' : 'Ce code a déjà été utilisé ou a expiré' });
    const cp = promo.coupon || (promo.promotion && promo.promotion.coupon) || {};
    offert = (promo.metadata && promo.metadata.offert === '1') || (typeof cp === 'object' && cp.id === COUPON_OFFERT);
  }

  const message = texte(corps.message, 250);
  const en = corps.lang === 'en';
  const params = {
    mode: 'payment', locale: en ? 'en' : 'fr',
    success_url: `${origine}${en ? '/en' : ''}/merci?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origine}${en ? '/en' : ''}/panier`,
    billing_address_collection: 'auto',
    allow_promotion_codes: 'true',         // saisie des codes de cartes cadeaux sur la page de paiement
    line_items: items,
    metadata: {
      panier: resume.join(',').slice(0, 490),
      cartes: cartes.join(','),
      sur_mesure: String(surMesure),
      sur_mesure_details: smDetails.join(' ‖ ').slice(0, 490),
      message_cadeau: message,
      lang: en ? 'en' : 'fr',
      newsletter: corps.newsletter === true ? '1' : '',
      black_friday: bf ? (bfAuto ? 'code' : 'prix') : ''
    },
    // relance si le paiement est abandonné (uniquement avec l'accord du client, case proposée par Stripe)
    consent_collection: { promotions: 'auto' },
    after_expiration: { recovery: { enabled: 'true', allow_promotion_codes: 'true' } },
    payment_intent_data: { description: `K-Reau · ${resume.join(', ')}`.slice(0, 990), metadata: { message_cadeau: message } }
  };
  // Livraison uniquement s'il y a un objet à expédier ; offerte dès le seuil (cartes cadeaux exclues du calcul)
  const mainPropre = physique > 0 && corps.destination === 'MAIN';
  if (mainPropre) {   // remise en main propre, convenue au préalable avec K-Reau : ni adresse ni frais de port
    params.phone_number_collection = { enabled: 'true' };
    params.metadata.livraison = 'main propre';
  } else if (physique > 0) {
    params.phone_number_collection = { enabled: 'true' };
    const dest = ['EU', 'CA'].includes(corps.destination) ? corps.destination : 'FR'; // pas de livraison aux États-Unis
    params.shipping_address_collection = { allowed_countries: dest === 'EU' ? PAYS_EUROPE : dest === 'CA' ? ['CA'] : ['FR'] };
    const frais = parseInt(process.env.FRAIS_LIVRAISON_CENTIMES || '', 10);
    const seuil = parseInt(process.env.SEUIL_LIVRAISON_GRATUITE_CENTIMES || '', 10);
    if (dest === 'CA') {
      params.shipping_options = [{ shipping_rate_data: { type: 'fixed_amount', display_name: en ? 'Shipping to Canada' : 'Livraison Canada',
        fixed_amount: { amount: parseInt(process.env.FRAIS_CANADA_CENTIMES || '3699', 10), currency: 'eur' },
        delivery_estimate: { minimum: { unit: 'business_day', value: 10 }, maximum: { unit: 'business_day', value: 20 } } } }];
    } else if (dest === 'EU') {
      params.shipping_options = [{ shipping_rate_data: { type: 'fixed_amount', display_name: en ? 'Shipping to Europe' : 'Livraison Europe',
        fixed_amount: { amount: parseInt(process.env.FRAIS_EUROPE_CENTIMES || '1650', 10), currency: 'eur' },
        delivery_estimate: { minimum: { unit: 'business_day', value: 8 }, maximum: { unit: 'business_day', value: 14 } } } }];
    } else if (frais >= 0) {
      const offerte = seuil > 0 && physique >= seuil;
      params.shipping_options = [{ shipping_rate_data: { type: 'fixed_amount',
        display_name: offerte ? (en ? 'Free shipping in France' : 'Livraison France offerte') : (en ? 'Shipping in France' : (process.env.LIBELLE_LIVRAISON || 'Livraison')),
        fixed_amount: { amount: offerte ? 0 : frais, currency: 'eur' } } }];
    }
  }
  if (carreauxOfferts) {   // remise du montant exact des carreaux, via un bon Stripe créé pour ce seul paiement
    const bon = await stripe('POST', 'coupons', { amount_off: carreauxOfferts, currency: 'eur', duration: 'once', max_redemptions: 1,
      redeem_by: Math.floor(Date.now() / 1000) + 2 * 86400, name: en ? 'One tile and one accessory offered' : 'Un carreau et un accessoire offerts' });
    params.discounts = [{ coupon: bon.id }];
    delete params.allow_promotion_codes;
    params.after_expiration = { recovery: { enabled: 'true' } };
    params.metadata.code = `${codeCarreaux} (1 carreau + 1 accessoire offerts)`;
    params.metadata.code_carreaux = codeCarreaux;
    if (params.shipping_options) params.shipping_options.forEach(o => {
      o.shipping_rate_data.fixed_amount.amount = 0;
      o.shipping_rate_data.display_name = en ? 'Free shipping (gift)' : 'Livraison offerte';
    });
  }
  if (promo) {
    params.discounts = [{ promotion_code: promo.id }];
    delete params.allow_promotion_codes;
    params.after_expiration = { recovery: { enabled: 'true' } };
    params.metadata.code = bfAuto ? `${BF.code} (automatique)` : code + (offert ? ' (offert)' : '');
    if (offert && params.shipping_options) params.shipping_options.forEach(o => {
      o.shipping_rate_data.fixed_amount.amount = 0;
      o.shipping_rate_data.display_name = en ? 'Free shipping (gift order)' : 'Livraison offerte';
    });
  }
  { const txt = [];
    if (mainPropre) txt.push(en ? 'Hand delivery: no shipping costs. We will contact you to arrange the handover.' : 'Remise en main propre : aucun frais de port. Nous vous contactons pour convenir de la remise.');
    if (message) txt.push(en ? `Your gift message will be printed on the card in the box: “${message.slice(0, 200)}”` : `Votre message cadeau sera imprimé sur la carte du coffret : « ${message.slice(0, 200)} »`);
    if (txt.length) params.custom_text = { submit: { message: txt.join(' ').slice(0, 1200) } }; }

  try {
    let s;
    try { s = await stripe('POST', 'checkout/sessions', params); }
    catch (e) {
      // si le compte Stripe refuse l'option de relance, on paie quand même sans elle
      if (!/consent|after_expiration|recovery|promotions/i.test(e.message)) throw e;
      console.warn('Stripe relance désactivée :', e.message);
      delete params.consent_collection; delete params.after_expiration;
      s = await stripe('POST', 'checkout/sessions', params);
    }
    return res.status(200).json({ url: s.url });
  } catch (e) {
    console.error('Stripe', e.message);
    if (promo && /minimum|promotion|coupon|discount/i.test(e.message)) return res.status(400).json({ erreur: en ? 'This code cannot be used with this basket' : 'Ce code ne peut pas être utilisé avec ce panier' });
    return res.status(502).json({ erreur: 'Le paiement n’a pas pu être préparé' });
  }
};
