# Procédure de mise à jour quotidienne – Veille MN

Ce fichier décrit ce que la tâche programmée fait à chaque passage. Il est lu par l'agent avant chaque mise à jour.

## Fichiers

- `data/sources.json` : sources surveillées.
- `data/items.json` : fiches documents (guidelines, directives, documents SGNM).
- `data/congresses.json` : calendrier des congrès.
- `data/ofsp.json` : registre complet des directives de la page OFSP https://www.bag.admin.ch/fr/radioprotection-directives (onglet « Directives OFSP »), par rubrique, avec `mn` (pertinente pour la médecine nucléaire) et `item` (id de la fiche si elle existe).
- `data/seen.json` : identifiants déjà examinés (PMID, URL de PDF, URL de pages), pour ne pas retraiter un document.
- `feed.xml` (FR), `feed-en.xml` (EN) et `data/feed-dates.json` : flux RSS, générés par `build_feed.py`. Ne pas les modifier à la main.

## Étapes

1. `git pull` sur `main`.
2. PubMed : rechercher les publications des 10 derniers jours (date d'entrée) avec
   - `(EANM[Title] OR SNMMI[Title] OR ASNC[Title] OR ANZSNM[Title] OR ACNM[Title]) AND (guideline OR guidelines OR "procedure standard" OR consensus OR "appropriate use" OR "position paper")`
   - `("Eur J Nucl Med Mol Imaging"[Journal] OR "J Nucl Med"[Journal] OR "J Nucl Med Technol"[Journal] OR "J Nucl Cardiol"[Journal] OR "EJNMMI Phys"[Journal] OR "EJNMMI Radiopharm Chem"[Journal] OR "Clin Nucl Med"[Journal] OR "Semin Nucl Med"[Journal]) AND (guideline[Title] OR guidelines[Title] OR "procedure standard"[Title] OR consensus[Title] OR "position paper"[Title] OR recommendations[Title] OR "appropriate use"[Title])`
   Ignorer lettres, errata, éditoriaux sans contenu de recommandation et études de recherche. Garder les guidelines, procedure standards, AUC, consensus et position papers de sociétés savantes.
3. Pages web de `data/sources.json` (méthode `diff`). The EANM Journal et EANM Innovation (Elsevier, 2025-) ne sont pas couverts par la requête PubMed : les relever via `eanm-latest` et la liste SNMMI des procedure standards. ScienceDirect est inaccessible au fetch : chercher un PDF SNMMI ou un dépôt institutionnel, sinon `access: title`.
   Détail : relever les titres et dates de version des documents ; tout document absent de `seen.json` ou avec une nouvelle date de version est une nouveauté.
3b. OFSP : relire la page des directives (source `ofsp-dir`). Pour chaque directive nouvelle ou dont la date/version change : mettre à jour `data/ofsp.json` (titre FR/EN, version, date, URL, `mn`), `page_snapshot` = date de la copie servie, `checked` = date du passage. Si `mn` est vrai, lire le PDF et créer ou remplacer la fiche dans `items.json`, puis renseigner `item`. Le PDF peut porter une date plus récente que la page (copie en cache) : la date du PDF prime.
4. Congrès : vérifier sur les sites officiels les dates manquantes (`start` nul) ou `verified:false`, ajouter les congrès 2027-2028 annoncés, mettre `verified:true` seulement si la date vient du site officiel.
5. Pour chaque nouveauté : lire le document (texte complet si accessible, sinon abstract), puis créer une fiche au format existant :
   - `title`, `summary`, `action` en `fr` et `en` ;
   - `action` = ce qu'un service de médecine nucléaire suisse doit faire concrètement, sans rien inventer au-delà du document ;
   - `access` = `full` (texte complet lu), `abstract` (abstract seul) ou `title` (rien d'autre que le titre) ;
   - `added` = horodatage ISO de la mise à jour (Europe/Zurich). Sur une fiche existante, ne le changer que pour une nouvelle version du document : la fiche est alors republiée dans le flux RSS.
6. Mettre à jour `updated` dans les fichiers modifiés, ajouter les identifiants à `seen.json`.
6b. À chaque passage, même sans nouveauté : `python3 veille-mn/build_feed.py`. Une fiche fusionnée par pull request depuis la veille n'entre dans le flux qu'à ce moment ; les fichiers modifiés par le script comptent comme un changement à commiter à l'étape 7. Ne pas lancer ce script dans une pull request qui ajoute des fiches : elles seraient datées avant leur mise en ligne et Slack pourrait les ignorer.
7. Valider le JSON, commit (`veille-mn: mise à jour du AAAA-MM-JJ`) et push sur `main` uniquement si quelque chose a changé.
8. Ne jamais modifier de fichier hors du dossier `veille-mn/`.

## Sources françaises

Appliquer à chaque passage, avec l'étape 3. Fiches et sources en `category: "france"`.

- L'ASN et l'IRSN ont fusionné en ASNR le 1er janvier 2025. Relever les pages `asnr-*` de `data/sources.json` : avis, décisions, guides, consultations, fiches de retour d'expérience, incidents en médecine nucléaire. Compléter par une recherche web « ASNR médecine nucléaire » et « ASNR radiothérapie interne vectorisée ».
- SFMN : relever les pages `sfmn*` et `mednuc`. Le mois dans l'URL d'un PDF est sa date de mise en ligne, pas celle du document : lire la date dans le PDF (exemple : NorChol V2.0, mis en ligne en 06/2026, date de 2004).
- Actualités CNP MN et SFMN : relever `cnpmn-actus`, qui réunit avec leurs dates les articles des rubriques https://www.cnp-mn.fr/category/cnpmn/ et https://www.cnp-mn.fr/category/sfmn/. Ces deux pages interdisent la lecture automatique (robots.txt) : ne pas les ouvrir ni contourner le blocage. Ignorer élections, partenariats et newsletters réservées aux adhérents.
- HAS, ANSM, INCa : recherche web limitée à leurs domaines (radiopharmaceutiques, TEP, RIV). Les pages `jcms` de la HAS et une partie de Légifrance ne se laissent pas lire ; les PDF de la HAS et de l'ANSM, oui.
- Attendus en 2027 : consultation puis adoption de la révision de la décision 2008-DC-0095 (effluents et déchets), avis ASNR sur les consignes aux patients après RIV. Une révision des NRD était annoncée pour 2026.
- `action` : préciser que le texte français n'est pas contraignant en Suisse. Ne pas reprendre les lettres de suite d'inspection (INSNP-…) ni les textes sur les installations nucléaires.
- IFSN/ENSI : ne surveille que les installations nucléaires suisses. Créer une fiche seulement si un document concerne aussi la médecine nucléaire.

## Règles

- Ne rien extrapoler. Si un point n'est pas dans le document, ne pas l'écrire.
- Dates de congrès : uniquement depuis le site officiel pour `verified:true`.
- Ne jamais modifier l'`id` d'une fiche publiée : les notes et commentaires des lecteurs (Firestore, voir `firebase/README.md`) et les liens partagés y sont rattachés.
- Pas de doublon : vérifier `seen.json` et les `doi`/`url` existants.
