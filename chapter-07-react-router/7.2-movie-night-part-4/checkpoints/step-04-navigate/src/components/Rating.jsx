import { useTheme } from '../ThemeContext.js';

// No state of its own: the score comes from App, and clicks are reported to App
const Rating = (props) => {
  const { theme } = useTheme();

  return (
    <div className={`rating rating-${theme}`}>
      <button
        className="rating-action decrement"
        onClick={() => props.changeRating(-1, props.id)}
        disabled={props.score === 0}
      > - </button>
      <span className="rating-score">{ props.score }</span>
      <button
        className="rating-action increment"
        onClick={() => props.changeRating(1, props.id)}
        disabled={props.score === 5}
      > + </button>
    </div>
  );
};

export default Rating;
