# Serveur vidéo Anime Révolution

L'API FastAPI et le site web sont réunis dans `site/` et déployés sur le
même projet Vercel. Aucun serveur Render séparé n'est nécessaire.

## Fonctionnement sur Vercel

- `site/main.py` charge l'API FastAPI et sert les pages HTML/CSS/JavaScript.
- `site/requirements.txt` déclare FastAPI pour le runtime Python Vercel.
- Le projet Vercel utilise `site` comme Root Directory et le preset FastAPI.
- Le site appelle l'API sur son propre domaine : `/api/...`.

## Variables Vercel

Déjà configurées pour le projet :
- `SUPABASE_URL`
- `SUPABASE_PUBLISHABLE_KEY` (clé publique utilisée pour les lectures protégées par RLS)

À ajouter manuellement dans les variables d'environnement Vercel :
- `SUPABASE_SECRET_KEY` : clé secrète Supabase, nécessaire uniquement aux écritures administrateur.
  L'ancienne `SUPABASE_SERVICE_ROLE_KEY` est également acceptée.
- `ADMIN_API_KEY` : mot de passe administrateur choisi par toi.

Ajoute les clés secrètes en type **Sensitive/Secret** pour Production
(et Preview si tu testes aussi les aperçus), puis redéploie. Ne copie jamais
une clé secrète dans un fichier du site ni dans un message.

## Routes

- `GET /` : page d'accueil.
- `GET /api/health` : état de l'API.
- `GET /api/anime/{anime_id}/episodes` : liste les épisodes.
- `POST /api/anime/{anime_id}/episodes` : ajoute un épisode (clé admin requise).
- `GET /api/videos/{catalog_id}` : liste les vidéos d'un élément du catalogue.
- `POST /api/videos/{catalog_id}` : ajoute une vidéo (clé admin requise).
- `DELETE /api/videos/{catalog_id}/{video_id}` : supprime une vidéo (clé admin requise).

Les URL vidéo doivent être en HTTPS et correspondre à des contenus que tu es
autorisé à diffuser. L'API ne télécharge, ne copie et ne contourne aucune source
vidéo tierce.


## Ajouter des épisodes par saison

Dans `/admin.html`, utilise l'identifiant AniList de l'anime.
Le champ « Saison / épisode » accepte notamment `S1E01`, `S1E02`,
`S2E01` ou un simple numéro comme `1`. Les entrées au format SxEy
sont automatiquement regroupées par saison sur la fiche anime.
Ajoute uniquement des URL HTTPS de vidéos que tu as le droit de diffuser.
L'API ne fournit pas elle-même un catalogue d'épisodes vidéo : elle conserve
les liens ajoutés par l'administrateur et le lecteur les lit dans le navigateur.


## Importer plusieurs épisodes

La page `/admin.html` propose aussi un import groupé (maximum 100 entrées par lot).
Après connexion avec la clé administrateur et saisie de l'identifiant AniList,
colle un tableau JSON de ce type :

```json
[
  {
    "title": "Titre de l’épisode 1",
    "episode_number": "S1E01",
    "video_url": "https://exemple.org/video-autorisee.mp4",
    "video_type": "mp4"
  },
  {
    "title": "Titre de l’épisode 2",
    "episode_number": "S1E02",
    "video_url": "https://exemple.org/playlist-autorisee.m3u8",
    "video_type": "hls"
  }
]
```

Chaque entrée est envoyée à l'API existante séparément. Le résumé final indique
combien ont été ajoutées et combien ont échoué. L'import groupé ne recherche
pas et ne télécharge pas de vidéos : il enregistre uniquement les URL fournies
par l'administrateur, qui doit disposer des droits de diffusion nécessaires.
