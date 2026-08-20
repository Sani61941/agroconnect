import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ShoppingBag, Users, TrendingUp, PackageSearch, Truck, ChevronRight } from 'lucide-react'
import Header from '../../components/layout/Header.jsx'
import Card from '../../components/common/Card.jsx'
import FarmerListingCard from '../../components/buyer/FarmerListingCard.jsx'
import { SkeletonCard } from '../../components/common/Skeleton.jsx'
import { getFarmerListings } from '../../services/buyerService.js'
import { getMarketPrices } from '../../services/marketService.js'

export default function BuyerDashboard() {
  const navigate = useNavigate()
  const [listings, setListings] = useState([])
  const [market, setMarket] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getFarmerListings(), getMarketPrices()]).then(([l, m]) => {
      setListings(l); setMarket(m); setLoading(false)
    })
  }, [])

  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header showLogo title="Buyer Dashboard" />
      <div className="px-4 md:px-6 py-5 max-w-5xl mx-auto space-y-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <StatCard icon={ShoppingBag} label="Available Crops" value={market.length || 8} />
          <StatCard icon={Users} label="Farmer Listings" value={listings.length || 5} />
          <StatCard icon={TrendingUp} label="Today's Prices" value="Updated" />
          <StatCard icon={PackageSearch} label="Pending Orders" value="3" />
        </div>

        <section>
          <div className="flex items-end justify-between mb-2.5">
            <h2 className="font-semibold text-text-primary">Fresh Farmer Listings</h2>
            <button onClick={() => navigate('/buyer/marketplace')} className="flex items-center text-xs font-semibold text-forest hover:underline">
              View all <ChevronRight size={14} />
            </button>
          </div>
          {loading ? (
            <div className="grid md:grid-cols-2 gap-3">
              <SkeletonCard /><SkeletonCard />
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-3">
              {listings.slice(0, 4).map((l) => (
                <FarmerListingCard
                  key={l.id}
                  listing={l}
                  onView={() => navigate(`/buyer/crop/${l.id}`)}
                  onContact={() => navigate(`/buyer/crop/${l.id}`)}
                  onOffer={() => navigate('/buyer/offer', { state: { listing: l } })}
                />
              ))}
            </div>
          )}
        </section>

        <section>
          <h2 className="font-semibold text-text-primary mb-2.5">Active Logistics</h2>
          <Card tone="warm" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-forest-moss/20 flex items-center justify-center">
              <Truck size={18} className="text-forest-moss" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-text-primary">2 deliveries in transit</p>
              <p className="text-xs text-text-muted">Soybean from Indore, Wheat from Dewas</p>
            </div>
            <button onClick={() => navigate('/buyer/logistics')} className="text-xs font-semibold text-forest">Track →</button>
          </Card>
        </section>
      </div>
    </div>
  )
}

function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="bg-cream-soft border border-border rounded-2xl p-3.5">
      <div className="w-8 h-8 rounded-lg bg-forest-palesage/60 flex items-center justify-center mb-2">
        <Icon size={16} className="text-forest" />
      </div>
      <p className="text-lg font-bold text-text-primary leading-tight">{value}</p>
      <p className="text-[11px] text-text-muted mt-0.5">{label}</p>
    </div>
  )
}
