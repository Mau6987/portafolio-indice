'use client'

import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react'

type Fase = 'visible' | 'oculto' | 'entrando'

/**
 * Hace aparecer el contenido al llegar a él con el scroll.
 * El HTML del servidor llega visible, así que sin JavaScript no se esconde nada;
 * solo se oculta lo que está por debajo de la pantalla al cargar.
 */
export function Revelar({ children, como: Etiqueta = 'div', className, retraso = 0 }: { children: ReactNode; como?: ElementType; className?: string; retraso?: number }) {
  const ref = useRef<HTMLElement>(null)
  const [fase, setFase] = useState<Fase>('visible')

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return
    setFase('oculto')
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setFase('entrando')
          observador.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    observador.observe(el)
    return () => observador.disconnect()
  }, [])

  return (
    <Etiqueta ref={ref} className={className} data-revelar={fase} style={{ transitionDelay: `${retraso}ms` }}>
      {children}
    </Etiqueta>
  )
}
