// Step 11 - one Movie component, four movies
const Header = (props) => {
  return (
    <header>
      <h1>{ props.title }</h1>
      <span className="stats">Movies: { props.totalMovies }</span>
    </header>
  );
};

const Movie = (props) => {
  return (
    <div className="movie">
      <div className="movie-info">
        <span className="movie-title">{ props.title }</span>
        <span className="movie-meta">{ props.year } · { props.genre }</span>
      </div>

      <Rating score={props.rating} />
    </div>
  );
};

const Rating = (props) => {
  return (
    <div className="rating">
      <button className="rating-action decrement"> - </button>
      <span className="rating-score">{ props.score }</span>
      <button className="rating-action increment"> + </button>
    </div>
  );
};

const App = () => {
  return (
    <div className="watchlist">
      <Header
        title="Movie Night"
        totalMovies={4}
      />

      {/* Movie list */}
      <Movie title="Spirited Away" year={2001} genre="Animation" rating={5} />
      <Movie title="Inception" year={2010} genre="Sci-Fi" rating={4} />
      <Movie title="The Grand Budapest Hotel" year={2014} genre="Comedy" rating={4} />
      <Movie title="Coco" year={2017} genre="Animation" rating={5} />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
