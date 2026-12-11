import { Link, useLocation } from 'react-router';

// Any address that no other route matches
const NotFoundPage = () => {
  const location = useLocation();

  return (
    <section className="page not-found">
      <p className="code">404</p>
      <h2>Page not found</h2>
      <p>Nothing on the menu at <code>{location.pathname}</code>.</p>
      <Link className="back-link" to="/">← Back to the menu</Link>
    </section>
  );
};

export default NotFoundPage;
