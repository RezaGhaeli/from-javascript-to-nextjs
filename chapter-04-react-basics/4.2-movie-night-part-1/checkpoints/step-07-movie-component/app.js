// Step 07 - the Movie component, and the Rating component extracted from it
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

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Movie />);
