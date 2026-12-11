// MenuItemCard.jsx · built by Theo (Lists team)
// ------------------------------------------------------------------
// CONTRACT
//   Props in:   item        object     { _id, name, price, category, available }
//               onUpdated   function   optional
//               onDeleted   function   optional
//   Server:     PUT    /api/menu/:id   when "Sold out" / "Back in stock" is clicked
//               DELETE /api/menu/:id   when "Remove" is clicked
//               (the Integration Lead writes these requests: see the TODOs)
//   Calls out:  onUpdated(updatedItem)  only AFTER the server saved the change
//               onDeleted(item._id)     only AFTER the server deleted it
//   A button only appears if its function was passed in.
// ------------------------------------------------------------------
import { useState } from 'react'

export default function MenuItemCard({ item, onUpdated, onDeleted }) {
  const [error, setError] = useState(null)

  async function handleToggle() {
    // TODO (Integration Lead, Task 6): send a COPY of item with available
    //   flipped to the API with axios.put. Then call onUpdated(...) with
    //   the item the server sends back. Failed? setError(...).
    console.log('TODO: update', item._id)
  }

  async function handleRemove() {
    // TODO (Integration Lead, Task 6): delete this item with axios.delete.
    //   Then call onDeleted(item._id). Failed? setError(...).
    console.log('TODO: delete', item._id)
  }

  return (
    <article className={item.available ? 'menu-card' : 'menu-card sold-out'}>
      <span className={item.available ? 'badge cat' : 'badge out'}>
        {item.available ? item.category : 'Sold out'}
      </span>
      <h3>{item.name}</h3>
      <p className="price">${item.price.toFixed(2)}</p>
      {(onUpdated || onDeleted) && (
        <div className="actions">
          {onUpdated && (
            <button className="secondary" onClick={handleToggle}>
              {item.available ? 'Sold out' : 'Back in stock'}
            </button>
          )}
          {onDeleted && (
            <button className="danger" onClick={handleRemove}>
              Remove
            </button>
          )}
        </div>
      )}
      {error && <p className="card-error">⚠ {error}</p>}
    </article>
  )
}
