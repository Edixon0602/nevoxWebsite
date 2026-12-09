import { Metadata } from "next";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Automatización con IA en Venezuela — Chatbots & RPA | Nevox",
  description: "Automatiza tu negocio con IA en Venezuela. Chatbots inteligentes, integración de CRMs y dashboards en tiempo real. Consulta sin costo.",
  alternates: {
    canonical: '/automatizacion',
    languages: {
      es: '/automatizacion',
      en: '/en/automatizacion',
      'x-default': '/automatizacion',
    },
  },
  openGraph: {
    title: "Automatización con IA en Venezuela — Chatbots & RPA | Nevox",
    description: "Automatiza tu negocio con IA en Venezuela. Chatbots inteligentes, integración de CRMs y dashboards en tiempo real. Consulta sin costo.",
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
