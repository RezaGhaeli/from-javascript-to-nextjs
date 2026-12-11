const badgeColors = {
  Sports: 'bg-emerald-100 text-emerald-800 ',
  Career: 'bg-amber-100 text-amber-800',
  Arts: 'bg-pink-100 text-pink-800',
  Tech: 'bg-brand-100 text-brand-700',
}

export default function EventCard({ event }) {
  const full = event.seats === 0
  return (
    <article className="flex flex-col rounded-2xl border border-slate-200
      bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <span
        className={`self-start rounded-full px-2.5 py-0.5 text-xs
          font-semibold ${badgeColors[event.category]}`}
      >
        {event.category}
      </span>
      <h3 className="mt-3 text-lg font-semibold text-slate-900">
        {event.title}
      </h3>
      <p className="mt-1 text-sm text-slate-500">
        {event.date} · {event.time}
      </p>
      <p className="text-sm text-slate-500">
        {event.place}
      </p>
      <div className="mt-auto flex items-center justify-between pt-5">
        <span
          className={
            full
              ? 'text-sm font-medium text-red-600'
              : 'text-sm text-slate-600'
          }
        >
          {full ? 'Full' : `${event.seats} seats left`}
        </span>
        <button type="button" className="rounded-lg bg-brand-600 px-4 py-2
          text-sm font-semibold text-white transition hover:bg-brand-700
          active:scale-95 focus-visible:outline-2
          focus-visible:outline-offset-2 focus-visible:outline-brand-500
          disabled:cursor-not-allowed disabled:opacity-50" disabled={full}>
          {full ? 'Waitlist' : 'Reserve'}
        </button>
      </div>
    </article>
  )
}
