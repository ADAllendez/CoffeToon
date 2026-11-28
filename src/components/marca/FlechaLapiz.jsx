/**
 * Flechas dibujadas a mano con trazo de lápiz/carbonilla para señalar secciones,
 * botones y carteles de los personajes.
 *
 * `variant`: 'curva-abajo' | 'curva-derecha' | 'curva-izquierda' | 'bucle-abajo' | 'doble-onda'
 */
export default function FlechaLapiz({
  variant = 'curva-abajo',
  className = 'h-14 w-20',
  color = 'var(--color-roast)',
}) {
  const paths = {
    'curva-abajo': {
      viewBox: '0 0 90 90',
      main: 'M16 10 C 44 12, 62 32, 54 74',
      sketch: 'M18 12 C 45 14, 60 34, 53 73',
      head: 'M41 62 L 54 76 L 67 61',
      headSketch: 'M43 63 L 54 75 L 65 62',
    },
    'curva-derecha': {
      viewBox: '0 0 120 70',
      main: 'M10 46 C 36 16, 74 16, 106 38',
      sketch: 'M12 48 C 38 19, 73 18, 105 39',
      head: 'M92 24 L 108 39 L 90 50',
      headSketch: 'M93 26 L 106 39 L 91 48',
    },
    'curva-izquierda': {
      viewBox: '0 0 120 70',
      main: 'M110 46 C 84 16, 46 16, 14 38',
      sketch: 'M108 48 C 82 19, 47 18, 15 39',
      head: 'M28 24 L 12 39 L 30 50',
      headSketch: 'M27 26 L 14 39 L 29 48',
    },
    'bucle-abajo': {
      viewBox: '0 0 110 100',
      main: 'M20 12 C 62 10, 78 44, 48 52 C 26 58, 32 28, 58 38 C 78 46, 74 68, 66 88',
      sketch: 'M22 14 C 61 12, 76 44, 48 51 C 28 57, 34 30, 58 39 C 76 46, 73 68, 65 87',
      head: 'M53 75 L 66 90 L 80 77',
      headSketch: 'M55 76 L 66 89 L 78 78',
    },
  }

  const p = paths[variant] ?? paths['curva-abajo']

  return (
    <svg
      viewBox={p.viewBox}
      fill="none"
      aria-hidden="true"
      className={`select-none ${className}`}
    >
      {/* Trazo principal tipo lápiz con ligero punteado orgánico */}
      <path
        d={p.main}
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="120 4"
      />
      {/* Segundo trazo superpuesto más fino para efecto de boceto a lápiz */}
      <path
        d={p.sketch}
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.55"
        strokeDasharray="8 3 18 2"
      />
      {/* Punta de la flecha */}
      <path
        d={p.head}
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={p.headSketch}
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.5"
      />
    </svg>
  )
}
