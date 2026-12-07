// SEO for the Rooms in Udumalpet page (/rooms/)
export const metadata = {
  title: "Rooms in Udumalpet",
  description:
    "AC Premium King room, Little Family room and Vast Family room at Aadhith Residency, Udumalpet. See room details and check availability.",
  openGraph: {
    type: "website",
    siteName: "Aadhith Residency",
    locale: "en_IN",
    title: "Rooms in Udumalpet | Aadhith Residency",
    description:
      "AC Premium King room, Little Family room and Vast Family room at Aadhith Residency, Udumalpet. See room details and check availability.",
    url: "/rooms/",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Aadhith Residency, Udumalpet" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rooms in Udumalpet | Aadhith Residency",
    description:
      "AC Premium King room, Little Family room and Vast Family room at Aadhith Residency, Udumalpet. See room details and check availability.",
    images: ["/og.jpg"],
  },
  alternates: { canonical: "/rooms/" },
};

export default function Layout({ children }) {
  return children;
}
