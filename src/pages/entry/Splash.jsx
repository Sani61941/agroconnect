import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import AppLogo from '../../components/common/AppLogo.jsx'
import { useApp } from '../../hooks/useAppContext.jsx'

export default function Splash() {
  const navigate = useNavigate()
  const { language, role } = useApp()

  useEffect(() => {
    const t = setTimeout(() => {
      if (role) navigate(`/${role}/dashboard`, { replace: true })
      else if (language) navigate('/roles', { replace: true })
      else navigate('/language', { replace: true })
    }, 1600)
    return () => clearTimeout(t)
  }, [navigate, language, role])

  return (
    <div className="min-h-screen bg-forest-deep flex flex-col items-center justify-center px-6 motif-veins">
      <div className="animate-leaf-in flex flex-col items-center">
        <AppLogo mark="light" size={88} />
        <h1 className="mt-6 font-display text-3xl text-cream-soft tracking-tight">AgroConnect</h1>
        <p className="mt-3 text-forest-palesage/90 text-center text-[15px] max-w-xs">
          Grow Smarter. Sell Better. Move Faster.
        </p>
      </div>
      <div className="absolute bottom-16 flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-2 h-2 rounded-full bg-forest-fresh animate-pulse-soft"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </div>
    </div>
  )
}
