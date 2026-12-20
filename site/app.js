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