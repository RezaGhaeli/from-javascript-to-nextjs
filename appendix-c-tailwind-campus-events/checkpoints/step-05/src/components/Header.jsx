export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between
        px-4 py-4">
        <a href="#" className="flex items-center gap-2 text-lg font-bold
          text-slate-900">
          <span className="grid size-8 place-items-center rounded-lg
            bg-brand-600 text-white">CE</span>
          Campus Events
        </a>
        <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
          <a href="#events" className="hidden hover:text-brand-600 sm:inline">
            Events
          </a>
          <a href="#signup" className="hidden hover:text-brand-600 sm:inline">
            Sign up
          </a>
        </nav>
      </div>
    </header>
  )
}
