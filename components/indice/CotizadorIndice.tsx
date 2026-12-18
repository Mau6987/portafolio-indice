'use client'

import { useCotizador } from '@/components/useCotizador'
import { contacto, textos, type Idioma } from '@/lib/contenido'
import s from './indice.module.css'

export function CotizadorIndice({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma].cotizador
  const c = useCotizador(idioma)

  return (
    <section id="cotizar" className={`${s.seccion} ${s.cotizador}`} aria-labelledby="titulo-cotizar">
      <div className={s.cotizadorIntro}>
        <p className={s.etiqueta}>{t.etiqueta}</p>
        <h2 id="titulo-cotizar" className={s.tituloGrande}>
          {t.titulo}
        </h2>
        <p className={s.textoSuave}>{t.intro}</p>
        <p className={s.textoSuave}>
          {t.directo}
          <br />
          <a href={`mailto:${contacto.correo}`}>{contacto.correo}</a> · <a href={contacto.linkedin}>LinkedIn</a>
        </p>
      </div>

      <div className={s.asistente}>
        <div className={s.asistenteCabeza}>
          <p aria-live="polite">{c.textoPaso}</p>
          {c.puedeVolver && (
            <button type="button" className={s.botonTexto} onClick={c.volver}>
              ← {t.atras}
            </button>
          )}
        </div>
        <div className={s.barra} aria-hidden="true">
          <span style={{ transform: `scaleX(${c.progreso})` }} />
        </div>
        {c.estado.elegidas.length > 0 && (
          <ul className={s.elegidas} aria-label={idioma === 'es' ? 'Tus respuestas' : 'Your answers'}>
            {c.estado.elegidas.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        )}

        {!c.esFinal ? (
          <fieldset key={c.clavePaso} className={s.pregunta}>
            <legend className={s.preguntaTitulo}>{c.estado.pregunta}</legend>
            {c.estado.opciones.map((o, i) => (
              <button key={o.id} type="button" className={s.opcion} style={{ animationDelay: `${80 + i * 70}ms` }} onClick={() => c.elegir(o.id)}>
                <span className={s.opcionLetra}>{'ABCD'[i]}</span>
                <span className={s.opcionTexto}>
                  {o.texto}
                  {o.desc && <small>{o.desc}</small>}
                </span>
                <span aria-hidden="true" className={s.opcionFlecha}>
                  →
                </span>
              </button>
            ))}
          </fieldset>
        ) : (
          <div key={c.clavePaso} className={s.final}>
            <h3 className={s.preguntaTitulo}>{t.listo}</h3>
            <label htmlFor="nombre-indice" className={s.textoSuave}>
              {t.nombreEtiqueta}
            </label>
            <input id="nombre-indice" type="text" value={c.nombre} onChange={(e) => c.setNombre(e.target.value)} placeholder={t.nombrePlaceholder} autoComplete="name" className={s.campo} />
            <pre className={s.mensaje}>{c.mensaje}</pre>
            <div className={s.botones}>
              <a href={c.whatsapp} target="_blank" rel="noopener noreferrer" className={s.botonAcento}>
                {t.enviarWa} →
              </a>
              <a href={c.correo} className={s.botonLinea}>
                {t.enviarCorreo}
              </a>
              <button type="button" className={s.botonTexto} onClick={c.reiniciar}>
                {t.reiniciar}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
