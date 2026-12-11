import { Routes, Route } from 'react-router'
import Navbar from './components/Navbar.jsx'
import GuestbookPage from './pages/GuestbookPage.jsx'
import WriteReviewPage from './pages/WriteReviewPage.jsx'
import MyReviewsPage from './pages/MyReviewsPage.jsx'
import LoginPage from './pages/LoginPage.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<GuestbookPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/write" element={<WriteReviewPage />} />
          <Route path="/my-reviews" element={<MyReviewsPage />} />
        </Routes>
      </main>
    </>
  )
}
