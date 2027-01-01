import {
  Bell, Calendar, ChevronRight, CircleHelp, CircleUserRound, Info, ListPlus,
  Menu, RefreshCw, Settings, Sun, UsersRound,
} from 'lucide-react'

const GROUPS = [
  [['Account', CircleUserRound], ['General', Settings], ['Calendar', Calendar]],
  [['Productivity', UsersRound], ['Reminders', Bell], ['Theme', Sun]],
  [['Help & Feedback', CircleHelp], ['About', Info], ["What's New", ListPlus], ['Sync', RefreshCw]],
]

export default function Sidebar({ open, view, badge, onSelect, onClose }) {
  return (
    <aside className={`${open ? 'block' : 'hidden'} w-full shrink-0 border-r border-neutral-200 bg-white px-4 py-6 lg:block lg:w-48`}>
      <div className="flex items-center gap-3 border-b border-neutral-200 pb-5">
        <button onClick={onClose} aria-label="Close menu" className="lg:pointer-events-none">
          <Menu size={20} />
        </button>
        <button onClick={() => onSelect(null)} className="text-lg font-semibold">Todo App</button>
      </div>
      {GROUPS.map((group, i) => (
        <ul key={i} className="border-b border-neutral-200 py-3 last:border-0">
          {group.map(([label, Icon]) => (
            <li key={label}>
              <button
                onClick={() => onSelect(label)}
                aria-current={view === label ? 'page' : undefined}
                className={`flex w-full items-center gap-3 rounded-lg px-1 py-2.5 text-left text-sm hover:bg-neutral-100 ${view === label ? 'bg-neutral-100 font-semibold' : ''}`}
              >
                <Icon size={17} />
                <span className="flex-1">{label}</span>
                {label === 'Reminders' && badge > 0 && (
                  <span className="rounded-full bg-[#d94a00] px-1.5 text-xs text-white">{badge}</span>
                )}
                <ChevronRight size={16} />
              </button>
            </li>
          ))}
        </ul>
      ))}
    </aside>
  )
}
