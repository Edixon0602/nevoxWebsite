import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { SectionWrapper } from "../ui/SectionWrapper";
import { getBlogPost } from "@/lib/blog";

const FLAGSHIP_GUIDES = [
  {
    slug: "cuanto-cuesta-desarrollar-software-a-medida-venezuela",
    fallbackTitle: "¿Cuánto Cuesta Desarrollar Software a Medida en Venezuela? (Precios 2026)",
    fallbackDescription:
      "Rangos reales en USD, plazos de entrega, factores técnicos y retorno de inversión para proyectos B2B.",
    fallbackTag: "Desarrollo de Software",
  },
  {
    slug: "que-es-agencia-automatizacion-ia",
    fallbackTitle: "¿Qué es una Agencia de Automatización con IA? Guía 2026",
    fallbackDescription:
      "Qué hace una agencia de automatización con IA, servicios clave, costos y cómo elegir la adecuada para tu empresa.",
    fallbackTag: "Automatización & IA",
  },
  {
    slug: "gestion-de-redes-sociales-venezuela",
    fallbackTitle: "Gestión de Redes Sociales en Venezuela 2026: Precios y Embudos",
    fallbackDescription:
      "Precios reales en USD, embudos de Instagram a WhatsApp Business, métricas de ventas y automatización.",
    fallbackTag: "Marketing Digital",
  },
  {
    slug: "chatbots-ia-negocios-venezuela",
    fallbackTitle: "Chatbots con IA para Negocios en Venezuela: Guía y Costos 2026",
    fallbackDescription:
      "Cómo funcionan los chatbots con IA por WhatsApp Cloud API, precios reales en USD y arquitectura RAG.",
    fallbackTag: "Chatbots & WhatsApp",
  },
] as const;

export function FeaturedGuides() {
  const guides = FLAGSHIP_GUIDES.map((item) => {
    const post = getBlogPost(item.slug);
    return {
      slug: item.slug,
      title: post?.meta.title ?? item.fallbackTitle,
      description: post?.meta.description ?? item.fallbackDescription,
      tag: post?.meta.tags?.[0] ?? item.fallbackTag,
    };
  });

  return (
    <SectionWrapper size="default" className="border-t border-white/5">
      <div className="flex flex-col gap-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-accent">
              Recursos &amp; Guías
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-text-primary">
              Guías prácticas para escalar tu operación
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-hover transition-colors shrink-0"
          >
            <span>Ver todas las guías</span>
            <ArrowRight weight="bold" className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {guides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/blog/${guide.slug}`}
              className="group flex flex-col justify-between gap-4 p-6 md:p-8 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-accent/40 hover:bg-white/[0.04] transition-all"
            >
              <div className="flex flex-col gap-3">
                <span className="self-start text-xs font-mono font-medium text-accent bg-accent/[0.08] border border-accent/20 px-2.5 py-1 rounded-md">
                  {guide.tag}
                </span>
                <h3 className="font-display text-xl md:text-2xl font-bold text-text-primary group-hover:text-accent transition-colors leading-snug">
                  {guide.title}
                </h3>
                <p className="text-sm md:text-base text-text-secondary leading-relaxed line-clamp-2">
                  {guide.description}
                </p>
              </div>
              <div className="inline-flex items-center gap-2 text-sm font-medium text-text-primary group-hover:text-accent transition-colors pt-2">
                <span>Leer guía</span>
                <ArrowRight weight="bold" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
