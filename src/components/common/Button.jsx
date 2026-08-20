const VARIANTS = {
  primary: 'bg-forest text-text-onDark hover:bg-forest-deep active:bg-forest-deep',
  secondary: 'bg-forest-palesage/60 text-forest-deep hover:bg-forest-palesage',
  outline: 'bg-transparent border-2 border-forest text-forest hover:bg-forest-palesage/40',
  warning: 'bg-earth-mustard text-text-primary hover:brightness-95',
  ghost: 'bg-transparent text-forest-deep hover:bg-cream-warm',
  danger: 'bg-status-error text-cream-soft hover:brightness-95',
}

const SIZES = {
  sm: 'px-3.5 py-2 text-sm rounded-lg',
  md: 'px-5 py-3 text-[15px] rounded-xl',
  lg: 'px-6 py-4 text-base rounded-xl',
}

export default function Button({
  children, variant = 'primary', size = 'md', icon: Icon, iconRight: IconRight,
  fullWidth = false, disabled = false, className = '', ...props
}) {
  return (
    <button
      disabled={disabled}
      className={`
        inline-flex items-center justify-center gap-2 font-semibold
        transition-colors duration-150 select-none
        disabled:opacity-50 disabled:cursor-not-allowed
        ${VARIANTS[variant]} ${SIZES[size]} ${fullWidth ? 'w-full' : ''} ${className}
      `}
      {...props}
    >
      {Icon && <Icon size={18} strokeWidth={2.2} />}
      {children}
      {IconRight && <IconRight size={18} strokeWidth={2.2} />}
    </button>
  )
}
