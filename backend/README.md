# Anime Révolution Video API

API FastAPI hébergée séparément du site et du bot WhatsApp. Les vidéos restent hébergées sur un stockage/service externe autorisé ; Supabase conserve uniquement leurs métadonnées et leurs URL HTTPS.

## Variables Vercel nécessaires

- `SUPABASE_URL` : URL du projet `anime-revolution-db`
- `SUPABASE_SERVICE_ROLE_KEY` : clé secrète du serveur (ne jamais la mettre dans le site)
- `ADMIN_API_KEY` : mot de passe secret pour ajouter/supprimer des vidéos
- `ALLOWED_ORIGINS` : `https://anime-revolution.vercel.app`

## Routes

- `GET /` : état de l'API
- `GET /api/anime/{anilist_id}/episodes` : épisodes publics d'un anime
- `POST /api/anime/{anilist_id}/episodes` : ajouter un épisode (en-tête `X-Admin-Key`)
- `GET /api/videos/{catalog_id}` : vidéos publiques pour un identifiant de catalogue (anime, film ou autre)
- `POST /api/videos/{catalog_id}` : ajouter une vidéo (admin)
- `DELETE /api/videos/{catalog_id}/{video_id}` : supprimer une vidéo (admin)

Exemple JSON :
```json
{
  "title": "Épisode 1",
  "episode_number": "1",
  "video_url": "https://media.example.com/video.mp4",
  "video_type": "mp4"
}
```

Formats du lecteur web : MP4, HLS (.m3u8) et vidéos YouTube dont l'intégration est autorisée. Le serveur ne récupère pas et n'héberge pas de vidéos : il référence uniquement des contenus dont tu as les droits de diffusion. Les URL doivent être HTTPS et le serveur vidéo doit autoriser les requêtes cross-origin (CORS) pour les flux lus dans le navigateur.


## Déploiement Render

Le dépôt contient un fichier `render.yaml` à sa racine. Dans Render, crée un **Blueprint** à partir du dépôt `y6484/-M-K-` et sélectionne ce fichier. Le service utilise le dossier `backend`, installe `requirements.txt`, puis démarre avec Uvicorn.

Render demandera les trois secrets marqués `sync: false` :
- `SUPABASE_URL` : `https://cxvsnxnpfdtpiwckamvw.supabase.co`
- `SUPABASE_SERVICE_ROLE_KEY` : clé secrète du projet Supabase `anime-revolution-db`
- `ADMIN_API_KEY` : crée un mot de passe administrateur long et unique

Ne publie jamais ces deux clés secrètes dans GitHub ou dans les fichiers du site. L'URL publique Render sera créée par Render après le déploiement. Il faudra ensuite la renseigner dans la configuration publique du site pour que celui-ci utilise cette API.

Ce service stocke les références de vidéos fournies par l'administrateur. Il ne collecte pas de vidéos et ne fournit pas de droits de diffusion.
