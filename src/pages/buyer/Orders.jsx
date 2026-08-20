import { useState } from 'react'
import Header from '../../components/layout/Header.jsx'
import Badge from '../../components/common/Badge.jsx'
import { EmptyState } from '../../components/common/EmptyState.jsx'
import { PackageSearch } from 'lucide-react'

const ORDERS = [
  { id: 'ORD-1', crop: 'Soybean', farmer: 'Ramesh Patidar', quantity: '28 Q', price: 4800, status: 'Confirmed', date: '2026-08-14' },
  { id: 'ORD-2', crop: 'Wheat', farmer: 'Sunita Verma', quantity: '45 Q', price: 2280, status: 'Pending', date: '2026-08-17' },
  { id: 'ORD-3', crop: 'Onion', farmer: 'Iqbal Sheikh', quantity: '60 Q', price: 1560, status: 'Delivered', date: '2026-08-02' },
]

const STATUS_TONE = { Confirmed: 'info', Pending: 'warning', Delivered: 'success' }

export default function BuyerOrders() {
  const [tab, setTab] = useState('All')
  const tabs = ['All', 'Pending', 'Confirmed', 'Delivered']
  const filtered = tab === 'All' ? ORDERS : ORDERS.filter((o) => o.status === tab)

  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header title="My Orders" back />
      <div className="px-4 md:px-6 py-5 max-w-2xl mx-auto space-y-4">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-sm font-medium ${
                tab === t ? 'bg-forest text-cream-soft' : 'bg-cream-warm text-text-secondary'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <EmptyState icon={PackageSearch} title="No orders yet" subtitle="Orders you place will appear here." />
        ) : (
          <div className="space-y-3">
            {filtered.map((o) => (
              <div key={o.id} className="bg-cream-soft border border-border rounded-2xl p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-text-primary">{o.crop} · {o.quantity}</p>
                    <p className="text-xs text-text-muted mt-0.5">from {o.farmer}</p>
                  </div>
                  <Badge tone={STATUS_TONE[o.status]}>{o.status}</Badge>
                </div>
                <div className="flex items-center justify-between mt-3 text-sm">
                  <span className="text-text-muted">₹{o.price.toLocaleString('en-IN')}/Quintal</span>
                  <span className="text-text-muted">{o.date}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
