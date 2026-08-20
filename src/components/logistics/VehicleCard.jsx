import { Truck, MapPin, Star } from 'lucide-react'
import Button from '../common/Button.jsx'
import Badge from '../common/Badge.jsx'

export default function VehicleCard({ vehicle, onBook, onView }) {
  return (
    <div className="bg-cream-soft border border-border rounded-2xl p-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-forest-palesage/60 flex items-center justify-center">
            <Truck size={20} className="text-forest" />
          </div>
          <div>
            <p className="font-semibold text-text-primary">{vehicle.type}</p>
            <p className="text-xs text-text-muted">{vehicle.capacity} · {vehicle.driver}</p>
          </div>
        </div>
        <Badge tone={vehicle.availability.includes('Now') ? 'success' : 'neutral'}>{vehicle.availability}</Badge>
      </div>

      <div className="flex items-center justify-between mt-4 text-sm">
        <div className="flex items-center gap-1 text-text-secondary">
          <MapPin size={13} className="text-forest-moss" /> {vehicle.distance} km away
        </div>
        <div className="flex items-center gap-1 text-text-secondary">
          <Star size={13} className="text-earth-mustard fill-earth-mustard" /> {vehicle.rating}
        </div>
      </div>

      <div className="flex items-center justify-between mt-4">
        <p className="font-bold text-text-primary text-lg">₹{vehicle.price.toLocaleString('en-IN')}</p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={onView}>View</Button>
          <Button variant="primary" size="sm" onClick={onBook}>Book Vehicle</Button>
        </div>
      </div>
    </div>
  )
}
