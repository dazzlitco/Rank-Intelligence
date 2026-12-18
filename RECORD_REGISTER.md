# Record Register — Rank Intelligence Homepage Clone & Design System

Project: Clone of the Rank Intelligence homepage with a reusable design system, plus a full inner-page site generated from the Infidigit sitemap structure
Original: https://rankintelligence.net/
Live clone: https://rankintelligence.pages.dev/ (Cloudflare Pages, auto-deploys from GitHub `main`)
Repo: https://github.com/dazzlitco/Rank-Intelligence (branch `main`)
Register started: Friday, 2026-11-20 (America/Los_Angeles) — backfilled from session records and MEMORY.md for all work since 2026-11-19
Maintained by: Muse, for the user

## How to use this register

- This is the permanent, chronological record of everything done on this project: requests, build steps, verification, failures, fixes, and decisions.
- Add one entry per build step, in order, as the step completes — never rewrite or delete earlier entries. If an earlier entry turns out to be wrong, add a new correction entry that references it.
- Every entry records: date/time, what was asked or attempted, what was actually done, evidence/verification, and the resulting state.
- `STATUS.md` in this same folder is the companion file: it always shows the current state only (done / in progress / next / blocked). Update `STATUS.md` at the same time as every entry added here.
- Rule set by the user on 2026-11-20: **keep both files updated after each session/step** (same convention as the LeadSmart and Postorizon projects).
- Working files: this folder (`~/workspace/your_files/rank-intelligence-project/`) — DESIGN_SYSTEM.md (v1), DESIGN_SYSTEM_V2.md, DESIGN_SYSTEM_V3.md, SITEMAP_INFIDIGIT.md, brand/, build/ (generate.py, pages-manifest.json, megamenu.py), img/, homepage backups. Local staging repo: `~/workspace/rank-intelligence-github/`.
- Push method: GitHub connector snapshot push (text files only — all images are embedded in HTML as data URIs). Every push is verified by reading back the head commit.

## Entries

### R-001 — 2026-11-19 — Homepage clone v1 + Design System v1
- Cloned https://rankintelligence.net/ homepage (18 sections) as a faithful extraction; produced Design System v1 documenting the live site's identity as-is.

### R-002 — 2026-11-19 — Design System v2 + Homepage v2 (user-approved direction)
- User chose the v2 direction: palette blue #102088 + action green #006E00, Poppins/Inter, sticky header, 18→10 sections, 2-step lead form, WCAG AA contrast. Homepage v2 built to it and audit-verified 2026-11-19.

### R-003 — 2026-11-19 — Pushed to GitHub
- User approved pushing the v2 export to dazzlitco/Rank-Intelligence `main` (commit de5fc92a): preview export with Homepage/Design System switcher, DESIGN_SYSTEM.md (= v2), tokens, README, netlify.toml. Local staging: `~/workspace/rank-intelligence-github`.

### R-004 — 2026-11-20 — Deployment moved to Cloudflare Pages
- Deployment changed from Netlify to Cloudflare Pages: production branch `main`, preset None, build command empty (`exit 0` if required), build output `/`, root `/`, no env vars; netlify.toml is ignored by Cloudflare. Live site: https://rankintelligence.pages.dev/

### R-005 — 2026-11-20 — Infidigit sitemap mapped for inner pages
- Copied Infidigit's sitemap structure for the clone: 443 page entries (442 unique) + 1,122 blog posts, 165 author pages, 64 web stories (~1,794 URLs), mapped in SITEMAP_INFIDIGIT.md (~9 templates in Design System v2). User confirmed the recommended exclusions: no /testing/, no author pages, no web stories, no individual blog posts or case-study stories, no India/Singapore locations.

### R-006 — 2026-11-20 — 241 inner pages generated
- Generator `build/generate.py` produced 241 inner pages (services 57, industries 27, USA locations 35, pricing 15, tools 23 with working in-browser calculators/schema generators, case-study indexes 59, core 15, resources 7, legal 3) + sitemap.xml (242 URLs). Pushed as commit fcbd745d (246 files). Inner pages carry placeholder-standard copy; real per-page content can replace it later. Inner pages use the shared `/assets/styles.css` + `/assets/app.js` and their own simpler header (see R-039 note).

### R-007 — 2026-11-20 — Homepage sections restored in full
- The v2 homepage was rebuilt clean (43 KB; the 1.3 MB export kept as backup `homepage-v2-export-backup.html`), restoring the live sections in full: Measurable Performance (8 tabs, exact live copy), Case Studies (6 tabs × 3, exact headlines), Testimonials (7 tabs × 3, click-to-read, no star ratings), Our Solutions (12 cards, Infidigit format), Our USP (6 items), Knowledge Base, CTA band (rotating Traffic/Sales/Leads/Revenue, after KB, before Featured), Proudly Featured (10 outlets). Faithful-as-is quirks kept: KB repeats the same Local SEO card (live does too); two testimonial quotes name mismatched brands (Stader / Los Angeles Consultants) as live; trivial live typos corrected.

### R-008 — 2026-11-20 — SERPLoft™ rebrand
- DazziGrowth™ renamed SERPLoft™ everywhere (user decision); verified zero "Dazzi" remaining in repo HTML. This is intentional and must not be "fixed" back when comparing against the live site.

### R-009 — 2026-11-20 — Faithful VISUAL clone rebuild
- User judged the 43 KB rebuild too different from live. Full visual audit, then rebuilt as a faithful visual clone in one self-contained index.html (~506 KB): cyan-gradient hero with generated 3D illustration (man + white dog) + partner row, Performance grey panel with photo, case cards with gradient thumbs, two clientele marquee rows, testimonial layout with big quote + green avatar circles, SERPLoft cyan band with CSS dashboard mock, Solutions in RI card style, Awards chips, USP navy icon circles, Meet Our Team photo, KB illustration, blue CTA band, Featured staggered logo cards, 9 FAQs (live questions), full proposal form (mint panel, consultant photo, 14 checkboxes, +44 phone, pre-checked terms), shop banner, footer navy gradient #102088 → #0A1445 (offices Orlando FL + Islamabad). 6 AI images (~254 KB) embedded as data URIs (snapshot push rejects binaries; originals in `img/`). Pushed c5b6b705. Plain rebuild kept at `homepage-plain-v2-backup.html`. From here the user directed fixes section by section (R-010 onward).

### R-010 — 2026-11-20 — Our Clientele: real logos, dual marquee (commits df6624a5, 2f51c175)
- 23 real client logos supplied by the user: 12 upper / 11 lower, two slow auto-scrolling rows (upper right-to-left, lower left-to-right, 58s loop, edge fade, reduced-motion respected), embedded once and duplicated by JS. Heading: "We are the digital partners for brands to achieve organic growth". Rows do not pause on hover.

### R-011 — 2026-11-20 — Hero: real live-site assets (commits e48bc218, cbe6270c)
- Original hero artwork (man/dog/poster), real CMO faces strip, real partner-logos strip (Google/Meta/LinkedIn/Microsoft/TikTok/Shopify), all embedded from original bytes — never RGB-flatten transparent strips (an early flatten gave the strip a black background; corrected). Hero resized to live proportions (~300×300 at 1440, text 59%, strip left-aligned under text, logos ~29px, "Our Partners" label, cyan gradient).

### R-012 — 2026-11-20 — Measurable Performance: real photos + auto-switch (commits 7a5ed355, 414df1c6, e654b7fb)
- 8 real panel photos (1024×585, one per goal tab), SVG icons in coloured circles, tabs in one vertical column on the left, panel layout image above text with button below. Tabs auto-switch every 5.6s with a green progress bar (click resets). Bug repaired along the way: the App Downloads image had landed inside the lead-form success-message JS string — section-scoped verification adopted after this.

### R-013 — 2026-11-20 — Case Studies: real screenshots + logos (commits 3074d351, 9b14620f, f39b54b0)
- 18 real client website screenshots replaced the gradient thumbs (cover-cropped), mapped 1:1 to the case brands in tab order. Tab buttons rectangular (10px radius). Cards grow on hover (scale 1.03 + deeper shadow); whole card clickable to its tab's case-study index page (to be re-pointed to individual studies if/when they exist). Each card carries its client logo except BioDigital, MyVitaminStore.pk and Instacart, which show a styled text wordmark until the user uploads those logos (still open). Heading: "We elevate your brand to create success stories like these."

### R-014 — 2026-11-20 ~04:00 PST — Production Design System v3 adopted (commit 218ad1c7)
- On a voice call the user said they were unhappy teaching section-by-section and directed: prepare a design system so the work proceeds automatically. DESIGN_SYSTEM.md in the repo is now "Production Design System (v3)" — live identity + every owner decision, superseding v1/v2 — with the standing rule: apply it automatically, build/push/verify/report, ask only when a required asset is genuinely missing. (Copy kept at DESIGN_SYSTEM_V3.md in this folder.)

### R-015 — 2026-11-20 — Testimonials redesigned under v3 (commit 69f56d09 + refinements e71beaab, abcafae9, bd9fe2a1, a194bd2e, 5f1eff86)
- 21 real reviewer photos (green-background portraits); heading "Our clients talk about their transformative growth journeys." Selector cards show a small round photo; the main area shows the same photo large. Final layout per user specs: company logo top-left above the quote; large photo 150px centred above name (14px bold) + designation (12px regular muted); selector-tab names 10px bold, designations 9px regular muted; review text 18px; industry tab buttons rectangular, 10px radius. All 21 reviewer companies match the clientele logo set 1:1. No star ratings.

### R-016 — 2026-11-20 — Our Solutions rebuilt to Infidigit's anatomy (commit 1f83aae6)
- Pale-grey section, white horizontal cards: 56px pastel icon tile left (colours cycle by column), title + one-liner right, NO in-card link text, whole card is the link to the matching RI service page; each of the 12 solutions has a dedicated SVG line icon matching Infidigit's icon concepts. Heading (user's): "We enhance your marketing initiatives to achieve outstanding ROI."

### R-017 — 2026-11-20 — Sections removed at user's request (commits 40d6d631, 98132f38)
- Features / Meet Our Team section removed. Shop banner removed (it was a div.shopband just before </main>, not a <section>). Neither is to be restored.

### R-018 — 2026-11-20 — CTA band matched to live (commits a50d3409, 191310e8, b29fcfb5)
- Illustration swapped to the user's c2a-image-home.webp (3D woman with coffee, transparency preserved). Rotating words: Rankings → Traffic → Sales → Leads → Revenue (Rankings first). Paragraph trimmed to the live line only; Contact Us link removed (orange Get Free Proposal button only); duplicated rotator word fixed ("Organic Rankings Rankings"). Fit measured against live: illustration 111% of band height, bottom flush, ~39px top overflow at 1919px (band padding 0, image max-width 382px, margin-top -46px).

### R-019 — 2026-11-20 — Proudly Featured re-cloned exactly to live (commits c0953270, 00e058d0, d212c992, 403deae9, 5170fd95)
- The 10 text cells replaced with the user's real media logos (SELand, ahrefs, HuffPost, Entrepreneur, Marketplace Pulse, HubSpot, Forbes, SEMRUSH, MarketWatch, SEJ) in rows of 5/3/2 over a cyan dome. Final live spec: NO pill; heading "Proudly featured in by leading media publications"; columns 45/55 top-aligned; logos small in the cards (max-height 22px); dome #AEF3FF 570×290 flush with section top behind rows 1–2 (row 3 on white); row gaps 24/18px; section padding 68px. Subtext: "From major news outlets to niche publications, our brand has been making waves in the media." (An earlier version was broken on the deployed site; fixed to live proportions verified on pages.dev.)

### R-020 — 2026-11-20 — FAQs (commits d3c8d94e, 6bbaa078)
- Heading "Find everything you need to know about RankIntelligence"; accordion thin 1px border collapsed, thick 3px blue border on the open item; only one item open at a time.

### R-021 — 2026-11-20 — Awards (commit 7b6d5431)
- The 15 text badge chips replaced by the user's real awards strip image (Top-Agency-Awards-logooo-1536x204.webp, max-width 1120px) under "Awards & Accreditations".

### R-022 — 2026-11-20 — SERPLoft animated illustrations (commit 0bab6ad1)
- Tabs rectangular, 10px radius. Every panel gained an animated SVG motion illustration: Rank Tracker chart draws itself + floating #3 badge; GeniuSearch typing dots + scanning result lines + sparkles; Custom Dashboard growing bars + spinning donut + drawing line; Competitors racing bars + pulsing target. Panels 2–4 converted to two-column to hold them; animations off under prefers-reduced-motion. (This rebuild is where the panel-nesting defect later found in R-035/R-040 was introduced.)

### R-023 — 2026-11-20 — Lead form re-cloned to live + photo fix (commits 9fad59a3, ead511f7, 14018871, 332edefd)
- Full live spec: section bg #f5f6f7, card radius 12px, left panel #CCF5D9 with H2 heading, consultant photo bottom-anchored, floating pale-mint badges (Boost ROI / Multifold Growth / Global Reach), placeholder-only form (no visible labels), all 5 fields required, US-flag chip on the WhatsApp field, single-line business input, managed-by dropdown, 14 service checkboxes in wrapping flex flow, pre-checked consent, full-width #008000 submit, SSL/spam reassurance lines, centred +44-7782259462 tel link. Section keeps id="lead" (CTA buttons link to it). Photo fix: a `.leadleft img` specificity bug had kept the photo floating; it is now a tall 330×470 portrait, bottom flush/cropped at the panel edge, verified live; Boost ROI badge nudged to overlap her shoulder.

### R-024 — 2026-11-20 — Section headings rule (commit bee201e1)
- User: all section headings ≤34px and on a single line. Applied: `section h2` clamp(20px, 2.4vw, 34px) with nowrap; Proudly Featured heading sized to its column; lead-panel heading exempt (wraps like live, 24px); on ≤760px screens headings wrap at 24px. (Later exception: the Featured heading/subtext were set to exactly two lines — R-034.)

### R-025 — 2026-11-20 — Polish pass: contrast, alternating backgrounds, subtle animation (commits 818b3e1c, e67806a2)
- User asked to adjust all sections' colour contrast, section order (if needed), alternate section backgrounds, and add subtle background animations. Section order kept as live (judged to flow well). Alternating backgrounds, no two neighbours alike: Hero cyan gradient → Performance white → Case Studies grey → Clientele white → Testimonials lavender #F4F2FE → SERPLoft cyan gradient → Solutions grey → Awards white → USP navy showcase → Knowledge Base white → CTA grey/blue band → Proudly Featured pale cyan #F2FBFD → FAQs white → Lead form #f5f6f7 → Footer navy. Body text deepened to #414E6B. USP rebuilt as a dark navy showcase (white heading, translucent cards, cyan icon circles). Subtle CSS animations, all off under prefers-reduced-motion: hero drifting glow blobs, dot-pattern drift in Testimonials (18s) and Knowledge Base (20s), SERPLoft gradient pan (16s), USP glow pulse (9s); motion strengthened once after QA found it too faint (e67806a2). Full-page visual QA verified the alternation and readability.

### R-026 — 2026-11-20 — Footer: navy gradient, official social logos, trust badges (commits 8764f7b1, da3cca70, 0a430e44)
- Footer background changed from inherited dark green to brand navy gradient #102088 → #0A1445 (Muse's pick at the user's request), pale periwinkle text #C7D2FE, cyan link hovers. Social placeholders replaced with official platform glyphs in brand colours on white circular chips (Facebook, X, LinkedIn, Instagram, YouTube, Pinterest) — they link to the platform homepages because the real profile URLs are unknown (open item). The user's 9 uploaded review/partner badges (Google Reviews, Clutch 4.9, Trustpilot, G2 4.8, GoodFirms 4.9, DesignRush, REVIEWS.io, Shopper Approved, SEMrush Certified Agency Partner) placed in the footer trust row as white rounded badges at uniform 52px height.

### R-027 — 2026-11-20 — Case Studies auto-switch + clientele size (commits 77670d80, c26bfa23)
- Case Studies tabs auto-switch every 10 seconds with no progress bar (click resets; originally paused on hover — removed in R-040). Clientele slider logos reduced 52px → 44px at the user's request ("slightly smaller").

### R-028 — 2026-11-20 — V3 audit fixes (commit 5ffeb238)
- From a read-only desktop audit of live vs deployed: USP heading two-tone (Rank white / Intelligence green, space before "?"), deeper lavender eyebrow pill, USP icons swapped to live concepts (brain, rising chart, globe, handshake); Knowledge Base heading is now the live sentence itself, card titles use live wording ×4, cards unboxed with a thin divider, View All Blogs is a sharp rectangle with no arrow; footer Follow Us order matches live (FB, IG, LI, X, Pinterest, YT); Proudly Featured heading/subtext set to wrap in exactly two lines (the binding bug behind this is fixed in R-033).

### R-029 — 2026-11-20 — Knowledge Base illustration generated (commit 37bbcb77)
- The user first asked Muse to decide, then approved generating: an illustration in live's concept (two specialists beside a giant phone showing a street map with a big green location pin, target with arrow, gear, magnifier, green "Local SEO" label; blue/cyan palette), optimized to 640×427 / 22 KB and placed on all four KB cards, replacing the shopfront stand-in. Original generation kept in `img/`.

### R-030 — 2026-11-20 — Official site logo (commit 8dbee63c)
- User uploaded Rank_Int-Site-Logo.png and asked to use it as the site logo, converted to WebP first. Converted keeping transparency (760×111, 11 KB; `img/rank-intelligence-logo.webp`), embedded as a data URI in both header (36px tall) and footer (32px, on a white rounded chip so the navy wordmark stays readable on the navy footer), replacing the text logo.

### R-031 — 2026-11-20 — Favicon from the user's icon (commit 787fa9ef)
- User uploaded Rank_Int-Site-icon.png and asked to use it as the favicon, converted to SVG first. Traced to a true vector SVG with VTracer (9 KB, 2 paths) and saved as repo-root `favicon.svg`; `<link rel="icon" type="image/svg+xml" href="/favicon.svg">` inserted into all 242 HTML pages, and the generate.py template updated so regeneration keeps it.

### R-032 — 2026-11-20 — Footer offices decision (user, locked)
- User confirmed: KEEP Orlando, FL ("1317 Edgewater Drive Suite 1700, Orlando, Florida, 32804") + Islamabad ("Office 6, Main Building, 3rd Floor, Block C, Gulberg Greens, Islamabad") — do NOT switch to the live site's current Greenville, TX + Layyah addresses. No footer change needed. The live site's footer phone (+1-856-481-6893, WhatsApp) and Skype link were asked about but NOT confirmed — not added; do not add without confirmation. (Inner pages still show older Greenville/Layyah text in their footers; the decision was made for the homepage footer.)

### R-033 — 2026-11-20 — Right-side overflow fixed (commit d1e57c46)
- User reported empty space on the right side of pages, traced to the Proudly Featured section, then to its heading. Root cause: the heading was bound by the global single-line rule (nowrap at 34px ≈ 830px wide) inside a ~590px column, forcing the section wide; the two-line sizing from R-028 had never taken effect because its rules targeted a `.feathead` class the markup never had. Fix: added the feathead class, keyed the rules to the section (`.sec-feat h2` wraps, 29px, max-width 430px; lede max-width 400px), and added a global `overflow-x: clip` guard to the homepage and to `/assets/styles.css` (covers all inner pages). Verified: no horizontal scrolling on home or About; the Featured grid and dome sit inside the container.

### R-034 — 2026-11-20 — Proudly Featured cards to 50px + subtext two lines (commits df813583, db166231, 71828f69)
- User asked twice to lessen the logo-card height (74px → 64px → 50px). Verification then measured the cards at ~84px regardless: an old `min-height: 84px` rule was silently flooring them. Released the floor (min-height: 0) so the cards take the true 50px height. In the same pass the subtext was widened (max-width 452px) after a check showed it wrapping to three lines; the later live audit (R-040) confirmed exactly two lines.

### R-035 — 2026-11-20 — SERPLoft last two tabs fixed (commit bf734795)
- User: "no illustration in its last 2 tabs." Root cause was structural, not missing art: the Custom Dashboard panel was nested inside the GeniuSearch panel and Competitors Analysis inside that (two missing closing tags from the R-022 rebuild), so a hidden parent hid them permanently. Panels restored as proper siblings; verified live that both tabs show their panels with the bar/donut and You-vs-Rival illustrations. (First verification attempt raced the deploy and reported a false failure; a fresh-load re-check passed.)

### R-036 — 2026-11-20 — Testimonials auto-switching (commit 6b65db0a)
- User: industry tabs auto-switch after a 15-second gap; client cards inside each tab switch after 5 seconds; no progress bar. Implemented with two timers (manual clicks reset both; originally paused on hover — removed in R-040). Verified live in R-040.

### R-037 — 2026-11-20 — Measurable Performance auto-switch fix (commit 1875c22c)
- User: auto-switching does not work, it stays on the 1st tab. The code was correct but paused whenever the mouse rested over the panel — exactly where a reader's cursor sits. (An earlier automated test had reported it working because its mouse was elsewhere.) Removed the hover-pause; tabs now advance every 5.6s unconditionally (still pause when the browser tab is hidden; click resets). Verified live with the mouse parked over the panel for a timed 13 seconds: three advances, progress bar animating.

### R-038 — 2026-11-20 — Testimonial review text left-aligned (commit 3ade0a7d)
- User: make the review text left-aligned. Applied `text-align: left` to the `.bigquote` rule that actually styles the quote. Process note: the first attempt (commit 660d2a65) pushed an unchanged file after its edit script found no matching rule — caught immediately, disclosed to the user, and corrected in 3ade0a7d. Verified live in R-040 (quote starts at a fixed left edge across reviewers).

### R-039 — 2026-11-20 — Header mega menu built like Infidigit (commits 33cf8c06, 214de3fe, cef20230)
- User: "our homepage is ready except header's megamenu — build it like https://www.infidigit.com/". Infidigit's header was deep-inspected first (6 items, full-width white hover panels, 3 link columns with pastel icon headings, gradient featured card(s) right, shared grey checkmark strip, top-label click navigates). Built the same anatomy with Rank Intelligence pages: Organic Search, Website & Content, Tools & Technology, Plans, Discover, Success Stories — 99 menu links, every one verified against an existing repo page (zero dead links); featured cards use our own claims (100+ brands scaled, 50+ awards, 100+ professionals, SERPLoft™, a real testimonial). Header CTA changed from Book a Call to a green "Get Free Proposal" pill → #lead. Mobile: tap-to-open submenus inside the burger nav; featured cards/strip hidden. Two rounds of fixes: link-row spacing + a strict 6/6 split for the two-column lists + one-line CTA, then the real root cause — the base rule is `nav.main a` (specificity 0,1,2), which silently beat the menu's `.megacol a` and forced links to flow side-by-side; menu rules now carry the `nav.main` prefix. Final live check: all four spot checks pass. Build script kept at `build/megamenu.py`. SCOPE: homepage header only — the 241 inner pages still carry the old simple header; rolling the mega menu into generate.py is an open offer.

### R-040 — 2026-11-20 — Full audit: review all steps, fix the bugs (commits a8816f2d, deb85452)
- User: "Check back all steps, review your work, audit and fix the bugs."
- Static audit (custom parser + link checker): found a family of invalid-nesting bugs from the original section builds — the last case-study card's link tag closed after its grid in all 6 panels; the SERPLoft section was missing its wrap closer; the Cases section was missing two closers (absorbed into the broken card tails); one stray closer in Proudly Featured. All fixed; the document now parses FULLY BALANCED (zero tag errors). Also: all 5 inline scripts pass syntax checks; no duplicate IDs; dead CSS from the removed shop banner (.shopband/.shopin) deleted.
- Dead link fixed: the lead-form consent linked to /terms-of-service/, which did not exist. Created the page in the Privacy Policy shell with standard terms sections; added to sitemap.xml and the pages manifest (242 pages total).
- Hover-pause removed from Case Studies and Testimonials auto-switching (same trap as R-037) — no auto-switcher on the page pauses on hover anymore.
- Mobile static audit found the ≤640px Featured cards still at 64px from an old rule — aligned to 50px (deb85452).
- Live audit PASSED: testimonial quote left-aligned; reviewers rotate (~5s); industry tabs cycle (~15s); case tabs advance (~10s) with the mouse resting on the cards; Featured subtext exactly two lines; cards ~50px; BYJU'S card navigates to its category case-studies page; terms page live with real content.
- NOT live-tested: phone-width (~390px) rendering — the audit browser window cannot be resized; mobile was covered by static CSS audit only (breakpoints 640/760/900/1080 present, featrow wraps, dome 94vw, headings wrap ≤760px).
- Observation left for the user (unchanged): the "View All Case Studies" button lives inside the last tab's panel, so it only appears on the Content Marketing tab.

### R-041 — 2026-11-20 — Project records created
- User asked for a Record Register and STATUS.md for this project, kept updated after each session (same convention as LeadSmart and Postorizon). This register was created and backfilled R-001–R-040 from session records and MEMORY.md; STATUS.md created alongside. Going forward: append one entry per build step and refresh STATUS.md at the same time.

### R-042 — 2026-11-20 — Project records pushed to the repo (user decision)
- User's reasoning: if they ever lose access to this Muse, a new Muse account / AI model can be given the repo, read STATUS.md + RECORD_REGISTER.md, and continue from exactly where work stopped. Continuity beats keeping the notes private.
- Decision: RECORD_REGISTER.md and STATUS.md live in the repo root (dazzlitco/Rank-Intelligence) as well as in this project folder. Both copies are kept in sync: after every future Register entry / STATUS refresh, the updated files are pushed to the repo in the same pass.
- Accepted trade-off (explained before the user decided): the repo root is the website root, so both files are publicly readable at rankintelligence.pages.dev/RECORD_REGISTER.md and /STATUS.md.

### R-043 — 2026-11-20 — 12 core pages built in the homepage design
- User direction: using the finalized Infidigit sitemap, rebuild the core pages — take Infidigit's structure/content as inspiration (NOT exact copies), keep our homepage design and attributes, update records and push after the session, and propose the next batch. User approved the 12-page list before building: about, history, teams, clients, testimonials, proven-results, awards, media-coverage, services, contact-us, get-started, careers.
- Method: Infidigit's 12 pages were inspected live for section order/content themes (briefs on file in the session). Each RI page was then composed from the homepage's own parts — identical stylesheet, header with mega menu, footer, CTA band and lead form — plus homepage sections reused where they map (Solutions on /services/, USP on /about/ + /services/ + /teams/, Clientele on /about/ + /clients/, Case Studies on /clients/ + /proven-results/, Performance on /proven-results/, Testimonials on /testimonials/ + /get-started/, Awards strip on /awards/, Proudly Featured on /media-coverage/, FAQs on /contact-us/) and new page patterns in the same design language (cyan page hero, stats band, icon cards, timeline, role rows). Content is RI's own facts (100+ brands, 50+ awards, 100+ professionals, SERPLoft™, Orlando + Islamabad, +44-7782259462). Builder kept at build/core/build_core.py + pages_core.py; these 12 pages are now hand-built — generate.py must NOT be re-run over them.
- Deliberate deviations from Infidigit's shape (flagged to the user): /teams/ uses discipline pods, not named leadership cards — RI leadership names/photos are not on record; /clients/ leads with the logo marquee + case results rather than Infidigit's plain logo directory; /history/ milestones are theme-based without invented years/names.
- Verified before push: all 12 pages parse fully balanced, zero dead internal links, all serve 200 locally.

### R-044 — 2026-11-21 — Services Batch 1: 10 flagship SEO pages built
- User pacing rule (2026-11-21): build the 57 service pages in batches of 10, naming each batch's pages BEFORE building so the user can check after each batch. Batch 1 (approved by the user): seo-search-engine-optimization, technical-seo-services, on-page-seo-services, local-seo, e-commerce-seo, enterprise-seo-services, small-business-seo-services, professional-seo-services, seo-audit, seo-penalty-recovery.
- Pattern confirmed from Infidigit's live main SEO page: hero/intro → grouped deliverables (their plan-table groups: setup, technical, on-page, links, reporting) → FAQs. Our version in the homepage design (same builder as R-043): cyan hero, stats band, overview, What's included (6 service-specific cards), How we work (4 steps), What you receive (deliverables), Related services, 4 service-specific FAQs, CTA band, lead form. All copy written for RI per service — no boilerplate swaps.
- Verified before push: all 10 fully balanced, zero dead links, FAQ accordions and lead forms present, all serve 200 locally. Pushed in 2 batches (size limit) with these records.
- Remaining service batches: B2 content & links (10), B3 platform SEO (10), B4 web design & development (10), B5 redesign/speed/migrations/CRO/PPC (10), B6 consultants/staffing/international/manufacturing/India (7) — each to be named and approved before building.

### R-045 — 2026-11-21 — Services Batch 2: 10 content & link pages built
- Batch 2 (named before building, approved by the user): content-marketing, content-marketing-services, content-writing-services, seo-content-writing-services, ecommerce-content-writing-services, bfsi-content-writing-services, link-building, blogger-outreach-services, guest-posting-services, digital-marketing-services.
- Same service-page pattern as R-044 (hero, stats, overview, What's included ×6, How we work ×4, What you receive, Related services, 4 FAQs, CTA, lead form), each page's copy written specifically for its service — content pages stress research/voice/compliance (BFSI), link pages stress earned-only methods and vetting. Builder: build/core/batch2_services.py.
- Verified before push: all 10 fully balanced, zero dead links, 4 FAQs each, all serve 200 locally. Pushed in 2 batches with these records.
- Remaining: B3 platform SEO (10), B4 web design & development (10), B5 redesign/speed/migrations/CRO/PPC (10), B6 remaining (7).

### R-046 — 2026-11-21 — Services Batch 3: 10 platform SEO pages built
- Batch 3 (named before building, approved by the user): shopify-seo-services, wordpress-seo-services, amazon-seo-services, seo-services-amazon, youtube-seo-services, mobile-seo-services, ai-seo-services, llm-seo-services, saas-seo-services, aso-app-store-optimization.
- Same service-page pattern (R-044). The two Amazon pages are deliberately differentiated: amazon-seo-services = listing-level marketplace SEO (keywords, A+ content, backend terms); seo-services-amazon = dual-channel brand growth (marketplace + own store + branded search). AI SEO vs LLM SEO likewise split: AI SEO = citation visibility in AI answers; LLM SEO = model perception, prompt-panel tested. Builder: build/core/batch3_services.py (two bracket typos in the SaaS/ASO entries caught and fixed before build).
- Verified before push: all 10 fully balanced, zero dead links, 4 FAQs each, all serve 200 locally. Pushed in 2 batches with these records.
- Remaining: B4 web design & development (10), B5 redesign/speed/migrations/CRO/PPC (10), B6 remaining (7).

### R-047 — 2026-11-21 — Services Batch 4: 10 web design & development pages built
- Batch 4 (named before building, approved by the user): website-design-services, website-design-packages, website-development-services, wordpress-development-services, woocommerce-development-services, shopify-development-services, magento-development-services, webflow-development-services, wix-development-services, ecommerce-development-services.
- Same service-page pattern (R-044). Copy angles: design = IA-first + SEO-safe; packages = fixed scope/price transparency; development pages are platform-specific (WordPress restraint/lean stack, WooCommerce checkout, Shopify upgrade-safety, Magento no-core-hacks, Webflow structure discipline, Wix Studio + Velo); ecommerce-development is the platform-honest hub. Builder: build/core/batch4_services.py.
- Verified before push: all 10 fully balanced, zero dead links, 4 FAQs each, all serve 200 locally. Pushed in 2 batches with these records.
- Remaining: B5 redesign/speed/migrations/CRO/PPC (10), B6 remaining (7).

### R-048 — 2026-11-21 — Services Batch 5: 10 redesign/speed/migration/CRO/PPC pages built
- Batch 5 (named before building, approved by the user): website-redesign-services, website-speed-optimization-services, core-web-vitals-services, website-migration-services, shopify-migration-services, ecommerce-migration-services, website-maintenance-services, logo-design-services, conversion-rate-optimization, pay-per-click-ppc-services.
- Same service-page pattern (R-044). Copy angles: redesign/migration pages stress SEO inventory + redirect mapping + post-launch monitoring; speed vs CWV split (speed = whole-stack, field-verified; CWV = per-metric LCP/INP/CLS diagnosis at the 75th percentile); maintenance = tested backups + staged updates; CRO = research-led, statistically disciplined testing; PPC = margin-led, tracking verified first. Builder: build/core/batch5_services.py.
- Verified before push: all 10 fully balanced, zero dead links, 4 FAQs each, all serve 200 locally. Pushed in 2 batches with these records.
- Remaining: B6 final 7 (seo-consultants, seo-contract-staffing, hyper-local-seo-services, international-seo-services, seo-agency-for-manufacturing, local-seo-india, seo-consulting-india).

### R-049 — 2026-11-21 — Services Batch 6 (final 7) built — ALL 57 service pages complete
- Batch 6 (named before building, approved by the user): seo-consultants, seo-contract-staffing, hyper-local-seo-services, international-seo-services, seo-agency-for-manufacturing, local-seo-india, seo-consulting-india.
- Same service-page pattern (R-044). Copy angles: consultants = independent, impact-prioritised advice; staffing = vetted embedded specialists with senior oversight; hyper-local = neighbourhood substance + geo-grid tracking; international = architecture-first, localised-not-translated; manufacturing = specification-fluent, RFQ-measured; India pages grounded in Indian search behaviour (mobile-first, regional languages, festive seasonality). Builder: build/core/batch6_services.py.
- Verified before push: all 7 fully balanced, zero dead links, 4 FAQs each, all serve 200 locally. Pushed in 2 batches with these records.
- SERVICES GROUP COMPLETE: all 57 service pages rebuilt in the homepage design (R-044–R-049), plus the 12 core pages (R-043) = 69 hand-built pages; 173 generated pages remain (industries 27, locations 35, pricing 15, tools 23, case-study indexes 59, core-extras, resources, legal). Next proposed: Industries in batches of 10 under the same pacing rule.

### R-050 — 2026-11-21 — Core pages REBUILT to Infidigit's per-page flow (user correction)
- User correction (2026-11-21): the R-043 core pages were one generic template (hero → cards → pasted homepage sections → CTA → lead form), NOT Infidigit's per-page flow — "just increasing the page count, not web design." User also attached the custom domain: the site now serves at https://rankintelligence.net/ (was rankintelligence.pages.dev).
- Comparison done live against infidigit.com (structure only; all copy remains original RI writing): Infidigit's core pages are single-purpose, exhaustive components — Clients = ~100-entry logo+description directory; Testimonials = one stacked list of ~80 quotes; Awards = ~140-card wall; Proven Results = intro + trust bullets + screenshot gallery; History = one dated timeline + annual-highlight cards; Teams = named leadership cards + culture; About = intro bullets → Who-We-Are essay → 6 counters → featured stories → team cards → award story → client quotes. Their pages carry NO lead form / CTA band / cross-promo sections.
- Rebuilt all 12 with build/core/pages_core2.py (+ core_data.json extracted from our own homepage data: 21 testimonials, 18 case cards, 23 client logos, awards strip sliced into 8 badges): about (essay → 6 counters → 3 featured stories → pod cards → award story → 3 quotes), clients (23-row directory with logos, original descriptions, result thumbs), testimonials (21 stacked quote blocks), proven-results (bullets + 18-item gallery), awards (17-card wall: 8 award badges + 9 review-platform badges), history (timeline + era-highlight cards), teams (6 pod cards + SERPLoft™ partner block + culture), services (copy-led: essay → 9-point checklist → proof paragraph → closing pitch → service index), contact-us (form first → offices → map → next steps → FAQs), get-started (3 steps → 3 plan cards → full 21-quote wall → form), careers (listings first → employer pitch), media-coverage (10-row press list with outlet logos).
- Template lead form / CTA band removed from all except contact-us and get-started (conversion pages, form by design). Remaining honest gaps: no RI leadership names/photos (pods used in their slot), history uses era labels not invented dates, awards wall has 17 cards vs their ~140 (we only claim the badges we display).
- Verified before push: all 12 balanced, zero dead links, component counts as designed, serve 200. Pushed in 3 batches with these records.
- NOTE for next waves: the 57 service pages (R-044–R-049) share ONE template — the same criticism may apply; flagged to the user, awaiting their direction after this core fix.

### R-051 — 2026-11-21 — Contact page flow correction after second Infidigit brief
- The detailed structural brief for the last five Infidigit pages landed after the R-050 build and confirmed the rebuild flows (Services = essay + 9-item checklist + stat paragraph + pitch, no form; Get Started = testimonial-wall-led; Media = one long outbound press list; Careers = JS portal embed, matched with an authored listings-first page since no RI portal exists).
- One correction applied: on /contact-us/ the Google Map now sits at the END of the content (after offices and "What happens next"), matching Infidigit's order — form → credibility copy → office cards → map → FAQs. Rebuilt, balance + order verified, pushed.

### R-052 — 2026-11-21 — Core pages second-pass fixes (user asked for a re-check)
- User asked to compare both sites again; live byte sizes first confirmed deployment parity (all 12 live pages identical to local builds). The defects were in the builds themselves:
- /clients/: Vitamin Shoppe showed a text fallback instead of its logo (data key is "The Vitamin Shoppe logo") and only 11 of 15 possible result thumbnails matched (name variants: 123Reg.co.uk, Current Bank, Monzo Bank, The Vitamin Shoppe). Alias maps added — now 23/23 logos and 15 thumbnails.
- /about/: Infidigit's flow has a "Trusted by Global Brands" strip between the counters and featured stories — ours was missing it. Added (all 23 client logos). Also replaced an inline 2-column style on the team grid that overrode the mobile breakpoints with a proper responsive class.
- /awards/: the 8 award cards all carried the same generic caption. Read the actual badge artwork and captioned each properly: Clutch (Top Digital Marketing Agencies 2024), National Excellence (2024 Winner, US), Forbes Agency Council (Official Member 2024), Influencer Marketing Hub (Top 10 Agency 2024), The Manifest (Top SEO Provider), Top 10 Best SEO Company, GoodFirms (Top Digital Marketing Company), Find Best SEO (Best SMO Company, Top 10).
- /contact-us/: still carried the pasted homepage FAQ accordion after the map — the same template sin as R-050. Replaced with original Q&A credibility copy ("Before you write to us", 5 questions) placed after the form; flow is now form → Q&A → offices → next steps → map (map last, as on Infidigit).
- /history/: the timeline's era-label column (74px) was too narrow for "Recognition" at 15px bold — widened to 104px with the timeline line/highlight offsets adjusted (scoped to this page only).
- Verified: all 5 rebuilt pages balanced, zero dead links, serve 200, fix-specific counts confirmed. Pushed in 2 batches with these records.

### R-053 — 2026-11-21 — Service pages v2, Page 1: flagship SEO rebuilt packages-table-led
- User decision (2026-11-21): rebuild all 57 service pages with per-type flows too — then refined: ONE page at a time, following that page's own Infidigit flow in RI design, no rushing. Structural inspection of 16 Infidigit service pages (structure only; all copy ours) found the archetypes: (A) packages/checklist-table-led (flagship SEO, e-commerce SEO, SEO audit), (B) essay-led with FAQ (technical = Q&A blocks; local = sub-headed essays; enterprise/penalty/international = long essays; link building/CRO = Q&A stacks; design/dev/PPC/AI-SEO/ASO = essay stacks), (C) rich marketing page (content marketing only: hero + trust bullets + repeated forms + stories + testimonials + logo wall). Our R-044–R-049 shared template (hero/stats/cards/process/CTA/lead form) matches none of them.
- Page 1 — /seo-search-engine-optimization/ (Archetype A): slim head → "Compare our SEO plans" packages table (4 tiers Lite/Standard/Pro/Enterprise, per-tier Get Proposal buttons, 26 deliverable rows in 6 groups: Getting started, Technical SEO, On-page SEO, Content, Authority building, Reporting & support — RI's own package definitions, proposal-based pricing) → 8 FAQs (4 carried from R-044 + 4 new). No stats band, no cards grid, no CTA band, no lead form. Builder: build/core/pages_services2.py.
- Verified: balanced, zero dead links, serve 200, component counts as designed. Pushed with these records.
- Next page (named in advance): /technical-seo-services/ — Archetype B, Q&A-led (question blocks as the page body).

### R-054 — 2026-11-21 — Service pages v2, Page 2: Technical SEO rebuilt Q&A-led
- /technical-seo-services/ rebuilt to its own flow (Archetype B, Q&A-led): slim head → 10 headed question blocks as the entire body (what technical SEO is / audit coverage / cost / timelines / audit frequency / one-time vs ongoing / technical vs on-page / platforms / working with in-house developers / site size), answers written from RI's own R-044 material plus new copy, with inline links to sibling services. No stats band, no cards, no separate FAQ section, no lead form — the Q&A is the content, as on the reference page.
- Verified: balanced, zero dead links, serve 200, 10 Q&A blocks. Pushed with these records.
- Next page (named in advance): /local-seo/ — Archetype B essay variant (intro + sub-headed essay sections + short FAQ).

### R-055 — 2026-11-21 — Service pages v2, Page 3: Local SEO rebuilt as sub-headed essays + FAQ
- /local-seo/ rebuilt to its own flow (Archetype B, essay variant): slim head → short intro essay → 5 sub-headed essay sections (Getting found / Getting chosen / Getting contacted / Where AI fits in local search / Tracking what matters) → 6 FAQs (4 from R-044 + 2 new). All copy original, drawn from RI's local service facts; inline links to AI SEO and hyper-local SEO. No stats band, cards, process steps or lead form.
- Verified: balanced, zero dead links, serve 200, 5 essay sections + 6 FAQs. Pushed with these records.
- Next page (named in advance): /e-commerce-seo/ — Archetype A, packages-table-led (3-tier comparison table + FAQ).

### R-056 — 2026-11-21 — Service pages v2, Page 4: E-commerce SEO rebuilt packages-table-led (3 tiers)
- /e-commerce-seo/ rebuilt to its own flow (Archetype A): slim head → 3-tier packages table (Lite/Standard/Pro, per-tier Get Proposal; 23 store-specific deliverable rows in 6 groups: Setup & research, E-commerce SEO, Technical SEO, Content, Authority building, Reporting & support — RI's own package definitions) → 8 FAQs (4 from R-044 + 4 new). Reusable packages_table() helper added to pages_services2.py. No stats band, cards or lead form.
- Verified: balanced, zero dead links, serve 200, counts as designed. Pushed with these records.
- Next page (named in advance): /seo-audit/ — Archetype A checklist variant (one exhaustive grouped audit checklist + FAQ).

### R-057 — 2026-11-21 — Service pages v2, Page 5: SEO Audit rebuilt checklist-led
- /seo-audit/ rebuilt to its own flow (Archetype A, checklist variant): slim head → one exhaustive grouped checklist (10 area cards, 51 items: Crawl & indexation, Robots & sitemaps, Content audit, Titles & metadata, Structured data, Media SEO, Speed & Core Web Vitals, Mobile & rendering, Architecture & links, What your report includes — RI's own audit scope) → 8 FAQs (4 from R-044 + 4 new). No tier table, stats band or lead form.
- Verified: balanced, zero dead links, serve 200, counts as designed. Pushed with these records.
- Next page (named in advance): /enterprise-seo-services/ — Archetype B long-essay flow (facet-by-facet essay + short FAQ).

### R-058 — 2026-11-21 — Service pages v2, Page 6: Enterprise SEO rebuilt as long-essay flow
- /enterprise-seo-services/ rebuilt to its own flow (Archetype B, long essay): slim head → one continuous 10-paragraph essay with bold lead-ins (scale problem, audit & benchmarking, continuous technical management, portfolio intent mapping, content operations, authority, multi-region coordination, AI readiness, boardroom reporting) with inline links to SEO audit, technical SEO, international SEO and AI SEO → 6 FAQs (4 from R-044 + 2 new). All copy original. No tables, cards, stats or lead form.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /seo-penalty-recovery/ — Archetype B long-essay flow (diagnosis-first essay + short FAQ).

### R-059 — 2026-11-21 — Service pages v2, Page 7: Penalty Recovery rebuilt as long-essay flow
- /seo-penalty-recovery/ rebuilt to its own flow (Archetype B, long essay): slim head → 8-paragraph diagnosis-first essay (forensic diagnosis, manual actions, algorithmic drops, link-profile audit and disavow judgment, content causes, inherited tactics, post-fix fluctuation, rebuilding safely) with inline links to SEO audit, link building and technical SEO → 6 FAQs (4 from R-044 + 2 new). All copy original.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /international-seo-services/ — Archetype B long-essay flow (market-by-market essay + short FAQ).

### R-060 — 2026-11-21 — Service pages v2, Page 8: International SEO rebuilt as long-essay flow
- /international-seo-services/ rebuilt to its own flow (Archetype B, long essay): slim head → 9-paragraph essay (market sizing & sequencing, per-market keyword research, ccTLD/subdomain/subfolder architecture, hreflang & technical targeting, localisation vs translation, per-market authority, governance, per-market measurement) with inline links to technical SEO, content writing and enterprise SEO → 6 FAQs (4 from R-049 + 2 new). All copy original.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /on-page-seo-services/ — its individual flow will be confirmed first, then built the same way.

### R-061 — 2026-11-21 — Service pages v2, Page 9: On-Page SEO rebuilt as prose-facet essay + FAQ
- Flow confirmed individually first (this page was outside the 16-page sample): the reference page is Archetype B — a sequence of prose paragraphs, one per on-page facet, then an FAQ block (business-listing block at the end is a plugin artifact, skipped as before).
- /on-page-seo-services/ rebuilt to match: slim head → 10-paragraph essay written entirely in RI's own words (page-by-page assessment, keyword-to-page mapping & cannibalisation, titles & meta, heading structure, improving existing content, URLs & internal linking, images, schema, mobile-first, ongoing measurement) with inline links to SEO audit, content writing, AI SEO and technical SEO → 6 FAQs (4 from R-044 + 2 new).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /small-business-seo-services/ — flow to be confirmed individually first, then built.

### R-062 — 2026-11-21 — Service pages v2, Page 10: Small Business SEO rebuilt as intro + sub-headed essays + FAQ
- Flow confirmed individually first: the reference page is Archetype B — short intro, 3 sub-headed essay sections, then an FAQ block (business-listing block skipped as a plugin artifact).
- /small-business-seo-services/ rebuilt to match: slim head → intro → 3 essay sections written in RI's own words (reaching customers without relying only on ads / building local trust before contact / staying visible in AI and zero-click search) with inline links to local SEO and AI SEO → 8 FAQs (4 from R-044 + 4 new).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /professional-seo-services/ — flow to be confirmed individually first, then built.

### R-063 — 2026-11-21 — Service pages v2, Page 11: Professional SEO rebuilt as sub-headed capability sections + FAQ
- Flow confirmed individually first: the reference page is Archetype B — a stack of sub-headed topic sections with inline sibling links, then an FAQ block (business-listing block skipped as a plugin artifact).
- /professional-seo-services/ rebuilt to match: slim head → intro on what "professional" means as a standard of work → 8 sub-headed sections written in RI's own words (voice search, featured snippets, keeping pace with search evolution, international, penalty recovery, local, AI SEO, LLM visibility) with inline links to the sibling services → 8 FAQs (4 from R-044 + 4 new).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /content-marketing/ — Archetype C, the one rich marketing page (hero + trust bullets + repeated proposal forms + success stories + testimonials + logo wall + awards banner).

### R-064 — 2026-11-21 — Service pages v2, Page 12: Content Marketing rebuilt as the rich marketing page (Archetype C)
- The one Archetype C page in the set. Built entirely from Rank Intelligence's own components and original copy, following the archetype's rhythm: slim head with 3 trust bullets → lead form → 3 essay sections (strategy before production / written to be the best answer / built to earn authority) → 3 Content-Marketing case cards (Qatar Airways, The Vitamin Shoppe, Floyd) → CTA band → 3 client quote blocks → 23-logo clientele wall → awards badge row. No FAQ section, per the archetype. Adaptation noted: the archetype repeats a proposal form between sections; ours uses the lead form once plus the CTA band mid-page to keep a single valid form ID.
- Build note: pages_services2.py needed json/os/HERE and build_core.section imports added (two failed runs caught before any push; the file on disk stayed the v1 version until the successful build).
- Verified: balanced, zero dead links, serve 200, 865,988 bytes. Pushed with these records.
- Next page (named in advance): /content-marketing-services/ — flow to be confirmed individually first, then built.

### R-065 — 2026-11-21 — Service pages v2, Page 13: Content Marketing Services rebuilt as long-essay flow
- Flow confirmed individually first: the reference page is Archetype B — a long prose essay of distinct facets with inline links, then an FAQ block (business-listing block skipped as a plugin artifact).
- /content-marketing-services/ rebuilt to match: slim head → 10-paragraph essay written entirely in RI's own words (why published content underperforms, traffic that goes nowhere, evidence-led topics, voice as an asset, goal-led publishing, competitor ecosystems, funnel alignment, money pages that sell outcomes, the staffing reality of consistency, ROI as alignment) with inline links to e-commerce SEO, enterprise SEO and the content marketing hub → 8 FAQs (4 from R-045 + 4 new).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /content-writing-services/ — flow to be confirmed individually first, then built.

### R-066 — 2026-11-21 — Service pages v2, Page 14: Content Writing rebuilt as sub-headed craft sections + FAQ
- Flow confirmed individually first: the reference page is Archetype B — a short intro line, 8 sub-headed craft sections with inline links, then an FAQ block (business-listing block skipped as a plugin artifact).
- /content-writing-services/ rebuilt to match: slim head → intro → 8 sub-headed sections written in RI's own words (demonstrating real expertise, intent mapped before drafting, semantic depth, structured data pairing, competitor gap analysis, tracking & refresh cycles, human-led editorial process, citation readiness) with inline links to SEO content writing, AI SEO and LLM SEO → 10 FAQs (4 from R-045 + 6 new).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /seo-content-writing-services/ — flow to be confirmed individually first, then built.

### R-067 — 2026-11-21 — Service pages v2, Page 15: SEO Content Writing rebuilt as the rich numbered flow
- Flow confirmed individually first: this reference page is a richer variant — hero intro + trust bullets → about essay → stats band → definition essay → 6 numbered reasons → testimonial-with-metrics → 6 numbered "what's included" steps → featured success stories → 5 numbered why-choose points → FAQ (its testimonial, stats and client material are theirs and were NOT used; ours uses RI's own grounded figures and case cards).
- /seo-content-writing-services/ rebuilt to match with RI material only: slim head with 3 trust bullets → 2-paragraph definition essay → grounded stats band (100+ brands scaled / 50+ awards / 100+ professionals / 23 global brands) → 6 numbered reasons → 3 Content-Marketing case cards as featured stories → 6 numbered includes → 5 numbered why-choose points → 7 FAQs (4 from R-045 + 3 new). All copy original.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /ecommerce-content-writing-services/ — flow to be confirmed individually first, then built.

### R-068 — 2026-11-21 — Service pages v2, Page 16: E-commerce Content Writing rebuilt as landing variant
- Flow confirmed individually first: this reference page is a landing-style variant — hero intro → stats strip → benefits row → 5 numbered why-us sections → related-service sections and format prose → FAQ → lead form at the end (its stats, client logos and copy were NOT used; ours uses RI's grounded figures and original copy).
- /ecommerce-content-writing-services/ rebuilt to match: slim head → intro → grounded stats band → 5-point benefits checklist → 5 numbered sections (converts / builds trust / brand recall / educates researchers / earns authority) → format prose (product descriptions, category pages, guides & blog) with inline links to e-commerce SEO, content writing and link building → 8 FAQs (4 from R-045 + 4 new) → lead form.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /bfsi-content-writing-services/ — flow to be confirmed individually first, then built.

### R-069 — 2026-11-21 — Service pages v2, Page 17: BFSI Content Writing rebuilt as landing variant
- Flow confirmed individually first: same landing-style variant as Page 16 — hero intro → stats strip → benefits row → why-us sections → related-service sections → FAQ → lead form at the end (its stats, logos and copy were NOT used).
- /bfsi-content-writing-services/ rebuilt to match with finance-specific original copy: slim head → intro on YMYL responsibility → grounded stats band → 5-point benefits checklist → 4 numbered sections (SEO for financial search / leads not just visits / genuine sector knowledge / staying current) → quality prose (writer matching & continuity, verified originality, two-reader editing) with inline links to content writing, SEO content writing and e-commerce content writing → 9 FAQs (4 from R-045 + 5 new) → lead form.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /link-building/ — the Q&A-led archetype from the original inspection (11 Q&A blocks + short FAQ).

### R-070 — 2026-11-21 — Service pages v2, Page 18: Link Building rebuilt as Q&A-led flow
- Flow from the original archetype inspection: 11 headed Q&A blocks as the body + a short FAQ. Built entirely in RI's own words.
- /link-building/ rebuilt: slim head → 11 Q&A blocks (what link building is, why links matter, what makes a link valuable, how links are earned — digital PR / content-led / outreach, what we refuse to do, timelines, anchor text, live reporting, content-before-links sequencing, local links, competitor gap sizing) with inline links to content marketing, blogger outreach, guest posting, penalty recovery, flagship SEO and local SEO → 4 FAQs (all from R-045).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /blogger-outreach-services/ — flow to be confirmed individually first, then built.

### R-071 — 2026-11-21 — Service pages v2, Page 19: Blogger Outreach rebuilt as problem-led essay + FAQ
- Flow confirmed individually first (note: the reference URL itself serves their guest-posting content — the flow is what matters): Archetype B — a prose essay where each paragraph names a failure mode of bought placements, then an FAQ block (business-listing block skipped as a plugin artifact).
- /blogger-outreach-services/ rebuilt to match, all in RI's own words: slim head → 8-paragraph essay (paid placements that don't move rankings, surface metrics misleading vetting, irrelevant sites from cheap networks, templated pitches editors delete, anchor-text footprints, editorial standards at good sites, competitors' smarter tactics, the honest time cost) with inline links to e-commerce SEO, enterprise SEO and link building → 7 FAQs (4 from R-045 + 3 new).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /guest-posting-services/ — flow to be confirmed individually first, then built.

### R-072 — 2026-11-21 — Service pages v2, Page 20: Guest Posting rebuilt as craft-led essay + FAQ
- Flow confirmed individually first: the reference serves the same essay+FAQ page at both the blogger-outreach and guest-posting URLs. Ours are two distinct pages — Page 19 covered outreach failure modes; this page is angled at guest posting as a craft, so the two RI pages do not duplicate each other.
- /guest-posting-services/ rebuilt: slim head → 8-paragraph essay written in RI's own words (what a guest post really is, vetting publications beyond metrics, the pitch as an editor's problem solved, writing that survives real editors, bylines building brand, natural link placement, competitor-profile research, the patience the work takes) with inline links to e-commerce SEO, link building and blogger outreach → 8 FAQs (4 from R-045 + 4 new).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /digital-marketing-services/ — flow to be confirmed individually first, then built. This completes the content & links group; the platform SEO group follows.

### R-073 — 2026-11-21 — Service pages v2, Page 21: Digital Marketing Services rebuilt as services-tour essay + FAQ
- Flow confirmed individually first: the reference page is Archetype B — a long prose essay touring each service area with an inline link per service, followed by process paragraphs (goals, tailored strategy, research, audits, implementation, tracking) and an FAQ block.
- /digital-marketing-services/ rebuilt to match, all in RI's own words: slim head → 16-paragraph essay (one-system framing, then SEO, audit, e-commerce SEO, local SEO, enterprise SEO, penalty recovery, link building, content writing, YouTube/Amazon/ASO, AI & LLM SEO, CRO — each with its inline service link — closing with goals, per-business strategy, implementation discipline and measurement) → 10 FAQs (4 from R-045 + 6 new).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /shopify-seo-services/ — the platform SEO group begins; flow to be confirmed individually first, then built.

### R-074 — 2026-11-21 — Service pages v2, Page 22: Shopify SEO rebuilt as Q&A-led flow
- Flow confirmed individually first: the reference page is Q&A-led like technical SEO — 10 headed question blocks as the body, no separate FAQ (business-listing block skipped as a plugin artifact).
- /shopify-seo-services/ rebuilt to match: slim head → 11 Q&A blocks written in RI's own words (what makes it different, reporting on revenue, how Shopify SEO is done, platform challenges, best approach, store benefits, conversion impact, speed & technical handling, update cadence, sales impact, and the duplicate-content problem specifically) with inline links to e-commerce SEO, CRO, speed optimisation and technical SEO. No FAQ section, per the archetype.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /wordpress-seo-services/ — flow to be confirmed individually first, then built.

### R-075 — 2026-11-21 — Service pages v2, Page 23: WordPress SEO rebuilt as process essay + FAQ
- Flow confirmed individually first: the reference page is Archetype B — a process essay walking the engagement stages in order, with inline links, then an FAQ block (business-listing block skipped as a plugin artifact).
- /wordpress-seo-services/ rebuilt to match, all in RI's own words: slim head → 10-paragraph process essay (understand the business → full audit → competitor & keyword research → roadmap → technical foundation → architecture & internal linking → on-page implementation → content → authority growth → conversion & tracking) with inline links to SEO audit, local SEO, enterprise SEO, on-page SEO, content writing and link building → 8 FAQs (4 from R-046 + 4 new).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /amazon-seo-services/ — flow to be confirmed individually first, then built.

### R-076 — 2026-11-21 — Service pages v2, Page 24: Amazon SEO (listings) rebuilt as essay + FAQ
- Flow confirmed individually first: the reference page is Archetype B — a short prose essay (4 paragraphs) then an FAQ block (business-listing block skipped as a plugin artifact).
- /amazon-seo-services/ rebuilt to match, all in RI's own words: slim head → 6-paragraph essay (Amazon as a search engine with a checkout, ranking-by-sales logic, listing anatomy, shopper-language keyword research, reviews & velocity, the economics of escaping ad dependence) with inline links to e-commerce SEO and the dual-channel sibling page → 8 FAQs (4 from R-046 + 4 new). Keeps the deliberate split: this page is listing SEO; /seo-services-amazon/ is dual-channel brand growth.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /seo-services-amazon/ — flow to be confirmed individually first, then built.

### R-077 — 2026-11-21 — Service pages v2, Page 25: SEO Services for Amazon Brands rebuilt as dual-channel essay + FAQ
- Flow confirmed individually first: the reference serves the identical Amazon page at both Amazon URLs (essay + FAQ). Our two pages stay deliberately differentiated, as decided in R-046: Page 24 = listing SEO; this page = dual-channel brand growth.
- /seo-services-amazon/ rebuilt in the same archetype shape with a distinct, original essay: renting demand vs owning it, how the channels feed each other, branded search as the bridge, honest channel economics, deliberate sequencing, combined measurement — with inline links to Amazon SEO and e-commerce SEO → 7 FAQs (4 from R-046 + 3 new).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /youtube-seo-services/ — flow to be confirmed individually first, then built.

### R-078 — 2026-11-21 — Service pages v2, Page 26: YouTube SEO rebuilt as essay + FAQ
- Flow confirmed individually first: the reference page is Archetype B — a short prose essay (6 paragraphs) then an FAQ block (business-listing block skipped as a plugin artifact).
- /youtube-seo-services/ rebuilt to match, all in RI's own words: slim head → 7-paragraph essay (YouTube as the second search engine, the two doors of search & suggested, watch time as currency, packaging as the click decision, compounding catalogue vs ads, engagement as signal and asset, legibility to the distribution system) with an inline link to digital marketing services → 7 FAQs (4 from R-046 + 3 new).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /mobile-seo-services/ — flow to be confirmed individually first, then built.

### R-079 — 2026-11-21 — Service pages v2, Page 27: Mobile SEO rebuilt as process essay + FAQ
- Flow confirmed individually first: the reference page is Archetype B — a process essay walking the engagement stages in order with inline links, then an FAQ block (business-listing block skipped as a plugin artifact).
- /mobile-seo-services/ rebuilt to match, all in RI's own words: slim head → 8-paragraph process essay (mobile-first audit → mobile search intent → mobile-SERP competitor analysis → UX as a ranking discipline → speed & Core Web Vitals → small-screen content → technical parity & local signals → device-split tracking) with inline links to SEO audit, Core Web Vitals, local SEO and technical SEO → 8 FAQs (4 from R-046 + 4 new).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /ai-seo-services/ — flow to be confirmed individually first, then built.

### R-080 — 2026-11-21 — Service pages v2, Page 28: AI SEO rebuilt as long essay + FAQ
- Flow confirmed individually first: the reference page is Archetype B — a long unbroken essay (13 paragraphs) with inline links, then an FAQ block.
- /ai-seo-services/ rebuilt to match, all in RI's own words: slim head → 8-paragraph essay (visibility baseline audit → entity clarity → citable content → AI-crawler accessibility → question-space coverage → authority in model-trusted sources → continuous answer-surface monitoring → honest value reporting) with inline links to SEO audit, content writing, link building and the model-perception sibling page → 8 FAQs (4 from R-046 + 4 new). Keeps the deliberate split: this page is citation visibility; /llm-seo-services/ is model perception.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /llm-seo-services/ — flow to be confirmed individually first, then built.

### R-081 — 2026-11-21 — Service pages v2, Page 29: LLM SEO rebuilt as sector-breakdown essay + FAQ
- Flow confirmed individually first: the reference page is Archetype B with a distinctive middle — short intro, then an industry-by-industry breakdown (8 headed sector blocks), a closing paragraph, then an FAQ block (business-listing block skipped as a plugin artifact).
- /llm-seo-services/ rebuilt to match, all in RI's own words: slim head → intro on model perception → 8 sector sections (e-commerce & retail, healthcare & wellness, finance & banking, SaaS & technology, education, real estate, legal services, travel & hospitality — what buyers ask models in each and what makes a brand recommendable) → closing paragraph with an inline link to AI SEO → 7 FAQs (4 from R-046 + 3 new). Keeps the deliberate split: AI SEO = citation visibility; this page = model perception.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /saas-seo-services/ — flow to be confirmed individually first, then built.

### R-082 — 2026-11-21 — Service pages v2, Page 30: SaaS SEO rebuilt as essay-only (no FAQ)
- Flow confirmed individually first: the reference page is an Archetype B variant — a short prose essay (5 paragraphs) with inline links and NO FAQ block; matched as found.
- /saas-seo-services/ rebuilt to match, all in RI's own words: slim head → 6-paragraph essay (demand–product alignment, the staged buying journey, compounding economics vs paid CAC, product-led page types, internal linking & pipeline reporting, AI discovery) with inline links to content writing and AI SEO. No FAQ block, matching the reference structure.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /aso-app-store-optimization/ — flow to be confirmed individually first, then built.

### R-083 — 2026-11-21 — Service pages v2, Page 31: ASO rebuilt as essay + long FAQ (platform group complete)
- Flow confirmed individually first: the reference page is Archetype B — a prose essay (10 paragraphs) then a long FAQ block (business-listing block skipped as a plugin artifact).
- /aso-app-store-optimization/ rebuilt to match, all in RI's own words: slim head → 8-paragraph essay (definition, quality organic installs, ASO vs SEO, precious metadata, creative as conversion, ratings & reviews as infrastructure, the two stores' differences, store-native measurement) → 10 FAQs (4 from R-046 + 6 new).
- Verified: balanced, zero dead links, serve 200. Pushed with these records. The platform group (B3) is now fully rebuilt in v2.
- Next page (named in advance): /website-design-services/ — opens the web design & development group; flow to be confirmed individually first, then built.

### R-084 — 2026-11-21 — Service pages v2, Page 32: Website Design rebuilt as process essay + FAQ (web group opens)
- Flow confirmed individually first: the reference page is Archetype B — a process essay walking the engagement stages in order with inline links, then an FAQ block (business-listing block skipped as a plugin artifact).
- /website-design-services/ rebuilt to match, all in RI's own words: slim head → 9-paragraph process essay (discovery → market & competitor research → wireframes & prototypes → visual identity → content designed-in → development to performance budgets → device testing → managed launch → care & continuous improvement) with inline links to content writing, SEO, development and maintenance → 8 FAQs (4 from R-047 + 4 new).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /website-design-packages/ — flow to be confirmed individually first (likely table-led), then built.

### R-085 — 2026-11-21 — Service pages v2, Page 33: Website Design Packages rebuilt as essay-only (no FAQ, no table)
- Flow confirmed individually first: NOT table-led as guessed — the reference page is an Archetype B variant: a prose essay (7 paragraphs) with inline links and NO FAQ block; matched as found.
- /website-design-packages/ rebuilt to match, all in RI's own words and framed on RI's own packages concept (fixed scopes, named deliverables, SEO in every tier): slim head → 7-paragraph essay (honest package-fit consultation → structure first → custom design within scope → clean scalable development → SEO & measurement built in → testing & client review gate → deployment, monitoring, packages that extend) with inline links to content writing, SEO and the bespoke design service. No FAQ block, matching the reference structure.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /website-development-services/ — flow to be confirmed individually first, then built.

### R-086 — 2026-11-21 — Service pages v2, Page 34: Website Development rebuilt as problem-led essay + FAQ
- Flow confirmed individually first: the reference page is Archetype B in a problem-led form — an essay of unheaded paragraphs, each diagnosing a failure mode, with an inline link, then an FAQ block (business-listing block skipped as a plugin artifact).
- /website-development-services/ rebuilt to match, all in RI's own words: slim head → 8-paragraph problem-led essay (broken measurement, page weight & speed, conversion leaks, mobile exposure, crawl structure, AI-extraction readiness, security & scalability, measurement built in) with inline links to Core Web Vitals, AI SEO and maintenance → 8 FAQs (4 from R-047 + 4 new).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /wordpress-development-services/ — flow to be confirmed individually first, then built.

### R-087 — 2026-11-21 — Service pages v2, Page 35: WordPress Development rebuilt as Q&A-led page
- Flow confirmed individually first: the reference page is the Q&A-led archetype — headed question blocks are the entire body, with no separate FAQ block (business-listing block skipped as a plugin artifact).
- /wordpress-development-services/ rebuilt to match, all in RI's own words: slim head → 11 question blocks (platform fit, custom themes vs builders, plugin discipline, timelines, content during the build, security as architecture, performance budgets, multisite support, WooCommerce at scale, site takeovers, choosing a long-term partner) with inline links to content writing, WordPress SEO and maintenance. No separate FAQ block, matching the reference structure.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /woocommerce-development-services/ — flow to be confirmed individually first, then built.

### R-088 — 2026-11-21 — Service pages v2, Page 36: WooCommerce Development rebuilt as essay + FAQ
- Flow confirmed individually first: the reference page is Archetype B — a prose essay (6 paragraphs) then an FAQ block (business-listing block skipped as a plugin artifact).
- /woocommerce-development-services/ rebuilt to match, all in RI's own words: slim head → 6-paragraph essay (search as a build foundation, speed engineered not rescued, mobile as the primary storefront, catalogue architecture as search strategy, scalability decided by the build, checkout & integration discipline) with an inline link to e-commerce SEO → 8 FAQs (4 from R-047 + 4 new).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /shopify-development-services/ — flow to be confirmed individually first, then built.

### R-089 — 2026-11-21 — Service pages v2, Page 37: Shopify Development rebuilt as intro + headed sections + FAQ
- Flow confirmed individually first: the reference page is Archetype B with headed sections — an intro, three headed sections, then an FAQ block (business-listing block skipped as a plugin artifact). Their page is migration-framed; RI keeps its development focus since /shopify-migration-services/ exists separately.
- /shopify-development-services/ rebuilt to match, all in RI's own words: slim head → intro → 4 headed sections (custom theme development, functionality & app discipline, migrations treated as an SEO project with a link to the dedicated migration page, performance & search foundations with a link to Shopify SEO) → 9 FAQs (4 from R-047 + 5 new).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /magento-development-services/ — flow to be confirmed individually first, then built.

### R-090 — 2026-11-21 — Service pages v2, Page 38: Magento Development rebuilt as Q&A-led + short FAQ
- Flow confirmed individually first: the reference page is the hybrid form — a Q&A-led body (7 headed question blocks) followed by a short FAQ block (business-listing block skipped as a plugin artifact).
- /magento-development-services/ rebuilt to match, all in RI's own words: slim head → 9 question blocks (service scope, why specialists, migration to Magento with a link to e-commerce migration, M1→M2 upgrades, security & performance as a discipline, modular feature development, multi-store & B2B, post-launch support, cost) → 4 FAQs (all from R-047).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /webflow-development-services/ — flow to be confirmed individually first, then built.

### R-091 — 2026-11-21 — Service pages v2, Page 39: Webflow Development rebuilt as Q&A-led page
- Flow confirmed individually first: the reference page is the Q&A-led archetype — headed question blocks are the entire body, with no separate FAQ block (business-listing block skipped as a plugin artifact).
- /webflow-development-services/ rebuilt to match, all in RI's own words: slim head → 10 question blocks (integrated design/dev/SEO discipline, honest platform fit, DIY vs professional, Webflow SEO setup, CMS at content scale, migration without downtime, enterprise suitability with a link to enterprise SEO, e-commerce limits, cost, team handover). No separate FAQ block, matching the reference structure.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /wix-development-services/ — flow to be confirmed individually first, then built.

### R-092 — 2026-11-21 — Service pages v2, Page 40: Wix Development rebuilt as landing variant (numbered stacks + FAQ + lead form)
- Flow confirmed individually first: the reference page is an older landing-style layout — intro + trust bullets, about, stats band, a numbered why-agency list, a numbered services list, a testimonial, a numbered process list, then an FAQ block (business-listing block skipped as a plugin artifact). Their stats/testimonial were NOT used; the RI version uses grounded RI figures only.
- /wix-development-services/ rebuilt in the matching landing variant, all in RI's own words: slim head + 3 trust bullets → grounded stats band → 6 numbered why-agency sections → 5 numbered services sections (consulting, support, optimisation, migration with a link to website migration, e-commerce) → 8 numbered process steps → 8 FAQs (4 from R-047 + 4 new) → lead form.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /ecommerce-development-services/ — closes the web design & development group; flow to be confirmed individually first, then built.

### R-093 — 2026-11-21 — Service pages v2, Page 41: E-commerce Development rebuilt as short essay + FAQ (web group complete)
- Flow confirmed individually first: the reference page is Archetype B — a short prose essay (4 paragraphs) then an FAQ block (business-listing block skipped as a plugin artifact).
- /ecommerce-development-services/ rebuilt to match, all in RI's own words: slim head → 5-paragraph essay (the store as a compounding asset, platform fit over fashion with links to the three platform builds, mobile-first as the minimum, the cost of waiting, AI-era readiness) → 8 FAQs (4 from R-047 + 4 new).
- Build note: the first build attempt crashed on a syntax typo (stray parens in the paragraph list) and verification correctly caught the stale v1 file (wrong FAQ count/size); fixed and rebuilt before pushing — nothing stale was shipped.
- Verified: balanced, zero dead links, serve 200. Pushed with these records. The web design & development group (B4) is now fully rebuilt in v2.
- Next page (named in advance): /website-redesign-services/ — opens the redesign/speed/migration/CRO/PPC group; flow to be confirmed individually first, then built.

### R-094 — 2026-11-21 — Service pages v2, Page 42: Website Redesign rebuilt as process essay + FAQ (redesign/speed/migration group opens)
- Flow confirmed individually first: the reference page is Archetype B — a process essay walking the engagement stages in order with inline links, then an FAQ block (business-listing block skipped as a plugin artifact).
- /website-redesign-services/ rebuilt to match, all in RI's own words: slim head → 8-paragraph process essay (audit & inventory → competitor & user research → SEO preservation plan → wireframes & journeys → visual design → content refresh → development & integration → tested, protected launch & handover) with inline links to SEO audit, website design, content writing and website migration → 8 FAQs (4 from R-048 + 4 new).
- Build note: the same stray-paren typo as Page 41 recurred in the paragraph list (four occurrences); verification caught the stale v1 file twice (wrong FAQ count/size) and nothing stale was shipped — fixed and rebuilt before pushing.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /website-speed-optimization-services/ — flow to be confirmed individually first, then built.

### R-095 — 2026-11-21 — Service pages v2, Page 43: Website Speed Optimization rebuilt as rich prose flow (bullets + process prose + why sections + FAQ)
- Flow confirmed individually first: the reference page is a rich layout — benefit blurbs, process paragraphs, a testimonials block, a headed why-it-matters section, cross-links and an FAQ block, with a stats band of the operator's own figures (business-listing block skipped as a plugin artifact). Their stats/testimonials were NOT used.
- /website-speed-optimization-services/ rebuilt in RI's own words with RI components: slim head + 3 trust bullets → 4-paragraph process prose (measurement first, engineering over plugins, a named contact, the server-layer audit) → 4 headed why sections (Rankings, Experience, Bounce, Conversions — with a link to Core Web Vitals services) → 7 FAQs (4 from R-048 + 3 new).
- Build note: the first build crashed because the why list was passed to the stack component as plain strings instead of heading/body pairs; verification caught the stale v1 file (wrong FAQ count/size), the pairs were fixed, and only the corrected build was pushed.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /core-web-vitals-services/ — flow to be confirmed individually first, then built.

### R-096 — 2026-11-21 — Service pages v2, Page 44: Core Web Vitals rebuilt as rich variant (stats + numbered metric stacks + FAQ)
- Flow confirmed individually first: the reference page is a rich layout — intro + trust bullets, a stats band of the operator's own figures, numbered educational sections, numbered per-metric technique sections, a testimonial with metrics, success stories and numbered why-choose sections (an FAQ block closes the fetched remainder). Their stats/testimonial were NOT used.
- /core-web-vitals-services/ rebuilt in RI's own words with RI components: slim head + 3 trust bullets → grounded stats band → 2 numbered explainer sections (what the vitals measure; why they move rankings and revenue) → 4 numbered metric sections (LCP, INP — current metric, replacing the retired FID — CLS, FCP) → 3 numbered why-us sections → 7 FAQs (4 from R-048 + 3 new).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /website-migration-services/ — flow to be confirmed individually first, then built.

### R-097 — 2026-11-21 — Service pages v2, Page 45: Website Migration rebuilt as short essay + FAQ
- Flow confirmed individually first: the reference page is Archetype B — a short prose essay (5 paragraphs) then an FAQ block (business-listing block skipped as a plugin artifact).
- /website-migration-services/ rebuilt to match, all in RI's own words: slim head → 5-paragraph essay (migrations fail between teams, the preservation machinery of inventories/redirects/benchmarks, risk differs by migration type with links to local SEO and the two store-migration services, launch as midpoint with monitoring and rollback, landing AI-ready) → 7 FAQs (4 from R-048 + 3 new).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /shopify-migration-services/ — flow to be confirmed individually first, then built.

### R-098 — 2026-11-21 — Service pages v2, Page 46: Shopify Migration rebuilt as rich variant (why prose + stats + numbered stacks + FAQ)
- Flow confirmed individually first: the reference page is a rich layout — intro + trust bullets, why-migrate prose, a stats band of the operator's own figures, numbered platform-reason sections, why-choose prose with a testimonial, numbered services sections and a numbered process (business-listing block skipped as a plugin artifact). Their stats/testimonial were NOT used.
- /shopify-migration-services/ rebuilt in RI's own words with RI components: slim head + 3 trust bullets → why-migrate prose → grounded stats band → 4 numbered destination reasons (scalability, owner-run admin, security/compliance, integrations) → 5 numbered service sections (any platform, complete data, SEO preservation, design rebuild, apps/functionality) → 6 numbered process steps → 8 FAQs (4 from R-048 + 4 new, including the honest customer-password answer).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /ecommerce-migration-services/ — flow to be confirmed individually first, then built.

### R-099 — 2026-11-21 — Service pages v2, Page 47: E-commerce Migration rebuilt as short essay + FAQ
- Flow confirmed individually first: the reference page is Archetype B — a short prose essay (5 paragraphs) then an FAQ block (business-listing block skipped as a plugin artifact).
- /ecommerce-migration-services/ rebuilt to match, all in RI's own words: slim head → 5-paragraph essay (three migrations in one — data, visibility, operations; crawlability & speed gains; category structure rebuilt around customer search; AI readiness in the plan; planning as the differentiator) → 8 FAQs (4 from R-048 + 4 new).
- Build note: one stray-paren typo in the paragraph list crashed the first build; verification caught the stale v1 file (wrong FAQ count/size) and only the corrected build was pushed.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /website-maintenance-services/ — flow to be confirmed individually first, then built.

### R-100 — 2026-11-21 — Service pages v2, Page 48: Website Maintenance rebuilt as Q&A-led (9 blocks + short FAQ)
- Flow confirmed individually first: the reference page is Q&A-led — nine headed question blocks form the body, then a short FAQ block (business-listing block skipped as a plugin artifact).
- /website-maintenance-services/ rebuilt to match, all in RI's own words: slim head → 9 Q&A blocks (what maintenance is, what plans include, cost, annual contracts, urgent response, maintaining sites built by others, platforms, exclusions, choosing a provider) → 6 FAQs (4 from R-048 + 2 new).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /logo-design-services/ — flow to be confirmed individually first, then built.

### R-101 — 2026-11-21 — Service pages v2, Page 49: Logo Design rebuilt as landing variant (prose + stats + numbered stacks + FAQ + lead form)
- Flow confirmed individually first: the reference page is a rich landing layout — intro prose + trust bullets, about prose, a stats band of the operator's own figures, why-a-design-company prose with numbered points, a testimonial, numbered process sections, Q&A prose and a lead form before the FAQ block. Their stats/testimonial were NOT used.
- /logo-design-services/ rebuilt in RI's own words with RI components: slim head + 3 trust bullets → strategy-first prose → grounded stats band → 5 numbered why sections (craft, strategy, collaboration, efficiency, long-term value) → 7 numbered process steps (kickoff → research → sketching → iteration → presentation → revision → delivery) → 8 FAQs (4 from R-048 + 4 new) → lead form.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /conversion-rate-optimization/ — flow to be confirmed individually first, then built (the earlier inspection suggested a Q&A pattern; to be verified on the page itself).

### R-102 — 2026-11-21 — Service pages v2, Page 50: Conversion Rate Optimization rebuilt as Q&A-led (9 blocks + short FAQ)
- Flow confirmed individually first: the reference page is Q&A-led — nine headed question blocks form the body, then a short FAQ block (business-listing block skipped as a plugin artifact). Matches the archetype noted in the earlier 16-page inspection.
- /conversion-rate-optimization/ rebuilt to match, all in RI's own words: slim head → 9 Q&A blocks (what CRO is, our approach, defining conversions, the ideal-rate question, data analysed, budget, geographies, practices that work, recurring costs & revenue effect) → 5 FAQs (4 from R-048 + 1 new).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /pay-per-click-ppc-services/ — closes the redesign/speed/migration/CRO/PPC group; flow to be confirmed individually first, then built.

### R-103 — 2026-11-21 — Service pages v2, Page 51: PPC rebuilt as essay + FAQ (redesign/speed/migration group complete)
- Flow confirmed individually first: the reference page is Archetype B — a ten-paragraph essay walking the PPC discipline end to end, then an FAQ block (business-listing block skipped as a plugin artifact).
- /pay-per-click-ppc-services/ rebuilt to match, all in RI's own words: slim head → 10-paragraph essay (audit first, audience targeting, search advertising, remarketing, social advertising, Amazon advertising, landing pages & tracking, smart bidding & Quality Score, ad copy testing, revenue reporting & budget reallocation) with inline links to SEO audit, flagship SEO, content writing, Amazon SEO and CRO → 8 FAQs (4 from R-048 + 4 new).
- Verified: balanced, zero dead links, serve 200. Pushed with these records. The redesign/speed/migration/CRO/PPC group (B5) is now fully rebuilt in v2.
- Next page (named in advance): /seo-consultants/ — opens the final group of six; flow to be confirmed individually first, then built.

### R-104 — 2026-11-21 — Service pages v2, Page 52: SEO Consultants rebuilt as Archetype A (4-tier consulting table + FAQ; final group opens)
- Flow confirmed individually first: the reference page is Archetype A — a large four-tier packages table with grouped feature rows, then an FAQ block.
- /seo-consultants/ rebuilt to match with RI's own consulting offer and wording: slim head → 4-tier table (Advisory / Growth / Scale / Enterprise) across four groups (Getting started, Technical direction, Content & authority guidance, Reporting & access) with a scoped-pricing note → 8 FAQs (4 from R-049 batch 6 + 4 new).
- Build note: the first build crashed because the table component expects tier name/subtitle pairs; verification caught the stale v1 file (no table present) and only the corrected build was pushed.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /seo-contract-staffing/ — flow to be confirmed individually first, then built.

### R-105 — 2026-11-21 — Service pages v2, Page 53: SEO Contract Staffing rebuilt as rich variant with NO FAQ block
- Flow confirmed individually first: the reference page is a rich layout with NO FAQ block — intro + trust bullets, a stats band of the operator's own figures, services-offered cards, a numbered why-choose list, testimonials, staffing-model prose and contract clauses. Their stats/testimonials/clauses were NOT used; RI's models and terms are stated in RI's own words.
- /seo-contract-staffing/ rebuilt with RI components: slim head + 3 trust bullets → grounded stats band → framing prose → disciplines checklist (8 roles in 2 groups) → 5 numbered why sections → 3 numbered model sections (Embedded specialist, Dedicated remote pod, Terms plainly) → closing prose. No FAQ block, matching the reference.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /hyper-local-seo-services/ — flow to be confirmed individually first, then built.

### R-106 — 2026-11-21 — Service pages v2, Page 54: Hyper-Local SEO rebuilt as rich educational variant (stats + numbered stacks + FAQ)
- Flow confirmed individually first: the reference page is a rich educational layout — intro + trust bullets, a stats band of the operator's own figures, numbered introduction sections, numbered mechanics sections, a testimonial, numbered strategy sections, numbered closing sections and an FAQ block. Their stats/testimonial were NOT used.
- /hyper-local-seo-services/ rebuilt in RI's own words with RI components: slim head + 3 trust bullets → grounded stats band → 3 numbered intro sections (what it is, why it matters, who benefits) → 3 numbered mechanics sections (ranking factors, Business Profile, Local Pack/geo-grids) → 3 numbered strategy sections (neighbourhood keywords, location pages with real proof, community signals) → 2 numbered closing sections → 7 FAQs (4 from batch 6 + 3 new).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /seo-agency-for-manufacturing/ — flow to be confirmed individually first, then built.

### R-107 — 2026-11-21 — Service pages v2, Page 55: SEO Agency for Manufacturing rebuilt as process essay + FAQ
- Flow confirmed individually first: the reference page is Archetype B — a process essay walking the manufacturing engagement stage by stage with inline links, then an FAQ block (business-listing block skipped as a plugin artifact).
- /seo-agency-for-manufacturing/ rebuilt to match, all in RI's own words: slim head → 10-paragraph process essay (buyer discovery → intent mapping → specification keyword research → roadmap → product/capability page engineering → technical content → technical SEO → export markets → industry authority → AI readiness) with inline links to flagship SEO, content writing, technical SEO, international SEO and AI SEO → 8 FAQs (4 from batch 6 + 4 new).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /local-seo-india/ — flow to be confirmed individually first, then built.

### R-108 — 2026-11-21 — Service pages v2, Page 56: Local SEO India rebuilt as rich variant (stats + numbered stacks + FAQ)
- Flow confirmed individually first: the reference page is a rich layout — intro + trust bullets, a stats band of the operator's own figures, definition prose, a client result example, how-it-helps prose, 6 numbered why-choose sections, a process walkthrough, a ranking-factors list and an FAQ block. Their stats and client example were NOT used.
- /local-seo-india/ rebuilt in RI's own words with RI components: slim head + 3 trust bullets → grounded stats band → definition and how-it-helps prose → 6 numbered why sections (sector experience, visibility beyond one platform, lead generation over rankings, dedicated team, honest reporting, built for how India searches) → 6 numbered process sections (discovery, keyword research, profile/content optimisation, citations/NAP, local links/reviews, per-location measurement) → 7 FAQs (4 from batch 6 + 3 new).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /seo-consulting-india/ — the final service page of v2; flow to be confirmed individually first, then built.

### R-109 — 2026-11-21 — Service pages v2, Page 57 (FINAL): SEO Consulting India rebuilt as rich variant — services v2 complete, 57/57
- Flow confirmed individually first: the reference page is a rich layout — intro + trust bullets, a stats band of the operator's own figures, intro prose, testimonials, a why-experts list, 9 numbered includes sections, a consultancy-process walkthrough and an FAQ block. Their stats/testimonials were NOT used.
- /seo-consulting-india/ rebuilt in RI's own words with RI components: slim head + 3 trust bullets → grounded stats band → why-consulting prose (local market knowledge as the advantage) → 9 numbered includes sections (keyword research, content optimisation, audit, E-E-A-T, keyword mapping, content marketing direction, UI/UX, link strategy, monthly counsel) → 7 numbered process sections → 7 FAQs (4 from batch 6 + 3 new).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- SERVICES V2 COMPLETE: all 57 service pages have now been rebuilt one at a time with per-page flows confirmed individually against the reference structure, all copy original to Rank Intelligence (R-053–R-109). Remaining generated-page groups per the roadmap: Industries (27), Locations (35), Pricing (15), Tools (23), case-study indexes (59) — to proceed under the same pacing rule (batches/pages named in advance) on the user's direction.

### R-110 — 2026-11-21 — India service pages converted to Pakistan (owner decision: no India coverage yet)
- Owner direction: Rank Intelligence does not yet offer services coverage in India, so the two India service pages are converted to Pakistan equivalents now; India pages can be added later when the business expands there.
- Content check verdict: a word swap alone was NOT sufficient — the India pages' framing (Hindi/Hinglish search, Indian city tiers, Indian market seasonality) does not match Pakistan. Both pages were fully rewritten for Pakistan in RI's own words, keeping the same rich flows: Pakistani metros and growing cities (Karachi, Lahore, Islamabad–Rawalpindi, Faisalabad, Multan, Peshawar, Quetta), English/Urdu/Roman Urdu search behaviour (plus Punjabi, Sindhi, Pashto where relevant), mobile-first and WhatsApp-led enquiries, Ramadan/Eid seasonality, and RI's genuine on-the-ground advantage — its Islamabad office.
- /local-seo-pakistan/ (229,052 bytes built) and /seo-consulting-pakistan/ (228,805 bytes built) replace /local-seo-india/ and /seo-consulting-india/. Verified: balanced, zero dead links, zero remaining India mentions in either new page.
- The old India URLs now 301 to the Pakistan pages via a repo-root _redirects file (Cloudflare Pages), with a noindex meta-refresh stub at each old path as fallback. sitemap.xml and build/pages-manifest.json updated to the Pakistan slugs; the two India builders in pages_services2.py were replaced by the Pakistan builders. Repo-wide check: no menu or cross-page links pointed at the India slugs, so no other pages needed changes.
- Verified live after push (see parity check in the session): Pakistan pages byte-identical; India URLs redirect.

### R-111 — 2026-11-21 — Industries v2 begins, Page 1 of 27: /industries/ hub rebuilt as card directory
- Owner direction: start the Industries group (27 pages) with the same one-page-at-a-time flow as services v2 — each page's flow confirmed individually against the reference structure first, built in RI's design with original RI copy, none skipped.
- The 27, in build order: /industries/ (hub), /industries/seo-for-educational/, /seo-for-health-care/, /industries/seo-for-pest-control/, /industries/seo-for-fmcg/, /industries/seo-for-fitness/, /industries/seo-for-contractor/, /industries/seo-for-plumbing/, /industries/seo-for-ecommerce/, /industries/seo-for-automotive/, /industries/seo-for-real-estate/, /industries/seo-for-travel-website/, /industries/seo-for-healthcare/, /industries/seo-for-dentist/, /industries/seo-for-b2b/, /industries/seo-for-law-firm/, /industries/seo-for-doctor/, /industries/seo-for-restaurant/, /industries/seo-for-b2c/, /industries/seo-for-cannabis/, /industries/seo-for-roofing/, /industries/seo-for-fashion-ecommerce/, /industries/seo-for-insurance/, /industries/seo-for-gaming/, /industries/seo-for-bfsi/, /industries/seo-for-delivery-services/, /industries/seo-for-ott/. Healthcare appears twice in the sitemap; the two pages will take different angles (providers/practices vs brands/systems), not duplicate content. (travel-industry-seo-case-studies is a case-study hub, not part of this group.)
- Hub flow confirmed: the reference hub is a pure card directory — title, then a grid of industry cards (name + one line), each linking to its industry page; no essay, stats or FAQ. RI's hub follows it: slim head → 26 industry cards with original one-line descriptions → one short closing paragraph on sector-shaped search.
- New builder: build/core/pages_industries.py (imports the core/services v2 components). Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /industries/seo-for-educational/ — flow to be confirmed individually first, then built.

### R-112 — 2026-11-21 — Industries v2, Page 2 of 27: SEO for Educational Websites rebuilt as guide variant
- Flow confirmed individually first: the reference page is a long-form guide — intro prose, 5 numbered benefits, a tips checklist, component sections (on-page, technical, off-page, content, local, tools, measurement), then an FAQ block (closing cross-promo sections skipped as artifacts).
- /industries/seo-for-educational/ rebuilt in RI's own words with RI components: slim head → intro prose (the researched enrolment journey, students and parents as parallel audiences) → 5 numbered benefits → priorities checklist (Foundations / Growth) → 6 numbered component sections (program keyword research, two-audience content, technical foundations, campus local SEO, ecosystem authority, enrolment measurement) → 6 FAQs.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /seo-for-health-care/ — flow to be confirmed individually first, then built. (Angle: providers and practices — patient acquisition; the later /industries/seo-for-healthcare/ will take the brands/systems angle.)

### R-113 — 2026-11-21 — Industries v2, Page 3 of 27: SEO for Health Care rebuilt (providers & practices angle)
- Flow confirmed individually first: the reference page's captured structure is an essay/includes body closing with a 7-question FAQ block (measurement, mobile, scope, outsourcing, usage, cost, timelines).
- /seo-for-health-care/ rebuilt in RI's own words, providers-and-practices angle: slim head → intro prose (patient search journey; regulated, trust-critical category, clinician-reviewed content) → 6 numbered includes (technical foundations, local visibility/profiles, treatment & location pages, compliant credible content, reviews/reputation, AI readiness) → 7 FAQs. The later /industries/seo-for-healthcare/ will take the brands/systems angle.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /industries/seo-for-pest-control/ — flow to be confirmed individually first, then built.

### R-114 — 2026-11-21 — Industries v2, Page 4 of 27: SEO for Pest Control rebuilt as strategy essay + FAQ + lead form
- Flow confirmed individually first: the reference page runs definition prose → keyword/challenge sections → strategy sections (keyword structure, URLs, content, local, reviews, links, mobile, speed, CRO) → summary prose → FAQ block → lead form at the end. Their statistics were NOT used.
- /industries/seo-for-pest-control/ rebuilt in RI's own words: slim head + trust bullets → intro prose (urgent, local, seasonal demand; granularity challenge) → 6 numbered strategy sections (service/area keyword architecture, substantive area pages, map pack, panic-search content, reviews engine, speed/mobile/conversion) → closing prose → 6 FAQs → lead form.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /industries/seo-for-fmcg/ — flow to be confirmed individually first, then built.

### R-115 — 2026-11-21 — Industries v2, Page 5 of 27: SEO for FMCG rebuilt as tactics essay + advantages + FAQ
- Flow confirmed individually first: the reference page runs intro + trust bullets → intro prose → tactics prose sections → 3 advantage sections → conclusion → FAQ block (closing cross-promo sections skipped as artifacts). Their testimonials and figures were NOT used.
- /industries/seo-for-fmcg/ rebuilt in RI's own words: slim head + trust bullets → intro prose (discovery has moved from shelf to search) → 6 numbered tactics (intent-layered keyword research, audit & category architecture, product/category pages, occasion content, authority/digital PR, retail-marketplace interplay) → 3 numbered payoff sections (digital-shelf awareness, sales across channels, compounding trust) → closing prose → 6 FAQs.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /industries/seo-for-fitness/ — flow to be confirmed individually first, then built.

### R-116 — 2026-11-21 — Industries v2, Page 6 of 27: SEO for Fitness rebuilt as guide variant
- Flow confirmed individually first: the reference page is a long-form guide — intro prose, why/importance sections, on-page sections, off-page sections, technical sections, content marketing sections, local SEO sections, then an FAQ block (closing cross-promo sections skipped as artifacts).
- /industries/seo-for-fitness/ rebuilt in RI's own words: slim head → intro prose (local, seasonal, researched membership decisions) → 3 numbered on-page sections (intent-layered keywords, class/program/location pages, visual & video content) → 3 numbered local & technical sections (profiles/map per location, mobile speed, schema) → 3 numbered off-page & content sections (community authority, content engine, member stories) → 6 FAQs.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /industries/seo-for-contractor/ — flow to be confirmed individually first, then built.

### R-117 — 2026-11-21 — Industries v2, Page 7 of 27: SEO for Contractors rebuilt as process essay + FAQ
- Flow confirmed individually first: the reference page is a process essay — audit, competitor research, keyword mapping, Business Profile, service pages, technical structure, supporting content, authority, reviews, measurement — with inline service links, closing with an FAQ block.
- /industries/seo-for-contractor/ rebuilt in RI's own words following the same flow: slim head → 10-paragraph process essay with inline links to SEO audit, content writing and CRO → 6 FAQs.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /industries/seo-for-plumbing/ — flow to be confirmed individually first, then built.

### R-118 — 2026-11-21 — Industries v2, Page 8 of 27: SEO for Plumbing rebuilt as strategy essay + FAQ
- Flow confirmed individually first: the reference page is a strategy essay (localised keyword research, map pack/GBP for emergency searches, specific service landing pages, review workflow, mobile click-to-call, measurement, seasonal strategy, authentic local content) closing with an FAQ block.
- /industries/seo-for-plumbing/ rebuilt in RI's own words following the same flow: slim head → 9-paragraph essay (emergency vs planned demand split, high-intent keyword research, map pack operations, specific service pages, workflow reviews, mobile-for-the-call, seasonal planning, authentic local content, booked-job measurement) with inline links to local SEO and hyper-local SEO → 6 FAQs.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /industries/seo-for-ecommerce/ — flow to be confirmed individually first, then built.

### R-119 — 2026-11-21 — Industries v2, Page 9 of 27: SEO for E-commerce rebuilt as deep technical essay + FAQ
- Flow confirmed individually first: the reference page is a deep technical essay — keyword categorisation and cannibalisation, category pages, URL structure, content ecosystem/semantic SEO, on-page, technical (crawl budget, faceted navigation, internal linking), mobile/Core Web Vitals, product lifecycle handling, reviews/UGC, visual search, schema, links, product feeds, AI search — closing with an FAQ block.
- /industries/seo-for-ecommerce/ rebuilt in RI's own words following the same flow: slim head → intro prose → 3 foundation sections → 4 technical sections → 4 growth sections (content ecosystem, reviews, schema & feeds, visual/AI readiness) with inline links to e-commerce SEO, Core Web Vitals and AI SEO → 6 FAQs.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /industries/seo-for-automotive/ — flow to be confirmed individually first, then built.

### R-120 — 2026-11-21 — Industries v2, Page 10 of 27: SEO for Automotive rebuilt as strategy essay + FAQ
- Flow confirmed individually first: the reference page is a strategy essay (intent-over-volume keyword strategy, technical/URL/crawl control for large inventory sites, keyword clustering and measurement, relevant backlinks, content quality, inventory update discipline, local/AI search) with inline links, closing with an FAQ block.
- /industries/seo-for-automotive/ rebuilt in RI's own words following the same flow: slim head → 7-paragraph essay with inline links to enterprise SEO, e-commerce SEO and local SEO → 5 FAQs.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /industries/seo-for-real-estate/ — flow to be confirmed individually first, then built.

### R-121 — 2026-11-21 — Industries v2, Page 11 of 27: SEO for Real Estate rebuilt as pure Q&A
- Flow confirmed individually first: the reference page is a pure Q&A page — headed question blocks carry the whole body, with no separate FAQ section.
- /industries/seo-for-real-estate/ rebuilt in RI's own words following the same flow: slim head → 8 headed Q&A blocks (what the work involves, ongoing need, timelines, competing with portals, choosing a partner, measurement, new developments, AI search) with inline links to local SEO and hyper-local SEO. No separate FAQ.
- Build note: first attempt crashed on a missing qa_stack import in pages_industries.py; the stale v1 file was caught by verification (byte count), the import was added, and the page rebuilt and re-verified before pushing — nothing stale was pushed.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /industries/seo-for-travel-website/ — flow to be confirmed individually first, then built.

### R-122 — 2026-11-21 — Industries v2, Page 12 of 27: SEO for Travel Websites rebuilt as pure Q&A
- Flow confirmed individually first: the reference page is a pure Q&A page — headed question blocks carry the whole body, with no separate FAQ section.
- /industries/seo-for-travel-website/ rebuilt in RI's own words following the same flow: slim head → 8 headed Q&A blocks (scope of the work, seasonality, structured data, competing with OTAs, social's contribution, travel vs tourism SEO, KPIs, payback timing). No separate FAQ.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /industries/seo-for-healthcare/ (the brands/systems angle, distinct from /seo-for-health-care/'s providers angle) — flow to be confirmed individually first, then built.

### R-123 — 2026-11-21 — Industries v2, Page 13 of 27: SEO for Healthcare (brands/systems) rebuilt as pure Q&A
- Flow confirmed individually first: the reference page is a pure Q&A page — headed question blocks carry the whole body, with no separate FAQ section.
- /industries/seo-for-healthcare/ rebuilt in RI's own words following the same flow, deliberately angled at brands and hospital systems (distinct from /seo-for-health-care/'s providers/practices angle): slim head → 8 headed Q&A blocks (scope at system scale, system-level use, measurement, mobile's role, outsourcing, cost, timelines, and an explicit practice-vs-system distinction linking the two pages). No separate FAQ.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /industries/seo-for-dentist/ — flow to be confirmed individually first, then built.

### R-124 — 2026-11-21 — Industries v2, Page 14 of 27: SEO for Dentists rebuilt as essay stacks + FAQ
- Flow confirmed individually first: the reference page is a long strategy essay — patient intent mapping, map pack and review signals, per-treatment pages, neighbourhood targeting and citations, technical/compliance, educational content, reputation, mobile and emergency search, voice/AI, authority, measurement — closing with an FAQ block.
- /industries/seo-for-dentist/ rebuilt in RI's own words following the same flow: slim head → intro prose → 4 foundation sections → 4 trust/experience sections → 3 frontier sections (voice/AI, community authority, patient-based measurement) with inline links to local SEO, SEO audit, AI SEO and website design → 6 FAQs.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /industries/seo-for-b2b/ — flow to be confirmed individually first, then built.

### R-125 — 2026-11-21 — Industries v2, Page 15 of 27: SEO for B2B rebuilt as pure Q&A
- Flow confirmed individually first: the reference page is a pure Q&A page — headed question blocks carry the whole body, with no separate FAQ section.
- /industries/seo-for-b2b/ rebuilt in RI's own words following the same flow: slim head → 8 headed Q&A blocks (worth, B2B vs B2C difference with a cross-link to the B2C page, content types by buying stage, timelines, pipeline-based measurement, review cadence, strategy components, niche markets). No separate FAQ.
- Verified: balanced, zero dead links, serve 200, new copy confirmed in page. Pushed with these records.
- Next page (named in advance): /industries/seo-for-law-firm/ — flow to be confirmed individually first, then built.

### R-126 — 2026-11-21 — Industries v2, Page 16 of 27: SEO for Law Firms rebuilt as strategy essay + FAQ
- Flow confirmed individually first: the reference page is a strategy essay (technical foundation/audit, dedicated practice-area pages, seniority vs current performance, local presence as a system, quality over volume, trust and accuracy stakes, conversion experience, SEO vs paid) closing with an FAQ block.
- /industries/seo-for-law-firm/ rebuilt in RI's own words following the same flow: slim head → 8-paragraph essay with inline links to SEO audit, local SEO and PPC → 7 FAQs.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /industries/seo-for-doctor/ — flow to be confirmed individually first, then built.

### R-127 — 2026-11-21 — Industries v2, Page 17 of 27: SEO for Doctors rebuilt as strategy essay + FAQ
- Flow confirmed individually first: the reference page is a strategy essay (why competitors outrank, compliant content, keyword cannibalisation, patient-centric UX, traffic-vs-bookings conversion, conversion tracking, review-response discipline, AI citation readiness) closing with an FAQ block.
- /industries/seo-for-doctor/ rebuilt in RI's own words following the same flow: slim head → 8-paragraph essay with inline links to health care SEO, CRO and AI SEO → 7 FAQs.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /industries/seo-for-restaurant/ — flow to be confirmed individually first, then built.

### R-128 — 2026-11-21 — Industries v2, Page 18 of 27: SEO for Restaurants rebuilt as problem-led essay + FAQ
- Flow confirmed individually first: the reference page is a problem-and-fix essay (unclaimed/inaccurate profile, weak local authority, booking friction and speed, missing profile conversion features, PDF menus and missing menu schema, unmanaged reviews, generic vs cuisine targeting, aggregator cannibalisation of brand searches) closing with an FAQ block.
- /industries/seo-for-restaurant/ rebuilt in RI's own words following the same flow: slim head → 8 problem-led paragraphs with inline links to local SEO and delivery services SEO → 6 FAQs.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /industries/seo-for-b2c/ — flow to be confirmed individually first, then built.

### R-129 — 2026-11-21 — Industries v2, Page 19 of 27: SEO for B2C rebuilt as strategy essay + FAQ
- Flow confirmed individually first: the reference page is a strategy essay (traffic-vs-revenue intent matching, challenging big brands via specificity, ranking volatility causes, intent-layered keyword strategy, seasonal/evergreen balance, trust signals, competing with marketplaces, business metrics) closing with an FAQ block.
- /industries/seo-for-b2c/ rebuilt in RI's own words following the same flow: slim head → 8-paragraph essay with inline links to SEO services, SEO audit and e-commerce SEO → 6 FAQs (including the B2B contrast, cross-linked both ways with Page 15).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /industries/seo-for-cannabis/ — flow to be confirmed individually first, then built.

### R-130 — 2026-11-21 — Industries v2, Page 20 of 27: SEO for Cannabis rebuilt as essay only, no FAQ
- Flow confirmed individually first: the reference page is a strategy essay (keyword identification and categorisation, URL structure, content, reviews, visual search, backlinks, conversion optimisation) with NO FAQ block.
- /industries/seo-for-cannabis/ rebuilt in RI's own words following the same flow: slim head → 10-paragraph essay opening with the sector's defining fact (advertising restrictions make organic the ownable channel), covering intent-layered keywords, architecture, compliant content, local dispensary presence, reviews, visual discovery, in-industry authority and conversion — with inline links to local SEO, CRO and e-commerce SEO. No FAQ, matching the reference.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /industries/seo-for-roofing/ — flow to be confirmed individually first, then built.

### R-131 — 2026-11-21 — Industries v2, Page 21 of 27: SEO for Roofing rebuilt as problem-led essay only, no FAQ
- Flow confirmed individually first: the reference page is a problem-led essay (site not structured around local intent, losing near-me searches on controllable signals, thin service pages, traffic without calls, neglected profile, review discipline, surrounding-area pages with honest map expectations, seasonal demand calendar) with NO FAQ block.
- /industries/seo-for-roofing/ rebuilt in RI's own words following the same flow, with the seasonal calendar written for RI's markets (storm/hail, hurricane, ice-dam and pre-rain maintenance windows): slim head → 8 problem-led paragraphs with inline links to SEO audit, CRO and local SEO. No FAQ, matching the reference.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /industries/seo-for-fashion-ecommerce/ — flow to be confirmed individually first, then built.

### R-132 — 2026-11-21 — Industries v2, Page 22 of 27: SEO for Fashion E-commerce rebuilt as rich page (RI components)
- Flow confirmed individually first: the reference page is the rich marketing variant — hero with stats strip, clientele, definition essay, Q&A challenge blocks, case studies, strategy essay, pricing plans, closing Q&A block, lead form.
- /industries/seo-for-fashion-ecommerce/ rebuilt following the same flow entirely from RI's own material: slim head + trust bullets → grounded stats band → definition prose → 8 challenge sections → 3 RI case cards (Fabletics, Casper, The Vitamin Shoppe) → 7 approach sections → 3-tier scope table (Boutique/Growth/Enterprise — scope levels, no invented prices) → 6 Q&A blocks → 3 RI testimonial quotes → lead form.
- Build note: first attempt crashed on a packages_table group-shape mismatch; verification caught the stale file by size, the shape was fixed to (row, [cells]) and the page rebuilt and re-verified before pushing — nothing stale was pushed.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /industries/seo-for-insurance/ — flow to be confirmed individually first, then built.

### R-133 — 2026-11-21 — Industries v2, Page 23 of 27: SEO for Insurance rebuilt as short essay + FAQ
- Flow confirmed individually first: the reference page is a short framing essay (non-linear insurance journeys, stage-appropriate information, trust and compliance, lead quality over traffic) closing with an FAQ block.
- /industries/seo-for-insurance/ rebuilt in RI's own words following the same flow: slim head → 5-paragraph essay → 6 FAQs, with inline links to BFSI SEO and international SEO.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /industries/seo-for-gaming/ — flow to be confirmed individually first, then built.

### R-134 — 2026-11-21 — Industries v2, Page 24 of 27: SEO for Gaming rebuilt as problem-led essay + FAQ
- Flow confirmed individually first: the reference page is a problem-led essay (content/search-language mismatch, competitor depth and freshness, views without conversions, guides written as marketing, web/app-store disconnect, community content outranking official pages, esports windows, merchandise intent gaps) closing with an FAQ block.
- /industries/seo-for-gaming/ rebuilt in RI's own words following the same flow: slim head → 8 problem-led paragraphs with inline links to CRO, ASO and e-commerce SEO → 5 FAQs (local SEO answer written for RI's markets rather than the reference's single-country framing).
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /industries/seo-for-bfsi/ — flow to be confirmed individually first, then built.

### R-135 — 2026-11-21 — Industries v2, Page 25 of 27: SEO for BFSI rebuilt as rich page (RI components)
- Flow confirmed individually first (full page read in two passes): the reference page is the rich variant — hero with stats strip, clientele, definition essay, challenge Q&A blocks, case studies, strategy essay, plans, testimonials, lead form, closing FAQ block.
- /industries/seo-for-bfsi/ rebuilt following the same flow entirely from RI's own material: slim head + trust bullets → grounded stats band → definition prose → 8 challenge sections → 3 RI case cards (BlockFi, Monzo Bank, Current Bank) → 7 approach sections → 3-tier scope table (Institution/Growth/Enterprise — scope levels, no invented prices) → 3 RI testimonial quotes → 6 FAQs → lead form.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance): /industries/seo-for-delivery-services/ — flow to be confirmed individually first, then built.

### R-136 — 2026-11-21 — Industries v2, Page 26 of 27: SEO for Delivery Services rebuilt as key-steps essay + RI case cards
- Flow confirmed individually first: the reference page runs head + trust bullets → key-steps essay (keyword research, competitor analysis, content, local listings, backlinks) → results/case material → conclusion → solutions strip; notably it carries NO FAQ block.
- /industries/seo-for-delivery-services/ rebuilt in RI's own words following the same flow: slim head + trust bullets → intro prose → 6 key-step sections (areas-and-urgency keyword research, map-level competitor analysis, speed-first content, local listings as backbone, relevant authority, app+web as one program) → 3 RI case cards (Instacart, Adzuna, Casper) → closing prose. No FAQ, matching the reference.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- Next page (named in advance, final Industries page): /industries/seo-for-ott/ — flow to be confirmed individually first, then built.

### R-137 — 2026-11-21 — Industries v2, Page 27 of 27 (FINAL): SEO for OTT rebuilt as components essay + RI case cards — INDUSTRIES GROUP COMPLETE
- Flow confirmed individually first: the reference page runs head + trust bullets → intro essay on video discovery → key-components essay (URL structure, site health and audits, audience keyword research, video metadata and thumbnails, video sitemaps, speed, schema, off-platform reach) → results/case material → conclusion; NO FAQ block.
- /industries/seo-for-ott/ rebuilt in RI's own words following the same flow: slim head + trust bullets → intro prose → 7 component sections → 3 RI case cards (SetApp, Adobe, BYJU'S) → closing prose. No FAQ, matching the reference.
- Verified: balanced, zero dead links, serve 200. Pushed with these records.
- INDUSTRIES GROUP COMPLETE: all 27 pages (hub + 26 industries, R-111–R-137) rebuilt one at a time with per-page flows and original RI copy, none skipped. Remaining generated-template groups: Locations (35), Pricing (15), Tools (23), case-study indexes (59) — to proceed under the same pacing rule on the user's direction.

### R-138 — 2026-11-21 — Full 96-page audit vs. the reference site: structural diff, fixes applied, template cleanup
- Audit method: (1) local structural audit of all 96 hand-built pages — tag balance, single H1, title/meta, dead internal links, duplicate IDs, image alt coverage, header/footer integrity, and component counts checked against the recorded per-page build specs (all 81 spec'd pages matched); (2) reference flows re-fetched for all 96 pages (structure and component counts only) and diffed page by page.
- Core 12 verdict: no structural defects. All differences are the documented honest subsets (RI's real 23 clients / 21 testimonials / 10 outlets / real award honours) and asset gaps already on record.
- Services fixes (RI material only — our own case cards, testimonials, logos, grounded stats): seo-contract-staffing gained 3 case cards + 2 quotes; shopify-migration-services gained a quote + 3 case cards; core-web-vitals-services gained a quote + 3 case cards; hyper-local-seo-services gained a quote + 3 case cards; wix-development-services gained a brands strip + quote + 3 case cards; logo-design-services gained a quote + 3 case cards; website-speed-optimization-services gained the grounded stats band + closing lead form; ecommerce-content-writing-services and bfsi-content-writing-services gained the client brands strip; seo-audit checklist expanded from 10 groups / ~51 items to 15 groups / 86 items (80 audit items + 6 report-inclusion items), all in RI's own wording.
- Industries fixes: delivery-services and seo-for-ott gained 2 testimonial quotes each and their full 3 case cards (a case-key casing bug had silently dropped cards — 'Casper'/'Adobe'/'instacart' keys are mixed-case in core_data.json); FMCG gained brands strip + 3 case cards + 2 quotes; fashion-ecommerce and BFSI case grids completed to 3 cards (same key bug) and gained brands strips; pest-control gained the stats band and its lead form moved ahead of the closing FAQ to match the reference order.
- Template cleanup: a CSS code comment naming the reference site's style was neutralised in the shared style source (tpl-style.html), the mega-menu build script, the homepage and all 96 hand-built pages. It was never visible page content.
- Not defects (verified, left as built): FAQ-count deltas where structure matches; the reference's duplicated hub cards and duplicated FAQ presentations (not reproduced); the business-listing plugin block at the end of reference pages (skipped by design since R-043).
- Every fixed page re-verified locally: balanced, zero dead links, components present, serve 200. Pushed with these records in batches; live parity spot-checked per batch.

### R-139 — 2026-11-21 — Industries CSS leak: raw `.indgrid` rules rendered as visible page text
- Found during the live re-check of R-138: every Industries page showed the `.indgrid` grid rules as visible text at the top of the page (verified live on /industries/seo-for-delivery-services/, same block in all 27 local files).
- Root cause: `pages_industries.py` defined the `.indgrid` rules with no `<style>` wrapper, appended after CORE_CSS which already ends with `</style>` — the rules landed as bare text between `</style>` and `</head>` and the browser hoisted them into the visible body.
- Fix: wrapped the appended rules in their own `<style>...</style>` block in the builder; all 27 Industries pages rebuilt and verified locally (no raw CSS between `</style>` and `<body>` on any of the 96 pages; the same check confirmed services pages were unaffected).
- Push history: first push attempt denied by the approval gate in all 6 batches; retry interrupted twice by service restarts (partial landing — 11 of 27 fixed live); a single-batch retry timed out waiting for approval. Visual live sweep 2026-11-21 10:51–10:53 PST verified 11 CLEAN and 16 still LEAKING (educational, health-care, pest-control, fmcg, fitness, plumbing, real-estate, travel-website, healthcare, law-firm, restaurant, roofing, fashion-ecommerce, insurance, gaming, ott). Re-push of the 16 with R-140 below.

### R-140 — 2026-11-21 — Paragraphs rendered as vertical single letters on 33 pages (builder bug)
- Found during the visual leak sweep: on /industries/seo-for-delivery-services/ the paragraph under "Keyword research" rendered as single letters stacked vertically. Same quirk noted on other clean pages.
- Root cause: the shared helpers `qa_stack`, `essay_stack` and `prose_flow` in `pages_services2.py` all did `''.join(f'<p>{p}</p>' for p in paras)` — several builders passed a plain string as `paras`, which Python iterates character by character, producing one `<p>` per character. Local scan found the defect on 33 pages (18 services, 15 industries).
- Fix: all three helpers now wrap a string `paras` as a single paragraph (`if isinstance(paras, str): paras = [paras]`); all 33 pages rebuilt. Verified locally: zero single-character `<p>` runs remain on any of the 96 pages; the delivery paragraph is a single proper `<p>` again; sample pages balance-checked.
- Pushed with the 16 remaining leak-fix pages in 8 batches (heads 6121a2fa → ee361586). Live re-check 2026-11-21 (evening): all 27 Industries pages leak-free and all 33 character-bug pages clean — both defects confirmed gone. The 96-page audit (R-138 + R-139 + R-140) is now complete live.

### R-141 — 2026-11-21 — /services/ rebuilt to the reference page's true (rendered) flow

- Trigger: the user checked /services/ against the reference page in a browser and found our page missing most of its sections. A full VISUAL scroll-through inventory of both pages confirmed every point: the reference /services/ is a rich page (hero with image + award logos + 4-stat row, 25-logo client slider, 44 image service cards in 3 groups, 4-tab case studies, awards banner, 7-slide testimonial carousel, growth section with photo, CTA band, 6-item why-us accordion, lead form with 10 checkboxes). Ours had only a text hero, intro essay, 9-item checklist and a 20-link text directory.
- Root cause (method failure, recorded honestly): the R-050/R-138 reference checks used TEXT FETCHES, which returned only ~35 lines of the reference page — image, slider and tab sections never appear in fetched text, so the page looked essay-led. Same blind spot as the R-139 text-extraction miss. Reference flows must be confirmed VISUALLY (rendered browser) from now on.
- Rebuild (all Rank Intelligence material; reference = structure only): new hero (headline + lede + CTAs + 3 award badges + hero illustration + 4-stat row) → homepage clientele slider → service card grid with ALL 57 services in 3 groups (27 SEO & Organic Growth / 12 Content, Links & Digital / 18 Web, Development & Platforms), icon-tile cards using each service's own RI title/description → homepage case-study tabs → awards strip → testimonials → growth section (existing RI essay + 9-item outcomes checklist + portfolio paragraph) → CTA band → 6-item why-us accordion (RI's USP points) → lead form. Not replicated: the reference's Ask-AI strip and sticky bottom form bar (no RI equivalent; site furniture, not page flow).
- Verified: balanced markup, exactly 1 H1, zero dead internal links, zero single-character paragraphs; pushed as head 3238f6c4; live byte-parity exact (1,958,856 bytes) with 57 cards, hero image, stats, marquee, case section, lead form and 6 accordion items confirmed live.
- Open consequence: every other hand-built page's flow was also confirmed by text fetch, so the same class of gap may exist elsewhere. A visual re-verification of the remaining pages (inventories first, then one-page-at-a-time rebuilds where the rendered reference flow is richer) is proposed to the user; not started.

### R-142 — 2026-11-21 — Dedicated hero illustration for /services/

- At the user's request, a new services-themed hero illustration was generated for Rank Intelligence (flat vector style: analytics dashboard with growth charts, SEO magnifier, content and code cards, rising arrows; RI navy/sky/green palette on a pale-blue ground matching the hero gradient) and placed on the right side of the /services/ hero, replacing the homepage illustration the R-141 rebuild had reused.
- Asset: `img/services-hero.webp` in the project files (137 KB WebP), embedded as a data URI by build_services() in pages_core2.py. Page rebuilt (2,073,775 bytes), pushed as head 90b471c9, live byte-parity verified.

### R-143 — 2026-11-21 — Partner logos in the /services/ hero + an illustration on every service card

- At the user's request: (1) a partner logo row (6 client logos, "Trusted by teams at") now sits in the hero's right column, below the hero illustration and level with the proposal-button side; (2) every one of the 57 service cards now carries its own related illustration below the service title.
- Card artwork: four generated 4x4 illustration sheets (64 mini-illustrations in the RI navy/sky/green flat style, no text) were sliced into per-service tiles (420x315 WebP, ~4 KB each, 229 KB total) under `img/cards/<slug>.webp`, mapped to services in card order and verified visually sheet by sheet before slicing. The builder embeds each tile as a data URI under the card title.
- Verified: 57 card images + 6 partner logos in the built page, balanced markup, zero dead links; pushed as head 7b5dd00a; live byte-parity checked.

### R-144 — 2026-11-21 — /services/: realistic card photos (icons removed) + realistic hero with float items

- User correction to R-143: the card artwork should be real-looking, service-related images like the reference page uses — not flat icons — and the card icon tiles should be removed; the hero should be a real-looking image with float items.
- Done: four new PHOTOREALISTIC 4x4 sheets (64 scenes: laptop analytics, code/servers, shop owners, warehouse, creators, factory, bazaar, designers, developers, server rooms…) were generated, visually checked cell by cell against the service order, and sliced into `img/cards-real/<slug>.webp` (400x400, 761 KB total). All 57 cards now show a realistic photo below the title; the icon tiles are removed from the card markup entirely.
- Hero: the flat illustration was replaced with a realistic photo (growth team reviewing campaign charts, cropped from the sheet at native resolution, `img/services-hero-real.webp`) plus the reference pattern's float items: a small floating photo card (smartphone local-search scene, bottom-left overlap) and a floating stat chip (+520% traffic growth — travel case study, RI's own case figure) at the top-right. Floats collapse gracefully on mobile. The partner logo row from R-143 stays below the hero image.
- Verified: 57 card photos, 0 icon tiles, both floats present, balanced markup, zero dead links; pushed as head a95b3491 (3.04 MB file); live byte-parity checked.

### R-145 — 2026-11-21 — /services/: hero portrait + faces strip, stats band, one-row client slider, tabbed services, Our Work, testimonial carousel, why-it-matters photo, icon outcomes

- User direction with three reference screenshots (layout patterns only; all copy, numbers, people and images are RI's own or newly generated): (1) remove the "Trusted by teams at" partner row from the hero; (2) remove the 3 award certificates below the proposal buttons and put the homepage hero's partner strip there instead; (3) replace the hero image with a created realistic portrait in the style of their hero photo; (4) build the hero statistics band in their style; (5) client slider one row only; (6) services as switchable tabs; (7) Our Work as 4 tabs with 3 cards each; (8) testimonials restyled like their testimonial card; (9) Why It Matters gets a centered pill and a real-looking image on the right; (10) Outcomes gets a pill and an icon per bullet.
- Done: hero now uses a newly generated realistic portrait (professional in a light suit, bright glass office) with the float photo card and +520% chip kept; below the proposal buttons sits the homepage hero's own CMO faces strip ("Rank Intelligence is the CMO's most preferred partner", extracted from index.html); certificates and the Trusted-by row are gone. Statistics band: white rounded card, 2x2 grid, colored icon circles (blue/green/orange/purple) with RI figures — 100+ Brands Scaled, 18 Documented Case Studies, 1,200% Peak Client Growth, 50+ Awards Won (the reference's 3.1B/39M figures were NOT used).
- Client slider rebuilt as a single-row marquee (23 logos). Services are now 3 switchable tabs (one shared tab script, no page reload). Our Work: 4 tabs (Website Traffic, Lead Generation, Revenue Growth, Content Marketing) x 3 RI case cards = 12. Testimonials: 6 homepage testimonials in the reference card style — photo on a colored disc, name + role, quote with the results sentence highlighted in orange — as an auto-rotating carousel with dots (no hover-pause, per standing rule). Why It Matters: centered pill + two-column layout with a newly generated realistic team photo on the right. Outcomes: pill + 9 bullets, each with its own icon in a colored circle.
- Also fixed a latent R-144 CSS specificity bug found during this rebuild: `.svchero-img img` (0,1,1) outranked `.floatimg` (0,1,0), so the float photo could render full-width; image rules are now scoped per class.
- Verified: 7 tab panels (3+4), 57 card photos, 6 slides/6 highlights, 12 work case cards, 4 stat items, faces strip present, removed elements confirmed absent, balanced markup, zero dead links; pushed as head 61316042; live byte-parity checked.

### R-146 — 2026-11-22 — /services/: centered pills, partners strip in hero, horizontal stats, 50% card images, brand logos on cards, 10-feature Why RI

- User direction (with screenshots of the reference pill style and of the live stats band): (1) every section gets a pill like the reference's (lavender, uppercase, letterspaced) centered at the top; (2) hero image on the right side only; (3) the user-supplied partners-logos strip (Google/Meta/LinkedIn/Microsoft/TikTok/Shopify partner badges, uploaded by the user) goes in the hero below the proposal buttons and above the CMO faces strip; (4) statistics band redesigned as one horizontal line; (5) service card images reduced to 50%; (6) every Our Work card shows its client/brand logo; (7) every testimonial shows its brand logo at the top-right; (8) Why Rank Intelligence becomes 10 features in 2 columns.
- Done: 9 centered lavender pills (Our Services, Our Clientele, What We Do, Our Work, Awards & Recognition, Testimonials, Why It Matters, Outcomes, Why Rank Intelligence) in the reference pill style. Hero: single portrait on the right (the floating photo card was removed; the +520% stat chip stays), partners-logos.webp embedded below the buttons above the CMO strip. Stats band is now a 4-across horizontal row (wraps to 2x2 on tablets). Card photos are 50% width, centered.
- Our Work tabs re-picked so every card can carry a real logo: Website Traffic, App Downloads, Website Optimization, Content Marketing — 12/12 cards show the brand logo (logo lookup handles the 'X logo' key format plus aliases for Monzo Bank/Current Bank/123Reg; the three clients with no logo asset on record — BioDigital, MyVitaminStore.pk, Instacart — sit in the two categories not selected). Testimonials: each of the 6 slides now shows its brand logo at the top-right corner (from the testimonial's own logo field).
- Why Rank Intelligence: accordion replaced by a 2-column grid of 10 numbered feature cards — the original 6 plus Transparent Reporting, Revenue-First Planning, One Integrated Team and A Documented Case Record, all grounded in claims already published on the site.
- Verified: 9 pills, partners strip present, float photo gone, 12/12 work logos, 6/6 testimonial logos, 10 features, 57 card photos, balanced markup, zero dead links; pushed as head e59db194; live byte-parity checked.

### R-147 — 2026-11-22 — /services/: hero pill left + one-line CMO strip, AI citation badge, full-width card images, homepage case section restored, headings centered

- User corrections, all applied: (1) the CMO faces caption ("Rank Intelligence is the CMO's most preferred partner") must sit on ONE line — caption is now nowrap with no width cap; (2) the hero pill ("Our Services") moves to the LEFT, directly above the H1 (all other section pills stay centered); (3) an AI citation badge in the style of the user's screenshot ("Get cited in" + Google, ChatGPT, Perplexity, Gemini and Claude glyphs in white circles) sits at the bottom-left of the hero portrait, slightly above the bottom edge, two-thirds on the image and one-third hanging off it (collapses inward on mobile); (4) service card images now span the full card width at the same displayed height as the 50% version (170px, object-fit cover).
- Our Work: the user rejected the R-146 custom case cards outright ("can not simply import homepage cards here?"). They were right — the custom cards were a downgrade. The whole custom block (cards + logo lookup) is deleted and the section now imports the homepage's own Case Studies section (section('cs-h')) unchanged, with its auto-rotate script restored. Standing lesson recorded: when a homepage component exists, import it — never rebuild a lookalike.
- Outcomes: heading centered; the "The proof is in the portfolio:" paragraph removed completely. Why Rank Intelligence: heading centered.
- Verified: hero pill left (8 centered pills remain), citation badge with 5 glyphs, CMO nowrap rule live, 57 card photos with the full-width rule, zero custom work cards, proof text absent, both headings centered, balanced markup, zero dead links; pushed as head 6d3d9aeb; live byte-parity checked.

### R-148 — 2026-11-22 — /services/: alternating section colours with contrast check

- User asked for section colour contrast / alternation. Audit found the page was mostly white-on-white: Clientele, Services, Testimonials, Why It Matters and Outcomes all sat on white, broken only by the hero gradient, the grey case-studies and CTA bands, white awards and the grey lead band.
- Fix: Services (What We Do), Testimonials and Outcomes now use the homepage's own alternate tint #F4F2FE, giving a clean rhythm — hero gradient / white / tint / grey / white / tint / white / tint / grey / white / lead grey. Contrast verified numerically on both grounds: headings #102088 13.3:1 on white and 12.0:1 on the tint, body #414E6B 8.3:1 / 7.5:1, muted #5A6B8C 5.4:1 / 4.9:1, pill text 12.9:1 — all pass WCAG AA. Pushed as head 22ba946a (with R-149).

### R-149 — 2026-11-22 — /services/: duplicate "Our Work" pill removed

- User spotted two pills over Our Work: the homepage case-studies section carries its own "Our Work" pill, and R-147 had added a second one above it. The added pill is removed; the section's own pill remains. Pushed as head 22ba946a (with R-148).

### R-150 — 2026-11-22 — /services/: broken section-to-section gap fixed

- Cause: the "Awards & Recognition" pill added in R-146 was a bare element floating between the grey Our Work section and the white Awards section, on neither section's background and with its own margins — a visible broken strip in the section flow. It now sits inside a white band with the awards section's own background and top padding, so it reads as the top of that section; the generic pill-row margin was also tightened (22px to 16px) to match the in-section pills. Verified: zero stray elements between sections. Pushed as head f473f85e; live byte-parity checked.

### R-151 — 2026-11-22 — /services/: real AI platform logos in the "Get cited in" badge

- User asked for the real platform logos instead of the R-147 approximations. The four drawn approximations (OpenAI knot, Perplexity mark, Gemini sparkle, Claude starburst) are replaced with the platforms' official logo artwork from the Simple Icons set (CC0), stored locally at `img/cite-logos/` (openai.svg, perplexity.svg, googlegemini.svg, claude.svg) and inlined by the builder at build time — no external requests on the page. The multicolor Google G was already the genuine logo and is unchanged.
- Verified in the built page and live: the real OpenAI knot path, Perplexity title/mark, Gemini brand fill and Claude brand fill are all present in the badge; approximations gone. Pushed as head cabd4d7d; live byte-parity checked.

### R-152 — 2026-11-22 — /services/: uniform section padding, a centered button under every section, India→Pakistan card swap

- Padding: the page's own sections were running at 44px while the site standard (and every imported section) is 72px. All /services/ sections now use a uniform 72px top and bottom (hero included; the Awards pill band and the Outcomes inline offset were folded into the same rhythm). Scoped to this page only — the shared core CSS is untouched.
- Buttons: every section now ends with a centered orange button — Clientele "View Case Studies" (/case-study/), What We Do "Get Free Proposal" (#lead), Our Work "View All Case Studies" (/case-study/, on a matching grey band under the imported section), Awards "View All Awards" (/awards/, matching white band), Testimonials "Read All Testimonials" (/testimonials/), Why It Matters "Start Your Growth Plan" (#lead), Outcomes "Get Free Proposal" (#lead), Why Rank Intelligence "Get Started" (/get-started/). All targets verified live pages; zero dead links.
- India→Pakistan: the two cards fed from the old India data now read "Local SEO Services in Pakistan" and "SEO Consulting in Pakistan", descriptions swapped the same way ("Indian businesses" becomes "Pakistani businesses" by the same word swap). The only remaining "India" on the page is "Indianapolis" inside a client's own testimonial — left untouched.
- Verified: 8 section buttons, both Pakistan cards, padding override live, balanced markup; pushed as head 3021330d; live byte-parity checked. (Process note: two edit passes aborted safely on stale anchors before the real source strings were read — nothing partial was ever written or pushed.)

### R-153 — 2026-11-22 — /about/ rebuilt to the reference page's rendered flow (core-pages round, page 1 of 11)

- Round opened by the user: the 11 remaining core pages (about, history, teams, clients, testimonials, proven-results, awards, contact-us, get-started, careers, media) are reviewed and rebuilt one at a time — reference page's rendered flow confirmed visually first (browser scroll-through, never text fetch), then rebuilt on the same slug with RI colours, RI case studies/testimonials/data, generated photos in place of the reference's, and the homepage + /services/ rules applied (pills, 72px sections, alternating colours, centered section buttons, homepage components imported, not rebuilt).
- Reference /about/ flow (structure only): photo hero with dark overlay (breadcrumb, pill, heading, paragraph, 3 checkmarks, CTA) → 2-col intro (photo + heading + 2 paras + outlined button) → tinted 6-stat band → unheaded 7-badge awards strip → 18-logo static grid → grey 3-card case section with centered button → 4-card team grid → recognition text + video → 3 stacked horizontal testimonial cards → pre-footer band (AI-ask card + 2×2 stats). Not replicated: sticky proposal bar and chat widget (site furniture, no RI equivalent — same call as /services/).
- RI build: generated photos (team hero, illuminated "Rank Intelligence" sign intro portrait, 2×2 pod sheet sliced into 4 pod photos, awards wall); RI's own copy from the R-050 build reworked into the flow; 6 grounded stats; 7 RI award badges (no captions — badge names are not on record); 18 client logos; 3 case cards via the existing case_card component; team section kept as 4 specialist POD cards (RI leadership names/photos still not on record — no people invented); the reference's video slot is a photo panel (RI has no video); testimonials as 3 horizontal cards from RI's own review data with brand logos; pre-footer band pairs an "Ask an AI about us" card (real platform logos from img/cite-logos) with a 2×2 RI stats grid. No lead form (core rule: only contact/get-started carry it).
- Verified: 1 H1, 10 sections in flow order, 8 pills, 4 centered section buttons, balanced markup, zero dead links; pushed as head c5ddc599; live byte-parity checked.

### R-154 — 2026-11-22 — /history/ rebuilt to the reference page's rendered flow (core-pages round, page 2 of 11)

- Reference /history/ flow (structure only, visually inventoried): photo hero (breadcrumb, pill, heading, paragraph, 3 checkmarks, CTA, review-platform rating row) → long central-line vertical timeline (~22 dated cards alternating sides + 5 centered "Annual Highlights" blocks, no section heading) → Ask-AI + 2×2 stats band directly above the footer. Sticky proposal bar and chat widget not replicated (site furniture).
- RI build: generated celebration photo hero with RI's rating chips (star rows + "Top rated on Clutch / Trustpilot", matching RI's existing approved copy — no numeric scores, none are on record). Timeline re-skins RI's existing R-050 era entries into the alternating central-line design: 7 era cards (The start, Growth, Platform, Recognition, Scale, AI era, Today) + 3 navy era-highlight blocks. Era labels kept instead of dates — RI's dated milestones are still not on record (only the "since 2015" anchor, which the hero now states), so no dates were invented; the card count is an honest subset of the reference's 27 nodes. One correction to the reused copy: the old "4.9/5 average client rating" line in the Recognition highlight was dropped for the same reason. Ask-AI band imported from the About build.
- Verified: 1 H1, 7 era cards, 3 highlights, balanced markup, zero dead links; pushed as head 8d3f2e1a; live byte-parity checked.

### R-155 — 2026-11-22 — /teams/ rebuilt to the reference page's rendered flow (core-pages round, page 3 of 11)

- Reference /teams/ flow (structure only, visually inventoried): white centered hero (heading + orange underline + intro line) → 5 leadership cards in a 2+2+1 grid (pale-blue band, circular portrait overlapping, name, bold role, bio, social icon) → caps heading + 1 partner card → people section (pill, big group photo left, text + jobs button right) → dark CTA/form band (pitch + 4 checks + button left, 2-field form card right) → Ask-AI + 2×2 stats band → footer.
- RI build: the 6 person-card slots are filled with RI's specialist pods, not invented people (leadership names/photos still not on record) — 5 pod cards in the same 2+2+1 build with initial medallions in place of portraits (SEO Strategy, Technical SEO, Content Writing, Digital PR & Links, Web Development), then "Our Technology Partner" caps heading with the SERPLoft™ Platform Team card, reusing RI's vetted R-050 pod copy. Social icons omitted (no pod socials exist). People section reuses the About team photo with RI's "A team that wins together" copy and a careers button. The reference's form card is replaced by a "How it starts" 3-step card — RI's lead form stays only on contact/get-started per the core rule, and no non-working form was faked. Ask-AI band as on About/History.
- Verified: 1 H1, 6 cards, 3 steps, balanced markup, zero dead links; pushed as head 38d30f4c; live byte-parity checked.

### R-156 — 2026-11-22 — /clients/ rebuilt to the reference page's rendered flow (core-pages round, page 4 of 11)

- Reference /clients/ flow (structure only, visually inventoried): dark photo-collage hero (breadcrumb, pill, heading, paragraph, 3 orange checks, CTA, ratings row) → filter bar (14 pills, working industry filter) → one long ungrouped list of 158 client cards (banner image left 36%, domain label + uppercase name + orange rule + description right 64%, no per-card CTA) → Ask-AI + 2×2 stats band → footer.
- RI build: generated collage hero with RI rating chips (no numeric scores — none on record); filter bar with All + the 18 industries actually present in RI's client data, with a working click filter; 23 client cards from RI's CLIENT_INFO (the honest subset of the reference's 158) — case-study screenshot as the banner image for the 15 listed clients who have one, a logo panel for the other 8; industry label, name, orange rule and RI's own directory description on each card. Ask-AI band as on the other core pages.
- Verified: 1 H1, 23 cards, 19 pills, balanced markup, zero dead links; pushed as head ff2b7745; live byte-parity checked.

### R-157 — 2026-11-22 — /testimonials/ rebuilt to the reference page's rendered flow (core-pages round, page 5 of 11)

- Reference /testimonials/ flow (structure only, visually inventoried): dark dotted hero (breadcrumb, outlined pill, heading, paragraph, 3 green checks, CTA, two 5-star platform rating blocks; 3×3 circular portrait collage right with one orange rating tile) → full-width featured video → one long stack of ~102 horizontal testimonial cards (client screenshot left 40%, avatar + name + role + company logo top-right + quote right 60%) → Ask-AI + stats band → footer.
- RI build: dark dotted hero in RI navy with RI's own copy, green-check trust points and star blocks (no numeric ratings — none on record); the collage is 8 RI reviewer portraits + an orange tile carrying the on-record count "21 client reviews". RI has no video, so the featured-video slot holds a featured-review panel (RI's first review, large on navy) instead of a fake player. The stack carries all 21 RI testimonials in the reference card build — the client's case-study screenshot as the left image where the reviewer's company has one, their portrait otherwise; avatar, name, role, brand logo and the full quote. The reference's per-card "verified" check was not replicated (it would imply third-party verification RI cannot claim). Ask-AI band as on the other core pages.
- Verified: 1 H1, 21 cards, 9 collage tiles, balanced markup, zero dead links; pushed as head 17235bf6; live byte-parity checked.

### R-158 — 2026-11-22 — /proven-results/ rebuilt to the reference case-study page's rendered flow (core-pages round, page 6 of 11)

- Reference /case-study/ flow (structure only, visually inventoried): pastel-gradient hero (breadcrumb, heading, paragraph, trusted-by line, white 2×2 stats card; portrait right with 4 floating badges) → sticky left "Filter By" sidebar (All reset + collapsible accordion groups) beside a 3-column grid of 172 case cards (tall image, client logo, title with the key figure highlighted green; a few video cards) → Ask-AI + stats band → footer.
- RI build: pastel RI hero reusing the services portrait with the same badge family (metric chip, partner strip, real-AI-logos citation pill, "Powered by SERPLoft™"); stats card with RI figures. The grid holds RI's 18 real cases in the reference card build — screenshot, client logo (15; wordmarks for BioDigital, MyVitaminStore.pk and Instacart, who have no logo on record), and the case headline with every metric highlighted green. The sidebar filters genuinely work across three accordion groups (Goals 6, Industries 13, Brands 18) with an All reset; RI has no video cases, so the video-card variant is absent. Ask-AI band as on the other core pages.
- Verified: 1 H1, 18 cards, 37 filter options, 18 highlighted metrics, balanced markup, zero dead links; pushed as heads be65ebd1 + de13cc6f (logo-alias fix); live byte-parity checked.

### R-159 — 2026-11-22 — /awards/ rebuilt to the reference page's rendered flow (core-pages round, page 7 of 11)

- Reference /awards/ flow (structure only, visually inventoried): photo hero (breadcrumb, pill, heading, paragraph, 3 checks, CTA, rating row) → blue-gradient featured banner (heading + paragraph + white CTA left, trophy photos right) → one long 3-column grid of 142 award cards (badge photo on a blue-gradient top; white body with awarding-body label, category heading, short project line; no heading, filters or pagination) → Ask-AI + stats band → footer.
- RI build: celebration-photo hero with RI copy and star chips; blue-gradient banner reusing the generated awards-wall photo with a white CTA to Testimonials; the grid carries RI's full on-record wall — the 8 award badges with their established names/captions plus the 9 platform rating badges with their established rating lines — in the reference card build (17 cards, the honest subset of 142). No new award names, years or ratings were created; all card text derives from RI's existing R-050 record. Ask-AI band as on the other core pages.
- Verified: 1 H1, 17 cards, balanced markup, zero dead links; pushed as head 33259755; live byte-parity checked.

### R-160 — 2026-11-22 — /contact-us/ rebuilt to the reference page's rendered flow (core-pages round, page 8 of 11)

- Reference /contact-us/ flow (structure only, visually inventoried): pale hero band with centred heading, then two columns — contact details + socials + embedded map left, white form card right (name, email, phone, website, a "how is SEO managed" dropdown, 10 solution checkboxes, submit, SSL note) → second office as a white card with its own map → FAQ accordion (6, first open) → Ask-AI + stats band → footer.
- RI build: same flow with RI's real components — the form card holds RI's actual lead form extracted from the shared template (all 5 fields including the same "how are SEO activities managed" dropdown, all 14 service checkboxes, consent), not a rebuild. Left column: the published call/WhatsApp number (+44-7782259462), the Orlando address, the footer's own social buttons, and a live Google Map embed for Orlando. Second office card: Islamabad address + number + map embed. Six original contact FAQs in an accordion (process answers only — the free audit → strategy call → proposal steps already on record; no response-time or other new claims). No email address is shown: none is on record for RI. Ask-AI band as on the other core pages.
- Verified: 1 H1, 1 lead form with 14 checkboxes, 2 map embeds, 6 FAQs, balanced markup, zero dead links; pushed as head fb32b2ec; live byte-parity checked.

### R-161 — 2026-11-22 — /get-started/ rebuilt to the reference proposal page's rendered flow (core-pages round, page 9 of 11)

- Reference check: the reference has no proposal page at /get-started/ (that URL is their Plans/Packages page); their free-proposal destination is /get-demo/, reached from the "Get Free Proposal" button. RI's /get-started/ is the proposal page, so it was rebuilt to the /get-demo/ flow (structure only, visually inventoried): bright-blue page, heading + 3-step vertical numbered timeline left, sticky white lead-form card right; below, a client-logo strip and a 6-card proof mosaic (client-count card, two small award cards, a wide dark awards card, a testimonials card with an 18-headshot grid, a success-stories card with photo collage). Their page has no footer; RI's keeps the standard site header/footer.
- RI build: RI navy-blue ground; the 3 steps are RI's on-record process (free audit → strategy call → written proposal); the form card holds RI's real lead form extracted from the shared template (5 fields incl. the business field, dropdown, all 14 service checkboxes, consent) with the SSL note; the mosaic is filled entirely with RI proof — 100+ brands card, a real award badge card, a platform-ratings card, the wide awards card with the generated awards photo (50+), the testimonials card with 18 RI reviewer headshots (21 reviews), and the success-stories card with 3 real case screenshots (18 studies, up to 1,200%). The earlier R-050 get-started build (steps → plans → quote wall → form, from the old text-fetch flow) is superseded.
- Verified: 1 H1, 1 lead form with 14 checkboxes, 3 steps, 6 mosaic cards, balanced markup, zero dead links; pushed as head 2eb5ea99; live byte-parity checked.

### R-162 — 2026-11-22 — /careers/ rebuilt to the reference careers destination's rendered flow (core-pages round, page 10 of 11)

- Reference check: the reference's /careers/ is not a marketing page — it redirects to a third-party job portal (HROne). Its rendered flow (structure only, visually inventoried): dark band, "Current Vacancies" heading with underline accent, a search/filter bar (title search, location and experience dropdowns, search button), a stack of 4 job cards (title + job-ID pill + Apply link; metadata grid of function / experience / openings / work mode / location), and a 3-card sidebar (My applications / Can't find your job — Drop CV / Share listing). No hero, culture, perks or testimonials on their page.
- RI build: the portal layout inside RI's normal site chrome — vacancies heading with the accent underline, a working filter bar (live title search + location dropdown over RI's actual listing locations), RI's 6 on-record openings as portal-style cards (ID pills RI-01…RI-06, Apply links to the contact page — RI has no ATS or careers email on record — and a metadata grid of department / location / employment type, the fields RI's listings actually carry; experience ranges and opening counts were not invented). Sidebar adapted to RI truths: "Can't find your job?" (RI's existing send-your-profile line), "Two offices, one team", and a working share button (copies the page URL). RI's existing perks row and hiring note are kept below the portal layout (the reference page has none — flagged as RI's own addition, not part of their flow).
- Verified: 1 H1, 6 job cards, 3 sidebar cards, 4 perks, balanced markup, zero dead links; pushed as head e7523343; live byte-parity checked.

### R-163 — 2026-11-22 — /media-coverage/ rebuilt to the reference page's rendered flow (core-pages round, page 11 of 11 — ROUND COMPLETE)

- Reference /media-coverage/ flow (structure only, visually inventoried; found via their About page — /media/, /press/ and /newsroom/ are 404s there): dark press-collage hero (breadcrumb, white pill, headline, paragraph, 3 orange checks, CTA, rating row) → one long 3-column grid of 51 press cards (16:9 banner with the outlet masthead inside the image, headline, calendar date + outlined "Read Now" button) → Ask-AI + stats band → footer.
- RI build: generated press-collage hero with RI copy and star chips; the grid carries RI's 10 on-record outlets (Forbes, HuffPost, Entrepreneur, MarketWatch, Search Engine Land, SEJ, SEMrush, HubSpot, ahrefs, Marketplace Pulse) in the reference card build — tinted 16:9 banner with the outlet's real logo as the masthead, RI's own coverage line as the headline, a coverage-type tag, and a "Visit Outlet" link to the outlet's homepage. Honest gaps kept: RI has no article dates or article URLs on record, so cards carry no dates and no "Read Now" links (a homepage link labelled as the article would misrepresent). Ask-AI band as on the other core pages.
- Build note: the first build attempt crashed (the splice had removed the module-level OUTLETS definition) and a stale file was pushed in that pass (head 3a3e2bb0, content unchanged from R-050); fixed by reading DATA['outlets'] inside the function, rebuilt, verified and re-pushed as head f023aa81. Verified final: 1 H1, 10 cards, balanced markup, zero dead links; live byte-parity checked.
- ROUND COMPLETE: all 11 core pages left after /services/ have now been visually inventoried on the reference and rebuilt with RI design and RI content — About R-153, History R-154, Teams R-155, Clients R-156, Testimonials R-157, Proven Results R-158, Awards R-159, Contact R-160, Get Started R-161, Careers R-162, Media Coverage R-163. Together with /services/ (R-141–R-152), all 12 core pages now follow rendered reference flows.

### R-164 — 2026-11-22 — Homepage button pass (user-directed)

- Our Work: the "View All Case Studies" button that only appeared inside the Content Marketing tab is removed; a persistent centred "Read all Case Studies" button now sits below the case cards, visible on every tab, in the Testimonials section's button style (.btn.outline — white, ink border, 8px radius).
- All homepage section buttons are now rectangular with rounded corners: the .btn family already was (8px); the pill-shaped section tab buttons (.tabs button — Performance, Case Studies) changed from 999px to 10px radius. Hover colours kept as designed; :active press colours added where none existed (.btn → #006400, .btn.outline → #E6E9F0, .btn.orange → #D96214, tabs → #E3E6EE; unselected tabs also gain a grey hover).
- Hero buttons and the header CTA keep their existing design and colours, per the user's note. Verified: balanced markup, new button present once, old in-tab button gone; pushed as head 78410f0e; live byte-parity checked.

### R-165 — 2026-11-22 — /services/ button pass (user-directed)

- Section buttons (.secbtn) restyled from the orange pill to the homepage's outline-button design: white, ink 1.5px border, 8px radius, 48px min-height, grey hover (#F5F5F5) and active (#E6E9F0) colours. The page's tab buttons followed: services group tabs (.tabbtn) and the imported Case Studies tabs are now 10px-radius rectangles with hover/active colours (page-scoped override for the imported section).
- Buttons removed, as directed: Clientele ("View Case Studies"), Awards ("View All Awards"), Outcomes ("Get Free Proposal"), Why Rank Intelligence ("Get Started"). Kept: What We Do ("Get Free Proposal"), Our Work ("View All Case Studies"), Testimonials ("Read All Testimonials"), Why It Matters ("Start Your Growth Plan"). Hero buttons untouched.
- Build repair: build_services called section() without importing it (latent since a pre-round edit); a local `from build_core import section` was added — no output change beyond this pass. Verified: exactly the 4 kept buttons remain, balanced markup, zero dead links; pushed as head a8b867db; live byte-parity checked.

### R-166 — 2026-11-22 — /services/ clientele section bottom padding restored (user-reported)

- The Our Clientele slider section carried an inline padding-bottom:6px left over from when the section's button (removed in R-165) supplied the visual bottom space; without the button the slider sat almost on the next section. The inline override is removed, so the section takes the standard .c2sec rhythm — 72px top and 72px bottom, equal as directed.
- Verified: section tag clean, balanced markup; pushed as head 6e972dcf; live byte-parity checked.

### R-167 — 2026-11-22 — All-core-pages audit pass: buttons, layout, images, colors (user-directed)

- Programmatic audit of all 12 core pages (homepage + /services/ + the 11 rebuilt pages) against the R-164/165/166 standards, then fixes at builder level, all 12 inner pages rebuilt and re-audited clean.
- Buttons: About's two ghost buttons ("Read Our Story", "See Our Awards") had NO CSS rule at all and rendered as plain links — .btnghost now defined to the standard outline design with hover/active. Clients filter pills 999px -> 10px rectangular + :active. Awards white banner button 999px pill -> 8px + hover/active. Careers Apply + sidebar outline buttons 999px -> 8px + active states; careers search button green aligned to the site palette (#00A651 / hover #008000 / active #006400), corners 10px. Media "Visit Outlet" 999px -> 8px + active. Proven-results sidebar All-reset and filter options gained hover/active. Contact "View Services" link gained hover/active. All 9 Ask-AI bands' round buttons gained hover/active tints. Shared stylesheet: .btn gained an :active press state (covers contact-us / get-started form buttons and all inner pages using the shared button).
- Layout: Teams carried a flush inline padding-top:6px on one section (same defect class as R-166) — removed, standard rhythm restored. No other flush sections found.
- Images: no broken or missing images on any core page (all embedded); the homepage's empty-src <img> tags are placeholders its testimonial rotator fills by script — working as designed, left alone.
- Hero buttons untouched on every page, per instruction (the only remaining audit flags are the deliberate hero exceptions).
- Verified: all 12 pages tag-balanced, zero dead internal links; pushed in 4 batches (final head 9debfc2b); live byte-parity exact on all 12 pages.

### R-168 — 2026-11-22 — /services/ clientele slider gap below heading (user-directed)

- The logo slider sat 6px under the "Brands that trust Rank Intelligence" heading; the gap is now 32px (.svcclients margin-top), matching the page's internal section spacing.
- Verified in the build and live with byte-parity.

### R-169 — 2026-11-22 — Heading alignment rule applied across all core pages (user-directed)

- Rule: every section heading top-center; hero headings left; exceptions only where a heading belongs to a column, card, band or sidebar.
- Full audit of every H1/H2 on all 13 core pages (homepage + /services/ + 11 rebuilt). Already compliant: homepage (section headings centered via its center wraps), About (.abh2c headings centered), Teams (caps heading centered), Get Started proof heading and Careers perks heading centered, Services Clientele/Testimonials/Why It Matters/Outcomes/Why RI headings centered.
- Legitimate exceptions kept: all photo-hero H1s left; Teams and Testimonials heroes centered by their reference design; column headings (About intro + recognition, Teams people + CTA band, Awards banner, Proven hero, Get Started steps/form card); card titles (Clients, Media); Proven "Filter By" sidebar header; homepage CTA-band and Proudly Featured header-block headings (two-column bands).
- Fixed (2): /services/ "What We Do" heading was left-aligned in a full-width section — now centered. /contact-us/ FAQ heading (.cfh2) was text-align:left — now centered.
- Verified in builds; pushed; live byte-parity checked on both pages.

### R-170 — 2026-11-22 — Collapsed About "Who We Are" image: root cause fixed at the shared stylesheet (user-reported)

- Symptom (verified by live measurement): the About intro photo rendered 49px wide x 520px tall — a thin vertical strip showing only the middle of the sign; the text column had expanded to 1042px of the 1140px section.
- Root cause: the shared stylesheet (tpl-style.html, extracted from the homepage) carried the homepage rule section h2{white-space:nowrap}. On inner pages, any long H2 inside a grid column cannot wrap, so the column's minimum width becomes the heading on one line (~1038px here) and the neighbouring photo track is starved to the leftover space. The image file and its own CSS were never broken.
- Fix: white-space:nowrap removed from section h2 in tpl-style.html (the <=760px media query already set white-space:normal, so only desktop was affected). Homepage does not use this stylesheet and is unchanged.
- Same-defect sweep: the pattern only bites where a long heading shares a grid/flex row with media or cards — About intro + recognition photos (same starvation), Media Coverage card headlines (nowrap inside grid cards), Teams photo/CTA columns, Awards banner column. The other site pages were scanned: their in-grid H2s are the shared lead-form headings, which carry their own white-space:normal override, so they were not affected.
- All 12 core inner pages rebuilt and pushed in 4 batches; live byte-parity exact on all 12.
- Visually verified after deploy: About intro photo now 520x520 with the full photo visible; recognition photo 520x440 normal; Media Coverage cards wrap their headlines inside a 3-column grid that fits the page with no horizontal overflow.

### R-171 — 2026-11-22 — Services v3 batch of 10 begins: /seo-search-engine-optimization/ rebuilt to the reference's VISUAL flow (user-directed)

- Governing instruction (user, 2026-11-22): "Take 1 page (services) from https://www.infidigit.com/ and clone it on https://rankintelligence.net/ same to same, then redesign it with our design and colors. Create related images to replace theirs. Keep sections headings in the center of section. Maintain each sections top-bottom paddings, pills style, below buttons as we have on our homepage." Batch of 10 named in advance: SEO, Technical SEO, On-Page SEO, Local SEO, E-commerce SEO, Enterprise SEO, Small Business SEO, Professional SEO, SEO Audit, SEO Penalty Recovery.
- Method: every reference page visually inventoried first (browser scroll-through, structure/headings only — no reference text, stats or testimonials copied). New builder pages_services3.py: shared v3 components (photo hero with breadcrumb/pill/partners/faces strips/+520% chip/Get-cited-in badge/stats band, clients marquee, benefits cards, challenges + why-us accordions, numbered process, growth prose/blocks, industries + solutions grids, quote, RI real location links, FAQ, Ask-AI band, imported homepage cs-h/testi-h sections and the real lead form). CSS3 enforces the user's standards: section headings centered, 72px section rhythm, homepage pill/button styles. All copy RI-original; all photos newly generated.
- Flagship flow (19 sections): hero (generated svc3-seo-hero.webp) -> clients -> benefits (6) -> awards band -> challenges (8) -> Our Work (cs-h) -> why-us (6) -> testimonials (testi-h) -> process (11) -> plans (4 tiers) -> growth (generated photo + checklist) -> industries -> solutions -> quote -> locations -> full package comparison table -> FAQ (8) -> Ask-AI -> lead form.
- Verified: balanced, 1 H1, zero dead links; pushed as head 044b0e3e; live byte-parity exact (3,295,163 bytes). Browser visual verification PASSED (hero photo full portrait, all sections in order, no overflow). Two headings the verifier read as left-aligned were proven CENTERED by pixel measurement — no fix needed.
- DEFECT FOUND during verification (pre-existing, NOT from this build): the header logo renders squeezed at 34x36px on the flagship page, /about/ AND the homepage (natural image 760x111) — a site-wide header fault; the same image renders correctly in the footer. Diagnosis in progress as its own pass.

### R-172 — 2026-11-22 — /technical-seo-services/ rebuilt v3

- Flow per its visual inventory (no plans/table on the reference page): hero (generated svc3-technical-hero.webp) -> clients -> benefits (6) -> challenges (8) -> why-us (6) -> Our Work -> process (9) -> testimonials -> growth prose -> industries -> solutions -> quote -> locations -> FAQ -> Ask-AI -> lead form. 16 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head bee526dd; live byte-parity exact (2,637,436 bytes).

### R-173 — 2026-11-22 — /on-page-seo-services/ rebuilt v3

- Flow: hero (generated svc3-onpage-hero.webp) -> clients -> benefits (6) -> challenges (10) -> Our Work -> why-us (6) -> testimonials -> process (10) -> growth prose -> industries -> solutions -> quote -> locations -> FAQ -> Ask-AI -> lead form. 16 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head 7fc2e004; live byte-parity exact (2,622,792 bytes).

### R-174 — 2026-11-22 — /local-seo/ rebuilt v3

- Flow: hero (generated svc3-local-hero.webp) -> clients -> benefits (6) -> awards band -> challenges (8) -> why-us (6) -> Our Work -> process (8) -> testimonials -> growth blocks (5 sub-blocks: Getting found / Getting chosen / Getting contacted / Where AI fits in / Tracking what matters) -> industries -> solutions -> quote -> locations -> FAQ -> Ask-AI -> lead form. 17 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head dea2cc82; live byte-parity exact (2,753,824 bytes).

### R-175 — 2026-11-22 — /e-commerce-seo/ rebuilt v3

- Flow (reference order followed, incl. Locations before Solutions and Industries after the quote): hero (generated svc3-ecom-hero.webp) -> clients -> benefits (6) -> challenges (7) -> Our Work -> testimonials -> why-us (6) -> process (8) -> plans (3 tiers + a "Specific needs?" consultation card) -> growth (generated photo; Shopify/Magento/WooCommerce/custom platforms) -> locations -> solutions -> quote -> industries -> package comparison table (RI 3-tier data) -> FAQ (8) -> Ask-AI -> lead form. 18 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head 9b62387f; live byte-parity exact (3,480,452 bytes).

### R-176 — 2026-11-22 — /enterprise-seo-services/ rebuilt v3

- Flow (no plans/table on the reference page): hero (generated svc3-enterprise-hero.webp) -> clients -> benefits (6) -> challenges (8) -> Our Work -> why-us (6) -> process (9) -> testimonials -> growth prose -> industries -> solutions -> quote -> locations -> FAQ -> Ask-AI -> lead form. 16 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head b97852c4; live byte-parity exact (2,667,185 bytes).

### R-177 — 2026-11-22 — /small-business-seo-services/ rebuilt v3

- Flow (reference order differs: why-us before cases, plans before testimonials): hero (generated svc3-smallbiz-hero.webp) -> clients -> benefits (6) -> challenges (8) -> why-us (6) -> Our Work -> process (8) -> plans (4 tiers; compare link to /seo-pricing-p1/ — this page has no table) -> testimonials -> growth blocks (3) -> industries -> solutions -> quote -> locations -> FAQ -> Ask-AI -> lead form. 17 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head a51316b4; live byte-parity exact (2,793,539 bytes).

### R-178 — 2026-11-22 — /professional-seo-services/ rebuilt v3

- The reference hero is a form-hero (email field); built with the standard RI photo hero instead (generated svc3-professional-hero.webp) — RI's full lead form closes the page, as on every v3 page. Disclosed adaptation.
- Flow: hero -> clients -> benefits (6) -> challenges (8) -> Our Work -> testimonials -> why-us (6) -> process (8) -> growth blocks (8 topic blocks: Voice Search, Featured Snippets, Evolving Trends, International SEO, Penalties, Local SEO, AI SEO, LLM SEO) -> industries -> solutions -> quote -> locations -> FAQ -> Ask-AI -> lead form. 16 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head a19be82e; live byte-parity exact (2,720,024 bytes).

### R-179 — 2026-11-22 — /seo-audit/ rebuilt v3

- Flow: hero (generated svc3-audit-hero.webp) -> clients -> benefits (6) -> challenges (8) -> why-us (6) -> Our Work -> single Standard plan card (RI facts only: full-website audit, strategy included, severity-rated findings + 90-day roadmap, walkthrough call, report in 5-10 business days — the reference's "45 days" NOT copied) -> process (8) -> testimonials -> deliverables blocks -> industries -> solutions -> quote -> locations -> full RI audit checklist (15 groups / 86 items) -> FAQ (8) -> Ask-AI -> lead form. 18 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head f90c0589; live byte-parity exact (2,749,010 bytes).

### R-180 — 2026-11-22 — /seo-penalty-recovery/ rebuilt v3 — batch of 10 COMPLETE

- Flow (reference order: cases before why-us, Locations before Solutions, Industries after quote): hero (generated svc3-penalty-hero.webp — analyst diagnosing a traffic drop) -> clients -> benefits (6 recovery-themed) -> challenges (8 quoted) -> Our Work -> testimonials -> why-us (6) -> process (8: diagnosis, audit, backlink cleanup, content, technical fixes, reconsideration, monitoring, prevention) -> growth prose -> locations -> solutions -> quote -> industries -> FAQ (6: RI set + manual-vs-algorithmic + rejected-reconsideration) -> Ask-AI -> lead form. 16 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head cd520a81; live byte-parity exact (2,574,727 bytes).
- Batch state: all 10 named service pages are now v3 (visual-flow) builds, live and byte-verified. 47 service pages remain on v2 (text-confirmed flows) for later batches on the user's direction. OPEN: the site-wide header-logo squeeze found at R-171 (34x36px render of a 760x111 image, homepage included) — diagnosis/fix is a separate pass.

### R-181 — 2026-11-22 — Header logo squeeze FIXED site-wide (homepage + all 96 hand-built pages)

- Defect (found at R-171, pre-existing since the mega menu landed): the header logo (natural 760x111) rendered crushed at 34x36px on every mega-menu page, homepage included; the footer logo rendered correctly.
- Diagnosis (browser measurement at 1919px + source inspection): header content needs ~1355px (logo 246 at 36px height + menu 878 + CTA 177 + gaps 52) but the wrap is 1140px — an overflow of ~215px. The logo was the only flex-shrinkable item in the row (CTA is flex:none, menu links are nowrap), so flex layout crushed it to absorb the entire overflow.
- Fix (appended override block in tpl-style.html and the homepage's own stylesheet): header wrap widened to 1380px (24px padding); .logo and the logo img set flex:none with the img at 32px height (~219px wide, matching the footer's 32px); menu gap 22->18px, toplink padding 10->9px, nav gap 26->20px; a compact set below 1340px (logo 25px, toplinks 13.5px/7px padding, tighter gaps, CTA padding 14px); the existing burger/mobile-nav rules extended from 900px up to 1200px so the row never has to crush anything.
- Scope: homepage edited directly; all 96 hand-built inner pages (12 core incl. /services/, 57 services v2+v3, 27 industries) rebuilt through their builders with the fixed shared stylesheet and pushed in 14 size-capped batches (~4.5MB each; an 8-file/8.6MB batch was rejected HTTP 413). The 141 generated pages carry the old simple header (text wordmark, no mega menu) and were not affected.
- Verified: homepage measured live in the browser — logo 219x32px, wordmark legible, header row on one line with no overlap or horizontal scrollbar, mega menu still opens on hover. Live byte-parity exact on samples from every builder family (about, seo-audit, content-writing-services, seo-content-writing-services, industries/seo-for-plumbing). Final head 66cbc98c.

### R-182 — 2026-11-22 — /content-marketing/ rebuilt v3 (services v3 batch 2, page 1 of 10)

- The reference page is a LANDING-style page, not the standard template: form hero (dark panel + form panel; their form embeds were broken) -> orange results ticker (4) -> case studies (3 cards) -> testimonials -> tabbed client grid (6 tabs) -> awards image band. No benefits/challenges/process/FAQ/plans.
- RI build: navy form hero with RI's REAL lead form imported into the right panel (heading "Get Your Free Content Marketing Plan"); left = breadcrumb, pill, H1, lede, CMO faces, 4-item checklist, 3 award badges. Orange ticker with 4 RI case results; 3 Content Marketing case cards + "Read all Case Studies" button; homepage testimonials; tabbed client grid from RI's 23 clients in 6 groups (All 23, Fintech 3, SaaS & Technology 8, E-commerce & Retail 4, Travel & Lifestyle 4, Health, Education & More 4), tab buttons rectangular 10px per the button standard; awards band; Ask-AI. 6 sections; scripts (0,3), no duplicate lead form.
- Verified: balanced, 1 H1, zero dead links; pushed as head 0a357ea4; live byte-parity exact (1,564,247 bytes).

### R-183 — 2026-11-22 — /content-marketing-services/ rebuilt v3

- Flow: centred form-hero pattern built RI-style (centred hero, buttons to the lead form — the reference's email field not replicated, per the professional-SEO precedent) -> clients -> benefits (6) -> awards band -> challenges (10) -> why-us (4) -> Our Work -> process -> testimonials -> growth (generated svc3-cms-growth.webp) -> industries -> solutions -> locations -> FAQ -> Ask-AI -> lead form. 16 sections.
- Fix within the step: the hero lede first used an undefined class (herolede); corrected to the real svclede class, rebuilt and re-pushed.
- Verified: balanced, 1 H1, zero dead links; final head a1e33522; live byte-parity exact (2,829,399 bytes).

### R-184 — 2026-11-22 — /content-writing-services/ rebuilt v3

- Flow: hero (generated svc3-cw-hero.webp) -> clients -> benefits (6) -> awards band -> challenges (8) -> why-us (6) -> Our Work -> process (4) -> testimonials -> plans (2 RI tiers, no prices) -> industries -> 2-package comparison table (3 groups / 14 rows, RI data) -> "What We Write" blocks (6) -> solutions -> quote -> locations -> FAQ (6) -> Ask-AI -> lead form. 19 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head d04a0b87; live byte-parity exact (2,721,303 bytes).

### R-185 — 2026-11-22 — /seo-content-writing-services/ rebuilt v3

- The reference page is a LEAN prose/accordion template (no plans/industries/solutions/locations/lead form; headings mostly left-aligned there — RI kept headings centred per the user's standing rule).
- Flow: hero (generated svc3-scw-hero.webp) -> prose intro -> 6 RI stat cards -> awards band -> definition prose -> why-specialist accordion (6) -> clients -> quote -> included accordion (6) -> 3 case cards + CTA -> why-choose accordion (5) -> 12-platform wordmark grid -> FAQ (5) -> Ask-AI -> lead form. 15 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head 8e0be4b2; live byte-parity exact (1,810,666 bytes).

### R-186 — 2026-11-22 — /ecommerce-content-writing-services/ rebuilt v3

- Flow: centred hero (RI pattern) -> clients -> benefits (6) -> awards band -> why-us accordion (5) beside a photo (generated svc3-ecw-why.webp) -> Our Work -> testimonials -> process (4) -> industries -> solutions -> locations -> FAQ (5) -> Ask-AI -> lead form. 14 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head bd891151; live byte-parity exact (2,721,316 bytes).

### R-187 — 2026-11-22 — /bfsi-content-writing-services/ rebuilt v3

- Flow: centred hero (RI pattern) -> clients -> benefits (6) -> awards band -> why-us accordion (4, BFSI/compliance-themed) beside a photo (generated svc3-bfsi-why.webp) -> Our Work -> process (4) -> testimonials -> growth (generated svc3-bfsi-growth.webp, portrait) -> industries -> solutions -> locations -> FAQ (6) -> Ask-AI -> lead form. 15 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head 9539d96d; live byte-parity exact (3,236,823 bytes).

### R-188 — 2026-11-22 — /link-building/ rebuilt v3

- Flow: centred hero (RI pattern) -> clients -> benefits (6) -> awards band -> challenges (8) -> why-us (6) -> Our Work -> process (4) -> testimonials -> growth (generated svc3-lb-growth.webp) -> industries -> solutions -> quote -> locations -> FAQ (6) -> Ask-AI -> lead form. 17 sections. No pricing on the reference page; none added.
- Verified: balanced, 1 H1, zero dead links; pushed as head e9be5e4f; live byte-parity exact (2,863,143 bytes).

### R-189 — 2026-11-22 — /blogger-outreach-services/ rebuilt v3

- Discovery: the reference site REDIRECTS /blogger-outreach-services/ to its /guest-posting-services/ page — one merged page serves both slugs there. RI keeps two distinct pages (its own SVC content differs per service); this page was built to that page's rendered flow.
- Flow: hero (generated svc3-bo-hero.webp) -> clients -> benefits (6) -> awards band -> challenges (8) -> why-us (5) -> Our Work -> process (4) -> testimonials -> growth (generated svc3-bo-growth.webp) -> industries -> solutions -> quote -> locations -> FAQ (5) -> Ask-AI -> lead form. 17 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head c0e41e68; live byte-parity exact (3,340,762 bytes; first parity check caught the deploy mid-propagation, re-check matched).

### R-190 — 2026-11-22 — /guest-posting-services/ rebuilt v3

- Built to the same reference page inventoried at R-189 (the reference serves this exact page for both slugs), with RI's distinct guest-posting content.
- Flow: hero (generated svc3-gp-hero.webp) -> clients -> benefits (6) -> awards band -> challenges (8) -> why-us (5) -> Our Work -> process (4) -> testimonials -> growth (generated svc3-gp-growth.webp) -> industries -> solutions -> quote -> locations -> FAQ (5) -> Ask-AI -> lead form. 17 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head 05522a13; live byte-parity exact (3,282,951 bytes).

### R-191 — 2026-11-22 — /digital-marketing-services/ rebuilt v3 — batch of 10 COMPLETE

- The reference page differs from the standard template: NO challenges accordion, NO standalone process section, NO industries grid — instead a 20-row framework accordion (14 channel entries + 6 process rows). RI build follows it: hero (generated svc3-dm-hero.webp) -> clients -> benefits (6) -> awards band -> Our Work -> why-us (6) -> testimonials -> framework accordion (16 rows: 12 RI channel entries + the page's 4 RI process steps) -> growth (generated svc3-dm-growth.webp) -> solutions -> quote -> locations -> FAQ (6) -> Ask-AI -> lead form. 15 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head 11ea4363; live byte-parity exact (3,311,001 bytes).
- Batch state: services v3 batch 2 (pages 11-20 of the list) is COMPLETE — Content Marketing, Content Marketing Services, Content Writing, SEO Content Writing, E-commerce Content Writing, BFSI Content Writing, Link Building, Blogger Outreach, Guest Posting, Digital Marketing. 20 of 57 service pages are now v3; 37 remain on v2 (list items 21-55; items 56/57 are the stale India dict entries converted to Pakistan at R-110) for later batches on the user's direction.

### R-192 — 2026-11-23 — /shopify-seo-services/ rebuilt v3

- Standard rich reference template, photo hero, no pricing. Flow: hero (generated svc3-shopify-hero.webp) -> clients -> benefits (6) -> awards band -> challenges (8, Shopify-themed) -> Our Work -> why-us (6) -> testimonials -> process (4) -> growth (generated svc3-shopify-growth.webp) -> industries -> solutions -> quote -> locations -> FAQ (6) -> Ask-AI -> lead form. 17 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head fa507bd0; live byte-parity exact (3,401,670 bytes).

### R-193 — 2026-11-23 — /wordpress-seo-services/ rebuilt v3

- Standard rich reference template, photo hero, no pricing. Flow: hero (generated svc3-wp-hero.webp) -> clients -> benefits (6) -> awards band -> challenges (8, WordPress-themed) -> Our Work -> why-us (6) -> testimonials -> process (4) -> growth (generated svc3-wp-growth.webp) -> industries -> solutions -> quote -> locations -> FAQ (6) -> Ask-AI -> lead form. 17 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head 5e327750; live byte-parity exact (3,194,843 bytes).

### R-194 — 2026-11-23 — /amazon-seo-services/ rebuilt v3

- Reference order differs: NO why-us section; locations before solutions, industries last. RI follows it: hero (generated svc3-amz-hero.webp) -> clients -> benefits (6) -> awards band -> challenges (8, Amazon-themed) -> Our Work -> testimonials -> process (4) -> growth (generated svc3-amz-growth.webp) -> locations -> solutions -> quote -> industries -> FAQ (6) -> Ask-AI -> lead form. 16 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head 87de40a6; live byte-parity exact (3,266,784 bytes).

### R-195 — 2026-11-23 — /seo-services-amazon/ rebuilt v3

- Discovery: the reference REDIRECTS /seo-services-amazon/ to its /amazon-seo-services/ page — one page serves both slugs there. RI keeps two distinct pages (the v2 deliberate split: listing SEO vs dual-channel brand growth); this page was built to the R-194-inventoried flow with dual-channel content.
- Flow: hero (generated svc3-amzg-hero.webp) -> clients -> benefits (6) -> awards band -> challenges (8, dual-channel-themed) -> Our Work -> testimonials -> process (4) -> growth (generated svc3-amzg-growth.webp) -> locations -> solutions -> quote -> industries -> FAQ (6) -> Ask-AI -> lead form. 16 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head 9f0a31a5; live byte-parity exact (3,286,245 bytes).

### R-196 — 2026-11-23 — /youtube-seo-services/ rebuilt v3

- Reference: centred FORM hero + stats band; process before why-us; FAQ only 4. RI build: centred hero (RI pattern) -> clients -> benefits (6) -> awards band -> challenges (8, YouTube-themed) -> Our Work -> process (4) -> why-us (6) -> growth (generated svc3-yt-growth.webp) -> testimonials -> industries -> solutions -> quote -> locations -> FAQ (4) -> Ask-AI -> lead form. 17 sections.
- Push incident: the first push was interrupted by a service restart; a live check showed the old v2 page still serving, so the push was retried and landed. Verified: balanced, 1 H1, zero dead links; pushed as head be61d7e5; live byte-parity exact (2,788,611 bytes).

### R-197 — 2026-11-23 — /mobile-seo-services/ rebuilt v3

- Standard rich reference template, photo hero, no pricing. Flow: hero (generated svc3-mob-hero.webp) -> clients -> benefits (6) -> awards band -> challenges (8, mobile-themed) -> Our Work -> why-us (6) -> testimonials -> process (4) -> growth (generated svc3-mob-growth.webp) -> industries -> solutions -> quote -> locations -> FAQ (6) -> Ask-AI -> lead form. 17 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head f687cb47; live byte-parity exact (3,221,100 bytes).

### R-198 — 2026-11-23 — /ai-seo-services/ rebuilt v3

- Reference: centred FORM hero + stats band, with a distinctive platforms carousel and 4 pricing tiers (no prices; its compare link anchors back to the plans block — no separate table). RI build: centred hero (RI pattern) -> clients -> benefits (6) -> awards band -> challenges (8, AI-search-themed) -> Our Work -> why-us (5) -> testimonials -> platforms grid (8 AI assistants as wordmark tiles) -> process (4) -> plans (4 RI tiers, no prices) -> growth (generated svc3-ai-growth.webp) -> industries -> solutions -> quote -> locations -> FAQ (6) -> Ask-AI -> lead form. 19 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head 601a13cc; live byte-parity exact (2,821,481 bytes).

### R-199 — 2026-11-23 — /llm-seo-services/ rebuilt v3

- The richest reference page in the batch: photo hero -> clients -> benefits (6) -> 5-model tools row -> cases -> challenges (8) -> testimonials -> 3-column comparison table (8 rows) -> key-elements accordion (6) -> TWO photo CTA bands -> process -> why-us (6) -> plans (4) -> sector prose -> industries -> solutions -> quote -> locations -> FAQ (7) -> lead form -> Ask-AI. RI build follows it, with the two photo CTA bands merged into the single imported homepage CTA band (disclosed adaptation): hero (generated svc3-llm-hero.webp) -> clients -> benefits (6) -> models row (5 wordmark tiles) -> Our Work -> challenges (8) -> testimonials -> comparison table (RI packages-table component: unmanaged vs managed model perception, 8 rows) -> key elements (6) -> CTA band (homepage component) -> process (4) -> why-us (6) -> plans (4 RI tiers) -> growth (generated svc3-llm-growth.webp) -> industries -> solutions -> quote -> locations -> FAQ (6) -> Ask-AI -> lead form. 21 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head 64f16b6f; live byte-parity exact (3,311,984 bytes).

### R-200 — 2026-11-23 — /saas-seo-services/ rebuilt v3

- Standard rich reference template with 4 pricing tiers (no prices, no table). Flow: hero (generated svc3-saas-hero.webp) -> clients -> benefits (6) -> awards band -> challenges (8, SaaS-themed) -> Our Work -> why-us (6) -> testimonials -> process (4) -> plans (4 RI tiers) -> growth (generated svc3-saas-growth.webp) -> industries -> solutions -> quote -> locations -> FAQ (5) -> Ask-AI -> lead form. 18 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head 3a7c2c1a; live byte-parity exact (3,203,011 bytes).

### R-201 — 2026-11-23 — /aso-app-store-optimization/ rebuilt v3 — batch of 10 COMPLETE

- Reference: centred FORM hero + stats band; TWO prose sections; a features accordion (8) between why-us and process; NO pricing, NO quote block, NO awards band. RI build follows it: centred hero (RI pattern) -> clients -> benefits (6) -> challenges (8, ASO-themed) -> Our Work -> intro prose -> testimonials -> growth (generated svc3-aso-growth.webp) -> why-us (6) -> features accordion (8) -> process (4) -> industries -> solutions -> locations -> FAQ (6) -> Ask-AI -> lead form. 17 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head 0894501e; live byte-parity exact (2,670,970 bytes).
- Batch state: services v3 batch 3 (pages 21-30 of the list) is COMPLETE — Shopify SEO, WordPress SEO, Amazon SEO, SEO Services for Amazon, YouTube SEO, Mobile SEO, AI SEO, LLM SEO, SaaS SEO, ASO. 30 of 57 service pages are now v3; 27 remain on v2 (list items 31-55) for later batches on the user's direction.

### R-202 — 2026-11-28 — /website-design-services/ rebuilt v3 — services v3 batch 4 starts

- Reference: centred FORM hero + stats band -> clients -> benefits (6) -> challenges (8) -> why-us (6) -> cases -> process -> testimonials -> growth prose -> industries -> solutions -> quote -> locations -> FAQ (7) -> lead form -> Ask-AI; NO pricing, NO awards band. (First inventory attempt hit a site-wide 403 in Environment 1; completed on Environment 2.) RI build: centred hero (RI pattern) -> clients -> benefits (6) -> challenges (8, design-themed) -> why-us (6) -> Our Work -> process (4) -> testimonials -> growth (generated svc3-wdesign-growth.webp) -> industries -> solutions -> quote -> locations -> FAQ (6) -> Ask-AI -> lead form. 16 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head 5f698e1a; live byte-parity exact (2,646,027 bytes).

### R-203 — 2026-11-28 — /website-design-packages/ rebuilt v3

- Reference: photo hero -> clients -> benefits (6) -> awards band -> plans (4 tiers, no prices) -> process -> why-us (6) -> growth prose -> tabbed cases -> testimonials -> second prose section -> industries -> solutions -> quote -> locations -> FAQ (4) -> lead form -> Ask-AI; NO challenges accordion. RI build follows it: hero (generated svc3-wpack-hero.webp) -> clients -> benefits (6) -> awards band -> plans (4 RI tiers: Launch / Growth / E-commerce / Custom) -> process (4) -> why-us (6) -> growth (generated svc3-wpack-growth.webp) -> Our Work -> testimonials -> tailored prose -> industries -> solutions -> quote -> locations -> FAQ (4) -> Ask-AI -> lead form. 18 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head d0205713; live byte-parity exact (3,309,469 bytes).

### R-204 — 2026-11-28 — /website-development-services/ rebuilt v3

- Reference: photo hero -> clients -> benefits (6) -> challenges (8) -> why-us (6) -> cases -> process -> testimonials -> growth split with 4 stacked sub-blocks -> industries -> solutions -> quote -> locations -> FAQ (6) -> lead form -> Ask-AI; NO pricing, NO awards band. RI build follows it: hero (generated svc3-wdev-hero.webp) -> clients -> benefits (6) -> challenges (8, dev-themed) -> why-us (6) -> Our Work -> process (4) -> testimonials -> growth as 4 stacked sub-blocks (speed / security / structure / maintainability) -> industries -> solutions -> quote -> locations -> FAQ (6) -> Ask-AI -> lead form. 16 sections.
- Push note: the first push was interrupted by a service restart; a live check showed the old v2 page (208,128 bytes), the push was retried and landed. Verified: balanced, 1 H1, zero dead links; final head 1b3aecc1; live byte-parity exact (2,714,497 bytes).

### R-205 — 2026-11-28 — /wordpress-development-services/ rebuilt v3

- Reference: photo hero -> clients -> benefits (6) -> awards band -> challenges (10) -> tabbed cases -> why-us (6) -> testimonials -> process -> growth prose -> industries -> solutions -> quote -> locations -> FAQ (8) -> lead form -> Ask-AI; no pricing. RI build follows it, including the 10-item challenges accordion (WordPress-themed): hero (generated svc3-wpdev-hero.webp) -> clients -> benefits (6) -> awards band -> challenges (10) -> Our Work -> why-us (6) -> testimonials -> process (4) -> growth (generated svc3-wpdev-growth.webp) -> industries -> solutions -> quote -> locations -> FAQ (6) -> Ask-AI -> lead form. 17 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head 77ca3bc2; live byte-parity exact (3,437,116 bytes).

### R-206 — 2026-11-28 — /woocommerce-development-services/ rebuilt v3

- Reference: photo hero -> clients -> benefits (6) -> awards band -> challenges (8) -> why-us (6) -> cases -> process -> testimonials -> growth prose -> industries -> solutions -> quote -> locations -> FAQ (5) -> lead form -> Ask-AI; no pricing. RI build follows it (why-us before cases, as on the reference): hero (generated svc3-woo-hero.webp) -> clients -> benefits (6) -> awards band -> challenges (8, store-themed) -> why-us (6) -> Our Work -> process (4) -> testimonials -> growth (generated svc3-woo-growth.webp) -> industries -> solutions -> quote -> locations -> FAQ (5) -> Ask-AI -> lead form. 17 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head 0059ca9c; live byte-parity exact (3,316,304 bytes).

### R-207 — 2026-11-28 — /shopify-development-services/ rebuilt v3

- Reference: photo hero -> clients -> benefits (6) -> awards band -> challenges (10, heading left-aligned there) -> tabbed cases -> process -> testimonials -> why-us (6) -> migration prose -> industries -> solutions -> quote -> locations -> FAQ (8) -> lead form -> Ask-AI; no pricing. RI build follows the flow with RI's centred headings: hero (generated svc3-shopdev-hero.webp) -> clients -> benefits (6) -> awards band -> challenges (8) -> Our Work -> process (4) -> testimonials -> why-us (6) -> growth (generated svc3-shopdev-growth.webp) -> industries -> solutions -> quote -> locations -> FAQ (6) -> Ask-AI -> lead form. 17 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head 42f047ac; live byte-parity exact (3,330,984 bytes).

### R-208 — 2026-11-28 — /magento-development-services/ rebuilt v3

- Reference: photo hero -> clients -> benefits (6) -> awards banner -> challenges (8) -> why-us (6) -> cases -> process -> testimonials -> growth prose -> industries -> solutions -> quote -> locations -> FAQ (7) -> lead form -> Ask-AI; no pricing. RI build follows it (why-us before cases, as on the reference): hero (generated svc3-mag-hero.webp) -> clients -> benefits (6) -> awards band -> challenges (8, catalogue-themed) -> why-us (6) -> Our Work -> process (4) -> testimonials -> growth (generated svc3-mag-growth.webp) -> industries -> solutions -> quote -> locations -> FAQ (6) -> Ask-AI -> lead form. 17 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head 21fcb8fd; live byte-parity exact (3,503,594 bytes).

### R-209 — 2026-11-28 — /webflow-development-services/ rebuilt v3

- Reference: photo hero -> clients -> benefits (6) -> awards band -> challenges (8) -> why-us (6) -> cases -> process -> testimonials -> growth prose -> industries -> solutions -> quote -> locations -> FAQ (6) -> lead form -> Ask-AI; no pricing. RI build follows it (why-us before cases, as on the reference): hero (generated svc3-wf-hero.webp) -> clients -> benefits (6) -> awards band -> challenges (8, build-themed) -> why-us (6) -> Our Work -> process (4) -> testimonials -> growth (generated svc3-wf-growth.webp) -> industries -> solutions -> quote -> locations -> FAQ (6) -> Ask-AI -> lead form. 17 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head b427cfd1; live byte-parity exact (3,385,718 bytes).

### R-210 — 2026-11-28 — /wix-development-services/ rebuilt v3

- Reference uses a DIFFERENT, leaner template (like /seo-content-writing-services/): illustration hero with rating badges -> left-aligned intro prose -> 6 stat cards -> 7-image awards row -> benefits accordion (7) -> additional-services accordion (5) -> static 18-logo grid -> single split testimonial -> process accordion -> 3 featured case cards -> technology accordion (6) -> FAQ (4) -> Ask-AI; NO industries/solutions/locations/pricing and no lead-form section in its flow (RI keeps its standard lead form at page end, as on R-185). RI build follows it: photo hero (generated svc3-wix-hero.webp) -> intro prose -> 6 RI stat cards -> awards band -> benefits accordion (6) -> more-services accordion (5) -> clients -> single quote -> process (4) -> 3 case cards + button -> platform accordion (6) -> FAQ (4) -> Ask-AI -> lead form. 14 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head 29a88784; live byte-parity exact (1,758,024 bytes).

### R-211 — 2026-11-28 — /ecommerce-development-services/ rebuilt v3 — batch of 10 COMPLETE

- Reference: photo hero -> clients -> benefits (6) -> awards band -> challenges (8) -> why-us (6) -> tabbed cases -> process -> testimonials -> growth prose -> industries -> solutions -> quote -> locations -> FAQ (9) -> lead form -> Ask-AI; no pricing. RI build follows it (why-us before cases, as on the reference): hero (generated svc3-ecdev-hero.webp) -> clients -> benefits (6) -> awards band -> challenges (8) -> why-us (6) -> Our Work -> process (4) -> testimonials -> growth (generated svc3-ecdev-growth.webp) -> industries -> solutions -> quote -> locations -> FAQ (6) -> Ask-AI -> lead form. 17 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head 6b85b6fa; live byte-parity exact (3,449,350 bytes).
- Batch state: services v3 batch 4 (pages 31-40 of the list) is COMPLETE — Website Design, Website Design Packages, Website Development, WordPress Development, WooCommerce Development, Shopify Development, Magento Development, Webflow Development, Wix Development, E-commerce Development. 40 of 57 service pages are now v3; 17 remain on v2 (list items 41-55) for later batches on the user's direction.

### R-212 — 2026-11-28 — /website-redesign-services/ rebuilt v3

- Reference: photo hero -> clients -> benefits (6) -> awards banner -> challenges (8) -> cases -> why-us (6) -> testimonials -> process -> plans (4 tiers, no prices) -> growth prose -> industries -> solutions -> quote -> locations -> FAQ (6) -> lead form -> Ask-AI. RI build follows it: hero (generated svc3-redesign-hero.webp) -> clients -> benefits (6) -> awards band -> challenges (8, redesign-themed) -> Our Work -> why-us (6) -> testimonials -> process (4) -> plans (4 RI tiers: Refresh / Redesign / Redesign + Replatform / Custom, no prices) -> growth (generated svc3-redesign-growth.webp) -> industries -> solutions -> quote -> locations -> FAQ (6) -> Ask-AI -> lead form. 18 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head c76df564; live byte-parity exact (3,314,574 bytes). First push was interrupted by a service restart; live check showed the old v2 page (208,358 bytes), push retried and landed.

### R-213 — 2026-11-28 — /website-speed-optimization-services/ rebuilt v3

- Reference: centred FORM hero + stats band -> logo grid -> benefits (6) -> awards band -> services accordion (4) -> tabbed cases -> tabbed testimonials -> why-it-matters accordion (4) -> industries carousel -> solutions (9 on ref) -> locations -> FAQ (6) -> lead form -> Ask-AI; NO pricing, NO standalone process section, NO quote block, NO growth prose. RI build follows it: centred hero (RI pattern, buttons to the lead form) -> clients -> benefits (6) -> awards band -> services accordion (SVC process 4 as rows) -> Our Work -> testimonials -> why-it-matters accordion (4) -> industries -> solutions -> locations -> FAQ (6) -> Ask-AI -> lead form. 14 sections. No images generated (centred hero, no growth section).
- Verified: balanced, 1 H1, zero dead links; pushed as head c1891fbd; live byte-parity exact (2,253,444 bytes).

### R-214 — 2026-11-28 — /core-web-vitals-services/ rebuilt v3

- Reference uses the LEAN template: photo hero -> 6 stat cards -> awards row (7) -> intro accordion (2) -> 18-logo grid -> services accordion (3) -> single testimonial -> prose with bullets -> 3 case cards -> standalone CTA band -> why-us accordion (4) -> 18-tile platforms grid -> FAQ (3) -> Ask-AI; NO pricing/process/industries/locations/lead-form section (RI keeps its standard lead form at page end, as on R-185/R-210). RI build follows it: hero (generated svc3-cwv-hero.webp) -> 6 RI stat cards -> awards band -> metrics accordion (3) -> clients -> services accordion (6 included) -> single quote -> growth (generated svc3-cwv-growth.webp) -> 3 case cards + CTA band -> why-us accordion (4) -> platforms grid (12 wordmark tiles) -> FAQ (4) -> Ask-AI -> lead form. 15 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head 5b7594c4; live byte-parity exact (2,288,363 bytes).

### R-215 — 2026-11-29 — /website-migration-services/ rebuilt v3

- Reference: photo hero -> clients -> benefits (6) -> challenges (8) -> awards band (between challenges and why-us on the ref) -> why-us (6) -> cases -> process -> testimonials -> growth prose -> industries -> solutions -> quote -> locations -> FAQ (6) -> lead form -> Ask-AI; no pricing. RI build follows it: hero (generated svc3-mig-hero.webp) -> clients -> benefits (6) -> challenges (8, migration-themed) -> awards band -> why-us (6) -> Our Work -> process (4) -> testimonials -> growth (generated svc3-mig-growth.webp) -> industries -> solutions -> quote -> locations -> FAQ (6) -> Ask-AI -> lead form. 17 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head 362f9953; live byte-parity exact (3,579,347 bytes). Push history: the first push attempt (2026-11-28 ~23:44 PST) expired at the approval gate (approval_expired — the card was not tapped in time, nothing was pushed); the user approved with "push it" on 2026-11-29 02:33 PST and the retry landed immediately.

### R-216 — 2026-11-29 — /shopify-migration-services/ rebuilt v3

- Reference uses the LEAN accordion-heavy template: photo hero -> intro prose -> 6 stat cards -> awards row (7) -> reasons accordion (4) -> 18-logo grid -> why-choose with single testimonial -> services accordion (5) -> 3 case cards + CTA -> process accordion (7) -> 18-tile platforms grid -> benefits accordion (4) -> challenges accordion (3) -> related-services bars (9) -> FAQ (4) -> Ask-AI; NO pricing/industries/locations/lead-form section (RI keeps its standard lead form at page end). RI build follows it: hero (generated svc3-shopmig-hero.webp) -> intro prose -> 6 RI stat cards -> awards band -> why-Shopify accordion (4) -> clients -> single quote -> what-we-do accordion (6) -> 3 case cards + button -> process accordion (4) -> platforms grid (8 source-platform tiles) -> benefits accordion (4) -> challenges accordion (3) -> FAQ (4) -> Ask-AI -> lead form. 16 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head 4695e5c4; live byte-parity exact (1,668,476 bytes).

### R-217 — 2026-11-29 — /ecommerce-migration-services/ rebuilt v3

- Reference: photo hero -> clients -> benefits (6) -> challenges (8) -> cases -> why-us (6) -> testimonials -> process -> growth prose -> industries -> solutions -> quote -> locations -> FAQ (5) -> lead form -> Ask-AI; NO pricing and NO standalone awards band (award logos appear only inside the hero on the ref). RI build follows it: hero (generated svc3-ecmig-hero.webp) -> clients -> benefits (6) -> challenges (8) -> Our Work -> why-us (6) -> testimonials -> process (4) -> growth (generated svc3-ecmig-growth.webp; deliverables as checklist) -> industries -> solutions -> quote -> locations -> FAQ (5) -> Ask-AI -> lead form. 16 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head 6ed2f0f0; live byte-parity exact (3,413,946 bytes).

### R-218 — 2026-11-29 — /website-maintenance-services/ rebuilt v3

- Reference: photo hero -> clients -> benefits (6) -> awards banner -> challenges (8) -> cases -> process -> why-us (6) -> testimonials -> growth (intro + 4 subsections) -> industries -> solutions -> quote -> locations -> FAQ (9 on ref) -> lead form -> Ask-AI; no pricing. RI build follows it: hero (generated svc3-maint-hero.webp) -> clients -> benefits (6) -> awards band -> challenges (8) -> Our Work -> process (4) -> why-us (6) -> testimonials -> growth blocks (4 sub-blocks + generated svc3-maint-growth.webp photo below) -> industries -> solutions -> quote -> locations -> FAQ (6) -> Ask-AI -> lead form. 17 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head d8226d66; live byte-parity exact (3,277,094 bytes).

### R-219 — 2026-11-29 — /logo-design-services/ rebuilt v3

- Reference uses the LEAN template: full-bleed photo hero (dark overlay, 3 checkmark bullets, rating badges) -> prose/about -> 6 stat cards -> 7-image awards row -> why-us accordion (6) -> 18-logo grid -> single split testimonial -> process accordion (7) -> 3 case cards -> standalone CTA row -> FAQ (5) -> lead form -> Ask-AI + stats band; NO pricing/industries/solutions/locations. RI build follows it: hero (generated svc3-logo-hero.webp) -> intro prose -> 6 RI stat cards -> awards band -> why-us accordion (6 included) -> clients -> single quote -> process accordion (4) -> 3 case cards -> CTA band (imported homepage component) -> FAQ (5) -> Ask-AI -> lead form. 13 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head 613fddd2; live byte-parity exact (1,739,054 bytes).

### R-220 — 2026-11-29 — /conversion-rate-optimization/ rebuilt v3

- Reference: photo hero -> clients -> benefits (6) -> awards banner -> challenges (8) -> why-us (6) -> cases -> process -> testimonials -> growth prose -> industries -> solutions -> quote -> locations -> FAQ (9 on ref) -> lead form -> Ask-AI; no pricing. RI build follows it: hero (generated svc3-cro-hero.webp) -> clients -> benefits (6) -> awards band -> challenges (8) -> why-us (6) -> Our Work -> process (4) -> testimonials -> growth (generated svc3-cro-growth.webp) -> industries -> solutions -> quote -> locations -> FAQ (6) -> Ask-AI -> lead form. 17 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head 6d3ff3a3; live byte-parity exact (3,360,798 bytes).

### R-221 — 2026-11-29 — /pay-per-click-ppc-services/ rebuilt v3 — batch of 10 COMPLETE

- Reference: photo hero -> clients -> benefits (6) -> awards photo band -> challenges (8) -> cases -> why-us (6) -> testimonials -> process -> growth prose -> industries -> solutions -> quote -> locations -> FAQ (7 on ref) -> lead form -> Ask-AI; no pricing. RI build follows it: hero (generated svc3-ppc-hero.webp) -> clients -> benefits (6) -> awards band -> challenges (8) -> Our Work -> why-us (6) -> testimonials -> process (4) -> growth (generated svc3-ppc-growth.webp) -> industries -> solutions -> quote -> locations -> FAQ (6) -> Ask-AI -> lead form. 17 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head 3cbfe1d9; live byte-parity exact (3,469,961 bytes). First push was interrupted by a service restart; live check showed the old v2 page (208,991 bytes), push retried and landed.
- Batch state: services v3 batch 5 (pages 41-50 of the list) is COMPLETE — Website Redesign, Website Speed Optimization, Core Web Vitals, Website Migration, Shopify Migration, E-commerce Migration, Website Maintenance, Logo Design, Conversion Rate Optimization, Pay-Per-Click (PPC). 50 of 57 service pages are now v3; 7 list entries remain — items 51-55 (seo-consultants, seo-contract-staffing and three more) plus items 56/57, which are stale (converted to the Pakistan pages in R-110).

### R-222 — 2026-11-29 — /seo-consultants/ rebuilt v3

- Reference: photo hero -> clients -> benefits (6) -> awards banner -> challenges (8) -> cases -> process -> testimonials -> why-us tabs (5) -> plans (4 tiers, no prices) -> growth prose -> industries -> solutions -> quote -> FULL comparison table (9 groups / 79 rows on the ref) -> locations -> FAQ (6) -> lead form -> Ask-AI. RI build follows it: hero (generated svc3-consult-hero.webp) -> clients -> benefits (6) -> awards band -> challenges (8) -> Our Work -> process (4) -> testimonials -> why-us accordion (5) -> plans (4 RI tiers: Advisory / Growth / Scale / Enterprise, no prices) -> growth (generated svc3-consult-growth.webp) -> industries -> solutions -> quote -> comparison table (existing RI v2 consulting table data: 4 tiers, 4 groups / 20 rows, id="plans-table") -> locations -> FAQ (8, existing RI set) -> Ask-AI -> lead form. 19 sections.
- Verified: balanced, 1 H1, zero dead links, plans-table anchor present; pushed as head ce61098c; live byte-parity exact (3,333,678 bytes). Build note: the comparison table is wrapped in the id="plans-table" section pattern used since the flagship (R-171) so the plans cards' compare link resolves — caught in verification before pushing.

### R-223 — 2026-11-29 — /seo-contract-staffing/ rebuilt v3

- Reference uses a BESPOKE template unlike any earlier page: full-bleed photo hero -> 6 stat cards -> awards row (7) -> logo band -> intro prose -> services card grid (6) -> why-us numbered list (6, all expanded) -> testimonial/case block -> staffing-model section (2 subheadings) -> 3 success-story cards -> testimonial block #2 (an exact DUPLICATE of block #1 on the ref) -> clauses prose (4 lettered items) -> testimonial block #3 -> prose (2 paras) -> platforms grid (18 tiles); NO FAQ, NO pricing, NO process, NO industries, NO locations, NO in-flow lead form. RI build follows it: hero (generated svc3-staffing-hero.webp) -> 6 RI stat cards -> awards band -> clients -> intro prose -> roles grid (6) -> why-us numbered steps (6) -> single quote -> staffing models (2 blocks: Embedded specialist / Project team) -> 3 case cards + button -> testimonials carousel (imported homepage component in place of the ref's duplicated block — no duplication in RI) -> terms blocks (4, from the SVC deliverables) -> single quote -> prose -> platforms grid (12 tool tiles) -> FAQ (RI's SVC set of 4) -> Ask-AI -> lead form. 18 sections. RI keeps its standard FAQ + lead form at page end, as on the other lean-template pages.
- Verified: balanced, 1 H1, zero dead links; pushed as head ad649009; live byte-parity exact (2,174,788 bytes).

### R-224 — 2026-11-29 — /hyper-local-seo-services/ rebuilt v3

- Reference uses a lean accordion-driven template: photo hero -> 6 stat cards -> awards band (7) -> intro accordion (3) -> logo band -> how-it-works accordion (3) -> single quote -> key-strategies accordion (3) -> 3 case cards + CTA -> why-it-matters-for-small-businesses accordion (3) -> platforms grid (18) -> FAQ (2) -> Ask-AI; NO pricing/process/industries/locations/lead-form section. RI build follows it (headings centred per the user's rule): hero (generated svc3-hyperlocal-hero.webp) -> 6 RI stat cards -> awards band -> intro accordion (3: SVC intro + 2 minis) -> clients -> process accordion (SVC 4) -> single quote -> strategies accordion (6 included) -> 3 case cards + button -> small-business accordion (3) -> platforms grid (12 local-platform tiles) -> FAQ (RI's SVC set of 4) -> Ask-AI -> lead form. 14 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head c6036d93; live byte-parity exact (1,765,041 bytes).

### R-225 — 2026-11-29 — /international-seo-services/ rebuilt v3

- Reference: photo hero -> clients -> benefits (6) -> awards banner -> challenges (8) -> why-us (6) -> testimonials -> process -> plans (4 tiers, no prices, compare link only — NO table on the page) -> growth prose -> industries -> solutions -> quote -> locations -> FAQ (7) -> lead form -> Ask-AI; notably NO case-studies section on the ref. RI build follows it, including the omission: hero (generated svc3-intl-hero.webp) -> clients -> benefits (6) -> awards band -> challenges (8) -> why-us (6) -> testimonials -> process (4) -> plans (4 RI tiers: First Market / Regional / Global / Enterprise, compare link to /seo-pricing-p1/) -> growth (generated svc3-intl-growth.webp) -> industries -> solutions -> quote -> locations -> FAQ (6) -> Ask-AI -> lead form. 17 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head cf8c45f2; live byte-parity exact (2,717,035 bytes).

### R-226 — 2026-11-29 — /seo-agency-for-manufacturing/ rebuilt v3 — SERVICES V3 COMPLETE

- Reference: photo hero -> clients -> benefits (6) -> awards band -> challenges (8) -> cases -> testimonials -> why-us (6) -> process -> growth prose -> locations -> solutions -> quote -> industries -> FAQ (4) -> lead form -> Ask-AI; no pricing. RI build follows it (locations before solutions, industries after quote, as on the reference): hero (generated svc3-mfg-hero.webp) -> clients -> benefits (6) -> awards band -> challenges (8, specification-themed) -> Our Work -> testimonials -> why-us (6) -> process (4) -> growth (generated svc3-mfg-growth.webp) -> locations -> solutions -> quote -> industries -> FAQ (4, SVC set) -> Ask-AI -> lead form. 17 sections.
- Verified: balanced, 1 H1, zero dead links; pushed as head db6bb612; live byte-parity exact (3,364,638 bytes).
- Batch state: services v3 batch 6 (pages 51-55 of the list) is COMPLETE — SEO Consultants, SEO Contract Staffing, Hyper-Local SEO, International SEO, SEO Agency for Manufacturing. With this batch, ALL 55 real service pages are now v3 (batches 1-6, R-171-R-226). The only list entries not rebuilt are items 56/57 (local-seo-india / seo-consulting-india), which are stale — those pages were converted to /local-seo-pakistan/ and /seo-consulting-pakistan/ in R-110. No pushes in this batch were interrupted; one build-time catch (R-222 plans-table anchor) was fixed before pushing.

### R-227 — 2026-11-29 — /local-seo-pakistan/ rebuilt v3 (Pakistan add-on batch, 1 of 2)
- Directed by the user (2026-11-29 05:28 PST) after the count was verified on request: the services list has 57 entries; 55 were rebuilt in batches 1-6 (R-171-R-226); entries 56/57 (local-seo-india / seo-consulting-india) had been converted to the Pakistan pages in R-110 and were still on the older build. The user directed both Pakistan pages be rebuilt to v3 as well.
- Reference flow confirmed VISUALLY in a rendered browser first (2026-11-29 05:29-05:30 PST) on the reference's /local-seo-india/ page: a lean/bespoke variant — photo hero (3 checkmark bullets, rating badges) -> 6 stat cards -> awards band (8) -> static client logo grid (18) -> intro prose (2 paras) -> featured case study split card -> 3 success-story cards + CTA -> benefits prose (1 para) -> why-us accordion (6) -> platforms logo grid (18) -> process accordion (9) -> ranking-factors prose + 7 bullets -> FAQ (5) -> Ask-AI band. No testimonials, plans, industries, solutions, locations or lead-form section on the reference.
- RI build (build_localpak3 in pages_services3.py, registered in PAGES; css=CSS3 + SCW_CSS, scripts=(0,2,3), lead=True): hero3 with RI's Pakistan H1/lede and a generated portrait (svc3-localpak-hero.webp, 429,912 B) -> stat6 with RI's own figures from the R-110 page (100+ brands / 50+ awards / 100+ professionals / 23 global clients / 18 case studies / 21 testimonials) -> awardband3 -> clients3 -> intro prose (RI's existing 2 paras) -> featured case card (1 Lead Generation case, centred) -> 3 success-story cards + button -> benefits prose (RI's local-lead-generation paragraph) -> why-us acc3 (RI's 6 items) -> platforms grid (12 Pakistan-relevant tiles: Google Business Profile, Google Maps, WhatsApp, Facebook, Instagram, YouTube, TikTok, Daraz, Foodpanda, Careem, OLX Pakistan, Zameen.com) -> process acc3 (RI's 6 steps) -> ranking-factors section (RI prose + 7 chk3 bullets) -> faq_block (RI's 7 FAQs) -> askai3. Headings centred per the user's rule; RI keeps its standard lead form, which the reference lacks (same disclosed adaptation as the other lean pages).
- Verified: balanced, 1 H1, zero dead links; 15 sections, 1,796,166 bytes. Pushed as head 44bdb3d6; live byte-parity exact (1,796,166 = 1,796,166).

### R-228 — 2026-11-29 — /seo-consulting-pakistan/ rebuilt v3 (Pakistan add-on batch, 2 of 2) — ALL 57 SERVICE PAGES NOW V3
- Reference flow confirmed VISUALLY in a rendered browser first (2026-11-29 05:32-05:34 PST) on the reference's /seo-consulting-india/ page: a bespoke consulting template — photo hero -> 6 stat cards -> awards band (7) -> logo grid (18) -> intro prose (2 paras) -> testimonial 1 -> 3 case cards + CTA -> testimonial 2 -> why-experts prose -> why-agency prose -> services accordion (9) -> process (7) -> testimonial 3 -> FAQ (7) -> Ask-AI band. No plans, industries, solutions, locations or lead-form section. RI's R-110 content matched the skeleton closely (9 scope items, 7 process steps, 7 FAQs).
- RI build (build_consultpak3 in pages_services3.py; css=CSS3 + SCW_CSS, scripts=(0,2,3), lead=True): hero3 with a generated portrait (svc3-consultpak-hero.webp, 451,494 B) -> stat6 -> awardband3 -> clients3 -> intro prose (RI's existing 2 paras) -> quote3 -> 3 case cards + button -> quote3 (a different testimonial) -> why-experts prose (1 new original paragraph) -> why-us prose (1 new original paragraph, tint) -> scope acc3 (RI's 9 items) -> process acc3 (RI's 7 steps, tint) -> quote3 (a third testimonial) -> faq_block (RI's 7 FAQs) -> askai3.
- Verified: balanced, 1 H1, zero dead links; 16 sections, 1,851,646 bytes. Pushed as head db336245; live byte-parity exact (1,851,646 = 1,851,646).
- Batch state: the Pakistan add-on batch (R-227-R-228) closes the last gap in the services programme — pages_services3.py now registers 57 PAGES and every service page on the site (the 55 batch pages plus the 2 Pakistan pages) is on the v3 build. The older Pakistan build functions remain in pages_services2.py but are superseded; do not rebuild the Pakistan slugs from pages_services2.

### R-229 — 2026-11-29 — /industries/ hub rebuilt v3 (industries batch 1, 1 of 10)
- Reference flow confirmed VISUALLY in a rendered browser first (2026-11-29 05:47-05:48 PST): the reference hub has only 3 sections — photo hero (left-aligned, 3 bullets, rating badges, no stats band) -> industry card grid (25 cards, 3 cols, no heading; card = photo top, title, short description, centered outline button) -> Ask-AI band + 2x2 stats.
- RI build (build_hub3 in the new pages_industries3.py; css=CSS3 + IND3_CSS, scripts=(0,2,3), lead=True): hero3 with a generated portrait (ind3-hero.webp, 431,108 B; H1 'Industries We Serve', RI lede) -> _sec with PILL('Industries') + centered H2 'Find your sector' + 26 hub cards (RI's names/slugs/lines from pages_industries.build_hub; 'Explore Industry SEO' .btn.outline centered) -> prose3 closing para -> askai3. Card photos: 5 generated 3x2 collage sheets (ind3-sheet-a..e.webp, 1920x1280) sliced with PIL into ind3-<industry>.webp (26 used, 725,412 B total; 4 spares unused).
- Verified: balanced, 1 H1, zero dead links; 5 sections, 26 hubcards, 1,890,617 bytes. Pushed as head d44841a1; live byte-parity exact (1,890,617 = 1,890,617).

### R-230 — 2026-11-29 — /industries/seo-for-educational/ rebuilt v3 (industries batch 1, 2 of 10)
- Reference flow confirmed VISUALLY first (2026-11-29 05:57-05:58 PST): the reference industry pages use a long-form ARTICLE/guide archetype — gradient hero (centered heading, breadcrumb bottom-left, no CTA/badges/stats) -> two-column layout with sticky 17-link table of contents + sticky sidebar lead-form card -> intro prose -> benefits prose (5 numbered subsections) -> tips prose -> component prose groups (on-page/technical/off-page, best practices) -> case-studies prose -> local/tools/measurement prose -> FAQ (4 items, 2x2 card grid) -> solutions grid (9) -> industries pill grid (12) -> Ask-AI + stats band. The TOC/sidebar form is site furniture and is NOT replicated; RI's standard lead form sits at page end.
- RI build (build_edu3; css=CSS3 + IND3_CSS, scripts=(0,2,3), lead=True): chero3 centered hero (H1 'SEO for Educational Websites', RI lede) -> prose3 intro (RI's 2 paras) -> blocks3 benefits (RI's 5) -> checklist (RI's priorities: Foundations 4 + Growth 4, imported checklist helper) -> blocks3 components (RI's 6) -> faq_block (RI's 6 FAQs) -> solutions3 -> industries3 -> askai3. No photos (the guide archetype has none in-body). RI content from pages_industries.build_educational.
- Verified: balanced, 1 H1, zero dead links; 10 sections, 344,777 bytes. Pushed as head 8e907bc1; live byte-parity exact (344,777 = 344,777).

### R-231 — 2026-11-29 — /seo-for-health-care/ rebuilt v3 (industries batch 1, 3 of 10)
- Reference flow confirmed VISUALLY first (2026-11-29 06:09-06:11 PST): DISCOVERY — the requested reference URL /seo-for-health-care/ REDIRECTS to /industries/seo-for-healthcare/; one merged page serves both healthcare slugs on the reference (same merged-page pattern as blogger-outreach and the Amazon pair), and it uses the STANDARD RICH MARKETING TEMPLATE: photo hero (2x2 stats card in the left column) -> logo marquee -> intro prose block (photo + 2-paras prose card) -> challenges Q&A accordion (8) -> case studies (4 cards) -> strategies accordion (10) -> testimonials slider -> growth prose (3 paras + photo) -> industries grid (16) -> solutions grid (12) -> single quote block -> locations (15) -> FAQ (7) -> lead form -> Ask-AI + repeated stats band. RI keeps two distinct pages: providers (this one, list item 3) and healthcare brands (list item 13, /industries/seo-for-healthcare/, batch 2) — item 13 is to be built to THIS SAME inventory with the brands content (pages_industries.build_healthcare_ind) when its turn comes.
- RI build (build_health3; css=CSS3 + IND3_CSS, scripts=(0,2,3), lead=True): hero3 (H1 'Healthcare SEO for Providers and Practices', RI lede, generated ind3-healthcare-hero.webp 384,142 B) -> clients3 -> growth3 intro (RI's 2 paras + 4 bullets + generated ind3-healthcare-growth.webp 434,282 B) -> acc3 challenges (8 NEW RI-original healthcare problem statements) -> section('cs-h') -> acc3 program (RI's 6 includes items) -> section('testi-h') -> prose3 (1 new original para) -> industries3 -> solutions3 -> quote3 -> locations3 -> faq_block (RI's 7 FAQs) -> askai3. RI content from pages_industries.build_health_care.
- Verified: balanced, 1 H1, zero dead links; 15 sections, 3,269,871 bytes. Pushed as head 1647b9f9; live byte-parity exact (3,269,871 = 3,269,871).

### R-232 — 2026-11-29 — /industries/seo-for-pest-control/ rebuilt v3 (industries batch 1, 4 of 10)
- Reference flow confirmed VISUALLY first (2026-11-29 06:33-06:36 PST): centered FORM hero (email field, avatar row, award logos, 4-item stats band) -> breadcrumb -> clients grid (14 logos) -> intro prose (image + 3-paras box) -> challenges accordion (6) -> awards photo band -> case studies (4) -> strategy accordion (10) -> tabbed testimonials -> solutions grid (9) -> summary prose (5 paras) -> industries carousel (10) -> locations grid (10) -> FAQ (4) -> lead form -> Ask-AI.
- RI build (build_pest3; css=CSS3 + IND3_CSS, scripts=(0,2,3), lead=True): chero3 (H1 'SEO for Pest Control Companies', RI lede) -> clients3 -> growth3 (RI's 2 intro paras + 4 bullets incl. RI's v2 hero bullets + generated ind3-pest-growth.webp 467,862 B) -> acc3 challenges (6 NEW RI-original) -> awardband3 -> section('cs-h') -> acc3 strategy (RI's 6 strategy items) -> section('testi-h') -> solutions3 -> prose3 (RI's closing para) -> industries3 -> locations3 -> faq_block (RI's 6 FAQs) -> askai3. RI content from pages_industries.build_pest_control.
- Verified: balanced, 1 H1, zero dead links; 15 sections, 2,881,199 bytes. Pushed as head 5289533d; live byte-parity exact (2,881,199 = 2,881,199).

### R-233 — 2026-11-29 — /industries/seo-for-fmcg/ rebuilt v3 (industries batch 1, 5 of 10)
- Reference flow confirmed VISUALLY first (2026-11-29 06:38-06:40 PST): photo hero (full-bleed background photo, left text, 3 bullets, rating badges) -> intro prose (2 paras) -> tactics (6 numbered stacked cards) -> trusted-by logo grid (18) -> testimonial block #1 -> featured case studies (3 cards + CTA) -> testimonial block #2 (the reference REPEATS block #1 verbatim — same duplication quirk as R-223 staffing; RI uses distinct testimonials) -> benefits grid (3 cards) -> testimonial block #3 -> closing prose (1 para) -> FAQ (6) -> solutions grid (9) -> platforms grid (12) -> industry links grid (12) -> Ask-AI + stats band. No in-flow lead form on the reference; RI keeps its standard one.
- RI build (build_fmcg3; css=CSS3 + SCW_CSS + IND3_CSS, scripts=(0,2,3), lead=True): hero3 (H1 'SEO for FMCG Brands', RI lede, generated ind3-fmcg-hero.webp 609,348 B) -> prose3 intro (RI's 2 paras) -> blocks3 tactics (RI's 6) -> clients3 -> quote3 -> 3 case cards (Vitamin Shoppe, Casper, Booking.com — the v2 page's own proof picks) + 'Read all Case Studies' button -> quote3 (distinct) -> benefits3 (RI's 3 payoff items) -> quote3 (third, distinct) -> prose3 closing -> faq_block (RI's 6 FAQs) -> solutions3 -> platgrid (12 tiles) -> industries3 -> askai3. RI content from pages_industries.build_fmcg.
- Push history: the first push was interrupted by a service restart (outcome checked live — not landed) and the retry's approval card expired untapped; the page was built and verified locally in the meantime and pushed on 2026-11-29 after the user's go-ahead, together with R-234-R-238 which were built ahead during the same wait.
- Verified: balanced, 1 H1, zero dead links; 16 sections, 1,957,037 bytes. Pushed as head 3fc41fab; live byte-parity exact (1,957,037 = 1,957,037).

### R-234 — 2026-11-29 — /industries/seo-for-fitness/ rebuilt v3 (industries batch 1, 6 of 10)
- Reference flow confirmed VISUALLY first (2026-11-29 07:13-07:14 PST): the GUIDE/ARTICLE archetype again (like R-230) — graphic/gradient centered hero (no photo, no form, no badges, no stats band) -> sticky TOC sidebar + sidebar lead form (site furniture, not replicated) -> intro prose -> importance prose (3 subsections) -> mid-article gradient lead-form CTA band -> on-page prose (3) -> off-page prose (2) -> technical prose (3, incl. a 5-item list) -> content-marketing prose (3) -> local prose (3) -> FAQ (6, 2-column cards) -> solutions grid (9) -> industries pill grid (12) -> Ask-AI + stats band.
- RI build (build_fitness3; css=CSS3 + IND3_CSS, scripts=(0,2,3), lead=True): chero3 (H1 'SEO for Fitness Businesses', RI lede) -> prose3 intro (RI's 2 paras) -> blocks3 on-page (RI's 3) -> section('cta-h') as the mid-article band -> blocks3 local & technical (RI's 3) -> blocks3 off-page & content (RI's 3) -> faq_block (RI's 6 FAQs) -> solutions3 -> industries3 -> askai3. No photos. RI content from pages_industries.build_fitness. Built ahead during the R-233 approval wait; pushed 2026-11-29 on the user's go-ahead.
- Verified: balanced, 1 H1, zero dead links; 11 sections, 405,366 bytes. Pushed as head c2f1a261; live byte-parity exact (405,366 = 405,366).

### R-235 — 2026-11-29 — /industries/seo-for-contractor/ rebuilt v3 (industries batch 1, 7 of 10)
- Reference flow confirmed VISUALLY first (2026-11-29 07:14-07:16 PST): the standard rich template — photo hero -> logo marquee -> intro prose blocks (photo + 4-paras prose box) -> challenges accordion (8) -> case studies (4) -> numbered process accordion (10) -> testimonials slider -> growth summary prose -> industries grid (16) -> solutions grid (12) -> single quote block -> locations (15) -> FAQ (5) -> lead form -> Ask-AI + repeated stats band. No pricing.
- RI build (build_contractor3; css=CSS3 + IND3_CSS, scripts=(0,2,3), lead=True): hero3 (H1 'SEO for Contractor Companies', RI lede, generated ind3-contractor-hero.webp 513,800 B) -> clients3 -> growth3 intro (2 new original paras + 4 bullets + generated ind3-contractor-growth.webp 485,686 B) -> acc3 challenges (8 NEW RI-original) -> section('cs-h') -> acc3 program (RI's 10 v2 paragraphs as accordion items, bold leads as titles) -> section('testi-h') -> prose3 closing (1 new original para) -> industries3 -> solutions3 -> quote3 -> locations3 -> faq_block (RI's 6 FAQs) -> askai3. RI content from pages_industries.build_contractor. Built ahead during the R-233 approval wait; pushed 2026-11-29 on the user's go-ahead.
- Verified: balanced, 1 H1, zero dead links; 15 sections, 3,513,962 bytes. Pushed as head ab0d3631; live byte-parity exact (3,513,962 = 3,513,962).

### R-236 — 2026-11-29 — /industries/seo-for-plumbing/ rebuilt v3 (industries batch 1, 8 of 10)
- Reference flow confirmed VISUALLY first (2026-11-29 07:17-07:18 PST): the standard rich template — photo hero + 4-stat band -> logo marquee -> intro prose (photo + 2 paras) -> challenges accordion (8) -> case studies (4) -> strategies numbered accordion (10) -> testimonials slider -> summary prose (scrollable pane + photo) -> industries grid (16) -> solutions grid (12) -> single quote block -> locations (15) -> FAQ (7) -> lead form -> Ask-AI.
- RI build (build_plumbing3; css=CSS3 + IND3_CSS, scripts=(0,2,3), lead=True): hero3 (H1 'SEO for Plumbing Companies', RI lede, generated ind3-plumbing-hero.webp 336,588 B) -> clients3 -> growth3 intro (2 new original paras + 4 bullets + generated ind3-plumbing-growth.webp 459,032 B) -> acc3 challenges (8 NEW RI-original) -> section('cs-h') -> acc3 strategy (RI's 9 v2 paragraphs as accordion items) -> section('testi-h') -> prose3 closing (1 new original para) -> industries3 -> solutions3 -> quote3 -> locations3 -> faq_block (RI's 6 FAQs) -> askai3. RI content from pages_industries.build_plumbing. Built ahead during the R-233 approval wait; pushed 2026-11-29 on the user's go-ahead.
- Verified: balanced, 1 H1, zero dead links; 15 sections, 3,240,743 bytes. Pushed as head 57703dd7; live byte-parity exact (3,240,743 = 3,240,743).

### R-237 — 2026-11-29 — /industries/seo-for-ecommerce/ rebuilt v3 (industries batch 1, 9 of 10)
- Reference flow confirmed VISUALLY first (2026-11-29 07:19-07:21 PST): the standard rich template PLUS pricing — photo hero + 4-stat band -> logo marquee -> intro prose (4 paras) -> challenges accordion (8) -> case studies (4) -> numbered process accordion (17) -> pricing plans (3 tiers, no prices, compare link) -> testimonials carousel -> summary prose + photo -> industries grid (16) -> solutions grid (12) -> single quote block -> locations (15) -> FAQ (6) -> lead form -> Ask-AI + repeated stats band.
- RI build (build_ecomind3; css=CSS3 + IND3_CSS, scripts=(0,2,3), lead=True): hero3 (H1 'SEO for E-commerce Businesses', RI lede, generated ind3-ecommerce-hero.webp 456,516 B) -> clients3 -> growth3 intro (RI's intro para + 4 bullets + generated ind3-ecommerce-growth.webp 555,874 B) -> acc3 challenges (8 NEW RI-original) -> section('cs-h') -> acc3 foundations & technical (RI's 7 stack items) -> plans3 (3 RI tiers: Foundation/Growth/Scale, no prices, compare -> /e-commerce-seo-pricing-p1/) -> section('testi-h') -> blocks3 growth layer (RI's 4) -> industries3 -> solutions3 -> quote3 -> locations3 -> faq_block (RI's 6 FAQs) -> askai3. RI content from pages_industries.build_ecommerce_ind. Built ahead during the R-233 approval wait; pushed 2026-11-29 on the user's go-ahead.
- Verified: balanced, 1 H1, zero dead links; 16 sections, 3,526,621 bytes. Pushed as head 3989d5b3; live byte-parity exact (3,526,621 = 3,526,621).

### R-238 — 2026-11-29 — /industries/seo-for-automotive/ rebuilt v3 (industries batch 1, 10 of 10) — INDUSTRIES BATCH 1 COMPLETE
- Reference flow confirmed VISUALLY first (2026-11-29 07:22-07:24 PST): the standard rich template — photo hero + 4-stat band -> logo marquee -> explainer prose (photo + 2 paras) -> challenges accordion (8) -> case studies (4) -> numbered strategies accordion (8) -> testimonials slider -> summary prose (scrollable card + tall photo) -> industries grid (16) -> solutions grid (12) -> single quote block -> locations (15) -> FAQ (5) -> lead form band -> Ask-AI + repeated stats band. No pricing.
- RI build (build_auto3; css=CSS3 + IND3_CSS, scripts=(0,2,3), lead=True): hero3 (H1 'SEO for Automotive Businesses', RI lede, generated ind3-automotive-hero.webp 367,680 B) -> clients3 -> growth3 intro (2 new original paras + 4 bullets + generated ind3-automotive-growth.webp 469,540 B) -> acc3 challenges (8 NEW RI-original) -> section('cs-h') -> acc3 strategy (RI's 7 v2 paragraphs as accordion items) -> section('testi-h') -> prose3 closing (1 new original para) -> industries3 -> solutions3 -> quote3 -> locations3 -> faq_block (RI's 5 FAQs) -> askai3. RI content from pages_industries.build_automotive. Built ahead during the R-233 approval wait; pushed 2026-11-29 on the user's go-ahead.
- Verified: balanced, 1 H1, zero dead links; 15 sections, 3,295,190 bytes. Pushed as head b66dc750; live byte-parity exact (3,295,190 = 3,295,190).
- Batch state: INDUSTRIES BATCH 1 COMPLETE — items 01-10 of the industries list (hub, Educational, Health Care, Pest Control, FMCG, Fitness, Contractor, Plumbing, E-commerce, Automotive) are now v3 in the new pages_industries3.py (10 PAGES registered). 17 industry pages remain on the v2 build: batch 2 (items 11-20: Real Estate, Travel, Healthcare — to be built to the R-231 inventory with the brands content, Dentist, B2B, Law Firm, Doctor, Restaurant, B2C, Cannabis) and batch 3 (items 21-27: Roofing, Fashion E-commerce, Insurance, Gaming, BFSI, Delivery Services, OTT), both awaiting the user's direction. WARNING: never rebuild the 10 v3 industry slugs from pages_industries.py — it would overwrite them with v2 builds.

### R-239 — 2026-11-29 — /industries/seo-for-real-estate/ rebuilt v3 (industries batch 2, 1 of 10)
- Reference flow confirmed VISUALLY first (2026-11-29 19:32-19:34 PST): the standard rich template PLUS 4-tier pricing plans (no prices, compare link, NO table) — photo hero -> logo marquee -> intro prose (photo + 2 paras) -> challenges accordion (6) -> case studies (4) -> numbered strategies accordion (8) -> plans (4 tiers) -> testimonials -> summary prose -> industries grid (16) -> solutions grid (12) -> single quote block -> locations (15) -> FAQ (4) -> lead form -> Ask-AI + repeated stats band.
- RI build (build_realestate3; css=CSS3 + IND3_CSS, scripts=(0,2,3), lead=True): hero3 (H1 'SEO for Real Estate Businesses', RI lede, generated ind3-realestate-hero.webp 461,342 B) -> clients3 -> growth3 intro (2 new original paras + 4 bullets + generated ind3-realestate-growth.webp 407,792 B) -> acc3 challenges (6 NEW RI-original) -> section('cs-h') -> acc3 knowledge (RI's 8 v2 Q&As verbatim) -> plans3 (4 RI tiers: Local Agent / Brokerage / Developer / Portal, no prices, compare -> /seo-pricing-p1/) -> section('testi-h') -> prose3 closing (1 new original para) -> industries3 -> solutions3 -> quote3 -> locations3 -> faq_block (4 NEW short FAQs) -> askai3. RI content from pages_industries.build_real_estate (Q&A-led in v2; no separate FAQs or intro paras existed).
- Verified: balanced, 1 H1, zero dead links; 16 sections, 3,339,021 bytes. Pushed as head 581fb672; live byte-parity exact (3,339,021 = 3,339,021).

### R-240 — 2026-11-29 — /industries/seo-for-travel-website/ rebuilt v3 (industries batch 2, 2 of 10)
- Reference flow confirmed VISUALLY first (2026-11-29 19:41-19:42 PST): the standard rich template, NO pricing — photo hero -> logo marquee -> prose intro block -> challenges accordion (8) -> case studies (4) -> numbered strategies accordion (10) -> testimonials carousel -> prose/growth summary -> industries grid (16) -> solutions grid (12) -> single quote block -> locations (15) -> FAQ (6) -> lead form -> Ask-AI band.
- RI build (build_travel3; css=CSS3 + IND3_CSS, scripts=(0,2,3), lead=True): hero3 (H1 'SEO for Travel Websites & Agencies', RI lede, generated ind3-travel-hero.webp 494,104 B) -> clients3 -> growth3 intro (2 new original paras + 4 bullets + generated ind3-travel-growth.webp 556,126 B) -> acc3 challenges (8 NEW RI-original) -> section('cs-h') -> acc3 knowledge (RI's 8 v2 Q&As verbatim) -> section('testi-h') -> prose3 closing (1 new original para) -> industries3 -> solutions3 -> quote3 -> locations3 -> faq_block (4 NEW short FAQs) -> askai3. RI content from pages_industries.build_travel.
- Verified: balanced, 1 H1, zero dead links; 15 sections, 3,568,964 bytes. Pushed as head e3bf32f7; live byte-parity exact (3,568,964 = 3,568,964).

### R-241 — 2026-11-29 — /industries/seo-for-healthcare/ rebuilt v3 (industries batch 2, 3 of 10)
- NO new inventory: built to the R-231 inventory, per the decision recorded there — the reference's /seo-for-health-care/ redirects to its merged /industries/seo-for-healthcare/ page, whose flow is the standard rich marketing template (photo hero -> logo marquee -> intro prose -> challenges accordion (8) -> case studies (4) -> strategies accordion (10) -> testimonials -> growth prose -> industries grid (16) -> solutions grid (12) -> single quote block -> locations (15) -> FAQ (7) -> lead form -> Ask-AI + repeated stats band). RI keeps two distinct pages: this one carries the brands/systems content, /seo-for-health-care/ (R-231) the practice-level content.
- RI build (build_healthbrand3; css=CSS3 + IND3_CSS, scripts=(0,2,3), lead=True): hero3 (H1 'SEO for Healthcare Brands & Hospital Systems', RI lede, generated ind3-healthbrand-hero.webp 486,842 B) -> clients3 -> growth3 intro (2 new original paras + 4 bullets + generated ind3-healthbrand-growth.webp 658,482 B) -> acc3 challenges (8 NEW RI-original, system-scale themed) -> section('cs-h') -> acc3 knowledge (RI's 8 v2 Q&As verbatim) -> section('testi-h') -> prose3 closing (1 new original para) -> industries3 -> solutions3 -> quote3 -> locations3 -> faq_block (4 NEW short FAQs) -> askai3. RI content from pages_industries.build_healthcare_ind.
- Verified: balanced, 1 H1, zero dead links; 15 sections, 3,698,094 bytes. Pushed as head 05561958; live byte-parity exact (3,698,094 = 3,698,094).

### R-242 — 2026-11-29 — /industries/seo-for-dentist/ rebuilt v3 (industries batch 2, 4 of 10)
- Reference flow confirmed VISUALLY first (2026-11-29 19:52-19:54 PST): a rich variant — photo hero -> logo marquee -> definition prose (photo) -> awards photo banner -> Q&A accordion (10; serves the objections role, no separate challenges/why-us) -> case studies (4) -> testimonials carousel -> numbered process accordion (12) -> pricing plans (4 tiers, no prices) -> summary prose (photo) -> industries grid (16) -> solutions grid (12) -> single quote block -> locations (15) -> FAQ (6) -> lead form -> Ask-AI + repeated stats ticker.
- RI build (build_dentist3; css=CSS3 + IND3_CSS, scripts=(0,2,3), lead=True): hero3 (H1 'SEO for Dentists & Dental Practices', RI lede, generated ind3-dentist-hero.webp 403,546 B) -> clients3 -> growth3 intro (RI's intro para + 1 new original para + 4 bullets + generated ind3-dentist-growth.webp 426,154 B) -> awardband3 -> acc3 foundations & trust (RI's 8 v2 stack items verbatim) -> section('cs-h') -> section('testi-h') -> acc3 frontier (RI's 3 v2 stack items) -> plans3 (4 RI tiers: Single Practice / Growing Practice / Multi-Location / Dental Group, compare -> /seo-pricing-p1/) -> prose3 closing (1 new original para) -> industries3 -> solutions3 -> quote3 -> locations3 -> faq_block (RI's 6 FAQs) -> askai3. RI content from pages_industries.build_dentist (prose/stack-led in v2).
- Verified: balanced, 1 H1, zero dead links; 17 sections, 3,386,917 bytes. Pushed as head 2db52260; live byte-parity exact (3,386,917 = 3,386,917).

### R-243 — 2026-11-29 — /industries/seo-for-b2b/ rebuilt v3 (industries batch 2, 5 of 10)
- Reference flow confirmed VISUALLY first (2026-11-29 19:56-19:58 PST): a rich variant — photo hero -> logo marquee -> intro prose block -> case studies (4) -> awards photo band -> Q&A accordion (6) -> testimonials carousel -> numbered process accordion (10) -> pricing plans (4 tiers, no prices, no table) -> summary prose block -> industries grid (16) -> solutions grid (12) -> single quote block -> locations (15) -> FAQ (7) -> lead form -> Ask-AI + repeated stats band. No challenges/why-us sections.
- RI build (build_b2b3; css=CSS3 + IND3_CSS, scripts=(0,2,3), lead=True): hero3 (H1 'SEO for B2B Companies', RI lede, generated ind3-b2b-hero.webp 391,702 B) -> clients3 -> growth3 intro (2 new original paras + 4 bullets + generated ind3-b2b-growth.webp 414,248 B) -> section('cs-h') -> awardband3 -> acc3 knowledge (RI's 8 v2 Q&As verbatim) -> section('testi-h') -> plans3 (4 RI tiers: Emerging / Growth / Scale / Enterprise, compare -> /seo-pricing-p1/) -> prose3 closing (1 new original para) -> industries3 -> solutions3 -> quote3 -> locations3 -> faq_block (4 NEW short FAQs) -> askai3. RI content from pages_industries.build_b2b.
- Verified: balanced, 1 H1, zero dead links; 16 sections, 3,356,455 bytes. Pushed as head 86e08b70; live byte-parity exact (3,356,455 = 3,356,455).

### R-244 — 2026-11-29 — /industries/seo-for-law-firm/ rebuilt v3 (industries batch 2, 6 of 10)
- Reference flow confirmed VISUALLY first (2026-11-29 20:00-20:02 PST): the standard rich template — photo hero -> logo marquee -> intro prose + benefits card -> challenges accordion (8) -> case studies (4) -> numbered process accordion (10) -> testimonials -> pricing plans (4 tiers, no prices) -> summary prose -> industries grid (16) -> solutions grid (12) -> single quote block -> locations (15) -> FAQ (7) -> lead form -> Ask-AI band.
- RI build (build_lawfirm3; css=CSS3 + IND3_CSS, scripts=(0,2,3), lead=True): hero3 (H1 'SEO for Law Firms', RI lede, generated ind3-lawfirm-hero.webp 383,482 B) -> clients3 -> growth3 intro (2 new original paras + 4 bullets + generated ind3-lawfirm-growth.webp 507,762 B) -> acc3 challenges (8 NEW RI-original) -> section('cs-h') -> acc3 knowledge (RI's 8 v2 prose paragraphs, bold leads as titles) -> section('testi-h') -> plans3 (4 RI tiers: Solo & Small Firm / Mid-Size Firm / Multi-Office Firm / Practice Group, compare -> /seo-pricing-p1/) -> prose3 closing (1 new original para) -> industries3 -> solutions3 -> quote3 -> locations3 -> faq_block (RI's 7 FAQs) -> askai3. RI content from pages_industries.build_law_firm (prose-led in v2).
- Verified: balanced, 1 H1, zero dead links; 16 sections, 3,361,594 bytes. Pushed as head eea02272; live byte-parity exact (3,361,594 = 3,361,594).

### R-245 — 2026-11-29 — /industries/seo-for-doctor/ rebuilt v3 (industries batch 2, 7 of 10)
- Reference flow confirmed VISUALLY first (2026-11-29 20:04-20:06 PST): the standard rich template, NO pricing — photo hero -> logo marquee -> intro prose (3 paras) -> challenges accordion (8) -> case studies (4) -> numbered strategies accordion (9) -> testimonials slider -> summary prose -> industries grid (16) -> solutions grid (12) -> single quote block -> locations (15) -> FAQ (8) -> lead form -> Ask-AI + repeated stats band.
- RI build (build_doctor3; css=CSS3 + IND3_CSS, scripts=(0,2,3), lead=True): hero3 (H1 'SEO for Doctors & Specialists', RI lede, generated ind3-doctor-hero.webp 429,442 B) -> clients3 -> growth3 intro (2 new original paras + 4 bullets + generated ind3-doctor-growth.webp 410,704 B) -> acc3 challenges (8 NEW RI-original) -> section('cs-h') -> acc3 knowledge (RI's 8 v2 prose paragraphs, bold leads as titles) -> section('testi-h') -> prose3 closing (1 new original para) -> industries3 -> solutions3 -> quote3 -> locations3 -> faq_block (RI's 7 FAQs) -> askai3. RI content from pages_industries.build_doctor (prose-led in v2).
- Verified: balanced, 1 H1, zero dead links; 15 sections, 3,292,566 bytes. Pushed as head 217b2783; live byte-parity exact (3,292,566 = 3,292,566).

### R-246 — 2026-11-29 — /industries/seo-for-restaurant/ rebuilt v3 (industries batch 2, 8 of 10)
- Reference flow confirmed VISUALLY first (2026-11-29 20:08-20:10 PST): the standard rich template — photo hero -> logo marquee -> intro section (photo + prose card) -> challenges accordion (8) -> case studies (4) -> numbered process accordion (8) -> pricing plans (4 tiers, no prices) -> testimonials -> summary prose (photo) -> industries grid (16) -> solutions grid (12) -> single quote block -> locations (15) -> FAQ (6) -> lead form -> Ask-AI band.
- RI build (build_restaurant3; css=CSS3 + IND3_CSS, scripts=(0,2,3), lead=True): hero3 (H1 'SEO for Restaurants', RI lede, generated ind3-restaurant-hero.webp 446,392 B) -> clients3 -> growth3 intro (2 new original paras + 4 bullets + generated ind3-restaurant-growth.webp 676,728 B) -> acc3 problems (RI's 8 v2 problem paragraphs verbatim, bold leads as titles) -> section('cs-h') -> plans3 (4 RI tiers: Independent / Growing Favourite / Multi-Location / Restaurant Group, compare -> /seo-pricing-p1/) -> section('testi-h') -> prose3 closing (1 new original para) -> industries3 -> solutions3 -> quote3 -> locations3 -> faq_block (RI's 6 FAQs) -> askai3. RI content from pages_industries.build_restaurant (prose-led in v2).
- Verified: balanced, 1 H1, zero dead links; 15 sections, 3,670,924 bytes. Pushed as head 13a3cd29; live byte-parity exact (3,670,924 = 3,670,924).

### R-247 — 2026-11-29 — /industries/seo-for-b2c/ rebuilt v3 (industries batch 2, 9 of 10)
- Reference flow confirmed VISUALLY first (2026-11-29 20:13-20:15 PST): the standard rich template, NO pricing — photo hero -> logo marquee -> intro prose block -> challenges accordion (8) -> case studies (4) -> numbered strategies accordion (8) -> testimonials slider -> summary prose section -> industries grid (16) -> solutions grid (12) -> single quote block -> locations (15) -> FAQ (6) -> lead form -> Ask-AI + repeated stats band.
- RI build (build_b2c3; css=CSS3 + IND3_CSS, scripts=(0,2,3), lead=True): hero3 (H1 'SEO for B2C Brands', RI lede, generated ind3-b2c-hero.webp 435,066 B) -> clients3 -> growth3 intro (2 new original paras + 4 bullets + generated ind3-b2c-growth.webp 688,210 B) -> acc3 challenges (8 NEW RI-original) -> section('cs-h') -> acc3 knowledge (RI's 8 v2 prose paragraphs, bold leads as titles) -> section('testi-h') -> prose3 closing (1 new original para) -> industries3 -> solutions3 -> quote3 -> locations3 -> faq_block (RI's 6 FAQs) -> askai3. RI content from pages_industries.build_b2c (prose-led in v2).
- Verified: balanced, 1 H1, zero dead links; 15 sections, 3,672,670 bytes. Pushed as head 2ed3dca2; live byte-parity exact (3,672,670 = 3,672,670).

### R-248 — 2026-11-29 — /industries/seo-for-cannabis/ rebuilt v3 (industries batch 2, 10 of 10) — INDUSTRIES BATCH 2 COMPLETE
- Reference flow confirmed VISUALLY first (2026-11-29 20:18-20:20 PST): a FORM hero (email capture) opening an otherwise standard rich template, NO pricing — form hero -> logo marquee -> prose blocks (photo) -> challenges accordion (6) -> awards band -> case studies (4) -> numbered process accordion (8) -> testimonials carousel -> prose/growth summary (photo) -> industries grid (16) -> solutions grid (12) -> single quote block -> locations (15) -> FAQ (4) -> lead form -> Ask-AI band. Per the standing RI pattern (cf. R-180), the reference's email-capture hero field is NOT replicated: the RI build uses the standard photo hero and the page closes with RI's real lead form.
- RI build (build_cannabis3; css=CSS3 + IND3_CSS, scripts=(0,2,3), lead=True): hero3 (H1 'SEO for Cannabis Brands & Dispensaries', RI lede, generated ind3-cannabis-hero.webp 562,554 B) -> clients3 -> growth3 intro (2 new original paras + 4 bullets + generated ind3-cannabis-growth.webp 604,904 B) -> acc3 challenges (6 NEW RI-original) -> awardband3 -> section('cs-h') -> acc3 knowledge (RI's 10 v2 prose paragraphs, bold leads as titles) -> section('testi-h') -> prose3 closing (1 new original para) -> industries3 -> solutions3 -> quote3 -> locations3 -> faq_block (4 NEW short FAQs; the v2 page had none) -> askai3. RI content from pages_industries.build_cannabis (prose-led in v2).
- Verified: balanced, 1 H1, zero dead links; 16 sections, 3,839,350 bytes. Pushed as head bff9afbe; live byte-parity exact (3,839,350 = 3,839,350).
- Batch state: INDUSTRIES BATCH 2 COMPLETE — items 11-20 of the industries list (Real Estate, Travel, Healthcare brands, Dentist, B2B, Law Firm, Doctor, Restaurant, B2C, Cannabis) are now v3; pages_industries3.py registers 21 PAGES (hub + 20). 20 of 27 industry pages are now v3. Remaining on the v2 build: batch 3 (items 21-27: Roofing, Fashion E-commerce, Insurance, Gaming, BFSI, Delivery Services, OTT), awaiting the user's direction. WARNING: never rebuild the 20 v3 industry slugs from pages_industries.py — it would overwrite them with v2 builds.

### R-249 — 2026-11-29 — /industries/seo-for-roofing/ rebuilt v3 (industries batch 3, 1 of 7)
- Reference flow confirmed VISUALLY first (2026-11-29 22:22-22:23 PST): the standard rich template, NO pricing — photo hero -> logo marquee -> intro prose block (photo + prose card) -> challenges accordion (8) -> case studies (4) -> numbered strategies accordion (9) -> testimonials slider -> summary prose section -> industries grid (16) -> solutions grid (12) -> single quote block -> locations (15) -> FAQ (5) -> lead form -> Ask-AI + stats band.
- RI build (build_roofing3; css=CSS3 + IND3_CSS, scripts=(0,2,3), lead=True): hero3 (H1 'SEO for Roofing Companies', RI lede, generated ind3-roofing-hero.webp 573,000 B) -> clients3 -> growth3 intro (2 new original paras + 4 bullets + generated ind3-roofing-growth.webp 828,888 B) -> acc3 challenges (8 NEW RI-original) -> section('cs-h') -> acc3 knowledge (RI's 8 v2 prose paragraphs, bold leads as titles) -> section('testi-h') -> prose3 closing (1 new original para) -> industries3 -> solutions3 -> quote3 -> locations3 -> faq_block (4 NEW short FAQs; the v2 page had none) -> askai3. RI content from pages_industries.build_roofing (prose-led in v2).
- Verified: balanced, 1 H1, zero dead links; 15 sections, 4,043,770 bytes. Pushed as head 73092442; live byte-parity exact (4,043,770 = 4,043,770).

### R-250 — 2026-11-29 — /industries/seo-for-fashion-ecommerce/ rebuilt v3 (industries batch 3, 2 of 7)
- Reference flow confirmed VISUALLY first (2026-11-29 22:26-22:28 PST): the standard rich template WITH 3-tier pricing plans (no prices shown, compare link, no table on the reference page) — photo hero -> logo marquee -> intro prose block -> challenges accordion (8) -> case studies (4) -> numbered strategies accordion (8) -> pricing plans (3) -> testimonials carousel -> summary prose section -> industries grid (16) -> solutions grid (12) -> single quote block -> locations (15) -> FAQ (6) -> lead form -> Ask-AI + stats band.
- RI build (build_fashion3; css=CSS3 + SCW_CSS + IND3_CSS, scripts=(0,2,3), lead=True): hero3 (H1 'SEO for Fashion E-commerce Brands', RI lede, generated ind3-fashion-hero.webp 405,412 B) -> clients3 -> growth3 intro (RI's v2 intro para + 1 new original para + 4 bullets + generated ind3-fashion-growth.webp 681,292 B) -> acc3 challenges (RI's 8 v2 challenge items verbatim) -> 3 retail case cards (Fabletics, Casper, Vitamin Shoppe) + secbtn -> acc3 approach (RI's 7 v2 approach items verbatim) -> plans3 (Boutique / Growth / Enterprise) -> RI's v2 packages_table (3 tiers, 3 groups x 3 rows) wrapped in the flagship id="plans-table" section pattern -> section('testi-h') -> prose3 closing (1 new original para) -> industries3 -> solutions3 -> quote3 -> locations3 -> faq_block (RI's 6 v2 Q&As) -> askai3. RI content from pages_industries.build_fashion (bespoke rich v2 page).
- Verified: balanced, 1 H1, zero dead links, id="plans-table" present; 17 sections, 3,043,157 bytes. Pushed as head fae40653; live byte-parity exact (3,043,157 = 3,043,157).

### R-251 — 2026-11-29 — /industries/seo-for-insurance/ rebuilt v3 (industries batch 3, 3 of 7)
- Reference flow confirmed VISUALLY first (2026-11-29 22:31-22:32 PST): the standard rich template, NO pricing — photo hero -> logo marquee -> intro prose block -> challenges accordion (8) -> case studies (4) -> numbered strategy accordion (8) -> testimonials slider -> summary prose section -> industries grid (16) -> solutions grid (12) -> single quote block -> locations (15) -> FAQ (6) -> lead form -> Ask-AI + closing stats band.
- RI build (build_insurance3; css=CSS3 + IND3_CSS, scripts=(0,2,3), lead=True): hero3 (H1 'SEO for Insurance Companies', RI lede, generated ind3-insurance-hero.webp 411,876 B) -> clients3 -> growth3 intro (2 new original paras + 4 bullets + generated ind3-insurance-growth.webp 487,510 B) -> acc3 challenges (8 NEW RI-original, compliance/journey themed) -> section('cs-h') -> acc3 knowledge (RI's 5 v2 prose paragraphs verbatim, titles assigned — the v2 prose had no bold leads) -> section('testi-h') -> prose3 closing (1 new original para) -> industries3 -> solutions3 -> quote3 -> locations3 -> faq_block (RI's 6 FAQs) -> askai3. RI content from pages_industries.build_insurance (prose-led in v2).
- Verified: balanced, 1 H1, zero dead links; 15 sections, 3,370,015 bytes. Pushed as head 7193fcc2; live byte-parity exact (3,370,015 = 3,370,015).

### R-252 — 2026-11-29 — /industries/seo-for-gaming/ rebuilt v3 (industries batch 3, 4 of 7)
- Reference flow confirmed VISUALLY first (2026-11-29 22:35-22:36 PST): the standard rich template, NO pricing — photo hero -> logo marquee -> intro prose block -> challenges accordion (8) -> case studies (4) -> numbered process accordion (8) -> testimonials carousel -> summary prose section -> industries grid (16) -> solutions grid (12) -> single quote block -> locations (15) -> FAQ (5) -> lead form -> Ask-AI + stats strip.
- RI build (build_gaming3; css=CSS3 + IND3_CSS, scripts=(0,2,3), lead=True): hero3 (H1 'SEO for Gaming Companies', RI lede, generated ind3-gaming-hero.webp 506,392 B) -> clients3 -> growth3 intro (2 new original paras + 4 bullets + generated ind3-gaming-growth.webp 681,636 B) -> acc3 challenges (8 NEW RI-original, player-language themed) -> section('cs-h') -> acc3 knowledge (RI's 8 v2 prose paragraphs verbatim, bold leads as titles) -> section('testi-h') -> prose3 closing (1 new original para) -> industries3 -> solutions3 -> quote3 -> locations3 -> faq_block (RI's 5 FAQs) -> askai3. RI content from pages_industries.build_gaming (prose-led in v2).
- Verified: balanced, 1 H1, zero dead links; 15 sections, 3,754,014 bytes. Pushed as head a2ddc826; live byte-parity exact (3,754,014 = 3,754,014).

### R-253 — 2026-11-29 — /industries/seo-for-bfsi/ rebuilt v3 (industries batch 3, 5 of 7)
- Reference flow confirmed VISUALLY first (2026-11-29 22:38-22:40 PST): the standard rich template WITH pricing plans (4 tiers on the reference, no table on the reference page) — photo hero -> logo marquee -> intro prose block -> challenges accordion (8) -> case studies (4) -> numbered strategy accordion (8) -> pricing plans -> testimonials carousel -> summary prose section -> industries grid (16) -> solutions grid (12) -> single quote block -> locations (15) -> FAQ (6) -> lead form -> Ask-AI + results strip.
- RI build (build_bfsi3; css=CSS3 + SCW_CSS + IND3_CSS, scripts=(0,2,3), lead=True): hero3 (H1 'SEO for BFSI Brands — Banking, Insurance & Fintech', RI lede, generated ind3-bfsi-hero.webp 431,150 B) -> clients3 -> growth3 intro (RI's v2 intro para + 1 new original para + 4 bullets + generated ind3-bfsi-growth.webp 486,966 B) -> acc3 challenges (RI's 8 v2 challenge items verbatim) -> 3 financial case cards (Current Bank, Monzo Bank, Adzuna) + secbtn -> acc3 approach (RI's 7 v2 approach items verbatim) -> plans3 (Institution / Growth / Enterprise) -> RI's v2 packages_table (3 tiers, 3 groups x 3 rows) wrapped in the flagship id="plans-table" section pattern -> section('testi-h') -> prose3 closing (1 new original para) -> industries3 -> solutions3 -> quote3 -> locations3 -> faq_block (RI's 6 FAQs) -> askai3. RI content from pages_industries.build_bfsi (bespoke rich v2 page).
- Push incident (disclosed): the first push attempt on 2026-11-29 timed out at the approval gate (approval_expired, ~30 min untapped) — the action was NOT performed; the user was told the same turn and R-254/R-255 were built locally during the wait. On the user's "push it" (2026-11-29 23:33 PST) the push was retried and landed.
- Verified: balanced, 1 H1, zero dead links, id="plans-table" present; 17 sections, 2,794,174 bytes. Pushed as head b9955169; live byte-parity exact (2,794,174 = 2,794,174).

### R-254 — 2026-11-29 — /industries/seo-for-delivery-services/ rebuilt v3 (industries batch 3, 6 of 7)
- Reference flow confirmed VISUALLY first (2026-11-29 23:11-23:13 PST): a LEANER article-style variant — photo hero (3 checkmark bullets, rating badges) -> prose article intro -> numbered accordion (5 items) -> results band (6 stat cards) -> logo grid (18) -> testimonial block -> case studies (3 cards) -> testimonial block again (the reference repeats one testimonial and adds a second person) -> conclusion prose -> solutions grid (9) -> platforms grid (18) -> industries grid (12) -> Ask-AI + results ticker. NO FAQ section, NO locations list and NO lead-form section on the reference page; per the standing RI pattern the build keeps lead=True so the page closes with RI's real lead form. RI uses two DISTINCT testimonials (Lisa Patrick, Kayla Ruth) where the reference repeats one.
- RI build (build_delivery3; css=CSS3 + SCW_CSS + IND3_CSS, scripts=(0,2,3), lead=True): hero3 (H1 'SEO for Delivery Services', RI lede, generated ind3-delivery-hero.webp 532,576 B) -> prose3 intro (RI's v2 intro para + 1 new original para folding in the v2 hero bullets) -> acc3 key steps (RI's 6 v2 step items verbatim) -> stat6 results band (6 RI grounded figures) -> clients3 -> quote3 (Lisa Patrick) -> 3 demand-led case cards (Instacart, Adzuna, Casper) + secbtn -> quote3 (Kayla Ruth) -> prose3 conclusion (RI's v2 closing para verbatim) -> solutions3 -> platgrid (18 delivery/discovery platforms) -> industries3 -> askai3. RI content from pages_industries.build_delivery. Built locally during the R-253 approval wait; pushed after the user's "push it".
- Verified: balanced, 1 H1, zero dead links; 14 sections, 1,857,669 bytes. Pushed as head e6572e4a; live byte-parity exact (1,857,669 = 1,857,669).

### R-255 — 2026-11-29 — /industries/seo-for-ott/ rebuilt v3 (industries batch 3, 7 of 7) — INDUSTRIES BATCH 3 COMPLETE; INDUSTRIES V3 PROGRAMME COMPLETE
- Reference flow confirmed VISUALLY first (2026-11-29 23:14-23:15 PST): the same leaner article-style variant as Delivery, plus an awards row inside the results area — photo hero (3 checkmark bullets, rating badges) -> intro prose (2 paras) -> numbered accordion (8 items) -> results band (6 stat cards) -> awards row (7 badges) -> client-logo strip -> testimonial block -> featured case studies (3 cards) -> testimonial blocks (2 entries; the reference repeats one person) -> closing prose -> solutions grid (9) -> platforms grid (18) -> industry-links grid (12) -> Ask-AI band. NO FAQ, NO locations, NO lead-form section on the reference; RI build keeps lead=True per the standing pattern and uses two DISTINCT testimonials (Adrien Velter, Lucy Fragh).
- RI build (build_ott3; css=CSS3 + SCW_CSS + IND3_CSS, scripts=(0,2,3), lead=True): hero3 (H1 'SEO for OTT Platforms', RI lede, generated ind3-ott-hero.webp 528,932 B) -> prose3 intro (RI's v2 intro para + 1 new original para folding in the v2 hero bullets) -> acc3 key components (RI's 7 v2 component items verbatim) -> stat6 results band -> awardband3 -> clients3 -> quote3 (Adrien Velter) -> 3 content-led case cards (Setapp, Adobe, BYJU'S) + secbtn -> quote3 (Lucy Fragh) -> prose3 conclusion (RI's v2 closing para verbatim) -> solutions3 -> platgrid (18 streaming/discovery platforms) -> industries3 -> askai3. RI content from pages_industries.build_ott. Built locally during the R-253 approval wait; pushed after the user's "push it".
- Verified: balanced, 1 H1, zero dead links; 15 sections, 1,930,238 bytes. Pushed as head 37d38c96; live byte-parity exact (1,930,238 = 1,930,238).
- Batch state: INDUSTRIES BATCH 3 COMPLETE — items 21-27 of the industries list (Roofing, Fashion E-commerce, Insurance, Gaming, BFSI, Delivery Services, OTT) are now v3. INDUSTRIES V3 PROGRAMME COMPLETE: all 27 of 27 industry pages are v3; pages_industries3.py registers 28 PAGES (the 27 list entries — hub included — plus the root-level /seo-for-health-care/ slug). WARNING: never rebuild ANY industry slug from pages_industries.py — it would overwrite v3 builds with v2 builds. Remaining old-template surface on the site: the 141 generated pages (Locations 35, Pricing 15, Tools 23, case-study indexes 59, resources/legal remainder) still carry the old simple header/template.

### R-256 — 2026-11-30 — /location/usa-virginia-seo/ rebuilt to v3 (Locations programme opens; user's named order: state page first)
- User direction (2026-11-30 07:01 PST): "Take 1 page (locations) from https://www.infidigit.com/ and clone it on https://rankintelligence.net/ same to same, then redesign it with our design and colors. Create related images to replace theirs. Keep sections headings and pills in the center of section. Maintain each sections top-bottom paddings, pills style, below buttons as we have on our homepage." Named order for this pass: Virginia (state page) → /location/usa-local-seo/ → /location/usa-seo-services/.
- Count correction (verified 2026-11-30 before building): the manifest holds 32 location slugs — 29 US city pages + 1 state page (Virginia) + 2 hubs — not the "Locations 35" figure carried in earlier entries; 35 was the original audit count and does not reconcile with the manifest. 32 is the verified number going forward. (generate.py's LOCATIONS list additionally includes 3 root slugs — seo-agency-usa, seo-consulting-usa, seo-services-usa — outside the location/ tree.)
- Reference inventory (browser, rendered scroll-through): https://www.infidigit.com/location/usa-virginia-seo/ REDIRECTS to the sister domain https://www.infidigit.us/locations/virginia-seo-company/ — RICH location template, 19 sections: form+photo hero + 4-stat band -> logo marquee -> benefits grid (6) -> case carousel -> graphic CTA band -> features accordion (10) -> video testimonials -> dark CTA band -> why-us tabs (6) -> pricing plans (4 tiers, no prices) -> graphic CTA band -> industries grid -> solutions grid -> single quote -> prose/growth + photo -> locations list -> contact/map block -> FAQ (8) -> lead form. No Ask-AI band in the body.
- New builder pages_locations3.py (imports from pages_services3/pages_industries3 pattern) with a local lhero3() — hero3's exact markup with the breadcrumb's middle segment pointing at /location/usa-seo-services/ instead of /services/. RI flow (17 sections): lhero3 photo hero (generated portrait: businesswoman in a Northern Virginia office) -> clients3 -> benefits3 (6 Virginia benefits) -> section('cs-h') -> section('cta-h') -> acc3 program (10 items) -> section('testi-h') -> acc3 why-us (6) -> plans3 (4 tiers, compare='/local-seo-pricing-p1/') -> industries3 -> solutions3 -> quote3 -> growth3 (generated Richmond skyline photo; market-by-market Virginia prose: NoVA tech corridor, Richmond, Hampton Roads, Charlottesville/Roanoke/Valley) -> locations3 -> faq_block (8 new RI-original Virginia FAQs) -> askai3 -> lead=True.
- Disclosures (RI pattern, disclosed here and to the user): (1) the reference hero's email-capture field NOT replicated — RI pattern is buttons -> lead form at page end (precedents R-180, R-248); (2) the reference's three graphic CTA bands merged into the single imported homepage CTA band (precedent R-192); (3) the reference's contact/map block SKIPPED — RI has no Virginia office or address and none was invented; (4) content never claims a physical Virginia presence — one FAQ answers the office question honestly (remote team, dedicated PM; offices Orlando + Islamabad).
- Verified: balanced, 1 H1, zero dead links; 17 sections, 3,759,424 bytes. Pushed as head 726e0618; live byte-parity exact (3,759,424 = 3,759,424).

### R-257 — 2026-11-30 — /location/usa-local-seo/ rebuilt to v3 (Locations, hub 1 of 2)
- Reference inventory (browser, rendered scroll-through): https://www.infidigit.com/location/usa-local-seo/ REDIRECTS to the sister domain's local-SEO service page https://www.infidigit.us/services/local-seo/ — 23 sections: photo hero + stats band -> logo marquee -> benefits grid (6) -> case carousel -> awards CTA band -> challenges grid (8) -> process accordion (8) -> video testimonials -> CTA band -> why-us tabs (5) -> pricing teaser (single investment card, NO tiers/table) -> industries grid -> platforms logo strip -> solutions grid -> quote -> prose/growth + photo -> CTA band -> AI-tools strip -> quote (2nd) -> locations list (26 city links) + contact/map block -> FAQ (9 unique of 10 rows) -> lead form -> Ask-AI band.
- RI flow (21 sections, css=CSS3 + SCW_CSS for the platforms grid): lhero3 (generated portrait: US small-business owner on a main street) -> clients3 -> benefits3 (6 USA local benefits) -> section('cs-h') -> awardband3 -> acc3 challenges (8 new) -> acc3 process (8 steps) -> section('testi-h') -> section('cta-h') -> acc3 why-us (5) -> pricing teaser section (prose + secbtn to /local-seo-pricing-p1/; NO investment-range figure — RI has none on record, none invented) -> industries3 -> platgrid (12 local-discovery platforms) -> solutions3 -> quote3 -> growth3 (generated US-map team photo) -> quote3 (2nd, distinct) -> locations3 -> faq_block (8 new USA local FAQs) -> askai3 -> lead=True.
- Disclosures: the reference's repeat CTA band and AI-tools logo strip are not duplicated (the imported CTA band and askai3 cover those positions once each); the contact/map block under the locations list skipped (no address invented; RI offices live in the footer).
- Verified: balanced, 1 H1, zero dead links; 21 sections, 3,803,351 bytes. Pushed as head aece28c5; live byte-parity exact (3,803,351 = 3,803,351).

### R-258 — 2026-11-30 — /location/usa-seo-services/ rebuilt to v3 (Locations, hub 2 of 2; first 3 of 32 location pages now v3)
- Reference inventory (browser, rendered scroll-through): https://www.infidigit.com/location/usa-seo-services/ REDIRECTS to the sister domain's main SEO service page https://www.infidigit.us/services/seo/ — 24 sections, same flow family as R-257: photo hero + stats band -> logo marquee -> benefits grid (6) -> case carousel (5 slides) -> awards CTA band -> challenges accordion (8) -> process steps (8) -> video testimonials -> prose CTA band -> why-us tabs (5) -> pricing teaser (no table) -> industries grid -> platforms marquee -> solutions grid -> quote -> prose/growth + photo -> CTA band -> AI-tools article section -> quote (2nd) -> locations list (26 links) -> contact + map block -> FAQ (10) -> lead form -> Ask-AI band.
- RI flow (22 sections, css=CSS3 + SCW_CSS): lhero3 (generated portrait: marketing director presenting growth charts) -> clients3 -> benefits3 (6 national-SEO benefits) -> section('cs-h') -> awardband3 -> acc3 challenges (8 new) -> acc3 process (8 steps) -> section('testi-h') -> section('cta-h') -> acc3 why-us (5; states Orlando US office, programs in all 50 states) -> pricing teaser (secbtn to /seo-pricing-p1/) -> industries3 -> platgrid (12 discovery platforms incl. ChatGPT/Perplexity/Gemini) -> solutions3 -> quote3 -> growth3 (generated Chicago skyline photo) -> prose3 AI-search article (links RI's /ai-seo-services/ and /llm-seo-services/) -> quote3 (2nd, distinct) -> locations3 -> faq_block (8 new USA SEO FAQs) -> askai3 -> lead=True.
- Disclosures: repeat CTA band not duplicated; contact/map block skipped (no address invented). Process note: the first push attempt was interrupted by a service restart; live state was checked first (old 5,460-byte page still live — the push had NOT landed), then the push was retried and landed.
- Verified: balanced, 1 H1, zero dead links; 22 sections, 3,966,994 bytes. Pushed as head 7dd33a6b; live byte-parity exact (3,966,994 = 3,966,994).
- Locations state: 3 of 32 location pages now v3 (Virginia + the 2 hubs). Remaining on the generated template: the 29 US city pages (location/usa-<city>-seo) and the 3 root location slugs (seo-agency-usa, seo-consulting-usa, seo-services-usa). pages_locations3.py registers 3 PAGES; never rebuild these slugs from build/generate.py.

### R-259 — 2026-11-30 — /location/usa-seattle-seo/ rebuilt to v3 (Locations batch 1, city 1 of 10)
- Reference inventory (browser, rendered scroll-through): https://www.infidigit.com/location/usa-seattle-seo/ REDIRECTS to https://www.infidigit.us/locations/seattle-seo-company/ — 20 sections, the rich location template (form+photo hero + 4-stat band -> logo marquee -> benefits 6 -> case carousel 7 -> CTA bands -> program accordion 10 -> video testimonials 3 -> why-us tabs 6 -> pricing 4 tiers, no prices -> sector band -> industries 12 -> solutions 12 -> quote -> prose/growth -> locations 26 + contact/map -> FAQ 6 -> lead form; no challenges accordion, no Ask-AI in body).
- RI flow (17 sections, established city pattern in the new pages_locations3.py): lhero3 (generated portrait: businesswoman, Space Needle through window) -> clients3 -> benefits3 (6 Seattle benefits) -> section('cs-h') -> section('cta-h') -> acc3 program (10, city-adapted) -> section('testi-h') -> acc3 why-us (6) -> plans3 (4 tiers: Local Starter / Local Growth / Multi-Location / Metro Leader, compare='/local-seo-pricing-p1/') -> sector spotlight band -> industries3 -> solutions3 -> quote3 -> growth3 (generated skyline + Space Needle + Mt Rainier photo) -> locations3 -> faq_block (6 Seattle FAQs) -> askai3 -> lead=True.
- Content angles: tech city; Eastside (Bellevue/Redmond/Kirkland) as a distinct market; neighbourhoods (Ballard, Capitol Hill, Fremont, Queen Anne, West Seattle); UW/healthcare; maritime. Standing disclosures apply (see R-256): hero email field not replicated; reference CTA bands merged into the single imported CTA band; contact/map block skipped (no Seattle office invented); no local-presence claim — one FAQ answers the office question honestly.
- Verified: balanced, 1 H1, zero dead links; 17 sections, 3,806,032 bytes. Pushed as head d29c75af; live byte-parity confirmed on RE-CHECK after ~60s — the first check at +45s still showed the old 5,521-byte page mid-propagation.

### R-260 — 2026-11-30 — /location/usa-miami-seo/ rebuilt to v3 (Locations batch 1, city 2 of 10)
- Reference inventory: redirects to https://www.infidigit.us/locations/miami-seo-company/ — 18 sections, same template; FAQ 8; sector band ecommerce.
- RI flow (18 sections, city pattern): lhero3 (generated portrait: Latina businesswoman, Biscayne Bay view) -> clients3 -> benefits3 (6) -> cs-h -> cta-h -> acc3 program (10) -> testi-h -> acc3 why-us (6) -> plans3 (4 tiers) -> hospitality spotlight band (secbtn -> /industries/seo-for-travel-website/) -> industries3 -> solutions3 -> quote3 -> growth3 (generated skyline across Biscayne Bay) -> locations3 -> faq_block (8 Miami FAQs) -> askai3.
- Content angles: BILINGUAL market — keyword maps, pages and reviews in English AND Spanish; visitor demand researched in advance; neighbourhoods (Brickell, Wynwood, Coral Gables, Miami Beach, Doral, Aventura, Hialeah). Spotlight adaptation: the reference's ecommerce band position kept, focus adapted to Miami's signature hospitality sector (precedent for adapting the sector band to the city's signature sector). FAQs include a Spanish-language SEO FAQ. Standing disclosures apply.
- Verified: balanced, 1 H1, zero dead links; 18 sections, 4,001,890 bytes. Pushed as head ab23a748; live byte-parity exact on first check.

### R-261 — 2026-11-30 — /location/usa-houston-seo/ rebuilt to v3 (Locations batch 1, city 3 of 10)
- Reference inventory: redirects to https://www.infidigit.us/locations/houston-seo-company/ — 19 sections, same template; FAQ 5; sector band ecommerce. REFERENCE DEFECTS noted (NOT replicated): its solutions-grid heading named a different US city, and its contact card listed an address in a different state — templating errors on their side.
- RI flow (18 sections, city pattern): lhero3 (generated portrait: businessman, downtown skyline) -> clients3 -> benefits3 (6) -> cs-h -> cta-h -> acc3 program (10) -> testi-h -> acc3 why-us (6) -> plans3 (4 tiers) -> healthcare spotlight band (secbtn -> /industries/seo-for-healthcare/) -> industries3 -> solutions3 -> quote3 -> growth3 (generated downtown skyline at golden hour) -> locations3 -> faq_block (6 Houston FAQs) -> askai3.
- Content angles: no-zoning sprawl; suburbs as separate markets (Katy, Sugar Land, The Woodlands, Pearland, Pasadena, Cypress, Kingwood, Spring); Energy Corridor; Texas Medical Center; port. Spotlight adapted to the healthcare sector (Texas Medical Center). Standing disclosures apply.
- Verified: balanced, 1 H1, zero dead links; 18 sections, 4,136,272 bytes. Pushed as head 0a3ad0c6; live byte-parity confirmed on RE-CHECK after ~75s (first check caught the deploy mid-propagation).

### R-262 — 2026-11-30 — /location/usa-indianapolis-seo/ rebuilt to v3 (Locations batch 1, city 4 of 10)
- Reference inventory: redirects to https://www.infidigit.us/locations/indianapolis-seo-company/ — 18 sections, same template; FAQ 9; sector band ecommerce.
- RI flow (18 sections, city pattern): lhero3 (generated portrait: businesswoman, Monument Circle view) -> clients3 -> benefits3 (6) -> cs-h -> cta-h -> acc3 program (10) -> testi-h -> acc3 why-us (6) -> plans3 (4 tiers) -> ecommerce spotlight band (fulfilment-hub angle; secbtn -> /industries/seo-for-ecommerce/) -> industries3 -> solutions3 -> quote3 -> growth3 (generated skyline across White River) -> locations3 -> faq_block (8 Indianapolis FAQs) -> askai3.
- Content angles: "Crossroads of America" logistics; life sciences/pharma anchor; events (Indy 500, conventions); suburbs (Carmel, Fishers, Noblesville, Greenwood, Zionsville, Avon, Brownsburg, Plainfield); Broad Ripple/Mass Ave. Standing disclosures apply.
- Verified: balanced, 1 H1, zero dead links; 18 sections, 3,851,017 bytes. Pushed as head 79000143; live byte-parity exact on first check.

### R-263 — 2026-11-30 — /location/usa-denver-seo/ rebuilt to v3 (Locations batch 1, city 5 of 10)
- Reference inventory: redirects to https://www.infidigit.us/locations/denver-seo-company/ — 18 sections, same template; FAQ 6; sector band ecommerce.
- RI flow (18 sections, city pattern): lhero3 (generated portrait: businessman, Rockies view) -> clients3 -> benefits3 (6) -> cs-h -> cta-h -> acc3 program (10) -> testi-h -> acc3 why-us (6) -> plans3 (4 tiers) -> ecommerce spotlight band (outdoor-industry hometown angle; secbtn -> /industries/seo-for-ecommerce/) -> industries3 -> solutions3 -> quote3 -> growth3 (generated skyline with snow-capped Rockies) -> locations3 -> faq_block (6 Denver FAQs) -> askai3.
- Content angles: Front Range growth/newcomers; neighbourhoods (LoDo, RiNo, Cherry Creek, Highlands); suburbs (Aurora, Lakewood, Arvada, Westminster, Centennial, Littleton); Boulder corridor; outdoor economy; aerospace/healthcare. Standing disclosures apply.
- Verified: balanced, 1 H1, zero dead links; 18 sections, 4,005,378 bytes. Pushed as head 14059806; live byte-parity exact on first check.

### R-264 — 2026-11-30 — /location/usa-austin-seo/ rebuilt to v3 (Locations batch 1, city 6 of 10)
- Reference inventory: redirects to https://www.infidigit.us/locations/austin-seo-company/ — 18 sections, same template; FAQ 7; reference process accordion has 9 items (RI kept its standard 10-item program accordion); sector band ecommerce.
- RI flow (18 sections, city pattern): lhero3 (generated portrait: businesswoman, downtown skyline) -> clients3 -> benefits3 (6) -> cs-h -> cta-h -> acc3 program (10) -> testi-h -> acc3 why-us (6) -> plans3 (4 tiers) -> ecommerce spotlight band (consumer brands/DTC angle; secbtn -> /industries/seo-for-ecommerce/) -> industries3 -> solutions3 -> quote3 -> growth3 (generated skyline across Lady Bird Lake) -> locations3 -> faq_block (7 Austin FAQs, incl. a SaaS FAQ) -> askai3.
- Content angles: "Silicon Hills" tech (downtown + Domain poles); state capital; UT Austin; events (SXSW, ACL, F1); suburbs (Round Rock, Cedar Park, Pflugerville, Georgetown, Leander, San Marcos); local-business culture. Standing disclosures apply.
- Verified: balanced, 1 H1, zero dead links; 18 sections, 3,969,524 bytes. Pushed as head fc7c1dfc; live byte-parity exact on first check.

### R-265 — 2026-11-30 — /location/usa-phoenix-seo/ rebuilt to v3 (Locations batch 1, city 7 of 10)
- Reference inventory: redirects to https://www.infidigit.us/locations/phoenix-seo-company/ — 20 sections, same template; FAQ 8; sector band ecommerce.
- RI flow (18 sections, city pattern): lhero3 (generated portrait: businessman, Camelback Mountain view) -> clients3 -> benefits3 (6) -> cs-h -> cta-h -> acc3 program (10) -> testi-h -> acc3 why-us (6) -> plans3 (4 tiers) -> ecommerce spotlight band (West Valley fulfilment economy angle; secbtn -> /industries/seo-for-ecommerce/) -> industries3 -> solutions3 -> quote3 -> growth3 (generated downtown skyline at sunset, desert foreground) -> locations3 -> faq_block (8 Phoenix FAQs, incl. snowbird/seasonal and home-services FAQs) -> askai3.
- Content angles: Valley of the Sun as a constellation of cities (Scottsdale, Tempe, Mesa, Chandler, Gilbert, Glendale, Peoria, Surprise, Goodyear, Avondale); semiconductor corridor; seasonality (snowbirds, spring training, summer home-services surge). Standing disclosures apply. Note: at 4,386,438 bytes the file is close to the ~4.5 MB push cap — watch image sizes on later city pages.
- Verified: balanced, 1 H1, zero dead links; 18 sections, 4,386,438 bytes. Pushed as head 4632dd7b; live byte-parity exact on first check.

### R-266 — 2026-11-30 — /location/usa-jacksonville-seo/ rebuilt to v3 (Locations batch 1, city 8 of 10)
- Reference inventory: redirects to https://www.infidigit.us/locations/jacksonville-seo-company/ — 18 sections, same template; FAQ 7; sector band ecommerce.
- RI flow (18 sections, city pattern): lhero3 (generated portrait: businesswoman, St Johns River view) -> clients3 -> benefits3 (6) -> cs-h -> cta-h -> acc3 program (10) -> testi-h -> acc3 why-us (6) -> plans3 (4 tiers) -> ecommerce spotlight band (port/logistics angle; secbtn -> /industries/seo-for-ecommerce/) -> industries3 -> solutions3 -> quote3 -> growth3 (generated skyline across the St Johns River at dusk) -> locations3 -> faq_block (7 Jacksonville FAQs) -> askai3.
- Content angles: largest city by land area in the contiguous US (consolidated city-county); port/logistics (JAXPORT); finance & insurance; healthcare; naval presence; areas (Downtown, Riverside, San Marco, Southside, the Beaches, Orange Park, Mandarin, St. Johns County growth); the river splits the city into genuinely separate local markets. Standing disclosures apply.
- Verified: balanced, 1 H1, zero dead links; 18 sections, 3,535,681 bytes. Pushed as head 93b1e7e1; live byte-parity exact on first check.

### R-267 — 2026-11-30 — /location/usa-minneapolis-seo/ rebuilt to v3 (Locations batch 1, city 9 of 10)
- Reference inventory: redirects to https://www.infidigit.us/locations/minneapolis-seo-company/ — 18 sections, same template; FAQ 10 (RI wrote 9); sector band ecommerce.
- RI flow (18 sections, city pattern): lhero3 (generated portrait: businesswoman, Mississippi River view) -> clients3 -> benefits3 (6) -> cs-h -> cta-h -> acc3 program (10) -> testi-h -> acc3 why-us (6) -> plans3 (4 tiers) -> ecommerce spotlight band (Twin Cities retail-capital angle; secbtn -> /industries/seo-for-ecommerce/) -> industries3 -> solutions3 -> quote3 -> growth3 (generated skyline across the Mississippi River with Stone Arch Bridge) -> locations3 -> faq_block (9 Minneapolis FAQs, incl. St. Paul twin-market, winter seasonality and B2B headquarters FAQs) -> askai3.
- Content angles: Twin Cities as twin markets (Minneapolis + St. Paul structured separately); Fortune 500 density (retail, health insurance, medical devices, food); suburbs (Bloomington, Edina, Eden Prairie, Plymouth, Maple Grove, Woodbury, Eagan); winter seasonality. Standing disclosures apply.
- Verified: balanced, 1 H1, zero dead links; 18 sections, 3,896,613 bytes. Pushed as head 1dbb8de5; live byte-parity exact on first check.

### R-268 — 2026-11-30 — /location/usa-charlotte-seo/ rebuilt to v3 (Locations batch 1, city 10 of 10 — BATCH COMPLETE)
- Reference inventory: redirects to https://www.infidigit.us/locations/charlotte-seo-company/ — 20 sections, same template; FAQ 10 (RI wrote 8); sector band ecommerce. The reference's contact/map band showed an address that is not in Charlotte — another of their templating errors; RI skips that block per the standing disclosure.
- RI flow (18 sections, city pattern): lhero3 (generated portrait: businessman, Uptown skyline) -> clients3 -> benefits3 (6) -> cs-h -> cta-h -> acc3 program (10) -> testi-h -> acc3 why-us (6) -> plans3 (4 tiers) -> finance spotlight band (secbtn -> /industries/seo-for-bfsi/) -> industries3 -> solutions3 -> quote3 -> growth3 (generated Uptown skyline at dusk) -> locations3 -> faq_block (8 Charlotte FAQs) -> askai3.
- Content angles: second-largest US banking centre (bank HQs, fintech, energy); fast-growing metro; neighbourhoods/suburbs (SouthPark, Ballantyne, University City, NoDa, Huntersville, Lake Norman, Concord, Matthews, Fort Mill SC across the state line); motorsports economy. Spotlight adapted to the city's signature finance sector (same adaptation precedent as R-260/R-261). Standing disclosures apply.
- Verified: balanced, 1 H1, zero dead links; 18 sections, 3,662,352 bytes. Pushed as head 0c761072; live byte-parity exact on first check.
- LOCATIONS BATCH 1 COMPLETE: 13 of 32 location pages now v3 (Virginia + 2 hubs + 10 cities: Seattle, Miami, Houston, Indianapolis, Denver, Austin, Phoenix, Jacksonville, Minneapolis, Charlotte). pages_locations3.py registers 13 PAGES. Remaining on the generated template: 19 city pages (cleveland, louisville, cincinnati, san-diego, arlington, new-orleans, portland, philadelphia, tampa, los-angeles, boston, dallas, chicago, las-vegas, atlanta, orlando, baltimore, san-antonio, newyork — in generate.py USA_CITIES order) and the 3 root location slugs (seo-agency-usa, seo-consulting-usa, seo-services-usa). Never rebuild the 13 v3 slugs from build/generate.py.

### R-269 — 2026-11-30 — /location/usa-cleveland-seo/ rebuilt to v3 (Locations batch 2, city 11 of 29)
- Reference inventory: redirects to https://www.infidigit.us/locations/cleveland-seo-company/ — 18 sections, same template; FAQ 9 (RI wrote 8); sector band ecommerce. Defects: the only street address/map on the reference page are for a different city/state — RI skips that block per the standing disclosure.
- RI flow (18 sections, city pattern): lhero3 (generated portrait: businesswoman, Lake Erie skyline view) -> clients3 -> benefits3 (6) -> cs-h -> cta-h -> acc3 program (10) -> testi-h -> acc3 why-us (6) -> plans3 (4 tiers) -> healthcare spotlight band (adapted to the city's signature sector; secbtn -> /industries/seo-for-healthcare/) -> industries3 -> solutions3 -> quote3 -> growth3 (generated downtown skyline across the Cuyahoga River at dusk) -> locations3 -> faq_block (8 Cleveland FAQs) -> askai3.
- Content angles: eds-and-meds economy (world-famous hospital system, University Circle); east side / west side split across the Cuyahoga; neighbourhoods (Ohio City, Tremont, University Circle, Little Italy); suburbs (Lakewood, Westlake, Beachwood, Mentor, Strongsville). Standing disclosures apply.
- Push incident: the first push attempt was interrupted by a service restart; a live check showed the old 5,543-byte generated page still live (the push had NOT landed), the push was retried and landed.
- Verified: balanced, 1 H1, zero dead links; 18 sections, 3,946,029 bytes. Pushed as head fb32dfe0; live byte-parity exact.

### R-270 — 2026-11-30 — /location/usa-louisville-seo/ rebuilt to v3 (Locations batch 2, city 12 of 29)
- Reference inventory: redirects to https://www.infidigit.us/locations/louisville-seo-company/ — 18 sections, same template; FAQ 6; sector band ecommerce. Defects: contact address/map point to a city in Delaware and the footer address to a third city (New York) — RI skips that block per the standing disclosure.
- RI flow (18 sections, city pattern): lhero3 (generated portrait: businessman, Ohio River bridges view) -> clients3 -> benefits3 (6) -> cs-h -> cta-h -> acc3 program (10) -> testi-h -> acc3 why-us (6) -> plans3 (4 tiers) -> ecommerce spotlight band (global-logistics angle — air-freight crossroads; secbtn -> /industries/seo-for-ecommerce/) -> industries3 -> solutions3 -> quote3 -> growth3 (generated skyline across the Ohio River at dusk) -> locations3 -> faq_block (6 Louisville FAQs) -> askai3.
- Content angles: global logistics hub (air-cargo + river + rail + interstates); healthcare (Humana, hospital systems); bourbon + Derby tourism; two-state metro incl. Southern Indiana (Jeffersonville, New Albany, Clarksville); neighbourhoods (Highlands, NuLu, St. Matthews, Germantown). Standing disclosures apply.
- Verified: balanced, 1 H1, zero dead links; 18 sections, 3,647,004 bytes. Pushed as head 47825602; live byte-parity exact on first check.

### R-271 — 2026-11-30 — /location/usa-cincinnati-seo/ rebuilt to v3 (Locations batch 2, city 13 of 29)
- Reference inventory: redirects to https://www.infidigit.us/locations/cincinnati-seo-company/ — 19 blocks, same template; FAQ 10 (two items near-duplicate on their side; RI wrote 8); sector band ecommerce.
- RI flow (18 sections, city pattern): lhero3 (generated portrait: businesswoman, Roebling bridge view) -> clients3 -> benefits3 (6) -> cs-h -> cta-h -> acc3 program (10) -> testi-h -> acc3 why-us (6) -> plans3 (4 tiers) -> ecommerce spotlight band (consumer-brands angle — the home of brand building; secbtn -> /industries/seo-for-ecommerce/) -> industries3 -> solutions3 -> quote3 -> growth3 (generated skyline across the Ohio River with the Roebling Suspension Bridge at dusk) -> locations3 -> faq_block (8 Cincinnati FAQs) -> askai3.
- Content angles: tri-state metro (OH/KY/IN — Covington, Newport, Florence KY); consumer-brand HQs and their supplier/agency ecosystem; healthcare and logistics (CVG cargo); neighbourhoods (Over-the-Rhine, Hyde Park, Mount Adams, Oakley); suburbs (Mason, West Chester, Blue Ash, Loveland). Standing disclosures apply.
- Verified: balanced, 1 H1, zero dead links; 18 sections, 3,640,895 bytes. Pushed as head e36960f5; live byte-parity exact on first check.

### R-272 — 2026-11-30 — /location/usa-san-diego-seo/ rebuilt to v3 (Locations batch 2, city 14 of 29)
- Reference inventory: redirects to https://www.infidigit.us/locations/san-diego-seo-company/ — 20 sections, same template; FAQ 5 (RI wrote 6); sector band ecommerce. Defect: contact/map address is New York — RI skips that block per the standing disclosure.
- RI flow (18 sections, city pattern): lhero3 (generated portrait: businessman, bay view) -> clients3 -> benefits3 (6) -> cs-h -> cta-h -> acc3 program (10) -> testi-h -> acc3 why-us (6) -> plans3 (4 tiers) -> healthcare spotlight band (adapted to the city's signature sector — biotech/life sciences, "Biotech Beach"; secbtn -> /industries/seo-for-healthcare/) -> industries3 -> solutions3 -> quote3 -> growth3 (generated skyline across San Diego Bay at dusk) -> locations3 -> faq_block (6 San Diego FAQs) -> askai3.
- Content angles: biotech/life-sciences cluster (Torrey Pines); Navy and defence economy; visitor economy planned in advance; coastal towns as distinct markets (La Jolla, Del Mar, Encinitas, Carlsbad, Oceanside, Pacific Beach, Chula Vista); inland (Mission Valley, Kearny Mesa, Escondido). Standing disclosures apply.
- Verified: balanced, 1 H1, zero dead links; 18 sections, 4,202,481 bytes. Pushed as head 9d749886; live byte-parity exact on first check.

### R-273 — 2026-11-30 — /location/usa-arlington-seo/ rebuilt to v3 (Locations batch 2, city 15 of 29)
- Reference inventory: redirects to https://www.infidigit.us/locations/arlington-seo-company/ — 19 sections, same template; FAQ 10 (only ~8 distinct topics — two near-duplicate pairs on their side; RI wrote 8); sector band ecommerce. Confirmed from the page's own signals (TX in its title, Dallas/Fort Worth/Plano/Irving/Frisco in its locations list) that this is Arlington, TEXAS. Defects: contact/map address in a different city/state; solutions titles rendered twice — noted, not replicated.
- RI flow (18 sections, city pattern): lhero3 (generated portrait: businesswoman, stadium district view) -> clients3 -> benefits3 (6) -> cs-h -> cta-h -> acc3 program (10) -> testi-h -> acc3 why-us (6) -> plans3 (4 tiers) -> travel & entertainment spotlight band (adapted to the city's signature sector — the stadium district; secbtn -> /industries/seo-for-travel-website/) -> industries3 -> solutions3 -> quote3 -> growth3 (generated stadium district and skyline at dusk) -> locations3 -> faq_block (8 Arlington FAQs) -> askai3.
- Content angles: Mid-Cities heart of DFW (between Dallas and Fort Worth, served as its own market); Entertainment District event calendar (two stadiums, theme parks); GM plant and I-20/GM corridor employers; UT Arlington; draw area (Grand Prairie, Mansfield, Irving, Euless, Hurst). Standing disclosures apply.
- Verified: balanced, 1 H1, zero dead links; 18 sections, 3,940,210 bytes. Pushed as head 09cda1d6; live byte-parity exact on first check.

### R-274 — 2026-11-30 — /location/usa-new-orleans-seo/ rebuilt to v3 (Locations batch 2, city 16 of 29)
- Reference inventory: redirects to https://www.infidigit.us/locations/new-orleans-seo-company/ — 20 sections, same template; FAQ 7; sector band ecommerce. Defect: contact/map address is New York — RI skips that block per the standing disclosure.
- RI flow (18 sections, city pattern): lhero3 (generated portrait: businessman, French Quarter balcony view) -> clients3 -> benefits3 (6) -> cs-h -> cta-h -> acc3 program (10) -> testi-h -> acc3 why-us (6) -> plans3 (4 tiers) -> hospitality spotlight band (adapted to the city's signature sector; secbtn -> /industries/seo-for-travel-website/) -> industries3 -> solutions3 -> quote3 -> growth3 (generated skyline across the Mississippi River at dusk) -> locations3 -> faq_block (7 New Orleans FAQs) -> askai3.
- Content angles: visitor planning window (trips researched weeks ahead); neighbourhoods as the brand (French Quarter, Garden District, Marigny, Bywater, Uptown, Mid-City); festival calendar demand planning (Mardi Gras, Jazz Fest); port + healthcare (university medical corridor, BioDistrict); metro incl. Metairie, Kenner, Westbank, Northshore. Standing disclosures apply.
- Verified: balanced, 1 H1, zero dead links; 18 sections, 3,942,427 bytes. Pushed as head 4b4a096b; live byte-parity exact on first check.

### R-275 — 2026-11-30 — /location/usa-portland-seo/ rebuilt to v3 (Locations batch 2, city 17 of 29)
- Reference inventory: redirects to https://www.infidigit.us/locations/portland-seo-company/ — 18 sections, same template; FAQ 7; sector band ecommerce. Portland is Portland, OREGON. Defects: contact block address is New York and its map is for that address; one locations entry joins a two-word name without a space; solutions cards carry duplicate links; locations list self-links — noted, not replicated.
- RI flow (18 sections, city pattern): lhero3 (generated portrait: businesswoman, Willamette River view) -> clients3 -> benefits3 (6) -> cs-h -> cta-h -> acc3 program (10) -> testi-h -> acc3 why-us (6) -> plans3 (4 tiers) -> ecommerce spotlight band (indie/DTC brands angle; secbtn -> /industries/seo-for-ecommerce/) -> industries3 -> solutions3 -> quote3 -> growth3 (generated skyline across the Willamette River at dusk) -> locations3 -> faq_block (7 Portland FAQs) -> askai3.
- Content angles: shop-local culture (loyalty starts with discovery); Silicon Forest tech (Hillsboro/Beaverton); footwear-and-apparel cluster; neighbourhoods (Pearl District, Alberta Arts, Hawthorne, Division, St. Johns); suburbs (Beaverton, Tigard, Lake Oswego, Gresham) plus Vancouver WA across the Columbia. Standing disclosures apply.
- Verified: balanced, 1 H1, zero dead links; 18 sections, 3,913,187 bytes. Pushed as head ef44e560; live byte-parity exact on first check.

### R-276 — 2026-11-30 — /location/usa-philadelphia-seo/ rebuilt to v3 (Locations batch 2, city 18 of 29)
- Reference inventory: redirects to https://www.infidigit.us/locations/philadelphia-seo-company/ — 19 sections, same template; FAQ 9 (RI wrote 8); sector band ecommerce. Defects: contact/map address is New York; the in-body locations list omits Philadelphia itself and one entry misses a space — noted, not replicated.
- RI flow (18 sections, city pattern): lhero3 (generated portrait: businessman, Center City skyline) -> clients3 -> benefits3 (6) -> cs-h -> cta-h -> acc3 program (10) -> testi-h -> acc3 why-us (6) -> plans3 (4 tiers) -> healthcare spotlight band (adapted to the city's signature sector — "Cellicon Valley" cell & gene therapy; secbtn -> /industries/seo-for-healthcare/) -> industries3 -> solutions3 -> quote3 -> growth3 (generated skyline across the Schuylkill River at dusk) -> locations3 -> faq_block (8 Philadelphia FAQs) -> askai3.
- Content angles: eds-and-meds economy (hospitals, universities, life sciences, pharma corridor); neighbourhoods (Fishtown, South Philly, Manayunk, Chestnut Hill, University City, Northern Liberties); suburbs (Main Line — Ardmore/Bryn Mawr/Wayne, King of Prussia, Conshohocken) plus Cherry Hill / South Jersey across the Delaware. Standing disclosures apply.
- Verified: balanced, 1 H1, zero dead links; 18 sections, 3,736,477 bytes. Pushed as head 444507a9; live byte-parity exact on first check.

### R-277 — 2026-11-30 — /location/usa-tampa-seo/ rebuilt to v3 (Locations batch 2, city 19 of 29)
- Reference inventory: redirects to https://www.infidigit.us/locations/tampa-seo-company/ — 19 sections, same template; FAQ 5 (RI wrote 6); sector band ecommerce. Defects: contact/map address is New York; one locations entry misses a space; the city name runs together with the following word in one prose sentence — noted, not replicated.
- RI flow (18 sections, city pattern): lhero3 (generated portrait: businesswoman, bay view) -> clients3 -> benefits3 (6) -> cs-h -> cta-h -> acc3 program (10) -> testi-h -> acc3 why-us (6) -> plans3 (4 tiers) -> ecommerce spotlight band (growth-economy angle; secbtn -> /industries/seo-for-ecommerce/) -> industries3 -> solutions3 -> quote3 -> growth3 (generated skyline across the Hillsborough River at dusk) -> locations3 -> faq_block (6 Tampa FAQs) -> askai3.
- Content angles: fast-growth metro of newcomers who choose providers from search; two shores as distinct markets (Tampa / St. Petersburg / Clearwater); finance + healthcare employment core; visitor and snowbird planning window; suburbs (Brandon, Riverview, Wesley Chapel, Lutz); MacDill military community. Standing disclosures apply.
- Verified: balanced, 1 H1, zero dead links; 18 sections, 4,015,300 bytes. Pushed as head 44665e48; live byte-parity exact on first check.

### R-278 — 2026-11-30 — /location/usa-los-angeles-seo/ rebuilt to v3 (Locations batch 2, city 20 of 29 — BATCH COMPLETE)
- Reference inventory: redirects to https://www.infidigit.us/locations/los-angeles-seo-company/ — 19 sections, same template; FAQ 5 (RI wrote 7); sector band ecommerce. Defects: contact/map address is New York; one locations entry misses a space; a state name appears among the city links; two content areas are clipped into fixed-height internally-scrolling containers — noted, not replicated.
- RI flow (18 sections, city pattern): lhero3 (generated portrait: businessman, downtown skyline) -> clients3 -> benefits3 (6) -> cs-h -> cta-h -> acc3 program (10) -> testi-h -> acc3 why-us (6) -> plans3 (4 tiers) -> ecommerce spotlight band (LA DTC/fashion-and-beauty angle; secbtn -> /industries/seo-for-ecommerce/) -> industries3 -> solutions3 -> quote3 -> growth3 (generated downtown skyline at dusk with palm trees) -> locations3 -> faq_block (7 Los Angeles FAQs, incl. a Spanish-language SEO FAQ) -> askai3.
- Content angles: a constellation of markets, not one city (Santa Monica, Beverly Hills, Pasadena, Long Beach, Burbank, Glendale as distinct markets); bilingual demand at scale (Spanish keyword maps, pages and reviews); Silicon Beach tech; entertainment economy; fashion/beauty DTC cluster. Standing disclosures apply.
- Verified: balanced, 1 H1, zero dead links; 18 sections, 3,879,121 bytes. Pushed as head 4764d63a; live byte-parity exact on first check.
- LOCATIONS BATCH 2 COMPLETE: 23 of 32 location pages now v3 (Virginia + 2 hubs + 20 cities: Seattle, Miami, Houston, Indianapolis, Denver, Austin, Phoenix, Jacksonville, Minneapolis, Charlotte, Cleveland, Louisville, Cincinnati, San Diego, Arlington, New Orleans, Portland, Philadelphia, Tampa, Los Angeles). pages_locations3.py registers 23 PAGES. Remaining on the generated template: 9 city pages (boston, dallas, chicago, las-vegas, atlanta, orlando, baltimore, san-antonio, newyork — in generate.py USA_CITIES order) and the 3 root location slugs (seo-agency-usa, seo-consulting-usa, seo-services-usa). Never rebuild the 23 v3 slugs from build/generate.py.
### R-279 — 2026-11-30 — /location/usa-boston-seo/ rebuilt to v3 (Locations batch 3, city 21 of 29)
- Reference inventory: redirects to https://www.infidigit.us/locations/boston-seo-company/ — 18 sections, same rich location template; FAQ 6; sector band ecommerce. Defects: contact block + map + footer address are New York; FAQ heading runs two words together; one locations label missing a space — noted, not replicated.
- RI flow (18 sections, city pattern): lhero3 (generated portrait: businesswoman, skyline view) -> clients3 -> benefits3 (6) -> cs-h -> cta-h -> acc3 program (10) -> testi-h -> acc3 why-us (6) -> plans3 (4 tiers) -> spotlight band ADAPTED to education (secbtn -> /industries/seo-for-educational/; slug verified against pages-manifest.json before building) -> industries3 -> solutions3 -> quote3 -> growth3 (generated Charles River skyline photo) -> locations3 -> faq_block (6 Boston FAQs) -> askai3.
- Content angles: eds-and-meds economy + Kendall Square biotech; Longwood Medical Area; academic-calendar/student-cycle demand; neighbourhoods (Back Bay, Seaport, South Boston, Charlestown, Jamaica Plain); Cambridge/Somerville as separate markets; suburbs (Brookline, Newton, Quincy, Waltham/Route 128). Standing disclosures apply.
- Verified: balanced, 1 H1, zero dead links; 18 sections, 3,713,352 bytes. Pushed as head 1a28cbf9; live byte-parity exact on RE-CHECK (first check at +45s showed the old 5,510-byte generated page mid-propagation).

### R-280 — 2026-11-30 — /location/usa-dallas-seo/ rebuilt to v3 (Locations batch 3, city 22 of 29)
- Reference inventory: redirects to https://www.infidigit.us/locations/dallas-seo-company/ — 20 sections, same template; FAQ 6; sector band ecommerce. Defects: contact/map address names Irving, TX, footer address yet another city, one locations entry missing a space, map frame rendered blank in one viewport — noted, not replicated.
- RI flow (18 sections, city pattern): lhero3 (generated portrait: businessman, skyline view) -> clients3 -> benefits3 (6) -> cs-h -> cta-h -> acc3 program (10) -> testi-h -> acc3 why-us (6) -> plans3 (4 tiers) -> ecommerce spotlight band (Metroplex-growth angle; secbtn -> /industries/seo-for-ecommerce/) -> industries3 -> solutions3 -> quote3 -> growth3 (generated skyline photo; cross-references the Arlington page's Mid-Cities coverage) -> locations3 -> faq_block (6 Dallas FAQs) -> askai3.
- Content angles: DFW twin anchors (Dallas + Fort Worth); relocation economy; "Silicon Prairie" US-75 corridor; suburbs (Plano, Frisco, Irving, Richardson, McKinney); neighbourhoods (Uptown, Deep Ellum, Bishop Arts, Highland Park, Lakewood). Standing disclosures apply.
- Verified: balanced, 1 H1, zero dead links; 18 sections, 3,700,506 bytes. FIRST PUSH ATTEMPT FAILED with approval_expired after ~30 minutes (approval_id connector-attempt-b659822d12f2b9b227b27899dd5dacbb9043a6a493d7bf835df77d67a5e89f06); user told, replied "push it and continue to next" (2026-11-30 23:34 PST); re-push landed as head a16f6f43; live byte-parity exact on RE-CHECK.

### R-281 — 2026-11-30 — /location/usa-chicago-seo/ rebuilt to v3 (Locations batch 3, city 23 of 29)
- Reference inventory: redirects to https://www.infidigit.us/locations/chicago-seo-company/ — 19 sections, same template; FAQ only 4 (RI wrote 7); sector band ecommerce. Defects: one locations entry is a U.S. state name; one two-word name missing its space; contact-block phone area code inconsistent with the street address; notably NO wrong-city address in main-body headings — noted, not replicated.
- RI flow (18 sections, city pattern): lhero3 (generated portrait: businesswoman, river/skyline view) -> clients3 -> benefits3 (6) -> cs-h -> cta-h -> acc3 program (10) -> testi-h -> acc3 why-us (6) -> plans3 (4 tiers) -> ecommerce spotlight band (nation's-crossroads/logistics angle; secbtn -> /industries/seo-for-ecommerce/) -> industries3 -> solutions3 -> quote3 -> growth3 (generated skyline photo) -> locations3 -> faq_block (7 Chicago FAQs, incl. a Spanish-language SEO FAQ) -> askai3.
- Content angles: freight crossroads of the nation; finance (CME); healthcare; 77 neighbourhoods (Loop, River North, Logan Square, Pilsen, Hyde Park, Lincoln Park); bilingual Spanish demand; suburbs (Naperville, Schaumburg, Evanston, Oak Brook, Aurora); winter seasonality. Standing disclosures apply.
- Verified: balanced, 1 H1, zero dead links; 18 sections, 3,756,105 bytes. Pushed as head 5f748ef7; live byte-parity exact on RE-CHECK.

### R-282 — 2026-11-30 — /location/usa-las-vegas-seo/ rebuilt to v3 (Locations batch 3, city 24 of 29)
- Reference inventory: redirects to https://www.infidigit.us/locations/las-vegas-seo-company/ — 19 sections, same template; FAQ 7; sector band ecommerce. Defects: contact block address/map for a different city; one locations entry missing a space; two of six benefits cards near-duplicate — noted, not replicated.
- RI flow (18 sections, city pattern): lhero3 (generated portrait: businesswoman, Strip view) -> clients3 -> benefits3 (6) -> cs-h -> cta-h -> acc3 program (10) -> testi-h -> acc3 why-us (6) -> plans3 (4 tiers) -> spotlight band ADAPTED to hospitality (secbtn -> /industries/seo-for-travel-website/) -> industries3 -> solutions3 -> quote3 -> growth3 (generated Strip-at-dusk photo) -> locations3 -> faq_block (7 Las Vegas FAQs, incl. a "we serve visitors, not locals" FAQ) -> askai3.
- Content angles: two economies — the visitor machine researched weeks ahead vs the residential valley; the event calendar as a demand calendar (conventions, fight nights, F1); neighbourhoods/communities (Summerlin, Henderson, Green Valley, Spring Valley, North Las Vegas, Boulder City). Standing disclosures apply.
- Verified: balanced, 1 H1, zero dead links; 18 sections, 3,781,647 bytes. FIRST PUSH ATTEMPT interrupted by a service restart — live check showed the old 5,543-byte generated page still live (push had NOT landed); push retried and landed as head 9aa72c82; live byte-parity exact on the retry's first check.

### R-283 — 2026-11-30 — /location/usa-atlanta-seo/ rebuilt to v3 (Locations batch 3, city 25 of 29)
- Reference inventory: redirects to https://www.infidigit.us/locations/atlanta-seo-company/ — 18 sections, same template; FAQ 7; sector band ecommerce. Defects: contact/map block address and map point to New York; one locations link missing a space — noted, not replicated.
- RI flow (18 sections, city pattern): lhero3 (generated portrait: businesswoman, downtown view) -> clients3 -> benefits3 (6) -> cs-h -> cta-h -> acc3 program (10) -> testi-h -> acc3 why-us (6) -> plans3 (4 tiers) -> ecommerce spotlight band (Southeast-distribution angle; secbtn -> /industries/seo-for-ecommerce/) -> industries3 -> solutions3 -> quote3 -> growth3 (generated downtown skyline at dusk) -> locations3 -> faq_block (7 Atlanta FAQs) -> askai3.
- Content angles: Southeast's capital; corporate HQs (Delta, Coca-Cola, Home Depot, UPS); "Transaction Alley" fintech; film/TV production; world's busiest airport + logistics; three skylines (Downtown, Midtown, Buckhead); neighbourhoods/suburbs (Decatur, Inman Park, Alpharetta, Marietta, Sandy Springs, Johns Creek, Peachtree City). Standing disclosures apply.
- Verified: balanced, 1 H1, zero dead links; 18 sections, 3,794,872 bytes. Pushed as head de8b3b47; live byte-parity exact on first check.

### R-284 — 2026-12-01 — /location/usa-orlando-seo/ rebuilt to v3 (Locations batch 3, city 26 of 29)
- Reference inventory: redirects to https://www.infidigit.us/locations/orlando-seo-company/ — 19 sections, same template; FAQ 5 (RI wrote 6); sector band ecommerce. Defects: contact/map block gives a New York/Manhattan address with the map centred on Manhattan; locations list includes a state name; one entry joined without a space — noted, not replicated.
- RI flow (18 sections, city pattern): lhero3 (generated portrait: businesswoman, downtown view) -> clients3 -> benefits3 (6) -> cs-h -> cta-h -> acc3 program (10) -> testi-h -> acc3 why-us (6; item 5 reflects RI's real Orlando office — see below) -> plans3 (4 tiers) -> spotlight band ADAPTED to hospitality (secbtn -> /industries/seo-for-travel-website/) -> industries3 -> solutions3 -> quote3 -> growth3 (generated Lake Eola skyline at dusk) -> locations3 -> faq_block (6 Orlando FAQs) -> askai3.
- Content angles: the most visited destination in America (visitor planning window) layered over a fast-growing resident metro; Lake Nona Medical City + simulation industry; Kissimmee vacation-rental corridor; neighbourhoods/suburbs (Winter Park, Dr. Phillips, Winter Garden, Altamonte Springs). ORLANDO EXCEPTION to the standing office disclosure: RI's footer lists an Orlando office (1317 Edgewater Drive, Suite 1700), so this page's office FAQ answers with that published address instead of the remote-team answer used on the other 28 city pages — no presence invented, the site's own published fact used.
- Verified: balanced, 1 H1, zero dead links; 18 sections, 3,849,061 bytes. Pushed as head 3fa4248c; live byte-parity exact on SECOND RE-CHECK (propagation took ~3 minutes this time).

### R-285 — 2026-12-01 — /location/usa-baltimore-seo/ rebuilt to v3 (Locations batch 3, city 27 of 29)
- Reference inventory: redirects to https://www.infidigit.us/locations/baltimore-seo-company/ — 21 blocks incl. an extra results/awards band after the case studies; FAQ 6; sector band ecommerce. Defects: contact/map band shows an office in a different city; a misspelled word in one program-accordion heading; one locations entry run together; each solutions card duplicates its title link — noted, not replicated.
- RI flow (18 sections, city pattern): lhero3 (generated portrait: businessman, Inner Harbor view) -> clients3 -> benefits3 (6) -> cs-h -> cta-h -> acc3 program (10) -> testi-h -> acc3 why-us (6) -> plans3 (4 tiers) -> spotlight band ADAPTED to healthcare (Johns Hopkins angle; secbtn -> /industries/seo-for-healthcare/) -> industries3 -> solutions3 -> quote3 -> growth3 (generated Inner Harbor at dusk) -> locations3 -> faq_block (6 Baltimore FAQs) -> askai3.
- Content angles: eds-and-meds economy anchored by Johns Hopkins; port and logistics; the Baltimore–Washington corridor incl. the Fort Meade cyber corridor and BWI; Annapolis (state capital); neighbourhoods (Fells Point, Federal Hill, Hampden, Canton, Mount Vernon); suburbs (Towson, Columbia, Ellicott City, Bel Air). Standing disclosures apply.
- Verified: balanced, 1 H1, zero dead links; 18 sections, 4,226,653 bytes. Pushed as head 1e2673bf; live byte-parity exact on first check.

### R-286 — 2026-12-01 — /location/usa-san-antonio-seo/ rebuilt to v3 (Locations batch 3, city 28 of 29)
- Reference inventory: redirects to https://www.infidigit.us/locations/san-antonio-seo-company/ — 19 sections, same template; FAQ 6 (RI wrote 7); sector band ecommerce. Defects: contact block gives a New York address with its map; one locations entry rendered as a single unspaced word (Fort Worth); one entry is a state name — noted, not replicated.
- RI flow (18 sections, city pattern): lhero3 (generated portrait: businesswoman, downtown view) -> clients3 -> benefits3 (6) -> cs-h -> cta-h -> acc3 program (10) -> testi-h -> acc3 why-us (6) -> plans3 (4 tiers) -> spotlight band ADAPTED to hospitality (River Walk angle; secbtn -> /industries/seo-for-travel-website/) -> industries3 -> solutions3 -> quote3 -> growth3 (generated River Walk at dusk) -> locations3 -> faq_block (7 San Antonio FAQs, incl. a Spanish-language SEO FAQ) -> askai3.
- Content angles: Military City USA (Joint Base San Antonio relocation cycles); one of America's largest majority-Hispanic cities — bilingual EN/ES keyword maps, pages and reviews; South Texas Medical Center healthcare; Alamo/River Walk visitor economy; I-35 corridor growth through Schertz/Cibolo/New Braunfels toward Austin. Standing disclosures apply.
- Verified: balanced, 1 H1, zero dead links; 18 sections, 4,062,324 bytes. Pushed as head 7dc30e32 (push ran long on the approval wait but landed); live byte-parity exact on first check.

### R-287 — 2026-12-01 — /location/usa-newyork-seo/ rebuilt to v3 (Locations batch 3, city 29 of 29 — BATCH COMPLETE; LOCATIONS PROGRAMME COMPLETE)
- Reference inventory: redirects to https://www.infidigit.us/locations/new-york-seo-company/ — 20 sections, same template; FAQ 8; sector band ecommerce. Defects: one locations entry rendered as a single unspaced word; one entry names a US state; one why-us tab label redundant; one case-study multiplier capitalised inconsistently. NOTABLY the reference contact address DID match its own city here — the only city page where it did; the block is still skipped per the standing disclosure (RI has no New York office and none is invented).
- RI flow (18 sections, city pattern): lhero3 (generated portrait: businessman, Manhattan view) -> clients3 -> benefits3 (6) -> cs-h -> cta-h -> acc3 program (10) -> testi-h -> acc3 why-us (6) -> plans3 (4 tiers) -> ecommerce spotlight band (capital-of-DTC angle; secbtn -> /industries/seo-for-ecommerce/) -> industries3 -> solutions3 -> quote3 -> growth3 (generated Manhattan skyline at dusk from Brooklyn) -> locations3 -> faq_block (8 New York FAQs, incl. Spanish-language and finance/professional-services FAQs) -> askai3.
- Content angles: five boroughs as five-plus markets, neighbourhood by neighbourhood; the deepest researched demand in America (finance, media, fashion, healthcare, law, real estate); a multilingual city (Spanish at scale); tri-state suburbs (Westchester, Long Island, Jersey City/Hoboken/Newark) as distinct markets. Standing disclosures apply.
- Verified: balanced, 1 H1, zero dead links; 18 sections, 3,985,238 bytes. Pushed as head 36954334; live byte-parity exact on first check.
- LOCATIONS V3 PROGRAMME COMPLETE: all 32 of 32 location pages now v3 (Virginia + 2 hubs + all 29 cities: Seattle, Miami, Houston, Indianapolis, Denver, Austin, Phoenix, Jacksonville, Minneapolis, Charlotte, Cleveland, Louisville, Cincinnati, San Diego, Arlington, New Orleans, Portland, Philadelphia, Tampa, Los Angeles, Boston, Dallas, Chicago, Las Vegas, Atlanta, Orlando, Baltimore, San Antonio, New York). pages_locations3.py registers 32 PAGES / 32 build functions. Remaining on the generated template: only the 3 root location slugs (seo-agency-usa, seo-consulting-usa, seo-services-usa). Never rebuild any of the 32 v3 slugs from build/generate.py or pages_services2.py.
### R-288 — 2026-12-01 — /seo-agency-usa/ rebuilt to v3 (root location slugs, 1 of 3)
- Reference inventory: https://www.infidigit.com/seo-agency-usa/ REDIRECTS to https://www.infidigit.us/services/seo/ — the same general USA SEO services page that /location/usa-seo-services/ redirects to (R-258 inventory, 24 sections). The reference keeps NO distinct agency page. RI KEEPS a distinct page with an agency angle (precedents: reference redirects collapsing distinct RI pages — blogger-outreach R-190, the Amazon split R-195). Reference pricing is a teaser only (single investment-range card, no tiers/table); RI shows NO figure — none is on record, none invented (precedents R-257/R-258). Reference defects: two quote blocks carrying the same attribution; prose with a non-US spelling on a US page; locations list with a state name and an unspaced entry; contact phone area code inconsistent with its street address — noted, not replicated.
- RI flow (22 sections, mirroring the R-258 hub assembly): lhero3 (crumb 'SEO Agency USA', generated portrait: businessman, downtown view) -> clients3 -> benefits3 (6: what a US business should get from its agency) -> cs-h -> awardband3 -> acc3 challenges (8: why businesses switch agencies) -> acc3 process (8) -> testi-h -> cta-h -> acc3 why-us (5) -> pricing teaser section (secbtn -> /seo-pricing-p1/) -> industries3 -> platgrid (12 platforms, SCW_CSS) -> solutions3 -> quote3 -> growth3 (generated skyline at dusk) -> prose3 AI-search -> quote3 (2nd, distinct) -> locations3 -> faq_block (8 agency FAQs: how to choose, agency vs freelancer vs in-house, contracts, agency handover) -> askai3; scripts (0,2,3), lead=True, css=CSS3 + SCW_CSS.
- Verified: balanced, 1 H1, zero dead links; 22 sections, 4,025,404 bytes. Pushed as head acb3a361; live byte-parity exact on first check.

### R-289 — 2026-12-01 — /seo-consulting-usa/ rebuilt to v3 (root location slugs, 2 of 3)
- Reference inventory: https://www.infidigit.com/seo-consulting-usa/ REDIRECTS to the same https://www.infidigit.us/services/seo/ general services page — the inventory confirms there is NO consulting-specific section, process or framing anywhere on it. RI KEEPS a distinct consulting page (same precedent as R-288). Reference defects: hero photo reused inside the pricing-teaser card; one benefits card's copy begins with the wrong verb; one locations entry joined without a space; solutions cards carry duplicated links — noted, not replicated.
- RI flow (22 sections, mirroring the R-258 hub assembly): lhero3 (crumb 'SEO Consulting USA', generated portrait: consultant presenting strategy) -> clients3 -> benefits3 (6: what good consulting gives you) -> cs-h -> awardband3 -> acc3 challenges (8: why businesses bring in a consultant) -> acc3 process (8: how a consulting engagement runs, incl. migration cover) -> testi-h -> cta-h -> acc3 why-us (5) -> pricing teaser section (links RI's /seo-consultants/ engagement models; secbtn -> /seo-pricing-p1/) -> industries3 -> platgrid (12) -> solutions3 -> quote3 -> growth3 (generated strategy-workshop photo) -> prose3 AI-search -> quote3 (2nd, distinct) -> locations3 -> faq_block (8 consulting FAQs: consultant vs agency, auditing a current agency, migrations, who benefits most) -> askai3; scripts (0,2,3), lead=True, css=CSS3 + SCW_CSS.
- Verified: balanced, 1 H1, zero dead links; 22 sections, 3,614,772 bytes. Pushed as head 62d75520; live byte-parity exact on RE-CHECK (first check showed the old 5,457-byte generated page mid-propagation).

### R-290 — 2026-12-01 — /seo-services-usa/ rebuilt to v3 (root location slugs, 3 of 3 — SET COMPLETE)
- Reference inventory: https://www.infidigit.com/seo-services-usa/ REDIRECTS to the same https://www.infidigit.us/services/seo/ general services page (24 sections; same flow as R-258/R-288/R-289). RI KEEPS a distinct page with a services-catalogue angle: what each SEO discipline includes and how the services combine into one program; one FAQ cross-links this page vs the /location/usa-seo-services/ hub vs the /services/ index so the three pages' roles stay distinct. Reference defects: British spelling of the core term in the prose section of a US page; state name + unspaced entry in the locations list; duplicated solutions links — noted, not replicated.
- RI flow (22 sections, mirroring the R-258 hub assembly): lhero3 (crumb 'SEO Services USA', generated portrait: specialist with laptop) -> clients3 -> benefits3 (6: the services inside a serious program — technical, content, authority/PR, local, AI/LLM, analytics) -> cs-h -> awardband3 -> acc3 challenges (8) -> acc3 process (8: how the services combine) -> testi-h -> cta-h -> acc3 why-us (5) -> pricing teaser section (secbtn -> /seo-pricing-p1/) -> industries3 -> platgrid (12) -> solutions3 -> quote3 -> growth3 (generated riverfront skyline at dusk) -> prose3 AI-search -> quote3 (2nd, distinct) -> locations3 -> faq_block (8 services FAQs) -> askai3; scripts (0,2,3), lead=True, css=CSS3 + SCW_CSS.
- Verified: balanced, 1 H1, zero dead links; 22 sections, 3,603,459 bytes. FIRST PUSH ATTEMPT interrupted by a service restart — live check showed the old 5,451-byte generated page still live (push had NOT landed); push retried and landed as head 0a9f9145; live byte-parity exact on RE-CHECK.
- ROOT LOCATION SLUGS COMPLETE: all 3 root slugs (seo-agency-usa, seo-consulting-usa, seo-services-usa) now v3. pages_locations3.py registers 35 PAGES (32 location pages + 3 root slugs). The entire locations family is now v3; nothing location-related remains on the generated template. Never rebuild any of the 35 v3 slugs from build/generate.py.

### R-291 — 2026-12-01 — /seo-pricing-p1/ rebuilt to v3 (Pricing programme, 1 of 12)
- Reference inventory: no redirect — 19 sections: photo hero + stats band, 4 no-price tiers + compare link, logo marquee, benefits 6, awards band, process 3, why-us tabs 7, growth (scrollable pane + photo), case studies, testimonials, pricing-factors accordion 10, comparison table (6 groups/59 rows, renders), solutions 12, quote, locations 15, tailored prose, FAQ 11, lead form, Ask-AI. No prices copied; RI has NO prices/figures on record and none were invented — plan cards carry features only, per the standing rule for the whole programme.
- RI flow (19 sections): phero3 (breadcrumb middle segment 'Pricing') -> plans3 (4 tiers Starter/Growth/Scale/Enterprise) -> clients3 -> benefits3 -> awardband3 -> process3 (3) -> acc3 why-us (6) -> growth3 -> cs-h -> testi-h -> acc3 pricing factors (10) -> plans-table section (packages_table, 6 groups/23 rows, wrapped in the id="plans-table" section pattern) -> solutions3 -> quote3 -> locations3 -> growth3 tailored -> faq_block (11) -> askai3; scripts (0,2,3), lead=True, css=CSS3 + SCW_CSS. NO cta-h band — the reference flow for this page has none (its CTAs are the awards band + quote). Images: price3-seo-hero/growth/tailored.webp (generated; not recompressed — built before the R-292 lesson; page still under the push cap).
- Verified: balanced, 1 H1, zero dead links; 19 sections, 4,086,297 bytes. Pushed as head 9e2924b7; live byte-parity exact on first check.

### R-292 — 2026-12-01 — /local-seo-pricing-p1/ rebuilt to v3 (Pricing programme, 2 of 12)
- Reference inventory: no redirect — 18 sections; 4 no-price tiers + custom-needs box + compare link whose table DOES NOT RENDER on the reference (blank gap — their defect, checked twice).
- RI flow (20 sections): phero3 -> plans3 (Local Starter/Local Growth/Multi-Location/Metro Leader — the same tier names/items as the city pages) -> custom-needs band (secbtn -> #lead) -> clients3 -> benefits3 -> awardband3 -> process3 (3) -> acc3 why-us (6) -> growth3 deliverables -> cs-h -> testi-h -> acc3 strategies (8) -> plans-table section (5 groups/19 rows — RI includes a REAL table, fixing the reference's broken compare anchor) -> solutions3 -> quote3 -> locations3 -> growth3 tailored -> faq_block (7) -> askai3; lead=True.
- IMAGE-SIZE LESSON (standing): the first build came out at 4,801,680 bytes — over the ~4.5 MB push cap — because generated WebP images are large. All generated images are now recompressed with PIL (quality=68, method=6) before building; this page's three images dropped from ~1.88 MB to ~563 KB and the page to 3,044,108 bytes. Applied to every later pricing page.
- Verified: balanced, 1 H1, zero dead links; 20 sections, 3,044,108 bytes. Pushed as head f5bbf15b; live byte-parity exact on RE-CHECK (+45s check showed the old 5,877-byte page mid-propagation).

### R-293 — 2026-12-01 — /e-commerce-seo-pricing-p1/ rebuilt to v3 (Pricing programme, 3 of 12)
- Reference inventory: no redirect — 20 sections; benefits BEFORE plans on this page; 3 no-price tiers (5 items each) + custom-needs card; comparison table RENDERS (3 tiers, 8 groups/74 rows); strategies accordion 12; FAQ 8.
- RI flow (21 sections): phero3 -> clients3 -> benefits3 -> awardband3 -> plans3 (Lite/Standard/Pro) -> custom-needs band -> process3 (3) -> acc3 why-us (6 — the e-commerce service page's own why-us items) -> growth3 'Choosing a Package' -> cs-h -> testi-h -> acc3 strategies (12) -> plans-table section (the SAME table data as the e-commerce service page, for cross-page consistency) -> growth3 tailored -> industries3 -> solutions3 -> quote3 -> locations3 -> faq_block (8) -> askai3; lead=True. Images recompressed q68 (~492 KB total).
- Verified: balanced, 1 H1, zero dead links; 21 sections, 2,947,416 bytes. Pushed as head ba12d2f4; live byte-parity exact on first check.

### R-294 — 2026-12-01 — /enterprise-seo-pricing-p1/ rebuilt to v3 (Pricing programme, 4 of 12)
- Reference inventory: no redirect — 20 sections; 3 no-price tiers (5/5/6 items) + custom banner; table renders (3 tiers, 8 groups/59 rows, one group has 0 rows — their inconsistency); NO in-flow lead form on the reference (proposal CTAs only); reference process section heading + 2 of 3 steps carry E-COMMERCE copy — templating defect, NOT replicated; hero secondary line also names a narrower audience. The enterprise SERVICE page (R-186) has no plans3/table, so the ENT tiers were defined fresh.
- RI flow (21 sections): phero3 -> clients3 -> benefits3 -> awardband3 -> plans3 (Enterprise Core/Growth/Global) -> custom-needs band -> process3 (3, enterprise-correct copy) -> acc3 why-us (6) -> growth3 -> cs-h -> testi-h -> acc3 strategies (8) -> plans-table section (6 groups/25 rows) -> prose3 tailored (full-width text, no photo — matching the reference's text-only tailored section) -> industries3 -> solutions3 -> quote3 -> locations3 -> faq_block (6) -> askai3; lead=True kept (RI's standing page furniture; hero buttons link #lead). Images: price3-ent-hero/growth.webp only (tailored is prose-only), recompressed q68.
- Verified: balanced, 1 H1, zero dead links; 21 sections, 2,563,388 bytes. Pushed as head 7170bdaa; live byte-parity exact on RE-CHECK.

### R-295 — 2026-12-01 — /seo-starter-pricing-p1/ rebuilt to v3 (Pricing programme, 5 of 12)
- KEY FINDING: the reference /seo-starter-pricing-p1/ REDIRECTS to its flagship /seo-pricing-p1/ — the reference keeps NO distinct starter page; the inventoried flow is the flagship flow (4 tiers, 6 groups/59 rows, 10 factors, 11 FAQs). RI KEEPS a distinct starter page (precedents R-190/R-195/R-288), mirroring the flagship flow with starter-angled copy. A code comment at the top of build_starterpricing3 records the redirect finding.
- RI flow (19 sections): phero3 -> plans3 (same SEO tiers; heading frames Starter first) -> clients3 -> benefits3 (starter benefits) -> awardband3 -> process3 (3) -> acc3 why-us (6) -> growth3 -> cs-h -> testi-h -> acc3 pricing factors (6 starter factors) -> plans-table section (SAME SEO table data as the flagship — RI's own data, consistent) -> solutions3 -> quote3 -> locations3 -> growth3 tailored -> faq_block (11 starter FAQs) -> askai3; lead=True. Images recompressed q68.
- Verified: balanced, 1 H1, zero dead links; 19 sections, 2,781,729 bytes. Pushed as head d0c87ffc; live byte-parity exact on RE-CHECK.

### R-296 — 2026-12-01 — /seo-audit-pricing-p1/ rebuilt to v3 (Pricing programme, 6 of 12)
- Reference inventory: no redirect — 20 sections; SINGLE plan card (no price, no toggle) + compare link; the "comparison table" has ONE plan column, 25 groups/~105 rows (a scope checklist, not a comparison); the table footer has 2 value rows (support hours; delivery timeframe) and an add-on note row WITH a price figure — RI replaced it with a no-price note (implementation help scoped in a separate proposal, re-audit discounted); reference benefits copy wrongly assumes multiple packages.
- RI flow (20 sections): phero3 -> clients3 -> benefits3 -> awardband3 -> single Standard plan card (the same custom plan3card pattern as the seo-audit service page R-179, 5 items incl. 'Report delivered in 5–10 business days', CTA -> #lead) + compare link -> process3 (3) -> acc3 why-us (6 — the audit service page's own why-us items) -> growth3 differentiators -> cs-h -> testi-h -> acc3 'What Gets Examined' (6) -> plans-table section (packages_table, ONE tier + RI's own 15-group audit checklist converted via a local _ag helper + a 'Report & delivery' group with value rows incl. V('5–10 business days')) -> growth3 tailored -> industries3 -> solutions3 -> quote3 (audit-quote pick, same as build_audit3) -> locations3 -> faq_block (7) -> askai3; lead=True. Images recompressed q68.
- PUSH INCIDENT: the first push attempt failed with approval_expired after ~30 min waiting on the approval card (action NOT performed; the old generated page stayed live). The user was told, and said "push it" on 2026-12-01 05:10 PST; the push was retried and landed.
- Verified: balanced, 1 H1, zero dead links, id="plans-table" present; 20 sections, 2,814,249 bytes. Pushed as head 90f5d70c; live byte-parity exact on first check.

### R-297 — 2026-12-01 — /e-commerce-seo-audit-pricing-p1/ rebuilt to v3 (Pricing programme, 7 of 12)
- Reference inventory: no redirect — a DIFFERENT, older reference template, 17 sections: centered FORM hero (solid navy, no photo), single pricing card (4 items, no price), static logo grid (not a marquee), stats band, process 4, testimonials as 3 STACKED cards, case-studies grid with NO visible heading, platforms grid 12, services-packages 4 cards, TWO lead-form blocks that both render an ERROR instead of a form (defects), comparison table (1 plan column, 25 groups/~111 rows; 14 of the 25 groups render as single heading rows — incomplete on their side), custom-plan CTA band, prose, key-components grid 6, FAQ 7, Ask-AI band.
- RI build decisions: centered navy form hero in a new page-local EA_CSS (.eahero/.ealede/.eaform/.eabadges) embedding RI's REAL lead form regex-extracted from tpl-lead.html (the build_cm3 pattern) + FACES + BADGES[:3]; the hero section carries id="lead" so the page's #lead links land on the form; assemble(lead=False), scripts (0,2,3), css=CSS3 + SCW_CSS + CM_CSS + EA_CSS — exactly ONE id="lead-form" on the page. The reference's two broken form blocks are skipped (defects; RI's one working form is in the hero). No images needed (form hero, no photo sections).
- RI flow (15 sections): eahero -> single Standard plan card (4 items) + compare link -> clients3 -> stats band (STATBAND) -> process3 (4) -> testi-h -> cs-h -> platgrid (12 platforms, tint) -> blocks3 'Audit Areas' (4) -> plans-table section (1 tier + ECOM_AUDIT_GROUPS, 13 groups) -> custom-needs band -> prose3 -> benefits3 'Key components' (6) -> faq_block (7) -> askai3.
- Verified: balanced, 1 H1, zero dead links, exactly 1 lead-form, id="plans-table" present; 15 sections, 2,087,985 bytes. Pushed as head 7b3b6ce9; live byte-parity exact on RE-CHECK (+45s check showed the old 5,965-byte page mid-propagation).

### R-298 — 2026-12-01 — /content-writing-pricing-p1/ rebuilt to v3 (Pricing programme, 8 of 12)
- Reference inventory: no redirect — photo hero + 19 sections; exactly 2 plan tiers (3 features each, no prices, no toggle); comparison table renders (2 columns, 1 group, 13 rows, all checkmarks). Defects: the benefits section is mismatched to the page topic (its heading and all 6 cards concern SEO audit topics, not content writing), and the lead form's dropdown/checkboxes concern that other service too — noted, not replicated (RI's real lead form is service-appropriate).
- RI flow (20 sections): phero3 -> clients3 -> benefits3 (6 content-writing benefits) -> awardband3 -> plans3 -> process3 (3) -> acc3 why-us (6) -> growth3 -> cs-h -> testi-h -> acc3 strategies (6) -> plans-table section -> growth3 tailored -> industries3 -> solutions3 -> quote3 -> locations3 -> faq_block (6) -> askai3; lead=True. CONSISTENCY: the plans and table are RI's own Essential/Authority tiers and 3-group table (Writing 5 / Quality & SEO 6 / Service 3) copied from the content-writing SERVICES page (R-185), so the two pages agree exactly. Images recompressed q68.
- Verified: balanced, 1 H1, zero dead links, id="plans-table" present; 20 sections, 2,760,560 bytes. Pushed as head 5fd2114f; live byte-parity exact on RE-CHECK.

### R-299 — 2026-12-01 — /aso-pricing-p1/ rebuilt to v3 (Pricing programme, 9 of 12)
- Reference inventory: no redirect — 21 sections; 3 no-price tiers + custom panel; comparison table renders (3 columns, 7 groups, 34 rows). The reference page is heavily mismatched: hero audience line refers to e-commerce, hero badges to AI-search visibility, the prose section's eyebrow names web search, and its case studies and all 7 testimonials are about web-search work, not app stores — RI wrote proper ASO copy throughout. The ASO service page (R-200) has no plans/table, so ASO tiers were defined fresh.
- RI flow (21 sections): phero3 -> clients3 -> benefits3 (6 ASO benefits) -> awardband3 -> plans3 (Launch/Growth/Scale — scaled by stores and locales) -> custom-needs band -> process3 (3) -> acc3 why-us (6) -> growth3 -> cs-h -> testi-h -> acc3 strategies (8) -> plans-table section (6 groups/23 rows) -> growth3 tailored -> industries3 -> solutions3 -> quote3 -> locations3 -> faq_block (8) -> askai3; lead=True. Images recompressed q68.
- PUSH INCIDENT: the first push attempt was interrupted by a service restart; live check showed the old 5,829-byte generated page still live (push had NOT landed); push retried and landed.
- Verified: balanced, 1 H1, zero dead links, id="plans-table" present; 21 sections, 2,764,496 bytes. Pushed as head edf4dc86; live byte-parity exact on first check.

### R-300 — 2026-12-01 — /amazon-seo-pricing-p1/ rebuilt to v3 (Pricing programme, 10 of 12)
- Reference inventory: no redirect — 20 sections; centered FORM hero (email capture); 4 tiers whose cards carry SKU/keyword scope counts instead of prices; custom-needs banner; compare link is BROKEN — it anchors to a pricing-table id that renders only a blank gap, no table (their clearest defect on this page); one logo in the marquee renders broken. The Amazon service page (R-194) has no plans/table, so the tiers were defined fresh, scoped by ASIN counts in the same spirit as the reference's scope lines (RI's own numbers).
- RI flow (21 sections): centered hero (the R-183 centered-hero pattern: crumb3 + PILL + centered H1 + buttons -> #lead / /proven-results/ + FACES + PARTNERS + STATBAND; the reference's email field is NOT replicated, per the standing disclosure) -> plans3 (Starter Seller up to 25 ASINs / Growth Seller 100 / Brand Leader 300 / Enterprise-Aggregator custom) -> custom-needs band -> plans-table section (4 groups/16 rows — a REAL table where the reference's compare anchor lands) -> clients3 -> benefits3 (6) -> process3 (3) -> acc3 why-us (7) -> growth3 -> cs-h -> benefits3 'Before You Choose' (6 considerations) -> testi-h -> acc3 why-invest (10) -> awardband3 -> other-plans grid (9 sol3cards linking RI's other pricing pages) -> locations3 -> growth3 -> growth3 tailored -> faq_block (6) -> askai3; lead=True. Images recompressed q68.
- Verified: balanced, 1 H1, zero dead links, id="plans-table" present; 21 sections, 2,984,787 bytes. Pushed as head 68026af4; live byte-parity exact on RE-CHECK.

### R-301 — 2026-12-01 — /youtube-seo-pricing-p1/ rebuilt to v3 (Pricing programme, 11 of 12)
- Reference inventory: no redirect — 16 sections; centered FORM hero (no photo, extra secondary input below the email field); 4 no-price tiers differentiated only by checklist quantities; custom-needs banner + compare link; comparison table renders (4 columns, 7 groups, 27 rows). Defects: one prose section's heading names a different service (an audit service) while its body concerns this page's service; the process section and the benefits accordion share the same eyebrow label; one table group label misspells the playlist feature — noted, not replicated. The YouTube service page has no plans/table, so tiers were defined fresh, sized by monthly video volume.
- RI flow (18 sections): centered hero (same pattern as R-300) -> plans3 (Starter 4 videos/mo / Growth 8 / Authority 12 / Network custom) -> custom-needs band -> plans-table section (6 groups/20 rows) -> clients3 -> process3 (3) -> blocks3 why-us (6) -> cs-h -> testi-h -> acc3 benefits (10) -> awardband3 -> other-plans grid (9 pricing pages) -> locations3 -> growth3 -> growth3 tailored -> faq_block (6) -> askai3; lead=True. Images recompressed q68.
- Verified: balanced, 1 H1, zero dead links, id="plans-table" present; 18 sections, 2,573,010 bytes. Pushed as head 5f2af1e1; live byte-parity exact on first check.

### R-302 — 2026-12-01 — /cro-pricing-p1/ rebuilt to v3 (Pricing programme, 12 of 12 — PROGRAMME COMPLETE)
- Reference inventory: no redirect — 18 sections; centered FORM hero (its heading frames the offer around organic traffic rather than conversions — mismatch, not replicated); 3 no-price tiers + full-width custom card; comparison table renders far down the page (10 groups/~28 rows; one group has NO rows under it and one group heading is misspelled — their defects; the compare link does not scroll to it). Much of the reference's growth section, locations cards and 12-item accordion body copy refer to a different service than CRO; the FAQ is only 3 items; one client logo fails to load. The CRO service page (R-220) has no plans/table, so tiers were defined fresh, priced by testing capacity.
- RI flow (18 sections): centered hero (same pattern as R-300) -> plans3 (Essentials 1 test/mo / Growth 2 / Scale 4+) -> custom-needs band -> clients3 -> process3 (3) -> growth3 'Stand Out' -> cs-h -> acc3 why-us (7) -> testi-h -> acc3 why-invest (10) -> awardband3 -> plans-table section (4 groups/19 rows) -> other-plans grid (9 pricing pages) -> locations3 -> blocks3 'Why CRO' (6) -> faq_block (6) -> askai3; lead=True. Images recompressed q68.
- Verified: balanced, 1 H1, zero dead links, id="plans-table" present; 18 sections, 2,446,744 bytes. Pushed as head 1935e90d; live byte-parity exact on first check.
- PRICING V3 PROGRAMME COMPLETE: all 12 of 12 pricing pages now v3 (seo-pricing-p1, local-seo-pricing-p1, e-commerce-seo-pricing-p1, enterprise-seo-pricing-p1, seo-starter-pricing-p1, seo-audit-pricing-p1, e-commerce-seo-audit-pricing-p1, content-writing-pricing-p1, aso-pricing-p1, amazon-seo-pricing-p1, youtube-seo-pricing-p1, cro-pricing-p1), all built by pages_pricing3.py (12 PAGES registered). Standing approach held throughout: NO invented prices — every page is proposal-led, plans differentiated by scope (ASINs, videos/month, tests/month, pieces/month, stores/locales), comparison tables show features only. The reference sitemap also lists 3 pricing/plan pages RI does not have (/local-seo-plan/, /seo-plan-lite/, /ai-seo-packages/) — raised with the user 2026-12-01; no decision yet; do not create them unprompted. Remaining generated-template families: Tools, case-study indexes, resources/legal. Never rebuild any of the 12 v3 pricing slugs from build/generate.py.

### R-303 — 2026-12-01 — /local-seo-plan/ rebuilt to v3 (Plan pages add-on, 1 of 3 — user-directed 2026-12-01)
- Context: the 3 plan pages the reference sitemap lists beyond RI's 12 pricing pages (raised in R-302 as an open question). User directed 2026-12-01: build all 3 now, one page at a time, same steps. All 3 slugs already existed as thin generated pages in the manifest (242 pages) — these are rebuilds, not new pages; no manifest change.
- Reference inventory: /local-seo-plan/ REDIRECTS to the reference's flagship /seo-pricing-p1/ — the reference keeps NO distinct local plan page; local appears only as a solutions card, a form checkbox and inline links.
- RI build decision: RI keeps a distinct page (precedents R-190/R-195/R-288/R-295), mirroring the flagship R-291 assembly with a local-plan angle. CONSISTENCY: reuses LOCAL_TIERS/LOCAL_PLANS/LOCAL_TABLE_GROUPS from R-292 so this page and /local-seo-pricing-p1/ agree exactly. Images recompressed q68.
- RI flow (19 sections): phero3 -> plans3 (local tiers) -> clients3 -> benefits3 (6 local) -> awardband3 -> process3 (3) -> acc3 why-us (6) -> growth3 -> cs-h -> testi-h -> acc3 plan factors (6) -> plans-table section (local table; intro links /local-seo-pricing-p1/) -> solutions3 -> quote3 (local testimonial) -> locations3 -> growth3 tailored -> faq_block (7, incl. one distinguishing this page from /local-seo-pricing-p1/) -> askai3; lead=True.
- Verified: balanced, 1 H1, zero dead links, id="plans-table" present; 19 sections, 2,902,443 bytes. Pushed as head 6e0fc74b; live byte-parity exact on RE-CHECK (+45s check showed the old 5,850-byte page mid-propagation).

### R-304 — 2026-12-01 — /seo-plan-lite/ rebuilt to v3 (Plan pages add-on, 2 of 3)
- Reference inventory: /seo-plan-lite/ also REDIRECTS to the flagship /seo-pricing-p1/ — the reference keeps no distinct lite page either.
- RI build decision: RI keeps a distinct page (same precedents, incl. R-303): a single-plan spotlight on RI's Starter tier presented as SEO Plan Lite, with the full flagship comparison table (SEO_TIERS/SEO_TABLE_GROUPS) below so visitors can see where Lite sits and what stepping up adds. One FAQ distinguishes it from /seo-starter-pricing-p1/ (same tier, different lens). Images recompressed q68.
- RI flow (19 sections): phero3 -> single Lite plan card (plan3card pattern, Starter items) + compare link -> clients3 -> benefits3 (6) -> awardband3 -> process3 (3) -> acc3 why-us (6) -> growth3 -> cs-h -> testi-h -> acc3 'Is Lite enough?' (6) -> plans-table section (full SEO table) -> solutions3 -> quote3 -> locations3 -> growth3 tailored -> faq_block (8) -> askai3; lead=True.
- Verified: balanced, 1 H1, zero dead links, id="plans-table" present; 19 sections, 2,753,325 bytes. Pushed as head c4c4ee54; live byte-parity exact on first check.

### R-305 — 2026-12-01 — /ai-seo-packages/ rebuilt to v3 (Plan pages add-on, 3 of 3 — PRICING/PLANS FAMILY COMPLETE)
- Reference inventory: NO redirect — a real distinct page (19 sections): photo hero, 4 no-price tiers, benefits 6, process 3, strategies accordion 6, industries 16, solutions 12, FAQ 5. DEFECT: its compare link points to an anchor with NO table anywhere on the page (clicking lands on the process area) — RI includes a real table, same fix as R-292/R-300. The two RI AI service pages (R-197/R-198) have no plans/table, so the AI tiers were defined fresh.
- RI tiers: Visibility Starter / Visibility Growth / AI Authority / AI Enterprise; table 4 groups/15 rows (Audit & Baseline, Optimisation, Monitoring — platforms tracked 4 core/4 core/6/custom, Reporting & Support).
- RI flow (20 sections): phero3 -> clients3 -> benefits3 (6) -> awardband3 -> plans3 (4 tiers) -> process3 (3) -> acc3 why-us (6) -> growth3 -> cs-h -> testi-h -> acc3 strategies (6) -> plans-table section (real table) -> growth3 tailored -> industries3 -> solutions3 -> quote3 (AI testimonial) -> locations3 -> faq_block (6) -> askai3; lead=True. Images recompressed q68.
- PUSH INCIDENT: the first push attempt failed approval_expired after ~30 min (the action was NOT performed); the user said "push it" (2026-12-01) and the retried push landed.
- Verified: balanced, 1 H1, zero dead links, id="plans-table" present; 20 sections, 2,734,592 bytes. Pushed as head fd6c33e8; live byte-parity exact on RE-CHECK.
- PRICING/PLANS FAMILY COMPLETE: all 15 pricing/plan pages now v3 — the 12 pricing pages (R-291–R-302) plus local-seo-plan, seo-plan-lite and ai-seo-packages; pages_pricing3.py registers 15 PAGES. NO invented prices anywhere; every page proposal-led. Remaining generated-template families: Tools, case-study indexes, resources/legal. Never rebuild any of the 15 v3 pricing/plan slugs from build/generate.py.

### R-306 — 2026-12-01 — /news/ rebuilt to v3 (Resources/Legal programme, 1 of 9 — user-directed 2026-12-01)
- Programme scope: the resources/legal family per generate.py — RESOURCES (news, qna-videos, growth-genius, whitepaper, whitepaper/customer-acquisition-via-seo, whitepaper/seo-playbook, blog) + LEGAL (disclaimer, privacy-policy, sitemap) + terms-of-service (RI-only page, not in generate.py, still on the thin template). Builder created: pages_resources3.py (RES_CSS, rhero3 navy text hero, rphotohero, catpills, rescards, newsband, prosebox, legaldoc styles).
- USER DIRECTION (2026-12-01, mid-programme): SKIP /qna-videos/ and /growth-genius/ — "they belong to them" (the reference's branded content series). Both stay on the thin generated template; do not build them unless the user re-opens. Programme is therefore 9 pages, R-306–R-314.
- Reference inventory (/news/): plain text hero, 4 category pills, newsletter CTA band (no form field), a 4-paragraph prose box, lead form band, ask-AI band. DEFECT: the article listing is EMPTY — no posts, no cards, no pagination; the hero heading is an H2 (no H1 on the page); the prose box's final paragraph stops mid-sentence.
- RI flow (7 sections): rhero3 (proper H1) -> catpills (Blog/Whitepapers/Q&A Videos/Growth Genius) -> rescards 'Featured from the knowledge base' (6 real RI pages: both whitepapers, media-coverage, proven-results, case-study, awards — the listing the reference lacks; no invented articles/dates) -> newsband (gradient; CTA routes to the lead form — RI has no newsletter backend on this site) -> prosebox (4 RI paragraphs with inline links) -> lead form -> askai3. No images (the reference page carries no photography).
- Verified: balanced, 1 H1, zero dead links; 7 sections, 261,980 bytes. Pushed as head 082c7901; live byte-parity exact on first check.

### R-307 — 2026-12-01 — /whitepaper/ rebuilt to v3 (Resources/Legal, 2 of 9)
- Reference inventory: photo hero (library background, left-aligned, rating row with NUMERIC ratings — RI does not copy/invent numbers; RI uses its standard text rating chips), 2-card grid (cover image + category pill + title + direct PDF download, ungated), lead form band, ask-AI band. A large blank gap sits between the grid and the form band.
- RI flow (4 sections): rphotohero (generated library photo; rating chips without numbers) -> 2 wpcards with GENERATED cover art (playbook + acquisition), summary lines and 'Read the whitepaper' links to the detail pages -> lead form -> askai3. RI has no PDFs — the whitepapers are read free on-page (R-308/R-309); no fake download links. Images recompressed q68.
- Verified: balanced, 1 H1, zero dead links; 4 sections, 655,629 bytes. Pushed as head c532e675; live byte-parity exact on RE-CHECK.

### R-308 — 2026-12-01 — /whitepaper/customer-acquisition-via-seo/ rebuilt to v3 (Resources/Legal, 3 of 9)
- Reference inventory: gradient hero (centered pill + H1, large empty space below), 2-column intro/download row (2 prose paragraphs + a cover card whose H2 duplicates the H1, with an ungated PDF button), founder quote band, lead form band, ask-AI band. The page is a TEASER — no whitepaper content on it.
- RI flow (6 sections): rhero3 -> intro row (RI prose + dlcard with the generated acquisition cover; button anchors to the full text — no fake PDF) -> FULL WHITEPAPER published on-page (id="whitepaper-text", 6 chapters, original RI writing: acquisition economics, the query-to-customer funnel, intent architecture, the content/authority engine, honest measurement, a 12-month roadmap) -> quote3 (client testimonial; the reference's founder quote has no RI equivalent) -> lead form -> askai3.
- Verified: balanced, 1 H1, zero dead links; 6 sections, 463,773 bytes. Pushed as head 1838c472; live byte-parity exact on RE-CHECK.

### R-309 — 2026-12-01 — /whitepaper/seo-playbook/ rebuilt to v3 (Resources/Legal, 4 of 9)
- Reference inventory: photo hero (centered pill + H1), two-column block (left: 8 numbered chapter SUMMARIES as a static, non-linked contents list; right: sticky cover/download card, ungated PDF), founder quote band, contributors grid (8 named people), ask-AI band. The chapters themselves are not published on the page.
- RI flow (6 sections): rphotohero centered (generated team photo) -> two-column block: linked contents (anchors) + ALL 8 CHAPTERS IN FULL beside the sticky cover card (original RI writing: audit, intent architecture, technical foundations, content engineering, authority & citations, local layer, AI citations, measure/report/iterate) -> quote3 -> 'Written by the strategy team' section linking /teams/ (REPLACES the contributors grid — RI has no named contributors on record; never invent people) -> lead form -> askai3. Images recompressed q68.
- BUILD FIX during verification: a secbtn call had its (label, href) arguments swapped, producing href="Meet the team" — caught by a bad-href scan before pushing, fixed and rebuilt. (Standing lesson reinforced: scan for non-slash hrefs, not only dead internal links.)
- Verified: balanced, 1 H1, zero dead links, no bad hrefs; 6 sections, 494,402 bytes. Pushed as head d0bdd011; live byte-parity exact on first check.

### R-310 — 2026-12-01 — /blog/ rebuilt to v3 (Resources/Legal, 5 of 9)
- Reference inventory: text hero (left H1), latest-posts feature area (1 large card + 6 small; the large post is DUPLICATED as the first small card), a featured grid + 5 category grids (6 cards each, 43 post-card slots total, with cross-grid duplicates), a centered A-Z topic index (64 pill links), ask-AI band. No search, filters, pagination or lead form.
- RI decision: RI has NO blog posts, authors or dates on record — inventing 43 posts was not an option. The same skeleton is filled with REAL RI pages: rhero (left-aligned variant) -> featured area (SEO Playbook large card with the generated team photo + 5 small real-page cards) -> 4 topic grids of 6 rescards (SEO essentials, AI & LLM search, Content & authority, Growth by industry — all linking live service/industry/tool pages) -> A-Z index generated from the v3 builders' own PAGES registries (services + industries + pricing + resources; 21 letter groups) -> lead form -> askai3.
- Verified: balanced, 1 H1, zero dead links, no bad hrefs; 9 sections, 450,476 bytes. Pushed as head 14f129b3; live byte-parity exact on first check.

### R-311 — 2026-12-01 — /disclaimer/ rebuilt to v3 (Resources/Legal, 6 of 9)
- Reference inventory: centered H1 + ONE prose paragraph + ask-AI band. No subheadings, no date line, no lead form; a large blank expanse under the paragraph.
- RI build: _legalpage helper (rhero3 + legaldoc + last-updated line + askai3). RI's OWN complete disclaimer, written fresh (never the reference's wording): 7 sections — general information, no guarantee of results, case studies & testimonials basis, accuracy, external links, liability, changes & contact. lead=False (the reference has no form here).
- Verified: balanced, 1 H1, zero dead links, no lead form (as designed); 3 sections, 231,676 bytes. Pushed as head 682e0054; live byte-parity exact on first check.

### R-312 — 2026-12-01 — /privacy-policy/ rebuilt to v3 (Resources/Legal, 7 of 9)
- Reference inventory: centered H1 + a single prose document (9 subsections rendered as BOLD TEXT, not headings — no document outline; contact line runs words together), then a lead form section, then ask-AI band. No last-updated line.
- RI build: _legalpage with lead=True. RI's OWN privacy policy, written from how this site actually works: 11 properly headed sections — who we are, information you give us (form fields), information collected automatically, cookies (essential/analytics/marketing), how we use it, sharing (never sold), retention & security, your rights, international transfers (US/Pakistan team), children, changes. Free tools stated to process inputs in-browser.
- Verified: balanced, 1 H1, zero dead links, exactly one lead form; 4 sections, 268,038 bytes. Pushed as head c931c6e6; live byte-parity exact on first check.
- NOTE for the user (also in the completion report): the three legal texts are competent in-house drafts, NOT lawyer-reviewed; governing-law and entity specifics should be confirmed by their lawyer when convenient.

### R-313 — 2026-12-01 — /sitemap/ rebuilt to v3 (Resources/Legal, 8 of 9)
- Reference inventory: graphic hero (centered H1), a 7-group link directory (184 links, plain lists, group headings mostly non-semantic), lead form band, ask-AI band.
- RI build: rhero3 -> directory generated from the v3 builders' own PAGES registries + the manifest: 8 groups (Company, Services 57, Industries 28, Locations 35, Pricing & Plans 15, Free Tools, Case Studies & Clients, Resources & Legal) in the smapgrid/smapcol pattern -> lead form -> askai3. Every link verified against the manifest — zero dead links across the whole directory.
- Verified: balanced, 1 H1, zero dead links; 4 sections, 277,856 bytes. Pushed as head e70a3dcc; live byte-parity exact on RE-CHECK.

### R-314 — 2026-12-01 — /terms-of-service/ rebuilt to v3 (Resources/Legal, 9 of 9 — PROGRAMME COMPLETE)
- No reference page exists (the reference sitemap has no terms page; RI's slug predates the v3 programmes and sat on the thin template at 4,594 bytes). Built in the legal family pattern (_legalpage, lead=True like privacy).
- RI's OWN terms, written fresh: 10 sections — about these terms, using the website, services & proposals (the signed proposal is the contract and prevails over website summaries), no guarantee of results, intellectual property (brief attributed quotation allowed; no republication/resale), free tools as-is, third-party platforms, liability, changes, contact. No governing-law jurisdiction invented — flagged for the user's lawyer in the completion report.
- Verified: balanced, 1 H1, zero dead links, exactly one lead form; 4 sections, 267,264 bytes. Pushed as head 361b0fdc; live byte-parity exact on first check.
- RESOURCES/LEGAL PROGRAMME COMPLETE: 9 of 9 pages v3 (news, whitepaper, whitepaper/customer-acquisition-via-seo, whitepaper/seo-playbook, blog, disclaimer, privacy-policy, sitemap, terms-of-service), all built by pages_resources3.py (9 PAGES). SKIPPED per user direction 2026-12-01: qna-videos and growth-genius remain on the generated template. Remaining generated-template families: Tools (23 pages), case-study indexes (~90 pages). Never rebuild any v3 slug from build/generate.py.

### R-315 — 2026-12-01 — Tools programme opens: /tools/ rebuilt (v3); new builder pages_tools3.py
- User direction (2026-12-01 19:37 PST): build the Tools pages now — one page at a time, WITHOUT waiting for the user's word between pages, push each to the repo, update records. The standing flow rules apply unchanged (clone the reference flow, redesign in RI design/colours, RI-generated images, centred section headings/pills, 72px rhythm, homepage button style).
- NEW builder `build/core/pages_tools3.py`: TOOL_CSS (photo tool hero, tool-card grid with gradient category banners + inline SVG icons, tool panel / fields / result / table / code-block styles for the interactive tools), TOOLS_META registry (all 22 tools with category, icon kind, RI description), tool_cards() renderer. STANDING FUNCTIONALITY RULE for this family: every tool that can genuinely run client-side MUST run — calculators compute, schema generators emit JSON-LD, text tools analyse real input; tools that need live third-party data say so honestly on the page (no faked results).
- REFERENCE INVENTORY (/tools/, browser, Environment 2): only 3 sections — left-aligned photo hero (breadcrumb, pill, H1, lede, 3 check bullets, one CTA, in-hero trust/review row; no stats band), a 21-card UNGROUPED grid with NO heading/search/filters (thumbnail banner + category pill + title + description), closing ask-AI panel + 2x2 stats split band. Defects: huge row gaps, lazy-load blank thumbnails, title duplicated inside banners, inconsistent thumbnails.
- RI BUILD (same flow, RI content): photo hero (RI-generated desk photo; checks = free forever / runs in your browser / built by the SERPLoft(TM) team; CTA -> grid; text-only rating chips, no numeric ratings) -> centred 'All 22 tools' grid of all 22 RI tool cards (reference shows 21; RI has 22 tools — RI's own honest count; banners are RI gradient + icon, no title duplication) -> imported lead form -> askai3 closing band.
- VERIFIED: tag balance clean, exactly 1 H1, 0 dead internal links, 4 sections. Pushed 6bc06289; live byte parity confirmed on the first check (397,778 B).

### R-316 — 2026-12-01 — /tools/cpc-calculator/ rebuilt (v3) — calculator pattern set
- REFERENCE INVENTORY (browser, Environment 2): navy hero with CENTERED title, two columns — calculator card (left: spend + clicks inputs, button-triggered, result REPLACES inputs with an upsell panel) and intro prose (right) — then definition prose, formula section (formula as an IMAGE whose caption wrongly describes CTR — defect), 3 how-to steps, why-it-matters (5 bullets), good-rate prose (5 bullets), FAQ (5, one drifting to CPM — defect), related-tools grid (20 cards INCLUDING a self-link and a misspelt label — defects), a 5-star rating widget, ask-AI band, 4-stat band. No in-flow lead form. Reference prose CLAIMS reverse calculations the tool does not offer (defect).
- RI BUILD (same flow, RI content, reference defects fixed): navy hero (breadcrumb Home / Tools / CPC Calculator, centred H1) with the WORKING calculator card + intro prose; the calculator computes LIVE on input and on the button, and includes the reverse maths the reference only claims (budget -> clicks, goal -> budget). Definition prose -> typeset formula box (no mismatched image) with a worked example -> 3 steps -> why-it-matters (5) -> what-a-good-CPC checks (5, affordability-based, no invented benchmark figures) -> FAQ (5, all on-topic) -> related tools (21 cards, self EXCLUDED) -> lead form -> askai3 -> STATBAND. The floating rating widget is site furniture and is not replicated. JS syntax verified with node --check.
- VERIFIED: tag balance clean, exactly 1 H1, 0 dead internal links, 0 bad hrefs, 11 sections, 21 related cards. Pushed 48bfd592; live byte parity confirmed (283,860 B).

### R-317 — 2026-12-01 — /tools/cpm-calculator/ rebuilt (v3)
- Calculator pattern (R-316) applied: navy two-column hero with the WORKING CPM calculator (spend + impressions -> CPM, live on input and on the button, plus reverse maths: budget -> impressions and reach goal -> budget), definition prose, typeset formula with worked example ($2,000 / 250,000 impressions = $8.00 CPM), 3 steps, why-it-matters (5), good-CPM checks (5, viewability/audience-based, no invented benchmark figures), FAQ (5), related tools (21, self excluded), lead form, askai3, STATBAND. JS verified with node --check.
- VERIFIED: tag balance clean, exactly 1 H1, 0 dead links, 0 bad hrefs, 11 sections. Pushed 2cec89c2; live byte parity confirmed (283,502 B).

### R-318 — 2026-12-01 — /tools/ctr-calculator/ rebuilt (v3)
- Calculator pattern (R-316): WORKING CTR calculator (clicks + impressions -> CTR %, live + button; reverse maths: doubled impressions -> clicks, doubled click goal -> impressions needed; clicks-per-thousand context line), definition prose, typeset formula with worked example (3,200 / 100,000 = 3.2%), 3 steps, why-it-matters (5), good-CTR checks (5, position/intent-aware, no invented benchmark figures), FAQ (5), related tools (21, self excluded), lead form, askai3, STATBAND. JS verified with node --check.
- VERIFIED: tag balance clean, exactly 1 H1, 0 dead links, 0 bad hrefs, 11 sections. Pushed c46a67dd; live byte parity confirmed (283,699 B).

### R-319 — 2026-12-01 — /tools/cpa-calculator/ rebuilt (v3)
- Calculator pattern (R-316): WORKING CPA calculator (spend + conversions -> CPA, live + button; reverse maths for budget and goal), definition prose (including the conversion-definition warning), typeset formula with worked example ($5,000 / 125 = $40.00), 3 steps, why-it-matters (5), good-CPA checks (5, value-based, no invented figures), FAQ (5), related tools (21, self excluded), lead form, askai3, STATBAND. JS verified with node --check.
- VERIFIED: tag balance clean, exactly 1 H1, 0 dead links, 0 bad hrefs, 11 sections. Pushed b8c23091; live byte parity confirmed (283,504 B).

### R-320 — 2026-12-01 — /tools/conversion-rate-calculator/ rebuilt (v3)
- Calculator pattern (R-316): WORKING conversion-rate calculator (visitors + conversions -> rate %, live + button; the reverse panel is an UPLIFT projection — what a 50% relative rate lift adds at identical traffic), definition prose, typeset formula with worked example (460 / 20,000 = 2.3%), 3 steps, why-it-matters (5), good-rate checks (5, action-weighted, no invented averages), FAQ (5), related tools (21, self excluded), lead form, askai3, STATBAND. JS verified with node --check.
- VERIFIED: tag balance clean, exactly 1 H1, 0 dead links, 0 bad hrefs, 11 sections. Pushed 181455fb; live byte parity confirmed (283,605 B).

### R-321 — 2026-12-01 — /tools/roas-calculator/ rebuilt (v3) — calculators complete (6 of 6)
- Calculator pattern (R-316): WORKING ROAS calculator (revenue + spend -> ROAS as ratio and %, live + button; optional gross-margin field computes BREAK-EVEN ROAS (1 / margin) and states whether the campaign clears it), definition prose (ROAS-is-not-profit caveat), typeset formula with worked example ($21,000 / $5,000 = 4.20x; break-even 2.50x at 40% margin), 3 steps, why-it-matters (5), good-ROAS checks (5, break-even-based, no invented figures), FAQ (5), related tools (21, self excluded), lead form, askai3, STATBAND. JS verified with node --check.
- VERIFIED: tag balance clean, exactly 1 H1, 0 dead links, 0 bad hrefs, 11 sections. Pushed 206d3442; live byte parity confirmed (283,707 B).
- CALCULATOR GROUP COMPLETE: CPC, CPM, CTR, CPA, conversion rate, ROAS — all six genuinely compute in the browser. Next: the five schema generators (FAQ first, as the pattern).

### R-322 — 2026-12-01 — /tools/faq-schema-generator/ rebuilt (v3) — schema-generator pattern set
- REFERENCE INVENTORY (browser, Environment 2; generator TESTED working there): centred text hero (no photo) -> two-column generator card (repeatable Q/A rows with add/remove on the left, LIVE JSON-LD output + icon-only copy control on the right) -> prose explainer -> benefits as a numbered list of 4 -> 4 steps -> dark example code block -> 3 use-case subsections -> FAQ (5) -> related tools (20, INCLUDING self and a misspelt label) -> ask-AI + 2x2 stats band. Defects: empty rows are emitted as empty JSON entries; the how-it-works copy describes a generate button and options that do not exist; the brand name is misspelt in one heading.
- RI BUILD (same flow, RI content, defects fixed): thero_text navy hero -> WORKING generator (genpanel: dynamic Q/A rows, add/remove, live FAQPage JSON-LD, EMPTY ROWS OMITTED, LABELLED copy button with confirmation, one sample row pre-filled) -> explainer prose carrying the honest eligibility caveat (Google restricts FAQ rich results to authoritative government/health sites; the markup still serves other engines and AI assistants) -> 4 numbered benefits (blocks3) -> 4 steps (process3) -> example JSON-LD in a dark code block -> 3 use cases (blocks3) -> FAQ (5) -> related tools (21, self excluded) -> lead form -> askai3 -> STATBAND. New shared helpers thero_text() and genpanel() serve the remaining four generators. JS verified with node --check.
- VERIFIED: tag balance clean, exactly 1 H1, 0 dead links, 0 bad hrefs, 12 sections. Pushed 0eb39658; live byte parity confirmed (283,179 B).

### R-323 — 2026-12-01 — /tools/article-schema-generator/ rebuilt (v3)
- Schema-generator pattern (R-322): WORKING Article JSON-LD generator — headline, description, image URL, author name + Person/Organization type, publisher + logo, published/modified date fields; output rebuilds live, empty optional fields are OMITTED, labelled copy button. Explainer prose, 4 benefits (blocks3), 4 steps, dark example block, 3 use cases, FAQ (5), related tools (21, self excluded), lead form, askai3, STATBAND. JS verified with node --check.
- VERIFIED: tag balance clean, exactly 1 H1, 0 dead links, 0 bad hrefs, 12 sections. Pushed 5cf203a7; live byte parity confirmed (283,055 B).

### R-324 — 2026-12-01 — /tools/breadcrumb-schema-generator/ rebuilt (v3)
- Schema-generator pattern (R-322): WORKING BreadcrumbList generator — repeatable name+URL levels with add/remove, positions assigned automatically in row order, live JSON-LD, empty levels omitted, labelled copy button; two sample levels pre-filled. Explainer prose, 4 benefits, 4 steps, dark example block, 3 use cases, FAQ (5), related tools (21, self excluded), lead form, askai3, STATBAND. JS verified with node --check.
- VERIFIED: tag balance clean, exactly 1 H1, 0 dead links, 0 bad hrefs, 12 sections. Pushed 897bb533; live byte parity confirmed (282,698 B).

### R-325 — 2026-12-01 — /tools/person-schema-generator/ rebuilt (v3)
- Schema-generator pattern (R-322): WORKING Person JSON-LD generator — name, job title, organisation (worksFor), profile URL, photo, email, telephone and a sameAs textarea (one link per line -> array); live output, empty fields omitted, labelled copy button. Explainer prose (entity/sameAs rationale), 4 benefits, 4 steps, dark example block, 3 use cases, FAQ (5), related tools (21, self excluded), lead form, askai3, STATBAND. JS verified with node --check.
- VERIFIED: tag balance clean, exactly 1 H1, 0 dead links, 0 bad hrefs, 12 sections. Pushed 010dfa5a; live byte parity confirmed (282,844 B).

### R-326 — 2026-12-01 — /tools/product-schema-generator/ rebuilt (v3) — schema generators complete (5 of 5)
- Schema-generator pattern (R-322): WORKING Product JSON-LD generator — name, description, image, brand, SKU, product URL, price, currency select (8 ISO codes) and availability select (InStock/OutOfStock/PreOrder/BackOrder) building a Product + Offer block live; empty optional fields omitted; labelled copy button. Explainer prose carries the accuracy rule (schema price/availability must match the page) and the FAQ states ratings are only for genuine review data. 4 benefits, 4 steps, dark example block, 3 use cases, FAQ (5), related tools (21, self excluded), lead form, askai3, STATBAND. JS verified with node --check.
- VERIFIED: tag balance clean, exactly 1 H1, 0 dead links, 0 bad hrefs, 12 sections. Pushed 6425d28b; live byte parity confirmed (283,606 B).
- SCHEMA GROUP COMPLETE: FAQ, Article, Breadcrumb, Person, Product — all five generate valid JSON-LD live in the browser. Next: the text tools (word counter first, as the pattern).

### R-327 — 2026-12-01 — /tools/word-counter/ rebuilt (v3) — text-tool pattern set
- REFERENCE INVENTORY (browser, Environment 2; tool TESTED live there): centred text hero -> tool card (textarea + only TWO live counts, Words and Characters, plus an embedded lead-gen band inside the card) -> intro prose -> thin why-use paragraph -> 4 steps -> benefits/use-cases as plain prose -> audience (4 subsections) -> features (4 subsections) -> FAQ (7) -> related tools (20, including self + a misspelt label) -> rating prompt + ask-AI. Defect: the prose describes metrics the tool does not show.
- RI BUILD (same flow, RI content): thero_text hero -> WORKING counter panel: textarea with EIGHT live metrics (words, characters, characters without spaces, sentences, paragraphs, unique words, reading time at 200 wpm, speaking time at 130 wpm), copy + clear buttons, explicit privacy note (counting is local; nothing uploaded) -> intro prose -> why-use as a proper 4-point list -> 4 steps -> benefits (blocks3) -> who-uses-it (blocks3, 4) -> FAQ (6) -> related tools (21, self excluded) -> lead form -> askai3 -> STATBAND. JS verified with node --check.
- VERIFIED: tag balance clean, exactly 1 H1, 0 dead links, 0 bad hrefs, 12 sections. Pushed e2af61b7; live byte parity confirmed (285,208 B).

### R-328 — 2026-12-01 — /tools/keyword-density-checker/ rebuilt (v3)
- Text-tool pattern (R-327): WORKING density analyser — paste text for live tables of top single words (stop words excluded), 2-word and 3-word phrases with counts and density %, total word count, and an optional target-keyword field reporting its exact count and density. Explainer prose and guidance sections are deliberately honest: density is a diagnostic mirror, there is NO magic percentage, and stuffing is called out as a spam signal. 4 steps, reading-results blocks, FAQ (5), related tools (21, self excluded), lead form, askai3, STATBAND. JS verified with node --check.
- VERIFIED: tag balance clean, exactly 1 H1, 0 dead links, 0 bad hrefs, 11 sections. Pushed b853b707; live byte parity confirmed (282,716 B).

### R-329 — 2026-12-01 — /tools/domain-age-checker/ rebuilt (v3)
- Text/checker pattern: WORKING live lookup — the browser queries rdap.org (RDAP) directly, extracts the registration event, computes age in years/months/days plus total days, and shows the expiry event where published. Honest failure paths: registries that do not publish RDAP data get a plain-language explanation and a MANUAL fallback calculator (registration date -> age) in the same panel. Explainer prose retires the age-as-ranking-factor myth explicitly. 4 steps, why-it-matters (4), FAQ (5), related tools (21, self excluded), lead form, askai3, STATBAND. JS verified with node --check. NOTE: the live RDAP round-trip itself can only be exercised in a real browser session; the code paths (success, no-date, fetch failure) all terminate in a user-facing state.
- VERIFIED: tag balance clean, exactly 1 H1, 0 dead links, 0 bad hrefs, 10 sections. Pushed 3502eedf; live byte parity confirmed (282,119 B).

### R-330 — 2026-12-01 — /tools/keyword-generator/ rebuilt (v3)
- REFERENCE INVENTORY (browser, Environment 2; tool TESTED there): centred text hero + generator card (seed field + country dropdown) whose results open in a MODAL — exactly 10 rows with keyword/competition/searches/bid columns; the competition column shows the same undefined value on every row and the modal close icon is broken (defects); features prose CLAIMS difficulty and trend data the table does not contain (defect); how-it-works has NO steps at all.
- RI BUILD (same flow, RI content): thero_text hero -> WORKING pattern-based generator: one seed produces 100+ ideas in five intent groups (12 question forms, 15 commercial modifiers, comparisons, guide angles, 52 alphabet variations) rendered inline as tables with a one-click copy-all. HONESTY RULE APPLIED: no search volumes or difficulty figures are shown, because a browser-only tool has no live keyword database — the page says so plainly and points to SERPLoft(TM)/research for validated data (the reference's unexplained live-looking volume table is not imitated). Intro prose -> 6 features (blocks3) -> why-patterns-first (blocks3, 3) -> 4 real steps -> FAQ (5) -> related tools (21, self excluded) -> lead form -> askai3 -> STATBAND. JS verified with node --check.
- PUSH INCIDENT: the first combined build+push exec was interrupted by a service restart; the build had completed locally (283,137 B) but the push had not run (live still the old page). Verified the built file afresh and pushed separately — landed as 8972a36b.
- VERIFIED: tag balance clean, exactly 1 H1, 0 dead links, 0 bad hrefs, 11 sections. Live byte parity confirmed (283,137 B).

### R-331 — 2026-12-01 — /tools/rank-checker/ rebuilt (v3) — live-data pattern set
- REFERENCE INVENTORY (browser, Environment 2; tool TESTED there): navy text hero with the tool card inside (keyword + ~240-country dropdown + optional domain) whose results open in a MODAL showing a live-looking top-10 table from their backend; the test showed the country selector apparently IGNORED (US selected, India-oriented results returned — defect), the modal close icon broken, and the body is a long unbroken prose run (one section is a heading with no body — defect).
- RI BUILD (same flow, RI content): RI has no SERP data pipeline behind a browser page, so the tool is built honestly around what genuinely works: a MANUAL CHECK HELPER — keyword + domain + country fields, a button that opens a de-personalised Google search (pws=0, gl=<country>, num=100) in a new tab, a position field, and a private check LOG (localStorage, latest 50, clearable) rendered as a table. The panel explains in plain language why instant in-browser positions would be fabricated. Prose follows the reference's structure with visual components: why monitoring matters -> how tracking works (blocks3, 3) -> using rank data (blocks3, 3) -> the Search Console method as 5 real steps (process3) -> FAQ (5) -> related tools (21, self excluded) -> lead form -> askai3 -> STATBAND. JS verified with node --check.
- VERIFIED: tag balance clean, exactly 1 H1, 0 dead links, 0 bad hrefs, 11 sections. Pushed 3c07e3c0; live byte parity confirmed (283,017 B).

### R-332 — 2026-12-01 — /tools/rank-tracker/ rebuilt (v3)
- Live-data pattern (R-331): the page presents SERPLoft(TM) tracking honestly — no fake live data. WORKING interactive: a TRACKING-PLAN BUILDER (domain + keyword list + cadence -> monthly check volume and portfolio guidance, with one-click copy of the keyword list) that sizes the job and routes to the proposal form for actual setup. Then benefits3 (6: scheduled checks, location truth, device split, full history, SERP features, alerts), 4 process steps, checker-vs-tracker bullet section linking the R-331 checker, FAQ (5), related tools (21, self excluded), lead form, askai3, STATBAND. JS verified with node --check. (One build crash en route: benefits3 takes (heading, items) — fixed before push.)
- VERIFIED: tag balance clean, exactly 1 H1, 0 dead links, 0 bad hrefs, 10 sections. Pushed ca6c25f3; live byte parity confirmed (281,919 B).

### R-333 — 2026-12-01 — /tools/ai-visibility-checker/ rebuilt (v3)
- REFERENCE INVENTORY (browser, Environment 2; tool TESTED there): the landing page carries NO tool — its buttons open a separate subdomain app (brand + URL + optional prompts) which, on submit, shows NO result at all: a lead-gate modal demands contact details first, so no anonymous result exists. The landing page itself is explainer prose + 3 platform preview mock cards + 5 measurement cards + a sparse CTA band + 3 steps + 4 report-content subsections + 4 improvement subsections + FAQ (5) + lead form + ask-AI + stats; defects include an H1 naming a DIFFERENT product, mismatched platform lists between page and app, and mock report images whose identical placeholder numbers contradict their own bar lengths.
- RI BUILD (same flow, RI content): a WORKING on-page AI-READINESS SELF-CHECK — brand/website fields plus 10 scored questions across the four signal families (entity & knowledge, quotable content, third-party proof, technical access); computes a 0-100 score with an honest band verdict and the three weakest areas with the first fix for each. The panel states plainly that this is a readiness check, not a live query of the AI platforms, and that instant AI scores shown without questions are invented. Explainer prose -> 5 signal families (blocks3) -> why it matters -> 3 steps -> what a full audit contains (blocks3, 4) -> how to improve (blocks3, 4) -> FAQ (5) -> related tools (21, self excluded) -> lead form -> askai3 -> STATBAND. JS verified with node --check.
- VERIFIED: tag balance clean, exactly 1 H1, 0 dead links, 0 bad hrefs, 13 sections. Pushed 3fa7cac3; live byte parity confirmed (288,654 B).

### R-334 — 2026-12-01 — /tools/http-status-checker/ rebuilt (v3)
- Live-data pattern: WORKING browser-based checker — fetch with CORS first (true status code + final URL after redirects, with a plain-English meaning per code), honest fallbacks in order: no-cors reachability ("reachable — status hidden", never a guessed code), then a clear no-answer state. The panel explains the CORS rule openly. Content: status-code reference table (8 codes that matter), why status codes are an SEO fundamental, the five common findings (chains, soft 404s, orphaned migrations, blocked crawlers, intermittent 5xx), 4 steps, FAQ (5), related tools (21, self excluded), lead form, askai3, STATBAND. JS verified with node --check.
- VERIFIED: tag balance clean, exactly 1 H1, 0 dead links, 0 bad hrefs, 11 sections. Pushed aed048fb; live byte parity confirmed (283,571 B).

### R-335 — 2026-12-01 — /tools/website-links-counter/ rebuilt (v3)
- Live-data pattern: WORKING link counter with two modes — Fetch & count (CORS-permitting sites) and paste-HTML analysis (works for every site); DOMParser-based counting of total/internal/external/nofollow with the complete link-by-link table (URL, type, rel). Failure of the fetch route explains CORS plainly and routes to paste mode. Content: why link counts matter, four reading-the-counts questions, 4 steps, FAQ (5), related tools (21, self excluded), lead form, askai3, STATBAND. JS verified with node --check.
- VERIFIED: tag balance clean, exactly 1 H1, 0 dead links, 0 bad hrefs, 10 sections. Pushed 12383b5c; live byte parity confirmed (281,778 B).

### R-336 — 2026-12-01 — /tools/search-sense/ rebuilt (v3)
- WORKING search-intent classifier: weighted linguistic signal rules across the four intents (navigational, transactional, commercial investigation, informational); output = dominant verdict, the exact matched signals, any secondary intent, per-intent score bars, and per-intent build advice; zero-signal queries default honestly to informational with an instruction to confirm on the live SERP. Content: the four intents (blocks3), why intent is the first SEO question, 4 steps (including the SERP-confirmation step), FAQ (5), related tools (21, self excluded), lead form, askai3, STATBAND. JS verified with node --check.
- VERIFIED: tag balance clean, exactly 1 H1, 0 dead links, 0 bad hrefs, 10 sections. Pushed 76490c70; live byte parity confirmed (283,013 B).

### R-337 — 2026-12-01 — /tools/seo-extension/ rebuilt (v3) — TOOLS FAMILY COMPLETE (23/23)
- REFERENCE INVENTORY (browser, Environment 2): a thin product page for a REAL Chrome extension sold under a sister brand name (not the site's own brand — defect): split hero with video + install button -> blue feature section (6 feature areas in an accordion with ONE swapping screenshot; 5 of 6 descriptions hidden until clicked; the screenshot's own demo data shows a meta description flagged over-length — defect) -> 4 benefit cards -> repeated install CTA band -> ask-AI band. No FAQ, no steps, no related tools, no lead form in the main flow.
- RI BUILD (same flow, RI content, honest adaptation): RI publishes NO browser extension, so there is deliberately NO install button and the page says why, in its own section ("The Straight Answer"). In its place the page IS the extension experience: a WORKING on-page snapshot analyser — fetch a URL (CORS-permitting) or paste any page's HTML — reporting title/meta with lengths, canonical, meta robots (noindex flagged), H1 count, image alt coverage, word count, internal/external link counts, JSON-LD blocks with @types, Open Graph coverage, each row graded Good/Check/Fix, plus the H1–H3 heading outline. Then the reference's six feature areas as visible blocks (not hidden in an accordion), 4 benefits of the no-install model, 4 steps, FAQ (5), related tools (21, self excluded), lead form, askai3, STATBAND. JS verified with node --check.
- VERIFIED: tag balance clean, exactly 1 H1, 0 dead links, 0 bad hrefs, 11 sections. Pushed 709ab33f; live byte parity confirmed (287,300 B).
- FAMILY CLOSE: all 23 Tools pages are now v3 and live (index + 22 tools, R-315–R-337). Every tool that can genuinely run in a browser runs: 6 calculators, 5 schema generators, word counter, density checker, domain-age (live RDAP), keyword generator, HTTP status, links counter, search-intent classifier, SEO snapshot; the four that need live third-party data (rank checker, rank tracker, AI visibility) state their limits on the page and give a working honest alternative instead of fabricated results. The ONLY remaining generated-template family is the case-study indexes (~90 pages). qna-videos + growth-genius remain SKIPPED per user direction (2026-12-01).

### R-338 — 2026-12-01 — Site-wide audit + indexing fixes (commit 619808b6)
- USER DIRECTIVE (2026-12-01 23:12 PST): case studies stay parked; decorate header and footer; remove the "no index" tag so search engines index the site's pages; screen the entire site page by page for Infidigit traces (name, logo, images), bugs, loading issues, tools issues, site-speed issues, and meta title/description/alt-text issues.
- AUDIT (all 243 manifest pages + homepage; meta audited head-scoped because inline SVG icons carry their own <title> elements; brand greps run with data URIs stripped — base64 blobs otherwise false-positive on substrings like "dazzi"/"lorem"):
  - Infidigit traces: ZERO. No Infidigit/InfiGrowth names, URLs or placeholder text in any page's text; also zero Dazzi/lorem text. Nothing to remove.
  - Dead internal links: ZERO site-wide. Alt text: every <img> on the site carries an alt attribute. H1: exactly 1 per page except the 2 India redirect stubs (0, by design).
  - noindex: exactly 2 pages — the local-seo-india + seo-consulting-india redirect stubs.
  - robots.txt DID NOT EXIST — engines requesting it were served the homepage HTML (200, 2,497,237 B). sitemap.xml existed and was already complete (243 <loc> = homepage + 242, incl. tools + Pakistan pages, no India stubs) but lastmod dates were stale (2026-11-20).
  - Meta overages: 14 titles >62 chars (worst: homepage 99, rank-checker 72, bfsi 70); 41 descriptions >168 chars (worst: whitepaper/seo-playbook 225, usa-virginia-seo 203). 77 short descriptions are mostly the parked case-study template pages (out of scope).
  - Speed: heaviest pages were the pre-R-292 location pages at ~4.0–4.3 MB (embedded data-URI photos).
- FIXES PUSHED (619808b6, verified live after ~3 min propagation): noindex meta removed from both India stubs (stubs keep canonical + meta-refresh to the Pakistan pages; the repo-root _redirects 301s fire first anyway); real robots.txt created (User-agent: * / Allow: / / Sitemap: https://rankintelligence.net/sitemap.xml); sitemap.xml lastmod refreshed per family (tools/pricing/locations/resources 2026-12-01, industries/services 2026-11-29). Verified live: robots.txt serves correctly, stub noindex count 0, sitemap shows 2026-12-01 for tools/word-counter.

### R-339 — 2026-12-01/02 — Header/footer decoration, meta trims, image recompression, lazy loading — mass rebuild of all 179 built pages (records head: this entry; final content head 1cd730e8)
- HEADER (tpl-header.html + homepage inline markup): new slim navy top utility bar (gradient #0A1445→#102088) carrying only grounded facts — office cities "Orlando, FL · Islamabad" and the published phone +44 7782 259462 (tel: link + wa.me/447782259462 WhatsApp link); gradient hairline under the header (green→blue→orange, header.site::after), sticky shadow, nav-link hover underline animation (CSS only; R-181 header-fit block and nav.main specificity respected). Decoration CSS tagged "R-338 chrome decoration" in tpl-style.html + the homepage's inline style.
- FOOTER (tpl-footer.html + homepage inline): gradient top hairline (footer.site::before), green underline bars under footer column headings, back-to-top button (#toTop — fixed circular navy button, appears after 600px scroll, smooth-scrolls to top; markup + tiny script live in the footer template so every built page gets it). BUG FIX: the footer's "Terms" link pointed to /sitemap/ — now /terms-of-service/ (the page built at R-314).
- META TRIMS at builder source (13 titles, 42 descriptions; all hand-composed per page, meaning preserved; final titles ≤62 chars incl. the " | Rank Intelligence" suffix assemble() appends, descriptions ≤168): 28 location descriptions (pages_locations3.py), 7 pricing descriptions (pages_pricing3.py), 5 tools descriptions + 11 tools titles (pages_tools3.py), 2 resources descriptions (pages_resources3.py), 2 industries titles (pages_industries3.py — assemble() call ONLY; the identical H1 strings deliberately untouched). Homepage title 99→54 chars ('Rank Intelligence – AI-Powered Search Marketing Agency') edited directly in repo index.html. Post-rebuild audit: ZERO title/description overages among the 179 built pages.
- SPEED: 212 source photos >300 KB recompressed to the R-292 standard (WebP q68, method 6, width cap 1600 px) — 102.5 MB → ~25 MB (77.5 MB saved); 3 stragglers done separately (svc3-seo-hero 261→63 KB, services hero portrait 286→61 KB, about intro sign 259→58 KB). Shared section files trimmed modestly (sec-testi-h −30 KB, sec-clients-h −34 KB, sec-perf-h −56 KB, sec-kb-h −26 KB; sec-cs-h images were already efficient — no gain). LAZY LOADING: build_core.assemble() now adds loading="lazy" decoding="async" to every body/lead-form <img> except the first in the body (hero stays eager); header/footer logos stay eager by construction.
- RESULT SIZES: heaviest page (Phoenix location) 4,284 KB → 2,744 KB; typical v3 page ~2.4–2.9 MB. Residual weight is architectural: each self-contained page embeds the shared case/testimonial/client stacks, and push-files is text-only so images cannot be externalised into files.
- REBUILD: all 178 assemble()-based pages rebuilt (pages_services3 first, services hub last per the SVCSTYLE extraction rule) + the homepage file. Every rebuilt page verified locally: chrome present (topbar + toTop + R-338 CSS), tag balance clean, exactly 1 H1, 0 dead links, 0 bad hrefs, JS node --check OK.
- PUSH: the push-files request-body limit was probed empirically — 4.26 MB and 4.72 MB of files succeed, 5.42 MB and 9.0 MB return HTTP 413 — so batches were packed at ≤4.85 MB (best-fit-decreasing + dissolve). Sequence: indexing fixes 619808b6; b01 homepage+about+history 506c0bf7; probe pair (industries automotive+b2b) e36a3b88; d01–d12 (d01 187453b5 … d06 6fcdde93); d13 approval timed out (action NOT performed) and the run paused — resumed on the user's "push it" (2026-12-02): d13–d70 pushed in loops (a second approval timeout paused at d71, resumed on the user's word again); the d71–d92 loop was interrupted by a service restart with 26 of 51 files landed — the remaining 25 were identified by live parity check, repacked as e01–e12 and all pushed; final content head 1cd730e8.
- VERIFIED: full live byte-parity sweep across all 179 pages — first pass flagged 7 services pages still serving old bytes (deploy propagation lag); a re-check minutes later confirmed all 7 matched. ALL 179 PAGES BYTE-PARITY LIVE with the new header/footer, trimmed meta, lazy loading and compressed images.
- STATE: the parked case-study indexes (59), get-demo, seo-company and seo-agency remain on the generated template with the old chrome, per the user's park direction; qna-videos + growth-genius remain skipped. Next register number: R-340.

### R-340 — 2026-12-02 — Rendering fixes (two CSS placement bugs), megamenu icons + animated featured graphics, sitemap rebuilt to the reference flow (final content head ff65cba9; stragglers cee871ac/29073ee3)
- USER REPORT (2026-12-02): many of the 179 built pages do not render properly; most show coding above the header; the sitemap page is not built in a decorated style like the reference's; add related dynamic animation/motion graphics to each megamenu dropdown's right side; add related icons to each megamenu item.
- DIAGNOSIS 1 (the "coding above the header"): the R-339 decoration CSS was appended to tpl-style.html AFTER its closing </style> tag, so it sat in the <head> as raw text — browsers dump it at the top of the body on every assemble()-built page (all 178; the homepage's own copy was inserted correctly and was unaffected). Why the R-339 verification missed it: checks covered string presence, tag balance, links and byte parity — never CSS containment or rendered output.
- DIAGNOSIS 2 (found by browser QA of the rebuilt sitemap): three builders passed their page CSS to assemble() UNWRAPPED — IND3_CSS (industries, 27 pages), RES_CSS (resources, 9) and TOOL_CSS (tools, 23) are raw CSS strings and assemble() inserts the css= argument verbatim, so those 59 pages had been dumping their page CSS as visible text and rendering without their page styles SINCE their v3 builds. The working builders' constants carry their own <style> wrappers, which is why only these three families were affected. FIX: all three constants (plus the new SM_CSS) wrapped in <style>...</style> at definition.
- FIX 1: the R-338 block in tpl-style.html moved INSIDE the style element (before </style>); R-340 megamenu CSS added the same way, and mirrored into the homepage's inline style.
- MEGAMENU ICONS: all 99 dropdown links (plus the 3 "View All" links) now carry a small topic-matched inline SVG icon (search, target, cart, pin, globe, sparkles, clipboard, building, code, gauge, trophy, star, etc. — mapped by slug keywords with a list-icon fallback), applied identically to tpl-header.html and the homepage's inline header; links are flex rows, icon warms to green and nudges on hover.
- MEGAMENU ANIMATED FEATURED GRAPHICS: each of the 7 featured cards gained a topic-related animated SVG motif (pure CSS keyframes, transform/opacity only, prefers-reduced-motion respected): Organic Search — crawling dashed growth chart + pulsing data points; Reviews — five twinkling stars; SERPLoft™ — slowly rotating gear + orbiting dot; Why Choose Us — shield with drawing check + pulse ring; Meet an Expert — calendar check + ringing arcs; Award-Winning — trophy with sparkles; Proven Results — growing bars + rising arrow. Browser QA pixel-confirmed the gear rotation and orbit; the chart's dash crawl was judged subtle and was strengthened (dash 10/7, 1.1s cycle).
- SITEMAP REBUILT to the reference's rendered flow (visual inventory, Environment 2): navy hero with centered H1 + green rule + an ORIGINAL hanging-sign illustration (sign suspended from an orange dot, sitemap tree diagram in RI colors — concept follows the reference, artwork is RI's own), then a plain 3-column link directory (8 groups from the same registries/manifest — Company, Case Studies & Clients, Pricing & Plans, Free Tools, Industries, Services wide with two sub-columns, Locations, Resources & Legal; 0 dead links), Ask AI band + stats band closing, lead form. QA found one defect — the hero eyebrow stretched full-width because .c2eyebrow is display:block — fixed with an inline-block override (d3bc7dd5).
- PUSH: samples first (homepage/tools/sitemap/word-counter/B2B: 7deb73d3, 09f5d5ad) and browser-QA'd BEFORE the mass push (homepage + services clean; word counter styled with live counts verified by typing; B2B fully styled; sitemap styled, one eyebrow defect fixed). The f-batch run was interrupted by a service restart at 14/177 files live; the remaining 163 were parity-identified and repacked as g01–g87 — all pushed OK (one network timeout at g05 verified not-landed and retried). Final sweep flagged 3 stragglers still on the old build (get-started, industries/seo-for-ott, aso-pricing-p1) — re-pushed (cee871ac, 29073ee3) and re-verified. ALL 179 PAGES BYTE-PARITY LIVE.
- NEW STANDING CHECKS (added to the per-page verification standard): (1) stray-CSS detector — strip <style>/<title>/<meta>/<link> and the document prologue from the head; any residue fails the page (all 179 pass); (2) any template-level change gets a rendered-browser visual QA on samples before the mass push.
- STATE: the only pages still on the generated template are the 59 parked case-study indexes plus get-demo, seo-company, seo-agency (the user directed their build next — R-341 onward) and the 2 skipped pages (qna-videos, growth-genius). Next register number: R-341.

### R-341 — 2026-12-02 — /get-demo/ built (v3) to the reference's get-demo flow (c4693a24; QA fix f4099ee7)
- USER DIRECTIVE (2026-12-02): build the three remaining standalone pages — /get-demo/, /seo-company/, /seo-agency/ — one at a time, cloned from the reference's flow, redesigned in RI's design/colors, fresh images, centered pills/headings, homepage padding/pill/button standards, push + records per page.
- INVENTORY (rendered browser, Environment 2): the reference /get-demo/ is a landing page — bright-blue hero (left: H1 + 3-step vertical timeline: Understand Your Goals / Craft Your Winning Strategy / Launch and Grow; right: sticky white proposal-form card), then a trust section on the same blue ("right growth partners") with a card grid (200+ clients, awards, 5.0 Clutch, 100+ awards banner, 60+ testimonials, 135+ success stories); no footer on the reference page.
- RI BUILD (new builder pages_standalone3.py): navy-gradient hero, RI H1, the same 3-step timeline in RI words, and RI'S REAL LEAD FORM imported into a white sticky card (regex-extracted from tpl-lead.html — import, never rebuild; exactly 1 lead-form, id="lead" anchor for the header CTA). Trust section with RI'S OWN figures only (100+ brands scaled, 50+ awards with badge images, top-rated card with stars — NO numeric rating, none on record — a real testimonial from TESTIS, 18 documented case studies with a fresh generated team photo gd-stories.webp, q68). Ask AI closing; standard RI header/footer retained (the reference's missing footer is its landing-page choice, not replicated). Verified: balanced, 1 H1, 0 dead links, 0 bad hrefs, JS OK, stray-CSS NONE; parity MATCH.
- BROWSER QA caught two defects, both fixed (f4099ee7): (1) the form rendered with narrow native inputs — the shared stylesheet scopes ALL lead-form field styling to the .leadright column class, which the extracted form's new card lacked; the card now carries the leadright class. (2) The star icons rendered gigantic — STARS' sizing (.stars svg 14px) lives in RES_CSS, which this page does not load; GD_CSS now sizes them (18px) scoped to the card. Lesson (joins the R-340 set): extracted components carry class-scoped CSS dependencies — when importing a component into a new context, check which classes its styles hang from. Re-QA (browser, 2026-12-02) PASSED both fixes: form fields full-width and styled, stars 18px in a row, cards even height, rest of the page clean. One QA observation stands as a TEMPLATE trait, not a page defect: the shared lead form's "Tell us about your business" field (lf-biz) is a single-line <input type="text"> in tpl-lead.html itself — identical on the homepage and every lead form site-wide; left unchanged per the import-as-is rule and flagged to the user as an optional template-level change.

### R-342 — 2026-12-02 — /seo-company/ built (v3), flagship SEO flow with a company angle (732ed700)
- INVENTORY FINDING: the reference's /seo-company/ REDIRECTS to its flagship SEO services page (seo-search-engine-optimization) — the analogue of RI's own flagship. Per the R-190/R-195/R-288 precedent (reference redirects ≠ RI merges), RI keeps a DISTINCT page: the flagship's 19-section flow with a company angle (scale, team depth, process maturity, reporting).
- BUILD (pages_standalone3.py, shared _seo_page composition on the services3 stack): hero3 with a fresh generated company-team photo (seo-company-hero.webp, q68), clients3, benefits3 (6, company voice), awardband3, challenges accordion (6), homepage case-studies section, why-us blocks (6), homepage testimonials, 8-step process3, plans3 cards (RI's 4 SEO tiers) + full packages table (RI's own flagship data), SEO-growth accordion (5), industries3, solutions3, quote3, locations3, 6 FAQs, askai3, lead form. Verified: 19 sections, balanced, 1 H1, 0 dead/bad links, JS OK, stray-CSS NONE, title 32 / desc 152; parity MATCH. Browser QA: full PASS — every section renders styled, no raw code.
- NOTE: the first push attempt (2d140a3e) fired before the build ran — the appended builders landed after the file's __main__ block, so the script KeyError'd and the push re-committed the OLD template file unchanged (no harm: identical bytes). The __main__ block was moved to the end of the file and the real build pushed as 732ed700. (Standing lesson re-confirmed: keep __main__ last; chain build+push so a failed build blocks the push.)

### R-343 — 2026-12-02 — /seo-agency/ built (v3), flagship SEO flow with an agency angle (ac740be4); sitemap group fix; standalone family closed
- Same reference finding as R-342: /seo-agency/ redirects to the same flagship page. RI's page uses the identical 19-section flow with an AGENCY angle — partnership copy throughout (dedicated strategist, no lock-in contracts, named team, honest reporting), distinct H1/benefits/challenges/why-us/process/growth/FAQs from /seo-company/; fresh generated strategy-session hero photo (seo-agency-hero.webp, q68). Verified: 19 sections, all checks clean, parity MATCH.
- SITEMAP FIX (same commit): build_sitemap3's Company group now also lists /seo-company/ and /seo-agency/ (they were missing from the directory); sitemap rebuilt and parity-verified.
- FAMILY STATE: the standalone trio is complete — 182 of 243 pages now built. The ONLY pages left on the generated template are the 59 case-study indexes (PARKED at the user's direction) and the 2 skipped pages (qna-videos, growth-genius). PAGE_STATUS.md updated to match. Next register number: R-344.

### R-344 — 2026-12-02 — Case-study detail pages programme opens: /case-study/booking-com/ (a4582b50)
- USER DIRECTIVE (2026-12-02): build Case Study pages — take 10, modify them according to RI's client list (names already on the site), change slugs to the client names, do NOT copy the reference's cases; clone ONE reference page's flow, redesign in RI design/colors, fresh images, centered pills/headings, homepage standards, one page at a time, push + records.
- METHOD: the flow was inventoried visually from ONE reference detail page (a website-development case study): photo hero + breadcrumb + highlighted-metric headline + client logo card; two-column body (article: The Client → The Objective → The Challenge → testimonial slot → The Solution numbered workstreams → The Result with big metric + benefit cards → The Conclusion; sidebar: 4-stat card + related cases); browse-pills row; lead form; Ask AI; stats. RI substitutions, all disclosed: the testimonial slot carries the case's documented headline metric as a pull-stat (RI holds NO per-client quotes on record — none invented); the sidebar stats are RI's (21 testimonials / 100+ brands / 50+ awards / 18 case studies); every case is one of RI's OWN 18 documented cases (core_data.json) with EXACTLY its recorded metrics — narratives are qualitative and invent no figures, dates, quotes or people. Slugs are NEW nested URLs /case-study/<client>/ (site total grows 243 → 253).
- NEW BUILDER: build/core/pages_casestudies3.py — CS_CSS (<style>-wrapped), shared _case_page composition, per-case data dicts; fresh generated hero photo per case (q68, 64–175 KB).
- THE 10 (user asked for 10): Booking.com, BYJU'S, Fabletics, Casper, Instacart, Qatar Airways, Monzo Bank, Adobe, OpenCare, Adzuna — a spread across travel, education, fashion, household, grocery, banking, media, healthcare and employment.
- /case-study/booking-com/: SEO Strategy; +520% organic traffic (RI's recorded figure and the site's own floatchip case). Client logo from client_logos. Verified: balanced, 1 H1, 0 dead links (favicon.svg false positive aside), stray-CSS NONE, title 42 / desc 137; live parity MATCH.

### R-345 — 2026-12-02 — /case-study/byjus/ (4168e067)
- BYJU'S (Education): link building & content marketing; +1200% traffic growth (recorded). Logo on record. All checks clean; parity MATCH.

### R-346 — 2026-12-02 — /case-study/fabletics/ (519a30c6)
- Fabletics (Fashion): link building strategy; +215% organic traffic growth (recorded). Logo on record. All checks clean; parity MATCH.

### R-347 — 2026-12-02 — /case-study/casper/ (6fb23007)
- Casper (Household & Sleep): PPC; +350% leads and +4,000% non-branded clicks (both recorded). Logo on record. All checks clean; parity MATCH.

### R-348 — 2026-12-02 — /case-study/instacart/ (ec777022)
- Instacart (Shopping): local SEO & GMB optimisation; +2,200% revenue (recorded). NO logo on record (standing gap) — hero card uses a text wordmark, consistent with prior pages. All checks clean; parity MATCH.

### R-349 — 2026-12-02 — /case-study/qatar-airways/ (4bc2406e)
- Qatar Airways (Travel): Google Ads; +1,600% engagement and +700% reservations (both recorded). Logo on record. All checks clean; parity MATCH.

### R-350 — 2026-12-02 — /case-study/monzo-bank/ (cab3187e)
- Monzo Bank (Banking & Fintech): ASO & content marketing. The recorded case carries NO percentage — the Result section leads with the recorded qualitative outcome (boosted app reach & visibility) as phrase metrics; nothing numeric invented. Logo on record. All checks clean; parity MATCH.

### R-351 — 2026-12-02 — /case-study/adobe/ (928e4913)
- Adobe (Digital Media): website design & page-speed optimisation for Adobe.com. No percentage on record — qualitative phrase metrics only. Logo on record. All checks clean; parity MATCH.

### R-352 — 2026-12-02 — /case-study/opencare/ (8d2a18ff)
- OpenCare (Healthcare): PPC; +350% lead generation and +240% conversion rate (both recorded). Logo on record. All checks clean; parity MATCH.

### R-353 — 2026-12-02 — /case-study/adzuna/ (e6addf15) + sitemap integration (4b9caa51); 10-case programme complete
- Adzuna (Employment): ASO & PPC; +950% app installs (recorded). Logo on record. All checks clean; parity MATCH — all 10 case pages live and byte-parity exact.
- SITEMAP INTEGRATION (same day): the sitemap PAGE's Case Studies & Clients group now leads with the 10 detail pages (proper client-name labels via an override map in build_sitemap3); sitemap.xml regenerated with the 10 URLs inserted after the hub — 253 <loc> total. Both pushed and verified (the link checker's "dead" flags for the 10 are the known manifest false positive — the pages are live).
- FAMILY STATE: 192 of 253 pages now built (182 prior + 10 new). Still on the generated template: the 59 case-study INDEX pages (hub, topic/industry/named-client indexes, *-clients) — the detail pages link to them via the browse-pills row; building the indexes remains a separate programme whenever the user directs it. Remaining of RI's 18 cases without detail pages: BioDigital, MyVitaminStore.pk, 123Reg.co.uk, Current Bank, IDEO, SetApp, The Vitamin Shoppe, Floyd — available for a second batch of 8 on the user's word. Next register number: R-355.

### R-354 — 2026-12-02 — Case-study QA fix: related-card padding (9b75d0c3, 8b980fbc, e3373b9b)
- Browser QA of /case-study/booking-com/ passed everything (hero, article flow, sidebar stats, browse pills, stats band, Ask AI, lead form — no raw code, no broken images) EXCEPT one defect: the sidebar related-card descriptions touched the card's left border — the card body was an inline <span>, so its padding did not apply around the block description inside. Fix at source: .csrelcard .b is now display:block in CS_CSS; all 10 pages rebuilt and re-pushed in 3 batches; live parity re-verified 10/10. Next register number: R-355.

### R-355 — 2026-12-02 — Case-study batch 2 opens: /case-study/biodigital/ (ab42d7bb)
- USER DIRECTIVE (2026-12-02): build the NEXT 10 case studies the same way. COUNT NOTE: RI's documented client list holds 18 cases in total; 10 were built in R-344–R-353, so exactly 8 remain — this batch is those 8 (BioDigital, MyVitaminStore.pk, 123Reg.co.uk, Current Bank, IDEO, SetApp, The Vitamin Shoppe, Floyd). No clients invented to reach 10. Same method: reference detail flow, RI cases only, exact recorded metrics, fresh hero photo per case, client-name slugs under /case-study/.
- /case-study/biodigital/ (Healthcare Technology): SEM & Google Ads; +4,000% customer interest and +300% leads (both recorded). NO logo on record — hero card uses a text wordmark (standing gap, as with Instacart). All checks clean (favicon.svg false positive aside); parity MATCH.

### R-356 — 2026-12-02 — /case-study/myvitaminstore/ (3df5c751)
- MyVitaminStore.pk (Healthcare & Wellness Retail): Facebook Ads; +500% organic revenue (recorded — note the channel is Facebook Ads per RI's record). No logo on record — wordmark. All checks clean; parity MATCH.

### R-357 — 2026-12-02 — /case-study/123reg/ (b7bd6622)
- 123Reg.co.uk (Internet & Domains): social media marketing & SEM; +430% revenue growth in the domain-selling business (recorded). Logo on record. All checks clean; parity MATCH.

### R-358 — 2026-12-02 — /case-study/current-bank/ (e2268d27)
- Current Bank (Banking & Fintech): semantic SEO; +800% mobile app installs (recorded). Logo on record. All checks clean; parity MATCH.

### R-359 — 2026-12-02 — /case-study/ideo/ (dcc90b8d)
- IDEO (Media Production & Design): UX & website design. No percentage on record — qualitative phrase metrics only (better user experience; SEO-optimised website). Logo on record. All checks clean; parity MATCH.

### R-360 — 2026-12-02 — /case-study/setapp/ (3b0d8b3b)
- SetApp (Software & Apps): web development. No percentage on record — qualitative phrase metric (website visibility uplifted). Logo on record. All checks clean; parity MATCH.

### R-361 — 2026-12-02 — /case-study/vitamin-shoppe/ (4357f0dc)
- The Vitamin Shoppe (Healthcare & Wellness Retail): 5-step SEO & link building. No percentage on record — the recorded outcome is top ("ultimate") SERP rankings, stated as a phrase metric. Logo on record. All checks clean; parity MATCH.

### R-362 — 2026-12-02 — /case-study/floyd/ (a94fff8e)
- Floyd (Household & Furniture): off-page optimisation; +400% organic revenue and 10x growth recorded across the program (the record's "10x" carries no label of its own, so it is presented unadorned — no metric invented for it). Logo on record. All checks clean; parity MATCH — batch 2's 8 pages all live.

### R-363 — 2026-12-02 — Sitemap integration for batch 2 (089650b0); all 18 RI cases now have detail pages
- The sitemap PAGE's Case Studies & Clients group now lists all 18 detail pages with proper client-name labels (label map extended in build_sitemap3); sitemap.xml extended the same way — 261 <loc> total. First push attempt was interrupted by a service restart; live state was checked (still 253), the push repeated once, and both files verified live (261 locs; sitemap page parity MATCH).
- FAMILY STATE: pages_casestudies3.py now holds ALL 18 of RI's documented cases as detail pages — the case-study detail family is COMPLETE against the current client list. Site state: 200 of 261 pages built. Still on the generated template: the 59 case-study INDEX pages only (hub, topic/industry/named-client indexes, *-clients), plus the 2 skipped pages. If RI signs new clients, their cases join core_data first, then get pages by the same builder. Next register number: R-364.

### R-364 — 2026-12-02 — /case-study/ HUB rebuilt to the reference hub flow (f1d935be)
- USER DIRECTIVE (2026-12-02): build the "Case Studies" hub page. Reference hub inventoried VISUALLY first (rendered browser): pastel two-column hero (breadcrumb, H1, subtext, avatar row, partner logos, white 2×2 stats card; photo right with floating badges + AI pill) → listing with a sticky left "Filter By" sidebar (accordions: Goals / Solutions / Brands / Industries) beside a 3-column card grid (card = photo, small logo, headline with green metric; ~172 cards, no pagination) with 3 featured VIDEO cards interspersed → dark inline lead band → Ask AI row + repeated stats → footer.
- RI BUILD (build_hub() in pages_casestudies3.py; run `python3 pages_casestudies3.py hub`): pastel hero with RI's own H1 ("Success Stories That Turn Search Into Revenue"), homepage faces row, 3 award badges, 2×2 stats card with RI figures (18 documented case studies / 100+ brands / 1,200% peak growth / 50+ awards), fresh generated office photo with floating badges (+1,200% peak growth; SERPLoft™) and an Ask-AI pill. Filter sidebar accordions link to RI's real pages: Goals (5 index pages), Solutions (9), Brands (all 18 detail pages), Industries (13) — JS accordion, one open at a time (node-checked). Grid: ONE featured wide navy card (Booking.com, both metrics, "Read Full Case Study →") + 17 standard cards — every one of the 18 documented cases exactly once, each card linking to its detail page, headline metric highlighted green. Closing: stats band + Ask AI + standard lead form.
- SUBSTITUTIONS (recorded): the reference's 3 featured VIDEO cards become 1 featured case card (RI has no case videos — none invented); the reference's dark mini-form band and sticky bottom bar are NOT replicated — RI keeps its standard full lead form, as on every v3 page; the reference's stats figures are theirs — RI's card uses RI's own documented figures only.
- VERIFIED: tag balance OK, exactly 1 H1, 18 case cards total, zero dead links (all filter targets resolve to real RI pages), zero bad hrefs, stray-CSS NONE, accordion JS syntax OK. Pushed f1d935be; live byte-parity MATCH after ~3 min propagation. SITE STATE: 201 of 261 built; 58 index pages remain on the template (+ 2 skipped). Next register number: R-365.

### R-365 — 2026-12-02 — 17 named-client index pages REMOVED completely (deletes + 260d0ad2 + fae657a1)
- USER DIRECTIVE (2026-12-02): remove the 17 named-client index pages (the *-marketing-case-studies slugs carrying the REFERENCE's client names — Karagiri, Myntra, Mochi Shoes, Cult Fit, Metro Shoes, Manyavar, Superbalist, Finnable, Dun & Bradstreet, HDFC Life, Teapigs, ICICI PruLife, Spinny, Extramarks, Flipkart Seller Hub, Nethradhama, Planet Smart City) from the website completely, without traces — menus, sitemap, sitemap page, everywhere.
- TRACE SCAN FIRST: the only references anywhere in the deployed site were the pages themselves, sitemap.xml and the sitemap page — no menu, footer, hub or detail-page links pointed to them.
- REMOVAL: all 17 files deleted from the GitHub repo via the API (one commit each); removed from sitemap.xml (261 → 244 URLs) and from the sitemap page (rebuilt from the manifest, 0 references); removed from pages-manifest.json (242 → 225) and from build/generate.py's slug list so no rebuild can resurrect them; local staging copies deleted.
- 404 FIX: the deleted URLs initially returned the HOMEPAGE with HTTP 200 — Cloudflare Pages' fallback, because the site had no root 404.html (any nonsense URL behaved the same). A branded root 404.html (RI header/footer, "This page doesn't exist", home + case-studies buttons, noindex) was added (fae657a1). VERIFIED LIVE: all 17 URLs return 404; a nonsense URL returns 404; homepage and hub still 200.
- SITE STATE: 201 of 244 pages built; 41 case-study index pages remain on the generated template (17 topic/service, 11 industry, 13 *-clients) + 2 skipped. Next register number: R-366.

### R-366 — 2026-12-02 — Q&A Videos + Growth Genius REMOVED completely (deletes + 124-batch mass push, final head d04abe00)
- USER DIRECTIVE (2026-12-02): remove /qna-videos/ and /growth-genius/ completely, without traces — both menus, sitemap, sitemap page, everywhere. (These were the 2 pages skipped in the R-306 programme at the user's direction; now removed outright.)
- TRACE SCAN: unlike the R-365 pages, these two WERE linked site-wide — both sat in the header mega menu (Discover panel: "SEO Q&A" and "Growth Genius", tpl-header.html) and as pills on the News page ("Browse the knowledge base"); plus sitemap.xml, the sitemap page, the page manifest and generate.py's RESOURCES list. No footer links.
- REMOVAL: both anchors deleted from tpl-header.html; both pills removed from the News builder (pages_resources3) and the News page rebuilt; both slugs removed from pages-manifest.json (225 → 223), generate.py and sitemap.xml (244 → 242 URLs); the sitemap page rebuilt (0 references); both page files deleted from the GitHub repo via the API; the two anchors were then stripped from all 200 built HTML files that embed the shared header (homepage included) — 203 files changed in total.
- PUSH: 124 size-capped batches. The first run was interrupted by a service restart after ~64 batches; live byte-comparison identified the 60 un-pushed batches, which were re-pushed (one batch, r366-99, was skipped by a shell read quirk and pushed separately — d04abe00).
- VERIFIED LIVE: /qna-videos/ and /growth-genius/ return 404; sitemap.xml has 242 <loc>; homepage, /services/, /news/, /sitemap/ and /case-study/ all serve ZERO references to either slug; full 203-file live byte-parity sweep clean. The only remaining mentions of the two names are inside the project's own historical records (Register/STATUS/SITEMAP_INFIDIGIT docs) — not on any page, menu or sitemap.
- SITE STATE: 201 of 242 pages built; 41 case-study index pages remain on the generated template; nothing is in the skipped category any more. Next register number: R-367.

### R-367 — 2026-12-02 — Topic/service case-study INDEX programme opens: /seo-case-studies/ (ddc1d7ab)
- USER DIRECTIVE (2026-12-02): build the 17 topic/service case-study indexes, one page at a time, following the standing clone/redesign method. Reference category page inventoried VISUALLY first (infidigit.com/seo-case-studies/): pastel two-column hero (NO breadcrumb on category pages; faces row, award logos, white 2×2 stats card, photo right with floating badges + AI pill) → sticky Filter By sidebar (Goals + Solutions PRE-EXPANDED, Brands/Industries collapsed) + 3-column card grid → category content (centred H2 with orange underline, two further H2 sections, 6-item toolkit list) → "Our Solutions" 9-card grid → Ask AI row + repeated stats → footer. The reference's video cards and sticky mini-form are NOT replicated (no RI videos; standard RI lead form kept, as on the hub).
- RI BUILD: INDEXES registry + build_index() added to pages_casestudies3.py (run `python3 pages_casestudies3.py <index-slug>`). Each page: hub-style hero (category H1/sub, first matching case's photo), filter sidebar with the current category's link marked active, the category's OWN documented cases as cards (mapped from each case's recorded service/metric/industry — 36 assignments across 17 pages), centred category prose + 6-item toolkit, solutions3 grid, stats band, Ask AI, lead form. FOUR categories have NO documented RI case (amazon-seo, llm, gaming-seo, fantasy-sports): those pages carry an honest "No published case studies in this category yet" panel plus the full 18-case explore grid — nothing invented.
- /seo-case-studies/ (ddc1d7ab): 4 cards — Booking.com, Current Bank, The Vitamin Shoppe, Floyd. All checks clean (favicon/root false positives aside).

### R-368 — 2026-12-02 — /aso-case-studies/ (f7db1e5a)
- 2 cards: Monzo Bank, Adzuna. All checks clean; parity in the R-384 sweep.

### R-369 — 2026-12-02 — /cro-case-studies/ (f3903a2b)
- 3 cards: OpenCare (conversion +240% on record), IDEO (UX), Adobe (page speed). All checks clean.

### R-370 — 2026-12-02 — /local-seo-case-studies/ (bfcfd850)
- 1 card: Instacart (+2,200% revenue). All checks clean.

### R-371 — 2026-12-02 — /content-writing-case-studies/ (006cf9e1)
- 2 cards: BYJU'S, Monzo Bank. All checks clean.

### R-372 — 2026-12-02 — /website-development-case-studies/ (0e90aac5)
- 3 cards: Adobe, IDEO, SetApp. All checks clean.

### R-373 — 2026-12-02 — /amazon-seo-case-studies/ (451b8582)
- EMPTY category (no documented RI Amazon case): honest empty panel + all-18 explore grid. All checks clean.

### R-374 — 2026-12-02 — /link-building-case-studies/ (0f8e025c)
- 4 cards: BYJU'S, Fabletics, The Vitamin Shoppe, Floyd. All checks clean.

### R-375 — 2026-12-02 — /llm-case-studies/ (9b416a53)
- EMPTY category (no documented RI AI-search case): honest empty panel + all-18 explore grid. All checks clean.

### R-376 — 2026-12-02 — /website-traffic-case-studies/ (83cac8b2)
- 3 cards: Booking.com, BYJU'S, Fabletics. All checks clean.

### R-377 — 2026-12-02 — /revenue-growth-case-studies/ (5ca554e7)
- 4 cards: Instacart, MyVitaminStore.pk, 123Reg, Floyd. All checks clean.

### R-378 — 2026-12-02 — /leads-generation-case-studies/ (09b8f2e7)
- 3 cards: Casper, OpenCare, BioDigital. All checks clean.

### R-379 — 2026-12-02 — /app-downloads-case-studies/ (afa50902)
- 3 cards: Monzo Bank, Adzuna, Current Bank. All checks clean.

### R-380 — 2026-12-02 — /product-sales-case-studies/ (ca3e1654)
- 2 cards: MyVitaminStore.pk, 123Reg. All checks clean.

### R-381 — 2026-12-02 — /travel-industry-seo-case-studies/ (3289021f)
- 2 cards: Booking.com, Qatar Airways. All checks clean.

### R-382 — 2026-12-02 — /gaming-seo-case-studies/ (cbc2be3e)
- EMPTY category (no documented RI gaming case): honest empty panel + all-18 explore grid. All checks clean.

### R-383 — 2026-12-02 — /fantasy-sports-case-studies/ (bc52c1a8)
- EMPTY category (no documented RI fantasy-sports case): honest empty panel + all-18 explore grid. All checks clean.

### R-384 — 2026-12-02 — Index programme close: parity 17/17 + visual QA (2 fixes → R-385)
- Full live byte-parity sweep: 17/17 MATCH. Browser visual QA of /seo-case-studies/: layout fully confirmed (hero, pre-expanded filters, 4 cards, centred sections with orange rules, toolkit, solutions grid, stats, Ask AI, lead form). Two fixable issues found: (1) the Solutions accordion list was clipped mid-item by its 300px scroll cap; (2) each index hero photo duplicated its first case card's photo. (The Vitamin Shoppe card's lack of a green figure is NOT a defect — that case is qualitative, with no percentage on record.)
- SITE STATE: 218 of 242 pages built. Remaining on the generated template: 24 pages — the 11 industry case-study indexes + 13 *-clients pages.

### R-385 — 2026-12-02 — QA fixes: accordion height + hero photo de-duplication
- HUB_CSS: .csacc-b max-height 300px → 480px so the 9-item Solutions list displays in full (the 18-item Brands list still scrolls, as intended). _idx_hero: hero photo now uses the category's SECOND case photo (or the hub photo for single-case and empty categories) so it never duplicates the first card.
- Hub + all 17 indexes rebuilt and re-pushed (7 batches); live parity re-verified 18/18. Next register number: R-386.

### R-386 — 2026-12-02 — Industry case-study INDEX programme opens: /e-commerce-case-studies/ (a3aa11d7)
- USER DIRECTIVE (2026-12-02): build the 11 industry case-study indexes, one page at a time, same standing clone/redesign method. REFERENCE CHECK: the reference's industry index URL (/healthcare-case-studies/) returns its 404 page — the reference has no live equivalent at that URL, so per precedent (R-190/R-288) RI builds its own pages in the CONFIRMED category-index flow (inventoried from /seo-case-studies/, R-367). Industry pages open the INDUSTRIES filter group instead of Goals/Solutions (build_index now honours a per-index 'open' key; _ixi() entries).
- Case→industry mapping (from each case's documented industry; 20 assignments): e-commerce 4 (Casper D2C, Instacart platform, Floyd D2C, MyVitaminStore.pk store); healthcare 4; B2B 2 (Adzuna, 123Reg); travel 2; beauty & fitness 2 (Fabletics, Vitamin Shoppe sports nutrition); BFSI 2; arts & entertainment 2 (Adobe, IDEO); fashion 1 (Fabletics); edtech 1 (BYJU'S). Automobile and Real Estate have NO documented RI case → honest empty panel + all-18 explore grid. SetApp (software, no matching industry index) appears in no industry index — not forced.
- /e-commerce-case-studies/ (a3aa11d7): 4 cards. All checks clean; parity in the R-397 sweep.

### R-387 — 2026-12-02 — /automobile-case-studies/ (df70d8ea)
- EMPTY category (no documented RI automotive case): honest empty panel + all-18 explore grid. All checks clean.

### R-388 — 2026-12-02 — /b2b-seo-case-studies/ (b890ca27)
- 2 cards: Adzuna, 123Reg. All checks clean.

### R-389 — 2026-12-02 — /travel-case-studies/ (2bcf85fb)
- 2 cards: Booking.com, Qatar Airways. All checks clean. (Distinct page from the topic index /travel-industry-seo-case-studies/.)

### R-390 — 2026-12-02 — /beauty-fitness-case-studies/ (562483d0)
- 2 cards: Fabletics, The Vitamin Shoppe. All checks clean.

### R-391 — 2026-12-02 — /fashion-seo-case-studies/ (517b7a2a)
- 1 card: Fabletics. All checks clean.

### R-392 — 2026-12-02 — /bfsi-case-studies/ (8dd256e6)
- 2 cards: Monzo Bank, Current Bank. All checks clean.

### R-393 — 2026-12-02 — /healthcare-seo-case-studies/ (0cb9c699)
- 4 cards: OpenCare, BioDigital, MyVitaminStore.pk, The Vitamin Shoppe. All checks clean.

### R-394 — 2026-12-02 — /edtech-case-studies/ (9872220d)
- 1 card: BYJU'S. All checks clean.

### R-395 — 2026-12-02 — /real-estate-case-studies/ (c82a302c)
- EMPTY category (no documented RI property case): honest empty panel + all-18 explore grid. All checks clean.

### R-396 — 2026-12-02 — /arts-entertainment-case-studies/ (7d597995)
- 2 cards: Adobe, IDEO. All checks clean.

### R-397 — 2026-12-02 — Industry index programme close: parity 11/11 + visual QA (polish → R-398)
- Full live byte-parity sweep: 11/11 MATCH. Browser visual QA of /healthcare-seo-case-studies/: layout fully confirmed (Industries filter group open with Healthcare marked, 4 cards, centred sections, toolkit, solutions, stats, Ask AI, lead form; no code, no overlaps, no broken images). Two polish items flagged: card headlines highlighted only the FIRST recorded metric figure green; a wide gap between the card grid and the category prose.

### R-398 — 2026-12-02 — Polish: all metric figures green + padding trim (hub + 28 indexes)
- _hl_line now wraps EVERY recorded metric figure that appears verbatim in a card headline in the green .csm span (token-safe two-pass replacement). Listing sections' bottom padding cut to 24px and the category-prose section's top padding to 36px. Hub + all 28 index pages (17 topic + 11 industry) rebuilt and re-pushed; live parity re-verified 29/29 (first push run was interrupted by a service restart at 11/29 — the 18 remaining files were identified by byte check and re-pushed).
- SITE STATE: 229 of 242 pages built. Remaining on the generated template: 13 pages — the *-clients category pages (the final family). Next register number: R-399.

### R-399 — 2026-12-03 — CLIENTS category programme opens: /healthcare-clients/ (cb7c7104)
- USER DIRECTIVE (2026-12-03): build the 13 *-clients category pages, one at a time, same standing method. Reference page inventoried VISUALLY first (infidigit.com/healthcare-clients/ EXISTS, unlike its industry indexes): light left-aligned hero (breadcrumb, pill, H1, intro, 3 checkmark bullets, CTA, review strip) → horizontal industry-pill filter row → a vertical stack of HORIZONTAL case cards (photo left, text right, small client logo top-right, headline, paragraph, read-more, results figures) — no standalone logo grid → gradient CTA banner → single testimonial quote card → solutions grid → lead form → Ask AI row → metrics band.
- RI BUILD (build_clients() + CLIENT_PAGES in pages_casestudies3.py; run `python3 pages_casestudies3.py <clients-slug>`): services-style hero (breadcrumb Home › Case Studies › category, "Our Clients" pill, 3 honesty checks, partner logos, faces, photo + peak-growth chip, STATBAND) → centred category pill row (13 pages, current green) → wide horizontal case cards for the category's documented cases (photo, logo, service tag, headline with green metrics, sub, results figures, read-the-case-study link) → homepage CTA band → "More <Category> Clients" logo-chip strip for category clients without a case on that page (from CLIENT_INFO) → centred prose → ONE real testimonial quote card (deterministic pick from TESTIS) → solutions3 → stats → Ask AI → lead form. Categories with no documented clients (automobile, fantasy-sports) carry the honest empty panel + all 18 cases as wide cards.
- /healthcare-clients/ (cb7c7104): 4 wide cards (OpenCare, BioDigital, MyVitaminStore.pk, Vitamin Shoppe). All checks clean; parity in the R-412 sweep.

### R-400 — 2026-12-03 — /travel-clients/ (5dac3332)
- 2 wide cards: Booking.com, Qatar Airways. All checks clean.

### R-401 — 2026-12-03 — /bfsi-clients/ (34b50790)
- 2 wide cards (Monzo, Current Bank) + 1 chip (BlockFi). All checks clean.

### R-402 — 2026-12-03 — /e-commerce-clients/ (1063676b)
- 4 wide cards (Casper, Instacart, Floyd, MyVitaminStore.pk) + 2 chips (Fabletics, Vitamin Shoppe — their cases sit under other categories). All checks clean.

### R-403 — 2026-12-03 — /b2b-clients/ (489b2e35)
- 2 wide cards (Adzuna, 123Reg) + 8 chips (Adobe, IDEO, Criteo, Dialpad, Salesloft, Phonexa, goTenna, Brew Interactive). All checks clean.

### R-404 — 2026-12-03 — /fashion-clients/ (f0400b6c)
- 1 wide card: Fabletics. All checks clean.

### R-405 — 2026-12-03 — /beauty-fitness-clients/ (76bdcf48)
- 2 wide cards: Fabletics, The Vitamin Shoppe. All checks clean.

### R-406 — 2026-12-03 — /edtech-clients/ (92dcb121)
- 1 wide card: BYJU'S. All checks clean.

### R-407 — 2026-12-03 — /aso-clients/ (b776177c)
- 2 wide cards: Monzo, Adzuna (the two documented ASO engagements). All checks clean.

### R-408 — 2026-12-03 — /cro-clients/ (066944c1)
- 3 wide cards: OpenCare, IDEO, Adobe. All checks clean.

### R-409 — 2026-12-03 — /arts-entertainment-clients/ (c0bb2460)
- 2 wide cards: Adobe, IDEO. All checks clean.

### R-410 — 2026-12-03 — /automobile-clients/ (98052bf1)
- EMPTY category: honest panel + all 18 cases as wide cards. All checks clean.

### R-411 — 2026-12-03 — /fantasy-sports-clients/ (0567b4fd)
- EMPTY category: honest panel + all 18 cases as wide cards. All checks clean.

### R-412 — 2026-12-03 — Clients programme close: parity 13/13 + visual QA (button fix → R-413)
- Full live byte-parity sweep: 13/13 MATCH. Browser visual QA of /b2b-clients/: layout fully confirmed (hero with checks, pill row with B2B active, 2 wide cards, CTA band, 8 logo chips, prose, quote card, solutions, stats, Ask AI, lead form; no code, no overlaps, no broken images). One defect: the hero's "See Case Studies" button rendered solid green — the .btn-o class has no rule in this CSS stack.

### R-413 — 2026-12-03 — Clients hero button fix
- CL_CSS now carries explicit .svchero .btn-g (green) and .svchero a.btn-o (white, ink border) rules. All 13 clients pages rebuilt and re-pushed (5 batches); live parity re-verified 13/13.
- **SITE STATE: 242 of 242 pages built. No page remains on the old generated template.** The full Rank Intelligence rebuild (homepage + services 57 + industries 27 + locations 35 + pricing 15 + resources/legal 9 + tools 23 + core 11 + standalone 3 + case hub + 18 case details + 28 indexes + 13 clients pages) is complete. Next register number: R-414.

### R-416 — 2026-12-03 — FULL SITE AUDIT (user-directed): 242 pages + tools — 2 fixes, everything else clean
- USER DIRECTIVE (2026-12-03): check the entire site, audit all pages and tools, fix bugs/issues, confirm header/footer on all pages, no on-page or technical issues, design properly implemented.
- STATIC AUDIT (all 242 pages + 404.html, script at ~/workspace/rileak-batches/audit/audit1.py): header + footer markers (topbar, main nav, proposal pill, back-to-top, Orlando + Islamabad offices) present on EVERY page; ZERO dead internal links; ZERO stray CSS; ZERO reference-brand traces (data-URI-stripped scan); canonicals all correct; no noindex outside the 404; every image has alt text; no duplicate IDs; titles/descriptions within limits; exactly 1 H1 per page. All 31 unique inline script blocks pass node --check (0 JS errors).
- LIVE SWEEP: all 242 sitemap URLs return HTTP 200 and are byte-identical to the repo build (242/242).
- BROWSER QA: /location/usa-dallas-seo/ full scroll PASS (header/footer, all sections styled, no code/overlaps/broken images; honesty check PASS — no fake local office, remote-service copy explicit). TOOLS functional tests PASS with exact expected results: ROAS calculator (5000/1000 → 5.00x / 500%; break-even 2.50x at 40% margin) and word counter (test sentence → 8 words / 64 characters / 2 sentences).
- FIXES APPLIED: R-414 — /location/usa-seo-services/ title + H1 differentiated from /seo-services-usa/ (was an exact duplicate pair). R-415 — 404 page gained a meta description. (The audit parser's "stray /script" flag on 404.html was a false positive — script tags balance 3/3 and sit correctly before </body>.)
- NOTED, NOT CHANGED (by design / judgment): lead-form consent checkbox is pre-checked (the user's locked homepage form design); location plan cards carry no prices (proposal-led model, standing rule); city hero photo alt texts describe the stock photos (page copy is explicit about remote service). Next register number: R-417.

### R-417 — 2026-12-03 — Record addendum: R-414 and R-415 (the two audit fixes, committed before R-416)
- R-414 (commit 2b3bd16c): /location/usa-seo-services/ — assemble() title and hero H1 changed from "SEO Services in the USA" to "SEO Services Across the USA", ending the exact title/H1 duplication with /seo-services-usa/. Page rebuilt and pushed; live parity confirmed in the R-416 sweep.
- R-415 (commit 780127cc): 404.html — meta description added (the audit's only missing-description page). Pushed; live in the R-416 sweep.
- These two entries were committed during the audit run and are recorded here to keep the register complete; the audit itself is R-416. Next register number: R-418.

### R-418 — 2026-12-03 — Topic icons added to Solutions cards + Industries tiles (samples)
- USER DIRECTIVE (2026-12-03): check all pages and add related icons/images to the "Solutions" and "Industries" sections on all internal pages (not the homepage).
- BEFORE: solutions3() cards were text-only (H3 + line); industries3() tiles carried a generic green dot. Both components are shared, so the fix is central in pages_services3.py: SOL_ICONS (12) + IND_ICONS (16) hand-drawn stroke SVGs (24×24, currentColor) keyed by slug, rendered via _icsvg(); solutions cards gain a .sol3ic chip (46px lavender rounded square above the title), industry tiles replace the dot with a .ind3ic chip (30px); hover turns the chip green with a white icon (CSS in SVC3_CSS). Icons: SEO magnifier+chart, LLM SEO chat+spark, AI SEO chip, E-commerce cart, CRO target, Audit clipboard-check, Local pin, Small Business storefront, Enterprise building, ASO phone+star, Web Dev code brackets, Content pen; industries: cart, briefcase, heart-pulse, t-shirt, basket, house, dumbbell, shield+cross (Dentist), person (B2C), stethoscope (Doctor), car, paper plane (Travel), play screen (OTT), gamepad, book, leaf.
- SCOPE: 165 internal pages carry these sections (47 services, 26 industries, 35 locations, 41 case-study hub/index/clients, 14 pricing, 2 standalone). pages_pricing3's own "More Plans" sol3card grids on amazon-seo-pricing-p1 / cro-pricing-p1 / youtube-seo-pricing-p1 also iconified via PLAN_ICONS (same chip style).
- SAMPLES pushed first (24629a35): local-seo + seo-case-studies, live byte-identical. BROWSER QA (local-seo, Environment 1) PASSED: all 28 icons clean, on-topic, aligned; hover state confirmed intentional. Stray-CSS checks clean on samples.
### R-419 — 2026-12-03 — Icons rolled out to all 165 pages; live parity 165/165
- All 165 pages rebuilt from their builders (services3 47, industries3 26, locations3 35, pricing3 14+3, standalone3 2, casestudies3 41) and verified locally: every sol3grid page carries ≥12 .sol3ic chips (≥9 on the More Plans grids), every ind3grid page carries 16 .ind3ic chips. Pushed in 126 size-capped batches (126/126, no failures). Final live sweep: 165/165 byte-identical. Next register number: R-420.

### R-420 — 2026-12-05 — Enquiry form delivery decided: Resend API (endpoint built)
- USER DECISION (2026-12-05): enquiry form sends via Resend API directly to the inbox, not Google Sheets/Apps Script (the staged Sheets endpoint + Apps Script from the launch-readiness pass were retired before ever going live). Inbox: contact@rankintelligence.net (user-supplied; first RI email on record).
- SETUP (user-executed with step-by-step guidance): Resend account → domain rankintelligence.net added with default return-path (send) and no tracking subdomain → DNS auto-configured via Resend's Cloudflare integration → domain Verified. Muse verified public DNS independently (DoH): DKIM present at resend._domainkey, send subdomain configured, and Titan Mail root MX (mx1/mx2.titan.email) + SPF confirmed UNTOUCHED. RESEND_API_KEY saved by the user in Cloudflare Pages (Production).
- ENDPOINT: functions/api/lead.js (commit 5dbdd03b) — Cloudflare Pages Function; validates name/email/website server-side, silent honeypot (company_website_alt), 503 until RESEND_API_KEY is set, sends via api.resend.com from "Rank Intelligence Website <enquiries@rankintelligence.net>" to contact@rankintelligence.net with Reply-To = the visitor and subject "New enquiry — <name> — <website>".
### R-421 — 2026-12-05 — Live form handler rolled out to all 242 pages; end-to-end tests passed
- FORM CHANGES: tpl-lead.html + homepage gained the hidden honeypot field and an honest send-error line (WhatsApp fallback). The shared submit handler (script(0), sourced from the homepage) now POSTs JSON to /api/lead with a "Sending…" state; the success message renders ONLY on a confirmed server OK — the old fake-success behaviour is gone. All 242 pages rebuilt from their builders (242/242 files carry the new handler) and pushed in 140 batches (user authorised the full push in chat).
- TESTS (all passed): API valid enquiry → {ok:true} (Resend accepted); invalid email → 422; honeypot submission → silent ok, no email. Browser end-to-end on the live homepage form → real success message. Two test enquiries ("Website Test (Muse)") delivered toward contact@ — user asked to confirm receipt in the inbox / Resend Emails log and delete them. Final live sweep: 242/242 byte-identical.
- REMAINING LAUNCH ITEMS (user's queue, 2026-12-03): GA4 + Google Search Console + Bing submissions; social handle links in the footer. Next register number: R-422.

### R-422 — 2026-12-06 — GA4 tag live on all pages; GSC + Bing confirmed (user-executed)
- USER-EXECUTED (2026-12-05/06): Google Search Console property rankintelligence.net added and verified via Cloudflare DNS; sitemap submitted (242 URLs). GA4 property "Rank Intelligence" (Industry: Internet & Telecom) created — Measurement ID G-67YLB2BBTT. Bing Webmaster Tools auto-imported from GSC; sitemap submitted (242 URLs).
- SITE CHANGE: the Google tag (gtag.js, G-67YLB2BBTT) added to every page — centrally in build_core.assemble()'s head (GA_TAG constant), plus the homepage and 404.html directly. The enquiry handler now also fires a GA4 generate_lead event (and a dataLayer push) on every confirmed submission, so enquiries are measurable as conversions.
- BUG CAUGHT IN PRE-PUSH VERIFICATION (fixed before anything shipped): build_core extracts the shared page scripts from the homepage BY POSITION (SCRIPTS = all <script> blocks in document order) — the GA tag's two head scripts shifted every index by 2, so pages using only script(0) (tools, resources, core pages, get-demo — 45 pages) lost the core UI/form script, and (0,2,3) pages got the wrong rotation scripts. ROOT FIX: extraction now reads only scripts after <body>, making the indices immune to head additions. Rebuilt all 242 pages and re-verified BEFORE pushing: GA tag 242/242, form handler 242/242, generate_lead 242/242, cases/testi rotation scripts restored on samples. Pushed in 140 batches (242 pages + 404.html); final live parity 242/242 and live tag checks passed.
- REMAINING from the launch list: footer social-handle links (needs the user's real profile URLs). Next register number: R-423.

### R-423 — 2026-12-06 — Footer social links now point to the real profiles (launch list complete)
- USER SUPPLIED (2026-12-06): Facebook https://www.facebook.com/profile.php?id=61583276191205 · LinkedIn https://www.linkedin.com/company/rank-intelligence/ · Instagram https://www.instagram.com/rankintelligence/ · X https://x.com/rankintelligence-hq/ (user-corrected handle, -hq suffix) · YouTube https://www.youtube.com/@RankIntelligence · Pinterest https://www.pinterest.com/rankintelligence/
- CHANGE: all six .soc chips in tpl-footer.html (plus the homepage's inline footer and the 404's footer copy) swapped from platform homepages to the real profile URLs; the footer already carried all six chips incl. Pinterest, so no layout change. All 242 pages rebuilt; verified locally 242/242 for every profile and zero platform-homepage social hrefs remaining. Pushed in 140 batches (242 pages + 404.html); live parity 242/242 and the live homepage serves all six profile URLs.
- LAUNCH LIST (user, 2026-12-03) NOW COMPLETE: enquiry form (R-420/R-421), GA4 + GSC + Bing (R-422), social handles (R-423). The site is fully launch-ready: 242 pages audited (R-416), icons (R-418/R-419), working enquiry delivery, analytics + search consoles, real social links. Next register number: R-424.

### R-424 — 2026-12-06 — Enquiries now also mirror into a Google Sheet (presentable lead data)
- USER REQUEST (2026-12-06): add the Google Sheet / Apps Script record alongside the Resend inbox email, as discussed earlier. Email remains primary; the Sheet is the presentable data view.
- ENDPOINT: functions/api/lead.js (36dfc5b8) — after a confirmed Resend send, if env APPS_SCRIPT_URL is set, the same enquiry is POSTed to the Apps Script web app via context.waitUntil (fire-and-forget: a sheet failure can never fail an enquiry). Payload keys: submitted_at, name, email, phone, url, business, managed, services, page, source='website-lead-form'.
- SCRIPT: apps-script-leads.gs in the project files AND the repo root (fdf5a19e v1, 0fcfb6ea v2, 6e03c60b v3). v2 maps values by column HEADER NAME (row 1 read back; standard headers written when the sheet is empty; header row frozen), so columns can be reordered safely. v3 forces plain text for values starting with + = - @ (an international phone like +44... was parsed as a formula and showed #ERROR!). Columns: Submitted at | Name | Email | WhatsApp | Website | About the business | SEO managed | Services | Page | Source.
- SHEET: "Rank Intelligence Leads" — https://docs.google.com/spreadsheets/d/1UMQ9RdvMhRDigth1VkqKCW8dr4c7IKe8tOS5C6V6vEE (link-shared view; Muse verified rows by reading its CSV export directly).
- GOTCHA FOUND LIVE: the first deployment's "Who has access" was "Anyone with Google account", so unauthenticated POSTs bounced to a Google sign-in page and doPost never ran (diagnosed by opening the /exec URL signed-out). Fix: access = Anyone (exactly). After the fix, direct POST + website POST tests both landed; final verification row (2026-12-06T11:14Z) shows the phone as clean text. Three TEST rows sit in the sheet, marked safe to delete.
- Every enquiry now lands in BOTH places: contact@ inbox email (Reply-To = visitor) + one Sheet row. Next register number: R-425.

### R-425 — 2026-12-09 — Open Graph / Twitter tags + structured data (schema) sitewide
- GAP CLOSED (found in the 2026-12-09 optimization status check, user approved the fix): the site had NO og:/twitter: meta on any page and JSON-LD on only 6 pages (tool demos).
- OG IMAGE: a branded 1200x630 WebP card (real logo, navy gradient, tagline) is served from the site itself at https://rankintelligence.net/og-image via a new Pages Function functions/og-image.js — the repo is HTML-only for pushes, so the image bytes ride inside the Function as base64 and return as image/webp with a 1-year immutable cache header.
- TAGS (build_core.assemble, central): og:type/site_name/title/description/url/image(+width/height/alt) + twitter:card summary_large_image/title/description/image on all 242 pages; homepage patched directly with the same block. The 404 page intentionally gets neither (noindex, not shareable).
- SCHEMA (all valid JSON, verified by parsing every head block): Organization on all 242 pages (name, URL, logo = favicon.svg, sameAs = the six real social profiles, Orlando PostalAddress from the footer, ContactPoint with the published +44 number — the contact@ inbox deliberately NOT published); Service schema on all 57 service pages (name/description from the page, provider = the Organization); WebSite schema on the homepage; FAQPage schema on 157 pages, generated inside assemble() by extracting the Q&A pairs from each page's OWN faqwrap details/summary markup (_faq_pairs), so the schema always matches visible content. Total head JSON-LD blocks: 457, 0 invalid.
- NOT DONE, deliberately: BreadcrumbList (pages show no visible breadcrumbs — schema must match visible content); SearchAction (the site has no search). Both noted for the topical-authority programme if the UI ever gains them.
- Verification: og:title + twitter:card 242/242; Organization 242/242; Service 57/57; FAQPage 157 pages; spot check /local-seo/ (Service "Local SEO Services", FAQPage 18 entities, clean text). Pushed in 141 batches (242 pages + the Function); live parity 242/242 and the live /og-image returns image/webp.
- This was a technical pass only: keyword-driven on-page optimization remains the 4-phase programme (Phases 1-4) waiting on the user's Semrush access. Next register number: R-426.

### R-426 — 2026-12-10 — Keyword programme Phase 1 pilot: Semrush access confirmed + flagship cluster data (9 countries)
- ACCESS: Semrush via the user's T4Toolz reseller portal (app.t4toolz.com/member; user signs in personally in the built-in browser). First attempt failed by landing on the FREE Keyword Tool/Checker pages (daily limits); the real app tools work through the dashboard (SEO -> Keyword Research). All 10 requested tools verified working: Keyword Magic Tool, Keyword Overview, Organic Research, Keyword Gap, Domain Overview, On Page SEO Checker, Site Audit, Position Tracking, plus Topic Research (redirects to Keyword Magic Tool 2.0) and SEO Content Template (redirects to SEO Writing Assistant). The 3 reseller servers intermittently show "try another server" under heavy use — rotating options restores access.
- PILOT DATA (Keyword Magic Tool, Broad Match, KD 0-19% filter, 2026-12-10): flagship SEO seeds (seo services / seo company / seo agency / search engine optimization services) across US, UK, CA, AU, NZ, ZA, AE, SG, IN. Head terms are KD 28-60 everywhere; softest big term = US "seo agency" 60.5K/KD28. Best winnable (KD<20) mapped to existing pages: ai seo services 5.4K/KD7 -> /ai-seo-services/, ecommerce seo agency 6.6K/KD8 -> /e-commerce-seo/, shopify seo agency 3.6K/KD12, local seo services for small business 2.9K/KD14, industry terms (dentists 2.4K/17, law firms 1.6K/17 CPC $54, real estate 1.6K/12, healthcare 1.3K/15), and US city terms for all 14 keyword cities (each already has a location page). Spam/brand-junk broad-match terms discarded. India rows summary-only this batch; full pull queued.
- DELIVERABLE: KEYWORD_PLAN.md (project files + repo root) — head-term landscape by country, winnable layer mapped to existing pages, flagship page-target assignments, ranked new-page candidates (1. white label SEO services — US 3.6K/19, UK 1.9K/18, AU 1.3K/9, no page exists; 2. UK location pages — seo company london 5.4K/KD16; 3. UAE Dubai/Abu Dhabi pages; 4. Singapore; 5. Canada cities; 6. Australia; 7. NZ/ZA breadth), blog seeds from informational terms, and the next research batches (local, ecommerce, AI/LLM, content, PPC, technical, industries, locations, tools, India full pull).
- NEXT: continue Phase 1 cluster batches, then Phase 2 topical map, Phase 3 blog calendar, Phase 4 optimisation. Next register number: R-427.

### R-427 — 2026-12-10 — Keyword Batch 2: Local SEO + AI/LLM clusters (9 countries, KD<20)
- Same Semrush method as R-426. LOCAL: US heads local seo services 27.1K/KD27, GBP optimization 4.4K/KD25; winnable layer incl. white label local seo services 1.9K/18 (UK 590/19, AU 590/17), local seo companies near me 1.3K/KD7 (CPC $20.49), google maps seo services 1.3K/16, Houston-suburb demand (Sugar Land/Katy/The Woodlands/Clearwater KD 4-10) for the Houston/Tampa pages, UK local terms (in uk 1.3K/9, optimisation spelling 720/17), AU seo services in sydney 2.4K/18 + local seo company head 1.9K/KD13, SG 3.6K/19, IN Noida 1.0K/19 (India itemised this time).
- AI/LLM: heads brutal (ai seo 12.1K/KD67, GEO 9.9K/KD75) except llm seo 1.9K/KD23; the long tail is wide open (217 KD<20 terms under one seed). Money terms: ai seo services 5.4K/7, ai search optimization services 1.0K/19 (CPC $26.29), llm seo agency 590/16 (CPC $26.68). Tool-intent flood (ai seo tool 2.9K/8, best ai seo tools 1.9K/4) maps to /tools/ + blog; GEO first-mover content (best practices financial services 2.4K/9, GEO law firms 1.3K/17, what is ai seo 720/18).
- KEYWORD_PLAN.md updated with Batch 2 + reprioritised action list: (1) optimise ai/llm pages first, (2) build white-label page, (3) UK London/Sydney/SG/Dubai-Abu Dhabi location pages, (4) retarget US location pages, (5) blog wave 1 from GEO/AI questions. Next batches: E-commerce/Shopify + Content, PPC + Technical, Industries + Locations + Tools. Next register number: R-428.

### R-428 — 2026-12-12 — Keyword Batch 3: E-commerce/Shopify + Content Marketing (9 countries, KD<20)
- Access held (one session expiry, rotated once to Option 2, worked; user's hold-and-report rule noted for future failures). ECOMMERCE: heads ecommerce seo 14.8K/KD54, shopify seo 8.1K/KD81, amazon seo 3.6K/KD27; money terms ecommerce seo agency 6.6K/8, shopify seo agency 3.6K/16 + consultant 2.9K/13, amazon seo services 1.9K/10 (agency CPC $44), UK shopify agency 2.4K/9, AU ecommerce agency 2.4K/17 + Melbourne terms, AE 720/5, IN 1.0K/11. New-page candidate: WooCommerce SEO (company 1.3K/KD10, agency 720/KD5; only a development page exists).
- CONTENT: heads soft — seo content writing services US 2.9K/KD9 (UK 1.6K/10), content marketing services UK 4.4K/KD14, content marketing agency SG 3.6K/KD14; money terms seo content writing service 1.3K/17, blog writing 1.3K/18-19, b2b content agencies 590/18 (CPC $36.67). Existing pages cover all of it (seo-content-writing-services, content-marketing(-services), content-writing-services); content pages join AI/LLM in the first optimisation wave.
- KEYWORD_PLAN.md updated. Next batches: PPC + Technical/Audit, then Industries + Locations + Tools, then Phase 2 topical map. Next register number: R-429.

### R-429 — 2026-12-12 — Keyword Batch 4: PPC + Technical/Audit (9 countries, KD<20)
- PPC: UK wide open — ppc agency UK 12.1K/KD13 (CPC $32), ppc services UK 3.6K/16, ecommerce ppc agency 2.4K/13, city terms Manchester/Leeds/Nottingham (Edinburgh 8.1K/13 flagged as likely data quirk). US money: ppc marketing agency 3.6K/19, ppc ad agency 1.9K/18 (CPC $95), amazon/saas/google ppc agency variants KD 7-14, law firm ppc CPC $68-90. White-label demand again (ppc agency 1.0K/KD7, services 720/14) — now proven across SEO/local/PPC/audit. AU google ads management 1.6K/KD6; IN Chennai ppc agency 2.4K/10.
- TECHNICAL/AUDIT: US heads hard (KD 29-79), UK soft (seo audit services 2.9K/KD18). Money: professional seo audit services 720/12, ecommerce seo audit 590/19, white label seo audit 140/9. Lead magnets: free website seo audit 2.4K/KD3, seo technical audit checklist 1.6K/13.
- KEYWORD_PLAN.md updated. Next: Industries + Locations + Tools batches, then Phase 2 topical map. Next register number: R-430.

### R-430 — 2026-12-12 — Keyword Batch 5 complete: Phase 1 research DONE
- Batch 5 finished after the user fixed the T4Toolz server issue (held per their rule, resumed on their fix). Industries US+UK, remaining US cities, international cities (8 databases), tools US+UK, industry/tools long-tail — all captured exactly as displayed.
- KEY LESSON: exact phrasing swings KD wildly ("seo company london" KD16 vs "seo company in london" KD50) — titles/H1s must use the low-KD phrasing.
- Standouts: UK industries soft (b2b seo 1.0K/KD7, fintech 590/9); US doctor seo 1.3K/KD4, cannabis 1.3K/12; soft US city terms (Minneapolis KD6, Baltimore KD7, Indianapolis KD8); UK second-tier cities winnable (Leeds/Edinburgh/Bristol/Glasgow KD 14-16); tools pockets (local business schema generator 720/KD1, robots txt 880/KD0, hreflang 1.6K/KD0, llm visibility checker 260/KD0).
- KEYWORD_PLAN.md now holds Batches 1-5. PHASE 1 COMPLETE. Next: Phase 2 topical map (primary/secondary target per page, cannibalisation + gap flags), Phase 3 blog calendar, Phase 4 optimisation waves. Next register number: R-431.

### R-431 — 2026-12-12 — Phase 2 topical map complete (TOPICAL_MAP.md)
- Every page family assigned primary + secondary targets from Batches 1-5 data: flagship/core, 57 services, 27 industries, 35 locations, 15 pricing, 23 tools, 60 case-study/index/clients support pages, 9 resources. Targets without a captured Semrush figure are marked validate — no volumes invented.
- Rules set: one primary per page; low-KD phrasing in title/H1; intent match; UK as second market via sections (separate pages only for locations); hubs distribute, money pages receive.
- 7 cannibalisation flags documented with separations (flagship trio, content pair, amazon pair, healthcare trio, e-commerce pair, local trio, AI pair).
- New-page gaps ranked: white label (#1), UK locations (London first), Sydney/Singapore/Dubai-Abu Dhabi, WooCommerce SEO, GBP page, free-audit + schema tool pages, Canada cities.
- Optimisation waves sequenced: Wave 1 = AI/LLM + content + e-commerce/shopify + local + PPC + audit + white-label build; blog (Phase 3) alongside. Next register number: R-432.

### R-432 — 2026-12-12 — Phase 3 blog content plan complete (BLOG_PLAN.md)
- Wave 1 = 12 articles from captured informational/question keywords (what is ai seo 720/18, GEO best practices financial services 2.4K/9, best ai seo tools 1.9K/4, ChatGPT/Perplexity optimisation 1.3K/11, GBP checklist, best local seo tools 1.6K/13, ecommerce platform comparison, ecommerce seo guide 590/7, technical audit checklist 1.6K/13, GEO for law firms 1.3K/17, AI budget adaptation, seo for google sites 2.9K/13), each mapped to the money page it feeds.
- Cluster backlog (AI/GEO, local/GBP, e-commerce, technical/audit, content, PPC, industry guides, tools comparisons) + 3 pillars + whitepapers as top-of-funnel hubs.
- Article spec: 1,500-2,500 words, original, FAQ block, internal links up/across, author "Rank Intelligence Team" (no invented person), 2/week cadence alongside optimisation Wave 1. Publishing mechanics defined (pages_blog3.py builder, blog index rebuild, sitemap +1 per article).
- Next: Phase 4 Wave 1 optimisation + white-label page build + first blog articles. Next register number: R-433.

### R-433 — 2026-12-12 — Phase 4 Wave 1 started: /ai-seo-services/ optimised (competitor data on the go)
- Working rule (user): competitor data pulled per page during optimisation, not as a separate phase.
- Competitor SERP check (Semrush, US): "ai seo services" 5.4K/KD7 — top 10 is weak (position 3 page AS 3 with 1 ref domain; position 8 AS 0, zero backlinks; niche pages and a Reddit thread rank). Titles lead with exact-match "AI SEO Services". PAA: What is AI SEO services? / How much do AI SEO services cost? / Can AI do SEO for my website? "llm seo agency" 590/KD16 — only 142 results, #1 AS 0, Reddit #2: extremely winnable (next page).
- Optimisation at source (batch3_services.py + build_ai3): title "AI SEO Services: Get Cited in AI Search", H1 carries primary keyword, lede/intro weave ai seo services (2 -> 11 mentions) + ai search optimization + generative engine optimization (GEO), internal link to /tools/ai-visibility-checker/, 3 PAA FAQs added (cost answer honest — scoped after audit, no invented price), section headings keyword-aligned. Verified: 1 H1, no stray CSS, FAQ schema auto-extends.
- Next Wave 1: /llm-seo-services/, then content trio, e-commerce/shopify, local, PPC, audit, white-label build, first blog articles. Next register number: R-434.

### R-434 — 2026-12-12 — rankintelligence.pages.dev set to noindex (only rankintelligence.net indexable)
- User directive (same pattern as NameLama/ByteCommons): the pages.dev host must not be indexed; only the root domain rankintelligence.net.
- Implementation: functions/_middleware.js — host-based. Every *.pages.dev response (production alias + preview deployments) carries X-Robots-Tag: noindex, nofollow; robots.txt on that host returns Disallow: / for all crawlers. rankintelligence.net is completely untouched (no header, normal robots.txt with sitemap). Canonicals already pointed to rankintelligence.net on all 242 pages. Lead API + og-image functions pass through middleware unaffected (verified).
- Next register number: R-435.

### R-435 — 2026-12-15 — Wave 1 page 2: /llm-seo-services/ optimised onto "llm seo agency"
- Competitor data (Semrush US, pulled 2026-12-12 on the go): "llm seo agency" 590/KD16, only 142 SERP results, #1 page AS 0 with zero backlinks, Reddit #2, LinkedIn Pulse #7 — extremely winnable.
- Optimisation at source (batch3_services.py + build_llm3): title "LLM SEO Agency: Get Recommended by AI", H1 carries primary, lede/intro weave llm seo agency (0 -> 9 mentions) + llm optimization (0 -> 3) + large language models spelled out, in-text link to /ai-seo-services/, 2 new FAQs (what an LLM SEO agency does; cost — honest scoped-after-audit, no invented price), headings keyword-aligned. Verified: 1 H1, no stray CSS.
- Wave 1 remaining: content trio (seo-content-writing, content-marketing pair), e-commerce-seo, shopify-seo, local-seo, PPC, seo-audit, white-label page build, blog Wave 1 articles. Next register number: R-436.

### R-436 — 2026-12-15 — Wave 1 content set: 4 pages optimised (competitor data on the go)
- Competitor SERPs (Semrush, user signed in after expiry hold): all four weak — "seo content writing services" US 2.9K/KD9 (top-10 page AS 0-9, listicles rank); "content marketing services" UK 4.4K/KD14 (127 results, mostly AS 0); "content marketing agency" SG 3.6K/KD14 (157 results, #1 AS 41, rest mostly AS 0); "blog writing services" UK 880/KD10 (155 results, AS 0-5 except exact-match domain + Fiverr). PAA questions harvested per keyword.
- Optimised at source (batch2_services.py + pages_services3.py), cannibalisation separation kept: /seo-content-writing-services/ (phrase 1 -> 7, PAA FAQs: what is an SEO content writer, cost); /content-marketing-services/ UK angle (title "...for UK Brands", phrase 6 -> 11, PAA FAQs); /content-marketing/ agency angle (title/H1 now carry "Content Marketing Agency", 0 -> 7, SG/CA named honestly without office claim, FAQ block added to landing page + PAA FAQs); /content-writing-services/ blog angle (title "Blog Writing Services & Content Writing", blog writing services 0 -> 9, seo blog writing services 2, PAA-style FAQs). Cost answers honest scoped, no invented prices. Verified: 1 H1 each, no stray CSS.
- Parity note: live pages run +214 bytes vs repo — Cloudflare Pages Analytics beacon auto-injected at edge (found R-435); content otherwise identical.
- Wave 1 remaining: e-commerce-seo, shopify-seo-services, local-seo, PPC, seo-audit, white-label page build, blog Wave 1 articles. Next register number: R-437.

### R-437 — 2026-12-15 — Wave 1 pages 7-11 optimised: e-commerce, Shopify, local, PPC, audit
- Competitor SERPs (Semrush, on the go): "ecommerce seo agency" US 6.6K/KD8 (180 results; Reddit #2, Quora #5, listicles dominate); "shopify seo agency" US 3.6K/KD12 (92 results; listicles + AS 0-4 pages); "local seo services" UK 5.4K/KD16 (330 results; positions 3-5,8 AS 0); "ppc agency" UK 12.1K/KD13 (listicles AS 0-4, SlideShare #8 — very soft for the volume); "seo audit services" UK 2.9K/KD18 (122 results; AS 0-6 except SEOptimer tool page).
- Optimised at source, one by one, PAA FAQs added, cost answers honest: /e-commerce-seo/ (agency angle, 0 -> 5 mentions); /shopify-seo-services/ (0 -> 8; PAA: does Shopify offer SEO services); /local-seo/ (2 -> 9; PAA: how much should I pay, can I do it myself); /pay-per-click-ppc-services/ UK angle (0 -> 8; PAA: what is PPC advertising, what does a PPC agency do); /seo-audit/ UK angle (2 -> 6; free-audit offer FAQ matching "free website seo audit" 2.4K/KD3 angle). Verified 1 H1 each, no stray CSS, live parity +214 beacon.
- Wave 1 remaining: white-label SEO page build (3.6K/KD19), blog Wave 1 (12 articles), responsive/technical QA pass (user directive 2026-12-15). Next register number: R-438.

### R-438 — 2026-12-15 — White-label SEO page built (Wave 1 new page)
- /white-label-seo-services/ built new (site 242 -> 243 URLs) targeting "white label seo services" US 3.6K/KD19 (competitor SERP: 116 results, Reddit #2, Quora #4, listicles — winnable). Full service-page build: hero + generated imagery, benefits, challenges, why-us, process, plans via growth section, industries/solutions, quote, locations, PAA FAQs (what are white label SEO services / cost / is white labeling legal — honest answers, no invented prices), lead form, Service + FAQPage + Organization schema (SERVICE_SLUGS extended). Internal link added from /seo-contract-staffing/ related; sitemap updated to 243 URLs.
- Wave 1 remaining: blog Wave 1 (12 articles), responsive/technical QA pass. Next register number: R-439.

### R-439 — 2026-12-15 — Responsive side-deformation fixed site-wide + technical QA
- User report: pages had marginal side deformation on some devices. Diagnosed with headless Chromium (Playwright) against local staging, 20 page types x 5 widths (320/360/390/768/1024), element-level overflow detection. Root causes: (1) header "Get Free Proposal" pill (.bookcall, flex:none + nowrap) extended to 432px on every page at phone widths; (2) .herofaces p white-space:nowrap forced hero columns to ~392px min-content, clipping hero text at <=390px; (3) hero grids used 1fr (min-content floor) instead of minmax(0,1fr).
- Fixes at source: tpl-style.html mobile safety rules (bookcall hidden <=640px — burger + hero CTA remain; herofaces wraps; wrap padding 16px <=480px; grid children min-width:0; img/video/iframe max-width:100%), pages_core2.py SVC_CSS (nowrap removed, minmax grids), homepage + /services/ inline CSS patched (SVCSTYLE extraction source). Mass rebuild: 230 builder pages + core pages + homepage. Re-QA sweep clean: zero overflow offenders at all widths (marquee tracks + skip links intentional/clipped).
- Technical QA: viewport/canonical/OG complete on all real pages; zero duplicate titles/descriptions; zero stray CSS across 246 HTML files; 18 meta descriptions 161-168 chars (marginal; 2 authored ones trimmed, template-generated location/pricing ones left — truncation risk only). GA4 + schema + noindex middleware unchanged.
- Next: blog Wave 1 publish (12 articles drafting). Next register number: R-440.

### R-440 — 2026-12-15 — Blog Wave 1 published (12 articles)
- New builder pages_blog3.py + blog_articles.py; Article schema added to build_core for blog/ slugs (author "Rank Intelligence Team", datePublished 2026-12-15); FAQPage schema from each article's FAQ block; lead form + related-article cards + ask-AI closing on every article.
- Articles (1,508-1,632 words each, original, no invented stats/prices/people, internal links verified): what-is-ai-seo (720/18), geo-best-practices-financial-services (2.4K/9), best-ai-seo-tools (1.9K/4), optimise-website-for-chatgpt-perplexity (1.3K/11), google-business-profile-optimisation-checklist (210/7), best-local-seo-tools (1.6K/13), which-ecommerce-platform-is-best-for-seo (720/25), ecommerce-seo-guide (590/7), seo-technical-audit-checklist (1.6K/13), geo-for-law-firms (1.3K/17), adapt-seo-budget-for-ai-search (320/13), seo-for-google-sites (2.9K/13).
- /blog/ index rebuilt with "From the blog" article grid above topic grids + A-Z index. Sitemap 243 -> 255 URLs. Responsive QA clean at 320-1024px.
- Wave 1 complete: 11 service pages optimised (R-433-R-437), white-label page built (R-438), responsive/technical QA (R-439), blog 12 (R-440). Next: Wave 2 on user word. Next register number: R-441.

### R-441 — 2026-12-16 — Lead recipients + multi-site sheet tabs
- Form recipients changed per owner: hello@rankintelligence.net + anjamjaved1@yahoo.com (personal), contact@ removed. Test submission confirmed received in BOTH mailboxes by owner.
- Sheet renamed by owner to "Website Lead Intelligence" with tabs: Dazzlit Platform, Rank Intelligence, Dazzle Commerce, Rankindle, PConix, SiteLocal, Next (future prospects). Apps Script v4 routes by website_tab field (auto-creates tab+headers); owner pasted + redeployed. RI lead.js sends website_tab "Rank Intelligence" — verified live: TEST 2 row landed in Rank Intelligence tab.
- Next: wire other sites' forms one by one with their exact tab names. Next register number: R-442.

### R-442 — 2026-12-16 — Wave 2 started: flagship + professional + consultants
- Competitor SERPs (Semrush via T4Toolz, 2026-12-16): seo agency US 60.5K/KD28 (listicles/localised, page AS mostly <20; PAA cost/is SEO dead); best seo company US 9.9K/KD20 (weak pages, AS 0-22); professional seo services UK 2.9K/KD12 (#1 is AS-0 exact-match domain, most page AS 0); seo consulting services CA 590/KD14 (small consultants + directories; PAA what does consultant do/charge).
- Optimised: /seo-agency/ title+lede+cost/AI FAQs (kw 3->6); /seo-company/ best-seo-company title/lede + choose/near-me FAQs (0->3); /professional-seo-services/ UK title/lede (4->5); /seo-consultants/ seo-consulting-services title/H1/lede + PAA FAQs (0->2).
- Wave 2 remaining: seo-search-engine-optimization, amazon pair, technical, small-business, enterprise, international, saas, wordpress, London page build. Next register number: R-443.

### R-443 — 2026-12-16 — Wave 2 batch 2: amazon, technical, small-business, international
- Competitor SERPs: amazon seo services US 1.9K/KD10 (Reddit #4, page AS 0-7; PAA cost/worth it); technical seo services UK 3.6K/KD22 (exact-match titles, page AS 0-24; PAA what/cost); local seo services for small business US now 1.9K/KD48 (plan said 2.9K/14 — figures moved; big-brand SERP, page AS all 0); international seo agency UK 2.4K/KD15 (Reddit #3, weak pages).
- Optimised titles/H1s/ledes + PAA FAQs on all four; keyword mentions up (amazon 1->3, technical 2->7, small-business 0->2, international 0->2).
- Remaining Wave 2: seo-search-engine-optimization, seo-services-amazon, enterprise, saas, wordpress, London build. Next register number: R-444.

### R-444 — 2026-12-16 — Wave 2 batch 3: enterprise, saas, wordpress + London page built
- Competitor SERPs: enterprise seo agency AU 1.6K/KD11 (Reddit #10, page AS 0-6); saas seo agency US 2.9K/KD27 (exact-match titles, page AS 0-27); wordpress seo services US 2.9K/KD20 validated (plugin brands + agencies, page AS all 0); seo company london UK 5.4K/KD16 (listicles, #1 AS 15, Facebook #3; PAA how to find good company).
- Optimised enterprise/saas/wordpress titles/H1s/ledes onto agency/services phrases.
- NEW /location/uk-london-seo/ built (3,930 words, honest no-London-office FAQ, PAA-led FAQs, generated hero/growth images). Sitemap 255->256.
- Remaining Wave 2: seo-search-engine-optimization, seo-services-amazon. Next register number: R-445.

### R-445 — 2026-12-16 — Wave 2 complete: flagship services page + Amazon brands page
- Competitor SERPs: seo services US 49.5K/KD52 (listicles/localised, page AS 0-8; PAA cost/what/include); seo services amazon US 320/KD11 (Reddit #4, LinkedIn #8, weak pages).
- /seo-search-engine-optimization/ title/desc sharpened (kw already x13); /seo-services-amazon/ H1/lede onto phrase.
- WAVE 2 COMPLETE: 13 pages optimised + London page built (sitemap 256). London deploy lagging at record time — file confirmed in repo, live check pending. Next register number: R-446. Wave 3 (industries/locations/tools) only on user word.

### R-446 — 2026-12-16 — Wave 3 batch 1 (5 industries)
- User direction: Wave 3 in batches of 5, validated demand order. T4Toolz sign-in expired at start; user re-signed in.
- Competitor data (figures moved from plan): seo services for dentists US 1.3K/KD34 CPC $32; seo services for law firms 1.0K/KD33 CPC $51.78; healthcare seo services 2.9K/KD28; medical seo 2.9K/KD31; real estate seo 2.4K/KD18 (Yelp #3, ZipRecruiter #7). SERPs listicle-heavy, page AS mostly low.
- Optimised titles/H1s/ledes/descriptions on dentist, law-firm, healthcare, doctor (medical seo), real-estate. Keyword mentions 0->2 on four, real estate 9->11.
- Next batch: ecommerce industry, B2B, BFSI/fintech, cannabis, contractor. Next register number: R-447.

### R-447 — 2026-12-16 — Wave 3 batch 2 (5 industries)
- Competitor data: seo services for ecommerce US 2.4K/KD31 (Reddit #2); b2b seo agency UK 2.9K/KD19 CPC $32.89 (page AS 0-14); fintech seo US 1.3K/KD13 (Reddit #7); cannabis seo 1.3K/KD12; contractor seo 2.9K/KD19.
- Optimised ecommerce, b2b (agency angle), bfsi (fintech seo), cannabis, contractor titles/H1s/ledes.
- Next batch: automotive, plumbing, travel, fitness, insurance. Next register number: R-448.

### R-448 — 2026-12-16 — Wave 3 batch 3 (5 industries)
- Session expired mid-batch; user re-signed in. Data: seo for car dealerships 1.9K/KD13 (Reddit #2); seo for plumbers 2.9K/KD20; seo for hotels 1.9K/KD13; seo for gyms 1.3K/KD21 (LinkedIn #4); insurance seo 1.0K/KD25 (Reddit #1).
- Optimised automotive, plumbing, travel, fitness, insurance.
- Next batch: restaurant, pest-control, gaming, roofing, educational. Next register number: R-449.

### R-449 — 2026-12-16 — Wave 3 batch 4 (5 industries)
- Data: seo for restaurants 1.6K/KD27 (Reddit #1); pest control seo 1.6K/KD30 (TikTok #2, X #6); gaming seo 170/KD16; roofing seo 4.4K/KD37; education seo 720/KD51 (long-term).
- Optimised restaurant, pest-control, gaming, roofing, educational.
- Remaining industries: fashion, b2c, delivery, fmcg, ott + hub. Then locations soft-KD + tools pockets. Next register number: R-450.

### R-450 — 2026-12-16 — Wave 3 batch 5 (last industries)
- Validation: fashion seo 260/KD34; b2c seo 1.0K/KD24 (LinkedIn #1, TikTok #2); seo for delivery services 20/mo, fmcg seo 10/mo, ott seo 10/mo — negligible head demand, light title alignment only, pages kept for topical completeness/internal linking.
- Industries complete (25 pages). Next: locations soft-KD batch + tools pockets. Next register number: R-451.

### R-451 — 2026-12-16 — Wave 3 locations batch (5 soft-KD cities)
- Validated: seo company in minneapolis 320/KD6, baltimore 480/KD7, indianapolis 480/KD8, new orleans 480/KD11, virginia 390/KD14. SERPs listicles/exact-match locals, page AS mostly 0.
- Titles/H1s aligned to "SEO Company in <City>" on all five.
- User correction: FMCG/OTT/BFSI are abbreviations — expanded-term keyword checks queued (fast moving consumer goods, streaming, financial services). Next register number: R-452.

### R-452 — 2026-12-16 — Abbreviation expansion checks (user correction)
- FMCG expanded forms = 0 volume; "cpg seo" 110/KD8 (Reddit #1) — FMCG page re-aligned to FMCG & CPG SEO.
- OTT expanded forms (streaming seo, seo for streaming services) = 0 — no measurable head demand; page kept as-is.
- BFSI expanded: seo for financial services 2.4K/KD30 CPC $19.94, financial services seo 1.9K/KD26, banking seo 1.6K/KD28 — all larger than fintech seo 1.3K/KD13. BFSI page re-aligned: primary "seo for financial services", fintech retained in H1.
- Next: tools pockets batch. Next register number: R-453.

### R-453 — 2026-12-16 — Keyword data interpretation (user correction)
- User: when Semrush shows 0 / "nothing found", it means the tool has no data at present — NOT that search demand is absolutely zero. Apply everywhere: report as "no Semrush data", never "no demand". Affects R-450/R-452 wording (delivery/FMCG/OTT expanded forms).

### R-454 — 2026-12-16 — Three new tools built (user approved)
- Validated demand: hreflang generator 1.6K/KD0, robots txt generator 880/KD0, local business schema generator 720/KD1; llm visibility checker 260/KD0 (existing page retitled R-453); roas calculator 1.3K/KD20 already exact.
- Built working client-side tools: /tools/local-business-schema-generator/, /tools/robots-txt-generator/, /tools/hreflang-generator/ (live output, copy buttons, guidance, FAQs). Added to TOOLS_META (tools index + related grids), sitemap 256->259. JS node --check clean.
- Wave 3 status: industries 25 + locations 5 + tools done. Remaining Wave 3: Tampa + remaining locations, tools hub sections. Next register number: R-455.

### R-455 — 2026-12-16 — Wave 3 remainder locations batch 1 (5 pages)
- User: start Wave 3 remainder. Validated "seo company in X" US: tampa 590/KD17, arlington 170/KD15, atlanta 590/KD38, austin 590/KD8, boston 390/KD30. Titles/H1s aligned. Next register number: R-456.

### R-456 — 2026-12-16 — Wave 3 remainder locations batch 2 (5 pages)
- Validated: charlotte 880/KD24, chicago 880/KD36, cincinnati 260/KD29, cleveland 480/KD21, dallas 880/KD33. Semrush server hiccup mid-pull (one rotation used, some snapshot titles not captured; volume/KD complete). Titles/H1s aligned. Next: R-457.

### R-457 — 2026-12-16 — Wave 3 remainder locations batch 3 (5 pages)
- Validated: denver 880/KD40, houston 1.3K/KD32, jacksonville 590/KD40, las vegas 480/KD16, los angeles 1.0K/KD42. Titles/H1s aligned. Next: R-458.

### R-458 — 2026-12-16 — Wave 3 remainder locations batch 4 (5 pages)
- Validated: louisville 40/KD12, miami 590/KD26, new york 1.3K/KD47, orlando 720/KD24, philadelphia 880/KD27. Titles/H1s aligned (Orlando keeps real-office content). Next: R-459.

### R-459 — 2026-12-16 — Wave 3 remainder locations batch 5 (5 pages)
- Validated: phoenix 590/KD44, portland 390/KD21, san antonio 390/KD24, san diego 480/KD30, seattle 590/KD29. Titles/H1s aligned. All 30 city pages + London done. Next: R-460 (USA hubs + tools hub).

### R-460 — 2026-12-16 — USA hubs + tools hub sections; WAVE 3 COMPLETE
- Validated: seo services in usa 1.0K/KD51, local seo services in usa 390/KD32, best ai seo tools 1.9K/KD4, best local seo tools 1.6K/KD13.
- Hub titles aligned exact. /tools/ hub: added Best AI SEO tools + Best local SEO tools guide sections linking blog guides + free tools; "All 22 tools" corrected to 25.
- WAVE 3 COMPLETE: industries 25, locations 30 cities + London + 2 hubs, tools pockets + 3 new tools + hub sections. Next: R-461 (Wave 4 on user word). STATUS.md refresh due.

### R-461 — 2026-12-17 — Wave 4 batch 1 services (5 pages)
- User: start Wave 4. Validated US: link building services 8.1K/KD37, guest posting services 1.9K/KD36, youtube seo services 1.6K/KD25, app store optimization services 590/KD26, conversion rate optimization services 3.6K/KD33. Titles already exact; H1s strengthened to carry full phrase. Next: R-462.

### R-462 — 2026-12-17 — Wave 4 batch 2 services (5 pages)
- Validated US: blogger outreach services 1.3K/KD33, on page seo services 3.6K/KD22, mobile seo services 1.6K/KD24, core web vitals optimization services 110/KD18, website speed optimization services 480/KD22. Titles exact; H1s carry full phrase. Next: R-463.

### R-463 — 2026-12-17 — Wave 4 batch 3 services (5 pages)
- Validated US: seo penalty recovery 70/KD13, seo contract staffing + white label variant = no data in Semrush at present (light alignment only, already exact), seo agency for manufacturing 480/KD21 CPC $82.68, financial content writing services 30 (variant 40), ecommerce content writing services 90/KD15. H1s aligned on manufacturing/BFSI/ecommerce-content. Next: R-464.

### R-464 — 2026-12-17 — Wave 4 batch 4 services (5 pages)
- Validated: hyper local seo 590/KD29 (hyperlocal services no data), local seo services pakistan no data US+PK (seo company in pakistan 1.0K/KD38 adjacent), seo consulting/consultant pakistan no data, website design services 12.1K/KD66, website development services 6.6K/KD42. H1s aligned hyper/design/development; Pakistan pages already exact, light only. Next: R-465.

### R-465 — 2026-12-17 — Wave 4 batch 5 services (5 pages)
- Validated US: website redesign services 3.6K/KD19, website maintenance services 4.4K/KD23, website migration services 1.3K/KD25, logo design services 5.4K/KD67, ecommerce development services 2.4K/KD31. Titles exact; H1s carry full phrase. Next: R-466.

### R-466 — 2026-12-17 — Wave 4 batch 6 services (5 pages)
- Validated US: ecommerce migration services 720/KD10, shopify development services 2.9K/KD12, magento development services 1.6K/KD25, woocommerce development services 1.6K/KD31, wordpress development services 2.9K/KD25. Titles exact; H1s carry full phrase. Next: R-467 (webflow/wix/shopify-migration + digital marketing hub).

### R-467 — 2026-12-17 — Wave 4 batch 7 services (last services)
- Validated US: webflow development services 390/KD6, wix development services 170/KD15, shopify migration services 880/KD18, digital marketing services 33.1K/KD50 (hub already exact). H1s aligned webflow/wix/shopify-migration. ALL service pages now optimised. Next: R-468 (pricing pattern).

### R-468 — 2026-12-18 — Wave 4 pricing pattern pass complete
- Validated US: seo pricing 8.1K/KD50, local seo pricing 2.4K/KD31, seo audit pricing 480/KD18, ecommerce seo pricing 390/KD14, amazon seo pricing 110/KD2, enterprise seo pricing 320/KD31, app store optimization pricing 90/KD28, conversion rate optimization pricing 140/KD27, content writing pricing 40/KD14; youtube seo/marketing pricing = no data in Semrush at present. All pricing titles/H1s already exact-match pattern — no edits needed. Next: R-469 (case-study link pass).

### R-469 — 2026-12-18 — Wave 4 case-study internal-link pass
- Audit: 18 case pages linked only to case indexes/related cases, no money-page contextual links. Added "Services behind this result" block per case mapping documented service (+industry where relevant) to service/industry pages. All 18 rebuilt. Next: R-470 (new locations).

### R-470 — 2026-12-18 — Wave 4 new UK location pages (5 built)
- Validated Semrush UK 2026-12-18: seo company leeds 1.3K/KD25, edinburgh 880/KD26, bristol 880/KD16, glasgow 1.0K/KD19, manchester 1.9K/KD41.
- Built /location/uk-leeds-seo/, uk-edinburgh-seo, uk-bristol-seo, uk-glasgow-seo, uk-manchester-seo mirroring London structure (data-driven _uk_city3 in pages_locations3.py), original city copy, honest no-local-office FAQ (Orlando + Islamabad), cost FAQ scoped/no invented prices. Generated hero images all 5 + growth Leeds/Edinburgh; Bristol/Glasgow/Manchester growth sections reuse generic skyline images with honest generic alt text. Sitemap 259->264. Next: R-471.

### R-471 — 2026-12-18 — Wave 4 new international location pages (5 built)
- Validated Semrush own databases 2026-12-18: seo company sydney AU 2.9K/KD39, seo company singapore SG 1.3K/KD39, seo company dubai AE 5.4K/KD50, seo agency abu dhabi AE 320/KD17 (agency phrasing used), seo company toronto CA 2.9K/KD20.
- Built /location/au-sydney-seo/, sg-singapore-seo, ae-dubai-seo, ae-abu-dhabi-seo, ca-toronto-seo via generalised _uk_city3 (title param; UK-specific helper wording neutralised), original city copy, honest no-local-office FAQ (Orlando + Islamabad), cost scoped/no invented prices, plans compare /local-seo-pricing-p1/. Generated hero images all 5 (loc3-<city>-hero.webp, q68, 1400w); growth sections reuse generic skyline images with honest generic alt. Sitemap 264->269. Next: R-472.

### R-472 — 2026-12-18 — Wave 4 final pages: WooCommerce SEO, GBP optimization, Calgary, Vancouver — WAVE 4 COMPLETE
- Validated Semrush direct 2026-12-18: woocommerce seo services US 1.6K/KD24; google business profile optimization services US 880/KD48 CPC $12.37; seo company calgary CA 1.3K/KD35; seo company vancouver CA 1.3K/KD50.
- Built /woocommerce-seo-services/ and /google-business-profile-optimization-services/ (batch6 dicts + _svc_new3 builders in pages_services3.py, SERVICE_SLUGS updated; GBP title "Google Business Profile Optimization", H1 full phrase), /location/ca-calgary-seo/ + /location/ca-vancouver-seo/ via _uk_city3. Original copy, honest cost/no-office FAQs, no invented prices/clients/stats. Generated hero images all 4 (q68, 1400w); service growth images reuse existing svc3 growth files copied to svc3-woocommerce-growth/svc3-gbp-growth with honest alt; city growth generic skyline reuse honest alt. Sitemap 269->273.
- WAVE 4 COMPLETE: remaining services (R-461–R-467), pricing pattern (R-468), case-study internal links (R-469), UK locations (R-470), international locations (R-471), WooCommerce + GBP + Calgary/Vancouver (R-472). Next: blog backlog on user word.

### R-473 — 2026-12-18 — Homepage copy + core pages keyword optimisation
- Positioning (user, firm): Rank Intelligence is an SEO / Search Marketing Agency, NOT a "digital marketing agency". Homepage design and <title> unchanged; body copy only.
- Validated Semrush US 2026-12-18: search marketing agency 1.9K/KD37, ai seo agency 5.4K/KD42, seo team 2.4K/KD5, free seo consultation 1.3K/KD12, seo testimonials 260/KD19, seo clients 480/KD20, seo case studies 2.4K/KD35, seo awards 1.3K/KD31, seo careers 880/KD40, seo demo 90/KD22. About/contact phrases no data in Semrush at present — light touch.
- Homepage: "ai seo agency" woven into 2 FAQ answers (+ schema mirrors); visible body mentions search marketing agency 2->3 (footer fix below), ai seo agency 0->2. Title/design/H1 untouched.
- Footer positioning fix: tpl-footer.html blurb "premier digital marketing agency" -> "premier search marketing agency". Applied live on homepage + 10 rebuilt core/hub/demo pages; remaining ~262 pages still carry old footer until next rebuild/mass pass (user decision needed for site-wide footer sweep). Homepage awards-strip alt still reads "Clutch Top Digital Marketing Agency" (award label, left as-is); clients page phrase describes Brew Interactive, not RI.
- Core alignment (title/H1/lede/desc): Teams "Our SEO Team"/"Meet the SEO Team"; Get Started "Free SEO Consultation"/"Start with a free SEO consultation"; Testimonials "SEO Testimonials"; Clients "Our SEO Clients"; Case hub "SEO Case Studies"; Awards "SEO Awards & Accreditations"; Careers "SEO Careers"; Get Demo "Get an SEO Demo" (light); About desc + Contact desc light. No invented people/stats/prices. Sitemap unchanged 273. Next: R-474 (blog backlog / footer sweep on user word).

### R-474 — 2026-12-18 — Site-wide footer positioning sweep COMPLETE
- User approved sweep 2026-12-18. Footer blurb "Rank Intelligence, a premier digital marketing agency, utilizes…" -> "premier search marketing agency" (wording as fixed in tpl-footer.html R-473). Positioning: SEO/Search Marketing Agency, never "digital marketing agency".
- 263 staging files carried the old footer phrase (one identical context each); all replaced locally, old phrase 0 remaining, new phrase in 274 files (263 + homepage/core already live). Untouched: award-label alt "Clutch Top Digital Marketing Agency", phrases describing other companies, legitimate digital-marketing service content.
- All 263 pushed in ≤4.7MB packs (per-pack approval cards; resumable script ~/workspace/rileak-batches/footer-sweep-push.py, progress footer-sweep-progress.txt). Live sample verified 2026-12-18: ai-seo-services, seattle location, tools, seo-agency, healthcare industry, blog, case-study, woocommerce — new footer present, old absent. Sitemap 273. Next: R-475 (blog backlog on user word).
