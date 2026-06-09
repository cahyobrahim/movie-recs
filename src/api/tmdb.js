// Define the base URL and API key
const BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY

// Create a reusable option telling the server we want JSON
const option = {
    headers:{
        accept: 'application/json',
        Authorization: `Bearer ${API_KEY}`
    }
}

// Create function to fetch trending movies
export async function fetchTrending() {
    const res = await fetch(
        `${BASE_URL}/trending/movie/day?api_key=${API_KEY}&language=en-US`,
        option
    );
    if(!res.ok) {
        throw new Error('Failed to fetch trending movies');
    }
    return res.json();
}

// Create function to search movies
export async function searchMovies(query) {
    const res = await fetch(
        `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(query)}&page=1`,
        option
    );
    if(!res.ok) {
        throw new Error('Failed to search movies');
    }
    return res.json();
}

// Create function to get movies details
export async function getMovieDetails(id) {
    const res = await fetch(
        `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`,
        option
    );
    if(!res.ok) {
        throw new Error('Failed to fetch movie details');
    }
    return res.json();
}

// Create function to get movie recommendations
export async function getMovieRecommendations(id) {
    const res = await fetch(
        `${BASE_URL}/movie/${id}/recommendations?api_key=${API_KEY}&language=en-US&page=1`,
        option
    );
    if(!res.ok) {
        throw new Error('Failed to fetch movie recommendations');
    }
    return res.json();
}
