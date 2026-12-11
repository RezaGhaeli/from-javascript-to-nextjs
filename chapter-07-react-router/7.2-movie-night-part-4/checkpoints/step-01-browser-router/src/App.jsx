import { useState, useEffect, useMemo, useTransition } from 'react';
import { ThemeContext } from './ThemeContext.js';
import Header from './components/Header.jsx';
import Countdown from './components/Countdown.jsx';
import AddMovieForm from './components/AddMovieForm.jsx';
import Toolbar from './components/Toolbar.jsx';
import Movie from './components/Movie.jsx';
import Footer from './components/Footer.jsx';

// Pretends the network is slow, so the loading message stays visible for a moment
const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Burns CPU time on purpose: a stand-in for an expensive calculation
const slowDown = (ms) => {
  const start = performance.now();
  while (performance.now() - start < ms) {
    // do nothing
  }
};

const App = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showCountdown, setShowCountdown] = useState(true);
  const [theme, setTheme] = useState('light');
  const [query, setQuery] = useState('');
  const [filterText, setFilterText] = useState('');
  const [sortBy, setSortBy] = useState('title');
  const [isPending, startTransition] = useTransition();

  // Load the movies once, when App first appears
  useEffect(() => {
    const loadMovies = async () => {
      try {
        await wait(800);
        const response = await fetch('./movies.json');
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        setMovies(data);
      } catch (err) {
        setError(`Could not load the movies (${err.message})`);
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, []);

  const handleAddMovie = (newMovie) => {
    setMovies( prevMovies => [
      ...prevMovies,
      { ...newMovie, rating: 3, watched: false, staffPick: false, id: Date.now() }
    ]);
  };

  const handleRemoveMovie = (id) => {
    setMovies( prevMovies => prevMovies.filter( movie => movie.id !== id ) );
  };

  const handleRatingChange = (delta, id) => {
    setMovies( prevMovies => prevMovies.map( movie =>
      movie.id === id
        ? { ...movie, rating: Math.min(Math.max(movie.rating + delta, 0), 5) }
        : movie
    ));
  };

  const handleToggleWatched = (id) => {
    setMovies( prevMovies => prevMovies.map( movie =>
      movie.id === id
        ? { ...movie, watched: !movie.watched }
        : movie
    ));
  };

  const handleQueryChange = (text) => {
    setQuery(text);                  // urgent: the letters in the box
    startTransition(() => {
      setFilterText(text);           // not urgent: the filtered list
    });
  };

  const watchedCount = movies.filter(movie => movie.watched).length;
  const totalStars = movies.reduce((sum, movie) => sum + movie.rating, 0);
  const averageRating = movies.length > 0
    ? (totalStars / movies.length).toFixed(1)
    : '–';

  // Keep the browser tab's title in step with the watchlist
  useEffect(() => {
    document.title = `Movie Night (${watchedCount}/${movies.length} watched)`;
  }, [watchedCount, movies.length]);

  // Only recalculated when movies, filterText or sortBy change
  const visibleMovies = useMemo(() => {
    console.log('Filtering and sorting the movies…');
    slowDown(150);
    const text = filterText.toLowerCase();
    return movies
      .filter( movie => movie.title.toLowerCase().includes(text) )
      .sort( (a, b) =>
        sortBy === 'rating' ? b.rating - a.rating
        : sortBy === 'year' ? b.year - a.year
        : a.title.localeCompare(b.title)
      );
  }, [movies, filterText, sortBy]);

  // The same object until theme changes, so context readers are not disturbed
  const themeValue = useMemo(() => ({
    theme: theme,
    toggleTheme: () => setTheme( prevTheme => prevTheme === 'light' ? 'dark' : 'light' )
  }), [theme]);

  return (
    <ThemeContext.Provider value={themeValue}>
      <div className={`watchlist theme-${theme}`}>
        <Header
          title="Movie Night"
          totalMovies={movies.length}
          averageRating={averageRating}
        />

        {showCountdown && <Countdown startSeconds={15 * 60} />}

        <AddMovieForm onAdd={handleAddMovie} />

        <Toolbar
          query={query}
          onQueryChange={handleQueryChange}
          sortBy={sortBy}
          onSortChange={setSortBy}
          isPending={isPending}
        />

        {/* Movie list */}
        {loading && <p className="status">Loading movies…</p>}
        {error && <p className="status status-error">{error}</p>}
        {!loading && !error && visibleMovies.length === 0 &&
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
            removeMovie={handleRemoveMovie}
            changeRating={handleRatingChange}
            toggleWatched={handleToggleWatched}
          />
        )}

        <Footer
          watchedCount={watchedCount}
          totalMovies={movies.length}
          showCountdown={showCountdown}
          toggleCountdown={() => setShowCountdown( prev => !prev )}
        />
      </div>
    </ThemeContext.Provider>
  );
};

export default App;
