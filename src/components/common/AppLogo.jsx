export default function AppLogo({ size = 40, mark = 'dark', showWordmark = false }) {
  const bg = mark === 'dark' ? '#173F2A' : '#FFF9E9'
  const fg = mark === 'dark' ? '#FFF9E9' : '#173F2A'
  return (
    <div className="flex items-center gap-2.5">
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="40" height="40" rx="11" fill={bg} />
        <path
          d="M20 30C20 30 12 25.5 12 18.5C12 14 15.5 11 20 11C24.5 11 28 14 28 18.5C28 25.5 20 30 20 30Z"
          fill={fg}
          opacity="0.95"
        />
        <path d="M20 30V16" stroke={bg} strokeWidth="1.4" strokeLinecap="round" />
        <path d="M20 20L16.5 17.5" stroke={bg} strokeWidth="1.2" strokeLinecap="round" />
        <path d="M20 24L23.5 21.5" stroke={bg} strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="12.5" cy="29.5" r="1.6" fill={fg} />
        <circle cx="20" cy="32" r="1.6" fill={fg} />
        <circle cx="27.5" cy="29.5" r="1.6" fill={fg} />
        <path d="M12.5 29.5L20 32L27.5 29.5" stroke={fg} strokeWidth="1.2" strokeLinecap="round" />
      </svg>
      {showWordmark && (
        <span className="font-display text-forest-deep text-xl tracking-tight leading-none">
          Agro<span className="text-forest-leaf">Connect</span>
        </span>
      )}
    </div>
  )
}
