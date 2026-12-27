# Estado y Hoja de Ruta SEO / GEO / CRO — `nevox.pro`

> **Última actualización:** 2026-12-27 · **Dominio canónico:** `https://nevox.pro` · **Conversión:** WhatsApp directo (`+58 422 099 0563`)

---

## 1. Trabajo Completado (Dic 2026)

### Fase 1 — Indexación Técnica & Dominio Canónico (9 Dic)
- Dominio unificado en `https://nevox.pro` (`src/lib/site.ts`), redirección 1-salto desde `http://` y `www.nevox.pro` en Vercel, Cloudflare DNS-only sin sobrescritura de `robots.txt`.
- `sitemap.ts` limpio con fechas reales (`lastUpdated`), `robots.ts` con `Disallow: /propuestas` y `/api/`, canonicals auto-referenciales y `hreflang` bidireccional (`es`/`en`/`x-default`) en todas las rutas.
- Corrección de 404 en cambio de idioma (`Navbar.tsx`) y redirecciones permanentes `308` (`/privacy-policy` → `/privacidad`, `/terms` → `/terminos`).

### Fase 2 — Contenido Long-Tail Venezuela & `/desarrollo-software` (9 Dic)
- Nueva landing comercial `/desarrollo-software` + `/en/desarrollo-software`.
- Publicados **8 artículos BOFU/MOFU** de desarrollo de software en Venezuela (`1,474–1,671` palabras c/u).

### Fase 3 — Performance, Accesibilidad 100, Security Headers & GEO SSR (9 Dic)
- Eliminado `blur(12px)` y retraso LCP en `SectionWrapper.tsx`; `sizes="48px"` + `fetchPriority="high"` en `Logo.tsx`; GTM/GA4/Meta Pixel en `strategy="lazyOnload"`.
- Contraste `--color-text-tertiary: #949494` y corrección de headings en `Footer.tsx`.
- Headers de seguridad (`HSTS preload`, `CSP`, `COOP`, `XFO`, `XCTO`, `Referrer-Policy`) en `next.config.ts`.
- `FAQ.tsx` 100% visible en HTML SSR, `knowsAbout` en `Organization` y `BreadcrumbList` JSON-LD.

### Fase 4 — Embudo CRO 100% WhatsApp + IndexNow + GSC/GA4 API (9–14 Dic)
- Eliminado `CalEmbed` / `Cal.com` por completo; todos los CTAs y botón flotante (`FloatingWhatsApp.tsx`) embocan a `+58 422 099 0563` con mensajes prellenados por página y tracking automático (`fbq('track', 'Contact')` + `gtag('event', 'whatsapp_click')`).
- **IndexNow** activo (`npm run indexnow` → `HTTP 200 OK`).
- **GSC + GA4 en vivo** conectados vía OAuth local (fuera de git en `~/.config/claude-seo/`) con `npm run seo:report`.

### Fase 5 — Vertical `/marketing-digital` + Upgrade 5 Guías IA + Iteración Datos (14–27 Dic)
- Relanzada 3.ª vertical `/marketing-digital` + `/en/marketing-digital` (`/smma` → `308` `/marketing-digital`), integradas las 3 verticales en `Services.tsx`, `Verticals.tsx`, `Navbar` y `Footer`.
- Restauradas y reescritas a 2026 las 3 guías ganadoras de Marketing/RRSS + ampliadas las 5 guías previas de IA/Automatización (`1,401–1,675` palabras c/u).
- Fortalecidas las 3 money pages ES (`/automatizacion`, `/desarrollo-software`, `/marketing-digital`) con metodología por sprints, 4 FAQs SSR y enlaces a sus guías.
- Recortados títulos truncados en SERP (`<= 62` chars), añadidos `FeaturedGuides.tsx` en `/`, breadcrumbs visibles + 3 *Artículos relacionados* en `BlogLayout.tsx`, y páginas legales movidas a `noindex, follow` fuera del sitemap.
- Publicados **3 nuevos artículos BOFU** (`1,621–1,645` palabras c/u): distribuidoras multimoneda Bs/USD, conexión Saint/Profit Plus/Odoo + WhatsApp, y paquetes/precios de marketing digital en Venezuela 2026.

