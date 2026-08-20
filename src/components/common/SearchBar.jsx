import { Search } from 'lucide-react'

export default function SearchBar({ value, onChange, placeholder = 'Search...', className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-cream-soft border border-border-strong rounded-xl py-3 pl-11 pr-4 text-[15px] text-text-primary placeholder:text-text-muted focus:outline-none focus:border-forest-leaf focus:ring-2 focus:ring-forest-leaf/20"
      />
    </div>
  )
}
