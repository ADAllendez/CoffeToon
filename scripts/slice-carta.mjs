import sharp from 'sharp'
import { mkdir, copyFile } from 'node:fs/promises'
import path from 'node:path'

const SRC = 'C:/Users/Elmerk/.gemini/antigravity/brain/da489de0-7517-4a77-99da-89c31fd22d6b/.user_uploaded/media_1795549623336_f50fd1d8.png'
const ORIG_DIR = 'design/originals/products'
const OUT_DIR = 'src/assets/products'

// 513 x 687 sheet coordinates for each character (excluding the bold label underneath)
const CROPS = [
  // Row 1 (label top is at y ~ 142)
  { id: 'espresso',        left: 24,  top: 24,  width: 108, height: 115 },
  { id: 'americano',       left: 135, top: 20,  width: 128, height: 118 },
  { id: 'cortado',         left: 268, top: 22,  width: 110, height: 116 },
  { id: 'latte',           left: 384, top: 14,  width: 120, height: 125 },

  // Row 2 (label top is at y ~ 298)
  { id: 'cappuccino',      left: 12,  top: 168, width: 158, height: 128 },
  { id: 'flat-white',      left: 168, top: 176, width: 102, height: 120 },
  { id: 'mocha',           left: 270, top: 168, width: 110, height: 128 },
  { id: 'te-en-hebras',    left: 382, top: 170, width: 124, height: 124 },

  // Row 3 (label top is at y ~ 475)
  { id: 'te-clasico',      left: 22,  top: 348, width: 124, height: 124 },
  { id: 'chocolatada',     left: 154, top: 340, width: 112, height: 133 },
  { id: 'submarino',       left: 266, top: 344, width: 112, height: 128 },
  { id: 'espresso-tonic',  left: 386, top: 344, width: 118, height: 129 },

  // Row 4 (label top is at y ~ 655)
  { id: 'cookies-latte',   left: 30,  top: 516, width: 126, height: 136 },
  { id: 'macchiato',       left: 206, top: 530, width: 112, height: 122 },
  { id: 'irlandes',        left: 368, top: 514, width: 128, height: 138 },
]

await mkdir(ORIG_DIR, { recursive: true })
await mkdir(OUT_DIR, { recursive: true })
await copyFile(SRC, 'design/originals/carta-sheet.jpg')

const BG = { r: 245, g: 230, b: 200, alpha: 1 } // #F5E6C8

for (const item of CROPS) {
  const cropped = await sharp(SRC)
    .extract({ left: item.left, top: item.top, width: item.width, height: item.height })
    .resize({
      width: 560,
      height: 560,
      fit: 'contain',
      background: BG,
      kernel: sharp.kernel.lanczos3,
    })
    .sharpen({ sigma: 0.9 })
    .toBuffer()

  const origOut = path.join(ORIG_DIR, `${item.id}-toon.jpg`)
  const webpOut = path.join(OUT_DIR, `${item.id}.webp`)

  await sharp(cropped).jpeg({ quality: 92 }).toFile(origOut)
  const info = await sharp(cropped).webp({ quality: 86, effort: 5 }).toFile(webpOut)
  console.log(`✔ ${webpOut} (${Math.round(info.size / 1024)} KB)`)
}
