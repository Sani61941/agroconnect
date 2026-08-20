import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ClipboardList } from 'lucide-react'
import Header from '../../components/layout/Header.jsx'
import VehicleCard from '../../components/logistics/VehicleCard.jsx'
import Button from '../../components/common/Button.jsx'
import { SkeletonCard } from '../../components/common/Skeleton.jsx'
import { getVehicles } from '../../services/logisticsService.js'

export default function Logistics() {
  const navigate = useNavigate()
  const [vehicles, setVehicles] = useState([])
  const [loading, setLoading] = useState(true)
  const [booked, setBooked] = useState(null)

  useEffect(() => {
    getVehicles().then((v) => { setVehicles(v); setLoading(false) })
  }, [])

  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header title="AgroMove" subtitle="From Farm Gate to Market." back />
      <div className="px-4 md:px-6 py-5 max-w-3xl mx-auto space-y-4">
        <Button icon={ClipboardList} variant="outline" onClick={() => navigate('/farmer/logistics/request')}>
          Request Transport for a Specific Load
        </Button>

        <h2 className="font-semibold text-text-primary">Find Transport</h2>
        <p className="text-sm text-text-secondary -mt-2">Move your harvest without the hassle.</p>

        {booked && (
          <div className="bg-forest-palesage/60 text-forest-deep text-sm font-medium rounded-xl px-4 py-3">
            Booking confirmed with {booked}. Tap below to track your delivery.
            <button onClick={() => navigate('/farmer/logistics/tracking')} className="block mt-1 font-semibold underline">
              View Tracking →
            </button>
          </div>
        )}

        {loading ? (
          <div className="grid md:grid-cols-2 gap-3">{[1, 2, 3].map((i) => <SkeletonCard key={i} />)}</div>
        ) : (
          <div className="grid md:grid-cols-2 gap-3">
            {vehicles.map((v) => (
              <VehicleCard key={v.id} vehicle={v} onView={() => {}} onBook={() => setBooked(v.driver)} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
