import { Routes, Route, Navigate } from 'react-router'
import Layout from './pages/Layout.jsx'
import Home from './pages/Home.jsx'
import Blogs from './pages/Blogs.jsx'
import Contact from './pages/Contact.jsx'
import Post from './pages/Post.jsx'
import Thanks from './pages/Thanks.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Overview from './pages/Overview.jsx'
import Stats from './pages/Stats.jsx'
import Settings from './pages/Settings.jsx'
import NoPage from './pages/NoPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="blogs" element={<Blogs />} />
        <Route path="blogs/:postId" element={<Post />} />
        <Route path="contact" element={<Contact />} />
        <Route path="thanks" element={<Thanks />} />
        <Route path="dashboard" element={<Dashboard />}>
          <Route index element={<Overview />} />
          <Route path="stats" element={<Stats />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        {/* An old address: send visitors to the new one */}
        <Route path="home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NoPage />} />
      </Route>
    </Routes>
  )
}
