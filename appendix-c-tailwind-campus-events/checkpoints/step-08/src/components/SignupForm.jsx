import { useState } from 'react'

const inputClass =
  'mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 ' +
  'text-slate-900 placeholder:text-slate-400 ' +
  'focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 ' +
  'focus:outline-none ' +
  'user-invalid:border-red-500 user-invalid:ring-red-500/30'

export default function SignupForm() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
  }

  if (sent) {
    return (
      <div className="rounded-2xl bg-emerald-50 p-6 text-emerald-800 ring-1
        ring-emerald-200">
        <p className="font-semibold">You are on the list!</p>
        <p className="mt-1 text-sm">
          We will email you every Monday with the week's events.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl bg-white
      p-6 shadow-sm ring-1 ring-slate-200">
      <div>
        <label htmlFor="name" className="text-sm font-medium text-slate-700">
          Name
        </label>
        <input id="name" required placeholder="Sam Lee" className={inputClass} />
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-medium text-slate-700">
          Student email
        </label>
        <input
          id="email"
          type="email"
          required
          placeholder="sam@student.example.edu"
          className={inputClass}
        />
        <p className="mt-1 text-xs text-slate-500">
          One email a week. No spam.
        </p>
      </div>
      <button type="submit" className="rounded-lg bg-brand-600 px-4 py-2
        text-sm font-semibold text-white transition hover:bg-brand-700
        active:scale-95 focus-visible:outline-2
        focus-visible:outline-offset-2 focus-visible:outline-brand-500
        disabled:cursor-not-allowed disabled:opacity-50 w-full">
        Get the weekly list
      </button>
    </form>
  )
}
