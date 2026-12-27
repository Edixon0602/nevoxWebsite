import { Metadata } from 'next'
import Link from 'next/link'
import { Code, Cpu, PlugsConnected, ArrowRight, WhatsappLogo } from '@phosphor-icons/react/dist/ssr'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { AuthorBio } from '@/components/layout/AuthorBio'
import { WhatsAppLink } from '@/components/ui/WhatsAppLink'
import { getBlogPosts } from '@/lib/blog'
import { SITE_URL, absoluteUrl } from '@/lib/site'
import { WHATSAPP_MESSAGES } from '@/lib/whatsapp'

const PAGE_TITLE = 'Edixon Serrano — Fundador de Nevox | Software e IA Venezuela'
const PAGE_DESCRIPTION =
  'Edixon Serrano, fundador de Nevox: arquitecto de software a medida en Next.js, TypeScript, automatización con IA e integraciones empresariales en Venezuela.'

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: '/blog/autor/edixon-serrano',
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: absoluteUrl('/blog/autor/edixon-serrano'),
    siteName: 'Nevox',
    locale: 'es_ES',
    type: 'profile',
  },
}

const SPECIALTIES = [
  {
    icon: Code,
    title: 'Software a Medida',
    summary:
      'Diseño y desarrollo plataformas web y sistemas internos de alto rendimiento utilizando Next.js, React, TypeScript y bases de datos relacionales. Cada arquitectura se construye pensando en velocidad de carga, seguridad de datos y escalabilidad operativa para empresas en crecimiento.',
    stack: ['Next.js App Router', 'TypeScript', 'PostgreSQL', 'Tailwind CSS'],
  },
  {
    icon: Cpu,
    title: 'Automatización & IA',
    summary:
      'Implemento flujos de automatización inteligente y agentes de IA aplicados a ventas, soporte y operaciones internas. Conecto modelos de lenguaje con reglas de negocio reales para reducir tareas manuales repetitivas, acelerar tiempos de respuesta y mantener trazabilidad completa.',
    stack: ['n8n Workflows', 'Agentes LLM', 'RAG Empresarial', 'Webhooks'],
  },
  {
    icon: PlugsConnected,
    title: 'Integraciones Empresariales',
    summary:
      'Unifico ecosistemas fragmentados conectando ERP, CRM, pasarelas de pago y la API oficial de WhatsApp Business. Elimino silos de información entre departamentos para que facturación, inventario, cobranza y atención al cliente operen sincronizados en tiempo real.',
    stack: ['WhatsApp Cloud API', 'REST & GraphQL', 'ERP / CRM Sync', 'Cloud'],
  },
] as const

