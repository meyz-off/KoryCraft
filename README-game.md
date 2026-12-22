# KorixCraft — jeu sandbox HTML

## Lancer
Décompressez l'archive puis ouvrez `index.html` dans le navigateur du téléphone.
Le jeu fonctionne sans serveur et sans installation. Sur certains navigateurs, le chargement de modules JavaScript depuis `file://` peut être bloqué : dans ce cas, ouvrez le dossier avec un petit serveur local ou utilisez un navigateur qui autorise les modules locaux.

## Jouer
- Touchez une case autour du personnage pour la sélectionner.
- Boutons Miner et Placer.
- Sélectionnez un bloc dans la barre.
- Déplacement : flèches ou WASD sur clavier.
- Sauver exporte une sauvegarde JSON.

## Créer un mod
Un mod est un fichier `.js` qui exporte une fonction `activate(api)`. Exemple dans `mods/exemple.js`.
Dans le jeu, appuyez sur « Charger un mod » et choisissez votre fichier.
L'API est exposée dans `window.KorixCraft`.

API actuelle : `api.version`, `api.blocks`, `api.notify(message)`, `api.getPlayer()`,
`api.getBlock(x,y)`, `api.addItem(nomDuBloc, quantité)`, `api.on('mine'|'place', callback)`,
`api.registerBlock(nom, couleur)` et `api.say(message)`.

Attention : un mod JavaScript chargé peut exécuter du code dans la page. Ne chargez que des mods provenant de personnes de confiance.
