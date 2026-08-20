import { Star, MapPin } from 'lucide-react'
import Header from '../../components/layout/Header.jsx'
import Badge from '../../components/common/Badge.jsx'
import Button from '../../components/common/Button.jsx'
import { agroSahayCategories } from '../../data/mockData.js'

export default function AgroSahay() {
  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header title="AgroSahay" subtitle="Everything your farm may need — in one place." back />
      <div className="px-4 md:px-6 py-5 max-w-4xl mx-auto space-y-7">
        {agroSahayCategories.map((cat) => (
          <section key={cat.id}>
            <h2 className="font-semibold text-text-primary mb-3">{cat.name}</h2>
            <div className="grid md:grid-cols-2 gap-3">
              {cat.items.map((item) => (
                <div key={item.id} className="bg-cream-soft border border-border rounded-2xl p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-earth-mustard/20 flex items-center justify-center text-earth-mustard font-bold">
                        {item.name[0]}
                      </div>
                      <div>
                        <p className="font-semibold text-text-primary text-sm">{item.name}</p>
                        <p className="text-xs text-text-muted">{item.service}</p>
                      </div>
                    </div>
                    <Badge tone="neutral">Sponsored</Badge>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-3 text-xs text-text-secondary">
                      <span className="flex items-center gap-1"><MapPin size={12} className="text-forest-moss" /> {item.location}</span>
                      <span className="flex items-center gap-1"><Star size={12} className="text-earth-mustard fill-earth-mustard" /> {item.rating}</span>
                    </div>
                    <Button size="sm" variant="outline">Visit</Button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
