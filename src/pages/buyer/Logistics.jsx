import { useEffect, useState } from 'react'
import Header from '../../components/layout/Header.jsx'
import VehicleCard from '../../components/logistics/VehicleCard.jsx'
import { SkeletonCard } from '../../components/common/Skeleton.jsx'
import Card from '../../components/common/Card.jsx'
import Timeline from '../../components/common/Timeline.jsx'
import { getVehicles } from '../../services/logisticsService.js'
import { trackingSteps } from '../../data/mockData.js'

export default function BuyerLogistics() {
  const [vehicles, setVehicles] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => { getVehicles().then((v) => { setVehicles(v); setLoading(false) }) }, [])

  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header title="AgroMove" subtitle="From Farm Gate to Market." back />
      <div className="px-4 md:px-6 py-5 max-w-4xl mx-auto space-y-5">
        <section>
          <h2 className="font-semibold text-text-primary mb-2.5">Active Delivery</h2>
          <Card>
            <Timeline steps={trackingSteps} />
          </Card>
        </section>

        <section>
          <h2 className="font-semibold text-text-primary mb-2.5">Available Vehicles Nearby</h2>
          {loading ? (
            <div className="grid md:grid-cols-2 gap-3"><SkeletonCard /><SkeletonCard /></div>
          ) : (
            <div className="grid md:grid-cols-2 gap-3">
              {vehicles.map((v) => (
                <VehicleCard key={v.id} vehicle={v} onBook={() => {}} onView={() => {}} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
