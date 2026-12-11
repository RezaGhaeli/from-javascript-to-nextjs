import { Link, NavLink } from 'react-router'

export default function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="brand">Lost &amp; Found</Link>
      <nav>
        <NavLink to="/" end>Board</NavLink>
        <NavLink to="/post">Post an item</NavLink>
        <NavLink to="/mine">My posts</NavLink>
      </nav>
      <div className="who">
        <NavLink to="/login">Log in</NavLink>
      </div>
    </header>
  )
}
