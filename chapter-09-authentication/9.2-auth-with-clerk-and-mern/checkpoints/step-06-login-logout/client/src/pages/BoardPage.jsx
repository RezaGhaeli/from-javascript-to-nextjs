import { useEffect, useState } from 'react'
import ItemCard from '../components/ItemCard.jsx'
import { api } from '../api.jsx'

export default function BoardPage() {
  const [items, setItems] = useState([])
  const [error, setError] = useState('')

  async function loadItems() {
    const { data, error } = await api('/api/items')
    if (error) setError(error)
    else setItems(data)
  }

  useEffect(() => {
    loadItems()
  }, [])

  return (
    <section>
      <h1>Lost &amp; Found board</h1>
      <p className="lead">Things found on campus. Anyone can look; log in to post.</p>
      {error && <p className="message">{error}</p>}
      {items.length === 0 && !error && <p className="empty">Nothing on the board yet.</p>}
      <div className="grid">
        {items.map((item) => (
          <ItemCard key={item._id} item={item} onChange={loadItems} />
        ))}
      </div>
    </section>
  )
}
