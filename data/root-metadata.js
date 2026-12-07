// ===== Paste into app/layout.js, replacing your current metadata =====
// Add these imports at the top of the file:
//   import { SITE_URL } from "../data/seo";
//   import JsonLd from "../components/JsonLd";
// and put <JsonLd /> as the first thing inside <body>.

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Aadhith Residency | AC Rooms & Family Rooms in Udumalpet",
    template: "%s | Aadhith Residency",
  },
  description:
    "Aadhith Residency in Udumalpet (Udumalaipettai), Tamil Nadu: AC king rooms and family rooms on the Udumalpet - Munnar Road. Parking, family friendly, open 24 hours. Check availability and book.",
  keywords: [
    "Aadhith Residency", "hotel in Udumalpet", "Udumalaipettai hotels", "AC rooms Udumalpet",
    "family rooms Udumalpet", "hotel near Munnar road", "Udumalpet lodge",
  ],
  authors: [{ name: "Aadhith Residency", url: SITE_URL }],
  creator: "Aadhith Residency",
  publisher: "Aadhith Residency",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Aadhith Residency",
    title: "Aadhith Residency | AC Rooms & Family Rooms in Udumalpet",
    description:
      "AC king rooms and family rooms on the Udumalpet - Munnar Road, Udumalpet. Parking, family friendly, open 24 hours.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Aadhith Residency, Udumalpet" }], // file: public/og.jpg (1200x630)
  },
  twitter: {
    card: "summary_large_image",
    title: "Aadhith Residency | AC Rooms & Family Rooms in Udumalpet",
    description: "AC king rooms and family rooms on the Udumalpet - Munnar Road, Udumalpet.",
    images: ["/og.jpg"],
  },
  alternates: { canonical: SITE_URL },
};
