import Link from "next/link"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { SectionWrapper } from "@/components/ui/SectionWrapper"
import { WhatsAppLink } from "@/components/ui/WhatsAppLink"
import { ArrowRight, WhatsappLogo } from "@phosphor-icons/react/dist/ssr"
import { AuthorBio } from "./AuthorBio"

interface RelatedPost {
  slug: string
  title: string
  description: string
  tags: string[]
}

interface BlogLayoutProps {
  children: React.ReactNode
  frontMatter: {
    title: string
    description: string
    date: string
    lastUpdated?: string
    tags: string[]
    image?: string
  }
  relatedPosts?: RelatedPost[]
}

export function BlogLayout({ children, frontMatter, relatedPosts }: BlogLayoutProps) {
  const publishedDate = new Date(frontMatter.date).toLocaleDateString('es-VE', { year: 'numeric', month: 'long', day: 'numeric' })
  const updatedDate = frontMatter.lastUpdated ? new Date(frontMatter.lastUpdated).toLocaleDateString('es-VE', { year: 'numeric', month: 'long', day: 'numeric' }) : null

  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Navbar />
      
      <div className="w-full flex flex-col gap-0 overflow-hidden">
        <SectionWrapper size="default" className="pt-32 pb-16 md:pt-40 md:pb-24">
          <article className="max-w-3xl mx-auto w-full">
            <header className="flex flex-col gap-6 mb-12">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-text-tertiary flex-wrap">
                <Link href="/" className="hover:text-text-primary transition-colors">
                  Inicio
                </Link>
                <span aria-hidden="true">/</span>
                <Link href="/blog" className="hover:text-text-primary transition-colors">
                  Blog
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-text-secondary truncate max-w-[260px] sm:max-w-md" aria-current="page">
                  {frontMatter.title}
                </span>
              </nav>
              <div className="flex gap-2 flex-wrap">
                {frontMatter.tags.map(tag => (
                  <span key={tag} className="text-xs font-mono font-medium text-accent bg-accent/[0.08] border border-accent/20 px-2.5 py-1 rounded-md">
                    {tag}
                  </span>
                ))}
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-text-primary leading-[1.1]">
                {frontMatter.title}
              </h1>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-text-tertiary mt-2">
                <span>Publicado: {publishedDate}</span>
                {updatedDate && (
                  <>
                    <span className="hidden sm:inline">•</span>
                    <span>Actualizado: {updatedDate}</span>
                  </>
                )}
              </div>
            </header>
            
            <div className="prose prose-invert prose-lg max-w-none prose-headings:font-display prose-headings:font-bold prose-a:text-accent prose-a:no-underline hover:prose-a:underline prose-img:rounded-xl">
              {children}
            </div>

            <div className="mt-14 rounded-2xl border border-accent/20 bg-surface/80 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex flex-col gap-2 max-w-xl">
                <h2 className="font-display text-xl md:text-2xl font-bold text-text-primary tracking-tight">
                  ¿Quieres evaluar esta solución para tu empresa?
                </h2>
                <p className="text-sm md:text-base text-text-secondary leading-relaxed">
                  Cuéntanos tu caso directo por WhatsApp y te respondemos con criterio técnico, sin formularios ni rodeos.
                </p>
              </div>
              <WhatsAppLink
                source="blog_article_cta"
                message={`Hola Nevox, acabo de leer "${frontMatter.title}" y quiero evaluar una solución para mi empresa.`}
                className="shrink-0 inline-flex items-center justify-center gap-2.5 rounded-xl bg-accent text-bg px-6 py-3.5 text-sm font-semibold tracking-tight hover:bg-accent-hover transition-all active:scale-[0.98] shadow-lg shadow-accent/15"
              >
                <WhatsappLogo weight="fill" className="w-5 h-5" />
                <span>Consultar por WhatsApp</span>
              </WhatsAppLink>
            </div>

            {relatedPosts && relatedPosts.length > 0 && (
              <section aria-labelledby="related-posts-heading" className="mt-14">
                <h2
                  id="related-posts-heading"
                  className="font-display text-2xl font-bold text-text-primary tracking-tight mb-6"
                >
                  Artículos relacionados
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {relatedPosts.map((related) => (
                    <Link
                      key={related.slug}
                      href={`/blog/${related.slug}`}
                      className="group flex flex-col justify-between gap-3 p-5 rounded-xl bg-white/[0.02] border border-white/10 hover:border-accent/40 hover:bg-white/[0.04] transition-all"
                    >
                      <div className="flex flex-col gap-2">
                        {related.tags[0] && (
                          <span className="self-start text-[11px] font-mono font-medium text-accent bg-accent/[0.08] border border-accent/20 px-2 py-0.5 rounded">
                            {related.tags[0]}
                          </span>
                        )}
                        <h3 className="font-display text-base font-bold text-text-primary group-hover:text-accent transition-colors leading-snug line-clamp-3">
                          {related.title}
                        </h3>
                        <p className="text-xs text-text-secondary leading-relaxed line-clamp-2">
                          {related.description}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-text-primary group-hover:text-accent transition-colors pt-1">
                        <span>Leer artículo</span>
                        <ArrowRight weight="bold" className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <AuthorBio />
          </article>
        </SectionWrapper>
      </div>

      <Footer />
    </main>
  )
}
