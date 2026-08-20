import { useNavigate } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import Button from '../../components/common/Button.jsx'

export default function LogisticsBooking() {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-cream-ivory flex items-center justify-center px-6">
      <div className="text-center max-w-sm">
        <div className="w-16 h-16 rounded-full bg-forest-palesage flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 size={30} className="text-forest-deep" />
        </div>
        <h2 className="font-bold text-lg text-text-primary">Vehicle booked successfully</h2>
        <p className="text-sm text-text-secondary mt-1.5">The driver has been notified and will confirm pickup details shortly.</p>
        <Button fullWidth className="mt-6" onClick={() => navigate('/logistics/delivery')}>Track Delivery</Button>
      </div>
    </div>
  )
}
