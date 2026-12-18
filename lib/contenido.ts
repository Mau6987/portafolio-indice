export const idiomas = ['es', 'en'] as const
export type Idioma = (typeof idiomas)[number]

export function esIdioma(valor: string): valor is Idioma {
  return (idiomas as readonly string[]).includes(valor)
}

export const contacto = {
  whatsapp: '59171782708',
  correo: 'mau6987@gmail.com',
  github: 'https://github.com/Mau6987',
  linkedin: 'https://www.linkedin.com/in/mauricio-arcani-745353265',
  cv: '/cv.pdf',
}

export type Dato = { etiqueta: string; valor: string[] }

export type Servicio = { id: 'web' | 'tienda' | 'auto'; titulo: string; desc: string }

export type Proyecto = {
  id: string
  nombre: string
  tipo: string
  cliente: string
  desc: string
  problema: string
  solucion: string
  stack: string
  /** Lo que construí en el proyecto, en frases cortas. */
  aportes: string[]
  repo?: string
  demo?: string
  /** Ruta en /public, por ejemplo /proyectos/cuadra.webp. Sin imagen se muestra un panel con el nombre. */
  imagen?: string
}

export type Hito = { fecha: string; titulo: string; lugar: string; detalle?: string }

type Textos = {
  meta: { titulo: string; descripcion: string }
  trayectoria: { titulo: string; items: Hito[] }
  herramientas: { titulo: string; nota: string; grupos: { nombre: string; items: string[] }[] }
  certificados: { titulo: string; items: { titulo: string; emisor: string }[] }
  proceso: { titulo: string; sello: string; pasos: { titulo: string; desc: string }[] }
  expediente: {
    codigo: string
    actualizado: string
    firma: string
    aportes: string
    hoja: (n: number, total: number) => string
    anterior: string
    siguiente: string
    fin: string
  }
  nav: { perfil: string; servicios: string; proyectos: string; cotizar: string; cv: string; otroIdioma: string }
  perfil: {
    disponible: string
    nombre: string
    rol: string
    intro: string
    datos: Dato[]
    ficha: { titulo: string; sello: string; campos: Dato[] }
  }
  servicios: { titulo: string; subtitulo: string; items: Servicio[]; cotizarEsto: string }
  proyectos: { titulo: string; ayuda: string; codigo: string; demo: string; etiquetas: { cliente: string; problema: string; solucion: string; stack: string; expediente: string }; items: Proyecto[] }
  cotizador: {
    etiqueta: string
    titulo: string
    intro: string
    directo: string
    paso: (n: number, total: number) => string
    resumen: string
    atras: string
    listo: string
    nombreEtiqueta: string
    nombrePlaceholder: string
    enviarWa: string
    enviarCorreo: string
    reiniciar: string
    asuntoCorreo: string
  }
  pie: { derechos: string }
}

