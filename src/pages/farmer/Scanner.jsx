import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Camera, Upload, Leaf, Sprout, Apple, Mountain } from 'lucide-react'
import Header from '../../components/layout/Header.jsx'
import Button from '../../components/common/Button.jsx'
import { scanCrop } from '../../services/cropService.js'

const TARGETS = [
  { id: 'leaf', label: 'Leaf', icon: Leaf },
  { id: 'stem', label: 'Stem', icon: Sprout },
  { id: 'fruit', label: 'Fruit', icon: Apple },
  { id: 'crop', label: 'Crop', icon: Sprout },
  { id: 'soil', label: 'Soil', icon: Mountain },
]

export default function Scanner() {
  const navigate = useNavigate()
  const [target, setTarget] = useState('leaf')
  const [scanning, setScanning] = useState(false)
  const fileRef = useRef()

  function startScan() {
    setScanning(true)
    scanCrop(null).then((result) => {
      navigate('/farmer/scanner/result', { state: { result } })
    })
  }

  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header title="Scan Your Crop" subtitle="Take a photo. Let AI understand the problem." back />

      <div className="px-4 md:px-6 py-6 max-w-lg mx-auto">
        <div className="flex gap-2 overflow-x-auto no-scrollbar mb-6">
          {TARGETS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTarget(id)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-semibold shrink-0 border-2 transition-colors ${
                target === id ? 'bg-forest text-cream-soft border-forest' : 'bg-cream-soft text-text-secondary border-border'
              }`}
            >
              <Icon size={14} /> {label}
            </button>
          ))}
        </div>

        <div className="relative aspect-square max-w-sm mx-auto rounded-3xl bg-forest-deep overflow-hidden motif-veins">
          <div className="absolute inset-6 border-2 border-dashed border-forest-fresh/60 rounded-2xl" />
          {scanning && (
            <>
              <div className="absolute left-6 right-6 h-0.5 bg-forest-fresh shadow-[0_0_12px_2px_rgba(104,163,87,0.8)] animate-scan-line" />
              <div className="absolute inset-0 flex items-end justify-center pb-8">
                <span className="bg-forest-deep/80 text-cream-soft text-sm font-semibold px-4 py-2 rounded-full">
                  Analyzing crop...
                </span>
              </div>
            </>
          )}
          {!scanning && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-forest-palesage/70 gap-2">
              <Camera size={40} />
              <p className="text-sm">Position the {target} inside the frame</p>
            </div>
          )}
        </div>

        <div className="flex gap-3 mt-6 max-w-sm mx-auto">
          <Button fullWidth size="lg" icon={Camera} onClick={startScan} disabled={scanning}>
            {scanning ? 'Scanning...' : 'Scan Plant'}
          </Button>
          <Button
            fullWidth size="lg" variant="outline" icon={Upload} disabled={scanning}
            onClick={() => fileRef.current?.click()}
          >
            Upload
          </Button>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={startScan} />
        </div>
      </div>
    </div>
  )
}
