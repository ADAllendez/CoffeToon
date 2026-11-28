/**
 * Recorta el texto inferior de los productos, quita el fondo beige/crema
 * de las ilustraciones (mascotas y productos) incluyendo los huecos cerrados
 * entre brazos, piernas y asas, para que tengan fondo 100% transparente.
 * Uso: npm run images
 */
import { mkdir, readdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const PRODUCTOS_DIR = 'src/assets/productos'
const ILLO_ORIG_DIR = 'design/originals/illustrations'
const ILLO_OUT_DIR = 'src/assets/illustrations'

/**
 * Quita el fondo crema/beige de una ilustración:
 * 1. Flood-fill desde los 4 bordes exteriores.
 * 2. Busca componentes conexos interiores de color idéntico al papel que NO sean
 *    el blanco/crema brillante de ojos o guantes, sino huecos entre brazos, piernas o asas,
 *    y los vuelve transparentes también.
 * 3. Elimina motas sueltas de textura de papel (< 90 píxeles) que hayan quedado flotando en el exterior.
 */
function removePaperBackground(data, width, height, channels, { threshold = 48, holeThreshold = 20, softMargin = 16 } = {}) {
  const totalPixels = width * height
  const rgba = Buffer.alloc(totalPixels * 4)

  // 1. Muestrear el color promedio del fondo en los 4 bordes
  let rSum = 0,
    gSum = 0,
    bSum = 0,
    count = 0

  const samplePixel = (x, y) => {
    const idx = (y * width + x) * channels
    const r = data[idx],
      g = data[idx + 1],
      b = data[idx + 2]
    if (r > 160 && g > 150 && b > 120) {
      rSum += r
      gSum += g
      bSum += b
      count++
    }
  }

  for (let x = 0; x < width; x += 4) {
    samplePixel(x, 0)
    samplePixel(x, Math.min(8, height - 1))
    samplePixel(x, height - 1)
    samplePixel(x, Math.max(0, height - 9))
  }
  for (let y = 0; y < height; y += 4) {
    samplePixel(0, y)
    samplePixel(Math.min(8, width - 1), y)
    samplePixel(width - 1, y)
    samplePixel(Math.max(0, width - 9), y)
  }

  const bgR = count > 0 ? rSum / count : 240
  const bgG = count > 0 ? gSum / count : 227
  const bgB = count > 0 ? bSum / count : 196

  for (let i = 0; i < totalPixels; i++) {
    const s = i * channels
    const d = i * 4
    rgba[d] = data[s]
    rgba[d + 1] = data[s + 1]
    rgba[d + 2] = data[s + 2]
    rgba[d + 3] = 255
  }

  const colorDist = (pixelIdx) => {
    const d = pixelIdx * 4
    const dr = rgba[d] - bgR
    const dg = rgba[d + 1] - bgG
    const db = rgba[d + 2] - bgB
    return Math.sqrt(dr * dr + dg * dg + db * db)
  }

  const isDarkInk = (pixelIdx) => {
    const d = pixelIdx * 4
    return rgba[d] < 95 && rgba[d + 1] < 85 && rgba[d + 2] < 80
  }

  // 2. Flood-fill BFS desde los bordes exteriores
  const visited = new Uint8Array(totalPixels)
  const isBg = new Uint8Array(totalPixels)
  const queue = new Int32Array(totalPixels)
  let head = 0,
    tail = 0

  const enqueue = (idx) => {
    if (!visited[idx] && !isDarkInk(idx) && colorDist(idx) <= threshold) {
      visited[idx] = 1
      isBg[idx] = 1
      queue[tail++] = idx
    }
  }

  for (let x = 0; x < width; x++) {
    enqueue(x)
    enqueue((height - 1) * width + x)
  }
  for (let y = 0; y < height; y++) {
    enqueue(y * width)
    enqueue(y * width + (width - 1))
  }

  while (head < tail) {
    const idx = queue[head++]
    const x = idx % width
    const y = (idx - x) / width

    if (x > 0) enqueue(idx - 1)
    if (x < width - 1) enqueue(idx + 1)
    if (y > 0) enqueue(idx - width)
    if (y < height - 1) enqueue(idx + width)
  }

  // 3. Detectar huecos cerrados de fondo (entre piernas, brazos y asas)
  // Un hueco cerrado de fondo tiene color casi idéntico al papel (dist <= holeThreshold)
  // y está ubicado en la mitad inferior (entre piernas) o en los laterales (entre brazos/asa y cuerpo).
  const holeVisited = new Uint8Array(totalPixels)
  const compPixels = new Int32Array(totalPixels)

  for (let y = Math.floor(height * 0.25); y < Math.floor(height * 0.96); y++) {
    for (let x = Math.floor(width * 0.08); x < Math.floor(width * 0.92); x++) {
      const startIdx = y * width + x
      if (isBg[startIdx] || holeVisited[startIdx] || isDarkInk(startIdx)) continue
      if (colorDist(startIdx) > holeThreshold) continue

      // Ignorar la zona central de la cara/ojos/espuma superior (x entre 32% y 68% y y entre 20% y 68%)
      const inFaceCore = x > width * 0.33 && x < width * 0.67 && y > height * 0.18 && y < height * 0.68
      if (inFaceCore) continue

      // BFS del componente candidato a hueco
      let cHead = 0,
        cTail = 0
      let touchesFaceCore = false
      let distSum = 0

      holeVisited[startIdx] = 1
      compPixels[cTail++] = startIdx

      while (cHead < cTail) {
        const curr = compPixels[cHead++]
        const cx = curr % width
        const cy = (curr - cx) / width
        distSum += colorDist(curr)

        if (cx > width * 0.34 && cx < width * 0.66 && cy > height * 0.2 && cy < height * 0.66) {
          touchesFaceCore = true
        }

        const neighbors = [curr - 1, curr + 1, curr - width, curr + width]
        for (const n of neighbors) {
          if (n < 0 || n >= totalPixels || holeVisited[n] || isBg[n] || isDarkInk(n)) continue
          if (colorDist(n) <= holeThreshold + 6) {
            holeVisited[n] = 1
            compPixels[cTail++] = n
          }
        }
      }

      const avgDist = distSum / cTail
      // Si el componente no invade la cara y su color promedio es muy cercano al papel (y tamaño razonable de hueco)
      if (!touchesFaceCore && cTail >= 80 && cTail <= totalPixels * 0.08 && avgDist <= holeThreshold) {
        for (let i = 0; i < cTail; i++) {
          isBg[compPixels[i]] = 1
        }
      }
    }
  }

  // 4. Eliminar islas pequeñas de manchas/motas del papel que quedaron flotando en medio del fondo transparente
  const fgVisited = new Uint8Array(totalPixels)
  for (let i = 0; i < totalPixels; i++) {
    if (isBg[i] || fgVisited[i]) continue

    let cHead = 0,
      cTail = 0
    let darkCount = 0
    fgVisited[i] = 1
    compPixels[cTail++] = i

    while (cHead < cTail) {
      const curr = compPixels[cHead++]
      if (isDarkInk(curr)) darkCount++
      const cx = curr % width
      const cy = (curr - cx) / width

      if (cx > 0 && !isBg[curr - 1] && !fgVisited[curr - 1]) {
        fgVisited[curr - 1] = 1
        compPixels[cTail++] = curr - 1
      }
      if (cx < width - 1 && !isBg[curr + 1] && !fgVisited[curr + 1]) {
        fgVisited[curr + 1] = 1
        compPixels[cTail++] = curr + 1
      }
      if (cy > 0 && !isBg[curr - width] && !fgVisited[curr - width]) {
        fgVisited[curr - width] = 1
        compPixels[cTail++] = curr - width
      }
      if (cy < height - 1 && !isBg[curr + width] && !fgVisited[curr + width]) {
        fgVisited[curr + width] = 1
        compPixels[cTail++] = curr + width
      }
    }

    // Si es una mancha de papel aislada (< 140 px y sin trazos de tinta negra fuerte)
    if (cTail < 140 && darkCount < 15) {
      for (let k = 0; k < cTail; k++) {
        isBg[compPixels[k]] = 1
      }
    }
  }

  // 5. Aplicar canal alfa con antialiasing suave en los bordes
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = y * width + x
      const d = idx * 4
      if (isBg[idx]) {
        rgba[d + 3] = 0
      } else {
        let touchesBg = false
        if (x > 0 && isBg[idx - 1]) touchesBg = true
        else if (x < width - 1 && isBg[idx + 1]) touchesBg = true
        else if (y > 0 && isBg[idx - width]) touchesBg = true
        else if (y < height - 1 && isBg[idx + width]) touchesBg = true

        if (touchesBg) {
          const dist = colorDist(idx)
          if (dist < threshold + softMargin) {
            const factor = Math.max(0.12, Math.min(1, (dist - threshold * 0.45) / (threshold * 0.55 + softMargin)))
            rgba[d + 3] = Math.round(255 * factor)
          }
        }
      }
    }
  }

  return rgba
}

