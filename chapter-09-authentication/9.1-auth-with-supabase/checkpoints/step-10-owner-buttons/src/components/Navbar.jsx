import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router'
import { useAuth } from '../auth/AuthContext.jsx'
import { supabase } from '../supabaseClient.jsx'

export default function Navbar() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [logoutError, setLogoutError] = useState('')

  async function handleLogout() {
    const { error } = await supabase.auth.signOut()
    if (error) {
      setLogoutError(error.message)   // e.g. no network: you are still logged in
      return
    }
    setLogoutError('')
    navigate('/login', { replace: true })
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
