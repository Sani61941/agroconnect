import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Phone } from 'lucide-react'
import AuthShell from './AuthShell.jsx'
import Input from '../../components/common/Input.jsx'
import Button from '../../components/common/Button.jsx'
import Alert from '../../components/common/Alert.jsx'

export default function ForgotPassword() {
  const navigate = useNavigate()
  const [mobile, setMobile] = useState('')
  const [sent, setSent] = useState(false)

  function submit(e) {
    e.preventDefault()
    setSent(true)
    setTimeout(() => navigate('/otp'), 1200)
  }

  return (
    <AuthShell title="Forgot Password" subtitle="We'll send a verification code to reset your password.">
      {sent ? (
        <Alert type="success">A reset code has been sent to your mobile number.</Alert>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <Input label="Registered Mobile Number" icon={Phone} type="tel" placeholder="98765 43210" value={mobile} onChange={(e) => setMobile(e.target.value)} />
          <Button type="submit" fullWidth size="lg">Send Reset Code</Button>
        </form>
      )}
    </AuthShell>
  )
}
