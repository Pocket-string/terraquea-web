import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { blogPosts } from '@/config/blogPosts'

function CalendarSvg({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
    </svg>
  )
}

function ArrowRightSvg({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
    </svg>
  )
}

export const metadata: Metadata = {
  title: 'Blog | Terraquea Gestion',
  description: 'Articulos y noticias sobre gestion ambiental, soluciones basadas en la naturaleza y turismo sostenible en Chile.',
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('es', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-700 to-primary-500 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-accent-500/50 text-primary-100 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wider">
            Nuestras Ideas
          </span>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Blog</h1>
          <p className="text-primary-100 text-lg max-w-2xl mx-auto">
            Nuestras ultimas ideas y articulos sobre sostenibilidad, medio ambiente y consultoria ambiental en Chile.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col"
              >
                {/* Image */}
                <div className="h-48 relative overflow-hidden">
                  {post.imageUrl ? (
                    <Image
                      src={post.imageUrl}
                      alt={post.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary-600 to-accent-500 flex items-center justify-center">
                      <span className="text-primary-100 text-sm font-medium uppercase tracking-widest px-4 text-center">
                        {post.category}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-6 flex flex-col flex-1">
                  {/* Category badge */}
                  <span className="inline-block bg-primary-50 text-primary-500 text-xs font-semibold px-3 py-1 rounded-full mb-3 self-start">
                    {post.category}
                  </span>

                  {/* Title */}
                  <h2 className="text-lg font-bold text-gray-900 mb-3 leading-snug">
                    {post.title}
                  </h2>

                  {/* Date */}
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
                    <CalendarSvg className="w-4 h-4 shrink-0" />
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                  </div>

                  {/* Excerpt */}
                  <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-6">
                    {post.excerpt}
                  </p>

                  {/* CTA */}
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-primary-500 font-semibold text-sm hover:text-primary-700 transition-colors group"
                    aria-label={`Leer articulo: ${post.title}`}
                  >
                    Leer mas
                    <ArrowRightSvg className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
