import { delay } from './mockApi.js'

const RESPONSES = [
  {
    match: /yellow|wheat/i,
    text: 'Yellowing wheat leaves usually point to nitrogen deficiency or waterlogging. Check soil moisture first — if it drains well, apply 25kg/acre urea as top dressing and monitor for 5–7 days.',
  },
  {
    match: /acid|ph|soil/i,
    text: 'For acidic soil, apply agricultural lime at 200–400 kg/acre based on your last soil test pH. Re-test after 30 days before planning fertilizer dosage.',
  },
  {
    match: /irrigat|water/i,
    text: 'Based on your recent soil moisture (58%) and the forecast showing rain on Thursday, you can safely skip irrigation today and re-check after the rain passes.',
  },
  {
    match: /fertiliz/i,
    text: 'For flowering-stage soybean, a balanced dose of DAP (50kg/acre) with a light potash top-up supports pod development. Avoid excess nitrogen at this stage.',
  },
  {
    match: /lime/i,
    text: 'Yes, lime can be used to correct acidic soil. Apply it 2–3 weeks before sowing and avoid mixing it directly with fertilizer application.',
  },
  {
    match: /harvest|soybean/i,
    text: 'Soybean is typically ready to harvest when 95% of pods turn brown and leaves have dropped. Based on your sowing date, expect harvest readiness in early October.',
  },
  {
    match: /pest|disease/i,
    text: 'Could you share a photo using the crop scanner? That will let me identify the exact pest or disease and suggest a precise treatment.',
  },
  {
    match: /market|price|sell/i,
    text: 'Soybean prices are up 3.2% this week with Indore Mandi paying the best rate. If storage is available, holding a few more days may improve returns further.',
  },
]

const DEFAULT_RESPONSE =
  "I've noted your question. Based on your farm data, conditions look normal right now — but feel free to share a photo or more detail for a precise recommendation."

// TODO: replace with a real agricultural LLM / RAG backend.
export async function askKrishiAI(message) {
  const found = RESPONSES.find((r) => r.match.test(message))
  return delay({ text: found ? found.text : DEFAULT_RESPONSE }, 1100)
}
