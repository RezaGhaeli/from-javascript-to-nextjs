import { useState } from 'react'
import { useNavigate } from 'react-router'
import { supabase } from '../supabaseClient.jsx'

export default function PostItemPage() {
  const [title, setTitle] = useState('')
  const [place, setPlace] = useState('')
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    // No user_id here: the database fills it in from the session (default auth.uid())
    const { error } = await supabase.from('items').insert({ title, location: place })
    if (error) setMessage(error.message)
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
