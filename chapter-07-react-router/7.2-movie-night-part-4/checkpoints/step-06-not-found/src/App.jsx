import { useState, useEffect, useMemo, useTransition } from 'react';
import { Navigate, Routes, Route } from 'react-router';
import { ThemeContext } from './ThemeContext.js';
import Layout from './components/Layout.jsx';
import WatchlistPage from './pages/WatchlistPage.jsx';
import AddMoviePage from './pages/AddMoviePage.jsx';
import MovieDetailPage from './pages/MovieDetailPage.jsx';
import StatsPage from './pages/StatsPage.jsx';
import StatsSummary from './pages/StatsSummary.jsx';
import StatsGenres from './pages/StatsGenres.jsx';
import StatsTop from './pages/StatsTop.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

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
        const response = await fetch('/movies.json');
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

  // Returns the new movie's id, so the Add page can open the movie's own page
  const handleAddMovie = (newMovie) => {
    const id = Date.now();
    setMovies( prevMovies => [
      ...prevMovies,
      { ...newMovie, rating: 3, watched: false, staffPick: false, id: id }
    ]);
    return id;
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

  // The movies live here, above the routes, so every page sees the same list
  return (
    <ThemeContext.Provider value={themeValue}>
      <Routes>
        <Route element={
          <Layout
            totalMovies={movies.length}
            averageRating={averageRating}
            watchedCount={watchedCount}
          />
        }>
          <Route index element={
            <WatchlistPage
              movies={visibleMovies}
              loading={loading}
              error={error}
              query={query}
              onQueryChange={handleQueryChange}
              sortBy={sortBy}
              onSortChange={setSortBy}
              isPending={isPending}
              onRemove={handleRemoveMovie}
              onRatingChange={handleRatingChange}
              onToggleWatched={handleToggleWatched}
            />
          } />
          <Route path="add" element={<AddMoviePage onAdd={handleAddMovie} />} />
          <Route path="movies/:movieId" element={
            <MovieDetailPage movies={movies} loading={loading} error={error} />
          } />
          <Route path="stats" element={<StatsPage />}>
            <Route index element={<StatsSummary movies={movies} />} />
            <Route path="genres" element={<StatsGenres movies={movies} />} />
            <Route path="top" element={<StatsTop movies={movies} />} />
          </Route>
          {/* The old address of the list: send visitors to the new one */}
          <Route path="watchlist" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </ThemeContext.Provider>
  );
};

export default App;
