import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { useAuth } from '../auth/AuthContext.jsx'

export default function Navbar() {
  const { user, signOut } = useAuth()
  const [logoutError, setLogoutError] = useState('')

  async function handleLogout() {
    try {
      await signOut({ redirectUrl: '/login' })   // forget the session, then go to /login
      setLogoutError('')
    } catch (err) {
      setLogoutError(err.message)                // e.g. no network: you are still logged in
    }
  }

  return (
    <header className="navbar">
      <Link to="/" className="brand">Lost &amp; Found</Link>
      <nav>
        <NavLink to="/" end>Board</NavLink>
        <NavLink to="/post">Post an item</NavLink>
        <NavLink to="/mine">My posts</NavLink>
      </nav>
      <div className="who">
        {user ? (
          <>
            <span className="email">{user.email}</span>
            <button className="secondary" onClick={handleLogout}>Log out</button>
            {logoutError && <p className="message">{logoutError}</p>}
          </>
        ) : (
          <NavLink to="/login">Log in</NavLink>
        )}
      </div>
    </header>
  )
}
