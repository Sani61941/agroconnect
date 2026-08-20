import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import AppLogo from '../../components/common/AppLogo.jsx'

export default function AuthShell({ title, subtitle, children }) {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-cream-ivory flex flex-col">
      <div className="px-5 pt-6">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-forest-palesage/40 text-forest-deep">
          <ArrowLeft size={20} />
        </button>
      </div>
      <div className="flex-1 flex flex-col items-center px-6 pt-4 pb-10">
        <AppLogo size={40} />
        <h1 className="mt-5 text-xl font-bold text-text-primary text-center">{title}</h1>
        {subtitle && <p className="text-sm text-text-secondary text-center mt-1.5 max-w-xs">{subtitle}</p>}
        <div className="w-full max-w-sm mt-7">{children}</div>
      </div>
    </div>
  )
}
