# Journal SEO — eric.swiss

Historique des analyses SEO hebdomadaires (tâche planifiée). Chaque entrée : chiffres Google Search Console (via Windsor.ai), top requêtes, recommandations numérotées avec leur statut (proposé / validé / fait / abandonné).

---

## Analyse du 30/11/2026 (première analyse)

Données Search Console disponibles jusqu'au 28/11/2026 (décalage habituel de 2 jours).

### Chiffres clés

| Période | Clics | Impressions | CTR | Position moy. |
|---|---|---|---|---|
| 7 j (22–28/11) | 12 | 355 | 3,4 % | 12,4 |
| 7 j précédents (15–21/11) | 14 | 329 | 4,3 % | 7,6 |
| 28 j (02–28/11) | 57 | 1 164 | 4,9 % | 9,3 |

- Pays (28 j) : Suisse 17 clics / 374 impr. ; France 18 / 216 ; Allemagne 1 / 106 (pos. 15,5) ; États-Unis 5 / 115 ; Géorgie 2 / 67 ; Belgique 1 / 9.
- Appareils (28 j) : mobile 41 clics / 573 impr. ; desktop 16 / 584 ; tablette 0 / 7.
- Langues (28 j, somme par page) : FR 28 clics / 449 impr. ; DE 9 / 462 ; EN 13 / 376 ; racine « / » 7 / 167 ; IT 0 (lancé le 29/11).
- Marque : la classification branded/non-branded de Google n'est pas disponible pour la propriété (trop peu de volume). Requêtes contenant le nom : environ 175 impressions sur 28 j, soit environ 15 % du total.
- Sitemap : https://eric.swiss/sitemap.xml, 0 erreur, 0 avertissement, téléchargé le 29/11, dernière soumission le 31/10 (111 URL soumises, 152 URL dans le sitemap actuel).

### Top requêtes (28 j)

| Requête | Clics | Impr. | Position |
|---|---|---|---|
| eric fankhauser | 5 | 135 | 5,6 |
| ubs lohnumfrage 2027 | 0 | 31 | 7,2 |
| lohnerhöhung 2027 | 0 | 17 | 10,1 |
| eric frankhauser | 1 | 14 | 4,4 |
| externer berater kmu | 0 | 12 | 38,3 |
| mittlerer korridor | 0 | 9 | 8,6 |
| erik frankhauser / erik fankhauser | 0 | 16 | 6–7 |
| investir en géorgie / georgie | 3 | 8 | 18,8–24,5 |
| vaziani airport | 0 | 5 | 4,8 |
| georgia real estate investment | 0 | 2 | 15,5 |

### Recommandations

