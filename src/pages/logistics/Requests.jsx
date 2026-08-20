import { useEffect, useState } from 'react'
import Header from '../../components/layout/Header.jsx'
import Badge from '../../components/common/Badge.jsx'
import Button from '../../components/common/Button.jsx'
import { SkeletonCard } from '../../components/common/Skeleton.jsx'
import { EmptyState } from '../../components/common/EmptyState.jsx'
import { getLogisticsRequests } from '../../services/logisticsService.js'
import { ClipboardList, MapPin, Calendar } from 'lucide-react'

export default function LogisticsRequests() {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => { getLogisticsRequests().then((r) => { setRequests(r); setLoading(false) }) }, [])

  function accept(id) {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status: 'Accepted' } : r)))
  }

  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header title="Transport Requests" back />
      <div className="px-4 md:px-6 py-5 max-w-3xl mx-auto space-y-3">
        {loading ? (
          <><SkeletonCard /><SkeletonCard /><SkeletonCard /></>
        ) : requests.length === 0 ? (
          <EmptyState icon={ClipboardList} title="No transport requests" subtitle="New farmer requests will appear here." />
        ) : (
          requests.map((r) => (
            <div key={r.id} className="bg-cream-soft border border-border rounded-2xl p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-text-primary">{r.crop} · {r.quantity}</p>
                  <p className="text-xs text-text-muted mt-0.5">Requested by {r.farmer}</p>
                </div>
                <Badge tone={r.status === 'Pending' ? 'warning' : 'success'}>{r.status}</Badge>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-3 text-sm text-text-secondary">
                <span className="flex items-center gap-1"><MapPin size={13} className="text-forest-moss" /> {r.pickup} → {r.destination}</span>
                <span className="flex items-center gap-1"><Calendar size={13} className="text-forest-moss" /> {r.date}</span>
              </div>
              <div className="flex items-center justify-between mt-3">
                <p className="font-bold text-text-primary">₹{r.budget.toLocaleString('en-IN')}</p>
                {r.status === 'Pending' && (
                  <Button size="sm" onClick={() => accept(r.id)}>Accept Request</Button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
