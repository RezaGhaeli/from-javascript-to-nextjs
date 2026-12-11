import { ClerkProvider, useAuth as useClerkAuth, useUser } from '@clerk/react'
import { useNavigate } from 'react-router'

const key = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

if (!key) {
  throw new Error('Missing VITE_CLERK_PUBLISHABLE_KEY: check client/.env, then restart npm run dev.')
}

// Wrap the whole app in <AuthProvider> so every component can ask "who is logged in?"
// Clerk keeps the session; React Router does the page changes Clerk asks for.
export function AuthProvider({ children }) {
  const navigate = useNavigate()
  return (
    <ClerkProvider
      publishableKey={key}
      routerPush={(to) => navigate(to)}
      routerReplace={(to) => navigate(to, { replace: true })}
    >
      <WaitForClerk>{children}</WaitForClerk>
    </ClerkProvider>
  )
}

// Show "Loading…" until Clerk knows whether someone is logged in
function WaitForClerk({ children }) {
  const { isLoaded } = useClerkAuth()
  return isLoaded ? children : <p className="empty">Loading…</p>
}

// Any component: const { user, getToken, signOut } = useAuth()
//   user      { id, email } of the logged-in user, or null
//   getToken  gives a fresh log in token to send to our API
//   signOut   logs out
export function useAuth() {
  const { user: clerkUser } = useUser()
  const { getToken, signOut } = useClerkAuth()
  const user = clerkUser
    ? { id: clerkUser.id, email: clerkUser.primaryEmailAddress?.emailAddress }
    : null
  return { user, getToken, signOut }
}
