import { useEffect, useState } from 'react'
import ItemCard from '../components/ItemCard.jsx'
import { useAuth } from '../auth/AuthContext.jsx'
import { api } from '../api.jsx'

export default function MyPostsPage() {
  const { user, getToken } = useAuth()
  const [items, setItems] = useState([])
  const [error, setError] = useState('')

  async function loadMine() {
    const token = await getToken()
    const { data, error } = await api('/api/items/mine', { token })   // the API picks my items
    if (error) setError(error)
    else setItems(data)
  }

  useEffect(() => {
    loadMine()
  }, [user.id])

  return (
    <section>
      <h1>My posts</h1>
      <p className="lead">Logged in as {user.email}. You have posted {items.length} item(s).</p>
      {error && <p className="message">{error}</p>}
      <div className="grid">
        {items.map((item) => (
          <ItemCard key={item._id} item={item} onChange={loadMine} />
        ))}
      </div>
    </section>
  )
}
