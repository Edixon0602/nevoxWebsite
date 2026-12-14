"use client";

import { usePathname } from "next/navigation";
import { WhatsappLogo } from "@phosphor-icons/react";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { WHATSAPP_MESSAGES } from "@/lib/whatsapp";

function getContextMessage(pathname: string | null, isEn: boolean): string {
  if (pathname?.includes("/desarrollo-software")) {
    return isEn ? WHATSAPP_MESSAGES.software_en : WHATSAPP_MESSAGES.software_es;
  }
  if (pathname?.includes("/automatizacion")) {
    return isEn
      ? WHATSAPP_MESSAGES.automatizacion_en
      : WHATSAPP_MESSAGES.automatizacion_es;
  }
  if (pathname?.includes("/marketing-digital")) {
    return isEn
      ? WHATSAPP_MESSAGES.marketing_en
      : WHATSAPP_MESSAGES.marketing_es;
  }
  if (pathname?.startsWith("/blog")) {
    return WHATSAPP_MESSAGES.blog_es;
  }
  return isEn ? WHATSAPP_MESSAGES.floating_en : WHATSAPP_MESSAGES.floating_es;
}

export function FloatingWhatsApp() {
  const pathname = usePathname();

  if (pathname?.startsWith("/propuestas")) {
    return null;
  }

  const isEn = pathname === "/en" || Boolean(pathname?.startsWith("/en/"));
  const message = getContextMessage(pathname, isEn);

  return (
    <WhatsAppLink
      message={message}
      source="floating_whatsapp"
      ariaLabel={
        isEn ? "Chat with Nevox on WhatsApp" : "Chatear con Nevox por WhatsApp"
      }
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#00e5a0] px-3.5 py-3 sm:px-4 sm:py-2.5 text-sm font-semibold text-[#0a0a0a] shadow-[0_8px_30px_rgba(0,229,160,0.28)] ring-1 ring-white/15 transition-all duration-200 hover:scale-105 hover:bg-[#00cc8e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5a0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]"
    >
      <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </WhatsAppLink>
  );
}
