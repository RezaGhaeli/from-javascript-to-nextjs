import { Link, Outlet } from 'react-router'

export default function Layout() {
  return (
    <>
      <header className="site-header">
        <span className="brand">Router Basics</span>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/blogs">Blogs</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </header>

      <main className="container">
        {/* The matching child route renders here */}
        <Outlet />
      </main>

      <footer className="site-footer">CSIS 3380 · React Router</footer>
    </>
  )
}
