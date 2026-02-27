import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { blogPosts } from '@/config/blogPosts'

function CalendarSvg({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
    </svg>
  )
}

function ArrowLeftSvg({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
    </svg>
  )
}

function TagSvg({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 0 0 3 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 0 0 5.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 0 0 9.568 3Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6Z" />
    </svg>
  )
}

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) {
    return { title: 'Articulo no encontrado | Terraquea Gestion' }
  }

  return {
    title: `${post.title} | Terraquea Gestion`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      locale: 'es_CL',
    },
  }
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('es', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) {
    notFound()
  }

  const relatedPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2)

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-700 to-primary-500 py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back link */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-accent-300 hover:text-white transition-colors text-sm mb-8 group"
          >
            <ArrowLeftSvg className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Volver al Blog
          </Link>

          {/* Category badge */}
          <div className="flex items-center gap-2 mb-4">
            <TagSvg className="w-4 h-4 text-accent-300" />
            <span className="inline-block bg-accent-500/50 text-primary-100 text-sm font-semibold px-3 py-1 rounded-full">
              {post.category}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Date */}
          <div className="flex items-center gap-2 text-accent-300 text-sm">
            <CalendarSvg className="w-4 h-4 shrink-0" />
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-gray max-w-none">
            {post.content.map((paragraph, index) => (
              <p
                key={index}
                className="text-gray-700 text-base leading-relaxed mb-6"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* CTA block */}
          <div className="mt-12 bg-primary-50 border border-accent-200 rounded-2xl p-8 text-center">
            <h3 className="text-xl font-bold text-primary-700 mb-3">
              ¿Quieres saber como Terraquea puede ayudarte?
            </h3>
            <p className="text-primary-500 mb-6">
              Contacta con nuestro equipo para una consulta de cortesia sin compromiso.
            </p>
            <Link
              href="/contacto"
              className="inline-block bg-accent-500 hover:bg-accent-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              Contactar ahora
            </Link>
          </div>
        </div>
      </section>

      {/* Related posts */}
      {relatedPosts.length > 0 && (
        <section className="py-16 bg-gray-50" aria-labelledby="related-heading">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="related-heading" className="text-2xl font-bold text-gray-900 mb-8">
              Articulos Relacionados
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col group"
                  aria-label={`Leer: ${related.title}`}
                >
                  <div className="h-32 bg-gradient-to-br from-primary-600 to-accent-500 flex items-center justify-center">
                    <span className="text-primary-100 text-xs font-medium uppercase tracking-widest px-3 text-center">
                      {related.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <span className="inline-block bg-primary-50 text-primary-500 text-xs font-semibold px-2 py-0.5 rounded-full mb-2">
                      {related.category}
                    </span>
                    <h3 className="text-base font-bold text-gray-900 mb-2 group-hover:text-primary-500 transition-colors leading-snug">
                      {related.title}
                    </h3>
                    <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                      <CalendarSvg className="w-3 h-3" />
                      <time dateTime={related.date}>{formatDate(related.date)}</time>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