/**
 * La escalera de la fachada tiene peldaños blancos generados sobre el mismo
 * papel que el fondo. Al no pertenecer a la estructura, se transparentan para
 * que el cielo del escenario continúe entre los escalones.
 */
function removeCafeteriaStairPaper(rgba, width, height) {
  const xStart = Math.floor(width * 0.055)
  const xEnd = Math.floor(width * 0.19)
  const yStart = Math.floor(height * 0.62)
  const yEnd = Math.floor(height * 0.88)

  for (let y = yStart; y < yEnd; y++) {
    for (let x = xStart; x < xEnd; x++) {
      const i = (y * width + x) * 4
      const r = rgba[i]
      const g = rgba[i + 1]
      const b = rgba[i + 2]
      const isPaperWhite = r > 228 && g > 228 && b > 220 && Math.max(r, g, b) - Math.min(r, g, b) < 28

      if (isPaperWhite) rgba[i + 3] = 0
    }
  }
}

/** El JPG original conserva una guía oscura sobre el borde del lienzo. */
function removeCafeteriaCanvasGuide(rgba, width, height) {
  const margin = 10
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (x >= margin && x < width - margin && y >= margin && y < height - margin) continue
      rgba[(y * width + x) * 4 + 3] = 0
    }
  }
}

/**
 * Encuentra el espacio libre (gap) entre los pies/sombra del personaje y el rótulo de texto inferior.
 */