### Fase 6 — Resolución de Alertas de Bing Webmaster Tools (27 Dic)
- Enriquecidas `/en/automatizacion`, `/en/desarrollo-software` y `/en/marketing-digital` a `581–628` palabras SSR + `BreadcrumbList`, y `/en` título `59` chars.
- Convertido `/blog/autor/edixon-serrano` en Hub E-E-A-T (`1,318` palabras, listado dinámico de los 19 artículos, `knowsAbout` + `BreadcrumbList`).
- Alargados títulos de las 5 páginas `noindex, follow` (`50–56` chars).
- Verificación final: **`29/29` URLs del sitemap** en `200 OK`, `>= 500` palabras visibles y títulos de `50–66` caracteres (`0` thin, `0` títulos cortos).

---

## 2. Línea Base de Métricas (Corte 27 Dic 2026)

- **GSC (28 días: `29 nov – 26 dic`):** `1,435` impresiones (`+202%` en 13 días) · `9` clics · posición media `20.4` (`19.4` últimos 7d) · `0` errores de sitemap.
- **Páginas líderes (14d):** `/` (pos. `2.6`), `/desarrollo-software` (pos. `2.7`, 27 impr), `cuanto-cuesta-desarrollar-software-a-medida-venezuela` (pos. `4.8`, 91 impr, 2 clics), `software-a-medida-vs-saas` (pos. `5.7`), `gestion-de-redes-sociales-venezuela` (pos. `6.2`, 49 impr, 1 clic), `chatbots-ia-negocios-venezuela` (pos. `6.9`, 48 impr), `que-es-agencia-automatizacion-ia` (`568` impr en 14d).
- **GA4 (28 días):** `97` usuarios · `105` sesiones · `Organic Search` (`11`) superó a `Organic Social` (`9`) · `1` sesión `AI Assistant` · `1` evento `whatsapp_click`.

---

## 3. Pendiente para Continuar Después

### A. Acciones Rápidas en Google Search Console / GA4 / Cloud (Edixon)
- [ ] **GSC → Inspección de URLs → Solicitar indexación** en:
  - `https://nevox.pro/blog/que-es-agencia-automatizacion-ia` *(prioridad #1: no se rastreaba desde el 9 dic)*
  - `https://nevox.pro/automatizacion`
  - `https://nevox.pro/blog/software-inventario-pedidos-multimoneda-distribuidoras-venezuela`
  - `https://nevox.pro/blog/conectar-saint-profit-plus-odoo-whatsapp-api-venezuela`
  - `https://nevox.pro/blog/paquetes-precios-marketing-digital-redes-sociales-venezuela`
- [ ] **GA4 → Administrar → Eventos:** marcar `whatsapp_click` como **Evento clave (Key Event)**.
- [ ] **Google Cloud → Google Auth Platform → Audience:** pulsar **Publish App** para que el token OAuth de `npm run seo:report` no caduque cada 7 días.
- [ ] **Bing Webmaster Tools → Site Scan:** re-escanear en 24–48 h para confirmar la limpieza de alertas on-site.

### B. Autoridad Off-Site & Backlinks (Seguir `docs/seo-backlinks-playbook.md`)
- [ ] Crear perfiles gratuitos de **Nevox** apuntando a `https://nevox.pro` en: **Clutch.co**, **GoodFirms**, **Sortlist**, **Crunchbase**, **LinkedIn Company Page**, **Google Business Profile**, **Bing Places for Business** y **GitHub Organization**.
- [ ] Una vez creados, agregar sus URLs al array `sameAs` del JSON-LD `Organization` en `src/app/layout.tsx`.
- [ ] Publicar 2–3 videos cortos técnicos en **YouTube** (señal #1 de GEO) enlazando a las guías BOFU.

### C. Próximo Lote de Contenido (Enero — Semana 2 de `docs/seo-bloque-2-plan.md`)
- [ ] Publicar los **2 artículos restantes del Bloque 2** (ver detalle en `docs/seo-bloque-2-plan.md`):
  1. `sistema-gestion-citas-whatsapp-clinicas-consultorios-venezuela.mdx`
  2. `n8n-vs-make-vs-nodejs-automatizacion-empresas-venezuela.mdx`
- [ ] *(Opcional — imán de backlinks y leads)* Construir herramienta interactiva gratuita `/herramientas/calculadora-software` conectada a WhatsApp.
- [ ] Correr `npm run indexnow` tras cada publicación y revisar evolución a los 14 días con `npm run seo:report -- --days 28 --inspect`.
