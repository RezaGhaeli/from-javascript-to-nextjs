import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import FilterBar from './components/FilterBar.jsx'
import EventCard from './components/EventCard.jsx'
import SignupForm from './components/SignupForm.jsx'
import events from './data/events.js'

const categories = ['All', 'Sports', 'Career', 'Arts', 'Tech']

export default function App() {
  const [active, setActive] = useState('All')
  const [dark, setDark] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  const shown =
    active === 'All' ? events : events.filter((e) => e.category === active)

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800
      dark:bg-slate-950 dark:text-slate-200">
      <Header dark={dark} onToggleTheme={() => setDark(!dark)} />

      <section className="bg-linear-to-br from-brand-600 to-brand-700 text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
          <p className="text-sm font-semibold tracking-wider text-sun-400
            uppercase">
            This week on campus
          </p>
          <h1 className="mt-2 max-w-2xl text-3xl font-bold sm:text-5xl">
            Find something fun to do between classes
          </h1>
          <p className="mt-4 max-w-xl text-brand-100">
            Workshops, games and shows run by students, for students.
            Reserve a seat in one click.
          </p>
          <a href="#events" className="mt-8 inline-block rounded-lg bg-white
            px-4 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50">
            Browse events
          </a>
        </div>
      </section>

      <main id="events" className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end
          sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Upcoming events
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {shown.length} of {events.length} events
            </p>
          </div>
          <FilterBar categories={categories} active={active} onChange={setActive} />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((e) => <EventCard key={e.id} event={e} />)}
        </div>

        <section id="signup" className="mt-16 grid items-center gap-8
          md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Never miss an event
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              Get one short email every Monday with the week's events
              and how many seats are left.
            </p>
          </div>
          <SignupForm />
        </section>
      </main>

      <footer className="border-t border-slate-200 py-6 text-center text-sm
        text-slate-500 dark:border-slate-800">
        Campus Events · a Tailwind CSS practice app
      </footer>
    </div>
  )
}
