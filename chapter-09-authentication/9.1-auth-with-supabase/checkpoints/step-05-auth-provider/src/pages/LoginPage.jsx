import { useState } from 'react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  async function handleLogin(e) {
    e.preventDefault()
    setMessage('Log in is not connected yet.')
  }

  async function handleSignup(e) {
    setMessage('Sign up is not connected yet.')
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
