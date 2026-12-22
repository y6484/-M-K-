# ANIME RÉVOLUTION — SOURCE COMPLÈTE DU SITE POUR DEEPSEEK

Ce document rassemble les fichiers texte actuels du site depuis le dépôt `y6484/-M-K-`. Utilise-le comme contexte de lecture. Les fichiers source originaux restent dans leurs chemins habituels sous `site/`. Pour une modification, travaille dans le dépôt et modifie les fichiers originaux concernés, pas seulement cette archive documentaire. Lis d'abord `DEEPSEEK.md`. Ne touche pas au bot WhatsApp situé hors de `site/`. Ce document ne contient pas de secrets ni de fichiers binaires.

## Fichier : `DEEPSEEK.md`

```markdown
# DEEPSEEK PROJECT GUIDE — ANIME RÉVOLUTION

You are working inside the existing GitHub repository `y6484/-M-K-`.
The anime website is located in `site/`. The repository also contains an existing WhatsApp bot and backend code. The website is deployed at https://anime-revolution.vercel.app.

## Critical safety rules
- Work on the anime website in `site/` unless a requested website feature genuinely requires a backend change.
- Do not rewrite, rename, delete, or break the WhatsApp bot files in the repository root, `Digix/`, or unrelated backend files.
- Do not replace the existing architecture before inspecting it.
- Do not remove working features to make room for new ones.
- Do not invent APIs, endpoints, credentials, streaming sources, or successful tests.
- Never commit secrets, API keys, passwords, tokens, or private user data.
- Before editing, inspect the relevant files and their callers. After editing, summarize exact files changed and checks performed.
- Prefer small, compatible changes. Preserve mobile responsiveness, accessibility, French language, and the existing dark violet/pink visual identity.
- Do not install packages or alter deployment configuration unless the feature requires it.

## Current website architecture
- `site/index.html`: home page, navigation, search, catalogue sections.
- `site/styles.css`: shared visual styling.
- `site/app.js`: AniList catalogue search, format filters, pagination, favourites.
- `site/anime.html`: anime detail page.
- `site/anime.js`: anime details, favourites, authorised video player, episode list.
- `site/favoris.html` and `site/favorites.js`: locally stored favourites.
- `site/config.js`: same-domain backend API base URL.
- `site/main.py`: FastAPI/static-file integration.
- `site/server/`: website API implementation; inspect before changing.
- `site/requirements.txt`: Python dependencies for the website.
- `backend/`, root files and `Digix/`: separate existing bot/backend project; do not alter for ordinary website work.

## Existing website behavior to preserve
- French anime catalogue powered by AniList GraphQL.
- Search by title, format filters (series, films, OVA/specials), trending results and pagination.
- Anime detail pages with synopsis, genres, studio, episode count, duration, score and popularity.
- Favourites stored in browser localStorage under `anime-revolution-favorites`.
- Mobile bottom navigation and responsive dark violet/pink interface.
- Official streaming links from AniList where available.
- Video player accepts user-provided HTTPS MP4/HLS URLs and supported YouTube embeds.
- Episode list is loaded from the website's own API when configured.
- Adult catalogue entries are excluded.

## Video and copyright constraints
Do not scrape, extract, proxy, download, or embed unauthorized streams from third-party anime sites. Do not add AnimePahe scraping or assume that installing an unrelated Python package creates a legal video API. A playback feature must use videos and streams the site owner is authorized to distribute, or official provider embeds/links. Keep provider restrictions, country availability, and CORS limitations clear.

## Required workflow for every feature request
1. Read this guide and `site/FEATURES.json`.
2. Inspect the current implementation and related files.
3. State the implementation plan briefly.
4. Implement only the requested feature, reusing existing patterns.
5. Check syntax and references; run available tests/build checks when possible.
6. Update `site/FEATURES.json` only when feature status actually changes.
7. Report: what changed, files changed, how to test, and any limitation.
8. If a test cannot be run, say so honestly.

## Output expectations
Provide complete contents for files you change when asked for code. Do not return pseudocode as if it were implemented. Do not claim deployment succeeded unless a deployment result confirms it.

```

---

## Fichier : `site/README.md`

```markdown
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

## Visionnage
Les fiches récupèrent les liens de type `STREAMING` exposés par AniList et ouvrent les services référencés dans un nouvel onglet. La disponibilité dépend du pays et de l'abonnement. Le site ne copie, ne relaie et n'héberge aucun flux vidéo. Anipy-server n'est pas installé : il s'agit d'un service Python distinct, qui nécessiterait un hébergement backend et une source vidéo dont les droits de diffusion sont établis.

## Conservation des favoris
Les favoris sont enregistrés avec le stockage local du navigateur. Ils ne sont pas synchronisés entre plusieurs appareils et ne nécessitent pas de compte.

```

---

## Fichier : `site/FEATURES.json`

```json
{
  "project": {
    "name": "Anime Révolution",
    "repository": "y6484/-M-K-",
    "website_directory": "site/",
    "production_url": "https://anime-revolution.vercel.app",
    "language": "fr",
    "design": {
      "theme": "dark",
      "palette": ["deep violet", "luminous violet", "pink accents"],
      "responsive": true
    }
  },
  "ai_development_rules": {
    "inspect_before_editing": true,
    "preserve_existing_features": true,
    "website_scope": "site/",
    "protect_unrelated_whatsapp_bot": true,
    "no_secrets_in_repository": true,
    "no_fake_apis_or_test_claims": true,
    "require_authorized_video_sources": true
  },
  "implemented_features": [
    {
      "id": "catalogue-anilist",
      "name": "Catalogue anime AniList",
      "status": "implemented",
      "files": ["site/index.html", "site/app.js"],
      "details": "Catalogue français chargé depuis AniList GraphQL, avec tendances et affichage par cartes."
    },
    {
      "id": "search",
      "name": "Recherche par titre",
      "status": "implemented",
      "files": ["site/index.html", "site/app.js"]
    },
    {
      "id": "format-filters",
      "name": "Filtres séries, films et OVA",
      "status": "implemented",
      "files": ["site/index.html", "site/app.js"]
    },
    {
      "id": "pagination",
      "name": "Chargement progressif du catalogue",
      "status": "implemented",
      "files": ["site/app.js"]
    },
    {
      "id": "anime-details",
      "name": "Fiche détaillée d'un anime",
      "status": "implemented",
      "files": ["site/anime.html", "site/anime.js"]
    },
    {
      "id": "local-favourites",
      "name": "Favoris enregistrés sur l'appareil",
      "status": "implemented",
      "files": ["site/favoris.html", "site/favorites.js", "site/app.js", "site/anime.js"],
      "details": "Stockage local du navigateur; pas de synchronisation entre appareils."
    },
    {
      "id": "official-streaming-links",
      "name": "Liens vers les plateformes de diffusion référencées",
      "status": "implemented",
      "files": ["site/anime.js"],
      "details": "Liens officiels AniList; disponibilité variable selon pays et abonnement."
    },
    {
      "id": "authorized-player",
      "name": "Lecteur vidéo MP4, HLS et YouTube autorisés",
      "status": "implemented",
      "files": ["site/anime.html", "site/anime.js"],
      "details": "Le lecteur ne fournit pas de catalogue vidéo automatique. L'utilisateur doit fournir une source autorisée."
    },
    {
      "id": "episode-api",
      "name": "Chargement des épisodes depuis le backend du site",
      "status": "partial",
      "files": ["site/anime.js", "site/config.js", "site/main.py", "site/server/"],
      "details": "L'interface interroge /api/anime/{id}/episodes; vérifier l'implémentation serveur avant d'annoncer la fonctionnalité complète."
    },
    {
      "id": "mobile-navigation",
      "name": "Navigation mobile fixe",
      "status": "implemented",
      "files": ["site/index.html", "site/anime.html", "site/favoris.html", "site/styles.css"]
    }
  ],
  "planned_features": [
    {
      "id": "watch-progress",
      "name": "Reprendre la lecture et mémoriser la progression",
      "status": "planned",
      "priority": "high",
      "requirements": "Sauvegarder la progression localement par anime/épisode uniquement pour les vidéos autorisées."
    },
    {
      "id": "watchlist",
      "name": "Liste à regarder",
      "status": "planned",
      "priority": "medium",
      "requirements": "Créer une liste distincte des favoris sans casser le stockage existant."
    },
    {
      "id": "genre-discovery",
      "name": "Découverte par genres",
      "status": "planned",
      "priority": "medium",
      "requirements": "Utiliser les données AniList et garder les filtres compatibles avec la recherche."
    },
    {
      "id": "catalogue-error-retry",
      "name": "Bouton réessayer en cas d'erreur réseau",
      "status": "planned",
      "priority": "medium",
      "requirements": "Ajouter un état d'erreur accessible sans bloquer la navigation."
    }
  ],
  "status_values": ["implemented", "partial", "planned", "blocked"],
  "update_policy": "DeepSeek must update feature status only after inspecting and implementing or verifying the feature."
}

```

