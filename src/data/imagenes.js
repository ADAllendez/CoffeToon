/**
 * Resolución de imágenes por nombre de archivo.
 * Vite procesa y optimiza (hash + cache) los archivos .webp generados por `npm run images`.
 */
const productFiles = import.meta.glob('../assets/productos/*.webp', {
  eager: true,
  import: 'default',
})
const illustrationFiles = import.meta.glob('../assets/illustrations/*.webp', {
  eager: true,
  import: 'default',
})

/**
 * Alias de IDs del catálogo a nombres de archivo en src/assets/productos
 * (cubre variantes con espacios, sin guiones o grafías alternativas).
 */
const PRODUCT_IMAGE_ALIASES = {
  cappuccino: ['cappuccino', 'capuccino'],
  'flat-white': ['flat-white', 'flat white', 'flatwhite'],
  mocha: ['mocha', 'mocaccino'],
  'espresso-tonic': ['espresso-tonic', 'espressotonic', 'espresso tonic'],
  'iced-latte': ['iced-latte', 'iced latte', 'icedlatte'],
  'iced-americano': ['iced-americano', 'iced americano', 'icedamericano'],
  'cold-brew': ['cold-brew', 'cold brew', 'coldbrew'],
  'iced-mocha': ['iced-mocha', 'iced mocha', 'icedmocha'],
  'matcha-latte': ['matcha-latte', 'matcha latte', 'matchalatte'],
  'iced-matcha': ['iced-matcha', 'iced matcha', 'icedmatcha'],
  'strawberry-matcha': ['strawberry-matcha', 'strawberry matcha', 'strawberrymatcha'],
  'cookies-latte': ['cookies-latte', 'cookieslatte', 'cookies latte'],
  'coffeetoon-special': ['coffeetoon-special', 'coffeetoon special', 'coffeetoonspecial'],
  'caramel-latte': ['caramel-latte', 'caramel latte', 'caramellatte'],
  'vainilla-latte': ['vainilla-latte', 'vainilla latte', 'vainillalatte'],
  'chocolate-coffee': ['chocolate-coffee', 'chocolate coffee', 'chocolatecoffee'],
  'te-en-hebras': ['te-en-hebras', 'te en hebras', 'teenhebras'],
  'te-clasico': ['te-clasico', 'te clasico', 'teclasico'],
}

function resolve(files, folder, names) {
  const candidates = Array.isArray(names) ? names : [names]
  for (const name of candidates) {
    const src = files[`../assets/${folder}/${name}.webp`]
    if (src) return src
  }
  return null
}

export const getProductImage = (id) => {
  const candidates = PRODUCT_IMAGE_ALIASES[id] ?? [id, id.replace(/-/g, ' '), id.replace(/-/g, '')]
  return resolve(productFiles, 'productos', candidates)
}

export const getIllustration = (name) => resolve(illustrationFiles, 'illustrations', name)
