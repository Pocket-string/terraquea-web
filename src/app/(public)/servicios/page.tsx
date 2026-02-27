import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/config/siteConfig'
import { serviceDetails } from '@/config/serviceDetails'
import { SectionHeading } from '@/components/public/SectionHeading'
import { ServiceIcon, ChevronRightIcon } from '@/components/public/icons'

export const metadata: Metadata = {
  title: siteConfig.seo.titleTemplate.replace('%s', 'Servicios'),
  description: `Conoce nuestros servicios de consultoria ambiental: Gestion Ambiental, Soluciones Basadas en la Naturaleza y Turismo Sostenible. ${siteConfig.firmName} en Chile y Latinoamerica.`,
}

// --- Category configuration -------------------------------------------------

interface ServiceCategory {
  slug: string
  title: string
  description: string
  icon: string
  accentClass: string
  subServices: string[]
}

const categories: ServiceCategory[] = [
  {
    slug: 'gestion-ambiental',
    title: 'Gestion Ambiental',
    description:
      'Realizamos el analisis de requisitos normativos ambientales aplicables, reduciendo el riesgo del negocio y facilitando el exito de proyectos de inversion. Somos especialistas en cumplimiento de RCA y ejecucion de CAV.',
    icon: 'clipboard',
    accentClass: 'bg-primary-50 border-accent-200',
    subServices: [
      'cumplimiento-ambiental',
      'ito-ambiental',
      'lineas-base',
      'deteccion-incendios',
    ],
  },
  {
    slug: 'soluciones-naturaleza',
    title: 'Soluciones Basadas en la Naturaleza',
    description:
      'Ofrecemos proyectos SbN que protegen, gestionan de forma sostenible y restauran ecosistemas naturales. Transformamos problematicas o desafios en oportunidades verdes para nuestros colaboradores.',
    icon: 'leaf',
    accentClass: 'bg-secondary-50 border-secondary-200',
    subServices: [
      'restauracion-ecosistemas',
      'creditos-carbono',
      'gestion-agua',
      'gestion-residuos',
      'educacion-ambiental',
    ],
  },
  {
    slug: 'miets',
    title: 'Turismo Sostenible (MIETS)',
    description:
      'Con nuestro Modelo Integral de Experiencias Turisticas Sostenibles, ayudamos a empresarios y destinos a integrar la sostenibilidad en su oferta combinando autenticidad, experiencias memorables y responsabilidad ambiental.',
    icon: 'mountain',
    accentClass: 'bg-teal-50 border-teal-200',
    subServices: ['miets', 'pasantias'],
  },
]

// --- Page -------------------------------------------------------------------

export default function ServiciosPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-700 via-primary-600 to-secondary-700 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Nuestros Servicios"
            title="Consultoria Ambiental Integral"
            subtitle={`En ${siteConfig.firmName} ofrecemos soluciones ambientales adaptadas a cada proyecto, organizacion y comunidad en Chile y Latinoamerica.`}
            light
          />
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {categories.map((category, index) => {
              const subServices = serviceDetails.filter((s) =>
                category.subServices.includes(s.slug)
              )
              const mainService = serviceDetails.find((s) => s.slug === category.slug)

              return (
                <div
                  key={category.slug}
                  id={category.slug}
                  className="scroll-mt-24"
                >
                  {/* Category header */}
                  <div
                    className={`flex flex-col lg:flex-row gap-10 items-start ${
                      index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                    }`}
                  >
                    {/* Icon block */}
                    <div className="shrink-0 w-full lg:w-72">
                      <div className="bg-primary-50 rounded-2xl p-10 flex items-center justify-center border border-primary-100">
                        <ServiceIcon icon={category.icon} className="w-20 h-20 text-accent-500" />
                      </div>
                    </div>

                    {/* Text */}
                    <div className="flex-1">
                      <p className="text-sm text-primary-500 font-semibold uppercase tracking-wider mb-2">
                        Area de Servicio
                      </p>
                      <h2 className="font-heading text-3xl md:text-4xl text-gray-900 mb-4">
                        {category.title}
                      </h2>
                      <p className="text-lg text-gray-600 leading-relaxed mb-6">
                        {category.description}
                      </p>
                      {mainService && (
                        <Link
                          href={`/servicios/${category.slug}`}
                          className="inline-flex items-center text-primary-500 font-semibold hover:text-primary-600 transition-colors text-sm group"
                        >
                          Ver descripcion completa
                          <ChevronRightIcon className="w-4 h-4 ml-1 group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                      )}
                    </div>
                  </div>

                  {/* Sub-services grid */}
                  {subServices.length > 0 && (
                    <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {subServices.map((sub) => (
                        <Link
                          key={sub.slug}
                          href={`/servicios/${sub.slug}`}
                          className={`group rounded-xl p-6 border transition-all hover:shadow-md hover:border-accent-300 ${category.accentClass}`}
                        >
                          <h3 className="font-heading text-base text-gray-900 mb-2 group-hover:text-primary-500 transition-colors leading-snug">
                            {sub.title}
                          </h3>
                          <p className="text-sm text-gray-500 line-clamp-2 mb-4">
                            {sub.heroDescription}
                          </p>
                          <span className="inline-flex items-center text-primary-500 font-semibold text-xs group-hover:text-primary-600 transition-colors">
                            Ver detalle
                            <ChevronRightIcon className="w-3.5 h-3.5 ml-1 group-hover:translate-x-0.5 transition-transform" />
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}

                  {index < categories.length - 1 && (
                    <hr className="mt-20 border-gray-100" />
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-700 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl text-white mb-4">
            Hablemos de tu Proyecto
          </h2>
          <p className="text-lg text-primary-100 mb-8">
            Agenda una consulta de cortesia y descubre como Terraquea puede acompanarte en tu transformacion sostenible.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={siteConfig.contact.whatsappLink ?? '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-primary-50 text-primary-600 font-bold px-8 py-4 rounded-lg transition-colors text-sm uppercase tracking-wider"
            >
              Consulta de Cortesia
            </a>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-lg transition-colors border border-white/20 text-sm"
            >
              {siteConfig.contact.email}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
