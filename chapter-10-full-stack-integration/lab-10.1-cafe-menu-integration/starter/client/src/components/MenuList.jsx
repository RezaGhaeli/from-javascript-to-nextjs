// MenuList.jsx · built by Theo (Lists team)
// ------------------------------------------------------------------
// CONTRACT
//   Props in:   items       array      REQUIRED, the items to show
//               onUpdated   function   optional, passed on to every MenuItemCard
//               onDeleted   function   optional, passed on to every MenuItemCard
//   Server:     none
//   Calls out:  nothing itself; each MenuItemCard calls the functions.
// ------------------------------------------------------------------
import MenuItemCard from './MenuItemCard.jsx'

export default function MenuList({ items, onUpdated, onDeleted }) {
  if (items.length === 0) {
    return <p className="empty">Nothing on the menu here yet.</p>
  }

  return (
    <div className="menu-list">
      {items.map((item) => (
        <MenuItemCard
          key={item._id}
          item={item}
          onUpdated={onUpdated}
          onDeleted={onDeleted}
        />
      ))}
    </div>
  )
}
