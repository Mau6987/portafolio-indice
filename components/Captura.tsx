import Image from 'next/image'
import type { Proyecto } from '@/lib/contenido'

/** Captura del proyecto. Mientras no haya imagen en /public/proyectos, muestra un panel con el nombre. */
export function Captura({ proyecto, className, sizes }: { proyecto: Proyecto; className?: string; sizes: string }) {
  if (proyecto.imagen) {
    return (
      <div className={className} style={{ position: 'relative' }}>
        <Image src={proyecto.imagen} alt={`Captura de ${proyecto.nombre}`} fill sizes={sizes} style={{ objectFit: 'cover' }} />
      </div>
    )
  }
  return (
    <div className={className} data-sin-imagen="" aria-hidden="true">
      <span>{proyecto.nombre}</span>
      <small>{proyecto.stack}</small>
    </div>
  )
}
