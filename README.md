# NOCTRA

A streetwear brand showcase site. Five products, each with a pinned product
video and scrolling spec beats.

## Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** with a small custom theme
- **Framer Motion** for scroll-linked and reveal animations
- **Geist** font (via `geist` package, served from Vercel's CDN)
- **Lucide** icons

## Run it

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
.
├── app/
│   ├── layout.tsx        Root layout, font, metadata
│   ├── page.tsx          Page composition
│   └── globals.css       Tailwind + custom utilities + reduced-motion
├── components/
│   ├── nav.tsx           Sticky nav with backdrop blur
│   ├── hero.tsx          Hero with scroll-linked scale + fade
│   ├── brand-line.tsx    Single sentence between hero and products
│   ├── product.tsx       Per-product section: header + sticky video + spec beats
│   ├── spec-beat.tsx     Single spec scroll beat with active marker
│   ├── family-portrait.tsx  Final five-up grid
│   ├── footer.tsx        Sparse footer
│   ├── masked-text.tsx   Word-by-word rising-line reveal
│   └── reveal.tsx        Generic fade-up-on-view wrapper
├── lib/
│   └── data.ts           Product data + types + ease curve
├── public/
│   └── products/         MP4 videos + JPG poster frames
└── (config files)
```

## Animations

All easing uses the expo-out curve `cubic-bezier(0.16, 1, 0.3, 1)`.

| Where | What | Mechanism |
|---|---|---|
| Hero | Scale 1 → 0.92, opacity 1 → 0.15 on scroll-out | `useScroll` + `useTransform` |
| Sticky video | Subtle 0.96 → 1.0 → 0.96 breath across section | Sine on `scrollYProgress` |
| Big headings | Word-by-word rising mask reveal | `MaskedText` (Framer Motion) |
| Body text | Fade-up + blur clear | `Reveal` wrapper |
| Spec beats | Active marker (1px line draws to 48px) when in viewport center | `useInView` with `-35% 0px` margin |
| Family portrait | Staggered scale + fade reveal per card | `motion.a` with delay = `i * 0.11` |

`prefers-reduced-motion: reduce` collapses all transitions globally.

## Updating product data

Everything is in `lib/data.ts`. Each product has:

- `slug` — file naming (mp4/jpg in `/public/products/`)
- `name`, `type`, `color`, `tagline`
- `stage.bg` — gradient backdrop CSS for the video container
- `section` — `"light" | "dark" | "feature"` (controls section bg)
- `beats` — array of `{ label, head, sub }` spec moments

To swap a product video: drop a new MP4 + JPG poster into `/public/products/`
matching the slug. The site picks them up automatically.

## Customizing

- **Colors**: `tailwind.config.ts` → `theme.extend.colors`
- **Section rhythm** (which sections are dark vs light): `lib/data.ts` → `section` field per product
- **Stage backdrops**: `lib/data.ts` → `stage.bg` per product
- **Animation curves & durations**: `lib/data.ts` exports `EASE`; durations live in each component

## Deploy

### GitHub Pages (default)

The repo ships with `.github/workflows/deploy.yml`. On every push to `main` it
builds a static export and deploys to GitHub Pages.

One-time setup:

1. Push the repo to GitHub.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Push to `main` — the workflow builds and publishes the site.

The workflow auto-detects the right `basePath`:

- Project repo (`USER/repo-name`) → site lives at `/repo-name/`, basePath = `/repo-name`.
- User/org site (`USER/USER.github.io`) → root, basePath empty.
- Custom domain → drop a `CNAME` file in `public/`; basePath empty.

Local production build:

```bash
NEXT_PUBLIC_BASE_PATH=/noctra-site npm run build   # → ./out
```

### Other hosts

`npm run build` produces a static `out/` directory that any static host
(Netlify, Cloudflare Pages, S3, nginx) can serve.
