import { Link } from 'react-router';

// /stats/top
const StatsTop = (props) => {
  const top = [...props.movies]
    .sort( (a, b) => b.rating - a.rating )
    .slice(0, 3);

  return (
    <ol className="top-list">
      {top.map( movie =>
        <li key={movie.id}>
          <Link to={`/movies/${movie.id}`}>{movie.title}</Link> ({movie.rating} / 5)
        </li>
      )}
    </ol>
  );
};

export default StatsTop;
