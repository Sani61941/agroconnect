// AgroConnect — mock data. Replace with real API responses later.
// All prices are illustrative prototype values, not live mandi data.

export const farmer = {
  id: 'FRM-48213',
  name: 'Ramesh Patidar',
  village: 'Bicholi Mardana',
  district: 'Indore',
  state: 'Madhya Pradesh',
  pin: '452016',
  mobile: '+91 98765 43210',
  photo: null,
  activeCrops: 4,
  farmArea: 8.5,
  areaUnit: 'Acres',
  irrigationStatus: 'Good',
  estimatedCropValue: 240000,
}

export const fields = [
  { id: 'FLD-1', name: 'North Field', area: 3.2, soilType: 'Black Cotton Soil', irrigation: 'Drip' },
  { id: 'FLD-2', name: 'River Plot', area: 2.5, soilType: 'Alluvial', irrigation: 'Canal' },
  { id: 'FLD-3', name: 'Home Field', area: 1.8, soilType: 'Loamy', irrigation: 'Borewell' },
  { id: 'FLD-4', name: 'South Plot', area: 1.0, soilType: 'Sandy Loam', irrigation: 'Rain-fed' },
]

export const crops = [
  {
    id: 'CRP-1', name: 'Soybean', variety: 'JS-335', fieldId: 'FLD-1', area: 3.2,
    sowingDate: '2026-06-14', expectedHarvest: '2026-10-05', growthStage: 'Flowering',
    health: 86, healthLabel: 'Healthy', expectedYield: '9.5 Quintal/Acre',
  },
  {
    id: 'CRP-2', name: 'Wheat', variety: 'HD-2967', fieldId: 'FLD-2', area: 2.5,
    sowingDate: '2026-11-10', expectedHarvest: '2027-03-15', growthStage: 'Sowing (Upcoming)',
    health: 92, healthLabel: 'Healthy', expectedYield: '18 Quintal/Acre',
  },
  {
    id: 'CRP-3', name: 'Onion', variety: 'Nashik Red', fieldId: 'FLD-3', area: 1.8,
    sowingDate: '2026-07-02', expectedHarvest: '2026-10-20', growthStage: 'Bulb Development',
    health: 64, healthLabel: 'Needs Attention', expectedYield: '12 Quintal/Acre',
  },
  {
    id: 'CRP-4', name: 'Maize', variety: 'DHM-117', fieldId: 'FLD-4', area: 1.0,
    sowingDate: '2026-06-28', expectedHarvest: '2026-09-30', growthStage: 'Grain Filling',
    health: 78, healthLabel: 'Moderate', expectedYield: '20 Quintal/Acre',
  },
]

export const cropCatalog = [
  'Wheat', 'Soybean', 'Onion', 'Potato', 'Maize', 'Tomato', 'Chili', 'Rice',
  'Cotton', 'Gram (Chana)', 'Groundnut', 'Sugarcane', 'Mustard', 'Garlic',
]

export const weatherToday = {
  location: 'Bicholi Mardana, Indore',
  temp: 28,
  condition: 'Partly Cloudy',
  humidity: 64,
  wind: 12,
  rainProbability: 35,
  sunrise: '6:02 AM',
  sunset: '6:48 PM',
  soilMoisture: 58,
  updatedAt: '9:40 AM',
}

export const weatherForecast = [
  { day: 'MON', condition: 'sun', temp: 31, rain: 5 },
  { day: 'TUE', condition: 'sun', temp: 32, rain: 10 },
  { day: 'WED', condition: 'cloud-sun', temp: 29, rain: 30 },
  { day: 'THU', condition: 'rain', temp: 26, rain: 78 },
  { day: 'FRI', condition: 'rain', temp: 25, rain: 65 },
  { day: 'SAT', condition: 'cloud-sun', temp: 27, rain: 25 },
  { day: 'SUN', condition: 'sun', temp: 30, rain: 8 },
]

export const farmingAlerts = [
  { id: 1, type: 'warning', text: 'Heavy rain expected on Thursday. Delay any planned spraying.' },
  { id: 2, type: 'info', text: 'Irrigation may not be required today — soil moisture is adequate.' },
  { id: 3, type: 'error', text: 'High temperature expected Tuesday. Monitor onion crop for heat stress.' },
]

