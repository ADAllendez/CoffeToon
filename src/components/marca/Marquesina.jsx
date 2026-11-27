import Destello from './Destello.jsx'

/** Cinta tipo marquesina con texto en loop. */
export default function Marquesina({ items, className = '', tone = 'coral' }) {
  const tones = {
    coral: 'bg-coral text-ink',
    ink: 'bg-ink text-cream',
    butter: 'bg-butter text-ink',
    matcha: 'bg-matcha text-ink',
  }
  const row = (hidden) => (
    <ul className="flex shrink-0 items-center gap-6 pr-6" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className="flex items-center gap-6 whitespace-nowrap">
          <span className="font-display text-xl md:text-2xl">{item}</span>
          <Destello className="h-6 w-6" animate={false} />
        </li>
      ))}
    </ul>
  )

  return (
    <div className={`overflow-hidden border-y-3 border-ink py-3 ${tones[tone]} ${className}`}>
      <div className="flex w-max animate-marquee">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
