import { Sun, CloudSun, CloudRain, Droplets, Wind, Sunrise, Sunset } from 'lucide-react'

const ICONS = { sun: Sun, 'cloud-sun': CloudSun, rain: CloudRain }

export function ConditionIcon({ condition, size = 20, className = '' }) {
  const Icon = ICONS[condition] || Sun
  return <Icon size={size} className={className} />
}

export function ForecastDayCard({ day, condition, temp, rain }) {
  return (
    <div className="flex flex-col items-center gap-1.5 bg-cream-soft border border-border rounded-xl px-3.5 py-3 min-w-[72px] shrink-0">
      <span className="text-xs font-semibold text-text-secondary">{day}</span>
      <ConditionIcon condition={condition} className="text-sky" />
      <span className="text-sm font-bold text-text-primary">{temp}°</span>
      <span className="text-[11px] text-sky font-medium">{rain}%</span>
    </div>
  )
}

export default function WeatherCard({ weather, onSeeDetails }) {
  if (!weather) return null
  return (
    <div className="rounded-2xl bg-gradient-to-br from-sky-soft to-cream-soft border border-sky-soft p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-text-secondary font-medium">{weather.condition}</p>
          <p className="text-4xl font-bold text-text-primary mt-1">{weather.temp}°C</p>
          <p className="text-xs text-text-muted mt-1">Updated {weather.updatedAt}</p>
        </div>
        <ConditionIcon condition="cloud-sun" size={48} className="text-sky" />
      </div>

      <div className="grid grid-cols-4 gap-2 mt-5">
        <Stat icon={Droplets} label="Humidity" value={`${weather.humidity}%`} />
        <Stat icon={Wind} label="Wind" value={`${weather.wind} km/h`} />
        <Stat icon={Sunrise} label="Sunrise" value={weather.sunrise} />
        <Stat icon={Sunset} label="Sunset" value={weather.sunset} />
      </div>

      {onSeeDetails && (
        <button onClick={onSeeDetails} className="mt-4 text-sm font-semibold text-status-info hover:underline">
          See full forecast →
        </button>
      )}
    </div>
  )
}

function Stat({ icon: Icon, label, value }) {
  return (
    <div className="flex flex-col items-center text-center gap-1 bg-cream-soft/70 rounded-xl py-2.5">
      <Icon size={16} className="text-status-info" />
      <span className="text-xs font-bold text-text-primary">{value}</span>
      <span className="text-[10px] text-text-muted">{label}</span>
    </div>
  )
}
