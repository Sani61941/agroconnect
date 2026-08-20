const TONES = {
  success: 'bg-forest-palesage text-forest-deep',
  warning: 'bg-earth-mustard/20 text-status-warning',
  error: 'bg-status-error/10 text-status-error',
  info: 'bg-sky-soft text-status-info',
  ai: 'bg-ai-soft text-ai-indigo',
  neutral: 'bg-cream-warm text-text-secondary',
}

export default function Badge({ children, tone = 'neutral', icon: Icon, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${TONES[tone]} ${className}`}>
      {Icon && <Icon size={12} strokeWidth={2.5} />}
      {children}
    </span>
  )
}
