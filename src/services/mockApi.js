// Shared helper: simulates network latency for every mock service call.
export function delay(data, ms = 700) {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms))
}

export function delayError(message, ms = 700) {
  return new Promise((_, reject) => setTimeout(() => reject(new Error(message)), ms))
}
