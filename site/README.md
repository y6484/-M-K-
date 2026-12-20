# Anime Révolution — site

Site catalogue en français, avec une interface sombre, violette et rose adaptée aux mobiles.

## Pages et fonctionnalités
- `index.html` : accueil, recherche par titre, filtres par format, catalogue des tendances et chargement progressif.
- `anime.html?id=ID` : fiche détaillée (résumé, genres, studio, épisodes, durée, note et popularité).
- `favoris.html` : liste personnelle enregistrée dans le navigateur de l'appareil.
- Navigation mobile fixe en bas de l'écran.

## Données
Le catalogue et les fiches utilisent l'API GraphQL publique d'AniList (`https://graphql.anilist.co`). Une connexion Internet est nécessaire. Les requêtes excluent les entrées réservées aux adultes.

## Lancer et publier
Ouvre `index.html` avec un serveur web local. Pour publier sur un hébergement statique, configure `site/` comme répertoire racine.

## Lecture vidéo
Le site est actuellement un catalogue de découverte, pas un lecteur vidéo. Aucune source de streaming non autorisée n'est intégrée. Toute lecture future devra passer par des diffuseurs qui disposent des droits nécessaires.

## Conservation des favoris
Les favoris sont enregistrés avec le stockage local du navigateur. Ils ne sont pas synchronisés entre plusieurs appareils et ne nécessitent pas de compte.
