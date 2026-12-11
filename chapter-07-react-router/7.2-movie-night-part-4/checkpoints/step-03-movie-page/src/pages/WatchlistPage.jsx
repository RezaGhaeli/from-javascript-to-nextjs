import Toolbar from '../components/Toolbar.jsx';
import Movie from '../components/Movie.jsx';

// The home page: the toolbar and the list of movies
const WatchlistPage = (props) => {
  return (
    <>
      <Toolbar
        query={props.query}
        onQueryChange={props.onQueryChange}
        sortBy={props.sortBy}
        onSortChange={props.onSortChange}
        isPending={props.isPending}
      />

      {props.loading && <p className="status">Loading movies…</p>}
      {props.error && <p className="status status-error">{props.error}</p>}
      {!props.loading && !props.error && props.movies.length === 0 &&
        <p className="empty">No movies to show.</p>}

      {props.movies.map( movie =>
        <Movie
          title={movie.title}
          year={movie.year}
          genre={movie.genre}
          rating={movie.rating}
          watched={movie.watched}
          staffPick={movie.staffPick}
          id={movie.id}
          key={movie.id.toString()}
          removeMovie={props.onRemove}
          changeRating={props.onRatingChange}
          toggleWatched={props.onToggleWatched}
        />
      )}
    </>
  );
};

export default WatchlistPage;
