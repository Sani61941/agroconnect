import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus } from 'lucide-react'
import Header from '../../components/layout/Header.jsx'
import CropCard from '../../components/crops/CropCard.jsx'
import Button from '../../components/common/Button.jsx'
import { SkeletonCard } from '../../components/common/Skeleton.jsx'
import { EmptyState } from '../../components/common/EmptyState.jsx'
import BottomSheet from '../../components/common/BottomSheet.jsx'
import Input from '../../components/common/Input.jsx'
import Select from '../../components/common/Select.jsx'
import { getCrops } from '../../services/cropService.js'
import { cropCatalog } from '../../data/mockData.js'
import { Sprout } from 'lucide-react'

export default function Crops() {
  const navigate = useNavigate()
  const [crops, setCrops] = useState([])
  const [loading, setLoading] = useState(true)
  const [addOpen, setAddOpen] = useState(false)
  const [newCrop, setNewCrop] = useState({ crop: 'Wheat', variety: '', area: '' })

  useEffect(() => {
    getCrops().then((c) => { setCrops(c); setLoading(false) })
  }, [])

  function submitAdd() {
    setCrops((prev) => [
      ...prev,
      {
        id: `CRP-${prev.length + 1}`, name: newCrop.crop, variety: newCrop.variety || 'Local',
        area: Number(newCrop.area) || 1, growthStage: 'Sowing', health: 90, healthLabel: 'Healthy',
      },
    ])
    setAddOpen(false)
    setNewCrop({ crop: 'Wheat', variety: '', area: '' })
  }

  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header title="My Crops" back />
      <div className="px-4 md:px-6 py-5 max-w-3xl mx-auto space-y-4">
        <Button icon={Plus} onClick={() => setAddOpen(true)}>Add Crop</Button>

        {loading ? (
          <div className="space-y-3">{[1, 2, 3].map((i) => <SkeletonCard key={i} />)}</div>
        ) : crops.length === 0 ? (
          <EmptyState icon={Sprout} title="No crops added yet" subtitle="Add your first crop to start tracking health and market value." />
        ) : (
          <div className="grid md:grid-cols-2 gap-3">
            {crops.map((c) => (
              <CropCard key={c.id} crop={c} onClick={() => navigate('/farmer/crops')} />
            ))}
          </div>
        )}
      </div>

      <BottomSheet
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add Crop"
        footer={<Button fullWidth size="lg" onClick={submitAdd}>Save Crop</Button>}
      >
        <div className="space-y-4">
          <Select label="Crop" value={newCrop.crop} onChange={(e) => setNewCrop((f) => ({ ...f, crop: e.target.value }))} options={cropCatalog} />
          <Input label="Variety" value={newCrop.variety} onChange={(e) => setNewCrop((f) => ({ ...f, variety: e.target.value }))} placeholder="e.g. HD-2967" />
          <Input label="Area (Acres)" type="number" value={newCrop.area} onChange={(e) => setNewCrop((f) => ({ ...f, area: e.target.value }))} placeholder="2.5" />
        </div>
      </BottomSheet>
    </div>
  )
}
