# Serveur vidéo Anime Révolution

Ce dossier contient le code source Python de l'API vidéo, rangé dans `site/server/` comme demandé.

## Important : hébergement

Le site Vercel actuel est servi comme un site web statique. Vercel ne démarre pas automatiquement un processus Python permanent simplement parce que ces fichiers sont dans `site/`. Ces fichiers sont donc présents dans le dépôt, mais **le serveur n'est pas lancé par le site**.

Pour lancer ce serveur dans un environnement Python :

```bash
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000
```

Variables à configurer uniquement côté serveur :
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `ADMIN_API_KEY`
- `ALLOWED_ORIGINS`

Ne place jamais la clé `SUPABASE_SERVICE_ROLE_KEY` dans les fichiers publics du site.

## API

- `GET /` : état du serveur
- `GET /api/anime/{anime_id}/episodes` : épisodes d'un anime
- `POST /api/anime/{anime_id}/episodes` : ajouter un épisode (clé admin requise)
- `GET /api/videos/{catalog_id}` : vidéos d'un élément du catalogue
- `POST /api/videos/{catalog_id}` : ajouter une vidéo (clé admin requise)
- `DELETE /api/videos/{catalog_id}/{video_id}` : supprimer une vidéo (clé admin requise)

Les URL vidéo doivent être en HTTPS et provenir de contenus que tu es autorisé à diffuser. Ce serveur ne récupère pas de flux depuis des sites tiers et n'intègre pas de scraper AnimePahe/Anipy.
