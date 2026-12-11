import { Link, useParams } from 'react-router';

// One movie, chosen by the :movieId part of the address, for example /movies/3
const MovieDetailPage = (props) => {
  const { movieId } = useParams();

  if (props.loading) {
    return <p className="status">Loading movies…</p>;
  }
  if (props.error) {
    return <p className="status status-error">{props.error}</p>;
  }

  // movieId is always a string ("3"); the ids in movies.json are numbers
  const movie = props.movies.find( m => m.id === Number(movieId) );

  if (!movie) {
    return (
      <section className="page not-found">
        <h2>Movie not found</h2>
        <p>There is no movie with the id “{movieId}”.</p>
        <Link className="back-link" to="/">← Back to the watchlist</Link>
      </section>
    );
  }

  return (
    <article className="page movie-page">
      <h2>
        {movie.title}
        {movie.staffPick && <span className="badge badge-pick">STAFF PICK</span>}
      </h2>
      <span className="movie-meta">{movie.year} · {movie.genre}</span>

      <dl className="facts">
        <dt>Rating</dt>
        <dd>
          <span className="stars">{'★'.repeat(movie.rating)}{'☆'.repeat(5 - movie.rating)}</span>
          {' '}{movie.rating} / 5
        </dd>
        <dt>Status</dt>
        <dd>{movie.watched ? 'Watched' : 'Not watched yet'}</dd>
      </dl>

      <Link className="back-link" to="/">← Back to the watchlist</Link>
    </article>
  );
};

export default MovieDetailPage;
