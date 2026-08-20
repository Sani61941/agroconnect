import { AlertTriangle, Info, AlertCircle, CheckCircle2 } from 'lucide-react'

const TONES = {
  warning: { bg: 'bg-earth-mustard/15', text: 'text-status-warning', Icon: AlertTriangle },
  info: { bg: 'bg-sky-soft', text: 'text-status-info', Icon: Info },
  error: { bg: 'bg-status-error/10', text: 'text-status-error', Icon: AlertCircle },
  success: { bg: 'bg-forest-palesage', text: 'text-forest-deep', Icon: CheckCircle2 },
}

export default function Alert({ type = 'info', children, className = '' }) {
  const { bg, text, Icon } = TONES[type]
  return (
    <div className={`flex items-start gap-2.5 rounded-xl px-4 py-3 ${bg} ${className}`}>
      <Icon size={18} className={`${text} shrink-0 mt-0.5`} />
      <p className={`text-sm font-medium ${text}`}>{children}</p>
    </div>
  )
}
