/** Rayos de sol radiales, como en los intertítulos de los cartoons de los años 30. */
export default function RayosSol({ rays = 24, color = 'var(--color-butter)', className = '', spin = true }) {
  const step = 360 / rays
  const wedges = Array.from({ length: rays / 2 }, (_, i) => {
    const a1 = ((i * 2 * step - 90) * Math.PI) / 180
    const a2 = (((i * 2 + 1) * step - 90) * Math.PI) / 180
    return `M50 50 L${50 + 75 * Math.cos(a1)} ${50 + 75 * Math.sin(a1)} L${50 + 75 * Math.cos(a2)} ${50 + 75 * Math.sin(a2)} Z`
  })

  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={`${spin ? 'animate-spin-slow' : ''} ${className}`}>
      <defs>
        <radialGradient id="sunburst-fade">
          <stop offset="35%" stopColor="#fff" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="sunburst-mask">
          <circle cx="50" cy="50" r="50" fill="url(#sunburst-fade)" />
        </mask>
      </defs>
      <g mask="url(#sunburst-mask)">
        {wedges.map((d, i) => (
          <path key={i} d={d} fill={color} />
        ))}
      </g>
    </svg>
  )
}
