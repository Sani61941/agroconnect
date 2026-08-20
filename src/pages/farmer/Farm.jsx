import { useEffect, useState } from 'react'
import { Layers, Droplets } from 'lucide-react'
import Header from '../../components/layout/Header.jsx'
import Card from '../../components/common/Card.jsx'
import { SkeletonCard } from '../../components/common/Skeleton.jsx'
import { getFields } from '../../services/cropService.js'

export default function Farm() {
  const [fields, setFields] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getFields().then((f) => { setFields(f); setLoading(false) })
  }, [])

  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header title="My Farm" back />
      <div className="px-4 md:px-6 py-5 max-w-3xl mx-auto space-y-3">
        {loading
          ? [1, 2, 3].map((i) => <SkeletonCard key={i} />)
          : fields.map((f) => (
              <Card key={f.id} tone="cream">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-forest-palesage/60 flex items-center justify-center">
                      <Layers size={18} className="text-forest" />
                    </div>
                    <div>
                      <p className="font-semibold text-text-primary">{f.name}</p>
                      <p className="text-xs text-text-muted">{f.area} Acres · {f.soilType}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-medium text-status-info bg-sky-soft px-2.5 py-1 rounded-full">
                    <Droplets size={12} /> {f.irrigation}
                  </div>
                </div>
              </Card>
            ))}
      </div>
    </div>
  )
}
