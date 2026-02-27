export interface BlogPost {
  slug: string
  title: string
  date: string
  category: string
  excerpt: string
  content: string[]
  imageUrl?: string
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'gestion-ambiental-empresas',
    title: 'Gestion Ambiental: Clave para el Exito Empresarial Sostenible',
    date: '2024-06-20',
    category: 'Gestion Ambiental',
    imageUrl: '/blog-gestion-ambiental.png',
    excerpt: 'Maximiza tu impacto ambiental positivo con estrategias de gestion ambiental. Desde la reduccion de carbono hasta certificaciones ecologicas.',
    content: [
      'En un mundo cada vez mas consciente de la importancia de la preservacion del medio ambiente, los proyectos y negocios se encuentran bajo una creciente presion para demostrar su compromiso con la sostenibilidad.',
      'Las lineas de base ambiental son evaluaciones sistematicas del estado actual del entorno natural y humano en una ubicacion especifica. Estas evaluaciones proporcionan una comprension detallada de los recursos naturales presentes, los patrones de biodiversidad, la calidad del agua y del suelo.',
      'En un contexto empresarial, las lineas de base ambiental son esenciales para identificar riesgos ambientales y cumplir con los requisitos legales y regulatorios.',
      'En Terraquea, nos enorgullecemos de ofrecer servicios que se adaptan a las necesidades especificas de tu proyecto o negocio. Nuestro equipo de expertos cuenta con la experiencia para llevar a cabo evaluaciones exhaustivas.',
    ],
  },
  {
    slug: 'turismo-sostenible-miets',
    title: 'Turismo Sostenible: El Modelo MIETS para Transformar tu Negocio',
    date: '2024-06-01',
    category: 'Turismo Sostenible',
    imageUrl: '/blog-turismo-sostenible.jpg',
    excerpt: 'Transforma tu negocio turistico con el Modelo Integral de Experiencias Turisticas Sostenibles basado en 5 pilares.',
    content: [
      'El turismo sostenible ya no es una opcion, es una necesidad. Los viajeros de hoy buscan experiencias autenticas que respeten el medio ambiente y beneficien a las comunidades locales.',
      'El Modelo MIETS (Modelo Integral de Experiencias Turisticas Sostenibles) es nuestro framework propietario basado en 5 pilares fundamentales que permiten a empresarios y destinos turisticos integrar la sostenibilidad en cada aspecto de su operacion.',
      'Los 5 pilares del MIETS abarcan: responsabilidad ambiental, autenticidad cultural, experiencia del visitante, viabilidad economica y bienestar comunitario.',
      'Si eres empresario turistico o destino turistico, el MIETS te ayudara a atraer nuevos clientes con una oferta unica que combina sostenibilidad, autenticidad y experiencias memorables.',
    ],
  },
  {
    slug: 'soluciones-basadas-naturaleza',
    title: 'Soluciones Basadas en la Naturaleza: Innovacion Verde para Chile',
    date: '2024-06-01',
    category: 'Soluciones Naturales',
    imageUrl: '/blog-soluciones-naturaleza.jpg',
    excerpt: 'Descubre como las soluciones basadas en la naturaleza pueden impulsar tu organizacion hacia la sostenibilidad y el exito.',
    content: [
      'Las Soluciones basadas en la Naturaleza (SbN) son acciones para proteger, gestionar de manera sostenible y restaurar ecosistemas naturales o modificados, que abordan los desafios de la sociedad de manera efectiva y adaptativa.',
      'En Terraquea ofrecemos diversos proyectos SbN que dependiendo de nuestras evaluaciones previas sera el tipo a implementar. Algunas son: restauracion de ecosistemas, reforestacion, proyectos de creditos de carbono, gestion sostenible del agua y gestion de residuos.',
      'La taxonomia verde es un sistema de clasificacion que ayuda a las organizaciones a identificar y comunicar sus actividades ambientalmente sostenibles, facilitando la inversion verde y la transicion hacia una economia mas limpia.',
      'Con Terraquea, transformamos problematicas o desafios en oportunidades verdes para nuestros colaboradores.',
    ],
  },
]