---

## Fichier : `site/index.html`

```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#090711">
  <meta name="description" content="Anime Révolution — découvre les univers anime, les nouveautés et les classiques.">
  <title>Anime Révolution</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="./styles.css">
  <script src="./app.js" defer></script>
</head>
<body>
  <div class="ambient ambient-one"></div><div class="ambient ambient-two"></div>
  <header class="topbar">
    <a class="brand" href="./index.html" aria-label="Anime Révolution accueil"><span class="brand-mark">AR</span><span>ANIME <b>RÉVOLUTION</b></span></a>
    <nav class="desktop-nav" aria-label="Navigation principale">
      <a class="active" href="#accueil">Accueil</a><a href="#catalogue">Catalogue</a><a href="#decouvrir">Découvrir</a><a href="./favoris.html">Favoris</a>
    </nav>
    <form class="search top-search" id="search-form"><span aria-hidden="true">⌕</span><input id="search-input" type="search" placeholder="Rechercher un anime..." aria-label="Rechercher un anime"><button aria-label="Lancer la recherche">↵</button></form>
  </header>
  <main>
    <section class="hero" id="accueil">
      <div class="hero-copy">
        <p class="eyebrow"><span class="live-dot"></span> TON UNIVERS ANIME COMMENCE ICI</p>
        <h1>Entre dans<br>la <span>révolution.</span></h1>
        <p class="hero-text">Explore les grandes aventures, découvre les nouveautés et retrouve les univers qui te passionnent.</p>
        <div class="hero-actions"><a class="primary-button" href="#catalogue">Explorer le catalogue <span>↗</span></a><a class="text-button" href="./favoris.html">♥ Ma liste de favoris</a></div>
        <div class="hero-foot"><span>ANIME • CULTURE • PASSION</span><span class="hero-line"></span><span>ÉDITION FRANÇAISE</span></div>
      </div>
      <div class="hero-art" aria-label="Illustration graphique Anime Révolution">
        <div class="art-orbit orbit-a"></div><div class="art-orbit orbit-b"></div>
        <div class="art-core"><span>アニメ</span><strong>REVOLUTION</strong><small>DISCOVER YOUR NEXT WORLD</small></div>
        <span class="art-star star-a">✦</span><span class="art-star star-b">✧</span><span class="art-label">EST. 2026</span>
      </div>
    </section>
    <section class="section" id="catalogue">
      <div class="section-heading"><div><p class="eyebrow">À EXPLORER</p><h2>Le catalogue <span>anime</span></h2></div><p class="section-note" id="result-note">Une sélection à découvrir</p></div>
      <div class="filters" role="group" aria-label="Filtres du catalogue">
        <button class="filter active" data-filter="ALL">Tout</button><button class="filter" data-filter="TV">Séries</button><button class="filter" data-filter="MOVIE">Films</button><button class="filter" data-filter="OVA">OVA & spéciaux</button>
      </div>
      <div class="anime-grid" id="anime-grid"><div class="loading-state">Chargement du catalogue<span>•••</span></div></div>
      <div class="load-more-wrap"><button class="primary-button load-more" id="load-more" type="button">Afficher plus</button></div>
    </section>
    <section class="discovery" id="decouvrir">
      <div><p class="eyebrow">À TOI DE JOUER</p><h2>Ta prochaine aventure<br><span>t'attend.</span></h2><p>Recherche un titre, explore les genres et construis ta liste de découvertes.</p></div>
      <a class="primary-button" href="#catalogue">Trouver un anime <span>↗</span></a>
    </section>
  </main>
  <footer><a class="brand footer-brand" href="./index.html"><span class="brand-mark">AR</span><span>ANIME <b>RÉVOLUTION</b></span></a><p>Informations de catalogue et visuels fournis par AniList. Les vidéos doivent provenir de diffuseurs autorisés.</p><span>© 2026 ANIME RÉVOLUTION</span></footer>
  <nav class="mobile-nav" aria-label="Navigation mobile">
    <a class="selected" href="#accueil"><span>⌂</span>Accueil</a><a href="#catalogue"><span>▦</span>Catalogue</a><a href="#decouvrir"><span>✦</span>Découvrir</a><a href="./favoris.html"><span>♥</span>Favoris</a>
  </nav>
</body>
</html>
```

---

## Fichier : `site/styles.css`

