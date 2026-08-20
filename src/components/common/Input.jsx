export default function Input({ label, icon: Icon, error, className = '', id, ...props }) {
  const inputId = id || label?.replace(/\s+/g, '-').toLowerCase()
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-text-secondary mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <Icon size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
        )}
        <input
          id={inputId}
          className={`
            w-full bg-cream-soft border rounded-xl text-text-primary placeholder:text-text-muted
            py-3.5 ${Icon ? 'pl-11' : 'pl-4'} pr-4 text-[15px]
            focus:outline-none focus:border-forest-leaf focus:ring-2 focus:ring-forest-leaf/20
            ${error ? 'border-status-error' : 'border-border-strong'} ${className}
          `}
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-xs text-status-error font-medium">{error}</p>}
    </div>
  )
}
