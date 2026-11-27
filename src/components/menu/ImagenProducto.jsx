import { useState } from 'react'
import Mascota from '../marca/Mascota.jsx'

/**
 * Foto de producto con fallback ilustrado de Granito si la imagen no existe o falla al cargar.
 */
export default function ImagenProducto({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div className="grid h-full w-full place-items-center bg-cream p-3 text-center">
        <div className="flex flex-col items-center">
          <Mascota name="granito" animation="float" className="h-20 w-20 md:h-24 md:w-24" />
          <span className="font-hand text-lg leading-none text-roast">¡foto en camino!</span>
        </div>
        <span className="sr-only">{alt}</span>
      </div>
    )
  }

  return <img src={src} alt={alt} loading="lazy" decoding="async" className={className} onError={() => setFailed(true)} />
}