const proyectosEs: Proyecto[] = [
  {
    id: 'cuadra',
    nombre: 'Cuadra',
    tipo: 'App móvil + web',
    cliente: 'Producto propio',
    desc: 'Finanzas personales: registra gastos en segundos, incluso por voz, y mira cuánto puedes gastar hoy.',
    problema: 'Llevar las cuentas personales da pereza y casi nadie sabe cuánto puede gastar hoy.',
    solucion: 'App móvil y web para registrar gastos en segundos, incluso por voz, con un monto seguro para gastar cada día.',
    stack: 'Flutter · Next.js · FastAPI · PostgreSQL',
    aportes: ['App móvil en Flutter con Riverpod y go_router', 'Web en Next.js con cliente generado desde OpenAPI', 'API en FastAPI con módulos CQRS y RLS en PostgreSQL', 'Registro por voz y tareas en segundo plano con Celery'],
    repo: 'https://github.com/Mau6987/cuadra-app',
  },
  {
    id: 'visita360',
    nombre: 'Visita360',
    tipo: 'Panel web',
    cliente: 'Farmacéutica',
    desc: 'Supervisión de visitadores en ruta con GPS en vivo, turnos y alertas antifraude.',
    problema: 'Los supervisores no sabían si los visitadores cumplían sus rutas.',
    solucion: 'Panel con GPS en vivo, turnos, auditoría de visitas y alertas antifraude.',
    stack: 'React · NestJS · Leaflet · PostgreSQL',
    aportes: ['Mapa en vivo de los visitadores con Leaflet', 'KPIs, turnos, historial de rutas y auditoría de visitas', 'Alertas antifraude', 'API en NestJS sobre PostgreSQL'],
    repo: 'https://github.com/Mau6987/visita360',
  },
  {
    id: 'remate',
    nombre: 'Remate',
    tipo: 'Plataforma web',
    cliente: 'Selección de voleibol universitaria',
    desc: 'Entrenamientos y rendimiento de una selección de voleibol, con avisos en tiempo real.',
    problema: 'Los entrenamientos y el rendimiento se anotaban en papel y chats.',
    solucion: 'Plataforma con roles, gráficas de rendimiento y avisos en tiempo real.',
    stack: 'Next.js · Express · PostgreSQL · Pusher',
    aportes: ['Control de acceso por roles', 'Dashboards y gráficas de rendimiento', 'Notificaciones en tiempo real con Pusher', 'API con JWT e imágenes en Cloudinary'],
    repo: 'https://github.com/Mau6987/remate-front',
    demo: 'http://techvoleyunv.lat/',
  },
  {
    id: 'pedidos',
    nombre: 'Pedidos automáticos',
    tipo: 'Automatización',
    cliente: 'Cadena de farmacias',
    desc: 'Cada pedido nuevo dispara flujos en n8n, sin trabajo manual.',
    problema: 'Cada pedido necesitaba pasos manuales entre sistemas.',
    solucion: 'API que dispara flujos de n8n por webhook con cada pedido nuevo.',
    stack: 'NestJS · PostgREST · PostgreSQL · n8n',
    aportes: ['API en NestJS que expone PostgREST sobre PostgreSQL', 'Webhooks que disparan flujos de n8n', 'Autenticación con JWT', 'Despliegue con Docker'],
    repo: 'https://github.com/Mau6987/pharmacy-orders-automation',
  },
  {
    id: 'cobros',
    nombre: 'Cobros sin conexión',
    tipo: 'PWA',
    cliente: 'Distribuidora de agua',
    desc: 'Deudas y pagos que se registran aunque no haya internet.',
    problema: 'Los cobros en la calle se perdían cuando no había señal.',
    solucion: 'App que registra deudas y pagos sin internet y sincroniza después.',
    stack: 'Next.js · PWA · Workbox',
    aportes: ['PWA instalable que funciona sin conexión', 'Control de deudas y pagos por cliente', 'Gráficas y reportes en PDF'],
    repo: 'https://github.com/Mau6987/SISPINOS',
    demo: 'https://sispinos-wine.vercel.app/',
  },
]

