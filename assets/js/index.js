import { getTrendingMovies, getMoviesByYear } from "./api.js";
import { renderMovies, showStatus } from "./dom.js";

const trendingGrid = document.getElementById("trending-grid");
const trendingStatus = document.getElementById("trending-status");
const load2024Btn = document.getElementById("load-2024-btn");

let page2024 = 1;
let isLoading = false;

async function loadTrending() {
  showStatus(trendingStatus, "Chargement des films tendances...");
  try {
    const movies = await getTrendingMovies();
    renderMovies(trendingGrid, movies);
    showStatus(trendingStatus, "");
  } catch (error) {
    showStatus(trendingStatus, error.message || "Impossible de charger les films tendances.");
  }
}

async function loadMore2024() {
  if (isLoading) return;
  isLoading = true;
  load2024Btn.disabled = true;
  showStatus(trendingStatus, "Chargement de films 2024...");
  try {
    const data = await getMoviesByYear(2024, page2024);
    const newMovies = data.Search || [];
    if (newMovies.length === 0 && page2024 === 1) {
      showStatus(trendingStatus, "Aucun film trouvé pour 2024.");
    } else {
      renderMovies(trendingGrid, newMovies, true);
      showStatus(trendingStatus, "");
      page2024 += 1;
    }
  } catch (error) {
    showStatus(trendingStatus, error.message || "Erreur lors du chargement des films de 2024.");
  } finally {
    isLoading = false;
    load2024Btn.disabled = false;
  }
}

loadTrending();
load2024Btn.addEventListener("click", (event) => {
  event.preventDefault();
  loadMore2024();
});
