import { Metadata } from "next";
import { absoluteUrl } from "@/lib/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Card } from "@/components/ui/Card";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { WHATSAPP_MESSAGES } from "@/lib/whatsapp";
import { ArrowRight, Browsers, UsersThree, Database, PlugsConnected, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "Desarrollo de Software a Medida en Venezuela | Nevox",
  description: "Desarrollamos aplicaciones web, plataformas SaaS, portales de clientes B2B, sistemas internos e integraciones cloud con Next.js y TypeScript para empresas en Venezuela y LATAM.",
  alternates: {
    canonical: '/desarrollo-software',
    languages: {
      es: '/desarrollo-software',
      en: '/en/desarrollo-software',
      'x-default': '/desarrollo-software',
    },
  },
  openGraph: {
    title: "Desarrollo de Software a Medida en Venezuela | Nevox",
    description: "Desarrollamos aplicaciones web, plataformas SaaS, portales de clientes B2B, sistemas internos e integraciones cloud con Next.js y TypeScript para empresas en Venezuela y LATAM.",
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
