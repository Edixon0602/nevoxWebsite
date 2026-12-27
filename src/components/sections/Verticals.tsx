import * as React from "react";
import { SectionWrapper } from "../ui/SectionWrapper";
import Link from "next/link";
import { Button } from "../ui/Button";

export const Verticals = () => {
  return (
    <SectionWrapper size="default">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
        {/* 1: Software Development */}
        <div className="flex flex-col p-8 md:p-10 rounded-2xl bg-white/[0.03] border border-white/10 group relative overflow-hidden transition-all hover:bg-white/[0.05]">
          <div className="relative z-10 flex flex-col h-full justify-between gap-8">
            <div className="flex flex-col gap-4">
              <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-text-primary">
                Software a Medida
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Plataformas web, aplicaciones SaaS, sistemas de gestión y paneles a medida construidos para responder a las necesidades exactas de tu operación.
              </p>
            </div>

            <Link href="/desarrollo-software" className="mt-auto self-start">
              <Button variant="ghost">Ver soluciones de software</Button>
            </Link>
          </div>
        </div>

        {/* 2: Automation & AI */}
        <div className="flex flex-col p-8 md:p-10 rounded-2xl bg-accent/[0.03] border border-accent/20 group relative overflow-hidden transition-all hover:bg-accent/[0.06]">
          <div className="relative z-10 flex flex-col h-full justify-between gap-8">
            <div className="flex flex-col gap-4">
              <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-text-primary">
                Automatización &amp; IA
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Agentes inteligentes, flujos de trabajo autónomos y pipelines de datos para que tu negocio funcione sin cuellos de botella humanos.
              </p>
            </div>

            <Link href="/automatizacion" className="mt-auto self-start">
              <Button variant="primary">Ver servicios de IA</Button>
            </Link>
          </div>
        </div>

        {/* 3: Digital Marketing & Social Media */}
        <div className="flex flex-col p-8 md:p-10 rounded-2xl bg-white/[0.03] border border-white/10 group relative overflow-hidden transition-all hover:bg-white/[0.05]">
          <div className="relative z-10 flex flex-col h-full justify-between gap-8">
            <div className="flex flex-col gap-4">
              <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-text-primary">
                Marketing Digital &amp; RRSS
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Gestión estratégica de redes, Meta Ads, contenido en video y embudos medibles conectados directo a tu WhatsApp y CRM.
              </p>
            </div>

            <Link href="/marketing-digital" className="mt-auto self-start">
              <Button variant="ghost">Explorar marketing digital</Button>
            </Link>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};
