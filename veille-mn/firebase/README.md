# Notes et commentaires communs : mise en service

Stockage : Cloud Firestore, offre gratuite Spark. Connexion : compte Google. Seuls les membres autorisés lisent et écrivent les notes et les commentaires. Un commentaire porte le nom du compte Google ; son auteur peut le supprimer. Aucune donnée de patient ne doit y figurer.

1. Sur https://console.firebase.google.com, créer un projet (Google Analytics inutile), sans activer la facturation.
2. Firestore Database : créer la base `(default)`, édition Standard, mode production, région `europe-west6` (Zurich). La région ne se change plus ensuite.
3. Firestore, onglet Règles : coller le contenu de `firestore.rules`, publier.
4. Firestore, onglet Données : créer la collection `membres`. Un document par personne, avec pour identifiant son adresse Google en minuscules (contenu libre, par exemple `actif: true`).
5. Authentication : activer le fournisseur Google. Dans les domaines autorisés, ajouter `nucleardoctors.github.io`.
6. Paramètres du projet : ajouter une application Web et copier l'objet `firebaseConfig` dans `../notes-config.js`, à la place de `null`.

Retirer un membre : supprimer son document dans `membres`. Ses notes restent comptées tant que son document dans `notes` existe, et ses commentaires restent visibles tant qu'ils ne sont pas supprimés de `commentaires`.

`../vendor/firebase` : fichiers du paquet npm `firebase` 13.5.1 (Apache 2.0), avec les imports rendus locaux.
