# Anime Révolution API

Backend Python séparé du site statique et du bot WhatsApp.

## Démarrer en local

```bash
cd backend
python -m pip install -r requirements.txt
ADMIN_API_KEY="change-moi-avec-une-cle-secrete" uvicorn main:app --host 0.0.0.0 --port 8000
```

- Vérification : `GET /`
- Épisodes publics : `GET /api/anime/{anilist_id}/episodes`
- Ajouter un épisode : `POST /api/anime/{anilist_id}/episodes` avec l'en-tête `X-Admin-Key`
- Supprimer un épisode : `DELETE /api/anime/{anilist_id}/episodes/{episode_id}` avec le même en-tête.

Exemple de corps JSON pour un épisode que tu es autorisé à diffuser :

```json
{
  "season": 1,
  "episode_number": 1,
  "title": "Épisode 1",
  "video_url": "https://media.example.com/anime/episode-1.mp4"
}
```

Configure `ADMIN_API_KEY` comme variable secrète sur l'hébergeur et `DATABASE_PATH` vers un stockage persistant. Configure `ALLOWED_ORIGINS` avec le domaine du site. Sans stockage persistant, les données SQLite peuvent être perdues lors d'un redéploiement.

Le backend ne fournit aucune vidéo. Il enregistre uniquement les liens HTTPS ajoutés par l'administrateur après vérification des droits de diffusion. Ne mets jamais la clé admin dans le JavaScript du site.
