import { useState } from 'react'
import { Send, HelpCircle } from 'lucide-react'
import BottomSheet from '../common/BottomSheet.jsx'

const FAQ = [
  { q: 'How do I scan my crop?', a: 'Open the bottom navigation and tap "Scan". Then choose Scan Plant or Upload Photo to get an instant health report.' },
  { q: 'Where are mandi prices?', a: 'Go to MandiMitra from your dashboard or the sidebar — you\'ll see live-style prices for every crop you grow.' },
  { q: 'How do I find a vehicle?', a: 'Open AgroMove from your dashboard, then "Find Transport" to see nearby vehicles and book one.' },
  { q: 'How do I add a crop?', a: 'Go to My Crops and tap "+ Add Crop". Fill in variety, area and sowing date to start tracking it.' },
  { q: 'How do I change language?', a: 'Open Settings from your profile and tap Language to choose from 12 supported languages.' },
  { q: 'How do I contact a buyer?', a: 'From a listing or offer, tap "Contact Farmer" or "Contact Buyer" to start a conversation.' },
]

export default function HelpAssistant({ open, onClose }) {
  const [query, setQuery] = useState('')
  const [thread, setThread] = useState([])

  function ask(question) {
    const faq = FAQ.find((f) => f.q === question) || FAQ.find((f) => question.toLowerCase().includes(f.q.split(' ')[2]?.toLowerCase() || '__none__'))
    setThread((t) => [...t, { role: 'user', text: question }, { role: 'assistant', text: faq ? faq.a : "I can help you navigate AgroConnect — try asking about scanning, mandi prices, transport, crops, language, or contacting a buyer." }])
    setQuery('')
  }

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="AgroConnect Help"
      footer={
        <div className="flex items-center gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && query.trim() && ask(query.trim())}
            placeholder="Ask how to use AgroConnect..."
            className="flex-1 bg-cream-warm border border-border-strong rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-forest-leaf"
          />
          <button
            onClick={() => query.trim() && ask(query.trim())}
            className="w-11 h-11 rounded-xl bg-forest-moss text-cream-soft flex items-center justify-center shrink-0"
            aria-label="Send"
          >
            <Send size={17} />
          </button>
        </div>
      }
    >
      <div className="flex items-center gap-2 mb-4 text-forest-moss">
        <HelpCircle size={18} />
        <p className="text-sm font-medium text-text-secondary">I help you navigate the app — for farming advice, use KrishiAI instead.</p>
      </div>

      {thread.length === 0 ? (
        <div className="space-y-2">
          {FAQ.map((f) => (
            <button
              key={f.q}
              onClick={() => ask(f.q)}
              className="w-full text-left text-sm font-medium text-text-primary bg-cream-warm hover:bg-forest-palesage/40 rounded-xl px-4 py-3 transition-colors"
            >
              {f.q}
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {thread.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                  m.role === 'user' ? 'bg-forest-moss text-cream-soft' : 'bg-cream-warm text-text-primary'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
        </div>
      )}
    </BottomSheet>
  )
}
