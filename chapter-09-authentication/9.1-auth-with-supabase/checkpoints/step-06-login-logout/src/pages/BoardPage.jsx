import { useEffect, useState } from 'react'
import ItemCard from '../components/ItemCard.jsx'
import { supabase } from '../supabaseClient.jsx'

export default function BoardPage() {
  const [items, setItems] = useState([])
  const [error, setError] = useState('')

  async function loadItems() {
    const { data, error } = await supabase
      .from('items')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) setError(error.message)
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
          <ItemCard key={item.id} item={item} onChange={loadItems} />
        ))}
      </div>
    </section>
  )
}
