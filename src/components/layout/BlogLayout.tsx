import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { SectionWrapper } from "@/components/ui/SectionWrapper"
import { WhatsAppLink } from "@/components/ui/WhatsAppLink"
import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr"
import { AuthorBio } from "./AuthorBio"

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
}

export function BlogLayout({ children, frontMatter }: BlogLayoutProps) {
  const publishedDate = new Date(frontMatter.date).toLocaleDateString('es-VE', { year: 'numeric', month: 'long', day: 'numeric' })
  const updatedDate = frontMatter.lastUpdated ? new Date(frontMatter.lastUpdated).toLocaleDateString('es-VE', { year: 'numeric', month: 'long', day: 'numeric' }) : null

  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Navbar />
      
      <div className="w-full flex flex-col gap-0 overflow-hidden">
        <SectionWrapper size="default" className="pt-32 pb-16 md:pt-40 md:pb-24">
          <article className="max-w-3xl mx-auto w-full">
            <header className="flex flex-col gap-6 mb-12">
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

            <AuthorBio />
          </article>
        </SectionWrapper>
      </div>

      <Footer />
    </main>
  )
}
