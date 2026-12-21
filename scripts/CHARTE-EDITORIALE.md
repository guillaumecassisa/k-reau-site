# Charte éditoriale et SEO de K-Reau

Fichier de travail (non publié sur le site : le dossier scripts/ est exclu du déploiement).
Elle s'applique à tout contenu créé ou réécrit : guides, pages idées cadeaux, collections, fiches produits.

## Voix de la marque
- K-Reau, « carreaux d'ici » : des lieux qui comptent, dessinés au trait et imprimés sur céramique à Mallemort (Provence).
- Ton chaleureux, simple, précis ; vouvoiement ; pas de superlatifs creux ni de jargon marketing.
- Ne jamais écrire « dessiné à la main », ni le mot « copeaux ». Aucune marque ou artiste tiers.
- Faits sur les lieux : uniquement vérifiés (a_propos du catalogue ou sources officielles).
- Aucun faux avis, aucun témoignage inventé, aucune note fictive.
- Contact : uniquement contact@k-reau.fr et le formulaire.

## Prix à citer (ne jamais en inventer)
Carreau 15 × 15 cm 19,90 € (couleur 21,90 €) ; 10 × 10 cm 15,90 € (couleur 17,90 €). Coffret de 3 : 54,90 € (42,90 € en 10 × 10).
Sur mesure 34,90 € (30,90 €). Créations 24,90 € (20,90 €). Chevalet +2,90 €, attache +2 €. Carte cadeau 25 à 100 €.
Livraison 7,90 €, offerte dès 50 € ; remise en main propre possible après accord.

## Design
Le design ne change jamais (couleurs, polices, composants) : seuls les textes, balises, données structurées et liens évoluent.

## Une page = une intention = un mot-clé principal (zéro cannibalisation)
- Pages idées cadeaux (/idees-cadeaux/…) = intention d'achat : titre qui commence par le produit (« Carreau … personnalisé », « Plaque … »).
- Guides (/guides/…) = intention d'information : « Idées cadeau … », « Que ramener de … », « Comment … ».
- Avant d'écrire, lire api/_seo-audit.json (section cannibalisation) et la liste des guides : si une page vise déjà le mot-clé, l'enrichir au lieu d'en créer une autre.
- Title ≤ 60 caractères (le site retire « | K-Reau » au-delà de 65), meta description 120 à 158 caractères, un seul H1.

## Maillage interne (obligatoire pour chaque guide)
- 5 à 10 liens vers des fiches produits existantes (PL), 1 lien vers la collection du silo (CL).
- 1 lien vers la page de vente correspondante (sur mesure, coffrets, page idées cadeaux de l'occasion).
- 1 lien vers un guide voisin du même silo.
- Champs produits, motCle et faq (3 questions) renseignés.
- Aucune page orpheline : toute nouvelle page reçoit au moins 2 liens depuis des pages existantes du même silo.

## Silos
Marseille · Côte Bleue · Provence et Luberon · Côte d'Azur et Var · Montagnes et Alpes · Châteaux · Cadeau personnalisé · Occasions · Entreprise.
Priorité aux silos signalés « faible » ou « manquant » dans l'audit.

## Plan de production
api/_seo-roadmap.json : actions à 7, 30, 60, 90 et 180 jours.
Score = volume mensuel × intention (transactionnel 1 ; commercial 0,8 ; informationnel 0,5) × (100 − difficulté) / 1000.
Chaque semaine : marquer les actions faites (« fait »), ajouter les nouvelles opportunités mesurées dans Semrush, recalculer les scores.
Les saisons s'anticipent de 4 à 6 semaines (Saint-Valentin, fête des grands-mères, fête des mères, fête des pères, été, rentrée, Noël).
