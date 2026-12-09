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
  title: "Custom Software Development for Growing Businesses | Nevox",
  description: "We build custom web applications, SaaS platforms, B2B client portals, internal systems, and cloud API integrations with Next.js and TypeScript.",
  alternates: {
    canonical: '/en/desarrollo-software',
    languages: {
      es: '/desarrollo-software',
      en: '/en/desarrollo-software',
      'x-default': '/desarrollo-software',
    },
  },
  openGraph: {
    title: "Custom Software Development for Growing Businesses | Nevox",
    description: "We build custom web applications, SaaS platforms, B2B client portals, internal systems, and cloud API integrations with Next.js and TypeScript.",
    url: absoluteUrl('/en/desarrollo-software'),
    siteName: "Nevox",
    locale: "en_US",
    type: "website",
  },
};

export default function DesarrolloSoftware_EN() {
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
              Custom software engineering for growing businesses.
            </h1>
            <p className="text-lg md:text-xl text-text-secondary leading-relaxed text-balance max-w-2xl mb-4">
              We design and build web platforms, B2B portals, internal tools, and cloud APIs with Next.js and TypeScript to replace fragile spreadsheets and scale operations.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <WhatsAppLink
                source="desarrollo_software_hero"
                message={WHATSAPP_MESSAGES.software_en}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-accent text-bg px-6 py-3 text-sm font-semibold tracking-tight hover:bg-accent-hover transition-all active:scale-[0.98] shadow-lg shadow-accent/15"
              >
                <WhatsappLogo weight="fill" className="w-5 h-5" />
                <span>Get a Quote on WhatsApp</span>
              </WhatsAppLink>
              <a
                href="#solutions"
                className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-3 text-sm font-medium text-text-primary hover:bg-white/[0.08] hover:border-white/20 transition-all"
              >
                <span>Explore Capabilities</span>
                <ArrowRight weight="bold" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </SectionWrapper>

        {/* Software Capabilities Grid */}
        <SectionWrapper size="default" className="bg-surface/30">
          <div id="solutions" className="flex flex-col mb-16 scroll-mt-24">
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-text-primary max-w-2xl">
              Custom Architecture &amp; Digital Products
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <Card className="group" innerClassName="flex flex-col gap-6">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ring-1 ring-white/10 mb-2">
                <Browsers weight="duotone" className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-2xl font-bold text-text-primary">Web Applications &amp; SaaS</h3>
              <p className="text-text-secondary leading-relaxed">
                Fast, secure, and scalable web platforms built with Next.js, React, and TypeScript. Ideal for launching B2B products, validated MVPs, or digitizing core workflows without technical debt.
              </p>
            </Card>

            <Card className="group" innerClassName="flex flex-col gap-6">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ring-1 ring-white/10 mb-2">
                <UsersThree weight="duotone" className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-2xl font-bold text-text-primary">B2B Client Portals</h3>
              <p className="text-text-secondary leading-relaxed">
                Private portals with authentication, order management, invoice downloads, project tracking, and self-service workflows so your clients operate 24/7 without manual support bottlenecks.
              </p>
            </Card>

            <Card className="group" innerClassName="flex flex-col gap-6">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ring-1 ring-white/10 mb-2">
                <Database weight="duotone" className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-2xl font-bold text-text-primary">Internal Systems &amp; Lightweight ERP</h3>
              <p className="text-text-secondary leading-relaxed">
                We replace scattered spreadsheets with centralized admin panels featuring role-based access control, inventory tracking, payment reconciliation, and real-time operational reporting.
              </p>
            </Card>

            <Card className="group" innerClassName="flex flex-col gap-6">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ring-1 ring-white/10 mb-2">
                <PlugsConnected weight="duotone" className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-2xl font-bold text-text-primary">APIs &amp; Cloud Integrations</h3>
              <p className="text-text-secondary leading-relaxed">
                We connect your proprietary systems with payment gateways, CRMs, ERPs, WhatsApp Business API, and cloud services through secure endpoints, webhooks, and PostgreSQL databases.
              </p>
            </Card>
          </div>
        </SectionWrapper>

        {/* Bottom CTA */}
        <SectionWrapper size="default">
          <div className="rounded-3xl border border-white/10 bg-surface/60 p-8 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex flex-col gap-3 max-w-2xl">
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-text-primary">
                Ready to build the software your operation needs?
              </h2>
              <p className="text-text-secondary leading-relaxed">
                We assess your requirements, define the technical architecture, and map out a clear delivery roadmap.
              </p>
            </div>
            <WhatsAppLink
              source="desarrollo_software_cta"
              message={WHATSAPP_MESSAGES.software_en}
              className="shrink-0 inline-flex items-center justify-center gap-2.5 rounded-xl bg-accent text-bg px-6 py-3.5 text-sm font-semibold tracking-tight hover:bg-accent-hover transition-all active:scale-[0.98] shadow-lg shadow-accent/15"
            >
              <WhatsappLogo weight="fill" className="w-5 h-5" />
              <span>Get a Quote on WhatsApp</span>
            </WhatsAppLink>
          </div>
        </SectionWrapper>
      </div>

      <Footer lang="en" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Custom Software Development for Growing Businesses",
            "provider": { "@type": "Organization", "name": "Nevox" },
            "areaServed": ["Venezuela", "LATAM"],
            "serviceType": "Custom Software Development"
          })
        }}
      />
    </main>
  );
}