export const marketCrops = [
  { id: 'wheat', name: 'Wheat', unit: 'Quintal', price: 2340, min: 2180, max: 2410, avg: 2290, change: 1.4, bestMandi: 'Indore Mandi', updatedAt: '2h ago' },
  { id: 'soybean', name: 'Soybean', unit: 'Quintal', price: 4850, min: 4600, max: 4950, avg: 4780, change: 3.2, bestMandi: 'Indore Mandi', updatedAt: '1h ago' },
  { id: 'onion', name: 'Onion', unit: 'Quintal', price: 1620, min: 1400, max: 1850, avg: 1610, change: -2.1, bestMandi: 'Dewas Mandi', updatedAt: '3h ago' },
  { id: 'potato', name: 'Potato', unit: 'Quintal', price: 1180, min: 1020, max: 1300, avg: 1150, change: 0.6, bestMandi: 'Ujjain Mandi', updatedAt: '4h ago' },
  { id: 'maize', name: 'Maize', unit: 'Quintal', price: 2050, min: 1900, max: 2150, avg: 2010, change: 2.0, bestMandi: 'Sehore Mandi', updatedAt: '2h ago' },
  { id: 'tomato', name: 'Tomato', unit: 'Quintal', price: 1450, min: 1100, max: 1900, avg: 1400, change: -4.5, bestMandi: 'Indore Mandi', updatedAt: '1h ago' },
  { id: 'chili', name: 'Chili', unit: 'Quintal', price: 9200, min: 8500, max: 9800, avg: 9050, change: 1.1, bestMandi: 'Mandsaur Mandi', updatedAt: '5h ago' },
  { id: 'rice', name: 'Rice', unit: 'Quintal', price: 2870, min: 2700, max: 3000, avg: 2820, change: 0.3, bestMandi: 'Ratlam Mandi', updatedAt: '3h ago' },
]

// 7-day and 30-day price history for market detail charts
export function priceHistory(cropId, days = 7) {
  const base = marketCrops.find((c) => c.id === cropId)?.price ?? 2000
  const out = []
  let val = base * (1 - 0.04)
  for (let i = days; i >= 0; i--) {
    val += (Math.sin(i / 2) * base * 0.008) + (Math.random() - 0.45) * base * 0.01
    const d = new Date()
    d.setDate(d.getDate() - i)
    out.push({ date: d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }), price: Math.round(val) })
  }
  out[out.length - 1].price = base
  return out
}

export const mandiComparison = [
  { mandi: 'Indore Mandi', distance: 12, price: 4850 },
  { mandi: 'Dewas Mandi', distance: 34, price: 4720 },
  { mandi: 'Ujjain Mandi', distance: 58, price: 4680 },
  { mandi: 'Sehore Mandi', distance: 71, price: 4610 },
  { mandi: 'Mandsaur Mandi', distance: 96, price: 4590 },
]

export const mandiArrivals = [
  { crop: 'Soybean', quantity: '1,240 Q', min: 4600, max: 4950, avg: 4780, demand: 'High' },
  { crop: 'Wheat', quantity: '2,010 Q', min: 2180, max: 2410, avg: 2290, demand: 'Moderate' },
  { crop: 'Onion', quantity: '860 Q', min: 1400, max: 1850, avg: 1610, demand: 'High' },
  { crop: 'Maize', quantity: '540 Q', min: 1900, max: 2150, avg: 2010, demand: 'Low' },
  { crop: 'Chili', quantity: '210 Q', min: 8500, max: 9800, avg: 9050, demand: 'Moderate' },
]

export const buyers = [
  { id: 'BYR-1', name: 'Agrawal Traders', location: 'Indore', cropsWanted: ['Soybean', 'Wheat'], rating: 4.6 },
  { id: 'BYR-2', name: 'Malwa Grain Co.', location: 'Dewas', cropsWanted: ['Onion', 'Potato'], rating: 4.3 },
  { id: 'BYR-3', name: 'Shree Krishna Mandi Traders', location: 'Ujjain', cropsWanted: ['Maize', 'Chili'], rating: 4.8 },
]

