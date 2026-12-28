# Blog eric.swiss — ligne éditoriale et procédure quotidienne

## Rythme

- **Un article publié par jour.**
- Chaque matin à 8 h (heure de Tbilissi), Claude soumet à Eric **trois sujets**, un par rubrique, en recommandant celui du jour. Le but est d'alterner les rubriques.
- Eric valide un sujet, ou plusieurs, en le modifiant au besoin. L'article est alors rédigé puis programmé pour **le surlendemain** de la soumission (J+2).
- Si plusieurs articles tombent le même jour, les suivants sont décalés aux jours libres d'après.

## Rubriques (champ `category`)

| Valeur | Rubrique | Ligne |
|---|---|---|
| `immobilier` | Immobilier | Marchés immobiliers (Géorgie d'abord, puis EAU et Bali), fiscalité, financement, projets. **Source principale : le blog FFI** (https://www.francefinance.ae/blog, articles sous `/articles-blog/...`). Choisir un article FFI récent, pas encore repris sur eric.swiss, et le **réécrire entièrement** avec la voix et l'angle d'Eric, sans copier de phrases. Lien vers l'article FFI dans le champ `source`. |
| `geopolitique` | Géopolitique | Un regard **qui se distancie de la vision mainstream européenne** : la lecture du Caucase, du Golfe, de l'Asie, de la Turquie ou du Sud global sur l'actualité, vue de Tbilissi. On questionne le consensus européen avec des faits sourcés. On ne donne jamais un fait inventé ou non vérifié comme acquis, pas de propagande, pas d'attaque personnelle. Le lien avec l'investisseur ou l'entrepreneur doit rester concret. |
| `entrepreneuriat` | Entrepreneuriat | Le vécu d'entrepreneur d'Eric : création et revente de Swiss Auto Glass, Carglass, restructurations, Advisory Board, implantation en Géorgie. Conseils concrets aux dirigeants de PME : stratégie, organisation, développement, performance, mental de compétiteur. |

## Checklist SEO obligatoire avant chaque commit d'article (FR, EN, DE, IT)

1. `seoTitle` présent, **60 caractères au plus**, mot-clé principal au début.
   Requêtes réservées aux pages piliers (règle SEO du 14/12/2026) : un `seoTitle` d'article, ni sa `description` (règle étendue le 28/12/2026), ne commence jamais par « Investir en Géorgie », « Invest in Georgia », « In Georgien investieren / Investieren in Georgien », « Investire in Georgia », ni par « Créer une société en Géorgie » et ses équivalents. Ces requêtes appartiennent aux pages piliers et aux guides ; l'article les cite dans le texte avec un lien vers la page pilier.
2. `description` de **140 à 160 caractères**.
3. `faq` de 3 à 4 questions, réponses tirées de l'article.
4. Premier paragraphe : réponse directe en 2 ou 3 phrases.
5. Dans le corps de l'article (pas seulement en bas de page), un lien vers le guide pilier lié : créer une société, compte bancaire, acheter un appartement, Batumi ou Tbilissi, fiscalité immobilière (`/fr/guides/…`, `/en/guides/…`, `/de/ratgeber/…`, `/it/guide/…`).
6. Corridor médian (règle du 07/12/2026) : pas de nouvel article sur ce thème tant qu'Eric ne le demande pas. Tout article corridor contient un lien vers la page pivot (`/fr/blog/corridor-median-georgie-asie/`, `/en/blog/middle-corridor-georgia-asia/`, `/de/blog/mittlerer-korridor-georgien-asien/`, en IT `/it/blog/corridoio-di-mezzo-asia-centrale-georgia-anaklia/`), son `seoTitle` porte sur son angle propre (sans commencer par « Corridor médian »), et le jour de sa publication il est ajouté à la liste « Mes analyses sur le corridor médian » de la page pivot.
7. Lancer `node scripts/seo-check.mjs` : il doit afficher « articles conformes ». Le même contrôle s'affiche en avertissement à chaque `npm run build`.

## Priorité SEO

Le référencement du site vise deux thèmes : **l'investissement immobilier en Géorgie** et **le conseil d'entreprise et l'implantation en Géorgie**.
- Rubrique immobilier : viser des recherches comme « investir en Géorgie », « immobilier Batumi », « acheter un appartement à Tbilissi », « rendement locatif Géorgie », « fiscalité immobilière Géorgie ».
- Rubrique entrepreneuriat : une fois sur deux au moins, un sujet sur la création ou le développement d'une société en Géorgie (« créer une société en Géorgie », « fiscalité des entreprises en Géorgie », « ouvrir un compte bancaire en Géorgie », « s'implanter en Géorgie depuis la Suisse »).
- Rubrique entrepreneuriat, **rotation Advisory Board** (consigne d'Eric du 2026-11-29) : l'Advisory Board revient régulièrement, au moins un sujet entrepreneuriat sur trois (gouvernance de PME, regard externe, préparation des sessions, choix des experts, etc.). Expression visée : « Advisory Board PME », « conseil consultatif PME suisse ». Lien interne vers `/fr/advisory-board/`. Se baser sur l'offre décrite dans `src/content/pages/fr/board.yaml` (Advisory Board proposé en propre par Eric, entouré de spécialistes choisis selon chaque entreprise ; diagnostic annuel et 4 sessions, CHF 2'000 par mois, une seule entreprise par domaine d'activité, sans limite du nombre total d'entreprises). Depuis le 24/12/2026, Eric ne collabore plus avec The Advisory Board (advisoryboard.ch) : ne jamais citer Patrick Grobéty, The Advisory Board ni advisoryboard.ch, ne pas reprendre le chiffre « 120 entrepreneurs accompagnés ». Les trois catégories (Géorgie, Advisory Board, parcours d'Eric) tournent d'un sujet entrepreneuriat à l'autre.
- Mettre l'expression visée dans le titre, la description, le premier paragraphe et un intertitre, de façon naturelle.
- Ajouter au moins un lien interne vers la page Immobilier (`/fr/investissement-immobilier-georgie/`) ou Conseil (`/fr/conseil-entreprise-georgie/`), selon le sujet.

## Idées SEO à proposer (transmises par l'analyse SEO hebdomadaire)

Sujets tirés de vraies requêtes Google (Search Console), à glisser dans les propositions du matin quand la rubrique s'y prête. Quand un sujet est proposé, le noter dans `blog-journal.md` avec la mention « idée SEO du 07/12 » ; quand il est publié, le retirer de cette liste.

| Rubrique | Sujet (angle) | Mot-clé visé | Requêtes réelles observées |
|---|---|---|---|
| entrepreneuriat | Bank of Georgia ou TBC : quelle banque choisir quand on est non-résident ? Comparatif vécu, particulier et société, avec lien vers le guide compte bancaire. | « Bank of Georgia ou TBC » / « TBC oder Bank of Georgia » | bank of georgia open account (pos. 2,7), tbc bank georgien konto eröffnen |
| entrepreneuriat | Firma in Europa ansiedeln : pourquoi une PME suisse choisit la Géorgie plutôt qu'un site dans l'UE (libre-échange AELE, modèle estonien, coûts). Angle d'abord pensé pour la version DE. | « Firma in Europa ansiedeln » | firma in europa ansiedeln (pos. 34), eine firma ansiedeln |
| immobilier | Effet de levier : financer un appartement en Géorgie depuis la Suisse (20 % d'apport, crédit jusqu'à 20 ans). Ne citer aucun budget minimum. | « Hebeleffekt Immobilien » / « effet de levier immobilier » | hebeleffekt immobilien (pos. 89) |
| immobilier | Calculer le rendement locatif à Batumi, pas à pas avec le simulateur (loyer, taux d'occupation, charges, rendement net). | « rendement locatif Batumi » / « Investitionsrechner Immobilie » | real estate investment simulator (pos. 28), investitionsrechner immobilie (pos. 54) |
| immobilier | Investire a Batumi : guida per gli investitori svizzeri e ticinesi. Angle d'abord pensé pour la version IT. | « investire a Batumi » | investire a batumi (pos. 8), consulenza immobiliare italiani georgia, investimenti immobiliari tbilisi |
| entrepreneuriat | Compte-titres en Géorgie pour un non-résident : comment un investisseur suisse ouvre un compte de courtage (TBC Capital, Galt & Taggart), à distance ou sur place, et ce qu'il peut y détenir. Lien vers le guide compte bancaire. (idée SEO du 14/12) | « compte-titres Géorgie non-résident » / « brokerage account Georgia non-resident » | georgia brokerage account for non-residents (pos. 11), georgia brokerage account for foreigners (pos. 48), open a brokerage account in georgia remotely (pos. 46) |
| entrepreneuriat | Externer Berater oder Advisory Board : ce qu'une PME suisse gagne à remplacer le consultant ponctuel par un regard externe régulier (rotation Advisory Board). Angle d'abord pensé pour la version DE. (idée SEO du 14/12) | « externer Berater KMU » | externer berater kmu (pos. 38), business analyse für kmu (pos. 3), conseil tpe suisse (pos. 84) |
| immobilier | Classe moyenne : pourquoi un bon salaire ne suffit plus à bâtir un patrimoine en Suisse (ni en France), et ce qui le permet encore (le capital qui travaille ; conviction 1). Sujet tiré des vidéos qui ont le mieux marché (revue marketing du 14/12). | « classe moyenne Suisse » / « Mittelstand Schweiz » | Pas encore de requête Search Console ; vidéos : « On est riche à partir de 3 000 euros ? » (Instagram 58 611 vues, 148 partages ; YouTube 1 070 vues, 46 % regardés), « Les Suisses sont-ils vraiment riches ? » (YouTube 1 004 vues, 49 %) |
| immobilier | Batumi ou Antalya : deux villes balnéaires, ce que je compare avant d'investir (accès des étrangers à la propriété, fiscalité des loyers, coût d'achat, demande touristique), et pourquoi je choisis Batumi. Ne citer aucun budget minimum. (idée SEO du 14/12) | « Batumi ou Antalya » / « Batumi vs Antalya real estate » | batumi vs antalya for real estate investment (pos. 10), is batumi a good place to invest (pos. 10) |
| immobilier | Un bien à l'étranger et le fisc suisse : comment la Suisse traite un appartement hors de Suisse (exonération avec réserve de progression, sur le revenu comme sur la fortune), exemples États-Unis et Géorgie, et pourquoi la Géorgie reste simple. Angle d'abord pensé pour EN et FR. (idée SEO du 21/12) | « immobilier à l'étranger impôt Suisse » / « Swiss tax on foreign real estate » | swiss tax on us real estate (pos. 16, 9 impr./7 j) |
| entrepreneuriat | Accompagnement du dirigeant de PME : coach, consultant ou Advisory Board, ce que chacun apporte vraiment et quand passer au regard externe régulier (rotation Advisory Board ; angle différent de l'idée « Externer Berater oder Advisory Board » : comparaison des trois formes d'accompagnement, version FR d'abord). (idée SEO du 21/12) | « accompagnement dirigeant PME » / « KMU Beratung » | accompagnement dirigeant pme (pos. 39), conseil pme (pos. 58), strategieberatung kmu (pos. 17), unternehmensberatung kmu (pos. 23), kmu beratung (pos. 19) |
| immobilier | Héritage et immobilier en Suisse : un bien sur quatre se transmet par héritage (OFS, nouvelle statistique des transactions, 2025 : environ 47 000 héritages et 11 000 donations sur environ 180 000 transferts ; 32 % des maisons individuelles héritées), pourquoi le premier achat d'un actif sans héritage se fait ailleurs (conviction 2 ; jamais de budget minimum). | « héritage immobilier Suisse » / « devenir propriétaire en Suisse » | Sujet tiré des vidéos les plus partagées de la semaine du 12 au 18/12 (TikTok « Ta maison, tu l'as payée » : 88 partages pour 1 000 vues ; YouTube « Abolir l'héritage ? » : 1 265 vues) et du post LinkedIn proposé le 21/12 (ajouté par la revue marketing du 21/12). |
| entrepreneuriat | Transmettre sa PME en Suisse : famille, cadres (MBO) ou repreneur externe, comment choisir la bonne voie et dans quel ordre la préparer. Angle complémentaire de l'article du 22/12 (« rendre son entreprise transmissible ») : ici le choix du repreneur ; lier les deux articles et l'article Advisory Board PME familiale. (idée SEO du 28/12) | « transmission PME » / « Nachfolgelösungen KMU » | transmission pme (pos. 26, 10 impr. en 7 j), transmission d entreprise suisse (pos. 15), unternehmensübergabe (pos. 26), nachfolgelösungen (pos. 25), kmu nachfolge schweiz (pos. 49,5), can ubs help me plan business succession? (pos. 11) |
| immobilier | Acheter à Batumi : ce que vivent vraiment les acheteurs suisses (délais de livraison, gestion locative, premiers loyers), à partir de cas réels de clients FFI, avec leur accord et sans témoignage inventé. Angle d'abord pensé pour la version DE (« Erfahrungen »). Ne citer aucun budget minimum. (idée SEO du 28/12) | « Batumi Immobilien Erfahrungen » | batumi immobilien erfahrungen (pos. 5), konto in georgien erfahrungen (pos. 33), i'm buying an off-plan apartment in batumi. which developers can i trust (pos. 10,3) |

## Style

- Écrit à la première personne (« je ») : Eric, entrepreneur suisse installé à Tbilissi.
- Ton direct, humain et exigeant. Phrases courtes, pas de jargon creux.
- 700 à 1 100 mots, avec 3 à 5 intertitres `##`.
- Chiffres datés et sourcés. Pour l'actualité, rechercher les faits du jour (WebSearch) plutôt que de s'appuyer sur sa mémoire.
- Terminer par une ouverture vers l'action : lien vers le simulateur, la prise de rendez-vous, le conseil stratégique ou l'Advisory Board, selon la rubrique.
- Ne jamais écrire « France Finance » : toujours « FFI ».
- **Toujours positif sur la Géorgie** (consigne d'Eric du 2026-11-29) : ne pas évoquer de points négatifs sur le pays (manifestations, tensions politiques, sanctions ou critiques européennes, risques, concurrence d'autres routes, etc.), sauf autorisation expresse d'Eric pour un article donné. Les faits restent exacts et sourcés : on choisit les angles positifs, on n'invente rien.

## Fichiers

- **Quatre langues** (italien ajouté à la demande d'Eric le 2026-11-29, pour tous les articles à partir de ceux programmés le 30 novembre 2026), une version par langue, reliées par la même `translationKey` :
  - `src/content/blog/fr/<slug-fr>.md`
  - `src/content/blog/en/<slug-en>.md`
  - `src/content/blog/de/<slug-de>.md`
  - `src/content/blog/it/<slug-it>.md`
- Les slugs sont en minuscules, avec des tirets, dans la langue de l'article.
- En-tête :

```yaml
---
title: "…"                # titre affiché (H1), peut être long
seoTitle: "…"             # balise <title> pour Google : 60 caractères maximum, mot-clé principal au début
description: "… (140 à 160 caractères, pour Google)"
date: 2026-11-02          # date de publication prévue (J+2)
translationKey: un-identifiant-commun
category: immobilier      # immobilier | geopolitique | entrepreneuriat
tags: ["Géorgie", "…"]
source: "https://www.francefinance.ae/articles-blog/…"   # facultatif
faq:                      # 3 à 4 questions réelles, réponses courtes tirées de l'article (affichées + FAQPage)
  - q: "…"
    a: "…"
draft: true               # true tant que la date de publication n'est pas arrivée
---
```

- SEO (ajouté le 2026-11-30, analyse SEO hebdomadaire) : `seoTitle` de 60 caractères au plus ; le premier paragraphe répond directement à la question de l'article en 2 ou 3 phrases (utile pour Google et les moteurs IA) ; une `faq` de 3 à 4 questions par article ; un lien vers le guide pilier correspondant (`/fr/guides/…`, `/en/guides/…`, `/de/ratgeber/…`, `/it/guide/…`) quand le sujet s'y prête. Ne jamais mentionner d'impôt foncier.

- Liens internes FR : `/fr/simulateur-investissement/`, `/fr/rendez-vous/`, `/fr/conseil-entreprise-georgie/`, `/fr/investissement-immobilier-georgie/`, `/fr/advisory-board/`. Pour EN, DE et IT, voir `ROUTES` dans `src/config/site.ts` (IT : `/it/simulatore-investimento/`, `/it/appuntamento/`, `/it/consulenza-aziendale-georgia/`, `/it/investimento-immobiliare-georgia/`, `/it/advisory-board/`). En italien, un lien vers un article du blog n'est mis que si cet article existe en italien ; sinon, on reformule la phrase sans lien.

## Publication automatique

Chaque matin, avant de soumettre les sujets, la tâche planifiée passe à `draft: false` tous les articles dont la `date` est aujourd'hui ou déjà passée. **Cela vaut pour les quatre dossiers `src/content/blog/{fr,en,de,it}/`, y compris `it/`**, même si une consigne plus ancienne ne cite que FR, EN et DE. De même, chaque article validé est rédigé en FR, EN, DE et IT. Elle fait ensuite un commit et un push sur `main`, et Netlify met le site en ligne.

## Journal des sujets

`blog-journal.md` liste les sujets proposés, validés et publiés, pour éviter les doublons et reprendre chaque article FFI une seule fois.
