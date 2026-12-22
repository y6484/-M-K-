const API = "https://graphql.anilist.co";
const grid = document.querySelector("#anime-grid");
const note = document.querySelector("#result-note");
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const moreButton = document.querySelector("#load-more");
const sortSelect = document.querySelector("#sort-select");
let activeFormat = "ALL";
let activeGenre = "";
let activeSort = "TRENDING_DESC";
let lastQuery = "";
let page = 1;
let loading = false;
let hasMore = true;
let requestToken = 0;
let searchTimer = null;
const SAVED_KEY = "anime-revolution-favorites";

const query = `
query ($search: String, $format: MediaFormat, $genre: String, $sort: [MediaSort], $page: Int) {
  Page(page: $page, perPage: 20) {
    pageInfo { hasNextPage }
    media(search: $search, type: ANIME, format: $format, genre: $genre, isAdult: false, sort: $sort) {
      id
      title { romaji english }
      coverImage { large extraLarge }
      format
      averageScore
      seasonYear
      episodes
      status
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
  return ({TV:"SÉRIE", TV_SHORT:"SÉRIE COURTE", MOVIE:"FILM", OVA:"OVA", ONA:"ONA", SPECIAL:"SPÉCIAL"})[format] || "ANIME";
}
function card(item) {
  const title = item.title?.english || item.title?.romaji || "Anime sans titre";
  const image = item.coverImage?.extraLarge || item.coverImage?.large || "";
  const score = item.averageScore ? (item.averageScore / 10).toFixed(1) : "—";
  const year = item.seasonYear || "—";
  const episodes = item.episodes ? item.episodes + " épisodes" : (item.status === "RELEASING" ? "En cours" : "Épisodes —");
  const saved = getSaved().includes(Number(item.id));
  return `<article class="anime-card">
    <a class="anime-card-link" href="./anime.html?id=${encodeURIComponent(item.id)}" aria-label="Ouvrir la fiche de ${escapeText(title)}">
      <div class="poster-wrap"><img src="${escapeText(image)}" alt="Affiche de ${escapeText(title)}" loading="lazy" decoding="async"><span class="type-tag">${formatLabel(item.format)}</span><span class="poster-score">★ ${score}</span></div>
      <div class="card-info"><h3>${escapeText(title)}</h3><div class="card-meta"><span>${year}</span><span>${escapeText(episodes)}</span></div></div>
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
    grid.innerHTML = '<div class="empty-state">Aucun résultat trouvé. Essaie un autre titre ou un autre filtre.</div>';
    return;
  }
  if (!append) grid.innerHTML = "";
  grid.insertAdjacentHTML("beforeend", items.map(card).join(""));
  bindSaveButtons();
}
async function loadAnime(search = lastQuery, reset = true) {
  if (loading && !reset) return;
  const token = ++requestToken;
  if (reset) {
    page = 1; hasMore = true; loading = false;
    grid.innerHTML = '<div class="loading-state">Chargement du catalogue<span>•••</span></div>';
  }
  if (!hasMore && !reset) return;
  loading = true;
  lastQuery = search;
  if (moreButton) { moreButton.disabled = true; moreButton.textContent = "Chargement…"; }
  note.textContent = activeGenre ? "Genre : " + activeGenre : search ? "Recherche : « " + search + " »" : "Les tendances du moment";
  const variables = {
    search: search || null,
    format: activeFormat === "ALL" ? null : activeFormat,
    genre: activeGenre || null,
    sort: [activeSort],
    page
  };
  try {
    let items = [];
    if (search) {
      const base = String(window.ANIME_REVOLUTION_API_BASE || location.origin).replace(/\\/$/, "");
      const response = await fetch(base + "/api/search?q=" + encodeURIComponent(search), {
        headers: {"Accept":"application/json"}
      });
      if (!response.ok) throw new Error("Recherche indisponible (" + response.status + ")");
      const payload = await response.json();
      if (token !== requestToken) return;
      items = Array.isArray(payload.items) ? payload.items : [];
      // The API search route currently returns its first matching page.
      hasMore = false;
    } else {
      const response = await fetch(API, {
        method: "POST",
        headers: {"Content-Type":"application/json","Accept":"application/json"},
        body: JSON.stringify({query, variables})
      });
      if (!response.ok) throw new Error("Catalogue indisponible (" + response.status + ")");
      const payload = await response.json();
      if (token !== requestToken) return;
      if (payload.errors?.length) throw new Error("Le catalogue n'a pas répondu.");
      const result = payload.data?.Page;
      items = result?.media || [];
      hasMore = Boolean(result?.pageInfo?.hasNextPage);
      page += 1;
    }
    render(items, !reset);
  } catch (error) {
    if (token !== requestToken) return;
    if (reset) grid.innerHTML = '<div class="empty-state">Le catalogue ne répond pas pour le moment. Vérifie ta connexion puis réessaie.</div>';
    else note.textContent = "Impossible de charger la suite. Réessaie.";
    hasMore = false;
  } finally {
    if (token === requestToken) {
      loading = false;
      if (moreButton) {
        moreButton.disabled = !hasMore;
        moreButton.hidden = !hasMore;
        moreButton.textContent = "Afficher plus";
      }
    }
  }
}
function setFormat(format) {
  activeFormat = format;
  document.querySelectorAll(".filter").forEach(button => button.classList.toggle("active", button.dataset.filter === format));
  loadAnime(lastQuery, true);
}
searchForm?.addEventListener("submit", event => {
  event.preventDefault();
  activeGenre = "";
  document.querySelectorAll("[data-genre]").forEach(button => button.classList.remove("active"));
  loadAnime(searchInput.value.trim(), true);
  document.querySelector("#catalogue").scrollIntoView({behavior:"smooth"});
});
searchInput?.addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    const value = searchInput.value.trim();
    if (value.length >= 2 || value.length === 0) {
      activeGenre = "";
      document.querySelectorAll("[data-genre]").forEach(button => button.classList.remove("active"));
      loadAnime(value, true);
    }
  }, 450);
});
document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => setFormat(button.dataset.filter)));
document.querySelectorAll("[data-quick-filter]").forEach(button => button.addEventListener("click", () => setFormat(button.dataset.quickFilter)));
document.querySelectorAll("[data-genre]").forEach(button => button.addEventListener("click", () => {
  activeGenre = button.dataset.genre;
  document.querySelectorAll("[data-genre]").forEach(item => item.classList.toggle("active", item === button));
  loadAnime("", true);
  document.querySelector("#catalogue").scrollIntoView({behavior:"smooth"});
}));
sortSelect?.addEventListener("change", () => {
  activeSort = sortSelect.value;
  loadAnime(lastQuery, true);
});
moreButton?.addEventListener("click", () => loadAnime(lastQuery, false));
loadAnime();
