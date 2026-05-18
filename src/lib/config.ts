export const siteConfig = {
  name: "STAVIRA s.r.o.",
  shortName: "STAVIRA",
  tagline: "Řemeslo, na které se spoléháte",
  description:
    "Kompletní stavební rekonstrukce, klempířské práce, obklady a malby v Praze a Středočeském kraji. Přes 15 let zkušeností, 400+ dokončených projektů, záruka kvality.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.stavira.cz",
  locale: "cs_CZ",
  phone: "+420 604 123 456",
  email: "info@stavira.cz",
  address: {
    street: "Příkladná 12",
    city: "Praha 4",
    zip: "140 00",
    country: "CZ",
    countryName: "Česká republika",
    region: "Praha a Středočeský kraj",
  },
  openingHours: "Po–Pá 7:00–17:00",
  social: {
    facebook: "https://www.facebook.com/stavira",
    instagram: "https://www.instagram.com/stavira",
  },
  stats: [
    { value: "15+", label: "let zkušeností" },
    { value: "400+", label: "dokončených projektů" },
    { value: "98%", label: "spokojených klientů" },
    { value: "24h", label: "odezva na poptávku" },
  ],
  trustSignals: [
    "Živnostenský list & pojištění odpovědnosti",
    "Písemná záruka na provedené práce",
    "Termíny vždy dodržujeme",
    "Čistota a pořádek na stavbě",
    "Komunikace česky, bez zprostředkovatelů",
  ],
} as const;

export type SiteConfig = typeof siteConfig;