export const farmerListings = [
  {
    id: 'LST-1', farmerId: 'FRM-48213', farmerName: 'Ramesh Patidar', location: 'Bicholi Mardana, Indore',
    crop: 'Soybean', quantity: '28 Quintal', expectedPrice: 4800, harvestDate: '2026-10-05',
    quality: 'Grade A', distance: 12,
  },
  {
    id: 'LST-2', farmerId: 'FRM-30981', farmerName: 'Sunita Verma', location: 'Sanwer, Indore',
    crop: 'Wheat', quantity: '45 Quintal', expectedPrice: 2300, harvestDate: '2027-03-12',
    quality: 'Grade A', distance: 22,
  },
  {
    id: 'LST-3', farmerId: 'FRM-51102', farmerName: 'Iqbal Sheikh', location: 'Mhow, Indore',
    crop: 'Onion', quantity: '60 Quintal', expectedPrice: 1580, harvestDate: '2026-10-18',
    quality: 'Grade B', distance: 31,
  },
  {
    id: 'LST-4', farmerId: 'FRM-22765', farmerName: 'Kavita Chouhan', location: 'Depalpur, Indore',
    crop: 'Maize', quantity: '35 Quintal', expectedPrice: 2020, harvestDate: '2026-09-28',
    quality: 'Grade A', distance: 40,
  },
  {
    id: 'LST-5', farmerId: 'FRM-88213', farmerName: 'Devendra Rathore', location: 'Dewas',
    crop: 'Tomato', quantity: '18 Quintal', expectedPrice: 1420, harvestDate: '2026-09-05',
    quality: 'Grade A', distance: 34,
  },
]

export const vehicles = [
  { id: 'VEH-1', type: 'Mini Truck', capacity: '1.5 Ton', distance: 8, price: 1200, availability: 'Available Now', rating: 4.7, driver: 'Suresh Yadav' },
  { id: 'VEH-2', type: 'Pickup', capacity: '1 Ton', distance: 5, price: 850, availability: 'Available Now', rating: 4.5, driver: 'Manoj Kushwaha' },
  { id: 'VEH-3', type: 'Tractor Trolley', capacity: '3 Ton', distance: 14, price: 1600, availability: 'Available in 1 hr', rating: 4.6, driver: 'Bhagwan Singh' },
  { id: 'VEH-4', type: 'Tempo', capacity: '2 Ton', distance: 11, price: 1400, availability: 'Available Now', rating: 4.4, driver: 'Rakesh Malviya' },
  { id: 'VEH-5', type: 'Truck', capacity: '6 Ton', distance: 20, price: 2800, availability: 'Available in 2 hrs', rating: 4.8, driver: 'Om Prakash' },
]

export const logisticsRequests = [
  { id: 'REQ-1', farmer: 'Ramesh Patidar', crop: 'Soybean', quantity: '28 Q', pickup: 'Bicholi Mardana', destination: 'Indore Mandi', date: '2026-10-06', budget: 1400, status: 'Pending' },
  { id: 'REQ-2', farmer: 'Sunita Verma', crop: 'Wheat', quantity: '45 Q', pickup: 'Sanwer', destination: 'Dewas Mandi', date: '2026-10-08', budget: 2100, status: 'Pending' },
  { id: 'REQ-3', farmer: 'Iqbal Sheikh', crop: 'Onion', quantity: '60 Q', pickup: 'Mhow', destination: 'Indore Mandi', date: '2026-10-19', budget: 1900, status: 'Accepted' },
]

export const trackingSteps = [
  { id: 1, label: 'Pickup Confirmed', done: true },
  { id: 2, label: 'Driver Assigned', done: true },
  { id: 3, label: 'Vehicle En Route', done: true },
  { id: 4, label: 'Reached Farm', done: false },
  { id: 5, label: 'Harvest Loaded', done: false },
  { id: 6, label: 'In Transit', done: false },
  { id: 7, label: 'Delivered', done: false },
]

export const agroSahayCategories = [
  {
    id: 'irrigation', name: 'Irrigation', items: [
      { id: 'irr-1', name: 'Jain Drip Solutions', service: 'Drip Irrigation Installation', location: 'Indore', rating: 4.5 },
      { id: 'irr-2', name: 'AquaBore Services', service: 'Borewell Drilling', location: 'Dewas', rating: 4.2 },
      { id: 'irr-3', name: 'GreenFlow Pumps', service: 'Submersible Pumps', location: 'Indore', rating: 4.4 },
    ],
  },
  {
    id: 'fertilizer', name: 'Fertilizer & Soil', items: [
      { id: 'fer-1', name: 'IFFCO Agri Store', service: 'Fertilizers & Micronutrients', location: 'Indore', rating: 4.6 },
      { id: 'fer-2', name: 'Bhoomi Organics', service: 'Organic Manure', location: 'Ujjain', rating: 4.3 },
      { id: 'fer-3', name: 'Krishi Lime Co.', service: 'Soil Conditioners & Lime', location: 'Sehore', rating: 4.1 },
    ],
  },
  {
    id: 'seeds', name: 'Seeds', items: [
      { id: 'sd-1', name: 'Mahyco Seed Centre', service: 'Certified Crop Seeds', location: 'Indore', rating: 4.5 },
      { id: 'sd-2', name: 'Green Valley Nursery', service: 'Sapling Nursery', location: 'Dewas', rating: 4.0 },
    ],
  },
  {
    id: 'equipment', name: 'Farm Equipment', items: [
      { id: 'eq-1', name: 'Mahindra Agri Rentals', service: 'Tractor & Harvester Rental', location: 'Indore', rating: 4.7 },
      { id: 'eq-2', name: 'Malwa Sprayers', service: 'Power Sprayers & Tools', location: 'Ratlam', rating: 4.2 },
    ],
  },
  {
    id: 'protection', name: 'Crop Protection', items: [
      { id: 'pr-1', name: 'Bayer Crop Care', service: 'Pest & Disease Management', location: 'Indore', rating: 4.6 },
      { id: 'pr-2', name: 'Rakshak Agro Services', service: 'Crop Protection Consulting', location: 'Mandsaur', rating: 4.1 },
    ],
  },
]

