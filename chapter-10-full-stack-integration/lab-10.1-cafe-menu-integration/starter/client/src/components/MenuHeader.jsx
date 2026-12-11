// MenuHeader.jsx · built by Jordan (UI team)
// ------------------------------------------------------------------
// CONTRACT
//   Props in:   cafeName         string   the name in the bar
//               availableCount   number   how many items can be ordered TODAY
//                                         (sold-out items do not count)
//   Server:     none
//   Calls out:  nothing (display only)
// ------------------------------------------------------------------
export default function MenuHeader({ cafeName, availableCount }) {
  return (
    <header className="header">
      <span className="logo">☕</span>
      <h1>{cafeName}</h1>
      <span className="count">{availableCount} available today</span>
    </header>
  )
}
