// One item on the board. Right now EVERYONE sees the two buttons.
export default function ItemCard({ item }) {
  function markReturned() {
    console.log('Not connected yet: mark returned', item._id)
  }

  function remove() {
    console.log('Not connected yet: delete', item._id)
  }

  return (
    <article className={item.returned ? 'card returned' : 'card'}>
      <span className="badge">{item.returned ? 'Returned' : 'Waiting for owner'}</span>
      <h3>{item.title}</h3>
      <p className="where">Found at: {item.location}</p>
      <p className="meta">Posted by {item.ownerEmail || 'front desk'}</p>
      <div className="actions">
        {!item.returned && <button onClick={markReturned}>Mark returned</button>}
        <button className="danger" onClick={remove}>Delete</button>
      </div>
    </article>
  )
}
