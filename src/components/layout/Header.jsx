import { useNavigate } from 'react-router-dom'
import { Bell, Wifi, WifiOff, ArrowLeft } from 'lucide-react'
import { useApp } from '../../hooks/useAppContext.jsx'
import AppLogo from '../common/AppLogo.jsx'

export default function Header({ title, subtitle, back = false, showLogo = false }) {
  const navigate = useNavigate()
  const { isOffline, unreadCount } = useApp()

  return (
    <header className="sticky top-0 z-30 bg-cream-warm/95 backdrop-blur border-b border-forest-palesage">
      <div className="flex items-center justify-between px-4 md:px-6 h-16">
        <div className="flex items-center gap-3 min-w-0">
          {back && (
            <button
              onClick={() => navigate(-1)}
              className="p-2 -ml-2 rounded-full hover:bg-forest-palesage/40 text-forest-deep shrink-0"
              aria-label="Go back"
            >
              <ArrowLeft size={20} />
            </button>
          )}
          {showLogo && <AppLogo size={32} />}
          <div className="min-w-0">
            {title && <h1 className="font-semibold text-text-primary text-[17px] truncate">{title}</h1>}
            {subtitle && <p className="text-xs text-text-secondary truncate">{subtitle}</p>}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <div
            className={`hidden sm:flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-full ${
              isOffline ? 'bg-earth-mustard/20 text-status-warning' : 'bg-forest-palesage/50 text-forest-deep'
            }`}
          >
            {isOffline ? <WifiOff size={13} /> : <Wifi size={13} />}
            {isOffline ? 'Offline' : 'Synced'}
          </div>
          <button
            onClick={() => navigate('/notifications')}
            className="relative p-2.5 rounded-full hover:bg-forest-palesage/40 text-forest-deep"
            aria-label="Notifications"
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-status-error" />
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
