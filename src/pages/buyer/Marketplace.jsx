import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { SlidersHorizontal } from 'lucide-react'
import Header from '../../components/layout/Header.jsx'
import SearchBar from '../../components/common/SearchBar.jsx'
import FarmerListingCard from '../../components/buyer/FarmerListingCard.jsx'
import BottomSheet from '../../components/common/BottomSheet.jsx'
import Select from '../../components/common/Select.jsx'
import Button from '../../components/common/Button.jsx'
import { SkeletonCard } from '../../components/common/Skeleton.jsx'
import { EmptyState } from '../../components/common/EmptyState.jsx'
import { getFarmerListings } from '../../services/buyerService.js'
import { cropCatalog } from '../../data/mockData.js'

const SORTS = ['Recently Listed', 'Lowest Price', 'Highest Quantity', 'Nearest Farmer']

export default function BuyerMarketplace() {
  const navigate = useNavigate()
  const [listings, setListings] = useState([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [cropFilter, setCropFilter] = useState('All')
  const [sort, setSort] = useState(SORTS[0])
  const [filterOpen, setFilterOpen] = useState(false)

  useEffect(() => {
    getFarmerListings().then((l) => { setListings(l); setLoading(false) })
  }, [])

  const filtered = useMemo(() => {
    let out = listings.filter((l) =>
      (cropFilter === 'All' || l.crop === cropFilter) &&
      (query === '' || l.crop.toLowerCase().includes(query.toLowerCase()) || l.location.toLowerCase().includes(query.toLowerCase()))
    )
    if (sort === 'Lowest Price') out = [...out].sort((a, b) => a.expectedPrice - b.expectedPrice)
    if (sort === 'Highest Quantity') out = [...out].sort((a, b) => parseFloat(b.quantity) - parseFloat(a.quantity))
    if (sort === 'Nearest Farmer') out = [...out].sort((a, b) => a.distance - b.distance)
    return out
  }, [listings, query, cropFilter, sort])

  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header title="Marketplace" back />
      <div className="px-4 md:px-6 py-5 max-w-5xl mx-auto space-y-4">
        <div className="flex gap-2">
          <SearchBar value={query} onChange={setQuery} placeholder="Search crop or location..." className="flex-1" />
          <button
            onClick={() => setFilterOpen(true)}
            className="w-12 h-12 rounded-xl bg-cream-soft border border-border-strong flex items-center justify-center shrink-0"
            aria-label="Filters"
          >
            <SlidersHorizontal size={18} className="text-forest" />
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {['All', ...cropCatalog.slice(0, 8)].map((c) => (
            <button
              key={c}
              onClick={() => setCropFilter(c)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-sm font-medium ${
                cropFilter === c ? 'bg-forest text-cream-soft' : 'bg-cream-warm text-text-secondary'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <p className="text-xs text-text-muted">{filtered.length} listings · Sorted by {sort}</p>

        {loading ? (
          <div className="grid md:grid-cols-2 gap-3"><SkeletonCard /><SkeletonCard /><SkeletonCard /><SkeletonCard /></div>
        ) : filtered.length === 0 ? (
          <EmptyState title="No crop listings available yet." subtitle="Try a different crop or clear your filters." />
        ) : (
          <div className="grid md:grid-cols-2 gap-3">
            {filtered.map((l) => (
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
      </div>

      <BottomSheet open={filterOpen} onClose={() => setFilterOpen(false)} title="Sort & Filter"
        footer={<Button fullWidth onClick={() => setFilterOpen(false)}>Apply</Button>}>
        <Select label="Sort by" options={SORTS} value={sort} onChange={(e) => setSort(e.target.value)} />
      </BottomSheet>
    </div>
  )
}
