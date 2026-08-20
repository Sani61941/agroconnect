import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Sparkles, MapPin } from 'lucide-react'
import Header from '../../components/layout/Header.jsx'
import Card from '../../components/common/Card.jsx'
import PriceChart from '../../components/market/PriceChart.jsx'
import { SkeletonCard } from '../../components/common/Skeleton.jsx'
import { getMarketTrend } from '../../services/marketService.js'

export default function MarketDetail() {
  const { crop: cropId } = useParams()
  const [data, setData] = useState(null)
  const [range, setRange] = useState('weekly')

  useEffect(() => {
    setData(null)
    getMarketTrend(cropId).then(setData)
  }, [cropId])

  if (!data) {
    return (
      <div className="min-h-screen bg-cream-ivory">
        <Header title="Market Intelligence" back />
        <div className="px-4 py-5 max-w-3xl mx-auto"><SkeletonCard lines={5} /></div>
      </div>
    )
  }

  const { crop, weekly, monthly, mandiComparison, recommendation } = data

  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header title={`${crop.name} Market Intelligence`} back />
      <div className="px-4 md:px-6 py-5 max-w-3xl mx-auto space-y-5">
        <Card tone="cream">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-muted">Current Price</p>
              <p className="text-3xl font-bold text-text-primary mt-1">
                ₹{crop.price.toLocaleString('en-IN')} <span className="text-sm font-medium text-text-muted">/{crop.unit}</span>
              </p>
            </div>
            <div className={`text-sm font-bold px-3 py-1.5 rounded-full ${crop.change >= 0 ? 'bg-forest-palesage text-forest-deep' : 'bg-status-error/10 text-status-error'}`}>
              {crop.change >= 0 ? '▲' : '▼'} {Math.abs(crop.change)}%
            </div>
          </div>
        </Card>

        <Card tone="cream">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-text-primary">Price Trend</h3>
            <div className="flex bg-cream-warm rounded-lg p-1">
              {['weekly', 'monthly'].map((r) => (
                <button
                  key={r}
                  onClick={() => setRange(r)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-md capitalize ${range === r ? 'bg-forest text-cream-soft' : 'text-text-secondary'}`}
                >
                  {r === 'weekly' ? '7-Day' : '30-Day'}
                </button>
              ))}
            </div>
          </div>
          <PriceChart data={range === 'weekly' ? weekly : monthly} />
        </Card>

        <Card tone="ai">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-ai-indigo flex items-center justify-center shrink-0">
              <Sparkles size={16} className="text-cream-soft" />
            </div>
            <div>
              <p className="text-sm font-semibold text-ai-indigo">Should I Sell Now?</p>
              <p className="text-sm text-text-primary mt-1">{recommendation}</p>
            </div>
          </div>
        </Card>

        <Card tone="cream">
          <h3 className="font-semibold text-text-primary mb-3">Nearby Mandi Comparison</h3>
          <div className="space-y-2.5">
            {mandiComparison.map((m) => (
              <div key={m.mandi} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1.5 text-text-secondary">
                  <MapPin size={13} className="text-forest-moss" /> {m.mandi}
                  <span className="text-text-muted">· {m.distance} km</span>
                </div>
                <span className="font-bold text-text-primary">₹{m.price.toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
