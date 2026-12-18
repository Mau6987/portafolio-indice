import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { esIdioma, idiomas, textos } from '@/lib/contenido'
import '../globals.css'

const sitio = process.env.NEXT_PUBLIC_SITIO ?? 'https://portafolio-indice.vercel.app'

export const dynamicParams = false

export function generateStaticParams() {
  return idiomas.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  if (!esIdioma(lang)) return {}
  const { meta } = textos[lang]
  return {
    metadataBase: new URL(sitio),
    title: meta.titulo,
    description: meta.descripcion,
    alternates: { canonical: `/${lang}`, languages: { es: '/es', en: '/en' } },
    openGraph: {
      title: meta.titulo,
      description: meta.descripcion,
      url: `/${lang}`,
      siteName: 'Mauricio Arcani',
      locale: lang === 'es' ? 'es_BO' : 'en_US',
      type: 'profile',
      images: [{ url: '/mauricio.webp', width: 720, height: 720, alt: 'Mauricio Arcani' }],
    },
  }
}

export const viewport: Viewport = { themeColor: '#09090B' }

export default async function LayoutIdioma({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!esIdioma(lang)) notFound()
  return (
    <html lang={lang}>
      <body>{children}</body>
    </html>
  )
}
