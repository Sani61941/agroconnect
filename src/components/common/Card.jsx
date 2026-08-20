const TONES = {
  cream: 'bg-cream-soft border border-border',
  sage: 'bg-forest-palesage/50 border border-forest-palesage',
  sky: 'bg-sky-soft border border-sky-soft',
  ai: 'bg-ai-soft border border-ai-soft',
  dark: 'bg-forest-deep border border-forest-deep text-text-onDark',
  ivory: 'bg-cream-ivory border border-border',
  warm: 'bg-cream-warm border border-border',
}

export default function Card({ children, tone = 'cream', className = '', padded = true, as: Tag = 'div', ...props }) {
  return (
    <Tag
      className={`rounded-2xl shadow-soft ${TONES[tone]} ${padded ? 'p-4' : ''} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}
