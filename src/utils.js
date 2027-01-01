export const COLUMNS = [
  { id: 'todo', title: 'To do List', bar: 'bg-black', track: 'bg-neutral-300' },
  { id: 'progress', title: 'In Progress', bar: 'bg-[#6246ff]', track: 'bg-[#d3cbff]' },
  { id: 'done', title: 'Done', bar: 'bg-[#d94a00]', track: 'bg-[#ffdcc9]' },
]

// Drag and drop data type, so that only task cards can be dropped on a column
export const TASK_TYPE = 'application/x-task-id'

// Local date as YYYY-MM-DD (toISOString would give the UTC day)
export const toDateKey = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export const formatDate = (key) =>
  new Date(`${key}T00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
