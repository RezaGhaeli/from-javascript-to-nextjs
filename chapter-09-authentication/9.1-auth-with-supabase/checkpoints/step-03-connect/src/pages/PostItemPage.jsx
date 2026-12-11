import { useState } from 'react'

export default function PostItemPage() {
  const [title, setTitle] = useState('')
  const [place, setPlace] = useState('')
  const [message, setMessage] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    console.log('Not saved yet:', { title, location: place })
    setMessage('Not connected to a database yet.')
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
