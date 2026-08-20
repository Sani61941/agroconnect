import { Sprout } from 'lucide-react'
import ProgressBar from '../common/ProgressBar.jsx'
import Badge from '../common/Badge.jsx'

const HEALTH_TONE = (h) => (h >= 80 ? 'success' : h >= 60 ? 'warning' : 'error')

export default function CropCard({ crop, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-cream-soft border border-border rounded-2xl p-4 hover:shadow-card transition-shadow"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-forest-palesage/60 flex items-center justify-center shrink-0">
            <Sprout size={19} className="text-forest" />
          </div>
          <div>
            <p className="font-semibold text-text-primary text-[15px]">{crop.name}</p>
            <p className="text-xs text-text-muted">{crop.variety} · {crop.area} Acres</p>
          </div>
        </div>
        <Badge tone={HEALTH_TONE(crop.health)}>{crop.growthStage}</Badge>
      </div>
      <ProgressBar value={crop.health} label={crop.healthLabel} />
    </button>
  )
}
