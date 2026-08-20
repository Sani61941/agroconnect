import { useNavigate } from 'react-router-dom'
import { Globe, Bell, WifiOff, ShieldCheck, HelpCircle, LogOut, User } from 'lucide-react'
import Header from '../../components/layout/Header.jsx'
import Card from '../../components/common/Card.jsx'
import Toggle from '../../components/common/Toggle.jsx'
import { useApp } from '../../hooks/useAppContext.jsx'
import { languages, buyers } from '../../data/mockData.js'

export default function BuyerSettings() {
  const navigate = useNavigate()
  const { language, isOffline, toggleOffline, logout, user } = useApp()
  const currentLang = languages.find((l) => l.code === language) || languages[0]
  const b = user || buyers[0]

  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header title="Profile & Settings" />
      <div className="px-4 md:px-6 py-5 max-w-2xl mx-auto space-y-4">
        <Card tone="dark" className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-cream-soft/15 flex items-center justify-center shrink-0">
            <User size={24} />
          </div>
          <div>
            <p className="font-bold text-lg">{b.name}</p>
            <p className="text-sm text-forest-palesage">{b.location}</p>
          </div>
        </Card>

        <Card padded={false}>
          <Row icon={Globe} label="Language" value={currentLang.native} onClick={() => navigate('/language?from=settings')} />
          <div className="flex items-center gap-3 px-4 py-3.5 border-t border-border">
            <div className="w-9 h-9 rounded-lg bg-forest-palesage/60 flex items-center justify-center"><Bell size={17} className="text-forest" /></div>
            <span className="flex-1 text-sm font-medium text-text-primary">Notifications</span>
            <Toggle checked={true} onChange={() => {}} />
          </div>
          <div className="flex items-center gap-3 px-4 py-3.5 border-t border-border">
            <div className="w-9 h-9 rounded-lg bg-forest-palesage/60 flex items-center justify-center"><WifiOff size={17} className="text-forest" /></div>
            <span className="flex-1 text-sm font-medium text-text-primary">Offline Mode</span>
            <Toggle checked={isOffline} onChange={toggleOffline} />
          </div>
        </Card>

        <Card padded={false}>
          <Row icon={ShieldCheck} label="Privacy" />
          <Row icon={HelpCircle} label="Help" />
        </Card>

        <button onClick={logout} className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl border-2 border-status-error text-status-error font-semibold">
          <LogOut size={17} /> Log Out
        </button>
      </div>
    </div>
  )
}

function Row({ icon: Icon, label, value, onClick }) {
  return (
    <button onClick={onClick} className="w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-cream-warm border-b border-border last:border-b-0">
      <div className="w-9 h-9 rounded-lg bg-forest-palesage/60 flex items-center justify-center"><Icon size={17} className="text-forest" /></div>
      <span className="flex-1 text-sm font-medium text-text-primary">{label}</span>
      {value && <span className="text-sm text-text-muted">{value}</span>}
    </button>
  )
}
