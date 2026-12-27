# Workspace Rules

This file contains rules and guidelines specific to this workspace. Add instructions here that the agent should follow on every task.

- **Canonical domain:** `https://nevox.pro` (centralized in `src/lib/site.ts`). Never hardcode `www.nevox.pro` or legacy domains.
- **Conversion funnel:** All lead CTAs go directly to WhatsApp (`+58 422 099 0563`, centralized in `src/lib/whatsapp.ts` and `src/components/ui/WhatsAppLink.tsx`). Do not reintroduce Cal.com embeds.
- **Google Search Console & GA4 live metrics:** Already connected locally via OAuth credentials stored safely outside git in `~/.config/claude-seo/` (`sc-domain:nevox.pro` + `properties/534669114`). Run `npm run seo:report` (or `python scripts/seo-report.py --days 28 --inspect`) to read live GSC + GA4 data from any conversation. Never commit Google OAuth/service account JSON files to git.
- **IndexNow:** After adding or updating pages, run `npm run indexnow` to notify Bing/Copilot/ChatGPT Search immediately.
- **SEO/GEO Roadmap & Playbooks:** Always check `docs/seo-geo-roadmap.md` (current baseline + completed work + pending backlog), `docs/seo-bloque-2-plan.md` (next vertical blog articles), and `docs/seo-backlinks-playbook.md` (off-site authority & `sameAs` checklist) when continuing SEO/GEO work.
