import { useState } from 'react'
import { useAuth } from '../auth/AuthContext.jsx'
import { api } from '../api.jsx'

// One item on the board. Only the person who posted it sees the buttons.
export default function ItemCard({ item, onChange }) {
  const { user, getToken } = useAuth()
  const [note, setNote] = useState('')
  const isOwner = user !== null && user.id === item.userId   // logged out: never the owner

  async function markReturned() {
    const token = await getToken()
    const { error } = await api(`/api/items/${item._id}`, {
      method: 'PUT',
      body: { returned: true },
      token,
    })
    if (error) setNote(error)        // e.g. 403 "Not allowed: this post is not yours."
    else onChange()
  }

  async function remove() {
    if (!confirm(`Delete "${item.title}"?`)) return
    const token = await getToken()
    const { error } = await api(`/api/items/${item._id}`, { method: 'DELETE', token })
    if (error) setNote(error)
    else onChange()
  }

  return (
    <article className={item.returned ? 'card returned' : 'card'}>
      <span className="badge">{item.returned ? 'Returned' : 'Waiting for owner'}</span>
      <h3>{item.title}</h3>
      <p className="where">Found at: {item.location}</p>
      <p className="meta">Posted by {isOwner ? 'you' : item.ownerEmail || 'front desk'}</p>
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
