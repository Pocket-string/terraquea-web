export interface ServiceDetail {
  slug: string
  title: string
  category: string
  heroDescription: string
  content: string[]
  features?: string[]
  relatedSlugs: string[]
}

export const serviceDetails: ServiceDetail[] = [
  // === GESTION AMBIENTAL (main) ===
  {
    slug: 'gestion-ambiental',
    title: 'Gestion, Cumplimiento y Seguimiento Ambiental',
    category: 'Gestion Ambiental',
    heroDescription:
      'Maximiza tu impacto ambiental positivo con nuestra experiencia en gestion ambiental. Desde estrategias de reduccion de carbono hasta certificaciones ecologicas.',
    content: [
      'Realizamos el analisis de requisitos normativos ambientales aplicables a nuestros clientes, ya sea a nivel organizacional como de proyectos de inversion, para reducir el riesgo del negocio y facilitar el exito de estos.',
      'Aplicamos las medidas de cumplimiento de instrumentos ambientales aplicables, monitoreando en oficinas, faenas o en terreno y ajustando las actividades a cada necesidad de nuestros colaboradores.',
      'Somos especialistas en cumplimiento de RCA y ejecutar CAV, realizando estos compromisos alineados con los requisitos de los organismos con competencia ambiental.',
    ],
    features: [
      'Cumplimiento y seguimiento ambiental',
      'ITO Ambiental',
      'Lineas Base de componentes ambientales',
      'Deteccion de Incendios en Tiempo Real',
    ],
    relatedSlugs: ['cumplimiento-ambiental', 'ito-ambiental', 'lineas-base', 'deteccion-incendios'],
  },
  {
    slug: 'cumplimiento-ambiental',
    title: 'Cumplimiento y Seguimiento Ambiental',
    category: 'Gestion Ambiental',
    heroDescription:
      'Aseguramos el cumplimiento de todos los requisitos normativos ambientales de tu organizacion o proyecto.',
    content: [
      'Realizamos el analisis de requisitos normativos ambientales aplicables a nuestros clientes, ya sea a nivel organizacional como de proyectos de inversion, para reducir el riesgo del negocio y facilitar el exito.',
      'Aplicamos las medidas de cumplimiento de instrumentos ambientales aplicables, monitoreando en oficinas, faenas o en terreno y ajustando las actividades a cada necesidad de nuestros colaboradores, llevandolos no solamente al cabal cumplimiento y seguimiento de sus obligaciones sino que apoyamos en su transformacion a procesos mas sostenibles.',
      'Somos especialistas en cumplimiento de RCA y ejecutar CAV realizando estos compromisos alineados con los requisitos de los organismos con competencia ambiental.',
    ],
    features: [
      'Analisis de requisitos normativos',
      'Cumplimiento de RCA',
      'Ejecucion de CAV',
      'Monitoreo en terreno',
      'Transformacion a procesos sostenibles',
    ],
    relatedSlugs: ['ito-ambiental', 'lineas-base', 'gestion-ambiental'],
  },
  {
    slug: 'ito-ambiental',
    title: 'ITO Ambiental',
    category: 'Gestion Ambiental',
    heroDescription:
      'Inspeccion Tecnica de Obra en materias ambientales con un equipo experto y altamente especializado.',
    content: [
      'Actualmente existe una brecha creciente en el nivel profesional y personalizado que brindan las grandes empresas de inspeccion respecto a las necesidades medioambientales de sus clientes.',
      'Para subsanar este inconveniente, brindamos servicios de Inspeccion Tecnica de Obra en materias ambientales con un equipo experto y altamente especializado en cada rubro que se necesite inspeccionar.',
      'Aseguramos en el proceso documental y en terreno que nuestros colaboradores cumplan sus requisitos y metas ambientales, de esta manera satisfacer los estandares o regulaciones especificas de cada caso.',
    ],
    features: [
      'Inspeccion tecnica especializada',
      'Proceso documental completo',
      'Verificacion en terreno',
      'Cumplimiento de estandares ambientales',
    ],
    relatedSlugs: ['cumplimiento-ambiental', 'lineas-base', 'gestion-ambiental'],
  },
  {
    slug: 'lineas-base',
    title: 'Lineas Base de Componentes Ambientales',
    category: 'Gestion Ambiental',
    heroDescription:
      'Evaluaciones sistematicas del estado actual del entorno natural y humano para tomar decisiones informadas.',
    content: [
      'Las lineas de base ambiental son evaluaciones sistematicas del estado actual del entorno natural y humano en una ubicacion especifica. Proporcionan una comprension detallada de los recursos naturales presentes, los patrones de biodiversidad, la calidad del agua y del suelo.',
      'Nuestro equipo de expertos en ciencias planetarias cuenta con la experiencia y los conocimientos necesarios para llevar a cabo evaluaciones exhaustivas.',
      'Antes de ejecutar actividad alguna, es necesario conocer el estado del arte del entorno en donde desarrollaremos dichas acciones, por lo que conocer bien este estado nos facilita la toma de decisiones.',
    ],
    features: ['Flora y Vegetacion', 'Fauna', 'Suelo', 'Recursos Hidricos', 'Medio Humano'],
    relatedSlugs: ['cumplimiento-ambiental', 'ito-ambiental', 'gestion-ambiental'],
  },
  {
    slug: 'deteccion-incendios',
    title: 'Deteccion de Incendios en Tiempo Real',
    category: 'Gestion Ambiental',
    heroDescription:
      'Sistema de deteccion temprana de incendios forestales utilizando tecnologia avanzada de monitoreo.',
    content: [
      'Implementamos sistemas de deteccion temprana de incendios forestales que permiten una respuesta rapida y efectiva ante emergencias.',
      'Nuestra tecnologia de monitoreo en tiempo real combina sensores avanzados con inteligencia artificial para detectar focos de incendio en sus etapas iniciales.',
      'Trabajamos con comunidades, empresas forestales y organismos publicos para proteger los ecosistemas y prevenir desastres ambientales.',
    ],
    features: ['Monitoreo 24/7', 'Alertas en tiempo real', 'Inteligencia artificial', 'Respuesta rapida'],
    relatedSlugs: ['gestion-ambiental', 'cumplimiento-ambiental', 'restauracion-ecosistemas'],
  },
  // === SOLUCIONES BASADAS EN LA NATURALEZA (main) ===
  {
    slug: 'soluciones-naturaleza',
    title: 'Soluciones Basadas en la Naturaleza y Taxonomia Verde',
    category: 'Soluciones Basadas en la Naturaleza',
    heroDescription:
      'Soluciones innovadoras que aprovechan los ecosistemas naturales para abordar desafios ambientales.',
    content: [
      'En Terraquea ofrecemos diversos proyectos de Soluciones basadas en la Naturaleza (SbN) que dependiendo de nuestras evaluaciones previas sera el tipo a implementar.',
      'Las soluciones basadas en la naturaleza son acciones para proteger, gestionar de manera sostenible y restaurar ecosistemas naturales o modificados, que abordan los desafios de la sociedad de manera efectiva y adaptativa.',
      'Transformamos problematicas o desafios en oportunidades verdes para nuestros colaboradores.',
    ],
    features: [
      'Restauracion de Ecosistemas',
      'Creditos de Carbono',
      'Gestion Sostenible del Agua',
      'Gestion de Residuos',
      'Educacion Ambiental',
    ],
    relatedSlugs: [
      'restauracion-ecosistemas',
      'creditos-carbono',
      'gestion-agua',
      'gestion-residuos',
      'educacion-ambiental',
    ],
  },
  {
    slug: 'restauracion-ecosistemas',
    title: 'Restauracion de Ecosistemas, Reforestacion y Conservacion',
    category: 'Soluciones Basadas en la Naturaleza',
    heroDescription:
      'Proyectos de restauracion ecologica, reforestacion y conservacion de biodiversidad.',
    content: [
      'Desarrollamos proyectos integrales de restauracion de ecosistemas degradados, combinando ciencia aplicada con participacion comunitaria.',
      'Nuestros programas de reforestacion utilizan especies nativas adaptadas a cada territorio, asegurando la viabilidad a largo plazo.',
      'Trabajamos en la conservacion de la biodiversidad mediante estrategias que equilibran el desarrollo humano con la proteccion ambiental.',
    ],
    features: [
      'Restauracion ecologica',
      'Reforestacion con especies nativas',
      'Conservacion de biodiversidad',
      'Participacion comunitaria',
    ],
    relatedSlugs: ['soluciones-naturaleza', 'creditos-carbono', 'educacion-ambiental'],
  },
  {
    slug: 'creditos-carbono',
    title: 'Proyectos de Reduccion de Carbono y Creditos de Carbono',
    category: 'Soluciones Basadas en la Naturaleza',
    heroDescription:
      'Desarrollamos proyectos de reduccion de emisiones y generacion de creditos de carbono certificados.',
    content: [
      'Disenamos e implementamos proyectos de reduccion de emisiones de carbono que generan creditos certificados bajo estandares internacionales.',
      'Ayudamos a organizaciones a medir, reducir y compensar su huella de carbono de manera verificable y transparente.',
      'Nuestros proyectos contribuyen a la lucha contra el cambio climatico mientras generan valor economico para las comunidades locales.',
    ],
    features: [
      'Medicion de huella de carbono',
      'Estrategias de reduccion',
      'Certificacion internacional',
      'Compensacion verificable',
    ],
    relatedSlugs: ['soluciones-naturaleza', 'restauracion-ecosistemas', 'gestion-agua'],
  },
  {
    slug: 'gestion-agua',
    title: 'Gestion Sostenible del Agua',
    category: 'Soluciones Basadas en la Naturaleza',
    heroDescription:
      'Soluciones integrales para la gestion sostenible de recursos hidricos.',
    content: [
      'Implementamos soluciones para la gestion sostenible del agua, abordando la escasez hidrica y la contaminacion de fuentes de agua.',
      'Trabajamos con comunidades y empresas para optimizar el uso del agua, implementar sistemas de reciclaje y proteger cuencas hidrograficas.',
      'Nuestro enfoque integra la ciencia hidrologica con la participacion comunitaria para lograr resultados sostenibles a largo plazo.',
    ],
    features: [
      'Optimizacion de recursos hidricos',
      'Sistemas de reciclaje de agua',
      'Proteccion de cuencas',
      'Monitoreo de calidad',
    ],
    relatedSlugs: ['soluciones-naturaleza', 'gestion-residuos', 'restauracion-ecosistemas'],
  },
  {
    slug: 'gestion-residuos',
    title: 'Gestion de Residuos',
    category: 'Soluciones Basadas en la Naturaleza',
    heroDescription:
      'Estrategias integrales para la gestion sostenible de residuos solidos y liquidos.',
    content: [
      'En la era actual, la gestion de residuos se ha convertido en uno de los desafios mas apremiantes para empresas, comunidades y gobiernos.',
      'Desarrollamos planes integrales de gestion de residuos que minimizan el impacto ambiental y maximizan la recuperacion de recursos.',
      'Implementamos soluciones de economia circular que transforman residuos en recursos, generando valor economico y ambiental.',
    ],
    features: [
      'Planes de gestion integral',
      'Economia circular',
      'Minimizacion de impacto',
      'Recuperacion de recursos',
    ],
    relatedSlugs: ['soluciones-naturaleza', 'gestion-agua', 'educacion-ambiental'],
  },
  {
    slug: 'educacion-ambiental',
    title: 'Educacion Ambiental, Participacion Comunitaria y Buen Vivir',
    category: 'Soluciones Basadas en la Naturaleza',
    heroDescription:
      'Programas de educacion ambiental y participacion comunitaria para un desarrollo sostenible.',
    content: [
      'En el panorama actual, la sostenibilidad se ha convertido en mucho mas que una tendencia; es una necesidad imperativa.',
      'Disenamos e implementamos programas de educacion ambiental adaptados a cada comunidad, integrando conocimientos locales con ciencia ambiental.',
      'Fomentamos la participacion comunitaria activa en la toma de decisiones ambientales, empoderando a las personas para ser agentes de cambio.',
    ],
    features: [
      'Programas educativos',
      'Talleres comunitarios',
      'Empoderamiento local',
      'Integracion de conocimientos',
    ],
    relatedSlugs: ['soluciones-naturaleza', 'restauracion-ecosistemas', 'gestion-residuos'],
  },
  // === MIETS ===
  {
    slug: 'miets',
    title: 'Modelo Integral de Experiencias Turisticas Sostenibles (MIETS)',
    category: 'Turismo Sostenible',
    heroDescription:
      'Transforma tu negocio turistico con nuestro modelo basado en 5 pilares de sostenibilidad.',
    content: [
      'Si eres empresario turistico o destino turistico, atrae a nuevos y antiguos clientes con una oferta unica que combina sostenibilidad, autenticidad y memorables experiencias.',
      'Con nuestro modelo basado en 5 pilares, te ayudamos a destacar y a prosperar en la industria turistica.',
      'El MIETS integra la responsabilidad ambiental, la autenticidad cultural, la experiencia del visitante, la viabilidad economica y el bienestar comunitario.',
    ],
    features: [
      'Responsabilidad ambiental',
      'Autenticidad cultural',
      'Experiencia del visitante',
      'Viabilidad economica',
      'Bienestar comunitario',
    ],
    relatedSlugs: ['educacion-ambiental', 'restauracion-ecosistemas', 'soluciones-naturaleza'],
  },
  // === PASANTIAS ===
  {
    slug: 'pasantias',
    title: 'Servicios de Pasantias y Apoyo en Proyectos Ambientales',
    category: 'Formacion',
    heroDescription:
      'Oportunidades de pasantias y practicas profesionales en proyectos ambientales reales.',
    content: [
      'Si estas buscando alguna oportunidad para realizar tu pasantia o practica profesional, envianos tu idea de pasantia y tu Curriculum Vitae a contacto@terraquea.cl y nos pondremos en contacto contigo.',
      'Ofrecemos experiencias de aprendizaje en proyectos ambientales reales, donde podras aplicar tus conocimientos y desarrollar nuevas habilidades.',
      'Trabajaras junto a profesionales experimentados en un ambiente colaborativo y orientado a resultados sostenibles.',
    ],
    features: [
      'Proyectos ambientales reales',
      'Mentoria profesional',
      'Desarrollo de habilidades',
      'Ambiente colaborativo',
    ],
    relatedSlugs: ['educacion-ambiental', 'gestion-ambiental', 'soluciones-naturaleza'],
  },
]
