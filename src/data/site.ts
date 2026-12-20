/* ================================================================
   Contenido del sitio — edita aquí textos, enlaces y proyectos.
================================================================ */

export const SITE = {
  name: 'Yesid Casallas',
  role: 'Desarrollador FullStack',
  /** Título profesional. Se muestra en «Sobre mí» y en los datos para Google. */
  degree: 'Ingeniero de Sistemas',
  location: 'Bogotá, Colombia',
  description:
    'Portafolio de Yesid Casallas, ingeniero de sistemas y desarrollador FullStack en Bogotá. Aplicaciones web con React, Node.js, Next.js, Docker y bases de datos SQL/NoSQL.',
  /** Correo de contacto. Mientras sea null, la sección de contacto no lo muestra. */
  email: null as string | null,
  available: true,
} as const

export interface Social {
  label: string
  detail: string
  href: string
}

export const SOCIALS: Social[] = [
  { label: 'LinkedIn', detail: 'Profesional', href: 'https://www.linkedin.com/in/yesidcasallas/' },
  { label: 'GitHub', detail: 'Código', href: 'https://github.com/yesidcasallas/' },
  { label: 'X', detail: '@yesidcasallasx', href: 'https://x.com/yesidcasallasx' },
]

export const GITHUB_URL = 'https://github.com/yesidcasallas/'
export const LINKEDIN_URL = 'https://www.linkedin.com/in/yesidcasallas/'

export interface SkillGroup {
  category: string
  items: string[]
}

export const SKILLS: SkillGroup[] = [
  { category: 'Frontend', items: ['React', 'Next.js', 'Astro', 'TypeScript', 'CSS'] },
  { category: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'GraphQL', 'Python'] },
  { category: 'Datos', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis'] },
  { category: 'DevOps', items: ['Docker', 'Git', 'Linux', 'CI/CD'] },
]

export interface Project {
  /** También es la URL de su página si existe src/content/proyectos/<id>.md */
  id: string
  title: string
  kicker: string
  description: string
  /** Etiqueta corta destacada (estado o métrica). */
  highlight?: string
  tech: string[]
  /** Forma decorativa del panel visual. */
  motif: 'radar' | 'ledger' | 'map' | 'network' | 'studio' | 'gauge' | 'shield'
  repo?: string
  /** URL del proyecto en línea. Su botón dice «Ver proyecto» y se muestra en la página del proyecto. */
  demo?: string
}

/*
 * TODO (Yesid): completa tecnologías, enlaces y detalles reales de
 * imágenes con IA (redactados solo a partir del nombre).
 * El orden de esta lista es el orden en que se muestran.
 */
export const PROJECTS: Project[] = [
  {
    id: 'imagenes-ecommerce',
    title: 'Imágenes de producto con IA',
    kicker: 'IA generativa · E-commerce',
    description:
      'Generación de imágenes de producto para tiendas en línea: a partir de una foto base se crean fondos, escenas y variaciones listas para el catálogo, sin sesiones de fotografía.',
    tech: [],
    motif: 'studio',
  },
  {
    id: 'radar-ofertas',
    title: 'Radar de ofertas',
    kicker: 'Telecomunicaciones · Inteligencia competitiva',
    description:
      'Plataforma de inteligencia competitiva que recoge automáticamente las ofertas de unos 80 operadores de Colombia, como Claro, Movistar, Tigo, ETB, Somos y Liwa, en internet fijo y móvil para hogares, pymes y empresas, además de ofertas de ciberseguridad y cloud. Extractores en Python con arquitectura hexagonal las guardan en PostgreSQL, y una aplicación Next.js permite analizarlas, compararlas y exportarlas, con un agente de IA y acceso por roles.',
    highlight: '~80 operadores',
    tech: ['Next.js', 'Python', 'Arquitectura hexagonal', 'PostgreSQL', 'Docker', 'Power BI'],
    motif: 'radar',
  },
  {
    id: 'radicacion-ips',
    title: 'Radicación y auditoría para IPS',
    kicker: 'Salud · IA aplicada',
    description:
      'Plataforma para una IPS en Colombia que reúne las autorizaciones de las EPS, la asignación de profesionales y los soportes clínicos de cada atención. Los profesionales radican sus cuentas de cobro, una IA lee y valida los soportes en PDF, Facturación audita cada servicio y Contabilidad paga, cada rol con sus propios permisos.',
    highlight: 'En pruebas con usuarios reales',
    tech: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Redis', 'Claude API', 'Docker'],
    motif: 'ledger',
  },
  {
    id: 'geovisor',
    title: 'Geovisor de conflictividad socioambiental',
    kicker: 'Mapas · Gobierno',
    description:
      'Visor geográfico para una entidad del Gobierno de Colombia que muestra en un mapa y en un tablero los casos de conflictividad socioambiental y las alertas tempranas en minería, energía e hidrocarburos, sobre capas oficiales como títulos mineros, parques nacionales y territorios étnicos. Protege los datos personales desde el servidor y cumple WCAG 2.1 AA y los lineamientos GOV.CO.',
    highlight: '9 capas oficiales',
    tech: ['Next.js', 'TypeScript', 'MapLibre GL', 'zod', 'Playwright', 'Docker'],
    motif: 'map',
    demo: 'https://visor.yesidcasallas.com/',
  },
  {
    id: 'indice-gobernanza-ambiental',
    title: 'Índice de Gobernanza Ambiental',
    kicker: 'Datos · Gobierno',
    description:
      'Plataforma que mide, calcula y visualiza la gobernanza ambiental del sector minero-energético de Colombia con 51 indicadores agrupados en dimensiones. Un asistente guía la carga de los datos de cada año, el backend calcula cada indicador y el índice general, y los tableros públicos muestran su evolución año a año, con acceso por roles.',
    highlight: '51 indicadores',
    tech: ['Django', 'Django Ninja', 'React', 'TypeScript', 'PostgreSQL', 'ECharts', 'Docker'],
    motif: 'gauge',
  },
  {
    id: 'ciberfamilias',
    title: 'CiberFamilias',
    kicker: 'Educación · Ciberseguridad',
    description:
      'Plataforma gamificada para que estudiantes de grado 10.° y 11.° y sus familias aprendan ciberseguridad jugando: huella digital, phishing, malware, redes sociales y control parental. Cada lección termina en un juego que se califica en la base de datos, y los docentes ven en un panel el avance y los temas con más errores.',
    highlight: 'Aprender jugando',
    tech: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Valkey', 'Tailwind CSS', 'Docker'],
    motif: 'shield',
  },
  {
    id: 'deteccion-ia',
    title: 'Detección de cáncer de pulmón',
    kicker: 'Machine Learning · Visión',
    description:
      'Modelo CNN basado en ResNet-18, entrenado con imágenes de tomografía para clasificar tejido pulmonar como normal, benigno o maligno.',
    highlight: '91.4% de precisión',
    tech: ['Python', 'PyTorch', 'ResNet-18'],
    motif: 'network',
  },
]
