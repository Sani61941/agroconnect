import Header from '../../components/layout/Header.jsx'
import Badge from '../../components/common/Badge.jsx'

const COMPLETED = [
  { id: 'DEL-1', crop: 'Wheat', quantity: '45 Q', route: 'Sanwer → Dewas Mandi', date: '2026-08-12', earning: 1950 },
  { id: 'DEL-2', crop: 'Onion', quantity: '60 Q', route: 'Mhow → Indore Mandi', date: '2026-08-08', earning: 1750 },
  { id: 'DEL-3', crop: 'Maize', quantity: '35 Q', route: 'Depalpur → Sehore Mandi', date: '2026-08-01', earning: 1600 },
]

export default function LogisticsCompleted() {
  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header title="Completed Deliveries" back />
      <div className="px-4 md:px-6 py-5 max-w-2xl mx-auto space-y-3">
        {COMPLETED.map((d) => (
          <div key={d.id} className="bg-cream-soft border border-border rounded-2xl p-4 flex items-center justify-between">
            <div>
              <p className="font-semibold text-text-primary text-sm">{d.crop} · {d.quantity}</p>
              <p className="text-xs text-text-muted mt-0.5">{d.route}</p>
              <p className="text-[11px] text-text-muted mt-0.5">{d.date}</p>
            </div>
            <div className="text-right">
              <Badge tone="success">Delivered</Badge>
              <p className="text-sm font-bold text-text-primary mt-1.5">₹{d.earning.toLocaleString('en-IN')}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