export const notifications = [
  { id: 1, category: 'weather', title: 'Heavy rain expected tomorrow', body: 'Delay spraying on North Field.', time: '10 min ago', read: false },
  { id: 2, category: 'market', title: 'Soybean price up 3.2%', body: 'Indore Mandi is now the best market for Soybean.', time: '1 hr ago', read: false },
  { id: 3, category: 'crop', title: 'Onion crop needs attention', body: 'Health score dropped to 64%. Ask KrishiAI for guidance.', time: '3 hr ago', read: false },
  { id: 4, category: 'logistics', title: 'Transport request accepted', body: 'Bhagwan Singh accepted your tractor trolley request.', time: 'Yesterday', read: true },
  { id: 5, category: 'ai', title: 'KrishiAI recommendation ready', body: 'A fertilizer schedule has been prepared for Maize.', time: 'Yesterday', read: true },
  { id: 6, category: 'market', title: 'Buyer interested in your listing', body: 'Agrawal Traders viewed your Soybean listing.', time: '2 days ago', read: true },
]

export const krishiAIQuickPrompts = [
  'Soil Problem', 'Irrigation', 'Pest / Disease', 'Fertilizer', 'Weather', 'Harvest', 'Market Price',
]

export const scanDiagnoses = [
  {
    crop: 'Onion', issue: 'Purple Blotch', confidence: 94, severity: 'Moderate',
    causes: ['High humidity with warm temperatures', 'Overhead irrigation wetting leaves', 'Dense planting reducing airflow'],
    action: 'Apply a protectant fungicide and improve field drainage within 3–4 days.',
    treatment: 'Spray Mancozeb 75% WP (2.5g/litre) at 10-day intervals for 2–3 sprays.',
    prevention: 'Avoid overhead irrigation in the evening; ensure proper plant spacing for airflow.',
  },
  {
    crop: 'Wheat', issue: 'Leaf Rust', confidence: 91, severity: 'Mild',
    causes: ['Cool, humid weather', 'Susceptible variety', 'Late sowing'],
    action: 'Monitor daily; treat if severity increases beyond 10% leaf area.',
    treatment: 'Spray Propiconazole 25% EC (1ml/litre) if severity increases.',
    prevention: 'Use rust-resistant varieties and avoid excess nitrogen application.',
  },
  {
    crop: 'Maize', issue: 'Nutrient Deficiency (Nitrogen)', confidence: 88, severity: 'Moderate',
    causes: ['Sandy soil with poor nitrogen retention', 'Heavy rainfall leaching nutrients', 'Insufficient top dressing'],
    action: 'Apply top-dress urea within the week and monitor leaf colour recovery.',
    treatment: 'Apply Urea 40kg/acre as top dressing, split into two doses.',
    prevention: 'Follow a balanced NPK schedule based on soil test recommendations.',
  },
]

export const languages = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'hi', label: 'Hindi', native: 'हिंदी' },
  { code: 'mr', label: 'Marathi', native: 'मराठी' },
  { code: 'mwr', label: 'Marwari', native: 'मारवाड़ी' },
  { code: 'gu', label: 'Gujarati', native: 'ગુજરાતી' },
  { code: 'pa', label: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
  { code: 'bn', label: 'Bengali', native: 'বাংলা' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'ml', label: 'Malayalam', native: 'മലയാളം' },
  { code: 'bho', label: 'Bhojpuri', native: 'भोजपुरी' },
]
