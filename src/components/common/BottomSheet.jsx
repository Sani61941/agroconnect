import { X } from 'lucide-react'

export default function BottomSheet({ open, onClose, title, children, footer }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-forest-deep/40" onClick={onClose} />
      <div className="relative bg-cream-soft rounded-t-2xl shadow-raised w-full max-w-lg max-h-[85vh] overflow-y-auto animate-leaf-in">
        <div className="w-10 h-1.5 bg-border-strong rounded-full mx-auto mt-3" />
        <div className="flex items-center justify-between px-5 py-3">
          <h3 className="font-semibold text-text-primary text-lg">{title}</h3>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-cream-warm text-text-secondary" aria-label="Close">
            <X size={20} />
          </button>
        </div>
        <div className="px-5 pb-5">{children}</div>
        {footer && <div className="px-5 pb-6 sticky bottom-0 bg-cream-soft pt-2">{footer}</div>}
      </div>
    </div>
  )
}
