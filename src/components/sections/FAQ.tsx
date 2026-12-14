"use client";

import * as React from "react";
import { SectionWrapper } from "../ui/SectionWrapper";
import { Plus, Minus } from "@phosphor-icons/react/dist/ssr";

export const HOME_FAQS = {
  es: [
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
  ],
  en: [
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
  ],
} as const;

export const FAQ = ({ lang = "es" }: { lang?: "es" | "en" }) => {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  const content = {
    es: {
      title: "Preguntas frecuentes",
      subtitle:
        "Transparencia técnica desde el primer mensaje. Si tienes otra duda, escríbenos directo por WhatsApp.",
    },
    en: {
      title: "Frequently asked questions",
      subtitle:
        "Full technical transparency from the first message. Have another question? Message us directly on WhatsApp.",
    },
  }[lang];

  const faqs = HOME_FAQS[lang];

  return (
    <SectionWrapper size="default">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

        {/* Left: Title */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-text-primary text-balance">
            {content.title}
          </h2>
          <p className="text-text-secondary leading-relaxed max-w-sm">
            {content.subtitle}
          </p>
        </div>

        {/* Right: Accordion items */}
        <div className="lg:col-span-7 flex flex-col border-t border-white/5">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={i} className="flex flex-col border-b border-white/5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex items-center justify-between w-full py-6 text-left group"
                >
                  <span className="font-display text-xl font-medium text-text-primary group-hover:text-accent transition-colors pr-8">
                    {faq.q}
                  </span>
                  <div className="text-text-secondary group-hover:text-accent transition-colors shrink-0">
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </div>
                </button>
                <div
                  id={`faq-answer-${i}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 text-text-secondary leading-relaxed pr-8 md:pr-12">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </SectionWrapper>
  );
};
