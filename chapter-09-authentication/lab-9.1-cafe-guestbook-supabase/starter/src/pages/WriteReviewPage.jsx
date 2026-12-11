import { useState } from 'react'

export default function WriteReviewPage() {
  const [stars, setStars] = useState(5)
  const [comment, setComment] = useState('')
  const [message, setMessage] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    console.log('Not saved yet:', { stars, comment })
    setMessage('Not connected to a database yet.')
  }

  return (
    <section className="narrow">
      <h1>Write a review</h1>
      <form className="panel" onSubmit={handleSubmit}>
        <label>
          Stars
          <select value={stars} onChange={(e) => setStars(Number(e.target.value))}>
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>{'★'.repeat(n)}</option>
            ))}
          </select>
        </label>
        <label>
          Your review
          <textarea rows={4} value={comment}
                    onChange={(e) => setComment(e.target.value)} required />
        </label>
        <button type="submit">Post review</button>
        {message && <p className="message">{message}</p>}
      </form>
    </section>
  )
}
