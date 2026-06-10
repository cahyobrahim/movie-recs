import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getMovieDetails, getMovieRecommendations } from '../api/tmdb';
import MovieCard from '../components/MovieCard';
import './MovieDetails.css';

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [recs, setRecs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const [details, recommendations] = await Promise.all([
          getMovieDetails(id),
          getMovieRecommendations(id),
        ]);
        setMovie(details);
        setRecs(recommendations.results.slice(0, 8));
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!movie) return null;

  return (
    <div className="details">
      <div className="detail-content">
        {movie.posterURL && (
          <img className="poster" src={movie.posterURL} alt={movie.title} />
        )}
        <div className="info">
          <h1>{movie.title}</h1>
          <p>{movie.overview || 'No description available.'}</p>
          <p>⭐ {movie.imdbRating || 'N/A'} / 10</p>
          <p>🗓 {movie.releaseDate || 'Unknown'}</p>
          <p>🎬 {movie.runtime ? `${movie.runtime} min` : ''}</p>
        </div>
      </div>

      <section className="recommendations">
        <h2>Recommended Movies</h2>
        <div className="movie-grid">
          {recs.length > 0 ? (
            recs.map((rec) => <MovieCard key={rec.imdbId} movie={rec} />)
          ) : (
            <p>No recommendations available.</p>
          )}
        </div>
      </section>
    </div>
  );
}

export default MovieDetails;