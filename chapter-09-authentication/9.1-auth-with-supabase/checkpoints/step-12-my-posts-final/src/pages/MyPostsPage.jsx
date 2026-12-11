import { useEffect, useState } from 'react'
import ItemCard from '../components/ItemCard.jsx'
import { useAuth } from '../auth/AuthContext.jsx'
import { supabase } from '../supabaseClient.jsx'

export default function MyPostsPage() {
  const { user } = useAuth()
  const [items, setItems] = useState([])

  async function loadMine() {
    const { data, error } = await supabase
      .from('items')
      .select('*')
      .eq('user_id', user.id)        // a filter: "only the rows I posted"
      .order('created_at', { ascending: false })
    if (!error) setItems(data)
  }

  useEffect(() => {
    loadMine()
  }, [user.id])

  return (
    <section>
      <h1>My posts</h1>
      <p className="lead">Logged in as {user.email}. You have posted {items.length} item(s).</p>
      <div className="grid">
        {items.map((item) => (
          <ItemCard key={item.id} item={item} onChange={loadMine} />
        ))}
      </div>
    </section>
  )
}
