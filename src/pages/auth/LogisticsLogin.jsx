import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Phone, Lock } from 'lucide-react'
import AuthShell from './AuthShell.jsx'
import Input from '../../components/common/Input.jsx'
import Button from '../../components/common/Button.jsx'
import { useApp } from '../../hooks/useAppContext.jsx'

export default function LogisticsLogin() {
  const navigate = useNavigate()
  const { login } = useApp()
  const [mobile, setMobile] = useState('')
  const [pin, setPin] = useState('')
  const [loading, setLoading] = useState(false)

  function submit(e) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      login({ name: 'Om Prakash Transports', mobile: mobile || '+91 91234 56780', location: 'Indore' })
      navigate('/logistics/dashboard')
    }, 700)
  }

  return (
    <AuthShell title="Logistics Partner Login" subtitle="Log in to find transport requests and manage deliveries.">
      <form onSubmit={submit} className="space-y-4">
        <Input label="Mobile Number" icon={Phone} type="tel" placeholder="91234 56780" value={mobile} onChange={(e) => setMobile(e.target.value)} />
        <Input label="Password / PIN" icon={Lock} type="password" placeholder="••••" value={pin} onChange={(e) => setPin(e.target.value)} />
        <Button type="submit" fullWidth size="lg" disabled={loading}>{loading ? 'Logging in...' : 'Login'}</Button>
        <Button type="button" variant="outline" fullWidth onClick={() => navigate('/otp')}>Login with OTP</Button>
      </form>
      <div className="flex items-center justify-between mt-5 text-sm">
        <button onClick={() => navigate('/register')} className="font-semibold text-forest hover:underline">Create Account</button>
        <button onClick={() => navigate('/forgot-password')} className="text-text-secondary hover:underline">Forgot Password?</button>
      </div>
    </AuthShell>
  )
}
