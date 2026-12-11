// App.jsx · Integration Lead: holds the shared data and loads the books
import { useEffect, useState } from 'react'
import axios from 'axios'
import Header from './components/Header.jsx'
import StatusMessage from './components/StatusMessage.jsx'
import AddBookForm from './components/AddBookForm.jsx'
import BookList from './components/BookList.jsx'
import StatsBar from './components/StatsBar.jsx'

const API_URL = import.meta.env.VITE_API_URL     // from client/.env

export default function App() {
  // 1. STATE: the data more than one component needs
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // 2. LOAD: get the books once, when App first appears
  useEffect(() => {
    async function loadBooks() {
      try {
        const response = await axios.get(`${API_URL}/api/books`)
        setBooks(response.data)            // response.data = the JSON the API sent
      } catch (err) {
        setError('Cannot load the books: ' + err.message)
      }
      setLoading(false)
    }
    loadBooks()
  }, [])

  // 3. HANDLERS: a component already saved the change; App updates the list
  function handleAdded(savedBook) {
    setBooks([...books, savedBook])      // savedBook has its new _id
  }

  function handleDeleted(id) {
    setBooks(books.filter((book) => book._id !== id))
  }

  function handleUpdated(updatedBook) {
    setBooks(books.map((b) => (b._id === updatedBook._id ? updatedBook : b)))
  }

  // 4. WIRE: give every component what its contract asks for
  return (
    <>
      <Header title="Campus Book Store" count={books.length} />
      <main>
        <StatusMessage loading={loading} error={error} />
        <div className="layout">
          <div className="side">
            <AddBookForm onAdded={handleAdded} />
            <StatsBar books={books} />
          </div>
          <BookList
            books={books}
            onUpdated={handleUpdated}
            onDeleted={handleDeleted}
          />
        </div>
      </main>
    </>
  )
}
