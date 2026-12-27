import { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl } from "@/lib/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Card } from "@/components/ui/Card";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { WHATSAPP_MESSAGES } from "@/lib/whatsapp";
import { ArrowRight, Robot, Infinity, ChartBar, Gear, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "AI Automation Agency & Custom Business Agents | Nevox",
  description: "AI automation agency building custom AI agents, n8n workflow integrations, CRM & ERP orchestration, and real-time BI dashboards for growing teams.",
  alternates: {
    canonical: '/en/automatizacion',
    languages: {
      es: '/automatizacion',
      en: '/en/automatizacion',
      'x-default': '/automatizacion',
    },
  },
  openGraph: {
    title: "AI Automation Agency & Custom Business Agents | Nevox",
    description: "AI automation agency building custom AI agents, n8n workflow integrations, CRM & ERP orchestration, and real-time BI dashboards for growing teams.",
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

        {/* Implementation Sprints */}
        <SectionWrapper size="default">
          <div className="flex flex-col gap-4 mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Implementation Methodology
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-text-primary max-w-2xl">
              How We Implement in 3 Sprints
            </h2>
            <p className="text-text-secondary leading-relaxed max-w-2xl">
              We move from operational diagnosis to production-grade workflows without disrupting your daily operations or locking your team into endless discovery cycles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <Card innerClassName="flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                Week 1
              </span>
              <h3 className="font-display text-2xl font-bold text-text-primary">
                Process Audit &amp; Architecture
              </h3>
              <p className="text-text-secondary leading-relaxed">
                We map operational bottlenecks across sales, support, and back-office administration. Together we prioritize high-ROI workflows, audit API availability, and define measurable time-saved, SLA, and lead conversion targets before writing a single integration or deploying any agent.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                Weeks 2–3
              </span>
              <h3 className="font-display text-2xl font-bold text-text-primary">
                Workflow &amp; AI Agent Build with n8n &amp; APIs
              </h3>
              <p className="text-text-secondary leading-relaxed">
                We engineer resilient n8n workflows, train custom AI agents on your internal knowledge base for WhatsApp and web chat, and wire your CRM, ERP, billing tools, and spreadsheets together with structured error handling, fallback routing, and automated retries.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                Week 4+
              </span>
              <h3 className="font-display text-2xl font-bold text-text-primary">
                Monitoring &amp; Scale
              </h3>
              <p className="text-text-secondary leading-relaxed">
                We validate live edge cases with your team, configure automated failure alerts and execution logs, benchmark response times and lead qualification rates, and prepare your automation stack to expand into additional departments.
              </p>
            </Card>
          </div>
        </SectionWrapper>

        {/* FAQ */}
        <SectionWrapper size="default" className="bg-surface/30">
          <div className="flex flex-col gap-4 mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Frequently Asked Questions
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-text-primary max-w-2xl">
              Key Questions Before Automating
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <Card innerClassName="flex flex-col gap-3">
              <h3 className="font-display text-xl font-bold text-text-primary">
                How long does it take to deploy an AI agent or RPA workflow?
              </h3>
              <p className="text-text-secondary leading-relaxed">
                A focused WhatsApp qualification agent or a point-to-point integration between your CRM and invoicing system typically ships to production in 2 to 3 weeks. Multi-department ecosystems involving custom ERP endpoints, approval queues, and reporting pipelines take 4 to 6 weeks.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-3">
              <h3 className="font-display text-xl font-bold text-text-primary">
                What are the typical USD investment tiers?
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Targeted automations and starter AI agents begin at $600–$1,200 USD depending on integration complexity and channel volume. Full multi-channel architectures with BI dashboards, human handoff rules, and custom business logic are scoped transparently after a free technical discovery call.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-3">
              <h3 className="font-display text-xl font-bold text-text-primary">
                Which CRM, ERP, and WhatsApp systems do you integrate?
              </h3>
              <p className="text-text-secondary leading-relaxed">
                We integrate with the official WhatsApp Business API, HubSpot, Pipedrive, Salesforce, Odoo, Zoho, Google Workspace, Notion, Airtable, and proprietary ERPs or SQL databases that expose REST APIs or webhooks.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-3">
              <h3 className="font-display text-xl font-bold text-text-primary">
                Who owns the workflows, and how is data privacy handled?
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Your company retains 100% ownership of the n8n workflows, API credentials, and prompt architecture. We never train public AI models on your proprietary business data, and all customer records remain encrypted under your controlled cloud environment with role-based access.
              </p>
            </Card>
          </div>
        </SectionWrapper>

        {/* Related Capabilities */}
        <SectionWrapper size="default">
          <div className="flex flex-col gap-4 mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Integrated Engineering &amp; Growth
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-text-primary max-w-2xl">
              Related Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/en/desarrollo-software" className="group block">
              <Card className="h-full transition-colors group-hover:border-accent/40" innerClassName="flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent">Engineering</span>
                  <h3 className="font-display text-xl font-bold text-text-primary group-hover:text-accent transition-colors">
                    Custom Software Development
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    B2B portals, SaaS platforms, internal tools, and PostgreSQL APIs built with Next.js and TypeScript.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  <span>Explore software</span>
                  <ArrowRight weight="bold" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Card>
            </Link>

            <Link href="/en/marketing-digital" className="group block">
              <Card className="h-full transition-colors group-hover:border-accent/40" innerClassName="flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent">Growth</span>
                  <h3 className="font-display text-xl font-bold text-text-primary group-hover:text-accent transition-colors">
                    Digital Marketing &amp; Meta Ads
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    Performance creative, paid acquisition, and WhatsApp lead funnels wired directly into your CRM.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  <span>Explore marketing</span>
                  <ArrowRight weight="bold" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Card>
            </Link>

            <Link href="/en" className="group block">
              <Card className="h-full transition-colors group-hover:border-accent/40" innerClassName="flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent">Overview</span>
                  <h3 className="font-display text-xl font-bold text-text-primary group-hover:text-accent transition-colors">
                    Nevox Technology &amp; Growth Hub
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    See how our engineering, automation, and acquisition teams work together under one roof.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  <span>Back to home</span>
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
            "name": "AI Automation Agency & Custom Business Agents",
            "provider": { "@type": "Organization", "name": "Nevox" },
            "areaServed": ["Venezuela", "LATAM"],
            "serviceType": "Process Automation and Artificial Intelligence"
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
                "name": "Home",
                "item": absoluteUrl("/en")
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Automation & AI",
                "item": absoluteUrl("/en/automatizacion")
              }
            ]
          })
        }}
      />
    </main>
  );
}
