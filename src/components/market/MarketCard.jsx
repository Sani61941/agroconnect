import { TrendingUp, TrendingDown, MapPin } from 'lucide-react'

export default function MarketCard({ crop, onClick }) {
  const positive = crop.change >= 0
  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-cream-soft border border-border rounded-2xl p-4 hover:shadow-card transition-shadow"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="font-semibold text-text-primary">{crop.name}</p>
          <p className="text-xl font-bold text-text-primary mt-1">
            ₹{crop.price.toLocaleString('en-IN')}
            <span className="text-xs font-medium text-text-muted"> /{crop.unit}</span>
          </p>
        </div>
        <div
          className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${
            positive ? 'bg-forest-palesage text-forest-deep' : 'bg-status-error/10 text-status-error'
          }`}
        >
          {positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {positive ? '▲' : '▼'} {Math.abs(crop.change)}%
        </div>
      </div>
      <div className="flex items-center gap-1 mt-3 text-xs text-text-secondary">
        <MapPin size={12} className="text-forest-moss" />
        Best: <span className="font-semibold text-text-primary">{crop.bestMandi}</span>
        <span className="text-text-muted ml-auto">{crop.updatedAt}</span>
      </div>
    </button>
  )
}
