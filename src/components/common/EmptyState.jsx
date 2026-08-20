import { Inbox, WifiOff, AlertCircle } from 'lucide-react'
import Button from './Button.jsx'

export function EmptyState({ icon: Icon = Inbox, title, subtitle }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-14 px-6">
      <div className="w-16 h-16 rounded-full bg-forest-palesage/60 flex items-center justify-center mb-4">
        <Icon size={26} className="text-forest" />
      </div>
      <p className="font-semibold text-text-primary">{title}</p>
      {subtitle && <p className="text-sm text-text-muted mt-1 max-w-xs">{subtitle}</p>}
    </div>
  )
}

export function ErrorState({ message = 'Unable to load this information.', onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-14 px-6">
      <div className="w-16 h-16 rounded-full bg-status-error/10 flex items-center justify-center mb-4">
        <AlertCircle size={26} className="text-status-error" />
      </div>
      <p className="font-semibold text-text-primary">{message}</p>
      {onRetry && (
        <Button variant="outline" size="sm" className="mt-4" onClick={onRetry}>
          Try Again
        </Button>
      )}
    </div>
  )
}

export function OfflineNotice({ className = '' }) {
  return (
    <div className={`flex items-center gap-2 bg-earth-mustard/15 text-status-warning text-sm font-medium px-4 py-2.5 rounded-xl ${className}`}>
      <WifiOff size={16} />
      You're offline. Showing your last synced information.
    </div>
  )
}
