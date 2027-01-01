import { useState } from 'react'
import { normalizeTasks } from '../hooks/useTasks.js'
import { formatDate, toDateKey } from '../utils.js'

const card = 'rounded-xl border border-neutral-200 bg-white p-4'
const field = 'mt-1 w-full rounded-lg border border-neutral-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-[#6246ff]'
const button = 'rounded-lg bg-[#6246ff] px-4 py-2 text-sm text-white disabled:opacity-50'

function TaskList({ title, tasks, onEdit }) {
  return (
    <section className={card}>
      <h2 className="mb-2 text-sm font-semibold">{title} ({tasks.length})</h2>
      {tasks.length === 0 && <p className="text-sm text-neutral-500">No tasks.</p>}
      <ul className="divide-y divide-neutral-200">
        {tasks.map((t) => (
          <li key={t.id} className="flex items-center gap-3 py-2 text-sm">
            <span className={`min-w-0 flex-1 break-words ${t.status === 'done' ? 'text-neutral-400 line-through' : ''}`}>{t.title}</span>
            {t.due && <span className="text-xs text-neutral-500">{formatDate(t.due)}</span>}
            <button onClick={() => onEdit(t)} aria-label={`Edit ${t.title}`} className="text-[#6246ff]">Edit</button>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Toggle({ label, checked, onChange }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 py-2 text-sm">
      {label}
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="size-5 accent-[#6246ff]" />
    </label>
  )
}

function Account({ settings, setSetting }) {
  return (
    <section className={`${card} space-y-3`}>
      <label className="block text-sm">Name
        <input value={settings.name} onChange={(e) => setSetting('name', e.target.value)} className={field} />
      </label>
      <label className="block text-sm">Email
        <input type="email" value={settings.email} onChange={(e) => setSetting('email', e.target.value)} className={field} />
      </label>
      <p className="text-xs text-neutral-500">Saved in this browser only. There is no sign-in.</p>
    </section>
  )
}

function General({ settings, setSetting }) {
  return (
    <section className={card}>
      <Toggle label="Sort tasks by due date" checked={settings.sortByDate} onChange={(v) => setSetting('sortByDate', v)} />
      <Toggle label="Ask before deleting a task" checked={settings.confirmDelete} onChange={(v) => setSetting('confirmDelete', v)} />
    </section>
  )
}

function CalendarPage({ tasks, onEdit }) {
  const [date, setDate] = useState(() => toDateKey(new Date()))
  return (
    <>
      <section className={card}>
        <label className="block text-sm">Pick a date
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={field} />
        </label>
        <button onClick={() => onEdit({ due: date })} disabled={!date} className={`${button} mt-3`}>Add task on this date</button>
      </section>
      <TaskList title={date ? `Due ${formatDate(date)}` : 'No date selected'} tasks={tasks.filter((t) => date && t.due === date)} onEdit={onEdit} />
    </>
  )
}

function Productivity({ tasks }) {
  const today = toDateKey(new Date())
  const done = tasks.filter((t) => t.status === 'done').length
  const overdue = tasks.filter((t) => t.status !== 'done' && t.due && t.due < today).length
  const rate = tasks.length ? Math.round((done / tasks.length) * 100) : 0
  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[['Total', tasks.length], ['Completed', done], ['Pending', tasks.length - done], ['Overdue', overdue]].map(([label, n]) => (
          <div key={label} className={card}>
            <p className="text-xs text-neutral-500">{label}</p>
            <p className="text-2xl font-semibold">{n}</p>
          </div>
        ))}
      </div>
      <section className={card}>
        <p className="mb-2 text-sm">Completion rate: {rate}%</p>
        <div className="h-2 overflow-hidden rounded-full bg-neutral-200">
          <div className="h-full bg-[#6246ff]" style={{ width: `${rate}%` }} />
        </div>
      </section>
    </>
  )
}

function Reminders({ tasks, onEdit }) {
  const now = new Date()
  const today = toDateKey(now)
  const nextWeek = toDateKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7))
  const open = tasks.filter((t) => t.status !== 'done' && t.due).sort((a, b) => a.due.localeCompare(b.due))
  return (
    <>
      <TaskList title="Overdue" tasks={open.filter((t) => t.due < today)} onEdit={onEdit} />
      <TaskList title="Due today" tasks={open.filter((t) => t.due === today)} onEdit={onEdit} />
      <TaskList title="Next 7 days" tasks={open.filter((t) => t.due > today && t.due <= nextWeek)} onEdit={onEdit} />
    </>
  )
}

