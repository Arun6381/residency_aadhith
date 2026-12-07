// SEO for the Photo Gallery page (/photogallarys/)
export const metadata = {
  title: "Photo Gallery",
  description:
    "Photos of Aadhith Residency, Udumalpet: the building, entrance and our AC rooms and family rooms.",
  openGraph: {
    type: "website",
    siteName: "Aadhith Residency",
    locale: "en_IN",
    title: "Photo Gallery | Aadhith Residency",
    description:
      "Photos of Aadhith Residency, Udumalpet: the building, entrance and our AC rooms and family rooms.",
    url: "/photogallarys/",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Aadhith Residency, Udumalpet" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Photo Gallery | Aadhith Residency",
    description:
      "Photos of Aadhith Residency, Udumalpet: the building, entrance and our AC rooms and family rooms.",
    images: ["/og.jpg"],
  },
  alternates: { canonical: "/photogallarys/" },
};

export default function Layout({ children }) {
  return children;
}
