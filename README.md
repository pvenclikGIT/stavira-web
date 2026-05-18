# STAVIRA s.r.o. — Web

Moderní produkční web pro stavební firmu STAVIRA s.r.o. Postaveno na Next.js 15, TypeScript, Tailwind CSS.

## Tech stack

| Technologie | Verze | Účel |
|------------|-------|------|
| Next.js | 15.1 | App Router, SSG/SSR |
| React | 19 | UI framework |
| TypeScript | 5.7 | Type safety |
| Tailwind CSS | 3.4 | Styling |
| React Hook Form | 7 | Formuláře |
| Zod | 3 | Validace |
| Resend | 4 | Transakční e-maily |
| Lucide React | 0.46 | Ikony |
| Framer Motion | 11 | Animace (optional) |

## Rychlý start

### 1. Instalace závislostí

```bash
npm install
# nebo
pnpm install
```

### 2. Konfigurace prostředí

```bash
cp .env.example .env.local
```

Vyplňte v `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=https://www.stavira.cz
RESEND_API_KEY=re_your_key_here
CONTACT_EMAIL_TO=info@stavira.cz
CONTACT_EMAIL_FROM=noreply@stavira.cz
```

### 3. Spuštění dev serveru

```bash
npm run dev
```

Otevřete [http://localhost:3000](http://localhost:3000).

## Struktura projektu

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout (fonty, JSON-LD, metadata)
│   ├── page.tsx            # Homepage
│   ├── not-found.tsx       # 404 stránka
│   ├── error.tsx           # Error boundary
│   ├── loading.tsx         # Loading skeleton
│   ├── sitemap.ts          # Automatický sitemap.xml
│   ├── robots.ts           # robots.txt
│   ├── manifest.ts         # PWA manifest
│   ├── opengraph-image.tsx # Dynamický OG obrázek
│   ├── api/
│   │   └── contact/        # API route pro formulář
│   └── zasady-ochrany-soukromi/
├── components/
│   ├── layout/
│   │   ├── Header.tsx      # Navigace + mobilní menu
│   │   └── Footer.tsx      # Patička
│   ├── sections/           # Sekce homepage
│   │   ├── HeroSection.tsx
│   │   ├── TrustBar.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── ProcessSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ReviewsSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── FaqSection.tsx
│   │   ├── CtaBanner.tsx
│   │   └── ContactSection.tsx
│   └── ui/
│       └── Reveal.tsx      # Scroll reveal animace
├── data/
│   └── index.ts            # Veškerá data (služby, reference, FAQ...)
├── hooks/
│   └── useReveal.ts        # Intersection Observer hook
├── lib/
│   ├── config.ts           # Konfigurace webu (single source of truth)
│   ├── seo.ts              # Metadata + JSON-LD buildery
│   ├── utils.ts            # Helpers (cn, slugify...)
│   └── validations.ts      # Zod schémata
├── styles/
│   └── globals.css         # Globální CSS + Tailwind
└── types/
    └── index.ts            # TypeScript typy
```

## SEO funkce

- ✅ Dynamická metadata pro každou stránku
- ✅ Open Graph + Twitter Card
- ✅ Schema.org JSON-LD (LocalBusiness, FAQPage, AggregateRating)
- ✅ Automatický `sitemap.xml`
- ✅ `robots.txt`
- ✅ Dynamický OG obrázek (`opengraph-image.tsx`)
- ✅ PWA manifest
- ✅ Kanonické URL
- ✅ Bezpečnostní HTTP hlavičky
- ✅ `lang="cs"` na `<html>`
- ✅ `hreflang` pro cs-CZ

## Přidání obsahu

### Nová služba

V `src/data/index.ts` přidejte do pole `services`:

```ts
{
  id: "nova-sluzba",
  slug: "nova-sluzba-url",
  name: "Název služby",
  shortDesc: "Krátký popis...",
  description: "Dlouhý popis...",
  icon: "wrench", // viz iconMap v ServicesSection.tsx
  highlights: ["Bod 1", "Bod 2"],
}
```

### Nová reference

Do pole `reviews` v `src/data/index.ts`.

### Nový projekt do portfolia

Do pole `projects` v `src/data/index.ts`.

## Deploy

### Vercel (doporučeno)

```bash
npx vercel
```

Nastavte environment variables v Vercel dashboardu.

### Self-hosted

```bash
npm run build
npm start
```

## Výkon

- Images optimalizovány přes `next/image` (AVIF + WebP)
- Fonty přednahrané s `next/font/google`
- Edge runtime pro API routes
- `optimizePackageImports` pro lucide-react
- Bezpečnostní hlavičky předkonfigurovány

## Licence

Proprietární — pouze pro stavira.cz
