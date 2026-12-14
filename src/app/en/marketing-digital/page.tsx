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
    </main>
  );
}
