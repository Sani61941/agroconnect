import { useEffect, useState } from 'react'
import { MapPin, Truck } from 'lucide-react'
import Header from '../../components/layout/Header.jsx'
import Timeline from '../../components/common/Timeline.jsx'
import Card from '../../components/common/Card.jsx'
import { getTransportStatus } from '../../services/logisticsService.js'

export default function LogisticsTracking() {
  const [steps, setSteps] = useState([])

  useEffect(() => {
    getTransportStatus().then(setSteps)
  }, [])

  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header title="Transport Tracking" back />
      <div className="px-4 md:px-6 py-5 max-w-lg mx-auto space-y-5">
        <div className="relative h-40 rounded-2xl bg-forest-palesage/40 border border-forest-palesage flex items-center justify-center overflow-hidden motif-rows">
          <div className="flex items-center gap-3 text-forest-deep">
            <MapPin size={20} />
            <div className="w-16 h-0.5 bg-forest-deep/30 relative">
              <Truck size={16} className="absolute -top-2 left-6 text-forest" />
            </div>
            <MapPin size={20} />
          </div>
          <span className="absolute bottom-3 text-[11px] text-forest-deep/70">Live route map placeholder</span>
        </div>

        <Card tone="cream">
          <Timeline steps={steps} />
        </Card>
      </div>
    </div>
  )
}