```css
.mobile-nav{display:none}
.favorite-detail{border:0;cursor:pointer;margin-right:12px}.favorite-detail.is-saved{filter:saturate(1.25)}.detail-external{display:inline-block;margin-top:12px}
:root{color-scheme:dark;--bg:#090711;--panel:#13101f;--muted:#a6a0b7;--white:#f8f6ff;--violet:#9b63ff;--pink:#ff63ba;--line:rgba(255,255,255,.1)}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--bg);color:var(--white);font-family:"DM Sans",sans-serif;overflow-x:hidden}.ambient{position:absolute;width:420px;height:420px;border-radius:50%;filter:blur(130px);opacity:.16;pointer-events:none}.ambient-one{background:#713cff;top:80px;left:-230px}.ambient-two{background:#e53eaa;top:400px;right:-260px}
.topbar{height:78px;max-width:1220px;margin:auto;padding:0 28px;display:flex;align-items:center;justify-content:space-between;gap:28px;position:relative;z-index:2;border-bottom:1px solid var(--line)}.brand{display:flex;align-items:center;gap:11px;color:var(--white);text-decoration:none;font:700 13px "Space Grotesk",sans-serif;letter-spacing:1.2px;white-space:nowrap}.brand b{color:#c39bff}.brand-mark{display:grid;place-items:center;width:37px;height:37px;border-radius:12px;background:linear-gradient(135deg,#9c5cff,#ed5fb5);font:700 13px "Space Grotesk";box-shadow:0 5px 25px #9b63ff55}.desktop-nav{display:flex;gap:30px}.desktop-nav a{color:var(--muted);text-decoration:none;font-size:13px}.desktop-nav a:hover,.desktop-nav a.active{color:#fff}.search{display:flex;align-items:center;gap:9px;border:1px solid var(--line);background:#ffffff08;border-radius:12px;padding:7px 9px;color:#c7bddb}.search input{width:175px;background:none;border:0;outline:0;color:white;font:13px "DM Sans"}.search button{border:0;background:#ffffff12;color:white;border-radius:7px;padding:5px 9px}
main{max-width:1220px;margin:auto;padding:0 28px}.hero{min-height:510px;display:grid;grid-template-columns:1.05fr .95fr;align-items:center;gap:30px;padding:52px 0 64px}.eyebrow{font-size:10px;font-weight:800;letter-spacing:2px;color:#c39bff}.live-dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:#ff63ba;box-shadow:0 0 12px #ff63ba;margin-right:8px}.hero h1,.section h2,.discovery h2{font:700 clamp(42px,6vw,76px)/.99 "Space Grotesk",sans-serif;letter-spacing:-3px;margin:20px 0}.hero h1 span,.section h2 span,.discovery h2 span{background:linear-gradient(90deg,#ad7bff,#ff75c7);background-clip:text;color:transparent}.hero-text{max-width:470px;color:var(--muted);font-size:15px;line-height:1.8}.hero-actions{display:flex;align-items:center;gap:22px;margin-top:30px}.primary-button{display:inline-flex;align-items:center;gap:20px;padding:14px 18px;border-radius:11px;background:linear-gradient(110deg,#8c52f6,#d94eae);color:white;text-decoration:none;font-size:13px;font-weight:700;box-shadow:0 9px 35px #9b63ff30}.primary-button span{font-size:17px}.text-button{color:#d8cdec;text-decoration:none;font-size:12px}.hero-foot{display:flex;align-items:center;gap:13px;margin-top:60px;color:#777187;font-size:9px;letter-spacing:1.5px}.hero-line{width:45px;height:1px;background:#7653aa}.hero-art{height:370px;position:relative;display:grid;place-items:center;overflow:hidden}.hero-art:before{content:"";position:absolute;width:250px;height:250px;border-radius:50%;background:linear-gradient(135deg,#8a4bff66,#ef55b455);filter:blur(55px)}.art-orbit{position:absolute;border:1px solid #b78cff44;border-radius:50%;transform:rotate(-25deg)}.orbit-a{width:330px;height:175px}.orbit-b{width:270px;height:320px;transform:rotate(55deg);border-color:#ff7ac044}.art-core{width:220px;height:220px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:radial-gradient(circle at 30% 25%,#38245b,#130e22 68%);border:1px solid #c69aff55;box-shadow:0 0 70px #9458ff33,inset 0 0 40px #9b63ff22;transform:rotate(-8deg)}.art-core span{font-size:42px;color:#d7b8ff}.art-core strong{font:700 17px "Space Grotesk";letter-spacing:2px}.art-core small{font-size:7px;letter-spacing:2px;color:#b5a7cb}.art-star{position:absolute;color:#f8c1ff;font-size:35px}.star-a{top:48px;right:75px}.star-b{bottom:48px;left:72px}.art-label{position:absolute;right:22px;bottom:40px;color:#9e8eaf;font-size:9px;letter-spacing:2px}
.section{padding:42px 0 72px;border-top:1px solid var(--line)}.section-heading{display:flex;align-items:end;justify-content:space-between}.section h2{font-size:38px;letter-spacing:-1.5px;margin:10px 0 0}.section-note{font-size:12px;color:var(--muted)}.filters{display:flex;gap:8px;margin:26px 0}.filter{border:1px solid var(--line);background:#ffffff08;color:#aaa2b9;border-radius:20px;padding:9px 15px;font:600 11px "DM Sans";cursor:pointer}.filter.active,.filter:hover{background:#9b63ff24;color:#e3d1ff;border-color:#9b63ff88}.anime-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:18px}.anime-card{min-width:0;background:linear-gradient(180deg,#171323,#100d19);border:1px solid var(--line);border-radius:13px;overflow:hidden;transition:transform .2s,border-color .2s}.anime-card:hover{transform:translateY(-5px);border-color:#9b63ff88}.poster-wrap{aspect-ratio:3/4;position:relative;background:#211934;overflow:hidden}.poster-wrap img{width:100%;height:100%;object-fit:cover;display:block}.type-tag{position:absolute;top:9px;left:9px;padding:5px 8px;border-radius:6px;background:#090711d9;color:#e4d4ff;font-size:9px;font-weight:700}.card-info{padding:12px}.card-info h3{font:600 13px "Space Grotesk";margin:0 0 7px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.card-meta{display:flex;justify-content:space-between;gap:8px;color:#a49bb4;font-size:10px}.score{color:#f4c77b}.loading-state,.empty-state{grid-column:1/-1;padding:55px 15px;text-align:center;color:var(--muted);border:1px dashed var(--line);border-radius:13px;font-size:13px}.loading-state span{display:block;color:#c18cff;letter-spacing:5px;margin-top:10px}.discovery{margin:0 0 65px;padding:36px 40px;border:1px solid #9b63ff3b;border-radius:18px;background:radial-gradient(ellipse at 85% 50%,#8d4fff2a,transparent 55%),#151020;display:flex;align-items:center;justify-content:space-between;gap:25px}.discovery h2{font-size:36px;letter-spacing:-1px;margin:12px 0}.discovery p:not(.eyebrow){color:var(--muted);font-size:13px;line-height:1.7;max-width:440px}.discovery .primary-button{white-space:nowrap}footer{max-width:1220px;margin:auto;padding:25px 28px 32px;border-top:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;gap:20px}footer p{max-width:430px;color:#827b91;font-size:10px;line-height:1.6}footer>span{font-size:9px;letter-spacing:1px;color:#777187}
@media(max-width:850px){.topbar{gap:15px}.desktop-nav{display:none}.top-search{margin-left:auto}.hero{min-height:440px}.anime-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.hero-art{height:300px}.art-core{width:185px;height:185px}}
@media(max-width:560px){.topbar{height:66px;padding:0 17px}.brand{font-size:11px;gap:8px}.brand-mark{width:33px;height:33px}.top-search{padding:6px 8px}.top-search input{width:min(28vw,115px);font-size:11px}.top-search button{display:none}main{padding:0 17px}.hero{grid-template-columns:1fr;padding:54px 0 38px;gap:0}.hero h1{font-size:56px}.hero-text{font-size:13px}.hero-art{height:245px;grid-row:1;margin-bottom:12px}.art-core{width:155px;height:155px}.art-core span{font-size:32px}.art-core strong{font-size:14px}.orbit-a{width:270px;height:145px}.orbit-b{width:220px;height:260px}.hero-foot{margin-top:38px;font-size:8px}.hero-actions{gap:14px;flex-wrap:wrap}.primary-button{padding:13px 14px;font-size:11px}.section{padding:32px 0 48px}.section h2{font-size:31px}.section-heading{align-items:start;gap:12px;flex-direction:column}.section-note{margin:0}.filters{overflow:auto;padding-bottom:5px}.filter{white-space:nowrap}.anime-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.card-info{padding:10px}.card-info h3{font-size:12px}.discovery{padding:25px 20px;align-items:flex-start;flex-direction:column;margin-bottom:42px}.discovery h2{font-size:32px}footer{padding:22px 17px;align-items:flex-start;flex-direction:column;gap:10px}.footer-brand{margin-bottom:4px}footer p{margin:0}}


/* Fiches individuelles */
.detail-main{max-width:1120px;min-height:65vh;margin:0 auto;padding:35px 28px 65px}
.back-link,.back-mobile{color:#cdb6f4;text-decoration:none;font-size:12px}
.back-mobile{display:none}
.detail-loading{padding:80px 15px;text-align:center;color:var(--muted)}
.detail-hero{position:relative;display:grid;grid-template-columns:230px 1fr;align-items:center;gap:38px;min-height:360px;padding:35px;border:1px solid var(--line);border-radius:18px;overflow:hidden;background:linear-gradient(90deg,#0d0a17 8%,rgba(13,10,23,.88) 58%,rgba(13,10,23,.72)),var(--detail-banner) center/cover}
.detail-poster{width:100%;max-width:220px;aspect-ratio:3/4;border-radius:12px;overflow:hidden;box-shadow:0 15px 50px #0009;border:1px solid #ffffff30}
.detail-poster img{width:100%;height:100%;object-fit:cover}
.detail-heading h1{font:700 clamp(32px,5vw,55px)/1.05 "Space Grotesk",sans-serif;letter-spacing:-1.8px;margin:12px 0}
.native-title{color:#aaa0b9;font-size:13px;margin:0 0 18px}
.detail-tags{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 25px}
.detail-tags span,.detail-chip{padding:7px 10px;border:1px solid #b68bff44;background:#9b63ff18;color:#e3d2ff;border-radius:20px;font-size:10px}
.detail-content{display:grid;grid-template-columns:1.5fr 1fr;gap:35px;padding:38px 4px}
.detail-content h2{font:700 29px "Space Grotesk";margin:8px 0 18px}
.detail-content h2 span{color:#c39bff}
.synopsis{color:#c0b9cd;font-size:14px;line-height:1.9;white-space:normal}
.genre-list{display:flex;flex-wrap:wrap;gap:8px;margin-top:22px}
.detail-facts{padding:22px;border:1px solid var(--line);border-radius:14px;background:#ffffff06}
.detail-facts dl{margin:0}
.detail-facts dl div{display:flex;justify-content:space-between;gap:15px;padding:12px 0;border-bottom:1px solid var(--line);font-size:12px}
.detail-facts dl div:last-child{border-bottom:0}
.detail-facts dt{color:#9991a9}.detail-facts dd{margin:0;text-align:right;color:#eee8fa;font-weight:600}
.detail-source{padding:18px 0;border-top:1px solid var(--line);color:#898195;font-size:11px}
.detail-source a{color:#c9a8ff}
@media(max-width:650px){
 .detail-main{padding:18px 17px 45px}.back-link{display:none}.back-mobile{display:inline-block;margin:0 0 14px}
 .detail-hero{grid-template-columns:105px 1fr;gap:17px;min-height:0;padding:19px 14px;background:linear-gradient(90deg,#0d0a17ed,#0d0a17d9),var(--detail-banner) center/cover}
 .detail-poster{max-width:105px}.detail-heading h1{font-size:25px;letter-spacing:-.7px;margin:8px 0}
 .detail-heading .eyebrow{font-size:8px;letter-spacing:1px}.native-title{font-size:10px;margin-bottom:10px}
 .detail-tags{gap:5px;margin:10px 0 14px}.detail-tags span{font-size:8px;padding:5px 7px}
 .detail-heading .primary-button{font-size:9px;padding:10px 11px;gap:8px}
 .detail-content{grid-template-columns:1fr;gap:20px;padding:27px 2px}
 .detail-content h2{font-size:25px}.synopsis{font-size:13px}
}

/* Favoris, pagination et interactions */
.anime-card{position:relative}
.anime-card-link{display:block;color:inherit;text-decoration:none}
.save-anime{position:absolute;right:9px;bottom:9px;width:34px;height:34px;border:1px solid #ffffff35;border-radius:50%;background:#090711dc;color:#fff;font-size:19px;cursor:pointer;z-index:1}
.save-anime.is-saved{color:#ff70bd;border-color:#ff70bd88;background:#291126}
.load-more-wrap{display:flex;justify-content:center;padding-top:28px}
.load-more{border:0;cursor:pointer}
.load-more:disabled{opacity:.55;cursor:wait}
.load-more[hidden]{display:none}
.favorites-main{min-height:65vh;padding-top:48px;padding-bottom:70px}
.favorites-heading{margin-bottom:28px}
.favorites-heading h1{font:700 clamp(34px,5vw,54px) "Space Grotesk";letter-spacing:-1.5px;margin:10px 0}
.favorites-heading h1 span{color:#c39bff}
.favorites-empty{grid-column:1/-1;padding:55px 20px;text-align:center;border:1px dashed var(--line);border-radius:14px;color:var(--muted)}
.favorites-empty a{color:#d2b5ff}
@media(max-width:560px){.mobile-nav{position:fixed;z-index:10;left:0;right:0;bottom:0;display:flex;justify-content:space-around;gap:4px;padding:9px 5px calc(9px + env(safe-area-inset-bottom));background:#0d0a17f2;border-top:1px solid var(--line);backdrop-filter:blur(16px)}.mobile-nav a{display:flex;flex-direction:column;align-items:center;gap:3px;color:#8f879f;text-decoration:none;font-size:9px;min-width:52px}.mobile-nav a span{font-size:18px}.mobile-nav a.selected{color:#d7b8ff}body{padding-bottom:65px}}


/* Liens de visionnage vers les diffuseurs officiels */
.watch-section{display:grid;grid-template-columns:1fr 1.15fr;gap:25px;align-items:center;margin:8px 0 24px;padding:25px;border:1px solid #9b63ff44;border-radius:16px;background:linear-gradient(110deg,#171124,#100d19)}
.watch-section h2{font:700 25px "Space Grotesk";margin:8px 0}
.watch-section h2 span{color:#c39bff}
.watch-note,.streaming-empty{color:var(--muted);font-size:12px;line-height:1.7}
.streaming-providers{display:grid;gap:9px}
.streaming-provider{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:13px 15px;border:1px solid #b68bff44;border-radius:10px;background:#9b63ff12;color:#f4edff;text-decoration:none;font-size:12px;font-weight:700}
.streaming-provider span+span{color:#c9a8ff;font-size:10px}
.streaming-provider:hover{border-color:#d58cff;background:#9b63ff25}
@media(max-width:650px){.watch-section{grid-template-columns:1fr;gap:12px;padding:19px 15px}.watch-section h2{font-size:22px}}

/* Lecteur vidéo intégré (sources autorisées uniquement) */
.player-section{margin:28px 0 22px;padding:24px;border:1px solid #9b63ff44;border-radius:16px;background:linear-gradient(145deg,#171124,#0d0a17)}
.player-heading h2{font:700 26px "Space Grotesk";margin:8px 0}
.player-heading h2 span{color:#c39bff}
.anime-player{display:block;width:100%;max-height:68vh;aspect-ratio:16/9;margin:18px 0;background:#030207;border:1px solid #ffffff18;border-radius:12px}
.player-source-form label{display:block;margin-bottom:8px;color:#d9c9f3;font-size:12px;font-weight:700}
.player-source-row{display:flex;gap:10px}
.player-source-row input{min-width:0;flex:1;padding:13px 14px;border:1px solid #ffffff20;border-radius:10px;background:#090711;color:#fff;font:12px "DM Sans"}
.player-source-row input:focus{outline:2px solid #9b63ff88}
.player-source-row .primary-button{border:0;cursor:pointer;white-space:nowrap}
.player-status{margin:10px 0 0;color:var(--muted);font-size:11px;line-height:1.6}
@media(max-width:560px){.player-section{padding:18px 14px}.player-heading h2{font-size:22px}.player-source-row{flex-direction:column}.player-source-row .primary-button{justify-content:center}}

.anime-youtube-frame{border:0;}

/* Bibliothèque d'épisodes connectée à l'API Anime Révolution */

.episode-library{margin-top:22px;padding-top:18px;border-top:1px solid rgba(255,255,255,.09)}
.episode-library h3{margin:0 0 12px;font:600 1rem "Space Grotesk",sans-serif;color:#fff}
.episode-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px}
.episode-item{width:100%;padding:12px 14px;text-align:left;border:1px solid rgba(190,130,255,.24);border-radius:12px;background:rgba(150,90,220,.09);color:#f7efff;font:500 .9rem "DM Sans",sans-serif;cursor:pointer;transition:background .2s,border-color .2s}
.episode-item:hover,.episode-item:focus-visible{background:rgba(190,110,255,.18);border-color:#c58cff;outline:none}

```

