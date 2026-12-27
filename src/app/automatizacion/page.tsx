import Link from "next/link";
import { absoluteUrl } from "@/lib/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Card } from "@/components/ui/Card";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { WHATSAPP_MESSAGES } from "@/lib/whatsapp";
import { ArrowRight, Robot, Infinity, ChartBar, Gear, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";

export default function Automatizacion() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Navbar />
      
      <div className="w-full flex flex-col gap-0 overflow-hidden">
        
        {/* IA Hero */}
        <SectionWrapper size="hero" className="relative flex items-center pt-24">
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-end opacity-20">
            <div className="absolute w-[60vw] h-[60vw] rounded-full bg-accent/20 blur-[100px] mix-blend-screen" />
          </div>
          
          <div className="relative z-10 flex flex-col gap-6 max-w-4xl">
            <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight text-text-primary leading-[1.08]">
              Agencia de automatización con IA y agentes inteligentes para empresas.
            </h1>
            <p className="text-lg md:text-xl text-text-secondary leading-relaxed text-balance max-w-2xl mb-4">
              Reemplazamos tareas manuales repetitivas conectando tus herramientas existentes, integrando flujos con n8n y desplegando modelos de IA entrenados con los datos de tu negocio.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <WhatsAppLink
                source="automatizacion_hero"
                message={WHATSAPP_MESSAGES.automatizacion_es}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-accent text-bg py-3.5 px-7 text-sm font-semibold tracking-tight hover:bg-accent-hover transition-all active:scale-[0.98] shadow-lg shadow-accent/15"
              >
                <WhatsappLogo weight="fill" className="w-5 h-5" />
                <span>Hablar por WhatsApp</span>
              </WhatsAppLink>
              <a
                href="#soluciones"
                className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-text-primary hover:bg-white/[0.08] hover:border-white/20 transition-all"
              >
                <span>Explorar soluciones</span>
                <ArrowRight weight="bold" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </SectionWrapper>

        {/* Automation Services Grid */}
        <SectionWrapper size="default" className="bg-surface/30">
          <div id="soluciones" className="flex flex-col mb-16 scroll-mt-24">
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-text-primary max-w-2xl">
              Nuestras Soluciones Tecnológicas
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            
            <Card className="group" innerClassName="flex flex-col gap-6">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ring-1 ring-white/10 mb-2">
                <Robot weight="duotone" className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-2xl font-bold text-text-primary">Agentes Inteligentes (FlowBot)</h3>
              <p className="text-text-secondary leading-relaxed">
                Entrenamos agentes de IA conversacionales con tus datos. Resuelven dudas, califican leads y agendan citas 24/7 sin interacción humana.
              </p>
            </Card>

            <Card className="group" innerClassName="flex flex-col gap-6">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ring-1 ring-white/10 mb-2">
                <Infinity weight="duotone" className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-2xl font-bold text-text-primary">Automatización de Procesos (RPA)</h3>
              <p className="text-text-secondary leading-relaxed">
                Conectamos tu CRM, correo, ERP y herramientas de marketing para que la información fluya sola y se eliminen los errores de tipeo o retrasos.
              </p>
            </Card>

            <Card className="group" innerClassName="flex flex-col gap-6">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ring-1 ring-white/10 mb-2">
                <ChartBar weight="duotone" className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-2xl font-bold text-text-primary">Business Intelligence & Dashboards</h3>
              <p className="text-text-secondary leading-relaxed">
                Centralizamos tus datos de ventas, marketing y operaciones en dashboards visuales en tiempo real para decisiones basadas en datos.
              </p>
            </Card>

            <Card className="group" innerClassName="flex flex-col gap-6">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ring-1 ring-white/10 mb-2">
                <Gear weight="duotone" className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-2xl font-bold text-text-primary">Consultoría en IA</h3>
              <p className="text-text-secondary leading-relaxed">
                Evaluamos la viabilidad técnica de tu empresa y trazamos una hoja de ruta para implementar inteligencia artificial en tus procesos core.
              </p>
            </Card>

          </div>
        </SectionWrapper>

        {/* Implementation Sprints */}
        <SectionWrapper size="default">
          <div className="flex flex-col gap-4 mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Metodología de implementación
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-text-primary max-w-2xl">
              Cómo implementamos en 3 sprints
            </h2>
            <p className="text-text-secondary leading-relaxed max-w-2xl">
              Pasamos del diagnóstico operativo a flujos en producción sin frenar tu operación diaria ni depender de desarrollos interminables.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <Card innerClassName="flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                Semana 1
              </span>
              <h3 className="font-display text-2xl font-bold text-text-primary">
                Auditoría y mapa de procesos
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Levantamos tus cuellos de botella en ventas, soporte y administración. Definimos qué tareas automatizar primero, qué APIs conectar y el retorno esperado por cada flujo.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                Semanas 2–3
              </span>
              <h3 className="font-display text-2xl font-bold text-text-primary">
                Desarrollo e integración n8n, APIs e IA
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Construimos los flujos en n8n, entrenamos tus agentes de IA para WhatsApp con base de conocimiento propia e integramos tu CRM, ERP, hojas de cálculo y pasarelas de pago.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                Semana 4+
              </span>
              <h3 className="font-display text-2xl font-bold text-text-primary">
                Monitoreo, métricas y escalado
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Validamos en vivo con casos reales, configuramos alertas ante fallos, medimos tiempos ahorrados y tasa de conversión, y preparamos el entorno para sumar nuevos departamentos.
              </p>
            </Card>
          </div>
        </SectionWrapper>

        {/* FAQ */}
        <SectionWrapper size="default" className="bg-surface/30">
          <div className="flex flex-col gap-4 mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Preguntas frecuentes
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-text-primary max-w-2xl">
              Dudas clave antes de automatizar
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <Card innerClassName="flex flex-col gap-3">
              <h3 className="font-display text-xl font-bold text-text-primary">
                ¿Cuánto tiempo toma desplegar un agente de IA o flujo RPA?
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Un agente de atención y calificación en WhatsApp o una automatización puntual entre CRM y facturación suele estar en producción en 2 a 3 semanas. Proyectos multi-área con integraciones ERP complejas toman entre 4 y 6 semanas.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-3">
              <h3 className="font-display text-xl font-bold text-text-primary">
                ¿Cuál es el rango de inversión en USD?
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Los flujos puntuales y agentes iniciales arrancan desde $600–$1,200 USD según integraciones. Ecosistemas completos con múltiples canales, dashboards y lógica personalizada se cotizan tras la auditoría inicial sin costo.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-3">
              <h3 className="font-display text-xl font-bold text-text-primary">
                ¿Con qué CRM, ERP y canales de WhatsApp se integran?
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Trabajamos con WhatsApp Business API oficial, HubSpot, Pipedrive, Odoo, Zoho, Google Workspace, Notion, Airtable y ERPs locales o propietarios que expongan API REST, webhooks o base de datos accesible.
              </p>
            </Card>

            <Card innerClassName="flex flex-col gap-3">
              <h3 className="font-display text-xl font-bold text-text-primary">
                ¿Quién es dueño de los flujos y cómo protegen los datos?
              </h3>
              <p className="text-text-secondary leading-relaxed">
                La infraestructura, credenciales y flujos en n8n quedan desplegados bajo el control de tu empresa. No entrenamos modelos públicos con tu información comercial ni retenemos tus bases de clientes en servidores de terceros sin cifrado.
              </p>
            </Card>
          </div>
        </SectionWrapper>

        {/* Related Guides */}
        <SectionWrapper size="default">
          <div className="flex flex-col gap-4 mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Recursos técnicos y guías
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-text-primary max-w-2xl">
              Guías relacionadas
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link href="/blog/que-es-agencia-automatizacion-ia" className="group block">
              <Card className="h-full transition-colors group-hover:border-accent/40" innerClassName="flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent">Fundamentos</span>
                  <h3 className="font-display text-xl font-bold text-text-primary group-hover:text-accent transition-colors">
                    Qué es una agencia de automatización con IA y cómo elegir una
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    Criterios técnicos, casos de uso reales y cómo evaluar el retorno antes de contratar.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  <span>Leer guía</span>
                  <ArrowRight weight="bold" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Card>
            </Link>

            <Link href="/blog/chatbots-ia-negocios-venezuela" className="group block">
              <Card className="h-full transition-colors group-hover:border-accent/40" innerClassName="flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent">WhatsApp &amp; IA</span>
                  <h3 className="font-display text-xl font-bold text-text-primary group-hover:text-accent transition-colors">
                    Chatbots con IA para negocios en Venezuela
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    Cómo pasar de respuestas rígidas por menú a agentes que califican leads y agendan 24/7.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  <span>Leer guía</span>
                  <ArrowRight weight="bold" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Card>
            </Link>

            <Link href="/blog/automatizacion-empresarial-venezuela" className="group block">
              <Card className="h-full transition-colors group-hover:border-accent/40" innerClassName="flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent">Operaciones</span>
                  <h3 className="font-display text-xl font-bold text-text-primary group-hover:text-accent transition-colors">
                    Automatización empresarial en Venezuela: procesos con mayor ROI
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    Qué procesos administrativos, comerciales y de cobranza conviene automatizar primero.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  <span>Leer guía</span>
                  <ArrowRight weight="bold" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Card>
            </Link>

            <Link href="/blog/integracion-apis-crm-erp-whatsapp-venezuela" className="group block">
              <Card className="h-full transition-colors group-hover:border-accent/40" innerClassName="flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent">Arquitectura</span>
                  <h3 className="font-display text-xl font-bold text-text-primary group-hover:text-accent transition-colors">
                    Integración de APIs, CRM, ERP y WhatsApp para empresas
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    Cómo conectar tus sistemas sin duplicar carga manual ni perder trazabilidad comercial.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  <span>Leer guía</span>
                  <ArrowRight weight="bold" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Card>
            </Link>
          </div>
        </SectionWrapper>

        {/* Bottom CTA */}
        <SectionWrapper size="default">
          <div className="rounded-3xl border border-white/10 bg-surface/60 p-8 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex flex-col gap-3 max-w-2xl">
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-text-primary">
                ¿Listo para automatizar tu operación con IA?
              </h2>
              <p className="text-text-secondary leading-relaxed">
                Cuéntanos qué procesos quieres optimizar y diseñamos un flujo o agente a la medida de tu empresa.
              </p>
            </div>
            <WhatsAppLink
              source="automatizacion_cta"
              message={WHATSAPP_MESSAGES.automatizacion_es}
              className="shrink-0 inline-flex items-center justify-center gap-2.5 rounded-xl bg-accent text-bg px-6 py-3.5 text-sm font-semibold tracking-tight hover:bg-accent-hover transition-all active:scale-[0.98] shadow-lg shadow-accent/15"
            >
              <WhatsappLogo weight="fill" className="w-5 h-5" />
              <span>Hablar por WhatsApp</span>
            </WhatsAppLink>
          </div>
        </SectionWrapper>

      </div>

      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Automatización con IA Venezuela",
            "provider": { "@type": "Organization", "name": "Nevox" },
            "areaServed": "Venezuela",
            "serviceType": "Automatización e Inteligencia Artificial"
          })
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Inicio",
                "item": absoluteUrl("/")
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Automatización & IA",
                "item": absoluteUrl("/automatizacion")
              }
            ]
          })
        }}
      />
    </main>
  );
}
