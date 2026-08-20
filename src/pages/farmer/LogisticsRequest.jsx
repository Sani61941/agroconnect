import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import Header from '../../components/layout/Header.jsx'
import Input from '../../components/common/Input.jsx'
import Select from '../../components/common/Select.jsx'
import Button from '../../components/common/Button.jsx'
import VehicleCard from '../../components/logistics/VehicleCard.jsx'
import { cropCatalog } from '../../data/mockData.js'
import { createTransportRequest, getVehicles } from '../../services/logisticsService.js'

export default function LogisticsRequest() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    pickup: '', destination: '', crop: 'Soybean', quantity: '', date: '', vehicleType: 'Mini Truck', budget: '',
  })
  const [searching, setSearching] = useState(false)
  const [matches, setMatches] = useState(null)

  function set(key, val) { setForm((f) => ({ ...f, [key]: val })) }

  async function find() {
    setSearching(true)
    await createTransportRequest(form)
    const vehicles = await getVehicles()
    setMatches(vehicles)
    setSearching(false)
  }

  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header title="Transport Request" back />
      <div className="px-4 md:px-6 py-5 max-w-lg mx-auto space-y-4">
        <Input label="Pickup Location" value={form.pickup} onChange={(e) => set('pickup', e.target.value)} placeholder="Bicholi Mardana" />
        <Input label="Destination" value={form.destination} onChange={(e) => set('destination', e.target.value)} placeholder="Indore Mandi" />
        <div className="grid grid-cols-2 gap-3">
          <Select label="Crop" value={form.crop} onChange={(e) => set('crop', e.target.value)} options={cropCatalog} />
          <Input label="Quantity" value={form.quantity} onChange={(e) => set('quantity', e.target.value)} placeholder="28 Quintal" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Input label="Pickup Date" type="date" value={form.date} onChange={(e) => set('date', e.target.value)} />
          <Select
            label="Vehicle Type" value={form.vehicleType} onChange={(e) => set('vehicleType', e.target.value)}
            options={['Mini Truck', 'Pickup', 'Tractor Trolley', 'Tempo', 'Truck']}
          />
        </div>
        <Input label="Budget (₹)" type="number" value={form.budget} onChange={(e) => set('budget', e.target.value)} placeholder="1500" />

        <Button fullWidth size="lg" icon={Search} onClick={find} disabled={searching}>
          {searching ? 'Searching...' : 'Find Available Vehicles'}
        </Button>

        {matches && (
          <div className="pt-2 space-y-3">
            <h3 className="font-semibold text-text-primary">Available Vehicles</h3>
            {matches.map((v) => (
              <VehicleCard key={v.id} vehicle={v} onView={() => {}} onBook={() => navigate('/farmer/logistics/tracking')} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
