import { Check } from 'lucide-react'

export default function Timeline({ steps }) {
  return (
    <div>
      {steps.map((step, i) => (
        <div key={step.id} className="flex gap-3">
          <div className="flex flex-col items-center">
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                step.done ? 'bg-forest text-text-onDark' : 'bg-forest-palesage/60 text-text-muted'
              }`}
            >
              {step.done ? <Check size={15} strokeWidth={3} /> : <span className="text-xs font-bold">{i + 1}</span>}
            </div>
            {i < steps.length - 1 && (
              <div className={`w-0.5 flex-1 min-h-[24px] ${step.done ? 'bg-forest-leaf' : 'bg-forest-palesage'}`} />
            )}
          </div>
          <div className="pb-6">
            <p className={`text-sm font-semibold ${step.done ? 'text-text-primary' : 'text-text-muted'}`}>{step.label}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
