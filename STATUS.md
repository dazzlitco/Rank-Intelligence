# STATUS — Rank Intelligence Homepage Clone & Design System

Last updated: 2026-11-21 (after Register entry R-138)
Full history: see `RECORD_REGISTER.md` in this folder. This file is the current state only — it is rewritten after each build step, and the Register is appended at the same time.

## What this project is

A clone of https://rankintelligence.net/ — homepage rebuilt as a faithful visual clone under a production design system, plus inner pages cloned from the Infidigit sitemap structure (services, industries, locations, pricing, tools, case-study indexes, core, resources, legal).

- Live clone: **https://rankintelligence.net/** (Cloudflare Pages; auto-deploys from GitHub `main` on every push; rankintelligence.pages.dev still resolves)
- Repo: https://github.com/dazzlitco/Rank-Intelligence (`main`; text-only snapshot pushes — images embedded as data URIs)
- Design system: Production Design System v3 (repo `DESIGN_SYSTEM.md`) — live identity + all owner decisions; apply automatically, ask only when an asset is genuinely missing
- Standing rules: SERPLoft™ replaces DazziGrowth™ everywhere (never revert); footer offices are Orlando FL + Islamabad (locked, do not switch to live's Greenville/Layyah); every push verified by head-commit read-back; verify edits landed BEFORE pushing (edit and push are separate steps)

## Current state

| Component | State | Notes |
|---|---|---|
| Homepage | ✅ Complete & live | All 15 sections in live order; fully balanced valid HTML (R-040 audit); no horizontal overflow |
| Header mega menu | ✅ Done (homepage + all 96 hand-built pages) | Infidigit-style: 6 items, full-width hover panels, 99 links all verified live pages, Get Free Proposal CTA (R-039) |
| Core pages (12) | ✅ Rebuilt v2 & live | Rebuilt to Infidigit per-page flows, all-original RI copy (R-050, supersedes R-043 template build); second-pass fixes R-052 (Clients 23/23 logos, About trust strip, Awards captions, Contact Q&A, History timeline) |
| Service pages (57) | ✅ Rebuilt v2 & live, 57/57 | One page at a time, per-page flows confirmed individually (R-053–R-109); archetypes vary: packages tables, checklists, Q&A, essays, rich marketing/landing |
| Industries pages (27) | ✅ Rebuilt & live, 27/27 | Hub + 26 industry pages, one at a time, none skipped (R-111–R-137) |
| Hand-built total | ✅ 96 pages | 12 core + 57 services + 27 industries, all verified balanced, zero dead links, live byte-identical at push |
| Pakistan pages | ✅ Live | /local-seo-pakistan/ and /seo-consulting-pakistan/ fully rewritten for Pakistan (R-110); old India URLs 301 to them; India pages can be re-added later on expansion |
| 96-page audit | ⚠️ Fixes built, live deploy still propagating at 06:32–06:36 PST 2026-11-21 — all fixes verified live 2026-11-21 (evening), including the seo-audit expansion (15 groups / 86 items). Audit complete together with R-139 (CSS leak) and R-140 (character paragraphs). |
| Industries CSS leak | ⚠️ Builder fixed, all 27 rebuilt locally. Visual live sweep 2026-11-21 10:51–10:53 PST: 11 CLEAN (hub, contractor, ecommerce, automotive, dentist, b2b, doctor, b2c, cannabis, bfsi, delivery-services), 16 still LEAKING (educational, health-care, pest-control, fmcg, fitness, plumbing, real-estate, travel-website, healthcare, law-firm, restaurant, roofing, fashion-ecommerce, insurance, gaming, ott). Re-push of the 16 completed in 8 batches (R-140); live re-check 2026-11-21 evening confirms all 27 leak-free. |
| Character-paragraph bug | ⚠️ Found in the same sweep: 33 pages rendered paragraphs as vertical single letters (helpers iterated plain strings char by char). Helpers fixed, all 33 rebuilt, zero occurrences remain locally; pushed with R-140 and live re-check confirms all 33 clean. |
| Design System | ✅ v3 current | v1/v2 preserved as DESIGN_SYSTEM_V1/V2.md |
| Favicon + logo | ✅ Done | User's icon traced to SVG, linked on all pages (R-031); user's logo as WebP in header/footer (R-030) |
| Auto-behaviors | ✅ Verified live | Performance tabs 5.6s; Case Studies 10s; Testimonials 15s tabs / 5s reviewers; clientele marquee; CTA word rotator. None pause on hover (R-037/R-040) |
| Project records | ✅ Current through R-138 | This file + RECORD_REGISTER.md (R-001–R-138), updated after each step/session per user's rule; mirrored in the repo root and pushed with each update (R-042 — so any future AI can pick up from the repo alone; publicly served, accepted by the user) |

## R-138 audit fixes applied (2026-11-21)

- Services: seo-contract-staffing, shopify-migration, core-web-vitals, hyper-local-seo, logo-design gained case cards + quotes; wix-development gained brands strip + quote + case cards; website-speed-optimization gained grounded stats band + closing lead form; ecommerce- and bfsi-content-writing gained client brands strip; seo-audit checklist expanded 10 groups / ~51 items → 15 headings / 80 checklist items (14 groups + 6-item "What your report includes" = 86 checkmarked lines; R-138's "~100 items" is overstated — correct it in the Register).
- Industries: delivery-services and seo-for-ott gained 2 testimonial quotes each and full 3 case cards (case-key casing bug fixed — 'Casper'/'Adobe'/'instacart' keys are mixed-case in core_data.json); FMCG gained brands strip + 3 case cards + 2 quotes; fashion-ecommerce and BFSI case grids completed to 3 cards and gained brands strips; pest-control gained stats band and its lead form moved ahead of the closing FAQ to match reference order.
- Not defects, left as built: FAQ-count deltas where structure matches; reference's duplicated hub cards and duplicated FAQ presentations (not reproduced); business-listing plugin block at end of reference pages (skipped by design since R-043).
- Core 12: no structural defects. Differences are documented honest subsets (RI's real 23 clients / 21 testimonials / 10 outlets / real award honours) and asset gaps already on record.

## Open items (all waiting on the user — do not invent or nudge)

| Item | What's needed |
|---|---|
| Remaining generated pages (141) | Locations (35), Pricing (15), Tools (23), case-study indexes (59), plus resources/legal remainder — still on the generated template with the old 4-link header; rebuild one page at a time on the user's direction, next group in roadmap order is Locations |
| 3 case-study logos | BioDigital, MyVitaminStore.pk, Instacart logos — cards show styled text wordmarks until the user uploads them |
| Footer social links | Real Rank Intelligence profile URLs — icons currently link to the platform homepages |
| Footer phone / Skype | +1-856-481-6893 (WhatsApp) and a Skype link appear on the live site; asked, unconfirmed — not added |
| Footer link lists | Ours are shorter than live's (Company/Services/Industries) — expand only where matching clone pages exist, never invent links |
| Case-study card targets | Cards link to category index pages; individual case-study pages do not exist yet |
| "View All Case Studies" button | Sits inside the last tab's panel, so it only shows on the Content Marketing tab (flagged in the R-040 audit; move only if the user asks) |
| Phone-width rendering | Not live-tested in Muse's browser (window can't resize); covered by static CSS audit only — user can eyeball on a phone |
| KB illustration | AI-generated stand-in (user approved generating); replace if the user supplies the real asset |
| Inner-page content | Placeholder-standard copy on the remaining generated pages; real per-page content/cases can replace it page by page |

## Next step when the user returns

Whatever section/page the user names next — build to Design System v3, push, verify live, then append a Register entry and refresh this STATUS. Roadmap order for the remaining groups is Locations (35) first.

## Latest — R-141 (2026-11-21, evening)

/services/ was rebuilt to the reference page's true rendered flow (hero + stats, client slider, 57 service cards, case tabs, awards, testimonials, growth section, CTA, why-us accordion, lead form) after the user found the essay-only version wanting and a visual inventory confirmed the gap; live and byte-verified (head 3238f6c4). Lesson recorded in R-141: reference flows must be confirmed visually, not by text fetch. A visual re-verification of the other hand-built pages is proposed and awaiting the user's go-ahead.

## Latest — R-163 (2026-11-22)

The 11-core-pages round is COMPLETE: every core page has been visually inventoried on the reference site and rebuilt to its rendered flow with RI design and RI-only content — /services/ (R-141–R-152), About (R-153), History (R-154), Teams (R-155), Clients (R-156), Testimonials (R-157), Proven Results (R-158), Awards (R-159), Contact (R-160), Get Started (R-161, built to the reference's /get-demo/ proposal-page flow), Careers (R-162, built to their job-portal layout), Media Coverage (R-163). All 12 verified live with byte parity. Standing rules from the round: reference flows are confirmed VISUALLY, never by text fetch; homepage/shared components are imported, never rebuilt as lookalikes; nothing is invented — gaps (named leaders, article dates, careers email, numeric ratings) stay honest. Still open: the 141 generated pages (Locations 35, Pricing 15, Tools 23, case-study indexes 59, resources/legal remainder) and a possible visual re-verification of the 57 service + 27 industry pages, whose flows were text-confirmed only. Whatever the user names next — build to Design System v3, push, verify live, then append a Register entry and refresh this STATUS.

## Latest — R-165 (2026-11-22)

Button pass on the user's direction (R-164 homepage, R-165 /services/): homepage Our Work gained a persistent "Read all Case Studies" button below the cards in the Testimonials button style, and all homepage section buttons are rectangular with rounded corners plus hover/active colours (hero buttons and header CTA unchanged by design). On /services/, section buttons now match the homepage outline-button design and the Clientele, Awards, Outcomes and Why Rank Intelligence buttons were removed (What We Do, Our Work, Testimonials and Why It Matters keep theirs). Both pages live and byte-verified. Still open: the 141 generated pages and a possible visual re-verification of the service/industry pages.


## Latest — R-167 (2026-11-22)
All-core-pages audit pass complete: every core page re-checked against the button/layout/image/color standards and fixed at builder level — About's unstyled ghost buttons defined, pill buttons rectangularised (Clients filters, Awards banner, Careers Apply/sidebar, Media Visit), missing hover/active states added (Proven filters, Contact link, Ask-AI bands, shared .btn press state), Careers search green aligned to palette, Teams flush section padding removed. Hero buttons untouched. All 12 pages live, byte-parity exact.


## Latest — R-170 (2026-11-22)
Collapsed-image fix: the shared stylesheet's homepage rule section h2{white-space:nowrap} was starving photo columns next to long headings (About "Who We Are" photo rendered 49px wide). The nowrap is removed from tpl-style.html; all 12 core inner pages rebuilt, pushed, byte-parity exact, and visually verified (About photos full-size, Media cards wrap cleanly). Homepage unaffected (own stylesheet).


## Latest — R-180 (2026-11-22)

Services v3 batch of 10 COMPLETE (R-171–R-180): SEO, Technical SEO, On-Page SEO, Local SEO, E-commerce SEO, Enterprise SEO, Small Business SEO, Professional SEO, SEO Audit and SEO Penalty Recovery were each visually inventoried on the reference site (browser scroll-through, structure only) and rebuilt one at a time in the new pages_services3.py builder to that page's rendered flow — RI design and colors, all-original RI copy, newly generated photos replacing the reference's, section headings centered, 72px section rhythm, homepage pills/buttons, homepage components imported (Our Work, Testimonials, lead form). Every page verified balanced with zero dead links and pushed with live byte-parity exact. The flagship page also passed a full browser visual verification. Remaining: 47 service pages still on v2 builds (text-confirmed flows), the 27 industry pages likewise, and the 141 generated pages — further batches only on the user's direction. OPEN DEFECT (pre-existing, found during R-171 verification): the header logo renders squeezed at 34x36px site-wide, homepage included (natural 760x111; renders correctly in the footer) — diagnosis/fix is a separate pass, not yet landed.


## Latest — R-181 (2026-11-22)

Header logo squeeze FIXED: the mega menu + CTA overflowed the 1180px header wrap by ~215px and the logo, the only shrinkable flex item, was crushed to 34px wide to absorb it (pre-existing since the mega menu landed; found during R-171 verification). Fix: header wrap widened to 1380px, logo locked flex:none at 32px height (~219px wide), menu spacing tightened, compact sizing below 1340px, burger menu takes over below 1200px. Applied to the homepage and all 96 hand-built inner pages (rebuilt via their builders, pushed in 14 batches, final head 66cbc98c); homepage visually verified live (logo 219x32, row fits, mega menu opens) and byte-parity confirmed on samples from every builder family. The 141 generated pages use the old simple header and were unaffected. Remaining open work is unchanged: 47 service pages + 27 industry pages still on text-confirmed flows, 141 generated pages on the old template — further batches only on the user's direction.


## Latest — R-191 (2026-11-22)

Services v3 batch 2 COMPLETE (R-182–R-191): Content Marketing, Content Marketing Services, Content Writing, SEO Content Writing, E-commerce Content Writing, BFSI Content Writing, Link Building, Blogger Outreach, Guest Posting and Digital Marketing — each visually inventoried on the reference site and rebuilt one at a time in pages_services3.py to that page's rendered flow, RI design/copy/data only, generated photos, centred headings, 72px rhythm, homepage components imported. Every page live with byte-parity exact. Notable findings: /content-marketing/ is a landing-style page on the reference (form hero + results ticker + tabbed client grid — RI's real lead form imported into its hero); the reference REDIRECTS /blogger-outreach-services/ to its guest-posting page (RI keeps two distinct pages, both built to that flow); /digital-marketing-services/ has no challenges/process/industries sections — its signature is a framework accordion (RI: 16 rows). 20 of 57 service pages are now v3; 37 remain on v2 for later batches on the user's direction. The 27 industry pages (text-confirmed flows) and 141 generated pages are unchanged.


## Latest — R-201 (2026-11-23)

Services v3 batch 3 COMPLETE (R-192–R-201): Shopify SEO, WordPress SEO, Amazon SEO, SEO Services for Amazon, YouTube SEO, Mobile SEO, AI SEO, LLM SEO, SaaS SEO and ASO — each visually inventoried on the reference site and rebuilt one at a time in pages_services3.py to that page's rendered flow, RI design/copy/data only, generated photos, centred headings, 72px rhythm, homepage components imported. Every page live with byte-parity exact. Notable findings: the reference REDIRECTS /seo-services-amazon/ to its Amazon SEO page (RI keeps two distinct pages — listing SEO vs dual-channel brand growth — both built to that flow); /ai-seo-services/ adds a platforms grid and 4 no-price plans; /llm-seo-services/ is the richest page yet (models row, 8-row comparison table, key-elements accordion — its two photo CTA bands merged into the single imported homepage CTA band); /aso-app-store-optimization/ has two prose sections and a features accordion, no pricing. One push (R-196) was interrupted by a service restart and safely retried after a live check. 30 of 57 service pages are now v3; 27 remain on v2 for later batches on the user's direction. The 27 industry pages (text-confirmed flows) and 141 generated pages are unchanged.


## Latest — R-211 (2026-11-28)

Services v3 batch 4 COMPLETE (R-202–R-211): Website Design, Website Design Packages, Website Development, WordPress Development, WooCommerce Development, Shopify Development, Magento Development, Webflow Development, Wix Development and E-commerce Development — each visually inventoried on the reference site and rebuilt one at a time in pages_services3.py to that page's rendered flow, RI design/copy/data only, generated photos, centred headings, 72px rhythm, homepage components imported. Every page live with byte-parity exact. Notable findings: /website-design-services/ opens with a centred form hero on the reference (RI pattern used, as before); /website-design-packages/ is the batch's only plans page (4 tiers, no prices, no challenges); /wordpress-development-services/ carries a 10-item challenges accordion; /wix-development-services/ uses the reference's leaner prose/accordion template (like /seo-content-writing-services/) — no industries/solutions/locations sections; several reference pages place why-us before case studies and that order was followed. One push (R-204) was interrupted by a service restart and safely retried after a live check. 40 of 57 service pages are now v3; 17 remain on v2 (list items 41–55) for later batches on the user's direction. The 27 industry pages (text-confirmed flows) and 141 generated pages are unchanged.


## Latest — R-221 (2026-11-29)

Services v3 batch 5 COMPLETE (R-212–R-221): Website Redesign, Website Speed Optimization, Core Web Vitals, Website Migration, Shopify Migration, E-commerce Migration, Website Maintenance, Logo Design, Conversion Rate Optimization and Pay-Per-Click (PPC) — each visually inventoried on the reference site and rebuilt one at a time in pages_services3.py to that page's rendered flow, RI design/copy/data only, generated photos, centred headings, 72px rhythm, homepage components imported. Every page live with byte-parity exact. Notable findings: /website-speed-optimization-services/ opens with a centred form hero on the reference (RI pattern used) and has no process/quote/growth sections; /core-web-vitals-services/, /shopify-migration-services/ and /logo-design-services/ use the reference's leaner prose/accordion template (stat cards, accordions, case cards — no industries/solutions/locations); /ecommerce-migration-services/ has no standalone awards band on the reference, so none was built; none of the batch's 10 reference pages carries pricing. Push incidents, all resolved: R-212 and R-221 first pushes were interrupted by service restarts and safely retried after live checks showed the old v2 pages; R-215's first push expired at the approval gate and was retried on the user's "push it" (2026-11-29 02:33 PST). 50 of 57 service pages are now v3; 7 list entries remain — items 51–55 (seo-consultants, seo-contract-staffing and three more) plus items 56/57, which are stale (converted to the Pakistan pages in R-110). The 27 industry pages (text-confirmed flows) and 141 generated pages are unchanged.


## Latest — R-226 (2026-11-29)

Services v3 batch 6 COMPLETE (R-222–R-226) — and with it, SERVICES V3 IS COMPLETE: SEO Consultants, SEO Contract Staffing, Hyper-Local SEO, International SEO and SEO Agency for Manufacturing were each visually inventoried on the reference site and rebuilt one at a time in pages_services3.py to that page's rendered flow, RI design/copy/data only, generated photos, centred headings, 72px rhythm, homepage components imported. Every page live with byte-parity exact. Notable findings: /seo-consultants/ carries 4 no-price plans plus a full comparison table (RI's existing 4-tier/20-row consulting table under the plans-table anchor — an anchor miss was caught in verification and fixed before pushing); /seo-contract-staffing/ uses a bespoke template found nowhere else (stat cards, roles grid, staffing models, terms blocks, platforms grid) and its reference page duplicates one testimonial block verbatim — RI used the imported testimonial carousel instead of duplicating; /hyper-local-seo-services/ is an accordion-driven lean page (four accordions, no industries/locations); /international-seo-services/ has 4 plans but no comparison table and no case-studies section on the reference, and both omissions were followed. All 55 real service pages are now v3 (batches 1–6, R-171–R-226); list items 56/57 are stale (converted to the Pakistan pages in R-110). The 27 industry pages (text-confirmed flows) and 141 generated pages are unchanged.

## Latest — R-228 (2026-11-29) — Pakistan add-on batch COMPLETE: all 57 service pages now v3

At the user's direction (after they asked whether the services total was 57 or 55, and the count was verified against the files), the 2 Pakistan service pages were rebuilt to v3 as an add-on batch:

- **R-227 /local-seo-pakistan/** (head 44bdb3d6; 1,796,166 bytes; 15 sections): built to the reference's /local-seo-india/ rendered flow (lean variant) — hero3 (generated portrait) -> stat6 (RI's R-110 figures) -> awardband3 -> clients3 -> intro prose -> featured case card -> 3 success-story cards -> benefits prose -> why-us acc3 (6) -> platforms grid (12 Pakistan platforms) -> process acc3 (6) -> ranking factors (prose + 7 bullets) -> FAQ (RI's 7) -> askai3 -> lead form. Live byte-parity exact.
- **R-228 /seo-consulting-pakistan/** (head db336245; 1,851,646 bytes; 16 sections): built to the reference's /seo-consulting-india/ rendered flow (bespoke consulting template) — hero3 (generated portrait) -> stat6 -> awardband3 -> clients3 -> intro prose -> quote3 -> 3 case cards -> quote3 -> why-experts prose -> why-us prose -> scope acc3 (RI's 9 items) -> process acc3 (RI's 7 steps) -> quote3 -> FAQ (RI's 7) -> askai3 -> lead form. Live byte-parity exact.

**Services v3 is now complete at 57 of 57** — the 55 batch pages (R-171-R-226) plus the 2 Pakistan pages; pages_services3.py registers 57 PAGES. What remains on older builds: the 27 industry pages (v2-era, flows text-confirmed only — a visual re-verification programme was proposed 2026-11-21 and awaits go-ahead) and the 141 generated pages (Locations 35, Pricing 15, Tools 23, case-study indexes 59, resources/legal remainder) on the old template/header.

## Latest — R-238 (2026-11-29) — Industries v3 batch 1 COMPLETE: 10 of 27 industry pages now v3

At the user's direction (2026-11-29 05:47 PST), industry pages are being rebuilt to v3 in batches of 10, same method as services: each page named in advance, its flow confirmed VISUALLY in a rendered browser on the same-slug reference page first, then built with RI design/copy/data and generated photos, headings and pills centred, homepage components imported. The new builder is pages_industries3.py (imports the services v3 helpers). Batch 1 = list items 01–10:

- **R-229 /industries/ hub** (head d44841a1; 1,890,617 bytes; 5 sections): the reference hub has only 3 sections — photo hero -> 25-card industry grid -> Ask-AI. RI build: hero3 (generated portrait) -> 26 hub cards (photos sliced from 5 generated 3x2 collage sheets) -> closing prose -> askai3 -> lead form. Live byte-parity exact.
- **R-230 /industries/seo-for-educational/** (head 8e907bc1; 344,777 bytes; 10 sections): the reference industry pages use a long-form GUIDE/ARTICLE archetype (gradient centered hero, sticky TOC + sidebar form — furniture, not replicated). RI build: chero3 -> intro prose -> benefits blocks (5) -> checklist (Foundations 4 + Growth 4) -> components blocks (6) -> FAQ (6) -> solutions -> industries -> askai3. No photos. Live byte-parity exact.
- **R-231 /seo-for-health-care/** (head 1647b9f9; 3,269,871 bytes; 15 sections): the reference URL REDIRECTS to its merged /industries/seo-for-healthcare/ page, which uses the standard rich template — RI keeps two distinct pages; batch 2's item 13 (/industries/seo-for-healthcare/, brands content) is to be built to this same inventory. RI build: hero3 (generated portrait) -> clients -> growth intro (generated photo) -> challenges acc3 (8 new) -> cs-h -> program acc3 (6) -> testi-h -> prose -> industries -> solutions -> quote -> locations -> FAQ (7) -> askai3. Live byte-parity exact.
- **R-232 /industries/seo-for-pest-control/** (head 5289533d; 2,881,199 bytes; 15 sections): reference = centered form hero variant of the rich template. RI build: chero3 -> clients -> growth intro (generated photo) -> challenges acc3 (6 new) -> awardband3 -> cs-h -> strategy acc3 (6) -> testi-h -> solutions -> closing prose -> industries -> locations -> FAQ (6) -> askai3. Live byte-parity exact.
- **R-233 /industries/seo-for-fmcg/** (head 3fc41fab; 1,957,037 bytes; 16 sections): bespoke flow with three interleaved testimonials — the reference REPEATS its first testimonial verbatim as the second block; RI uses three distinct testimonials. RI build: hero3 (generated portrait) -> intro prose -> tactics blocks (6) -> clients -> quote -> 3 case cards -> quote -> benefits (3) -> quote -> closing prose -> FAQ (6) -> solutions -> platforms grid (12) -> industries -> askai3. First push interrupted by a service restart and the retry's approval expired; built ahead with R-234–R-238 during the wait and pushed on the user's go-ahead. Live byte-parity exact.
- **R-234 /industries/seo-for-fitness/** (head c2f1a261; 405,366 bytes; 11 sections): guide/article archetype like Education, with a mid-article CTA band. RI build: chero3 -> intro prose -> on-page blocks (3) -> imported homepage CTA band -> local/technical blocks (3) -> off-page/content blocks (3) -> FAQ (6) -> solutions -> industries -> askai3. Live byte-parity exact.
- **R-235 /industries/seo-for-contractor/** (head ab0d3631; 3,513,962 bytes; 15 sections): standard rich template. RI build: hero3 (generated portrait) -> clients -> growth intro (generated photo) -> challenges acc3 (8 new) -> cs-h -> program acc3 (RI's 10 paragraphs) -> testi-h -> closing prose -> industries -> solutions -> quote -> locations -> FAQ (6) -> askai3. Live byte-parity exact.
- **R-236 /industries/seo-for-plumbing/** (head 57703dd7; 3,240,743 bytes; 15 sections): standard rich template. RI build: hero3 (generated portrait) -> clients -> growth intro (generated photo) -> challenges acc3 (8 new) -> cs-h -> strategy acc3 (RI's 9 paragraphs) -> testi-h -> closing prose -> industries -> solutions -> quote -> locations -> FAQ (6) -> askai3. Live byte-parity exact.
- **R-237 /industries/seo-for-ecommerce/** (head 3989d5b3; 3,526,621 bytes; 16 sections): rich template PLUS 3-tier plans (no prices). RI build: hero3 (generated portrait) -> clients -> growth intro (generated photo) -> challenges acc3 (8 new) -> cs-h -> foundations/technical acc3 (7) -> plans3 (Foundation/Growth/Scale, compare -> /e-commerce-seo-pricing-p1/) -> testi-h -> growth-layer blocks (4) -> industries -> solutions -> quote -> locations -> FAQ (6) -> askai3. Live byte-parity exact.
- **R-238 /industries/seo-for-automotive/** (head b66dc750; 3,295,190 bytes; 15 sections): standard rich template. RI build: hero3 (generated portrait) -> clients -> growth intro (generated photo) -> challenges acc3 (8 new) -> cs-h -> strategy acc3 (RI's 7 paragraphs) -> testi-h -> closing prose -> industries -> solutions -> quote -> locations -> FAQ (5) -> askai3. Live byte-parity exact.

**Industries v3 stands at 10 of 27** — pages_industries3.py registers 10 PAGES. Remaining on the v2 build: batch 2 (items 11–20: Real Estate, Travel, Healthcare brands, Dentist, B2B, Law Firm, Doctor, Restaurant, B2C, Cannabis) and batch 3 (items 21–27: Roofing, Fashion E-commerce, Insurance, Gaming, BFSI, Delivery Services, OTT), both awaiting the user's direction. Never rebuild the 10 v3 industry slugs from pages_industries.py. The 141 generated pages (Locations 35, Pricing 15, Tools 23, case-study indexes 59, resources/legal remainder) also remain on the old template/header.