---

## Fichier : `site/app.js`

```javascript
const API = "https://graphql.anilist.co";
const grid = document.querySelector("#anime-grid");
const note = document.querySelector("#result-note");
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const moreButton = document.querySelector("#load-more");
let activeFormat = "ALL";
let lastQuery = "";
let page = 1;
let loading = false;
let hasMore = true;
const SAVED_KEY = "anime-revolution-favorites";

const query = `
query ($search: String, $format: MediaFormat, $page: Int) {
  Page(page: $page, perPage: 15) {
    pageInfo { hasNextPage }
    media(search: $search, type: ANIME, format: $format, isAdult: false, sort: TRENDING_DESC) {
      id
      title { romaji english }
      coverImage { large }
      format
      averageScore
      seasonYear
    }
  }
}`;

function escapeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}
function getSaved() {
  try { return JSON.parse(localStorage.getItem(SAVED_KEY) || "[]").map(Number); }
  catch { return []; }
}
function saveToggle(id) {
  const saved = getSaved();
  const next = saved.includes(Number(id)) ? saved.filter(value => value !== Number(id)) : [...saved, Number(id)];
  localStorage.setItem(SAVED_KEY, JSON.stringify(next));
  return next.includes(Number(id));
}
function formatLabel(format) {
  return ({TV:"SÉRIE", TV_SHORT:"SÉRIE", MOVIE:"FILM", OVA:"OVA", ONA:"ONA", SPECIAL:"SPÉCIAL"})[format] || "ANIME";
}
function card(item) {
  const title = item.title.english || item.title.romaji || "Anime sans titre";
  const image = item.coverImage?.large || "";
  const score = item.averageScore ? (item.averageScore / 10).toFixed(1) : "—";
  const year = item.seasonYear || "Année inconnue";
  const saved = getSaved().includes(Number(item.id));
  return `<article class="anime-card">
    <a class="anime-card-link" href="./anime.html?id=${encodeURIComponent(item.id)}" aria-label="Voir la fiche de ${escapeText(title)}">
      <div class="poster-wrap"><img src="${escapeText(image)}" alt="Visuel de ${escapeText(title)}" loading="lazy"><span class="type-tag">${formatLabel(item.format)}</span></div>
      <div class="card-info"><h3>${escapeText(title)}</h3><div class="card-meta"><span>${year}</span><span class="score">★ ${score}</span></div></div>
    </a>
    <button class="save-anime ${saved ? "is-saved" : ""}" data-save-id="${item.id}" aria-label="${saved ? "Retirer des favoris" : "Ajouter aux favoris"}" title="${saved ? "Retirer des favoris" : "Ajouter aux favoris"}">${saved ? "♥" : "♡"}</button>
  </article>`;
}
function bindSaveButtons() {
  document.querySelectorAll("[data-save-id]").forEach(button => button.addEventListener("click", () => {
    const saved = saveToggle(button.dataset.saveId);
    button.classList.toggle("is-saved", saved);
    button.textContent = saved ? "♥" : "♡";
    button.title = saved ? "Retirer des favoris" : "Ajouter aux favoris";
    button.setAttribute("aria-label", button.title);
  }));
}
function render(items, append = false) {
  if (!items.length && !append) {
    grid.innerHTML = '<div class="empty-state">Aucun résultat trouvé. Essaie un autre titre.</div>';
    return;
  }
  if (!append) grid.innerHTML = "";
  grid.insertAdjacentHTML("beforeend", items.map(card).join(""));
  bindSaveButtons();
}
async function loadAnime(search = "", reset = true) {
  if (loading) return;
  if (reset) { page = 1; hasMore = true; grid.innerHTML = '<div class="loading-state">Chargement du catalogue<span>•••</span></div>'; }
  if (!hasMore) return;
  loading = true;
  lastQuery = search;
  if (moreButton) { moreButton.disabled = true; moreButton.textContent = "Chargement…"; }
  note.textContent = search ? `Résultats pour « ${search} »` : "Les tendances du moment";
  const variables = { search: search || null, format: activeFormat === "ALL" ? null : activeFormat, page };
  try {
    const response = await fetch(API, {
      method: "POST",
      headers: {"Content-Type":"application/json","Accept":"application/json"},
      body: JSON.stringify({query, variables})
    });
    if (!response.ok) throw new Error("Catalogue indisponible");
    const payload = await response.json();
    const result = payload.data?.Page;
    const items = result?.media || [];
    render(items, !reset);
    hasMore = Boolean(result?.pageInfo?.hasNextPage);
    page += 1;
    if (!items.length && !reset) hasMore = false;
  } catch (error) {
    if (reset) grid.innerHTML = '<div class="empty-state">Le catalogue ne répond pas pour le moment. Vérifie ta connexion puis réessaie.</div>';
    else note.textContent = "Impossible de charger la suite. Réessaie.";
  } finally {
    loading = false;
    if (moreButton) {
      moreButton.disabled = !hasMore;
      moreButton.hidden = !hasMore;
      moreButton.textContent = "Afficher plus";
    }
  }
}
searchForm.addEventListener("submit", event => {
  event.preventDefault();
  loadAnime(searchInput.value.trim());
  document.querySelector("#catalogue").scrollIntoView({behavior:"smooth"});
});
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    activeFormat = button.dataset.filter;
    loadAnime(lastQuery);
  });
});
if (moreButton) moreButton.addEventListener("click", () => loadAnime(lastQuery, false));
loadAnime();
```

