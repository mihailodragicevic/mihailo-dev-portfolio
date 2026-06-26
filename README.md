# MihailoDev — Portfolio

Personal portfolio of **Mihailo Dragićević** — freelance frontend web developer.
Dark, editorial, animation-driven one-pager, bilingual (Serbian / English).

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** — design tokens in `tailwind.config.ts`
- **GSAP + ScrollTrigger** — all reveal/stagger/counter animations
- **Lenis** — smooth scrolling (integrated with GSAP ticker)
- **next-intl** — i18n with `sr` (default) and `en`
- **Resend** — contact form email delivery
- Custom canvas particle field & rotating point-sphere (no three.js — keeps the bundle small for Lighthouse 95+)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 — you'll be redirected to `/sr`.

## Contact form (Resend)

1. Create a free account at [resend.com](https://resend.com) and generate an API key.
2. Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`.
3. Until you verify your own domain in Resend, leave `CONTACT_FROM_EMAIL` empty — the default `onboarding@resend.dev` sender works out of the box (it can only deliver to the email you registered with).
4. Once your domain is verified, set `CONTACT_FROM_EMAIL=MihailoDev <kontakt@yourdomain.com>`.

Without the API key the form shows the error state (the API returns 503).

## Deploy (Vercel)

1. Push the repo to GitHub and import it in Vercel.
2. Add the environment variables from `.env.example` in the Vercel project settings.
3. Set `NEXT_PUBLIC_SITE_URL` to the production URL (used by metadata, sitemap, JSON-LD).

## Structure

```
app/
  [locale]/         layout (fonts, metadata, JSON-LD), page, OG image
  api/contact/      Resend email endpoint
  sitemap.ts        bilingual sitemap
  robots.ts
components/
  sections/         Hero, About, Projects, Skills, Contact
  ui/               Cursor, Navbar, Footer, Loader, LanguageSwitcher,
                    SmoothScroll, ParticleField, WireSphere, ScrambleText, Magnetic
messages/           sr.json, en.json
lib/                animations.ts (GSAP helpers), data.ts, navigation.ts
public/images/      project screenshots
```

## Accessibility & performance

- All animations respect `prefers-reduced-motion` (content renders fully visible, Lenis disabled).
- Custom cursor only activates on precise-pointer devices.
- Fonts via `next/font` (no layout shift), images via `next/image` (AVIF/WebP).
