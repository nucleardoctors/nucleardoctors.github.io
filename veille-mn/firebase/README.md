# Notes et commentaires : mise en service

Stockage : Cloud Firestore, offre gratuite Spark. Aucune connexion : toute personne ayant le lien du portail peut lire, noter et commenter. Le nom d'un commentaire est celui que la personne a tapé, il n'est pas vérifié. Aucune donnée de patient ne doit y figurer.

1. Sur https://console.firebase.google.com, créer un projet (Google Analytics inutile), sans activer la facturation.
2. Firestore Database : créer la base `(default)`, édition Standard, mode production, région `europe-west6` (Zurich). La région ne se change plus ensuite.
3. Firestore, onglet Règles : remplacer tout le contenu par celui de `firestore.rules`, publier.
4. Sécurité > Authentication, onglet Mode de connexion : activer le fournisseur **Anonyme**. Il est invisible pour les visiteurs et sert à compter une note par navigateur.
5. Paramètres du projet : ajouter une application Web et copier l'objet `firebaseConfig` dans `../notes-config.js`, à la place de `null`.

Modération : supprimer un commentaire dans la collection `commentaires`, ou toutes les notes d'un navigateur dans `notes`, depuis la console Firebase. Effacer les données du navigateur crée un nouvel identifiant : la personne peut alors voter de nouveau et ne peut plus supprimer ses anciens commentaires.

`../vendor/firebase` : fichiers du paquet npm `firebase` 13.5.1 (Apache 2.0), avec les imports rendus locaux.
