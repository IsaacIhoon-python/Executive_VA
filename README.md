# Ihoon Isaac — Executive Virtual Assistant Portfolio

Executive Virtual Assistant, Digital Operations, and AI Automation portfolio built with **Next.js 16**, **React 19**, **TypeScript**, and custom responsive CSS.

**Live Site:** https://isaac-executive-portfolio.vercel.app

> **Looking for Web & Software Engineering work?** Visit the live [Tech & Web Development Portfolio](https://isaacihoon-python.github.io/Tech_Portfolio/) (`Tech_Portfolio` repo) or browse [GitHub](https://github.com/IsaacIhoon-python).

## Features

- **Selected Work & Case Study Modal** — Category filtering (`All`, `Executive`, `Operations`, `Automation`, `Technology`), keyboard-accessible modal (`Esc` to close, scroll lock), and multi-image evidence gallery.
- **Client Discovery Form (`/discovery`)** — Zoho CRM Web-to-Lead integration with honeypot spam protection, accessible labels, and dynamic return URL handling.
- **SEO & Metadata** — Per-route metadata, Open Graph & Twitter Cards, `robots.txt`, `sitemap.xml`, web manifest, favicon, and `Person` JSON-LD structured data.
- **Responsive & Accessible** — Mobile navigation drawer, `focus-visible` outlines, semantic landmarks, and `prefers-reduced-motion` support.

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| Framework | Next.js 16 (App Router) |
| UI Library | React 19 + Lucide Icons |
| Language | TypeScript (strict mode) |
| Styling | Custom CSS + Tailwind CSS v4 (PostCSS) |
| Fonts | DM Sans & Manrope (`next/font/google`) |

## Project Structure

```text
app/
  page.tsx              # Main portfolio page and case-study modal
  layout.tsx            # Root metadata, fonts, and JSON-LD schema
  globals.css           # Visual design system and responsive layout
  discovery/
    layout.tsx          # Discovery route SEO metadata
    page.tsx            # Zoho CRM client discovery form
  manifest.ts           # Web app manifest
  robots.ts             # Dynamic robots.txt
  sitemap.ts            # Dynamic sitemap.xml
data/
  site.ts               # Profile, services, experience, credentials, tools, socials
  projects.ts           # Portfolio case studies
public/
  images/               # Portrait and brand imagery (WebP)
  work/                 # Portfolio evidence screenshots (WebP)
```

## Getting Started

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

### Production Build

```bash
npx tsc --noEmit
npm run build
npm run start
```

### Environment Variables

Set `NEXT_PUBLIC_SITE_URL` to your deployed HTTPS domain so canonical URLs, `sitemap.xml`, `robots.txt`, Open Graph URLs, and the Zoho discovery form return URL resolve properly:

```env
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

## Adding New Work

1. Place an optimized WebP image in `public/work/`.
2. Add the project entry to `data/projects.ts`.
3. It automatically appears in **Selected Work**, category filters, and the case-study modal.
