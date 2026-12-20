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
  document.querySelector("#favorite-toggle").addEventListener("click",toggleSaved);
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