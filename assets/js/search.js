import { searchMovies } from "./api.js";
import { renderMovies, showStatus, clearContainer } from "./dom.js";
import { debounce } from "./utils.js";

const searchInput = document.getElementById("search-input");
const resultsGrid = document.getElementById("results-grid");
const statusEl = document.getElementById("search-status");
const loadMoreBtn = document.getElementById("load-more-btn");
const searchForm = document.getElementById("search-form");

let currentQuery = "";
let currentPage = 1;
let totalResults = 0;

function resetResults(message = "") {
  clearContainer(resultsGrid);
  totalResults = 0;
  currentPage = 1;
  showStatus(statusEl, message);
  loadMoreBtn.disabled = true;
}

async function performSearch(append = false) {
  if (!currentQuery) {
    resetResults("Veuillez saisir un titre de film.");
    return;
  }
  showStatus(statusEl, append ? "Chargement des résultats suivants..." : "Recherche en cours...");
  loadMoreBtn.disabled = true;
  try {
    const data = await searchMovies(currentQuery, currentPage);
    const movies = data.Search || [];
    totalResults = parseInt(data.totalResults || movies.length || 0, 10);
    if (movies.length === 0 && !append) {
      resetResults("Aucun film trouvé.");
      return;
    }
    renderMovies(resultsGrid, movies, append);
    showStatus(statusEl, "");
    const totalPages = Math.ceil(totalResults / 10);
    loadMoreBtn.disabled = currentPage >= totalPages;
  } catch (error) {
    showStatus(statusEl, error.message || "Erreur lors de la recherche. Merci de réessayer.");
  }
}

const handleInput = debounce(() => {
  currentQuery = searchInput.value.trim();
  currentPage = 1;
  if (currentQuery.length < 2) {
    resetResults("Tapez au moins 2 caractères pour chercher un film.");
    return;
  }
  performSearch(false);
}, 450);

searchInput.addEventListener("input", handleInput);

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  handleInput();
});

loadMoreBtn.addEventListener("click", (event) => {
  event.preventDefault();
  currentPage += 1;
  performSearch(true);
});
