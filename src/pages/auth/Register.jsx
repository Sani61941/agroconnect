import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Check, Plus, X, Upload } from 'lucide-react'
import AppLogo from '../../components/common/AppLogo.jsx'
import Input from '../../components/common/Input.jsx'
import Select from '../../components/common/Select.jsx'
import Button from '../../components/common/Button.jsx'
import Card from '../../components/common/Card.jsx'
import { useApp } from '../../hooks/useAppContext.jsx'
import { cropCatalog } from '../../data/mockData.js'

const STEPS = ['Personal', 'Farm', 'Soil', 'Crops', 'Calendar']

export default function Register() {
  const navigate = useNavigate()
  const { login } = useApp()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    name: '', mobile: '', altMobile: '', age: '', gender: 'Male',
    village: '', district: '', state: 'Madhya Pradesh', pin: '',
    farmArea: '', unit: 'Acre', ownership: 'Owned', fields: '2', irrigation: 'Borewell',
    soilType: 'Black Cotton Soil', ph: '6.8', n: '', p: '', k: '',
    cropsAdded: [{ crop: 'Soybean', variety: 'JS-335', area: '3.2', sowingDate: '2026-06-14' }],
  })

  function set(key, val) { setForm((f) => ({ ...f, [key]: val })) }

  function addCrop() {
    setForm((f) => ({ ...f, cropsAdded: [...f.cropsAdded, { crop: 'Wheat', variety: '', area: '', sowingDate: '' }] }))
  }
  function removeCrop(i) {
    setForm((f) => ({ ...f, cropsAdded: f.cropsAdded.filter((_, idx) => idx !== i) }))
  }
  function updateCrop(i, key, val) {
    setForm((f) => ({ ...f, cropsAdded: f.cropsAdded.map((c, idx) => (idx === i ? { ...c, [key]: val } : c)) }))
  }

  function finish() {
    login({
      id: 'FRM-NEW', name: form.name || 'New Farmer', village: form.village || 'Village',
      district: form.district || 'Indore', state: form.state, mobile: form.mobile,
      activeCrops: form.cropsAdded.length, farmArea: Number(form.farmArea) || 5,
      areaUnit: form.unit, irrigationStatus: 'Good', estimatedCropValue: 180000,
    })
    navigate('/farmer/dashboard')
  }

  return (
    <div className="min-h-screen bg-cream-ivory pb-28">
      <div className="sticky top-0 bg-cream-ivory z-20 border-b border-border">
        <div className="flex items-center gap-3 px-5 h-16">
          <button onClick={() => (step === 0 ? navigate(-1) : setStep((s) => s - 1))} className="p-2 -ml-2 rounded-full hover:bg-forest-palesage/40 text-forest-deep">
            <ArrowLeft size={20} />
          </button>
          <AppLogo size={30} />
          <span className="font-semibold text-text-primary">Farmer Registration</span>
        </div>
        <div className="flex px-5 pb-3 gap-1.5">
          {STEPS.map((s, i) => (
            <div key={s} className={`flex-1 h-1.5 rounded-full ${i <= step ? 'bg-forest' : 'bg-forest-palesage'}`} />
          ))}
        </div>
      </div>

      <div className="max-w-lg mx-auto px-5 py-6">
        <p className="text-xs font-bold uppercase tracking-wide text-forest-moss mb-1">Step {step + 1} of {STEPS.length}</p>
        <h2 className="text-xl font-bold text-text-primary mb-5">{STEPS[step]} Information</h2>

        {step === 0 && (
          <div className="space-y-4">
            <Input label="Full Name" value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Ramesh Patidar" />
            <div className="grid grid-cols-2 gap-3">
              <Input label="Mobile" value={form.mobile} onChange={(e) => set('mobile', e.target.value)} placeholder="98765 43210" />
              <Input label="Alternate Mobile" value={form.altMobile} onChange={(e) => set('altMobile', e.target.value)} placeholder="Optional" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Input label="Age" type="number" value={form.age} onChange={(e) => set('age', e.target.value)} placeholder="42" />
              <Select label="Gender" value={form.gender} onChange={(e) => set('gender', e.target.value)} options={['Male', 'Female', 'Other']} />
            </div>
            <Input label="Village" value={form.village} onChange={(e) => set('village', e.target.value)} placeholder="Bicholi Mardana" />
            <div className="grid grid-cols-2 gap-3">
              <Input label="District" value={form.district} onChange={(e) => set('district', e.target.value)} placeholder="Indore" />
              <Input label="PIN Code" value={form.pin} onChange={(e) => set('pin', e.target.value)} placeholder="452016" />
            </div>
            <Input label="State" value={form.state} onChange={(e) => set('state', e.target.value)} />
            <Card tone="sage" className="flex items-center justify-between">
              <span className="text-sm font-medium text-forest-deep">Use current GPS location</span>
              <Button size="sm" variant="secondary">Detect</Button>
            </Card>
            <Card tone="warm" className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-full bg-forest-palesage/60 flex items-center justify-center shrink-0">
                <Upload size={20} className="text-forest" />
              </div>
              <div>
                <p className="text-sm font-semibold text-text-primary">Profile Photo</p>
                <p className="text-xs text-text-muted">Optional, helps buyers trust your listings</p>
              </div>
            </Card>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Input label="Farm Area" type="number" value={form.farmArea} onChange={(e) => set('farmArea', e.target.value)} placeholder="8.5" />
              <Select label="Unit" value={form.unit} onChange={(e) => set('unit', e.target.value)} options={['Acre', 'Hectare']} />
            </div>
            <Select label="Ownership" value={form.ownership} onChange={(e) => set('ownership', e.target.value)} options={['Owned', 'Leased']} />
            <Input label="Number of Fields" type="number" value={form.fields} onChange={(e) => set('fields', e.target.value)} />
            <Select
              label="Irrigation Type" value={form.irrigation} onChange={(e) => set('irrigation', e.target.value)}
              options={['Borewell', 'Canal', 'Rain-fed', 'Drip', 'Sprinkler']}
            />
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <Select
              label="Soil Type" value={form.soilType} onChange={(e) => set('soilType', e.target.value)}
              options={['Black Cotton Soil', 'Alluvial', 'Loamy', 'Sandy Loam', 'Red Soil', 'Laterite']}
            />
            <Input label="Soil pH" value={form.ph} onChange={(e) => set('ph', e.target.value)} placeholder="6.8" />
            <div className="grid grid-cols-3 gap-3">
              <Input label="Nitrogen (N)" value={form.n} onChange={(e) => set('n', e.target.value)} placeholder="kg/ha" />
              <Input label="Phosphorus (P)" value={form.p} onChange={(e) => set('p', e.target.value)} placeholder="kg/ha" />
              <Input label="Potassium (K)" value={form.k} onChange={(e) => set('k', e.target.value)} placeholder="kg/ha" />
            </div>
            <Card tone="warm" className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-full bg-forest-palesage/60 flex items-center justify-center shrink-0">
                <Upload size={20} className="text-forest" />
              </div>
              <div>
                <p className="text-sm font-semibold text-text-primary">Upload Soil Test Report</p>
                <p className="text-xs text-text-muted">PDF or photo, optional</p>
              </div>
            </Card>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            {form.cropsAdded.map((c, i) => (
              <Card key={i} tone="cream" className="relative">
                {form.cropsAdded.length > 1 && (
                  <button onClick={() => removeCrop(i)} className="absolute top-3 right-3 text-text-muted hover:text-status-error">
                    <X size={16} />
                  </button>
                )}
                <div className="grid grid-cols-2 gap-3">
                  <Select label="Crop" value={c.crop} onChange={(e) => updateCrop(i, 'crop', e.target.value)} options={cropCatalog} />
                  <Input label="Variety" value={c.variety} onChange={(e) => updateCrop(i, 'variety', e.target.value)} placeholder="e.g. JS-335" />
                  <Input label="Area (Acres)" value={c.area} onChange={(e) => updateCrop(i, 'area', e.target.value)} />
                  <Input label="Sowing Date" type="date" value={c.sowingDate} onChange={(e) => updateCrop(i, 'sowingDate', e.target.value)} />
                </div>
              </Card>
            ))}
            <button onClick={addCrop} className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-border-strong rounded-2xl py-3.5 text-forest font-semibold text-sm hover:bg-forest-palesage/30">
              <Plus size={16} /> Add Crop
            </button>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <p className="text-sm text-text-secondary">My Crop Calendar — a visual timeline of your season, generated from what you told us.</p>
            <Card tone="sage">
              {form.cropsAdded.map((c, i) => (
                <div key={i} className={`flex items-center gap-3 py-3 ${i > 0 ? 'border-t border-forest-palesage' : ''}`}>
                  <div className="w-9 h-9 rounded-full bg-forest text-cream-soft flex items-center justify-center text-xs font-bold shrink-0">
                    {c.crop?.[0] || '?'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-forest-deep">{c.crop || 'Crop'} {c.variety ? `· ${c.variety}` : ''}</p>
                    <p className="text-xs text-forest-deep/70">Sowing: {c.sowingDate || 'TBD'} · {c.area || '—'} Acres</p>
                  </div>
                </div>
              ))}
            </Card>
          </div>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-cream-ivory border-t border-border p-4">
        <div className="max-w-lg mx-auto flex gap-3">
          {step > 0 && (
            <Button variant="outline" size="lg" onClick={() => setStep((s) => s - 1)}>Back</Button>
          )}
          {step < STEPS.length - 1 ? (
            <Button fullWidth size="lg" onClick={() => setStep((s) => s + 1)}>Continue</Button>
          ) : (
            <Button fullWidth size="lg" icon={Check} onClick={finish}>Finish Registration</Button>
          )}
        </div>
      </div>
    </div>
  )
}
