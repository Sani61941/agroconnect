import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Truck, PackageCheck, ClipboardList, Car, ChevronRight } from 'lucide-react'
import Header from '../../components/layout/Header.jsx'
import Card from '../../components/common/Card.jsx'
import Badge from '../../components/common/Badge.jsx'
import { SkeletonCard } from '../../components/common/Skeleton.jsx'
import { getLogisticsRequests } from '../../services/logisticsService.js'

export default function LogisticsDashboard() {
  const navigate = useNavigate()
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => { getLogisticsRequests().then((r) => { setRequests(r); setLoading(false) }) }, [])

  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header showLogo title="AgroMove" subtitle="From Farm Gate to Market." />
      <div className="px-4 md:px-6 py-5 max-w-5xl mx-auto space-y-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <StatCard icon={Car} label="Active Vehicles" value="4" />
          <StatCard icon={Truck} label="Available Vehicles" value="2" />
          <StatCard icon={ClipboardList} label="Pending Requests" value={requests.filter((r) => r.status === 'Pending').length} />
          <StatCard icon={PackageCheck} label="Completed" value="18" />
        </div>

        <section>
          <div className="flex items-end justify-between mb-2.5">
            <h2 className="font-semibold text-text-primary">Transport Requests</h2>
            <button onClick={() => navigate('/logistics/requests')} className="flex items-center text-xs font-semibold text-forest hover:underline">
              View all <ChevronRight size={14} />
            </button>
          </div>
          {loading ? (
            <div className="space-y-2"><SkeletonCard /><SkeletonCard /></div>
          ) : (
            <div className="space-y-2.5">
              {requests.map((r) => (
                <Card key={r.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-text-primary text-sm">{r.crop} · {r.quantity}</p>
                    <p className="text-xs text-text-muted mt-0.5">{r.pickup} → {r.destination}</p>
                  </div>
                  <Badge tone={r.status === 'Pending' ? 'warning' : 'success'}>{r.status}</Badge>
                </Card>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="bg-cream-soft border border-border rounded-2xl p-3.5">
      <div className="w-8 h-8 rounded-lg bg-forest-palesage/60 flex items-center justify-center mb-2">
        <Icon size={16} className="text-forest" />
      </div>
      <p className="text-lg font-bold text-text-primary leading-tight">{value}</p>
      <p className="text-[11px] text-text-muted mt-0.5">{label}</p>
    </div>
  )
}
