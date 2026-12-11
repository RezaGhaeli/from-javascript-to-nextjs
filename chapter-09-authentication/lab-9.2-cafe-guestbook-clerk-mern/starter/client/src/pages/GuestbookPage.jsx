import ReviewCard from '../components/ReviewCard.jsx'
import sampleReviews from '../data/sampleReviews.jsx'

export default function GuestbookPage() {
  const reviews = sampleReviews

  return (
    <section>
      <h1>Guestbook</h1>
      <p className="lead">What our customers say. Log in to leave your own review.</p>
      <div className="grid">
        {reviews.map((review) => (
          <ReviewCard key={review._id} review={review} />
        ))}
      </div>
    </section>
  )
}
