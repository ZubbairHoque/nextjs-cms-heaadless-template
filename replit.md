# KO Edmonton Plumbing & Heating — Next.js Website

## Overview
Production website for **KO Edmonton Plumbing and Heating Ltd**, a local plumbing and heating company based in Edmonton, London. Built with Next.js App Router using a local JSON file as a lightweight headless CMS.

## Tech Stack
- **Framework:** Next.js 16+ (App Router, TypeScript)
- **Styling:** Tailwind CSS v4 + shadcn/ui components
- **Design System:** craft-ds (`Section`, `Container`, `Prose` layout primitives)
- **Icons:** lucide-react
- **Data Layer:** Local JSON file (`/data/site.json`) served via Next.js API routes
- **Font:** Inter (Google Fonts via `next/font`)
- **Theme:** Light/dark mode via `next-themes`
- **Package Manager:** pnpm

## Project Structure
```
├── app/
│   ├── api/
│   │   ├── business/route.ts       — Business info
│   │   ├── hero/route.ts           — Hero section content
│   │   ├── services/route.ts       — All services
│   │   ├── services/[slug]/route.ts — Single service
│   │   ├── about/route.ts          — About section
│   │   ├── reviews/route.ts        — Customer reviews
│   │   ├── faq/route.ts            — FAQ items
│   │   └── navigation/route.ts     — Nav structure
│   ├── services/
│   │   ├── page.tsx                — Services index
│   │   └── [slug]/page.tsx         — Individual service page
│   ├── contact/page.tsx            — Contact page
│   ├── globals.css                 — Navy + orange brand palette
│   ├── layout.tsx                  — Root layout
│   ├── page.tsx                    — Homepage
│   └── not-found.tsx               — 404 page
├── components/
│   ├── layout/
│   │   ├── nav.tsx                 — Sticky nav + mobile sheet + emergency bar
│   │   └── footer.tsx              — 3-column footer (dark navy)
│   ├── sections/
│   │   ├── hero.tsx                — Full-width hero with background image
│   │   ├── services-grid.tsx       — 3-column services grid
│   │   ├── about.tsx               — Stats + copy layout
│   │   ├── reviews.tsx             — Testimonial cards
│   │   ├── faq.tsx                 — Accordion FAQ (client component)
│   │   └── contact-cta.tsx         — Full-width CTA banner
│   └── cards/
│       ├── service-card.tsx        — Service card with icon
│       └── review-card.tsx         — Review card with stars
├── data/
│   └── site.json                   — CMS data (business info, services, reviews, etc.)
├── lib/
│   ├── api.ts                      — Data fetching (direct JSON imports)
│   ├── types.ts                    — TypeScript interfaces
│   └── utils.ts                    — cn() utility
├── site.config.ts                  — Site-wide config (phone, email, etc.)
└── menu.config.ts                  — Navigation structure
```

## Running the App
```bash
pnpm run dev     # dev server on port 5000
pnpm run build   # production build
pnpm run start   # production server on port 5000
```

## Color Palette (navy + orange)
- **Primary:** Deep navy blue (`215 85% 25%`)
- **Accent:** Warm orange (`25 95% 53%`)

## Business Details
- **Phone:** 07888 862245
- **Email:** bookings@plumberedmonton.co.uk
- **Address:** 82 Galahad Rd, London N9 9WL
- **Hours:** Open 24 hours, 7 days a week
- **Google Maps:** https://www.google.com/maps?cid=3154480415399477925

## Content Management
All content is stored in `data/site.json`. To update business details, services, reviews, or FAQ items, edit this file directly. No database or external CMS is required.
