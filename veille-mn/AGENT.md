# Procédure de mise à jour quotidienne – Veille MN

Ce fichier décrit ce que la tâche programmée fait à chaque passage. Il est lu par l'agent avant chaque mise à jour.

## Fichiers

- `data/sources.json` : sources surveillées.
- `data/items.json` : fiches documents (guidelines, directives, documents SGNM).
- `data/congresses.json` : calendrier des congrès.
- `data/ofsp.json` : registre complet des directives de la page OFSP https://www.bag.admin.ch/fr/radioprotection-directives (onglet « Directives OFSP »), par rubrique, avec `mn` (pertinente pour la médecine nucléaire) et `item` (id de la fiche si elle existe).
- `data/seen.json` : identifiants déjà examinés (PMID, URL de PDF, URL de pages), pour ne pas retraiter un document.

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
   - `added` = horodatage ISO de la mise à jour (Europe/Zurich).
6. Mettre à jour `updated` dans les fichiers modifiés, ajouter les identifiants à `seen.json`.
7. Valider le JSON, commit (`veille-mn: mise à jour du AAAA-MM-JJ`) et push sur `main` uniquement si quelque chose a changé.
8. Ne jamais modifier de fichier hors du dossier `veille-mn/`.

## Règles

- Ne rien extrapoler. Si un point n'est pas dans le document, ne pas l'écrire.
- Dates de congrès : uniquement depuis le site officiel pour `verified:true`.
- Pas de doublon : vérifier `seen.json` et les `doi`/`url` existants.