---

## Fichier : `site/anime.html`

```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#090711">
  <meta name="description" content="Découvre la fiche anime sur Anime Révolution.">
  <title>Fiche anime — Anime Révolution</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="./styles.css">
  <script src="https://cdn.jsdelivr.net/npm/hls.js@1.5.17/dist/hls.min.js" defer></script>
  <script src="./config.js" defer></script>
  <script src="./anime.js" defer></script>
</head>
<body class="detail-page">
  <header class="topbar">
    <a class="brand" href="./index.html"><span class="brand-mark">AR</span><span>ANIME <b>RÉVOLUTION</b></span></a>
    <nav class="desktop-nav"><a href="./index.html#accueil">Accueil</a><a href="./index.html#catalogue">Catalogue</a><a href="./index.html#decouvrir">Découvrir</a></nav>
    <a class="back-link" href="./index.html#catalogue">← Retour au catalogue</a>
  </header>
  <main class="detail-main">
    <a class="back-mobile" href="./index.html#catalogue">← Retour au catalogue</a>
    <div id="anime-detail" class="detail-loading">Chargement de la fiche anime…</div>
  </main>
  <footer><a class="brand footer-brand" href="./index.html"><span class="brand-mark">AR</span><span>ANIME <b>RÉVOLUTION</b></span></a><p>Informations de catalogue fournies par AniList. Les vidéos doivent être regardées auprès de diffuseurs autorisés.</p><span>© 2026 ANIME RÉVOLUTION</span></footer>
  <nav class="mobile-nav" aria-label="Navigation mobile">
    <a href="./index.html#accueil"><span>⌂</span>Accueil</a>
    <a class="selected" href="./index.html#catalogue"><span>▦</span>Catalogue</a>
    <a href="./index.html#decouvrir"><span>✦</span>Découvrir</a>
  </nav>
</body>
</html>
```

---

## Fichier : `site/anime.js`

