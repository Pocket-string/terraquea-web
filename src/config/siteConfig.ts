// ============================================================
// SITE CONFIG - Configuracion para Consultoras Ambientales
// ============================================================
// Para personalizar para un nuevo cliente:
// 1. Cambiar firmName, founderName, contact, services, team, testimonials
// 2. Agregar URLs de imagenes reales en los campos imageUrl
// 3. Ajustar theme.primaryColor si se desea otro color
// 4. Actualizar navigation.items con las rutas del proyecto
// 5. Deploy
// ============================================================

export interface ServiceItem {
  icon: 'leaf' | 'water' | 'fire' | 'recycle' | 'earth' | 'tree' | 'sun' | 'mountain' | 'clipboard' | 'eye' | 'custom'
  title: string
  slug: string
  shortDescription: string
  fullDescription: string
}

export interface TeamMember {
  name: string
  title: string
  bio: string
  specialties: string[]
  imageUrl?: string
  bookingSlug?: string
}

export interface Testimonial {
  name: string
  quote: string
  rating: number
  caseType?: string
}

export interface NavItem {
  label: string
  href: string
  children?: { label: string; href: string }[]
}

export interface SiteConfig {
  firmName: string
  firmSlogan: string
  firmDescription: string
  founderName: string
  founderTitle: string
  founderBio: string
  yearsExperience: number
  yearFounded: number

  contact: {
    phone: string
    phoneDisplay: string
    email: string
    address: string
    city: string
    country: string
    googleMapsEmbedUrl: string
    whatsappNumber?: string
    whatsappLink?: string
    officeHours: string
  }

  social: {
    facebook?: string
    instagram?: string
    linkedin?: string
    twitter?: string
  }

  navigation: {
    items: NavItem[]
  }

  hero: {
    headline: string
    subheadline: string
    ctaText: string
    ctaHref: string
    backgroundImageUrl?: string
  }

  values: Array<{
    icon: 'responsibility' | 'empathy' | 'teamwork' | 'collaboration' | 'transparency' | 'respect' | 'quality' | 'team' | 'experience' | 'confidential' | 'results'
    title: string
    description: string
  }>

  services: ServiceItem[]

  tabs: Array<{
    title: string
    content: string
  }>

  team: TeamMember[]

  testimonials: Testimonial[]

  booking: {
    enabled: boolean
    ctaText: string
    mainLawyerSlug?: string
  }

  seo: {
    siteTitle: string
    titleTemplate: string
    defaultDescription: string
    locale: string
    ogImageUrl?: string
  }

  legal: {
    privacyLastUpdated: string
    termsLastUpdated: string
  }

  theme?: {
    primaryColor?: string
    accentColor?: string
  }
}

// ============================================================
// CONFIGURACION: Terraquea Gestion - Consultoria Ambiental, Chile
// ============================================================

