// BookCard.jsx · built by Priya (Lists team)
// ------------------------------------------------------------------
// CONTRACT
//   Props in:   book        object     { _id, title, author, pages, fiction }
//               onUpdated   function   optional
//               onDeleted   function   optional
//   Server:     PUT    /api/books/:id   when "Mark as ..." is clicked
//               DELETE /api/books/:id   when "Delete" is clicked
//               (the Integration Lead writes these requests: see the TODOs)
//   Calls out:  onUpdated(updatedBook)  only AFTER the server saved the change
//               onDeleted(book._id)     only AFTER the server deleted it
//   A button only appears if its function was passed in.
// ------------------------------------------------------------------
import { useState } from 'react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL     // from client/.env

export default function BookCard({ book, onUpdated, onDeleted }) {
  const [error, setError] = useState(null)

  async function handleToggle() {
    // Integration Lead, Step 09: save the change with axios
    const changed = { ...book, fiction: !book.fiction }      // a copy, never edit a prop
    try {
      const response = await axios.put(`${API_URL}/api/books/${book._id}`, changed)
      onUpdated(response.data)          // the book as the server saved it
    } catch (err) {
      setError(err.response?.data?.error?.message || err.message)
    }
  }

  async function handleDelete() {
    // Integration Lead, Step 08: delete this book with axios
    try {
      await axios.delete(`${API_URL}/api/books/${book._id}`)
      onDeleted(book._id)
    } catch (err) {
      setError(err.response?.data?.error?.message || err.message)
    }
  }

  return (
    <article className="book-card">
      <span className={book.fiction ? 'badge fiction' : 'badge nonfiction'}>
        {book.fiction ? 'Fiction' : 'Non-fiction'}
      </span>
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <p>{book.pages} pages</p>
      {(onUpdated || onDeleted) && (
        <div className="actions">
          {onUpdated && (
            <button className="secondary" onClick={handleToggle}>
              Mark as {book.fiction ? 'non-fiction' : 'fiction'}
            </button>
          )}
          {onDeleted && (
            <button className="danger" onClick={handleDelete}>
              Delete
            </button>
          )}
        </div>
      )}
      {error && <p className="card-error">⚠ {error}</p>}
    </article>
  )
}
