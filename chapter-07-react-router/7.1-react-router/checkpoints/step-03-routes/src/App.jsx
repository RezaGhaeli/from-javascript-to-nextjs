import { Routes, Route } from 'react-router'
import Home from './pages/Home.jsx'
import Blogs from './pages/Blogs.jsx'
import Contact from './pages/Contact.jsx'

export default function App() {
  return (
    <main className="container">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </main>
  )
}
