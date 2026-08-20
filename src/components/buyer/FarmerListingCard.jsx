import { MapPin, Calendar, Award } from 'lucide-react'
import Button from '../common/Button.jsx'
import Badge from '../common/Badge.jsx'
import { formatDate } from '../../utils/format.js'

export default function FarmerListingCard({ listing, onView, onContact, onOffer }) {
  return (
    <div className="bg-cream-soft border border-border rounded-2xl p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-semibold text-text-primary">{listing.crop} · {listing.quantity}</p>
          <p className="text-xs text-text-muted mt-0.5 flex items-center gap-1">
            <MapPin size={12} /> {listing.location} · {listing.distance} km
          </p>
        </div>
        <Badge tone={listing.quality === 'Grade A' ? 'success' : 'neutral'} icon={Award}>{listing.quality}</Badge>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-3 text-sm">
        <div>
          <p className="text-text-muted text-xs">Expected Price</p>
          <p className="font-bold text-text-primary">₹{listing.expectedPrice.toLocaleString('en-IN')}/Q</p>
        </div>
        <div>
          <p className="text-text-muted text-xs flex items-center gap-1"><Calendar size={11} /> Harvest</p>
          <p className="font-semibold text-text-primary">{formatDate(listing.harvestDate)}</p>
        </div>
      </div>

      <p className="text-xs text-text-secondary mt-3">Farmer: <span className="font-medium text-text-primary">{listing.farmerName}</span></p>

      <div className="flex gap-2 mt-4">
        <Button variant="outline" size="sm" onClick={onView} className="flex-1">View Details</Button>
        <Button variant="secondary" size="sm" onClick={onContact} className="flex-1">Contact</Button>
        <Button variant="primary" size="sm" onClick={onOffer} className="flex-1">Make Offer</Button>
      </div>
    </div>
  )
}
