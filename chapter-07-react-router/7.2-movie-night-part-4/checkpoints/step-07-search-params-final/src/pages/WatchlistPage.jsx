import { useMemo } from 'react';
import { useSearchParams } from 'react-router';
import Toolbar from '../components/Toolbar.jsx';
import Movie from '../components/Movie.jsx';

// The home page. The search text and the sort order live in the address:
//   /?q=co&sort=rating
const WatchlistPage = (props) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const sortBy = searchParams.get('sort') ?? 'title';

  // Write both values back into the address, leaving out the defaults
  const updateSearch = (newQuery, newSortBy) => {
    const params = {};
    if (newQuery !== '') params.q = newQuery;
    if (newSortBy !== 'title') params.sort = newSortBy;
    setSearchParams(params, { replace: true });
  };

  const visibleMovies = useMemo(() => {
    const text = query.toLowerCase();
    return props.movies
      .filter( movie => movie.title.toLowerCase().includes(text) )
      .sort( (a, b) =>
        sortBy === 'rating' ? b.rating - a.rating
        : sortBy === 'year' ? b.year - a.year
        : a.title.localeCompare(b.title)
      );
  }, [props.movies, query, sortBy]);

  return (
    <>
      <Toolbar
        query={query}
        onQueryChange={(text) => updateSearch(text, sortBy)}
        sortBy={sortBy}
        onSortChange={(value) => updateSearch(query, value)}
      />

      {props.loading && <p className="status">Loading movies…</p>}
      {props.error && <p className="status status-error">{props.error}</p>}
      {!props.loading && !props.error && visibleMovies.length === 0 &&
        <p className="empty">No movies to show.</p>}

      {visibleMovies.map( movie =>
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
