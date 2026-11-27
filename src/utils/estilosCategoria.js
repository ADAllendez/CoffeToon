/**
 * Clases de Tailwind por color de categoría.
 * Se escriben completas para que Tailwind las detecte al compilar.
 */
const STYLES = {
  coral: { bg: 'bg-coral', text: 'text-ink', soft: 'bg-coral/25', ring: 'ring-coral' },
  sky: { bg: 'bg-sky', text: 'text-ink', soft: 'bg-sky/30', ring: 'ring-sky' },
  matcha: { bg: 'bg-matcha', text: 'text-ink', soft: 'bg-matcha/30', ring: 'ring-matcha' },
  butter: { bg: 'bg-butter', text: 'text-ink', soft: 'bg-butter/30', ring: 'ring-butter' },
  roast: { bg: 'bg-roast', text: 'text-cream', soft: 'bg-roast/15', ring: 'ring-roast' },
}

export const getCategoryStyle = (color) => STYLES[color] ?? STYLES.butter
