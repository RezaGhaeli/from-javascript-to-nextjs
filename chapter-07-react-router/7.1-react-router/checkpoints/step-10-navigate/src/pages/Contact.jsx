import { useState } from 'react'
import { useNavigate } from 'react-router'

export default function Contact() {
  const [name, setName] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    // ...send the message to a server here...
    navigate('/thanks', { state: { name } })
  }

  return (
    <>
      <h1>Contact</h1>
      <p className="lead">Send us a message.</p>
      <form className="card" onSubmit={handleSubmit}>
        <label htmlFor="name">Your name</label>
        <input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
        <label htmlFor="message">Message</label>
        <textarea id="message" rows="3" required />
        <button type="submit">Send</button>
      </form>
    </>
  )
}
