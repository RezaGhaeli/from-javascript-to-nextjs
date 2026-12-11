import { Routes, Route } from 'react-router'
import Navbar from './components/Navbar.jsx'
import ProtectedRoute from './auth/ProtectedRoute.jsx'
import BoardPage from './pages/BoardPage.jsx'
import PostItemPage from './pages/PostItemPage.jsx'
import MyPostsPage from './pages/MyPostsPage.jsx'
import LoginPage from './pages/LoginPage.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<BoardPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/post" element={
            <ProtectedRoute><PostItemPage /></ProtectedRoute>
          } />
          <Route path="/mine" element={
            <ProtectedRoute><MyPostsPage /></ProtectedRoute>
          } />
        </Routes>
      </main>
    </>
  )
}
