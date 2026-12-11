import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../auth/AuthContext.jsx'
import { api } from '../api.jsx'

export default function PostItemPage() {
  const [title, setTitle] = useState('')
  const [place, setPlace] = useState('')
  const [message, setMessage] = useState('')
  const navigate = useNavigate()
  const { getToken } = useAuth()

  async function handleSubmit(e) {
    e.preventDefault()
    const token = await getToken()   // a fresh log in token from Clerk
    // No userId here: the API takes it from the token
    const { error } = await api('/api/items', {
      method: 'POST',
      body: { title, location: place, returned: false },
      token,
    })
    if (error) setMessage(error)
    else navigate('/')
  }

  return (
    <section className="narrow">
      <h1>Post a found item</h1>
      <form className="panel" onSubmit={handleSubmit}>
        <label>
          What did you find?
          <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        </label>
        <label>
          Where did you find it?
          <input value={place} onChange={(e) => setPlace(e.target.value)} required />
        </label>
        <button type="submit">Post item</button>
        {message && <p className="message">{message}</p>}
      </form>
    </section>
  )
}
