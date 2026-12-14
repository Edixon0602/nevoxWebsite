import { Metadata } from "next";
import { absoluteUrl } from "@/lib/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Card } from "@/components/ui/Card";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { WHATSAPP_MESSAGES } from "@/lib/whatsapp";
import {
  ArrowRight,
  Megaphone,
  ChartLineUp,
  VideoCamera,
  Funnel,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "Agencia de Marketing Digital y Redes Sociales en Venezuela | Nevox",
  description:
    "Agencia de marketing digital y gestión de redes sociales en Venezuela. Escalamos tus ventas con Meta Ads, contenido en video y embudos a WhatsApp y CRM.",
  alternates: {
    canonical: "/marketing-digital",
    languages: {
      es: "/marketing-digital",
      en: "/en/marketing-digital",
      "x-default": "/marketing-digital",
    },
  },
  openGraph: {
    title: "Agencia de Marketing Digital y Redes Sociales en Venezuela | Nevox",
    description:
      "Agencia de marketing digital y gestión de redes sociales en Venezuela. Escalamos tus ventas con Meta Ads, contenido en video y embudos a WhatsApp y CRM.",
    url: absoluteUrl("/marketing-digital"),
    siteName: "Nevox",
    locale: "es_ES",
    type: "website",
  },
};

export default function MarketingDigital() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Navbar />

      <div className="w-full flex flex-col gap-0 overflow-hidden">
        {/* Marketing Hero */}
        <SectionWrapper size="hero" className="relative flex items-center pt-24">
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-end opacity-20">
            <div className="absolute w-[60vw] h-[60vw] rounded-full bg-accent/20 blur-[100px] mix-blend-screen" />
          </div>

          <div className="relative z-10 flex flex-col gap-6 max-w-4xl">
            <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight text-text-primary leading-[1.08]">
              Marketing digital y redes sociales conectadas a ventas reales.
            </h1>
            <p className="text-lg md:text-xl text-text-secondary leading-relaxed text-balance max-w-2xl mb-4">
              No hacemos publicaciones de relleno. Construimos sistemas de crecimiento con gestión estratégica de redes, pauta en Meta Ads, producción de video y embudos medibles integrados a tu WhatsApp y CRM.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <WhatsAppLink
                source="marketing_digital_hero"
                message={WHATSAPP_MESSAGES.marketing_es}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-accent text-bg px-6 py-3 text-sm font-semibold tracking-tight hover:bg-accent-hover transition-all active:scale-[0.98] shadow-lg shadow-accent/15"
              >
                <WhatsappLogo weight="fill" className="w-5 h-5" />
                <span>Evaluar estrategia por WhatsApp</span>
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

        {/* Marketing Capabilities Grid */}
        <SectionWrapper size="default" className="bg-surface/30">
          <div id="soluciones" className="flex flex-col mb-16 scroll-mt-24">
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-text-primary max-w-2xl">
              Growth, Contenido y Performance con Retorno Medible
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <Card className="group" innerClassName="flex flex-col gap-6">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ring-1 ring-white/10 mb-2">
                <Megaphone weight="duotone" className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-2xl font-bold text-text-primary">
                Gestión Estratégica de Redes Sociales
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Posicionamiento de marca en Instagram, TikTok y LinkedIn con calendarios editoriales orientados a autoridad, demanda y retención. Sin métricas de vanidad: cada pieza responde a una etapa del embudo comercial.
              </p>
            </Card>

            <Card className="group" innerClassName="flex flex-col gap-6">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ring-1 ring-white/10 mb-2">
                <ChartLineUp weight="duotone" className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-2xl font-bold text-text-primary">
                Meta Ads &amp; Performance
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Campañas de adquisición y remarketing en Meta Ads con estructura de testeo creativo, píxel y Conversions API configurados para optimizar por leads calificados, costo por conversación y retorno de inversión.
              </p>
            </Card>

            <Card className="group" innerClassName="flex flex-col gap-6">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ring-1 ring-white/10 mb-2">
                <VideoCamera weight="duotone" className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-2xl font-bold text-text-primary">
                Producción de Contenido &amp; Video (Reels/Shorts)
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Guionización, dirección y edición de video vertical de alto impacto para Reels, TikTok y anuncios pagados. Diseñamos ganchos visuales, ritmo narrativo y piezas que captan atención en los primeros 3 segundos.
              </p>
            </Card>

            <Card className="group" innerClassName="flex flex-col gap-6">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ring-1 ring-white/10 mb-2">
                <Funnel weight="duotone" className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-2xl font-bold text-text-primary">
                Embudos de Conversión a WhatsApp &amp; CRM
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Conectamos tus campañas y redes directamente con WhatsApp Business, landing pages de alta conversión y tu CRM para capturar, calificar y hacer seguimiento automático a cada prospecto sin perder oportunidades.
              </p>
            </Card>
          </div>
        </SectionWrapper>

        {/* Bottom CTA */}
        <SectionWrapper size="default">
          <div className="rounded-3xl border border-white/10 bg-surface/60 p-8 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex flex-col gap-3 max-w-2xl">
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-text-primary">
                ¿Listo para convertir tus redes y pauta en un canal predecible?
              </h2>
              <p className="text-text-secondary leading-relaxed">
                Auditamos tu presencia actual, definimos la estrategia de contenido y pauta, y conectamos todo a tu flujo de ventas en WhatsApp y CRM.
              </p>
            </div>
            <WhatsAppLink
              source="marketing_digital_cta"
              message={WHATSAPP_MESSAGES.marketing_es}
              className="shrink-0 inline-flex items-center justify-center gap-2.5 rounded-xl bg-accent text-bg px-6 py-3.5 text-sm font-semibold tracking-tight hover:bg-accent-hover transition-all active:scale-[0.98] shadow-lg shadow-accent/15"
            >
              <WhatsappLogo weight="fill" className="w-5 h-5" />
              <span>Hablar por WhatsApp</span>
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
            name: "Agencia de Marketing Digital y Redes Sociales en Venezuela",
            provider: { "@type": "Organization", name: "Nevox" },
            areaServed: ["Venezuela", "LATAM"],
            serviceType: "Marketing Digital y Gestión de Redes Sociales",
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Inicio",
                item: absoluteUrl("/"),
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Marketing Digital",
                item: absoluteUrl("/marketing-digital"),
              },
            ],
          }),
        }}
      />
    </main>
  );
}
