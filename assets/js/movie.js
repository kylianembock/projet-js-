import { getMovieById } from "./api.js";
import { showStatus, clearContainer } from "./dom.js";
import { formatDateToFrench } from "./utils.js";

const titleEl = document.getElementById("movie-title");
const statusEl = document.getElementById("movie-status");
const detailsEl = document.getElementById("movie-details");
const backBtn = document.getElementById("back-btn");

async function loadMovie() {
  const params = new URLSearchParams(window.location.search);
  const movieId = params.get("id");
  if (!movieId) {
    titleEl.textContent = "Film introuvable";
    showStatus(statusEl, "Identifiant manquant dans l'URL.");
    return;
  }
  showStatus(statusEl, "Chargement des détails du film...");
  try {
    const movie = await getMovieById(movieId);
    titleEl.textContent = movie.Title;
    renderDetails(movie);
    showStatus(statusEl, "");
  } catch (error) {
    titleEl.textContent = "Erreur de chargement";
    showStatus(statusEl, error.message || "Impossible de récupérer ce film.");
  }
}

function renderDetails(movie) {
  clearContainer(detailsEl);

  const poster = document.createElement("img");
  poster.src = movie.Poster && movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/320x480?text=Affiche+indisponible";
  poster.alt = `Affiche de ${movie.Title}`;

  const info = document.createElement("div");
  info.classList.add("movie-meta");

  const plot = document.createElement("p");
  plot.textContent = movie.Plot && movie.Plot !== "N/A" ? movie.Plot : "Résumé non disponible.";

  const genre = document.createElement("div");
  genre.innerHTML = `<strong>Genre :</strong> ${movie.Genre || "Inconnu"}`;

  const actors = document.createElement("div");
  actors.innerHTML = `<strong>Acteurs :</strong> ${movie.Actors || "Non renseigné"}`;

  const ratings = document.createElement("div");
  ratings.classList.add("ratings");
  if (Array.isArray(movie.Ratings) && movie.Ratings.length) {
    movie.Ratings.forEach((rate) => {
      const pill = document.createElement("span");
      pill.classList.add("pill");
      pill.textContent = `${rate.Source}: ${rate.Value}`;
      ratings.appendChild(pill);
    });
  } else if (movie.imdbRating && movie.imdbRating !== "N/A") {
    const pill = document.createElement("span");
    pill.classList.add("pill");
    pill.textContent = `IMDb: ${movie.imdbRating}`;
    ratings.appendChild(pill);
  }

  const dvd = document.createElement("div");
  dvd.innerHTML = `<strong>Sortie DVD :</strong> ${formatDateToFrench(movie.DVD)}`;

  info.appendChild(plot);
  info.appendChild(genre);
  info.appendChild(actors);
  if (ratings.childElementCount > 0) {
    const ratingsTitle = document.createElement("strong");
    ratingsTitle.textContent = "Notes :";
    info.appendChild(ratingsTitle);
    info.appendChild(ratings);
  }
  info.appendChild(dvd);

  detailsEl.appendChild(poster);
  detailsEl.appendChild(info);
}

backBtn.addEventListener("click", (event) => {
  event.preventDefault();
  if (window.history.length > 1) {
    window.history.back();
  } else {
    window.location.href = "index.html";
  }
});

loadMovie();
