import { useNavigate } from 'react-router-dom'
import { Sprout, ShoppingBag, Truck, ArrowRight } from 'lucide-react'
import AppLogo from '../../components/common/AppLogo.jsx'
import { useApp } from '../../hooks/useAppContext.jsx'

const ROLES = [
  {
    id: 'farmer', icon: Sprout, title: 'Farmer',
    desc: 'Monitor crops, understand soil, check weather, diagnose plant problems and find the best market.',
    cta: 'Continue as Farmer', tone: 'bg-forest-deep',
  },
  {
    id: 'buyer', icon: ShoppingBag, title: 'Wholesale Buyer / Mandi',
    desc: 'Discover crops, compare prices and connect with farmers.',
    cta: 'Continue as Buyer', tone: 'bg-earth-mustard',
  },
  {
    id: 'logistics', icon: Truck, title: 'Logistics Partner',
    desc: 'Find transport requirements and connect farms with markets.',
    cta: 'Continue as Logistics Partner', tone: 'bg-sky',
  },
]

export default function RoleSelect() {
  const navigate = useNavigate()
  const { setRole } = useApp()

  function pick(roleId) {
    setRole(roleId)
    navigate(`/${roleId}/login`)
  }

  return (
    <div className="min-h-screen bg-cream-ivory flex flex-col items-center px-5 py-10">
      <AppLogo size={44} />
      <h1 className="mt-6 text-2xl font-bold text-text-primary text-center">Welcome to AgroConnect</h1>
      <p className="text-text-secondary text-center mt-2 max-w-sm">
        Your complete digital companion from farm to market.
      </p>

      <div className="mt-8 w-full max-w-md space-y-4">
        {ROLES.map(({ id, icon: Icon, title, desc, cta, tone }) => (
          <button
            key={id}
            onClick={() => pick(id)}
            className="w-full text-left bg-cream-soft border border-border rounded-2xl p-5 hover:shadow-card hover:border-forest-leaf transition-all group"
          >
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-xl ${tone} flex items-center justify-center shrink-0`}>
                <Icon size={22} className="text-cream-soft" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-text-primary text-[17px]">{title}</p>
                <p className="text-sm text-text-secondary mt-1 leading-relaxed">{desc}</p>
                <div className="flex items-center gap-1 mt-3 text-sm font-semibold text-forest group-hover:gap-2 transition-all">
                  {cta} <ArrowRight size={15} />
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
