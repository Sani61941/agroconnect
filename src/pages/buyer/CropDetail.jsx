import { useParams, useNavigate } from 'react-router-dom'
import { MapPin, Calendar, Award, Phone } from 'lucide-react'
import Header from '../../components/layout/Header.jsx'
import Card from '../../components/common/Card.jsx'
import Button from '../../components/common/Button.jsx'
import Badge from '../../components/common/Badge.jsx'
import { farmerListings } from '../../data/mockData.js'
import { formatDate } from '../../utils/format.js'

export default function BuyerCropDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const listing = farmerListings.find((l) => l.id === id) || farmerListings[0]

  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header title={listing.crop} back />
      <div className="px-4 md:px-6 py-5 max-w-2xl mx-auto space-y-4">
        <Card tone="sage">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-bold text-xl text-text-primary">{listing.crop}</p>
              <p className="text-sm text-text-secondary mt-0.5">{listing.quantity} available</p>
            </div>
            <Badge tone={listing.quality === 'Grade A' ? 'success' : 'neutral'} icon={Award}>{listing.quality}</Badge>
          </div>
        </Card>

        <Card>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <Info label="Expected Price" value={`₹${listing.expectedPrice.toLocaleString('en-IN')}/Quintal`} />
            <Info label="Harvest Date" value={formatDate(listing.harvestDate)} icon={Calendar} />
            <Info label="Location" value={listing.location} icon={MapPin} />
            <Info label="Distance" value={`${listing.distance} km`} />
          </div>
        </Card>

        <Card tone="warm">
          <p className="text-xs text-text-muted mb-1">Farmer</p>
          <p className="font-semibold text-text-primary">{listing.farmerName}</p>
          <p className="text-xs text-text-muted mt-0.5">Farmer ID: {listing.farmerId}</p>
        </Card>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <Button variant="outline" icon={Phone}>Contact Farmer</Button>
          <Button variant="primary" onClick={() => navigate('/buyer/offer', { state: { listing } })}>Make Offer</Button>
        </div>
      </div>
    </div>
  )
}

function Info({ label, value, icon: Icon }) {
  return (
    <div>
      <p className="text-xs text-text-muted flex items-center gap-1">{Icon && <Icon size={11} />} {label}</p>
      <p className="font-semibold text-text-primary mt-0.5">{value}</p>
    </div>
  )
}
