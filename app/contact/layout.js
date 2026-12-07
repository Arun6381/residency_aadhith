// SEO for the Contact Us and Directions page (/contact/)
export const metadata = {
  title: "Contact Us and Directions",
  description:
    "Contact Aadhith Residency, Udumalpet - Munnar Road, Udumalpet, Tamil Nadu 642112. Call, find us on the map or send an enquiry on WhatsApp.",
  openGraph: {
    type: "website",
    siteName: "Aadhith Residency",
    locale: "en_IN",
    title: "Contact Us and Directions | Aadhith Residency",
    description:
      "Contact Aadhith Residency, Udumalpet - Munnar Road, Udumalpet, Tamil Nadu 642112. Call, find us on the map or send an enquiry on WhatsApp.",
    url: "/contact/",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Aadhith Residency, Udumalpet" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us and Directions | Aadhith Residency",
    description:
      "Contact Aadhith Residency, Udumalpet - Munnar Road, Udumalpet, Tamil Nadu 642112. Call, find us on the map or send an enquiry on WhatsApp.",
    images: ["/og.jpg"],
  },
  alternates: { canonical: "/contact/" },
};

export default function Layout({ children }) {
  return children;
}
