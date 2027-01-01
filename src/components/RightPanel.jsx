import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { toDateKey } from '../utils.js'

export default function RightPanel({ tasks }) {
  const today = new Date()
  const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1))
  const year = month.getFullYear()
  const m = month.getMonth()
  const blanks = month.getDay()
  const days = new Date(year, m + 1, 0).getDate()
  const dueDates = new Set(tasks.filter((t) => t.status !== 'done').map((t) => t.due))
  const todays = tasks.filter((t) => t.due === toDateKey(today))

  return (
    <div className="space-y-3">
      <section className="rounded-xl border border-neutral-200 bg-white p-3">
        <h2 className="text-sm font-semibold">Calendar</h2>
        <div className="my-2 flex items-center justify-between text-sm">
          <button onClick={() => setMonth(new Date(year, m - 1, 1))} aria-label="Previous month"><ChevronLeft size={16} /></button>
          <span>{month.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}</span>
          <button onClick={() => setMonth(new Date(year, m + 1, 1))} aria-label="Next month"><ChevronRight size={16} /></button>
        </div>
        <div className="grid grid-cols-7 gap-y-1 text-center text-xs">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <span key={i} className="text-neutral-500">{d}</span>)}
          {Array.from({ length: blanks }, (_, i) => <span key={`b${i}`} />)}
          {Array.from({ length: days }, (_, i) => {
            const key = toDateKey(new Date(year, m, i + 1))
            const isToday = key === toDateKey(today)
            return (
              <span
                key={key}
                className={`mx-auto grid size-6 place-items-center rounded-full ${isToday ? 'bg-[#6246ff] text-white' : dueDates.has(key) ? 'bg-[#d3cbff]' : ''}`}
              >
                {i + 1}
              </span>
            )
          })}
        </div>
      </section>

      <section className="rounded-xl border border-neutral-200 bg-white p-3">
        <h2 className="mb-2 text-sm font-semibold">Today's Project</h2>
        {todays.length === 0 && <p className="text-xs text-neutral-500">Nothing due today.</p>}
        <ul className="space-y-2">
          {todays.map((t) => (
            <li key={t.id} className="break-words rounded-lg border border-neutral-200 p-2.5">
              <p className={`text-sm font-medium ${t.status === 'done' ? 'text-neutral-400 line-through' : ''}`}>{t.title}</p>
              <p className="text-xs text-neutral-500">{t.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
