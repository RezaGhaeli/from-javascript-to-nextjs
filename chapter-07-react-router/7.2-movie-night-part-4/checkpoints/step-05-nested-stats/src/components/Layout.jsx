import { useState } from 'react';
import { NavLink, Outlet } from 'react-router';
import { useTheme } from '../ThemeContext.js';
import Header from './Header.jsx';
import Countdown from './Countdown.jsx';
import Footer from './Footer.jsx';

// The frame around every page. <Outlet /> is where the current page appears.
const Layout = (props) => {
  const { theme } = useTheme();
  const [showCountdown, setShowCountdown] = useState(true);

  return (
    <div className={`watchlist theme-${theme}`}>
      <Header
        title="Movie Night"
        totalMovies={props.totalMovies}
        averageRating={props.averageRating}
      />

      <nav className="main-nav">
        <NavLink to="/">Watchlist</NavLink>
        <NavLink to="/add">Add a movie</NavLink>
        <NavLink to="/stats">Statistics</NavLink>
      </nav>

      {showCountdown && <Countdown startSeconds={15 * 60} />}

      <main>
        <Outlet />
      </main>

      <Footer
        watchedCount={props.watchedCount}
        totalMovies={props.totalMovies}
        showCountdown={showCountdown}
        toggleCountdown={() => setShowCountdown( prev => !prev )}
      />
    </div>
  );
};

export default Layout;