1. [fait 30/11] Racine « / » : remplacer la redirection JavaScript par des redirections Netlify selon la langue (302 Language=fr/de/it/en) et enrichir la page x-default (title, meta, H1, Person). Effort moyen.
2. [fait 30/11] Titles trop longs (la majorité des articles fait 75 à 150 caractères avec le suffixe « | Eric Fankhauser ») : ajouter un champ optionnel `seoTitle` au schéma du blog, et ne plus ajouter le suffixe au-delà de 60 caractères. Effort moyen.
3. [fait 30/11] Page pilier immobilier FR : faire apparaître « Investir dans l'immobilier en Géorgie » dans le H1, et ajouter un lien vers la page pilier depuis l'article « chiffres clés » (cannibalisation sur « investir en géorgie »). Effort faible.
4. [fait 30/11] Guides piliers (créer une société, compte bancaire, acheter un appartement, fiscalité immobilière, Batumi ou Tbilissi) : ajouter des liens directs depuis les pages Conseil / Immobilier et depuis les articles concernés, dans les 4 langues. Effort faible à moyen.
5. [fait 06/12 par Eric, voir n° 21] Search Console (action d'Eric) : soumettre à nouveau le sitemap et demander l'indexation des guides piliers FR/DE/EN et de l'accueil IT. Effort faible.
6. [fait 30/11] Pages guide PDF (/fr/guide-investir-georgie/ et équivalents EN/DE/IT) : ajouter un H1 (actuellement aucun). Effort faible.
7. [fait 30/11] Meta descriptions de plus de 160 caractères (accueils FR/EN/DE/IT, pages piliers, guides jusqu'à 229 car.) : les raccourcir à 140–160 caractères. Effort faible.
8. [fait 30/11] Article DE « Schweizer Löhne 2027 » (207 impr., CTR 1,4 %) : title et meta orientés « Lohnerhöhung 2027 Schweiz » / « UBS-Lohnumfrage ». Effort faible.
9. [fait 30/11] Page DE Advisory Board (pos. 36–38 sur « externer berater kmu ») et page DE Unternehmensberatung (« eine Firma ansiedeln », pos. 28–33) : intégrer ces formulations dans le title, le H2 et la FAQ. Effort faible.
10. [fait 30/11] Données structurées FAQPage sur les articles de blog qui ont une section FAQ, et réponse directe de 2–3 phrases en tête d'article (GEO). Effort moyen.
11. [fait 30/11] Pages « à propos » EN/DE : remplacer « partner at FFI » / « Partner bei FFI » par « co-owner and director of FFI » / « Mitinhaber und Direktor von FFI ». Effort faible.
12. [fait 30/11] Images lourdes (brand-cover.jpg 500 Ko, texture-navy.jpg 370 Ko, photos presse 260–370 Ko, ef-foil@2x.png 280 Ko) : passer en WebP/AVIF via astro:assets. Effort moyen.

### Mise en œuvre du 30/11/2026 (validation d'Eric : toutes les recommandations)

- 1 : `_redirects` Netlify (cookie `ef-lang` puis Language=fr/de/it/en), page racine indexable (H1, Person, liens vers les 3 activités dans les 4 langues), racine ajoutée au sitemap. En plus : x-default de chaque page = version anglaise de la même page (et non plus la racine) ; hreflang des articles limité aux traductions qui existent (28 articles sans version IT pointaient vers /it/blog/).
- 2 : champ `seoTitle` (blog + guides), suffixe « | Eric Fankhauser » seulement si le title reste sous 60 caractères ; seoTitle renseigné pour les 85 articles publiés et les 20 guides ; titles des pages principales raccourcis (4 langues).
- 3 : H1 de la page Immobilier avec « Investir dans l'immobilier en Géorgie » (4 langues) ; liens vers la page pilier et les guides depuis l'article « chiffres clés » FR/EN/DE.
- 4 : composant PillarLinks (guides) sur les pages Conseil et Immobilier et en fin de chaque article (selon la rubrique), 4 langues.
- 6 : H1 sur les 4 pages du guide PDF.
- 7 : meta descriptions ramenées à 140–160 caractères (pages, guides, 9 articles).
- 8 : article DE Löhne : seoTitle « Lohnerhöhung 2027 Schweiz » et meta avec « UBS-Lohnumfrage 2027 ».
- 9 : DE Advisory Board : title « externe Berater für Schweizer KMU », FAQ (H2 « Externe Berater für KMU ») + FAQPage, FAQ ajoutée aussi en FR/EN/IT ; DE Unternehmensberatung : title « Firma in Georgien gründen und ansiedeln », H2 et question FAQ « ansiedeln ».
- 10 : champ `faq` pour les articles (affichage + FAQPage), FAQ ajoutée aux articles FR CRD6 et « chiffres clés » ; règles SEO ajoutées à BLOG.md pour les prochains articles.
- 11 : « Co-owner & director of FFI » / « Mitinhaber & Direktor FFI » (about, équipe, landing EN/DE).
- 12 : photos, texture, couvertures presse et logo EF convertis en WebP (gain d'environ 45 %), références mises à jour (originaux conservés).
- Titres EN/DE de l'article impôt sur la fortune : « property tax in Georgia » / « Immobiliensteuer » remplacés par « real estate taxation » / « Besteuerung von Immobilien ».

---

## Analyse du 06/12/2026

Données Search Console disponibles jusqu'au 04/12/2026. Semaine analysée : 28/11–04/12 (comparée au 21–27/11). L'abonnement Windsor.ai (essai) ne donne accès qu'aux 30 derniers jours.

### Chiffres clés

| Période | Clics | Impressions | CTR | Position moy. |
|---|---|---|---|---|
| 7 j (28/11–04/12) | 10 | 706 | 1,4 % | 13,4 |
| 7 j précédents (21–27/11) | 12 | 334 | 3,6 % | 11,2 |
| 28 j (07/11–04/12) | 62 | 1 738 | 3,6 % | 10,8 |

- Impressions x2,1 en une semaine (plus de 100 par jour depuis le 30/11). Clics stables. La baisse de position moyenne vient des nouvelles impressions en page 3–5 (guide EN compte bancaire, 86 impr. en position 30).
- Pays (7 j) : Suisse 4 clics / 147 impr. ; France 3 / 97 ; États-Unis 0 / 93 ; Allemagne 0 / 83 ; Géorgie 1 / 65 ; Italie 0 / 31 ; Royaume-Uni 1 / 21 ; Belgique 0 / 1.
- Appareils (7 j) : mobile 6 clics / 383 impr. ; desktop 4 / 321 ; tablette 0 / 2.
- Langues (7 j, somme par page) : EN 2 clics / 304 impr. ; DE 1 / 213 ; FR 4 / 165 ; IT 0 / 39 ; racine 2 / 30.
- Marque : requêtes contenant le nom (Fankhauser, Frankhauser, Erik) 24 impressions sur 706 (3 %) ; « eric fankhauser » position 6,2 (5,4 sur 28 j).
- Sitemap : https://eric.swiss/sitemap.xml, 173 URL soumises, 0 erreur, 0 avertissement, téléchargé par Google le 05/12 (177 URL dans le sitemap actuel).

### Top requêtes (28 j)

| Requête | Clics | Impr. | Position |
|---|---|---|---|
| eric fankhauser | 6 | 134 | 5,4 |
| ubs lohnumfrage 2027 | 0 | 40 | 7,8 |
| lohnerhöhung 2027 | 0 | 21 | 11,3 |
| investir en géorgie / georgie | 2 | 21 | 12,6–14,2 |
| eric frankhauser / erik (f)rankhauser | 1 | 33 | 4,6–6,5 |
| externer berater kmu | 0 | 13 | 37,7 |
| crd6 / 11 janvier 2027 banque | 0 | 17 | 7,9–8,4 |
| imf georgia | 0 | 10 | 5,2 |
| teuerung schweiz 2027 | 0 | 9 | 12,1 |
| bank account / open bank account georgia (non resident, remotely, LLC, brokerage : environ 20 variantes, 7 j) | 0 | 63 | 15–67 |

### Recommandations

13. [fait 06/12] Articles publiés depuis le 01/12 (6 sujets x 4 langues = 24 articles) et brouillons programmés (16) : aucun `seoTitle` (title de 73 à 144 caractères en ligne), aucune `faq`, meta souvent à 164–175 caractères. Renseigner seoTitle (≤ 60), faq (3–4 questions) et meta (140–160) sur ces 40 fichiers, et ajouter un avertissement au build quand un article publié n'a pas de seoTitle ou dépasse 160 caractères de meta ; remonter la règle SEO en tête de BLOG.md (checklist obligatoire). Effort moyen.
14. [fait 06/12] Guide EN compte bancaire (86 impr./7 j, position 30) : title « Open a Bank Account in Georgia as a Non-Resident (Remotely) », sections H2 « Business account for a Georgian LLC » et « Brokerage account in Georgia for non-residents », FAQ (non-résident, à distance, Bank of Georgia/TBC) ; même logique « à distance / non-résident » dans les titles FR/DE/IT. Effort moyen.
15. [fait 06/12] Cannibalisation « investir en Géorgie » (3 pages FR : guide PDF pos. 9,7, article chiffres clés pos. 14–15, page pilier pos. 27,5) : désigner la page pilier comme cible (title commençant par « Investir en Géorgie : »), lien avec cette ancre depuis le guide PDF et l'article chiffres clés, et article chiffres clés recentré sur « chiffres clés / rendement ». Effort faible.
16. [fait 06/12] Article FR CRD6 (27 impr./7 j, pos. 7, 0 clic) : seoTitle « CRD6 et 11 janvier 2027 : banques hors UE et compte en Géorgie » ; meta avec « CRD6 » au début. Effort faible.
17. [fait 06/12] Article DE Löhne (95 impr./7 j, pos. 9,7, 0 clic, hors cible) : seoTitle « UBS-Lohnumfrage 2027: +1 % Lohnerhöhung – was tun? » et encadré vers la page Immobilien-Investment Georgien pour convertir ce trafic. Effort faible.
18. [fait 06/12] Entité « Eric Fankhauser » (GEO) : enrichir le schéma Person (jobTitle, worksFor FFI et The Advisory Board, knowsAbout, image, description), ajouter /llms.txt (qui est Eric, 3 activités, pages piliers par langue), et dans /fr/parcours remplacer « associé de FFI » par « co-propriétaire et directeur de FFI ». Effort faible.
19. [fait 06/12] Page FR Advisory Board (pos. 50–68, H1 sans mot-clé) : H1 « Advisory Board pour PME suisses : … », et idem DE/EN/IT. Effort faible.
20. [fait 06/12] BreadcrumbList manquant sur 15 pages index/hub (/fr/guides/, /en/guides/, /de/ratgeber/, /it/guide/, pages guide PDF, guides immobiliers). Effort faible.
21. [fait 06/12 par Eric : indexation demandée pour les 5 URL (guide EN compte bancaire, guides FR créer une société et compte bancaire, accueil IT, page pilier immobilier FR)] Recommandation 5 (action d'Eric) toujours d'actualité pour les demandes d'indexation : guide EN compte bancaire, guides FR créer une société et compte bancaire, accueil IT. Le sitemap est relu par Google (05/12), une nouvelle soumission n'est plus indispensable. Effort faible.

### Mise en œuvre du 06/12/2026 (validation d'Eric : 13 à 21)

- 13 : seoTitle, faq (4 questions) et meta 140–160 ajoutés aux 43 articles qui n'avaient pas de seoTitle (lot validé le 29/11 avant la règle SEO, publiés du 01 au 06/12 et brouillons du 07 au 10/12, plus 3 anciens EN/DE) ; meta de 10 brouillons FR (11–28/12) ramenées à 140–160 et un seoTitle raccourci. Nouveau script `scripts/seo-check.mjs` lancé à chaque build (avertissements seulement : seoTitle, description, faq dès le 01/12) ; checklist SEO en tête de BLOG.md.
- 14 : guide EN compte bancaire : title « Open a Bank Account in Georgia as a Non-Resident », meta avec remotely / Bank of Georgia / TBC / LLC, nouvelles sections « Can you open a Georgian bank account remotely? » et « Brokerage account in Georgia for non-residents », H2 « business account for a Georgian LLC », 2 questions FAQ en plus. Titles FR/DE/IT orientés « à distance / non-résident ».
- 15 : page pilier FR : title « Investir en Géorgie : l’immobilier à Batumi et Tbilissi » ; article chiffres clés recentré (seoTitle « Immobilier en Géorgie : les chiffres clés à connaître ») avec lien « investir en Géorgie » vers la page pilier ; page guide PDF FR : paragraphe avec lien vers la page pilier et les guides.
- 16 : article FR CRD6 : seoTitle et meta commençant par « CRD6 ».
- 17 : article DE Löhne : seoTitle « UBS-Lohnumfrage 2027: +1 % Lohnerhöhung – was tun? » et liens vers Immobilien-Investment Georgien et le Ratgeber Wohnung kaufen.
- 18 : schéma Person enrichi (description, alternateName « Éric Fankhauser », knowsAbout) ; /llms.txt créé ; meta /fr/parcours : « co-propriétaire de FFI ».
- 19 : H1 des pages Advisory Board (4 langues) avec « Advisory Board pour PME suisses » / « for Swiss SMEs » / « für Schweizer KMU » / « per PMI svizzere ».
- 20 : BreadcrumbList par défaut (accueil de la langue → page) pour toutes les pages indexables qui n'en avaient pas.

### Ajouts du 06/12/2026 (demande d'Eric : points 3, 4 et 5 de la liste « autres améliorations »)

22. [fait 06/12] FAQ (4 questions, FAQPage) ajoutée aux 13 anciens articles qui ont des impressions : salaires 2027 (FR, EN, DE), budget 2027 EN, FMI EN/DE, impôt sur la fortune EN/DE, Vaziani EN, dividende EN, ventes Tbilissi EN, corridor médian DE, GEDC EN.
23. [fait 06/12] IndexNow (Bing, qui alimente ChatGPT et Copilot) : clé public/5678258dc4e221985a12175bc5caa417.txt et fonction Netlify `deploy-succeeded` qui signale après chaque déploiement les accueils, les pages blog et les articles publiés depuis 3 jours (lus dans les flux RSS). Limite : le flux RSS IT liste les articles anglais, donc les articles IT ne sont pas encore signalés.
24. [en attente d'Eric] Connecteurs Windsor.ai « google_pagespeed » (clé API Google PageSpeed) et « bing_webmaster » (clé API Bing Webmaster Tools) à connecter pour les intégrer à l'analyse hebdomadaire.
25. [fait 07/12] Guide « Créer une société en Géorgie » (4 langues) : tableau étapes / délais / frais et section « à distance », au lieu d'un nouvel article blog sur le même sujet (proposition envoyée le 06/12, en attente de validation).
26. [fait 07/12] Blog IT : la page /it/blog/ et le flux RSS IT affichent les articles anglais (réglage d'avant le lancement de l'italien, `blogLang` dans src/lib/content.ts) ; le texte d'introduction dit encore « Gli articoli sono pubblicati in inglese ».

---

## Analyse du 07/12/2026

Données Search Console disponibles jusqu'au 05/12/2026. Semaine analysée : 29/11–05/12 (comparée au 22–28/11). Période « 28 j » : 09/11–05/12 (27 jours, limite de l'abonnement Windsor.ai). Vérification du site en ligne et PageSpeed impossibles cette semaine (accès web refusé depuis la session) : audit fait sur le build local.

### Chiffres clés

| Période | Clics | Impressions | CTR | Position moy. |
|---|---|---|---|---|
| 7 j (29/11–05/12) | 10 | 756 | 1,3 % | 13,7 |
| 7 j précédents (22–28/11) | 12 | 355 | 3,4 % | 12,4 |
| 28 j (09/11–05/12) | 62 | 1 790 | 3,5 % | 11,3 |

- Impressions x2,1 sur la semaine, clics stables. Plus de 100 impressions par jour depuis le 30/11. Le guide EN compte bancaire pèse 100 impressions en position 29.
- Pays (7 j) : Suisse 3 clics / 143 impr. ; France 2 / 96 ; Allemagne 1 / 91 ; États-Unis 0 / 89 ; Géorgie 1 / 56 ; Italie 0 / 36 ; Royaume-Uni 0 / 23 ; Autriche 0 / 12 ; Belgique 0 / 1.
- Appareils (7 j, lignes non anonymisées) : desktop 5 clics, mobile 3 clics ; impressions à peu près égales.
- Langues (7 j, somme par page) : EN 1 clic / 278 impr. ; DE 1 / 223 ; FR 3 / 151 ; IT 0 / 46 ; racine 2 / 18 ; PDF presse 1 / 1.
- Marque : requêtes avec le nom (Fankhauser, Frankhauser, Erik, Erich) 27 impressions sur 756 (3,6 %). Le champ branded_vs_nonbranded de Windsor ne compte que le domaine « eric.swiss » (0) : inutilisable.
- Sitemap : 181 URL dans le sitemap construit, 0 page indexable absente, 0 lien interne cassé (données sitemap Search Console non disponibles dans Windsor).

### Top requêtes (28 j)

| Requête | Clics | Impr. | Position |
|---|---|---|---|
| eric fankhauser | 6 | 127 | 5,4 |
| ubs lohnumfrage 2027 | 0 | 40 | 7,8 |
| lohnerhöhung 2027 | 0 | 21 | 11,3 |
| investir en géorgie / georgie | 2 | 22 | 12,4–14,2 |
| eric frankhauser / erik (f)rankhauser | 1 | 33 | 4,6–6,5 |
| externer berater kmu | 0 | 13 | 37,7 |
| crd6 / 11 janvier 2027 banque | 0 | 17 | 7,9–8,4 |
| imf georgia | 0 | 10 | 5,2 |
| mittlerer korridor | 0 | 10 | 10,8 (19,5 sur 7 j) |
| bank of georgia open account | 0 | 6 | 2,7 |
| konto georgien / konto in georgien erfahrungen | 0 | 11 | 23–33 |

### Recommandations

27. [fait 07/12] Guides compte bancaire : EN, title et H2 avec « Bank of Georgia » et « TBC » (« bank of georgia open account » en position 2,7, 0 clic) ; DE, title « Konto in Georgien eröffnen: Erfahrungen, TBC & Bank of Georgia » et section « Erfahrungen » (pos. 23–33) ; FR, meta orientée « ouvrir un compte bancaire en Géorgie à distance » (pos. 14). Effort faible.
28. [fait 07/12] Cannibalisation « corridor médian » : 5 articles par langue (FR/EN/DE/IT). « mittlerer korridor » passe de 10,8 (28 j) à 19,5 (7 j). Désigner corridor-median-georgie-asie (et équivalents) comme page pivot : mise à jour avec un résumé et des liens vers les 4 autres, liens retour avec l'ancre « corridor médian » depuis les 4 autres, seoTitle des autres articles centrés sur leur angle propre. Consigne à la routine blog : plus de nouvel article corridor sans lien vers la page pivot. Effort faible à moyen.
29. [fait 07/12] Guides Batumi ou Tbilissi EN/IT/FR : question H2 + FAQ « Is Batumi a good investment? » / « Conviene investire a Batumi? » / « Investir à Batumi, une bonne idée ? » (pos. 7–11). Effort faible.
30. [fait 07/12] Photos des 12 pages piliers (Conseil, Immobilier, Advisory Board x 4 langues) avec alt vide : alt descriptifs avec le mot-clé de la page. Effort faible.
31. [fait 07/12] Liens contextuels dans le corps des articles vers le guide pilier lié (pas seulement en bas de page) : « S'implanter en Géorgie depuis la Suisse : 5 objections » → guide Créer une société ; « Acheter sur plan ou livré » → guides Acheter un appartement et Batumi ou Tbilissi (4 langues), et règle ajoutée à la checklist de BLOG.md. Effort faible.
32. [fait 07/12, validé par Eric] URL contenant « property tax » / « Immobiliensteuer » (articles impôt sur la fortune EN/DE, guide EN georgia-property-tax-guide) : contraire à la règle éditoriale. Option : nouvelle URL + redirection 301. Risque : perte temporaire de positions (guide DE en position 5). Effort faible.
- Rappel : 24 (connecteurs PageSpeed et Bing, toujours en attente d'Eric), 25 (guide Créer une société : tableau étapes / délais / frais, section « à distance » ; les pages Cyril Jarnias dominent avec des pages séparées démarches / coût / statut juridique) et 26 (blog IT qui affiche les articles anglais, /it/blog/ en position 41) toujours en attente.

### Mise en œuvre du 07/12/2026 (validation d'Eric : toutes les recommandations, 25 à 32)

- 25 : guides Créer une société (FR/EN/DE/IT) : tableau « étapes, délais et frais » (frais NAPR : LLC 200 lari en 1 jour ouvrable, 400 lari le jour même ; IE 26 / 75 lari), section « Créer une société en Géorgie à distance » (procuration, dépôt en agence TBC / Bank of Georgia depuis 2026), question FAQ sur le coût, seoTitle « étapes, délais et frais ».
- 26 : /it/blog/ liste d'abord les articles italiens, puis les anciens articles anglais sans version italienne ; flux RSS IT limité aux articles italiens (donc signalés par IndexNow) ; texte d'introduction et meta description IT mis à jour.
- 27 : guides compte bancaire : tableau « Bank of Georgia ou TBC » (4 langues) ; EN seoTitle « Open a Bank Account in Georgia: Bank of Georgia or TBC » et question FAQ ; DE seoTitle « Konto in Georgien eröffnen: Erfahrungen und Banken », sections « unsere Erfahrungen » et « aus der Ferne », question FAQ ; FR et IT section « à distance » ; meta FR avec « à distance » et « non-résident ».
- 28 : page pivot corridor médian (FR/EN/DE corridor-median-georgie-asie et équivalents, IT corridoio-di-mezzo-asia-centrale-georgia-anaklia) : seoTitle « la route Chine–Europe via la Géorgie » et liste « Mes analyses » ; les 10 autres articles corridor (dont brouillons du 14 et du 20/12) ont un lien vers la page pivot et un seoTitle centré sur leur angle. Règle ajoutée à BLOG.md.
- 29 : guides Batumi ou Tbilissi (4 langues) : H3 et question FAQ « Is Batumi a good investment? » / « Investir à Batumi, est-ce une bonne idée ? » / « Lohnt sich eine Investition in Batumi? » / « Conviene investire a Batumi? ».
- 30 : alt descriptifs sur les photos des pages Conseil, Immobilier et Advisory Board (4 langues), via un nouveau paramètre `photoAlt` de PageHero.
- 31 : liens dans le corps des articles « 5 objections » (vers le guide Créer une société) et « sur plan ou livré » (vers les guides Acheter un appartement et Batumi ou Tbilissi), 4 langues ; règle ajoutée à la checklist SEO de BLOG.md.
- 32 : nouvelles URL avec redirections 301 (public/_redirects) : /en/blog/wealth-tax-europe-georgia-real-estate-taxation/, /de/blog/vermoegenssteuer-europa-besteuerung-immobilien-georgien/, /en/guides/georgia-real-estate-taxation/ ; liens internes et llms.txt mis à jour.
- Idées de contenus SEO transmises à la routine blog : section « Idées SEO à proposer » dans BLOG.md, et consigne ajoutée à la tâche planifiée « Sujets blog eric.swiss » (demande d'Eric).
- 07/12, demande d'Eric : article de fond « corridor médian » (FR/EN/DE) réécrit en version positive (titre, introduction sans les tensions avec Bruxelles ni la suspension des visas, sections « Une route que tout le monde finance » et « Une marge de croissance considérable », Anaklia présenté sans scepticisme). Les faits et sources sont conservés.
- 07/12, demande d'Eric : à partir de l'analyse du 14/12, les idées de contenus SEO sont ajoutées directement à la section « Idées SEO à proposer » de BLOG.md, sans attendre sa validation (consigne de la tâche planifiée mise à jour).

---

## Analyse du 14/12/2026

Données Search Console disponibles jusqu'au 12/12/2026. Semaine analysée : 06–12/12 (comparée au 29/11–05/12). Période « 28 j » : 16/11–12/12 (27 jours, limite de l'abonnement Windsor.ai). Vérification du site en ligne et PageSpeed impossibles cette semaine encore (accès web non autorisé pendant la tâche planifiée) : audit fait sur le build local (227 pages, build sans erreur, seo-check conforme).

### Chiffres clés

| Période | Clics | Impressions | CTR | Position moy. |
|---|---|---|---|---|
| 7 j (06–12/12) | 7 | 584 | 1,2 % | 12,0 |
| 7 j précédents (29/11–05/12) | 10 | 756 | 1,3 % | 13,7 |
| 28 j (16/11–12/12) | 41 | 1 959 | 2,1 % | 12,1 |

- Impressions -23 % sur la semaine (pic du 01/12 à 137 par jour, retombé à 60–100). Une partie de la baisse vient de sujets d'actualité qui s'éteignent (« imf georgia » 10 → 0, Löhne DE 92 → 55). Position moyenne en progrès (13,7 → 12,0).
- Progressions : guide EN compte bancaire position 29,1 → 15,1 (65 impr., 1 clic) ; guide FR créer une société 5 → 18 impr., position 15 → 7,4 ; page pilier FR immobilier position 21,3 → 7,8 ; « georgia brokerage account for non-residents » 51 → 11.
- Pays (7 j) : Suisse 1 clic / 123 impr. ; France 1 / 94 ; États-Unis 1 / 79 ; Allemagne 1 / 60 ; Géorgie 0 / 41 ; Italie 0 / 39 ; Royaume-Uni 0 / 19 ; Autriche 2 / 14 ; Belgique 0 / 2.
- Appareils (7 j) : mobile 3 clics / 313 impr. ; desktop 4 / 264 ; tablette 0 / 7.
- Langues (7 j, somme par page) : EN 4 clics / 239 impr. ; DE 1 / 176 ; FR 2 / 136 ; IT 0 / 45 ; racine 0 / 14.
- Marque : requêtes avec le nom (Fankhauser, Frankhauser, Frankauser, Erik, Erich) environ 42 impressions sur 584 (7 %, contre 3,6 % la semaine précédente) ; « eric fankhauser » 104 impr. sur 28 j, position 5,0.
- Moteurs IA (AI Overviews / AI Mode, 28 j) : environ 296 impressions et 8 clics, surtout CRD6 FR, chiffres clés FR, accueil FR, racine, Löhne DE, about EN.
- Sitemap : https://eric.swiss/sitemap.xml, 205 URL soumises, 0 erreur, 0 avertissement, téléchargé par Google le 13/12 (209 URL dans le sitemap construit). Audit du build : aucune page indexable hors sitemap, aucun lien interne cassé, un seul H1 partout, canonical/hreflang/x-default/OG présents.

### Top requêtes (28 j)

| Requête | Clics | Impr. | Position |
|---|---|---|---|
| eric fankhauser | 5 | 104 | 5,0 |
| investir en géorgie / georgie | 3 | 32 | 11,5–14 |
| ubs lohnumfrage 2027 | 0 | 23 | 9,1 |
| teuerung schweiz 2027 (et variantes) | 0 | 23 | 11–12 |
| eric / erik / erich (f)rankhauser | 0 | 25 | 4,4–7,5 |
| externer berater kmu | 0 | 13 | 37,7 |
| advisory board | 0 | 12 | 25,8 |
| crd6 | 0 | 11 | 8,4 |
| investieren in georgien | 0 | 10 | 17,5 |
| is batumi a good place to invest | 0 | 10 | 10,1 |
| imf georgia | 0 | 10 | 5,2 |
| bank of georgia open account (et variantes) | 0 | 15 | 9–30 |

### Recommandations

33. [fait 14/12] Cannibalisation : l'article « investisseurs du Golfe » (13/12) a un seoTitle qui commence par « Investir en Géorgie : » / « Invest in Georgia: » / « In Georgien investieren: » / « Investire in Georgia: », la requête réservée aux pages piliers immobilier (recommandation 15). Le recentrer sur « Investisseurs du Golfe en Géorgie : … » dans les 4 langues, et ajouter à la checklist de BLOG.md qu'aucun article ne commence son seoTitle par la requête des pages piliers. Effort faible.
34. [fait 14/12] « investieren in georgien » (10 impr., pos. 17,5) partagé entre la page pilier DE (pos. 11) et la page guide PDF DE (pos. 25) : title de la page pilier commençant par la requête (« Investieren in Georgien: Immobilien in Batumi und Tiflis »), lien avec cette ancre depuis la page guide PDF ; même traitement EN (« Invest in Georgia: real estate in Batumi and Tbilisi ») et IT (« Investire in Georgia: immobili a Batumi e Tbilisi »), comme fait en FR le 06/12. Effort faible.
35. [fait 14/12] Newsletter : le formulaire « La lettre du mardi » n'apparaît que dans le pied de page. Ajouter un encadré d'abonnement juste après le corps de chaque article et de chaque guide (4 langues), en priorité sur les pages qui reçoivent du trafic hors cible (Löhne DE 55 impr., budget/FMI EN). Effort moyen.
36. [fait 14/12] Batumi EN : seoTitle du guide « Is Batumi a Good Place to Invest? Batumi vs Tbilisi » (10 impr., pos. 10) ; article « off-plan or completed » : H2 et question FAQ « Is it safe to buy off-plan property in Batumi? » (pos. 9), réponse positive (garanties, vérifications du promoteur). Effort faible.
37. [fait 14/12] Italien : seoTitle du guide création de société « Aprire un'azienda in Georgia: tappe, tempi e costi » (« aprire un azienda in georgia », pos. 21) ; H2 « Investire a Batumi » sur la page pilier IT (« investire a batumi » pos. 9, « investimenti immobiliari tbilisi » pos. 14). Effort faible.
38. [fait 14/12] « externer berater kmu » bloquée en position 37,7 malgré la recommandation 9 : liens avec l'ancre « externer Berater für KMU » vers /de/advisory-board/ depuis les articles DE Advisory Board (l'article « Advisory Board oder Verwaltungsrat » est en position 10,7 sur « advisory board »). Effort faible.
39. [fait 14/12] Schéma Person (sameAs) et liens du site vers Instagram @eric_fankh : le compte est banni (MARKETING.md, 12/12). Retirer le lien Instagram tant qu'il n'est pas réactivé (lien mort pour Google et les moteurs IA). Effort faible.
- Rappel : 24 (connecteurs Windsor.ai PageSpeed et Bing Webmaster) toujours en attente d'Eric.
- Idées de contenus SEO ajoutées le 14/12 à la section « Idées SEO à proposer » de BLOG.md (compte-titres pour non-résident, externer Berater oder Advisory Board, Batumi ou Antalya).

### Mise en œuvre du 14/12/2026 (validation d'Eric : toutes les recommandations, 33 à 39)

- 33 : seoTitle de l'article Golfe : « Investisseurs du Golfe en Géorgie : pourquoi ils achètent » / « Gulf Investors in Georgia: Why They Are Buying Now » / « Golf-Investoren in Georgien: Warum sie jetzt kaufen » / « Investitori del Golfo in Georgia: perché ora comprano » ; règle « requêtes réservées aux pages piliers » ajoutée au point 1 de la checklist SEO de BLOG.md.
- 34 : titles des pages piliers immobilier « Investieren in Georgien: Immobilien in Batumi und Tiflis », « Invest in Georgia: real estate in Batumi and Tbilisi », « Investire in Georgia: immobili a Batumi e Tbilisi » ; paragraphe avec lien « in Georgien investieren » / « invest in Georgia » / « investire in Georgia » vers la page pilier et lien vers les guides sur les pages du guide PDF DE/EN/IT.
- 35 : encadré « La lettre du mardi » (NewsletterSignup, variante `boxed`) juste après le corps de chaque article et de chaque guide, 4 langues ; un seul écouteur par formulaire quand deux formulaires sont sur la page ; affichage vérifié sur ordinateur et mobile.
- 36 : guide EN Batumi or Tbilisi : seoTitle « Is Batumi a Good Place to Invest? Batumi vs Tbilisi » ; article EN off-plan : H2 « Is it safe to buy off-plan property in Batumi? My checklist » avec réponse directe, et question FAQ (remplace la question sur les plans de paiement, pour rester à 4).
- 37 : guide IT création de société : seoTitle « Aprire un'azienda in Georgia: tappe, tempi e costi » ; page pilier IT : H2 « Investire a Batumi e Tbilisi: i numeri di un mercato da seguire ».
- 38 : lien avec l'ancre « externer Berater für KMU » vers /de/advisory-board/ dans les 4 articles DE Advisory Board publiés.
- 39 : lien Instagram retiré (icônes du site et sameAs du schéma Person) via `SOCIAL.instagram` vide dans src/config/site.ts ; à remettre quand Eric confirme la réactivation du compte.

---

## Analyse du 21/12/2026

Données Search Console disponibles jusqu'au 19/12/2026. Semaine analysée : 13–19/12 (comparée au 06–12/12). Période « 28 j » : 22/11–19/12. Vérification du site en ligne et PageSpeed impossibles cette semaine encore (accès web non autorisé pendant la tâche planifiée) : audit fait sur le build local (255 pages construites, 238 indexables, build sans erreur, seo-check conforme).

### Chiffres clés

| Période | Clics | Impressions | CTR | Position moy. |
|---|---|---|---|---|
| 7 j (13–19/12) | 25 | 664 | 3,8 % | 10,0 |
| 7 j précédents (06–12/12) | 7 | 584 | 1,2 % | 12,0 |
| 28 j (22/11–19/12) | 54 | 2 359 | 2,3 % | 12,0 |

- Clics x3,6 sur la semaine (meilleure semaine depuis le début du suivi), impressions +14 %, position moyenne 12,0 → 10,0. Le 14/12 (123 impr., 5 clics) et le 15/12 (6 clics) coïncident avec le lancement LinkedIn.
- Pages qui cliquent (7 j) : /en/ 6 clics (pos. 4,0), /fr/ 5 (2,9), Oman EN 2, Batumi oder Tiflis DE 2, /en/about/ 2, puis 1 clic chacune : guide FR créer une société (25 impr., pos. 8,9), Advisory Board FR et DE, pilier immobilier EN et IT, CRD6 FR, Golfe FR et DE, Advisory Board coût FR.
- Pays (7 j) : Suisse 8 clics / 126 impr. ; France 6 / 114 ; Géorgie 4 / 30 ; Allemagne 2 / 87 ; Italie 1 / 34 ; États-Unis 0 / 94 ; Canada 0 / 22 ; Royaume-Uni 0 / 21 ; Autriche 0 / 12 ; Belgique 0 / 5.
- Appareils (7 j) : mobile 15 clics / 370 impr. (pos. 8,5) ; desktop 9 / 289 (11,8) ; tablette 1 / 5.
- Langues (7 j, somme par page) : EN 11 clics / 291 impr. ; FR 10 / 178 ; DE 4 / 208 ; IT 1 / 41 ; racine 0 / 17.
- Marque : requêtes avec le nom (Fankhauser, Frankhauser, Erik) 18 impressions (30 la semaine précédente), 3 clics ; « eric fankhauser » position 4,4 → 2,6. Seules environ 25 % des impressions ont une requête visible (requêtes anonymisées).
- Moteurs IA (AI Overviews / AI Mode, 7 j) : environ 125 impressions et 4 clics (CRD6 FR, accueil EN, pilier immobilier EN, Advisory Board DE) ; pages les plus vues : crédit immobilier FR (12), Oman EN (9), Batumi oder Tiflis DE (8).
- Sitemap : https://eric.swiss/sitemap.xml, 233 URL soumises, 0 erreur, 0 avertissement, téléchargé par Google le 20/12 (237 URL dans le sitemap construit). Audit du build : toutes les pages indexables dans le sitemap, aucun lien interne cassé, un seul H1, titles ≤ 60 et meta 110–160 partout, canonical/hreflang/x-default/OG/JSON-LD présents, aucun title ni meta en double, aucune image sans alt.

### Top requêtes (28 j)

| Requête | Clics | Impr. | Position |
|---|---|---|---|
| eric fankhauser | 7 | 78 | 5,0 (2,6 sur 7 j) |
| investir en géorgie / georgie | 4 | 36 | 11,9–14,7 |
| mittlerer korridor / mittelkorridor | 0 | 30 | 16,8–44,6 |
| teuerung schweiz 2027 | 0 | 17 | 13,5 |
| ubs lohnumfrage 2027 | 0 | 17 | 9,5 |
| externer berater kmu | 0 | 13 | 37,7 |
| eric / erik frankhauser | 0 | 12 | 4,2 |
| advisory board | 0 | 12 | 25,8 |
| investieren in georgien | 0 | 11 | 18,5 |
| investimenti immobiliari tbilisi | 0 | 11 | 15,4 |
| crd6 | 0 | 11 | 8,4 |
| is batumi a good place to invest | 0 | 10 | 10,1 |
| accompagnement dirigeant pme | 0 | 9 | 39,2 |
| swiss tax on us real estate | 0 | 9 | 15,9 |
| bank of georgia open account (et variantes, compte à distance / non-résident) | 0 | environ 40 | 11–56 |

### Recommandations

40. [fait 28/12, validé par Eric] Règle « jamais d'impôt foncier » : (a) Critique : les articles « Gérer une société en Géorgie : calendrier fiscal » FR/EN/DE citent un « impôt foncier des entreprises jusqu'à 1 % » (FR et EN jusque dans la meta description) ; retirer la ligne et réécrire la meta. (b) Important : ancres « Georgia property tax guide » / « guide to property tax in Georgia » (EN, articles Golfe et holding) et « Ratgeber zu den Immobiliensteuern » (DE, une dizaine d'articles), tags « Property tax Georgia » / « Immobiliensteuer Georgien », H2 « Property tax in Georgia » / « Die Immobiliensteuer in Georgien » (impôt sur la fortune EN/DE), intertitres « Property taxation » du guide EN → « real estate taxation » / « Besteuerung von Immobilien ». (c) À trancher par Eric : les formules « aucun impôt foncier » / « no property tax » (pages piliers immobilier des 4 langues, chiffres clés FR/EN, impôt sur la fortune FR/EN). (d) Avertissement ajouté à seo-check pour ces termes. Effort moyen.
41. [fait 28/12, validé par Eric] Cannibalisation « investir en Géorgie » : cette semaine la requête affiche l'article Golfe (pos. 15, 1 clic) avant la page pilier (pos. 20–48), car sa meta description commence par « Investir en Géorgie : » (et équivalents EN/DE/IT). Réécrire les 4 meta en commençant par « Investisseurs du Golfe », et étendre la règle de la checklist BLOG.md à la meta description. Effort faible.
42. [fait 28/12, validé par Eric] Guide EN compte bancaire (70 impr., pos. 9,9, 0 clic) : title « Open a Bank Account in Georgia Remotely (Non-Resident) », meta avec « step by step » et « TBC non-resident registration », nouveau H2 « TBC Bank non-resident registration: step by step » et liste des documents KYC (« bog kyc » pos. 57, « tbc bank non resident registration » pos. 17–31). Les concurrents (Gegidze, PB Services, Wise) titrent tous « as a non-resident » / « remotely, step by step ». Effort faible.
43. [fait 28/12, validé par Eric] Page FR Advisory Board (pos. 30,7 ; « accompagnement dirigeant pme » pos. 38,5, 8 impr.) : H2 et question FAQ « Accompagnement des dirigeants de PME : … », meta commençant par « Accompagnement des dirigeants de PME suisses ». Effort faible.
44. [fait 28/12, validé par Eric] Page pilier IT (« investimenti immobiliari tbilisi » pos. 16, « consulenza immobiliare italiani georgia » pos. 16) : H2 « Investimenti immobiliari a Tbilisi », question FAQ « Consulenza immobiliare per italiani in Georgia », lien vers la guida Batumi o Tbilisi. Effort faible.
45. [fait 28/12, validé par Eric] Crédit immobilier : FR (18 impr., pos. 3,8, 0 clic, 12 impressions IA) et DE Hypothek (22 impr., pos. 11,3) : seoTitle avec l'année et le taux (« Crédit immobilier en Géorgie pour un étranger : taux 2027 »), question FAQ DE « Bonitätsauskunft und Zinsen in Georgien ». Effort faible.
46. [fait 28/12, validé par Eric] Page pivot DE « Mittlerer Korridor » (25 impr., pos. 18 ; était 10,8 fin novembre) : synonymes « Mittelkorridor », « Transkaspischer Korridor », « Strassenverbindung Europa–Zentralasien » dans un H2 et la FAQ. Aucun nouvel article (pause corridor). Effort faible.
- Rappel : 24 (connecteurs Windsor.ai PageSpeed et Bing Webmaster) toujours en attente d'Eric.
- Idées de contenus SEO ajoutées le 21/12 à la section « Idées SEO à proposer » de BLOG.md (immobilier à l'étranger et impôts suisses ; accompagnement du dirigeant de PME : coach, consultant ou Advisory Board).

## Analyse du 28/12/2026

Données Search Console disponibles jusqu'au 26/12/2026. Semaine analysée : 20–26/12 (comparée au 13–19/12). Période « 28 j » : 29/11–26/12 (l'essai Windsor.ai limite l'historique à 30 jours). Vérification du site en ligne et PageSpeed impossibles cette semaine encore (accès web non autorisé pendant la tâche planifiée) : audit fait sur le build local (285 pages construites, 266 indexables, 265 URL dans sitemap.xml, build sans erreur, seo-check conforme).

### Chiffres clés

| Période | Clics | Impressions | CTR | Position moy. |
|---|---|---|---|---|
| 7 j (20–26/12) | 13 | 681 | 1,9 % | 10,9 |
| 7 j précédents (13–19/12) | 25 | 664 | 3,8 % | 10,0 |
| 28 j (29/11–26/12) | 55 | 2 685 | 2,0 % | 11,7 |

- Clics divisés par deux (semaine de Noël : 0 clic les 20 et 21/12), impressions stables (+3 %), position 10,0 → 10,9.
- Marque : requêtes avec le nom (eric fankhauser 41 impr. et 4 clics, eric frankhauser 11, erik fankhauser 2, erik frankhauser 1) = 55 impressions (18 la semaine précédente, x3). Position moyenne de « eric fankhauser » 2,6 → 7,1 : davantage de pages affichées (/en/about/ en pos. 7,3 avec 29 impr. sur 28 j).
- Pages qui cliquent (7 j) : /fr/ 3 (pos. 2,6), guide FR créer une société 2 (17 impr., pos. 5,3), puis 1 clic : guide FR compte bancaire (31 impr., 8,6), CRD6 FR (26 impr., 9,2), Batumi oder Tiflis DE (24 impr., 7,4), /de/, /fr/parcours/, chiffres clés FR, mutuo IT, holding DE.
- Pages avec impressions sans clic (7 j) : guide EN compte bancaire 158 impr., pos. 16,4 (9,9 la semaine précédente) ; /en/about/ 40 (7,3) ; Oman EN 32 (8,3) ; Batumi off-plan EN 18 (7,9) ; Arménie EN 15 (5,8) ; succession FR 12 (23,8) et EN 12 (13,4).
- Langues (7 j, somme par page) : EN 0 clic / 380 impr. ; FR 9 / 167 ; DE 3 / 116 ; IT 1 / 35 ; racine 0 / 11.
- Pays (7 j) : France 6 clics / 120 impr. (pos. 8,3) ; Suisse 3 / 67 (18,4) ; Allemagne 2 / 76 ; Italie 1 / 30 ; Belgique 1 / 3 ; États-Unis 0 / 166 ; Royaume-Uni 0 / 53 ; Géorgie 0 / 35 ; Brésil 0 / 20.
- Appareils (7 j) : mobile 10 clics / 380 impr. (pos. 7,7) ; desktop 3 / 295 (15,1) ; tablette 0 / 6.
- Marque / hors marque : classification Google non disponible pour la propriété (champ vide).
- Moteurs IA (AI Overviews / AI Mode, 7 j) : 98 impressions, 1 clic (guide FR créer une société) ; pages les plus vues : Oman EN 11, créer une société FR 9, Arménie EN 7, Batumi oder Tiflis DE 6.
- Sitemap : https://eric.swiss/sitemap.xml, 261 URL soumises, 0 erreur, 0 avertissement, téléchargé par Google le 27/12. Audit du build : un seul H1, canonical, hreflang, x-default, lang, OG et JSON-LD partout, aucun title ni meta en double, aucun lien interne cassé, aucune page orpheline. Seul écart : meta description des 4 pages Advisory Board de 183 à 199 caractères depuis la refonte du 24/12.
- Articles publiés du 22 au 28/12 (succession PME, sommet OCE, Batumi octobre, Advisory Board PME familiale, gaz, Kakhétie, zone franche) : seoTitle, meta, FAQ et liens internes conformes, aucun passage négatif sur la Géorgie, aucune mention d'impôt foncier.

### Top requêtes (28 j)

| Requête | Clics | Impr. | Position |
|---|---|---|---|
| eric fankhauser | 9 | 88 | 5,7 |
| mittlerer korridor | 0 | 29 | 17,2 |
| investir en géorgie | 2 | 24 | 10,8 |
| eric frankhauser | 0 | 20 | 5,7 |
| swiss tax on us real estate | 0 | 17 | 12,8 |
| is batumi a good place to invest | 0 | 15 | 10,4 |
| open bank account georgia non resident | 0 | 15 | 28,0 |
| is it safe to buy off-plan property in batumi | 0 | 14 | 7,5 |
| accompagnement dirigeant pme | 0 | 12 | 40,3 |
| investieren in georgien | 0 | 12 | 18,1 |
| ubs lohnumfrage 2027 / teuerung schweiz 2027 | 0 | 24 | 9,9–14,5 |
| advisory board | 0 | 11 | 20,8 |
| investimenti immobiliari tbilisi | 0 | 11 | 15,4 |
| transmission pme | 0 | 10 | 26,0 (7 j) |
| crd6 | 0 | 10 | 8,4 |

### Recommandations

47. [fait 28/12, validé par Eric] Pages Advisory Board (refonte du 24/12) : meta description de 183 à 199 caractères (FR, EN, DE, IT) à ramener à 140–160, en commençant par « Accompagnement des dirigeants de PME suisses » (FR, reprend la n° 43) et équivalents ; ajouter au script seo-check un contrôle de longueur des meta des pages fixes, pas seulement des articles. Effort faible.
48. [fait 28/12, validé par Eric] Batumi sur plan (EN « is it safe to buy off-plan property in batumi » 14 impr., pos. 7,5, 0 clic ; « which developers can i trust » pos. 10,3) : seoTitle « Is It Safe to Buy Off-Plan in Batumi? Off-plan or Completed », H2 et question FAQ « How to choose a reliable developer in Batumi » (permis de construire, inscription au registre public, paiement échelonné, références livrées) dans l'article off-plan des 4 langues, sans nouvel article. Effort faible.
49. [fait 28/12, validé par Eric] Page « à propos » EN (40 impr. en 7 j, pos. 7,3, 0 clic ; « eric frankhauser » 12 impr.) : title « Eric Fankhauser: Swiss Entrepreneur in Tbilisi, Georgia », meta qui commence par la phrase d'entité de MARKETING.md section 13 ; idem /fr/parcours/, /de/ueber-mich/, /it/chi-sono/. Effort faible.
50. [fait 28/12, validé par Eric] Succession PME (« transmission pme » 10 impr., pos. 26 ; « transmission d entreprise suisse » pos. 15 ; DE « kmu nachfolge schweiz » pos. 49,5, « unternehmensübergabe » pos. 26) : seoTitle FR « Transmission de PME en Suisse : la rendre transmissible », H2 avec « transmission d'entreprise » ; DE H2 « Unternehmensübergabe » ; lien croisé avec l'article Advisory Board PME familiale pour éviter la cannibalisation. Effort faible.
51. [en attente d'Eric] Action d'Eric : ajouter les chaînes YouTube et TikTok comme « propriétés de plateforme » dans Search Console (fonction déployée pour tous selon Google Search Central, juillet 2026), pour suivre leurs impressions Google (demande du directeur marketing du 27/12). Effort faible.
- Toujours en attente de validation : 40 (impôt foncier, critique : le calendrier fiscal FR/EN/DE le cite encore, meta FR comprise), 41, 42 (guide EN compte bancaire, aggravé : pos. 9,9 → 16,4 et 158 impr. sans clic), 43 (fondue dans la 47), 44, 45, 46, et 24 (connecteurs PageSpeed et Bing Webmaster, action d'Eric).
- Idées de contenus SEO ajoutées le 28/12 à la section « Idées SEO à proposer » de BLOG.md (options de succession d'une PME suisse ; retours d'expérience d'acheteurs à Batumi).

### Mise en place du 28/12/2026 (Eric a validé toutes les recommandations 40 à 50)

- 40 : ligne « impôt foncier des entreprises » retirée du calendrier fiscal FR/EN/DE et meta réécrites ; ancres, tags, H2 et titres du guide « Property taxation » / « Immobiliensteuern » → « real estate taxation » / « Besteuerung von Immobilien » (URL inchangées) ; (c) formules « aucun impôt foncier » / « no property tax » / « keine Liegenschaftssteuer » retirées (chiffres clés FR/EN/DE, impôt sur la fortune FR/EN/DE), remplacées par « frais d'achat fixes, sans droits de mutation proportionnels au prix » ; chiffre clé des pages piliers immobilier des 4 langues remplacé par « 0 droit de mutation proportionnel au prix d'achat » ; ligne « Taxe foncière / Property tax 0 » retirée de la colonne Géorgie du comparatif FR/EN ; (d) seo-check signale désormais ces termes.
- 41 : meta des 4 articles Golfe commençant par « Investisseurs du Golfe » ; règle BLOG.md étendue à la meta description.
- 42 : guide EN compte bancaire, seoTitle « Open a Georgian Bank Account as a Non-Resident: Step by Step », meta « step by step… KYC checks, remote options », intertitres « Documents and KYC checks » et « Step by step: non-resident registration at Bank of Georgia or TBC ».
- 43 et 47 : meta Advisory Board 146–159 caractères (FR « Accompagnement des dirigeants de PME suisses… »), H2 FR « Accompagnement des dirigeants de PME : un cadre simple… », question FAQ FR sur l'accompagnement ; seo-check contrôle aussi les meta des pages fixes et des guides (landing EN et bilan FR corrigées le 29/12 avec l'accord d'Eric : 152 et 151 caractères).
- 44 : page pilier IT, H2 « Investimenti immobiliari a Tbilisi e Batumi… », FAQ « consulenza immobiliare agli italiani », lien vers la guida Batumi o Tbilisi depuis la carte Tbilisi.
- 45 : seoTitle FR « Crédit immobilier en Géorgie pour étranger : taux dès 6,5 % » ; FAQ DE « Bonität und Zinsen » (remplace la question sur les taux, FAQ à 4).
- 46 : article DE Mittlerer Korridor, synonymes « Mittelkorridor » et « Transkaspischer Korridor » dans un H2 et la FAQ.
- 48 : articles sur plan ou livré à Batumi (4 langues), seoTitle « Is It Safe to Buy Off-Plan in Batumi? » et équivalents, H2 et FAQ « promoteur fiable ».
- 49 : pages « à propos » 4 langues, title (FR, EN) et meta avec la phrase d'entité de MARKETING.md section 13.
- 50 : seoTitle FR « Transmission d'une PME suisse : la rendre transmissible », H2 FR « Transmission d'entreprise… » et DE « Unternehmensübergabe… », liens croisés succession ↔ Advisory Board PME familiale (4 langues).
- Build : 283 pages, sans erreur ; audit : aucun title ni meta en double, aucun lien cassé.

- Consigne d'Eric (29/12/2026) : les meta descriptions trop courtes ou trop longues des pages fixes signalées par seo-check sont proposées dans le rapport du lundi, jamais corrigées sans sa validation.
