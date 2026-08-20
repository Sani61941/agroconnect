import { useState } from 'react'
import { Mic, Camera, MapPin, Send } from 'lucide-react'

export default function ChatInput({ onSend, disabled }) {
  const [value, setValue] = useState('')

  function submit() {
    if (!value.trim() || disabled) return
    onSend(value.trim())
    setValue('')
  }

  return (
    <div className="border-t border-border bg-cream-soft p-3">
      <div className="flex items-center gap-1.5 mb-2 px-1">
        <button className="flex items-center gap-1 text-xs font-medium text-text-secondary hover:text-forest px-2 py-1 rounded-lg hover:bg-cream-warm">
          <Mic size={14} /> Voice
        </button>
        <button className="flex items-center gap-1 text-xs font-medium text-text-secondary hover:text-forest px-2 py-1 rounded-lg hover:bg-cream-warm">
          <Camera size={14} /> Add Image
        </button>
        <button className="flex items-center gap-1 text-xs font-medium text-text-secondary hover:text-forest px-2 py-1 rounded-lg hover:bg-cream-warm">
          <MapPin size={14} /> Use Farm Data
        </button>
      </div>
      <div className="flex items-center gap-2">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          placeholder="Describe your problem..."
          disabled={disabled}
          className="flex-1 bg-cream-warm border border-border-strong rounded-xl py-3 px-4 text-[15px] focus:outline-none focus:border-forest-leaf disabled:opacity-60"
        />
        <button
          onClick={submit}
          disabled={disabled || !value.trim()}
          className="w-12 h-12 rounded-xl bg-ai-indigo text-cream-soft flex items-center justify-center shrink-0 disabled:opacity-50"
          aria-label="Send"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  )
}
