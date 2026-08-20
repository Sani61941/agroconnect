import { useState, useRef, useEffect } from 'react'
import { Sprout } from 'lucide-react'
import Header from '../../components/layout/Header.jsx'
import AIMessage, { TypingIndicator } from '../../components/ai/AIMessage.jsx'
import ChatInput from '../../components/ai/ChatInput.jsx'
import { askKrishiAI } from '../../services/aiService.js'
import { krishiAIQuickPrompts } from '../../data/mockData.js'

const INTRO = {
  role: 'assistant',
  text: "Namaste! I'm KrishiAI, your personal agricultural advisor. Ask me about soil, irrigation, pests, fertilizer, weather, harvest timing, or market prices.",
}

export default function KrishiAI() {
  const [messages, setMessages] = useState([INTRO])
  const [typing, setTyping] = useState(false)
  const endRef = useRef()

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  async function handleSend(text) {
    setMessages((m) => [...m, { role: 'user', text }])
    setTyping(true)
    const res = await askKrishiAI(text)
    setTyping(false)
    setMessages((m) => [...m, { role: 'assistant', text: res.text }])
  }

  return (
    <div className="min-h-screen bg-cream-ivory flex flex-col">
      <Header title="KrishiAI" subtitle="Your personal agricultural advisor" back />

      <div className="flex-1 overflow-y-auto px-4 md:px-6 py-5 max-w-2xl mx-auto w-full space-y-4">
        {messages.length === 1 && (
          <div className="flex flex-wrap gap-2 mb-2">
            {krishiAIQuickPrompts.map((p) => (
              <button
                key={p}
                onClick={() => handleSend(p)}
                className="text-xs font-semibold text-ai-indigo bg-ai-soft px-3 py-1.5 rounded-full hover:brightness-95"
              >
                {p}
              </button>
            ))}
          </div>
        )}
        {messages.map((m, i) => (
          <AIMessage key={i} role={m.role} text={m.text} />
        ))}
        {typing && <TypingIndicator />}
        <div ref={endRef} />
      </div>

      <div className="max-w-2xl mx-auto w-full">
        <ChatInput onSend={handleSend} disabled={typing} />
      </div>
    </div>
  )
}
