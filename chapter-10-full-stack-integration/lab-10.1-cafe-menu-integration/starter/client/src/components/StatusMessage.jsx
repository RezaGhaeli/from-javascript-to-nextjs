// StatusMessage.jsx · built by Riley (UX team)
// ------------------------------------------------------------------
// CONTRACT
//   Props in:   loading  boolean        true while the menu is loading
//               error    string | null  a message to show, or null
//   Server:     none
//   Calls out:  nothing (display only)
//   Shows nothing at all when loading is false and error is null.
// ------------------------------------------------------------------
export default function StatusMessage({ loading, error }) {
  if (loading) {
    return <p className="status loading">Loading the menu…</p>
  }
  if (error) {
    return <p className="status error">⚠ {error}</p>
  }
  return null
}
