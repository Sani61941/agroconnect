import { CloudRain, Sprout, TrendingUp, Truck, Sparkles, Bell } from 'lucide-react'

const CATEGORY = {
  weather: { icon: CloudRain, tone: 'bg-sky-soft text-status-info' },
  crop: { icon: Sprout, tone: 'bg-forest-palesage text-forest-deep' },
  market: { icon: TrendingUp, tone: 'bg-earth-mustard/20 text-status-warning' },
  logistics: { icon: Truck, tone: 'bg-cream-warm text-forest-moss' },
  ai: { icon: Sparkles, tone: 'bg-ai-soft text-ai-indigo' },
}

export default function NotificationCard({ notif, onClick }) {
  const cat = CATEGORY[notif.category] || { icon: Bell, tone: 'bg-cream-warm text-text-secondary' }
  const Icon = cat.icon
  return (
    <button
      onClick={onClick}
      className={`w-full text-left flex gap-3 p-4 rounded-2xl border transition-colors ${
        notif.read ? 'bg-cream-soft border-border' : 'bg-cream-warm border-forest-palesage'
      }`}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${cat.tone}`}>
        <Icon size={18} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className={`text-sm ${notif.read ? 'font-medium text-text-secondary' : 'font-semibold text-text-primary'}`}>
            {notif.title}
          </p>
          {!notif.read && <span className="w-2 h-2 rounded-full bg-status-error mt-1.5 shrink-0" />}
        </div>
        <p className="text-xs text-text-muted mt-0.5 truncate">{notif.body}</p>
        <p className="text-[11px] text-text-muted mt-1">{notif.time}</p>
      </div>
    </button>
  )
}
