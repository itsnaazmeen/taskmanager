import { useState } from 'react'
import { Check, Ellipsis, Pencil, Trash2 } from 'lucide-react'
import { COLUMNS, TASK_TYPE, formatDate } from '../utils.js'

export default function TaskCard({ task, onEdit, onUpdate, onDelete }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const column = COLUMNS.find((c) => c.id === task.status)
  const done = task.status === 'done'
  const progress = done ? 100 : task.progress

  // Unticking returns the task to where its saved progress says it was
  const toggle = () =>
    onUpdate(task.id, { status: done ? (task.progress > 0 ? 'progress' : 'todo') : 'done' })

  return (
    <li
      draggable
      onDragStart={(e) => e.dataTransfer.setData(TASK_TYPE, task.id)}
      className="cursor-grab rounded-lg border border-neutral-200 p-3"
    >
      <div className="flex items-start gap-2">
        <button
          role="checkbox"
          aria-checked={done}
          aria-label={`Mark ${task.title} complete`}
          onClick={toggle}
          className={`mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border ${done ? 'border-[#d94a00] bg-[#d94a00] text-white' : 'border-neutral-400'}`}
        >
          {done && <Check size={11} strokeWidth={3} />}
        </button>
        <div className="min-w-0 flex-1 break-words">
          <h3 className="text-sm font-medium">{task.title}</h3>
          {task.description && <p className="text-xs text-neutral-500">{task.description}</p>}
        </div>
        <div
          className="relative"
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setMenuOpen(false)}
          onKeyDown={(e) => e.key === 'Escape' && setMenuOpen(false)}
        >
          <button
            onClick={(e) => { e.currentTarget.focus(); setMenuOpen((v) => !v) }}
            aria-label={`Options for ${task.title}`}
            aria-expanded={menuOpen}
            className="grid size-6 place-items-center rounded-full bg-neutral-100 hover:bg-neutral-200"
          >
            <Ellipsis size={14} />
          </button>
          {menuOpen && (
            <div className="absolute right-0 z-10 mt-1 w-28 rounded-lg border border-neutral-200 bg-white py-1 text-sm shadow-lg">
              <button onClick={() => { setMenuOpen(false); onEdit(task) }} className="flex w-full items-center gap-2 px-3 py-1.5 hover:bg-neutral-100">
                <Pencil size={13} /> Edit
              </button>
              <button onClick={() => onDelete(task.id)} className="flex w-full items-center gap-2 px-3 py-1.5 text-red-600 hover:bg-red-50">
                <Trash2 size={13} /> Delete
              </button>
            </div>
          )}
        </div>
      </div>

      <p className="mt-2 text-right text-xs">Progress {progress}%</p>
      <div className={`mt-1 h-1.5 overflow-hidden rounded-full ${column.track}`}>
        <div className={`h-full rounded-full ${column.bar}`} style={{ width: `${progress}%` }} />
      </div>
      {task.due && (
        <span className="mt-3 inline-block rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-600">
          {formatDate(task.due)}
        </span>
      )}
    </li>
  )
}
