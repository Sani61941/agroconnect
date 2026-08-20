import { delay } from './mockApi.js'
import { vehicles, logisticsRequests, trackingSteps } from '../data/mockData.js'

// TODO: replace with a real logistics marketplace backend.
export async function getVehicles() {
  return delay(vehicles, 600)
}

export async function getLogisticsRequests() {
  return delay(logisticsRequests, 600)
}

export async function createTransportRequest(payload) {
  return delay({ id: `REQ-${Math.floor(Math.random() * 900 + 100)}`, status: 'Pending', ...payload }, 900)
}

export async function getTransportStatus() {
  return delay(trackingSteps, 500)
}
