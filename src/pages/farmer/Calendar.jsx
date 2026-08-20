import { useEffect, useState } from 'react'
import Header from '../../components/layout/Header.jsx'
import Card from '../../components/common/Card.jsx'
import { SkeletonCard } from '../../components/common/Skeleton.jsx'
import { getCrops } from '../../services/cropService.js'
import { formatShortDate } from '../../utils/format.js'

export default function Calendar() {
  const [crops, setCrops] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getCrops().then((c) => { setCrops(c); setLoading(false) })
  }, [])

  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header title="My Crop Calendar" back />
      <div className="px-4 md:px-6 py-5 max-w-3xl mx-auto">
        {loading ? (
          <SkeletonCard lines={5} />
        ) : (
          <Card tone="sage">
            {crops.map((c, i) => (
              <div key={c.id} className={`flex gap-4 py-4 ${i > 0 ? 'border-t border-forest-palesage' : ''}`}>
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-forest" />
                  {i < crops.length - 1 && <div className="w-0.5 flex-1 bg-forest-palesage mt-1" />}
                </div>
                <div className="flex-1 pb-1">
                  <p className="font-semibold text-forest-deep">{c.name} · {c.variety}</p>
                  <p className="text-sm text-forest-deep/70 mt-0.5">
                    Sowing {formatShortDate(c.sowingDate)} → Harvest {formatShortDate(c.expectedHarvest)}
                  </p>
                  <p className="text-xs text-forest-moss mt-1 font-medium">{c.growthStage}</p>
                </div>
              </div>
            ))}
          </Card>
        )}
      </div>
    </div>
  )
}
