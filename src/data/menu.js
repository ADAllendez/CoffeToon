/**
 * Catálogo de CoffeToon — ÚNICA fuente de verdad de productos y precios.
 * Precios en ARS (ficticios). Para marcar un producto como agotado: `disponible: false`.
 *
 * `grupos`: personalizaciones que aplican a cada bebida (ver personalizaciones.js).
 * `nota`: anotación "a mano" opcional que aparece sobre la tarjeta.
 */

const CON_LECHE = ['tamano', 'cafe', 'leche', 'lecheTipo', 'endulzante']
const SOLO_CAFE = ['tamano', 'cafe', 'endulzante']
const MATCHA = ['tamano', 'leche', 'lecheTipo', 'endulzante']

export const categories = [
  {
    id: 'calientes',
    nombre: 'Cafés calientes',
    corto: 'Calientes',
    descripcion: 'Los clásicos de siempre, recién salidos de la máquina y con carácter propio.',
    color: 'coral',
  },
  {
    id: 'frios',
    nombre: 'Cafés fríos',
    corto: 'Fríos',
    descripcion: 'Hielo, café y mucha onda para refrescar cualquier momento.',
    color: 'sky',
  },
  {
    id: 'matcha',
    nombre: 'Matcha',
    corto: 'Matcha',
    descripcion: 'Té verde japonés batido con calma y servido con alegría.',
    color: 'matcha',
  },
  {
    id: 'especialidades',
    nombre: 'Especialidades de la casa',
    corto: 'Especialidades',
    descripcion: 'Las estrellas del show. Recetas que solo vas a encontrar acá.',
    color: 'butter',
  },
  {
    id: 'otras',
    nombre: 'Otras bebidas',
    corto: 'Otras',
    descripcion: 'Para los que hoy prefieren chocolate, submarino o un buen té.',
    color: 'roast',
  },
]

