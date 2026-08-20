import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapPin, Sprout, Ruler, Droplets, IndianRupee, ScanLine, MessageCircle, TrendingUp, Truck, ChevronRight, Sparkles } from 'lucide-react'
import Header from '../../components/layout/Header.jsx'
import Card from '../../components/common/Card.jsx'
import Badge from '../../components/common/Badge.jsx'
import Button from '../../components/common/Button.jsx'
import ProgressBar from '../../components/common/ProgressBar.jsx'
import WeatherCard from '../../components/weather/WeatherCard.jsx'
import { SkeletonCard } from '../../components/common/Skeleton.jsx'
import { OfflineNotice } from '../../components/common/EmptyState.jsx'
import { useApp } from '../../hooks/useAppContext.jsx'
import { getWeather } from '../../services/weatherService.js'
import { getCropHealth } from '../../services/cropService.js'
import { getMarketPrices } from '../../services/marketService.js'
import { formatINR } from '../../utils/format.js'
import { farmer as mockFarmer } from '../../data/mockData.js'

export default function FarmerDashboard() {
  const navigate = useNavigate()
  const { user, isOffline } = useApp()
  const f = user || mockFarmer
  const [weather, setWeather] = useState(null)
  const [cropHealth, setCropHealth] = useState(null)
  const [market, setMarket] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    Promise.all([getWeather(), getCropHealth(), getMarketPrices()]).then(([w, c, m]) => {
      if (!mounted) return
      setWeather(w)
      setCropHealth(c)
      setMarket(m)
      setLoading(false)
    })
    return () => { mounted = false }
  }, [])

  const greetingHour = new Date().getHours()
  const greeting = greetingHour < 12 ? 'Good Morning' : greetingHour < 17 ? 'Good Afternoon' : 'Good Evening'
  const topCrop = market?.find((m) => m.id === 'soybean') || market?.[0]

  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header showLogo title="AgroConnect" />

      <div className="px-4 md:px-6 py-5 max-w-5xl mx-auto space-y-5">
        {isOffline && <OfflineNotice />}

        <div>
          <h1 className="text-xl font-bold text-text-primary">{greeting}, {f.name?.split(' ')[0] || 'Farmer'} 👋</h1>
          <p className="text-sm text-text-secondary flex items-center gap-1 mt-0.5">
            <MapPin size={13} className="text-forest-moss" /> {f.village || 'Village'}, {f.district || 'District'}
          </p>
        </div>

        {/* Top stat cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <StatCard icon={Sprout} label="Active Crops" value={f.activeCrops ?? 4} tone="sage" />
          <StatCard icon={Ruler} label="Farm Area" value={`${f.farmArea ?? 8.5} ${f.areaUnit ?? 'Acres'}`} tone="warm" />
          <StatCard icon={Droplets} label="Irrigation" value={f.irrigationStatus ?? 'Good'} tone="sky" />
          <StatCard icon={IndianRupee} label="Est. Crop Value" value={formatINR(f.estimatedCropValue ?? 240000)} tone="butter" />
        </div>

        {/* Weather */}
        <section>
          <SectionHeader title="Sky & Soil" subtitle="Know the weather before it affects your crop." onMore={() => navigate('/farmer/weather')} />
          {loading ? <SkeletonCard lines={3} /> : <WeatherCard weather={weather?.today} onSeeDetails={() => navigate('/farmer/weather')} />}
        </section>

        <div className="grid md:grid-cols-2 gap-5">
          {/* Crop health */}
          <section>
            <SectionHeader title="Crop Health" onMore={() => navigate('/farmer/crops')} />
            <Card tone="sage">
              {loading ? (
                <div className="space-y-3">
                  <div className="h-3 bg-forest-palesage rounded animate-pulse-soft w-1/2" />
                  <div className="h-3 bg-forest-palesage rounded animate-pulse-soft w-full" />
                </div>
              ) : (
                <>
                  <ProgressBar value={cropHealth?.average ?? 80} label="Overall Farm Health" />
                  <div className="mt-4 space-y-2">
                    {(cropHealth?.crops || []).slice(0, 3).map((c) => (
                      <div key={c.id} className="flex items-center justify-between text-sm">
                        <span className="font-medium text-forest-deep">{c.name}</span>
                        <Badge tone={c.health >= 80 ? 'success' : c.health >= 60 ? 'warning' : 'error'}>
                          {c.healthLabel} — {c.health}%
                        </Badge>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </Card>
          </section>

          {/* AI recommendation */}
          <section>
            <SectionHeader title="AI Recommendation" onMore={() => navigate('/farmer/krishiai')} />
            <Card tone="ai">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-ai-indigo flex items-center justify-center shrink-0">
                  <Sparkles size={18} className="text-cream-soft" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ai-indigo">KrishiAI Insight</p>
                  <p className="text-sm text-text-primary mt-1">
                    Your Onion crop's health dropped to 64%. Ask KrishiAI for a treatment plan before it spreads.
                  </p>
                  <Button size="sm" variant="secondary" className="mt-3 !bg-ai-indigo/10 !text-ai-indigo" onClick={() => navigate('/farmer/krishiai')}>
                    Ask KrishiAI
                  </Button>
                </div>
              </div>
            </Card>
          </section>
        </div>

        {/* Market */}
        <section>
          <SectionHeader title="Mandi Price" subtitle="Know the price before you sell." onMore={() => navigate('/farmer/market')} />
          <Card tone="warm">
            {loading ? (
              <div className="h-16 bg-cream-warm rounded animate-pulse-soft" />
            ) : topCrop && (
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-text-primary">{topCrop.name}</p>
                  <p className="text-2xl font-bold text-text-primary mt-1">
                    ₹{topCrop.price.toLocaleString('en-IN')} <span className="text-xs font-medium text-text-muted">/{topCrop.unit}</span>
                  </p>
                </div>
                <Badge tone={topCrop.change >= 0 ? 'success' : 'error'}>
                  {topCrop.change >= 0 ? '▲' : '▼'} {Math.abs(topCrop.change)}%
                </Badge>
              </div>
            )}
          </Card>
        </section>

        {/* Quick actions */}
        <section>
          <SectionHeader title="Quick Actions" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <QuickAction icon={ScanLine} label="Scan Crop" onClick={() => navigate('/farmer/scanner')} />
            <QuickAction icon={MessageCircle} label="Ask KrishiAI" onClick={() => navigate('/farmer/krishiai')} />
            <QuickAction icon={TrendingUp} label="MandiMitra" onClick={() => navigate('/farmer/market')} />
            <QuickAction icon={Truck} label="Find Transport" onClick={() => navigate('/farmer/logistics')} />
          </div>
        </section>
      </div>
    </div>
  )
}

function StatCard({ icon: Icon, label, value, tone }) {
  const tones = {
    sage: 'bg-forest-palesage/60 text-forest-deep',
    warm: 'bg-cream-warm text-earth-brown',
    sky: 'bg-sky-soft text-status-info',
    butter: 'bg-cream-butter/70 text-status-warning',
  }
  return (
    <div className="bg-cream-soft border border-border rounded-2xl p-3.5">
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-2 ${tones[tone]}`}>
        <Icon size={16} />
      </div>
      <p className="text-lg font-bold text-text-primary leading-tight">{value}</p>
      <p className="text-[11px] text-text-muted mt-0.5">{label}</p>
    </div>
  )
}

function SectionHeader({ title, subtitle, onMore }) {
  return (
    <div className="flex items-end justify-between mb-2.5">
      <div>
        <h2 className="font-semibold text-text-primary">{title}</h2>
        {subtitle && <p className="text-xs text-text-muted">{subtitle}</p>}
      </div>
      {onMore && (
        <button onClick={onMore} className="flex items-center text-xs font-semibold text-forest hover:underline shrink-0">
          View all <ChevronRight size={14} />
        </button>
      )}
    </div>
  )
}

function QuickAction({ icon: Icon, label, onClick }) {
  return (
    <button onClick={onClick} className="flex flex-col items-center gap-2 bg-cream-soft border border-border rounded-2xl py-4 hover:shadow-card hover:border-forest-leaf transition-all">
      <div className="w-11 h-11 rounded-full bg-forest-palesage/60 flex items-center justify-center">
        <Icon size={20} className="text-forest" />
      </div>
      <span className="text-xs font-semibold text-text-primary">{label}</span>
    </button>
  )
}
