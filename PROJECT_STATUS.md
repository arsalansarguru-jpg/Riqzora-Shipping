# Riqzora Shipping — Project Status

## Completed Stages
- **Stage 1 & 2 (Architecture & Design System):** Next.js 16 App Router, TypeScript strict mode, Tailwind CSS v4, Sora & Inter Google Fonts, and Riqzora brand palette (`#091827`, `#17334A`, `#C7A66B`, `#F4F5F6`, `#8793A0`).
- **Stage 3 (Brand & Visual Assets):** Client-approved logos placed in `public/brand/` (`riqzora-primary.png`, `riqzora-luxury.png`, `riqzora-mono-light.png`, `riqzora-mono-dark.png`). Top-down aerial photography (`hero-aerial.jpg`, `terminal-aerial.jpg`, `aircraft-aerial.jpg`) and high-resolution editorial visuals (`hero-fallback.jpg`, `globe-horizon.jpg`, `port-environment.jpg`, `air-freight.jpg`, `warehousing.jpg`, `project-cargo.jpg`, `ocean-horizon.jpg`) stored in `public/images/` and documented in `public/images/MANIFEST.md`.
- **Stage 4–6 (Homepage Split-Screen Parallax Journey):**
  - Compass Gimbal Preloader (`CompassGimbalPreloader.tsx`): ~2.6s GSAP 3-layer nautical compass gimbal, 055° ENE bearing sweep, 2.4s minimum hold + asset gate, `?intro=1` override, and hero settling-zoom handoff.
  - Continuous Split-Screen Parallax Journey (`ParallaxJourney.tsx` + `public/videos/journey-scrub.mp4`): 44/56 asymmetric split screen where the left side scrolls through 5 liquid-glass chapters (Hero, Container Collection, Vessel Loading, Departure & Global Corridors, Industries & CTA) while the right sticky viewport scrubs a 3-stage `ffmpeg`-encoded video (`Collection -> Loading -> Sailing Off`) with streamed Blob loading, frame-rate-independent rAF lerp, deadlock-safe seek gating, and instant stage-image fallback on mobile and `prefers-reduced-motion`.
  - Pinned right-edge vertical CTA tab (`EdgeQuoteTab.tsx`) and Golden Meridian scroll spine (`MeridianScrollSpine.tsx`).
  - Copy-Review Gate: Swept `app/`, `components/`, and `lib/data/` to eliminate em dashes and stock words per `SKILL.md`, and excluded `SKILL.md` and `references/` from deployment via `.vercelignore` and `.gitignore`.
- **Stage 7 (Inner Pages):** `/about-us`, `/services`, all 9 service pages, `/global-network`, `/industries`, `/contact`, `/request-a-quote`, `/privacy-policy`, and `/terms-and-conditions`.
- **Stage 8 (Backend & Validation):** `/api/enquiries` with Zod validation, honeypot spam protection, rate limiting, Supabase RLS migration (`supabase/migrations/0001_create_enquiries.sql`), and Resend email notifications (`lib/email/notifications.ts`).
- **Stage 9 (SEO & Accessibility):** `sitemap.ts`, `robots.ts`, Organization JSON-LD, skip links, semantic landmarks, and `prefers-reduced-motion` support.

## Deployment & Verification Status
- **Vercel Preview/Production:** Deployed to `https://riqzora-shipping.vercel.app` (requires re-deploy after latest homepage aerial/SVG refactor).
- **Local Build:** Verified with `npx tsc --noEmit`, `npm run lint`, and `npm run build`.
- **Browser Visual Check:** Pending active Chrome remote debugging (`DevToolsActivePort` not present in local environment).

## Outstanding Dependencies & Missing Credentials
1. **Supabase Credentials:** `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` must be configured in `.env.local` and Vercel. Run `supabase/migrations/0001_create_enquiries.sql`.
1. **Email Provider Credentials:** `RESEND_API_KEY` and verified `EMAIL_FROM` domain required for live email delivery to `info@riqzorashipping.com`.
3. **Official Phone / WhatsApp Number:** Intentionally omitted until supplied by the client.
4. **Custom Domain DNS:** Connect `riqzorashipping.com` and `www.riqzorashipping.com` in Vercel.
