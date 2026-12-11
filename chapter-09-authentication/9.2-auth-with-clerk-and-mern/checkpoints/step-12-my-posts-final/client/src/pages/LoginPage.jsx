import { useState } from 'react'
import { useLocation } from 'react-router'
import { SignIn } from '@clerk/react'

export default function LoginPage() {
  const location = useLocation()
  // where to go after logging in; kept in state so it survives Clerk's own steps
  const [goTo] = useState(location.state?.from || '/')

  return (
    <section className="narrow">
      <h1>Log in or sign up</h1>
      <SignIn
        routing="hash"                 // Clerk's steps change only the #part of the address
        withSignUp                     // one box for both: log in, or create an account
        forceRedirectUrl={goTo}        // after logging in
        signUpForceRedirectUrl={goTo}  // after signing up
      />
    </section>
  )
}