```javascript
const API = "https://graphql.anilist.co";
const root = document.querySelector("#anime-detail");
const id = Number(new URLSearchParams(location.search).get("id"));
const KEY = "anime-revolution-favorites";
const query = `
query ($id: Int) {
  Media(id: $id, type: ANIME) {
    id
    title { romaji english native }
    description(asHtml: false)
    coverImage { extraLarge large }
    bannerImage
    format
    status
    episodes
    duration
    season
    seasonYear
    averageScore
    popularity
    genres
    isAdult
    studios(isMain: true) { nodes { name siteUrl } }
    siteUrl
    externalLinks { site url type isDisabled }
  }
}`;
function safe(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);
}
function getSaved(){try{return JSON.parse(localStorage.getItem(KEY)||"[]").map(Number)}catch{return[]}}
function toggleSaved(){
 const current=getSaved();const exists=current.includes(id);
 const next=exists?current.filter(value=>value!==id):[...current,id];
 localStorage.setItem(KEY,JSON.stringify(next));
 const button=document.querySelector("#favorite-toggle");
 if(button){button.classList.toggle("is-saved",!exists);button.textContent=!exists?"♥ Ajouter aux favoris":"♡ Retirer des favoris";button.setAttribute("aria-pressed",String(!exists));}
}
function formatName(value) {
  return ({TV:"Série TV", TV_SHORT:"Série courte", MOVIE:"Film", OVA:"OVA", ONA:"ONA", SPECIAL:"Spécial", MUSIC:"Musique"})[value] || value || "Anime";
}
function statusName(value) {
  return ({FINISHED:"Terminé", RELEASING:"En cours", NOT_YET_RELEASED:"À venir", CANCELLED:"Annulé", HIATUS:"En pause"})[value] || "Non précisé";
}
let activeHls = null;
function loadAuthorizedVideo(rawUrl) {
  const status = document.querySelector('#player-status');
  const video = document.querySelector('#anime-player');
  const url = String(rawUrl || '').trim();
  if (!video || !status) return;
  const oldFrame = document.querySelector('#anime-youtube-frame');
  if (oldFrame) oldFrame.remove();
  video.hidden = false;
  let parsed;
  try { parsed = new URL(url); } catch { status.textContent = 'Adresse vidéo invalide.'; return; }
  const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
  let youtubeId = '';
  if (host === 'youtu.be') youtubeId = parsed.pathname.split('/').filter(Boolean)[0] || '';
  if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
    if (parsed.pathname === '/watch') youtubeId = parsed.searchParams.get('v') || '';
    else if (/^\/(embed|shorts)\//.test(parsed.pathname)) youtubeId = parsed.pathname.split('/')[2] || '';
  }
  if (youtubeId && /^[a-zA-Z0-9_-]{11}$/.test(youtubeId)) {
    if (activeHls) { activeHls.destroy(); activeHls = null; }
    video.pause(); video.removeAttribute('src'); video.load(); video.hidden = true;
    const frame = document.createElement('iframe');
    frame.id = 'anime-youtube-frame';
    frame.className = 'anime-player anime-youtube-frame';
    frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(youtubeId) + '?playsinline=1&rel=0';
    frame.title = 'Lecteur vidéo intégré';
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allowFullscreen = true;
    video.insertAdjacentElement('afterend', frame);
    status.textContent = 'Lecteur YouTube intégré. Si la vidéo autorise l’intégration, appuie sur Lecture.';
    try { localStorage.setItem('anime-revolution-player-' + id, parsed.href); } catch {}
    return;
  }
  if (parsed.protocol !== 'https:') { status.textContent = 'Pour ta sécurité, utilise uniquement une adresse HTTPS.'; return; }
  if (activeHls) { activeHls.destroy(); activeHls = null; }
  video.pause(); video.removeAttribute('src'); video.load();
  status.textContent = 'Chargement de la vidéo…';
  if (/\.m3u8(?:$|[?#])/i.test(parsed.href)) {
    if (window.Hls && Hls.isSupported()) {
      activeHls = new Hls(); activeHls.loadSource(parsed.href); activeHls.attachMedia(video);
      activeHls.on(Hls.Events.MANIFEST_PARSED, () => { status.textContent = 'Vidéo prête. Appuie sur Lecture.'; });
      activeHls.on(Hls.Events.ERROR, (_event, data) => { if (data.fatal) status.textContent = 'Lecture impossible : vérifie la source et ses autorisations CORS.'; });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) { video.src = parsed.href; status.textContent = 'Flux chargé. Appuie sur Lecture.'; }
    else { status.textContent = 'Ce navigateur ne prend pas en charge ce flux HLS.'; }
  } else {
    video.src = parsed.href;
    video.addEventListener('loadedmetadata', () => { status.textContent = 'Vidéo prête. Appuie sur Lecture.'; }, {once:true});
    video.addEventListener('error', () => { status.textContent = 'Impossible de lire ce fichier. Vérifie le lien MP4 et les autorisations du serveur.'; }, {once:true});
    video.load();
  }
  try { localStorage.setItem('anime-revolution-player-' + id, parsed.href); } catch {}
}
async function loadEpisodeLibrary() {
  const list = document.querySelector('#episode-list');
  const base = String(window.ANIME_REVOLUTION_API_BASE || '').replace(/\/$/, '');
  if (!list) return;
  if (!base) {
    list.innerHTML = '<p class="streaming-empty">La bibliothèque sera activée dès que le serveur vidéo Anime Révolution sera déployé.</p>';
    return;
  }
  try {
    const response = await fetch(base + '/api/anime/' + id + '/episodes', {headers:{'Accept':'application/json'}});
    if (!response.ok) throw new Error('API indisponible');
    const payload = await response.json();
    const episodes = Array.isArray(payload.items) ? payload.items : [];
    if (!episodes.length) {
      list.innerHTML = '<p class="streaming-empty">Aucun épisode ajouté pour le moment.</p>';
      return;
    }
    list.innerHTML = '';
    episodes.forEach(episode => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'episode-item';
      button.textContent = (episode.episode_number ? 'Épisode ' + episode.episode_number + ' — ' : '') + episode.title;
      button.addEventListener('click', () => {
        loadAuthorizedVideo(episode.video_url);
        document.querySelector('#player-status').textContent = 'Épisode sélectionné : ' + episode.title;
        document.querySelector('#anime-player').scrollIntoView({behavior:'smooth', block:'center'});
      });
      list.appendChild(button);
    });
  } catch {
    list.innerHTML = '<p class="streaming-empty">Le serveur de la bibliothèque est momentanément indisponible.</p>';
  }
}
function render(anime) {
  if(anime.isAdult){root.innerHTML='<div class="empty-state">Cette fiche n’est pas disponible dans le catalogue public.</div>';return;}
  const title = anime.title.english || anime.title.romaji || "Anime sans titre";
  const cover = anime.coverImage.extraLarge || anime.coverImage.large || "";
  const studios = anime.studios.nodes.map(studio => studio.name).join(", ");
  const genres = anime.genres.map(genre => `<span class="detail-chip">${safe(genre)}</span>`).join("");
  const description = anime.description
    ? safe(anime.description.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim())
    : "Aucun résumé n'est disponible pour le moment.";
  const isSaved=getSaved().includes(id);
  const streamingLinks = (anime.externalLinks || [])
    .filter(link => link.type === "STREAMING" && !link.isDisabled && /^https:\/\//i.test(link.url || ""))
    .filter((link, index, list) => list.findIndex(item => item.url === link.url) === index);
  const streamingSection = streamingLinks.length
    ? streamingLinks.map(link => `<a class="streaming-provider" href="${safe(link.url)}" target="_blank" rel="noopener noreferrer"><span>${safe(link.site || "Plateforme officielle")}</span><span>Ouvrir ↗</span></a>`).join("")
    : '<p class="streaming-empty">Aucune plateforme de visionnage officielle n’est référencée pour cet anime dans notre catalogue.</p>';
  document.title = `${title} — Anime Révolution`;
  root.innerHTML = `
    <section class="detail-hero" style="--detail-banner:url('${safe(anime.bannerImage || cover)}')">
      <div class="detail-poster"><img src="${safe(cover)}" alt="Affiche de ${safe(title)}"></div>
      <div class="detail-heading">
        <p class="eyebrow">FICHE ANIME • ANIME RÉVOLUTION</p>
        <h1>${safe(title)}</h1>
        ${anime.title.native ? `<p class="native-title">${safe(anime.title.native)}</p>` : ""}
        <div class="detail-tags"><span>${safe(formatName(anime.format))}</span><span>${safe(statusName(anime.status))}</span>${anime.seasonYear ? `<span>${anime.seasonYear}</span>` : ""}</div>
        <button class="primary-button favorite-detail ${isSaved?"is-saved":""}" id="favorite-toggle" type="button" aria-pressed="${isSaved}">${isSaved?"♥ Retirer des favoris":"♡ Ajouter aux favoris"}</button>
        <a class="text-button detail-external" href="${safe(anime.siteUrl)}" target="_blank" rel="noopener noreferrer">Voir la fiche sur AniList ↗</a>
      </div>
    </section>
    <section class="player-section" aria-label="Lecteur vidéo">
      <div class="player-heading"><div><p class="eyebrow">LECTEUR INTÉGRÉ</p><h2>Regarder <span>l’épisode</span></h2><p class="watch-note">Ajoute une adresse directe MP4 ou HLS provenant d’une source que tu es autorisé à utiliser.</p></div></div>
      <video id="anime-player" class="anime-player" controls playsinline preload="metadata"></video>
      <div class="episode-library"><h3>Épisodes disponibles</h3><div id="episode-list" class="episode-list"><p class="streaming-empty">Chargement de la bibliothèque…</p></div></div>
      <form id="player-source-form" class="player-source-form">
        <label for="player-source">Lien vidéo autorisé (MP4 / M3U8 / YouTube)</label>
        <div class="player-source-row"><input id="player-source" type="url" inputmode="url" placeholder="Lien MP4, M3U8 ou vidéo YouTube autorisée" autocomplete="off" required><button type="submit" class="primary-button">Lire ▶</button></div>
        <p id="player-status" class="player-status" role="status">Aucune vidéo n’est chargée. Les liens de plateformes officielles restent disponibles plus bas.</p>
      </form>
    </section>
    <section class="watch-section">
      <div><p class="eyebrow">VISIONNAGE</p><h2>Où regarder <span>cet anime</span> ?</h2><p class="watch-note">Liens vers les services de streaming référencés. La disponibilité dépend de ton pays et de ton abonnement.</p></div>
      <div class="streaming-providers">${streamingSection}</div>
    </section>
    <section class="detail-content">
      <div class="detail-description">
        <p class="eyebrow">L'HISTOIRE</p><h2>À propos de <span>l'anime</span></h2>
        <p class="synopsis">${description}</p>
        <div class="genre-list">${genres}</div>
      </div>
      <aside class="detail-facts">
        <p class="eyebrow">INFORMATIONS</p><h2>En <span>bref</span></h2>
        <dl>
          <div><dt>Épisodes</dt><dd>${anime.episodes ?? "—"}</dd></div>
          <div><dt>Durée</dt><dd>${anime.duration ? `${anime.duration} min` : "—"}</dd></div>
          <div><dt>Note moyenne</dt><dd>${anime.averageScore ? `★ ${(anime.averageScore / 10).toFixed(1)} / 10` : "—"}</dd></div>
          <div><dt>Popularité</dt><dd>${anime.popularity ? anime.popularity.toLocaleString("fr-FR") : "—"}</dd></div>
          <div><dt>Studio principal</dt><dd>${safe(studios || "Non précisé")}</dd></div>
        </dl>
      </aside>
    </section>
    <p class="detail-source">Données de catalogue et liens de plateformes référencés par <a href="https://anilist.co/anime/${anime.id}" target="_blank" rel="noopener noreferrer">AniList</a>. La lecture est effectuée sur le service officiel choisi.</p>
  `;
  document.querySelector('#favorite-toggle').addEventListener('click',toggleSaved);
  const playerForm = document.querySelector('#player-source-form');
  const playerInput = document.querySelector('#player-source');
  playerForm.addEventListener('submit', event => { event.preventDefault(); loadAuthorizedVideo(playerInput.value); });
  loadEpisodeLibrary();
  try { const savedSource = localStorage.getItem('anime-revolution-player-' + id); if (savedSource) { playerInput.value = savedSource; loadAuthorizedVideo(savedSource); } } catch {}
}
async function load() {
  if (!Number.isInteger(id) || id <= 0) {
    root.innerHTML = '<div class="empty-state">Cette fiche anime est introuvable. Retourne au catalogue et choisis un titre.</div>';
    return;
  }
  try {
    const response = await fetch(API, {
      method: "POST",
      headers: {"Content-Type":"application/json","Accept":"application/json"},
      body: JSON.stringify({query, variables:{id}})
    });
    if (!response.ok) throw new Error("Fiche indisponible");
    const payload = await response.json();
    const anime = payload.data?.Media;
    if (!anime) throw new Error("Anime introuvable");
    render(anime);
  } catch (error) {
    root.innerHTML = '<div class="empty-state">Impossible de charger cette fiche pour le moment. Vérifie ta connexion puis réessaie.</div>';
  }
}
load();
```

---

## Fichier : `site/favoris.html`

