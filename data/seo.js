import { HOTEL } from "./site";

// The domain. Change it here (or set NEXT_PUBLIC_APP_URL). No slash at the end.
export const SITE_URL = "https://www.aadhithresidancy.com" || "https://aadhithresidancy.com";

// Pages listed in sitemap.xml
export const ALL_PATHS = ["/", "/rooms/", "/photogallarys/", "/about/", "/contact/"];

// Hotel details for Google (used by components/JsonLd.js)
export const hotelSchema = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: "Aadhith Residency",
  url: SITE_URL,
  description: "AC king rooms and family rooms on the Munnar - Udumalpet Road, Udumalpet, Tamil Nadu. Parking, family friendly, open 24 hours.",
  image: [`${SITE_URL}/og.jpg`],
  telephone: HOTEL.phoneLink,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Munnar - Udumalpet Road, near Kiruthi Senthil Auditorium, Bogigoundendasarapatti",
    addressLocality: "Udumalpet",
    addressRegion: "Tamil Nadu",
    postalCode: "642112",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 10.5446448, longitude: 77.2268141 },
  hasMap: HOTEL.map,
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Air conditioning", value: true },
    { "@type": "LocationFeatureSpecification", name: "Parking", value: true },
  ],
};
