// BookList.jsx · built by Priya (Lists team)
// ------------------------------------------------------------------
// CONTRACT
//   Props in:   books       array      REQUIRED, the books to show
//               onUpdated   function   optional, passed on to every BookCard
//               onDeleted   function   optional, passed on to every BookCard
//   Server:     none
//   Calls out:  nothing itself; each BookCard calls the functions.
// ------------------------------------------------------------------
import BookCard from './BookCard.jsx'

export default function BookList({ books, onUpdated, onDeleted }) {
  if (books.length === 0) {
    return <p className="empty">No books to show.</p>
  }

  return (
    <div className="book-list">
      {books.map((book) => (
        <BookCard
          key={book._id}
          book={book}
          onUpdated={onUpdated}
          onDeleted={onDeleted}
        />
      ))}
    </div>
  )
}
