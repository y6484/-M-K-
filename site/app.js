const API = "https://graphql.anilist.co";
const grid = document.querySelector("#anime-grid");
const note = document.querySelector("#result-note");
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
let activeFormat = "ALL";
let lastQuery = "";

const query = `
query ($search: String, $format: MediaFormat) {
  Page(page: 1, perPage: 15) {
    media(search: $search, type: ANIME, format: $format, sort: TRENDING_DESC) {
      id
      title { romaji english }
      coverImage { large }
      format
      episodes
      averageScore
      seasonYear
      siteUrl
    }
  }
}`;

function escapeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function formatLabel(format) {
  return ({TV:"SÉRIE", TV_SHORT:"SÉRIE", MOVIE:"FILM", OVA:"OVA", ONA:"ONA", SPECIAL:"SPÉCIAL"})[format] || "ANIME";
}

function render(items) {
  if (!items.length) {
    grid.innerHTML = '<div class="empty-state">Aucun résultat trouvé. Essaie un autre titre.</div>';
    return;
  }
  grid.innerHTML = items.map(item => {
    const title = item.title.english || item.title.romaji || "Anime sans titre";
    const image = item.coverImage.large;
    const score = item.averageScore ? (item.averageScore / 10).toFixed(1) : "—";
    const year = item.seasonYear || "Année inconnue";
    return `<article class="anime-card">
      <a href="${escapeText(item.siteUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Voir la fiche de ${escapeText(title)}">
        <div class="poster-wrap"><img src="${escapeText(image)}" alt="Visuel de ${escapeText(title)}" loading="lazy"><span class="type-tag">${formatLabel(item.format)}</span></div>
        <div class="card-info"><h3>${escapeText(title)}</h3><div class="card-meta"><span>${year}</span><span class="score">★ ${score}</span></div></div>
      </a>
    </article>`;
  }).join("");
}

async function loadAnime(search = "") {
  lastQuery = search;
  grid.innerHTML = '<div class="loading-state">Chargement du catalogue<span>•••</span></div>';
  note.textContent = search ? `Résultats pour « ${search} »` : "Les tendances du moment";
  const variables = { search: search || null, format: activeFormat === "ALL" ? null : activeFormat };
  try {
    const response = await fetch(API, {
      method: "POST",
      headers: {"Content-Type":"application/json","Accept":"application/json"},
      body: JSON.stringify({query, variables})
    });
    if (!response.ok) throw new Error("Catalogue indisponible");
    const payload = await response.json();
    render(payload.data?.Page?.media || []);
  } catch (error) {
    grid.innerHTML = '<div class="empty-state">Le catalogue ne répond pas pour le moment. Vérifie ta connexion puis réessaie.</div>';
    note.textContent = "Connexion indisponible";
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

loadAnime();