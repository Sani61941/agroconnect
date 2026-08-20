import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthShell from './AuthShell.jsx'
import Button from '../../components/common/Button.jsx'
import { useApp } from '../../hooks/useAppContext.jsx'
import { farmer } from '../../data/mockData.js'

export default function OTP() {
  const navigate = useNavigate()
  const { login, role } = useApp()
  const [digits, setDigits] = useState(['', '', '', ''])
  const [verifying, setVerifying] = useState(false)
  const refs = useRef([])

  function update(i, val) {
    if (!/^\d?$/.test(val)) return
    const next = [...digits]
    next[i] = val
    setDigits(next)
    if (val && i < 3) refs.current[i + 1]?.focus()
  }

  function verify() {
    setVerifying(true)
    setTimeout(() => {
      login(role === 'farmer' ? farmer : { name: 'AgroConnect User', mobile: '+91 98765 43210' })
      navigate(`/${role || 'farmer'}/dashboard`)
    }, 900)
  }

  const complete = digits.every((d) => d !== '')

  return (
    <AuthShell title="Verify OTP" subtitle="Enter the 4-digit code sent to your mobile number.">
      <div className="flex justify-center gap-3">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => (refs.current[i] = el)}
            value={d}
            onChange={(e) => update(i, e.target.value)}
            maxLength={1}
            inputMode="numeric"
            className="w-14 h-14 text-center text-2xl font-bold bg-cream-soft border-2 border-border-strong rounded-xl focus:outline-none focus:border-forest-leaf"
          />
        ))}
      </div>
      <Button fullWidth size="lg" className="mt-7" disabled={!complete || verifying} onClick={verify}>
        {verifying ? 'Verifying...' : 'Verify & Continue'}
      </Button>
      <p className="text-center text-sm text-text-secondary mt-4">
        Didn't receive the code? <button className="font-semibold text-forest hover:underline">Resend</button>
      </p>
    </AuthShell>
  )
}
