'use client'

import { useState } from 'react'
import type { Idioma } from '@/lib/contenido'
import { textos } from '@/lib/contenido'
import { construirMensaje, enlaceCorreo, enlaceWhatsApp, estadoDe, retroceder, type Respuestas } from '@/lib/cotizador'

export function useCotizador(idioma: Idioma) {
  const [respuestas, setRespuestas] = useState<Respuestas>({})
  const [nombre, setNombre] = useState('')
  // Cambia en cada paso para que React vuelva a montar la pregunta y se repita la animación de entrada.
  const [vuelta, setVuelta] = useState(0)

  const estado = estadoDe(idioma, respuestas)
  const esFinal = estado.actual === 'final'
  const mensaje = esFinal ? construirMensaje(idioma, respuestas, nombre) : ''
  const t = textos[idioma].cotizador

  return {
    estado,
    esFinal,
    nombre,
    setNombre,
    mensaje,
    clavePaso: `${estado.actual}-${vuelta}`,
    textoPaso: esFinal ? t.resumen : t.paso(estado.indice + 1, estado.total),
    progreso: esFinal ? 1 : estado.indice / estado.total,
    puedeVolver: estado.indice > 0,
    elegir(id: string) {
      if (estado.actual === 'final') return
      setRespuestas({ ...respuestas, [estado.actual]: id })
      setVuelta((v) => v + 1)
    },
    volver() {
      setRespuestas(retroceder(respuestas))
      setVuelta((v) => v + 1)
    },
    reiniciar() {
      setRespuestas({})
      setVuelta((v) => v + 1)
    },
    whatsapp: enlaceWhatsApp(mensaje),
    correo: enlaceCorreo(t.asuntoCorreo, mensaje),
  }
}
