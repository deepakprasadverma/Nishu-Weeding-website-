# Royal Indian Wedding Invitation Website

A production-ready, mobile-first Indian wedding invitation web application built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **next-intl** (English / हिन्दी), and **Prisma (SQLite)** with **Supabase (Postgres + Auth)** support for Vercel deployment.

---

## Features

- **Animated Royal Curtain Intro**: Envelope/palace-door opening reveal that initiates ambient instrumental music upon user interaction.
- **Personalized Guest Links (`/invite/[slug]`)**: Displays `"Dear {Family/Guest Name}"`, allotted seat limit (`maxGuests`), and invited ceremonies; allows submitting and editing RSVPs anytime via the same link.
- **Live Wedding Countdown & 15 Sections**: Hero parallax, Our Story timeline, 5 Ceremony cards (with `.ics` calendar export and Google Maps directions), Embedded Venue Map, Masonry Gallery + Keyboard Lightbox, Both Families, Stay & Travel Guide, Moderated Guestbook Carousel, Toggleable UPI Shagun QR, Toggleable YouTube Live Stream, FAQ & Click-to-Call / WhatsApp Concierge.
- **Bilingual Toggle (`EN` / `हिन्दी`)**: Instant switching persisted in `localStorage` and cookie using `next-intl` and `Noto Serif Devanagari`.
- **Host Admin Panel (`/admin`)**: Password-protected dashboard to add guests, bulk import CSVs, copy `/invite/[slug]` links, one-click **Share on WhatsApp**, filter/search RSVPs, view event-wise & meal counts, export RSVPs to CSV, moderate guestbook wishes, and toggle sections live.
- **SEO, Open Graph, PWA & Security**: WhatsApp-ready OG card metadata, installable PWA manifest, couple monogram favicon, `zod` input validation, and API rate limiting.

---

## Local Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment**:
   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

3. **Initialize & seed SQLite database** (includes 10 sample guests, RSVPs, wishes, and settings):
   ```bash
   npx prisma db push
   npx prisma db seed
   ```

4. **Start development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) for the main invitation, `/invite/sharma-family-udaipur` for a personalized invite, or `/admin` (default password: `royal-wedding-admin`).

---

## Editing Wedding Details

All couple names, dates, events, dress codes, story milestones, family blessings, hotels, UPI ID, contacts, and FAQs live in a single typed file:

- [`config/wedding.ts`](./config/wedding.ts)

Translations for UI labels live in:
- [`messages/en.json`](./messages/en.json)
- [`messages/hi.json`](./messages/hi.json)

Replace photos in `public/images/` and audio in `public/audio/shehnai-ambient.wav` as needed.

---

## Setting Up Supabase (Postgres + Auth)

1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** in your Supabase Dashboard and execute [`supabase/schema.sql`](./supabase/schema.sql).
3. In **Project Settings → API**, copy your Project URL, `anon` key, and `service_role` key.
4. Set environment variables:
   ```env
   DATABASE_PROVIDER="supabase"
   NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
   NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
   SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"
   ```

---

## Deploying to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in [vercel.com/new](https://vercel.com/new).
3. Add all environment variables from `.env.example` (`DATABASE_PROVIDER="supabase"`, Supabase keys, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, and `NEXT_PUBLIC_SITE_URL="https://your-domain.vercel.app"`).
4. Click **Deploy** — Vercel will automatically run `next build` and serve optimized WebP images and Edge-ready routes.
