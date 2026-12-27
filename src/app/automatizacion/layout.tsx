import { Metadata } from "next";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Agencia de Automatización con IA y Agentes Inteligentes | Nevox",
  description: "Agencia de automatización con IA en Venezuela y LATAM. Agentes WhatsApp, flujos n8n y RPA a medida para escalar tu operación. Cotiza directo por WhatsApp.",
  alternates: {
    canonical: '/automatizacion',
    languages: {
      es: '/automatizacion',
      en: '/en/automatizacion',
      'x-default': '/automatizacion',
    },
  },
  openGraph: {
    title: "Agencia de Automatización con IA y Agentes Inteligentes | Nevox",
    description: "Agencia de automatización con IA en Venezuela y LATAM. Agentes WhatsApp, flujos n8n y RPA a medida para escalar tu operación. Cotiza directo por WhatsApp.",
    url: absoluteUrl('/automatizacion'),
    siteName: "Nevox",
    locale: "es_ES",
    type: "website",
  },
};

export default function AutomatizacionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
