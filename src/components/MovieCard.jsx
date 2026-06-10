import { Link } from 'react-router-dom';
import './MovieCard.css';

function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.imdbId}`} className="movie-card">
      {movie.posterURL ? (
        <img src={movie.posterURL} alt={movie.title} />
      ) : (
        <div className="no-poster">No Image</div>
      )}
      <div className="card-info">
        <h3>{movie.title}</h3>
        <p>⭐ {movie.imdbRating ? movie.imdbRating : 'N/A'}</p>
      </div>
    </Link>
  );
}

export default MovieCard;