```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#090711"><meta name="description" content="Ta liste personnelle d'animes favoris sur Anime Révolution.">
  <title>Mes favoris — Anime Révolution</title>
  <link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="./styles.css"><script src="./favorites.js" defer></script>
</head>
<body>
  <header class="topbar"><a class="brand" href="./index.html"><span class="brand-mark">AR</span><span>ANIME <b>RÉVOLUTION</b></span></a><nav class="desktop-nav"><a href="./index.html#accueil">Accueil</a><a href="./index.html#catalogue">Catalogue</a><a class="active" href="./favoris.html">Favoris</a></nav><a class="back-link" href="./index.html#catalogue">← Explorer le catalogue</a></header>
  <main class="detail-main favorites-main">
    <div class="favorites-heading"><p class="eyebrow">TA COLLECTION PERSONNELLE</p><h1>Mes <span>favoris</span></h1><p class="section-note" id="favorites-note">Tes animes enregistrés sur cet appareil.</p></div>
    <div class="anime-grid" id="favorites-grid"><div class="loading-state">Chargement de tes favoris…</div></div>
  </main>
  <footer><a class="brand footer-brand" href="./index.html"><span class="brand-mark">AR</span><span>ANIME <b>RÉVOLUTION</b></span></a><p>Ta liste est conservée dans le navigateur de cet appareil.</p><span>© 2026 ANIME RÉVOLUTION</span></footer>
  <nav class="mobile-nav"><a href="./index.html#accueil"><span>⌂</span>Accueil</a><a href="./index.html#catalogue"><span>▦</span>Catalogue</a><a class="selected" href="./favoris.html"><span>♥</span>Favoris</a></nav>
</body>
</html>
```

---

## Fichier : `site/favorites.js`

```javascript
const API = "https://graphql.anilist.co";
const KEY = "anime-revolution-favorites";
const grid = document.querySelector("#favorites-grid");
const note = document.querySelector("#favorites-note");
const query = `
query ($ids: [Int]) {
  Page(page: 1, perPage: 50) {
    media(id_in: $ids, type: ANIME, isAdult: false, sort: POPULARITY_DESC) {
      id title { romaji english } coverImage { large } format averageScore seasonYear
    }
  }
}`;
function safe(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function saved(){try{return JSON.parse(localStorage.getItem(KEY)||"[]").map(Number)}catch{return[]}}
function render(items){
 if(!items.length){grid.innerHTML='<div class="favorites-empty">Tu n’as pas encore ajouté d’anime.<br><br><a href="./index.html#catalogue">Parcourir le catalogue</a> pour en enregistrer.</div>';return;}
 grid.innerHTML=items.map(item=>{
  const title=item.title.english||item.title.romaji||"Anime";
  return `<article class="anime-card"><a class="anime-card-link" href="./anime.html?id=${item.id}"><div class="poster-wrap"><img src="${safe(item.coverImage?.large)}" alt="Visuel de ${safe(title)}" loading="lazy"><span class="type-tag">${safe(item.format||"ANIME")}</span></div><div class="card-info"><h3>${safe(title)}</h3><div class="card-meta"><span>${item.seasonYear||"—"}</span><span class="score">★ ${item.averageScore?(item.averageScore/10).toFixed(1):"—"}</span></div></div></a><button class="save-anime is-saved" data-remove="${item.id}" aria-label="Retirer des favoris">♥</button></article>`;
 }).join("");
 grid.querySelectorAll("[data-remove]").forEach(button=>button.addEventListener("click",()=>{
  const next=saved().filter(id=>id!==Number(button.dataset.remove));localStorage.setItem(KEY,JSON.stringify(next));load();
 }));
}
async function load(){
 const ids=saved();note.textContent=`${ids.length} anime enregistré${ids.length>1?"s":""} sur cet appareil.`;
 if(!ids.length){render([]);return;}
 try{
  const response=await fetch(API,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify({query,variables:{ids}})});
  if(!response.ok)throw new Error();
  const data=await response.json();render(data.data?.Page?.media||[]);
 }catch{grid.innerHTML='<div class="favorites-empty">Impossible de charger tes favoris. Vérifie ta connexion puis réessaie.</div>';}
}
load();
```

---

## Fichier : `site/admin.html`

```html
<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Administration vidéo — Anime Révolution</title>
<link rel="stylesheet" href="styles.css">
<style>
.admin-wrap{width:min(760px,92%);margin:40px auto}.admin-panel{background:#171321;border:1px solid #49315f;border-radius:18px;padding:22px;margin:18px 0}.admin-panel label{display:block;margin:14px 0 6px;color:#ddd}.admin-panel input,.admin-panel select{width:100%;padding:13px;border-radius:10px;border:1px solid #59436d;background:#0d0a13;color:white}.admin-panel button{margin-top:16px;padding:12px 18px;border:0;border-radius:10px;background:linear-gradient(90deg,#8b45d8,#e34caa);color:white;font-weight:700}.admin-row{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid #40334b}.admin-status{color:#d9b8ff;min-height:24px}.admin-small{color:#b9afc5;font-size:.9rem}
</style>
</head>
<body>
<header class="site-header"><a class="brand" href="index.html">ANIME <span>RÉVOLUTION</span></a><nav><a href="index.html">Accueil</a></nav></header>
<main class="admin-wrap">
<p class="eyebrow">ESPACE PRIVÉ</p><h1>Administration <span>vidéo</span></h1>
<p class="admin-small">Ajoute des liens vers des vidéos que tu es autorisé à diffuser. La clé admin reste uniquement dans cette page pendant la session.</p>
<section class="admin-panel">
<h2>Connexion administrateur</h2>
<label for="admin-key">Clé administrateur</label><input id="admin-key" type="password" autocomplete="off" placeholder="Clé secrète Vercel">
<button id="connect" type="button">Charger la bibliothèque</button>
<p id="status" class="admin-status" role="status"></p>
</section>
<section class="admin-panel">
<h2>Ajouter une vidéo</h2>
<form id="video-form">
<label for="catalog-id">Identifiant catalogue</label><input id="catalog-id" required maxlength="100" placeholder="ID AniList ou identifiant du film">
<label for="video-title">Titre</label><input id="video-title" required maxlength="160" placeholder="Épisode 1 ou titre du film">
<label for="episode-number">Numéro (facultatif)</label><input id="episode-number" maxlength="40" placeholder="1">
<label for="video-url">URL vidéo HTTPS</label><input id="video-url" type="url" required placeholder="https://...">
<label for="video-type">Format</label><select id="video-type"><option value="auto">Automatique</option><option value="mp4">MP4</option><option value="hls">HLS (.m3u8)</option><option value="youtube">YouTube intégrable</option></select>
<button type="submit">Ajouter à la bibliothèque</button>
</form>
</section>
<section class="admin-panel"><h2>Vidéos de cet identifiant</h2><div id="video-list" class="admin-small">Connecte-toi puis charge un identifiant.</div></section>
</main>
<script src="config.js"></script>
<script>
(() => {
 const base=String(window.ANIME_REVOLUTION_API_BASE||'').replace(/\/$/,'');
 const $=s=>document.querySelector(s);
 let adminKey='';
 const status=(msg)=>$('#status').textContent=msg;
 async function load(){
  const id=$('#catalog-id').value.trim(); if(!id){status('Entre un identifiant catalogue.');return;}
  const r=await fetch(base+'/api/videos/'+encodeURIComponent(id));
  if(!r.ok)throw new Error('Impossible de charger la bibliothèque.');
  const data=await r.json(); const list=$('#video-list'); list.innerHTML='';
  if(!data.items?.length){list.textContent='Aucune vidéo enregistrée pour cet identifiant.';return;}
  data.items.forEach(v=>{
   const row=document.createElement('div');row.className='admin-row';
   const label=document.createElement('span');label.textContent=(v.episode_number?'Épisode '+v.episode_number+' — ':'')+v.title;
   const del=document.createElement('button');del.type='button';del.textContent='Supprimer';
   del.addEventListener('click',async()=>{if(!confirm('Supprimer cette entrée ?'))return;const res=await fetch(base+'/api/videos/'+encodeURIComponent(id)+'/'+v.id,{method:'DELETE',headers:{'X-Admin-Key':adminKey}});if(!res.ok){status('Suppression refusée. Vérifie la clé admin.');return;}await load();status('Vidéo supprimée.');});
   row.append(label,del);list.append(row);
  });
 }
 $('#connect').addEventListener('click',async()=>{adminKey=$('#admin-key').value.trim();try{await load();status('Bibliothèque chargée.');}catch(e){status(e.message);}});
 $('#video-form').addEventListener('submit',async e=>{
  e.preventDefault();if(!adminKey){status('Entre d’abord la clé administrateur.');return;}
  const id=$('#catalog-id').value.trim();
  const payload={title:$('#video-title').value.trim(),episode_number:$('#episode-number').value.trim()||null,video_url:$('#video-url').value.trim(),video_type:$('#video-type').value};
  try{const r=await fetch(base+'/api/videos/'+encodeURIComponent(id),{method:'POST',headers:{'Content-Type':'application/json','X-Admin-Key':adminKey},body:JSON.stringify(payload)});if(!r.ok){const d=await r.json().catch(()=>({}));throw new Error(d.detail||'Ajout impossible.');}$('#video-form').reset();await load();status('Vidéo ajoutée.');}catch(err){status(err.message);}
 });
})();
</script>
</body></html>
```

