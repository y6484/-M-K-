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
