import { notFound } from 'next/navigation'
import { serviceDetails } from '@/config/serviceDetails'
import { ServiceDetailTemplate } from '@/components/public/ServiceDetailTemplate'

interface Props {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return serviceDetails.map((service) => ({
    slug: service.slug,
  }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const service = serviceDetails.find((s) => s.slug === slug)
  if (!service) return { title: 'Servicio no encontrado' }

  return {
    title: `${service.title} | Terraquea Gestion`,
    description: service.heroDescription,
  }
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params
  const service = serviceDetails.find((s) => s.slug === slug)

  if (!service) {
    notFound()
  }

  return <ServiceDetailTemplate service={service} />
}
