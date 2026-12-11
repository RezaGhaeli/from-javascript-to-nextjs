import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../supabaseClient.jsx'

const AuthContext = createContext(null)

// Wrap the whole app in <AuthProvider> so every component can ask "who is logged in?"
export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Supabase calls this function:
    //  - once right away (INITIAL_SESSION) with the session saved in the browser, or null
    //  - again on every SIGNED_IN, SIGNED_OUT and TOKEN_REFRESHED
    const { data } = supabase.auth.onAuthStateChange((event, newSession) => {
      console.log('auth event:', event)
      setSession(newSession)
      setLoading(false)
    })
    // stop listening when the provider is removed
    return () => data.subscription.unsubscribe()
  }, [])

  const value = { session, user: session?.user ?? null }

  return (
    <AuthContext.Provider value={value}>
      {loading ? <p className="empty">Loading…</p> : children}
    </AuthContext.Provider>
  )
}

// Any component: const { user } = useAuth()
export function useAuth() {
  return useContext(AuthContext)
}
