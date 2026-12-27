import { Metadata } from "next";
import { SITE_URL, absoluteUrl } from "@/lib/site";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { Problem } from "@/components/sections/Problem";
import { Services } from "@/components/sections/Services";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Benefits } from "@/components/sections/Benefits";
import { FAQ, HOME_FAQS } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/layout/Footer";

const FALLBACK_HOME_FAQS_EN = [
  {
    q: "How long does it take to implement a solution?",
    a: "Process automations and AI agents deliver impact and time savings from the first week of deployment. Custom software projects run in agile sprints with continuous functional deliveries, reaching a working MVP in 4 to 8 weeks.",
  },
  {
    q: "What type of software and platforms do you build?",
    a: "We build modern web applications with Next.js, React, Node.js and TypeScript, SaaS platforms, B2B client portals, internal administrative dashboards and secure APIs.",
  },
  {
    q: "How do automations integrate with the tools we already use?",
    a: "We integrate non-invasively with your current stack: CRMs such as HubSpot and Salesforce, ERP systems, WhatsApp Business API, SQL/NoSQL databases, Excel spreadsheets and payment gateways, via webhooks, APIs, and custom automated workflows.",
  },
  {
    q: "How does an AI agent like FlowBot work?",
    a: "It is an agent trained on your company's knowledge base and business rules. It queries inventory and CRM in real time, qualifies leads and operates 24/7 answering questions and handling requests.",
  },
  {
    q: "How much does it cost to develop custom software or an automation?",
    a: "Cost depends on functional scope, required modules and integrations. We work with clear phase-based proposals after a free technical diagnosis via WhatsApp, with no hidden costs.",
  },
  {
    q: "Do you work with companies in Venezuela and Latin America?",
    a: "Yes. We work with B2B companies across Venezuela (Caracas, Valencia, Maracaibo and other cities), Latin America and international clients, in Spanish and English.",
  },
] as const;

export const metadata: Metadata = {
  title: "Nevox | Custom Software Development, AI Automation & Growth",
  description: "Agency specializing in custom software development, process automation, and AI integrations for businesses.",
  alternates: {
    canonical: '/en',
    languages: {
      es: '/',
      en: '/en',
      'x-default': '/',
    },
  },
  openGraph: {
    title: "Nevox | Custom Software Development, AI Automation & Growth",
    description: "Custom software development, workflow automation, and AI integrations for scaling businesses.",
    url: absoluteUrl('/en'),
    siteName: "Nevox",
    locale: "en_US",
    type: "website",
  },
};

export default function HomeEN() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Navbar />
      
      <div className="w-full flex flex-col gap-0 overflow-hidden">
        <Hero lang="en" />
        <TrustBar lang="en" />
        <Problem lang="en" />
        <Services lang="en" />
        <HowItWorks lang="en" />
        <Benefits lang="en" />
        <FAQ lang="en" />
        <FinalCTA lang="en" />
      </div>

      <Footer lang="en" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebSite",
                "@id": absoluteUrl("/en#website"),
                "name": "Nevox",
                "url": absoluteUrl("/en"),
                "inLanguage": "en"
              },
              {
                "@type": "ProfessionalService",
                "@id": absoluteUrl("/en#service"),
                "name": "Nevox",
                "url": SITE_URL,
                "areaServed": ["Venezuela", "Latin America"],
                "hasOfferCatalog": {
                  "@type": "OfferCatalog",
                  "name": "Nevox Services",
                  "itemListElement": [
                    {
                      "@type": "Service",
                      "name": "Custom Software Development",
                      "url": absoluteUrl("/en/desarrollo-software")
                    },
                    {
                      "@type": "Service",
                      "name": "AI Automation",
                      "url": absoluteUrl("/en/automatizacion")
                    }
                  ]
                }
              },
              {
                "@type": "FAQPage",
                "@id": absoluteUrl("/en#faq"),
                "mainEntity": (HOME_FAQS.en ?? FALLBACK_HOME_FAQS_EN).map((item) => ({
                  "@type": "Question",
                  "name": item.q,
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": item.a
                  }
                }))
              }
            ]
          })
        }}
      />
    </main>
  );
}
