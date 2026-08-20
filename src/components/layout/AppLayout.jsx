import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { MessageCircleQuestion } from 'lucide-react'
import Sidebar from './Sidebar.jsx'
import MobileBottomNav from '../navigation/MobileBottomNav.jsx'
import HelpAssistant from '../ai/HelpAssistant.jsx'
import { useState } from 'react'

export default function AppLayout({ role }) {
  const [helpOpen, setHelpOpen] = useState(false)
  const location = useLocation()
  const hideAssistant = location.pathname.includes('/krishiai')

  return (
    <div className="min-h-screen bg-cream-ivory flex">
      <Sidebar role={role} />
      <div className="flex-1 min-w-0 pb-20 md:pb-0">
        <Outlet />
      </div>
      <MobileBottomNav role={role} />

      {!hideAssistant && (
        <button
          onClick={() => setHelpOpen(true)}
          className="fixed bottom-24 md:bottom-6 right-4 md:right-6 z-40 w-14 h-14 rounded-full bg-ai-indigo text-cream-soft shadow-raised flex items-center justify-center hover:brightness-110 transition"
          aria-label="Open AgroConnect Help"
        >
          <MessageCircleQuestion size={24} />
        </button>
      )}
      <HelpAssistant open={helpOpen} onClose={() => setHelpOpen(false)} />
    </div>
  )
}
