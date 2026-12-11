import { Navigate, useLocation } from 'react-router'
import { useAuth } from './AuthContext.jsx'

// <ProtectedRoute><SomePage /></ProtectedRoute>
// Logged in: show the page.  Logged out: go to /login and remember where we were.
export default function ProtectedRoute({ children }) {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }
  return children
}
