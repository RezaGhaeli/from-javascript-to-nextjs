import { Routes, Route } from 'react-router'
import Layout from './pages/Layout.jsx'
import Home from './pages/Home.jsx'
import Blogs from './pages/Blogs.jsx'
import Contact from './pages/Contact.jsx'
import Post from './pages/Post.jsx'
import NoPage from './pages/NoPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="blogs" element={<Blogs />} />
        <Route path="blogs/:postId" element={<Post />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NoPage />} />
      </Route>
    </Routes>
  )
}
