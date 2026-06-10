const BASE_URL = 'https://api.sampleapis.com/movies';
const CATEGORY = 'animation';   // you can change to 'comedy', 'horror', etc.

export async function fetchTrending() {
  const res = await fetch(`${BASE_URL}/${CATEGORY}`);
  if (!res.ok) throw new Error('Failed to fetch movies');
  const movies = await res.json();
  // wrap in an object to match { results: [...] }
  return { results: movies };
}

export async function searchMovies(query) {
  const res = await fetch(`${BASE_URL}/${CATEGORY}`);
  if (!res.ok) throw new Error('Search failed');
  const allMovies = await res.json();
  const filtered = allMovies.filter((movie) =>
    movie.title.toLowerCase().includes(query.toLowerCase())
  );
  return { results: filtered };
}

export async function getMovieDetails(id) {
  const res = await fetch(`${BASE_URL}/${CATEGORY}`);
  if (!res.ok) throw new Error('Movie not found');
  const allMovies = await res.json();
  const movie = allMovies.find((m) => m.imdbId === id);
  if (!movie) throw new Error('Movie not found');
  return movie;
}

export async function getMovieRecommendations(id) {
  const res = await fetch(`${BASE_URL}/${CATEGORY}`);
  if (!res.ok) throw new Error('Failed to get recommendations');
  const allMovies = await res.json();
  // exclude the current movie, shuffle, take 8
  const others = allMovies.filter((m) => m.imdbId !== id);
  const shuffled = others.sort(() => 0.5 - Math.random());
  return { results: shuffled.slice(0, 8) };
}