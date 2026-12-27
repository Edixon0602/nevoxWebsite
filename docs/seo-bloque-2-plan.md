# Plan SEO/GEO — Bloque 2: Clúster Vertical de Software a Medida (Venezuela)

> **Estado:** Semana 1 publicada el **2026-12-27** (artículos 1 y 2 + artículo adicional `paquetes-precios-marketing-digital-redes-sociales-venezuela` lanzado en paralelo por demanda de precios en GSC). Semana 2 pendiente de ejecución para mantener el ritmo natural de publicación.
>
> **Dominio canónico:** `https://nevox.pro` · **Conversión:** WhatsApp directo (`+58 422 099 0563`) · **Notificación post-deploy:** `npm run indexnow`

---

## Objetivo del Bloque 2

Capturar búsquedas **BOFU (Bottom-of-Funnel)** por industria y tecnología específica en Venezuela donde la competencia orgánica es muy baja y el ticket promedio de proyecto es alto, conectando directamente hacia `/desarrollo-software`, `/automatizacion` y WhatsApp.

---

## Los 4 Artículos Planificados (`src/content/blog/`)

### Semana 1 (2 artículos — Publicados el 2026-12-27)

> **Nota de ejecución:** Junto con los 2 artículos de Semana 1, el **2026-12-27** también se lanzó `paquetes-precios-marketing-digital-redes-sociales-venezuela.mdx` para capturar demanda transaccional de precios detectada en Google Search Console.

#### 1. `software-inventario-pedidos-multimoneda-distribuidoras-venezuela.mdx` *(Publicado 2026-12-27)*
- **Keyword principal:** *software de inventario y pedidos multimoneda para distribuidoras en Venezuela*
- **Long-tails secundarias:** *sistema de control de inventario Bs USD Venezuela*, *app de pedidos para vendedores en ruta Venezuela*, *ERP ligero para mayoristas Venezuela*
- **Ángulo:** Dolor real de distribuidoras y mayoristas venezolanos (tasas BCV/paralelo, listas de precios multimoneda, pedidos tomados por WhatsApp que descuadran el inventario, vendedores en ruta sin visibilidad de stock).
- **Tablas GFM:** Comparativa Excel vs. ERP genérico vs. sistema web a medida + rangos de inversión y tiempos de despliegue en USD.
- **Enlaces internos:** `/desarrollo-software`, `/blog/reemplazar-excel-por-sistema-web-empresas-venezuela`, `/blog/cuanto-cuesta-desarrollar-software-a-medida-venezuela`, `/blog/desarrollo-portal-de-clientes-b2b-venezuela`.

#### 2. `conectar-saint-profit-plus-odoo-whatsapp-api-venezuela.mdx` *(Publicado 2026-12-27)*
- **Keyword principal:** *cómo conectar Saint Profit Plus u Odoo con WhatsApp vía API en Venezuela*
- **Long-tails secundarias:** *integrar Saint Administrativo con WhatsApp*, *API para Profit Plus Venezuela*, *conectar ERP contable con tienda web y WhatsApp*
- **Ángulo:** Cómo mantener el ERP fiscal/contable que ya usa la empresa (Saint, Profit Plus, Valery, Odoo) sin reemplazarlo, construyendo encima una capa moderna con APIs/webhooks + Next.js + WhatsApp Business API para consultar stock, precios y estados de pedido en tiempo real.
- **Tablas GFM:** Matriz de opciones de integración por ERP (API nativa vs. conector de base de datos vs. middleware Node.js/n8n) + riesgos y costos.
- **Enlaces internos:** `/desarrollo-software`, `/automatizacion`, `/blog/integracion-apis-crm-erp-whatsapp-venezuela`, `/blog/software-a-medida-vs-saas-empresas-venezuela`.

---

### Semana 2 (2 artículos)

#### 3. `sistema-gestion-citas-whatsapp-clinicas-consultorios-venezuela.mdx`
- **Keyword principal:** *sistema de gestión y citas por WhatsApp para clínicas en Venezuela*
- **Long-tails secundarias:** *software para consultorios médicos Venezuela*, *automatizar citas médicas por WhatsApp*, *portal de pacientes y recordatorios automáticos*
- **Ángulo:** Reducción de ausentismo (*no-shows*), confirmación automática de citas 24/7 por WhatsApp, historial centralizado de pacientes, control de pagos multimoneda y agendas por especialista sin saturar recepción.
- **Tablas GFM:** Comparativa agenda manual/WhatsApp tradicional vs. SaaS médico extranjero vs. sistema a medida + IA conversacional.
- **Enlaces internos:** `/desarrollo-software`, `/automatizacion`, `/blog/chatbots-ia-negocios-venezuela`, `/blog/desarrollo-portal-de-clientes-b2b-venezuela`.

#### 4. `n8n-vs-make-vs-nodejs-automatizacion-empresas-venezuela.mdx`
- **Keyword principal:** *n8n vs Make vs desarrollo a medida en Node.js para empresas*
- **Long-tails secundarias:** *cuándo usar n8n en lugar de Make*, *costos de automatización con n8n vs código propio*, *arquitectura de automatización empresarial*
- **Ángulo:** Decisión técnica y financiera honesta (autoridad E-E-A-T): cuándo conviene orquestar rápido con n8n self-hosted, cuándo Make encarece la operación por volumen de tareas, y cuándo construir microservicios en Node.js/TypeScript.
- **Tablas GFM:** Costo mensual por volumen de ejecuciones (10k / 100k / 1M operaciones), mantenibilidad, seguridad y latencia.
- **Enlaces internos:** `/automatizacion`, `/desarrollo-software`, `/blog/nextjs-typescript-aplicaciones-empresariales-venezuela`, `/blog/como-automatizar-negocio-con-ia`, `/blog/que-es-agencia-automatizacion-ia`.

---

## Estándares Obligatorios por Artículo (SEO + GEO + CRO)

1. **Extensión:** 1,350 – 1,650 palabras reales, en español natural enfocado al contexto empresarial de Venezuela.
2. **Estructura GEO:** Respuesta directa y citable en los primeros 100 palabras + 1–2 tablas GFM + sección **Preguntas frecuentes (FAQ)** con 3–4 Q&As.
3. **Frontmatter:** `slug` exacto al nombre de archivo, `description` de 145–160 caracteres, `author: "edixon-serrano"`, `date` y `lastUpdated` en formato `YYYY-MM-DD`.
4. **Seguridad MDX:** No usar `<` ni `<->` sin escapar en texto/tablas (usar `↔` o palabras).
5. **Conversión:** CTA final directo a WhatsApp (`https://wa.me/584220990563?text=...`), sin referencias a Cal.com.

---

## Checklist de Publicación (por cada lote de 2 artículos)

- [ ] Crear los 2 archivos `.mdx` en `src/content/blog/` y añadir sus enlaces en `public/llms.txt`.
- [ ] Ejecutar `npx tsc --noEmit` y `npm run build` confirmando 0 errores.
- [ ] Hacer `git commit` y `git push` a `main`.
- [ ] Al terminar el deploy en Vercel, ejecutar `npm run indexnow` para notificar a Bing/Copilot/ChatGPT Search.
- [ ] Solicitar indexación en Google Search Console para las 2 URLs nuevas.
- [ ] A los 7 días, correr `npm run seo:report -- --days 14` para medir impresiones, posiciones y eventos `whatsapp_click`.
