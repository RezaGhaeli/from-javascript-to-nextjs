// AddBookForm.jsx · built by Leo (Forms team)
// ------------------------------------------------------------------
// CONTRACT
//   Props in:   onAdded   function   REQUIRED
//   Server:     POST /api/books  with { title, author, pages, fiction }
//               (the Integration Lead writes this request: see the TODO)
//   Calls out:  onAdded(savedBook)  only AFTER the server saved it.
//               savedBook is the server's answer, with its new _id.
//   If the request fails, the form shows the error and keeps what
//   the user typed.
// ------------------------------------------------------------------
import { useState } from 'react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL     // from client/.env

export default function AddBookForm({ onAdded }) {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [pages, setPages] = useState('')
  const [fiction, setFiction] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()
    const newBook = { title, author, pages: Number(pages), fiction }

    // Integration Lead, Step 07: send newBook to the API with axios
    try {
      const response = await axios.post(`${API_URL}/api/books`, newBook)
      onAdded(response.data)            // the saved book, with its new _id
      clearForm()
    } catch (err) {
      setError(err.response?.data?.error?.message || err.message)
    }
  }

  function clearForm() {
    setTitle('')
    setAuthor('')
    setPages('')
    setFiction(false)
    setError(null)
  }

  return (
    <form className="panel" onSubmit={handleSubmit}>
      <h2>Add a book</h2>
      <label>
        Title
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
      </label>
      <label>
        Author
        <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} required />
      </label>
      <label>
        Pages
        <input type="number" min="1" value={pages} onChange={(e) => setPages(e.target.value)} required />
      </label>
      <label className="check">
        <input type="checkbox" checked={fiction} onChange={(e) => setFiction(e.target.checked)} />
        Fiction
      </label>
      {error && <p className="form-error">⚠ {error}</p>}
      <button type="submit">Add book</button>
    </form>
  )
}
