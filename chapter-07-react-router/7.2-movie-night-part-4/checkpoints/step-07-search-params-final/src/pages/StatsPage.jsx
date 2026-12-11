import { NavLink, Outlet } from 'react-router';

// The parent of three nested pages. Each one appears where <Outlet /> is.
const StatsPage = () => {
  return (
    <section className="page">
      <h2>Statistics</h2>
      <nav className="subnav">
        <NavLink to="." end>Summary</NavLink>
        <NavLink to="genres">By genre</NavLink>
        <NavLink to="top">Top rated</NavLink>
      </nav>
      <Outlet />
    </section>
  );
};

export default StatsPage;
