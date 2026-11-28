const VARIANTS = {
  primary: 'bg-coral text-cream-light',
  secondary: 'bg-butter text-ink',
  matcha: 'bg-matcha text-ink',
  light: 'bg-cream-light text-ink',
  dark: 'bg-ink text-cream',
}

const SIZES = {
  sm: 'min-h-10 px-4 text-sm gap-1.5',
  md: 'min-h-12 px-6 text-base gap-2',
  lg: 'min-h-14 px-8 text-lg gap-2.5',
}

/**
 * Botón con personalidad: contorno grueso, sombra dura, se "levanta" al hover y se "aplasta" al click.
 * Renderiza un <a> si recibe `href`.
 */
export default function BotonToon({
  as,
  href,
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  loading = false,
  fullWidth = false,
  className = '',
  children,
  disabled,
  ...props
}) {
  const Component = as ?? (href ? 'a' : 'button')
  const isDisabled = disabled || loading

  return (
    <Component
      href={href}
      disabled={Component === 'button' ? isDisabled : undefined}
      aria-disabled={isDisabled || undefined}
      aria-busy={loading || undefined}
      className={[
        'group/btn relative inline-flex select-none items-center justify-center rounded-full border-3 border-ink font-bold uppercase tracking-wide shadow-toon',
        'toon-press focus-visible:outline-offset-4',
        VARIANTS[variant],
        SIZES[size],
        fullWidth ? 'w-full' : '',
        isDisabled ? 'pointer-events-none opacity-55 saturate-50' : '',
        className,
      ].join(' ')}
      {...props}
    >
      {loading ? (
        <span className="h-5 w-5 animate-spin rounded-full border-3 border-ink border-t-transparent" aria-hidden="true" />
      ) : (
        icon && <span className="transition-transform duration-300 group-hover/btn:-rotate-12 group-hover/btn:scale-125">{icon}</span>
      )}
      <span>{children}</span>
      {iconRight && (
        <span className="transition-transform duration-300 group-hover/btn:translate-x-1">{iconRight}</span>
      )}
    </Component>
  )
}
