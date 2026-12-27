import { Metadata } from "next";
import Link from "next/link";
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

        {/* Growth System in 3 Stages */}
        <SectionWrapper size="default">
          <div className="flex flex-col gap-4 mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Cómo escalamos tus ventas
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-text-primary max-w-2xl">
              Sistema Growth en 3 etapas
            </h2>
            <p className="text-text-secondary leading-relaxed max-w-2xl">
              Alineamos oferta, creatividad y pauta pagada con la capacidad real de cierre de tu equipo comercial.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <Card innerClassName="flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                Etapa 01
              </span>
              <h3 className="font-display text-2xl font-bold text-text-primary">
                Diagnóstico y oferta
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Auditamos tu posicionamiento, márgenes y cliente ideal. Definimos ángulos de venta claros, guiones base y la arquitectura del embudo para atraer prospectos con intención real de compra.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                Etapa 02
              </span>
              <h3 className="font-display text-2xl font-bold text-text-primary">
                Producción de contenido + pauta Meta Ads
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Creamos piezas de video vertical, diseños y copies orientados a conversión. Lanzamos campañas estructuradas en Meta Ads con testeo continuo de creativos, píxel y Conversions API.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                Etapa 03
              </span>
              <h3 className="font-display text-2xl font-bold text-text-primary">
                Captura y cierre medible en WhatsApp y CRM
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Cada clic aterriza en un flujo ordenado hacia WhatsApp Business o landing page conectado a tu CRM, permitiéndote medir costo por lead calificado, tasa de cierre y retorno real.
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
              Lo que debes saber antes de empezar
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <Card innerClassName="flex flex-col gap-3">
              <h3 className="font-display text-xl font-bold text-text-primary">
                ¿Qué incluyen los planes mensuales de marketing digital?
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Incluyen estrategia comercial mensual, guionización y edición de Reels/Shorts, diseño gráfico para feed y anuncios, gestión y optimización de campañas en Meta Ads, y reportes ejecutivos enfocados en leads y ventas.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-3">
              <h3 className="font-display text-xl font-bold text-text-primary">
                ¿Cómo se maneja el presupuesto de pauta en Meta Ads?
              </h3>
              <p className="text-text-secondary leading-relaxed">
                La inversión publicitaria se paga directamente desde la cuenta publicitaria de tu empresa a Meta, con total transparencia. Nosotros administramos la estrategia, segmentación y optimización diaria para maximizar cada dólar invertido.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-3">
              <h3 className="font-display text-xl font-bold text-text-primary">
                ¿En cuánto tiempo se ven leads reales?
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Las primeras conversaciones calificadas por pauta en Meta Ads llegan durante las primeras 2 semanas tras el lanzamiento. Entre los días 30 y 60 optimizamos los creativos ganadores para estabilizar el costo por adquisición.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-3">
              <h3 className="font-display text-xl font-bold text-text-primary">
                ¿Cómo se integra con WhatsApp e inteligencia artificial?
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Podemos conectar tus campañas directamente con agentes de IA en WhatsApp y tu CRM para responder en segundos, filtrar curiosos, agendar citas y asegurar que ningún lead pagado se pierda por falta de seguimiento.
              </p>
            </Card>
          </div>
        </SectionWrapper>

        {/* Related Guides */}
        <SectionWrapper size="default">
          <div className="flex flex-col gap-4 mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Estrategia y presupuestos
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-text-primary max-w-2xl">
              Guías relacionadas
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link href="/blog/paquetes-precios-marketing-digital-redes-sociales-venezuela" className="group block">
              <Card className="h-full transition-colors group-hover:border-accent/40" innerClassName="flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent">Inversión</span>
                  <h3 className="font-display text-xl font-bold text-text-primary group-hover:text-accent transition-colors">
                    Paquetes y precios de marketing digital y redes en Venezuela
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    Qué debe incluir una tarifa mensual seria, cuánto destinar a pauta y cómo evitar métricas vacías.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  <span>Leer guía</span>
                  <ArrowRight weight="bold" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Card>
            </Link>

            <Link href="/blog/gestion-de-redes-sociales-venezuela" className="group block">
              <Card className="h-full transition-colors group-hover:border-accent/40" innerClassName="flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent">Redes Sociales</span>
                  <h3 className="font-display text-xl font-bold text-text-primary group-hover:text-accent transition-colors">
                    Gestión de redes sociales en Venezuela orientada a ventas
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    Cómo estructurar Instagram y TikTok para generar demanda constante y no solo alcance sin retorno.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  <span>Leer guía</span>
                  <ArrowRight weight="bold" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Card>
            </Link>

            <Link href="/blog/marketing-digital-venezuela-guia-completa" className="group block">
              <Card className="h-full transition-colors group-hover:border-accent/40" innerClassName="flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent">Guía Completa</span>
                  <h3 className="font-display text-xl font-bold text-text-primary group-hover:text-accent transition-colors">
                    Marketing digital en Venezuela: guía completa para empresas
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    Canales que mejor funcionan, costos de adquisición y cómo conectar pauta con WhatsApp y CRM.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  <span>Leer guía</span>
                  <ArrowRight weight="bold" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Card>
            </Link>

            <Link href="/blog/agencia-de-marketing-venezuela" className="group block">
              <Card className="h-full transition-colors group-hover:border-accent/40" innerClassName="flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent">Selección</span>
                  <h3 className="font-display text-xl font-bold text-text-primary group-hover:text-accent transition-colors">
                    Cómo elegir una agencia de marketing en Venezuela
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    Señales de alerta, entregables clave y preguntas que debes hacer antes de firmar un retainer.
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
