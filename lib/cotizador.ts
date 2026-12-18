import { contacto, type Idioma } from './contenido'

export type Clave = 'tipo' | 'sub' | 'cobro' | 'estado' | 'tiempo'
export type Respuestas = Partial<Record<Clave, string>>

/** [id, texto del botón, frase para el mensaje, descripción opcional] */
type Opcion = [string, string, string, string?]
type Grupo = { pregunta: string; opciones: Opcion[] }

type Preguntas = {
  tipo: Grupo
  sub: Record<string, Grupo>
  cobro: Grupo
  estado: Grupo
  tiempo: Grupo
}

const preguntas: Record<Idioma, Preguntas> = {
  es: {
    tipo: {
      pregunta: '¿Qué necesitas?',
      opciones: [
        ['web', 'Sistema web', 'un sistema web', 'Inventario, ventas, clientes o reportes en un solo lugar.'],
        ['tienda', 'Tienda online', 'una tienda online', 'Vende tus productos o servicios por internet.'],
        ['auto', 'Automatización o chatbot', '', 'Que las tareas repetitivas se hagan solas.'],
      ],
    },
    sub: {
      web: {
        pregunta: '¿Qué quieres controlar?',
        opciones: [
          ['inv', 'Inventario y ventas', 'para controlar inventario y ventas'],
          ['cli', 'Clientes y personal', 'para gestionar clientes y personal'],
          ['rep', 'Reportes y paneles', 'con reportes y paneles de control'],
          ['otro', 'Otra cosa', 'a la medida de mi negocio'],
        ],
      },
      tienda: {
        pregunta: '¿Qué vas a vender?',
        opciones: [
          ['fis', 'Productos físicos', 'para vender productos físicos'],
          ['serv', 'Servicios o reservas', 'para vender servicios o reservas'],
          ['dig', 'Productos digitales', 'para vender productos digitales'],
        ],
      },
      auto: {
        pregunta: '¿Qué quieres automatizar?',
        opciones: [
          ['bot', 'Un chatbot de WhatsApp', 'un chatbot de WhatsApp que atienda a mis clientes'],
          ['proc', 'Pedidos y procesos internos', 'automatizar pedidos y procesos internos'],
          ['int', 'Conectar mis sistemas', 'conectar mis sistemas para que trabajen juntos'],
        ],
      },
    },
    cobro: {
      pregunta: '¿Cómo quieres cobrar?',
      opciones: [
        ['qr', 'QR o transferencia', 'con cobro por QR o transferencia'],
        ['tarj', 'Tarjeta', 'con cobro con tarjeta'],
        ['ent', 'Contra entrega', 'con pago contra entrega'],
      ],
    },
    estado: {
      pregunta: '¿En qué punto estás?',
      opciones: [
        ['cero', 'Empiezo de cero', 'Empiezo de cero'],
        ['mejora', 'Ya tengo algo y quiero mejorarlo', 'Ya tengo algo que quiero mejorar'],
      ],
    },
    tiempo: {
      pregunta: '¿Para cuándo lo necesitas?',
      opciones: [
        ['ya', 'Lo antes posible', 'lo necesito lo antes posible'],
        ['mes', 'En 1 o 2 meses', 'lo necesito en 1 o 2 meses'],
        ['exp', 'Solo estoy explorando', 'por ahora estoy explorando opciones'],
      ],
    },
  },
  en: {
    tipo: {
      pregunta: 'What do you need?',
      opciones: [
        ['web', 'Web system', 'a web system', 'Inventory, sales, customers or reports in one place.'],
        ['tienda', 'Online store', 'an online store', 'Sell your products or services online.'],
        ['auto', 'Automation or chatbot', '', 'Let repetitive tasks run on their own.'],
      ],
    },
    sub: {
      web: {
        pregunta: 'What do you want to manage?',
        opciones: [
          ['inv', 'Inventory and sales', 'to manage inventory and sales'],
          ['cli', 'Customers and staff', 'to manage customers and staff'],
          ['rep', 'Reports and dashboards', 'with reports and dashboards'],
          ['otro', 'Something else', 'tailored to my business'],
        ],
      },
      tienda: {
        pregunta: 'What will you sell?',
        opciones: [
          ['fis', 'Physical products', 'to sell physical products'],
          ['serv', 'Services or bookings', 'to sell services or bookings'],
          ['dig', 'Digital products', 'to sell digital products'],
        ],
      },
      auto: {
        pregunta: 'What do you want to automate?',
        opciones: [
          ['bot', 'A WhatsApp chatbot', 'a WhatsApp chatbot that answers my customers'],
          ['proc', 'Orders and internal processes', 'to automate orders and internal processes'],
          ['int', 'Connect my systems', 'to connect my systems so they work together'],
        ],
      },
    },
    cobro: {
      pregunta: 'How do you want to get paid?',
      opciones: [
        ['qr', 'QR or bank transfer', 'with QR or bank transfer payments'],
        ['tarj', 'Card', 'with card payments'],
        ['ent', 'Cash on delivery', 'with cash on delivery'],
      ],
    },
    estado: {
      pregunta: 'Where are you starting from?',
      opciones: [
        ['cero', 'Starting from scratch', "I'm starting from scratch"],
        ['mejora', 'I have something to improve', 'I already have something I want to improve'],
      ],
    },
    tiempo: {
      pregunta: 'When do you need it?',
      opciones: [
        ['ya', 'As soon as possible', 'I need it as soon as possible'],
        ['mes', 'In 1 to 2 months', 'I need it within 1 to 2 months'],
        ['exp', 'Just exploring', "I'm just exploring options for now"],
      ],
    },
  },
}

