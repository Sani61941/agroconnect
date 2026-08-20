import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../../components/layout/Header.jsx'
import MarketCard from '../../components/market/MarketCard.jsx'
import { SkeletonCard } from '../../components/common/Skeleton.jsx'
import { getMarketPrices } from '../../services/marketService.js'

export default function BuyerMarket() {
  const navigate = useNavigate()
  const [market, setMarket] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => { getMarketPrices().then((m) => { setMarket(m); setLoading(false) }) }, [])

  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header title="Today's Prices" back />
      <div className="px-4 md:px-6 py-5 max-w-4xl mx-auto">
        {loading ? (
          <div className="grid md:grid-cols-2 gap-3"><SkeletonCard /><SkeletonCard /><SkeletonCard /><SkeletonCard /></div>
        ) : (
          <div className="grid md:grid-cols-2 gap-3">
            {market.map((c) => (
              <MarketCard key={c.id} crop={c} onClick={() => navigate(`/farmer/market/${c.id}`)} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
