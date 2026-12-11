import { useState } from 'react'
import { Routes, Route, Link } from 'react-router'
import Home from './pages/Home.jsx'
import Blogs from './pages/Blogs.jsx'
import Contact from './pages/Contact.jsx'

export default function App() {
  // Only here to prove a point: does this number survive a click on a link?
  const [clicks, setClicks] = useState(0)

  return (
    <>
      <header className="site-header">
        <span className="brand">Router Basics</span>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/blogs">Blogs</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <button className="secondary" onClick={() => setClicks((c) => c + 1)}>
          Clicked {clicks} times
        </button>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </>
  )
}
