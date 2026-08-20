import { delay } from './mockApi.js'
import { crops, fields, scanDiagnoses } from '../data/mockData.js'

// TODO: replace with real crop-management backend.
export async function getCrops() {
  return delay(crops, 500)
}

export async function getFields() {
  return delay(fields, 500)
}

// TODO: replace with a real vision model (e.g. Plantix-style disease detection API).
export async function scanCrop(_imageDataUrl) {
  const result = scanDiagnoses[Math.floor(Math.random() * scanDiagnoses.length)]
  return delay(result, 2200)
}

export async function getCropHealth() {
  const avg = Math.round(crops.reduce((s, c) => s + c.health, 0) / crops.length)
  return delay({ average: avg, crops }, 500)
}
