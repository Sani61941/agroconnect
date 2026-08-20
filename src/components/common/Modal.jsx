import { X } from 'lucide-react'

export default function Modal({ open, onClose, title, children, footer }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-forest-deep/40 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative bg-cream-soft rounded-2xl shadow-raised w-full max-w-md max-h-[85vh] overflow-y-auto animate-leaf-in">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border sticky top-0 bg-cream-soft">
          <h3 className="font-semibold text-text-primary text-lg">{title}</h3>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-cream-warm text-text-secondary" aria-label="Close">
            <X size={20} />
          </button>
        </div>
        <div className="p-5">{children}</div>
        {footer && <div className="px-5 pb-5">{footer}</div>}
      </div>
    </div>
  )
}
