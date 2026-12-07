import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/mulish/400.css";
import "@fontsource/mulish/700.css";
import "./globals.css";
import { SITE_URL } from "../data/seo";
import JsonLd from "../components/JsonLd";
import Footer from "../components/Footer";
import Motion from "../components/Motion";
import Header from "../components/Header";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Aadhith Residency | AC Rooms & Family Rooms in Udumalpet",
    template: "%s | Aadhith Residency",
  },
  description:
    "Aadhith Residency in Udumalpet (Udumalaipettai), Tamil Nadu: AC king rooms and family rooms on the Munnar - Udumalpet Road. Parking, family friendly, open 24 hours. Check availability and book.",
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
      "AC king rooms and family rooms on the Munnar - Udumalpet Road, Udumalpet. Parking, family friendly, open 24 hours.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Aadhith Residency, Udumalpet" }], // file: public/og.jpg
  },
  twitter: {
    card: "summary_large_image",
    title: "Aadhith Residency | AC Rooms & Family Rooms in Udumalpet",
    description: "AC king rooms and family rooms on the Munnar - Udumalpet Road, Udumalpet.",
    images: ["/og.jpg"],
  },
  alternates: { canonical: SITE_URL },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Applies the saved theme before the page is drawn */}
        <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}" }} />
      </head>
      <body>
        <JsonLd />
        <Header />
        <Motion />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}