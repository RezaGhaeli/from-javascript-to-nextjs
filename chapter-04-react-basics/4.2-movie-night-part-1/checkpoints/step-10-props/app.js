// Step 10 - passing props to Header
const Header = (props) => {
  return (
    <header>
      <h1>{ props.title }</h1>
      <span className="stats">Movies: { props.totalMovies }</span>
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
      <Header
        title="Movie Night"
        totalMovies={1}
      />

      {/* Movie list */}
      <Movie />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