const proyectosEn: Proyecto[] = [
  {
    ...proyectosEs[0],
    aportes: ["Flutter mobile app with Riverpod and go_router", "Next.js web app with a client generated from OpenAPI", "FastAPI API with CQRS modules and PostgreSQL RLS", "Voice logging and background jobs with Celery"],
    tipo: 'Mobile + web app',
    cliente: 'Own product',
    desc: 'Personal finance: log expenses in seconds, even by voice, and see how much you can spend today.',
    problema: 'Tracking personal finances is tedious and few people know how much they can spend today.',
    solucion: 'Mobile and web app to log expenses in seconds, even by voice, with a safe-to-spend amount for each day.',
  },
  {
    ...proyectosEs[1],
    aportes: ["Live map of field reps with Leaflet", "KPIs, shifts, route history and visit audits", "Anti-fraud alerts", "NestJS API on PostgreSQL"],
    tipo: 'Web dashboard',
    cliente: 'Pharmaceutical company',
    desc: 'Field rep supervision with live GPS, shifts and anti-fraud alerts.',
    problema: 'Supervisors could not tell whether field reps were completing their routes.',
    solucion: 'Dashboard with live GPS, shifts, visit audits and anti-fraud alerts.',
  },
  {
    ...proyectosEs[2],
    aportes: ["Role-based access control", "Performance dashboards and charts", "Real-time notifications with Pusher", "JWT API with images on Cloudinary"],
    tipo: 'Web platform',
    cliente: 'University volleyball team',
    desc: 'Training and player performance for a volleyball team, with real-time notifications.',
    problema: 'Training sessions and performance were tracked on paper and in chats.',
    solucion: 'Platform with roles, performance charts and real-time notifications.',
  },
  {
    ...proyectosEs[3],
    aportes: ["NestJS API exposing PostgREST on PostgreSQL", "Webhooks that trigger n8n workflows", "JWT authentication", "Docker deployment"],
    nombre: 'Automated orders',
    tipo: 'Automation',
    cliente: 'Pharmacy chain',
    desc: 'Every new order triggers n8n workflows, with no manual work.',
    problema: 'Every order required manual steps across systems.',
    solucion: 'API that triggers n8n workflows through webhooks on every new order.',
  },
  {
    ...proyectosEs[4],
    aportes: ["Installable PWA that works offline", "Debt and payment tracking per customer", "Charts and PDF reports"],
    nombre: 'Offline payments',
    cliente: 'Water distributor',
    desc: 'Debts and payments recorded even without an internet connection.',
    problema: 'Street collections were lost whenever there was no signal.',
    solucion: 'App that records debts and payments offline and syncs later.',
  },
]

