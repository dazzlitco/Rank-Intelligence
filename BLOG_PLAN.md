# Rank Intelligence — Blog Content Plan (Phase 3)

**Date:** 2026-12-12 · Built from informational/question keywords in KEYWORD_PLAN.md Batches 1–5. Every target below has a real Semrush volume/KD (US unless marked). The blog currently has zero articles — this plan creates them as real pages under /blog/<slug>/.

## Article spec (every post)
- STANDING RULE (user, 2026-12-19): every article must not be shorter than the top competitor articles or lower quality. Before writing, check competitor word counts for the topic; target at least the top guide depth (typically 2,200–2,800+ words), original writing, graphics/tables/FAQ, one primary keyword in title/H1/intro (low-KD phrasing).
- Structure: direct answer up top → sections with H2s matching sub-questions → FAQ block (feeds FAQPage schema automatically) → CTA to the money page + lead form.
- Internal links: 1 up to the cluster money page, 2–3 across to sibling articles/services, 1 to a relevant tool or case study.
- Author: "Rank Intelligence Team" (no invented person). Article schema + OG tags via the standard builder. Blog index updated with each publish; sitemap +1 URL per article.
- Cadence: 2 articles/week. Wave 1 (12 articles) ≈ 6 weeks, running alongside optimisation Wave 1.

## Wave 1 — first 12 (volume × ease × money-page support)
| # | Article (working title) | Target keyword | Vol/KD | Feeds |
|---|---|---|---|---|
| 1 | What Is AI SEO? A Plain-English Guide | what is ai seo | 720/18 | /ai-seo-services/ |
| 2 | GEO Best Practices for Financial Services Brands | generative engine optimization best practices financial services | 2,400/9 | /llm-seo-services/ + /industries/seo-for-bfsi/ |
| 3 | The 15 Best AI SEO Tools, Tested and Ranked | best ai seo tools | 1,900/4 | /tools/ + /ai-seo-services/ |
| 4 | How to Optimise Your Website for ChatGPT and Perplexity | optimize website for chatgpt perplexity ai search visibility | 1,300/11 | /llm-seo-services/ |
| 5 | Google Business Profile Optimisation Checklist (2026) | google business profile optimization checklist | 210/7 (+ tips 260/8) | /local-seo/ |
| 6 | The Best Local SEO Tools for Small Businesses | best local seo tools | 1,600/13 | /local-seo/ + /tools/ |
| 7 | Which E-commerce Platform Is Best for SEO? | which ecommerce platform is best for seo | 720/25 | /e-commerce-seo/ |
| 8 | The Complete E-commerce SEO Guide | ecommerce seo guide | 590/7 | /e-commerce-seo/ |
| 9 | SEO Technical Audit Checklist: 40+ Checks | seo technical audit checklist | 1,600/13 | /seo-audit/ + /technical-seo-services/ |
| 10 | GEO for Law Firms: Getting Cited by AI in 2026 | generative engine optimization law firms | 1,300/17 | /llm-seo-services/ + /industries/seo-for-law-firm/ |
| 11 | How to Adapt Your SEO Budget for AI Search | how to adapt seo budget for ai search optimization | 320/13 | /ai-seo-services/ |
| 12 | SEO for Google Sites: What Actually Works | seo for google sites | 2,900/13 | /seo-search-engine-optimization/ |

## Cluster backlog (Wave 2+)
**AI/GEO:** how to measure GEO campaign success 260/4 · GEO vs SEO 140/11 · ai overview google seo 590/4 · ai seo strategy (UK 210/18) · what are ai citations 210/13 · are AI-built websites SEO-friendly 170/10.
**Local/GBP:** how to find the best local seo company 70/12 · how to choose a local seo company 40/15 · local seo vs traditional seo 210/2 · GBP optimisation for contractors 1,300/17 (angle piece) · ai tools for GBP optimisation 140/3.
**E-commerce:** what is ecommerce seo 260/19 · is shopify bad for seo 170/17 + is shopify good for seo 170/16 (one balanced piece) · seo for ecommerce category pages 880/12 · technical seo for ecommerce 880/11 · shopify seo checklist 1,000/28 · best shopify seo apps 390/9 · benefits of ecommerce seo 480/3.
**Technical/audit:** how to do a seo technical audit 110/11 · what are technical seo services 50/13 · how much does an seo audit cost 50/16 · what is included in seo audit services 40/18 · free website seo audit guide (2,400/3 — pair with the audit tool page).
**Content:** what is a content marketing agency 90/18 · content marketing services: a guide 70/11 · how to choose content marketing services 20/0 · seo copywriting services explained (UK 1,900/15).
**PPC:** how to choose a ppc agency 70/19 · what is white label ppc 90/11 (feeds white-label page) · what to expect from a ppc agency 40/6.
**Industry guides:** dental seo keywords 720/11 · dental seo strategies 320/15 · local seo for law firms 1,000/14 · healthcare seo strategies 260/11 · real estate seo strategies 260/10 · seo for personal injury law firms 480/13.
**Tools/comparisons:** seo competitor analysis tools 1,600/15 · seo review tools 1,600/17 · free seo marketing tools 1,900/4.

## Pillars (long-form hubs the clusters link into)
1. **AI Search / GEO pillar** — article #1 + #4 grow into the hub; money page /ai-seo-services/.
2. **Local SEO pillar** — checklist #5 + tools #6; money page /local-seo/.
3. **E-commerce SEO pillar** — guide #8; money page /e-commerce-seo/.
4. Existing whitepapers (SEO Playbook, Customer Acquisition) act as top-of-funnel pillars; blog articles link into them.

## Publishing mechanics (build once, reuse)
- Article builder in build/core (pages_blog3.py): assemble() with Article schema, author/date, FAQ extraction already central.
- /blog/ index rebuilt to list real articles first (keep A–Z service index below).
- Each publish: build → verify (tag balance, 1 H1, links, stray-CSS) → push → sitemap +1 → records entry. Two per week, no batching debt.
