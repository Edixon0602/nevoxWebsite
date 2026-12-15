import Image from "next/image";
import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { WhatsAppLink } from "../ui/WhatsAppLink";
import { WHATSAPP_MESSAGES } from "@/lib/whatsapp";

const CONTENT = {
  es: {
    kicker: "Ingeniería de Software & IA — Venezuela y LATAM",
    title: "Software a medida y automatización con IA para empresas.",
    subtitle:
      "Creamos software a medida, automatizamos tus procesos clave con IA y construimos tu presencia digital para que vendas más con menos esfuerzo operativo.",
    primaryCTA: "Hablar por WhatsApp",
    secondaryCTA: "Ver servicios",
    microCopy: "Respuesta directa en minutos · Sin formularios",
  },
  en: {
    kicker: "Software Engineering & AI — LATAM & Global",
    title: "Custom software and AI automation built to scale.",
    subtitle:
      "We build custom software, automate your core workflows with AI, and strengthen your digital presence so you sell more with less operational overhead.",
    primaryCTA: "Chat on WhatsApp",
    secondaryCTA: "View services",
    microCopy: "Direct response in minutes · No forms",
  },
};

export const Hero = ({ lang = "es" }: { lang?: "es" | "en" }) => {
  const t = CONTENT[lang];

  return (
    <section className="relative min-h-[92svh] flex items-end md:items-center overflow-hidden bg-bg pt-32 pb-16 md:pt-40 md:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <Image
          src="/images/hero-bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={80}
          className="object-cover object-right md:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/92 via-[#0a0a0a]/60 to-[#0a0a0a]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/45" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-text-secondary mb-6">
          {t.kicker}
        </p>

        <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-tight leading-[1.04] text-balance max-w-3xl mb-6 text-text-primary">
          {t.title}
        </h1>

        <p className="max-w-xl text-base sm:text-lg md:text-xl text-text-secondary leading-relaxed mb-10">
          {t.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
          <WhatsAppLink
            source="hero"
            message={
              lang === "en"
                ? WHATSAPP_MESSAGES.home_en
                : WHATSAPP_MESSAGES.home_es
            }
            className="bg-accent text-bg hover:bg-accent-hover rounded-xl py-4 px-7 text-sm font-semibold inline-flex items-center justify-center gap-2.5 transition-colors"
          >
            <WhatsappLogo weight="fill" className="w-5 h-5" />
            <span>{t.primaryCTA}</span>
          </WhatsAppLink>
          <a
            href="#servicios"
            className="border border-white/20 bg-bg/40 hover:bg-white/10 text-text-primary rounded-xl py-4 px-7 text-sm font-medium text-center transition-colors backdrop-blur-xs"
          >
            {t.secondaryCTA}
          </a>
        </div>

        <p className="mt-5 text-xs sm:text-sm text-text-tertiary">{t.microCopy}</p>
      </div>
    </section>
  );
};
