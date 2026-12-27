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

        {/* Sprint-Based Engineering Process */}
        <SectionWrapper size="default">
          <div className="flex flex-col gap-4 mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Delivery Model
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-text-primary max-w-2xl">
              Sprint-Based Engineering Process
            </h2>
            <p className="text-text-secondary leading-relaxed max-w-2xl">
              We ship production software in predictable weekly cycles so your stakeholders review real functionality early, validate business logic, and launch without months of silent development.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <Card innerClassName="flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                Phase 1 · Week 1
              </span>
              <h3 className="font-display text-2xl font-bold text-text-primary">
                Architecture &amp; Scope
              </h3>
              <p className="text-text-secondary leading-relaxed">
                We define user roles, data models, third-party API dependencies, and security boundaries. You receive a clear technical blueprint, PostgreSQL schema plan, and sprint-by-sprint milestone schedule before any engineering begins.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                Phase 2 · Weekly Cycles
              </span>
              <h3 className="font-display text-2xl font-bold text-text-primary">
                Weekly Shipped Sprints in Next.js, TypeScript &amp; PostgreSQL
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Every week we deploy working features to a staging environment for your team to test. We build with strict TypeScript, modular React components, and relational PostgreSQL schemas designed for long-term maintainability.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                Phase 3 · Launch &amp; Handoff
              </span>
              <h3 className="font-display text-2xl font-bold text-text-primary">
                Cloud Deployment &amp; 100% Code Ownership
              </h3>
              <p className="text-text-secondary leading-relaxed">
                We configure production hosting, automated backups, monitoring, and CI/CD pipelines under your company accounts. Upon completion, you own 100% of the Git repository, intellectual property, and cloud infrastructure.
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
              Technical &amp; Commercial Clarity
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <Card innerClassName="flex flex-col gap-3">
              <h3 className="font-display text-xl font-bold text-text-primary">
                Do we receive 100% source code ownership?
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Yes. Everything we build is committed directly to a private Git repository owned by your organization, with full intellectual property rights, documentation, and zero proprietary vendor lock-in.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-3">
              <h3 className="font-display text-xl font-bold text-text-primary">
                What is the timeline for an MVP versus a full platform?
              </h3>
              <p className="text-text-secondary leading-relaxed">
                A focused MVP, internal admin panel, or B2B client portal typically launches in 4 to 8 weeks. Larger multi-tenant SaaS platforms, complex billing workflows, or deep ERP replacements run 8 to 14 weeks across structured two-week release milestones.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-3">
              <h3 className="font-display text-xl font-bold text-text-primary">
                What are the typical USD investment ranges?
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Focused internal tools, API integrations, and validated MVP builds generally start between $2,500 and $6,000 USD. Comprehensive SaaS products and enterprise platforms with custom permissions are quoted per phase after a free technical scoping session.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-3">
              <h3 className="font-display text-xl font-bold text-text-primary">
                Do you provide ongoing support and feature scaling after launch?
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Yes. After launch, you can opt into a monthly engineering retainer for new feature sprints, dependency updates, performance tuning, and SLA monitoring—or hand the clean codebase off to an internal team anytime.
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
            <Link href="/en/automatizacion" className="group block">
              <Card className="h-full transition-colors group-hover:border-accent/40" innerClassName="flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent">Automation &amp; AI</span>
                  <h3 className="font-display text-xl font-bold text-text-primary group-hover:text-accent transition-colors">
                    AI Automation &amp; Custom Agents
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    Connect your software with n8n workflows, WhatsApp AI agents, and automated CRM/ERP pipelines.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  <span>Explore automation</span>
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
                    Drive qualified B2B and consumer demand into your new platform with paid social and WhatsApp funnels.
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
                    Discover how we combine custom software, AI automation, and performance marketing for scaling companies.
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
                "name": "Custom Software",
                "item": absoluteUrl("/en/desarrollo-software")
              }
            ]
          })
        }}
      />
    </main>
  );
}
