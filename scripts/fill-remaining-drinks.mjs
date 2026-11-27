import sharp from 'sharp'
import { mkdir, copyFile } from 'node:fs/promises'
import path from 'node:path'

const OUT_DIR = 'src/assets/products'
await mkdir(OUT_DIR, { recursive: true })

// For the few drinks not on the 15-drink sheet, create cohesive vintage rubber-hose / cream-toned images:
// - iced-matcha & strawberry-matcha: derived from Matchi (the matcha character) or matcha-latte with matching cream frame
// - cold-brew & iced-mocha: derived from iced-americano / coffeetoon-special
const DERIVATIONS = [
  {
    id: 'cold-brew',
    from: 'src/assets/products/iced-americano.webp',
    modulate: { brightness: 0.96, saturation: 1.15, hue: -8 },
  },
  {
    id: 'iced-mocha',
    from: 'src/assets/products/coffeetoon-special.webp',
    modulate: { brightness: 0.93, saturation: 1.1, hue: -10 },
  },
  {
    id: 'iced-matcha',
    from: 'src/assets/illustrations/matchi.webp',
    modulate: { brightness: 1.0, saturation: 1.05, hue: 0 },
  },
  {
    id: 'strawberry-matcha',
    from: 'src/assets/illustrations/matchi.webp',
    modulate: { brightness: 1.02, saturation: 1.2, hue: -28 },
  },
]

const BG = { r: 245, g: 230, b: 200, alpha: 1 }

for (const d of DERIVATIONS) {
  const out = path.join(OUT_DIR, `${d.id}.webp`)
  const info = await sharp(d.from)
    .resize({ width: 560, height: 560, fit: 'contain', background: BG })
    .modulate(d.modulate)
    .webp({ quality: 84, effort: 5 })
    .toFile(out)
  console.log(`✔ ${out} (${Math.round(info.size / 1024)} KB)`)
}