export const textos: Record<Idioma, Textos> = {
  es: {
    meta: {
      titulo: 'Mauricio Arcani · Ingeniero de sistemas y desarrollador full stack',
      descripcion: 'Sistemas web, tiendas online, apps móviles y automatizaciones de punta a punta. Cochabamba, Bolivia · trabajo remoto.',
    },
    trayectoria: {
      titulo: 'Historial',
      items: [
        { fecha: 'Actual', titulo: 'Cuadra, producto propio', lugar: 'App móvil, web y API', detalle: 'Diseño y desarrollo de punta a punta de una app de finanzas personales.' },
        { fecha: '2025 – actual', titulo: 'Diplomado en Desarrollo Web Full Stack', lugar: 'Posgrado Univalle' },
        { fecha: 'Proyectos', titulo: 'Sistemas para clientes', lugar: 'Bolivia', detalle: 'Una farmacéutica, una cadena de farmacias, una distribuidora de agua y una selección de voleibol universitaria.' },
        { fecha: '2020 – 2025', titulo: 'Licenciatura en Ingeniería de Sistemas', lugar: 'Escuela Militar de Ingeniería (EMI)' },
        { fecha: 'Pasantía', titulo: 'UTIC-EMI', lugar: 'Cochabamba', detalle: 'Mantenimiento de equipos e infraestructura de redes.' },
        { fecha: 'Voluntariado', titulo: 'Organización Mano a Mano', lugar: 'Cochabamba', detalle: 'Mantenimiento de computadoras y apoyo en el control de inventario.' },
      ],
    },
    herramientas: {
      titulo: 'Inventario de herramientas',
      nota: 'Lo que uso para construir y poner en marcha cada proyecto.',
      grupos: [
        { nombre: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'TanStack'] },
        { nombre: 'Backend', items: ['Node.js', 'NestJS', 'Express', 'FastAPI'] },
        { nombre: 'Móvil', items: ['Flutter', 'React Native'] },
        { nombre: 'Datos', items: ['PostgreSQL', 'MongoDB', 'Redis', 'Prisma'] },
        { nombre: 'Infraestructura', items: ['Docker', 'GitHub Actions', 'Vercel', 'AWS'] },
        { nombre: 'Automatización', items: ['n8n', 'Webhooks', 'Pusher'] },
      ],
    },
    certificados: {
      titulo: 'Certificados',
      items: [
        { titulo: 'Fundamentos de Docker', emisor: 'Posgrado, Universidad Privada del Alto' },
        { titulo: 'Reparación y mantenimiento de computadoras y laptops', emisor: 'Posgrado, Escuela Militar de Ingeniería' },
      ],
    },
    proceso: {
      titulo: 'Procedimiento',
      sello: 'Hecho',
      pasos: [
        { titulo: 'Conversamos', desc: 'Entiendo tu negocio y qué problema quieres resolver.' },
        { titulo: 'Diseño', desc: 'Te muestro cómo se verá antes de escribir código.' },
        { titulo: 'Construyo', desc: 'Avances que puedes ver y probar durante el desarrollo.' },
        { titulo: 'Entrego', desc: 'Lo publico, te enseño a usarlo y te acompaño después.' },
      ],
    },
    expediente: {
      codigo: 'Código MA-2026-001',
      actualizado: 'Actualizado: diciembre 2026',
      firma: 'Firma',
      aportes: 'Lo que construí',
      hoja: (n, total) => `Hoja ${n} de ${total}`,
      anterior: 'Anterior',
      siguiente: 'Siguiente',
      fin: 'Fin del expediente',
    },
    nav: { perfil: 'Perfil', servicios: 'Servicios', proyectos: 'Proyectos', cotizar: 'Cotizar proyecto', cv: 'Descargar CV', otroIdioma: 'EN' },
    perfil: {
      disponible: 'Disponible para proyectos remotos',
      nombre: 'Mauricio Arcani',
      rol: 'Ingeniero de sistemas y desarrollador full stack',
      intro: 'Me encargo del producto completo: modelo de datos, API, interfaz web y móvil, y puesta en marcha. Hablas directo conmigo, sin intermediarios.',
      datos: [
        { etiqueta: 'Rol', valor: ['Ingeniero de sistemas', 'Desarrollador full stack'] },
        { etiqueta: 'Formación', valor: ['Ingeniería de Sistemas, EMI', 'Diplomado Full Stack, Univalle'] },
        { etiqueta: 'Base', valor: ['Cochabamba, Bolivia (GMT-4)', 'Trabajo remoto'] },
        { etiqueta: 'Idiomas', valor: ['Español nativo', 'Inglés intermedio'] },
      ],
      ficha: {
        titulo: 'Ficha personal · N° 001',
        sello: 'Disponible',
        campos: [
          { etiqueta: 'Profesión', valor: ['Ingeniero de sistemas'] },
          { etiqueta: 'Rol', valor: ['Desarrollador full stack: web, móvil, APIs y automatización'] },
          { etiqueta: 'Formación', valor: ['Ingeniería de Sistemas, EMI · Diplomado Full Stack, Univalle'] },
          { etiqueta: 'Experiencia', valor: ['Pasantía en UTIC-EMI · proyectos para clientes reales'] },
          { etiqueta: 'Base', valor: ['Cochabamba, Bolivia (GMT-4) · trabajo remoto'] },
          { etiqueta: 'Idiomas', valor: ['Español nativo · Inglés intermedio'] },
        ],
      },
    },
    servicios: {
      titulo: 'Lo que hago',
      subtitulo: 'Tres formas de ayudarte',
      cotizarEsto: 'Cotizar esto',
      items: [
        { id: 'web', titulo: 'Sistemas web', desc: 'Inventario, ventas, clientes y reportes en un panel a tu medida.' },
        { id: 'tienda', titulo: 'Tiendas online', desc: 'Catálogo, carrito, pedidos y cobros por QR o tarjeta.' },
        { id: 'auto', titulo: 'Automatización', desc: 'Chatbots de WhatsApp y flujos con n8n que trabajan solos.' },
      ],
    },
    proyectos: {
      titulo: 'Proyectos',
      ayuda: 'Pasa el cursor o toca un proyecto',
      codigo: 'Código',
      demo: 'Ver en vivo',
      etiquetas: { cliente: 'Cliente', problema: 'Problema', solucion: 'Solución', stack: 'Stack', expediente: 'Expediente N°' },
      items: proyectosEs,
    },
    cotizador: {
      etiqueta: 'Cotizador',
      titulo: 'Cuéntame qué necesitas',
      intro: 'Elige unas opciones y te preparo un mensaje listo para enviarme por WhatsApp. Sin formularios largos.',
      directo: '¿Prefieres escribir directo?',
      paso: (n, total) => `Paso ${n} de ${total}`,
      resumen: 'Resumen',
      atras: 'Atrás',
      listo: 'Listo. Este es tu mensaje',
      nombreEtiqueta: 'Tu nombre (opcional)',
      nombrePlaceholder: 'Ej. Ana Rojas',
      enviarWa: 'Enviar por WhatsApp',
      enviarCorreo: 'Enviar por correo',
      reiniciar: 'Empezar de nuevo',
      asuntoCorreo: 'Quiero cotizar un proyecto',
    },
    pie: { derechos: 'Mauricio Arcani · Ingeniero de sistemas' },
  },
  en: {
    meta: {
      titulo: 'Mauricio Arcani · Systems engineer and full stack developer',
      descripcion: 'End-to-end web systems, online stores, mobile apps and automations. Cochabamba, Bolivia · remote work.',
    },
    trayectoria: {
      titulo: 'Track record',
      items: [
        { fecha: 'Current', titulo: 'Cuadra, own product', lugar: 'Mobile app, web and API', detalle: 'End-to-end design and development of a personal finance app.' },
        { fecha: '2025 – present', titulo: 'Full Stack Web Development Diploma', lugar: 'Univalle (postgraduate)' },
        { fecha: 'Projects', titulo: 'Systems for clients', lugar: 'Bolivia', detalle: 'A pharmaceutical company, a pharmacy chain, a water distributor and a university volleyball team.' },
        { fecha: '2020 – 2025', titulo: "Bachelor's in Systems Engineering", lugar: 'Escuela Militar de Ingeniería (EMI)' },
        { fecha: 'Internship', titulo: 'UTIC-EMI', lugar: 'Cochabamba', detalle: 'Hardware maintenance and network infrastructure.' },
        { fecha: 'Volunteering', titulo: 'Mano a Mano organization', lugar: 'Cochabamba', detalle: 'Computer maintenance and inventory control support.' },
      ],
    },
    herramientas: {
      titulo: 'Tool inventory',
      nota: 'What I use to build and launch each project.',
      grupos: [
        { nombre: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'TanStack'] },
        { nombre: 'Backend', items: ['Node.js', 'NestJS', 'Express', 'FastAPI'] },
        { nombre: 'Mobile', items: ['Flutter', 'React Native'] },
        { nombre: 'Data', items: ['PostgreSQL', 'MongoDB', 'Redis', 'Prisma'] },
        { nombre: 'Infrastructure', items: ['Docker', 'GitHub Actions', 'Vercel', 'AWS'] },
        { nombre: 'Automation', items: ['n8n', 'Webhooks', 'Pusher'] },
      ],
    },
    certificados: {
      titulo: 'Certificates',
      items: [
        { titulo: 'Docker Fundamentals', emisor: 'Postgraduate, Universidad Privada del Alto' },
        { titulo: 'Computer and Laptop Repair and Maintenance', emisor: 'Postgraduate, Escuela Militar de Ingeniería' },
      ],
    },
    proceso: {
      titulo: 'Procedure',
      sello: 'Done',
      pasos: [
        { titulo: 'We talk', desc: 'I learn about your business and the problem you want to solve.' },
        { titulo: 'Design', desc: 'I show you how it will look before writing any code.' },
        { titulo: 'Build', desc: 'Progress you can see and try during development.' },
        { titulo: 'Deliver', desc: 'I launch it, teach you how to use it and support you afterwards.' },
      ],
    },
    expediente: {
      codigo: 'Code MA-2026-001',
      actualizado: 'Updated: December 2026',
      firma: 'Signature',
      aportes: 'What I built',
      hoja: (n, total) => `Sheet ${n} of ${total}`,
      anterior: 'Previous',
      siguiente: 'Next',
      fin: 'End of file',
    },
    nav: { perfil: 'Profile', servicios: 'Services', proyectos: 'Projects', cotizar: 'Get a quote', cv: 'Download CV', otroIdioma: 'ES' },
    perfil: {
      disponible: 'Available for remote projects',
      nombre: 'Mauricio Arcani',
      rol: 'Systems engineer and full stack developer',
      intro: 'I build the whole product: data model, API, web and mobile interface, and launch. You work directly with me, no middlemen.',
      datos: [
        { etiqueta: 'Role', valor: ['Systems engineer', 'Full stack developer'] },
        { etiqueta: 'Education', valor: ['Systems Engineering, EMI', 'Full Stack Diploma, Univalle'] },
        { etiqueta: 'Based in', valor: ['Cochabamba, Bolivia (GMT-4)', 'Remote work'] },
        { etiqueta: 'Languages', valor: ['Spanish (native)', 'English (intermediate)'] },
      ],
      ficha: {
        titulo: 'Personal file · No. 001',
        sello: 'Available',
        campos: [
          { etiqueta: 'Profession', valor: ['Systems engineer'] },
          { etiqueta: 'Role', valor: ['Full stack developer: web, mobile, APIs and automation'] },
          { etiqueta: 'Education', valor: ['Systems Engineering, EMI · Full Stack Diploma, Univalle'] },
          { etiqueta: 'Experience', valor: ['Internship at UTIC-EMI · projects for real clients'] },
          { etiqueta: 'Based in', valor: ['Cochabamba, Bolivia (GMT-4) · remote work'] },
          { etiqueta: 'Languages', valor: ['Spanish (native) · English (intermediate)'] },
        ],
      },
    },
    servicios: {
      titulo: 'What I do',
      subtitulo: 'Three ways I can help',
      cotizarEsto: 'Get a quote',
      items: [
        { id: 'web', titulo: 'Web systems', desc: 'Inventory, sales, customers and reports in a dashboard built for you.' },
        { id: 'tienda', titulo: 'Online stores', desc: 'Catalog, cart, orders and payments by QR or card.' },
        { id: 'auto', titulo: 'Automation', desc: 'WhatsApp chatbots and n8n workflows that run on their own.' },
      ],
    },
    proyectos: {
      titulo: 'Projects',
      ayuda: 'Hover or tap a project',
      codigo: 'Code',
      demo: 'Live site',
      etiquetas: { cliente: 'Client', problema: 'Problem', solucion: 'Solution', stack: 'Stack', expediente: 'File No.' },
      items: proyectosEn,
    },
    cotizador: {
      etiqueta: 'Quote',
      titulo: 'Tell me what you need',
      intro: 'Pick a few options and I will prepare a message ready to send me on WhatsApp. No long forms.',
      directo: 'Prefer to write directly?',
      paso: (n, total) => `Step ${n} of ${total}`,
      resumen: 'Summary',
      atras: 'Back',
      listo: 'Done. Here is your message',
      nombreEtiqueta: 'Your name (optional)',
      nombrePlaceholder: 'e.g. Anna Smith',
      enviarWa: 'Send on WhatsApp',
      enviarCorreo: 'Send by email',
      reiniciar: 'Start over',
      asuntoCorreo: 'Project quote request',
    },
    pie: { derechos: 'Mauricio Arcani · Systems engineer' },
  },
}
