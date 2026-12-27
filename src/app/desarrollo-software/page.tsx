import { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl } from "@/lib/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Card } from "@/components/ui/Card";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { WHATSAPP_MESSAGES } from "@/lib/whatsapp";
import { ArrowRight, Browsers, UsersThree, Database, PlugsConnected, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "Agencia de Desarrollo de Software a Medida en Venezuela | Nevox",
  description: "Agencia de desarrollo de software a medida en Venezuela. Apps web Next.js, portales B2B y sistemas internos sin licencias por usuario. Cotiza por WhatsApp.",
  alternates: {
    canonical: '/desarrollo-software',
    languages: {
      es: '/desarrollo-software',
      en: '/en/desarrollo-software',
      'x-default': '/desarrollo-software',
    },
  },
  openGraph: {
    title: "Agencia de Desarrollo de Software a Medida en Venezuela | Nevox",
    description: "Agencia de desarrollo de software a medida en Venezuela. Apps web Next.js, portales B2B y sistemas internos sin licencias por usuario. Cotiza por WhatsApp.",
    url: absoluteUrl('/desarrollo-software'),
    siteName: "Nevox",
    locale: "es_ES",
    type: "website",
  },
};

export default function DesarrolloSoftware() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Navbar />

      <div className="w-full flex flex-col gap-0 overflow-hidden">
        {/* Software Hero */}
        <SectionWrapper size="hero" className="relative flex items-center pt-24">
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-end opacity-20">
            <div className="absolute w-[60vw] h-[60vw] rounded-full bg-accent/20 blur-[100px] mix-blend-screen" />
          </div>

          <div className="relative z-10 flex flex-col gap-6 max-w-4xl">
            <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight text-text-primary leading-[1.08]">
              Desarrollo de software a medida para empresas que escalan.
            </h1>
            <p className="text-lg md:text-xl text-text-secondary leading-relaxed text-balance max-w-2xl mb-4">
              Diseñamos y construimos plataformas web, portales B2B, sistemas internos y APIs cloud con Next.js y TypeScript para reemplazar hojas de cálculo y operar sin fricción.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <WhatsAppLink
                source="desarrollo_software_hero"
                message={WHATSAPP_MESSAGES.software_es}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-accent text-bg px-6 py-3 text-sm font-semibold tracking-tight hover:bg-accent-hover transition-all active:scale-[0.98] shadow-lg shadow-accent/15"
              >
                <WhatsappLogo weight="fill" className="w-5 h-5" />
                <span>Cotizar por WhatsApp</span>
              </WhatsAppLink>
              <a
                href="#soluciones"
                className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-3 text-sm font-medium text-text-primary hover:bg-white/[0.08] hover:border-white/20 transition-all"
              >
                <span>Ver capacidades</span>
                <ArrowRight weight="bold" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </SectionWrapper>

        {/* Software Capabilities Grid */}
        <SectionWrapper size="default" className="bg-surface/30">
          <div id="soluciones" className="flex flex-col mb-16 scroll-mt-24">
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-text-primary max-w-2xl">
              Arquitectura y Productos Digitales a Medida
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <Card className="group" innerClassName="flex flex-col gap-6">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ring-1 ring-white/10 mb-2">
                <Browsers weight="duotone" className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-2xl font-bold text-text-primary">Aplicaciones Web &amp; SaaS</h3>
              <p className="text-text-secondary leading-relaxed">
                Plataformas web rápidas, seguras y escalables construidas con Next.js, React y TypeScript. Ideales para lanzar productos B2B, MVPs validados o digitalizar tu modelo de negocio sin deuda técnica.
              </p>
            </Card>

            <Card className="group" innerClassName="flex flex-col gap-6">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ring-1 ring-white/10 mb-2">
                <UsersThree weight="duotone" className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-2xl font-bold text-text-primary">Portales de Clientes B2B</h3>
              <p className="text-text-secondary leading-relaxed">
                Espacios privados con autenticación, gestión de pedidos, descarga de facturas, seguimiento de proyectos y autogestión para que tus clientes operen 24/7 sin depender de soporte manual.
              </p>
            </Card>

            <Card className="group" innerClassName="flex flex-col gap-6">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ring-1 ring-white/10 mb-2">
                <Database weight="duotone" className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-2xl font-bold text-text-primary">Sistemas Internos &amp; ERP ligero</h3>
              <p className="text-text-secondary leading-relaxed">
                Reemplazamos archivos de Excel dispersos por paneles administrativos centralizados con control de roles, inventarios, conciliación de pagos y reportes operativos en tiempo real.
              </p>
            </Card>

            <Card className="group" innerClassName="flex flex-col gap-6">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ring-1 ring-white/10 mb-2">
                <PlugsConnected weight="duotone" className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-2xl font-bold text-text-primary">APIs e Integraciones Cloud</h3>
              <p className="text-text-secondary leading-relaxed">
                Conectamos tus sistemas propios con pasarelas de pago, CRMs, ERPs, WhatsApp Business API y servicios en la nube mediante endpoints seguros, webhooks y bases de datos PostgreSQL.
              </p>
            </Card>
          </div>
        </SectionWrapper>

        {/* Sprint Methodology */}
        <SectionWrapper size="default">
          <div className="flex flex-col gap-4 mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Proceso de ingeniería
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-text-primary max-w-2xl">
              Metodología de desarrollo por sprints
            </h2>
            <p className="text-text-secondary leading-relaxed max-w-2xl">
              Trabajamos con ciclos cortos, código tipado y visibilidad total desde el primer día para evitar sorpresas de alcance o presupuesto.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <Card innerClassName="flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                Fase 01
              </span>
              <h3 className="font-display text-2xl font-bold text-text-primary">
                Arquitectura &amp; Alcance
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Mapeamos reglas de negocio, roles de usuario, modelo de datos y flujos críticos. Cerramos un alcance claro con cronograma por hitos antes de escribir la primera línea de código.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                Fase 02
              </span>
              <h3 className="font-display text-2xl font-bold text-text-primary">
                Entregas semanales en Next.js, TypeScript y PostgreSQL
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Construimos sobre un stack moderno y mantenible. Cada semana pruebas avances reales en un entorno de staging para validar la experiencia de uso y ajustar detalles a tiempo.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                Fase 03
              </span>
              <h3 className="font-display text-2xl font-bold text-text-primary">
                Despliegue cloud y transferencia 100% del código
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Publicamos en infraestructura segura con backups automatizados, entregamos el repositorio completo bajo tu propiedad y capacitamos a tu equipo para operar sin ataduras.
              </p>
            </Card>
          </div>
        </SectionWrapper>

        {/* FAQ */}
        <SectionWrapper size="default" className="bg-surface/30">
          <div className="flex flex-col gap-4 mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Preguntas frecuentes
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-text-primary max-w-2xl">
              Respuestas claras antes de construir
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <Card innerClassName="flex flex-col gap-3">
              <h3 className="font-display text-xl font-bold text-text-primary">
                ¿El código fuente es 100% propiedad de nuestra empresa?
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Sí. Al finalizar el proyecto transferimos el repositorio Git completo, la base de datos y la documentación técnica. No cobramos licencias por usuario ni te atamos a un proveedor único.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-3">
              <h3 className="font-display text-xl font-bold text-text-primary">
                ¿Cuánto tiempo toma lanzar un MVP o sistema interno?
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Un portal B2B o sistema interno enfocado en resolver un proceso clave suele lanzarse en 4 a 6 semanas. Plataformas SaaS completas o ERPs multi-módulo toman entre 8 y 12 semanas por entregas incrementales.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-3">
              <h3 className="font-display text-xl font-bold text-text-primary">
                ¿Cuáles son los rangos de inversión en USD en Venezuela?
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Los sistemas internos y portales iniciales parten desde $2,000–$4,500 USD según complejidad e integraciones. Productos SaaS o arquitecturas empresariales a medida se cotizan por hitos tras definir el alcance técnico.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-3">
              <h3 className="font-display text-xl font-bold text-text-primary">
                ¿Cómo manejan el soporte y la escalabilidad futura?
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Incluimos garantía técnica post-lanzamiento y planes opcionales de evolución continua para sumar módulos, integraciones con bancos o pasarelas y nuevas capacidades conforme crece tu operación.
              </p>
            </Card>
          </div>
        </SectionWrapper>

        {/* Related Guides */}
        <SectionWrapper size="default">
          <div className="flex flex-col gap-4 mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Recursos de arquitectura y negocio
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-text-primary max-w-2xl">
              Guías relacionadas
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link href="/blog/cuanto-cuesta-desarrollar-software-a-medida-venezuela" className="group block">
              <Card className="h-full transition-colors group-hover:border-accent/40" innerClassName="flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent">Presupuesto</span>
                  <h3 className="font-display text-xl font-bold text-text-primary group-hover:text-accent transition-colors">
                    Cuánto cuesta desarrollar software a medida en Venezuela
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    Rangos reales en USD, qué variables suben o bajan el costo y cómo estructurar un MVP rentable.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  <span>Leer guía</span>
                  <ArrowRight weight="bold" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Card>
            </Link>

            <Link href="/blog/software-a-medida-vs-saas-empresas-venezuela" className="group block">
              <Card className="h-full transition-colors group-hover:border-accent/40" innerClassName="flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent">Decisión</span>
                  <h3 className="font-display text-xl font-bold text-text-primary group-hover:text-accent transition-colors">
                    Software a medida vs. SaaS: qué conviene a tu empresa
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    Cuándo pagar licencias mensuales tiene sentido y cuándo construir tu propia plataforma ahorra dinero.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  <span>Leer guía</span>
                  <ArrowRight weight="bold" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Card>
            </Link>

            <Link href="/blog/reemplazar-excel-por-sistema-web-empresas-venezuela" className="group block">
              <Card className="h-full transition-colors group-hover:border-accent/40" innerClassName="flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent">Operaciones</span>
                  <h3 className="font-display text-xl font-bold text-text-primary group-hover:text-accent transition-colors">
                    Cómo reemplazar Excel por un sistema web interno
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    Señales de que tus hojas de cálculo frenan tus ventas y cómo migrar sin perder datos históricos.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  <span>Leer guía</span>
                  <ArrowRight weight="bold" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Card>
            </Link>

            <Link href="/blog/desarrollo-portal-de-clientes-b2b-venezuela" className="group block">
              <Card className="h-full transition-colors group-hover:border-accent/40" innerClassName="flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent">Portales B2B</span>
                  <h3 className="font-display text-xl font-bold text-text-primary group-hover:text-accent transition-colors">
                    Desarrollo de portales de clientes B2B para empresas
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    Cómo habilitar pedidos, facturación y seguimiento en línea 24/7 para tus clientes corporativos.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  <span>Leer guía</span>
                  <ArrowRight weight="bold" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Card>
            </Link>
          </div>
        </SectionWrapper>

        {/* Bottom CTA */}
        <SectionWrapper size="default">
          <div className="rounded-3xl border border-white/10 bg-surface/60 p-8 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex flex-col gap-3 max-w-2xl">
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-text-primary">
                ¿Listo para construir el software que tu operación necesita?
              </h2>
              <p className="text-text-secondary leading-relaxed">
                Evaluamos tus requerimientos, definimos la arquitectura técnica y trazamos un roadmap claro de entrega.
              </p>
            </div>
            <WhatsAppLink
              source="desarrollo_software_cta"
              message={WHATSAPP_MESSAGES.software_es}
              className="shrink-0 inline-flex items-center justify-center gap-2.5 rounded-xl bg-accent text-bg px-6 py-3.5 text-sm font-semibold tracking-tight hover:bg-accent-hover transition-all active:scale-[0.98] shadow-lg shadow-accent/15"
            >
              <WhatsappLogo weight="fill" className="w-5 h-5" />
              <span>Cotizar por WhatsApp</span>
            </WhatsAppLink>
          </div>
        </SectionWrapper>
      </div>

      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Desarrollo de Software a Medida en Venezuela",
            "provider": { "@type": "Organization", "name": "Nevox" },
            "areaServed": "Venezuela",
            "serviceType": "Desarrollo de Software a Medida"
          })
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Inicio",
                "item": absoluteUrl("/")
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Desarrollo de Software",
                "item": absoluteUrl("/desarrollo-software")
              }
            ]
          })
        }}
      />
    </main>
  );
}
