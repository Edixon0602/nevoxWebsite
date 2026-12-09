"use client";

import type React from "react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

interface WhatsAppLinkProps {
  message?: string;
  source: string;
  className?: string;
  ariaLabel?: string;
  onClick?: () => void;
  children: React.ReactNode;
}

export function WhatsAppLink({
  message,
  source,
  className,
  ariaLabel,
  onClick,
  children,
}: WhatsAppLinkProps) {
  const handleClick = () => {
    (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq?.(
      "track",
      "Contact",
      { content_name: source }
    );
    (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.(
      "event",
      "whatsapp_click",
      { event_category: "conversion", event_label: source }
    );
    onClick?.();
  };

  return (
    <a
      href={getWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onClick={handleClick}
      className={className}
    >
      {children}
    </a>
  );
}
