import { Link, NavLink } from 'react-router'

export default function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="brand">Alex's Café</Link>
      <nav>
        <NavLink to="/" end>Guestbook</NavLink>
        <NavLink to="/write">Write a review</NavLink>
        <NavLink to="/my-reviews">My reviews</NavLink>
      </nav>
      <div className="who">
        <NavLink to="/login">Log in</NavLink>
      </div>
    </header>
  )
}
