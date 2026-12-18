import { notFound } from 'next/navigation'
import { PaginaIndice } from '@/components/indice/PaginaIndice'
import { esIdioma } from '@/lib/contenido'

export default async function Inicio({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!esIdioma(lang)) notFound()
  return <PaginaIndice idioma={lang} ruta="" />
}
