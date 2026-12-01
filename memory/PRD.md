# Dhanara — PRD

## Original problem statement
Build a complete, high-converting, production-ready Indian Mutual Fund Distribution web app branded "Dhanara" (DHANARA WEALTH, ARN-375223, EUIN E720098, valid 23 Nov 2026 – 18 Nov 2029), with a Kuvera/Creso/Groww aesthetic, dark mode toggle, EN|हिंदी toggle, a hero SIP preview card, an ecosystem strip, a 6+3 calculator studio (SIP, Step-Up, Cost of Delay, Lumpsum, Goal SIP, SWP, CAGR, Inflation, ELSS vs PPF) where every field has a slider and a typed input, shareable branded PNG projection cards, a risk profiler, Learn & Compare, FAQs and full AMFI/SEBI compliance.

Update round (2026-12-01): onboarding link changed to https://dhanara.creso.in/onboard; phone/WhatsApp changed to +91 91237 15005; "Creso" removed from all visible text; SIP maths changed to the effective monthly rate (1+r)^(1/12)-1 to match Groww (₹10k, 12%, 10y = ₹22,40,359); Investor Tools, the Regular vs Direct table, the Transparent Regular Plans card, the grievance FAQ and the footer Legal & Grievance column removed; photos replaced with a WhatsApp chat mockup and a SIP-confirmation phone graphic; the user's logos used.

## Architecture
- React frontend only (no backend use). Framer Motion, Lenis and html-to-image.
- lib/finance.js (maths), lib/calculators.js (config-driven calculators), lib/i18n.js + lib/content.js (EN/HI), context/Prefs.js (theme + language saved in localStorage).
- Logos are hosted as public customer assets (Logo.jsx); the wordmark is inverted in dark mode.

## Personas
First-time young Indian investors; Hindi-first users; existing investors who want planning tools.

## Implemented
- 2026-11-26: full landing page, calculators, share card, risk profiler, learn, tools, FAQs, footer disclosures, legal modals.
- 2026-12-01: all the items in the update round above, plus a mobile sticky bar (Start Investing, WhatsApp, Call).

## Backlog
- P1: Hindi version of the share card labels; SWP still uses the nominal monthly rate (as in the original brief).
- P2: transparent PNG/SVG logo files for crisper rendering; analytics on CTA clicks.
