import { useNavigate, useSearchParams } from 'react-router-dom'
import { Check } from 'lucide-react'
import AppLogo from '../../components/common/AppLogo.jsx'
import Button from '../../components/common/Button.jsx'
import { useApp } from '../../hooks/useAppContext.jsx'
import { languages } from '../../data/mockData.js'
import { useState } from 'react'

export default function LanguageSelect() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { setLanguage, language, role } = useApp()
  const [selected, setSelected] = useState(language || 'en')
  const returningFromSettings = params.get('from') === 'settings'

  function confirm() {
    setLanguage(selected)
    if (returningFromSettings && role) navigate(`/${role}/settings`)
    else navigate('/roles')
  }

  return (
    <div className="min-h-screen bg-cream-ivory flex flex-col">
      <div className="px-6 pt-10 pb-6 flex flex-col items-center">
        <AppLogo size={44} />
        <h1 className="mt-5 text-xl font-bold text-text-primary">Choose Your Language</h1>
        <p className="text-sm text-text-secondary mt-1">अपनी भाषा चुनें</p>
      </div>

      <div className="flex-1 px-5 pb-28 max-w-md w-full mx-auto">
        <div className="grid grid-cols-2 gap-3">
          {languages.map((lang) => {
            const active = selected === lang.code
            return (
              <button
                key={lang.code}
                onClick={() => setSelected(lang.code)}
                className={`relative flex flex-col items-start gap-0.5 rounded-2xl px-4 py-3.5 border-2 text-left transition-colors ${
                  active ? 'border-forest bg-forest-palesage/50' : 'border-border bg-cream-soft'
                }`}
              >
                {active && (
                  <span className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-forest text-cream-soft flex items-center justify-center">
                    <Check size={12} strokeWidth={3} />
                  </span>
                )}
                <span className="font-semibold text-text-primary">{lang.native}</span>
                <span className="text-xs text-text-muted">{lang.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-cream-ivory border-t border-border p-4">
        <div className="max-w-md mx-auto">
          <Button fullWidth size="lg" onClick={confirm}>Continue</Button>
        </div>
      </div>
    </div>
  )
}
