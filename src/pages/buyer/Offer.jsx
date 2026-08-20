import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import Header from '../../components/layout/Header.jsx'
import Card from '../../components/common/Card.jsx'
import Input from '../../components/common/Input.jsx'
import Button from '../../components/common/Button.jsx'
import { farmerListings } from '../../data/mockData.js'

export default function BuyerOffer() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const listing = state?.listing || farmerListings[0]
  const [price, setPrice] = useState(listing.expectedPrice)
  const [quantity, setQuantity] = useState(listing.quantity)
  const [note, setNote] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function submit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-cream-ivory flex items-center justify-center px-6">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 rounded-full bg-forest-palesage flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 size={30} className="text-forest-deep" />
          </div>
          <h2 className="font-bold text-lg text-text-primary">Offer sent to {listing.farmerName}</h2>
          <p className="text-sm text-text-secondary mt-1.5">You'll be notified when the farmer responds to your offer.</p>
          <Button fullWidth className="mt-6" onClick={() => navigate('/buyer/orders')}>View My Orders</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header title="Make an Offer" back />
      <div className="px-4 md:px-6 py-5 max-w-md mx-auto space-y-4">
        <Card tone="warm">
          <p className="font-semibold text-text-primary">{listing.crop} · {listing.quantity}</p>
          <p className="text-xs text-text-muted mt-0.5">from {listing.farmerName}, {listing.location}</p>
        </Card>

        <form onSubmit={submit} className="space-y-4">
          <Input label="Offer Price (₹ per Quintal)" type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
          <Input label="Quantity" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
          <Input label="Note to Farmer (optional)" value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Can pick up within 2 days" />
          <Button type="submit" fullWidth size="lg">Send Offer</Button>
        </form>
      </div>
    </div>
  )
}
