// AddItemForm.jsx · built by Noor (Forms team)
// ------------------------------------------------------------------
// CONTRACT
//   Props in:   categories   array of strings   REQUIRED, the choices in the drop-down
//               onAdded      function           REQUIRED
//   Server:     POST /api/menu  with { name, price, category }
//               (the Integration Lead writes this request: see the TODO)
//   Calls out:  onAdded(savedItem)  only AFTER the server saved it.
//               savedItem is the server's answer, with its new _id.
//   If the request fails, the form shows the error and keeps what
//   the user typed.
// ------------------------------------------------------------------
import { useState } from 'react'

export default function AddItemForm({ categories, onAdded }) {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [category, setCategory] = useState(categories[0])
  const [error, setError] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()
    const newItem = { name, price: Number(price), category }

    // TODO (Integration Lead, Task 5): send newItem to the API with axios.
    //   It worked?  call onAdded(...) with the saved item, then clearForm().
    //   It failed?  setError(...) with a message for the user.
    console.log('TODO: save this item', newItem)
  }

  function clearForm() {
    setName('')
    setPrice('')
    setError(null)
  }

  return (
    <form className="panel" onSubmit={handleSubmit}>
      <h2>Add to the menu</h2>
      <label>
        Name
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
      </label>
      <label>
        Price ($)
        <input type="number" min="0" step="0.05" value={price}
          onChange={(e) => setPrice(e.target.value)} required />
      </label>
      <label>
        Category
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </label>
      {error && <p className="form-error">⚠ {error}</p>}
      <button type="submit">Add item</button>
    </form>
  )
}
