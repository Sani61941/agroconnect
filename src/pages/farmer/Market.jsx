import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../../components/layout/Header.jsx'
import MarketCard from '../../components/market/MarketCard.jsx'
import SearchBar from '../../components/common/SearchBar.jsx'
import { SkeletonCard } from '../../components/common/Skeleton.jsx'
import { ErrorState } from '../../components/common/EmptyState.jsx'
import { getMarketPrices } from '../../services/marketService.js'

export default function Market() {
  const navigate = useNavigate()
  const [crops, setCrops] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [query, setQuery] = useState('')

  function load() {
    setLoading(true)
    setError(false)
    getMarketPrices().then((c) => { setCrops(c); setLoading(false) }).catch(() => { setError(true); setLoading(false) })
  }

  useEffect(load, [])

  const filtered = crops.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header title="MandiMitra" subtitle="Know the price. Choose the market. Sell smarter." back />
      <div className="px-4 md:px-6 py-5 max-w-3xl mx-auto space-y-4">
        <SearchBar value={query} onChange={setQuery} placeholder="Search crops..." />

        {loading && <div className="grid md:grid-cols-2 gap-3">{[1, 2, 3, 4].map((i) => <SkeletonCard key={i} />)}</div>}
        {error && <ErrorState message="Unable to load market prices." onRetry={load} />}
        {!loading && !error && (
          <div className="grid md:grid-cols-2 gap-3">
            {filtered.map((c) => (
              <MarketCard key={c.id} crop={c} onClick={() => navigate(`/farmer/market/${c.id}`)} />
            ))}
          </div>
        )}
        <p className="text-[11px] text-text-muted text-center pt-2">
          Prices shown are prototype/mock values and do not reflect live mandi data.
        </p>
      </div>
    </div>
  )
}
