import Link from 'next/link'
import { siteConfig } from '@/config/siteConfig'
import { ServiceDetail, serviceDetails } from '@/config/serviceDetails'
import { ChevronLeftIcon } from '@/components/public/icons'

interface Props {
  service: ServiceDetail
}

export function ServiceDetailTemplate({ service }: Props) {
  const relatedServices = serviceDetails.filter((s) => service.relatedSlugs.includes(s.slug))

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-700 via-primary-600 to-secondary-500 text-white py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/servicios"
            className="inline-flex items-center gap-2 text-primary-200 hover:text-white transition-colors mb-6"
          >
            <ChevronLeftIcon className="w-4 h-4" />
            Volver a Servicios
          </Link>
          <p className="text-secondary-300 text-sm font-semibold uppercase tracking-wider mb-3">
            {service.category}
          </p>
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl text-white mb-6 leading-tight">
            {service.title}
          </h1>
          <p className="text-lg text-primary-100 leading-relaxed max-w-3xl">
            {service.heroDescription}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Body paragraphs */}
          <div className="space-y-6">
            {service.content.map((paragraph, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Features */}
          {service.features && service.features.length > 0 && (
            <div className="mt-12 bg-primary-50 rounded-2xl p-8">
              <h2 className="font-heading text-2xl text-gray-900 mb-6">Servicios incluidos</h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-accent-500 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      <svg
                        className="w-3.5 h-3.5 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="3"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span className="text-base text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* CTA */}
          <div className="mt-12 bg-primary-700 rounded-2xl p-8 text-center">
            <h3 className="font-heading text-2xl text-white mb-3">
              Interesado en este servicio?
            </h3>
            <p className="text-primary-200 mb-6">
              Contactanos para una consulta de cortesia sin compromiso.
            </p>
            <a
              href={siteConfig.contact.whatsappLink ?? '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-white text-primary-500 font-bold px-8 py-3 rounded-lg hover:bg-accent-50 transition-colors"
            >
              Consulta de Cortesia
            </a>
          </div>

          {/* Related Services */}
          {relatedServices.length > 0 && (
            <div className="mt-16">
              <h2 className="font-heading text-2xl text-gray-900 mb-8">Servicios Relacionados</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedServices.slice(0, 3).map((related) => (
                  <Link
                    key={related.slug}
                    href={`/servicios/${related.slug}`}
                    className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all border border-gray-100 hover:border-accent-200"
                  >
                    <p className="text-xs text-primary-500 font-semibold uppercase tracking-wider mb-2">
                      {related.category}
                    </p>
                    <h3 className="font-heading text-base text-gray-900 mb-2 group-hover:text-primary-500 transition-colors leading-snug">
                      {related.title}
                    </h3>
                    <p className="text-sm text-gray-500 line-clamp-2">{related.heroDescription}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
