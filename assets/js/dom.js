const PLACEHOLDER_POSTER = "https://via.placeholder.com/300x450?text=Affiche+indisponible";

export function clearContainer(element) {
  if (!element) return;
  element.innerHTML = "";
}

export function showStatus(element, message) {
  if (!element) return;
  element.textContent = message || "";
}

export function createMovieCard(movie) {
  const card = document.createElement("article");
  card.classList.add("card");

  const img = document.createElement("img");
  img.src = movie.Poster && movie.Poster !== "N/A" ? movie.Poster : PLACEHOLDER_POSTER;
  img.alt = `Affiche de ${movie.Title}`;

  const body = document.createElement("div");
  body.classList.add("card-body");

  const title = document.createElement("h3");
  title.textContent = movie.Title;

  const meta = document.createElement("div");
  meta.classList.add("meta");
  meta.textContent = `${movie.Year || "Date inconnue"}${movie.Type ? " · " + movie.Type : ""}`;

  const plot = document.createElement("p");
  plot.classList.add("meta");
  const rawPlot = movie.Plot && movie.Plot !== "N/A" ? movie.Plot : "Résumé indisponible.";
  plot.textContent = rawPlot.length > 180 ? `${rawPlot.slice(0, 177)}...` : rawPlot;

  const actions = document.createElement("div");
  actions.classList.add("actions");

  const link = document.createElement("a");
  link.href = `movie.html?id=${encodeURIComponent(movie.imdbID)}`;
  link.classList.add("button", "secondary");
  link.textContent = "En savoir plus";

  actions.appendChild(link);
  body.appendChild(title);
  body.appendChild(meta);
  body.appendChild(plot);
  body.appendChild(actions);

  card.appendChild(img);
  card.appendChild(body);

  return card;
}

export function renderMovies(container, movies, append = false) {
  if (!container) return;
  if (!append) {
    clearContainer(container);
  }
  movies.forEach((movie) => {
    const card = createMovieCard(movie);
    container.appendChild(card);
  });
}
