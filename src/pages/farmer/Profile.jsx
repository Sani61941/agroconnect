import { useNavigate } from 'react-router-dom'
import { MapPin, Phone, Sprout, Ruler, ChevronRight, ClipboardList, ShoppingBag, Truck, MessageCircle } from 'lucide-react'
import Header from '../../components/layout/Header.jsx'
import Card from '../../components/common/Card.jsx'
import { useApp } from '../../hooks/useAppContext.jsx'
import { farmer as mockFarmer, crops } from '../../data/mockData.js'

export default function FarmerProfile() {
  const navigate = useNavigate()
  const { user } = useApp()
  const f = user || mockFarmer

  const links = [
    { label: 'My Farm', icon: Ruler, to: '/farmer/farm' },
    { label: 'My Crops', icon: Sprout, to: '/farmer/crops' },
    { label: 'My Listings', icon: ShoppingBag, to: '/farmer/market' },
    { label: 'My Transport', icon: Truck, to: '/farmer/logistics' },
    { label: 'AI History', icon: MessageCircle, to: '/farmer/krishiai' },
  ]

  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header title="Profile" />
      <div className="px-4 md:px-6 py-5 max-w-3xl mx-auto space-y-5">
        <Card tone="dark" className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-cream-soft/15 flex items-center justify-center text-2xl font-bold shrink-0">
            {f.name?.[0] || 'F'}
          </div>
          <div className="min-w-0">
            <p className="font-bold text-lg truncate">{f.name}</p>
            <p className="text-sm text-forest-palesage flex items-center gap-1 mt-0.5">
              <MapPin size={13} /> {f.village}, {f.district}
            </p>
            <p className="text-sm text-forest-palesage flex items-center gap-1 mt-0.5">
              <Phone size={13} /> {f.mobile}
            </p>
          </div>
        </Card>

        <div className="grid grid-cols-2 gap-3">
          <Card tone="sage" className="text-center">
            <p className="text-2xl font-bold text-forest-deep">{crops.length}</p>
            <p className="text-xs text-text-secondary mt-0.5">Active Crops</p>
          </Card>
          <Card tone="warm" className="text-center">
            <p className="text-2xl font-bold text-earth-brown">{f.farmArea} {f.areaUnit}</p>
            <p className="text-xs text-text-secondary mt-0.5">Farm Area</p>
          </Card>
        </div>

        <Card padded={false}>
          {links.map(({ label, icon: Icon, to }, i) => (
            <button
              key={label}
              onClick={() => navigate(to)}
              className={`w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-cream-warm ${i !== links.length - 1 ? 'border-b border-border' : ''}`}
            >
              <div className="w-9 h-9 rounded-lg bg-forest-palesage/60 flex items-center justify-center">
                <Icon size={17} className="text-forest" />
              </div>
              <span className="flex-1 text-sm font-medium text-text-primary">{label}</span>
              <ChevronRight size={16} className="text-text-muted" />
            </button>
          ))}
        </Card>

        <button
          onClick={() => navigate('/farmer/settings')}
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl border-2 border-forest text-forest font-semibold"
        >
          <ClipboardList size={17} /> Settings
        </button>
      </div>
    </div>
  )
}
