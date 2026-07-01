# Wren & Wild — Waitlist Landing Page

A premium, mobile-first waitlist landing page for **Wren & Wild** — a concept
build for **Mountain Shadow Solutions**, a women's hunting apparel startup
launching Fall 2026.

The page introduces the brand, builds anticipation for the debut collection,
and captures email signups. It is optimized primarily for mobile traffic from
Instagram / Facebook ads.

> The **WREN & WILD** wordmark and tagline are a placeholder concept. To
> rebrand the entire site, edit `src/data/brand.ts` (change `BRAND.name`).

## Tech stack

- **Vite** + **React** + **TypeScript**
- **Tailwind CSS** (pinned to `3.4.17`) + PostCSS + Autoprefixer
- **Framer Motion** for subtle scroll-reveal animations
- Google Fonts: **Cormorant Garamond** (display serif) + **Inter** (body)

## Page structure

1. **Hero** — full-bleed dawn photograph, wordmark, headline, primary email capture
2. **Manifesto** — editorial two-column brand story
3. **The First Collection** — three refined product teasers ("Coming Fall 2026")
4. **Values** — Designed for performance / Made for women, first / Rooted in the field
5. **Secondary CTA band** — waitlist form + early-access / founding-member note
6. **Footer** — wordmark, © 2026, social placeholders

## The email form

The waitlist form (`src/components/WaitlistForm.tsx`) is **client-side only**.
It validates the email and shows an inline success state. Submissions are held
in local React state — there is no backend.

**It is ready to connect to your ESP (Klaviyo or Mailchimp).** See the detailed
comment block at the top of `WaitlistForm.tsx` for exactly where and how to wire
the submit handler to Klaviyo's client subscription endpoint or a Mailchimp
serverless function.

## Getting started

```bash
npm install
npm run dev      # local dev server
npm run build    # production build -> dist/
npm run preview  # preview the production build
```

## Photography

All imagery uses stable Unsplash direct URLs (see `src/data/images.ts`). Swap
these for the brand's own campaign photography before launch.
