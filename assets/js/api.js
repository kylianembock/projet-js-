const DEFAULT_OMDB_API_KEY = "89a94617";
const OMDB_BASE_URL = "https://www.omdbapi.com/";

function getApiKey() {
  try {
    const saved = localStorage.getItem("omdbApiKey");
    return saved || DEFAULT_OMDB_API_KEY;
  } catch (e) {
    return DEFAULT_OMDB_API_KEY;
  }
}

async function fetchFromOmdb(params) {
  const apiKey = getApiKey();
  const url = `${OMDB_BASE_URL}?apikey=${apiKey}&${params}`;

  const response = await fetch(url);

  let data;
  try {
    data = await response.json();
  } catch (e) {
    throw new Error("Réponse invalide de l'API OMDb");
  }

  if (!response.ok) {
    const reason = data?.Error || `Erreur réseau OMDb (code ${response.status})`;
    throw new Error(reason);
  }

  if (data.Response === "False") {
    throw new Error(data.Error || "Erreur OMDb");
  }

  return data;
}

export async function searchMovies(query, page = 1) {
  if (!query) {
    return { Search: [], totalResults: 0 };
  }
  return fetchFromOmdb(`s=${encodeURIComponent(query)}&page=${page}&type=movie`);
}

export async function getMovieById(imdbID) {
  if (!imdbID) {
    throw new Error("Identifiant manquant");
  }
  return fetchFromOmdb(`i=${encodeURIComponent(imdbID)}&plot=full`);
}

export async function getTrendingMovies() {
  const trendingIds = ["tt15239678", "tt15398776", "tt1517268", "tt4154796"];
  const results = await Promise.all(
    trendingIds.map(async (id) => {
      try {
        return await getMovieById(id);
      } catch (e) {
        return null;
      }
    })
  );
  return results.filter(Boolean);
}

export async function getMoviesByYear(year, page = 1) {
  return fetchFromOmdb(`s=the&page=${page}&y=${year}&type=movie`);
}
