import { Link } from 'react-router';
import { useTheme } from '../ThemeContext.js';

const Header = (props) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header>
      <h1><Link to="/">{ props.title }</Link></h1>
      <span className="stats">Movies: { props.totalMovies }</span>
      <span className="stats">Avg rating: { props.averageRating }</span>
      <button className="theme-toggle" onClick={toggleTheme}>
        { theme === 'light' ? '☾ Dark' : '☀ Light' }
      </button>
    </header>
  );
};

export default Header;
