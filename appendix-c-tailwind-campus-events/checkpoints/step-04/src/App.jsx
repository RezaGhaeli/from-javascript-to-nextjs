import Header from './components/Header.jsx'

export default function App() {

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <Header />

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

      <footer className="border-t border-slate-200 py-6 text-center text-sm
        text-slate-500">
        Campus Events · a Tailwind CSS practice app
      </footer>
    </div>
  )
}
