import { useEffect, useState } from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import Header from '../../components/layout/Header.jsx'
import { SkeletonCard } from '../../components/common/Skeleton.jsx'
import Badge from '../../components/common/Badge.jsx'
import { getMandiArrivals } from '../../services/marketService.js'

const DEMAND_TONE = { High: 'success', Moderate: 'warning', Low: 'error' }

export default function MandiControlCenter() {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => { getMandiArrivals().then((r) => { setRows(r); setLoading(false) }) }, [])

  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header title="Mandi Control Center" back />
      <div className="px-4 md:px-6 py-5 max-w-4xl mx-auto space-y-4">
        <p className="text-sm text-text-secondary">Today's arrivals, prices, and buyer demand across crops.</p>

        {loading ? (
          <div className="space-y-2"><SkeletonCard /><SkeletonCard /><SkeletonCard /></div>
        ) : (
          <div className="bg-cream-soft border border-border rounded-2xl overflow-hidden">
            <div className="hidden md:grid grid-cols-6 gap-2 px-4 py-3 bg-cream-warm text-xs font-semibold text-text-secondary">
              <span>Crop</span><span>Quantity</span><span>Min</span><span>Max</span><span>Average</span><span>Demand</span>
            </div>
            {rows.map((r, i) => (
              <div key={r.crop} className={`grid grid-cols-2 md:grid-cols-6 gap-2 px-4 py-3.5 text-sm ${i !== rows.length - 1 ? 'border-b border-border' : ''}`}>
                <span className="font-semibold text-text-primary col-span-2 md:col-span-1">{r.crop}</span>
                <span className="text-text-secondary">{r.quantity}</span>
                <span className="text-text-secondary">₹{r.min.toLocaleString('en-IN')}</span>
                <span className="text-text-secondary">₹{r.max.toLocaleString('en-IN')}</span>
                <span className="font-semibold text-text-primary flex items-center gap-1">
                  ₹{r.avg.toLocaleString('en-IN')}
                  {r.avg >= (r.min + r.max) / 2 ? <TrendingUp size={13} className="text-forest" /> : <TrendingDown size={13} className="text-status-error" />}
                </span>
                <span><Badge tone={DEMAND_TONE[r.demand]}>{r.demand}</Badge></span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
