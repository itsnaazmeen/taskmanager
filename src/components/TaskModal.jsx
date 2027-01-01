import { useEffect, useRef, useState } from 'react'
import { COLUMNS } from '../utils.js'

const field = 'mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-[#6246ff]'

export default function TaskModal({ task, onSave, onClose }) {
  const ref = useRef(null)
  const [form, setForm] = useState({
    title: task.title ?? '',
    description: task.description ?? '',
    status: task.status ?? 'todo',
    progress: task.progress ?? 0,
    due: task.due ?? '',
  })

  useEffect(() => {
    if (!ref.current.open) ref.current.showModal()
  }, [])

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const title = form.title.trim()
    if (!title) return
    onSave({ ...form, title, description: form.description.trim(), progress: Number(form.progress) })
  }

  return (
    <dialog ref={ref} onClose={onClose} className="m-auto w-[min(26rem,92vw)] rounded-xl p-5 backdrop:bg-black/30">
      <form onSubmit={submit} className="space-y-3">
        <h2 className="text-lg font-semibold">{task.id ? 'Edit task' : 'New task'}</h2>
        <label className="block text-sm">Title
          <input autoFocus value={form.title} onChange={set('title')} className={field} />
        </label>
        <label className="block text-sm">Description
          <input value={form.description} onChange={set('description')} placeholder="Wireframing, Colors, Fonts" className={field} />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block text-sm">Status
            <select value={form.status} onChange={set('status')} className={field}>
              {COLUMNS.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
            </select>
          </label>
          <label className="block text-sm">Due date
            <input type="date" value={form.due} onChange={set('due')} className={field} />
          </label>
        </div>
        {form.status !== 'done' && (
          <label className="block text-sm">Progress: {form.progress}%
            <input type="range" min="0" max="100" step="10" value={form.progress} onChange={set('progress')} className="mt-1 w-full accent-[#6246ff]" />
          </label>
        )}
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="rounded-lg px-4 py-2 text-sm hover:bg-neutral-100">Cancel</button>
          <button type="submit" disabled={!form.title.trim()} className="rounded-lg bg-[#6246ff] px-4 py-2 text-sm text-white disabled:opacity-50">
            {task.id ? 'Save' : 'Add task'}
          </button>
        </div>
      </form>
    </dialog>
  )
}
