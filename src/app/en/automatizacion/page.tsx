import { Metadata } from "next";
import { absoluteUrl } from "@/lib/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Card } from "@/components/ui/Card";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { WHATSAPP_MESSAGES } from "@/lib/whatsapp";
import { ArrowRight, Robot, Infinity, ChartBar, Gear, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "AI Automation & Custom Agents | Nevox",
  description: "Automate your business with custom AI agents, RPA workflow integrations, CRM orchestration, and real-time BI dashboards.",
  alternates: {
    canonical: '/en/automatizacion',
    languages: {
      es: '/automatizacion',
      en: '/en/automatizacion',
      'x-default': '/automatizacion',
    },
  },
  openGraph: {
    title: "AI Automation & Custom Agents | Nevox",
    description: "Automate your business with custom AI agents, RPA workflow integrations, CRM orchestration, and real-time BI dashboards.",
    url: absoluteUrl('/en/automatizacion'),
    siteName: "Nevox",
    locale: "en_US",
    type: "website",
  },
};

export default function Automatizacion_EN() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Navbar />
      
      <div className="w-full flex flex-col gap-0 overflow-hidden">
        
        {/* IA Hero */}
        <SectionWrapper size="hero" className="relative flex items-center pt-24">
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-end opacity-20">
            <div className="absolute w-[60vw] h-[60vw] rounded-full bg-accent/20 blur-[100px] mix-blend-screen" />
          </div>
          
          <div className="relative z-10 flex flex-col gap-6 max-w-4xl">
            <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight text-text-primary leading-[1.08]">
              Process automation and custom AI agents for businesses.
            </h1>
            <p className="text-lg md:text-xl text-text-secondary leading-relaxed text-balance max-w-2xl mb-4">
              We eliminate repetitive manual work by connecting your existing tools, orchestrating workflows with n8n, and deploying AI models trained on your business data.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <WhatsAppLink
                source="automatizacion_hero"
                message={WHATSAPP_MESSAGES.automatizacion_en}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-accent text-bg py-3.5 px-7 text-sm font-semibold tracking-tight hover:bg-accent-hover transition-all active:scale-[0.98] shadow-lg shadow-accent/15"
              >
                <WhatsappLogo weight="fill" className="w-5 h-5" />
                <span>Chat on WhatsApp</span>
              </WhatsAppLink>
              <a
                href="#soluciones"
                className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-text-primary hover:bg-white/[0.08] hover:border-white/20 transition-all"
              >
                <span>Explore Solutions</span>
                <ArrowRight weight="bold" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </SectionWrapper>

        {/* Automation Services Grid */}
        <SectionWrapper size="default" className="bg-surface/30">
          <div id="soluciones" className="flex flex-col mb-16 scroll-mt-24">
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-text-primary max-w-2xl">
              Our Tech Solutions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            
            <Card className="group" innerClassName="flex flex-col gap-6">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ring-1 ring-white/10 mb-2">
                <Robot weight="duotone" className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-2xl font-bold text-text-primary">Intelligent Agents (FlowBot)</h3>
              <p className="text-text-secondary leading-relaxed">
                We train conversational AI agents with your data. They answer questions, qualify leads, and book appointments 24/7 with zero human interaction.
              </p>
            </Card>

            <Card className="group" innerClassName="flex flex-col gap-6">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ring-1 ring-white/10 mb-2">
                <Infinity weight="duotone" className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-2xl font-bold text-text-primary">Process Automation (RPA)</h3>
              <p className="text-text-secondary leading-relaxed">
                We connect your CRM, email, ERP, and marketing tools so information flows seamlessly, eliminating typos and delays.
              </p>
            </Card>

            <Card className="group" innerClassName="flex flex-col gap-6">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ring-1 ring-white/10 mb-2">
                <ChartBar weight="duotone" className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-2xl font-bold text-text-primary">Business Intelligence & Dashboards</h3>
              <p className="text-text-secondary leading-relaxed">
                We centralize your sales, marketing, and operations data into visual, real-time dashboards for data-driven decisions.
              </p>
            </Card>

            <Card className="group" innerClassName="flex flex-col gap-6">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ring-1 ring-white/10 mb-2">
                <Gear weight="duotone" className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-2xl font-bold text-text-primary">AI Consulting</h3>
              <p className="text-text-secondary leading-relaxed">
                We evaluate your company's technical viability and draw a roadmap to implement artificial intelligence in your core processes.
              </p>
            </Card>

          </div>
        </SectionWrapper>

        {/* Bottom CTA */}
        <SectionWrapper size="default">
          <div className="rounded-3xl border border-white/10 bg-surface/60 p-8 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex flex-col gap-3 max-w-2xl">
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-text-primary">
                Ready to automate your operations with AI?
              </h2>
              <p className="text-text-secondary leading-relaxed">
                Tell us which workflows you want to streamline and we will design a custom automation or AI agent for your team.
              </p>
            </div>
            <WhatsAppLink
              source="automatizacion_cta"
              message={WHATSAPP_MESSAGES.automatizacion_en}
              className="shrink-0 inline-flex items-center justify-center gap-2.5 rounded-xl bg-accent text-bg px-6 py-3.5 text-sm font-semibold tracking-tight hover:bg-accent-hover transition-all active:scale-[0.98] shadow-lg shadow-accent/15"
            >
              <WhatsappLogo weight="fill" className="w-5 h-5" />
              <span>Chat on WhatsApp</span>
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
            "name": "AI Automation & Custom Agents",
            "provider": { "@type": "Organization", "name": "Nevox" },
            "areaServed": ["Venezuela", "LATAM"],
            "serviceType": "Process Automation and Artificial Intelligence"
          })
        }}
      />
    </main>
  );
}
