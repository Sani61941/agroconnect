import { useEffect, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import Header from '../../components/layout/Header.jsx'
import WeatherCard, { ForecastDayCard } from '../../components/weather/WeatherCard.jsx'
import Alert from '../../components/common/Alert.jsx'
import Card from '../../components/common/Card.jsx'
import { SkeletonCard } from '../../components/common/Skeleton.jsx'
import { getWeather, refreshForecast } from '../../services/weatherService.js'

export default function Weather() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  useEffect(() => {
    getWeather().then((d) => { setData(d); setLoading(false) })
  }, [])

  async function onRefresh() {
    setRefreshing(true)
    const res = await refreshForecast()
    setData((d) => ({ ...d, forecast: res.forecast, today: { ...d.today, updatedAt: res.updatedAt } }))
    setRefreshing(false)
  }

  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header title="Sky & Soil" subtitle="Know the weather before it affects your crop." back />
      <div className="px-4 md:px-6 py-5 max-w-3xl mx-auto space-y-5">
        {loading ? (
          <SkeletonCard lines={4} />
        ) : (
          <>
            <WeatherCard weather={data.today} />

            <Card tone="sky">
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm font-medium text-status-info">Soil Moisture</p>
                <p className="text-sm font-bold text-status-info">{data.today.soilMoisture}%</p>
              </div>
              <div className="w-full h-2.5 bg-cream-soft rounded-full overflow-hidden">
                <div className="h-full bg-sky rounded-full" style={{ width: `${data.today.soilMoisture}%` }} />
              </div>
            </Card>

            <section>
              <div className="flex items-center justify-between mb-2.5">
                <h2 className="font-semibold text-text-primary">7-Day Forecast</h2>
                <button
                  onClick={onRefresh}
                  disabled={refreshing}
                  className="flex items-center gap-1.5 text-xs font-semibold text-forest hover:underline disabled:opacity-60"
                >
                  <RefreshCw size={13} className={refreshing ? 'animate-spin' : ''} />
                  {refreshing ? 'Refreshing...' : 'Refresh Forecast'}
                </button>
              </div>
              <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
                {data.forecast.map((d) => (
                  <ForecastDayCard key={d.day} {...d} />
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-semibold text-text-primary mb-2.5">Farming Alerts</h2>
              <div className="space-y-2.5">
                {data.alerts.map((a) => (
                  <Alert key={a.id} type={a.type}>{a.text}</Alert>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  )
}
