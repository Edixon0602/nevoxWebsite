"use client";

import * as React from "react";
import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { SectionWrapper } from "../ui/SectionWrapper";
import { WhatsAppLink } from "../ui/WhatsAppLink";
import { WHATSAPP_MESSAGES } from "@/lib/whatsapp";

const CONTENT = {
  es: {
    title: "¿Listo para modernizar tu infraestructura?",
    description: "Escríbenos directo por WhatsApp. Evaluamos tus sistemas actuales y trazamos una propuesta de desarrollo o automatización a medida.",
    cta: "Iniciar conversación en WhatsApp",
    microCopy: "Respuesta directa con el equipo técnico"
  },
  en: {
    title: "Ready to upgrade your infrastructure?",
    description: "Message us directly on WhatsApp. We will evaluate your current stack and outline a clear implementation roadmap.",
    cta: "Start a WhatsApp Chat",
    microCopy: "Direct response from our engineering team"
  }
};

export const FinalCTA = ({ lang = "es" }: { lang?: "es" | "en" }) => {
  const t = CONTENT[lang];

  return (
    <SectionWrapper size="large" className="relative overflow-hidden">
      
      {/* Background visual */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
        <div className="w-[100vw] h-[100vw] max-w-[1200px] max-h-[1200px] rounded-full border border-white/5 animate-[spin_60s_linear_infinite] flex items-center justify-center">
          <div className="w-[80%] h-[80%] rounded-full border border-white/5 border-dashed" />
        </div>
        <div className="absolute inset-0 bg-bg/80 backdrop-blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center w-full max-w-4xl mx-auto py-12">
        <h2 className="mb-8 font-display text-5xl md:text-7xl font-bold tracking-tighter text-text-primary text-balance leading-[1.1]">
          {t.title}
        </h2>
        
        <p className="mb-12 max-w-xl text-lg text-text-secondary leading-relaxed text-balance mx-auto">
          {t.description}
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
          <WhatsAppLink
            source="final_cta"
            message={lang === "en" ? WHATSAPP_MESSAGES.home_en : WHATSAPP_MESSAGES.home_es}
            className="w-full sm:w-auto bg-accent text-bg hover:bg-accent-hover rounded-xl font-semibold inline-flex items-center justify-center gap-2.5 text-base py-5 px-10 transition-all active:scale-[0.98] shadow-lg shadow-accent/15 tracking-tight"
          >
            <WhatsappLogo weight="fill" className="w-5 h-5" />
            <span>{t.cta}</span>
          </WhatsAppLink>
        </div>
        <p className="mt-4 text-xs sm:text-sm text-text-tertiary">
          {t.microCopy}
        </p>
      </div>
    </SectionWrapper>
  );
};
