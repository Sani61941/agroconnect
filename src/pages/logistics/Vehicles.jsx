import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../../components/layout/Header.jsx'
import VehicleCard from '../../components/logistics/VehicleCard.jsx'
import { SkeletonCard } from '../../components/common/Skeleton.jsx'
import { getVehicles } from '../../services/logisticsService.js'

export default function LogisticsVehicles() {
  const navigate = useNavigate()
  const [vehicles, setVehicles] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => { getVehicles().then((v) => { setVehicles(v); setLoading(false) }) }, [])

  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header title="My Vehicles" back />
      <div className="px-4 md:px-6 py-5 max-w-4xl mx-auto">
        {loading ? (
          <div className="grid md:grid-cols-2 gap-3"><SkeletonCard /><SkeletonCard /></div>
        ) : (
          <div className="grid md:grid-cols-2 gap-3">
            {vehicles.map((v) => (
              <VehicleCard key={v.id} vehicle={v} onView={() => navigate(`/logistics/vehicles/${v.id}`)} onBook={() => {}} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
