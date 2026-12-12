# Riqzora Shipping — Project Status

## Completed Stages
- **Stage 1 & 2 (Architecture & Design System):** Next.js 16 App Router, TypeScript strict mode, Tailwind CSS v4, Sora & Inter Google Fonts, and Riqzora brand palette (`#091827`, `#17334A`, `#C7A66B`, `#F4F5F6`, `#8793A0`).
- **Stage 3 (Brand & Visual Assets):** Client-approved logos placed in `public/brand/` (`riqzora-primary.png`, `riqzora-luxury.png`, `riqzora-mono-light.png`, `riqzora-mono-dark.png`). Visual asset library generated and cataloged in `public/images/MANIFEST.md`.
- **Stage 4 & 5 (3D Environments & Scroll Storytelling):** Custom GLSL `OceanSurface`, instanced 3D `ContainerVessel`, interactive `DigitalGlobe` with UAE/India priority hubs and illustrative international arcs, dynamic `HeroCanvas` and `GlobeCanvas` with WebGL fallback, Lenis + GSAP ScrollTrigger integration, and `prefers-reduced-motion` support.
- **Stage 6 (Homepage):** All 6 scenes implemented (`HeroSection`, `GlobalSection`, `ServicesSection`, `ProcessSection`, `IndustriesSection`, `ContactCtaSection`).
- **Stage 7 (Inner Pages):** Implemented `/about-us`, `/services`, all 9 service landing pages, `/global-network`, `/industries`, `/contact`, `/request-a-quote`, and `/privacy-policy`.
- **Stage 8 (Backend & Validation):** Implemented `/api/enquiries` with Zod validation, honeypot spam protection, sliding-window rate limiting, Supabase `enquiries` migration with RLS (`supabase/migrations/0001_create_enquiries.sql`), and Resend email notifications (`lib/email/notifications.ts`).
- **Stage 9 (SEO & Accessibility):** Added `sitemap.ts`, `robots.ts`, Organization JSON-LD, per-page metadata, skip links, semantic landmarks, and keyboard focus states.

## Outstanding Dependencies & Missing Credentials
1. **Supabase Credentials:** `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` are not yet set in `.env.local` or Vercel. Run `supabase/migrations/0001_create_enquiries.sql` in the target Supabase project.
2. **Email Provider Credentials:** `RESEND_API_KEY` (and verified `EMAIL_FROM` domain) must be configured to enable live email delivery to `assist@riqzorashipping.com`.
3. **Official Phone / WhatsApp Number:** Intentionally omitted across all pages until supplied by the client.
4. **Vercel & Domain DNS:** Preview/production deployment to `www.riqzorashipping.com` requires Vercel project linking and DNS configuration.

## Next Actions
1. Supply `.env.local` / Vercel environment variables for Supabase and Resend.
2. Run end-to-end quotation submission & email delivery test once credentials are configured.
3. Deploy preview to Vercel and verify domain DNS for `riqzorashipping.com`.
