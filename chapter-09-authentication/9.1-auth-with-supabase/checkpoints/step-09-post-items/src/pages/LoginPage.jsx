import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router'
import { supabase } from '../supabaseClient.jsx'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const goTo = location.state?.from || '/'   // where to go after logging in

  async function handleLogin(e) {
    e.preventDefault()
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setMessage(error.message)
    else navigate(goTo, { replace: true })
  }

  async function handleSignup(e) {
    if (!e.currentTarget.form.reportValidity()) return   // use the form's own checks
    const { data, error } = await supabase.auth.signUp({ email, password })
    if (error) setMessage(error.message)
    else if (data.session) navigate(goTo, { replace: true })   // logged in straight away
    else setMessage('Check your email to confirm your account, then log in.')
  }

  return (
    <section className="narrow">
      <h1>Log in or sign up</h1>
      <form className="panel" onSubmit={handleLogin}>
        <label>
          Email
          <input type="email" value={email}
                 onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label>
          Password (6 characters or more)
          <input type="password" value={password} minLength={6}
                 onChange={(e) => setPassword(e.target.value)} required />
        </label>
        <div className="row">
          <button type="submit">Log in</button>
          <button type="button" className="secondary" onClick={handleSignup}>Sign up</button>
        </div>
        {message && <p className="message">{message}</p>}
      </form>
    </section>
  )
}
