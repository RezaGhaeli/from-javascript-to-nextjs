// Step 08 - composing components inside App
const Header = () => {
  return (
    <header>
      <h1>Movie Night</h1>
      <span className="stats">Movies: 1</span>
    </header>
  );
};

const Movie = () => {
  return (
    <div className="movie">
      <div className="movie-info">
        <span className="movie-title">Spirited Away</span>
        <span className="movie-meta">2001 · Animation</span>
      </div>

      <Rating />
    </div>
  );
};

const Rating = () => {
  return (
    <div className="rating">
      <button className="rating-action decrement"> - </button>
      <span className="rating-score">5</span>
      <button className="rating-action increment"> + </button>
    </div>
  );
};

const App = () => {
  return (
    <div className="watchlist">
      <Header />

      {/* Movie list */}
      <Movie />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
