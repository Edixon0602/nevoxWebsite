import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { Problem } from "@/components/sections/Problem";
import { Services } from "@/components/sections/Services";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Benefits } from "@/components/sections/Benefits";
import { CaseMetrics } from "@/components/sections/CaseMetrics";
import { FeaturedGuides } from "@/components/sections/FeaturedGuides";
import { FAQ, HOME_FAQS } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { SITE_URL, absoluteUrl } from "@/lib/site";
import { Metadata } from "next";

const FALLBACK_HOME_FAQS_ES = [
  {
    q: "¿En cuánto tiempo se implementa una solución?",
    a: "Las automatizaciones de procesos y agentes de IA muestran impacto y ahorro de tiempo desde la primera semana de despliegue. Los proyectos de desarrollo de software a medida se ejecutan en sprints ágiles con entregas funcionales y continuas, logrando un MVP funcional en 4 a 8 semanas.",
  },
  {
    q: "¿Qué tipo de software y plataformas desarrollan?",
    a: "Construimos aplicaciones web modernas con Next.js, React, Node.js y TypeScript, plataformas SaaS, portales de clientes B2B, paneles administrativos internos y APIs seguras.",
  },
  {
    q: "¿Cómo se integran las automatizaciones con las herramientas que ya usamos?",
    a: "Nos integramos de forma no invasiva con tu stack actual: CRM como HubSpot y Salesforce, ERP, WhatsApp Business API, bases de datos SQL/NoSQL, hojas de cálculo Excel y pasarelas de pago, mediante webhooks, APIs y flujos automatizados a medida.",
  },
  {
    q: "¿Cómo funciona un agente de IA como FlowBot?",
    a: "Es un agente entrenado con la base de conocimientos y las reglas comerciales de tu empresa. Consulta inventario y CRM en tiempo real, califica leads y opera 24/7 respondiendo preguntas y gestionando solicitudes.",
  },
  {
    q: "¿Cuánto cuesta desarrollar un software a medida o una automatización?",
    a: "El costo depende del alcance funcional, los módulos requeridos y las integraciones. Trabajamos con presupuestos por fases claras tras un diagnóstico técnico gratuito por WhatsApp, sin costos ocultos.",
  },
  {
    q: "¿Trabajan con empresas en Venezuela y Latinoamérica?",
    a: "Sí. Trabajamos con empresas B2B en toda Venezuela (Caracas, Valencia, Maracaibo y demás ciudades), en Latinoamérica y con clientes internacionales, en español e inglés.",
  },
] as const;

export const metadata: Metadata = {
  title: "Nevox | Software a Medida y Automatización con IA en Venezuela",
  description: "Desarrollo de software a medida en Next.js y TypeScript, integración de APIs y automatización con IA para empresas B2B en Venezuela y Latinoamérica.",
  alternates: {
    canonical: '/',
    languages: {
      es: '/',
      en: '/en',
      'x-default': '/',
    },
  },
  openGraph: {
    title: "Nevox | Software a Medida y Automatización con IA en Venezuela",
    description: "Desarrollo de software a medida en Next.js y TypeScript, integración de APIs y automatización con IA para empresas B2B en Venezuela y Latinoamérica.",
    url: SITE_URL,
    siteName: "Nevox",
    locale: "es_ES",
    type: "website",
  },
};

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Navbar />
      
      <div className="w-full flex flex-col gap-0 overflow-hidden">
        <Hero />
        <TrustBar />
        <Problem />
        <Services />
        <HowItWorks />
        <Benefits />
        <CaseMetrics />
        <FeaturedGuides />
        <FAQ />
        <FinalCTA />
      </div>

      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebSite",
                "@id": absoluteUrl("/#website"),
                "name": "Nevox",
                "url": SITE_URL,
                "inLanguage": "es"
              },
              {
                "@type": "ProfessionalService",
                "@id": absoluteUrl("/#service"),
                "name": "Nevox",
                "url": SITE_URL,
                "areaServed": ["Venezuela", "Latin America"],
                "hasOfferCatalog": {
                  "@type": "OfferCatalog",
                  "name": "Servicios de Nevox",
                  "itemListElement": [
                    {
                      "@type": "Service",
                      "name": "Desarrollo de Software a Medida",
                      "url": absoluteUrl("/desarrollo-software")
                    },
                    {
                      "@type": "Service",
                      "name": "Automatización con IA",
                      "url": absoluteUrl("/automatizacion")
                    }
                  ]
                }
              },
              {
                "@type": "FAQPage",
                "@id": absoluteUrl("/#faq"),
                "mainEntity": (HOME_FAQS.es ?? FALLBACK_HOME_FAQS_ES).map((item) => ({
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
