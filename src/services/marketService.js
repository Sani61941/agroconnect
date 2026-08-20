import { delay } from './mockApi.js'
import { marketCrops, priceHistory, mandiComparison, mandiArrivals } from '../data/mockData.js'

// TODO: replace with a real mandi price API (e.g. Agmarknet).
export async function getMarketPrices() {
  return delay(marketCrops, 600)
}

export async function getMarketTrend(cropId) {
  const crop = marketCrops.find((c) => c.id === cropId)
  return delay({
    crop,
    weekly: priceHistory(cropId, 7),
    monthly: priceHistory(cropId, 30),
    mandiComparison,
    recommendation: crop && crop.change >= 0
      ? `Prices are trending up. Holding for ${Math.max(2, Math.round(crop.change))} more days may improve returns, if storage allows.`
      : 'Prices are trending down. Selling soon at a nearby high-paying mandi is recommended.',
  }, 700)
}

export async function getMandiArrivals() {
  return delay(mandiArrivals, 600)
}
