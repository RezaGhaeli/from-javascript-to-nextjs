import ItemCard from '../components/ItemCard.jsx'
import sampleItems from '../data/sampleItems.jsx'

export default function BoardPage() {
  const items = sampleItems

  return (
    <section>
      <h1>Lost &amp; Found board</h1>
      <p className="lead">Things found on campus. Anyone can look; log in to post.</p>
      <div className="grid">
        {items.map((item) => (
          <ItemCard key={item._id} item={item} />
        ))}
      </div>
    </section>
  )
}
