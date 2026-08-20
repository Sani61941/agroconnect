import { Sprout } from 'lucide-react'

export function TypingIndicator() {
  return (
    <div className="flex items-end gap-2">
      <div className="w-7 h-7 rounded-full bg-ai-indigo flex items-center justify-center shrink-0">
        <Sprout size={14} className="text-cream-soft" />
      </div>
      <div className="bg-ai-soft rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-ai-indigo/60 animate-pulse-soft"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  )
}

export default function AIMessage({ role, text, image }) {
  const isUser = role === 'user'
  return (
    <div className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="w-7 h-7 rounded-full bg-ai-indigo flex items-center justify-center shrink-0">
          <Sprout size={14} className="text-cream-soft" />
        </div>
      )}
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 text-[15px] leading-relaxed ${
          isUser ? 'bg-forest text-cream-soft rounded-br-sm' : 'bg-ai-soft text-text-primary rounded-bl-sm'
        }`}
      >
        {image && <div className="mb-2 rounded-lg bg-forest-deep/10 h-32 flex items-center justify-center text-xs text-text-muted">Photo attached</div>}
        {text}
      </div>
    </div>
  )
}
