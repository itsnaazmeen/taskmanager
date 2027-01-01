import { useEffect, useState } from 'react'

const STORAGE_KEY = 'task-manager.tasks'
const STATUSES = ['todo', 'progress', 'done']

// Cleans up saved or imported data so a bad entry cannot break the app
export function normalizeTasks(list) {
  if (!Array.isArray(list)) return []
  return list
    .filter((t) => t && typeof t.id === 'string' && typeof t.title === 'string')
    .map((t) => ({
      id: t.id,
      title: t.title,
      description: typeof t.description === 'string' ? t.description : '',
      // Tasks saved by the first version only had a "completed" flag
      status: STATUSES.includes(t.status) ? t.status : t.completed ? 'done' : 'todo',
      progress: Math.min(100, Math.max(0, Number(t.progress) || 0)),
      due: /^\d{4}-\d{2}-\d{2}$/.test(t.due) ? t.due : '',
    }))
}

function loadTasks() {
  try {
    return normalizeTasks(JSON.parse(localStorage.getItem(STORAGE_KEY)))
  } catch {
    return []
  }
}

const createId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`

export function useTasks() {
  const [tasks, setTasks] = useState(loadTasks)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch {
      // Storage is full or blocked: the app still works until the page is closed
    }
  }, [tasks])

  // Keeps other open tabs of the app up to date
  useEffect(() => {
    const onStorage = (e) => e.key === STORAGE_KEY && setTasks(loadTasks())
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  // Imported tasks replace ones with the same id; all others are kept
  const importTasks = (incoming) =>
    setTasks((prev) => {
      const ids = new Set(incoming.map((t) => t.id))
      return [...incoming, ...prev.filter((t) => !ids.has(t.id))]
    })

  const addTask = (data) => setTasks((prev) => [{ ...data, id: createId() }, ...prev])
  const updateTask = (id, changes) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...changes } : t)))
  const deleteTask = (id) => setTasks((prev) => prev.filter((t) => t.id !== id))

  return { tasks, addTask, updateTask, deleteTask, importTasks }
}
