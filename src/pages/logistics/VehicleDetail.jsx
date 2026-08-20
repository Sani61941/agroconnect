import { useParams, useNavigate } from 'react-router-dom'
import { Truck, Star, MapPin } from 'lucide-react'
import Header from '../../components/layout/Header.jsx'
import Card from '../../components/common/Card.jsx'
import Button from '../../components/common/Button.jsx'
import Badge from '../../components/common/Badge.jsx'
import { vehicles } from '../../data/mockData.js'

export default function VehicleDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const vehicle = vehicles.find((v) => v.id === id) || vehicles[0]

  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header title={vehicle.type} back />
      <div className="px-4 md:px-6 py-5 max-w-md mx-auto space-y-4">
        <Card tone="dark" className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-cream-soft/15 flex items-center justify-center shrink-0">
            <Truck size={26} />
          </div>
          <div>
            <p className="font-bold text-lg">{vehicle.type}</p>
            <p className="text-sm text-forest-palesage">{vehicle.capacity} capacity</p>
          </div>
        </Card>

        <Card>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div><p className="text-xs text-text-muted">Driver</p><p className="font-semibold text-text-primary mt-0.5">{vehicle.driver}</p></div>
            <div><p className="text-xs text-text-muted flex items-center gap-1"><Star size={11} /> Rating</p><p className="font-semibold text-text-primary mt-0.5">{vehicle.rating} / 5</p></div>
            <div><p className="text-xs text-text-muted flex items-center gap-1"><MapPin size={11} /> Distance</p><p className="font-semibold text-text-primary mt-0.5">{vehicle.distance} km</p></div>
            <div><p className="text-xs text-text-muted">Availability</p><Badge tone={vehicle.availability.includes('Now') ? 'success' : 'neutral'} className="mt-1">{vehicle.availability}</Badge></div>
          </div>
        </Card>

        <Card tone="warm" className="flex items-center justify-between">
          <span className="text-sm text-text-secondary">Estimated Price</span>
          <span className="font-bold text-xl text-text-primary">₹{vehicle.price.toLocaleString('en-IN')}</span>
        </Card>

        <Button fullWidth size="lg" onClick={() => navigate('/logistics/booking')}>Book Vehicle</Button>
      </div>
    </div>
  )
}
