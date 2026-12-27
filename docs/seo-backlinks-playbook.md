# SEO Backlinks & Entity Authority Playbook (`nevox.pro`)

**Objective:** Clear Bing Webmaster Tools' *"Not enough inbound links from high quality domains"* warning and strengthen Google/Bing Entity Graph signals for **Nevox** (`https://nevox.pro`) and **Edixon Serrano** within 14 days.

**Rules:**
- Every profile must use the exact canonical URL: `https://nevox.pro` (never `www.nevox.pro` or legacy domains).
- Keep NAP & brand identity consistent across every listing:
  - **Brand Name:** Nevox
  - **Founder:** Edixon Serrano
  - **Primary Email:** `hola@nevox.pro`
  - **WhatsApp:** `+58 422 099 0563`
  - **Service Focus:** Custom Software Development (Next.js / TypeScript), AI Automation & Agents, Enterprise API Integrations (ERP / CRM / WhatsApp Business API)
  - **Service Area:** Venezuela & LATAM

---

## Tier 1 (Days 1–3): B2B Agency Directories, Search Profiles & Social Entity

High-authority B2B directories and official search-engine business profiles provide fast, clean, trusted inbound links and establish entity legitimacy for Bing and Google.

- [ ] **Clutch.co**
  - Create company profile for **Nevox** (`https://nevox.pro`).
  - Categories: *Custom Software Development*, *AI Development*, *IT Strategy & Consulting*.
  - Link back to `https://nevox.pro` and add Edixon Serrano as Founder & CEO.
- [ ] **GoodFirms**
  - Register **Nevox** agency profile with `https://nevox.pro`, service breakdown, and Venezuela/LATAM coverage.
- [ ] **Sortlist**
  - Create agency profile highlighting Next.js, TypeScript, and AI workflow automation projects.
- [ ] **DesignRush**
  - Submit agency listing under Software Development & AI Automation agencies with canonical `https://nevox.pro`.
- [ ] **TechBehemoths**
  - Register **Nevox** (strong LATAM/global B2B agency directory) with verified website link `https://nevox.pro`.
- [ ] **Crunchbase**
  - Create organization page for **Nevox** + founder profile link for **Edixon Serrano** (`https://nevox.pro/blog/autor/edixon-serrano`).
- [ ] **Bing Places for Business**
  - Claim/create listing at `bingplaces.com`, verify ownership via Bing Webmaster Tools / email, and set website to `https://nevox.pro`.
- [ ] **Google Business Profile**
  - Create/verify profile for **Nevox** (Service Area Business covering Venezuela / LATAM) linking directly to `https://nevox.pro`.
- [ ] **LinkedIn Company Page**
  - Create official **Nevox** LinkedIn Company Page (`https://www.linkedin.com/company/...`) with website `https://nevox.pro`.
  - Link **Edixon Serrano**'s personal LinkedIn (`https://www.linkedin.com/in/edixon-serrano`) as Founder & CEO.

---

## Tier 2 (Week 1–2): Developer Ecosystem, Canonical Syndication & Video

Build contextual, niche-relevant backlinks from developer and technical platforms that Bing and AI search engines weight heavily.

- [ ] **GitHub Organization (`github.com/nevox-pro` or `github.com/nevoxagency`)**
  - Create GitHub Organization with verified domain `https://nevox.pro` and organization README linking to `https://nevox.pro` and `https://nevox.pro/blog`.
  - Publish **1–2 small, genuinely useful open-source utilities** tailored to Venezuela/LATAM automation:
    1. e.g. `n8n-whatsapp-cloud-starter` or `whatsapp-webhook-nextjs-starter` (TypeScript + Next.js App Router webhook starter).
    2. e.g. `ve-fiscal-utils` or `bcv-rate-webhook-helper` (lightweight TypeScript utility / n8n workflow template).
  - Include clear `README.md` documentation with contextual links back to `https://nevox.pro/software` and relevant blog guides.
- [ ] **Dev.to Canonical Syndication**
  - Create **Nevox** / **Edixon Serrano** author profile on `dev.to` with website `https://nevox.pro`.
  - Cross-publish 2–3 flagship technical articles from `src/content/blog/` (e.g., Next.js / WhatsApp API / n8n AI automation guides).
  - **CRITICAL:** Set `canonical_url` in Dev.to frontmatter/settings to the exact `https://nevox.pro/blog/<slug>` URL so all ranking equity consolidates to `nevox.pro`.
- [ ] **Hashnode Canonical Syndication**
  - Create publication/author profile on `hashnode.com` pointing to `https://nevox.pro`.
  - Republish the same flagship guides with Hashnode's **"Original Article URL (Canonical)"** set to `https://nevox.pro/blog/<slug>`.
- [ ] **YouTube Short Technical Videos**
  - Publish 2–3 focused technical walkthroughs (3–7 min or YouTube Shorts) covering n8n + WhatsApp Business API, Next.js enterprise dashboards, or AI agent workflows.
  - Place direct links in the first two lines of each video description pointing to the matching flagship guide on `https://nevox.pro/blog/<slug>` and `https://nevox.pro`.

---

## Tier 3 (Day 14): Closing the Entity Graph in `src/app/layout.tsx`

Once Tier 1 and Tier 2 profiles are live and verified, close the loop so search engines and LLMs connect every external authority node back to `nevox.pro`.

- [ ] **Audit all created URLs** (ensure every profile returns HTTP 200 and links back to `https://nevox.pro`).
- [ ] **Update `Organization` JSON-LD `sameAs` in `src/app/layout.tsx`:**
  Add the newly created official URLs to the `sameAs` array alongside the existing social links:
  - LinkedIn Company Page URL
  - GitHub Organization URL
  - Clutch.co profile URL
  - GoodFirms / Crunchbase / TechBehemoths URLs
  - YouTube channel URL
  - Dev.to / Hashnode profile URLs
- [ ] **Update `Person` JSON-LD `sameAs` in `src/app/blog/autor/edixon-serrano/page.tsx`:**
  Add Edixon Serrano's Crunchbase, GitHub, Dev.to, and Hashnode author URLs if created under his name.
- [ ] **Re-run verification & IndexNow:**
  - Validate updated JSON-LD with Google Rich Results Test / Schema.org Validator.
  - Run `npm run indexnow` after deploying the `sameAs` update so Bing re-crawls the closed Entity Graph immediately.
