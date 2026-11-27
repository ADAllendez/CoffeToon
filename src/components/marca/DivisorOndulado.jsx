/** Separador ondulado dibujado "a mano". `fill` = color de la sección siguiente. */
export default function DivisorOndulado({ fill = 'var(--color-cream)', flip = false, className = '' }) {
  return (
    <div aria-hidden="true" className={`relative -my-px leading-[0] ${flip ? 'rotate-180' : ''} ${className}`}>
      <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="block h-10 w-full md:h-16">
        <path
          d="M0 34c60-18 120-22 180-6s120 22 180 4 120-24 180-6 120 24 180 6 120-22 180-6 120 22 180 4 120-22 180-6 120 20 180 4v42H0Z"
          fill={fill}
        />
        <path
          d="M0 34c60-18 120-22 180-6s120 22 180 4 120-24 180-6 120 24 180 6 120-22 180-6 120 22 180 4 120-22 180-6 120 20 180 4"
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}
