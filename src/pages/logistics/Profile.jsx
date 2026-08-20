import { Phone, MapPin, Star, ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Header from '../../components/layout/Header.jsx'
import Card from '../../components/common/Card.jsx'
import { useApp } from '../../hooks/useAppContext.jsx'

export default function LogisticsProfile() {
  const navigate = useNavigate()
  const { user } = useApp()
  const p = user || { name: 'Bhagwan Singh', location: 'Indore, Madhya Pradesh', mobile: '+91 90123 45678', rating: 4.6, vehicles: 3 }

  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header title="Profile" />
      <div className="px-4 md:px-6 py-5 max-w-2xl mx-auto space-y-4">
        <Card tone="dark" className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-cream-soft/15 flex items-center justify-center text-2xl font-bold shrink-0">
            {p.name?.[0]}
          </div>
          <div>
            <p className="font-bold text-lg">{p.name}</p>
            <p className="text-sm text-forest-palesage flex items-center gap-1 mt-0.5"><MapPin size={13} /> {p.location}</p>
            <p className="text-sm text-forest-palesage flex items-center gap-1 mt-0.5"><Phone size={13} /> {p.mobile}</p>
          </div>
        </Card>

        <div className="grid grid-cols-2 gap-3">
          <Card tone="sage" className="text-center">
            <p className="text-2xl font-bold text-forest-deep flex items-center justify-center gap-1"><Star size={18} className="fill-earth-mustard text-earth-mustard" /> {p.rating}</p>
            <p className="text-xs text-text-secondary mt-0.5">Driver Rating</p>
          </Card>
          <Card tone="warm" className="text-center">
            <p className="text-2xl font-bold text-earth-brown">{p.vehicles ?? 3}</p>
            <p className="text-xs text-text-secondary mt-0.5">Registered Vehicles</p>
          </Card>
        </div>

        <button onClick={() => navigate('/logistics/settings')} className="w-full flex items-center justify-between bg-cream-soft border border-border rounded-2xl px-4 py-3.5">
          <span className="text-sm font-medium text-text-primary">Settings</span>
          <ChevronRight size={16} className="text-text-muted" />
        </button>
      </div>
    </div>
  )
}