export function pasosDe(r: Respuestas): Clave[] {
  return r.tipo === 'tienda' ? ['tipo', 'sub', 'cobro', 'estado', 'tiempo'] : ['tipo', 'sub', 'estado', 'tiempo']
}

function grupo(idioma: Idioma, clave: Clave, r: Respuestas): Grupo {
  const p = preguntas[idioma]
  if (clave === 'sub') return p.sub[r.tipo ?? 'web']
  return p[clave]
}

function elegida(idioma: Idioma, clave: Clave, r: Respuestas): Opcion | undefined {
  return grupo(idioma, clave, r).opciones.find((o) => o[0] === r[clave])
}

export type Estado = {
  actual: Clave | 'final'
  indice: number
  total: number
  pregunta: string
  opciones: { id: string; texto: string; desc?: string }[]
  elegidas: string[]
}

export function estadoDe(idioma: Idioma, r: Respuestas): Estado {
  const pasos = pasosDe(r)
  const actual = pasos.find((p) => !r[p]) ?? 'final'
  const indice = actual === 'final' ? pasos.length : pasos.indexOf(actual)
  const elegidas = pasos.filter((p) => r[p]).map((p) => elegida(idioma, p, r)?.[1] ?? '')
  if (actual === 'final') return { actual, indice, total: pasos.length, pregunta: '', opciones: [], elegidas }
  const g = grupo(idioma, actual, r)
  return {
    actual,
    indice,
    total: pasos.length,
    pregunta: g.pregunta,
    opciones: g.opciones.map(([id, texto, , desc]) => ({ id, texto, desc })),
    elegidas,
  }
}

/** Quita la última respuesta. Si se quita el tipo, también se borra lo que dependía de él. */
export function retroceder(r: Respuestas): Respuestas {
  const hechas = pasosDe(r).filter((p) => r[p])
  const ultima = hechas[hechas.length - 1]
  if (!ultima) return r
  if (ultima === 'tipo') return {}
  const siguiente = { ...r }
  delete siguiente[ultima]
  return siguiente
}

export function construirMensaje(idioma: Idioma, r: Respuestas, nombre = ''): string {
  const frase = (clave: Clave) => elegida(idioma, clave, r)?.[2] ?? ''
  const limpio = nombre.trim()
  const quiero = r.tipo === 'auto' ? frase('sub') : `${frase('tipo')} ${frase('sub')}`
  const cobro = r.tipo === 'tienda' ? `, ${frase('cobro')}` : ''
  if (idioma === 'en') {
    return [
      limpio ? `Hi Mauricio, I'm ${limpio}.` : 'Hi Mauricio.',
      `I'd like ${quiero}${cobro}.`,
      `${frase('estado')} and ${frase('tiempo')}.`,
      'Can we talk?',
    ].join('\n')
  }
  return [
    limpio ? `Hola Ing. Mauricio, soy ${limpio}.` : 'Hola Ing. Mauricio.',
    `Quiero ${quiero}${cobro}.`,
    `${frase('estado')} y ${frase('tiempo')}.`,
    '¿Podemos conversar?',
  ].join('\n')
}

export function enlaceWhatsApp(mensaje: string): string {
  return `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(mensaje)}`
}

export function enlaceCorreo(asunto: string, mensaje: string): string {
  return `mailto:${contacto.correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(mensaje)}`
}
