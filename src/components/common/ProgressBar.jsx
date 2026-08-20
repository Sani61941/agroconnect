function toneFor(value) {
  if (value >= 80) return { bar: 'bg-forest-leaf', text: 'text-forest-deep' }
  if (value >= 60) return { bar: 'bg-earth-mustard', text: 'text-status-warning' }
  return { bar: 'bg-status-error', text: 'text-status-error' }
}

export default function ProgressBar({ value, label, showValue = true }) {
  const { bar, text } = toneFor(value)
  return (
    <div className="w-full">
      {(label || showValue) && (
        <div className="flex items-center justify-between mb-1.5">
          {label && <span className="text-sm font-medium text-text-secondary">{label}</span>}
          {showValue && <span className={`text-sm font-bold ${text}`}>{value}%</span>}
        </div>
      )}
      <div className="w-full h-2.5 bg-forest-palesage/50 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${bar}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}
