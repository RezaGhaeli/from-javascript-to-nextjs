export default function ThemeToggle({ dark, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="rounded-full border border-slate-300 px-3 py-1 text-xs
        font-semibold text-slate-700 hover:bg-slate-100
        dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
    >
      {dark ? 'Light mode' : 'Dark mode'}
    </button>
  )
}