export const products = [
  // ── Cafés calientes ──────────────────────────────
  {
    id: 'espresso',
    nombre: 'Espresso',
    descripcion: 'Corto, intenso y con crema avellana. El protagonista de mirada brava.',
    precio: 2800,
    categoria: 'calientes',
    disponible: true,
    grupos: ['cafe', 'endulzante'],
  },
  {
    id: 'americano',
    nombre: 'Americano',
    descripcion: 'Espresso alargado con agua caliente. Suave, amigable y para tomar sin apuro.',
    precio: 3200,
    categoria: 'calientes',
    disponible: true,
    grupos: SOLO_CAFE,
  },
  {
    id: 'cortado',
    nombre: 'Cortado',
    descripcion: 'Mitad espresso, mitad leche caliente con corazón de espuma. Un clásico porteño.',
    precio: 3600,
    categoria: 'calientes',
    disponible: true,
    nota: '¡clásico porteño!',
    grupos: CON_LECHE,
  },
  {
    id: 'macchiato',
    nombre: 'Macchiato',
    descripcion: 'Un shot de espresso manchado con una cucharada de espuma cremosa.',
    precio: 3400,
    categoria: 'calientes',
    disponible: true,
    grupos: CON_LECHE,
  },
  {
    id: 'cappuccino',
    nombre: 'Cappuccino',
    descripcion: 'Espuma bien alta, espresso y una lluvia de cacao arriba que te recibe con los brazos abiertos.',
    precio: 4200,
    categoria: 'calientes',
    disponible: true,
    destacado: true,
    nota: '¡el más pedido!',
    grupos: CON_LECHE,
  },
  {
    id: 'latte',
    nombre: 'Latte',
    descripcion: 'Mucha leche sedosa, un shot de espresso y espuma suave hasta el borde.',
    precio: 4300,
    categoria: 'calientes',
    disponible: true,
    grupos: CON_LECHE,
  },
  {
    id: 'flat-white',
    nombre: 'Flat White',
    descripcion: 'Doble ristretto con microespuma fina y brillante. Corto pero con carácter.',
    precio: 4500,
    categoria: 'calientes',
    disponible: true,
    grupos: CON_LECHE,
  },
  {
    id: 'mocha',
    nombre: 'Mocaccino',
    descripcion: 'Capas de chocolate, espresso, leche y crema batida con salsa de cacao.',
    precio: 4800,
    categoria: 'calientes',
    disponible: true,
    grupos: CON_LECHE,
  },

  // ── Cafés fríos ──────────────────────────────────
  {
    id: 'espresso-tonic',
    nombre: 'Espresso Tonic',
    descripcion: 'Doble espresso sobre agua tónica bien helada, hielo y rodaja de limón.',
    precio: 4900,
    categoria: 'frios',
    disponible: true,
    destacado: true,
    nota: '¡súper refrescante!',
    grupos: SOLO_CAFE,
  },
  {
    id: 'iced-latte',
    nombre: 'Iced Latte',
    descripcion: 'Espresso que cae sobre leche fría y hielo. Mirá cómo se mezcla.',
    precio: 4800,
    categoria: 'frios',
    disponible: true,
    grupos: CON_LECHE,
  },
  {
    id: 'cold-brew',
    nombre: 'Cold Brew',
    descripcion: 'Café infusionado en frío durante 18 horas. Suave, dulce natural y sin amargor.',
    precio: 4600,
    categoria: 'frios',
    disponible: true,
    nota: 'paciencia de 18 hs',
    grupos: SOLO_CAFE,
  },

  // ── Matcha ───────────────────────────────────────
  {
    id: 'matcha-latte',
    nombre: 'Matcha Latte',
    descripcion: 'Matcha ceremonial batido a mano con leche y espuma cremosa.',
    precio: 5200,
    categoria: 'matcha',
    disponible: true,
    destacado: true,
    nota: '¡verde intenso!',
    grupos: MATCHA,
  },

  // ── Especialidades de la casa ────────────────────
  {
    id: 'cookies-latte',
    nombre: 'Cookies Latte',
    descripcion: 'Latte cremoso coronado con crema chantilly, chips de chocolate y una cookie.',
    precio: 5600,
    categoria: 'especialidades',
    disponible: true,
    destacado: true,
    nota: '¡con cookie!',
    grupos: CON_LECHE,
  },
  {
    id: 'irlandes',
    nombre: 'Café Irlandés',
    descripcion: 'Café caliente intenso con un toque de sirope irlandés sin alcohol y crema batida.',
    precio: 5800,
    categoria: 'especialidades',
    disponible: true,
    nota: '¡suerte líquida!',
    grupos: SOLO_CAFE,
  },
  {
    id: 'caramel-latte',
    nombre: 'Caramel Latte',
    descripcion: 'Latte cremoso con salsa de caramelo casera por dentro y por fuera.',
    precio: 5000,
    categoria: 'especialidades',
    disponible: true,
    destacado: true,
    nota: '¡puro caramelo!',
    grupos: CON_LECHE,
  },

  // ── Otras bebidas ────────────────────────────────
  {
    id: 'submarino',
    nombre: 'Submarino',
    descripcion: 'Taza de leche bien caliente con una tableta de chocolate amargo que se derrite adentro.',
    precio: 4400,
    categoria: 'otras',
    disponible: true,
    destacado: true,
    nota: '¡glup glup!',
    grupos: ['tamano', 'lecheTipo', 'endulzante'],
  },
  {
    id: 'chocolatada',
    nombre: 'Chocolatada',
    descripcion: 'Cacao dulce batido con leche fría o tibia y sorbete a rayas. Pura infancia.',
    precio: 3900,
    categoria: 'otras',
    disponible: true,
    grupos: ['tamano', 'lecheTipo', 'endulzante'],
  },
  {
    id: 'te-en-hebras',
    nombre: 'Té en hebras',
    descripcion: 'Tetera con blend de hebras seleccionadas, aromático y reconfortante.',
    precio: 3200,
    categoria: 'otras',
    disponible: true,
    grupos: ['tamano', 'endulzante'],
  },
  {
    id: 'te-clasico',
    nombre: 'Té clásico',
    descripcion: 'Taza de té negro clásico recién infusionado, suave y calentito.',
    precio: 2800,
    categoria: 'otras',
    disponible: true,
    grupos: ['tamano', 'endulzante'],
  },
]

export const getProductById = (id) => products.find((p) => p.id === id)
export const getCategoryById = (id) => categories.find((c) => c.id === id)
