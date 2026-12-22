# KorixCraft Android

Ce dépôt contient le jeu HTML et son enveloppe Android Capacitor.

## Obtenir l'APK sans ordinateur

1. Crée un dépôt GitHub et envoie **tout le contenu** de ce dossier (pas seulement `www/index.html`).
2. Attends la fin de l'action GitHub **Construire l'APK Android** dans l'onglet **Actions**.
3. Ouvre l'exécution terminée, descends à **Artifacts**, puis télécharge `KorixCraft-APK`.
4. Décompresse l'artefact : il contient `app-debug.apk`, installable sur Android.

Tu peux aussi lancer la compilation manuellement depuis Actions avec **Run workflow**.

## Tester le jeu dans un navigateur

Ouvre `www/index.html`. Le jeu de base fonctionne localement dans un navigateur récent.

## Mods

Le jeu propose un chargeur de mods JavaScript. Les mods sont du code exécutable : n'installe que des mods de confiance. L'exemple est dans `mods-exemple.js`.

## Important

- Le ZIP fourni est le **projet source prêt à envoyer sur GitHub**, pas un APK déjà compilé.
- GitHub Actions compile automatiquement l'APK et le met à disposition dans les artefacts de l'exécution.
- Cette première version est solo et hors ligne ; elle n'inclut pas de multijoueur ni de publication automatique sur le Play Store.
