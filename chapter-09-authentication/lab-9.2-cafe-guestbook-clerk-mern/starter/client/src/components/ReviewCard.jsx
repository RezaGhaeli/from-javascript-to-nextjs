// One review. Right now EVERYONE sees the Delete button.
export default function ReviewCard({ review }) {
  function remove() {
    console.log('Not connected yet: delete', review._id)
  }

  return (
    <article className="card">
      <span className="stars">{'★'.repeat(review.stars)}{'☆'.repeat(5 - review.stars)}</span>
      <p className="comment">“{review.comment}”</p>
      <p className="meta">by {review.authorEmail || "Alex (owner)"}</p>
      <div className="actions">
        <button className="danger" onClick={remove}>Delete</button>
      </div>
    </article>
  )
}
