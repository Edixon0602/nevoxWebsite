export const WHATSAPP_NUMBER = "584220990563";
export const WHATSAPP_DISPLAY = "+58 422 099 0563";

export const WHATSAPP_MESSAGES = {
  home_es: "Hola Nevox, quiero evaluar un proyecto de software a medida o automatización con IA para mi empresa.",
  home_en: "Hi Nevox, I'd like to discuss a custom software or AI automation project for my business.",
  software_es: "Hola Nevox, quiero cotizar el desarrollo de un software a medida para mi empresa.",
  software_en: "Hi Nevox, I'd like a quote for custom software development for my business.",
  automatizacion_es: "Hola Nevox, quiero automatizar procesos o implementar un agente de IA en mi negocio.",
  automatizacion_en: "Hi Nevox, I'd like to automate workflows or deploy an AI agent for my business.",
  marketing_es: "Hola Nevox, quiero evaluar gestión de redes sociales, Meta Ads o una estrategia de marketing digital para mi negocio.",
  marketing_en: "Hi Nevox, I'd like to discuss social media management, Meta Ads, or digital marketing for my business.",
  blog_es: "Hola Nevox, leí una guía en su blog y quiero evaluar una solución para mi empresa.",
  floating_es: "Hola Nevox, vengo de su web y quiero consultar sobre un proyecto.",
  floating_en: "Hi Nevox, I'm reaching out from your website to discuss a project.",
} as const;

export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
