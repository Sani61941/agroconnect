import { useLocation, useNavigate } from 'react-router-dom'
import { ScanLine, MessageCircle, AlertTriangle, CheckCircle2 } from 'lucide-react'
import Header from '../../components/layout/Header.jsx'
import Card from '../../components/common/Card.jsx'
import Badge from '../../components/common/Badge.jsx'
import Button from '../../components/common/Button.jsx'
import { scanDiagnoses } from '../../data/mockData.js'

const SEVERITY_TONE = { Mild: 'success', Moderate: 'warning', Severe: 'error' }

export default function ScanResult() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const result = state?.result || scanDiagnoses[0]

  return (
    <div className="min-h-screen bg-cream-ivory">
      <Header title="Crop Health Report" back />
      <div className="px-4 md:px-6 py-5 max-w-lg mx-auto space-y-4">
        <Card tone="cream" className="text-center py-6">
          <div className="w-14 h-14 rounded-full bg-forest-palesage/60 flex items-center justify-center mx-auto mb-3">
            <AlertTriangle size={24} className="text-earth-mustard" />
          </div>
          <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">{result.crop} Identified</p>
          <h2 className="text-2xl font-bold text-text-primary mt-1">{result.issue}</h2>
          <div className="flex items-center justify-center gap-2 mt-3">
            <Badge tone="info">{result.confidence}% Confidence</Badge>
            <Badge tone={SEVERITY_TONE[result.severity] || 'warning'}>{result.severity} Severity</Badge>
          </div>
        </Card>

        <Card tone="warm">
          <h3 className="font-semibold text-text-primary mb-2">Possible Causes</h3>
          <ul className="space-y-1.5">
            {result.causes.map((c, i) => (
              <li key={i} className="text-sm text-text-secondary flex gap-2">
                <span className="text-earth-mustard mt-1">•</span> {c}
              </li>
            ))}
          </ul>
        </Card>

        <Card tone="sage">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 size={16} className="text-forest-deep" />
            <h3 className="font-semibold text-forest-deep">Recommended Action</h3>
          </div>
          <p className="text-sm text-forest-deep/90">{result.action}</p>
        </Card>

        <Card tone="cream">
          <h3 className="font-semibold text-text-primary mb-1.5">Suggested Treatment</h3>
          <p className="text-sm text-text-secondary">{result.treatment}</p>
        </Card>

        <Card tone="cream">
          <h3 className="font-semibold text-text-primary mb-1.5">Prevention</h3>
          <p className="text-sm text-text-secondary">{result.prevention}</p>
        </Card>

        <div className="flex gap-3 pt-2">
          <Button variant="outline" fullWidth icon={ScanLine} onClick={() => navigate('/farmer/scanner')}>
            Scan Another
          </Button>
          <Button fullWidth icon={MessageCircle} onClick={() => navigate('/farmer/krishiai')}>
            Ask KrishiAI
          </Button>
        </div>
      </div>
    </div>
  )
}
