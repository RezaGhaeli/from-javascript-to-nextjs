const base =
  'rounded-full px-4 py-1.5 text-sm font-medium transition ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 ' +
  'focus-visible:outline-brand-500'
const selectedClass = 'bg-brand-600 text-white shadow'
const normalClass =
  'bg-white text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50 ' +
  'dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-600 ' +
  'dark:hover:bg-slate-700'

export default function FilterBar({ categories, active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((c) => {
        const selected = c === active
        return (
          <button
            key={c}
            type="button"
            onClick={() => onChange(c)}
            aria-pressed={selected}
            className={`${base} ${selected ? selectedClass : normalClass}`}
          >
            {c}
          </button>
        )
      })}
    </div>
  )
}
