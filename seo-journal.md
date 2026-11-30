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
5. [validé — action d'Eric dans Search Console] Search Console (action d'Eric) : soumettre à nouveau le sitemap et demander l'indexation des guides piliers FR/DE/EN et de l'accueil IT. Effort faible.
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
