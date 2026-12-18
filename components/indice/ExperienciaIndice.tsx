import { Revelar } from '@/components/Revelar'
import { textos, type Idioma } from '@/lib/contenido'
import s from './indice.module.css'

export function ExperienciaIndice({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma].trayectoria
  return (
    <section id="experiencia" className={s.seccion} aria-labelledby="titulo-experiencia">
      <h2 id="titulo-experiencia" className={s.etiqueta}>
        {t.titulo}
      </h2>
      <ol className={s.experiencia}>
        {t.items.map((h, i) => (
          <Revelar key={`${h.fecha}-${h.lugar}`} como="li" retraso={i * 70} className={s.hito}>
            <span className={s.hitoFecha}>{h.fecha}</span>
            <div>
              <h3 className={s.hitoTitulo}>{h.titulo}</h3>
              <p className={s.hitoLugar}>{h.lugar}</p>
            </div>
            {h.detalle && <p className={s.hitoDetalle}>{h.detalle}</p>}
          </Revelar>
        ))}
      </ol>
    </section>
  )
}
