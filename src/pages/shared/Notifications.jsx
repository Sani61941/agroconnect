import { useState } from 'react'
import Header from '../../components/layout/Header.jsx'
import NotificationCard from '../../components/common/NotificationCard.jsx'
import { EmptyState } from '../../components/common/EmptyState.jsx'
import { useApp } from '../../hooks/useAppContext.jsx'
import { Bell } from 'lucide-react'

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'weather', label: 'Weather' },
  { id: 'crop', label: 'Crop Health' },
  { id: 'market', label: 'Market' },
  { id: 'logistics', label: 'Logistics' },
  { id: 'ai', label: 'AI' },
]

export default function Notifications() {
  const { notifs, markNotifRead, markAllRead } = useApp()
  const [tab, setTab] = useState('all')

  const filtered = tab === 'all' ? notifs : notifs.filter((n) => n.category === tab)

  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header title="Notifications" back />
      <div className="px-4 md:px-6 py-5 max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  tab === t.id ? 'bg-forest text-cream-soft' : 'bg-cream-warm text-text-secondary'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-end mb-3">
          <button onClick={markAllRead} className="text-xs font-semibold text-forest hover:underline">
            Mark all as read
          </button>
        </div>

        {filtered.length === 0 ? (
          <EmptyState icon={Bell} title="No notifications" subtitle="You're all caught up here." />
        ) : (
          <div className="space-y-2.5">
            {filtered.map((n) => (
              <NotificationCard key={n.id} notif={n} onClick={() => markNotifRead(n.id)} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
