import { NavLink, Outlet } from 'react-router'

export default function Layout() {
  return (
    <>
      <header className="site-header">
        <span className="brand">Router Basics</span>
        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/blogs">Blogs</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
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
