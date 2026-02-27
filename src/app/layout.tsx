import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Terraquea Gestion | Consultoria Ambiental en Chile',
  description: 'Consultoria ambiental especializada en gestion ambiental, soluciones basadas en la naturaleza y turismo sostenible en Chile y Latinoamerica.',
  keywords: ['consultoria ambiental', 'gestion ambiental', 'soluciones basadas en la naturaleza', 'turismo sostenible', 'Chile', 'medio ambiente'],
  openGraph: {
    title: 'Terraquea Gestion | Consultoria Ambiental en Chile',
    description: 'Somos agentes de cambio en organizaciones, comunidades y personas para dejar un mundo mejor a futuras generaciones.',
    locale: 'es_CL',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
