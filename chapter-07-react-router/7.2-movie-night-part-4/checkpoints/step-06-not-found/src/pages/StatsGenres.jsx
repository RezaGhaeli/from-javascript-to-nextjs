// /stats/genres
const StatsGenres = (props) => {
  // { Animation: 2, 'Sci-Fi': 2, Comedy: 1, ... }
  const counts = {};
  props.movies.forEach( movie => {
    counts[movie.genre] = (counts[movie.genre] ?? 0) + 1;
  });
  const most = Math.max(1, ...Object.values(counts));

  return (
    <ul className="bar-list">
      {Object.entries(counts).map( ([genre, count]) =>
        <li key={genre}>
          <span>{genre}</span>
          <span className="bar" style={{ width: `${(count / most) * 100}%` }}></span>
          <strong>{count}</strong>
        </li>
      )}
    </ul>
  );
};

export default StatsGenres;
