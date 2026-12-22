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
    relations { edges { relationType node { id type format status episodes seasonYear title { romaji english } coverImage { medium } } } }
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
function parseEpisodeOrder(value) {
  const raw = String(value || "").trim();
  let match = raw.match(/^s(\d+)\s*[-._ ]?\s*e(\d+)/i)
    || raw.match(/saison\s*(\d+).*?(?:ep(?:isode)?\s*)?(\d+)/i)
    || raw.match(/season\s*(\d+).*?(?:ep(?:isode)?\s*)?(\d+)/i)
    || raw.match(/^(\d+)\s*x\s*(\d+)$/i);
  if (match) return { season: Number(match[1]), episode: Number(match[2]), label: `S${match[1]} · Épisode ${match[2]}` };
  match = raw.match(/^(?:ep(?:isode)?\s*)?(\d+)$/i);
  if (match) return { season: null, episode: Number(match[1]), label: `Épisode ${match[1]}` };
  return { season: null, episode: Number.MAX_SAFE_INTEGER, label: raw || "Épisode" };
}
async function loadEpisodeLibrary() {
  const list = document.querySelector('#episode-list');
  const base = String(window.ANIME_REVOLUTION_API_BASE || '').replace(/\/$/, '');
  if (!list) return;
  if (!base) {
    list.innerHTML = '<p class="streaming-empty">La bibliothèque vidéo n’est pas encore configurée sur le serveur.</p>';
    return;
  }
  list.innerHTML = '<p class="streaming-empty">Chargement des épisodes…</p>';
  try {
    const response = await fetch(base + '/api/anime/' + encodeURIComponent(id) + '/episodes', {
      headers: { 'Accept': 'application/json' }
    });
    if (!response.ok) throw new Error('API indisponible (' + response.status + ')');
    const payload = await response.json();
    const episodes = Array.isArray(payload.items) ? payload.items : [];
    if (!episodes.length) {
      list.innerHTML = '<div class="episode-empty"><strong>Aucun épisode ajouté ici pour le moment.</strong><p>Les épisodes apparaîtront dès que des liens de diffusion autorisés auront été ajoutés dans l’administration. Tu peux aussi consulter les plateformes officielles ci-dessous.</p></div>';
      return;
    }
    const groups = new Map();
    episodes.forEach(episode => {
      const order = parseEpisodeOrder(episode.episode_number);
      const groupName = order.season ? 'Saison ' + order.season : 'Épisodes';
      if (!groups.has(groupName)) groups.set(groupName, []);
      groups.get(groupName).push({ episode, order });
    });
    const sortedGroups = [...groups.entries()].sort((a, b) => {
      const an = Number((a[0].match(/\d+/) || [])[0] || 0);
      const bn = Number((b[0].match(/\d+/) || [])[0] || 0);
      if (a[0] === 'Épisodes') return -1;
      if (b[0] === 'Épisodes') return 1;
      return an - bn;
    });
    list.replaceChildren();
    sortedGroups.forEach(([groupName, entries]) => {
      const section = document.createElement('section');
      section.className = 'episode-season';
      const heading = document.createElement('h4');
      heading.textContent = groupName;
      section.appendChild(heading);
      const grid = document.createElement('div');
      grid.className = 'episode-season-grid';
      entries.sort((a, b) => a.order.episode - b.order.episode);
      entries.forEach(({ episode, order }) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'episode-item';
        button.dataset.episodeId = String(episode.id);
        const number = document.createElement('span');
        number.className = 'episode-number';
        number.textContent = order.label;
        const title = document.createElement('strong');
        title.textContent = episode.title || 'Épisode sans titre';
        const action = document.createElement('small');
        action.textContent = 'Lire l’épisode  ▶';
        button.append(number, title, action);
        button.addEventListener('click', async () => {
          document.querySelectorAll('.episode-item.is-playing').forEach(item => item.classList.remove('is-playing'));
          button.classList.add('is-playing');
          const status = document.querySelector('#player-status');
          const base = String(window.ANIME_REVOLUTION_API_BASE || location.origin).replace(/\\/$/, '');
          if (status) status.textContent = 'Préparation du flux vidéo…';
          button.disabled = true;
          try {
            const response = await fetch(base + '/api/stream?catalog_id=' + encodeURIComponent(id) + '&episode_id=' + encodeURIComponent(episode.id), {
              headers: { 'Accept': 'application/json' }
            });
            if (!response.ok) throw new Error('Flux indisponible (' + response.status + ')');
            const stream = await response.json();
            if (!stream.stream_url) throw new Error('Aucune adresse vidéo associée à cet épisode.');
            loadAuthorizedVideo(stream.stream_url);
            if (status) status.textContent = 'Épisode sélectionné : ' + (episode.title || order.label) + '. Appuie sur Lecture si nécessaire.';
          } catch (error) {
            if (status) status.textContent = 'Impossible de préparer cet épisode : ' + error.message;
          } finally {
            button.disabled = false;
          }
          const player = document.querySelector('#anime-player');
          const frame = document.querySelector('#anime-youtube-frame');
          (frame || player)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
        grid.appendChild(button);
      });
      section.appendChild(grid);
      list.appendChild(section);
    });
  } catch (error) {
    list.innerHTML = '<div class="episode-empty"><strong>Impossible de charger la bibliothèque.</strong><p>Le serveur vidéo ne répond pas. Réessaie plus tard ou utilise les liens des plateformes officielles.</p></div>';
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
  const relatedSeasons = (anime.relations?.edges || []).filter(edge => edge.node?.type === 'ANIME' && ['PREQUEL', 'SEQUEL', 'SIDE_STORY', 'PARENT', 'SOURCE'].includes(edge.relationType)).filter((edge, index, all) => all.findIndex(item => item.node.id === edge.node.id) === index);
  const seasonOrder = { PREQUEL: 0, PARENT: 1, SOURCE: 2, SEQUEL: 3, SIDE_STORY: 4 };
  relatedSeasons.sort((a, b) => (seasonOrder[a.relationType] ?? 9) - (seasonOrder[b.relationType] ?? 9));
  const seasonSection = relatedSeasons.length ? relatedSeasons.map(edge => {
    const item = edge.node;
    const relatedTitle = item.title?.english || item.title?.romaji || 'Autre saison';
    const relationLabel = edge.relationType === 'PREQUEL' ? 'Précédent' : edge.relationType === 'SEQUEL' ? 'Suite' : 'Lié';
    const meta = [item.seasonYear, item.episodes ? item.episodes + ' épisodes' : '', statusName(item.status)].filter(Boolean).join(' · ');
    return '<a class="season-card" href="./anime.html?id=' + encodeURIComponent(item.id) + '"><img src="' + safe(item.coverImage?.medium || '') + '" alt=""><span class="season-card-copy"><small>' + relationLabel + '</small><strong>' + safe(relatedTitle) + '</strong><em>' + safe(meta) + '</em></span><b>Ouvrir ↗</b></a>';
  }).join('') : '<p class="streaming-empty">Aucune autre saison ou suite n’est référencée pour cette fiche.</p>';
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
    <section class="related-seasons">
      <div><p class="eyebrow">ORDRE DE LA SÉRIE</p><h2>Saisons et <span>suite</span></h2><p class="watch-note">Retrouve les saisons et suites reliées à cette fiche.</p></div>
      <div class="season-list"><div class="season-card current-season"><span class="season-card-copy"><small>Fiche actuelle</small><strong>${safe(title)}</strong><em>${safe(formatName(anime.format))} · ${safe(statusName(anime.status))}${anime.episodes ? " · " + anime.episodes + " épisodes" : ""}</em></span><b>Actuelle</b></div>${seasonSection}</div>
    </section>
    <section class="player-section" aria-label="Lecteur vidéo">
      <div class="player-heading"><div><p class="eyebrow">LECTEUR INTÉGRÉ</p><h2>Regarder <span>l’épisode</span></h2><p class="watch-note">Choisis un épisode disponible ou utilise une adresse vidéo autorisée.</p></div></div>
      <video id="anime-player" class="anime-player" controls playsinline preload="metadata" hidden></video>
      <div class="episode-library"><h3>Épisodes disponibles</h3><div id="episode-list" class="episode-list"><p class="streaming-empty">Chargement de la bibliothèque…</p></div></div>
      <form id="player-source-form" class="player-source-form">
        <label for="player-source">Lien vidéo autorisé (MP4 / M3U8 / YouTube)</label>
        <div class="player-source-row"><input id="player-source" type="url" inputmode="url" placeholder="Lien MP4, M3U8 ou vidéo YouTube autorisée" autocomplete="off" required><button type="submit" class="primary-button">Lire ▶</button></div>
        <p id="player-status" class="player-status" role="status">Aucun épisode vidéo n’est encore associé à cette fiche. La lecture nécessite une source autorisée.</p>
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