export default function AuthorPage() {
  const posts = getBlogPosts()

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Edixon Serrano',
    jobTitle: 'Founder & CEO de Nevox',
    description: PAGE_DESCRIPTION,
    image: absoluteUrl('/authors/edixon-serrano.jpg'),
    url: absoluteUrl('/blog/autor/edixon-serrano'),
    knowsAbout: [
      'Desarrollo de Software a Medida',
      'Next.js',
      'TypeScript',
      'Automatización con IA',
      'Integración de APIs',
      'Arquitectura Cloud',
    ],
    sameAs: [
      'https://www.linkedin.com/in/edixon-serrano',
      'https://www.instagram.com/sedev06/',
      'https://www.tiktok.com/@sedev06',
    ],
    worksFor: {
      '@type': 'Organization',
      name: 'Nevox',
      url: SITE_URL,
    },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Inicio',
        item: absoluteUrl('/'),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: absoluteUrl('/blog'),
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Edixon Serrano',
        item: absoluteUrl('/blog/autor/edixon-serrano'),
      },
    ],
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Navbar />

      <div className="w-full flex flex-col gap-0 overflow-hidden">
        <SectionWrapper size="default" className="pt-32 pb-16 md:pt-40 md:pb-24">
          <div className="max-w-4xl mx-auto w-full">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-text-tertiary">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="hover:text-accent transition-colors">
                    Inicio
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/blog" className="hover:text-accent transition-colors">
                    Blog
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-text-primary font-medium" aria-current="page">
                  Edixon Serrano
                </li>
              </ol>
            </nav>

            <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-text-primary mb-4">
              Edixon Serrano
            </h1>
            <p className="text-lg text-text-secondary mb-10 max-w-2xl">
              Fundador de Nevox, arquitecto de software a medida y especialista en automatización empresarial con inteligencia artificial en Venezuela y Latinoamérica.
            </p>

            <div className="bg-surface/30 rounded-3xl p-8 md:p-12 border border-white/5">
              <AuthorBio />

              <div className="mt-10 space-y-6 text-text-secondary leading-relaxed">
                <h2 className="font-display text-2xl font-bold text-text-primary">
                  Trayectoria en ingeniería de software y automatización
                </h2>
                <p>
                  A lo largo de mi carrera dentro del ecosistema tecnológico de Venezuela y Latinoamérica, he acompañado a empresas en crecimiento, equipos comerciales y operaciones B2B a superar el límite de las hojas de cálculo y los procesos manuales. Fundé Nevox con una convicción clara: las organizaciones de la región merecen ingeniería de software con estándares globales, adaptada a la realidad operativa, fiscal y de conectividad del mercado local.
                </p>
                <p>
                  En Nevox lidero la arquitectura técnica de plataformas web desarrolladas con Next.js y TypeScript, sistemas de gestión internos hechos a la medida y pipelines de automatización que conectan herramientas cotidianas con APIs empresariales. Nuestro enfoque combina desarrollo de software robusto con automatización práctica: desde la integración oficial de WhatsApp Business para calificación de leads y atención al cliente, hasta la sincronización bidireccional entre ERP, CRM y pasarelas de pago.
                </p>
                <p>
                  Cuando incorporamos inteligencia artificial en un proyecto, evitamos soluciones genéricas o experimentos sin retorno medible. Diseñamos agentes conversacionales, flujos en n8n y asistentes conectados a bases de conocimiento corporativas que operan bajo reglas estrictas de validación, privacidad y control humano. El resultado son equipos que responden en segundos, cometen menos errores administrativos y escalan su capacidad comercial sin multiplicar costos fijos.
                </p>
                <p>
                  Mi filosofía de trabajo es directa: la tecnología no debe ser un centro de costos ni una fuente de fricción, sino infraestructura rentable. Cada línea de código, integración o flujo automatizado que publicamos y documentamos en este blog responde a problemas reales resueltos en producción junto a clientes de Venezuela y LATAM.
                </p>
              </div>
            </div>

            <section className="mt-16" aria-labelledby="especialidades-heading">
              <h2
                id="especialidades-heading"
                className="font-display text-2xl md:text-3xl font-bold text-text-primary mb-3"
              >
                Especialidades y Stack Técnico
              </h2>
              <p className="text-text-secondary mb-8 max-w-2xl">
                Áreas principales donde diseño, implemento y audito soluciones tecnológicas para empresas que buscan orden operativo y crecimiento sostenible.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {SPECIALTIES.map((item) => {
                  const Icon = item.icon
                  return (
                    <article
                      key={item.title}
                      className="bg-surface/30 rounded-2xl p-6 border border-white/5 flex flex-col justify-between gap-5"
                    >
                      <div>
                        <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-4">
                          <Icon weight="duotone" className="w-5 h-5" />
                        </div>
                        <h3 className="font-display text-xl font-bold text-text-primary mb-2">
                          {item.title}
                        </h3>
                        <p className="text-sm text-text-secondary leading-relaxed">
                          {item.summary}
                        </p>
                      </div>
                      <ul className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
                        {item.stack.map((tech) => (
                          <li
                            key={tech}
                            className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-text-tertiary border border-white/5"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </article>
                  )
                })}
              </div>
            </section>

            <section className="mt-16" aria-labelledby="articulos-heading">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <h2
                    id="articulos-heading"
                    className="font-display text-2xl md:text-3xl font-bold text-text-primary mb-2"
                  >
                    Artículos publicados
                  </h2>
                  <p className="text-text-secondary">
                    Guías técnicas y estratégicas sobre software a medida, automatización operativa e inteligencia artificial aplicada a negocios.
                  </p>
                </div>
                <Link
                  href="/blog"
                  className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5 shrink-0"
                >
                  Ver todo el blog
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {posts.map((post) => (
                  <article
                    key={post.slug}
                    className="bg-surface/30 rounded-2xl p-6 border border-white/5 hover:border-accent/30 transition-colors flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs text-text-tertiary mb-2">
                        <time dateTime={post.date}>
                          {new Date(post.date).toLocaleDateString('es-ES', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </time>
                        {post.tags?.[0] && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-accent">{post.tags[0]}</span>
                          </>
                        )}
                      </div>
                      <h3 className="font-display text-lg font-bold text-text-primary mb-2 leading-snug">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="hover:text-accent transition-colors"
                        >
                          {post.title}
                        </Link>
                      </h3>
                      <p className="text-sm text-text-secondary leading-relaxed line-clamp-3">
                        {post.description}
                      </p>
                    </div>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
                    >
                      Leer guía completa
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </article>
                ))}
              </div>
            </section>

            <section className="mt-16 bg-surface/40 rounded-3xl p-8 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="max-w-xl">
                <h2 className="font-display text-xl md:text-2xl font-bold text-text-primary mb-2">
                  ¿Evaluamos la arquitectura de tu próximo proyecto?
                </h2>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Conversa directamente por WhatsApp sobre desarrollo de software a medida, integraciones de API o automatización con IA para tu empresa.
                </p>
              </div>
              <WhatsAppLink
                message={WHATSAPP_MESSAGES.home_es}
                source="author_page"
                ariaLabel="Contactar a Edixon Serrano en Nevox por WhatsApp"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-accent text-background font-semibold text-sm hover:opacity-90 transition-opacity shrink-0"
              >
                <WhatsappLogo weight="fill" className="w-5 h-5" />
                Hablar por WhatsApp
              </WhatsAppLink>
            </section>
          </div>
        </SectionWrapper>
      </div>

      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </main>
  )
}
