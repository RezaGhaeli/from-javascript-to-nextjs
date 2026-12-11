// CategoryTabs.jsx · built by Riley (UX team)
// ------------------------------------------------------------------
// CONTRACT
//   Props in:   categories   array of strings   REQUIRED, e.g. ['Coffee', 'Tea']
//                                                (do NOT include 'All': the tabs add it)
//               active       string             the selected tab: 'All' or a category
//               onSelect     function           REQUIRED
//   Server:     none
//   Calls out:  onSelect(tabName) when a tab is clicked
//   CategoryTabs does NOT filter anything itself.
// ------------------------------------------------------------------
export default function CategoryTabs({ categories, active, onSelect }) {
  const tabs = ['All', ...categories]

  return (
    <div className="filter">
      {tabs.map((tab) => (
        <button
          key={tab}
          className={tab === active ? 'active' : ''}
          onClick={() => onSelect(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  )
}
