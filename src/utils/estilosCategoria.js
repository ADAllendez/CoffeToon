/**
 * Clases de Tailwind por color de categoría (Vainilla #F8E8C5, Menta #78A99A, Cereza #C94B50, Mostaza #F2C65D, Tinta #302B29).
 * Se escriben completas para que Tailwind las detecte al compilar.
 */
const STYLES = {
  coral: { bg: 'bg-coral', text: 'text-cream-light', soft: 'bg-coral/20', ring: 'ring-coral' },
  sky: { bg: 'bg-matcha', text: 'text-ink', soft: 'bg-matcha/30', ring: 'ring-matcha' },
  matcha: { bg: 'bg-matcha', text: 'text-ink', soft: 'bg-matcha/30', ring: 'ring-matcha' },
  butter: { bg: 'bg-butter', text: 'text-ink', soft: 'bg-butter/35', ring: 'ring-butter' },
  roast: { bg: 'bg-ink', text: 'text-cream-light', soft: 'bg-ink/15', ring: 'ring-ink' },
}

export const getCategoryStyle = (color) => STYLES[color] ?? STYLES.butter
