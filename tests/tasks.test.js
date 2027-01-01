import { describe, expect, it } from 'vitest'
import { normalizeTasks } from '../src/hooks/useTasks.js'
import { toDateKey } from '../src/utils.js'

describe('normalizeTasks', () => {
  it('returns an empty list for bad data', () => {
    expect(normalizeTasks(null)).toEqual([])
    expect(normalizeTasks([{ title: 'no id' }])).toEqual([])
  })

  it('keeps progress between 0 and 100', () => {
    const [task] = normalizeTasks([{ id: '1', title: 'A', progress: 250 }])
    expect(task.progress).toBe(100)
  })

  it('moves old completed tasks to Done', () => {
    const [task] = normalizeTasks([{ id: '1', title: 'A', completed: true }])
    expect(task.status).toBe('done')
  })
})

describe('toDateKey', () => {
  it('formats a local date as YYYY-MM-DD', () => {
    expect(toDateKey(new Date(2026, 0, 5))).toBe('2026-01-05')
  })
})
