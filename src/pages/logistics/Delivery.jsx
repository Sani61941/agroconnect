import Header from '../../components/layout/Header.jsx'
import Card from '../../components/common/Card.jsx'
import Timeline from '../../components/common/Timeline.jsx'
import { trackingSteps } from '../../data/mockData.js'
import { MapPin } from 'lucide-react'

export default function LogisticsDelivery() {
  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header title="Active Delivery" back />
      <div className="px-4 md:px-6 py-5 max-w-md mx-auto space-y-4">
        <Card tone="sky" className="h-40 flex flex-col items-center justify-center text-center">
          <MapPin size={26} className="text-status-info mb-1.5" />
          <p className="text-sm font-medium text-status-info">Route preview</p>
          <p className="text-xs text-text-muted mt-0.5">Bicholi Mardana → Indore Mandi</p>
        </Card>

        <Card>
          <p className="font-semibold text-text-primary mb-4">Soybean · 28 Quintal</p>
          <Timeline steps={trackingSteps} />
        </Card>
      </div>
    </div>
  )
}
