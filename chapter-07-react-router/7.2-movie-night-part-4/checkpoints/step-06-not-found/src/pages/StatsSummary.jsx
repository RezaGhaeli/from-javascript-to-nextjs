// /stats  (the index route of /stats)
const StatsSummary = (props) => {
  const watched = props.movies.filter( movie => movie.watched ).length;
  const picks = props.movies.filter( movie => movie.staffPick ).length;

  return (
    <div className="tiles">
      <div className="tile"><strong>{props.movies.length}</strong>movies</div>
      <div className="tile"><strong>{watched}</strong>watched</div>
      <div className="tile"><strong>{props.movies.length - watched}</strong>to watch</div>
      <div className="tile"><strong>{picks}</strong>staff picks</div>
    </div>
  );
};

export default StatsSummary;
