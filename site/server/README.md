# Serveur vidéo Anime Révolution

L'API FastAPI est intégrée au site dans le dossier `site/` et est conçue
pour être exécutée comme une fonction Python sur Vercel.

## Déploiement Vercel

Le projet Vercel doit utiliser le dossier racine `site`. Vercel détecte
FastAPI grâce à `requirements.txt` et charge `main.py`. Ce point d'entrée
sert aussi les pages HTML, CSS et JavaScript du site.

Aucun service Render séparé n'est nécessaire.

## Variables d'environnement Vercel

Dans les paramètres du projet Vercel, ajouter ces variables pour Production
(et Preview si tu souhaites tester aussi les aperçus) :

- `SUPABASE_URL` : URL du projet Supabase Anime Révolution.
- `SUPABASE_SERVICE_ROLE_KEY` : clé secrète Supabase, uniquement côté serveur.
- `ADMIN_API_KEY` : mot de passe administrateur choisi par toi.

Ne partage jamais ces valeurs dans le code du site ou dans une conversation.
Après leur ajout, relancer un déploiement.

## Routes

- `GET /` : page d'accueil du site.
- `GET /api/health` : état de l'API.
- `GET /api/anime/{anime_id}/episodes` : liste les épisodes.
- `POST /api/anime/{anime_id}/episodes` : ajoute un épisode (clé admin requise).
- `GET /api/videos/{catalog_id}` : liste les vidéos d'un élément du catalogue.
- `POST /api/videos/{catalog_id}` : ajoute une vidéo (clé admin requise).
- `DELETE /api/videos/{catalog_id}/{video_id}` : supprime une vidéo (clé admin requise).

Les liens vidéo doivent être en HTTPS et correspondre à des contenus que tu es
autorisé à diffuser. L'API ne télécharge, ne copie et ne contourne aucune source
vidéo tierce.