---

## Fichier : `site/config.js`

```javascript
// Le site et l'API FastAPI sont servis sur le même domaine Vercel.
window.ANIME_REVOLUTION_API_BASE = window.location.origin;

```

---

## Fichier : `site/main.py`

```python
"""Anime Révolution: FastAPI backend and static website served together on Vercel."""
from pathlib import Path

from fastapi import HTTPException
from fastapi.responses import FileResponse

from server.main import app

SITE_ROOT = Path(__file__).resolve().parent
PUBLIC_EXTENSIONS = {
    ".html", ".css", ".js", ".json", ".svg", ".png", ".jpg",
    ".jpeg", ".webp", ".gif", ".ico", ".woff", ".woff2",
}


def public_file(relative_path: str) -> FileResponse:
    candidate = (SITE_ROOT / relative_path).resolve()
    if not candidate.is_relative_to(SITE_ROOT):
        raise HTTPException(status_code=404, detail="Not found")
    if any(part.startswith(".") or part in {"server", "api"} for part in Path(relative_path).parts):
        raise HTTPException(status_code=404, detail="Not found")
    if candidate.suffix.lower() not in PUBLIC_EXTENSIONS or not candidate.is_file():
        raise HTTPException(status_code=404, detail="Not found")
    return FileResponse(candidate)


@app.get("/", include_in_schema=False)
def homepage():
    return public_file("index.html")


@app.get("/{file_path:path}", include_in_schema=False)
def website_assets(file_path: str):
    return public_file(file_path)

```

---

## Fichier : `site/requirements.txt`

```text
fastapi==0.115.6

```

---

## Fichier : `site/server/README.md`

```markdown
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

```

---

## Fichier : `site/server/__init__.py`

```python
"""Anime Revolution FastAPI backend package."""

```

---

## Fichier : `site/server/main.py`

```python
import json
import os
import re
from typing import Optional
from urllib.error import HTTPError, URLError
from urllib.parse import quote
from urllib.request import Request, urlopen

from fastapi import FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, HttpUrl

SUPABASE_URL = os.getenv("SUPABASE_URL", "").rstrip("/")
SUPABASE_SERVICE_ROLE_KEY = os.getenv("SUPABASE_SERVICE_ROLE_KEY", "")
SUPABASE_SECRET_KEY = os.getenv("SUPABASE_SECRET_KEY", "")
SUPABASE_PUBLISHABLE_KEY = os.getenv("SUPABASE_PUBLISHABLE_KEY", "")
ADMIN_API_KEY = os.getenv("ADMIN_API_KEY", "")
ALLOWED_ORIGINS = [
    x.strip()
    for x in os.getenv(
        "ALLOWED_ORIGINS",
        "https://anime-revolution.vercel.app",
    ).split(",")
    if x.strip()
]

app = FastAPI(title="Anime Révolution Video API", version="2.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=False,
    allow_methods=["GET", "POST", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type", "X-Admin-Key"],
)


class VideoInput(BaseModel):
    title: str = Field(min_length=1, max_length=160)
    episode_number: Optional[str] = Field(default=None, max_length=40)
    video_url: HttpUrl
    video_type: str = Field(default="auto", pattern="^(auto|mp4|hls|youtube)$")


def require_config():
    if not SUPABASE_URL or not SUPABASE_PUBLISHABLE_KEY:
        raise HTTPException(
            status_code=503,
            detail="Video database read access is not configured on the server.",
        )


def admin_database_key():
    return SUPABASE_SECRET_KEY or SUPABASE_SERVICE_ROLE_KEY


def require_admin(provided_key: Optional[str]):
    if not ADMIN_API_KEY or not admin_database_key():
        raise HTTPException(status_code=503, detail="Admin database secrets are not configured.")
    if provided_key != ADMIN_API_KEY:
        raise HTTPException(status_code=401, detail="Invalid admin key.")


def supabase_request(method: str, path: str, payload=None):
    require_config()
    url = SUPABASE_URL + "/rest/v1/" + path
    is_read = method == "GET"
    api_key = SUPABASE_PUBLISHABLE_KEY if is_read else admin_database_key()
    if not api_key:
        raise HTTPException(status_code=503, detail="Database write access is not configured.")
    body = None if payload is None else json.dumps(payload).encode("utf-8")
    headers = {
        "apikey": api_key,
        "Content-Type": "application/json",
        "Accept": "application/json",
        "Prefer": "return=representation",
    }
    # New sb_publishable_ and sb_secret_ keys are not JWTs:
    # send them only in apikey. Legacy service_role keys are JWTs.
    if not is_read and SUPABASE_SECRET_KEY == "" and SUPABASE_SERVICE_ROLE_KEY:
        headers["Authorization"] = "Bearer " + api_key
    request = Request(url, data=body, method=method, headers=headers)
    try:
        with urlopen(request, timeout=15) as response:
            raw = response.read().decode("utf-8")
            return json.loads(raw) if raw else []
    except HTTPError as exc:
        detail = exc.read().decode("utf-8", errors="replace")
        raise HTTPException(
            status_code=502,
            detail="Database request failed: " + detail[:300],
        )
    except (URLError, TimeoutError):
        raise HTTPException(
            status_code=502,
            detail="Video database is temporarily unreachable.",
        )


def validate_catalog_id(catalog_id: str):
    if not re.fullmatch(r"[A-Za-z0-9._:-]{1,100}", catalog_id):
        raise HTTPException(status_code=400, detail="Invalid catalogue ID.")


def list_videos(catalog_id: str):
    validate_catalog_id(catalog_id)
    rows = supabase_request(
        "GET",
        "episodes?select=id,anime_id,title,episode_number,video_url,video_type,created_at"
        "&anime_id=eq." + quote(catalog_id, safe="") + "&order=created_at.asc",
    )
    return {"items": rows}


def create_video(catalog_id: str, video: VideoInput, key: Optional[str]):
    require_admin(key)
    validate_catalog_id(catalog_id)
    url = str(video.video_url)
    if not url.startswith("https://"):
        raise HTTPException(status_code=400, detail="Only HTTPS video URLs are accepted.")
    return supabase_request(
        "POST",
        "episodes",
        {
            "anime_id": catalog_id,
            "title": video.title.strip(),
            "episode_number": video.episode_number,
            "video_url": url,
            "video_type": video.video_type,
        },
    )


@app.get("/api/health")
def health():
    return {"service": "Anime Révolution Video API", "status": "ok"}


@app.get("/api/anime/{anime_id}/episodes")
def get_anime_episodes(anime_id: str):
    return list_videos(anime_id)


@app.get("/api/videos/{catalog_id}")
def get_catalog_videos(catalog_id: str):
    return list_videos(catalog_id)


@app.post("/api/anime/{anime_id}/episodes")
def add_anime_episode(
    anime_id: str,
    video: VideoInput,
    x_admin_key: Optional[str] = Header(default=None),
):
    return create_video(anime_id, video, x_admin_key)


@app.post("/api/videos/{catalog_id}")
def add_catalog_video(
    catalog_id: str,
    video: VideoInput,
    x_admin_key: Optional[str] = Header(default=None),
):
    return create_video(catalog_id, video, x_admin_key)


@app.delete("/api/anime/{anime_id}/episodes/{episode_id}")
def delete_anime_episode(
    anime_id: str,
    episode_id: int,
    x_admin_key: Optional[str] = Header(default=None),
):
    return delete_catalog_video(anime_id, episode_id, x_admin_key)


@app.delete("/api/videos/{catalog_id}/{video_id}")
def delete_catalog_video(
    catalog_id: str,
    video_id: int,
    x_admin_key: Optional[str] = Header(default=None),
):
    require_admin(x_admin_key)
    validate_catalog_id(catalog_id)
    rows = supabase_request(
        "DELETE",
        "episodes?id=eq." + str(video_id) + "&anime_id=eq." + quote(catalog_id, safe=""),
    )
    return {"deleted": True, "result": rows}

```

---

## Fichier : `site/server/requirements.txt`

```text
fastapi==0.115.6\nuvicorn[standard]==0.34.0\n
```
