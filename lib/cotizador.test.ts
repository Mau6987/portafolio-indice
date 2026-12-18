import { describe, expect, it } from 'vitest'
import { construirMensaje, enlaceWhatsApp, estadoDe, retroceder } from './cotizador'

describe('cotizador', () => {
  it('arma el mensaje de un sistema web con nombre', () => {
    const r = { tipo: 'web', sub: 'inv', estado: 'cero', tiempo: 'mes' }
    expect(construirMensaje('es', r, '  Ana ')).toBe(
      'Hola Ing. Mauricio, soy Ana.\nQuiero un sistema web para controlar inventario y ventas.\nEmpiezo de cero y lo necesito en 1 o 2 meses.\n¿Podemos conversar?',
    )
  })

  it('la tienda pregunta cómo cobrar y lo incluye en el mensaje', () => {
    expect(estadoDe('es', { tipo: 'tienda', sub: 'fis' }).pregunta).toBe('¿Cómo quieres cobrar?')
    expect(estadoDe('es', { tipo: 'tienda' }).total).toBe(5)
    const r = { tipo: 'tienda', sub: 'fis', cobro: 'qr', estado: 'cero', tiempo: 'exp' }
    expect(construirMensaje('es', r)).toContain('Quiero una tienda online para vender productos físicos, con cobro por QR o transferencia.')
  })

  it('la automatización no repite el tipo en la frase', () => {
    const r = { tipo: 'auto', sub: 'bot', estado: 'mejora', tiempo: 'ya' }
    expect(construirMensaje('es', r)).toContain('Quiero un chatbot de WhatsApp que atienda a mis clientes.')
    expect(construirMensaje('en', { ...r, sub: 'proc' })).toContain("I'd like to automate orders and internal processes.")
  })

  it('arma el mensaje en inglés', () => {
    const r = { tipo: 'web', sub: 'rep', estado: 'cero', tiempo: 'ya' }
    expect(construirMensaje('en', r, 'Anna')).toBe(
      "Hi Mauricio, I'm Anna.\nI'd like a web system with reports and dashboards.\nI'm starting from scratch and I need it as soon as possible.\nCan we talk?",
    )
  })

  it('retroceder borra la última respuesta y al quitar el tipo borra todo', () => {
    expect(retroceder({ tipo: 'tienda', sub: 'fis', cobro: 'qr' })).toEqual({ tipo: 'tienda', sub: 'fis' })
    expect(retroceder({ tipo: 'web' })).toEqual({})
  })

  it('el estado final muestra todo lo elegido', () => {
    const e = estadoDe('es', { tipo: 'web', sub: 'cli', estado: 'cero', tiempo: 'mes' })
    expect(e.actual).toBe('final')
    expect(e.elegidas).toEqual(['Sistema web', 'Clientes y personal', 'Empiezo de cero', 'En 1 o 2 meses'])
  })

  it('el enlace de WhatsApp va al número correcto con el texto codificado', () => {
    expect(enlaceWhatsApp('Hola\nya')).toBe('https://wa.me/59171782708?text=Hola%0Aya')
  })
})
