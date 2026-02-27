import { siteConfig } from '@/config/siteConfig'
import { ValueIcon } from './icons'

export function ValueCards() {
  return (
    <section className="relative -mt-12 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-4">
          {siteConfig.values.map((value, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-elevated p-5 flex flex-col items-center text-center hover:shadow-modal transition-shadow duration-300 border border-gray-50 w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.75rem)]"
            >
              <div className="shrink-0 w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center mb-3">
                <ValueIcon icon={value.icon} className="w-6 h-6 text-primary-500" />
              </div>
              <p className="text-body-xs text-primary-500 font-semibold uppercase tracking-wider mb-1">
                Valor {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="font-heading text-body-md font-bold text-gray-900 mb-1.5">{value.title}</h3>
              <p className="text-body-xs text-foreground-secondary leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