async function findCropBottom(filePath) {
  const { data, info } = await sharp(filePath).raw().toBuffer({ resolveWithObject: true })
  const { width: w, height: h, channels: c } = info

  let gapStart = -1
  let bestGap = null

  const yStart = Math.floor(h * 0.62)
  const yEnd = Math.floor(h * 0.94)
  const xStart = Math.floor(w * 0.06)
  const xEnd = Math.floor(w * 0.94)

  for (let y = yStart; y < yEnd; y++) {
    let darkPixels = 0
    for (let x = xStart; x < xEnd; x++) {
      const i = (y * w + x) * c
      if (data[i] < 65 && data[i + 1] < 65 && data[i + 2] < 65) {
        darkPixels++
      }
    }
    if (darkPixels === 0) {
      if (gapStart === -1) gapStart = y
      const len = y - gapStart + 1
      if (y < Math.floor(h * 0.9) && (!bestGap || len > bestGap.len)) {
        bestGap = { start: gapStart, end: y, len }
      }
    } else {
      gapStart = -1
    }
  }

  return bestGap ? Math.min(bestGap.end - 4, Math.floor(h * 0.83)) : Math.floor(h * 0.81)
}

// ── 1. Procesar Mascotas / Ilustraciones (Toony, Don Espresso, Matchi, Granito) ──
await mkdir(ILLO_OUT_DIR, { recursive: true })
const illoFiles = (await readdir(ILLO_ORIG_DIR)).filter((f) => /\.(png|jpe?g|webp)$/i.test(f))

for (const file of illoFiles) {
  const srcPath = path.join(ILLO_ORIG_DIR, file)
  const baseName = path.parse(file).name
  const outPath = path.join(ILLO_OUT_DIR, `${baseName}.webp`)

  const { data, info } = await sharp(srcPath)
    .resize({ width: 820, withoutEnlargement: true })
    .raw()
    .toBuffer({ resolveWithObject: true })

  const rgba = removePaperBackground(data, info.width, info.height, info.channels, {
    threshold: 46,
    holeThreshold: 22,
    softMargin: 18,
  })

  if (baseName === 'cafeteria') {
    removeCafeteriaStairPaper(rgba, info.width, info.height)
    removeCafeteriaCanvasGuide(rgba, info.width, info.height)
  }

  const outInfo = await sharp(rgba, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .webp({ quality: 86, alphaQuality: 92, effort: 5 })
    .toFile(outPath)

  console.log(`✔ [mascota sin fondo] ${outPath} (${Math.round(outInfo.size / 1024)} KB)`)
}

// ── 2. Procesar Productos de la Carta (recorte de texto + fondo transparente) ──
await mkdir(PRODUCTOS_DIR, { recursive: true })
const prodFiles = (await readdir(PRODUCTOS_DIR)).filter((f) => /\.(png|jpe?g)$/i.test(f))

for (const file of prodFiles) {
  const srcPath = path.join(PRODUCTOS_DIR, file)
  const baseName = path.parse(file).name
  const outPath = path.join(PRODUCTOS_DIR, `${baseName}.webp`)

  const meta = await sharp(srcPath).metadata()
  const cropBottom = await findCropBottom(srcPath)
  const marginX = Math.floor(meta.width * 0.03)
  const marginTop = Math.floor(meta.height * 0.02)
  const extractWidth = meta.width - marginX * 2
  const extractHeight = Math.max(100, cropBottom - marginTop)

  const { data, info } = await sharp(srcPath)
    .extract({ left: marginX, top: marginTop, width: extractWidth, height: extractHeight })
    .resize({
      width: 720,
      height: 720,
      fit: 'contain',
      background: { r: 240, g: 227, b: 196, alpha: 1 },
      withoutEnlargement: true,
    })
    .raw()
    .toBuffer({ resolveWithObject: true })

  const rgba = removePaperBackground(data, info.width, info.height, info.channels, {
    threshold: 52,
    holeThreshold: 22,
    softMargin: 18,
  })

  const outInfo = await sharp(rgba, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .webp({ quality: 85, alphaQuality: 90, effort: 5 })
    .toFile(outPath)

  console.log(`✔ [producto sin fondo] ${outPath} (${Math.round(outInfo.size / 1024)} KB)`)
}
