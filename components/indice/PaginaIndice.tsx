import Image from 'next/image'
import { Revelar } from '@/components/Revelar'
import { contacto, textos, type Idioma } from '@/lib/contenido'
import { CotizadorIndice } from './CotizadorIndice'
import { ExperienciaIndice } from './ExperienciaIndice'
import { display, mono, texto } from './fuentes'
import { ProyectosIndice } from './ProyectosIndice'
import s from './indice.module.css'

export function PaginaIndice({ idioma, ruta }: { idioma: Idioma; ruta: string }) {
  const t = textos[idioma]
  const otro = idioma === 'es' ? 'en' : 'es'

  return (
    <div className={`${s.pagina} ${display.variable} ${texto.variable} ${mono.variable}`}>
      <header className={s.cabecera}>
        <a href="#perfil" className={s.marca}>
          Mauricio Arcani<span className={s.punto} aria-hidden="true" />
        </a>
        <nav aria-label={idioma === 'es' ? 'Principal' : 'Main'} className={s.nav}>
          <a href="#servicios">{t.nav.servicios}</a>
          <a href="#proyectos">{t.nav.proyectos}</a>
          <a href="#experiencia">{t.trayectoria.titulo}</a>
          <a href={`/${otro}${ruta}`} hrefLang={otro} lang={otro} className={s.idioma}>
            {t.nav.otroIdioma}
          </a>
          <a href="#cotizar" className={s.botonAcento}>
            {t.nav.cotizar}
          </a>
        </nav>
      </header>

      <main>
        <section id="perfil" className={s.perfil}>
          <div className={s.perfilCabeza}>
            <div className={`${s.foto} ${s.entra}`}>
              <Image src="/mauricio.webp" alt={t.perfil.nombre} width={168} height={168} priority />
            </div>
            <div className={s.perfilNombre}>
              <p className={`${s.disponible} ${s.entra}`} style={{ animationDelay: '80ms' }}>
                <span className={s.pulso} aria-hidden="true" />
                {t.perfil.disponible}
              </p>
              <h1 className={`${s.nombre} ${s.entra}`} style={{ animationDelay: '160ms' }}>
                {t.perfil.nombre}
              </h1>
            </div>
          </div>
          <dl className={s.datos}>
            {t.perfil.datos.map((d, i) => (
              <div key={d.etiqueta} className={s.entra} style={{ animationDelay: `${300 + i * 80}ms` }}>
                <dt>{d.etiqueta}</dt>
                {d.valor.map((v) => (
                  <dd key={v}>{v}</dd>
                ))}
              </div>
            ))}
          </dl>
          <div className={`${s.perfilPie} ${s.entra}`} style={{ animationDelay: '640ms' }}>
            <p>{t.perfil.intro}</p>
            <div className={s.botones}>
              <a href={contacto.cv} download="CV_Mauricio_Arcani.pdf" className={s.botonAcento}>
                {t.nav.cv}
              </a>
              <a href="#cotizar" className={s.botonLinea}>
                {t.nav.cotizar}
              </a>
            </div>
          </div>
        </section>

        <section id="servicios" className={s.seccion} aria-labelledby="titulo-servicios">
          <h2 id="titulo-servicios" className={s.etiqueta}>
            {t.servicios.titulo}
          </h2>
          <ul className={s.servicios}>
            {t.servicios.items.map((sv, i) => (
              <Revelar key={sv.id} como="li" retraso={i * 90}>
                <a href="#cotizar" className={s.servicio}>
                  <span className={s.servicioTitulo}>
                    {sv.titulo}
                    <sup>{String(i + 1).padStart(2, '0')}</sup>
                  </span>
                  <span className={s.servicioDesc}>{sv.desc}</span>
                </a>
              </Revelar>
            ))}
          </ul>
        </section>

        <ProyectosIndice idioma={idioma} />

        <ExperienciaIndice idioma={idioma} />

        <CotizadorIndice idioma={idioma} />
      </main>

      <footer className={s.pie}>
        <p>
          © {new Date().getFullYear()} {t.pie.derechos}
        </p>
        <div>
          <a href={contacto.github}>GitHub</a>
          <a href={contacto.linkedin}>LinkedIn</a>
          <a href={`https://wa.me/${contacto.whatsapp}`}>WhatsApp</a>
        </div>
      </footer>
    </div>
  )
}
