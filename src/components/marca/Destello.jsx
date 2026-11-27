/** Destello de 4 puntas, típico de los cartoons clásicos. */
export default function Destello({ className = '', color = 'var(--color-butter)', animate = true, delay = 0 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`${animate ? 'animate-twinkle' : ''} ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <path
        d="M12 1c.9 6.4 3.6 9.1 10 10-6.4.9-9.1 3.6-10 10-.9-6.4-3.6-9.1-10-10 6.4-.9 9.1-3.6 10-10Z"
        fill={color}
        stroke="var(--color-ink)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}
