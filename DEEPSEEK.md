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
