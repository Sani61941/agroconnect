import { delay } from './mockApi.js'
import { weatherToday, weatherForecast, farmingAlerts } from '../data/mockData.js'

// TODO: replace with a real weather API (e.g. IMD / OpenWeather) call.
export async function getWeather() {
  return delay({ today: weatherToday, forecast: weatherForecast, alerts: farmingAlerts }, 600)
}

export async function refreshForecast() {
  // Simulate a small variation on refresh so the UI visibly updates.
  const jittered = weatherForecast.map((d) => ({
    ...d,
    temp: d.temp + Math.round((Math.random() - 0.5) * 2),
    rain: Math.max(0, Math.min(100, d.rain + Math.round((Math.random() - 0.5) * 10))),
  }))
  return delay({ forecast: jittered, updatedAt: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) }, 900)
}
