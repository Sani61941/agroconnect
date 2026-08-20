import { delay } from './mockApi.js'
import { farmerListings, buyers } from '../data/mockData.js'

export async function getFarmerListings() {
  return delay(farmerListings, 600)
}

export async function getBuyers() {
  return delay(buyers, 500)
}
