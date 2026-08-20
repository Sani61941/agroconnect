import { delay } from './mockApi.js'
import { notifications } from '../data/mockData.js'

export async function getNotifications() {
  return delay(notifications, 500)
}