function Theme({ settings, setSetting }) {
  return (
    <section className={card}>
      <Toggle label="Dark mode" checked={settings.dark} onChange={(v) => setSetting('dark', v)} />
    </section>
  )
}

function Help() {
  const [text, setText] = useState('')
  const [message, setMessage] = useState('')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setMessage('Copied. Paste it into an email or chat to send it.')
    } catch {
      setMessage('Could not copy. Select the text and copy it yourself.')
    }
  }
  return (
    <>
      <section className={`${card} space-y-2 text-sm`}>
        <p><b>Add:</b> press + on a column.</p>
        <p><b>Move:</b> drag a card to another column (with a mouse), or edit it and change its status.</p>
        <p><b>Edit or delete:</b> use the ⋯ menu on a card.</p>
        <p><b>Complete:</b> click the circle on a card.</p>
      </section>
      <section className={card}>
        <label className="block text-sm">Your feedback
          <textarea rows="4" value={text} onChange={(e) => { setText(e.target.value); setMessage('') }} className={field} />
        </label>
        <button onClick={copy} disabled={!text.trim()} className={`${button} mt-2`}>Copy feedback</button>
        <p className="mt-2 text-xs text-neutral-500" aria-live="polite">{message}</p>
      </section>
    </>
  )
}

function About() {
  return (
    <section className={`${card} text-sm`}>
      <p>Todo App, a task manager built with React, Vite and Tailwind CSS. Your data stays in this browser.</p>
    </section>
  )
}

function WhatsNew() {
  return (
    <section className={card}>
      <ul className="list-disc space-y-1 pl-5 text-sm">
        <li>Drag and drop tasks between columns</li>
        <li>Every sidebar entry now opens a working page</li>
        <li>Dark mode</li>
        <li>Backup export and import</li>
        <li>Board with To do, In Progress and Done columns</li>
      </ul>
    </section>
  )
}

function Sync({ tasks, onImport }) {
  const [message, setMessage] = useState('')

  const exportTasks = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(tasks, null, 2)], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `tasks-${toDateKey(new Date())}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  const importFile = async (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    try {
      const incoming = normalizeTasks(JSON.parse(await file.text()))
      if (incoming.length === 0) return setMessage('No tasks found in that file.')
      onImport(incoming)
      setMessage(`Imported ${incoming.length} ${incoming.length === 1 ? 'task' : 'tasks'}.`)
    } catch {
      setMessage('That file is not a valid backup.')
    }
  }

  return (
    <section className={`${card} space-y-3 text-sm`}>
      <p>To move tasks to another device, export them here and import the file there. Open tabs in this browser stay in step on their own.</p>
      <button onClick={exportTasks} disabled={tasks.length === 0} className={button}>Export backup</button>
      <label className="block">Import backup
        <input type="file" accept=".json,application/json" onChange={importFile} className="mt-1 block w-full text-sm" />
      </label>
      <p aria-live="polite">{message}</p>
    </section>
  )
}

const PAGES = {
  Account,
  General,
  Calendar: CalendarPage,
  Productivity,
  Reminders,
  Theme,
  'Help & Feedback': Help,
  About,
  "What's New": WhatsNew,
  Sync,
}

export default function Pages({ view, ...props }) {
  const Page = PAGES[view]
  return (
    <div className="mt-4 max-w-2xl space-y-3">
      <h1 className="text-xl font-semibold">{view}</h1>
      <Page {...props} />
    </div>
  )
}
