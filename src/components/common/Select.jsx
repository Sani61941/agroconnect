import { ChevronDown } from 'lucide-react'

export default function Select({ label, options = [], className = '', id, ...props }) {
  const selectId = id || label?.replace(/\s+/g, '-').toLowerCase()
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={selectId} className="block text-sm font-medium text-text-secondary mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          id={selectId}
          className={`
            w-full appearance-none bg-cream-soft border border-border-strong rounded-xl
            text-text-primary py-3.5 pl-4 pr-10 text-[15px]
            focus:outline-none focus:border-forest-leaf focus:ring-2 focus:ring-forest-leaf/20
            ${className}
          `}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value ?? opt} value={opt.value ?? opt}>
              {opt.label ?? opt}
            </option>
          ))}
        </select>
        <ChevronDown size={18} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
      </div>
    </div>
  )
}
