// SEO for the About Us page (/about/)
export const metadata = {
  title: "About Us",
  description:
    "About Aadhith Residency, a family friendly hotel on the Munnar - Udumalpet Road near Kiruthi Senthil Auditorium, close to Udumalai Thirupathi temple.",
  openGraph: {
    type: "website",
    siteName: "Aadhith Residency",
    locale: "en_IN",
    title: "About Us | Aadhith Residency",
    description:
      "About Aadhith Residency, a family friendly hotel on the Munnar - Udumalpet Road near Kiruthi Senthil Auditorium, close to Udumalai Thirupathi temple.",
    url: "/about/",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Aadhith Residency, Udumalpet" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Aadhith Residency",
    description:
      "About Aadhith Residency, a family friendly hotel on the Munnar - Udumalpet Road near Kiruthi Senthil Auditorium, close to Udumalai Thirupathi temple.",
    images: ["/og.jpg"],
  },
  alternates: { canonical: "/about/" },
};

export default function Layout({ children }) {
  return children;
}
