import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/config/siteConfig'
import { SectionHeading } from '@/components/public/SectionHeading'
import { ValueIcon } from '@/components/public/icons'
import { WhatsAppIcon, EarthIcon, LeafIcon, UsersGroupIcon } from '@/components/public/icons'

export const metadata: Metadata = {
  title: 'Quienes Somos | Terraquea Gestion',
  description: 'Conoce a Terraquea Gestion, consultoria ambiental en Chile. Nuestra mision, vision, valores y equipo.',
}

interface HowWeWorkCard {
  icon: React.ReactNode
  label: string
  title: string
  description: string
}

const HOW_WE_WORK_CARDS: HowWeWorkCard[] = [
  {
    icon: <EarthIcon className="w-8 h-8 text-primary-500" />,
    label: 'Que es',
    title: 'Que es Terraquea',
    description:
      'Terraquea no es solo una empresa de consultoria, es tu aliado estrategico para construir un futuro mas verde. Combinamos la experiencia en ciencias ambientales aplicadas a proyectos y territorios, con el conocimiento del sector turistico para ofrecer soluciones integrales y sostenibles.',
  },
  {
    icon: <LeafIcon className="w-8 h-8 text-primary-500" />,
    label: 'Como lo hacemos',
    title: 'Como lo Hacemos',
    description:
      'Nuestro enfoque se basa en implementar soluciones sostenibles, buscando satisfacer las necesidades del presente sin comprometer las del futuro. Trabajamos con los desafios planetarios en mente, adaptando nuestras estrategias a las necesidades especificas de cada mercado.',
  },
  {
    icon: <UsersGroupIcon className="w-8 h-8 text-primary-500" />,
    label: 'Como ser parte',
    title: 'Como Ser Parte',
    description:
      'Con Terraquea, no solo avanzas hacia tus objetivos, sino que tambien contribuyes a la creacion de un mundo mas equilibrado y responsable. Te unes a la aventura?',
  },
]

export default function QuienesSomosPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-700 to-primary-500 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Nuestra Historia"
            title="Acerca de Terraquea"
            subtitle={`Somos agentes de cambio en organizaciones, comunidades y personas para dejar un mundo mejor a futuras generaciones. Fundada en ${siteConfig.yearFounded}, llevamos mas de ${siteConfig.yearsExperience} anos construyendo soluciones ambientales en Chile y Latinoamerica.`}
            light
          />
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Proposito"
            title="Lo Que Nos Mueve"
            subtitle="Cada decision que tomamos parte de aqui: nuestra mision y vision como empresa."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission */}
            <div className="bg-primary-50 rounded-xl shadow-card p-8 border border-primary-100 hover:shadow-elevated transition-shadow duration-300">
              <div className="w-14 h-14 bg-primary-500 rounded-xl flex items-center justify-center mb-6">
                <svg
                  className="w-7 h-7 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="6" />
                  <circle cx="12" cy="12" r="2" />
                </svg>
              </div>
              <p className="text-body-xs font-semibold uppercase tracking-widest text-primary-500 mb-2">
                Mision
              </p>
              <h3 className="font-heading text-display-xs text-gray-900 mb-4">
                Nuestra Mision
              </h3>
              <p className="text-body-md text-foreground-secondary leading-relaxed">
                Es guiar a nuestros clientes hacia un futuro mas sostenible a traves de soluciones
                integrales que abarcan las ciencias ambientales y planetarias, soluciones basadas
                en la naturaleza y el turismo.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-primary-700 rounded-xl shadow-card p-8 border border-primary-600 hover:shadow-elevated transition-shadow duration-300">
              <div className="w-14 h-14 bg-primary-500 rounded-xl flex items-center justify-center mb-6">
                <svg
                  className="w-7 h-7 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <p className="text-body-xs font-semibold uppercase tracking-widest text-accent-300 mb-2">
                Vision
              </p>
              <h3 className="font-heading text-display-xs text-white mb-4">
                Nuestra Vision
              </h3>
              <p className="text-body-md text-primary-100 leading-relaxed">
                Impulsar el desarrollo sostenible en Chile y Latinoamerica, siendo el referente en
                consultoria y servicio ambiental, reconocido por la excelencia en nuestros servicios
                y nuestro compromiso con el futuro de nuestro planeta.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Nuestros Valores"
            title="Lo Que Nos Define"
            subtitle="Estos cinco valores guian cada proyecto, cada decision y cada interaccion con nuestros clientes y el medio ambiente."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {siteConfig.values.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-card p-6 flex flex-col items-start gap-4 hover:shadow-elevated transition-shadow duration-300 border border-gray-100"
              >
                <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center shrink-0">
                  <ValueIcon icon={value.icon} className="w-6 h-6 text-primary-500" />
                </div>
                <div>
                  <p className="text-body-xs text-primary-500 font-semibold uppercase tracking-wider mb-1">
                    Valor {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="font-heading text-display-xs text-gray-900 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-body-sm text-foreground-secondary leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Nuestro Enfoque"
            title="Como Trabajamos"
            subtitle="Tres pilares que explican quienes somos, como operamos y como puedes ser parte del cambio."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {HOW_WE_WORK_CARDS.map((card, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-card border border-gray-100 p-8 hover:shadow-elevated transition-shadow duration-300 flex flex-col gap-5"
              >
                <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center shrink-0">
                  {card.icon}
                </div>
                <div>
                  <p className="text-body-xs text-primary-500 font-semibold uppercase tracking-widest mb-1">
                    {card.label}
                  </p>
                  <h3 className="font-heading text-display-xs text-gray-900 mb-3">
                    {card.title}
                  </h3>
                  <p className="text-body-md text-foreground-secondary leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-primary-700 to-primary-500 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-body-sm font-semibold uppercase tracking-widest text-accent-300 mb-3">
            Consulta Gratuita
          </p>
          <h2 className="font-heading text-display-sm md:text-display-md text-white mb-4">
            Hablemos sobre Tu Proyecto
          </h2>
          <p className="text-body-lg text-primary-100 mb-10 max-w-xl mx-auto">
            Cuéntanos tus desafios ambientales y te mostraremos como Terraquea puede acompañarte
            hacia un futuro mas sostenible.
          </p>
          <a
            href={siteConfig.contact.whatsappLink ?? `https://wa.me/${siteConfig.contact.whatsappNumber?.replace(/[^0-9]/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-accent-500 hover:bg-accent-400 text-white font-bold px-8 py-4 rounded-xl transition-colors text-body-md shadow-elevated"
            aria-label="Iniciar consulta por WhatsApp"
          >
            <WhatsAppIcon className="w-5 h-5" />
            Consulta por WhatsApp
          </a>

          <div className="mt-8">
            <Link
              href="/contacto"
              className="text-accent-300 hover:text-white text-body-sm underline underline-offset-2 transition-colors"
            >
              O envíanos un mensaje por formulario
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
