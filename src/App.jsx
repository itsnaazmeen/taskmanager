import { useEffect, useState } from 'react'
import { ArrowUpDown, Menu, Plus, Search } from 'lucide-react'
import RightPanel from './components/RightPanel.jsx'
import Pages from './components/Pages.jsx'
import Sidebar from './components/Sidebar.jsx'
import TaskCard from './components/TaskCard.jsx'
import TaskModal from './components/TaskModal.jsx'
import { useSettings } from './hooks/useSettings.js'
import { useTasks } from './hooks/useTasks.js'
import { COLUMNS, TASK_TYPE, toDateKey } from './utils.js'

const FILTERS = ['All', 'Pending', 'Completed']

export default function App() {
  const { tasks, addTask, updateTask, deleteTask, importTasks } = useTasks()
  const [settings, setSetting] = useSettings()
  const [view, setView] = useState(null) // null = task board
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [editing, setEditing] = useState(null) // null = dialog closed
  const [menuOpen, setMenuOpen] = useState(false)

  const sortByDate = settings.sortByDate

  useEffect(() => {
    document.documentElement.classList.toggle('dark', settings.dark)
  }, [settings.dark])

  const removeTask = (id) => {
    if (!settings.confirmDelete || window.confirm('Delete this task?')) deleteTask(id)
  }
  const selectView = (name) => {
    setView(name)
    setMenuOpen(false)
  }
  const today = toDateKey(new Date())
  const dueCount = tasks.filter((t) => t.status !== 'done' && t.due && t.due <= today).length

  const remaining = tasks.filter((t) => t.status !== 'done').length
  const q = query.trim().toLowerCase()
  const visible = tasks.filter(
    (t) =>
      (filter === 'All' || (filter === 'Completed') === (t.status === 'done')) &&
      `${t.title} ${t.description}`.toLowerCase().includes(q),
  )
  // Tasks with no due date go last
  if (sortByDate) visible.sort((a, b) => (a.due || '9999').localeCompare(b.due || '9999'))

  const save = (data) => {
    if (editing.id) updateTask(editing.id, data)
    else addTask(data)
    setEditing(null)
  }

  return (
    <div className="min-h-screen app-frame text-neutral-900 lg:p-6">
      <div className="mx-auto flex min-h-screen max-w-[1400px] flex-col app-bg lg:min-h-[calc(100vh-3rem)] lg:flex-row">
        <Sidebar open={menuOpen} view={view} badge={dueCount} onSelect={selectView} onClose={() => setMenuOpen(false)} />

        <main className="min-w-0 flex-1 p-3">
          {view ? (
            <>
              <div className="flex items-center gap-3">
                <button onClick={() => setMenuOpen((v) => !v)} aria-label="Menu" className="lg:hidden"><Menu size={22} /></button>
                <button onClick={() => setView(null)} className="rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-sm">
                  Back to board
                </button>
              </div>
              <Pages
                view={view}
                tasks={tasks}
                settings={settings}
                setSetting={setSetting}
                onImport={importTasks}
                onEdit={setEditing}
              />
            </>
          ) : (
            <>
          <div className="flex items-center gap-3">
            <button onClick={() => setMenuOpen((v) => !v)} aria-label="Menu" className="lg:hidden"><Menu size={22} /></button>
            <div className="flex w-full max-w-sm items-center rounded-xl bg-white px-3 shadow-sm">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search"
                aria-label="Search tasks"
                className="min-w-0 flex-1 bg-transparent py-2.5 text-sm outline-none"
              />
              <Search size={17} />
            </div>
          </div>

          {settings.name && <p className="mt-3 text-sm font-medium">Hi, {settings.name}</p>}

          <div className="my-3 flex flex-wrap items-center gap-4 text-sm">
            {FILTERS.map((name) => (
              <button
                key={name}
                onClick={() => setFilter(name)}
                aria-pressed={filter === name}
                className={filter === name ? 'border-b-2 border-neutral-900 font-semibold' : 'border-b-2 border-transparent text-neutral-600'}
              >
                {name}
              </button>
            ))}
            <span className="text-neutral-500" aria-live="polite">
              {remaining} {remaining === 1 ? 'task' : 'tasks'} remaining
            </span>
            <button
              onClick={() => setSetting('sortByDate', !sortByDate)}
              aria-pressed={sortByDate}
              className={`ml-auto flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs ${sortByDate ? 'border-[#6246ff] bg-[#6246ff]/10' : 'border-neutral-200 bg-white'}`}
            >
              <ArrowUpDown size={13} /> Sort by date
            </button>
          </div>

          <div className="flex flex-col gap-3 xl:flex-row">
            <div className="grid min-w-0 flex-1 items-start gap-3 md:grid-cols-3">
              {COLUMNS.map((column) => {
                const items = visible.filter((t) => t.status === column.id)
                return (
                  <section
                    key={column.id}
                    aria-label={column.title}
                    onDragOver={(e) => e.dataTransfer.types.includes(TASK_TYPE) && e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault()
                      const id = e.dataTransfer.getData(TASK_TYPE)
                      if (id) updateTask(id, { status: column.id })
                    }}
                    className="rounded-xl border border-neutral-200 bg-white p-2.5"
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <h2 className="text-sm font-semibold">{column.title}</h2>
                      <button
                        onClick={() => setEditing({ status: column.id })}
                        aria-label={`Add task to ${column.title}`}
                        className="grid size-7 place-items-center rounded-full bg-neutral-100 hover:bg-neutral-200"
                      >
                        <Plus size={15} />
                      </button>
                    </div>
                    <ul className="space-y-2.5">
                      {items.map((task) => (
                        <TaskCard key={task.id} task={task} onEdit={setEditing} onUpdate={updateTask} onDelete={removeTask} />
                      ))}
                    </ul>
                    {items.length === 0 && <p className="py-4 text-center text-xs text-neutral-400">No tasks</p>}
                  </section>
                )
              })}
            </div>
            <div className="xl:w-56 xl:shrink-0">
              <RightPanel tasks={tasks} />
            </div>
          </div>
            </>
          )}
        </main>
      </div>
      {editing && <TaskModal task={editing} onSave={save} onClose={() => setEditing(null)} />}
    </div>
  )
}
