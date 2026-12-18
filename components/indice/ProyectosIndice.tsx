'use client'

import { useState } from 'react'
import { Captura } from '@/components/Captura'
import { Revelar } from '@/components/Revelar'
import { textos, type Idioma, type Proyecto } from '@/lib/contenido'
import s from './indice.module.css'

function Detalle({ p, idioma }: { p: Proyecto; idioma: Idioma }) {
  const t = textos[idioma].proyectos
  return (
    <div className={s.detalle}>
      <p className={s.detalleCliente}>{p.cliente}</p>
      <p>{p.desc}</p>
      <p className={s.detalleStack}>{p.stack}</p>
      <p className={s.detalleLinks}>
        {p.demo && <a href={p.demo}>{t.demo} ↗</a>}
        {p.repo && <a href={p.repo}>{t.codigo} ↗</a>}
      </p>
    </div>
  )
}

export function ProyectosIndice({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma].proyectos
  const [activo, setActivo] = useState(0)
  const p = t.items[activo]

  return (
    <section id="proyectos" className={s.seccion} aria-labelledby="titulo-proyectos">
      <h2 id="titulo-proyectos" className={s.etiqueta}>
        {t.titulo} <span className={s.ayuda}>· {t.ayuda}</span>
      </h2>
      <div className={s.proyectos}>
        <ol className={s.lista}>
          {t.items.map((item, i) => (
            <Revelar key={item.id} como="li" retraso={i * 70}>
              <button
                type="button"
                className={s.fila}
                data-activa={i === activo}
                aria-pressed={i === activo}
                onMouseEnter={() => setActivo(i)}
                onFocus={() => setActivo(i)}
                onClick={() => setActivo(i)}
              >
                <span className={s.filaNum}>{String(i + 1).padStart(2, '0')}</span>
                <span className={s.filaNombre}>{item.nombre}</span>
                <span className={s.filaTipo}>{item.tipo}</span>
              </button>
              {i === activo && (
                <div className={s.detalleMovil}>
                  <Captura proyecto={item} className={s.captura} sizes="100vw" />
                  <Detalle p={item} idioma={idioma} />
                </div>
              )}
            </Revelar>
          ))}
        </ol>
        <div className={s.vista} aria-live="polite">
          <div key={p.id} className={s.vistaEntra}>
            <Captura proyecto={p} className={s.captura} sizes="(min-width: 900px) 40vw, 100vw" />
            <Detalle p={p} idioma={idioma} />
          </div>
        </div>
      </div>
    </section>
  )
}