export const siteConfig: SiteConfig = {
  firmName: 'Terraquea Gestion',
  firmSlogan: 'Es Hora de Hacer el Cambio',
  firmDescription: 'Consultoria ambiental especializada en soluciones sostenibles en Chile y Latinoamerica. Ciencias ambientales, soluciones basadas en la naturaleza y turismo sostenible.',
  founderName: 'Equipo Terraquea',
  founderTitle: 'Consultoria Ambiental',
  founderBio: 'En Terraquea, nuestra mision es guiar a nuestros clientes hacia un futuro mas sostenible a traves de soluciones integrales que abarcan las ciencias ambientales y planetarias, soluciones basadas en la naturaleza y el turismo, para generar soluciones que contribuyan al medio ambiente. Nos enorgullecemos de ofrecer servicios de alta calidad que se adaptan a las necesidades especificas de cada mercado, teniendo siempre en mente los desafios planetarios. Con Terraquea, no solo avanzas hacia tus objetivos, sino que tambien contribuyes a la creacion de un mundo mas equilibrado y responsable.',
  yearsExperience: 5,
  yearFounded: 2020,

  contact: {
    phone: '+56949252695',
    phoneDisplay: '+569 4925 2695',
    email: 'Contacto@terraquea.cl',
    address: 'Provincia del Elqui',
    city: 'La Serena',
    country: 'Chile',
    googleMapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110763.4!2d-70.7!3d-29.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9691a6c7e1a4f4b1%3A0x4b1a6c7e1a4f4b1a!2sProvincia%20del%20Elqui%2C%20Coquimbo%2C%20Chile!5e0!3m2!1ses!2scl!4v1700000000000',
    whatsappNumber: '+56949252695',
    whatsappLink: 'https://wa.link/snf77f',
    officeHours: 'Lunes a Viernes, 9:00 a.m. a 6:00 p.m.',
  },

  social: {
    linkedin: 'https://www.linkedin.com/company/terraquea-consultores/',
  },

  navigation: {
    items: [
      { label: 'Inicio', href: '/' },
      {
        label: 'Servicios',
        href: '/servicios',
        children: [
          { label: 'Gestion Ambiental', href: '/servicios#gestion-ambiental' },
          { label: 'Soluciones Basadas en la Naturaleza', href: '/servicios#soluciones-naturaleza' },
          { label: 'Turismo Sostenible MIETS', href: '/servicios#miets' },
        ],
      },
      { label: 'Quienes Somos', href: '/quienes-somos' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contacto', href: '/contacto' },
    ],
  },

  hero: {
    headline: 'Es Hora de Hacer el Cambio',
    subheadline: 'Somos agentes de cambio en organizaciones, comunidades y personas para dejar un mundo mejor a futuras generaciones. Consultoria ambiental en Chile y Latinoamerica.',
    ctaText: 'Consulta de Cortesia',
    ctaHref: 'https://wa.link/snf77f',
  },

  values: [
    {
      icon: 'responsibility',
      title: 'Responsabilidad',
      description: 'Se manifiesta en el cumplimiento estricto de nuestros compromisos con clientes y el entorno ambiental.',
    },
    {
      icon: 'empathy',
      title: 'Empatia',
      description: 'Con las necesidades y expectativas de nuestros stakeholders. Nos ponemos en su lugar, entendemos sus dolores y desafios.',
    },
    {
      icon: 'teamwork',
      title: 'Trabajo Transdisciplinario',
      description: 'Consideramos al equipo mas importante que las individualidades. Somos colaborativos, donde todas las personas aportan siempre.',
    },
    {
      icon: 'collaboration',
      title: 'Colaboracion Constante',
      description: 'Entregamos seguimiento y apoyo en todo momento a nuestros aliados para que cumplan sus objetivos ambientales.',
    },
    {
      icon: 'transparency',
      title: 'Transparencia',
      description: 'En todos nuestros procesos, desde la toma de datos hasta la entrega de informacion completa en la ejecucion de servicios.',
    },
  ],

  services: [
    {
      icon: 'clipboard',
      title: 'Gestion, Cumplimiento y Seguimiento Ambiental',
      slug: 'gestion-ambiental',
      shortDescription: 'Maximiza tu impacto ambiental positivo. Desde estrategias de reduccion de carbono hasta certificaciones ecologicas, nuestro equipo te guiara hacia un futuro sostenible.',
      fullDescription: 'Realizamos analisis de requisitos normativos ambientales aplicables, reduciendo el riesgo del negocio. Servicios incluyen: Cumplimiento y seguimiento ambiental, ITO Ambiental, Lineas Base de componentes ambientales, y Deteccion de Incendios en Tiempo Real.',
    },
    {
      icon: 'leaf',
      title: 'Soluciones Basadas en la Naturaleza y Taxonomia Verde',
      slug: 'soluciones-naturaleza',
      shortDescription: 'Ofrecemos soluciones innovadoras basadas en la naturaleza para impulsar tu negocio hacia la sostenibilidad. Restauracion de ecosistemas, creditos de carbono y mas.',
      fullDescription: 'Proyectos SbN adaptados a cada necesidad: Restauracion de Ecosistemas y Reforestacion, Proyectos de Reduccion y Creditos de Carbono, Gestion Sostenible del Agua, Gestion de Residuos, y Educacion Ambiental y Participacion Comunitaria.',
    },
    {
      icon: 'mountain',
      title: 'Modelo Integral de Experiencias Turisticas Sostenibles (MIETS)',
      slug: 'miets',
      shortDescription: 'Transforma tu negocio turistico con nuestro modelo basado en 5 pilares. Combina sostenibilidad, autenticidad y experiencias memorables.',
      fullDescription: 'Si eres empresario turistico o destino turistico, atrae nuevos y antiguos clientes con una oferta unica. Nuestro modelo basado en 5 pilares te ayuda a destacar y prosperar en la industria turistica.',
    },
  ],

  tabs: [
    {
      title: 'Ciencias Ambientales',
      content: 'Nuestro equipo aplica las ciencias ambientales para evaluar, monitorear y gestionar los impactos de las actividades humanas en el entorno. Realizamos lineas base, estudios de impacto, cumplimiento normativo y seguimiento ambiental con metodologias comprobadas y un enfoque orientado a resultados sostenibles.',
    },
    {
      title: 'Soluciones Basadas en la Naturaleza',
      content: 'Implementamos soluciones que aprovechan los ecosistemas naturales para abordar desafios ambientales. Desde la restauracion de ecosistemas y reforestacion hasta proyectos de creditos de carbono y gestion sostenible del agua, transformamos problematicas en oportunidades verdes.',
    },
    {
      title: 'Turismo Sostenible',
      content: 'Con nuestro Modelo MIETS, ayudamos a empresarios y destinos turisticos a integrar la sostenibilidad en su oferta. Combinamos autenticidad, experiencias memorables y responsabilidad ambiental para crear un turismo que beneficie tanto al negocio como al planeta.',
    },
  ],

  team: [
    {
      name: 'Consultores Ambientales',
      title: 'Equipo de Gestion Ambiental',
      bio: 'Especialistas en cumplimiento normativo, ITO ambiental y lineas base de componentes ambientales. Con amplia experiencia en regulacion ambiental chilena y latinoamericana.',
      specialties: ['Gestion Ambiental', 'ITO Ambiental', 'Lineas Base'],
    },
    {
      name: 'Especialistas en SbN',
      title: 'Equipo de Soluciones Naturales',
      bio: 'Expertos en restauracion de ecosistemas, creditos de carbono y gestion sostenible de recursos naturales. Transformamos desafios ambientales en oportunidades verdes.',
      specialties: ['Restauracion', 'Creditos de Carbono', 'Gestion Hidrica'],
    },
    {
      name: 'Asesores MIETS',
      title: 'Equipo de Turismo Sostenible',
      bio: 'Profesionales dedicados a integrar la sostenibilidad en la industria turistica. Nuestro modelo de 5 pilares transforma destinos y negocios turisticos.',
      specialties: ['Turismo Sostenible', 'MIETS', 'Experiencias'],
    },
  ],

  // Testimonios de referencia - reemplazar con testimonios reales de clientes
  testimonials: [
    {
      name: 'Empresa Minera Regional',
      quote: 'Terraquea nos ayudo a cumplir con todos los requisitos ambientales de nuestro proyecto. Su equipo fue profesional y comprometido en cada etapa del proceso.',
      rating: 5,
      caseType: 'Gestion Ambiental',
    },
    {
      name: 'Operador Turistico del Elqui',
      quote: 'Gracias al modelo MIETS, pudimos transformar nuestra oferta turistica integrando sostenibilidad real. Nuestros visitantes valoran el cambio.',
      rating: 5,
      caseType: 'Turismo Sostenible',
    },
    {
      name: 'Municipalidad IV Region',
      quote: 'El programa de educacion ambiental comunitaria fue un exito. Terraquea logro involucrar a la comunidad de forma efectiva y participativa.',
      rating: 5,
      caseType: 'Educacion Ambiental',
    },
    {
      name: 'Agricola Valle del Elqui',
      quote: 'La gestion sostenible del agua que implemento Terraquea nos permitio optimizar nuestros recursos hidricos de manera responsable.',
      rating: 5,
      caseType: 'Gestion Hidrica',
    },
    {
      name: 'Proyecto Reforestacion Norte',
      quote: 'El proyecto de restauracion de ecosistemas supero nuestras expectativas. Terraquea combina conocimiento tecnico con verdadero compromiso ambiental.',
      rating: 5,
      caseType: 'Restauracion',
    },
  ],

  booking: {
    enabled: false,
    ctaText: 'Consulta de Cortesia',
  },

  seo: {
    siteTitle: 'Terraquea Gestion | Consultoria Ambiental en Chile',
    titleTemplate: '%s | Terraquea Gestion',
    defaultDescription: 'Consultoria ambiental especializada en gestion ambiental, soluciones basadas en la naturaleza y turismo sostenible en Chile y Latinoamerica. Consulta de cortesia.',
    locale: 'es_CL',
  },

  legal: {
    privacyLastUpdated: '2026-02-01',
    termsLastUpdated: '2026-02-01',
  },

  theme: {
    primaryColor: '#1B4332',
    accentColor: '#2D6A4F',
  },
}
