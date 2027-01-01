import { useEffect, useState } from 'react'

const KEY = 'task-manager.settings'
const DEFAULTS = { name: '', email: '', dark: false, sortByDate: false, confirmDelete: true }

function load() {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY)) }
  } catch {
    return DEFAULTS
  }
}

export function useSettings() {
  const [settings, setSettings] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(settings))
    } catch {
      // Storage blocked: settings last until the page is closed
    }
  }, [settings])

  const setSetting = (key, value) => setSettings((prev) => ({ ...prev, [key]: value }))
  return [settings, setSetting]
}
