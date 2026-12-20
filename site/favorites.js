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