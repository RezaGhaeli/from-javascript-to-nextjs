import { useState } from 'react'
import { useAuth } from '../auth/AuthContext.jsx'
import { supabase } from '../supabaseClient.jsx'

// One item on the board. Only the person who posted it sees the buttons.
export default function ItemCard({ item, onChange }) {
  const { user } = useAuth()
  const [note, setNote] = useState('')
  const isOwner = user?.id === item.user_id

  async function markReturned() {
    const { data, error } = await supabase
      .from('items')
      .update({ returned: true })
      .eq('id', item.id)
      .select()                      // give back the rows that changed
    if (error) setNote(error.message)
    else if (data.length === 0) setNote('Not allowed: this post is not yours.')
    else onChange()
  }

  async function remove() {
    if (!confirm(`Delete "${item.title}"?`)) return
    const { data, error } = await supabase
      .from('items')
      .delete()
      .eq('id', item.id)
      .select()                      // give back the rows that were deleted
    if (error) setNote(error.message)
    else if (data.length === 0) setNote('Not allowed: this post is not yours.')
    else onChange()
  }

  return (
    <article className={item.returned ? 'card returned' : 'card'}>
      <span className="badge">{item.returned ? 'Returned' : 'Waiting for owner'}</span>
      <h3>{item.title}</h3>
      <p className="where">Found at: {item.location}</p>
      <p className="meta">Posted by {isOwner ? 'you' : item.owner_email}</p>
      {isOwner && (
        <div className="actions">
          {!item.returned && <button onClick={markReturned}>Mark returned</button>}
          <button className="danger" onClick={remove}>Delete</button>
        </div>
      )}
      {note && <p className="note">{note}</p>}
    </article>
  )
}
