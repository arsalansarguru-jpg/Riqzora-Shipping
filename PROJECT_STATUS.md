# Riqzora Shipping — Project Status

## Completed Stages
- **Stage 1 & 2 (Architecture & Design System):** Next.js 16 App Router, TypeScript strict mode, Tailwind CSS v4, Sora & Inter Google Fonts, and Riqzora brand palette (`#091827`, `#17334A`, `#C7A66B`, `#F4F5F6`, `#8793A0`).
- **Stage 3 (Brand & Visual Assets):** Client-approved logos placed in `public/brand/` (`riqzora-primary.png`, `riqzora-luxury.png`, `riqzora-mono-light.png`, `riqzora-mono-dark.png`). Top-down aerial photography (`hero-aerial.jpg`, `terminal-aerial.jpg`, `aircraft-aerial.jpg`) and high-resolution editorial visuals (`hero-fallback.jpg`, `globe-horizon.jpg`, `port-environment.jpg`, `air-freight.jpg`, `warehousing.jpg`, `project-cargo.jpg`, `ocean-horizon.jpg`) stored in `public/images/` and documented in `public/images/MANIFEST.md`.
- **Stage 4–6 (Homepage Editorial & Scroll-Choreographed Architecture):**
  - Compass Gimbal Preloader (`CompassGimbalPreloader.tsx`): ~2.6s GSAP 3-layer nautical compass gimbal, 055° ENE bearing sweep, 2.4s minimum hold + asset gate, `?intro=1` override, and hero settling-zoom handoff.
  - Continuous Scroll & Depth Architecture (`MeridianScrollSpine.tsx` & `DepthStage.tsx`): Fixed desktop Golden Meridian scroll connector (`01`–`06` waypoints) + mobile `2px` horizontal progress bar, 3-layer optical parallax (`115%` back-plane scrub, mid-plane Champagne Gold & Ocean sheen, front-plane glass stagger), `min-h-[420px]` mobile stage guards, and `h-32` feathered `#091827` section bridges.
  - Scrub-Encoded Hero Video (`public/videos/hero-scrub.mp4` + `HeroSection.tsx`): 6s 1080p H.264 clip (`-g 8 -keyint_min 8 -movflags +faststart -an`, 7.01 MB) fetched as a Blob on desktop with deadlock-safe seek gating, frame-rate-independent rAF lerp, and instant `hero-aerial.jpg` fallback on mobile and `prefers-reduced-motion`.
  - Copy-Review Gate: Swept `app/`, `components/`, and `lib/data/` to eliminate em dashes and stock words per `SKILL.md`, and excluded `SKILL.md` and `references/` from deployment via `.vercelignore` and `.gitignore`.
  - Pinned right-edge vertical CTA tab (`EdgeQuoteTab.tsx`).
  - Scene 1 (`HeroSection.tsx`): Full-bleed top-down aerial container vessel hero with centered Sora typography, dual CTAs, and scroll parallax (`prefers-reduced-motion` compliant).
  - Scene 2 (`ServicesSection.tsx`): 45/55 asymmetric split screen pairing all 9 service categories with a sticky full-bleed photorealistic capability stage (`next/image` cross-fade + top glass HUD header + bottom editorial overlay).
  - Scene 3 (`AerialInterludes.tsx`): Top-down aerial container terminal & cargo aircraft interludes with scroll-zoom parallax.
  - Scene 4 (`ProcessSection.tsx`): 40/60 asymmetric split screen (`CLARITY AT EVERY MILESTONE`) with enquiry-based `REQUEST SHIPMENT UPDATE` CTA and 4 partner-coordination milestone panels.
  - Scene 5 (`GlobalSection.tsx`): 40/60 asymmetric split screen pairing UAE, India, and International Markets tabs with `globe-horizon.jpg` (clearly labeled as illustrative).
  - Scene 6 (`IndustriesSection.tsx` & `ContactCtaSection.tsx`): 45/55 asymmetric industry showcase and clean conversion CTA.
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
