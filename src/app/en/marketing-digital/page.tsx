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
  title: "Digital Marketing, Social Media & Performance Growth | Nevox",
  description:
    "Performance-driven digital marketing, strategic social media management, Meta Ads, short-form video production, and WhatsApp & CRM conversion funnels.",
  alternates: {
    canonical: "/en/marketing-digital",
    languages: {
      es: "/marketing-digital",
      en: "/en/marketing-digital",
      "x-default": "/marketing-digital",
    },
  },
  openGraph: {
    title: "Digital Marketing, Social Media & Performance Growth | Nevox",
    description:
      "Performance-driven digital marketing, strategic social media management, Meta Ads, short-form video production, and WhatsApp & CRM conversion funnels.",
    url: absoluteUrl("/en/marketing-digital"),
    siteName: "Nevox",
    locale: "en_US",
    type: "website",
  },
};

export default function MarketingDigital_EN() {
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
              Digital marketing and social media wired directly to revenue.
            </h1>
            <p className="text-lg md:text-xl text-text-secondary leading-relaxed text-balance max-w-2xl mb-4">
              We don&apos;t do filler posts. We build growth systems combining strategic social media management, Meta Ads performance, short-form video production, and conversion funnels integrated with WhatsApp and your CRM.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <WhatsAppLink
                source="marketing_digital_hero"
                message={WHATSAPP_MESSAGES.marketing_en}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-accent text-bg px-6 py-3 text-sm font-semibold tracking-tight hover:bg-accent-hover transition-all active:scale-[0.98] shadow-lg shadow-accent/15"
              >
                <WhatsappLogo weight="fill" className="w-5 h-5" />
                <span>Discuss Strategy on WhatsApp</span>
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

        {/* Marketing Capabilities Grid */}
        <SectionWrapper size="default" className="bg-surface/30">
          <div id="solutions" className="flex flex-col mb-16 scroll-mt-24">
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-text-primary max-w-2xl">
              Growth, Content &amp; Performance with Measurable ROI
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <Card className="group" innerClassName="flex flex-col gap-6">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ring-1 ring-white/10 mb-2">
                <Megaphone weight="duotone" className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-2xl font-bold text-text-primary">
                Strategic Social Media Management
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Brand positioning across Instagram, TikTok, and LinkedIn with editorial calendars built for authority, demand generation, and retention. Zero vanity metrics—every asset serves a stage of your sales funnel.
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
                Acquisition and retargeting campaigns on Meta Ads backed by structured creative testing, Pixel, and Conversions API tracking—optimized for qualified leads, cost per conversation, and measurable return on ad spend.
              </p>
            </Card>

            <Card className="group" innerClassName="flex flex-col gap-6">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ring-1 ring-white/10 mb-2">
                <VideoCamera weight="duotone" className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-2xl font-bold text-text-primary">
                Content &amp; Video Production (Reels/Shorts)
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Scripting, creative direction, and high-retention vertical video editing for Reels, TikTok, and paid social ads. We engineer visual hooks and pacing that capture attention in the first three seconds.
              </p>
            </Card>

            <Card className="group" innerClassName="flex flex-col gap-6">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ring-1 ring-white/10 mb-2">
                <Funnel weight="duotone" className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-2xl font-bold text-text-primary">
                WhatsApp &amp; CRM Conversion Funnels
              </h3>
              <p className="text-text-secondary leading-relaxed">
                We connect your ads and social channels directly to WhatsApp Business, high-converting landing pages, and your CRM to capture, qualify, and follow up with every prospect automatically.
              </p>
            </Card>
          </div>
        </SectionWrapper>

        {/* 3-Stage Growth & Attribution System */}
        <SectionWrapper size="default">
          <div className="flex flex-col gap-4 mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Growth Architecture
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-text-primary max-w-2xl">
              3-Stage Growth &amp; Attribution System
            </h2>
            <p className="text-text-secondary leading-relaxed max-w-2xl">
              We align creative production, paid acquisition, and CRM attribution into one closed-loop revenue system so every dollar of ad spend is traceable to qualified pipeline.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <Card innerClassName="flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                Stage 1
              </span>
              <h3 className="font-display text-2xl font-bold text-text-primary">
                Offer &amp; Positioning Audit
              </h3>
              <p className="text-text-secondary leading-relaxed">
                We analyze your unit economics, ideal customer profile, competitor messaging, and landing experience. Before launching campaigns, we sharpen your value proposition and set up clean Pixel and Conversions API tracking.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                Stage 2
              </span>
              <h3 className="font-display text-2xl font-bold text-text-primary">
                Creative Production &amp; Meta Ads Testing
              </h3>
              <p className="text-text-secondary leading-relaxed">
                We script, produce, and edit high-retention Reels, Shorts, and static ad angles, then run structured creative tests in Meta Ads to isolate winning hooks, lower cost per qualified conversation, and scale budget safely.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                Stage 3
              </span>
              <h3 className="font-display text-2xl font-bold text-text-primary">
                WhatsApp &amp; CRM Lead Conversion
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Instead of letting leads go cold in an inbox, we route ad traffic into WhatsApp Business and your CRM with automated qualification, follow-up sequences, and revenue attribution back to the exact campaign that generated the deal.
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
              How Our Growth Retainers Work
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <Card innerClassName="flex flex-col gap-3">
              <h3 className="font-display text-xl font-bold text-text-primary">
                What monthly deliverables are included?
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Depending on your tier, monthly deliverables include strategic content calendars, scripted and edited short-form Reels/TikToks, static ad creatives, full Meta Ads campaign management, landing page optimization, and bi-weekly ROI reporting.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-3">
              <h3 className="font-display text-xl font-bold text-text-primary">
                How do ad spend and management fees work?
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Your ad spend is paid directly to Meta from your own Business Manager account for 100% billing transparency. Our monthly management fee covers strategy, creative production, media buying, and funnel optimization—starting from $750 USD/month.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-3">
              <h3 className="font-display text-xl font-bold text-text-primary">
                What is the expected ramp time to see measurable results?
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Tracking, offer alignment, and initial ad campaigns go live within the first 10 to 14 days. Weeks 3 to 6 focus on creative testing and audience calibration, with predictable cost-per-lead optimization compounding by month two.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-3">
              <h3 className="font-display text-xl font-bold text-text-primary">
                How do you integrate WhatsApp and CRM automation?
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Because Nevox also builds custom automation and AI agents, we can connect your Click-to-WhatsApp ads directly to an intelligent qualification bot and sync every lead, tag, and deal stage into HubSpot, Pipedrive, or Odoo automatically.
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
                    Qualify inbound ad leads 24/7 on WhatsApp and automate CRM follow-ups with custom n8n workflows.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  <span>Explore automation</span>
                  <ArrowRight weight="bold" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Card>
            </Link>

            <Link href="/en/desarrollo-software" className="group block">
              <Card className="h-full transition-colors group-hover:border-accent/40" innerClassName="flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent">Engineering</span>
                  <h3 className="font-display text-xl font-bold text-text-primary group-hover:text-accent transition-colors">
                    Custom Software Development
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    High-converting web platforms, B2B client portals, and custom SaaS products built with Next.js.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  <span>Explore software</span>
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
                    See how our software engineering, AI automation, and digital marketing teams work together.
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
                Ready to turn social media and ads into a predictable pipeline?
              </h2>
              <p className="text-text-secondary leading-relaxed">
                We audit your current presence, map out your content and paid media strategy, and wire everything into your WhatsApp and CRM sales flow.
              </p>
            </div>
            <WhatsAppLink
              source="marketing_digital_cta"
              message={WHATSAPP_MESSAGES.marketing_en}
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
            name: "Digital Marketing, Social Media & Performance Growth",
            provider: { "@type": "Organization", name: "Nevox" },
            areaServed: ["Venezuela", "LATAM"],
            serviceType: "Digital Marketing & Social Media Management",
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
                name: "Home",
                item: absoluteUrl("/en"),
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Digital Marketing",
                item: absoluteUrl("/en/marketing-digital"),
              },
            ],
          }),
        }}
      />
    </main>
  );
}
